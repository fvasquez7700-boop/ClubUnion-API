const jugadores = [];
let siguienteId = 1;

function validarJugador(datos) {
    return datos &&
        typeof datos.nombre === "string" &&
        datos.nombre.trim().length >= 3 && datos.nombre.trim().length <= 100 &&
        Number.isInteger(datos.edad) &&
        datos.edad > 0 && datos.edad <= 100 &&
        typeof datos.posicion === "string" &&
        ["Punta receptor","Central","Opuesto","Armador","L\u00edbero"].includes(datos.posicion.trim());
}

function listarJugadores() {
    return jugadores.map(j => ({ ...j }));
}

function registrarJugador(datos) {
    if (!validarJugador(datos)) {
        return { estado: 400, mensaje: "Datos invalidos" };
    }

    const jugador = {
        id: siguienteId++,
        nombre: datos.nombre.trim(),
        edad: datos.edad,
        posicion: datos.posicion.trim()
    };

    jugadores.push(jugador);

    return { estado: 201, jugador: { ...jugador } };
}

function actualizarJugador(id, datos) {
    if (!validarJugador(datos)) {
        return { estado: 400, mensaje: "Datos invalidos" };
    }

    const jugador = jugadores.find(j => j.id === id);

    if (!jugador) {
        return { estado: 404, mensaje: "Jugador no encontrado" };
    }

    jugador.nombre = datos.nombre.trim();
    jugador.edad = datos.edad;
    jugador.posicion = datos.posicion.trim();

    return { estado: 200, jugador: { ...jugador } };
}

function eliminarJugador(id) {
    const indice = jugadores.findIndex(j => j.id === id);

    if (indice === -1) {
        return { estado: 404, mensaje: "Jugador no encontrado" };
    }

    jugadores.splice(indice, 1);

    return { estado: 200, mensaje: "Jugador eliminado" };
}

module.exports = {
    validarJugador,
    listarJugadores,
    registrarJugador,
    actualizarJugador,
    eliminarJugador
};
