/* =========================================================================
   INAFUMA Y BEBEN — Servidor PvP (Express + Socket.io)
   =========================================================================
   Arranca con:  node server.js
   Puerto:       3001
   ========================================================================= */

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const admin = require('firebase-admin');

// Inicializar Firebase Admin
// La clave privada llega por una variable de entorno: nunca debe estar en el repositorio.
function loadServiceAccount() {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!raw) {
        console.error('Falta la variable de entorno FIREBASE_SERVICE_ACCOUNT (el JSON de la clave de Firebase).');
        process.exit(1);
    }
    try {
        return JSON.parse(raw);
    } catch {
        // No mostramos el error original porque puede incluir trozos de la clave.
        console.error('FIREBASE_SERVICE_ACCOUNT no contiene un JSON válido.');
        process.exit(1);
    }
}
const serviceAccount = loadServiceAccount();
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

const { PLAYERS_DB } = require('../tools/players_db.js');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
});

const PORT = process.env.PORT || 3001;
const HALFTIME_MAX_MS = Number(process.env.HALFTIME_MAX_MS) || 60000; // Si alguien no responde, la 2ª parte empieza sola
const INVITE_MAX_MS = 60000;

/* =========================================================================
   LOBBY — Cola de espera y emparejamiento
   ========================================================================= */
let waitingNormal = null;        // Jugador esperando en modo Normal
let waitingRanked = null;        // Jugador esperando en modo Ranked
const rooms = new Map();          // roomId → { players: [...], matchState }
const userSockets = new Map();    // uid -> socketId (para amigos y 1vs1)
const pendingInvites = new Map(); // socketId del que reta -> { targetSocketId, team, timer }
const GAME_MODES = ['multiplayer-normal', 'multiplayer-ranked'];

function generateRoomId() {
    return 'room_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
}

/* =========================================================================
   FUNCIONES AUXILIARES (extraídas de app.js)
   ========================================================================= */

function calcPlayerOVR(p) {
    let ovr = 50;
    if (p.pos === 'DEL') {
        const score = (p.pac * 0.15) + (p.sho * 0.40) + (p.pas * 0.30) + (p.phy * 0.15) + 5;
        ovr = Math.round(score);
    } else if (p.pos === 'MED') {
        const attScore = (p.pas * 0.40) + (p.sho * 0.30) + (p.pac * 0.15) + (p.phy * 0.15) + 6;
        const defScore = (p.pas * 0.30) + (p.def * 0.45) + (p.phy * 0.15) + (p.pac * 0.10) + 6;
        ovr = Math.round(Math.max(attScore, defScore));
    } else if (p.pos === 'DEF') {
        const cbScore = (p.def * 0.55) + (p.phy * 0.25) + (p.pac * 0.15) + (p.pas * 0.05) + 2;
        const fbScore = (p.pac * 0.35) + (p.def * 0.30) + (p.pas * 0.20) + (p.phy * 0.15) + 2;
        ovr = Math.round(Math.max(cbScore, fbScore));
    } else if (p.pos === 'POR') {
        // Stats de portero: SAL, PAR, SAQ, REF, VEL, POS (posi)
        const score = (p.sal + p.par + p.saq + p.ref + p.vel + p.posi) / 6;
        ovr = Math.round(score);
    }
    return Math.max(50, Math.min(99, ovr)); // Limitar entre 50 y 99
}

function calcTeamOvr(roster, lineup) {
    const xi = lineup.map(id => roster.find(p => p.id === id)).filter(Boolean);
    if (xi.length === 0) return 50;
    const sum = xi.reduce((acc, p) => {
        const ovr = p.ovr || calcPlayerOVR(p);
        const morale = p.morale !== undefined ? p.morale : 100;
        const con = p.con !== undefined ? p.con : 100;
        return acc + (ovr * (1 + ((morale - 50) / 200)) * (con / 100));
    }, 0);
    return Math.round(sum / xi.length);
}

function getScorers(roster, lineup) {
    const xi = lineup.map(id => roster.find(p => p.id === id)).filter(Boolean);
    return xi.filter(p => p.pos === 'DEL' || p.pos === 'MED');
}

/* =========================================================================
   VALIDACIÓN — No fiarse de lo que envía el navegador
   ========================================================================= */
const STAT_KEYS = ['pac', 'sho', 'pas', 'dri', 'def', 'phy', 'sal', 'par', 'saq', 'ref', 'vel', 'posi', 'ovr', 'con', 'morale'];
const POSITIONS = ['POR', 'DEF', 'MED', 'DEL'];

function cleanText(value, fallback, maxLength = 40) {
    return typeof value === 'string' && value.trim() ? value.trim().slice(0, maxLength) : fallback;
}

function cleanBadge(badge) {
    if (!badge || typeof badge !== 'object') return null;
    const color = (c, fallback) => /^#[0-9a-f]{3,8}$/i.test(c) ? c : fallback;
    return {
        shape: /^shape-[a-z-]+$/.test(badge.shape) ? badge.shape : 'shape-shield',
        c1: color(badge.c1, '#1e293b'),
        c2: color(badge.c2, '#0f172a'),
        pattern: /^[a-z]+$/.test(badge.pattern) ? badge.pattern : 'diagonal'
    };
}

function cleanPlayer(p) {
    const player = {
        id: p.id,
        name: cleanText(p.name, 'Jugador', 60),
        pos: POSITIONS.includes(p.pos) ? p.pos : 'MED',
        img: typeof p.img === 'string' && !/["'<>\\]/.test(p.img) ? p.img.slice(0, 500) : '',
        injuryMatches: Number(p.injuryMatches) || 0,
        suspension: Number(p.suspension) || 0
    };
    for (const key of STAT_KEYS) {
        const value = Number(p[key]);
        if (p[key] !== undefined && p[key] !== null && Number.isFinite(value)) {
            player[key] = Math.max(0, Math.min(key === 'con' || key === 'morale' ? 100 : 99, value));
        }
    }
    return player;
}

/** Devuelve { team } con los 11 titulares ya limpios, o { error } con el motivo. */
function readTeam(data) {
    if (!data || !Array.isArray(data.roster) || !Array.isArray(data.lineup)) return { error: 'Faltan los datos del equipo.' };
    const ids = [...new Set(data.lineup)];
    const xi = ids.map(id => data.roster.find(p => p && typeof p === 'object' && p.id === id && id != null)).filter(Boolean).map(cleanPlayer);
    if (data.lineup.length !== 11 || xi.length !== 11) return { error: 'Alineación inválida: necesitas 11 titulares.' };
    if (xi.some(p => p.injuryMatches > 0)) return { error: 'Alineación inválida: Tienes jugadores lesionados de titulares.' };
    if (xi.some(p => p.suspension > 0)) return { error: 'Alineación inválida: Tienes jugadores sancionados de titulares.' };
    const lineup = xi.map(p => p.id);
    return {
        team: {
            teamName: cleanText(data.teamName, 'Equipo'),
            managerName: cleanText(data.managerName, 'Míster'),
            roster: xi,
            lineup,
            teamOvr: calcTeamOvr(xi, lineup),
            badge: cleanBadge(data.badge)
        }
    };
}

/* =========================================================================
   NARRATIVA (textos aleatorios de comentario)
   ========================================================================= */
const COMMENTARY = [
    "Controlando el ritmo del partido.",
    "Pase filtrado peligroso que corta la zaga.",
    "Falta táctica.",
    "Disparo lejano que se va alto.",
    "Gran intervención del portero.",
    "Despeje de cabeza.",
    "Centro peligroso al área.",
    "Fuera de juego señalado por el asistente.",
    "Se reclama una mano en el área.",
    "Saque de esquina sin consecuencias.",
    "El balón se pasea por el centro del campo.",
    "Presión alta del equipo atacante."
];

/* =========================================================================
   MOTOR DE PARTIDO — runMatchLoop (adaptado de app.js)
   ========================================================================= */

/**
 * Arranca (o reanuda) el bucle del partido dentro de una sala.
 * @param {string} roomId
 * @param {number} targetMinute  45 para 1ª parte, 90 para 2ª parte
 */
function runMatchLoop(roomId, targetMinute) {
    const room = rooms.get(roomId);
    if (!room) return;

    const ms = room.matchState;
    if (ms.interval || ms.finished) return; // Nunca dos bucles a la vez

    ms.interval = setInterval(() => {
        ms.min += 3;

        // Posesión dinámica realista
        const basePoss = 50 + ((ms.homeProb - ms.awayProb) * 200);
        ms.stats.hPoss = Math.max(20, Math.min(80, Math.floor(basePoss + (Math.random() * 10 - 5))));
        ms.stats.aPoss = 100 - ms.stats.hPoss;

        // ---- Descanso (min 45, primera parte) ----
        if (ms.min === 45 && targetMinute === 45) {
            clearInterval(ms.interval);
            ms.interval = null;

            const halftimeData = {
                min: 45,
                narrative: "45': Final de la primera mitad. Nos vamos al descanso.",
                type: 'halftime',
                homeGoals: ms.homeGoals,
                awayGoals: ms.awayGoals,
                stats: { ...ms.stats }
            };

            ms.halftime = true;
            ms.ready = new Set();
            ms.talked = new Set();
            ms.halftimeTimer = setTimeout(() => startSecondHalf(roomId), HALFTIME_MAX_MS);
            io.to(roomId).emit('match_halftime', halftimeData);
            return;
        }

        // ---- Fin del partido (min >= 90) ----
        if (ms.min >= 90) {
            clearInterval(ms.interval);
            ms.interval = null;
            finishMatch(roomId);
            return;
        }

        // ---- Eventos de cada tick ----
        let eventText = COMMENTARY[Math.floor(Math.random() * COMMENTARY.length)];
        let eventType = 'play';  // play | home_goal | away_goal | card
        let pitchPhase = 'neutral';
        const rand = Math.random();

        // Modificadores de probabilidad basados en posesión
        let homePossMod = ms.stats.hPoss / 50;
        let awayPossMod = ms.stats.aPoss / 50;

        let activeHomeProb = ms.homeProb * homePossMod;
        let activeAwayProb = ms.awayProb * awayPossMod;

        // Gol del equipo local
        if (rand < (activeHomeProb * 0.4)) {
            ms.homeGoals++;
            let xG = 0.6 + Math.random() * 0.3;
            ms.stats.hShots++;
            ms.stats.hSot++;
            ms.stats.hXG += xG;
            const scorers = getScorers(room.players[0].roster, room.players[0].lineup).filter(p => !p.suspension);
            const scorer = scorers.length > 0
                ? scorers[Math.floor(Math.random() * scorers.length)].name
                : 'el delantero';
            eventText = `¡GOL DEL LOCAL! Definición perfecta de ${scorer}.`;
            eventType = 'home_goal';
            pitchPhase = 'home-goal';
        }
        // Gol del equipo visitante
        else if (rand > 1 - (activeAwayProb * 0.4)) {
            ms.awayGoals++;
            let xG = 0.6 + Math.random() * 0.3;
            ms.stats.aShots++;
            ms.stats.aSot++;
            ms.stats.aXG += xG;
            const scorers = getScorers(room.players[1].roster, room.players[1].lineup).filter(p => !p.suspension);
            const scorer = scorers.length > 0
                ? scorers[Math.floor(Math.random() * scorers.length)].name
                : 'el delantero';
            eventText = `¡GOL DEL VISITANTE! Gran jugada de ${scorer}.`;
            eventType = 'away_goal';
            pitchPhase = 'away-goal';
        }
        // Tiros sin gol local
        else if (rand < 0.25) {
            ms.stats.hShots++;
            let xG = 0.05 + Math.random() * 0.15;
            ms.stats.hXG += xG;
            if (Math.random() < 0.4) {
                ms.stats.hSot++;
                eventText = `Mala definición, el portero visitante detiene sin problemas (xG: ${xG.toFixed(2)}).`;
            } else {
                eventText = `Disparo desviado del equipo local que se pierde por la banda (xG: ${xG.toFixed(2)}).`;
            }
            pitchPhase = 'home-attack';
        } else if (rand > 0.75) {
            // Tiros sin gol visitante
            ms.stats.aShots++;
            let xG = 0.05 + Math.random() * 0.15;
            ms.stats.aXG += xG;
            if (Math.random() < 0.4) {
                ms.stats.aSot++;
                eventText = `Atrapada segura de nuestro guardameta ante el tiro visitante (xG: ${xG.toFixed(2)}).`;
            } else {
                eventText = `Tiro lejano sin peligro del rival (xG: ${xG.toFixed(2)}).`;
            }
            pitchPhase = 'away-attack';
        } else {
            // Neutral play
            if (Math.random() < 0.3) {
                pitchPhase = ms.stats.hPoss > 55 ? 'home-attack' : ms.stats.aPoss > 55 ? 'away-attack' : 'neutral';
            }
        }

        // Corners
        if (Math.random() < 0.08) {
            if (Math.random() < 0.5) {
                ms.stats.hCorners++;
                pitchPhase = 'home-corner';
            } else {
                ms.stats.aCorners++;
                pitchPhase = 'away-corner';
            }
        }

        // Cards
        let card = null;
        if (eventType === 'play' && Math.random() < 0.05) { // Sin tapar un gol del mismo minuto
            const cardSide = Math.random() < (ms.stats.aPoss / 100) ? 'home' : 'away'; // El equipo sin balón hace falta

            // Elegir jugador sancionado
            let sanctionedName = "Jugador";
            const playerIndex = cardSide === 'home' ? 0 : 1;
            const xi = room.players[playerIndex].lineup.map(id => room.players[playerIndex].roster.find(p => p.id === id)).filter(p => p && !p.suspension);

            if (xi.length > 0) {
                const p = xi[Math.floor(Math.random() * xi.length)];
                sanctionedName = p.name;
                const playerId = p.id;

                const matchPlayerKey = `${cardSide}_${sanctionedName}`;
                if (!ms.playersCards) ms.playersCards = {};

                // Si la tarjeta previa es amarilla -> roja
                if (ms.playersCards[matchPlayerKey] === 'yellow') {
                    ms.playersCards[matchPlayerKey] = 'red';
                    card = { side: cardSide, type: 'red', text: `¡SEGUNDA AMARILLA! Expulsión para ${sanctionedName} tras una entrada tardía.`, playerId: playerId };
                    eventType = 'card';
                    eventText = card.text;

                    const rosterPlayer = room.players[playerIndex].roster.find(rp => rp.id === playerId);
                    if (rosterPlayer) rosterPlayer.suspension = 2; // Expulsado: ya no participa en el partido

                } else {
                    ms.playersCards[matchPlayerKey] = 'yellow';
                    card = { side: cardSide, type: 'yellow', text: `Falta dura de ${sanctionedName}. El árbitro le muestra amarilla.`, playerId: playerId };
                    eventType = 'card';
                    eventText = card.text;

                }
                ms.cards.push(card);
            }
        }

        // Emitir tick a ambos clientes
        const tickData = {
            min: ms.min,
            homeGoals: ms.homeGoals,
            awayGoals: ms.awayGoals,
            narrative: `${ms.min}' - ${eventText}`,
            eventType: eventType,
            pitchPhase: pitchPhase,
            card: card,
            stats: { ...ms.stats },
            progress: (ms.min / 90) * 100
        };

        io.to(roomId).emit('match_tick', tickData);

        // Evento especial de gol (para animaciones/sonidos en el cliente)
        if (eventType === 'home_goal' || eventType === 'away_goal') {
            io.to(roomId).emit('match_goal', {
                team: eventType === 'home_goal' ? 'home' : 'away',
                min: ms.min,
                homeGoals: ms.homeGoals,
                awayGoals: ms.awayGoals,
                narrative: eventText
            });
        }

    }, 800);
}

// Datos de los jugadores que se enseñan al rival
function displayRoster(roster) {
    return roster.map(p => ({ id: p.id, name: p.name, pos: p.pos, ovr: p.ovr || calcPlayerOVR(p), img: p.img }));
}

// Probabilidad de marcar: diferencia de medias más el efecto de la charla
function updateProbabilities(room) {
    const [home, away] = room.players;
    const ms = room.matchState;
    const edge = (home.teamOvr - away.teamOvr) * 0.003;
    ms.homeProb = Math.max(0.005, 0.08 + edge + ms.talkBonus[0]);
    ms.awayProb = Math.max(0.005, 0.08 - edge + ms.talkBonus[1]);
}

// Cambia el once de un jugador en el descanso. Devuelve un texto si no es válido.
function changeHalftimeLineup(player, data) {
    const { team, error } = readTeam(data);
    if (error) return error;
    if (!player.firstHalfRoster) player.firstHalfRoster = player.roster;
    const firstHalf = player.firstHalfRoster;
    const sentOff = firstHalf.find(p => p.suspension > 0 && !team.lineup.includes(p.id));
    if (sentOff) return `No puedes sustituir a ${sentOff.name}: está expulsado.`;

    // Quien ya jugaba conserva sus datos: en el descanso no se puede mejorar a un jugador
    player.roster = team.roster.map(p => firstHalf.find(old => old.id === p.id) || p);
    player.lineup = team.lineup;
    player.teamOvr = calcTeamOvr(player.roster, player.lineup);
    return null;
}

function startSecondHalf(roomId) {
    const room = rooms.get(roomId);
    if (!room || !room.matchState.halftime) return;
    room.matchState.halftime = false;
    clearTimeout(room.matchState.halftimeTimer);
    updateProbabilities(room);

    // Los cambios se anuncian a los dos al empezar la 2ª parte
    room.players.forEach((player, i) => {
        if (!player.firstHalfRoster) return;
        const before = player.firstHalfRoster;
        const entered = player.roster.filter(p => !before.some(b => b.id === p.id)).map(p => p.name);
        const left = before.filter(p => !player.lineup.includes(p.id)).map(p => p.name);
        if (entered.length === 0) return;
        io.to(roomId).emit('match_lineup', {
            side: i === 0 ? 'home' : 'away',
            roster: displayRoster(player.roster),
            changes: entered.map((name, n) => ({ in: name, out: left[n] }))
        });
    });
    io.to(roomId).emit('match_resume', { message: '45\': Arranca la segunda mitad.' });
    runMatchLoop(roomId, 90);
}

/* =========================================================================
   FINALIZAR PARTIDO — finishMatch (adaptado de app.js)
   ========================================================================= */

// Recompensas de un jugador según el resultado
function calcRewards(myGoals, oppGoals) {
    if (myGoals > oppGoals) return { pts: 3, coins: 5000000, rep: 150, result: 'win', goalsScored: myGoals };
    if (myGoals === oppGoals) return { pts: 1, coins: 1500000, rep: 50, result: 'draw', goalsScored: myGoals };
    return { pts: 0, coins: 500000, rep: -10, result: 'loss', goalsScored: myGoals };
}

/** Un jugador se va a mitad: el otro gana 3-0 (o con su marcador si ya ganaba por más). */
function finishByWalkover(room, leaverIndex) {
    const ms = room.matchState;
    clearInterval(ms.interval);
    clearTimeout(ms.halftimeTimer);
    ms.interval = null;
    ms.finished = true;
    rooms.delete(room.id);

    const winnerIndex = leaverIndex === 0 ? 1 : 0;
    const winner = room.players[winnerIndex].socket;
    if (!winner.connected) return;
    winner.leave(room.id);

    // Antes del saque inicial no hay premio
    if (ms.min === 0) {
        winner.emit('opponent_disconnected', { message: 'Tu rival se ha desconectado antes de empezar el partido.' });
        return;
    }
    const goals = [ms.homeGoals, ms.awayGoals];
    if (goals[winnerIndex] - goals[leaverIndex] < 3) {
        goals[winnerIndex] = 3;
        goals[leaverIndex] = 0;
    }
    const side = winnerIndex === 0 ? 'home' : 'away';
    winner.emit('match_result', {
        homeGoals: goals[0],
        awayGoals: goals[1],
        homeName: room.players[0].teamName,
        awayName: room.players[1].teamName,
        stats: { ...ms.stats },
        walkover: true,
        friendly: room.friendly,
        you: side,
        yourRewards: calcRewards(goals[winnerIndex], goals[leaverIndex]),
        yourCards: ms.cards.filter(c => c.side === side)
    });
}

/** Crea la sala, avisa a los dos jugadores y arranca la primera parte. */
function startRoom(home, away, mode) {
    const roomId = generateRoomId();
    const room = {
        id: roomId,
        players: [home, away],  // [0] = home, [1] = away
        friendly: mode === 'friendly',
        matchState: {
            homeGoals: 0,
            awayGoals: 0,
            min: 0,
            talkBonus: [0, 0], // Efecto de la charla: [local, visitante]
            interval: null,
            cards: [],
            stats: { hPoss: 50, aPoss: 50, hShots: 0, aShots: 0, hSot: 0, aSot: 0, hCorners: 0, aCorners: 0, hXG: 0, aXG: 0 }
        }
    };
    updateProbabilities(room);
    rooms.set(roomId, room);

    [[home, away, 'home'], [away, home, 'away']].forEach(([me, opponent, side]) => {
        me.socket.join(roomId);
        me.socket.emit('match_start', {
            roomId,
            mode,
            you: side,
            homeName: home.teamName,
            awayName: away.teamName,
            homeOvr: home.teamOvr,
            awayOvr: away.teamOvr,
            opponentBadge: opponent.badge,
            opponentRoster: displayRoster(opponent.roster),
            opponentLineup: opponent.lineup
        });
    });
    console.log(`⚽ ¡PARTIDO CREADO! ${home.teamName} vs ${away.teamName} [Sala: ${roomId}]`);

    // Arrancar primera parte tras 3 segundos de cortesía
    setTimeout(() => {
        if (!rooms.has(roomId)) return;
        io.to(roomId).emit('match_kickoff', { message: '¡El árbitro señala el inicio del partido!' });
        runMatchLoop(roomId, 45);
    }, 3000);
}

function finishMatch(roomId) {
    const room = rooms.get(roomId);
    if (!room) return;

    const ms = room.matchState;
    ms.finished = true; // Marcar como terminado para evitar falsos abandonos
    const homeG = ms.homeGoals;
    const awayG = ms.awayGoals;

    const homeRewards = calcRewards(homeG, awayG);
    const awayRewards = calcRewards(awayG, homeG);

    const endData = {
        homeGoals: homeG,
        awayGoals: awayG,
        homeName: room.players[0].teamName,
        awayName: room.players[1].teamName,
        stats: { ...ms.stats },
        homeRewards: homeRewards,
        awayRewards: awayRewards,
        friendly: room.friendly
    };

    // Emitir a ambos jugadores
    io.to(roomId).emit('match_end', endData);

    // Notificación individual a cada jugador con su perspectiva
    const homeSocket = room.players[0].socket;
    const awaySocket = room.players[1].socket;

    if (homeSocket && homeSocket.connected) {
        homeSocket.emit('match_result', {
            ...endData,
            you: 'home',
            yourRewards: homeRewards,
            yourCards: ms.cards.filter(c => c.side === 'home')
        });
    }

    if (awaySocket && awaySocket.connected) {
        awaySocket.emit('match_result', {
            ...endData,
            you: 'away',
            yourRewards: awayRewards,
            yourCards: ms.cards.filter(c => c.side === 'away')
        });
    }

    // Cerrar la sala
    room.players.forEach(p => p.socket.leave(roomId));
    rooms.delete(roomId);
}

/* =========================================================================
   SOCKET.IO — Conexiones y eventos
   ========================================================================= */

function isPlaying(socketId) {
    for (const room of rooms.values()) {
        if (room.players.some(p => p.socketId === socketId)) return true;
    }
    return false;
}

function leaveQueues(socketId) {
    if (waitingNormal && waitingNormal.socketId === socketId) waitingNormal = null;
    if (waitingRanked && waitingRanked.socketId === socketId) waitingRanked = null;
}

/** Anula el reto que había enviado este jugador y avisa al retado. */
function cancelInvite(socketId) {
    const invite = pendingInvites.get(socketId);
    if (!invite) return;
    clearTimeout(invite.timer);
    pendingInvites.delete(socketId);
    io.to(invite.targetSocketId).emit('invite_cancelled');
}

io.on('connection', (socket) => {
    console.log(`🟢 Jugador conectado: ${socket.id}`);

    // Un mensaje mal formado de un cliente no debe tirar el servidor para todos
    const on = (event, handler) => socket.on(event, (data) => {
        try {
            handler(data && typeof data === 'object' ? data : {});
        } catch (err) {
            console.error(`Error al procesar "${event}":`, err);
            socket.emit('match_error', { message: 'El servidor no ha podido procesar la petición.' });
        }
    });

    // Registro de UID para sistema de amigos y 1vs1 privado
    on('register_user', (data) => {
        if (typeof data.uid !== 'string' || !data.uid) return;
        userSockets.set(data.uid, socket.id);
        socket.uid = data.uid; // Guardar en el socket para limpieza
    });

    // Reto a un amigo: { targetUid, senderName, team }
    on('invite_friend', (data) => {
        const refuse = message => socket.emit('invite_response', { accepted: false, message });
        const { team, error } = readTeam(data.team);
        if (error) return refuse(error);

        const targetSocketId = userSockets.get(data.targetUid);
        if (!targetSocketId || targetSocketId === socket.id) return refuse('El jugador no está online.');
        if (isPlaying(socket.id) || isPlaying(targetSocketId)) return refuse('El jugador está en un partido.');

        cancelInvite(socket.id);
        const timer = setTimeout(() => {
            cancelInvite(socket.id);
            refuse('Tu amigo no ha respondido al reto.');
        }, INVITE_MAX_MS);
        pendingInvites.set(socket.id, { targetSocketId, team, timer });
        io.to(targetSocketId).emit('receive_invite', { fromSocketId: socket.id, senderName: cleanText(data.senderName, 'Un amigo') });
    });

    on('cancel_invite', () => cancelInvite(socket.id));

    // Respuesta a un reto: { accepted, busy, targetSocketId, team }
    on('respond_invite', (data) => {
        const invite = pendingInvites.get(data.targetSocketId);
        if (!invite || invite.targetSocketId !== socket.id) {
            if (data.accepted) socket.emit('match_error', { message: 'El reto ya no está disponible.' });
            return;
        }
        clearTimeout(invite.timer);
        pendingInvites.delete(data.targetSocketId);

        const challenger = io.sockets.sockets.get(data.targetSocketId);
        if (!data.accepted) {
            if (challenger) challenger.emit('invite_response', { accepted: false, message: data.busy ? 'El jugador está ocupado en otro partido.' : 'El jugador ha rechazado la invitación.' });
            return;
        }
        const { team, error } = readTeam(data.team);
        if (error || !challenger || isPlaying(socket.id) || isPlaying(challenger.id)) {
            socket.emit('match_error', { message: error || 'El reto ya no está disponible.' });
            if (challenger) challenger.emit('invite_response', { accepted: false, message: 'No se ha podido empezar el partido.' });
            return;
        }
        leaveQueues(socket.id);
        leaveQueues(challenger.id);
        cancelInvite(socket.id);
        startRoom({ ...invite.team, socket: challenger, socketId: challenger.id }, { ...team, socket, socketId: socket.id }, 'friendly');
    });

    /**
     * join_lobby — El cliente envía sus datos de equipo para buscar rival.
     * { teamName, managerName, roster, lineup (11 IDs), badge, mode }
     */
    on('join_lobby', (data) => {
        if (isPlaying(socket.id)) return;
        const mode = GAME_MODES.includes(data.mode) ? data.mode : 'multiplayer-normal';
        const { team, error } = readTeam(data);
        if (error) return socket.emit('match_error', { message: error });

        leaveQueues(socket.id);
        cancelInvite(socket.id);
        const player = { ...team, socket, socketId: socket.id };
        const ranked = mode === 'multiplayer-ranked';
        const opponent = ranked ? waitingRanked : waitingNormal;

        if (opponent && opponent.socket.connected) {
            if (ranked) waitingRanked = null; else waitingNormal = null;
            startRoom(opponent, player, mode);
        } else {
            if (ranked) waitingRanked = player; else waitingNormal = player;
            socket.emit('lobby_waiting', { message: 'Esperando rival... Eres el primero en la sala.' });
            console.log(`⏳ ${player.teamName} en cola de espera (${mode}).`);
        }
    });

    // Sala en descanso en la que juega este socket, o null
    function getHalftimeRoom(roomId) {
        const room = rooms.get(roomId);
        if (!room || !room.matchState.halftime) return null;
        return room.players.some(p => p.socketId === socket.id) ? room : null;
    }

    // Charla del descanso (una por jugador): { roomId, action: 'animar' | 'bronca' }
    on('match_halftime_action', (data) => {
        const room = getHalftimeRoom(data.roomId);
        if (!room || !['animar', 'bronca'].includes(data.action)) return;
        const ms = room.matchState;
        if (ms.talked.has(socket.id)) return;
        ms.talked.add(socket.id);

        let change = 0.01;
        let message = 'Tu equipo sale motivado para la 2ª parte.';
        if (data.action === 'bronca') {
            const works = Math.random() < 0.6;
            change = works ? 0.02 : -0.01;
            message = works ? '¡La bronca ha funcionado! Mayor empuje ofensivo.' : 'Los jugadores se ponen nerviosos tras los gritos.';
        }
        ms.talkBonus[room.players[0].socketId === socket.id ? 0 : 1] = change;
        socket.emit('halftime_response', { message });
    });

    // Cambios en el descanso: { roomId, team }. Solo cuentan antes de pulsar "Jugar 2ª parte"
    on('match_halftime_lineup', (data) => {
        const room = getHalftimeRoom(data.roomId);
        if (!room || room.matchState.ready.has(socket.id)) return;
        const error = changeHalftimeLineup(room.players.find(p => p.socketId === socket.id), data.team);
        if (error) socket.emit('halftime_response', { error: true, message: error });
    });

    // Listo para la 2ª parte: empieza cuando lo están los dos
    on('resume_match', (data) => {
        const room = getHalftimeRoom(data.roomId);
        if (!room) return;
        room.matchState.ready.add(socket.id);
        if (room.matchState.ready.size >= room.players.length) return startSecondHalf(room.id);
        socket.emit('halftime_response', { ready: true, message: 'Esperando a que el rival esté listo...' });
    });

    // ---- Desconexión ----
    socket.on('disconnect', () => {
        console.log(`🔴 Jugador desconectado: ${socket.id}`);
        leaveQueues(socket.id);
        cancelInvite(socket.id);

        // Solo si no se ha vuelto a conectar ya con otro socket
        if (socket.uid && userSockets.get(socket.uid) === socket.id) userSockets.delete(socket.uid);

        for (const room of [...rooms.values()]) {
            const leaverIndex = room.players.findIndex(p => p.socketId === socket.id);
            if (leaverIndex !== -1) finishByWalkover(room, leaverIndex);
        }
    });
});

/* =========================================================================
   ECONOMÍA — Endpoints seguros
   ========================================================================= */
app.post('/api/buy-pack', async (req, res) => {
    try {
        const { userId, packType } = req.body;
        // Require auth header for production:
        const token = req.headers.authorization?.split('Bearer ')[1];
        if (!token) return res.status(401).json({ error: "No token provided" });
        const decodedToken = await admin.auth().verifyIdToken(token);
        if (decodedToken.uid !== userId) return res.status(403).json({ error: "Unauthorized" });
        
        if (!userId || !packType) {
            return res.status(400).json({ error: "Missing parameters" });
        }

        const packPrices = {
            'basic': 15000000,
            'premium': 1500
        };

        if (packPrices[packType] === undefined) {
            return res.status(400).json({ error: "Invalid pack type" });
        }

        const cost = packPrices[packType];
        
        const result = await db.runTransaction(async (transaction) => {
            const economyRef = db.collection('users').doc(userId).collection('data').doc('economy');
            const doc = await transaction.get(economyRef);
            
            if (!doc.exists) {
                throw new Error("Economy data not found");
            }
            
            const economyData = doc.data();
            let coins = economyData.coins || 0;
            let prem = economyData.prem || 0;
            
            if (packType === 'basic') {
                if (coins < cost) throw new Error("Not enough coins");
                coins -= cost;
            } else if (packType === 'premium') {
                if (prem < cost) throw new Error("Not enough premium coins");
                prem -= cost;
            }
            
            const drawnPlayers = [];
            for (let i = 0; i < 3; i++) {
                const randomPlayer = PLAYERS_DB[Math.floor(Math.random() * PLAYERS_DB.length)];
                drawnPlayers.push(randomPlayer.id);
            }
            
            transaction.update(economyRef, { coins, prem });
            
            const squadRef = db.collection('users').doc(userId).collection('data').doc('squad');
            const squadDoc = await transaction.get(squadRef);
            
            let roster = [];
            if (squadDoc.exists) {
                roster = squadDoc.data().roster || [];
            }
            
            const newPlayers = drawnPlayers.map(id => {
                const p = PLAYERS_DB.find(x => x.id === id);
                return { ...p, uniqueId: p.id + '_' + Date.now() + Math.random().toString(36).substr(2, 5) };
            });
            
            roster.push(...newPlayers);
            transaction.set(squadRef, { roster }, { merge: true });
            
            return { drawnPlayers: newPlayers, coins, prem };
        });
        
        res.json({ success: true, ...result });

    } catch (error) {
        console.error("Pack error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/buy-player', async (req, res) => {
    try {
        const { userId, playerId, currency } = req.body;
        const token = req.headers.authorization?.split('Bearer ')[1];
        if (!token) return res.status(401).json({ error: "No token provided" });
        const decodedToken = await admin.auth().verifyIdToken(token);
        if (decodedToken.uid !== userId) return res.status(403).json({ error: "Unauthorized" });

        if (!userId || !playerId || !currency) {
            return res.status(400).json({ error: "Missing parameters" });
        }

        const playerToBuy = PLAYERS_DB.find(p => p.id === playerId);
        if (!playerToBuy) {
            return res.status(404).json({ error: "Player not found" });
        }

        const cost = currency === 'basic' ? playerToBuy.priceBasic : playerToBuy.pricePrem;

        const result = await db.runTransaction(async (transaction) => {
            const economyRef = db.collection('users').doc(userId).collection('data').doc('economy');
            const doc = await transaction.get(economyRef);
            
            if (!doc.exists) {
                throw new Error("Economy data not found");
            }
            
            const economyData = doc.data();
            let coins = economyData.coins || 0;
            let prem = economyData.prem || 0;
            
            if (currency === 'basic') {
                if (coins < cost) throw new Error("Not enough coins");
                coins -= cost;
            } else if (currency === 'premium') {
                if (prem < cost) throw new Error("Not enough premium coins");
                prem -= cost;
            } else {
                throw new Error("Invalid currency");
            }
            
            transaction.update(economyRef, { coins, prem });
            
            const squadRef = db.collection('users').doc(userId).collection('data').doc('squad');
            const squadDoc = await transaction.get(squadRef);
            
            let roster = [];
            if (squadDoc.exists) {
                roster = squadDoc.data().roster || [];
            }
            
            const newPlayer = { ...playerToBuy, uniqueId: playerToBuy.id + '_' + Date.now() + Math.random().toString(36).substr(2, 5) };
            roster.push(newPlayer);
            
            transaction.set(squadRef, { roster }, { merge: true });
            
            return { player: newPlayer, coins, prem };
        });
        
        res.json({ success: true, ...result });

    } catch (error) {
        console.error("Buy player error:", error);
        res.status(500).json({ error: error.message });
    }
});

/* =========================================================================
   ENDPOINTS HTTP DE UTILIDAD
   ========================================================================= */
app.get('/', (req, res) => {
    res.json({
        server: 'Inafuma y Beben — PvP Server',
        status: 'online',
        playersOnline: io.engine.clientsCount,
        activeRooms: rooms.size,
        waitingNormal: waitingNormal ? 1 : 0,
        waitingRanked: waitingRanked ? 1 : 0
    });
});

app.get('/status', (req, res) => {
    res.json({
        playersOnline: io.engine.clientsCount,
        activeRooms: rooms.size,
        waitingNormal: waitingNormal ? 1 : 0,
        waitingRanked: waitingRanked ? 1 : 0
    });
});

/* =========================================================================
   ARRANCAR SERVIDOR
   ========================================================================= */
server.listen(PORT, () => {
    console.log('');
    console.log('=========================================');
    console.log('  ⚽ INAFUMA Y BEBEN — PvP SERVER');
    console.log('=========================================');
    console.log(`  🌐 HTTP:      http://localhost:${PORT}`);
    console.log(`  🔌 WebSocket: ws://localhost:${PORT}`);
    console.log('  📡 Esperando jugadores...');
    console.log('=========================================');
    console.log('');
});
