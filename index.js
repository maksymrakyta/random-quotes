import { displayCurrentQuote } from './src/handlers/currentQuote.js';
import {
  showFavoriteBtn,
  hideFavoriteBtn,
  showFavoriteCard,
  toggleFavoriteCard,
  removeFavoriteCard,
} from './src/handlers/favorites.js';
import {
  localStorageGetItem,
  localStorageSetItem,
} from './src/utils/localStorage.js';
import { getRandomQuote } from './src/handlers/randomQuote.js';
import { removeObjectFromArrayById } from './src/utils/array.js';

const CURRENT_QUOTE_KEY = 'currentQuote';
const FAVORITE_QUOTES_KEY = 'favoriteQuotes';

const randomQuoteBtn = document.getElementById('random-quote-btn');
const quoteFavoriteBtn = document.getElementById('quote-favorite-btn');
const favoritesContainer = document.getElementById('favorites-container');

let currentQuote = null;
const favoriteQuotes = [];

function removeFavoriteQuote(id) {
  //REMOVE FAVORITE QUOTE
  //If we are removing from favorites the current quote, we need to toggle its isFavorite property and update UI accordingly,
  // removing from favorites container and toggling favorite icon
  if (currentQuote.id === id) {
    toggleCurrentQuote();
  }
  // else {
  //sync app state and toggle isFavorite of the current quote
  removeObjectFromArrayById(favoriteQuotes, id);
  //Remove favorite card from UI
  removeFavoriteCard(id);
  //Save favorite quote to local storage
  localStorageSetItem(FAVORITE_QUOTES_KEY, favoriteQuotes);
  ////the to find favorite quote in the HTML module and check if its id matches the current quote id
  // const currentQuote = document.querySelector('[data-current-quote-id]');
  // const currentQuoteId = currentQuote.dataset.currentQuoteId;
  // }
}

function toggleCurrentQuote() {
  //change local storage favoriteQuote
  currentQuote.isFavorite = !currentQuote.isFavorite;
  //updated UI by toggling favorite icon in the UI (no need to display again)
  // toggleFavoriteBtnIcon();
  showFavoriteBtn(currentQuote.isFavorite);
  //CURRENT QUOTE update
  localStorageSetItem(CURRENT_QUOTE_KEY, currentQuote);

  //FAVORITE QUOTES update
  // synce app state and update favoriteQuotes array
  if (currentQuote.isFavorite) {
    favoriteQuotes.push({ ...currentQuote });
  } else {
    removeObjectFromArrayById(favoriteQuotes, currentQuote.id);
  }
  //update UI by showing favorite card or removing it from the UI
  toggleFavoriteCard(currentQuote, favoritesContainer);
  //Save favorite quote to local storage
  localStorageSetItem(FAVORITE_QUOTES_KEY, favoriteQuotes);
}

function setCurrentQuote(quote) {
  //SET CURRENT QUOTE WHEN LOADED FrOM LOCAL STORAGE OR RECEIVED RANDOMLY
  //new random quote received
  //Change app state and write copy of the quote to the current quote
  currentQuote = { ...quote };
  // check if id of the current quote is among ids of the favorite quotes. If so set isFavorite to true
  currentQuote.isFavorite = !!favoriteQuotes.find(
    (favoriteQuote) => favoriteQuote.id === currentQuote.id
  );
  //show current quote in the UI
  displayCurrentQuote(currentQuote);
  //Display favorite icon and change its state according to isFavorite property of the current quote
  showFavoriteBtn(currentQuote.isFavorite);
  //Save current quote to local storage
  localStorageSetItem(CURRENT_QUOTE_KEY, currentQuote);
}

hideFavoriteBtn();
quoteFavoriteBtn.addEventListener('click', toggleCurrentQuote);
randomQuoteBtn.addEventListener('click', () => {
  setCurrentQuote(getRandomQuote()); // exppecting new random quote {id, text, author}
});

function init() {
  const favoriteQuotesFromStorage = localStorageGetItem(FAVORITE_QUOTES_KEY);
  if (favoriteQuotesFromStorage) {
    favoriteQuotesFromStorage.forEach((quote) => {
      favoriteQuotes.push(quote);
      showFavoriteCard(quote, favoritesContainer);
    });
  }
  const currentQuoteFromStorage = localStorageGetItem(CURRENT_QUOTE_KEY);
  if (currentQuoteFromStorage) {
    setCurrentQuote(currentQuoteFromStorage);
  }
}
window.addEventListener('load', init);

export { quoteFavoriteBtn, removeFavoriteQuote };
