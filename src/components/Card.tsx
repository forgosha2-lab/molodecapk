import type { Card as CardType } from '../types/game';

interface CardProps {
  card: CardType;
  faceDown?: boolean;
  onClick?: () => void;
  selectable?: boolean;
  disabled?: boolean;
}

const SUIT_SYMBOLS = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠'
};

export function Card({ card, faceDown = false, onClick, selectable = false, disabled = false }: CardProps) {
  if (faceDown) {
    return <div className="card card-back" />;
  }

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  return (
    <div 
      className={`card ${card.suit} ${selectable ? 'selectable' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
    >
      <div className="card-content">
        <div className="card-rank">{card.rank}</div>
        <div className="card-suit">{SUIT_SYMBOLS[card.suit]}</div>
        <div className="card-rank" style={{ transform: 'rotate(180deg)' }}>{card.rank}</div>
      </div>
    </div>
  );
}
