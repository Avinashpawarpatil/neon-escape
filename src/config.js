export const W = 480;
// Taller canvas on tall phones, so there is less letterboxing.
export const H = Math.round(Math.min(Math.max(W * window.innerHeight / window.innerWidth, 800), 1040));
export const OY = (H - 800) / 2; // vertical offset that centres menu layouts
export const C = { bg: 0x08051a, purple: 0x9d4dff, blue: 0x3d6bff, cyan: 0x2ef2ff, pink: 0xff3da6, gold: 0xffd447 };
export const FONT = '"Trebuchet MS", system-ui, sans-serif';
export const text = (size, color = '#ffffff') => ({ fontFamily: FONT, fontSize: `${size}px`, color, fontStyle: 'bold' });
