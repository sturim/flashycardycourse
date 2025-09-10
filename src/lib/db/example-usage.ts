// Example usage of the flashcard database
import { createDeck, createCard, getUserDecks, getDeckCards, recordStudySession } from './queries';

// Example: Creating a deck for learning Indonesian
export async function createIndonesianDeck(userId: string) {
  // Create the deck
  const deck = await createDeck(
    userId,
    "Indonesian Language Basics",
    "Learn basic Indonesian words and phrases"
  );

  // Add some cards
  await createCard(deck.id, "Dog", "Anjing");
  await createCard(deck.id, "Cat", "Kucing");
  await createCard(deck.id, "Hello", "Halo");
  await createCard(deck.id, "Thank you", "Terima kasih");
  await createCard(deck.id, "Good morning", "Selamat pagi");

  return deck;
}

// Example: Creating a deck for British history
export async function createBritishHistoryDeck(userId: string) {
  const deck = await createDeck(
    userId,
    "British History Facts",
    "Important dates and events in British history"
  );

  // Add some cards
  await createCard(deck.id, "When was the battle of hastings?", "1066");
  await createCard(deck.id, "Who was the first Tudor monarch?", "Henry VII");
  await createCard(deck.id, "When did the Great Fire of London occur?", "1666");
  await createCard(deck.id, "Who wrote 'A Tale of Two Cities'?", "Charles Dickens");

  return deck;
}

// Example: Getting all decks for a user
export async function getUserDecksExample(userId: string) {
  const userDecks = await getUserDecks(userId);
  console.log(`User has ${userDecks.length} decks:`);
  userDecks.forEach(deck => {
    console.log(`- ${deck.title}: ${deck.description || 'No description'}`);
  });
  return userDecks;
}

// Example: Getting cards from a specific deck
export async function getDeckCardsExample(deckId: number) {
  const cards = await getDeckCards(deckId);
  console.log(`Deck has ${cards.length} cards:`);
  cards.forEach(card => {
    console.log(`- Front: ${card.front} | Back: ${card.back}`);
  });
  return cards;
}

// Example: Recording a study session
export async function studyCardExample(userId: string, cardId: number) {
  // Simulate studying a card
  const timeSpent = Math.floor(Math.random() * 30) + 5; // 5-35 seconds
  const result = Math.random() > 0.3 ? 'correct' : 'incorrect'; // 70% correct rate
  
  const session = await recordStudySession(userId, cardId, result, timeSpent);
  console.log(`Studied card ${cardId}: ${result} in ${timeSpent} seconds`);
  
  return session;
}
