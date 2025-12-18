import { handleFavorite } from './favorites.js';
import { generateRandomInt } from '../utils.js';

function handleQuote(quotes, setCurrentQuote) {
  const randomQuote = chooseRandomQuote(quotes);
  setCurrentQuote(randomQuote);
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
export { handleQuote };
