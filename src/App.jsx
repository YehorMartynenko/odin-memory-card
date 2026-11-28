import Board from './components/Board';
import './App.css';
import { useState } from 'react';
import Win from './components/Win';

function App() {
  const [gameKey, setGameKey] = useState(0);
  const [isWin, setIsWin] = useState(false);

  const handleReset = () => {
    setGameKey(gameKey + 1);
    setIsWin(false);
  };

  if (isWin) {
    return <Win handleReset={handleReset} />;
  }
  return <Board key={gameKey} isWin={isWin} setIsWin={setIsWin} />;
}

export default App;
