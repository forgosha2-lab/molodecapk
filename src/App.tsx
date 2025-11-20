import { useState } from 'react';
import type { GameState, GameSettings } from './types/game';
import { MainMenu } from './components/MainMenu';
import { GameTable } from './components/GameTable';
import { initializeGame } from './engine/gameEngine';
import './styles/Game.css';

function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);

  const handleStartGame = (settings: GameSettings) => {
    const newGame = initializeGame(settings);
    newGame.difficulty = settings.difficulty;
    setGameState(newGame);
  };

  const handleBackToMenu = () => {
    setGameState(null);
  };

  return (
    <div className="app">
      {gameState ? (
        <GameTable initialState={gameState} onBackToMenu={handleBackToMenu} />
      ) : (
        <MainMenu onStartGame={handleStartGame} />
      )}
    </div>
  );
}

export default App;
