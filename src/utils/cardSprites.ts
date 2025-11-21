export interface CardSpriteData {
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades';
  rank: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const CARD_WIDTH = 140;
const CARD_HEIGHT = 190;

const RANKS = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2', '3', '4', '5'];
const SUITS = ['hearts', 'diamonds', 'clubs', 'spades'] as const;

export function getCardSpritePosition(suit: string, rank: string): { x: number; y: number; width: number; height: number } {
  const suitIndex = SUITS.indexOf(suit as any);
  const rankIndex = RANKS.indexOf(rank);
  
  if (suitIndex === -1 || rankIndex === -1) {
    return { x: 0, y: 0, width: CARD_WIDTH, height: CARD_HEIGHT };
  }

  const x = rankIndex * CARD_WIDTH;
  const y = suitIndex * CARD_HEIGHT;

  return {
    x,
    y,
    width: CARD_WIDTH,
    height: CARD_HEIGHT
  };
}

export function getCardBackPosition(): { x: number; y: number; width: number; height: number } {
  return {
    x: 0,
    y: SUITS.length * CARD_HEIGHT,
    width: CARD_WIDTH,
    height: CARD_HEIGHT
  };
}
