import React, { useState, useEffect } from 'react';

export default function App() {
  const [id, setId] = useState(1); 
  const [pokemon, setPokemon] = useState(null); 

  useEffect(() => {
    const fetchPokemon = async () => {
      setPokemon(null); // Se limpia para mostrar el cambio entre pokemones "Buscando en la Pokédex..."
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);// Se hace la petición a la API de Pokémon usando el ID actual
      const data = await response.json();
      setPokemon(data); // Se actualiza el estado con los datos del Pokémon obtenido
    };

    fetchPokemon(); 
  }, [id]); // Se ejecuta cada vez que cambia el ID 

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Buscador de Pokémon</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setId(id > 1 ? id - 1 : 1)}>Anterior</button>
        <span style={{ margin: '0 20px', fontWeight: 'bold' }}>ID: {id}</span>
        <button onClick={() => setId(id + 1)}>Siguiente</button>
      </div>

      {pokemon ?  (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', display: 'inline-block' }}>
          <h2 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} style={{ width: '150px' }} />
          <p>Peso: {pokemon.weight / 10} kg</p>
        </div>
      ) : (
        <p>Buscando en la Pokédex...</p>
      )}
    </div>
  );
}