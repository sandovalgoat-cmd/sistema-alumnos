
import { useState } from "react";
import TarjetaAlumno from "./components/TarjetaAlumno";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const cambiarTema = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>

      {/* Navbar */}
      <Navbar />

      <main className="contenedor">
        <header className="encabezado">
          <div>
            <h1>Sistema de alumnos</h1>
            <p>Listado de alumnos inscritos</p>
          </div>

          <button
            className="modo-btn"
            onClick={cambiarTema}
            aria-pressed={darkMode}
          >
            {darkMode ? "☀️ Modo claro" : "🌙 Modo oscuro"}
          </button>
        </header>

        <div className="lista-tarjetas">
          <TarjetaAlumno
            nombre="Juan Pérez"
            carrera="Sistemas"
            semestre={8}
          />

          <TarjetaAlumno
            nombre="María López"
            carrera="Informática"
            semestre={6}
          />

          <TarjetaAlumno
            nombre="Carlos Ruiz"
            carrera="Sistemas"
            semestre={9}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
