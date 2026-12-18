const test = require('node:test');
const assert = require('node:assert/strict');
const { cargarJuego } = require('./cargar-juego');

function club() {
    const juego = cargarJuego();
    juego.nuevoClub();
    return juego;
}

test('fichar cobra el precio exacto y no deja gastar de más ni repetir jugador', () => {
    const juego = club();
    const p = juego.ejecutar('PLAYERS_DB.find(p => p.priceBasic > 0 && !state.roster.some(r => r.id === p.id))');
    juego.ejecutar(`state.stats.rep = 99999; state.economy.coins = ${p.priceBasic - 1}; buyPlayer(${p.id}, 'basic')`);
    assert.equal(juego.ejecutar('state.economy.coins'), p.priceBasic - 1);
    assert.equal(juego.ejecutar('state.roster.length'), 11);

    juego.ejecutar(`state.economy.coins = ${p.priceBasic * 3}; buyPlayer(${p.id}, 'basic'); buyPlayer(${p.id}, 'basic')`);
    assert.equal(juego.ejecutar('state.economy.coins'), p.priceBasic * 2);
    assert.equal(juego.ejecutar('state.roster.length'), 12);
});

test('vender paga una vez y nunca deja menos de 11 jugadores', () => {
    const juego = club();
    juego.ejecutar('state.roster.push({ ...PLAYERS_DB.find(p => !state.roster.some(r => r.id === p.id)) })');
    const antes = juego.ejecutar('state.economy.coins');
    juego.ejecutar('sellPlayer(state.roster[11].id, 1000); closeConfirm(true); closeConfirm(true);');
    assert.equal(juego.ejecutar('state.economy.coins'), antes + 1000);
    juego.ejecutar('sellPlayer(state.roster[0].id, 1000); closeConfirm(true);');
    assert.equal(juego.ejecutar('state.roster.length'), 11);
    assert.equal(juego.ejecutar('state.economy.coins'), antes + 1000);
});

test('los sobres cobran, entregan las cartas al momento y quedan guardados', () => {
    const juego = club();
    for (const tipo of Object.keys(juego.ejecutar('PACK_CONFIG'))) {
        const { cost, sobres, cardsPerSobre } = juego.ejecutar(`PACK_CONFIG['${tipo}']`);
        const antes = juego.ejecutar('state.roster.length');
        juego.ejecutar(`state.economy.premium = ${cost - 1}; buyPack('${tipo}')`);
        assert.equal(juego.ejecutar('state.economy.premium'), cost - 1, 'sin saldo no se cobra');

        juego.ejecutar(`state.economy.premium = ${cost}; buyPack('${tipo}')`);
        const extra = juego.ejecutar("packRevealState.allBonuses.flat().filter(b => b.type === 'premium').reduce((t, b) => t + b.amount, 0)");
        const total = juego.ejecutar('state.roster.length');
        assert.equal(juego.ejecutar('state.economy.premium'), extra);
        assert.equal(total - antes, sobres * cardsPerSobre);
        assert.equal(juego.documentos.get('prueba').roster.length, total, 'guardado antes de la animación');
        juego.ejecutar('packRevealClose()');
        assert.equal(juego.ejecutar('state.roster.length'), total, 'cerrar no entrega dos veces');
    }
});

test('las apuestas cuadran y rechazan datos no válidos', () => {
    const juego = club();
    const apostar = (partido, hg, ag, cantidad) => {
        const campos = { 'bet-match-select': partido, 'bet-hg': hg, 'bet-ag': ag, 'bet-amount': cantidad, 'bet-currency': 'coins' };
        Object.entries(campos).forEach(([id, v]) => { juego.porId(id).value = String(v); });
        juego.ejecutar('placeBet()');
        return juego.ejecutar('state.activeBets.length');
    };
    const propio = juego.ejecutar('state.nextFixtures.findIndex(f => f.isUserMatch)');
    const otro = juego.ejecutar('state.nextFixtures.findIndex(f => !f.isUserMatch)');
    juego.ejecutar('state.economy.coins = 1000');
    assert.equal(apostar(otro, -1, 0, 100), 0, 'goles negativos');
    assert.equal(apostar(otro, 1, 0, -100), 0, 'cantidad negativa');
    assert.equal(apostar(otro, 1, 0, 1001), 0, 'más de lo que tiene');
    assert.equal(apostar(propio, 1, 0, 100), 0, 'partido propio');
    assert.equal(juego.ejecutar('state.economy.coins'), 1000);
    assert.equal(apostar(otro, 1, 0, 100), 1);
    assert.equal(juego.ejecutar('state.economy.coins'), 900);

    juego.ejecutar('state.economy.coins = 0; launchMatch(); finishMatch(0, 1);');
    const b = juego.ejecutar('state.betHistory[0]');
    const esperado = b.realHG === 1 && b.realAG === 0 ? 'exact' : b.realHG > b.realAG ? 'winner' : 'fail';
    assert.equal(b.result, esperado);
    const premio = { exact: 200, winner: 150, fail: 0 }[esperado];
    assert.equal(juego.ejecutar('state.economy.coins'), 500000 + premio); // 500.000 por perder el partido
});

test('la tienda simulada suma las monedas elegidas una sola vez', () => {
    const juego = club();
    juego.ejecutar('state.economy.premium = 0; claimSelectedPack(); selectPack(500); claimSelectedPack(); claimSelectedPack();');
    assert.equal(juego.ejecutar('state.economy.premium'), 500);
});

test('entrenar no pasa de 99 y el entrenamiento rápido es uno por jornada', () => {
    const juego = club();
    for (const d of ['mon', 'tue', 'wed', 'thu', 'fri']) juego.porId(`train-${d}`).value = 'atk';
    juego.ejecutar('for (let i = 0; i < 30; i++) { state.flags.canTrain = true; executeWeeklyTraining(); }');
    assert.ok(juego.ejecutar('state.roster.every(p => p.ovr <= 99 && TRAINABLE_ATTRIBUTES.every(k => p[k] === undefined || p[k] <= 99))'));
    juego.ejecutar('state.roster.forEach(p => { p.con = 20; }); executeTraining(); executeTraining();');
    assert.ok(juego.ejecutar('state.roster.every(p => p.con === 35)'));
});

test('un jugador vale lo mismo fichado que en un sobre', () => {
    const juego = club();
    juego.ejecutar(`
        fichado = PLAYERS_DB.find(p => p.fcOvr && p.fcOvr !== calcPlayerOVR(p) && !state.roster.some(r => r.id === p.id));
        state.stats.rep = 99999; state.economy.coins = 1e12; buyPlayer(fichado.id, 'basic');
        deMercado = state.roster.pop().ovr;
        grantPackContents([[{ player: fichado }]], []);
    `);
    assert.equal(juego.ejecutar('deMercado'), juego.ejecutar('state.roster.at(-1).ovr'));
});
