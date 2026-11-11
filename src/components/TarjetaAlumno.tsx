type TarjetaAlumnoProps = {
  nombre: string;
  carrera: string;
  semestre: number;
};

function TarjetaAlumno({
  nombre,
  carrera,
  semestre
}: TarjetaAlumnoProps) {
  return (
    <div className="tarjeta">
      <h2>{nombre}</h2>
      <p>Carrera: {carrera}</p>
      <p>Semestre: {semestre}</p>
    </div>
  );
}

export default TarjetaAlumno;