import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { OpenGame, GameMode } from '../types/game';
import '../styles/OpenGamesScreen.css';

interface OpenGamesScreenProps {
  onJoinGame: (gameId: string) => void;
}

const STAKE_VALUES = [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000];

const MOCK_GAMES: OpenGame[] = [
  { id: '1', stake: '1M', players: '2/3', creator: '***', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная'] },
  { id: '2', stake: '250K', players: '1/2', creator: '***', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная'] },
  { id: '3', stake: '5M', players: '2/3', creator: '***', deckType: 24, modes: ['соседи', 'переводной', 'классика', 'честная'] },
  { id: '4', stake: '500', players: '1/4', creator: 'Сергей Ястребов', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная'] },
  { id: '5', stake: '500', players: '1/4', creator: 'Жуков Алексей', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная', 'ничья'] },
  { id: '6', stake: '500', players: '1/4', creator: '@Lucifer_096', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная'] },
  { id: '7', stake: '1K', players: '1/4', creator: 'Vasyl Sadzenytsya', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная', 'ничья'] },
  { id: '8', stake: '1K', players: '3/4', creator: 'Юлечка, USMAN, Дмитрий Протопопов', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'ничья'] },
  { id: '9', stake: '5K', players: '2/3', creator: 'Виктория, zzzzzz', deckType: 24, modes: ['соседи', 'переводной', 'классика'] },
  { id: '10', stake: '250', players: '1/3', creator: '***', deckType: 24, modes: ['соседи', 'переводной', 'все', 'классика'] },
  { id: '11', stake: '500', players: '1/2', creator: '***', deckType: 36, modes: ['соседи', 'переводной', 'все', 'классика', 'честная'] },
];

export function OpenGamesScreen({ onJoinGame }: OpenGamesScreenProps) {
  const { setScreen } = useAppStore();
  const [filterExpanded, setFilterExpanded] = useState(true);
  const [stakeRange, setStakeRange] = useState<[number, number]>([0, STAKE_VALUES.length - 1]);

  const getModeIcon = (mode: GameMode): string => {
    const icons: Record<GameMode, string> = {
      'подкидной': '📋',
      'соседи': '⇄',
      'переводной': '⤴',
      'все': '✕',
      'классика': '🃏',
      'честная': '🤝',
      'ничья': '⚊',
      'шулера': '🎩'
    };
    return icons[mode] || '?';
  };

  const formatStake = (value: number): string => {
    if (value >= 1000000) return `${value / 1000000}M`;
    if (value >= 1000) return `${value / 1000}K`;
    return `${value}`;
  };

  return (
    <div className="open-games-screen">
      <div className="header">
        <h1 className="header-title">Открытые игры</h1>
        <button className="refresh-button">⟳</button>
      </div>

      <button 
        className="filter-toggle"
        onClick={() => setFilterExpanded(!filterExpanded)}
      >
        <span>Настройки фильтров</span>
        <span className="filter-arrow">{filterExpanded ? '▲' : '▼'}</span>
      </button>

      {filterExpanded && (
        <div className="filter-panel">
          <div className="filter-section-lobby">
            <div className="stake-range-display-lobby">
              {formatStake(STAKE_VALUES[stakeRange[0]])} - {formatStake(STAKE_VALUES[stakeRange[1]])} <span className="money-icon-lobby">💵</span>
            </div>
            <div className="slider-wrapper-lobby">
              <div 
                className="slider-fill-range" 
                style={{ 
                  left: `${(stakeRange[0] / (STAKE_VALUES.length - 1)) * 100}%`,
                  width: `${((stakeRange[1] - stakeRange[0]) / (STAKE_VALUES.length - 1)) * 100}%` 
                }}
              />
              <input
                type="range"
                min="0"
                max={STAKE_VALUES.length - 1}
                value={stakeRange[0]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val > stakeRange[1]) {
                    setStakeRange([stakeRange[1], val]);
                  } else {
                    setStakeRange([val, stakeRange[1]]);
                  }
                }}
                className="stake-slider-lobby stake-slider-min-lobby"
              />
              <input
                type="range"
                min="0"
                max={STAKE_VALUES.length - 1}
                value={stakeRange[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val < stakeRange[0]) {
                    setStakeRange([val, stakeRange[0]]);
                  } else {
                    setStakeRange([stakeRange[0], val]);
                  }
                }}
                className="stake-slider-lobby stake-slider-max-lobby"
              />
            </div>
            <div className="stake-scale-lobby">
              {['100', '250', '500', '1K', '2.5K', '5K', '10K', '25K', '50K', '100K', '250K', '500K', '1M', '2.5M', '5M', '10M'].map((label, i) => (
                <span key={i} className="scale-label-lobby">{label}</span>
              ))}
            </div>
          </div>
          <div className="filter-icons-row">
            <span className="filter-icon-item">📋⇄✕🃏</span>
            <span className="filter-icon-item">24 36 52</span>
            <span className="filter-icon-item">2,3,4,5,6 👥</span>
            <button className="create-game-btn-lobby" onClick={() => setScreen('create-game')}>
              Создать игру
            </button>
          </div>
        </div>
      )}

      <div className="games-list">
        {MOCK_GAMES.map((game) => (
          <div 
            key={game.id} 
            className="game-card"
            onClick={() => onJoinGame(game.id)}
          >
            <div className="game-left">
              <div className="game-stake">
                {game.stake}
                <span className="stake-icon">💵</span>
              </div>
              <div className="game-players">{game.players}</div>
            </div>

            <div className="game-center">
              <div className="game-deck">{game.deckType}</div>
              <div className="game-modes">
                {game.modes.slice(0, 5).map((mode, i) => (
                  <span key={i} className="mode-icon-small">
                    {getModeIcon(mode)}
                  </span>
                ))}
                {game.modes.length > 5 && (
                  <span className="mode-icon-small">...</span>
                )}
              </div>
            </div>

            <div className="game-right">
              <div className="game-creator">{game.creator}</div>
              <div className="game-sep">***</div>
            </div>

            <div className="game-arrow">▶</div>
          </div>
        ))}
      </div>
    </div>
  );
}
