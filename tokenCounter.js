function cleanText(text) {
  return text.trim();
}

function splitIntoWords(text) {
  return text.split(" ");
}

function removeEmptyWords(words) {
  return words.filter(function(word) {
    return word !== "";
  });
}

function estimateTokens(words) {
  return Math.ceil(words.length * 0.75);
}

function countTokens(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);
  return estimateTokens(filtered);
}

function countWords(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  return removeEmptyWords(words).length;
}

function characterCount(text) {
  return cleanText(text).length;
}

function estimateCost(tokenCount, pricePerMillionTokens) {
  return (tokenCount / 1000000) * pricePerMillionTokens;
}

function formatCost(cost) {
  return "$" + cost.toFixed(6);
}

function analyzeText(text) {
  const cleaned = cleanText(text);
  const words = splitIntoWords(cleaned);
  const filtered = removeEmptyWords(words);

  return {
    characters: cleaned.length,
    words: filtered.length,
    tokens: estimateTokens(filtered)
  };
}

const textarea = document.querySelector("#inputText");
const statChars = document.querySelector("#stat-chars");
const statWords = document.querySelector("#stat-words");
const statTokens = document.querySelector("#stat-tokens");
const saveBtn = document.querySelector("#save-btn");
const clearHistoryBtn = document.querySelector("#clear-history-btn");
const historyList = document.querySelector("#history-list");
const history = [];

function updateStats() {
  const analysis = analyzeText(textarea.value);
  statChars.textContent = "Characters: " + analysis.characters;
  statWords.textContent = "Words: " + analysis.words;
  statTokens.textContent = "Estimated tokens: " + analysis.tokens;
  saveBtn.disabled = textarea.value.trim() === "";
}

function renderHistory() {
  historyList.innerHTML = "";

  history.forEach(function(entry) {
    const li = document.createElement("li");
    li.textContent = entry.label + " " + entry.tokens + " tokens, " + entry.words + " words, " + entry.characters + " characters";
    historyList.appendChild(li);
  });
}

textarea.addEventListener("input", updateStats);

saveBtn.addEventListener("click", function() {
  if (textarea.value.trim() === "") {
    return;
  }

  const analysis = analyzeText(textarea.value);
  analysis.label = "Snapshot " + (history.length + 1);
  history.push(analysis);
  renderHistory();
});

clearHistoryBtn.addEventListener("click", function() {
  history.length = 0;
  renderHistory();
});

updateStats();
