function CharacterDetail({ personaje }) {
  return (
    <div className="card">
      <img src={personaje.image} alt={personaje.name} />

      <h2>{personaje.name}</h2>

      <p><strong>Descripción:</strong> {personaje.descripcion}</p>

      <p><strong>Estado:</strong> {personaje.status}</p>

      <p><strong>Especie:</strong> {personaje.species}</p>

      <p><strong>Género:</strong> {personaje.gender}</p>

      <p><strong>Origen:</strong> {personaje.origin.name}</p>

      <p><strong>Ubicación:</strong> {personaje.location.name}</p>
    </div>
  );
}
export default CharacterDetail;