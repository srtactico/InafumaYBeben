// Carga app.js dentro de Node con una página, un Firebase y unos relojes de mentira.
// Así se prueba el código real del juego sin navegador y sin tocar los datos de nadie.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const codigo = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function crearElemento() {
    const clases = new Set();
    return {
        style: {}, dataset: {}, options: [], children: [], value: '', innerHTML: '', textContent: '',
        classList: {
            add: (...c) => c.forEach(x => clases.add(x)),
            remove: (...c) => c.forEach(x => clases.delete(x)),
            contains: c => clases.has(c),
            toggle: (c, si = !clases.has(c)) => { if (si) clases.add(c); else clases.delete(c); }
        },
        addEventListener() { }, removeEventListener() { }, setAttribute() { }, removeAttribute() { }, getAttribute: () => null,
        appendChild() { }, remove() { }, click() { }, focus() { }, load() { }, pause() { },
        play: () => Promise.resolve(),
        querySelector: () => crearElemento(), querySelectorAll: () => [], closest: () => null,
        getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() { } }), set: () => true }),
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 })
    };
}

function cargarJuego() {
    const elementos = new Map();
    const porId = id => {
        if (!elementos.has(id)) elementos.set(id, crearElemento());
        return elementos.get(id);
    };

    // Firebase de mentira: guarda los documentos en un Map
    const documentos = new Map();
    const firebase = { usuario: null, fallarLectura: false, escrituras: 0 };
    const copia = v => JSON.parse(JSON.stringify(v));
    const doc = id => ({
        async get() {
            if (firebase.fallarLectura) throw new Error('sin conexión');
            return { exists: documentos.has(id), data: () => copia(documentos.get(id)) };
        },
        async set(datos, opciones) {
            firebase.escrituras++;
            const nuevo = copia(datos);
            if (!opciones) {
                documentos.set(id, nuevo);
                return;
            }
            const actual = documentos.get(id) || {};
            opciones.mergeFields.forEach(campo => { actual[campo] = nuevo[campo]; });
            documentos.set(id, actual);
        },
        async update(datos) { Object.assign(documentos.get(id), copia(datos)); }
    });
    const auth = { get currentUser() { return firebase.usuario; }, onAuthStateChanged() { } };
    const firestore = () => ({ collection: () => ({ doc }) });
    firestore.FieldValue = {};

    // Relojes de mentira: los setInterval se ejecutan a mano
    const intervalos = new Map();
    let siguienteId = 1;
    const guardado = new Map();
    const contexto = {
        console: { log() { }, warn() { }, error() { }, info() { } },
        document: {
            getElementById: porId, querySelector: () => crearElemento(), querySelectorAll: () => [],
            createElement: crearElemento, addEventListener() { }, body: crearElemento(), documentElement: crearElemento()
        },
        localStorage: {
            getItem: k => guardado.has(k) ? guardado.get(k) : null,
            setItem: (k, v) => guardado.set(k, String(v)),
            removeItem: k => guardado.delete(k)
        },
        location: { hostname: 'localhost', reload() { } },
        navigator: {}, Audio: crearElemento, matchMedia: () => ({ matches: false, addEventListener() { } }),
        firebase: { initializeApp() { }, auth: () => auth, firestore },
        setInterval: fn => { intervalos.set(siguienteId, fn); return siguienteId++; },
        clearInterval: id => intervalos.delete(id),
        setTimeout: () => 0, clearTimeout() { }, requestAnimationFrame: () => 0, cancelAnimationFrame() { },
        addEventListener() { }, innerWidth: 1280, innerHeight: 800
    };
    contexto.window = contexto;
    vm.createContext(contexto);
    vm.runInContext(codigo, contexto, { filename: 'app.js' });

    const ejecutar = texto => vm.runInContext(texto, contexto);
    return {
        ejecutar, porId, firebase, documentos,
        // Crea un club listo para jugar
        nuevoClub() {
            firebase.usuario = { uid: 'prueba' };
            ejecutar(`
                state = cleanState({ auth: { user: 'prueba' }, team: { name: 'Club Prueba', manager: 'Míster', shape: 'shape-shield', c1: '#ff0000', c2: '#0000ff', pattern: 'solid' } });
                state.inbox = [];
                stateUid = 'prueba';
                generateFixtures(state);
            `);
        },
        // Juega el partido de la jornada hasta el final, minuto a minuto
        jugarPartido() {
            ejecutar('launchMatch()');
            for (let tope = 0; tope < 200 && ejecutar('matchState.phase') !== 'final'; tope++) {
                if (ejecutar('matchState.phase') === 'halftime') ejecutar('resumeMatch()');
                const minuto = intervalos.get(ejecutar('matchState.interval'));
                if (!minuto) throw new Error('El partido se ha parado');
                minuto();
            }
            return ejecutar('localMatchActive = false; matchState');
        },
        // Deja al equipo en condiciones de jugar la siguiente jornada
        recuperarPlantilla() {
            ejecutar('state.roster.forEach(p => { p.con = 100; p.injuryMatches = 0; p.suspension = 0; })');
        }
    };
}

module.exports = { cargarJuego };
