import { motion, type HTMLMotionProps } from 'framer-motion';
import { getCardSpritePosition, getCardBackPosition } from '../utils/cardSprites';
import type { Card as CardType } from '../types/game';
import '../styles/PlayingCard.css';

interface PlayingCardProps extends HTMLMotionProps<'div'> {
  card?: CardType;
  faceDown?: boolean;
  selected?: boolean;
  draggable?: boolean;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export function PlayingCard({ 
  card, 
  faceDown = false, 
  selected = false,
  draggable = false,
  onDragStart,
  onDragEnd,
  ...motionProps 
}: PlayingCardProps) {
  const spritePos = card && !faceDown 
    ? getCardSpritePosition(card.suit, card.rank)
    : getCardBackPosition();

  return (
    <motion.div
      className={`playing-card ${selected ? 'selected' : ''} ${draggable ? 'draggable' : ''}`}
      drag={draggable}
      dragElastic={0.1}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileHover={draggable ? { scale: 1.05, y: -10 } : {}}
      whileTap={draggable ? { scale: 0.95 } : {}}
      {...motionProps}
    >
      <div 
        className="card-sprite"
        style={{
          backgroundImage: 'url(/assets/cards.png)',
          backgroundPosition: `-${spritePos.x}px -${spritePos.y}px`,
          backgroundSize: `${140 * 13}px ${190 * 5}px`,
          width: '140px',
          height: '190px',
          backgroundRepeat: 'no-repeat'
        }}
      />
      {selected && <div className="card-selected-overlay" />}
    </motion.div>
  );
}
