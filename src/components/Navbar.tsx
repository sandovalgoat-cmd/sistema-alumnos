import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="navbar">
      <nav className="navbar-contenedor" aria-label="Navegación principal">
        <a className="navbar-logo" href="#inicio" onClick={cerrarMenu}>
          🎓 Sistema de alumnos
        </a>

        <button
          className="navbar-toggle"
          type="button"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="navbar-enlaces"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? "✕" : "☰"}
        </button>

        <div
          id="navbar-enlaces"
          className={`navbar-enlaces ${menuAbierto ? "abierto" : ""}`}
        >
          <a href="#inicio" onClick={cerrarMenu}>
            Inicio
          </a>

          <a href="#alumnos" onClick={cerrarMenu}>
            Alumnos
          </a>

          <a href="#carreras" onClick={cerrarMenu}>
            Carreras
          </a>

          <a href="#materias" onClick={cerrarMenu}>
            Materias
          </a>

        </div>
      </nav>
    </header>
  );
}