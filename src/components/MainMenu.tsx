import { useState } from 'react';
import type { GameSettings, GameMode } from '../types/game';
import '../styles/MainMenu.css';

interface MainMenuProps {
  onStartGame: (settings: GameSettings) => void;
}

const STAKE_VALUES = [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000];

export function MainMenu({ onStartGame }: MainMenuProps) {
  const [stakeIndex, setStakeIndex] = useState(0);
  const [playerCount, setPlayerCount] = useState<2 | 3 | 4 | 5 | 6>(2);
  const [deckType, setDeckType] = useState<24 | 36 | 52>(36);
  const [speed, setSpeed] = useState<'slow' | 'medium' | 'fast'>('fast');
  const [selectedModes, setSelectedModes] = useState<GameMode[]>(['классика']);
  const [isPrivate, setIsPrivate] = useState(false);

  const formatStake = (value: number): string => {
    if (value >= 1000000) return `${value / 1000000}M`;
    if (value >= 1000) return `${value / 1000}K`;
    return `${value}`;
  };

  const toggleMode = (mode: GameMode) => {
    if (selectedModes.includes(mode)) {
      if (selectedModes.length > 1) {
        setSelectedModes(selectedModes.filter(m => m !== mode));
      }
    } else {
      setSelectedModes([...selectedModes, mode]);
    }
  };

  const handleStart = () => {
    onStartGame({
      deckType,
      playerCount,
      stake: STAKE_VALUES[stakeIndex],
      speed,
      modes: selectedModes,
      isPrivate
    });
  };

  return (
    <div className="main-menu">
      <div className="menu-card">
        <h1 className="menu-title">Дурак Онлайн</h1>
        <p className="menu-subtitle">Классическая русская карточная игра</p>

        <div className="setting-group">
          <label className="setting-label">Ставка</label>
          <div className="stake-slider-container">
            <input
              type="range"
              min="0"
              max={STAKE_VALUES.length - 1}
              value={stakeIndex}
              onChange={(e) => setStakeIndex(Number(e.target.value))}
              className="stake-slider"
            />
            <div className="stake-labels">
              <span>100</span>
              <span>250</span>
              <span>500</span>
              <span>1K</span>
              <span>2.5K</span>
              <span>5K</span>
              <span>10K</span>
              <span>25K</span>
              <span>50K</span>
              <span>100K</span>
              <span>250K</span>
              <span>500K</span>
              <span>1M</span>
              <span>2.5M</span>
              <span>5M</span>
              <span>10M</span>
            </div>
            <div className="stake-value">{formatStake(STAKE_VALUES[stakeIndex])}</div>
          </div>
        </div>

        <div className="filter-section">
          <label className="setting-label">Игроки</label>
          <div className="filter-chips">
            {([2, 3, 4, 5, 6] as const).map(count => (
              <div
                key={count}
                className={`filter-chip ${playerCount === count ? 'selected' : ''}`}
                onClick={() => setPlayerCount(count)}
              >
                <span>{count}</span>
                {playerCount === count && <span className="check-icon">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="setting-label">Колода</label>
          <div className="filter-chips">
            {([24, 36, 52] as const).map(deck => (
              <div
                key={deck}
                className={`filter-chip ${deckType === deck ? 'selected' : ''}`}
                onClick={() => setDeckType(deck)}
              >
                <span>{deck}♥</span>
                {deckType === deck && <span className="check-icon">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="setting-label">Скорость</label>
          <div className="filter-chips">
            {[
              { value: 'slow' as const, label: '▶♥' },
              { value: 'medium' as const, label: '▶▶♥' },
              { value: 'fast' as const, label: '▶▶▶♥' }
            ].map(speedOption => (
              <div
                key={speedOption.value}
                className={`filter-chip ${speed === speedOption.value ? 'selected' : ''}`}
                onClick={() => setSpeed(speedOption.value)}
              >
                <span>{speedOption.label}</span>
                {speed === speedOption.value && <span className="check-icon">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="setting-label">Режимы игры</label>
          <div className="mode-grid">
            {[
              { mode: 'подкидной' as GameMode, icon: '🔄', label: 'подкидной' },
              { mode: 'соседи' as GameMode, icon: '⇄', label: 'соседи' },
              { mode: 'переводной' as GameMode, icon: '⤴', label: 'переводной' },
              { mode: 'все' as GameMode, icon: '✕', label: 'все' },
              { mode: 'классика' as GameMode, icon: '🃏', label: 'классика' },
              { mode: 'честная' as GameMode, icon: '🤝', label: 'честная' },
              { mode: 'ничья' as GameMode, icon: '⚊', label: 'ничья' }
            ].map(item => (
              <div
                key={item.mode}
                className={`mode-button ${selectedModes.includes(item.mode) ? 'selected' : ''}`}
                onClick={() => toggleMode(item.mode)}
              >
                <span className="mode-icon">{item.icon}</span>
                <span className="mode-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="private-checkbox">
          <input
            type="checkbox"
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.target.checked)}
            id="private-game"
          />
          <label htmlFor="private-game" className="private-label">Приватная игра</label>
        </div>

        <button className="start-button" onClick={handleStart}>
          Создать ▶
        </button>
      </div>

      <div className="bottom-nav">
        <div className="nav-item">
          <span className="nav-icon">♣</span>
          <span className="nav-label">Профиль</span>
        </div>
        <div className="nav-item active">
          <span className="nav-icon">♥</span>
          <span className="nav-label">Открытые</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">🔒</span>
          <span className="nav-label">Приватные</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">✚</span>
          <span className="nav-label">Создать игру</span>
        </div>
      </div>
    </div>
  );
}
