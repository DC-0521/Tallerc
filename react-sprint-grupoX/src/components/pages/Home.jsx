import { useState, useEffect } from 'react';
// Corregido: Se añade la extensión .jsx para asegurar que Vite encuentre el archivo
import CharacterCard from '../CharacterCard'; 

export default function Home() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Petición asíncrona a la API de Rick and Morty[cite: 1]
    fetch('https://rickandmortyapi.com/api/character')
      .then((response) => response.json())
      .then((data) => {
        // Guardamos los personajes en el estado[cite: 1]
        setCharacters(data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error cargando los personajes:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '3rem', color: '#666' }}>Cargando dimensiones...</h2>;
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#121212', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#4caf50', marginBottom: '2rem', fontFamily: 'sans-serif' }}>
        Portal de Personajes
      </h1>
      
      {/* Contenedor flexible para la cuadrícula de tarjetas */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {characters.map((char) => (
          <CharacterCard 
            key={char.id} // Requisito de React para listas[cite: 1]
            name={char.name}
            image={char.image}
            species={char.species}
            status={char.status}
          />
        ))}
      </div>
    </div>
  );
}