import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { GameSettings, GameMode } from '../types/game';
import '../styles/CreateGameScreen.css';

interface CreateGameScreenProps {
  onStartGame: (settings: GameSettings) => void;
}

const STAKE_VALUES = [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000];

export function CreateGameScreen({ onStartGame }: CreateGameScreenProps) {
  const { setScreen, balance } = useAppStore();
  const [stakeRange, setStakeRange] = useState<[number, number]>([0, 2]);
  const [selectedPlayers, setSelectedPlayers] = useState<number[]>([4]);
  const [selectedDecks, setSelectedDecks] = useState<number[]>([36]);
  const [speed, setSpeed] = useState<'slow' | 'medium' | 'fast'>('fast');
  const [selectedModes, setSelectedModes] = useState<GameMode[]>(['подкидной', 'соседи', 'классика']);
  const [isPrivate, setIsPrivate] = useState(false);

  const handleBack = () => {
    setScreen('open-games');
  };

  const formatStake = (value: number): string => {
    if (value >= 1000000) return `${value / 1000000}M`;
    if (value >= 1000) return `${value / 1000}K`;
    return `${value}`;
  };

  const togglePlayer = (count: number) => {
    if (selectedPlayers.includes(count)) {
      if (selectedPlayers.length > 1) {
        setSelectedPlayers(selectedPlayers.filter(p => p !== count));
      }
    } else {
      setSelectedPlayers([...selectedPlayers, count]);
    }
  };

  const toggleDeck = (deck: number) => {
    if (selectedDecks.includes(deck)) {
      if (selectedDecks.length > 1) {
        setSelectedDecks(selectedDecks.filter(d => d !== deck));
      }
    } else {
      setSelectedDecks([...selectedDecks, deck]);
    }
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

  const handleCreate = () => {
    onStartGame({
      deckType: selectedDecks[0] as 24 | 36 | 52,
      playerCount: selectedPlayers[0] as 2 | 3 | 4 | 5 | 6,
      stake: STAKE_VALUES[stakeRange[0]],
      speed,
      modes: selectedModes,
      isPrivate
    });
  };

  return (
    <div className="create-game-screen">
      <div className="header">
        <button className="back-button" onClick={handleBack}>← Назад</button>
        <h1 className="header-title">Настройки фильтров</h1>
        <div className="balance-badge">
          {formatStake(balance)} <span className="money-icon">💵</span>
        </div>
      </div>

      <div className="filters-content">
        <div className="filter-section">
          <h3 className="filter-title">Ставка</h3>
          <div className="stake-range-container">
            <div className="stake-range-display">
              <span className="stake-min">{formatStake(STAKE_VALUES[stakeRange[0]])}</span>
              <span className="stake-separator">-</span>
              <span className="stake-max">{formatStake(STAKE_VALUES[stakeRange[1]])}</span>
            </div>
            <input
              type="range"
              min="0"
              max={STAKE_VALUES.length - 1}
              value={stakeRange[0]}
              onChange={(e) => {
                const val = Number(e.target.value);
                setStakeRange([val, Math.max(val, stakeRange[1])]);
              }}
              className="stake-slider stake-slider-min"
            />
            <input
              type="range"
              min="0"
              max={STAKE_VALUES.length - 1}
              value={stakeRange[1]}
              onChange={(e) => {
                const val = Number(e.target.value);
                setStakeRange([Math.min(val, stakeRange[0]), val]);
              }}
              className="stake-slider stake-slider-max"
            />
            <div className="stake-scale">
              {['100', '250', '500', '1K', '2.5K', '5K', '10K', '25K', '50K', '100K', '250K', '500K', '1M', '2.5M', '5M', '10M'].map((label, i) => (
                <span key={i} className="scale-label">{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="filter-section">
          <h3 className="filter-title">Игроки</h3>
          <div className="filter-chips">
            {[2, 3, 4, 5, 6].map(count => (
              <button
                key={count}
                className={`filter-chip ${selectedPlayers.includes(count) ? 'selected' : ''}`}
                onClick={() => togglePlayer(count)}
              >
                {count}
                {selectedPlayers.includes(count) && <span className="check-mark">✓</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3 className="filter-title">Колода</h3>
          <div className="filter-chips">
            {[24, 36, 52].map(deck => (
              <button
                key={deck}
                className={`filter-chip ${selectedDecks.includes(deck) ? 'selected' : ''}`}
                onClick={() => toggleDeck(deck)}
              >
                {deck}
                {selectedDecks.includes(deck) && <span className="check-mark">✓</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3 className="filter-title">Скорость</h3>
          <div className="filter-chips">
            <button
              className={`filter-chip ${speed === 'slow' ? 'selected' : ''}`}
              onClick={() => setSpeed('slow')}
            >
              ▶♥
              {speed === 'slow' && <span className="check-mark">✓</span>}
            </button>
            <button
              className={`filter-chip ${speed === 'medium' ? 'selected' : ''}`}
              onClick={() => setSpeed('medium')}
            >
              ▶▶♥
              {speed === 'medium' && <span className="check-mark">✓</span>}
            </button>
          </div>
        </div>

        <div className="modes-section">
          <div className="modes-grid">
            {[
              { mode: 'подкидной' as GameMode, icon: '📋', label: 'подкидной', badge: '❤️' },
              { mode: 'соседи' as GameMode, icon: '⇄', label: 'соседи', badge: '❤️' },
              { mode: 'шулера' as GameMode, icon: '🎩', label: 'с шулерами', disabled: true },
              { mode: 'классика' as GameMode, icon: '🃏', label: 'классика', badge: '❤️' },
              { mode: 'переводной' as GameMode, icon: '⤴', label: 'переводной', badge: '❤️' },
              { mode: 'все' as GameMode, icon: '✕', label: 'все', badge: '❤️' },
              { mode: 'честная' as GameMode, icon: '🤝', label: 'честная', badge: '❤️' },
              { mode: 'ничья' as GameMode, icon: '⚊', label: 'ничья', badge: '❤️' },
            ].map(item => (
              <button
                key={item.mode}
                className={`mode-card ${selectedModes.includes(item.mode) ? 'selected' : ''} ${item.disabled ? 'disabled' : ''}`}
                onClick={() => !item.disabled && toggleMode(item.mode)}
                disabled={item.disabled}
              >
                {item.badge && !item.disabled && (
                  <span className="mode-badge">{item.badge}</span>
                )}
                <span className="mode-icon">{item.icon}</span>
                <span className="mode-label">{item.label}</span>
                {selectedModes.includes(item.mode) && !item.disabled && (
                  <span className="mode-check">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="private-section">
          <label className="private-checkbox">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
            />
            <span className="checkbox-label">Приватная игра</span>
          </label>
        </div>

        <button className="create-button" onClick={handleCreate}>
          Создать ▶
        </button>
      </div>
    </div>
  );
}
