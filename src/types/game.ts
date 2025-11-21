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

export type GameMode = 'подкидной' | 'соседи' | 'переводной' | 'все' | 'классика' | 'честная' | 'ничья' | 'шулера';
export type Speed = 'slow' | 'medium' | 'fast';

export interface GameSettings {
  deckType: 24 | 36 | 52;
  playerCount: 2 | 3 | 4 | 5 | 6;
  stake: number;
  speed: Speed;
  modes: GameMode[];
  isPrivate: boolean;
}

export interface GameState {
  players: Player[];
  deck: Card[];
  trump: Card | null;
  currentAttacker: number;
  currentDefender: number;
  table: AttackDefensePair[];
  gamePhase: 'setup' | 'attacking' | 'defending' | 'throwing' | 'waiting_for_defender_confirm' | 'resolving' | 'finished';
  winner: number | null;
  losers: number[];
  deckSize: number;
  settings: GameSettings;
  stake: number;
  money: number;
}

export interface OpenGame {
  id: string;
  stake: string;
  players: string;
  creator: string;
  deckType: number;
  modes: GameMode[];
}
