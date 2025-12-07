const quotes = [
  {
    quote:
      'The best time to plant a tree was 20 years ago. The second best time is now.',
    author: 'Steve Jobs',
  },
  {
    quote: 'Dream big and dare to fail.',
    author: 'Steve Jobs',
  },
  {
    quote: 'You miss 100% of the shots you don’t take.',
    author: 'Steve Jobs',
  },
  // added below
  {
    quote: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
  },
  {
    quote: 'Whether you think you can or you think you can’t, you’re right.',
    author: 'Henry Ford',
  },
  {
    quote: 'Act as if what you do makes a difference. It does.',
    author: 'William James',
  },
  {
    quote:
      'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston Churchill',
  },
  {
    quote: 'Do what you can, with what you have, where you are.',
    author: 'Theodore Roosevelt',
  },
  {
    quote: 'Everything you’ve ever wanted is on the other side of fear.',
    author: 'George Addair',
  },
  {
    quote: 'Happiness depends upon ourselves.',
    author: 'Aristotle',
  },
];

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
