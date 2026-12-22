// Base numérica da v4: vetores, curvas de tempo e ruído suave. Tudo puro (cada quadro se calcula sozinho, em qualquer ordem).
export type V3 = [number, number, number];
export type Ease = "lin" | "sm" | "in" | "out" | "io" | "back" | "antic" | "pop" | "elas" | "bounce" | "step" | "cai";

export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mix3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
export const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const dist3 = (a: V3, b: V3) => len3(sub3(a, b));
export const nrm3 = (a: V3): V3 => { const l = len3(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const PI = Math.PI;

export const ease = (e: Ease, u: number): number => {
  if (e === "pop") return u <= 0 ? 0 : 1 - Math.exp(-u * 6.2) * Math.cos(u * 9.5); // passa do ponto e assenta (u pode passar de 1)
  if (e === "elas") return u <= 0 ? 0 : 1 - Math.exp(-u * 4) * Math.cos(u * 16);
  const t = cl(u);
  switch (e) {
    case "lin": return t;
    case "sm": return t * t * (3 - 2 * t);
    case "in": return t * t * t;
    case "out": return 1 - (1 - t) ** 3;
    case "io": return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    case "back": { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; }
    case "antic": { const c = 1.7; const c2 = c * 1.525; // recua, faz e passa do ponto
      return t < 0.5 ? ((2 * t) ** 2 * ((c2 + 1) * 2 * t - c2)) / 2 : ((2 * t - 2) ** 2 * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2; }
    case "bounce": { const n = 7.5625, d = 2.75; let x = t; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; }
    case "cai": return t * t;
    case "step": return t >= 1 ? 1 : 0;
  }
  return t;
};
/** valor por chaves [tempo, valor, curva até ele] */
export const kf = (t: number, ks: [number, number, Ease?][]): number => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1, e = "sm"] = ks[i]; return v0 + (v1 - v0) * ease(e, (t - t0) / (t1 - t0)); }
  return ks[ks.length - 1][1];
};
export const kf3 = (t: number, ks: [number, V3, Ease?][]): V3 =>
  [0, 1, 2].map((i) => kf(t, ks.map(([a, v, e]) => [a, v[i], e] as [number, number, Ease?]))) as V3;

const h = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
export const rnd = (n: number) => h(n);
/** ruído suave −1..1 */
export const ns = (t: number, seed = 0) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return (h(i + seed * 17.3) * (1 - u) + h(i + 1 + seed * 17.3) * u) * 2 - 1; };
/** oscilação que morre: 1 no instante 0 */
export const ring = (tt: number, w = 28, d = 9) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.cos(tt * w));
/** tranco que começa em 0, sobe e morre */
export const kick = (tt: number, w = 22, d = 7) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.sin(tt * w));
/** janela 0..1..0 entre a e b, com rampas r */
export const win = (t: number, a: number, b: number, r = 0.06) => cl((t - a) / r) * cl((b - t) / r);
