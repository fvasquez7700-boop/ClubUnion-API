import { useState } from "react";
import "./App.css";

const API = "http://localhost:3000";

function App() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [sesion, setSesion] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [jugadores, setJugadores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [posicion, setPosicion] = useState("");
  const [editando, setEditando] = useState(null);

  async function peticion(ruta, metodo = "GET", datos) {
    const respuesta = await fetch(API + ruta, {
      method: metodo,
      headers: {
        "Content-Type": "application/json"
      },
      body: datos ? JSON.stringify(datos) : undefined
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje || "Error en la solicitud");
    }

    return resultado;
  }

  async function autenticar(ruta) {
    try {
      const datos = await peticion(ruta, "POST", {
        usuario,
        contrasena
      });

      setMensaje(datos.mensaje);

      if (ruta === "/login") {
        setSesion(true);
        setContrasena("");
        await consultarJugadores();
      }
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function consultarJugadores() {
    try {
      const datos = await peticion("/jugadores");
      setJugadores(datos.jugadores);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function guardarJugador(e) {
    e.preventDefault();

    try {
      const datos = {
        nombre,
        edad: Number(edad),
        posicion
      };

      if (editando !== null) {
        await peticion(
          "/jugadores/" + editando,
          "PUT",
          datos
        );
        setMensaje("Jugador actualizado correctamente");
      } else {
        await peticion("/jugadores", "POST", datos);
        setMensaje("Jugador registrado correctamente");
      }

      limpiarFormulario();
      await consultarJugadores();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  function limpiarFormulario() {
    setNombre("");
    setEdad("");
    setPosicion("");
    setEditando(null);
  }

  function editarJugador(jugador) {
    setNombre(jugador.nombre);
    setEdad(jugador.edad);
    setPosicion(jugador.posicion);
    setEditando(jugador.id);
  }

  async function eliminarJugador(id) {
    if (!window.confirm("¿Eliminar este jugador?")) return;

    try {
      await peticion("/jugadores/" + id, "DELETE");
      setMensaje("Jugador eliminado correctamente");
      limpiarFormulario();
      await consultarJugadores();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div className="contenedor">
      <header>
        <h1>🏐 Club Unión Vóley</h1>
        <p>Sistema de gestión deportiva</p>
      </header>

      {!sesion ? (
        <section className="panel">
          <h2>Acceso al sistema</h2>

          <input
            placeholder="Usuario"
            value={usuario}
            onChange={e => setUsuario(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={contrasena}
            onChange={e => setContrasena(e.target.value)}
          />

          <button onClick={() => autenticar("/registro")}>
            Registrar usuario
          </button>

          <button onClick={() => autenticar("/login")}>
            Iniciar sesión
          </button>
        </section>
      ) : (
        <>
          <section className="panel">
            <h2>Bienvenido, {usuario}</h2>

            <button onClick={() => {
              setSesion(false);
              setMensaje("");
              limpiarFormulario();
            }}>
              Cerrar sesión
            </button>
          </section>

          <section className="panel">
            <h2>
              {editando !== null
                ? "Editar jugador"
                : "Registrar jugador"}
            </h2>

            <form onSubmit={guardarJugador}>
              <input
                placeholder="Nombre completo"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Edad"
                min="1"
                value={edad}
                onChange={e => setEdad(e.target.value)}
                required
              />

              <select
                value={posicion}
                onChange={e => setPosicion(e.target.value)}
                required
              >
                <option value="">Seleccionar posición</option>
                <option>Punta receptor</option>
                <option>Central</option>
                <option>Opuesto</option>
                <option>Armador</option>
                <option>Líbero</option>
              </select>

              <button type="submit">
                Guardar jugador
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
              >
                Limpiar
              </button>
            </form>
          </section>

          <section className="panel">
            <h2>Jugadores registrados</h2>

            <button onClick={consultarJugadores}>
              Actualizar listado
            </button>

            <div className="tabla">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Edad</th>
                    <th>Posición</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {jugadores.map(j => (
                    <tr key={j.id}>
                      <td>{j.id}</td>
                      <td>{j.nombre}</td>
                      <td>{j.edad}</td>
                      <td>{j.posicion}</td>
                      <td>
                        <button onClick={() => editarJugador(j)}>
                          Editar
                        </button>

                        <button
                          className="eliminar"
                          onClick={() => eliminarJugador(j.id)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {mensaje && (
        <p className="mensaje">{mensaje}</p>
      )}

      <footer>
        Club Unión Vóley | Proyecto formativo SENA
      </footer>
    </div>
  );
}

export default App;