type TarjetaAlumnoProps = {
  matricula: string;
  nombre: string;
  carrera: string;
  semestre: number;
};

function TarjetaAlumno({
  matricula,
  nombre,
  carrera,
  semestre,
}: TarjetaAlumnoProps) {
  return (
    <div className="tarjeta">
      <h2>{nombre}</h2>
      <p>Matrícula: {matricula}</p>
      <p>Carrera: {carrera}</p>
      <p>Semestre: {semestre}</p>
    </div>
  );
}

export default TarjetaAlumno;