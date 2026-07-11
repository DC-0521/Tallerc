import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home'; // Ruta ajustada a tu estructura actual

function App() {
  return (
    <Router>
      {/* Navbar simple opcional para cumplir con el layout */}
      <nav style={{ padding: '1rem', background: '#222', color: '#fff', display: 'flex', gap: '15px' }}>
        <span style={{ fontWeight: 'bold' }}>Grupo C - Diseño Web</span>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;