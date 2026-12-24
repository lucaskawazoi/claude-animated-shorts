// O relógio do filme: `narracao.json` diz quando cada linha do roteiro começa e acaba. Antes da voz é estimativa; depois, a medida (`voz/tempos.py`). Nenhum plano escreve segundo à mão.
import N from "./narracao.json";
export type Linha = { c: string; n: number; a: number; b: number; x: string };
export const LINHAS = N.linhas as Linha[], FIM10 = (N.fim as number) + 10; // + a última imagem, sem voz
const M = new Map(LINHAS.map((l) => [`${l.c}.${l.n}`, l]));
/** linha n (1 em diante) da cena c */
export const ln = (c: number, n: number): Linha => { const l = M.get(`${String(c).padStart(2, "0")}.${n}`); if (!l) throw new Error(`linha ${c}.${n} não existe`); return l; };
/** começo da linha; `u` = fração dentro dela, `d` = segundos a somar */
export const em = (c: number, n: number, u = 0, d = 0) => { const l = ln(c, n); return l.a + (l.b - l.a) * u + d; };
/** instante em que a palavra `p` da linha começa (estimado pela posição na frase até a voz existir) */
export const palavra = (c: number, n: number, p: string): number => { const l = ln(c, n) as Linha & { w?: [string, number][] }, w = l.w?.find(([x]) => x.toLowerCase().startsWith(p.toLowerCase())); if (w) return w[1]; const i = l.x.toLowerCase().indexOf(p.toLowerCase()); if (i < 0) throw new Error(`«${p}» não está em ${c}.${n}`); return l.a + ((l.b - l.a) * i) / l.x.length; };
/** boca de quem fala sem `diz` (lábio da voz): redonda e pequena; larga e rasa, ela vira um bigodinho no rosto de lado. `k` = quanto abre */
export const boca = (u: number, k = 1) => ({ mo: k * (0.17 + 0.19 * Math.abs(Math.sin(u * 9.2)) * (0.6 + 0.4 * Math.sin(u * 3.1))), mr: 0.6, mw: -0.18 + 0.1 * Math.sin(u * 6.3) });
