import { db } from './index';
import { decks, cards, studySessions, cardProgress } from './schema';
import { eq, and, desc, asc } from 'drizzle-orm';

// Deck operations
export async function createDeck(userId: string, title: string, description?: string) {
  const [deck] = await db.insert(decks).values({
    userId,
    title,
    description,
  }).returning();
  return deck;
}

export async function getUserDecks(userId: string) {
  return await db
    .select()
    .from(decks)
    .where(eq(decks.userId, userId))
    .orderBy(desc(decks.updatedAt));
}

export async function getDeckById(deckId: number, userId: string) {
  const [deck] = await db
    .select()
    .from(decks)
    .where(and(eq(decks.id, deckId), eq(decks.userId, userId)));
  return deck;
}

export async function updateDeck(deckId: number, userId: string, updates: { title?: string; description?: string }) {
  const [deck] = await db
    .update(decks)
    .set({ ...updates, updatedAt: new Date() })
    .where(and(eq(decks.id, deckId), eq(decks.userId, userId)))
    .returning();
  return deck;
}

export async function deleteDeck(deckId: number, userId: string) {
  await db
    .delete(decks)
    .where(and(eq(decks.id, deckId), eq(decks.userId, userId)));
}

// Card operations
export async function createCard(deckId: number, front: string, back: string) {
  const [card] = await db.insert(cards).values({
    deckId,
    front,
    back,
  }).returning();
  return card;
}

export async function getDeckCards(deckId: number) {
  return await db
    .select()
    .from(cards)
    .where(eq(cards.deckId, deckId))
    .orderBy(asc(cards.createdAt));
}

export async function updateCard(cardId: number, updates: { front?: string; back?: string }) {
  const [card] = await db
    .update(cards)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(cards.id, cardId))
    .returning();
  return card;
}

export async function deleteCard(cardId: number) {
  await db.delete(cards).where(eq(cards.id, cardId));
}

// Study session operations
export async function recordStudySession(userId: string, cardId: number, result: 'correct' | 'incorrect' | 'skipped', timeSpent: number) {
  const [session] = await db.insert(studySessions).values({
    userId,
    cardId,
    result,
    timeSpent,
  }).returning();
  return session;
}

// Card progress operations (for spaced repetition)
export async function getCardProgress(userId: string, cardId: number) {
  const [progress] = await db
    .select()
    .from(cardProgress)
    .where(and(eq(cardProgress.userId, userId), eq(cardProgress.cardId, cardId)));
  return progress;
}

export async function updateCardProgress(userId: string, cardId: number, updates: {
  difficulty?: 'easy' | 'medium' | 'hard';
  interval?: number;
  repetitions?: number;
  easeFactor?: number;
  nextReview?: Date;
}) {
  const [progress] = await db
    .update(cardProgress)
    .set({ ...updates, updatedAt: new Date() })
    .where(and(eq(cardProgress.userId, userId), eq(cardProgress.cardId, cardId)))
    .returning();
  return progress;
}

export async function createCardProgress(userId: string, cardId: number, nextReview: Date) {
  const [progress] = await db.insert(cardProgress).values({
    userId,
    cardId,
    nextReview,
  }).returning();
  return progress;
}

// Get cards due for review (for spaced repetition)
export async function getCardsDueForReview(userId: string, deckId?: number) {
  const now = new Date();
  let query = db
    .select({
      card: cards,
      progress: cardProgress,
    })
    .from(cards)
    .leftJoin(cardProgress, and(
      eq(cardProgress.cardId, cards.id),
      eq(cardProgress.userId, userId)
    ))
    .where(
      and(
        eq(cards.deckId, deckId || cards.deckId),
        // Card is due for review if no progress exists or nextReview is in the past
        // This is a simplified version - you might want to add more complex logic
      )
    );

  if (deckId) {
    query = query.where(eq(cards.deckId, deckId));
  }

  return await query;
}
