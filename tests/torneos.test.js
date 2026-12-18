const test = require('node:test');
const assert = require('node:assert/strict');
const { cargarJuego } = require('./cargar-juego');

// Prepara un jugador dentro de un torneo con entrada de 100 y una base de datos de mentira
function preparar(torneo) {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar("state.economy.coins = 1000; state.auth.user = 'Yo'; state.competitive.rank = 'Top Global';");
    const bd = { torneo: { status: 'open', currency: 'coins', entryFee: 100, minRank: 'Novato', creatorUid: 'ana', ...torneo }, fallar: false };
    juego.ejecutar('(bd => { currentTournaments = [{ id: "t1", ...bd.torneo }]; db.runTransaction = bd.ejecutar; })')(Object.assign(bd, {
        async ejecutar(cambiar) {
            const cambios = [];
            const tx = {
                get: async () => ({ exists: Boolean(bd.torneo), data: () => ({ ...bd.torneo }) }),
                update: (_, datos) => cambios.push(datos),
                delete: () => cambios.push(null)
            };
            const resultado = await cambiar(tx);
            if (bd.fallar) throw new Error('sin conexión');
            for (const datos of cambios) {
                if (datos === null) bd.torneo = null;
                else if (!datos.economy && bd.torneo) Object.assign(bd.torneo, datos);
            }
            return resultado;
        }
    }));
    return { juego, bd, monedas: () => juego.ejecutar('state.economy.coins') };
}

const soloAna = () => ({ participants: ['ana'], players: { ana: 'Ana' }, prizePool: 100 });
const anaYYo = () => ({ participants: ['ana', 'prueba'], players: { ana: 'Ana', prueba: 'Yo' }, prizePool: 200 });

test('entrar cobra la entrada una vez y la suma al bote', async () => {
    const { juego, bd, monedas } = preparar(soloAna());
    await Promise.all([juego.ejecutar("joinTournament('t1')"), juego.ejecutar("joinTournament('t1')")]);
    await juego.ejecutar("joinTournament('t1')");
    assert.equal(monedas(), 900);
    assert.equal(bd.torneo.prizePool, 200);
    assert.equal(bd.torneo.participants.length, 2);
});

test('no se entra sin monedas ni en un torneo terminado', async () => {
    const pobre = preparar(soloAna());
    pobre.juego.ejecutar('state.economy.coins = 99');
    await pobre.juego.ejecutar("joinTournament('t1')");
    assert.equal(pobre.monedas(), 99);
    assert.equal(pobre.bd.torneo.prizePool, 100);

    const cerrado = preparar({ ...soloAna(), status: 'finished' });
    await cerrado.juego.ejecutar("joinTournament('t1')");
    assert.equal(cerrado.monedas(), 1000);
});

test('salir devuelve la entrada', async () => {
    const { juego, bd, monedas } = preparar(anaYYo());
    await juego.ejecutar("leaveTournament('t1')");
    assert.equal(monedas(), 1100);
    assert.equal(bd.torneo.prizePool, 100);
    assert.equal(bd.torneo.players.prueba, undefined);
});

test('solo el ganador cobra el bote, y una sola vez', async () => {
    const gana = preparar({ ...anaYYo(), status: 'finished', winnerUid: 'prueba' });
    await gana.juego.ejecutar("claimTournamentPrize('t1')");
    await gana.juego.ejecutar("claimTournamentPrize('t1')");
    assert.equal(gana.monedas(), 1200);

    const pierde = preparar({ ...anaYYo(), status: 'finished', winnerUid: 'ana' });
    await pierde.juego.ejecutar("claimTournamentPrize('t1')");
    assert.equal(pierde.monedas(), 1000);
});

test('si falla la conexión no se mueve ninguna moneda', async () => {
    const { juego, bd, monedas } = preparar(soloAna());
    bd.fallar = true;
    await juego.ejecutar("joinTournament('t1')");
    assert.equal(monedas(), 1000);
    assert.equal(bd.torneo.prizePool, 100);
});

test('no se puede borrar un torneo con monedas pendientes de otros', async () => {
    const { juego, bd } = preparar({ ...anaYYo(), creatorUid: 'prueba' });
    await juego.ejecutar("deleteTournament('t1')");
    assert.ok(bd.torneo);
});
