import { useEffect, useState } from 'react';
import pokemons from '../data/data.js';
import getAllPokemonImages from '../utils/utils.js';

function Card({ imgSrc }) {
  return <img className="card" src={imgSrc} />;
}

export default function Board() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    getAllPokemonImages(pokemons).then((data) => setUrls(data));
  }, []);

  return (
    <div className="board">
      {urls.map((url, index) => (
        <Card key={index} imgSrc={url} />
      ))}
    </div>
  );
}
