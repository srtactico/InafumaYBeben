// Prueba backend/server.js con conexiones de mentira: no usa red ni Firebase.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PLAYERS_DB } = require('../tools/players_db.js');

const codigo = fs.readFileSync(path.join(__dirname, '..', 'backend', 'server.js'), 'utf8');

function arrancarServidor() {
    const sockets = new Map();
    const relojes = new Map();
    let alConectar;
    let siguiente = 1;
    const crearReloj = repetir => (fn, ms) => { relojes.set(siguiente, { fn, ms, repetir }); return siguiente++; };
    const parar = id => relojes.delete(id);

    class Server {
        constructor() { this.sockets = { sockets }; }
        on(_, fn) { alConectar = fn; }
        to(destino) {
            return { emit: (ev, d) => sockets.forEach(s => { if (s.id === destino || s.salas.has(destino)) s.emit(ev, d); }) };
        }
    }
    const express = () => ({ use() { }, get() { }, post() { } });
    express.json = () => () => { };
    const modulos = {
        express, http: { createServer: () => ({ listen() { } }) }, 'socket.io': { Server }, cors: () => () => { },
        'firebase-admin': { initializeApp() { }, credential: { cert() { } }, firestore: () => ({}), auth: () => ({}) },
        '../tools/players_db.js': { PLAYERS_DB }
    };
    const proceso = { env: { FIREBASE_SERVICE_ACCOUNT: '{}' }, exit() { }, on() { } };
    const consola = { log() { }, error() { }, warn() { } };
    new Function('require', 'process', 'console', 'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', codigo)(
        m => modulos[m], proceso, consola, crearReloj(true), parar, crearReloj(false), parar);

    return {
        conectar(nombre) {
            const oyentes = {};
            const s = {
                id: nombre, connected: true, salas: new Set(), recibido: [],
                on: (ev, fn) => { oyentes[ev] = fn; },
                emit: (ev, d) => s.recibido.push([ev, d]),
                join: r => s.salas.add(r),
                leave: r => s.salas.delete(r),
                enviar: (ev, d) => oyentes[ev](d),
                salir: () => { s.connected = false; sockets.delete(nombre); oyentes.disconnect(); },
                ultimo: ev => s.recibido.filter(([e]) => e === ev).at(-1)?.[1],
                veces: ev => s.recibido.filter(([e]) => e === ev).length
            };
            sockets.set(nombre, s);
            alConectar(s);
            return s;
        },
        // Hace sonar una vez los relojes activos que cumplan el filtro
        tic(filtro) {
            for (const [id, r] of [...relojes]) {
                if (!relojes.has(id) || !filtro(r)) continue;
                if (!r.repetir) relojes.delete(id);
                r.fn();
            }
        },
        partidosEnMarcha: () => [...relojes.values()].filter(r => r.repetir).length
    };
}

// El saque inicial (3 s) y cada minuto del partido; no el final automático del descanso
const esPartido = r => r.repetir || r.ms === 3000;

function equipo(extra = {}) {
    const roster = PLAYERS_DB.slice(0, 11).map(p => ({ ...p }));
    return { teamName: 'Equipo', managerName: 'M', roster, lineup: roster.map(p => p.id), ...extra };
}

function jugarHasta(servidor, socket, evento) {
    for (let i = 0; i < 60 && !socket.veces(evento); i++) servidor.tic(esPartido);
    assert.ok(socket.veces(evento), `no llega ${evento}`);
}

test('clasificatorio y normal no se mezclan', () => {
    const s = arrancarServidor();
    const [a, b, c] = ['a', 'b', 'c'].map(s.conectar);
    a.enviar('join_lobby', equipo({ mode: 'multiplayer-ranked' }));
    b.enviar('join_lobby', equipo({ mode: 'multiplayer-normal' }));
    assert.equal(a.veces('match_start') + b.veces('match_start'), 0);
    c.enviar('join_lobby', equipo({ mode: 'multiplayer-ranked' }));
    assert.equal(a.ultimo('match_start').mode, 'multiplayer-ranked');
    assert.equal(c.veces('match_start'), 1);
});

test('partido completo: la 2ª parte espera a los dos y el marcador cuadra', () => {
    const s = arrancarServidor();
    const [a, b] = ['a', 'b'].map(s.conectar);
    a.enviar('join_lobby', equipo());
    b.enviar('join_lobby', equipo());
    const { roomId } = a.ultimo('match_start');
    jugarHasta(s, a, 'match_halftime');
    a.enviar('match_halftime_action', { roomId, action: 'animar' });
    a.enviar('resume_match', { roomId });
    a.enviar('resume_match', { roomId });
    assert.equal(a.veces('match_resume'), 0, 'uno solo no puede reanudar');
    b.enviar('resume_match', { roomId });
    b.enviar('resume_match', { roomId });
    assert.equal(a.veces('match_resume'), 1);
    assert.equal(s.partidosEnMarcha(), 1, 'un solo reloj de partido');
    jugarHasta(s, a, 'match_result');
    const fin = a.ultimo('match_result');
    assert.equal(a.veces('match_goal'), fin.homeGoals + fin.awayGoals);
    assert.equal(b.veces('match_result'), 1);
    assert.equal(s.partidosEnMarcha(), 0);
});

test('los cambios del descanso cuentan en la 2ª parte y no permiten trampas', () => {
    const s = arrancarServidor();
    const [a, b] = ['a', 'b'].map(s.conectar);
    a.enviar('join_lobby', equipo());
    b.enviar('join_lobby', equipo());
    const { roomId } = a.ultimo('match_start');
    const enviar = (socket, team) => socket.enviar('match_halftime_lineup', { roomId, team });

    // Cambia al primer titular por el jugador 12 y, de paso, intenta mejorar al segundo
    const cambiado = equipo();
    cambiado.roster[0] = { ...PLAYERS_DB[11] };
    cambiado.roster[1].name = 'Tramposo';
    cambiado.lineup = cambiado.roster.map(p => p.id);

    enviar(a, cambiado);
    jugarHasta(s, a, 'match_halftime');
    const expulsados = a.recibido.filter(([ev, d]) => ev === 'match_tick' && d.card?.type === 'red' && d.card.side === 'home').map(([, d]) => d.card.playerId);
    enviar(a, { roster: [], lineup: [] });
    assert.equal(a.ultimo('halftime_response').error, true, 'once incompleto');
    enviar(a, cambiado);
    a.enviar('resume_match', { roomId });
    enviar(a, equipo()); // Ya ha dicho que está listo: no cuenta
    b.enviar('resume_match', { roomId });

    if (expulsados.includes(PLAYERS_DB[0].id)) return assert.equal(b.veces('match_lineup'), 0, 'un expulsado no se cambia');
    const aviso = b.ultimo('match_lineup');
    assert.equal(b.veces('match_lineup'), 1);
    assert.equal(aviso.side, 'home');
    assert.deepEqual(aviso.changes, [{ in: PLAYERS_DB[11].name, out: PLAYERS_DB[0].name }]);
    assert.ok(!aviso.roster.some(p => p.name === 'Tramposo'));
});

test('si un jugador no responde en el descanso, el partido sigue solo', () => {
    const s = arrancarServidor();
    const [a, b] = ['a', 'b'].map(s.conectar);
    a.enviar('join_lobby', equipo());
    b.enviar('join_lobby', equipo());
    jugarHasta(s, a, 'match_halftime');
    s.tic(r => !r.repetir);
    assert.equal(a.veces('match_resume'), 1);
});

test('abandonar da la victoria al rival, pero no antes del saque inicial', () => {
    const s = arrancarServidor();
    const [a, b, c, d] = ['a', 'b', 'c', 'd'].map(s.conectar);
    a.enviar('join_lobby', equipo());
    b.enviar('join_lobby', equipo());
    b.salir();
    assert.equal(a.veces('match_result'), 0);
    assert.equal(a.veces('opponent_disconnected'), 1);

    c.enviar('join_lobby', equipo());
    d.enviar('join_lobby', equipo());
    jugarHasta(s, c, 'match_tick');
    c.salir();
    assert.equal(d.ultimo('match_result').yourRewards.result, 'win');
    assert.equal(d.ultimo('match_result').walkover, true);
    assert.equal(s.partidosEnMarcha(), 0);
});

test('un reto entre amigos solo lo acepta quien lo recibe y es amistoso', () => {
    const s = arrancarServidor();
    const [a, b, intruso] = ['a', 'b', 'x'].map(s.conectar);
    a.enviar('register_user', { uid: 'A' });
    b.enviar('register_user', { uid: 'B' });
    a.enviar('invite_friend', { targetUid: 'B', senderName: 'Ana', team: equipo() });
    assert.equal(b.ultimo('receive_invite').senderName, 'Ana');
    intruso.enviar('respond_invite', { accepted: true, targetSocketId: 'a', team: equipo() });
    assert.equal(a.veces('match_start'), 0);
    b.enviar('respond_invite', { accepted: true, targetSocketId: 'a', team: equipo() });
    assert.equal(a.ultimo('match_start').mode, 'friendly');
    assert.equal(b.ultimo('match_start').you, 'away');
});

test('los datos mal formados o tramposos no tiran el servidor', () => {
    const s = arrancarServidor();
    const a = s.conectar('a');
    const basura = [undefined, null, 5, 'x', [], {}, { roster: [null], lineup: [1] }, { roster: 'x', lineup: {} }, { team: 3 }];
    const eventos = ['join_lobby', 'invite_friend', 'cancel_invite', 'respond_invite', 'resume_match', 'match_halftime_action', 'match_halftime_lineup', 'register_user'];
    for (const ev of eventos) {
        for (const dato of basura) assert.doesNotThrow(() => a.enviar(ev, dato), `${ev} ${JSON.stringify(dato)}`);
    }
    assert.equal(a.veces('lobby_waiting'), 0);

    const lesionado = equipo();
    lesionado.roster[0].injuryMatches = 1;
    a.enviar('join_lobby', lesionado);
    assert.match(a.ultimo('match_error').message, /lesionados/);

    const trampa = equipo();
    trampa.roster.forEach(p => { p.ovr = 9999; p.con = 9999; });
    a.enviar('join_lobby', trampa);
    const b = s.conectar('b');
    b.enviar('join_lobby', equipo());
    assert.ok(b.ultimo('match_start').homeOvr <= 99 * 1.25 + 1);
});
