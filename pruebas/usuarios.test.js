const test = require("node:test");
const assert = require("node:assert/strict");

const usuarios = require("../modulos/usuarios/usuarios");

test("Validar usuario correcto", () => {
    assert.equal(
        usuarios.validarUsuario("felipe", "Voley12345"),
        true
    );
});

test("Rechazar contrasena corta", () => {
    assert.equal(
        usuarios.validarUsuario("felipe", "123"),
        false
    );
});

test("Registrar usuario correctamente", async () => {
    const resultado = await usuarios.registrarUsuario(
        "felipe1", "Voley12345"
    );

    assert.equal(resultado.estado, 201);
});

test("Iniciar sesion correctamente", async () => {
    await usuarios.registrarUsuario(
        "felipe2", "Voley12345"
    );

    const resultado = await usuarios.iniciarSesion(
        "felipe2", "Voley12345"
    );

    assert.equal(resultado.estado, 200);
});

test("Rechazar credenciales incorrectas", async () => {
    await usuarios.registrarUsuario(
        "felipe3", "Voley12345"
    );

    const resultado = await usuarios.iniciarSesion(
        "felipe3", "Incorrecta123"
    );

    assert.equal(resultado.estado, 401);
});

test("Rechazar usuario duplicado", async () => {
    await usuarios.registrarUsuario(
        "felipe4", "Voley12345"
    );

    const resultado = await usuarios.registrarUsuario(
        "felipe4", "Voley12345"
    );

    assert.equal(resultado.estado, 409);
});test("Rechazar usuario demasiado largo", () => { assert.equal(usuarios.validarUsuario("A".repeat(51), "Voley12345"), false); });
test("Rechazar contrasena demasiado larga", () => { assert.equal(usuarios.validarUsuario("felipe", "A".repeat(73)), false); });
