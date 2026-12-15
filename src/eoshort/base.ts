// Short do The Economics Of (15/12, a despachante, em pé): o que todo capítulo importa antes de montar planos: quadro, pasta, medidas
// e o tempo de cada palavra da narração. Uso num capítulo:  import { t, fim, SEC, PALAVRAS } from "./base";
import { setFrame } from "../quempaga/motor";
import { medidas } from "../quempaga/kit";
import MED from "./medidas.json";
import W from "./palavras.json";
import S from "./secoes.json";

setFrame(1080, 1920, "eoshort/");
medidas(MED);

export type Word = { text: string; start: number; end: number };
export const PALAVRAS = W as Word[];
// trechos da voz (narrar.py → secoes.json): SEC["gancho-a"] … SEC.dilema → { start, end } em segundos do Short
type Sec = { trecho: string; start: number; end: number };
const SS: Sec[] = Array.isArray(S) ? (S as Sec[]) : (S as unknown as { secoes: Sec[] }).secoes; // narrar.py grava {atempo, …, secoes}
export const SEC = Object.fromEntries(SS.map((s) => [s.trecho, s])) as Record<string, { start: number; end: number }>;
const limpa = (w: string) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const acha = (sec: string, palavra: string, n: number): Word => {
  const s = SEC[sec];
  if (!s) throw new Error(`eo-base: parágrafo ${sec} não existe`);
  const alvo = limpa(palavra), achadas = PALAVRAS.filter((w) => w.start >= s.start - 0.01 && w.start < s.end && limpa(w.text) === alvo);
  if (!achadas[n - 1]) throw new Error(`eo-base: «${palavra}» (${n}ª) não está em ${sec}`);
  return achadas[n - 1];
};
// começo da n-ésima vez que a palavra é dita no parágrafo (impacto, troca de pose): t("pista", "fifty")
export const t = (sec: string, palavra: string, n = 1) => acha(sec, palavra, n).start;
// fim dela (efeito sonoro, carimbo: sempre DEPOIS da palavra): fim("conta", "poorer")
export const fim = (sec: string, palavra: string, n = 1) => acha(sec, palavra, n).end;
