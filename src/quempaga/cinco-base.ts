// «A Mega e as bets» (Quem Paga?, em pé, 15/12): o que todo capítulo importa ANTES de montar planos — quadro, pasta de imagens, medidas
// e o tempo de cada palavra da narração. Uso num capítulo:  import { t, fim, SEC, PALAVRAS } from "./cinco-base";
import { setFrame } from "./motor";
import { medidas } from "./kit";
import MED from "./medidas.json";
import W from "./cinco-palavras.json";
import S from "./cinco-secoes.json";

setFrame(1080, 1920, "quempaga/");
medidas(MED);

export type Word = { text: string; start: number; end: number };
export const PALAVRAS = W as Word[];
// parágrafos do roteiro: SEC.p1 … SEC.p12 → { start, end } em segundos do episódio
export const SEC = Object.fromEntries((S as { secao: string; start: number; end: number }[]).map((s) => [s.secao, s])) as Record<string, { start: number; end: number }>;
const limpa = (w: string) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const acha = (sec: string, palavra: string, n: number): Word => {
  const s = SEC[sec];
  if (!s) throw new Error(`cinco-base: parágrafo ${sec} não existe`);
  const alvo = limpa(palavra), achadas = PALAVRAS.filter((w) => w.start >= s.start - 0.01 && w.start < s.end && limpa(w.text) === alvo);
  if (!achadas[n - 1]) throw new Error(`cinco-base: «${palavra}» (${n}ª) não está em ${sec}`);
  return achadas[n - 1];
};
// começo da n-ésima vez que a palavra é dita no parágrafo (impacto, troca de pose): t("p6", "meio")
export const t = (sec: string, palavra: string, n = 1) => acha(sec, palavra, n).start;
// fim dela (efeito sonoro, carimbo: sempre DEPOIS da palavra): fim("p5", "venda")
export const fim = (sec: string, palavra: string, n = 1) => acha(sec, palavra, n).end;
