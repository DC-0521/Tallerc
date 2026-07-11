import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import { useCharacters } from './hooks/useCharacters';
import './App.css'; 

function App() {
  // Integramos el hook global de Joseph para que esté disponible si las páginas lo necesitan
  const { characters, loading, page, setPage, setSearch, setStatus, info } = useCharacters();

  return (
    <Router>
      <nav style={{ padding: '1rem', background: '#222', color: '#fff', display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 'bold' }}>Grupo C - Diseño Web</span>
        <div className="filters-box" style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Buscar personaje..." 
            style={{ padding: '5px', borderRadius: '4px', border: 'none' }}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
          />
          <select 
            style={{ padding: '5px', borderRadius: '4px', border: 'none' }}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          >
            <option value="">Todos los estados</option>
            <option value="alive">Vivo</option>
            <option value="dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>
      </nav>

      <Routes>
        {/* Renderiza tu página Home pasando el estado dinámico y la paginación de Joseph */}
        <Route 
          path="/" 
          element={
            <Home 
              characters={characters} 
              loading={loading} 
              page={page} 
              setPage={setPage} 
              info={info} 
            />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;