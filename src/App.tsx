import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TarjetaAlumno from "./components/TarjetaAlumno";
import "./App.css";

const alumnos = [
  { id: 1, nombre: "Juan Pérez", carrera: "Sistemas", semestre: 8 },
  { id: 2, nombre: "María López", carrera: "Informática", semestre: 6 },
  { id: 3, nombre: "Carlos Ruiz", carrera: "Sistemas", semestre: 9 },
];

const cursos: { id: number; nombre: string }[] = [];

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [enAlumnos, setEnAlumnos] = useState(
    () => window.location.hash === "#alumnos"
  );

  useEffect(() => {
    const actualizarVista = () => {
      setEnAlumnos(window.location.hash === "#alumnos");
    };

    window.addEventListener("hashchange", actualizarVista);

    return () => {
      window.removeEventListener("hashchange", actualizarVista);
    };
  }, []);;

  const totalCarreras = new Set(alumnos.map((alumno) => alumno.carrera)).size;

  const indicadores = [
    { etiqueta: "Alumnos inscritos", total: alumnos.length },
    { etiqueta: "Carreras", total: totalCarreras },
    { etiqueta: "Cursos", total: cursos.length },
  ];

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar />

      <main className="contenedor">
        <header className="encabezado">
          <div>
            <h1>{enAlumnos ? "Alumnos" : "Sistema de alumnos"}</h1>
            <p>{enAlumnos ? "Listado de alumnos inscritos" : "Resumen académico"}</p>
          </div>

          <button
            type="button"
            className="modo-btn"
            onClick={() => setDarkMode((temaActual) => !temaActual)}
            aria-pressed={darkMode}
          >
            {darkMode ? "☀️ Modo claro" : "🌙 Modo oscuro"}
          </button>
        </header>

        {enAlumnos ? (
          <div className="lista-tarjetas">
            {alumnos.map((alumno) => (
              <TarjetaAlumno
                key={alumno.id}
                nombre={alumno.nombre}
                carrera={alumno.carrera}
                semestre={alumno.semestre}
              />
            ))}
          </div>
        ) : (
          <dl className="resumen-academico" aria-label="Resumen académico">
            {indicadores.map(({ etiqueta, total }) => (
              <div className="indicador-academico" key={etiqueta}>
                <dt>{etiqueta}</dt>
                <dd>{total}</dd>
              </div>
            ))}
          </dl>
        )}
      </main>
    </div>
  );
}

export default App;