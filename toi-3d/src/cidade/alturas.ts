// O que é sólido na cidade, sem desenhar: para apoiar pé, tábua, bicho ou câmera. A primeira chamada monta a cidade inteira (≈ 1 s) e guarda.
import { bairro } from "./quarteirao"; import { LUGARES } from "./lugares/indice"; import { miudeza } from "./miudeza"; import { Caixa, Obra } from "./obra"; import { alto } from "./terreno";
let C: Caixa[] | null = null;
export const caixas = (): Caixa[] => (C ??= (() => { const o = new Obra("x"); bairro(o); miudeza(o); const L = [...o.caixas]; for (const l of LUGARES) if (l.fixo) { const q = new Obra(l.nome); l.fixo(q); L.push(...q.caixas); } return L; })());
const em = (c: Caixa, x: number, z: number, m = 0) => { const a = x - c.p[0], b = z - c.p[2], k = Math.cos(c.ry), s = Math.sin(c.ry); return Math.abs(a * k - b * s) < c.s[0] / 2 + m && Math.abs(a * s + b * k) < c.s[2] / 2 + m; };
/** altura do que há em (x, z): laje de prédio, telhado, ou o chão. Prédio de `predio()` tem a laje 0,39 m acima da parede: já está somado; casa de telha é inclinada, e aqui vem a altura da parede */
export const teto = (x: number, z: number): number => caixas().reduce((y, c) => (em(c, x, z) ? Math.max(y, c.p[1] + c.s[1] / 2 + (c.nome === "x" ? 0.39 : 0)) : y), alto(x, z));
/** os telhados a menos de `r` m, do mais perto ao mais longe: centro da laje, tamanho e giro */
export const telhados = (x: number, z: number, r: number) => caixas().filter((c) => c.p[1] + c.s[1] / 2 > 3 && Math.min(c.s[0], c.s[2]) > 3).map((c) => ({ p: [c.p[0], teto(c.p[0], c.p[2]), c.p[2]] as [number, number, number], larg: c.s[0], prof: c.s[2], ry: c.ry, d: Math.hypot(c.p[0] - x, c.p[2] - z) })).filter((q) => q.d < r).sort((a, b) => a.d - b.d);
