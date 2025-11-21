import { useState, useRef } from 'react';
import type { Card as CardType } from '../types/game';
import '../styles/Card.css';

interface CardProps {
  card: CardType;
  faceDown?: boolean;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent | React.TouchEvent | React.PointerEvent) => void;
  onDragEnd?: (e: React.DragEvent | React.TouchEvent | React.PointerEvent) => void;
  selectable?: boolean;
  selected?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  className?: string;
  draggable?: boolean;
}

const SUIT_SYMBOLS = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠'
};

const RANK_DISPLAY: Record<string, string> = {
  'J': 'J',
  'Q': 'Q',
  'K': 'K',
  'A': 'A',
  '10': '10',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9'
};

export function Card({ 
  card, 
  faceDown = false, 
  onClick, 
  onDragStart,
  onDragEnd,
  selectable = false, 
  selected = false,
  disabled = false,
  style,
  className = '',
  draggable = false
}: CardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef<{ x: number; y: number } | null>(null);

  if (faceDown) {
    return (
      <div 
        className={`card card-back ${className}`}
        style={style}
      />
    );
  }

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (draggable && !disabled) {
      dragStartPos.current = { x: e.clientX, y: e.clientY };
      setIsDragging(true);
      if (onDragStart) {
        onDragStart(e);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      dragStartPos.current = null;
      if (onDragEnd) {
        onDragEnd(e);
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (draggable && !disabled) {
      const touch = e.touches[0];
      dragStartPos.current = { x: touch.clientX, y: touch.clientY };
      setIsDragging(true);
      if (onDragStart) {
        onDragStart(e);
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isDragging) {
      setIsDragging(false);
      dragStartPos.current = null;
      if (onDragEnd) {
        onDragEnd(e);
      }
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    if (onDragStart) {
      onDragStart(e);
    }
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    if (onDragEnd) {
      onDragEnd(e);
    }
  };

  const classNames = [
    'card',
    card.suit,
    selectable ? 'selectable' : '',
    selected ? 'selected' : '',
    disabled ? 'disabled' : '',
    draggable ? 'draggable' : '',
    isDragging ? 'dragging' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classNames}
      onClick={handleClick}
      draggable={draggable && !disabled}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={style}
    >
      <div className="card-content">
        <div className="card-value">{RANK_DISPLAY[card.rank]}</div>
        <div className="card-suit-center">{SUIT_SYMBOLS[card.suit]}</div>
        <div className="card-value-bottom">{RANK_DISPLAY[card.rank]}</div>
      </div>
    </div>
  );
}
