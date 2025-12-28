import quotes from '../data/quotes.js';
import { generateRandomInt } from '../utils/math.js';

function getRandomQuote() {
  // const randomIndex = generateRandomInt(quotes);
  // const randomQuote = { ...quotes[randomIndex] };
  // return randomQuote;
  return { ...quotes[generateRandomInt(quotes)] };
}
export { getRandomQuote };
