export function cleanText(text) {
  return text.trim();
}

export function splitIntoWords(text) {
  return text.split(" ");
}

export function removeEmptyWords(words) {
  return words.filter((word) => word !== "");
}

export function estimateTokens(words) {
  return Math.ceil(words.length * 0.75);
}

export function countTokens(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);
  return estimateTokens(filtered);
}

export default function analyzeText(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);

  return {
    characters: cleaned.length,
    words: filtered.length,
    tokens: estimateTokens(filtered),
  };
}

export function estimateCost(tokenCount, pricePerMillion) {
  return (tokenCount * pricePerMillion) / 1_000_000;
}

const emailTokens = Math.ceil(500 * 0.75);
const models = [
  ["GPT-5.4", 2.5],
  ["o4-mini", 1.1],
  ["Claude Sonnet 4.6", 3.0],
  ["Claude Opus 4.7", 5.0],
  ["Gemini 3.1 Pro Preview", 2.0],
  ["Gemini 2.5 Flash", 0.3],
  ["DeepSeek V4 Flash", 0.14],
  ["DeepSeek V4 Pro", 0.44],
];

console.log(`500-word email (~${emailTokens} tokens) — estimated input cost:`);
models.forEach(function ([name, price]) {
  const cost = estimateCost(emailTokens, price);
  console.log(`  ${name}: $${cost.toFixed(6)}`);
});

const englishSample = "Hello, world!";
const otherLanguageSample = "Salam, dünya!";
console.log("English sample tokens:", countTokens(englishSample));
console.log("Azerbaijani sample tokens:", countTokens(otherLanguageSample));
console.log(analyzeText("Prepare for trouble, and make it double!"));
