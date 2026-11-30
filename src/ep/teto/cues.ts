// Episódio «teto» (MEP31, sáb 05/12): o teto estufado não apodreceu; foi empurrado pelo ferro enferrujado lá de dentro.
// Caminho dos explicadores, alavanca 2 (≤ 45 s). Fatos: videos/mep-shorts/e25-teto/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, empurrado: find("foi empurrado"),
  dentro: find("dentro do concreto"), quimica: find("a quimica do concreto"),
  ar: find("mas o ar entra"), desfaz: find("e desfaz essa protecao"), chegando: find("quando chega no ferro"), enferruja: find("o ferro enferruja"),
  ferrugem: find("e a ferrugem ocupa"), ocupa: find("ocupa de duas"), duas: find("de duas a seis"), comeu: endOf("que ela comeu"), presa: find("presa no concreto"), empurra: find("ela empurra"),
  basta: find("basta virar ferrugem"), camada: find("uma camada do ferro"), papel: find("mais fina que uma folha"), rachar: find("pra rachar o concreto"),
  reta: find("e a rachadura sai reta"), desenha: find("ela desenha o ferro"), estufa: find("depois a casca estufa"), cai: endOf("estufa e cai"),
  pintar: find("pintar por cima"), esconde: find("so esconde"), inchando: find("continua inchando"),
  certo: find("o certo e tirar"), tirar: find("tirar o concreto"), limpar: find("limpar o ferro"), ver: find("e ver quanto"), quanto: find("quanto ele perdeu"),
  proxima: find("na proxima vez"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
/** um corte seco por plano novo (a 1ª janela começa no 0). «ar» e «pintar» continuam o plano anterior sem corte: no
 *  mesmo cenário, o corte saltava ~90 px e parecia erro (1ª leitura do crítico) */
export const CUTS: number[] = [T.dentro, T.chegando, T.ferrugem, T.presa, T.basta, T.reta, T.certo, T.proxima].map(q);

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -17]);
S.push(
  ["drip", 0.25, -14], ["drip", 1.6, -16], ["creak", T.empurrado + 0.05, -14], ["crack", T.empurrado + 0.3, -13],
  ["chime", T.quimica + 0.1, -15],
  ["airpush", T.ar + 0.1, -16], ["airpush", T.desfaz + 0.2, -17], ["drip", T.chegando + 0.9, -13], ["sizzle", T.enferruja + 0.1, -15],
  ["creak", T.duas, -14], ["creak", T.comeu + 0.1, -13], ["creak", T.presa + 0.1, -14], ["crack", T.empurra + 0.12, -12],
  ["paper", T.papel + 0.05, -12], ["creak", T.rachar, -13], ["crack", T.rachar + 0.45, -11],
  ["crack", T.reta + 0.2, -13], ["creak", T.estufa + 0.15, -13], ["stone", T.cai - 0.05, -11], ["thud", T.cai + 0.25, -12],
  ["slide", T.pintar + 0.15, -14], ["slide", T.pintar + 0.75, -15], ["creak", T.inchando + 0.55, -17], ["crack", T.inchando + 0.95, -13], // depois da palavra: o estalo cobria «inchando»
  ["stone", T.tirar + 0.4, -12], ["gravel", T.tirar + 0.15, -15], ["scrape", T.limpar + 0.1, -14], ["click", T.ver + 0.55, -11],
  ["drip", T.proxima + 0.4, -15], ["drip", T.end - 0.45, -14],
);
export const SFX = S;
