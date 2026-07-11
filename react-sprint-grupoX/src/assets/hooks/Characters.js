import { useState, useEffect } from 'react';

export function useCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [info, setInfo] = useState({}); // Guarda total de páginas, next, prev

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      // Construimos la URL dinámicamente con los filtros
      let url = `https://rickandmortyapi.com/api/character/?page=${page}&name=${search}&status=${status}`;
      
      try {
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setCharacters(data.results);
          setInfo(data.info);
        } else {
          setCharacters([]); // Si no encuentra nada (404), vaciamos la lista
          setInfo({});
        }
      } catch (error) {
        console.error("Error cargando personajes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page, search, status]); // Se ejecuta cada vez que uno de estos cambia

  return { characters, loading, page, setPage, search, setSearch, status, setStatus, info };
}