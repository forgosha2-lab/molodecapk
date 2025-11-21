import { useState } from 'react';
import type { GameState, GameSettings } from './types/game';
import { useAppStore } from './store/useAppStore';
import { BottomNav } from './components/BottomNav';
import { CreateGameScreen } from './components/CreateGameScreen';
import { OpenGamesScreen } from './components/OpenGamesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { PrivateGamesScreen } from './components/PrivateGamesScreen';
import { GameTable } from './components/GameTable';
import { initializeGame } from './engine/gameEngine';
import './styles/Game.css';

function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const { currentScreen, setScreen } = useAppStore();

  const handleStartGame = (settings: GameSettings) => {
    const newGame = initializeGame(settings);
    setGameState(newGame);
    setScreen('game');
  };

  const handleJoinGame = (gameId: string) => {
    console.log('Joining game:', gameId);
  };

  const handleBackToMenu = () => {
    setGameState(null);
    setScreen('open-games');
  };

  return (
    <div className="app">
      {currentScreen === 'game' && gameState ? (
        <GameTable initialState={gameState} onBackToMenu={handleBackToMenu} />
      ) : (
        <>
          {currentScreen === 'profile' && <ProfileScreen />}
          {currentScreen === 'open-games' && <OpenGamesScreen onJoinGame={handleJoinGame} />}
          {currentScreen === 'private-games' && <PrivateGamesScreen />}
          {currentScreen === 'create-game' && <CreateGameScreen onStartGame={handleStartGame} />}
          <BottomNav />
        </>
      )}
    </div>
  );
}

export default App;
