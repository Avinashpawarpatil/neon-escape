export function difficulty(seconds) {
  return {
    level: 1 + Math.floor(seconds / 15),
    speed: Math.min(220 + seconds * 4, 620),
    delay: Math.max(900 - seconds * 8, 340)
  };
}
