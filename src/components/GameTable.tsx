import { useState, useEffect } from 'react';
import type { GameState, Card as CardType } from '../types/game';
import { Card } from './Card';
import { attackWithCard, defendWithCard, defenderTakesCards, endAttack } from '../engine/gameEngine';
import { makeAIMove } from '../engine/ai';
import '../styles/GameTable.css';

interface GameTableProps {
  initialState: GameState;
  onBackToMenu: () => void;
}

export function GameTable({ initialState, onBackToMenu }: GameTableProps) {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [draggedCard, setDraggedCard] = useState<CardType | null>(null);
  const [showWinAnimation, setShowWinAnimation] = useState(false);
  const [animationAmount, setAnimationAmount] = useState(0);

  useEffect(() => {
    if (gameState.gamePhase === 'finished' || gameState.gamePhase === 'waiting_for_defender_confirm') {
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
      const wasPlayerAttacking = gameState.currentAttacker === 0;
      const wasPlayerDefending = gameState.currentDefender === 0;
      const newState = defenderTakesCards(gameState);
      
      if (wasPlayerAttacking) {
        newState.money = (newState.money || 0) + newState.stake;
        showMoneyAnimation(newState.stake);
      } else if (wasPlayerDefending) {
        newState.money = (newState.money || 0) - newState.stake;
        showMoneyAnimation(-newState.stake);
      }
      setGameState(newState);
    } else if (aiAction.action === 'pass') {
      const wasPlayerDefending = gameState.currentDefender === 0;
      const newState = endAttack(gameState);
      
      if (wasPlayerDefending) {
        newState.money = (newState.money || 0) + newState.stake;
        showMoneyAnimation(newState.stake);
      }
      setGameState(newState);
    }
  };

  const showMoneyAnimation = (amount: number) => {
    setAnimationAmount(amount);
    setShowWinAnimation(true);
    setTimeout(() => setShowWinAnimation(false), 2000);
  };

  const handleCardClick = (card: CardType) => {
    const currentPlayer = gameState.players[0];
    if (currentPlayer.isAI) return;

    if (gameState.gamePhase === 'attacking' || gameState.gamePhase === 'throwing') {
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
    const newState = defenderTakesCards(gameState);
    newState.money = (newState.money || 0) - newState.stake;
    showMoneyAnimation(-newState.stake);
    setGameState(newState);
    setSelectedCard(null);
  };

  const handleBeat = () => {
    const allDefended = gameState.table.every(pair => pair.defenseCard !== undefined);
    if (!allDefended) {
      return;
    }
    
    const isPlayerDefending = gameState.currentDefender === 0;
    const newState = endAttack(gameState);
    
    if (isPlayerDefending) {
      newState.money = (newState.money || 0) + newState.stake;
      showMoneyAnimation(newState.stake);
    }
    
    setGameState(newState);
    setSelectedCard(null);
  };

  const handleReady = () => {
    const newState = endAttack(gameState);
    setGameState(newState);
    setSelectedCard(null);
  };

  const handleCardDragStart = (card: CardType) => () => {
    setDraggedCard(card);
  };

  const handleCardDragEnd = () => {
    setDraggedCard(null);
  };

  const handlePairDrop = (index: number) => () => {
    if (draggedCard && gameState.gamePhase === 'defending' && gameState.currentDefender === 0) {
      const newState = defendWithCard(gameState, draggedCard, index);
      if (newState !== gameState) {
        setGameState(newState);
        setDraggedCard(null);
      }
    }
  };

  const handleTableDrop = () => {
    if (draggedCard && (gameState.gamePhase === 'attacking' || gameState.gamePhase === 'throwing')) {
      if (gameState.currentAttacker === 0) {
        const newState = attackWithCard(gameState, draggedCard);
        if (newState !== gameState) {
          setGameState(newState);
          setDraggedCard(null);
        }
      }
    }
  };

  const currentPlayer = gameState.players[0];
  const isPlayerTurn = 
    (gameState.gamePhase === 'attacking' && gameState.currentAttacker === 0) ||
    (gameState.gamePhase === 'defending' && gameState.currentDefender === 0) ||
    (gameState.gamePhase === 'throwing' && gameState.currentAttacker === 0) ||
    (gameState.gamePhase === 'waiting_for_defender_confirm' && gameState.currentDefender === 0);

  const canBeat = gameState.gamePhase === 'waiting_for_defender_confirm' && 
                  gameState.currentDefender === 0;

  const canTake = gameState.gamePhase === 'defending' && gameState.currentDefender === 0;
  const canReady = gameState.gamePhase === 'attacking' && gameState.currentAttacker === 0 && gameState.table.length > 0;

  return (
    <div className="game-container">
      {gameState.gamePhase === 'finished' && (
        <div className="game-over-overlay">
          <div className="game-over-panel">
            <h2 className="game-over-title">Игра окончена!</h2>
            <p className="game-over-message">
              {gameState.losers.includes(0) 
                ? 'Вы проиграли - остались дураком!' 
                : 'Поздравляем, вы выиграли!'}
            </p>
            <p className="game-over-message">
              Ваш баланс: {gameState.money >= 0 ? '+' : ''}{gameState.money}
            </p>
            <button className="menu-button" onClick={onBackToMenu}>
              Вернуться в меню
            </button>
          </div>
        </div>
      )}

      {showWinAnimation && (
        <div className="win-animation">
          <div className="money-bill">
            <div className="money-amount">
              {animationAmount > 0 ? '+' : ''}{animationAmount}
            </div>
          </div>
        </div>
      )}

      <div className="game-table">
        <div className="game-header">
          <button className="back-button" onClick={onBackToMenu}>
            ←
          </button>
          <div className="game-info">
            <span className="money-icon">💵</span>
            <span>{gameState.stake}</span>
          </div>
        </div>

        {gameState.table.length > 0 && (
          <div className="flag-icon">
            {gameState.gamePhase === 'finished' ? '🏁' : '🚩'}
          </div>
        )}

        <div className="opponent-area">
          {gameState.players.slice(1).map((player) => (
            <div key={player.id} style={{ position: 'relative' }}>
              <div className="opponent-count">{player.cards.length}</div>
              <div className="opponent-cards">
                {player.cards.slice(0, 3).map((_, idx) => (
                  <Card 
                    key={idx} 
                    card={{ suit: 'spades', rank: 'A', id: 'back' }} 
                    faceDown 
                    style={{ 
                      marginLeft: idx > 0 ? '-50px' : '0',
                      transform: `rotate(${(idx - 1) * 5}deg)`
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="center-area" onClick={handleTableDrop}>
          <div className="deck-area">
            {gameState.deck.length > 0 && (
              <div className="deck">
                {gameState.trump && (
                  <div className="trump-card">
                    <Card card={gameState.trump} />
                  </div>
                )}
                <div className="deck-back">
                  <Card card={{ suit: 'spades', rank: 'A', id: 'back' }} faceDown />
                </div>
                <div className="deck-count">{gameState.deck.length}</div>
              </div>
            )}
          </div>

          <div className="table-cards">
            {gameState.table.map((pair, index) => (
              <div 
                key={index} 
                className="card-pair"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePairClick(index);
                }}
                onPointerUp={handlePairDrop(index)}
                style={{ 
                  cursor: selectedCard && !pair.defenseCard ? 'pointer' : 'default',
                  minHeight: '120px'
                }}
              >
                <Card card={pair.attackCard} />
                {pair.defenseCard && (
                  <Card 
                    card={pair.defenseCard} 
                    style={{ marginTop: '-80px', marginLeft: '15px' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="player-area">
          <div className="action-buttons">
            {canBeat && (
              <button className="action-button beat" onClick={handleBeat}>
                Бито
              </button>
            )}
            {canTake && (
              <button className="action-button take" onClick={handleTakeCards}>
                Беру
              </button>
            )}
            {canReady && (
              <button className="action-button ready" onClick={handleReady}>
                Готов
              </button>
            )}
          </div>

          <div className="player-cards card-fan">
            {currentPlayer.cards.map((card, index) => (
              <Card 
                key={card.id} 
                card={card}
                onClick={() => handleCardClick(card)}
                onDragStart={handleCardDragStart(card)}
                onDragEnd={handleCardDragEnd}
                selectable={isPlayerTurn}
                selected={selectedCard?.id === card.id}
                disabled={!isPlayerTurn}
                draggable={isPlayerTurn}
                style={{
                  zIndex: selectedCard?.id === card.id ? 100 : index,
                  transform: `rotate(${(index - currentPlayer.cards.length / 2) * 3}deg)`,
                  transformOrigin: 'bottom center'
                }}
              />
            ))}
          </div>
        </div>

        <div className="bottom-controls">
          <div className="control-icon">
            <span>✕</span>
          </div>
          <div className="control-icon" style={{ background: '#e8f5e9' }}>
            <span>👤</span>
          </div>
          <div className="control-icon">
            <span>💰</span>
            <span className="control-badge">{gameState.money}</span>
          </div>
          <div className="control-icon">
            <span>🎁</span>
            <span className="control-badge">1.55K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
