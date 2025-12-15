import { handleQuote } from './src/handlers/quote.js';

const generateBtn = document.getElementById('generateBtn');
generateBtn.addEventListener('click', handleQuote);
