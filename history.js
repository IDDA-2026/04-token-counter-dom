const history = [];

export function addSnapshot(entry) {
  entry.timestamp = new Date().toLocaleTimeString();
  history.push(entry);
}

export function clearHistory() {
  history.length = 0;
}

export function getHistory() {
  return history;
}

export function getSnapshotCount() {
  return history.length;
}
