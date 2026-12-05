// E29 — Cacahuate japonés (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho
  mexEnd: endOf("en mexico"),
  // 1. o jovem chega e a fábrica de botões
  segun: find("segun su familia"), joven: find("un joven japones"), fabrica: find("fabrica de botones"), botones: find("botones"), botonesEnd: endOf("botones"),
  pensaba: find("pensaba volver"), volver: find("volver"), pais: find("a su pais"), paisEnd: endOf("su pais"),
  // 2. a guerra
  pero: find("pero llego la guerra"), guerra: find("guerra"), guerraEnd: endOf("la guerra"), jefe: find("su jefe"), espia: find("espia"), espiaEnd: endOf("espia"),
  cerro: find("lo cerro todo"), cerroEnd: endOf("lo cerro todo"), yEl: find("y el se quedo"), sinTrab: find("sin trabajo", 0), esposa: find("con su esposa"), cinco: find("cinco hijos"), hijos: find("hijos"), hijosEnd: endOf("hijos"),
  // 3. a pergunta
  que: find("que haces sin trabajo"), lejos: find("tan lejos"), casaEnd: endOf("de casa"),
  // 4. os doces e a botana da infância
  el: find("el se puso"), dulces: find("dulces"), cuarto: find("en un cuarto"), cuartoEnd: endOf("en un cuarto"),
  dia: find("y un dia quiso"), copiar: find("copiar"), botana: find("la botana"), ninez: find("su ninez"), ninezEnd: endOf("su ninez"),
  cacahuate: find("cacahuate cubierto"), harinaA: find("harina de arroz", 0), arrozA: find("arroz", 0), arrozAEnd: endOf("arroz", 0), soya: find("salsa de soya"), soyaW: find("soya"), soyaEnd: endOf("soya"),
  // 5. falta o arroz, entra o trigo
  peroAqui: find("pero aqui"), dificil: find("dificil"), conseguir: find("conseguir"), arrozB: find("arroz", 1), arrozBEnd: endOf("arroz", 1),
  asi: find("asi que uso"), uso: find("uso harina"), harinaT: find("harina de trigo", 0), trigo: find("trigo", 0), trigoEnd: endOf("trigo", 0),
  salio: find("y salio un"), cacahuateN: find("cacahuate nuevo"), nuevo: find("nuevo"), nuevoEnd: endOf("nuevo"), cascara: find("con cascara"), crujiente: find("crujiente"), crujEnd: endOf("crujiente"),
  // 6. os clientes
  clientes: find("los clientes"), comprarlo: find("al comprarlo"), decian: find("decian"), japones: find("del japones", 0), japonesEnd: endOf("del japones", 0), japones2: find("del japones", 1), japones2End: endOf("del japones", 1),
  asiN: find("asi se quedo el nombre"), nombre: find("el nombre"), nombreEnd: endOf("el nombre"),
  // 7. o nome e o lugar
  se: find("se llamaba"), yoshi: find("yoshigei"), nakatani: find("nakatani"), nakEnd: endOf("nakatani"), vivia: find("y vivia"), merced: find("la merced"), mercedEnd: endOf("la merced"), ciudad: find("la ciudad de mexico"), mex2End: endOf("ciudad de mexico"),
  // 8. a promessa e a tumba
  madre: find("a su madre"), prometido: find("prometido"), triunfare: find("triunfare"), volvere: find("volvere"), volvereEnd: endOf("volvere"),
  volvio: find("volvio casi"), cuarenta: find("cuarenta anos"), despues: find("despues"), solo: find("solo encontro"), encontro: find("encontro"), tumba: find("la tumba"), tumbaMadre: find("su madre", 1), tumbaEnd: endOf("su madre", 1),
  // 9. o fecho
  harina: find("harina de trigo", 1), soyaF: find("salsa de soya", 1), nombreF: find("un nombre que"), porEso: find("por eso"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (começos de frase), longe dos 7 da régua */
export const XCUTS = [T.segun, T.pero, T.esposa, T.que, T.dia, T.cacahuate, T.asi, T.clientes, T.japones2, T.se, T.madre];

// ---- os clientes do mercado (compartilhado pelo mundo, pelo contador e pela mixagem): instante em que cada um chega, é servido e sai
export const NCL = 6;
export const TCL: number[] = Array.from({ length: NCL }, (_, i) => T.clientes + 0.15 + i * 1.12);
export const TSERVE = (i: number) => TCL[i] + 1.55;

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: o tacho chia e a pá raspa ANTES da voz
S.push(["sizzle", 0.0, -13], ["fire", 0.0, -22], ["sandfall", 0.15, -20], ["sandfall", 0.95, -20], ["sizzle", 1.7, -15], ["sandfall", 1.75, -20]);
// 1. chega de mala; esteira de botões; balão da casinha
S.push(["fs-steps", T.segun + 0.1, -12], ["fs-steps", T.segun + 1.2, -12], ["pop", T.joven + 0.05, -14]);
for (let k = 0; k < 7; k++) S.push(["clack", C1 + 0.1 + k * 0.42, -17], ["sh-tamp", C1 + 0.2 + k * 0.42, -22]);
S.push(["pop", T.pensaba + 0.05, -12], ["ss-rise", T.pensaba + 0.1, -16], ["chime", T.volver + 0.1, -16]);
// 2. jornal, espia, porta, cadeado, carimbo, família
S.push(["paper", T.guerra - 0.15, -9], ["thud", T.guerraEnd + 0.1, -10], ["alert", T.espia + 0.05, -13]);
S.push(["creak", C2 + 0.05, -12], ["thud", C2 + 0.5, -8], ["sh-click", C2 + 0.62, -9], ["stamp", C2 + 0.78, -8], ["buzzer", C2 + 0.8, -17]);
S.push(["pop", T.esposa + 0.25, -12]);
for (let k = 0; k < 5; k++) S.push(["pop", T.cinco + 0.05 + k * 0.17, -12], ["ding", T.cinco + 0.1 + k * 0.17, -16]);
// 3. a pergunta
S.push(["pop", T.que + 0.05, -11], ["wind", T.que + 0.2, -22], ["ss-rise", T.lejos, -16], ["sad", T.lejos + 0.3, -20]);
// 4. doces; botana da infância; ingredientes
S.push(["fireup", T.el - 0.1, -16], ["pour", T.dulces - 0.15, -12], ["sandfall", T.dulces, -14], ["sizzle", T.cuarto, -16]);
S.push(["pop", T.dia + 0.1, -12], ["ss-shimmer", T.dia + 0.15, -15], ["chime", T.botana + 0.1, -15]);
S.push(["pop", T.harinaA, -11], ["ding", T.harinaA + 0.06, -14], ["pop", T.soyaW - 0.05, -11], ["ding", T.soyaW + 0.02, -14]);
// 5. arroz falta (✖), entra o trigo, casca, ¡NUEVO!
S.push(["buzzer", T.dificil + 0.1, -15], ["drag", T.conseguir, -16], ["pop", T.arrozB + 0.1, -12]);
S.push(["slide", T.uso - 0.3, -10], ["thud", T.uso + 0.28, -8], ["pour", T.harinaT + 0.05, -12], ["sandfall", T.harinaT + 0.2, -14], ["ding", T.trigo + 0.05, -14]);
S.push(["ss-shimmer", T.salio + 0.3, -14], ["sizzle", T.salio, -14], ["chime", T.nuevo, -11], ["ding", T.nuevo + 0.05, -10], ["fanfare", T.nuevo + 0.1, -20]);
S.push(["crack", T.crujiente - 0.05, -9], ["crumble", T.crujiente, -10], ["crack", T.crujiente + 0.28, -12]);
// 6. clientes, bolsas, balões
S.push(["crowd", T.clientes, -20]);
TCL.forEach((_, i) => { S.push(["paper", TSERVE(i) - 0.08, -12], ["coins", TSERVE(i), -13]); });
S.push(["pop", T.japones - 0.05, -10], ["pop", T.japones2, -12], ["ss-shimmer", T.nombre, -14], ["ding", T.nombre + 0.05, -12], ["stamp", T.nombre + 0.3, -12]);
// 7. nome e lugar
S.push(["pop", T.yoshi, -12], ["ding", T.yoshi + 0.05, -13], ["crowd", T.merced - 0.5, -22]);
// 8. memória: cais, promessa; túmulo
S.push(["waves", T.madre - 0.2, -17], ["gulls", T.madre + 0.3, -20], ["chime", T.madre, -16], ["ss-shimmer", T.madre + 0.05, -17], ["pop", T.triunfare - 0.05, -14]);
S.push(["wind", C7, -17], ["sad", T.tumbaMadre - 0.1, -17], ["chime", T.tumbaMadre + 0.1, -16]);
// 9. fecho = quadro zero
// o fecho tem o MESMO nível do quadro zero (chiado -13, fogo -22, pá -20), do último plano até o fim: o loop não pula de volume
for (let t0 = T.harina - 0.1, k = 0; t0 < T.end; t0 += 1.7, k++) S.push(["sizzle", t0, -13], ["fire", t0, -22], ["sandfall", t0 + 0.15, -20]);
S.push(["ding", T.porEso + 0.1, -16]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
