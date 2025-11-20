import { useState, useEffect } from 'react';
import type { GameState, Card as CardType } from '../types/game';
import { Card } from './Card';
import { attackWithCard, defendWithCard, defenderTakesCards, endAttack } from '../engine/gameEngine';
import { makeAIMove, setAIDifficulty } from '../engine/ai';

interface GameTableProps {
  initialState: GameState;
  onBackToMenu: () => void;
}

export function GameTable({ initialState, onBackToMenu }: GameTableProps) {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);

  useEffect(() => {
    if (initialState.difficulty) {
      setAIDifficulty(initialState.difficulty);
    }
  }, [initialState]);

  useEffect(() => {
    if (gameState.gamePhase === 'finished') {
      return;
    }

    const currentPlayer = gameState.players[
      gameState.gamePhase === 'defending' ? gameState.currentDefender : gameState.currentAttacker
    ];

    if (currentPlayer.isAI) {
      const timer = setTimeout(() => {
        processAITurn();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  const processAITurn = () => {
    const aiAction = makeAIMove(gameState);
    
    if (aiAction.action === 'attack' && aiAction.card) {
      setGameState(attackWithCard(gameState, aiAction.card));
    } else if (aiAction.action === 'defend' && aiAction.card && aiAction.targetIndex !== undefined) {
      setGameState(defendWithCard(gameState, aiAction.card, aiAction.targetIndex));
    } else if (aiAction.action === 'take') {
      setGameState(defenderTakesCards(gameState));
    } else if (aiAction.action === 'pass') {
      setGameState(endAttack(gameState));
    }
  };

  const handleCardClick = (card: CardType) => {
    const currentPlayer = gameState.players[0];
    if (currentPlayer.isAI) return;

    if (gameState.gamePhase === 'attacking') {
      if (gameState.currentAttacker === 0) {
        const newState = attackWithCard(gameState, card);
        if (newState !== gameState) {
          setGameState(newState);
          setSelectedCard(null);
        }
      }
    } else if (gameState.gamePhase === 'throwing') {
      if (gameState.currentAttacker === 0) {
        const newState = attackWithCard(gameState, card);
        if (newState !== gameState) {
          setGameState(newState);
          setSelectedCard(null);
        }
      }
    } else if (gameState.gamePhase === 'defending') {
      if (gameState.currentDefender === 0) {
        setSelectedCard(card);
      }
    }
  };

  const handlePairClick = (index: number) => {
    if (selectedCard && gameState.gamePhase === 'defending' && gameState.currentDefender === 0) {
      const newState = defendWithCard(gameState, selectedCard, index);
      if (newState !== gameState) {
        setGameState(newState);
        setSelectedCard(null);
      }
    }
  };

  const handleTakeCards = () => {
    setGameState(defenderTakesCards(gameState));
    setSelectedCard(null);
  };

  const handleDoneAttacking = () => {
    const allDefended = gameState.table.every(pair => pair.defenseCard !== undefined);
    if (!allDefended) {
      return;
    }
    setGameState(endAttack(gameState));
    setSelectedCard(null);
  };

  const currentPlayer = gameState.players[0];
  const isPlayerTurn = 
    (gameState.gamePhase === 'attacking' && gameState.currentAttacker === 0) ||
    (gameState.gamePhase === 'defending' && gameState.currentDefender === 0) ||
    (gameState.gamePhase === 'throwing' && gameState.currentAttacker === 0);

  return (
    <div className="game-container">
      {gameState.gamePhase === 'finished' && (
        <div className="game-over">
          <h2>Игра окончена!</h2>
          <p>
            {gameState.losers.includes(0) 
              ? 'Вы проиграли - остались дураком!' 
              : 'Поздравляем, вы выиграли!'}
          </p>
          <button className="start-button" onClick={onBackToMenu}>
            Вернуться в меню
          </button>
        </div>
      )}

      <div className="game-table">
        <div className="opponents">
          {gameState.players.slice(1).map((player) => (
            <div key={player.id} className="player-hand">
              <div className={`player-name ${
                (gameState.gamePhase === 'attacking' && gameState.currentAttacker === player.position) ||
                (gameState.gamePhase === 'defending' && gameState.currentDefender === player.position)
                  ? 'active' : ''
              }`}>
                {player.name}
              </div>
              <div className="opponent-cards">
                {player.cards.map((_, idx) => (
                  <Card key={idx} card={{ suit: 'spades', rank: 'A', id: 'back' }} faceDown />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="center-area">
          <div className="deck-area">
            {gameState.deck.length > 0 && (
              <>
                <div className="deck">
                  {gameState.trump && (
                    <div className="trump-card">
                      <Card card={gameState.trump} />
                    </div>
                  )}
                  <Card card={{ suit: 'spades', rank: 'A', id: 'back' }} faceDown />
                </div>
                <div className="deck-count">{gameState.deck.length}</div>
              </>
            )}
          </div>

          <div className="table-cards">
            {gameState.table.map((pair, index) => (
              <div 
                key={index} 
                className="card-pair"
                onClick={() => handlePairClick(index)}
                style={{ cursor: selectedCard && !pair.defenseCard ? 'pointer' : 'default' }}
              >
                <Card card={pair.attackCard} />
                {pair.defenseCard && <Card card={pair.defenseCard} />}
              </div>
            ))}
          </div>
        </div>

        <div className="player-area">
          <div className="game-controls">
            {gameState.gamePhase === 'defending' && gameState.currentDefender === 0 && (
              <button className="game-button take" onClick={handleTakeCards}>
                Взять карты
              </button>
            )}
            {gameState.gamePhase === 'throwing' && gameState.currentAttacker === 0 && (
              <button className="game-button done" onClick={handleDoneAttacking}>
                Бито
              </button>
            )}
            <button className="game-button menu" onClick={onBackToMenu}>
              В меню
            </button>
          </div>

          <div className={`player-name ${isPlayerTurn ? 'active' : ''}`}>
            {currentPlayer.name}
          </div>
          <div className="player-cards">
            {currentPlayer.cards.map((card) => (
              <Card 
                key={card.id} 
                card={card}
                onClick={() => handleCardClick(card)}
                selectable={isPlayerTurn}
                disabled={!isPlayerTurn}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
