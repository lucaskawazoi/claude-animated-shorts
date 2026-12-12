// Amostra «gancho» do «The Economics Of» (12/12/2026, 64,0 s, 1920×1080, 30 qps): a abertura da lavanderia refeita
// depois do «boring, quase dá sono» do dono (12/12 09h48). Abertura 1 («If you can't get rich after this video…») e cor 1
// (manhã quente, neon nas viradas de perigo), escolhidas por ele às 10h20. Pedido com a decupagem de 29 planos:
// videos/economics-of-lavanderia/pedidos/amostra-gancho.md (worktree the-economics-of-camadas do my-hub).
// Gramática: corte seco e imagem nova a cada corte (35 planos, média 1,8 s), empurrão de 6–8 quadros com freio e
// depois parado, 5 socos de zoom, impacto de anime em todo número e carimbo, três mergulhos (fenda, contrato,
// mandíbulas), neon só nas viradas. O número é a estrela: da entrada até 0,8 s depois, câmera parada, boneco parado
// (sem respirar nem piscar; só a boca de quem fala) e nada a menos de 60 px da caixa (exporta.ts confere e grava
// numeros-g.json). Legenda escrita à mão, no tempo da voz, sem repetir o número grande na tela.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FPS } from "./motor";
import {
  Armadilha, Ator, CAM0, COR, Camada, Carimbo, ChuvaMoedas, Clarao, DIR, DIR_R, Legenda, Mandibulas, Moeda, NumG, Notas, Placa, Raios, Rotulo, Selo,
  Socado, Zzz, c01, caixaApoio, caixaAtor, caixaCarimbo, caixaLegenda, caixaNum, caixaRotulo, empurra, entraK, janelaDe, lin, mergulha, outC, socoEm,
  avanco, tremor, uniao, useT,
} from "./pecas-gancho";
import type { AtorDef, Caixa, Cam, Leg, NumDef, Palavra, PlacaDef, RImg, Soco } from "./pecas-gancho";

// ---------- a voz (palavras.json da voz amostra-gancho: texto, início, fim, quem) ----------
const PAL: [string, number, number, string][] = [
  // <palavras>
  ["If", 0.080, 0.174, "MAX"], ["you", 0.213, 0.303, "MAX"], ["can't", 0.380, 0.612, "MAX"], ["get", 0.651, 0.780, "MAX"], ["rich", 0.845, 1.012, "MAX"], ["after", 1.051, 1.244, "MAX"],
  ["this", 1.283, 1.412, "MAX"], ["video,", 1.463, 1.850, "MAX"], ["that's", 1.888, 2.120, "MAX"], ["on", 2.173, 2.263, "MAX"], ["you.", 2.327, 2.701, "MAX"], ["This", 2.890, 3.020, "MAX"],
  ["laundromat", 3.110, 3.574, "MAX"], ["costs", 3.625, 3.884, "MAX"], ["two", 3.935, 4.154, "MAX"], ["hundred", 4.257, 4.606, "MAX"], ["eighty-seven", 4.709, 5.211, "MAX"], ["thousand", 5.250, 5.546, "MAX"],
  ["dollars.", 5.585, 5.940, "MAX"], ["It", 6.210, 6.305, "MAX"], ["pays", 6.343, 6.524, "MAX"], ["its", 6.575, 6.691, "MAX"], ["owner", 6.730, 6.911, "MAX"], ["seventy-seven", 7.014, 7.619, "MAX"],
  ["thousand", 7.658, 7.955, "MAX"], ["a", 7.994, 8.034, "MAX"], ["year.", 8.071, 8.432, "MAX"], ["Strangers", 8.741, 9.205, "MAX"], ["feed", 9.244, 9.399, "MAX"], ["it", 9.437, 9.489, "MAX"],
  ["quarters", 9.540, 9.850, "MAX"], ["while", 9.876, 10.044, "MAX"], ["you", 10.069, 10.147, "MAX"], ["sleep.", 10.186, 10.470, "MAX"], ["So", 10.745, 10.874, "MAX"], ["why", 10.938, 11.106, "MAX"],
  ["is", 11.144, 11.235, "MAX"], ["the", 11.274, 11.350, "MAX"], ["owner", 11.428, 11.608, "MAX"], ["in", 11.647, 11.711, "MAX"], ["such", 11.802, 12.021, "MAX"], ["a", 12.060, 12.100, "MAX"],
  ["hurry", 12.150, 12.369, "MAX"], ["to", 12.408, 12.472, "MAX"], ["sell", 12.536, 12.743, "MAX"], ["it?", 12.795, 12.925, "MAX"], ["I'm", 13.170, 13.365, "GENE"], ["retiring!", 13.429, 14.235, "GENE"],
  ["From", 14.360, 14.527, "DAN"], ["seventy-seven", 14.604, 15.208, "DAN"], ["thousand", 15.260, 15.621, "DAN"], ["a", 15.672, 15.712, "DAN"], ["year?", 15.763, 16.060, "DAN"], ["Sold.", 16.367, 16.805, "DAN"],
  ["I'll", 16.990, 17.127, "DAN"], ["take", 17.166, 17.345, "DAN"], ["it.", 17.384, 17.485, "DAN"], ["Dan", 17.930, 18.166, "MAX"], ["just", 18.217, 18.372, "MAX"], ["ran", 18.410, 18.552, "MAX"],
  ["the", 18.591, 18.669, "MAX"], ["math", 18.707, 18.913, "MAX"], ["every", 18.991, 19.249, "MAX"], ["buyer", 19.300, 19.532, "MAX"], ["runs.", 19.584, 19.990, "MAX"], ["Four", 20.260, 20.498, "MAX"],
  ["years,", 20.562, 20.885, "MAX"], ["and", 20.911, 21.001, "MAX"], ["the", 21.040, 21.117, "MAX"], ["store", 21.155, 21.375, "MAX"], ["has", 21.401, 21.517, "MAX"], ["paid", 21.568, 21.736, "MAX"],
  ["for", 21.775, 21.878, "MAX"], ["itself.", 21.929, 22.290, "MAX"], ["The", 22.550, 22.613, "MAX"], ["stock", 22.665, 22.935, "MAX"], ["market", 22.999, 23.258, "MAX"], ["takes", 23.296, 23.502, "MAX"],
  ["twenty.", 23.555, 24.083, "MAX"], ["But", 24.320, 24.431, "MAX"], ["four", 24.509, 24.741, "MAX"], ["traps", 24.792, 25.166, "MAX"], ["hide", 25.217, 25.411, "MAX"], ["inside", 25.449, 25.733, "MAX"],
  ["that", 25.772, 25.913, "MAX"], ["number.", 25.965, 26.270, "MAX"], ["The", 26.530, 26.618, "MAX"], ["last", 26.683, 26.915, "MAX"], ["is", 26.967, 27.044, "MAX"], ["a", 27.096, 27.136, "MAX"],
  ["single", 27.211, 27.534, "MAX"], ["line", 27.572, 27.779, "MAX"], ["in", 27.804, 27.870, "MAX"], ["the", 27.907, 27.985, "MAX"], ["lease:", 28.024, 28.350, "MAX"], ["the", 28.610, 28.679, "MAX"],
  ["deal", 28.731, 28.886, "MAX"], ["of", 28.938, 28.989, "MAX"], ["his", 29.028, 29.131, "MAX"], ["life,", 29.196, 29.510, "MAX"], ["or", 29.770, 29.891, "MAX"], ["a", 29.942, 29.982, "MAX"],
  ["debt", 30.032, 30.213, "MAX"], ["that", 30.251, 30.380, "MAX"], ["follows", 30.445, 30.741, "MAX"], ["him", 30.780, 30.896, "MAX"], ["home.", 30.960, 31.321, "MAX"], ["Stay", 31.538, 31.770, "MAX"],
  ["to", 31.809, 31.860, "MAX"], ["the", 31.913, 31.989, "MAX"], ["end,", 32.067, 32.273, "MAX"], ["and", 32.299, 32.377, "MAX"], ["you'll", 32.414, 32.595, "MAX"], ["catch", 32.634, 32.841, "MAX"],
  ["all", 32.879, 33.009, "MAX"], ["four", 33.085, 33.266, "MAX"], ["with", 33.305, 33.434, "MAX"], ["a", 33.473, 33.513, "MAX"], ["water", 33.549, 33.781, "MAX"], ["bill", 33.820, 33.988, "MAX"],
  ["and", 34.100, 34.207, "MAX"], ["two", 34.246, 34.388, "MAX"], ["lines", 34.452, 34.671, "MAX"], ["of", 34.710, 34.774, "MAX"], ["arithmetic.", 34.813, 35.325, "MAX"], ["Trap", 35.970, 36.252, "MAX"],
  ["one.", 36.343, 36.716, "MAX"], ["The", 36.930, 37.024, "MAX"], ["seventy-seven", 37.101, 37.694, "MAX"], ["thousand", 37.733, 38.081, "MAX"], ["isn't", 38.145, 38.351, "MAX"], ["profit.", 38.390, 38.800, "MAX"],
  ["It's", 39.060, 39.249, "MAX"], ["the", 39.300, 39.378, "MAX"], ["profit", 39.443, 39.829, "MAX"], ["and", 39.910, 40.023, "MAX"], ["the", 40.061, 40.139, "MAX"], ["owner's", 40.203, 40.474, "MAX"],
  ["own", 40.513, 40.641, "MAX"], ["paycheck,", 40.693, 41.190, "MAX"], ["counted", 41.468, 41.777, "MAX"], ["as", 41.816, 41.893, "MAX"], ["one", 41.958, 42.087, "MAX"], ["number.", 42.125, 42.430, "MAX"],
  ["And", 42.870, 43.079, "MAX"], ["it's", 43.143, 43.272, "MAX"], ["counted", 43.323, 43.646, "MAX"], ["before", 43.685, 43.917, "MAX"], ["the", 43.955, 44.033, "MAX"], ["loan.", 44.084, 44.395, "MAX"],
  ["Ten", 44.510, 44.686, "DAN"], ["percent", 44.751, 45.110, "DAN"], ["down.", 45.162, 45.510, "DAN"], ["The", 45.780, 45.870, "DAN"], ["bank", 45.922, 46.140, "DAN"], ["lends", 46.204, 46.436, "DAN"],
  ["me", 46.474, 46.564, "DAN"], ["the", 46.616, 46.692, "DAN"], ["rest.", 46.744, 47.115, "DAN"], ["And", 47.240, 47.316, "MAX"], ["the", 47.354, 47.431, "MAX"], ["bank", 47.482, 47.677, "MAX"],
  ["takes", 47.728, 47.934, "MAX"], ["forty-four", 48.024, 48.488, "MAX"], ["thousand", 48.539, 48.874, "MAX"], ["a", 48.913, 48.953, "MAX"], ["year.", 49.003, 49.280, "MAX"], ["Seventy-seven,", 49.626, 50.464, "MAX"],
  ["minus", 50.657, 51.004, "MAX"], ["forty-four.", 51.069, 51.660, "MAX"], ["Thirty-three", 51.930, 52.340, "MAX"], ["thousand", 52.378, 52.726, "MAX"], ["left.", 52.791, 53.115, "MAX"], ["For", 53.230, 53.377, "GENE"],
  ["six", 53.466, 53.775, "GENE"], ["days", 53.880, 54.174, "GENE"], ["a", 54.239, 54.279, "GENE"], ["week.", 54.328, 54.520, "GENE"], ["Nineteen", 54.809, 55.465, "GENE"], ["years.", 55.554, 56.175, "GENE"],
  ["Trap", 56.700, 57.022, "MAX"], ["two.", 57.087, 57.526, "MAX"], ["That", 57.730, 57.876, "MAX"], ["seventy-seven", 57.940, 58.508, "MAX"], ["thousand", 58.547, 58.921, "MAX"], ["came", 58.972, 59.114, "MAX"],
  ["in", 59.153, 59.204, "MAX"], ["quarters.", 59.256, 59.747, "MAX"], ["No", 59.938, 60.079, "MAX"], ["receipts.", 60.157, 60.620, "MAX"], ["So", 60.882, 61.011, "MAX"], ["how", 61.063, 61.166, "MAX"],
  ["do", 61.204, 61.257, "MAX"], ["you", 61.296, 61.372, "MAX"], ["know", 61.411, 61.528, "MAX"], ["it's", 61.566, 61.682, "MAX"], ["even", 61.721, 61.876, "MAX"], ["real?", 61.940, 62.260, "MAX"],
  // </palavras>
];
export const WS: Palavra[] = PAL.map(([text, start, end, quem]) => ({ text, start, end, quem }));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
// primeira palavra `txt` que começa em `desde` ou depois
const pw = (txt: string, desde = 0) => { const w = WS.find((x) => nrm(x.text) === nrm(txt) && x.start >= desde - 1e-6); if (!w) throw new Error("palavra " + txt + " " + desde); return w.start; };
// instante no primeiro quadro inteiro a partir de t (a entrada cai num quadro, o clarão dura 2 quadros inteiros)
const q = (t: number) => Math.ceil(t * FPS - 1e-6) / FPS;
export const FIM = 64;
export const DUR = Math.round(FIM * FPS);

// ---------- os cortes (± 3 quadros da palavra) ----------
export const C = {
  p1: 0, p2a: 2.86, p2b: 3.91, p2c: 5.25, p3: 6.18, p4: 8.71, p5: 9.85, p6: 10.71, p7: 13.14, p8: 14.33, p8b: 15.64, p9: 16.34, p10: 17.9,
  p11: 20.23, p12: 22.52, p13: 24.36, p14: 26.5, p15: 28.58, p16: 29.74, p17a: 31.51, p17b: 33.52, p17c: 34.22, p18: 35.7,
  p19: 36.9, p20a: 39.03, p20b: 40.17, p20c: 41.44, p21: 42.84, p22: 44.48, p22b: 45.78, p23: 47.21, p24: 49.6, p25: 51.9, p26a: 53.2,
  p26b: 54.78, p27: 56.67, p28a: 57.7, p28b: 59.91, p29: 60.85,
};
const T_ABRE = 35.93;                 // as mandíbulas abrem no cartão TRAP 1
const T_CONGELA = q(62.27);           // fim de «real?»: quadro congelado com REAL? e a aura de neon até o fim

// ---------- elenco ----------
const ASP: Record<string, number> = {
  "dan-grana-r6": 629 / 1381, "dan-choque-r6": 616 / 1355, "dan-vitoria-r6": 695 / 1185, "dan-desconfia-r6": 577 / 1334, "dan-divida-r6": 840 / 1072,
  "gene-festa-r6": 911 / 1331, "gene-placa-r6": 494 / 1347, "gene-dorme-r6": 798 / 1116, "conta-agua-r6": 541 / 730,
  "dan-sobrancelha-r3": 465 / 1350, "dan-caneta-r4": 786 / 1341, "gene-seco-r3": 572 / 1350, "gene-lado-r3": 572 / 1351, "gene-ombros-r2": 562 / 1343, "gene-orgulho-r3": 519 / 1352,
};
// boca fechada e olhos das poses antigas (do proprio.tsx)
const RI: Record<string, RImg> = {
  "dan-caneta-r4": { boca: [0.4517, 0.2245, 0.0433], olhos: [[0.3448, 0.173, 0.0611, 0.0291], [0.4771, 0.1596, 0.0407, 0.0291]] },
  "dan-sobrancelha-r3": { boca: [0.6753, 0.2059, 0.0817], olhos: [[0.5161, 0.1593, 0.0624, 0.0267], [0.6946, 0.1385, 0.0731, 0.0326]] },
  "gene-seco-r3": { boca: [0.583, 0.2148, 0.0682], olhos: [[0.4178, 0.1504, 0.0892, 0.0289], [0.6381, 0.143, 0.0559, 0.0281]] },
  "gene-lado-r3": { olhos: [[0.39, 0.1645, 0.075, 0.026], [0.595, 0.158, 0.07, 0.026]] },
  "gene-orgulho-r3": { boca: [0.5829, 0.226, 0.0829], olhos: [[0.4046, 0.1575, 0.0944, 0.0251], [0.6416, 0.1516, 0.0732, 0.0237]] },
};
const ator = (src: string, o: Partial<AtorDef> & { h: number; x: number; pe: number }): AtorDef =>
  ({ src, asp: ASP[src], dir: src.endsWith("r6") ? DIR : DIR_R, r: RI[src], quem: src.startsWith("dan") ? "DAN" : "GENE",
    sombra: o.pe <= 1065 && !src.includes("vitoria") ? 0.8 : undefined, ...o });   // pés no quadro: sombra desenhada no chão (o pulo não tem)
// o «FOR SALE» escrito por código na placa em branco do gene-placa-r6 (placa: x 0,11–0,94, y 0,295–0,46 do recorte)
const placaVende = (w: number, h: number) => {
  const L = 0.13 * w, T = 0.3 * h, W = 0.79 * w, H = 0.15 * h, s = H * 0.42;
  return (
    <div style={{ position: "absolute", left: L, top: T, width: W, height: H, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transform: "rotate(-1.5deg)", fontFamily: "BalooGancho", fontWeight: 800, fontSize: s, lineHeight: 0.95, color: "#A0261B", letterSpacing: s * 0.04 }}>
      <div>FOR</div><div>SALE</div>
    </div>
  );
};

// ---------- números, carimbos e rótulos grandes ----------
const FONTE_BBS = "BizBuySell · median of laundromats sold in 2025";   // o texto da v4 (proprio.tsx), mantido
const FONTE_SBA = "SBA 7(a) loan · 90% financed · 10 years · 11.5%";
const N: Record<string, NumDef> = {
  n287: { id: "287k", plano: "2b", tipo: "numero", t0: q(pw("two")), corte: C.p2c, txt: "$287,000", s: 225, x: 960, ancora: "centro", y: 158, fonte: { txt: FONTE_BBS, dy: 252 } },
  n287p: { id: "287k-perto", plano: "2c", tipo: "numero", t0: q(C.p2c), corte: C.p3, txt: "$287,000", s: 225, x: 1250, ancora: "centro", y: 150, fonte: { txt: FONTE_BBS, dy: 252 }, impacto: false },
  n77a: { id: "77k-ano", plano: "3", tipo: "numero", t0: q(pw("seventy-seven")), corte: C.p4, txt: "$77,000", s: 230, x: 1010, y: 150, apoio: { txt: "A YEAR", s: 120, dy: 240 }, ox: 0.8 },
  sold: { id: "sold", plano: "9", tipo: "carimbo", t0: q(pw("Sold.")), corte: C.p10, txt: "SOLD!", s: 170, x: 1370, y: 330, rot: -8 },
  conta1: { id: "287k-div", plano: "10", tipo: "numero", t0: q(C.p10), corte: C.p11, txt: "$287,000", s: 210, x: 960, ancora: "centro", y: 170 },
  conta2: { id: "div-77k", plano: "10", tipo: "numero", t0: q(pw("math")), corte: C.p11, txt: "÷ $77,000", s: 210, x: 960, ancora: "centro", y: 470 },
  anos4: { id: "4-anos", plano: "11", tipo: "numero", t0: q(pw("Four")), corte: C.p12, txt: "4 YEARS", s: 215, x: 1000, y: 150 },
  anos20: { id: "20-anos", plano: "12", tipo: "numero", t0: q(pw("twenty.")), corte: C.p13, txt: "20 YEARS", s: 210, x: 960, ancora: "centro", y: 150 },
  n77n: { id: "77k-neon", plano: "13", tipo: "numero", t0: q(C.p13), corte: C.p14, txt: "$77,000", s: 240, x: 960, ancora: "centro", y: 300, tema: "neon" },
  trap1: { id: "trap-1", plano: "18", tipo: "rotulo", t0: q(pw("Trap")), corte: C.p19, txt: "TRAP 1", s: 260, x: 960, ancora: "centro", y: 330, tema: "neon" },
  n77b: { id: "77k-not", plano: "19", tipo: "numero", t0: q(pw("seventy-seven", 37)), corte: C.p20a, txt: "$77,000", s: 230, x: 1000, y: 120, ox: 0.8 },
  naoLucro: { id: "not-profit", plano: "19", tipo: "carimbo", t0: q(pw("isn't")), corte: C.p20a, txt: "NOT PROFIT", s: 96, x: 1414, y: 474, rot: -5 },
  n77c: { id: "77k-um", plano: "20c", tipo: "numero", t0: q(pw("one", 41.5)), corte: C.p21, txt: "$77,000", s: 210, x: 760, ancora: "centro", y: 230 },
  antes: { id: "before-the-loan", plano: "21", tipo: "rotulo", t0: q(pw("before", 43)), corte: C.p22, txt: "BEFORE THE LOAN", s: 140, x: 960, ancora: "centro", y: 80, tema: "neon" },
  dez: { id: "10pct", plano: "22", tipo: "numero", t0: q(pw("Ten")), corte: C.p22b, txt: "10%", s: 250, x: 960, y: 140, apoio: { txt: "DOWN", s: 130, dy: 245 } },
  voce: { id: "you-10", plano: "22b", tipo: "rotulo", t0: q(C.p22b), corte: C.p23, txt: "YOU 10%", s: 170, x: 120, y: 250, cor: COR.dan, ox: 0.15 },
  banco90: { id: "bank-90", plano: "22b", tipo: "rotulo", t0: q(pw("rest.", 46.6)), corte: C.p23, txt: "BANK 90%", s: 170, x: 1800 - avanco("BANK 90%", 170), y: 250, ox: 0.6 },
  n44: { id: "44k-ano", plano: "23", tipo: "numero", t0: q(pw("forty-four", 47.5)), corte: C.p24, txt: "−$44,000", s: 215, x: 960, ancora: "centro", y: 150, tema: "neon",
    apoio: { txt: "A YEAR", s: 110, dy: 245, cor: COR.magenta }, fonte: { txt: FONTE_SBA, dy: 375 } },
  menos77: { id: "conta-77k", plano: "24", tipo: "numero", t0: q(pw("Seventy-seven,", 49.5)), corte: C.p25, txt: "$77,000", s: 205, x: 120, y: 330, ox: 0 },
  menos44: { id: "conta-44k", plano: "24", tipo: "numero", t0: q(pw("minus", 50.5)), corte: C.p25, txt: "−$44,000", s: 205, x: 936, y: 330, ox: 0.15 },
  n33: { id: "33k-left", plano: "25", tipo: "numero", t0: q(pw("Thirty-three", 51.8)), corte: C.p26a, txt: "$33,000", s: 270, x: 760, y: 110, apoio: { txt: "LEFT", s: 140, dy: 300 }, ox: 0.65 },
  dias: { id: "6-dias", plano: "26a", tipo: "numero", t0: q(pw("six", 53.3)), corte: C.p26b, txt: "6 DAYS", s: 230, x: 1000, y: 170, apoio: { txt: "A WEEK", s: 125, dy: 250 } },
  anos19: { id: "19-anos", plano: "26b", tipo: "numero", t0: q(pw("Nineteen", 54.7)), corte: C.p27, txt: "19", s: 270, x: 1420, ancora: "centro", y: 190, apoio: { txt: "YEARS", s: 130, dy: 290 } },
  trap2: { id: "trap-2", plano: "27", tipo: "rotulo", t0: q(pw("Trap", 56.6)), corte: C.p28a, txt: "TRAP 2", s: 260, x: 960, ancora: "centro", y: 230, tema: "neon" },
  recibo: { id: "no-receipts", plano: "28b", tipo: "carimbo", t0: q(pw("No", 59.8)), corte: C.p29, txt: "NO RECEIPTS", s: 110, x: 1440, y: 300, rot: -6 },
  real: { id: "real", plano: "29", tipo: "rotulo", t0: T_CONGELA, corte: FIM + 1, txt: "REAL?", s: 210, x: 1130, ancora: "centro", y: 300, tema: "neon" },
};
export const NUMS: NumDef[] = Object.values(N) as NumDef[];
export const caixaDe = (d: NumDef): Caixa => (d.tipo === "carimbo" ? caixaCarimbo(d) : caixaNum(d));
export const JANELAS: [number, number][] = NUMS.map(janelaDe);
// parado: janela de número (com 0,1 s de folga dos dois lados) ou quadro congelado do fim
export const parado = (t: number) => t >= T_CONGELA || JANELAS.some(([a, b]) => t >= a - 0.1 && t <= b + 0.1);
const Num: React.FC<{ d: NumDef }> = ({ d }) => (d.tipo === "carimbo" ? <Carimbo d={d} /> : <NumG d={d} />);

// ---------- placas de cada plano ----------
const PL: Record<string, PlacaDef> = {
  dia: { src: "cor-dia.jpg", k: 1.36 }, diaD: { src: "cor-dia-desf.jpg", k: 1.4 }, neon: { src: "cor-neon.jpg", k: 1.36 },
  neonEsc: { src: "cor-neon.jpg", k: 1.36, veu: "rgba(10,0,30,.5)" }, neonCartao: { src: "cor-neon-desf.jpg", k: 1.36, veu: "rgba(12,0,32,.55)" },
  fachada: { src: "fachada-dia.jpg", k: 1.36, ay: 440 }, fachadaPerto: { src: "fachada-dia.jpg", k: 1.885, ax: 734, ay: 190, sy: 260 }, fachadaGene: { src: "fachada-dia.jpg", k: 2.6, ax: 573, ay: 373 },
  fachadaD: { src: "fachada-dia-desf.jpg", k: 1.36 }, moedeiro: { src: "moedeiro-dia.jpg", k: 1.3, ay: 560 }, moedeiroL: { src: "moedeiro-dia.jpg", k: 1.36, ay: 560 },
  moedeiroPerto: { src: "moedeiro-dia.jpg", k: 2.2, ax: 900, ay: 640, sx: 700, sy: 560 }, contrato: { src: "contrato.jpg", k: 1.3 },
  mesa: { src: "contrato-desf.jpg", k: 1.6, ay: 600 }, casa: { src: "casa-noite.jpg", k: 1.36, ay: 560 },
  banco: { src: "banco-noite.jpg", k: 1.4, ay: 470, sy: 560 }, bancoPerto: { src: "banco-noite.jpg", k: 2.0, ay: 600, sy: 600, veu: "rgba(15,0,35,.42)" },
  dia16: { src: "cor-dia.jpg", k: 1.6, ax: 900, ay: 500 }, dia15: { src: "cor-dia.jpg", k: 1.5, ax: 860, ay: 520 }, dia15b: { src: "cor-dia.jpg", k: 1.5, ax: 760, ay: 520 },
  diaD8: { src: "cor-dia-desf.jpg", k: 1.6, ax: 900, ay: 450 }, diaD7: { src: "cor-dia-desf.jpg", k: 1.5, ax: 800 },
  diaEsc: { src: "cor-dia-desf.jpg", k: 1.36, veu: "rgba(60,25,5,.45)" }, diaConta: { src: "cor-dia-desf.jpg", k: 1.36, veu: "rgba(50,20,5,.35)" },
};
const Fundo: React.FC<{ d: PlacaDef; cam: Cam; p?: number; hits?: number[]; amp?: number }> = ({ d, cam, p = 0.7, hits = [], amp }) => {
  const t = useT();
  return <Camada cam={cam} p={p}><Placa d={d} treme={tremor(hits, t, amp)} /></Camada>;
};
const Gente: React.FC<{ cam: Cam; atores: AtorDef[]; p?: number }> = ({ cam, atores, p = 1 }) => (
  <Camada cam={cam} p={p}>{atores.map((a, i) => <Ator key={i} a={a} W={WS} parado={parado} />)}</Camada>
);
const z93 = { z: 0.93, x: 0, y: 0 };
const hitsDe = (...ds: NumDef[]) => ds.map((d) => d.t0);

// ---------- os planos ----------
type Obj = { id: string; caixa: Caixa; de: number; ate: number };
type Plano = { id: string; a: number; b: number; V: React.FC; atores: AtorDef[]; nums: NumDef[]; hits: number[]; socos?: Soco[]; objs?: Obj[];
  mov?: [number, number][];   // intervalos em que a câmera anda (empurrão, mergulho, soco): nunca dentro de uma janela
  desc: string; imagem: string; gente: string };
const EMP = 7 / FPS;

// 1 · «If you can't get rich after this video, that's on you.»
const A1 = ator("dan-grana-r6", { h: 1900, x: 960, pe: 1970, respira: true });
const S1: Soco[] = [[q(pw("rich")), 1.22, 942, 298], [q(pw("that's")), 1.45, 800, 390]];
const V1: React.FC = () => {
  const t = useT(), cam = empurra(t, 0, { z: 0.92, x: 0, y: 0 });
  return (
    <Socado socos={S1}>
      <Fundo d={PL.diaD} cam={cam} p={0.5} />
      <Camada cam={cam} p={0.8}><Notas t0={-1} n={9} w={[70, 120]} seed={2} vel={430} /></Camada>
      <Gente cam={cam} atores={[A1]} />
      <Camada cam={cam} p={1.25}><Notas t0={-2} n={3} x0={0} x1={420} w={[190, 260]} seed={9} vel={640} /><Notas t0={-1.3} n={3} x0={1500} x1={1920} w={[190, 260]} seed={13} vel={600} /></Camada>
    </Socado>
  );
};
// 2a · «This laundromat costs» — a fachada inteira, o Gene na calçada com a placa
const A2a = ator("gene-placa-r6", { h: 600, x: 690, pe: 1050, respira: true, pul: C.p2a, dentro: placaVende });
const V2a: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p2a, z93);
  return <><Fundo d={PL.fachada} cam={cam} /><Gente cam={cam} atores={[A2a]} /></>;
};
// 2b · «two hundred eighty-seven thousand dollars» — perto da placa da loja: o preço entra nela
const A2b = ator("gene-placa-r6", { h: 860, x: 250, pe: 1120, respira: true, dentro: placaVende });
const V2b: React.FC = () => (
  <><Fundo d={PL.fachadaPerto} cam={CAM0} hits={hitsDe(N.n287)} /><Gente cam={CAM0} atores={[A2b]} /><Num d={N.n287} /></>
);
// 2c · «thousand dollars.» — corte seco mais perto do Gene suando com a placa; o $287,000 e a fonte seguem no quadro
const A2c = ator("gene-placa-r6", { h: 1186, x: 400, pe: 1250, respira: true, dentro: placaVende });
const V2c: React.FC = () => <><Fundo d={PL.fachadaGene} cam={CAM0} /><Gente cam={CAM0} atores={[A2c]} /><Num d={N.n287p} /></>;
// 3 · «It pays its owner seventy-seven thousand a year.» — dentro da loja, o Gene em festa, o número à direita
const A3 = ator("gene-festa-r6", { h: 860, x: 420, pe: 1040, respira: true, pul: C.p3 });
const V3: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p3, { z: 0.93, x: -60, y: 0 });
  return <><Fundo d={PL.dia} cam={cam} hits={hitsDe(N.n77a)} /><Gente cam={cam} atores={[A3]} /><Num d={N.n77a} /></>;
};
// 4 · «Strangers feed it quarters» — MERGULHO na fenda de moedas
// fendas medidas na placa (mede-placas.py): centros x 830, 874, 917, 959, 1000; boca em y ≈ 493
const FENDAS = [830, 874, 917, 959, 1000].map((x) => 960 + (x - 768) * 1.3), FENDA_Y = 540 + (493 - 560) * 1.3;
// a câmera a 2,3× com a boca das fendas a ≈ 380 px do topo: sobra quadro para as moedas caírem
const CAM4: Cam = { z: 2.3, x: 960 + (917 - 768) * 1.3 - 960, y: FENDA_Y + 160 / 2.3 - 540 };
const MOEDAS4: [number, number][] = [[8.96, 2], [9.06, 0], [9.16, 3], [9.26, 1], [9.36, 4], [9.46, 2], [9.56, 0], [9.66, 3], [9.76, 1]];
const MW = 70, MH = MW * 637 / 592, Y0_4 = FENDA_Y - 150;   // ponytail: começa logo acima do topo do quadro (a 2,3×), senão metade da queda fica fora da tela
const MoedaNaFenda: React.FC<{ t0: number; x: number }> = ({ t0, x }) => {
  const t = useT(), u = (t - t0) / 0.4;
  if (u < 0 || u > 1) return null;
  // desce do alto do quadro, vira de lado no último terço e some na boca da fenda
  const y = Y0_4 + (FENDA_Y + MH * 0.55 - Y0_4) * Math.pow(u, 1.4), giro = 1 - 0.86 * c01((u - 0.55) / 0.35);
  return (
    <div style={{ position: "absolute", left: x - 60, top: Y0_4 - 80, width: 120, height: FENDA_Y + 4 - (Y0_4 - 80), overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 60 - MW / 2, top: y - (Y0_4 - 80) - MH / 2 }}><Moeda w={MW} giro={giro} /></div>
    </div>
  );
};
const V4: React.FC = () => {
  const t = useT(), cam = mergulha(t, C.p4, 0.42, CAM0, CAM4);
  return (
    <Camada cam={cam}>
      <Placa d={PL.moedeiro} />
      {MOEDAS4.map(([t0, i], k) => <MoedaNaFenda key={k} t0={t0} x={FENDAS[i]} />)}
    </Camada>
  );
};
// 5 · «while you sleep.» — NEON (a loja trabalhando sozinha de noite): o Gene dormindo, moedas caindo ao fundo
const A5 = ator("gene-dorme-r6", { h: 760, x: 760, pe: 1050, respira: true, neon: true, aura: true });
const V5: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p5, z93);
  return (
    <>
      <Fundo d={PL.neon} cam={cam} />
      <Camada cam={cam} p={0.75}><ChuvaMoedas t0={C.p5 - 0.6} n={9} x0={1180} x1={1600} yFim={740} w={[62, 94]} seed={21} vel={900} filtro="sepia(.35) hue-rotate(250deg) saturate(1.6) brightness(.9)" /></Camada>
      <Gente cam={cam} atores={[A5]} />
      <Camada cam={cam}><Zzz x={740} y={330} t0={C.p5} /></Camada>
    </>
  );
};
// 6 · «So why is the owner in such a hurry to sell it?» — o Gene grande com a placa; soco no rosto em «hurry»
const A6 = ator("gene-placa-r6", { h: 1500, x: 1150, pe: 1540, respira: true, pul: C.p6, dentro: placaVende });
const S6: Soco[] = [[q(pw("hurry")), 1.25, 1161, 235]];
const V6: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p6, z93);
  return <Socado socos={S6}><Fundo d={PL.fachadaD} cam={cam} p={0.5} /><Gente cam={cam} atores={[A6]} /></Socado>;
};
// 7 · Gene: «I'm retiring!» — de perto, pulo de escala e tremida curta
const T7 = q(pw("I'm"));
const A7 = ator("gene-festa-r6", { h: 1650, x: 960, pe: 1680, respira: true, pul: T7, pulForte: true });
const V7: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p7, { z: 0.95, x: 0, y: 0 }, CAM0, 6);
  return <><Fundo d={PL.diaD7} cam={cam} hits={[T7]} amp={22} /><Gente cam={cam} atores={[A7]} /></>;
};
// 8 · Dan: «From seventy-seven thousand a year?» — sobrancelha falando; 8b · corte para o choque em «a year?»
const A8 = ator("dan-sobrancelha-r3", { h: 1300, x: 760, pe: 1360, respira: true, pul: C.p8, fala: "DAN" });
const V8: React.FC = () => { const t = useT(), cam = empurra(t, C.p8, z93); return <><Fundo d={PL.diaD8} cam={cam} /><Gente cam={cam} atores={[A8]} /></>; };
const A8b = ator("dan-choque-r6", { h: 1300, x: 1000, pe: 1370, respira: true, pul: C.p8b });
const V8b: React.FC = () => { const t = useT(), cam = empurra(t, C.p8b, { z: 0.95, x: 0, y: 0 }, CAM0, 6); return <><Fundo d={PL.diaD} cam={cam} /><Gente cam={cam} atores={[A8b]} /></>; };
// 9 · Dan: «Sold. I'll take it.» — o leque de notas e o carimbo SOLD! batendo longe do rosto
const A9 = ator("dan-grana-r6", { h: 1150, x: 560, pe: 1230, respira: true });
const V9: React.FC = () => (
  <><Fundo d={PL.dia} cam={CAM0} hits={hitsDe(N.sold)} /><Gente cam={CAM0} atores={[A9]} /><Num d={N.sold} /></>
);
// 10 · «Dan just ran the math every buyer runs.» — raios quentes e a conta grande, sem boneco
const V10: React.FC = () => {
  const t = useT();
  return <><Camada cam={CAM0}><Raios t0={C.p10} treme={tremor(hitsDe(N.conta1, N.conta2), t)} /></Camada><Num d={N.conta1} /><Num d={N.conta2} /></>;
};
// 11 · «Four years, and the store has paid for itself.» — 4 YEARS e a barra de 4 blocos; o Dan pulando, parado, longe
const A11 = ator("dan-vitoria-r6", { h: 820, x: 380, pe: 1000, respira: true });
const BLOCO4 = (i: number): Caixa => [1010 + i * 200, 430, 180, 110];
const Blocos4: React.FC<{ t0: number; passo: number }> = ({ t0, passo }) => {
  const t = useT();
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const ti = t0 + i * passo, k = t < ti ? 0 : Math.min(1, 0.6 + 0.4 * ((t - ti) * FPS) / 2), [x, y, w, h] = BLOCO4(i);
        return k > 0 ? <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 14, background: COR.verde, border: `8px solid ${COR.marrom}`,
          boxSizing: "border-box", boxShadow: `7px 9px 0 ${COR.marrom}`, transform: `scale(${k})` }} /> : null;
      })}
    </>
  );
};
const V11: React.FC = () => (
  <>
    <Fundo d={PL.dia16} cam={CAM0} hits={hitsDe(N.anos4)} /><Gente cam={CAM0} atores={[A11]} />
    <Blocos4 t0={N.anos4.t0} passo={4 / FPS} />
    <Rotulo txt="THE STORE" s={74} x={1400} y={576} ancora="centro" cor={COR.creme} />
    <Num d={N.anos4} />
  </>
);
// 12 · «The stock market takes twenty.» — a barra de 20 blocos embaixo da de 4; 20 YEARS entra em «twenty»
const BL = { x: 640, w: 52, g: 6, yA: 545, yB: 690, h: 82 };
const Barras: React.FC<{ t0B: number }> = ({ t0B }) => {
  const t = useT();
  const bloco = (i: number, y: number, cor: string, vis: boolean) => vis ? <div key={`${y}-${i}`} style={{ position: "absolute", left: BL.x + i * (BL.w + BL.g), top: y, width: BL.w, height: BL.h, borderRadius: 8,
    background: cor, border: `5px solid ${COR.marrom}`, boxSizing: "border-box", boxShadow: `4px 6px 0 ${COR.marrom}` }} /> : null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => bloco(i, BL.yA, COR.verde, true))}
      {Array.from({ length: 20 }, (_, i) => bloco(i, BL.yB, COR.ouro, t >= t0B + i * (0.85 / 20)))}
    </>
  );
};
const V12: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p12, z93);
  return (
    <>
      <Fundo d={PL.diaEsc} cam={cam} hits={hitsDe(N.anos20)} />
      <Barras t0B={C.p12 + 0.08} />
      <Rotulo txt="THE STORE" s={74} x={600} y={BL.yA + 6} ancora="dir" />
      <Rotulo txt="STOCK MARKET" s={74} x={600} y={BL.yB + 6} ancora="dir" />
      <Num d={N.anos20} />
    </>
  );
};
// 13 · «But four traps hide inside that number.» — NEON: o $77,000 no meio e quatro armadilhas abrindo em volta
const TRAPS13: [number, number][] = [[270, 187], [1650, 187], [270, 757], [1650, 757]];
const T13 = N.n77n.t0 + 0.8 + 1 / FPS;
const W13 = 360, H13 = W13 * 585 / 898;
const V13: React.FC = () => {
  const t = useT();
  return (
    <>
      <Fundo d={PL.neonEsc} cam={CAM0} hits={hitsDe(N.n77n)} />
      {TRAPS13.map(([x, y], i) => {
        const ti = T13 + i * 5 / FPS, u = (t - ti) * FPS;
        if (u < 0) return null;
        const abre = Math.min(1, 0.35 + 0.65 * outC(u / 4)), fecha = 0.7 * (1 - outC(u / 6));
        return <div key={i} style={{ position: "absolute", left: x - W13 / 2, top: y - H13 / 2 }}><Armadilha w={W13} abre={abre} fecha={fecha} /></div>;
      })}
      <Num d={N.n77n} />
    </>
  );
};
// 14 · «The last is a single line in the lease:» — MERGULHO na folha do contrato até uma linha; o marca-texto a risca
// a linha seguida na placa (traca-linha.py): y = 780,2 − 0,2327·x, de x 440 a 1045 (resíduo ≤ 2,8 px)
const LINHA14 = [440, 780.21 - 0.2327 * 440, 1045, 780.21 - 0.2327 * 1045].map((v, i) => (i % 2 ? 540 + (v - 512) * 1.3 : 960 + (v - 768) * 1.3));
const CAM14: Cam = { z: 2.0, x: (LINHA14[0] + LINHA14[2]) / 2 - 960, y: (LINHA14[1] + LINHA14[3]) / 2 - 540 };
const V14: React.FC = () => {
  const t = useT(), cam = mergulha(t, C.p14, 0.45, CAM0, CAM14), p = outC(lin(t, q(pw("single")), q(pw("line")) + 0.12));
  const [x0, y0, x1, y1] = LINHA14;
  return (
    <Camada cam={cam}>
      <Placa d={PL.contrato} />
      {p > 0 ? <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: "multiply" }}>
        <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * p} y2={y0 + (y1 - y0) * p} stroke="rgba(255,222,20,.8)" strokeWidth={20} strokeLinecap="round" />
      </svg> : null}
    </Camada>
  );
};
// 15 · «the deal of his life,» — o Dan pulando, grande, notas caindo; soco no rosto em «life»
const A15 = ator("dan-vitoria-r6", { h: 1350, x: 960, pe: 1390, respira: true, pul: C.p15 });
const S15: Soco[] = [[q(pw("life,")), 1.25, 1039, 216]];
const V15: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p15, z93);
  return (
    <Socado socos={S15}>
      <Fundo d={PL.fachadaD} cam={cam} p={0.5} />
      <Camada cam={cam} p={0.8}><Notas t0={C.p15 - 1} n={10} w={[70, 120]} seed={31} vel={480} /></Camada>
      <Gente cam={cam} atores={[A15]} />
      <Camada cam={cam} p={1.25}><Notas t0={C.p15 - 2} n={3} x0={0} x1={460} w={[190, 250]} seed={37} vel={620} /><Notas t0={C.p15 - 1.5} n={3} x0={1460} x1={1920} w={[190, 250]} seed={41} vel={600} /></Camada>
    </Socado>
  );
};
// 16 · «or a debt that follows him home.» — NEON: o Dan arrastando a bola de ferro para a casa; DEBT na bola
const D16 = (t: number) => -120 * lin(t, C.p16, C.p17a);
const A16 = ator("dan-divida-r6", { h: 640, x: 1300, pe: 1010, flip: true, neon: true, aura: true, dx: D16 });
const V16: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p16, z93), w = A16.h * A16.asp, bx = A16.x + D16(t) - w / 2 + (1 - 0.139) * w, by = A16.pe - A16.h + 0.857 * A16.h;
  return (
    <>
      <Fundo d={PL.casa} cam={cam} />
      <Gente cam={cam} atores={[A16]} />
      <Camada cam={cam}><Rotulo txt="DEBT" s={46} x={bx} y={by - 24} ancora="centro" tema="neon" cor="#FFFFFF" /></Camada>
    </>
  );
};
// 17a · «Stay to the end, and you'll catch all four» — o Dan com a lupa; as quatro armadilhas fecham uma a uma
const A17 = ator("dan-desconfia-r6", { h: 900, x: 330, pe: 1040, respira: true, pul: C.p17a });
const TRAPS17 = [830, 1110, 1390, 1670], T17 = [q(pw("catch")), q(pw("catch")) + 0.22, q(pw("four", 33)) - 0.03, q(pw("four", 33)) + 0.18];
const V17a: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p17a, z93);
  return (
    <>
      <Fundo d={PL.dia} cam={cam} hits={T17} amp={6} />
      <Gente cam={cam} atores={[A17]} />
      <Camada cam={cam}>
        {TRAPS17.map((x, i) => {
          const f = lin(t, T17[i], T17[i] + 3 / FPS), salto = t >= T17[i] && t < T17[i] + 4 / FPS ? -14 : 0;
          return <div key={i} style={{ position: "absolute", left: x - 125, top: 560 - 81 + salto }}><Armadilha w={250} fecha={f} /></div>;
        })}
      </Camada>
    </>
  );
};
// 17b · «with a water bill» — a conta de água batendo na mesa
const T17b = C.p17b + 4 / FPS;
const V17b: React.FC = () => {
  const t = useT(), u = (t - C.p17b) / (4 / FPS), y = u < 1 ? -900 * (1 - u * u) : 0, f = (t - T17b) * FPS;
  const sq = f >= 0 && f < 1 ? 0.9 : f >= 1 && f < 2 ? 1.04 : 1, h = 760, w = h * ASP["conta-agua-r6"];
  return (
    <>
      <Fundo d={PL.mesa} cam={CAM0} hits={[T17b]} amp={18} />
      <div style={{ position: "absolute", left: 960 - w / 2 - 20, top: 905 - 30, width: w + 40, height: 60, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(40,16,4,.5), rgba(40,16,4,0) 70%)" }} />
      <div style={{ position: "absolute", left: 960 - w / 2, top: 140 + y, width: w, height: h, transformOrigin: "50% 100%", transform: `rotate(-4deg) scale(${2 - sq}, ${sq})` }}>
        <Img src={staticFile(DIR + "conta-agua-r6.png")} style={{ width: w, height: h, display: "block" }} maxRetries={10} />
      </div>
    </>
  );
};
// 17c · «and two lines of arithmetic.» — duas linhas de conta desenhadas por código (÷ e −, sem números)
const Linhas17: React.FC = () => {
  const t = useT(), a1 = outC(lin(t, q(pw("two", 34)), q(pw("two", 34)) + 0.28)), a2 = outC(lin(t, q(pw("lines")), q(pw("lines")) + 0.28));
  const caixa = (x: number, y: number, p: number, k: string) => <rect key={k} x={x} y={y} width={300} height={150} rx={18} fill="none" stroke={COR.marrom} strokeWidth={12}
    strokeDasharray="1" pathLength={1} strokeDashoffset={1 - p} />;
  // sinais desenhados (a letra ÷ da Baloo gruda as bolinhas na barra com o contorno e lê como +)
  const op = (div: boolean, cy: number, p: number, k: string) => p > 0.3 ? (
    <g key={k} transform={`translate(960 ${cy}) scale(${0.6 + 0.4 * c01((p - 0.3) / 0.7)})`} fill={COR.laranja} stroke={COR.marrom} strokeWidth={12}>
      <rect x={-95} y={-19} width={190} height={38} rx={19} />
      {div ? <><circle cx={0} cy={-72} r={24} /><circle cx={0} cy={72} r={24} /></> : null}
    </g>
  ) : null;
  return (
    <>
      <div style={{ position: "absolute", left: 960 - 620, top: 170, width: 1240, height: 610, background: "#FBF3E0", borderRadius: 18, border: `6px solid ${COR.marrom}`,
        transform: "rotate(-1.5deg)", boxShadow: "14px 18px 0 rgba(42,20,8,.45)" }}>
        {[120, 230, 340, 450, 560].map((y) => <div key={y} style={{ position: "absolute", left: 40, right: 40, top: y, height: 3, background: "rgba(90,140,200,.35)" }} />)}
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "rotate(-1.5deg)" }}>
        {caixa(430, 245, a1, "a")}{caixa(1190, 245, a1, "b")}{caixa(430, 505, a2, "c")}{caixa(1190, 505, a2, "d")}
        {op(true, 320, a1, "div")}{op(false, 580, a2, "menos")}
      </svg>
    </>
  );
};
const V17c: React.FC = () => <><Fundo d={PL.mesa} cam={CAM0} /><Linhas17 /></>;
// 18 · «Trap one.» — MERGULHO: as mandíbulas fecham sobre o quadro e abrem no cartão TRAP 1 (neon)
const V18: React.FC = () => {
  const t = useT();
  if (t < T_ABRE) {
    const f = outC(lin(t, C.p18, C.p18 + 4 / FPS)), tr = tremor([C.p18 + 4 / FPS], t, 18, 4);
    return <><V17c /><div style={{ position: "absolute", inset: 0, transform: `translate(${tr.x}px, ${tr.y}px)` }}><Mandibulas fecha={f} /></div></>;
  }
  const f = 1 - lin(t, T_ABRE, T_ABRE + 2 / FPS);
  return (
    <>
      <Fundo d={PL.neonCartao} cam={CAM0} hits={hitsDe(N.trap1)} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,63,208,.28) 0%, rgba(255,63,208,0) 55%)" }} />
      <Num d={N.trap1} />
      <Mandibulas fecha={f} />
    </>
  );
};
// 19 · «The seventy-seven thousand isn't profit.» — o $77,000 grande; o carimbo NOT PROFIT bate embaixo em «isn't»
const A19 = ator("gene-seco-r3", { h: 900, x: 330, pe: 1030, respira: true });
const V19: React.FC = () => (
  <><Fundo d={PL.dia15} cam={CAM0} hits={hitsDe(N.n77b, N.naoLucro)} /><Gente cam={CAM0} atores={[A19]} /><Num d={N.n77b} /><Num d={N.naoLucro} /></>
);
// 20 · «It's the profit and the owner's own paycheck, counted as one number.» — a barra dos 77 se parte em PROFIT e
// GENE'S PAYCHECK (metades iguais e borda rasgada: a pesquisa não dá a divisão) e se junta de novo no $77,000
const T_PARTE = q(pw("profit", 39.2)), T_PAY = q(pw("paycheck,")), T_JUNTA = q(pw("counted", 41.3));
const BARRA = { x: 160, w: 1200, h: 170 };
const Barra77: React.FC<{ y: number; sep: number; parte: boolean; inteira?: boolean; rotulos?: [boolean, boolean] }> = ({ y, sep, parte, inteira, rotulos = [false, false] }) => {
  const meia = BARRA.w / 2, dente = "polygon(0 0, 100% 0, 96% 12%, 100% 25%, 95% 38%, 100% 50%, 96% 63%, 100% 75%, 95% 88%, 100% 100%, 0 100%)";
  const denteD = "polygon(0 0, 100% 0, 100% 100%, 0 100%, 5% 88%, 0 75%, 4% 63%, 0 50%, 5% 38%, 0 25%, 4% 12%)";
  const bloco = (x: number, cor: string, clip?: string) => <div style={{ position: "absolute", left: x, top: y, width: meia, height: BARRA.h, background: cor, clipPath: clip,
    border: `8px solid ${COR.marrom}`, boxSizing: "border-box" }} />;
  if (inteira || !parte) return <div style={{ position: "absolute", left: BARRA.x, top: y, width: BARRA.w, height: BARRA.h, background: COR.ouro, border: `9px solid ${COR.marrom}`, boxSizing: "border-box",
    borderRadius: 16, boxShadow: `9px 12px 0 ${COR.marrom}` }} />;
  return (
    <>
      <div style={{ position: "absolute", left: BARRA.x - sep, top: y + 12, width: meia, height: BARRA.h, background: COR.marrom, clipPath: dente, transform: "translate(9px, 0)" }} />
      <div style={{ position: "absolute", left: BARRA.x + meia + sep, top: y + 12, width: meia, height: BARRA.h, background: COR.marrom, clipPath: denteD, transform: "translate(9px, 0)" }} />
      {bloco(BARRA.x - sep, COR.verde, dente)}{bloco(BARRA.x + meia + sep, COR.laranja, denteD)}
      <Rotulo txt="PROFIT" s={86} x={BARRA.x - sep + meia / 2} y={y - 120} ancora="centro" o={rotulos[0] ? 1 : 0} />
      <Rotulo txt="GENE'S PAYCHECK" s={70} x={BARRA.x + meia + sep + meia / 2} y={y - 104} ancora="centro" cor={COR.laranja} o={rotulos[1] ? 1 : 0} />
    </>
  );
};
const A20a = ator("gene-lado-r3", { h: 880, x: 1640, pe: 1030, respira: true, pul: C.p20a });
const V20a: React.FC = () => {
  const t = useT(), sep = 30 * outC(lin(t, T_PARTE, T_PARTE + 5 / FPS));
  return <><Fundo d={PL.diaConta} cam={CAM0} hits={[T_PARTE]} amp={8} /><Gente cam={CAM0} atores={[A20a]} /><Barra77 y={470} sep={sep} parte={t >= T_PARTE} rotulos={[t >= T_PARTE, false]} /></>;
};
const CAM20b: Cam = { z: 1.55, x: 290, y: 20 };
const A20b = ator("gene-lado-r3", { h: 880, x: 1640, pe: 1030, respira: true });
const V20b: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p20b, { z: 1.45, x: 290, y: 20 }, CAM20b, 6);
  return (
    <>
      <Fundo d={PL.diaConta} cam={cam} />
      <Camada cam={cam}><Barra77 y={470} sep={30} parte rotulos={[true, t >= T_PAY]} /></Camada>
      <Gente cam={cam} atores={[A20b]} />
    </>
  );
};
const A20c = ator("gene-ombros-r2", { h: 820, x: 1650, pe: 1030, respira: true, pul: C.p20c });
const V20c: React.FC = () => {
  const t = useT(), junta = t >= N.n77c.t0, sep = 30 * (1 - outC(lin(t, T_JUNTA + 0.05, N.n77c.t0 - 2 / FPS)));
  return (
    <>
      <Fundo d={PL.diaConta} cam={CAM0} hits={hitsDe(N.n77c)} />
      <Gente cam={CAM0} atores={[A20c]} />
      <Barra77 y={640} sep={sep} parte={!junta} inteira={junta} rotulos={[!junta, !junta]} />
      <Num d={N.n77c} />
    </>
  );
};
// 21 · «And it's counted before the loan.» — NEON: o banco surge de baixo para cima; BEFORE THE LOAN
const V21: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p21, { z: 0.96, x: 0, y: 170 }, CAM0, 8);
  return <><Fundo d={PL.banco} cam={cam} p={1} hits={hitsDe(N.antes)} /><Num d={N.antes} /></>;
};
// 22 · Dan: «Ten percent down. The bank lends me the rest.» — caneta falando; 10% DOWN e a barra 10/90 com BANK
const A22 = ator("dan-caneta-r4", { h: 1050, x: 440, pe: 1080, respira: true, fala: "DAN" });
const T_BANK = q(pw("bank", 45.5));
const V22: React.FC = () => (
  <><Fundo d={PL.dia15b} cam={CAM0} hits={hitsDe(N.dez)} /><Gente cam={CAM0} atores={[A22]} /><Num d={N.dez} /></>
);
// 22b · «The bank lends me the rest.» — corte seco para a barra 10/90 grande: YOU 10% no corte, a parte do banco enche
// em «bank» e BANK 90% entra em «rest» (90 % = o que resta dos 10 %, e bate com a fonte «90% financed»)
const BARRA22: Caixa = [120, 520, 1680, 200];
const V22b: React.FC = () => {
  const t = useT(), p = outC(lin(t, T_BANK, T_BANK + 8 / FPS)), [x, y, w, h] = BARRA22, d = w * 0.1, b = 10;
  const seg = (left: number, wd: number, cor: string, raio: string) =>
    <div style={{ position: "absolute", left, top: y, width: wd, height: h, borderRadius: raio, background: cor, border: `${b}px solid ${COR.marrom}`, boxSizing: "border-box" }} />;
  return (
    <>
      <Fundo d={PL.diaConta} cam={CAM0} hits={hitsDe(N.voce, N.banco90)} />
      <div style={{ position: "absolute", left: x + 10, top: y + 14, width: w, height: h, borderRadius: 26, background: COR.marrom }} />
      {seg(x, w, "rgba(255,246,220,.55)", "26px")}
      {p > 0 ? seg(x + d - b, (w - d) * p + b, COR.banco, "0 26px 26px 0") : null}
      {seg(x, d, COR.dan, "26px 0 0 26px")}
      <Num d={N.voce} /><Num d={N.banco90} />
    </>
  );
};
// 23 · «And the bank takes forty-four thousand a year.» — NEON, o banco de perto: −$44,000 A YEAR, a fonte embaixo
const V23: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p23, z93);
  return <><Fundo d={PL.bancoPerto} cam={cam} hits={hitsDe(N.n44)} /><Num d={N.n44} /></>;
};
// 24 · «Seventy-seven, minus forty-four.» — raios: a conta numa linha, um número de cada vez
const V24: React.FC = () => {
  const t = useT();
  return <><Raios t0={C.p24} treme={tremor(hitsDe(N.menos77, N.menos44), t)} /><Num d={N.menos77} /><Num d={N.menos44} /></>;
};
// 25 · «Thirty-three thousand left.» — $33,000 LEFT enorme; o Dan em choque já na pose, parado
const A25 = ator("dan-choque-r6", { h: 880, x: 330, pe: 1040, respira: true });
const V25: React.FC = () => <><Fundo d={PL.dia} cam={CAM0} hits={hitsDe(N.n33)} /><Gente cam={CAM0} atores={[A25]} /><Num d={N.n33} /></>;
// 26 · Gene: «For six days a week. Nineteen years.» — seco falando, 6 DAYS A WEEK; corte para o rosto e 19 YEARS
const A26a = ator("gene-seco-r3", { h: 1000, x: 400, pe: 1060, respira: true, pul: C.p26a, fala: "GENE" });
const V26a: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p26a, z93, CAM0, 6);
  return <><Fundo d={PL.dia16} cam={cam} hits={hitsDe(N.dias)} /><Gente cam={cam} atores={[A26a]} /><Num d={N.dias} /></>;
};
const A26b = ator("gene-orgulho-r3", { h: 2600, x: 470, pe: 2540, respira: true, fala: "GENE" });
const V26b: React.FC = () => <><Fundo d={PL.diaD} cam={CAM0} hits={hitsDe(N.anos19)} /><Gente cam={CAM0} atores={[A26b]} /><Num d={N.anos19} /></>;
// 27 · «Trap two.» — cartão TRAP 2 (neon) e a armadilha fechando embaixo, longe do texto
const T27 = q(pw("Trap", 56.6)) + 0.27;
const V27: React.FC = () => {
  const t = useT(), f = lin(t, T27, T27 + 3 / FPS), tr = tremor([T27 + 3 / FPS], t, 10, 4);
  return (
    <>
      <Fundo d={PL.neonCartao} cam={CAM0} hits={hitsDe(N.trap2)} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(94,243,255,.22) 0%, rgba(94,243,255,0) 55%)" }} />
      <div style={{ position: "absolute", left: 960 - 210 + tr.x, top: 543 + tr.y }}><Armadilha w={420} fecha={f} /></div>
      <Num d={N.trap2} />
    </>
  );
};
// 28a · «That seventy-seven thousand came in quarters.» — chuva de moedas caindo na bandeja do moedeiro
const BANDEJA_L = { x0: 960 + (775 - 768) * 1.36, x1: 960 + (985 - 768) * 1.36, y: 540 + (722 - 560) * 1.36 };
const V28a: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p28a, { z: 0.94, x: 0, y: 0 });
  return (
    <Camada cam={cam} p={0.85}>
      <Placa d={PL.moedeiroL} />
      <ChuvaMoedas t0={C.p28a - 0.5} n={12} x0={BANDEJA_L.x0 + 40} x1={BANDEJA_L.x1 - 40} yFim={BANDEJA_L.y} w={[60, 100]} seed={51} vel={1500} />
    </Camada>
  );
};
// 28b · «No receipts.» — a bandeja de perto, as moedas seguem caindo à esquerda; o carimbo NO RECEIPTS à direita
const V28b: React.FC = () => (
  <>
    <Fundo d={PL.moedeiroPerto} cam={CAM0} hits={hitsDe(N.recibo)} />
    <ChuvaMoedas t0={C.p28b - 0.6} n={10} x0={430} x1={860} yFim={736} w={[90, 140]} seed={61} vel={1700} />
    <Num d={N.recibo} />
  </>
);
// 29 · «So how do you know it's even real?» — o Dan com a lupa × o Gene dando de ombros; soco na lupa em «real?»;
// quadro congelado com REAL? e a aura de neon piscando até o fim
const A29d = ator("dan-desconfia-r6", { h: 900, x: 480, pe: 1040, respira: true, pul: C.p29 });
const A29g = ator("gene-ombros-r2", { h: 880, x: 1450, pe: 1040, respira: true, flip: true, pul: C.p29 });
const S29: Soco[] = [[q(pw("real?")), 1.3, 480, 320]];
const V29: React.FC = () => {
  const t = useT(), cam = empurra(t, C.p29, z93), gelo = t >= T_CONGELA, pisca = 0.55 + 0.45 * Math.abs(Math.sin((t - T_CONGELA) * Math.PI * 2.2));
  return (
    <>
      <Socado socos={S29}>
        <Fundo d={PL.dia} cam={cam} hits={hitsDe(N.real)} />
        <Gente cam={cam} atores={[A29d, A29g]} />
      </Socado>
      {gelo ? <AbsoluteFill style={{ background: "rgba(70,55,170,.45)", mixBlendMode: "multiply" }} /> : null}
      {gelo ? <AbsoluteFill style={{ opacity: pisca, background: "radial-gradient(ellipse at 50% 50%, rgba(255,63,208,0) 52%, rgba(255,63,208,.42) 82%, rgba(94,243,255,.45) 100%)" }} /> : null}
      <Num d={N.real} />
    </>
  );
};

// ---------- a montagem ----------
const CORTES = Object.values(C).sort((a, b) => a - b);
const fimDe = (a: number) => CORTES.find((c) => c > a + 1e-6) ?? FIM;
const pl = (id: string, a: number, V: React.FC, o: Partial<Plano> & { desc: string; imagem: string; gente: string }): Plano =>
  ({ id, a, b: fimDe(a), V, atores: [], nums: [], hits: [], ...o });
export const PLANOS: Plano[] = [
  pl("1", C.p1, V1, { atores: [A1], socos: S1, mov: [[0, EMP], [S1[0][0], S1[0][0] + 0.07], [S1[1][0], S1[1][0] + 0.07]], desc: "«If you can't get rich…» · 2 socos (rich, that's on you)", imagem: "dan-grana-r6 de perto, loja desfocada, notas caindo", gente: "Dan (grana)" }),
  pl("2a", C.p2a, V2a, { atores: [A2a], mov: [[C.p2a, C.p2a + EMP]], desc: "«This laundromat costs» · empurrão", imagem: "fachada-dia inteira", gente: "Gene (placa FOR SALE)" }),
  pl("2b", C.p2b, V2b, { atores: [A2b], nums: [N.n287], hits: hitsDe(N.n287), desc: "$287,000 entra na placa da loja + fonte", imagem: "fachada-dia de perto", gente: "Gene (placa)" }),
  pl("2c", C.p2c, V2c, { atores: [A2c], nums: [N.n287p], desc: "corte em «thousand»: mais perto do Gene suando com a placa; o $287,000 e a fonte seguem inteiros", imagem: "fachada-dia mais perto (2,6×)", gente: "Gene (placa) de perto" }),
  pl("3", C.p3, V3, { atores: [A3], nums: [N.n77a], hits: hitsDe(N.n77a), mov: [[C.p3, C.p3 + EMP]], desc: "$77,000 A YEAR à direita", imagem: "cor-dia", gente: "Gene (festa)" }),
  pl("4", C.p4, V4, { mov: [[C.p4, C.p4 + 0.42]], desc: "MERGULHO na fenda · 9 moedas caem nas fendas", imagem: "moedeiro-dia", gente: "—" }),
  pl("5", C.p5, V5, { atores: [A5], mov: [[C.p5, C.p5 + EMP]], desc: "NEON · Zzz · moedas ao fundo", imagem: "cor-neon", gente: "Gene (dorme, tom neon, aura)" }),
  pl("6", C.p6, V6, { atores: [A6], socos: S6, mov: [[C.p6, C.p6 + EMP], [S6[0][0], S6[0][0] + 0.07]], desc: "soco no rosto em «hurry»", imagem: "fachada desfocada", gente: "Gene (placa) grande" }),
  pl("7", C.p7, V7, { atores: [A7], hits: [], mov: [[C.p7, C.p7 + 6 / FPS]], desc: "«I'm retiring!» · pulo de escala + tremida", imagem: "loja desfocada", gente: "Gene (festa) de perto" }),
  pl("8", C.p8, V8, { atores: [A8], mov: [[C.p8, C.p8 + EMP]], desc: "Dan fala (boca por código)", imagem: "loja desfocada (recorte 1)", gente: "Dan (sobrancelha)" }),
  pl("8b", C.p8b, V8b, { atores: [A8b], mov: [[C.p8b, C.p8b + 6 / FPS]], desc: "corte para o choque em «a year?»", imagem: "loja desfocada (recorte 2)", gente: "Dan (choque)" }),
  pl("9", C.p9, V9, { atores: [A9], nums: [N.sold], hits: hitsDe(N.sold), desc: "carimbo SOLD! longe do rosto", imagem: "cor-dia", gente: "Dan (grana)" }),
  pl("10", C.p10, V10, { nums: [N.conta1, N.conta2], hits: hitsDe(N.conta1, N.conta2), desc: "$287,000 no corte, ÷ $77,000 em «math»", imagem: "raios quentes", gente: "—" }),
  pl("11", C.p11, V11, { atores: [A11], nums: [N.anos4], hits: hitsDe(N.anos4), objs: [0, 1, 2, 3].map((i) => ({ id: `bloco-${i + 1}`, caixa: BLOCO4(i), de: N.anos4.t0 + i * 4 / FPS, ate: C.p12 } as Obj)).concat([{ id: "rotulo", caixa: caixaRotulo("THE STORE", 74, 1400, 576, "centro"), de: C.p11, ate: C.p12 }]),
    desc: "4 YEARS + barra de 4 blocos", imagem: "cor-dia (recorte 1,6)", gente: "Dan (vitória), parado" }),
  pl("12", C.p12, V12, { nums: [N.anos20], hits: hitsDe(N.anos20), mov: [[C.p12, C.p12 + EMP]],
    objs: [{ id: "barra-4", caixa: [BL.x, BL.yA, 4 * (BL.w + BL.g), BL.h + 6], de: C.p12, ate: C.p13 }, { id: "barra-20", caixa: [BL.x, BL.yB, 20 * (BL.w + BL.g), BL.h + 6], de: C.p12, ate: C.p13 },
      { id: "rotulos", caixa: uniao([caixaRotulo("THE STORE", 74, 600, BL.yA + 6, "dir"), caixaRotulo("STOCK MARKET", 74, 600, BL.yB + 6, "dir")]), de: C.p12, ate: C.p13 }],
    desc: "barra de 20 blocos sob a de 4; 20 YEARS em «twenty»", imagem: "loja desfocada escura", gente: "—" }),
  pl("13", C.p13, V13, { nums: [N.n77n], hits: hitsDe(N.n77n), objs: TRAPS13.map(([x, y], i) => ({ id: `armadilha-${i + 1}`, caixa: [x - W13 / 2, y - H13 / 2, W13, H13] as Caixa, de: T13 + i * 5 / FPS, ate: C.p14 })),
    desc: "NEON · $77,000 + 4 armadilhas abrindo (depois da janela)", imagem: "cor-neon escurecida", gente: "—" }),
  pl("14", C.p14, V14, { mov: [[C.p14, C.p14 + 0.45]], desc: "MERGULHO no contrato · marca-texto risca a linha", imagem: "contrato", gente: "—" }),
  pl("15", C.p15, V15, { atores: [A15], socos: S15, mov: [[C.p15, C.p15 + EMP], [S15[0][0], S15[0][0] + 0.07]], desc: "notas caindo · soco em «life»", imagem: "fachada desfocada", gente: "Dan (vitória) grande" }),
  pl("16", C.p16, V16, { atores: [A16], mov: [[C.p16, C.p16 + EMP]], desc: "NEON · DEBT na bola de ferro · anda 120 px", imagem: "casa-noite", gente: "Dan (dívida, tom neon)" }),
  pl("17a", C.p17a, V17a, { atores: [A17], mov: [[C.p17a, C.p17a + EMP]], desc: "4 armadilhas fecham em «catch all four»", imagem: "cor-dia", gente: "Dan (lupa)" }),
  pl("17b", C.p17b, V17b, { desc: "a conta de água bate na mesa", imagem: "mesa desfocada + conta-agua-r6", gente: "—" }),
  pl("17c", C.p17c, V17c, { desc: "duas linhas de conta (÷ e −, sem números)", imagem: "mesa desfocada + folha por código", gente: "—" }),
  pl("18", C.p18, V18, { nums: [N.trap1], hits: hitsDe(N.trap1), mov: [[C.p18, T_ABRE + 2 / FPS]], desc: "MERGULHO: mandíbulas fecham e abrem no TRAP 1", imagem: "mandíbulas → cartão neon", gente: "—" }),
  pl("19", C.p19, V19, { atores: [A19], nums: [N.n77b, N.naoLucro], hits: hitsDe(N.n77b, N.naoLucro), desc: "$77,000 + carimbo NOT PROFIT em «isn't»", imagem: "cor-dia (recorte 1,5)", gente: "Gene (seco), parado" }),
  pl("20a", C.p20a, V20a, { atores: [A20a], desc: "a barra se parte · PROFIT", imagem: "loja desfocada + barra", gente: "Gene (de lado)" }),
  pl("20b", C.p20b, V20b, { atores: [A20b], mov: [[C.p20b, C.p20b + 6 / FPS]], desc: "perto: GENE'S PAYCHECK", imagem: "mesma barra, 1,55×", gente: "Gene (de lado)" }),
  pl("20c", C.p20c, V20c, { atores: [A20c], nums: [N.n77c], hits: hitsDe(N.n77c),
    objs: [{ id: "barra-77", caixa: [BARRA.x - 9, 640, BARRA.w + 30, BARRA.h + 14], de: C.p20c, ate: C.p21 }], desc: "as metades se juntam no $77,000 em «one number»", imagem: "loja desfocada + barra", gente: "Gene (ombros)" }),
  pl("21", C.p21, V21, { nums: [N.antes], hits: hitsDe(N.antes), mov: [[C.p21, C.p21 + 8 / FPS]], desc: "NEON · o banco surge de baixo · BEFORE THE LOAN", imagem: "banco-noite", gente: "—" }),
  pl("22", C.p22, V22, { atores: [A22], nums: [N.dez], hits: hitsDe(N.dez), desc: "10% DOWN; o Dan falando", imagem: "cor-dia (recorte 1,5)", gente: "Dan (caneta) falando" }),
  pl("22b", C.p22b, V22b, { nums: [N.voce, N.banco90], hits: hitsDe(N.voce, N.banco90), objs: [{ id: "barra-10-90", caixa: [BARRA22[0], BARRA22[1], BARRA22[2] + 10, BARRA22[3] + 14], de: C.p22b, ate: C.p23 }],
    desc: "corte: a barra 10/90 grande; YOU 10% no corte, o banco enche em «bank», BANK 90% em «rest»", imagem: "loja desfocada com véu + barra grande", gente: "—" }),
  pl("23", C.p23, V23, { nums: [N.n44], hits: hitsDe(N.n44), mov: [[C.p23, C.p23 + EMP]], desc: "NEON · −$44,000 A YEAR + fonte SBA", imagem: "banco-noite de perto", gente: "—" }),
  pl("24", C.p24, V24, { nums: [N.menos77, N.menos44], hits: hitsDe(N.menos77, N.menos44), desc: "$77,000 depois −$44,000 numa linha", imagem: "raios quentes", gente: "—" }),
  pl("25", C.p25, V25, { atores: [A25], nums: [N.n33], hits: hitsDe(N.n33), desc: "$33,000 LEFT com impacto", imagem: "cor-dia", gente: "Dan (choque), parado" }),
  pl("26a", C.p26a, V26a, { atores: [A26a], nums: [N.dias], hits: hitsDe(N.dias), mov: [[C.p26a, C.p26a + 6 / FPS]], desc: "6 DAYS A WEEK", imagem: "cor-dia (recorte 1,6)", gente: "Gene (seco) falando" }),
  pl("26b", C.p26b, V26b, { atores: [A26b], nums: [N.anos19], hits: hitsDe(N.anos19), desc: "rosto de perto + 19 YEARS", imagem: "loja desfocada", gente: "Gene (orgulho) de perto, falando" }),
  pl("27", C.p27, V27, { nums: [N.trap2], hits: hitsDe(N.trap2), objs: [{ id: "armadilha", caixa: [750, 543, 420, 274], de: C.p27, ate: C.p28a }], desc: "TRAP 2 + armadilha fechando embaixo", imagem: "cartão neon", gente: "—" }),
  pl("28a", C.p28a, V28a, { mov: [[C.p28a, C.p28a + EMP]], desc: "chuva de moedas na bandeja", imagem: "moedeiro-dia", gente: "—" }),
  pl("28b", C.p28b, V28b, { nums: [N.recibo], hits: hitsDe(N.recibo), objs: [{ id: "moedas", caixa: [430 - 70, 0, 860 - 430 + 140, 736], de: C.p28b, ate: C.p29 }], desc: "carimbo NO RECEIPTS · moedas à esquerda", imagem: "moedeiro de perto", gente: "—" }),
  pl("29", C.p29, V29, { atores: [A29d, A29g], nums: [N.real], hits: hitsDe(N.real), socos: S29, mov: [[C.p29, C.p29 + EMP], [S29[0][0], S29[0][0] + 0.07]], desc: "soco na lupa em «real?» · congela com REAL? e aura neon", imagem: "cor-dia", gente: "Dan (lupa) × Gene (ombros)" }),
];
export const planoEm = (t: number) => { let p = PLANOS[0]; for (const x of PLANOS) if (t >= x.a - 1e-6) p = x; return p; };
// trechos de neon (a palavra-chave da legenda fica magenta)
const NEON: [number, number][] = [[C.p5, C.p6], [C.p13, C.p14], [C.p16, C.p17a], [T_ABRE, C.p19], [C.p21, C.p22], [C.p23, C.p24], [C.p27, C.p28a], [T_CONGELA, FIM + 1]];
export const neonEm = (t: number) => NEON.some(([a, b]) => t >= a && t < b);

// ---------- a legenda (escrita à mão; ver REVISAO.md) ----------
// Sem o número que está grande na tela: quando a frase é só o número, a anterior fica no ar (era do mesmo locutor) ou o
// nome de quem fala ocupa o lugar (DAN, GENE).
export const LEG: Leg[] = [
  [0.08, "IF YOU CAN'T"], [0.65, "GET RICH", "RICH"], [1.05, "AFTER THIS VIDEO", "VIDEO"], [1.89, "THAT'S ON YOU.", "YOU"],
  [2.89, "THIS LAUNDROMAT COSTS", "LAUNDROMAT"],                     // fica no ar durante «two hundred eighty-seven thousand dollars»
  [6.21, "IT PAYS ITS OWNER", "OWNER"],                              // fica durante «seventy-seven thousand a year»
  [8.74, "STRANGERS FEED IT QUARTERS", "QUARTERS"], [9.88, "WHILE YOU SLEEP.", "SLEEP"],
  [10.74, "SO WHY", "WHY"], [11.14, "IS THE OWNER", "OWNER"], [11.65, "IN SUCH A HURRY", "HURRY"], [12.41, "TO SELL IT?", "SELL"],
  [13.17, "I'M RETIRING!", "RETIRING"],
  [14.36, "FROM $77,000", "$77,000"], [15.67, "A YEAR?", "YEAR"],       // sem número grande na tela aqui
  [16.37, "SOLD. I'LL TAKE IT.", "TAKE IT"],
  [17.93, "DAN JUST RAN", "DAN"], [18.59, "THE MATH", "MATH"], [18.99, "EVERY BUYER RUNS.", "BUYER"],   // fica durante «Four years,»
  [20.91, "AND THE STORE", "STORE"], [21.4, "HAS PAID FOR ITSELF.", "PAID"],
  [22.55, "THE STOCK MARKET TAKES", "STOCK MARKET"],                 // fica durante «twenty»
  [24.32, "BUT 4 TRAPS", "4 TRAPS"], [25.22, "HIDE INSIDE THAT NUMBER.", "NUMBER"],
  [26.53, "THE LAST IS", "LAST"], [27.1, "A SINGLE LINE", "LINE"], [27.8, "IN THE LEASE:", "LEASE"],
  [28.61, "THE DEAL", "DEAL"], [28.94, "OF HIS LIFE,", "LIFE"], [29.77, "OR A DEBT", "DEBT"], [30.25, "THAT FOLLOWS HIM HOME.", "HOME"],
  [31.54, "STAY TO THE END,", "END"], [32.3, "AND YOU'LL CATCH", "CATCH"], [32.88, "ALL FOUR", "FOUR"], [33.3, "WITH A WATER BILL", "WATER BILL"],
  [34.1, "AND TWO LINES", "TWO LINES"], [34.71, "OF ARITHMETIC.", "ARITHMETIC"],
  [35.97, "TRAP ONE.", "TRAP"],
  [36.93, "ISN'T PROFIT.", "PROFIT"],                                // «The seventy-seven thousand isn't profit»: sem o número
  [39.06, "IT'S THE PROFIT", "PROFIT"], [39.91, "AND THE OWNER'S", "OWNER'S"], [40.51, "OWN PAYCHECK,", "PAYCHECK"],
  [41.47, "COUNTED AS ONE NUMBER.", "ONE NUMBER"],
  [42.87, "AND IT'S COUNTED", "COUNTED"],                            // BEFORE THE LOAN está grande na tela
  [44.51, "@DAN"],                                                   // «Ten percent down.» = o número grande: etiqueta de quem fala
  [45.78, "THE BANK LENDS", "BANK"], [46.47, "ME THE REST.", "REST"],
  [47.24, "AND THE BANK TAKES", "BANK"],                             // fica durante «forty-four thousand a year» e «Seventy-seven,»
  [50.66, "MINUS", "MINUS"], [51.93, "LEFT.", "LEFT"],
  [53.23, "@GENE"],                                                  // «For six days a week. Nineteen years.» = os números grandes
  [56.7, "TRAP TWO.", "TRAP"],
  [57.73, "THAT $77,000", "$77,000"], [58.97, "CAME IN QUARTERS.", "QUARTERS"],   // NO RECEIPTS é o carimbo grande
  [60.88, "SO HOW", "HOW"], [61.2, "DO YOU KNOW", "KNOW"], [61.57, "IT'S EVEN REAL?", "REAL"],
];

// ---------- o filme ----------
const Caixas: React.FC = () => {
  const t = useT(), P = planoEm(t);
  const r = ([x, y, w, h]: Caixa, cor: string, tr = false, m = 0, k = "") => <div key={k} style={{ position: "absolute", left: x - m, top: y - m, width: w + 2 * m, height: h + 2 * m, border: `3px ${tr ? "dashed" : "solid"} ${cor}`, boxSizing: "border-box" }} />;
  return (
    <AbsoluteFill>
      {P.nums.filter((d) => t >= d.t0 && t < d.corte).map((d) => <React.Fragment key={d.id}>{r(caixaDe(d), "#ff2a2a", false, 0, "a")}{r(caixaDe(d), "rgba(255,40,40,.7)", true, 60, "b")}
        {caixaApoio(d) ? r(caixaApoio(d)!, "#ffa020", false, 0, "c") : null}</React.Fragment>)}
      {P.atores.map((a, i) => <React.Fragment key={i}>{r(caixaAtor(a, t), "#2a7bff")}</React.Fragment>)}
      {(P.objs ?? []).filter((o) => t >= o.de && t < o.ate).map((o) => <React.Fragment key={o.id}>{r(o.caixa, "#22cc44")}</React.Fragment>)}
    </AbsoluteFill>
  );
};
export const Gancho: React.FC<{ caixas?: boolean }> = ({ caixas }) => {
  const t = useT(), P = planoEm(t);
  return (
    <AbsoluteFill style={{ background: "#1b0f08", overflow: "hidden" }}>
      <P.V />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(25,10,3,.32) 100%)" }} />
      <Clarao hits={P.hits} cor={neonEm(t) ? "#FFF0FF" : "#FFF8E8"} />
      <Legenda L={LEG} neon={neonEm} />
      <Selo de={13} ate={18} />
      {caixas ? <Caixas /> : null}
    </AbsoluteFill>
  );
};

// ---------- conferência (exporta.ts): a lista dos números com caixa, janela, gente e folgas ----------
const dist = (a: Caixa, b: Caixa) => { const dx = Math.max(0, b[0] - (a[0] + a[2]), a[0] - (b[0] + b[2])), dy = Math.max(0, b[1] - (a[1] + a[3]), a[1] - (b[1] + b[3])); return Math.hypot(dx, dy); };
const naTela = (c: Caixa): Caixa | null => { const x0 = Math.max(0, c[0]), y0 = Math.max(0, c[1]), x1 = Math.min(1920, c[0] + c[2]), y1 = Math.min(1080, c[1] + c[3]); return x1 > x0 && y1 > y0 ? [x0, y0, x1 - x0, y1 - y0] : null; };
const socada = (c: Caixa, P: Plano, t: number): Caixa => { const s = socoEm(P.socos ?? [], t); if (s.k === 1) return c; return [s.x + (c[0] - s.x) * s.k, s.y + (c[1] - s.y) * s.k, c[2] * s.k, c[3] * s.k]; };
const legEm = (t: number) => { let i = -1; for (let k = 0; k < LEG.length; k++) if (t >= LEG[k][0]) i = k; return i >= 0 ? LEG[i][1] : ""; };
const r0 = (c: Caixa) => c.map((v) => Math.round(v)) as Caixa;
export const conferencia = () => NUMS.map((d) => {
  const P = PLANOS.find((p) => p.nums.includes(d))!, [t0, t1] = janelaDe(d), caixa = caixaDe(d);
  const gente = P.atores.map((a) => naTela(socada(caixaAtor(a, t0), P, t0))).filter(Boolean).map((c) => { const k = c as Caixa; return r0([k[0], k[1], k[2], Math.min(k[3], 940 - k[1])]); }).filter((c) => c[3] > 0);
  const apoio = caixaApoio(d);
  const folha = r0(uniao([caixa, ...(apoio ? [apoio] : [])]));
  // folgas dentro da janela: gente, objetos do plano visíveis, outros números já na tela, legenda
  const outros = P.nums.filter((x) => x !== d && x.t0 <= t1 && x.corte > t0).map((x) => ({ id: x.id, c: caixaDe(x) }));
  const objs = (P.objs ?? []).filter((o) => o.de <= t1 && o.ate > t0).map((o) => ({ id: o.id, c: o.caixa }));
  const leg = [t0, (t0 + t1) / 2, t1].map(legEm).filter((s, i, a) => s && a.indexOf(s) === i).map((s) => ({ id: "legenda «" + s + "»", c: caixaLegenda(s) }));
  const viz = [...gente.map((c, i) => ({ id: `gente-${i + 1}`, c })), ...objs, ...outros, ...leg].map((v) => ({ id: v.id, folga: Math.round(dist(caixa, v.c)) }));
  const movCam = (P.mov ?? []).filter(([a, b]) => a < t1 && b > t0).map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)]);
  const pulos = P.atores.filter((a) => a.pul !== undefined && a.pul + 5 / FPS > t0 && a.pul < t1).map((a) => a.src);
  return { id: d.id, plano: d.plano, tipo: d.tipo, t0: +t0.toFixed(3), t1: +t1.toFixed(3), entra: +d.t0.toFixed(3), assenta: +(d.t0 + 4 / FPS).toFixed(3), texto: d.txt,
    caixa: r0(caixa), gente, folha, digitos_px: Math.round(d.s * 0.641), vizinhos: viz, folga_min: viz.length ? Math.min(...viz.map((v) => v.folga)) : null, camera_anda: movCam, pulinho: pulos };
});
export const ESTATS = () => ({ planos: PLANOS.map((p) => ({ id: p.id, a: p.a, b: p.b, dur: +(p.b - p.a).toFixed(2), desc: p.desc, imagem: p.imagem, gente: p.gente, numeros: p.nums.map((n) => n.txt) })),
  socos: PLANOS.flatMap((p) => (p.socos ?? []).map((s) => ({ plano: p.id, t: +s[0].toFixed(2), k: s[1] }))),
  poses: PLANOS.flatMap((p) => p.atores.map((a) => ({ pose: a.src, plano: p.id, dur: p.b - p.a }))) });
