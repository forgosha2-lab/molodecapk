import { useState } from 'react';
import type { GameSettings } from '../types/game';

interface MainMenuProps {
  onStartGame: (settings: GameSettings) => void;
}

export function MainMenu({ onStartGame }: MainMenuProps) {
  const [deckType, setDeckType] = useState<24 | 36 | 52>(36);
  const [playerCount, setPlayerCount] = useState(2);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  const handleStart = () => {
    onStartGame({ deckType, playerCount, difficulty });
  };

  return (
    <div className="main-menu">
      <h1>Дурак Онлайн</h1>
      <p className="subtitle">Классическая русская карточная игра</p>

      <div className="settings">
        <div className="setting-group">
          <label>Тип колоды:</label>
          <select value={deckType} onChange={(e) => setDeckType(Number(e.target.value) as 24 | 36 | 52)}>
            <option value={24}>24 карты (от 9)</option>
            <option value={36}>36 карт (от 6)</option>
            <option value={52}>52 карты (от 2)</option>
          </select>
        </div>

        <div className="setting-group">
          <label>Количество игроков:</label>
          <select value={playerCount} onChange={(e) => setPlayerCount(Number(e.target.value))}>
            <option value={2}>2 игрока</option>
            <option value={3}>3 игрока</option>
            <option value={4}>4 игрока</option>
          </select>
        </div>

        <div className="setting-group">
          <label>Сложность ИИ:</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}>
            <option value="easy">Легкая</option>
            <option value="medium">Средняя</option>
            <option value="hard">Сложная</option>
          </select>
        </div>
      </div>

      <button className="start-button" onClick={handleStart}>
        Начать игру
      </button>
    </div>
  );
}
