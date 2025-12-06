const quotes = [
  'The best time to plant a tree was 20 years ago. The second best time is now.',
  'Dream big and dare to fail.',
  'You miss 100% of the shots you don’t take.',
  'Everything you can imagine is real.',
  'Do what you can, with what you have, where you are.',
];

const quoteText = document.getElementById('quote');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
});
