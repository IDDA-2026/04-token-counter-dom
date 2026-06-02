import analyzeText from "./utils.js";
import {
  addSnapshot,
  clearHistory,
  getHistory,
  getSnapshotCount,
} from "./history.js";

const textarea = document.querySelector("#inputText");
const statChars = document.querySelector("#stat-chars");
const statWords = document.querySelector("#stat-words");
const statTokens = document.querySelector("#stat-tokens");
const saveBtn = document.querySelector("#save-btn");
const clearBtn = document.querySelector("#clear-btn");
const historyList = document.querySelector("#history-list");
const peakTokensEl = document.querySelector("#peak-tokens");

function updatePeakTokens() {
  const history = getHistory();

  if (history.length === 0) {
    peakTokensEl.textContent = "";
    return;
  }

  const tokenCounts = history.map(function (e) {
    return e.tokens;
  });
  const peak = Math.max.apply(null, tokenCounts);
  peakTokensEl.textContent = "Peak across snapshots: " + peak + " tokens";
}

function renderHistory() {
  const history = getHistory();

  historyList.innerHTML = "";

  history.forEach(function (entry) {
    const li = document.createElement("li");
    li.textContent =
      entry.label +
      " (" +
      entry.timestamp +
      ") — " +
      entry.tokens +
      " tokens, " +
      entry.words +
      " words, " +
      entry.characters +
      " characters";
    historyList.appendChild(li);
  });

  updatePeakTokens();
}

function updateSaveButton() {
  saveBtn.disabled = textarea.value.trim() === "";
}

textarea.addEventListener("input", function () {
  const analysis = analyzeText(textarea.value);
  statChars.textContent = "Characters: " + analysis.characters;
  statWords.textContent = "Words: " + analysis.words;
  statTokens.textContent = "Estimated tokens: " + analysis.tokens;
  updateSaveButton();
});

saveBtn.addEventListener("click", function () {
  if (textarea.value.trim() === "") {
    return;
  }

  const analysis = analyzeText(textarea.value);
  analysis.label = "Snapshot " + (getSnapshotCount() + 1);
  addSnapshot(analysis);
  renderHistory();
});

clearBtn.addEventListener("click", function () {
  clearHistory();
  renderHistory();
});

updateSaveButton();
