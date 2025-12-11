import quotes from './src/quotes.js';
import {
  hideFavoriteCard,
  showFavoriteCard,
  toggleFavoriteIcon,
} from './src/favoritesHandler.js';

const quoteText = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const btn = document.getElementById('btn');
const toggleFavoriteBtn = document.getElementById('toggle-favorite-btn');
const favoritesContainer = document.getElementById('favorites-container');

let currentQuoteIndex;

function getRandomQuote() {
  currentQuoteIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[currentQuoteIndex];
  console.log(currentQuoteIndex);
  // const { quote, author: quoteAuthor } = randomQuote;
  quoteText.textContent = randomQuote.quote;
  quoteAuthorElement.textContent = randomQuote.author;
  toggleFavoriteIcon(randomQuote.isFavorite, toggleFavoriteBtn);
  // toggleFavoriteBtn.textContent = randomQuote.isFavorite
  //   ? 'Remove from favorite'
  //   : 'Add to favorite';
  toggleFavoriteBtn.style.display = 'inline-block';
}

function toggleFavorite() {
  const currentQuote = quotes[currentQuoteIndex];
  currentQuote.isFavorite = !currentQuote.isFavorite;
  toggleFavoriteIcon(currentQuote.isFavorite, toggleFavoriteBtn);

  if (currentQuote.isFavorite) {
    showFavoriteCard(
      currentQuote.quote,
      currentQuote.author,
      favoritesContainer
    );
  } else {
    hideFavoriteCard(currentQuote.quote);
  }
}

btn.addEventListener('click', getRandomQuote);
toggleFavoriteBtn.addEventListener('click', toggleFavorite);

getRandomQuote();

// function toggleFavorite()
