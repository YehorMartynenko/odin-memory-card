import { useEffect, useState } from 'react';
import pokemons from '../data/data.js';
import getAllPokemonCards from '../utils/utils.js';
import { shuffle } from '../utils/utils.js';
import Card from './Card.jsx';
import ScoreBoard from './ScoreBoard.jsx';

export default function Board({ setIsWin }) {
  const [cards, setCards] = useState([]);
  const [selectedPokemons, setSelectedPokemons] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const currentScore = selectedPokemons.length;

  useEffect(() => {
    let ignore = false;
    getAllPokemonCards(pokemons).then((data) => {
      if (!ignore) {
        const validArray = data.filter((item) => item !== null);
        setCards(shuffle(validArray));
      }
    });

    return () => {
      ignore = true;
    };
  }, []);

  const handleClick = (id) => {
    if (selectedPokemons.includes(id)) {
      setSelectedPokemons([]);
    } else {
      const newSelectedPokemons = [...selectedPokemons];
      newSelectedPokemons.push(id);
      if (newSelectedPokemons.length === cards.length) setIsWin(true);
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
      <ScoreBoard currentScore={currentScore} bestScore={bestScore} />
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
    </>
  );
}
