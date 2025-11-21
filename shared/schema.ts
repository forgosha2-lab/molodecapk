import { pgTable, serial, text, integer, timestamp, boolean, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  balance: integer('balance').default(10000),
  gamesPlayed: integer('games_played').default(0),
  gamesWon: integer('games_won').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const games = pgTable('games', {
  id: serial('id').primaryKey(),
  roomId: text('room_id').notNull(),
  stake: integer('stake').notNull(),
  players: jsonb('players'),
  winner: integer('winner'),
  gameState: jsonb('game_state'),
  createdAt: timestamp('created_at').defaultNow(),
  finishedAt: timestamp('finished_at'),
});

export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  amount: integer('amount').notNull(),
  type: text('type').notNull(),
  gameId: integer('game_id').references(() => games.id),
  createdAt: timestamp('created_at').defaultNow(),
});
