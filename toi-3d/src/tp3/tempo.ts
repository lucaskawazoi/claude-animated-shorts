// O relógio do TP3: cada plano nasce numa palavra da voz. `em("01", "Você estica")` = segundo em que a frase começa; `ate(…)` = em que termina. Trocar a voz = trocar tempos.json, nada mais.
import T from "./tempos.json";
type Pal = [number, number, string, string]; const PAL = T.palavras as unknown as Pal[], so = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
export const FIM3 = T.fim, INI = T.cenas as Record<string, number>;
const acha = (cena: string, frase: string, n = 1): [number, number] => { const f = frase.split(/\s+/).map(so).filter(Boolean), W = PAL.filter((p) => p[2] === cena); let k = 0; for (let i = 0; i + f.length <= W.length; i++) if (f.every((x, j) => so(W[i + j][3]) === x) && ++k === n) return [W[i][0], W[i + f.length - 1][1]]; throw new Error(`tp3: não achei «${frase}» (${n}ª vez) na cena ${cena}`); };
export const em = (cena: string, frase: string, n = 1): number => acha(cena, frase, n)[0];
export const ate = (cena: string, frase: string, n = 1): number => acha(cena, frase, n)[1];
/** fim da cena = começo da seguinte */
export const fimDa = (cena: string): number => INI[String(+cena + 1).padStart(2, "0")] ?? FIM3;
