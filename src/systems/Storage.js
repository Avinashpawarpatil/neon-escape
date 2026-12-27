const KEY = 'neon-escape-best';
export function getBest() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}
export function saveBest(score) {
  const best = Math.max(score, getBest());
  try { localStorage.setItem(KEY, String(best)); } catch { /* storage blocked */ }
  return best;
}
