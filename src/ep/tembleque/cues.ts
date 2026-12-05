// E28 — Acueducto del Padre Tembleque (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho: «Levantaron un muro de barro enorme… solo para quitarlo después.»
  hookEnd: endOf("quitarlo despues"), despues: find("despues"),
  // «Era para un acueducto: arcos de piedra de casi cuarenta metros de alto. Como un edificio de trece pisos.»
  era: find("era para un acueducto"), arcos: find("arcos de piedra"), casi: find("casi cuarenta"), cuarenta: find("cuarenta"), metros: find("metros de alto"),
  como: find("como un edificio"), trece: find("trece pisos"), piso: endOf("trece pisos"),
  // «Pero un arco de piedra no se sostiene solo. Mientras lo construyes, algo tiene que aguantarlo por debajo, hasta que pones la última piedra, la del centro.»
  pero: find("pero un arco de piedra"), solo1: find("solo", 1), mientras: find("mientras lo construyes"), algo: find("algo tiene que"), debajo: find("por debajo"),
  hasta: find("hasta que pones"), ultima: find("ultima piedra"), centro: find("la del centro"), centroEnd: endOf("la del centro"),
  // «Lo normal era un molde de madera. Pero ahí no había madera suficiente.»
  normal: find("lo normal era"), molde: find("un molde de madera"), moldeEnd: endOf("molde de madera"), pero2: find("pero ahi no habia"), madera2: find("madera suficiente"), sufEnd: endOf("suficiente"),
  // «¿Con qué sostienes un arco tan alto?»
  con: find("con que sostienes"), alto: find("tan alto"), altoEnd: endOf("tan alto"),
  // «Con barro. Hicieron un muro de barro, bloque por bloque, justo donde iban los arcos. Y encima del barro, piedra por piedra, cerraron cada arco.»
  barro1: find("con barro"), hicieron: find("hicieron un muro"), bloque1: find("bloque por bloque"), donde: find("justo donde iban"), iban: find("iban los arcos"), ibanEnd: endOf("iban los arcos"),
  encima: find("y encima del barro"), piedraXp: find("piedra por piedra"), cerraron: find("cerraron cada arco"), cerrEnd: endOf("cada arco"),
  // «Cuando el arco quedó cerrado… quitaron el barro, poco a poco. Y el arco se quedó de pie. Solo. En el aire. Sin molde.»
  cuando: find("cuando el arco quedo cerrado"), quitaron: find("quitaron el barro"), poco: find("poco a poco"), pocoEnd: endOf("poco a poco"),
  yArco: find("y el arco se quedo de pie"), pie: find("de pie"), pieEnd: endOf("de pie"), solo2: find("solo", 2), solo2End: endOf("solo", 2), aire: find("en el aire"), sinMolde: find("sin molde"), sinMoldeEnd: endOf("sin molde"),
  // «Así, arco tras arco, arco tras arco… casi un kilómetro.»
  asi: find("asi arco tras arco"), kil: find("casi un kilometro"), kilEnd: endOf("kilometro"),
  // «Y todavía hoy, entre los arcos, quedan pedazos de ese muro de barro.»
  todavia: find("y todavia hoy"), entre: find("entre los arcos"), pedazos: find("quedan pedazos"), todEnd: endOf("ese muro de barro"),
  // «Es el acueducto del Padre Tembleque, en México. Lo dirigió un fraile con pueblos indígenas, y les tomó diecisiete años llevar agua a quienes no la tenían.»
  es: find("es el acueducto"), acueducto: find("acueducto del padre"), tembleque: find("padre tembleque"), mexico: find("en mexico"), mexicoEnd: endOf("en mexico"),
  dirigio: find("lo dirigio un fraile"), fraile: find("un fraile"), pueblos: find("con pueblos"), y17: find("y les tomo"), dieci: find("diecisiete"), diecEnd: endOf("diecisiete anos"),
  agua: find("llevar agua"), tenian: find("no la tenian"), tenEnd: endOf("no la tenian"),
  // «Barro abajo, piedra arriba. Y todo empezaba así…»
  barro2: find("barro abajo"), piedra3: find("piedra arriba"), todo: find("y todo empezaba"), asiFin: find("asi", 1),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

// ---------------------------------------------------------------- geometria compartilhada (mundo e mixagem)
export const P = 5.6, PW = 1.7, DP = 1.7, PH = 6.0, R = 1.95, TH = 0.75, DECK0 = PH + R + TH;   // pitch, pilar, profundidade, linha de impostas, raio, espessura, base do tabuleiro
export const JMIN = -4, JMAX = 12;                                                            // vãos da arcada (j = 0 é o vão do gancho)
export const NPAIR = 6, NVOU = 2 * NPAIR + 1;                                                  // aduelas: 6 de cada lado + a chave
export const BWALL = 2.0, BH = 1.5, CLEAR = P - PW;                                            // adobe: tamanho de referência e vão livre entre pilares

/** adobes do muro: fiadas de baixo para cima, topo em curva (acompanha o intradorso do arco) */
export type Brick = { k: number; r: number; x: number; y: number; w: number; row0: number };
export const BRICKS: Brick[] = (() => {
  const out: Brick[] = [];
  for (let r = 0; ; r++) {
    const y1 = (r + 1) * BH; let width: number;
    if (y1 <= PH) width = CLEAR - 0.04; else if (y1 <= PH + R - 0.05) width = 2 * Math.sqrt(R * R - (y1 - PH) * (y1 - PH)) - 0.04; else break;
    const n = Math.max(1, Math.round(width / BWALL)), bw = width / n, row: Omit<Brick, "k">[] = [];
    if (false) { let x = -width / 2; const ws = [bw / 2, ...Array(n - 1).fill(bw), bw / 2]; for (const w of ws) { row.push({ r, x: x + w / 2, y: r * BH + BH / 2, w, row0: r }); x += w; } }
    else for (let i = 0; i < n; i++) row.push({ r, x: -width / 2 + bw * (i + 0.5), y: r * BH + BH / 2, w: bw, row0: r });
    if (r % 2 === 1) row.reverse();                                                             // o obreiro vai e volta pela fiada
    row.forEach((b) => out.push({ ...b, k: out.length }));
  }
  return out;
})();
export const NBR = BRICKS.length;
export const ROWS = BRICKS[NBR - 1].r + 1;
export const WB0 = T.barro1 + 0.35, WB1w = T.encima - 0.3;
export const WB1 = WB1w;                                              // o muro sobe de «Con barro» até «Y encima»
export const tBuild = (k: number) => WB0 + (k / (NBR - 1)) * (WB1 - WB0);
/** remoção: de cima para baixo (a fiada do topo, sob a chave, sai primeiro), em ordem estável dentro da fiada */
const REM = [...BRICKS].sort((a, b) => b.r - a.r || a.x - b.x).map((b) => b.k);
const REMRANK: number[] = []; REM.forEach((k, i) => { REMRANK[k] = i; });
export const RMS = 0.23, RMD = 0.46, RM0 = T.quitaron - 0.3, RM1 = RM0 + (NBR - 1) * RMS;   // um adobe por vez, de cima para baixo, até o fim de «poco a poco»
export const tRemove = (k: number) => RM0 + REMRANK[k] * RMS;   // um adobe a cada 0,23 s, cada um dura 0,46 s: no máximo 2 em movimento
export const remRank = (k: number) => REMRANK[k];

/** aduelas: o par p (0 = junto do pilar … 5 = junto da chave) é assentado no instante tStone(p) na fase «cerrar o arco» */
export const TS0 = T.encima, TS1 = T.cerraron - 0.15;
export const tStone = (m: number) => TS0 + (m / (2 * NPAIR - 1)) * (TS1 - TS0);
export const TKEY0 = T.cerraron + 0.05, TKEY1 = T.cerrEnd - 0.05;                              // a chave desce e assenta
export const DK0 = T.ultima - 0.2, DK1 = T.centroEnd + 0.1;                                    // demonstração: a chave desce sobre o apoio

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of [T.era, T.como, T.pero, T.hasta, T.pero2, T.con, T.barro1, T.encima, T.cerraron, T.quitaron, T.pie, T.aire, T.asi, T.es, T.dirigio, T.y17]) S.push(["whoosh", x - 0.2, -17]);
// gancho: adobe assentado (antes da voz) + o brasil de pó
S.push(["wind", 0.0, -22]);
for (let q = 0; q < 5; q++) S.push(["sh-tamp", 0.05 + q * 0.7, -10], ["mud", 0.2 + q * 0.7, -17]);
// escala: régua, andares
S.push(["stamp", T.cuarenta, -10], ["ding", T.cuarenta + 0.05, -14]);
for (let q = 0; q < 13; q++) S.push(["pop", T.como + 0.15 + q * ((T.piso - T.como - 0.4) / 12), -17]);
S.push(["chime", T.piso, -13]);
// o arco sem apoio cai
S.push(["creak", T.pero + 0.3, -14], ["crumble", T.solo1 + 0.05, -6], ["gravel", T.solo1 + 0.2, -9], ["thud", T.solo1 + 0.55, -6], ["buzzer", T.solo1 + 0.7, -16]);
// o apoio, a chave
S.push(["ss-rise", T.algo, -15], ["creak", T.debajo, -16], ["ss-rise", T.hasta, -14]);
S.push(["whoosh", DK0 + 0.1, -13], ["clack", DK1 - 0.1, -4], ["stone", DK1 - 0.08, -7], ["thud", DK1 - 0.05, -10], ["ding", DK1 + 0.1, -12]);
// molde de madeira fantasma, sem madeira
S.push(["ss-shimmer", T.normal + 0.1, -15], ["creak", T.molde, -14], ["buzzer", T.madera2 + 0.05, -15], ["stamp", T.madera2 + 0.1, -8], ["wind", T.pero2 + 0.2, -16]);
// os pilares sem arco; a pergunta
S.push(["pop", T.con + 0.3, -14], ["ss-rise", T.alto, -13], ["pop", T.altoEnd - 0.1, -12]);
// o muro de barro sobe adobe por adobe
for (let k = 0; k < NBR; k += 2) S.push([k % 4 === 0 ? "sh-tamp" : "mud", tBuild(k), -13]);
S.push(["stamp", T.bloque1 + 0.1, -12]);
// pedras assentadas uma a uma; a chave: CLAC
for (let m = 0; m < 2 * NPAIR; m++) S.push(["clack", tStone(m), -11]);
S.push(["whoosh", TKEY0, -14], ["clack", TKEY1 - 0.02, -3], ["stone", TKEY1, -6], ["thud", TKEY1 + 0.02, -9], ["chime", TKEY1 + 0.15, -13], ["ss-shimmer", TKEY1 + 0.2, -14]);
// remoção do barro: pá, terra, adobes nos cestos
for (let k = 0; k < NBR; k++) S.push(["sh-tamp", tRemove(k) + 0.1, -13], ["thud", tRemove(k) + RMD - 0.08, -11]);
S.push(["crowd", T.quitaron, -20]);
// o arco fica sozinho: silêncio, brilho, «¡SE SOSTIENE!»
S.push(["ss-shimmer", T.solo2End + 0.12, -9], ["chime", T.solo2End + 0.18, -9], ["stamp", T.solo2End + 0.2, -10], ["cheer", T.sinMolde, -17]);
// arco tras arco
for (let q = 0; q < 16; q++) S.push(["clack", T.asi + 0.2 + q * ((T.kilEnd - T.asi - 1.0) / 15), -16]);
S.push(["ss-rise", T.asi, -14], ["ding", T.kilEnd - 0.1, -13]);
// hoje: os restos de barro; o acueducto; a água
S.push(["wind", T.todavia, -17], ["pop", T.pedazos, -13], ["ding", T.pedazos + 0.05, -15]);
S.push(["fanfare", T.acueducto - 0.05, -17], ["crowd", T.dirigio - 0.1, -20], ["pop", T.fraile, -13], ["pop", T.pueblos, -13]);
S.push(["river", T.y17 + 0.1, -12], ["stream", T.agua - 0.1, -11], ["drip", T.agua + 0.3, -15], ["ding", T.dieci + 0.05, -12], ["chime", T.dieci + 0.1, -13]);
S.push(["wind", T.barro2, -20]);
for (let q = 0; q < 3; q++) S.push(["sh-tamp", T.barro2 + 0.15 + q * 0.6, -12], ["mud", T.barro2 + 0.3 + q * 0.6, -18]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
