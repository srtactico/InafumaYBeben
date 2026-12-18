const test = require('node:test');
const assert = require('node:assert/strict');
const { cargarJuego } = require('./cargar-juego');

test('una temporada: 38 jornadas, cada rival dos veces y tabla correcta', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    const tabla = new Map(juego.ejecutar('state.league').map(t => [t.name, { pts: 0, gf: 0, ga: 0, pld: 0 }]));

    for (let jornada = 1; jornada <= 38; jornada++) {
        juego.recuperarPlantilla();
        assert.equal(juego.ejecutar('state.stats.matchday'), jornada);
        juego.jugarPartido();
        const resultados = juego.ejecutar(`state.history['${jornada}']`);
        assert.equal(resultados.length, 10);
        for (const { home, away, hG, aG } of resultados) {
            const h = tabla.get(home.trim() === 'Club Prueba' && !tabla.has(home) ? 'Tú' : home);
            const a = tabla.get(away);
            h.pld++; a.pld++;
            h.gf += hG; h.ga += aG;
            a.gf += aG; a.ga += hG;
            h.pts += hG > aG ? 3 : hG === aG ? 1 : 0;
            a.pts += aG > hG ? 3 : hG === aG ? 1 : 0;
        }
    }

    const veces = {};
    juego.ejecutar('state.playedTeams').forEach(n => { veces[n] = (veces[n] || 0) + 1; });
    assert.equal(Object.keys(veces).length, 19);
    assert.ok(Object.values(veces).every(n => n === 2));

    for (const t of juego.ejecutar('state.league')) {
        assert.deepEqual({ pts: t.pts, gf: t.gf, ga: t.ga, pld: t.pld }, tabla.get(t.name), t.name);
        assert.equal(t.w + t.d + t.l, 38);
    }
});

test('ganar la liga da un solo trofeo aunque se abra varias veces el final', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar('state.stats.matchday = 39; state.league.find(t => t.isUser).pts = 100; endSeason(); endSeason(); endSeason();');
    assert.equal(juego.ejecutar('state.stats.trophies'), 1);
    juego.ejecutar('startNewSeason(); state.league.find(t => t.isUser).pts = 100; endSeason();');
    assert.equal(juego.ejecutar('state.stats.trophies'), 2);
});
