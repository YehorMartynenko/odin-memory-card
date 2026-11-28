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
  const [cards, setCards] = useState([]);
  const [selectedPokemons, setSelectedPokemons] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const currentScore = selectedPokemons.length;

  useEffect(() => {
    getAllPokemonImages(pokemons).then((data) => setCards(shuffle(data)));
  }, []);

  const handleClick = (id) => {
    if (selectedPokemons.includes(id)) {
      setSelectedPokemons([]);
    } else {
      const newSelectedPokemons = [...selectedPokemons];
      newSelectedPokemons.push(id);
      if (newSelectedPokemons.length === 5) setIsWin(true);
      setSelectedPokemons(newSelectedPokemons);
      if (newSelectedPokemons.length > bestScore) {
        setBestScore(newSelectedPokemons.length);
      }
    }

    const shuffledArray = shuffle(cards);
    setCards(shuffledArray);
  };

  return (
    <>
      <div className="board">
        {cards.map((pokemon) => (
          <Card
            key={pokemon.id}
            imgSrc={pokemon.url}
            name={pokemon.name}
            onClick={() => handleClick(pokemon.id)}
          />
        ))}
      </div>
      <ScoreBoard currentScore={currentScore} bestScore={bestScore} />
    </>
  );
}
