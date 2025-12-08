import quotes from './quotes.js';

const quoteText = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  // const { quote, author: quoteAuthor } = randomQuote;
  quoteText.textContent = randomQuote.quote;
  quoteAuthorElement.textContent = randomQuote.author;
});
