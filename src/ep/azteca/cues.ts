// E23 — El Estadio Azteca: construido sobre lava, dinamitado, que sube en vez de bajar. Pontos da história = palavras ditas
// (sem React: a mixagem lê este arquivo). Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json.
import { CUTS, DURATION_S, WINS, find } from "../../toy/cues";

const ci = (n: number) => find("con ingenio", n, 0.05);
export const T = {
  // gancho
  estadio0: find("el estadio azteca"), sobre: find("sobre lava"), volcan0: find("de volcan"), abrirle: find("y para abrirle"), volaron: find("la volaron"), dinam0: find("con dinamita"),
  // contexto
  ciudad: find("ciudad de mexico"), sesenta2: find("novecientos sesenta y dos"), arq: find("los arquitectos"), pedro: find("pedro ramirez"), rafael: find("rafael mijares"),
  quieren: find("quieren un estadio"), cien: find("cien mil personas"),
  // problema 1
  pero1: find("pero medio terreno", 0, 0.1), roca: find("es roca"), xitle: find("volcan xitle"), muro: find("un muro de lava"), invade: find("invade el estadio"),
  como1: find("como mueves", 0, 0.1), montana: find("montana de lava"), c1: ci(0), perforan: find("perforan"), meten: find("meten la dinamita"), sale: find("todo sale volando"),
  unas: find("unas ciento ochenta"), ton: find("toneladas de roca"), asi1: find("asi se abre"), hueco: find("el hueco"),
  // problema 2
  pero2: find("pero ahora el problema", 0, 0.1), agua: find("es el agua"), a10: find("a unos diez metros"), prof: find("de profundidad"), agua2: find("el agua del subsuelo"),
  brotar: find("empieza a brotar"), nose: find("no se puede cavar"),
  como2: find("como haces", 0, 0.1), gigante: find("un estadio gigante"), c2: ci(1), envez: find("en vez de bajar"), sube: find("sube"),
  marcos: find("sesenta y seis marcos"), concreto: find("de concreto"), hasta: find("hasta unos sesenta"), alto: find("de alto"), esq: find("este es el esqueleto"),
  // problema 3
  pero3: find("pero cien mil personas", 0, 0.1), partido: find("ver el partido"), nada: find("sin nada enfrente"),
  como3: find("como lo logras", 0, 0.1), c3: ci(2), calc: find("calculan la vista"), fila: find("de cada fila"), rect: find("el rectangulo"), oval: find("un ovalo"),
  gradas: find("las gradas se curvan"), asiento: find("cada asiento"), cancha: find("toda la cancha"), asi3: find("asi se curvan"),
  // giro
  giro: find("y aqui viene el giro"), dia: find("el dia que lo inauguraron"), m66: find("mil novecientos sesenta y seis"), sintecho: find("el estadio no tenia techo"),
  planeado: find("estaba planeado asi"), prefab: find("un techo prefabricado"), despues: find("para ponerlo despues"), llego: find("y llego despues"),
  volando: find("volando cincuenta metros"), m50: find("cincuenta metros"), gente: find("sobre la gente"), apoyo: find("sin un solo apoyo"), dentro: find("dentro de las gradas"),
  // final
  desde: find("desde entonces"), finales: find("dos finales del mundial"), m70: find("mil novecientos setenta"), m86: find("mil novecientos ochenta y seis"),
  m2026: find("dos mil veintiseis"), inaug: find("inauguro su tercer mundial"), tercer: find("tercer mundial"), manda: find("mandaselo"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

/** cortes duros extras: o início de cada plano que não é um dos 7 da régua (a mesma lista de tempos que o episode.tsx usa nos planos) */
export const XCUTS = [T.abrirle, T.volaron, T.ciudad, T.arq, T.quieren, T.cien, T.pero1, T.xitle, T.muro, T.como1, T.perforan, T.meten, T.sale, T.sale + 0.55, T.unas, T.asi1, T.pero2,
  T.a10, T.agua2, T.nose, T.como2, T.gigante, T.c2, T.envez, T.marcos, T.hasta, T.esq, T.pero3, T.partido, T.calc, T.rect, T.gradas, T.asiento, T.asi3, T.giro, T.dia, T.m66, T.sintecho,
  T.planeado, T.prefab, T.llego, T.m50, T.desde, T.m70, T.m2026, T.manda];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
for (const [a, c] of [[T.como1, T.c1], [T.como2, T.c2], [T.como3, T.c3]]) S.push(["stamp", a + 0.05, -8], ["strike", a + 0.32, -12], ["chime", c + 0.04, -7]);
for (const a of [T.pero1, T.pero2, T.pero3]) S.push(["alert", a + 0.05, -12]);
S.push(["rewind", T.ciudad - 0.05, -13]);
// gancho: o estádio de pé sobre a lava, a dinamite
S.push(["ss-shimmer", T.estadio0 + 0.1, -13], ["thud", T.sobre, -13], ["smoke", T.volcan0, -16], ["pop", T.abrirle + 0.2, -12], ["sh-click", T.volaron - 0.15, -12],
  ["cannon", T.dinam0 - 0.05, -10], ["quake", T.dinam0, -10], ["crumble", T.dinam0 + 0.3, -12], ["gravel", T.dinam0 + 0.6, -13]);
// 1962: terreno, arquitetos, planta
S.push(["ss-ffwd", T.ciudad + 0.05, -12], ["wind", T.ciudad + 0.3, -18], ["scroll", C1 + 0.1, -10], ["paper", C1 + 0.4, -12], ["pop", T.pedro, -13], ["pop", T.rafael, -13],
  ["ss-rise", T.quieren + 0.2, -11], ["ss-shimmer", T.quieren + 0.6, -12], ["crowd", T.cien - 0.1, -22], ["ding", T.cien + 0.3, -10]);
// problema 1: meio terreno é lava, o muro sobe ✖
S.push(["thud", T.roca + 0.05, -11], ["ss-shimmer", T.xitle, -12], ["ding", T.xitle + 0.35, -10], ["quake", T.muro, -9], ["ss-rise", T.muro + 0.1, -10], ["crumble", T.muro + 0.3, -12], ["buzzer", T.invade + 0.35, -14]);
// perfurar, dinamite, tudo voa
S.push(["dig", T.c1 + 0.3, -12], ["tl-rivet", T.perforan + 0.05, -12], ["tl-rivet", T.perforan + 0.3, -12], ["chisel", T.perforan + 0.2, -13], ["pop", T.meten + 0.05, -12], ["sh-tamp", T.meten + 0.3, -12], ["sh-click", T.meten + 0.55, -12]);
for (let k = 0; k < 5; k++) S.push(["cannon", T.sale + 0.04 + k * 0.15, -10 - (k % 2) * 2], ["crumble", T.sale + 0.1 + k * 0.15, -12]);
S.push(["quake", T.sale + 0.1, -8], ["gravel", T.sale + 0.8, -11], ["ss-domecrash", T.sale + 0.5, -14]);
S.push(["coins", T.unas + 0.05, -15], ["ding", T.ton + 0.35, -10], ["drag", T.unas + 0.3, -13], ["gravel", T.unas + 0.9, -13], ["gravel", T.ton + 0.3, -13], ["ss-rise", T.asi1 + 0.1, -10], ["chime", T.asi1 + 0.3, -9]);
// problema 2: a água
S.push(["thud", T.pero2 + 0.5, -12], ["sink", T.a10, -13], ["ding", T.prof + 0.3, -10], ["drip", T.agua2 + 0.05, -11], ["vn-bubbles", T.agua2 + 0.25, -11], ["stream", T.brotar - 0.05, -15],
  ["splash", T.brotar + 0.35, -12], ["dig", T.nose - 0.15, -12], ["thud", T.nose + 0.15, -11], ["buzzer", T.nose + 0.45, -14]);
// solução 2: sobe
S.push(["sink", T.envez + 0.05, -12], ["buzzer", T.envez + 0.4, -14], ["ss-rise", T.sube, -10], ["ding", T.sube + 0.4, -9]);
for (let k = 0; k < 11; k++) S.push(["concrete", T.marcos + 0.05 + k * 0.15, -15 - (k % 3)]);
S.push(["tl-steel", T.marcos + 0.1, -13], ["ss-rise", T.hasta + 0.05, -10], ["ding", T.alto + 0.3, -10], ["ss-shimmer", T.esq + 0.15, -11], ["chime", T.esq + 0.4, -9]);
// problema 3: sem vista
S.push(["crowd", T.pero3 + 0.2, -24], ["thud", T.partido + 0.2, -12], ["sink", T.nada - 0.1, -13], ["buzzer", T.nada + 0.45, -14]);
// solução 3: linhas de visão, retângulo → oval, vistos verdes
for (let k = 0; k < 6; k++) S.push(["ding", T.calc + 0.25 + k * 0.17, -13 - (k % 2)]);
S.push(["slide", T.rect + 0.05, -12], ["ss-shimmer", T.oval + 0.05, -11], ["ss-rise", T.oval + 0.2, -10]);
for (let k = 0; k < 6; k++) S.push(["pop", T.gradas + 0.35 + k * 0.4, -12], ["ding", T.gradas + 0.4 + k * 0.4, -12 - (k % 3)]);
S.push(["ss-rise", T.asi3 + 0.1, -10], ["chime", T.asi3 + 0.3, -9]);
// giro: inauguração, sem teto, teto prefabricado voando
S.push(["giro", T.giro - 0.05, -8], ["fanfare", T.dia + 0.1, -12], ["crowd", T.dia - 0.1, -17], ["cheer", T.m66 + 0.2, -16], ["ak-flag", T.dia + 0.3, -13],
  ["wind", T.sintecho, -15], ["ss-shimmer", T.sintecho + 0.2, -12], ["pop", T.sintecho + 0.5, -12], ["ss-shimmer", T.planeado + 0.3, -12], ["scroll", T.planeado, -12],
  ["sh-click", T.prefab + 0.1, -12]);
for (let k = 0; k < 8; k++) S.push(["thud", T.prefab + 0.2 + k * 0.2, -14]);
S.push(["ss-rise", T.llego + 0.05, -10]);
for (let k = 0; k < 8; k++) S.push(["whoosh", T.llego + 0.2 + k * 0.28, -14], ["thud", T.llego + 1.0 + k * 0.28, -14]);
S.push(["ding", T.m50 + 0.25, -10], ["ss-shimmer", T.apoyo + 0.1, -12], ["chime", T.dentro + 0.3, -9], ["ding", T.dentro + 0.55, -9]);
// final: copas, 2026, fogos
S.push(["gong", T.desde + 0.1, -11], ["fanfare", T.finales - 0.1, -13], ["ding", T.m70 + 0.15, -10], ["ding", T.m86 + 0.15, -10], ["cheer", T.m86 + 0.3, -16],
  ["sg-fireworks", T.m2026 + 0.15, -9], ["ding", T.m2026 + 0.2, -9], ["confetti", T.inaug + 0.1, -12], ["cheer", T.inaug + 0.4, -15], ["ss-shimmer", T.tercer + 0.15, -11], ["chime", T.tercer + 0.4, -9],
  ["fanfare", T.manda - 0.1, -9], ["confetti", T.manda + 0.2, -12], ["coins", T.manda + 0.5, -15], ["ss-shimmer", T.manda + 0.7, -13]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
