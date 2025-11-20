import type { GameState, Card } from '../types/game';
import { getValidDefenseCards, getValidAttackCards } from './gameEngine';
import { RANK_VALUES } from './deck';

let currentDifficulty: 'easy' | 'medium' | 'hard' = 'medium';

export function setAIDifficulty(difficulty: 'easy' | 'medium' | 'hard') {
  currentDifficulty = difficulty;
}

export function makeAIMove(state: GameState): { action: 'attack' | 'defend' | 'take' | 'pass'; card?: Card; targetIndex?: number } {
  if (state.gamePhase === 'attacking' || state.gamePhase === 'throwing') {
    return makeAIAttack(state, currentDifficulty);
  } else if (state.gamePhase === 'defending') {
    return makeAIDefense(state, currentDifficulty);
  }
  
  return { action: 'pass' };
}

function makeAIAttack(state: GameState, difficulty: string): { action: 'attack' | 'pass'; card?: Card } {
  const validCards = getValidAttackCards(state);
  
  if (validCards.length === 0 || state.table.length >= 6) {
    return { action: 'pass' };
  }
  
  const defender = state.players[state.currentDefender];
  if (state.table.length >= defender.cards.length) {
    return { action: 'pass' };
  }
  
  if (difficulty === 'easy') {
    const randomIndex = Math.floor(Math.random() * validCards.length);
    return { action: 'attack', card: validCards[randomIndex] };
  }
  
  const trumpSuit = state.trump?.suit;
  const sortedCards = [...validCards].sort((a, b) => {
    const aIsTrump = a.suit === trumpSuit;
    const bIsTrump = b.suit === trumpSuit;
    
    if (aIsTrump && !bIsTrump) return 1;
    if (!aIsTrump && bIsTrump) return -1;
    
    return RANK_VALUES[a.rank] - RANK_VALUES[b.rank];
  });
  
  if (difficulty === 'hard') {
    const defenderCardCount = defender.cards.length;
    const undefendedCount = state.table.filter(p => !p.defenseCard).length;
    
    if (defenderCardCount <= 3 && undefendedCount >= 2) {
      return { action: 'pass' };
    }
    
    const lowNonTrumps = sortedCards.filter(c => 
      c.suit !== trumpSuit && RANK_VALUES[c.rank] <= 10
    );
    
    if (lowNonTrumps.length > 0) {
      return { action: 'attack', card: lowNonTrumps[0] };
    }
  }
  
  return { action: 'attack', card: sortedCards[0] };
}

function makeAIDefense(state: GameState, difficulty: string): { action: 'defend' | 'take'; card?: Card; targetIndex?: number } {
  const undefendedPairs = state.table
    .map((pair, index) => ({ pair, index }))
    .filter(({ pair }) => !pair.defenseCard);
  
  if (undefendedPairs.length === 0) {
    return { action: 'pass' as any };
  }
  
  const { index } = undefendedPairs[0];
  const validCards = getValidDefenseCards(state, index);
  
  if (validCards.length === 0) {
    return { action: 'take' };
  }
  
  const defender = state.players[state.currentDefender];
  const totalAttackCards = state.table.length * 2;
  
  if (difficulty === 'easy') {
    if (Math.random() < 0.3) {
      return { action: 'take' };
    }
    const randomIndex = Math.floor(Math.random() * validCards.length);
    return { action: 'defend', card: validCards[randomIndex], targetIndex: index };
  }
  
  const sortedCards = [...validCards].sort((a, b) => 
    RANK_VALUES[a.rank] - RANK_VALUES[b.rank]
  );
  
  const trumpSuit = state.trump?.suit;
  const nonTrumps = sortedCards.filter(c => c.suit !== trumpSuit);
  
  if (difficulty === 'hard') {
    const cardValue = (card: Card) => {
      const baseValue = RANK_VALUES[card.rank];
      const trumpBonus = card.suit === trumpSuit ? 20 : 0;
      return baseValue + trumpBonus;
    };
    
    const averageDefenseValue = validCards.reduce((sum, c) => sum + cardValue(c), 0) / validCards.length;
    const handValue = defender.cards.reduce((sum, c) => sum + cardValue(c), 0) / defender.cards.length;
    
    if (totalAttackCards > defender.cards.length || averageDefenseValue > handValue * 1.5) {
      return { action: 'take' };
    }
  }
  
  if (nonTrumps.length > 0) {
    return { action: 'defend', card: nonTrumps[0], targetIndex: index };
  }
  
  if (state.table.length >= defender.cards.length - 2) {
    return { action: 'take' };
  }
  
  return { action: 'defend', card: sortedCards[0], targetIndex: index };
}
