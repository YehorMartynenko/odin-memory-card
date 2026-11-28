import { useEffect, useState } from 'react';
import pokemons from '../data/data.js';
import getAllPokemonImages from '../utils/utils.js';
import { shuffle } from '../utils/utils.js';

function Card({ imgSrc, onClick }) {
  return <img className="card" src={imgSrc} onClick={onClick} />;
}

export default function Board() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    getAllPokemonImages(pokemons).then((data) => setUrls(data));
  }, []);

  const handleClick = () => {
    const shuffledArray = shuffle(urls);
    setUrls(shuffledArray);
  };

  return (
    <div className="board">
      {urls.map((url, index) => (
        <Card key={index} imgSrc={url} onClick={handleClick} />
      ))}
    </div>
  );
}
