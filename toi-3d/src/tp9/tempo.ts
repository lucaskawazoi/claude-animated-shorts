// O relógio do filme: `narracao.json` diz quando cada linha começa e acaba. Linha gravada tem número (1, 2…); fala nova, tem nome ("A1", "E21"): as novas entraram por `linha/tp9/voz/encaixa.py`.
import N from "./narracao.json";
export type Linha = { c: string; n: number | string; a: number; b: number; x: string; w: [string, number][] };
export const LINHAS = N.linhas as unknown as Linha[], FIM9 = (N.fim as number) + 6; // + a última imagem, sem voz
const M = new Map(LINHAS.map((l) => [`${l.c}.${l.n}`, l]));
export type NL = number | string;
export const ln = (c: number, n: NL): Linha => { const l = M.get(`${String(c).padStart(2, "0")}.${n}`); if (!l) throw new Error(`linha ${c}.${n} não existe`); return l; };
/** começo da linha; `u` = fração dentro dela, `d` = segundos a somar */
export const em = (c: number, n: NL, u = 0, d = 0) => { const l = ln(c, n); return l.a + (l.b - l.a) * u + d; };
/** instante em que a palavra que começa por `p` é dita; `k` = 2ª, 3ª vez */
export const palavra = (c: number, n: NL, p: string, k = 1): number => { const L = ln(c, n).w.filter(([x]) => x.toLowerCase().replace(/^[«"“(]/, "").startsWith(p.toLowerCase())); if (!L[k - 1]) throw new Error(`«${p}» (${k}) não está em ${c}.${n}`); return L[k - 1][1]; };
