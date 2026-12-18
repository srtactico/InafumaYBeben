const test = require('node:test');
const assert = require('node:assert/strict');
const { cargarJuego } = require('./cargar-juego');

test('el marcador coincide con los goles registrados en 40 partidos', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    for (let i = 0; i < 40; i++) {
        juego.recuperarPlantilla();
        juego.ejecutar('if (state.stats.matchday > 38) startNewSeason()');
        const p = juego.jugarPartido();
        const goles = lado => p.events.filter(e => e.text.startsWith('GOL') && e.side === lado).length;
        assert.equal(goles('home'), p.isHome ? p.mG : p.oG);
        assert.equal(goles('away'), p.isHome ? p.oG : p.mG);
        assert.ok(p.stats.hSot <= p.stats.hShots && p.stats.aSot <= p.stats.aShots, 'más tiros a puerta que tiros');
        assert.equal(p.stats.hPoss + p.stats.aPoss, 100);
    }
});

test('las probabilidades nunca son negativas, ni con equipos muy desiguales', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    for (const ovr of [1, 50, 99, 300]) {
        juego.ejecutar(`state.league.forEach(t => { if (!t.isUser) t.ovr = ${ovr}; }); launchMatch();`);
        const { myProb, oppProb } = juego.ejecutar('matchState');
        assert.ok(myProb > 0 && oppProb > 0, `probabilidades ${myProb} y ${oppProb}`);
    }
});

test('no se puede jugar con un titular lesionado o sancionado', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    assert.equal(juego.ejecutar('getLineupProblem()'), null);
    juego.ejecutar('state.roster.find(p => p.id === state.lineup[3]).injuryMatches = 2');
    assert.match(juego.ejecutar('getLineupProblem()'), /lesionado/);
    juego.recuperarPlantilla();
    juego.ejecutar('state.roster.find(p => p.id === state.lineup[3]).suspension = 1');
    assert.match(juego.ejecutar('getLineupProblem()'), /sancionado/);
});

test('una expulsión cumple sus partidos a partir de la siguiente jornada', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar(`
        launchMatch();
        state.roster[0].suspension = 2;
        matchState.sanctioned.add(state.roster[0].id);
        matchState.yellowBans.add(state.roster[1].id);
        state.roster[2].suspension = 1;
        finishMatch(1, 0);
    `);
    assert.equal(juego.ejecutar('[0, 1, 2].map(i => state.roster[i].suspension).join()'), '2,1,0');
});

test('un cambio en el descanso queda apuntado y no da error', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar('launchMatch(); recordUserSubstitution(state.roster[0].id, state.roster[1].id)');
    assert.match(juego.ejecutar('matchState.events[0].text'), /^Entra .+, sale .+/);
});

test('los nombres de otros jugadores no pueden meter código en la página', () => {
    const juego = cargarJuego();
    const limpio = juego.ejecutar('escapeHTML(`<img src=x onerror="a(\'b\')">`)');
    assert.doesNotMatch(limpio, /[<>"']/);
});

test('un expulsado no se puede sustituir en el descanso', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar(`
        state.roster.push({ ...PLAYERS_DB.find(p => !state.roster.some(r => r.id === p.id)) });
        launchMatch();
        rojo = state.lineup[3];
        state.roster.find(p => p.id === rojo).suspension = 2;
        matchState.sanctioned.add(rojo);
        autoFillLineup();
    `);
    assert.equal(juego.ejecutar('state.lineup[3] === rojo'), true);
    assert.equal(juego.ejecutar('getStartingXI().length'), 10);

    juego.ejecutar('dragSrc = { id: state.roster[11].id, slot: null }; dropOnPitch({ preventDefault() { } }, 3)');
    juego.ejecutar('dragSrc = { id: rojo, slot: 3 }; dropOnBench({ preventDefault() { } })');
    assert.equal(juego.ejecutar('getStartingXI().length'), 10);
});

test('no empieza un partido local si ya hay uno contra otro jugador', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar("pvpRoomId = 'sala'; selectMatchSpeed('normal')");
    assert.equal(juego.ejecutar('localMatchActive'), false);
});
