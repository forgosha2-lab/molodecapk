import { useState } from 'react';
import type { OpenGame, GameMode } from '../types/game';
import '../styles/OpenGamesScreen.css';

interface OpenGamesScreenProps {
  onJoinGame: (gameId: string) => void;
}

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
  const [filterExpanded, setFilterExpanded] = useState(false);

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
          <div className="filter-row">
            <span className="filter-label">100 - 10M</span>
            <span className="filter-value">💵</span>
          </div>
          <div className="filter-row">
            <span className="filter-label">2,3,4,5,6</span>
            <span className="filter-value">👥</span>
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
