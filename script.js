import quotes from './quotes.js';

const quoteText = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const btn = document.getElementById('btn');
const toggleFavoriteBtn = document.getElementById('toggle-favorite-btn');
const favoritesContainer = document.getElementById('favorites-container');

let currentQuoteIndex;

btn.addEventListener('click', getRandomQuote);
function getRandomQuote() {
  currentQuoteIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[currentQuoteIndex];
  console.log(currentQuoteIndex);
  // const { quote, author: quoteAuthor } = randomQuote;
  quoteText.textContent = randomQuote.quote;
  quoteAuthorElement.textContent = randomQuote.author;
  toggleFavoriteBtn.textContent = randomQuote.isFavorite
    ? 'Remove from favorite'
    : 'Add to favorite';
  toggleFavoriteBtn.style.display = 'inline-block';
}
toggleFavoriteBtn.addEventListener('click', () => {
  const currentQuote = quotes[currentQuoteIndex];
  currentQuote.isFavorite = !currentQuote.isFavorite;
  // if ((toggleFavoriteBtn.textContent = 'Add to Favorite')) {
  //   toggleFavoriteBtn.textContent = 'Remove from favorites';
  // } else {
  //   toggleFavoriteBtn.textContent = 'Add to Favorite';
  // }
  toggleFavoriteBtn.textContent = currentQuote.isFavorite
    ? 'Remove from favorite'
    : 'Add to favorite';
  if (currentQuote.isFavorite) {
    const favoriteCard = document.createElement('div');
    favoriteCard.classList.add('favorite-card');
    favoriteCard.innerHTML = `
       <p>${currentQuote.quote}</p>
       <p class="author">${currentQuote.author}</p>`;
    favoritesContainer.appendChild(favoriteCard);
  } else {
    const favoriteCards = document.querySelectorAll('.favorite-card');
    favoriteCards.forEach((card) => {
      if (card.textContent.includes(currentQuote.quote)) {
        card.remove();
      }
    });
  }
});

getRandomQuote();

// function toggleFavorite()
