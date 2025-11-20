import type { Card, Suit, Rank } from '../types/game';

const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
const RANKS_24: Rank[] = ['9', '10', 'J', 'Q', 'K', 'A'];
const RANKS_36: Rank[] = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const RANKS_52: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export const RANK_VALUES: Record<Rank, number> = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
  '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14
};

export function createDeck(deckType: 24 | 36 | 52): Card[] {
  const ranks = deckType === 24 ? RANKS_24 : deckType === 36 ? RANKS_36 : RANKS_52;
  const deck: Card[] = [];

  for (const suit of SUITS) {
    for (const rank of ranks) {
      deck.push({
        suit,
        rank,
        id: `${suit}-${rank}`
      });
    }
  }

  return shuffleDeck(deck);
}

export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function canBeatCard(attackCard: Card, defenseCard: Card, trumpSuit: Suit): boolean {
  if (attackCard.suit === defenseCard.suit) {
    return RANK_VALUES[defenseCard.rank] > RANK_VALUES[attackCard.rank];
  }
  
  return defenseCard.suit === trumpSuit;
}

export function getLowestTrump(cards: Card[], trumpSuit: Suit): Card | null {
  const trumps = cards.filter(c => c.suit === trumpSuit);
  if (trumps.length === 0) return null;
  
  return trumps.reduce((lowest, card) => 
    RANK_VALUES[card.rank] < RANK_VALUES[lowest.rank] ? card : lowest
  );
}
