// TP8 refeito: os tempos vêm da voz (`palavras.json`, feito por linha/tp8/refazer/voz/radio.py). A deixa é o próprio texto: `D("Do tamanho da praça")` = segundo do filme em que essa fala começa, `Df(…)` = em que termina.
import J from "./palavras.json";
const W = J.p as unknown as [number, string, number, number][], lim = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
export const FIMN = J.fim;
const acha = (txt: string, n: number, cena: number): [number, number] => { const q = txt.split(" ").map(lim).filter(Boolean); let k = 0; for (let i = 0; i < W.length; i++) if (W[i][0] === cena && q.every((w, j) => W[i + j] && lim(W[i + j][1]) === w) && k++ === n) return [W[i][2], W[i + q.length - 1][3]]; throw new Error(`«${txt}» (${n}) não está na cena ${cena}`); };
/** as deixas de uma cena do roteiro */
export const deixas = (cena: number) => ({ D: (txt: string, n = 0) => acha(txt, n, cena)[0], Df: (txt: string, n = 0) => acha(txt, n, cena)[1], fala: (txt: string, n = 0): [number, number] => acha(txt, n, cena) });
