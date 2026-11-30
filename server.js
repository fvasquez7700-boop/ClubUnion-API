const express = require("express");
const cors = require("cors");
const path = require("path");

const usuarios = require("./modulos/usuarios/usuarios");
const jugadores = require("./modulos/jugadores/jugadores");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/registro", async (req, res) => {
    const { usuario, contrasena } = req.body || {};
    const resultado = await usuarios.registrarUsuario(
        usuario, contrasena
    );
    res.status(resultado.estado).json(resultado);
});

app.post("/login", async (req, res) => {
    const { usuario, contrasena } = req.body || {};
    const resultado = await usuarios.iniciarSesion(
        usuario, contrasena
    );
    res.status(resultado.estado).json(resultado);
});

app.get("/jugadores", (req, res) => {
    res.json({ jugadores: jugadores.listarJugadores() });
});

app.post("/jugadores", (req, res) => {
    const resultado = jugadores.registrarJugador(req.body);
    res.status(resultado.estado).json(resultado);
});

app.put("/jugadores/:id", (req, res) => {
    const resultado = jugadores.actualizarJugador(
        Number(req.params.id), req.body
    );
    res.status(resultado.estado).json(resultado);
});

app.delete("/jugadores/:id", (req, res) => {
    const resultado = jugadores.eliminarJugador(
        Number(req.params.id)
    );
    res.status(resultado.estado).json(resultado);
});

app.use(express.static(
    path.join(__dirname, "frontend", "dist")
));

app.listen(3000, () => {
    console.log("Club Union Voley - http://localhost:3000");
});