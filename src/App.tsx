import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TarjetaAlumno from "./components/TarjetaAlumno";
import "./App.css";
import "./Materias.css";

type Alumno = {
  id: number;
  matricula: string;
  nombre: string;
  carrera: string;
  semestre: number;
};

const alumnos: Alumno[] = [
  { id: 1, matricula: "2026001", nombre: "Ana López", carrera: "Sistemas", semestre: 5 },
  { id: 2, matricula: "2026002", nombre: "Juan Pérez", carrera: "Sistemas", semestre: 8 },
  { id: 3, matricula: "2026003", nombre: "María López", carrera: "Informática", semestre: 6 },
  { id: 4, matricula: "2026004", nombre: "Carlos Ruiz", carrera: "Sistemas", semestre: 9 },
  { id: 5, matricula: "2026005", nombre: "Lucía Torres", carrera: "Administración", semestre: 5 },
  { id: 6, matricula: "2026006", nombre: "Diego Ramírez", carrera: "Diseño Digital", semestre: 3 },
];

const carreras = [
  { id: 1, nombre: "Sistemas" },
  { id: 2, nombre: "Informática" },
  { id: 3, nombre: "Administración" },
  { id: 4, nombre: "Diseño Digital" },
  { id: 5, nombre: "Ingeniería Industrial" },
];

type Materia = {
  id: number;
  nombre: string;
  carreraId: number;
  semestre: number;
};

const planesPorCarrera: Record<number, string[][]> = {
  // Sistemas
  1: [
    // Semestre 1
    [
      "Programación I",
      "Matemáticas Discretas",
      "Cálculo Diferencial",
      "Álgebra Lineal",
      "Fundamentos de Computación",
      "Lógica Computacional",
      "Comunicación Técnica",
      "Introducción a la Ingeniería de Software",
    ],
    // Semestre 2
    [
      "Estructuras de Datos",
      "Programación Orientada a Objetos",
      "Cálculo Integral",
      "Probabilidad y Estadística",
      "Arquitectura de Computadoras",
      "Análisis de Algoritmos",
      "Control de Versiones y Trabajo Colaborativo",
      "Pruebas Unitarias",
    ],
    // Semestre 3
    [
      "Sistemas Operativos",
      "Redes de Computadoras",
      "Modelado de Datos",
      "Ingeniería de Requisitos",
      "Patrones de Diseño",
      "Desarrollo Web Frontend",
      "Interacción Humano-Computadora",
      "Métodos Numéricos",
    ],
    // Semestre 4
    [
      "Bases de Datos",
      "Desarrollo Web Backend",
      "Diseño de API REST",
      "Programación Concurrente",
      "Arquitectura de Software",
      "Pruebas de Integración",
      "Seguridad en Aplicaciones",
      "Gestión Ágil de Proyectos",
    ],
    // Semestre 5
    [
      "Sistemas Distribuidos",
      "Bases de Datos No Relacionales",
      "Desarrollo Móvil",
      "Contenedores e Integración Continua",
      "Computación en la Nube",
      "Ingeniería de Datos",
      "Inteligencia Artificial Aplicada",
    ],
    // Semestre 6
    [
      "Arquitectura de Microservicios",
      "Sistemas Orientados a Eventos",
      "Observabilidad de Aplicaciones",
      "Seguridad en la Nube",
      "Aprendizaje Automático",
      "Optimización de Rendimiento",
      "Diseño de Sistemas Escalables",
    ],
    // Semestre 7
    [
      "Arquitectura Empresarial",
      "Fiabilidad de Sistemas",
      "Migración de Sistemas Heredados",
      "Gobernanza de Datos",
      "Evaluación de Arquitecturas",
      "Ética y Privacidad en Software",
      "Proyecto Integrador I",
    ],
    // Semestre 8
    [
      "Proyecto Integrador II",
      "Residencia Profesional en Software",
      "Calidad y Auditoría de Software",
      "Dirección de Proyectos Tecnológicos",
      "Gestión de Productos Digitales",
      "Continuidad de Servicios Digitales",
      "Seminario de Ingeniería de Software",
    ],
  ],

  // Informática
  2: [
    // Semestre 1
    [
      "Introducción a la Informática",
      "Hardware y Periféricos",
      "Fundamentos de Programación",
      "Matemáticas para Informática",
      "Sistemas de Numeración",
      "Herramientas de Productividad",
      "Documentación Técnica",
      "Taller de Soporte Informático",
    ],
    // Semestre 2
    [
      "Sistemas Operativos",
      "Programación de Scripts",
      "Fundamentos de Base de Datos",
      "Mantenimiento de Equipos",
      "Electrónica Digital",
      "Fundamentos de Redes",
      "Administración de Archivos y Permisos",
      "Estadística Aplicada a TI",
    ],
    // Semestre 3
    [
      "Redes de Computadoras",
      "Administración de Redes",
      "Administración de Linux",
      "Administración de Windows",
      "Cableado Estructurado",
      "Servicios DNS y DHCP",
      "Soporte Técnico de Segundo Nivel",
      "Consultas SQL",
    ],
    // Semestre 4
    [
      "Administración de Directorios",
      "Virtualización de Servidores",
      "Almacenamiento en Red",
      "Monitoreo de Infraestructura",
      "Redes Inalámbricas",
      "Respaldo y Restauración",
      "Administración de Servidores Web",
      "Seguridad de Sistemas Operativos",
    ],
    // Semestre 5
    [
      "Administración de Infraestructura en la Nube",
      "Automatización de Operaciones",
      "Gestión de Identidades y Accesos",
      "Segmentación de Redes y Firewalls",
      "Administración de Bases de Datos",
      "Servicios de Correo Empresarial",
      "Gestión de Incidentes de TI",
    ],
    // Semestre 6
    [
      "Administración de Contenedores",
      "Infraestructura como Código",
      "Monitoreo de Seguridad",
      "Gestión de Vulnerabilidades",
      "Telemetría y Análisis de Registros",
      "Redes Privadas Virtuales",
      "Inventario de Activos y Configuraciones",
    ],
    // Semestre 7
    [
      "Diseño de Infraestructura Híbrida",
      "Continuidad Operativa",
      "Respuesta a Incidentes",
      "Gestión de Servicios de TI",
      "Auditoría de Infraestructura",
      "Planeación de Capacidad",
      "Proyecto de Infraestructura I",
    ],
    // Semestre 8
    [
      "Proyecto de Infraestructura II",
      "Residencia Profesional en Operaciones de TI",
      "Operación de Plataformas en la Nube",
      "Gobernanza de TI",
      "Gestión de Proveedores Tecnológicos",
      "Evaluación de Costos de Infraestructura",
      "Seminario de Administración Informática",
    ],
  ],

  // Administración
  3: [
    // Semestre 1
    [
      "Fundamentos de Administración",
      "Contabilidad Financiera",
      "Matemáticas para Negocios",
      "Introducción a la Economía",
      "Comunicación Empresarial",
      "Derecho Empresarial",
      "Herramientas Digitales para Negocios",
      "Ética Profesional",
    ],
    // Semestre 2
    [
      "Mercadotecnia",
      "Contabilidad de Costos",
      "Microeconomía",
      "Estadística Empresarial",
      "Comportamiento Organizacional",
      "Diseño de Procesos Administrativos",
      "Matemáticas Financieras",
      "Derecho Laboral",
    ],
    // Semestre 3
    [
      "Gestión de Recursos Humanos",
      "Presupuestos Empresariales",
      "Macroeconomía",
      "Investigación de Mercados",
      "Administración de Compras",
      "Análisis de Estados Financieros",
      "Negociación Empresarial",
      "Métodos de Investigación",
    ],
    // Semestre 4
    [
      "Finanzas Corporativas",
      "Gestión de Operaciones",
      "Administración de Ventas",
      "Reclutamiento y Selección",
      "Derecho Fiscal Empresarial",
      "Gestión de Inventarios",
      "Análisis de Datos para Negocios",
      "Planeación Estratégica",
    ],
    // Semestre 5
    [
      "Evaluación de Proyectos de Inversión",
      "Gestión de la Cadena de Suministro",
      "Mercadotecnia Digital",
      "Compensaciones y Prestaciones",
      "Control Interno",
      "Administración de Capital de Trabajo",
      "Diseño de Indicadores de Gestión",
    ],
    // Semestre 6
    [
      "Desarrollo Organizacional",
      "Gestión de Riesgos Empresariales",
      "Comercio Internacional",
      "Gestión de la Calidad en Servicios",
      "Administración de Relaciones con Clientes",
      "Dirección de Equipos",
      "Emprendimiento y Modelos de Negocio",
    ],
    // Semestre 7
    [
      "Gobierno Corporativo",
      "Auditoría Administrativa",
      "Consultoría Empresarial",
      "Gestión del Cambio Organizacional",
      "Responsabilidad Social Empresarial",
      "Estrategia Comercial",
      "Proyecto Empresarial I",
    ],
    // Semestre 8
    [
      "Proyecto Empresarial II",
      "Residencia Profesional en Administración",
      "Simulación de Decisiones Directivas",
      "Dirección Financiera",
      "Transformación Digital de Negocios",
      "Estrategia de Crecimiento Empresarial",
      "Seminario de Dirección de Empresas",
    ],
  ],

  // Diseño Digital
  4: [
    // Semestre 1
    [
      "Fundamentos del Diseño",
      "Teoría del Color",
      "Dibujo Digital",
      "Composición Visual",
      "Historia del Diseño",
      "Fotografía Básica",
      "Introducción a la Ilustración",
      "Comunicación Visual",
    ],
    // Semestre 2
    [
      "Tipografía",
      "Ilustración Vectorial",
      "Edición Fotográfica",
      "Diseño Editorial",
      "Retículas y Jerarquía Visual",
      "Semiótica de la Imagen",
      "Narrativa Visual",
      "Técnicas de Impresión y Preprensa",
    ],
    // Semestre 3
    [
      "Diseño de Interfaces",
      "Identidad Visual",
      "Prototipado Digital",
      "Animación 2D",
      "Guion y Storyboard",
      "Edición de Video",
      "Modelado 3D",
      "Diseño de Información",
    ],
    // Semestre 4
    [
      "Investigación de Usuarios",
      "Diseño Web Adaptable",
      "Diseño de Interacción",
      "Motion Graphics",
      "Iluminación y Renderizado 3D",
      "Diseño de Empaque",
      "Producción Audiovisual",
      "Accesibilidad Digital",
    ],
    // Semestre 5
    [
      "Sistemas de Diseño",
      "Pruebas de Usabilidad",
      "Dirección de Arte",
      "Diseño de Marca Digital",
      "Animación 3D",
      "Diseño de Contenido",
      "Infografía y Visualización de Datos",
    ],
    // Semestre 6
    [
      "Diseño de Servicios",
      "Narrativas Interactivas",
      "Diseño para Comercio Electrónico",
      "Composición y Posproducción",
      "Diseño de Experiencias Inmersivas",
      "Gestión de Proyectos Creativos",
      "Derechos de Autor y Licencias",
    ],
    // Semestre 7
    [
      "Estrategia de Producto Digital",
      "Diseño de Campañas Multicanal",
      "Evaluación de Experiencia de Usuario",
      "Taller de Dirección Creativa",
      "Diseño Incluyente",
      "Portafolio Digital I",
      "Proyecto de Diseño I",
    ],
    // Semestre 8
    [
      "Proyecto de Diseño II",
      "Residencia Profesional en Diseño Digital",
      "Portafolio Digital II",
      "Presentación de Propuestas a Clientes",
      "Emprendimiento Creativo",
      "Producción de Experiencias Digitales",
      "Seminario de Diseño Contemporáneo",
    ],
  ],

  // Ingeniería Industrial
  5: [
    // Semestre 1
    [
      "Cálculo Diferencial",
      "Álgebra Lineal",
      "Química Industrial",
      "Física Mecánica",
      "Dibujo Técnico",
      "Introducción a la Ingeniería Industrial",
      "Fundamentos de Materiales",
      "Comunicación Técnica",
    ],
    // Semestre 2
    [
      "Probabilidad y Estadística",
      "Procesos de Manufactura",
      "Cálculo Integral",
      "Metrología Industrial",
      "Termodinámica",
      "Diseño Asistido por Computadora",
      "Estudio del Trabajo",
      "Electricidad y Automatismos",
    ],
    // Semestre 3
    [
      "Control de Calidad",
      "Investigación de Operaciones I",
      "Estudio de Tiempos y Movimientos",
      "Ergonomía Industrial",
      "Costos Industriales",
      "Ingeniería de Métodos",
      "Seguridad e Higiene Industrial",
      "Resistencia de Materiales",
    ],
    // Semestre 4
    [
      "Investigación de Operaciones II",
      "Planeación y Control de la Producción",
      "Diseño de Experimentos",
      "Distribución de Planta",
      "Gestión de Inventarios",
      "Mantenimiento Industrial",
      "Logística y Transporte",
      "Ingeniería Económica",
    ],
    // Semestre 5
    [
      "Manufactura Esbelta",
      "Simulación de Procesos Industriales",
      "Gestión de la Cadena de Suministro",
      "Automatización Industrial",
      "Gestión de Sistemas de Calidad",
      "Pronósticos de Demanda",
      "Gestión Ambiental Industrial",
    ],
    // Semestre 6
    [
      "Seis Sigma",
      "Manufactura Integrada por Computadora",
      "Diseño de Celdas de Manufactura",
      "Gestión de Almacenes",
      "Análisis de Confiabilidad",
      "Optimización de Sistemas Productivos",
      "Planeación de Capacidad Industrial",
    ],
    // Semestre 7
    [
      "Industria 4.0",
      "Auditoría de Calidad",
      "Gestión Energética Industrial",
      "Diseño de Redes Logísticas",
      "Evaluación de Proyectos Industriales",
      "Gestión de Riesgos Operativos",
      "Proyecto Industrial I",
    ],
    // Semestre 8
    [
      "Proyecto Industrial II",
      "Residencia Profesional en Ingeniería Industrial",
      "Dirección de Operaciones",
      "Análisis de Datos Industriales",
      "Mejora Continua y Productividad",
      "Gestión del Cambio en Planta",
      "Seminario de Ingeniería Industrial",
    ],
  ],
};

const materias: Materia[] = Object.entries(planesPorCarrera).flatMap(
  ([carreraIdTexto, semestres]) => {
    const carreraId = Number(carreraIdTexto);

    return semestres.flatMap((nombres, indiceSemestre) => {
      const semestre = indiceSemestre + 1;

      return nombres.map((nombre, indiceMateria) => ({
        id: carreraId * 10_000 + semestre * 100 + indiceMateria + 1,
        nombre,
        carreraId,
        semestre,
      }));
    });
  }
);

const secciones = {
  "#inicio": {
    titulo: "Sistema de alumnos",
    descripcion: "Resumen académico",
  },
  "#alumnos": {
    titulo: "Alumnos",
    descripcion: "Listado de alumnos inscritos",
  },
  "#carreras": {
    titulo: "Carreras",
    descripcion: "Catálogo de carreras registradas",
  },
  "#materias": {
    titulo: "Materias",
    descripcion: "Listado de materias registradas",
  },
};

type Vista = keyof typeof secciones;

function leerVista(): Vista {
  const hash = window.location.hash;

  if (hash === "#alumnos" || hash === "#carreras" || hash === "#materias") {
    return hash;
  }

  return "#inicio";
}

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [vista, setVista] = useState(leerVista);
  const [carreraFiltro, setCarreraFiltro] = useState("");
  const [busquedaMateria, setBusquedaMateria] = useState("");
  const [semestreFiltro, setSemestreFiltro] = useState("");
  const [paginaMaterias, setPaginaMaterias] = useState(1);
  const [busquedaAlumno, setBusquedaAlumno] = useState("");
  const [carreraAlumno, setCarreraAlumno] = useState("");
  const [semestreAlumno, setSemestreAlumno] = useState("");


  const [carreraId, setCarreraId] = useState<number | null>(
    carreras[0]?.id ?? null
  );

  const carreraActiva = carreras.find((carrera) => carrera.id === carreraId);

  const materiasCarrera = materias.filter(
    (materia) => materia.carreraId === carreraActiva?.id
  );

  const alumnosInscritos = alumnos.filter(
    (alumno) => alumno.carrera === carreraActiva?.nombre
  ).length;

  const semestres = [
    ...new Set(materiasCarrera.map((materia) => materia.semestre)),
  ].sort((a, b) => a - b);

  useEffect(() => {
    const actualizarVista = () => setVista(leerVista());

    window.addEventListener("hashchange", actualizarVista);
    return () => window.removeEventListener("hashchange", actualizarVista);
  }, []);

  const { titulo, descripcion } = secciones[vista];

  const indicadores = [
    { etiqueta: "Alumnos inscritos", total: alumnos.length },
    { etiqueta: "Carreras registradas", total: carreras.length },
    { etiqueta: "Materias registradas", total: materias.length },
  ];

  const consultaAlumno = normalizar(busquedaAlumno.trim());

  // Los tres criterios se combinan con AND: carrera, semestre y búsqueda
    const alumnosVisibles = alumnos.filter(
      (alumno) =>
        (!carreraAlumno || alumno.carrera === carreraAlumno) &&
        (!semestreAlumno || alumno.semestre === Number(semestreAlumno)) &&
        (normalizar(alumno.nombre).includes(consultaAlumno) ||
          alumno.matricula.includes(consultaAlumno))
    );

    const semestresAlumnos = [...new Set(alumnos.map((a) => a.semestre))].sort(
      (a, b) => a - b
    );

    const limpiarFiltrosAlumnos = () => {
      setBusquedaAlumno("");
      setCarreraAlumno("");
      setSemestreAlumno("");
    };

  const consulta = normalizar(busquedaMateria.trim());
  const materiasVisibles = materias.filter(
    (materia) =>
      (!carreraFiltro || materia.carreraId === Number(carreraFiltro)) &&
      (!semestreFiltro || materia.semestre === Number(semestreFiltro)) &&
      normalizar(materia.nombre).includes(consulta)
  );
  const materiasPorPagina = 12;
  const totalPaginas = Math.ceil(materiasVisibles.length / materiasPorPagina);
  const inicioPagina = (paginaMaterias - 1) * materiasPorPagina;
  const materiasPagina = materiasVisibles.slice(inicioPagina, inicioPagina + materiasPorPagina);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar />

      <main className="contenedor">
        <header className="encabezado">
          <div>
            <h1>{titulo}</h1>
            <p>{descripcion}</p>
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

        {vista === "#inicio" && (
          <dl className="resumen-academico" aria-label="Resumen académico">
            {indicadores.map(({ etiqueta, total }) => (
              <div className="indicador-academico" key={etiqueta}>
                <dt>{etiqueta}</dt>
                <dd>{total}</dd>
              </div>
            ))}
          </dl>
        )}

        {vista === "#alumnos" && (
  <section className="alumnos-panel" aria-label="Búsqueda de alumnos">
    <div className="alumnos-filtros">
      <label>
        Buscar alumno
        <input
          type="search"
          placeholder="Nombre o matrícula"
          value={busquedaAlumno}
          onChange={(evento) => setBusquedaAlumno(evento.target.value)}
        />
      </label>
      <label>
        Carrera
        <select
          value={carreraAlumno}
          onChange={(evento) => setCarreraAlumno(evento.target.value)}
        >
          <option value="">Todas las carreras</option>
          {carreras.map((carrera) => (
            <option key={carrera.id} value={carrera.nombre}>
              {carrera.nombre}
            </option>
          ))}
        </select>
      </label>
      <label>
        Semestre
        <select
          value={semestreAlumno}
          onChange={(evento) => setSemestreAlumno(evento.target.value)}
        >
          <option value="">Todos los semestres</option>
          {semestresAlumnos.map((semestre) => (
            <option key={semestre} value={semestre}>
              Semestre {semestre}
            </option>
          ))}
        </select>
      </label>
      <button type="button" onClick={limpiarFiltrosAlumnos}>
        Limpiar filtros
      </button>
    </div>

    <p role="status">
      {alumnosVisibles.length}{" "}
      {alumnosVisibles.length === 1 ? "alumno" : "alumnos"}
    </p>

    {alumnosVisibles.length === 0 ? (
      <p className="alumnos-vacio">
        No se encontraron alumnos con esos criterios.
      </p>
    ) : (
      <div className="lista-tarjetas">
        {alumnosVisibles.map((alumno) => (
          <TarjetaAlumno
            key={alumno.id}
            matricula={alumno.matricula}
            nombre={alumno.nombre}
            carrera={alumno.carrera}
            semestre={alumno.semestre}
          />
        ))}
      </div>
    )}
  </section>
)}

        {vista === "#carreras" && (
          <section className="carreras-panel" aria-labelledby="plan-titulo">
            {carreraActiva ? (
              <>
                <header className="carreras-cabecera">
                  <div className="carreras-selector">
                    <label htmlFor="carrera-plan">Selecciona una carrera</label>
                    <select
                      id="carrera-plan"
                      value={carreraActiva.id}
                      onChange={(evento) => setCarreraId(Number(evento.target.value))}
                    >
                      {carreras.map((carrera) => (
                        <option key={carrera.id} value={carrera.id}>
                          {carrera.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <dl className="carreras-resumen">
                    <div>
                      <dt>Alumnos inscritos</dt>
                      <dd>{alumnosInscritos}</dd>
                    </div>
                    <div>
                      <dt>Materias</dt>
                      <dd>{materiasCarrera.length}</dd>
                    </div>
                  </dl>
                </header>

                <div className="carreras-plan" key={carreraActiva.id}>
                  <h2 id="plan-titulo">Plan de estudios</h2>

                  {semestres.length === 0 ? (
                    <p className="carreras-vacio">
                      Esta carrera aún no tiene materias registradas.
                    </p>
                  ) : (
                    <div className="carreras-acordeon">
                      {semestres.map((semestre, indice) => {
                        const materiasSemestre = materiasCarrera.filter(
                          (materia) => materia.semestre === semestre
                        );
                        const total = materiasSemestre.length;

                        return (
                          <details
                            className="carreras-semestre"
                            name={`plan-carrera-${carreraActiva.id}`}
                            key={semestre}
                            open={indice === 0}
                          >
                            <summary className="carreras-semestre-encabezado">
                              <span>
                                {semestre === 1 ? "1.er" : `${semestre}.º`} semestre
                              </span>
                              <span className="carreras-total">
                                {total} {total === 1 ? "materia" : "materias"}
                              </span>
                              <span className="carreras-flecha" aria-hidden="true" />
                            </summary>

                            <ul className="carreras-materias">
                              {materiasSemestre.map((materia) => (
                                <li key={materia.id}>
                                  <details className="carreras-materia">
                                    <summary>
                                      <strong>{materia.nombre}</strong>
                                      <span className="carreras-detalles">Detalles</span>
                                    </summary>
                                    <p>
                                      {carreraActiva.nombre} · Semestre{" "}
                                      {materia.semestre}
                                    </p>
                                  </details>
                                </li>
                              ))}
                            </ul>
                          </details>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="carreras-plan">
                <h2 id="plan-titulo">Plan de estudios</h2>
                <p className="carreras-vacio">Aún no hay carreras registradas.</p>
              </div>
            )}
          </section>
        )}

        {vista === "#materias" && (
          <section className="catalogo-materias" aria-label="Catálogo de materias">
            <div className="catalogo-filtros">
              <label>
                Buscar materia
                <input
                  type="search"
                  placeholder="Ej. Bases de Datos"
                  value={busquedaMateria}
                  onChange={(evento) => {
                    setBusquedaMateria(evento.target.value);
                    setPaginaMaterias(1);
                  }}
                />
              </label>
              <label>
                Carrera
                <select value={carreraFiltro} onChange={(evento) => {
                  setCarreraFiltro(evento.target.value);
                  setPaginaMaterias(1);
                }}>
                  <option value="">Todas las carreras</option>
                  {carreras.map((carrera) => (
                    <option key={carrera.id} value={carrera.id}>{carrera.nombre}</option>
                  ))}
                </select>
              </label>
              <label>
                Semestre
                <select value={semestreFiltro} onChange={(evento) => {
                  setSemestreFiltro(evento.target.value);
                  setPaginaMaterias(1);
                }}>
                  <option value="">Todos los semestres</option>
                  {Array.from({ length: 8 }, (_, indice) => indice + 1).map((semestre) => (
                    <option key={semestre} value={semestre}>Semestre {semestre}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="catalogo-resultados">
              <p role="status">
                {materiasVisibles.length === 0
                  ? "Sin resultados"
                  : `${inicioPagina + 1}–${inicioPagina + materiasPagina.length} de ${materiasVisibles.length} materias`}
              </p>
              {(busquedaMateria || carreraFiltro || semestreFiltro) && (
                <button type="button" onClick={() => {
                  setBusquedaMateria("");
                  setCarreraFiltro("");
                  setSemestreFiltro("");
                  setPaginaMaterias(1);
                }}>
                  Limpiar filtros
                </button>
              )}
            </div>

            {materiasPagina.length === 0 ? (
              <p className="catalogo-vacio">Prueba con otro nombre, carrera o semestre.</p>
            ) : (
              <table aria-label="Materias del catálogo">
                <thead>
                  <tr>
                    <th scope="col">Materia</th>
                    <th scope="col">Carrera</th>
                    <th scope="col">Semestre</th>
                  </tr>
                </thead>
                <tbody>
                  {materiasPagina.map((materia) => (
                    <tr key={materia.id}>
                      <th scope="row">{materia.nombre}</th>
                      <td>{carreras.find(({ id }) => id === materia.carreraId)?.nombre ?? "Sin carrera asignada"}</td>
                      <td><span className="catalogo-semestre">{materia.semestre}.º</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {totalPaginas > 1 && (
              <nav className="catalogo-paginacion" aria-label="Paginación de materias">
                <button type="button" disabled={paginaMaterias === 1}
                  onClick={() => setPaginaMaterias(paginaMaterias - 1)}>
                  Anterior
                </button>
                <span>Página {paginaMaterias} de {totalPaginas}</span>
                <button type="button" disabled={paginaMaterias === totalPaginas}
                  onClick={() => setPaginaMaterias(paginaMaterias + 1)}>
                  Siguiente
                </button>
              </nav>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;