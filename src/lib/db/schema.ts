import { pgTable, serial, text, timestamp, boolean, integer } from 'drizzle-orm/pg-core';

// Decks table - each deck belongs to a user (identified by Clerk user ID)
export const decks = pgTable('decks', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(), // Clerk user ID
  title: text('title').notNull(),
  description: text('description'),
  isPublic: boolean('is_public').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Cards table - each card belongs to a deck
export const cards = pgTable('cards', {
  id: serial('id').primaryKey(),
  deckId: integer('deck_id').references(() => decks.id, { onDelete: 'cascade' }).notNull(),
  front: text('front').notNull(),
  back: text('back').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Study sessions table - tracks when a user studies a specific card
export const studySessions = pgTable('study_sessions', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(), // Clerk user ID
  cardId: integer('card_id').references(() => cards.id, { onDelete: 'cascade' }).notNull(),
  result: text('result').notNull(), // 'correct', 'incorrect', 'skipped'
  timeSpent: integer('time_spent').notNull(), // in seconds
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Card progress table - tracks user's progress with each card (for spaced repetition)
export const cardProgress = pgTable('card_progress', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(), // Clerk user ID
  cardId: integer('card_id').references(() => cards.id, { onDelete: 'cascade' }).notNull(),
  difficulty: text('difficulty').notNull().default('medium'), // 'easy', 'medium', 'hard'
  interval: integer('interval').notNull().default(1), // days until next review
  repetitions: integer('repetitions').notNull().default(0),
  easeFactor: integer('ease_factor').notNull().default(250), // 250 = 2.5 (stored as integer)
  nextReview: timestamp('next_review').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
