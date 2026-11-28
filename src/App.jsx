import Board from './components/Board';
import './App.css';
import { useState } from 'react';

function App() {
  const [gameKey, setGameKey] = useState(0);
  const [isWin, setIsWin] = useState(false);

  const handleReset = () => {
    setGameKey(gameKey + 1);
    setIsWin(false);
  };

  if (isWin) {
    return (
      <div className="win-window">
        <div>
          <h1>You won!</h1>
          <p>You've selected all cards</p>
        </div>
        <button onClick={handleReset}>Play again!</button>
      </div>
    );
  }
  return <Board key={gameKey} isWin={isWin} setIsWin={setIsWin} />;
}

export default App;
