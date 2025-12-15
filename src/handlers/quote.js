import { handleFavorite } from './favorites.js';
import { generateRandomInt } from '../utils.js';
import quotes from '../data/quotes.js';

let currentQuote = null;

function handleQuote() {
  const randomQuote = chooseRandomQuote(quotes);
  currentQuote = randomQuote;
  displayQuote(randomQuote);
}

function displayQuote(quote) {
  const { text, author, isFavorite } = quote;
  const quoteText = document.getElementById('quote');
  const quoteAuthorElement = document.getElementById('quote-author');
  quoteText.textContent = text;
  quoteAuthorElement.textContent = author;
  handleFavorite(isFavorite);
}

function chooseRandomQuote(quotes) {
  const randomIndex = generateRandomInt(quotes);
  return quotes[randomIndex];
}
export { handleQuote, currentQuote };
