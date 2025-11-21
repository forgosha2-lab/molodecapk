import type { GameState, Player, Card, AttackDefensePair, GameSettings } from '../types/game';
import { createDeck, canBeatCard, getLowestTrump } from './deck';

export function initializeGame(settings: GameSettings): GameState {
  const deck = createDeck(settings.deckType);
  const players: Player[] = [];

  for (let i = 0; i < settings.playerCount; i++) {
    players.push({
      id: `player-${i}`,
      name: i === 0 ? 'Вы' : `Игрок ${i + 1}`,
      cards: [],
      isAI: i !== 0,
      position: i
    });
  }

  const trump = deck[deck.length - 1];
  
  for (let i = 0; i < 6; i++) {
    for (const player of players) {
      if (deck.length > 1) {
        const card = deck.pop()!;
        player.cards.push(card);
      }
    }
  }

  const firstAttacker = findFirstAttacker(players, trump.suit);

  return {
    players,
    deck,
    trump,
    currentAttacker: firstAttacker,
    currentDefender: (firstAttacker + 1) % players.length,
    table: [],
    gamePhase: 'attacking',
    winner: null,
    losers: [],
    deckSize: settings.deckType,
    settings,
    stake: settings.stake,
    money: 10000
  };
}

function findFirstAttacker(players: Player[], trumpSuit: string): number {
  let lowestTrumpPlayer = 0;
  let lowestTrump: Card | null = null;

  players.forEach((player, index) => {
    const playerLowestTrump = getLowestTrump(player.cards, trumpSuit as any);
    if (playerLowestTrump && (!lowestTrump || 
        (lowestTrump && playerLowestTrump.rank < lowestTrump.rank))) {
      lowestTrump = playerLowestTrump;
      lowestTrumpPlayer = index;
    }
  });

  return lowestTrumpPlayer;
}

export function canAttackWithCard(card: Card, table: AttackDefensePair[]): boolean {
  if (table.length === 0) return true;
  
  const tableRanks = new Set<string>();
  table.forEach(pair => {
    tableRanks.add(pair.attackCard.rank);
    if (pair.defenseCard) {
      tableRanks.add(pair.defenseCard.rank);
    }
  });
  
  return tableRanks.has(card.rank);
}

export function attackWithCard(state: GameState, card: Card): GameState {
  if (!canAttackWithCard(card, state.table)) {
    return state;
  }
  
  const defender = state.players[state.currentDefender];
  if (state.table.length >= defender.cards.length || state.table.length >= 6) {
    return state;
  }
  
  const newState = { ...state };
  const attacker = newState.players[newState.currentAttacker];
  
  attacker.cards = attacker.cards.filter(c => c.id !== card.id);
  newState.table.push({ attackCard: card });
  
  if (state.gamePhase === 'waiting_for_defender_confirm') {
    newState.gamePhase = 'throwing';
  } else {
    newState.gamePhase = 'defending';
  }
  
  return newState;
}

export function defendWithCard(state: GameState, defenseCard: Card, attackCardIndex: number): GameState {
  if (!state.trump) return state;
  
  const newState = { ...state };
  const defender = newState.players[newState.currentDefender];
  const attackCard = newState.table[attackCardIndex].attackCard;
  
  if (!canBeatCard(attackCard, defenseCard, state.trump.suit)) {
    return state;
  }
  
  defender.cards = defender.cards.filter(c => c.id !== defenseCard.id);
  newState.table[attackCardIndex].defenseCard = defenseCard;
  
  const allDefended = newState.table.every(pair => pair.defenseCard !== undefined);
  if (allDefended) {
    newState.gamePhase = 'waiting_for_defender_confirm';
  }
  
  return newState;
}

export function defenderTakesCards(state: GameState): GameState {
  const newState = { ...state };
  const defender = newState.players[newState.currentDefender];
  
  newState.table.forEach(pair => {
    defender.cards.push(pair.attackCard);
    if (pair.defenseCard) {
      defender.cards.push(pair.defenseCard);
    }
  });
  
  newState.table = [];
  newState.currentAttacker = (newState.currentDefender + 1) % newState.players.length;
  newState.currentDefender = (newState.currentAttacker + 1) % newState.players.length;
  
  refillHands(newState);
  newState.gamePhase = 'attacking';
  
  return checkGameEnd(newState);
}

export function endAttack(state: GameState): GameState {
  const newState = { ...state };
  
  newState.table = [];
  newState.currentAttacker = newState.currentDefender;
  newState.currentDefender = (newState.currentAttacker + 1) % newState.players.length;
  
  refillHands(newState);
  newState.gamePhase = 'attacking';
  
  return checkGameEnd(newState);
}

function refillHands(state: GameState): void {
  const playerOrder = [];
  for (let i = 0; i < state.players.length; i++) {
    const index = (state.currentAttacker + i) % state.players.length;
    playerOrder.push(index);
  }
  
  for (const playerIndex of playerOrder) {
    const player = state.players[playerIndex];
    while (player.cards.length < 6 && state.deck.length > 0) {
      player.cards.push(state.deck.pop()!);
    }
  }
}

function checkGameEnd(state: GameState): GameState {
  const playersWithCards = state.players.filter(p => p.cards.length > 0);
  
  if (playersWithCards.length === 1) {
    state.gamePhase = 'finished';
    state.losers.push(playersWithCards[0].position);
  } else if (playersWithCards.length === 0) {
    state.gamePhase = 'finished';
  }
  
  return state;
}

export function getValidDefenseCards(state: GameState, attackCardIndex: number): Card[] {
  if (!state.trump) return [];
  
  const defender = state.players[state.currentDefender];
  const attackCard = state.table[attackCardIndex].attackCard;
  
  return defender.cards.filter(card => canBeatCard(attackCard, card, state.trump!.suit));
}

export function getValidAttackCards(state: GameState): Card[] {
  const attacker = state.players[state.currentAttacker];
  return attacker.cards.filter(card => canAttackWithCard(card, state.table));
}
