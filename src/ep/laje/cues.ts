// Episódio «laje» (MEP29, sáb 05/12): por que tanta casa tem ferro saindo da laje.
// Caminho dos explicadores, alavanca 2 (duração ≤ 45 s) com o esqueleto do MEP28. Fatos: videos/mep-shorts/e23-laje/FONTES.md.
import { DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, ferro: find("ferro pra fora da laje"), esquecido: find("ele nao foi esquecido"), esperando: find("esta esperando"),
  pilar: find("todo pilar tem ferro"), canto: find("ferro dentro"),
  peso: find("o concreto aguenta peso"), puxado: find("puxado racha facil"), rachou: find("racha facil"), segura: find("quem segura o puxao"),
  subir: find("pra subir mais um andar"), ponta: find("ferro novo encostado"), naoSegura: find("nao segura o puxao"), deita: find("o novo deita"),
  metade: find("o ferro pra fora e a metade"), aEspera: find("a espera"),
  enferruja: find("mas fora do concreto"), ferrugem: find("e a ferrugem ocupa"), duas: find("de duas a seis"), seis: find("seis vezes"),
  dentro: find("se ela avancar"), racha: find("e racha o concreto"),
  anos: find("se pegou anos"), engenheiro: find("e o engenheiro"),
  cem: find("so que de cada cem"), oitenta: find("oitenta e cinco"), semEng: find("fizeram sem engenheiro"),
  entao: find("entao da pra apostar"),
  end: DURATION_S,
};
/** a faixa da emenda acende quando as barras novas terminam de deitar */
export const BAND = T.deita + 0.95;
/** o carimbo «ESPERA» cai logo depois da palavra (antes, o estalo cobria o «es» e o whisper ouvia «esfera») */
export const STAMP = endOf("a espera") + 0.03;

const q = (x: number) => Math.round(x * 30) / 30;
/** um corte seco por virada da história */
export const CUTS10: number[] = [
  T.ferro, T.esquecido, T.pilar, T.peso, T.segura, T.subir, T.deita, T.metade, T.enferruja, T.ferrugem, T.anos, T.cem, T.entao,
].map(q);
export { WINS };

const S: [string, number, number][] = [];
for (const c of CUTS10) S.push(["whoosh", c - 0.22, -17]);
for (let x = 0; x < DURATION_S - 0.5; x += 2.85) S.push(["rain", x, -23]); // chuva por baixo de tudo, emenda o fim no começo
for (let i = 0; i < 10; i++) S.push(["thud", T.peso + 0.22 + i * 0.1, -17]);
S.push(
  ["drip", 0.3, -14], ["drip", T.ferro + 0.4, -14], ["airpush", T.esperando + 0.05, -14],
  ["tick", T.canto + 0.05, -13], ["tick", T.canto + 0.2, -13], ["tick", T.canto + 0.35, -13], ["tick", T.canto + 0.5, -13],
  ["clank", T.puxado + 0.2, -14], ["crack", T.rachou + 0.35, -11], ["thud", T.rachou + 0.85, -12],
  ["creak", T.segura + 0.4, -14], ["crack", T.segura + 0.9, -15],
  ["airpush", T.subir + 0.05, -15], ["clank", T.ponta + 0.45, -12], ["creak", T.naoSegura + 0.3, -13], ["slide", T.deita + 0.1, -15], ["clank", T.deita + 0.85, -12],
  ["ding", BAND + 0.05, -13], ["creak", BAND + 0.3, -16], ["stamp", STAMP, -10],
  ["drip", T.enferruja + 0.3, -13], ["creak", T.duas + 0.1, -14],
  ["crack", T.racha + 0.15, -11], ["stone", T.racha + 0.8, -12],
  ["scrape", T.anos + 0.35, -15], ["scrape", T.anos + 1.1, -15],
  ["pop", T.cem + 0.4, -13], ["coins", T.oitenta - 0.9, -15], ["whoosh", T.entao + 0.05, -18],
);
export const SFX = S;
