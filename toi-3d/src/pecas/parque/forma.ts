// No lugar de número (regra do canal: sem letra e sem número na imagem): cada `n` vira sempre a mesma figura cheia, na cor que o pincel já tem.
const PI = Math.PI;
export const forma = (g: CanvasRenderingContext2D, n: number | string, x: number, y: number, r: number) => {
  const k = Math.abs(typeof n === "number" ? n : [...n].reduce((a, c) => a + c.charCodeAt(0), 0)) % 5, pol = (m: number, f: (i: number) => number, a0 = -PI / 2) => { for (let i = 0; i < m; i++) { const a = a0 + (i / m) * 2 * PI, q = r * f(i); g[i ? "lineTo" : "moveTo"](x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); };
  g.beginPath();
  if (k === 0) pol(10, (i) => (i % 2 ? 0.48 : 1)); // estrela
  else if (k === 1) g.arc(x, y, r * 0.8, 0, 2 * PI); // bola
  else if (k === 2) pol(4, () => 1); // losango
  else if (k === 3) pol(16, (i) => (i % 2 ? 0.62 : 1)); // sol
  else { g.arc(x, y, r * 0.92, 0.25 * PI, 1.75 * PI); g.arc(x + r * 0.42, y, r * 0.68, 1.68 * PI, 0.32 * PI, true); g.closePath(); } // lua
  g.fill();
};
