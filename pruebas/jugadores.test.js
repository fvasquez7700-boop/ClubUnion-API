const test = require("node:test");
const assert = require("node:assert/strict");

const jugadores = require("../modulos/jugadores/jugadores");

const datos = {
    nombre: "Carlos Perez",
    edad: 20,
    posicion: "Central"
};

test("Validar jugador correcto", () => {
    assert.equal(jugadores.validarJugador(datos), true);
});

test("Rechazar jugador invalido", () => {
    const resultado = jugadores.registrarJugador({
        nombre: "",
        edad: -5,
        posicion: ""
    });

    assert.equal(resultado.estado, 400);
});

test("Registrar jugador", () => {
    const resultado = jugadores.registrarJugador(datos);

    assert.equal(resultado.estado, 201);
});

test("Consultar jugadores", () => {
    const resultado = jugadores.registrarJugador(datos);

    assert.ok(
        jugadores.listarJugadores().some(
            j => j.id === resultado.jugador.id
        )
    );
});

test("Actualizar jugador", () => {
    const nuevo = jugadores.registrarJugador(datos);

    const resultado = jugadores.actualizarJugador(
        nuevo.jugador.id,
        {
            nombre: "Carlos Perez",
            edad: 21,
            posicion: "Opuesto"
        }
    );

    assert.equal(resultado.estado, 200);
    assert.equal(resultado.jugador.edad, 21);
});

test("Eliminar jugador", () => {
    const nuevo = jugadores.registrarJugador(datos);

    const resultado = jugadores.eliminarJugador(
        nuevo.jugador.id
    );

    assert.equal(resultado.estado, 200);
    assert.equal(
        jugadores.listarJugadores().some(
            j => j.id === nuevo.jugador.id
        ),
        false
    );
});

test("Eliminar jugador inexistente", () => {
    const resultado = jugadores.eliminarJugador(-1);

    assert.equal(resultado.estado, 404);
});test("Rechazar edad excesiva", () => { assert.equal(jugadores.registrarJugador({...datos, edad: 150}).estado, 400); });
test("Rechazar posicion invalida", () => { assert.equal(jugadores.registrarJugador({...datos, posicion: "Desconocida"}).estado, 400); });
test("Rechazar nombre largo", () => { assert.equal(jugadores.registrarJugador({...datos, nombre: "A".repeat(101)}).estado, 400); });
