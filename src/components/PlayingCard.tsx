import { motion, type HTMLMotionProps, type PanInfo } from 'framer-motion';
import { getCardSpritePosition, getCardBackPosition } from '../utils/cardSprites';
import type { Card as CardType } from '../types/game';
import '../styles/PlayingCard.css';

interface PlayingCardProps extends Omit<HTMLMotionProps<'div'>, 'onDragEnd' | 'onDragStart'> {
  card?: CardType;
  faceDown?: boolean;
  selected?: boolean;
  draggable?: boolean;
  onDragStart?: () => void;
  onDragEnd?: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void;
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
      dragElastic={0.2}
      dragMomentum={false}
      dragConstraints={{ top: -300, bottom: 100, left: -500, right: 500 }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileHover={draggable ? { scale: 1.08, y: -15, zIndex: 100 } : {}}
      whileTap={draggable ? { scale: 1, cursor: 'grabbing' } : {}}
      whileDrag={{ 
        scale: 1.1, 
        zIndex: 1000,
        rotate: 0,
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}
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
          backgroundRepeat: 'no-repeat',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      />
      {selected && <div className="card-selected-overlay" />}
    </motion.div>
  );
}
