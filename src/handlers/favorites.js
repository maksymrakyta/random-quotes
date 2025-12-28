import { quoteFavoriteBtn, removeFavoriteQuote } from '../../index.js';

function toggleFavoriteCard(quote, container) {
  quote.isFavorite
    ? showFavoriteCard(quote, container)
    : removeFavoriteCard(quote.id);
}

function handleFavorite(isFavorite) {
  showFavoriteBtn(quoteFavoriteBtn);
  toggleFavoriteBtnIcon(isFavorite);
}
// quoteFavoriteBtn.classList.toggle('fa', isFavorite);
// quoteFavoriteBtn.classList.toggle('far', !isFavorite);

function showFavoriteBtn(isFavorite) {
  if (quoteFavoriteBtn.style.display === 'none')
    quoteFavoriteBtn.style.display = 'inline-block';
  quoteFavoriteBtn.classList.toggle('fa', isFavorite);
  quoteFavoriteBtn.classList.toggle('far', !isFavorite);
}

function hideFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'none';
}

function showFavoriteCard(quote, container) {
  let { id, text, author } = quote;
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  //each favorite card should have data-favorite-quote-id HTML attribute
  favoriteCard.dataset.favoriteQuoteId = id;
  favoriteCard.innerHTML = `
  <div class="fav-card-content">
       <p class="quote">${text}</p>
       <p class="author">${author}</p>
  </div>
       <button class="btn btn-danger">Remove from favorites  <i class="far fa-trash-alt"></i></button>`;
  container.appendChild(favoriteCard);

  const removeBtn = favoriteCard.querySelector('.btn-danger');
  removeBtn.addEventListener('click', () => removeFavoriteQuote(id));
}

function removeFavoriteCard(id) {
  const card = document.querySelector(
    `.favorite-card[data-favorite-quote-id="${id}"]`
  );
  // card && card.remove();
  if (card) card.remove();
}

export {
  handleFavorite,
  toggleFavoriteCard,
  hideFavoriteBtn,
  showFavoriteCard,
  showFavoriteBtn,
  removeFavoriteCard,
};
