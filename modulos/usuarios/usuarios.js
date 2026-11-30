const bcrypt = require("bcryptjs");

const usuarios = [];

function validarUsuario(usuario, contrasena) {
    return typeof usuario === "string" &&
        usuario.trim().length >= 3 && usuario.trim().length <= 50 &&
        typeof contrasena === "string" &&
        contrasena.length >= 8 && Buffer.byteLength(contrasena, "utf8") <= 72;
}

async function registrarUsuario(usuario, contrasena) {
    if (!validarUsuario(usuario, contrasena)) {
        return { estado: 400, mensaje: "Datos invalidos" };
    }

    usuario = usuario.trim();

    if (usuarios.some(u => u.usuario === usuario)) {
        return { estado: 409, mensaje: "El usuario ya existe" };
    }

    const hash = await bcrypt.hash(contrasena, 10);

    usuarios.push({ usuario, contrasena: hash });

    return { estado: 201, mensaje: "Usuario registrado correctamente" };
}

async function iniciarSesion(usuario, contrasena) {
    if (!validarUsuario(usuario, contrasena)) {
        return { estado: 400, mensaje: "Datos invalidos" };
    }

    const encontrado = usuarios.find(
        u => u.usuario === usuario.trim()
    );

    if (!encontrado ||
        !(await bcrypt.compare(contrasena, encontrado.contrasena))) {
        return { estado: 401, mensaje: "Credenciales incorrectas" };
    }

    return { estado: 200, mensaje: "Inicio de sesion correcto" };
}

module.exports = {
    validarUsuario,
    registrarUsuario,
    iniciarSesion
};
