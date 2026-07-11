import { useCharacters } from './hooks/useCharacters';
// Nota: Aquí importarás tus componentes cuando los crees en /components
import './App.css'; 

function App() {
  const { characters, loading, page, setPage, setSearch, setStatus, info } = useCharacters();

  return (
    <div className="app-container">
      <h1>Rick and Morty - Personajes</h1>

      {/* INPUTS DE FILTRO (Temporal hasta que hagas el componente Filters) */}
      <div className="filters-box">
        <input 
          type="text" 
          placeholder="Buscar personaje..." 
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
        />
        <select onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">Todos los estados</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </div>

      {/* RENDER DE PERSONAJES */}
      {loading ? (
        <p>Cargando dimensiones...</p>
      ) : (
        <div className="grid-container">
          {characters.map((char) => (
            <div key={char.id} className="card">
              <img src={char.image} alt={char.name} />
              <h3>{char.name}</h3>
              <p>Estado: {char.status} - {char.species}</p>
            </div>
          ))}
          {characters.length === 0 && <p>No se encontraron personajes.</p>}
        </div>
      )}

      {/* PAGINACIÓN SIMPLE */}
      <div className="pagination-box">
        <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={!info.prev}>
          Anterior
        </button>
        <span>Página {page}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={!info.next}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;