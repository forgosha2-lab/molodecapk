export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A' | '2' | '3' | '4' | '5';

export interface Card {
  suit: Suit;
  rank: Rank;
  id: string;
}

export interface Player {
  id: string;
  name: string;
  cards: Card[];
  isAI: boolean;
  position: number;
}

export interface AttackDefensePair {
  attackCard: Card;
  defenseCard?: Card;
}

export interface GameState {
  players: Player[];
  deck: Card[];
  trump: Card | null;
  currentAttacker: number;
  currentDefender: number;
  table: AttackDefensePair[];
  gamePhase: 'setup' | 'attacking' | 'defending' | 'throwing' | 'resolving' | 'finished';
  winner: number | null;
  losers: number[];
  deckSize: number;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface GameSettings {
  deckType: 24 | 36 | 52;
  playerCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
}
