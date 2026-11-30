// E24 — Nixtamal (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json (âncoras curtas e distintas: texto novo quebra uma só, em voz alta).
import { CUTS, DURATION_S, WINS, find } from "../../toy/cues";

const ci = (n: number) => find("con ingenio", n, 0.05);
export const T = {
  // abertura: quadro zero (o camponês tonto) → o taco da cozinheira → a pedra na panela
  mexico: find("y mexico"), dif: find("la diferencia"), mujer: find("esta mujer"), echa: find("echa"), noche: find("cada noche"),
  // o preço numa pessoa (os dois palpites errados cabem aqui)
  campes: find("los campesinos"), pobres: find("mas pobres"), vivian: find("vivian de maiz"), enferm: find("y enfermaban"),
  piel1: find("la piel quemada"), mente: find("la mente perdida"),
  // a virada: Europa leva o milho, a câmera fica na panela
  europa: find("europa se habia llevado"), piedra: find("no la piedra"),
  // o nome da peça e a primeira recompensa
  tiene: find("la piedra tiene nombre"), cal: find("cal", 0),
  ques: find("y que le hace"), c1: ci(0), suelta: find("le suelta la piel"), duro: find("el grano seco"),
  noche2: find("una noche en agua"), cascara: find("la cascara se despega"), este: find("este es el nixtamal"),
  // soprar, o fogo
  antes: find("antes de echarlo"), cocin: find("las cocineras"), soplaban: find("le soplaban"), miedo: find("miedo al fuego"),
  // a massa crua quebra; a pergunta; a tortilha
  pero1: find("pero con maiz crudo"), rompe: find("se rompe"), dobla: find("al doblarla"),
  como: find("como haces una tortilla"), c2: ci(1), cambia: find("la cal cambia"), dentro: find("por dentro"),
  metate: find("en el metate"), polvo: find("sale polvo"), masa: find("sale masa"), comal: find("y en el comal"),
  plato: find("plato cuchara"), cuchara: find("cuchara y comida"), frijol: find("con frijol"), dieta: find("una dieta completa"),
  // o giro: a vitamina presa
  giro: find("y aqui viene el giro"), libera: find("la cal libera"), vitamina: find("una vitamina"), llave: find("bajo llave"),
  molio: find("europa lo molio"), seco: find("en seco"), nunca: find("la vitamina nunca"), salio: find("nunca salio"),
  m1735: find("en mil setecientos treinta y cinco"), medico: find("un medico de asturias"), descr: find("describio la enfermedad"),
  m1937: find("la vitamina que faltaba"), ident: find("se identifico"),
  // fecho: a resposta, a pergunta na tela, a cozinha de hoje
  resp: find("la respuesta llevaba"), tres: find("tres mil anos"), olla: find("en una olla"), aun: find("y aun asi"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

/** cortes duros extras: o início de cada plano que não é um dos 7 da régua (a mesma lista de tempos que o episode.tsx usa nos planos) */
export const XCUTS = [T.mexico, T.dif, T.europa, T.piel1, T.tiene, T.ques, T.c1, T.suelta, T.duro, T.cascara, T.este, T.antes, T.soplaban, T.miedo,
  T.como, T.c2, T.cambia, T.metate, T.comal, T.plato, T.frijol, T.giro, T.libera, T.m1735, T.m1937, T.resp, T.aun];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
for (const [a, c] of [[T.cal + 1.5, T.c1], [T.como, T.c2]]) S.push(["stamp", a + 0.05, -8], ["strike", a + 0.32, -12], ["chime", c + 0.04, -7]);
S.push(["alert", T.pero1 + 0.05, -12], ["rewind", T.m1735 - 0.05, -13]);
// quadro zero: a colherada e o gole ENTRAM em t=0 (a mixagem os põe antes da voz); o taco no corte
S.push(["squelch", 0.0, -7], ["vn-squish", 0.06, -12], ["vn-glub", 0.5, -11], ["pop", T.mexico + 0.35, -13]);
// a pedra branca na panela: cai em «echa», bate na água 0,27 s depois, chia e amarela
S.push(["stone", T.echa + 0.1, -7], ["splash", T.echa + 0.25, -9], ["sizzle", T.echa + 0.3, -10], ["bubble", T.echa + 0.8, -16]);
// a virada: o navio parte com a madeira rangendo; a cal na panela
S.push(["creak", T.europa + 0.05, -11], ["sail", T.europa + 0.3, -13], ["gulls", T.europa + 0.5, -18], ["waves", T.europa, -22], ["thud", T.piedra - 0.1, -12], ["ding", T.piedra + 0.2, -10]);
// o preço numa pessoa: papa amarela, palpites errados ✖, barras caindo
S.push(["pop", T.campes + 0.1, -13], ["pop", T.vivian + 0.05, -12], ["buzzer", T.enferm + 0.12, -14], ["pop", T.enferm + 0.4, -12], ["buzzer", T.piel1 + 0.52, -14],
  ["sink", T.piel1 + 0.05, -12], ["sink", T.mente + 0.05, -12]);
// «cal»: a casca solta nos dedos
S.push(["thud", T.tiene + 0.05, -12], ["slide", T.cal - 0.15, -12], ["ding", T.cal + 0.1, -9], ["ss-shimmer", T.cal + 0.2, -11], ["chime", T.cal + 0.45, -9]);
// com ingenio: a pedra no milho, a casca sai, o grão é duro como rocha
S.push(["ss-rise", T.ques + 0.3, -11], ["pop", T.suelta, -12], ["slide", T.suelta + 0.35, -12], ["clack", T.duro + 0.3, -12], ["clack", T.duro + 0.6, -12], ["clack", T.duro + 0.9, -13]);
// uma noite na água com cal, a casca se despega, o título
S.push(["wind", T.noche2, -20], ["vn-bubbles", T.noche2 + 0.4, -12], ["drip", T.noche2 + 1.2, -13], ["ss-rise", T.cascara, -10], ["squelch", T.cascara + 0.35, -12], ["vn-squish", T.cascara + 0.8, -13]);
S.push(["ss-shimmer", T.este + 0.1, -11], ["chime", T.este + 0.4, -9], ["fanfare", T.este + 0.5, -15]);
// soprar o grão, o fogo
S.push(["wind", T.soplaban + 0.05, -13], ["wind", T.soplaban + 0.45, -14], ["fireup", T.miedo - 0.05, -12], ["fire", T.miedo + 0.2, -16], ["blaze", T.miedo + 0.5, -14]);
// a massa crua quebra ✖
S.push(["slide", T.rompe - 0.1, -13], ["crack", T.dobla + 0.2, -9], ["crumble", T.dobla + 0.35, -12], ["buzzer", T.dobla + 0.45, -14]);
// a cal muda o grão; metate; comal; dobra; feijão
S.push(["ss-shimmer", T.cambia + 0.1, -11], ["ss-rise", T.dentro, -10], ["pop", T.dentro + 0.4, -12]);
S.push(["sandfall", T.polvo, -17], ["drag", T.polvo + 0.15, -13], ["squelch", T.masa + 0.05, -12], ["ding", T.masa + 0.3, -10]);
S.push(["slide", T.comal + 0.1, -12], ["sizzle", T.comal + 0.35, -11], ["fire", T.comal, -20], ["pop", T.comal + 0.9, -12]);
S.push(["pop", T.plato + 0.1, -12], ["slide", T.cuchara - 0.1, -12], ["squelch", T.cuchara + 0.3, -12], ["ding", T.cuchara + 0.8, -10]);
S.push(["coins", T.frijol + 0.1, -15], ["pop", T.frijol + 0.4, -12], ["chime", T.dieta, -9], ["ss-shimmer", T.dieta + 0.1, -12]);
// o giro: o cadeado abre ao tocar a cal; a mó europeia ✖
S.push(["giro", T.giro - 0.05, -8], ["thud", T.libera + 0.1, -12], ["sh-click", T.vitamina + 0.25, -9], ["ss-rise", T.vitamina + 0.3, -10], ["ding", T.vitamina + 0.55, -9], ["chime", T.llave, -9]);
S.push(["stone", T.molio + 0.1, -9], ["drag", T.molio + 0.3, -12], ["drag", T.seco, -13], ["sandfall", T.seco + 0.4, -15], ["sh-click", T.nunca + 0.1, -12], ["buzzer", T.salio + 0.1, -14]);
// 1735 e 1937
S.push(["quill", T.m1735 + 0.3, -13], ["paper", T.medico + 0.2, -13], ["quill", T.descr + 0.1, -13], ["scroll", T.descr + 0.5, -13]);
S.push(["glass", T.m1937 + 0.25, -12], ["bubble", T.m1937 + 0.5, -14], ["ding", T.ident + 0.25, -10], ["ss-shimmer", T.ident + 0.35, -12]);
// o fecho: a resposta na olla, a pergunta, a cozinha de hoje (o último compasso leva ao chiado do quadro zero)
S.push(["ss-rise", T.resp + 0.1, -11], ["pop", T.resp + 0.5, -12], ["ding", T.tres + 0.3, -10], ["bubble", T.olla, -16], ["fire", T.aun, -22]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
