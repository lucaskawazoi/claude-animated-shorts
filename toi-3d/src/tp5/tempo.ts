// O relógio do filme: `narracao.json` diz quando cada linha do roteiro começa e acaba. Antes da voz é estimativa; depois, a medida (`voz/tempos.py`). Nenhum plano escreve segundo à mão.
import N from "./narracao.json";
export type Linha = { c: string; n: number; a: number; b: number; x: string };
export const LINHAS = N.linhas as Linha[], FIM5 = N.fim as number;
const M = new Map(LINHAS.map((l) => [`${l.c}.${l.n}`, l]));
/** linha n (1 em diante) da cena c */
export const ln = (c: number, n: number): Linha => { const l = M.get(`${String(c).padStart(2, "0")}.${n}`); if (!l) throw new Error(`linha ${c}.${n} não existe`); return l; };
/** começo da linha; `u` = fração dentro dela, `d` = segundos a somar */
export const em = (c: number, n: number, u = 0, d = 0) => { const l = ln(c, n); return l.a + (l.b - l.a) * u + d; };
const limpa = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "").trim();
/** instante em que `p` (uma ou mais palavras; a última pode ser só o começo) é dita na linha */
export const palavra = (c: number, n: number, p: string): number => { const l = ln(c, n) as Linha & { w?: [string, number][] }, q = limpa(p).split(/\s+/), W = (l.w ?? []).map(([x, t]) => [limpa(x), t] as const); if (W.length) { for (let i = 0; i + q.length <= W.length; i++) if (q.every((x, k) => (k < q.length - 1 ? W[i + k][0] === x : W[i + k][0].startsWith(x)))) return W[i][1]; throw new Error(`«${p}» não está em ${c}.${n}: ${l.x}`); } const i = l.x.toLowerCase().indexOf(p.toLowerCase()); if (i < 0) throw new Error(`«${p}» não está em ${c}.${n}`); return l.a + ((l.b - l.a) * i) / l.x.length; };
