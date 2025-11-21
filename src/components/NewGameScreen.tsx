import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayingCard } from './PlayingCard';
import { MoneyAnimation } from './MoneyAnimation';
import { useAppStore } from '../store/useAppStore';
import type { GameState, Card as CardType } from '../types/game';
import '../styles/NewGameScreen.css';

interface NewGameScreenProps {
  gameState: GameState;
  onCardPlay: (card: CardType) => void;
  onTakeCards: () => void;
  onBeat: () => void;
  onReady: () => void;
  onBack: () => void;
}

export function NewGameScreen({ gameState, onCardPlay, onTakeCards, onBeat, onReady, onBack }: NewGameScreenProps) {
  const { balance } = useAppStore();
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [showMoneyAnimation, setShowMoneyAnimation] = useState(false);
  const [moneyAmount, setMoneyAmount] = useState(0);

  const player = gameState.players[0];
  const opponent = gameState.players[1];
  
  const isPlayerTurn = gameState.currentAttacker === 0 || gameState.currentDefender === 0;
  const canBeat = gameState.gamePhase === 'waiting_for_defender_confirm' && gameState.currentDefender === 0;
  const canTake = gameState.gamePhase === 'defending' && gameState.currentDefender === 0 && gameState.table.length > 0;
  const canReady = gameState.gamePhase === 'waiting_for_defender_confirm' && gameState.currentAttacker === 0;

  const handleCardClick = (card: CardType) => {
    if (isPlayerTurn) {
      onCardPlay(card);
      setSelectedCard(null);
      
      setMoneyAmount(Math.random() > 0.5 ? 480 : -500);
      setShowMoneyAnimation(true);
      setTimeout(() => setShowMoneyAnimation(false), 2000);
    }
  };

  const handleCardDragEnd = (card: CardType) => (event: MouseEvent | TouchEvent | PointerEvent, info: { point: { x: number; y: number } }) => {
    const isInTableArea = info.point.y > window.innerHeight * 0.25 && info.point.y < window.innerHeight * 0.6;
    
    if (isPlayerTurn && isInTableArea) {
      onCardPlay(card);
      setSelectedCard(null);
      
      setMoneyAmount(Math.random() > 0.5 ? 480 : -500);
      setShowMoneyAnimation(true);
      setTimeout(() => setShowMoneyAnimation(false), 2000);
    }
  };

  return (
    <div className="new-game-screen">
      <div className="game-header-bar">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="game-balance">
          {balance} 💵
        </div>
      </div>

      <div className="opponent-area-top">
        <div className="opponent-card-count">{opponent.cards.length}</div>
        <div className="opponent-cards-fan">
          {opponent.cards.map((_, index) => (
            <motion.div
              key={index}
              className="opponent-card-back"
              initial={{ opacity: 0, y: -50 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                rotate: (index - opponent.cards.length / 2) * 5
              }}
              transition={{ delay: index * 0.05 }}
            >
              <PlayingCard faceDown />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="game-center-area">
        <div className="deck-and-trump">
          {gameState.deck.length > 0 && (
            <div className="deck-stack">
              <PlayingCard faceDown />
              <div className="deck-count">{gameState.deck.length}</div>
            </div>
          )}
          {gameState.trump && (
            <motion.div 
              className="trump-card"
              initial={{ rotate: 0 }}
              animate={{ rotate: 90 }}
            >
              <PlayingCard card={gameState.trump} />
            </motion.div>
          )}
        </div>

        <div className="table-cards-area">
          {gameState.table.map((pair, index) => (
            <div key={index} className="card-pair-stack">
              <PlayingCard 
                card={pair.attackCard}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
              />
              {pair.defenseCard && (
                <PlayingCard 
                  card={pair.defenseCard}
                  className="defense-card-offset"
                  initial={{ scale: 0, y: -100 }}
                  animate={{ scale: 1, y: 20 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="player-area-bottom">
        <div className="action-buttons-row">
          {canBeat && (
            <motion.button
              className="game-action-btn beat-btn"
              onClick={onBeat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Бито
            </motion.button>
          )}
          {canTake && (
            <motion.button
              className="game-action-btn take-btn"
              onClick={onTakeCards}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Беру
            </motion.button>
          )}
          {canReady && (
            <motion.button
              className="game-action-btn ready-btn"
              onClick={onReady}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Готов
            </motion.button>
          )}
        </div>

        <div className="player-hand">
          {player.cards.map((card, index) => (
            <PlayingCard
              key={card.id}
              card={card}
              draggable={isPlayerTurn}
              selected={selectedCard?.id === card.id}
              onClick={() => handleCardClick(card)}
              onDragEnd={handleCardDragEnd(card)}
              initial={{ y: 100, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1
              }}
              transition={{ delay: index * 0.05 }}
              style={{ zIndex: selectedCard?.id === card.id ? 100 : index }}
            />
          ))}
        </div>

        <div className="game-info-bar">
          <div className="game-status-icon">🎴</div>
          <div className="game-coin-count">11💰</div>
          <div className="game-trophy-count">1.55K🏆</div>
        </div>
      </div>

      <MoneyAnimation
        amount={moneyAmount}
        show={showMoneyAnimation}
        onComplete={() => setShowMoneyAnimation(false)}
      />
    </div>
  );
}
