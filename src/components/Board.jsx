import { useEffect, useState } from 'react';
import pokemons from '../data/data.js';
import getAllPokemonImages from '../utils/utils.js';
import { shuffle } from '../utils/utils.js';

function Card({ imgSrc, onClick, name }) {
  return (
    <div className="card">
      <button onClick={onClick}>
        <img src={imgSrc} alt={name} />
        <p>{name}</p>
      </button>
    </div>
  );
}

function ScoreBoard({ currentScore, bestScore }) {
  return (
    <div className="scoreBoard">
      <a>Current score: {currentScore}</a>
      <a>Best score: {bestScore}</a>
    </div>
  );
}
export default function Board({ setIsWin }) {
  const [urls, setUrls] = useState([]);
  const [selectedPokemons, setSelectedPokemons] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const currentScore = selectedPokemons.length;

  useEffect(() => {
    getAllPokemonImages(pokemons).then((data) => setUrls(shuffle(data)));
  }, []);

  if (currentScore > 0 && currentScore === 2) {
    setIsWin(true);
  }

  console.log(urls);
  const handleClick = (id) => {
    if (selectedPokemons.includes(id)) {
      if (currentScore > bestScore) {
        setBestScore(currentScore);
      }
      setSelectedPokemons([]);
    } else {
      const newSelectedPokemons = [...selectedPokemons];
      newSelectedPokemons.push(id);
      setSelectedPokemons(newSelectedPokemons);
    }

    const shuffledArray = shuffle(urls);
    setUrls(shuffledArray);
  };

  return (
    <>
      <div className="board">
        {urls.map((url) => (
          <Card key={url.id} imgSrc={url.url} name={url.name} onClick={() => handleClick(url.id)} />
        ))}
      </div>
      <ScoreBoard currentScore={currentScore} bestScore={bestScore} />
    </>
  );
}
