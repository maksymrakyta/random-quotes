import { quoteFavoriteBtn } from '../../index.js';

function toggleFavorite(quote, setCurrentQuote, container) {
  const shouldToggleIsFavorite = true;
  setCurrentQuote(quote, shouldToggleIsFavorite);
  toggleFavoriteBtnIcon(quote.isFavorite);
  if (quote.isFavorite) {
    showFavoriteCard(quote, container, setCurrentQuote);
  } else {
    removeFavoriteCard(quote.id);
  }
}

function handleFavorite(isFavorite) {
  showFavoriteBtn(quoteFavoriteBtn);
  toggleFavoriteBtnIcon(isFavorite);
}
function toggleFavoriteBtnIcon(isFavorite) {
  quoteFavoriteBtn.classList.toggle('fa', isFavorite);
  quoteFavoriteBtn.classList.toggle('far', !isFavorite);
}

function showFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'inline-block';
}

function hideFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'none';
}

function removeFavoriteQuote(quote, setCurrentQuote) {
  const shouldToggleIsFavorite = true;
  setCurrentQuote(quote, shouldToggleIsFavorite);
  removeFavoriteCard(quote.id);
  const currentQuote = document.querySelector('[data-current-quote-id]');
  const currentQuoteId = currentQuote.dataset.currentQuoteId;
  if (currentQuoteId === quote.id) {
    toggleFavoriteBtnIcon(quote.isFavorite);
  }
  quote.isFavorite = true;
  setCurrentQuote(quote, true);
}

function showFavoriteCard(quote, container, setCurrentQuote) {
  let { id, text, author, isFavorite } = quote;
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  favoriteCard.dataset.favoriteQuoteId = id;
  favoriteCard.innerHTML = `
  <div class="fav-card-content">
       <p class="quote">${text}</p>
       <p class="author">${author}</p>
  </div>
       <button class="btn btn-danger">Remove from favorites  <i class="far fa-trash-alt"></i></button>`;
  container.appendChild(favoriteCard);

  const removeBtn = favoriteCard.querySelector('.btn-danger');
  removeBtn.addEventListener('click', () =>
    removeFavoriteQuote(quote, setCurrentQuote)
  );
}

function removeFavoriteCard(id) {
  const card = document.querySelector(
    `.favorite-card[data-favorite-quote-id="${id}"]`
  );
  // card && card.remove();
  if (card) {
    card.remove();
  }
}

export { handleFavorite, toggleFavorite, hideFavoriteBtn, showFavoriteCard };
