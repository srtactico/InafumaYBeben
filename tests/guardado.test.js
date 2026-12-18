const test = require('node:test');
const assert = require('node:assert/strict');
const { cargarJuego } = require('./cargar-juego');

const usuario = { uid: 'prueba', email: 'prueba@ejemplo.test' };

test('guardar y cargar devuelve la misma partida', async () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.jugarPartido();
    juego.ejecutar('saveState()');
    const antes = JSON.parse(juego.ejecutar('JSON.stringify(state)'));

    const otro = cargarJuego();
    otro.documentos.set('prueba', { ...juego.documentos.get('prueba'), friends: [], friendRequests: [] });
    otro.firebase.usuario = usuario;
    assert.equal(await otro.ejecutar('openUserSession')(usuario), true);
    assert.deepEqual(JSON.parse(otro.ejecutar('JSON.stringify(state)')), antes);
});

test('un error de carga no borra ni cambia los datos guardados', async () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.ejecutar('saveState()');
    const guardado = JSON.stringify(juego.documentos.get('prueba'));

    const otro = cargarJuego();
    otro.documentos.set('prueba', JSON.parse(guardado));
    Object.assign(otro.firebase, { usuario, fallarLectura: true });
    assert.equal(await otro.ejecutar('openUserSession')(usuario), false);
    otro.ejecutar('saveState()');
    assert.equal(otro.firebase.escrituras, 0);
    assert.equal(JSON.stringify(otro.documentos.get('prueba')), guardado);

    // Al reintentar con conexión, la partida sigue ahí
    otro.firebase.fallarLectura = false;
    assert.equal(await otro.ejecutar('openUserSession')(usuario), true);
    assert.equal(otro.ejecutar('state.team.name'), 'Club Prueba');
});

test('guardar no borra las solicitudes de amistad que llegan de otros', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    juego.documentos.set('prueba', { friendRequests: [{ uid: 'ana', username: 'Ana' }], friends: [] });
    juego.ejecutar('saveState()');
    assert.equal(juego.documentos.get('prueba').friendRequests.length, 1);
    assert.equal(juego.documentos.get('prueba').team.name, 'Club Prueba');
});

test('una plantilla corta se completa sin perder jugadores', () => {
    const juego = cargarJuego();
    juego.nuevoClub();
    const copia = JSON.parse(juego.ejecutar('JSON.stringify(state)'));
    copia.roster = copia.roster.slice(0, 8);
    const arreglada = juego.ejecutar('cleanState')(copia);
    const ids = arreglada.roster.map(p => p.id);
    assert.equal(new Set(ids).size, 11);
    assert.ok(copia.roster.slice(0, 8).every(p => ids.includes(p.id)));
    assert.ok(arreglada.lineup.every(id => id === null || ids.includes(id)));
});
