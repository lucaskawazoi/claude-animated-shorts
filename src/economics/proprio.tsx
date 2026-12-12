// Amostra «estilo Ricks» do «The Economics Of» (passada 3, 12/12/2026, 63,53 s, 1920×1080, 30 qps), abertura da lavanderia.
// Pedido: videos/economics-of-lavanderia/pedidos/amostra-estilo-proprio-passada3.md (no my-hub);
// crítica que reprovou a v2: ~/.local/share/my-hub/economics-camadas/proprio/CRITICA-AMOSTRA-V2.md.
// O dono escolheu o R (o traço do filme das tulipas, recortes em public/economics/proprio-r/). O que muda da v2:
//   · a conta (34,6–60,0 s) deixou de ser um pôster: são oito planos curtos no mundo da loja (a placa, o Gene no balcão,
//     o Dan com a carta do banco, a máquina quebrada, o Dan decidindo, a folha da subtração de perto e mais perto, o Dan
//     de perto), cada um com um cartão pequeno de 1 a 3 elementos e gente atuando; câmera e pose mudam no corte
//   · dentro de um plano, da entrada do 1º elemento até 0,8 s depois do último (1,5 s na frase-virada), câmera e pose
//     paradas; só a boca de quem fala mexe (abre(), mudança da coordenadora depois da passada 2)
//   · a câmera pousa ≥ 0,5 s antes de cada entrada (20+, AN OPINION, what buyers pay, a lista); nenhum soco na conta
//   · vida barata fora das janelas: piscar por código (pálpebra, como a boca) e respiração visível com os pés no chão;
//     mão no queixo só em «The stock market»; a gota de suor por código, 1,4 s, só em «time»
//   · um relógio só, sempre no mesmo pulso: as poses «papel» e «caneta» perderam o do outro pulso (…-r4)
//   · nenhum molde vazio: o gráfico e a lista entram com o 1º dado; cada linha da lista tem nome
// O S (boneco-palito) ficou para trás de propósito: compila e usa a pose mais próxima, sem atenção.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { ANUNCIO, Anuncio, Entra, Folha, GRAF, Grafico, Janela, LINHAS, LinhasLease, LATAO, MONO, NUM, PALITO_TOPO, POSES_P, PalitoT, SERIFA, TINTA, VERDE, clamp, extensao, lin, outC, useNow } from "./pecas-proprio";
import type { LayerA, Quem, Wd } from "./pecas-proprio";

// ---------- a voz ----------
// <palavras>
const PAL: [string, number, number, string][] = [
  ["This", 0.090, 0.244, "MAX"], ["laundromat", 0.314, 0.824, "MAX"], ["is", 0.871, 0.941, "MAX"], ["for", 0.987, 1.092, "MAX"], ["sale.", 1.138, 1.509, "MAX"], ["The", 1.730, 1.794, "MAX"],
  ["price:", 1.852, 2.200, "MAX"], ["two", 2.270, 2.455, "MAX"], ["hundred", 2.525, 2.769, "MAX"], ["eighty-seven", 2.850, 3.326, "MAX"], ["thousand", 3.361, 3.616, "MAX"], ["dollars.", 3.651, 4.069, "MAX"],
  ["That's", 4.390, 4.580, "MAX"], ["the", 4.615, 4.684, "MAX"], ["median", 4.766, 5.091, "MAX"], ["paid", 5.149, 5.335, "MAX"], ["for", 5.369, 5.474, "MAX"], ["one", 5.544, 5.694, "MAX"],
  ["in", 5.729, 5.787, "MAX"], ["America", 5.822, 6.217, "MAX"], ["in", 6.275, 6.345, "MAX"], ["2025.", 6.403, 7.320, "MAX"], ["And", 7.552, 7.680, "MAX"], ["the", 7.715, 7.784, "MAX"],
  ["median", 7.831, 8.098, "MAX"], ["store", 8.156, 8.411, "MAX"], ["paid", 8.446, 8.620, "MAX"], ["its", 8.655, 8.760, "MAX"], ["owner", 8.806, 9.050, "MAX"], ["seventy-seven", 9.131, 9.723, "MAX"],
  ["thousand", 9.770, 10.048, "MAX"], ["dollars", 10.083, 10.338, "MAX"], ["a", 10.373, 10.413, "MAX"], ["year.", 10.455, 10.735, "MAX"], ["So", 10.850, 10.979, "DAN"], ["it", 11.049, 11.118, "DAN"],
  ["pays", 11.165, 11.397, "DAN"], ["for", 11.444, 11.548, "DAN"], ["itself", 11.594, 11.920, "DAN"], ["in", 11.966, 12.012, "DAN"], ["about", 12.047, 12.245, "DAN"], ["four", 12.303, 12.512, "DAN"],
  ["years.", 12.570, 12.950, "DAN"], ["The", 13.210, 13.271, "DAN"], ["stock", 13.317, 13.573, "DAN"], ["market", 13.631, 13.898, "DAN"], ["makes", 13.944, 14.130, "DAN"], ["you", 14.165, 14.235, "DAN"],
  ["wait", 14.293, 14.478, "DAN"], ["more", 14.537, 14.699, "DAN"], ["than", 14.734, 14.850, "DAN"], ["twenty.", 14.885, 15.250, "DAN"], ["What's", 15.510, 15.703, "DAN"], ["wrong", 15.737, 15.946, "DAN"],
  ["with", 15.981, 16.109, "DAN"], ["it?", 16.155, 16.245, "DAN"], ["Nothing's", 16.360, 16.836, "GENE"], ["wrong", 16.871, 17.103, "GENE"], ["with", 17.149, 17.300, "GENE"], ["it.", 17.347, 17.565, "GENE"],
  ["I'm", 17.710, 17.854, "GENE"], ["retiring.", 17.912, 18.595, "GENE"], ["Maybe.", 19.140, 19.619, "MAX"], ["But", 19.800, 19.875, "MAX"], ["a", 19.910, 19.950, "MAX"], ["price", 19.980, 20.235, "MAX"],
  ["is", 20.270, 20.340, "MAX"], ["an", 20.375, 20.433, "MAX"], ["opinion.", 20.468, 20.890, "MAX"], ["All", 21.150, 21.307, "MAX"], ["over", 21.354, 21.481, "MAX"], ["the", 21.516, 21.586, "MAX"],
  ["country,", 21.621, 21.969, "MAX"], ["buyers", 22.015, 22.399, "MAX"], ["won't", 22.433, 22.619, "MAX"], ["pay", 22.654, 22.782, "MAX"], ["much", 22.840, 23.002, "MAX"], ["more", 23.060, 23.211, "MAX"],
  ["than", 23.235, 23.351, "MAX"], ["four", 23.420, 23.641, "MAX"], ["years", 23.722, 24.036, "MAX"], ["of", 24.128, 24.221, "MAX"], ["what", 24.268, 24.407, "MAX"], ["stores", 24.454, 24.697, "MAX"],
  ["like", 24.732, 24.872, "MAX"], ["this", 24.906, 25.034, "MAX"], ["earn.", 25.092, 25.394, "MAX"], ["They", 25.560, 25.666, "MAX"], ["see", 25.736, 25.852, "MAX"], ["four", 25.910, 26.073, "MAX"],
  ["things", 26.119, 26.351, "MAX"], ["the", 26.386, 26.456, "MAX"], ["listing", 26.491, 26.723, "MAX"], ["doesn't", 26.758, 27.002, "MAX"], ["show.", 27.036, 27.431, "MAX"], ["The", 27.700, 27.766, "MAX"],
  ["last", 27.824, 28.056, "MAX"], ["one", 28.125, 28.242, "MAX"], ["is", 28.277, 28.346, "MAX"], ["a", 28.393, 28.433, "MAX"], ["single", 28.509, 28.834, "MAX"], ["line", 28.869, 29.101, "MAX"],
  ["in", 29.124, 29.171, "MAX"], ["the", 29.205, 29.275, "MAX"], ["lease.", 29.310, 29.600, "MAX"], ["It", 29.890, 29.972, "MAX"], ["decides", 30.007, 30.343, "MAX"], ["whether", 30.366, 30.599, "MAX"],
  ["this", 30.645, 30.773, "MAX"], ["is", 30.819, 30.889, "MAX"], ["the", 30.947, 31.017, "MAX"], ["best", 31.075, 31.272, "MAX"], ["deal", 31.320, 31.493, "MAX"], ["of", 31.527, 31.574, "MAX"],
  ["Dan's", 31.609, 31.853, "MAX"], ["life,", 31.899, 32.201, "MAX"], ["or", 32.410, 32.496, "MAX"], ["a", 32.542, 32.582, "MAX"], ["debt", 32.623, 32.786, "MAX"], ["that", 32.821, 32.948, "MAX"],
  ["follows", 32.995, 33.239, "MAX"], ["him", 33.273, 33.355, "MAX"], ["home.", 33.401, 33.655, "MAX"], ["One.", 34.580, 35.079, "MAX"], ["The", 35.270, 35.339, "MAX"], ["seventy-seven", 35.385, 36.001, "MAX"],
  ["thousand", 36.047, 36.430, "MAX"], ["isn't", 36.488, 36.709, "MAX"], ["profit.", 36.744, 37.120, "MAX"], ["Brokers", 37.380, 37.677, "MAX"], ["call", 37.723, 37.886, "MAX"], ["it", 37.944, 38.025, "MAX"],
  ["owner's", 38.095, 38.408, "MAX"], ["earnings:", 38.443, 38.860, "MAX"], ["the", 39.120, 39.187, "MAX"], ["profit", 39.245, 39.663, "MAX"], ["and", 39.730, 39.837, "MAX"], ["the", 39.872, 39.941, "MAX"],
  ["owner's", 39.999, 40.267, "MAX"], ["own", 40.325, 40.429, "MAX"], ["paycheck,", 40.487, 40.940, "MAX"], ["counted", 41.242, 41.555, "MAX"], ["as", 41.590, 41.660, "MAX"], ["one", 41.729, 41.869, "MAX"],
  ["number.", 41.904, 42.229, "MAX"], ["It's", 42.440, 42.589, "MAX"], ["counted", 42.647, 42.949, "MAX"], ["before", 42.996, 43.240, "MAX"], ["the", 43.274, 43.344, "MAX"], ["loan.", 43.391, 43.762, "MAX"],
  ["And", 43.970, 44.076, "MAX"], ["before", 44.123, 44.355, "MAX"], ["the", 44.390, 44.460, "MAX"], ["machines", 44.494, 44.796, "MAX"], ["wear", 44.831, 44.970, "MAX"], ["out.", 45.017, 45.210, "MAX"],
  ["I", 45.330, 45.371, "DAN"], ["put", 45.490, 45.650, "DAN"], ["ten", 45.696, 45.859, "DAN"], ["percent", 45.917, 46.230, "DAN"], ["down.", 46.277, 46.648, "DAN"], ["The", 46.830, 46.900, "DAN"],
  ["bank", 46.958, 47.179, "DAN"], ["lends", 47.248, 47.469, "DAN"], ["the", 47.504, 47.573, "DAN"], ["rest.", 47.631, 47.950, "DAN"], ["At", 48.250, 48.354, "MAX"], ["today's", 48.389, 48.691, "MAX"],
  ["rates,", 48.760, 49.028, "MAX"], ["the", 49.100, 49.155, "MAX"], ["payments", 49.202, 49.527, "MAX"], ["take", 49.573, 49.736, "MAX"], ["about", 49.771, 49.945, "MAX"], ["forty-four", 50.003, 50.421, "MAX"],
  ["thousand", 50.456, 50.734, "MAX"], ["dollars", 50.769, 51.048, "MAX"], ["a", 51.082, 51.122, "MAX"], ["year.", 51.164, 51.466, "MAX"], ["Seventy-seven,", 51.744, 52.534, "MAX"], ["minus", 52.627, 52.905, "MAX"],
  ["forty-four.", 52.952, 53.497, "MAX"], ["Thirty-three", 53.710, 54.077, "MAX"], ["thousand.", 54.111, 54.564, "MAX"], ["And", 54.780, 54.852, "MAX"], ["that", 54.887, 55.003, "MAX"], ["thirty-three", 55.040, 55.525, "MAX"],
  ["has", 55.572, 55.699, "MAX"], ["to", 55.746, 55.804, "MAX"], ["pay", 55.850, 55.978, "MAX"], ["for", 56.024, 56.117, "MAX"], ["two", 56.152, 56.291, "MAX"], ["things", 56.361, 56.593, "MAX"],
  ["at", 56.628, 56.698, "MAX"], ["once:", 56.756, 57.139, "MAX"], ["Dan's", 57.354, 57.691, "MAX"], ["money,", 57.726, 58.085, "MAX"], ["and", 58.170, 58.271, "MAX"], ["Dan's", 58.329, 58.585, "MAX"],
  ["time.", 58.631, 58.990, "MAX"], ["Six", 60.030, 60.352, "GENE"], ["days", 60.450, 60.723, "GENE"], ["a", 60.770, 60.810, "GENE"], ["week.", 60.863, 61.150, "GENE"], ["Nineteen", 61.450, 62.054, "GENE"],
  ["years.", 62.123, 62.725, "GENE"],
];
// </palavras>
export const WS: Wd[] = PAL.map(([text, start, end, quem]) => ({ text, start, end, quem }));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;
const pw = (txt: string, desde: number) => WS.find((w) => nrm(w.text) === nrm(txt) && w.start >= desde)!.start;
export const FIM = WS[WS.length - 1].end + 0.8;

export const T = {
  FOR: fw("for"), N287: fw("two"), FONTE: fw("That's"), AND1: fw("And"), N77: fw("seventy-seven"), DAN: fw("So"), ABOUT: fw("about"), MORE: fw("more"),
  STOCK: pw("The", 13), WRONG: fw("wrong"), GENE: fw("Nothing's"), WRONG2: fw("wrong", 2), IM: fw("I'm"), RETIRING_FIM: acha("retiring.").end,
  BUT: fw("But"), OPINION: fw("opinion"), WONT: fw("won't"), PAGA: fw("four", 2), N14: fw("four", 3), LINE: fw("line"), DANS: fw("Dan's"), DEBT: fw("debt"),
  HOME_FIM: acha("home.").end, ONE: fw("one", 3), N77B: fw("seventy-seven", 2), ISNT: fw("isn't"), EARN: fw("owner's"), PROFIT: fw("profit", 2),
  PAYCHECK: fw("owner's", 2), ITS: fw("It's"), LOAN: fw("before"), MACH: fw("before", 2), TEN: fw("ten"), BANK: fw("bank"), RESTO: acha("rest.").end,
  TODAYS: fw("today's"), N44: fw("forty-four"), N77C: fw("seventy-seven", 3), MINUS: fw("minus"), N33: fw("thirty-three"), N33B: fw("thirty-three", 2),
  MONEY: fw("Dan's", 2), AND_T: pw("and", 58), SIX: fw("Six"),
};
const ENTRA = 0.22, SEGURA = 0.8, VIRADA = 1.5;   // entrada de um número · pouso depois do último elemento · frase-virada parada
export const T1 = 1.75;                           // fachada → loja (fim do mergulho pela vitrine; o $287,000 entra 0,5 s depois)
export const T2 = T.ONE;                          // loja → conta: o mergulho na 1ª linha termina em «One.» (≥ 0,9 s)
export const T3 = T.SIX - 0.01;                   // conta → Gene: corte seco na primeira palavra dele
// os cortes da conta: A placa · B1 Gene e o salário · B1b a carta do banco · B2 a máquina · C o Dan decide · D1 a folha ·
// D2 a folha de perto · E o Dan de perto. Cada corte cai ≥ 0,5 s antes da 1ª entrada do plano (ou o cartão já abre com o dado)
const C = { A: T2, B1: 37.54, B1b: 42.4, B2: pw("And", 43.9), C: fw("put"), D1: 47.98, D2: 51.6, E: 55.03 };
export const CORTES = [T1, C.A, C.B1, C.B1b, C.B2, C.C, C.D1, C.D2, C.E, T3];
const T_MAQ = fw("machines"), T_DOIS = pw("two", 55), T_TIME = pw("time.", 58), T_EARN2 = pw("earnings", 38), T_NUMBER = fw("number.");

// ---------- geometria ----------
// Coordenadas «Z0»: posição na tela (relativa ao centro) com a câmera em [0, 0, 0]. Numa camada de profundidade d o mundo é
// Z0·d/10; a câmera mira o mundo. zZ(Z) = avanço da câmera que amplia Z vezes o que está em d.
type V2 = [number, number];
const F = 10;
const zZ = (Z: number, d = 10) => d * (1 - 1 / Z);
const K = (t: number, [x, y]: V2, z: number, e: Key[5] = "io"): Key => [t, x, y, z, 0, e];
const mundo = (x0: number, y0: number, d: number): V2 => [(x0 * d) / F, (y0 * d) / F];
// mergulho num portal 16 : 9 de altura hp (Z0) na profundidade d: a distância cai em progressão geométrica até o portal
// encher o quadro no tempo t1 — o corte para o plano seguinte é invisível
const mergulho = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / 1080), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
const quando = (ks: Key[], z: number, desde: number, sobe = true) => {
  for (let i = 1; i < ks.length; i++) {
    const a = ks[i - 1], b = ks[i];
    if (b[0] < desde) continue;
    if (sobe ? a[3] < z && b[3] >= z : a[3] >= z && b[3] < z) return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]);
  }
  return sobe ? 1e9 : -1;
};
export const naTela = (cam: Key[], t: number, d: number, x0: number, y0: number): V2 => {
  const c = camAt(cam, t), s = F / (d - c[3]), [wx, wy] = mundo(x0, y0, d);
  return [960 + (wx - c[1]) * s, 540 + (wy - c[2]) * s];
};
const escala = (cam: Key[], t: number, d: number) => d / (d - camAt(cam, t)[3]);

const img = (src: string, x: number, y: number, h: number, d: number, asp: number, extra: Partial<LayerA> = {}): LayerA =>
  ({ src: "adulto-a/" + src, x, y, h, d, asp, sharp: true, ...extra });
const html = (node: React.ReactNode, x: number, y: number, w: number, h: number, d: number, extra: Partial<LayerA> = {}): LayerA =>
  ({ html: node, x, y, w, h, d, sharp: true, ...extra });

// ---------- a loja (parede panorâmica: sala-lav 3700 × 1024 px, mostrada com 1400 de altura) ----------
const KP = 1400 / 1024;
const ASP = { pano: 3700 / 1024, ilha: 380 / 155, ceu: 1536 / 1024, chao: 3700 / 149, balcao: 941 / 317 } as Record<string, number>;
const BALCAO = { x: -1541, pe: 354, h: 262, d: 9.8 };
const TAMPO = BALCAO.pe - BALCAO.h;
const D_PAPEL = 9.98;
// A parede, da esquerda para a direita: o anúncio · a janela, o balcão e o Gene (-1545) · o Dan na ponta do balcão (A, -1000) ·
// o gráfico (-700…200) · a folha das quatro linhas e o contrato (330…1030) · o Dan junto do contrato (B, 1250)
export const POS = {
  anuncio: { x: -2235, y: -150, w: ANUNCIO.w, h: ANUNCIO.h },
  linhas: { x: 680, y: -135, w: LINHAS.w, h: LINHAS.h },
  graf: { x: -250, y: -150, w: GRAF.w, h: GRAF.h },
};
const PORT = { x: POS.linhas.x - LINHAS.w / 2 + LINHAS.portal[0] + LINHAS.portal[2] / 2, y: POS.linhas.y - LINHAS.h / 2 + LINHAS.portal[1] + LINHAS.portal[3] / 2, hp: LINHAS.portal[3] };
const PORT_W = mundo(PORT.x, PORT.y, D_PAPEL);

// enquadramentos (alvo Z0 ≈ mundo em d = 10, ampliação). Quem fala tem o quadro quando não há cartão montando; enquanto um
// cartão monta, a câmera fica pousada num quadro com o cartão inteiro e alguém ao lado
const QUADRO = {
  anuncio: [[-1862, -100], 1.45] as [V2, number],  // o anúncio à esquerda, o Gene atrás do balcão à direita
  opiniao: [[-1990, -140], 1.6] as [V2, number],  // mais perto: o carimbo «AN OPINION» com o tamanho de um número, o Gene ao lado (longe do selo)
  loja: [[-1690, -100], 1.15] as [V2, number],     // aberto: anúncio, janela, Gene, balcão e o Dan na ponta
  danGraf: [[-445, -35], 1.35] as [V2, number],    // Dan inteiro e o gráfico inteiro
  danGraf2: [[-430, -40], 1.4] as [V2, number],    // um passo mais perto entre o ≈ 4 e o 20+ (pousa 0,5 s antes do 20+)
  negocia: [[-1290, 50], 1.75] as [V2, number],    // os dois: o Dan na ponta do balcão, o Gene atrás dele
  gene: [[-1545, -42], 2.3] as [V2, number],
  linhas: [[860, -60], 1.71] as [V2, number],      // a folha das quatro linhas e o contrato inteiros, o Dan (B) ao lado; o gráfico fora
  linhasL4: [[810, -40], 1.85] as [V2, number],     // «The last one is a single line in the lease»: um passo para a linha 4 e o contrato
  danB: [[1270, 0], 2.1] as [V2, number],          // «the best deal of Dan's life, or a debt»: o Dan e o contrato; dali o mergulho
  geneFim: [[-1545, -25], 2.7] as [V2, number],    // «Six days a week. Nineteen years.»: rosto novo, a câmera chegando perto
};
const Kq = (t: number, q: [V2, number], e: Key[5] = "io", dz = 1): Key => K(t, q[0], zZ(q[1] * dz), e);

const camINT1: Key[] = [
  // a-1 (Max): o anúncio com o Gene ao lado (287 mil, a fonte); recua até a loja inteira e volta ao anúncio para os 77 mil
  Kq(T1, QUADRO.anuncio, "l"), Kq(5.6, QUADRO.anuncio, "l"), Kq(7.0, QUADRO.loja), Kq(7.6, QUADRO.loja, "l"),
  Kq(8.6, QUADRO.anuncio), Kq(10.2, QUADRO.anuncio, "l"),
  // a-2 (Dan): pousa nele com o gráfico (o ≈ 4 entra 0,85 s depois); entre os números, um passo mais perto que pousa 0,5 s
  // antes do 20+ (passada 2: entrava no Dan e voltava colado no 20+); na pergunta, os dois juntos
  Kq(11.2, QUADRO.danGraf), Kq(13.25, QUADRO.danGraf, "l"), Kq(14.0, QUADRO.danGraf2), Kq(15.72, QUADRO.danGraf2, "l"),
  // a-3 (Gene): «Nothing's wrong with it» nos dois; «I'm retiring» nele; no respiro, de volta aos dois (o meio sorriso do Dan)
  Kq(16.1, QUADRO.negocia), Kq(17.35, QUADRO.negocia, "l"), Kq(17.75, QUADRO.gene, "o"), Kq(18.6, QUADRO.gene, "l"),
  Kq(18.95, QUADRO.negocia, "o"), Kq(19.2, QUADRO.negocia, "l"),
  // a-4 (Max): o carimbo «AN OPINION» com o Gene olhando de lado; o gráfico com o Dan («what buyers pay»); as quatro linhas
  // com nome; um passo para a linha 4 e o contrato; o Dan e o contrato; dali o mergulho na 1ª linha. Cada pouso ≥ 0,5 s
  // antes da entrada seguinte
  Kq(19.95, QUADRO.opiniao), Kq(22.3, QUADRO.opiniao, "l"),
  Kq(22.9, QUADRO.danGraf), Kq(24.55, QUADRO.danGraf, "l"),
  Kq(25.4, QUADRO.linhas), Kq(27.25, QUADRO.linhas, "l"), Kq(28.3, QUADRO.linhasL4), Kq(30.15, QUADRO.linhasL4, "l"),
  Kq(31.2, QUADRO.danB), Kq(T.HOME_FIM, QUADRO.danB, "l"),
  ...mergulho(T.HOME_FIM, T2, QUADRO.danB[0], zZ(QUADRO.danB[1]), PORT_W, D_PAPEL, PORT.hp).slice(1),
];
const SOME1 = (() => {
  for (let t = T.HOME_FIM; t < T2; t += 1 / 120) {
    const [x, y] = naTela(camINT1, t, D_PAPEL, POS.linhas.x - POS.linhas.w / 2, POS.linhas.y - POS.linhas.h / 2), s = escala(camINT1, t, D_PAPEL);
    if (x < -40 && y < -40 && x + 520 * s > 1960 && y + LINHAS.h * s > 1120) return t;
  }
  return T2;
})();
const camINT2: Key[] = [Kq(T3, QUADRO.geneFim, "l"), Kq(FIM, QUADRO.geneFim, "o", 1.2)];

// ---------- as janelas dos cartões (preenchidas pela montagem do elenco r; a boca e a respiração leem daqui) ----------
let JAN: [number, number][] = [];
const naJanela = (t: number) => JAN.some(([a, b]) => t >= a && t <= b);
// respiração: 0,9 % de altura (passada 3: visível), pés no chão, só fora das janelas (some 0,3 s antes e volta 0,3 s depois)
const calmo = (t: number) => { let k = 1; for (const [a, b] of JAN) k = Math.min(k, clamp(Math.max((a - 0.3 - t) / 0.3, (t - b - 0.3) / 0.3))); return k; };
const respira = (t: number, ph: number) => 1 + 0.009 * Math.sin((t / 3.4) * 2 * Math.PI + ph) * calmo(t);
// piscar: pálpebra por código a cada 2,3–3,9 s (Dan) / 2,8–4,6 s (Gene), 4 quadros, nunca dentro de uma janela de cartão
const PISCADAS: Record<string, number[]> = {};
for (const [q, s0, per] of [["dan", 0.7, 3.1], ["gene", 1.9, 3.7]] as [string, number, number][]) {
  const v: number[] = []; let t = s0, i = 0;
  while (t < 70) { v.push(t); i++; t += per * (0.75 + 0.5 * ((((Math.sin(i * 12.9898 + s0 * 7.1) * 43758.5453) % 1) + 1) % 1)); }
  PISCADAS[q] = v;
}
export const pisca = (quem: string, t: number) => {
  if (naJanela(t)) return 0;
  for (const b of PISCADAS[quem.toLowerCase()] ?? []) if (t >= b && t < b + 0.14) { const u = (t - b) / 0.14; return u < 0.25 || u >= 0.75 ? 0.55 : 1; }
  return 0;
};
// boca de quem fala: abre e fecha em sílabas de ≈ 0,17 s dentro de cada palavra. Vale também dentro da janela de um
// cartão: quem diz o número segue falando (só a boca; pose, corpo e câmera continuam congelados). Boca fechada com a
// voz dele tocando parecia dublagem que parou (passada 2, 12/12).
export const abre = (quem: string, t: number) => {
  const Q = quem.toUpperCase();
  for (const w of WS) if (w.quem === Q && t >= w.start && t < w.end) {
    const d = w.end - w.start, n = Math.max(1, Math.round(d / 0.17)), u = ((t - w.start) / d) * n;
    return Math.pow(Math.sin(Math.PI * (u % 1)), 0.8);
  }
  return 0;
};
const Sombra: React.FC = () => <div style={{ width: 240, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(14,18,16,.5) 0%, rgba(14,18,16,.25) 55%, rgba(14,18,16,0) 75%)" }} />;
const sombra = (p: { x: number; pe: number; d: number }, extra: Partial<LayerA> = {}) => html(<Sombra />, p.x, p.pe - 2, 240, 26, p.d + 0.002, extra);
// tambores girando devagar nas portas das máquinas da parede (duas em cada três ligadas)
const UW = 95, NMAQ = 39, QUEBRADA = 35;
export const X_QUEBRADA = (QUEBRADA * UW + 42.5) * KP - (3700 * KP) / 2;
const Tambores: React.FC = () => {
  const NOW = useNow(), qx = (QUEBRADA * UW + 42.5) * KP, qy = 683.2 * KP, r = 31;
  return (
    <div style={{ width: 3700 * KP, height: 1400, position: "relative" }}>
      {/* passada 3, «before the machines wear out»: a máquina quebrada, porta aberta e tambor vazio, a plaquinha no painel */}
      <div style={{ position: "absolute", left: qx - r, top: qy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "#141a17" }} />
      <div style={{ position: "absolute", left: qx + r * 0.55, top: qy - r * 1.05, width: r * 0.95, height: r * 2.1, borderRadius: "50%", background: "#9aa3a5",
        border: "3px solid #2b2f2d", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: "22%", right: "22%", top: "12%", bottom: "12%", borderRadius: "50%", background: "#3b4743" }} />
      </div>
      <div style={{ position: "absolute", left: qx - 50, top: qy - 108, width: 100, height: 48, background: "#f3ecdb", border: "2px solid #2b1912", boxSizing: "border-box",
        transform: "rotate(-4deg)", fontFamily: NUM, fontWeight: 800, fontSize: 15, lineHeight: 1.05, color: "#a3392a", textAlign: "center", paddingTop: 5, letterSpacing: 0.5 }}>OUT OF<br />ORDER</div>
      <div style={{ position: "absolute", left: qx - 8, top: qy - 116, width: 16, height: 9, background: "rgba(214,200,160,.85)" }} />
      {Array.from({ length: NMAQ }, (_, i) => i).filter((i) => i % 3 !== 1 && i !== QUEBRADA).map((i) => {
        const cx = (i * UW + 42.5) * KP, cy = 683.2 * KP, r = 31, a = NOW * (70 + (i % 4) * 12) + i * 47;
        return (
          <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", background: "#26302c" }}>
            <div style={{ position: "absolute", inset: 0, transform: `rotate(${a}deg)` }}>
              <div style={{ position: "absolute", left: 8, top: 30, width: 30, height: 20, borderRadius: "50%", background: ["#8d7a5a", "#5d6f7d", "#a0574a", "#c9bfa8"][i % 4] }} />
              <div style={{ position: "absolute", left: 30, top: 12, width: 22, height: 16, borderRadius: "50%", background: ["#5d6f7d", "#c9bfa8", "#8d7a5a", "#a0574a"][i % 4] }} />
              <div style={{ position: "absolute", left: 22, top: 40, width: 18, height: 12, borderRadius: "50%", background: "#3e4a44" }} />
            </div>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 38%)" }} />
          </div>
        );
      })}
    </div>
  );
};
// poças de luz quente das luminárias sobre os bonecos e os papéis (a parede deixa de ser chapada)
const Luz: React.FC<{ w: number; h: number; focos: [number, number, number, number][] }> = ({ w, h, focos }) => (
  <div style={{ width: w, height: h, background: focos.map(([x, y, rx, ry]) => `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, rgba(255,214,150,.16) 0%, rgba(255,214,150,.06) 55%, rgba(255,214,150,0) 100%)`).join(", ") }} />
);
const luzINT = (extra: Partial<LayerA>) => {
  const W = 3700 * KP, Hh = 1400, f = (x: number, y: number, rx: number, ry: number): [number, number, number, number] => [x + W / 2, y + Hh / 2, rx, ry];
  return html(<Luz w={W} h={Hh} focos={[f(-1545, -60, 330, 520), f(-1000, 40, 300, 560), f(-2235, -150, 380, 480), f(-250, -150, 560, 460), f(680, -135, 460, 460), f(1250, 40, 300, 560),
    f(1750, 20, 420, 520), f(2150, 120, 360, 500)]} />, 0, 0, W, Hh, 9.995, extra);
};

// ---------- o elenco: R (recortes no traço das tulipas) ou S (boneco-palito por código, sem atenção nesta passada) ----------
export type Elenco = "r" | "s";
type Pessoa = { x: number; pe: number; h: number; d: number };
// um passo da trilha: [instante da troca, rosto/pose, onde está (A/B), espelhado (olha para a esquerda)]
// 5º campo (passada 3): a gota de suor [de, até], desenhada por código na têmpora
type Passo = [number, string, ("A" | "B")?, boolean?, [number, number]?];
// R: cada rosto/pose é um recorte [arquivo, aspecto l/a, eixo do corpo (x do centro da cabeça)] e, em quem fala, a boca
// fechada [x, y, largura] em fração da imagem (boca.py): a boca aberta é desenhada por cima, presa à imagem
// olhos = [x, y, w, h] de cada olho (pupila com o traço da pálpebra, olhos.py), para a pálpebra por código
type RImg = { f: string; asp: number; cx: number; boca?: [number, number, number]; olhos?: [number, number, number, number][] };
const R: Record<string, RImg> = {
  "dan-pasta": { f: "dan-pasta-r2", asp: 0.3457, cx: 0.479, olhos: [[0.4936, 0.1602, 0.0966, 0.0274], [0.7103, 0.1499, 0.0751, 0.0267]] },       // desconfiado, a pasta
  "dan-papel": { f: "dan-papel-r4", asp: 0.3487, cx: 0.478, olhos: [[0.4504, 0.1988, 0.0971, 0.0288], [0.6818, 0.1996, 0.0785, 0.0281]] },       // lendo o papel (a carta do banco)
  "dan-bracos": { f: "dan-bracos-r2", asp: 0.3236, cx: 0.467, boca: [0.6964, 0.2228, 0.0971], olhos: [[0.5079, 0.1695, 0.1106, 0.0292], [0.7494, 0.1622, 0.0767, 0.0278]] },
  "dan-caneta": { f: "dan-caneta-r4", asp: 0.5861, cx: 0.317, boca: [0.4517, 0.2245, 0.0433], olhos: [[0.3448, 0.173, 0.0611, 0.0291], [0.4771, 0.1596, 0.0407, 0.0291]] },
  "dan-queixo": { f: "dan-queixo-r2", asp: 0.3451, cx: 0.451, boca: [0.6872, 0.2162, 0.0858], olhos: [[0.52, 0.158, 0.068, 0.034], [0.7134, 0.1365, 0.0816, 0.0339]] },
  "dan-sobrancelha": { f: "dan-sobrancelha-r3", asp: 0.3444, cx: 0.47, boca: [0.6753, 0.2059, 0.0817], olhos: [[0.5161, 0.1593, 0.0624, 0.0267], [0.6946, 0.1385, 0.0731, 0.0326]] },
  "dan-sorriso": { f: "dan-sorriso-r3", asp: 0.3236, cx: 0.468, boca: [0.6851, 0.2206, 0.1151], olhos: [[0.4921, 0.1709, 0.1219, 0.0278], [0.7427, 0.1607, 0.0835, 0.0285]] },
  "gene-balcao": { f: "gene-balcao-r2", asp: 0.4234, cx: 0.446, olhos: [[0.4213, 0.1577, 0.0892, 0.0289], [0.6364, 0.1503, 0.0629, 0.0281]] },     // cansado, mãos no balcão
  "gene-chaves": { f: "gene-chaves-r2", asp: 0.3853, cx: 0.429, olhos: [[0.4335, 0.1804, 0.0694, 0.0297], [0.659, 0.1745, 0.052, 0.0297]] },      // as chaves na mão
  "gene-oculos": { f: "gene-oculos-r2", asp: 0.3732, cx: 0.438, boca: [0.5942, 0.2301, 0.0816], olhos: [[0.4117, 0.171, 0.0913, 0.0275], [0.6621, 0.163, 0.0621, 0.0268]] },
  "gene-seco": { f: "gene-seco-r3", asp: 0.4237, cx: 0.446, boca: [0.583, 0.2148, 0.0682], olhos: [[0.4178, 0.1504, 0.0892, 0.0289], [0.6381, 0.143, 0.0559, 0.0281]] },
  "gene-lado": { f: "gene-lado-r3", asp: 0.4234, cx: 0.446, olhos: [[0.39, 0.1645, 0.075, 0.026], [0.595, 0.158, 0.07, 0.026]] },                 // olhando de lado
  "gene-orgulho": { f: "gene-orgulho-r3", asp: 0.3839, cx: 0.43, boca: [0.5829, 0.226, 0.0829], olhos: [[0.4046, 0.1575, 0.0944, 0.0251], [0.6416, 0.1516, 0.0732, 0.0237]] },
};
const PELE: Record<string, string> = { dan: "#fdede0", gene: "#fde9d8" };
const S_POSE: Record<string, string> = { "dan-caneta": "dan-pasta", "dan-queixo": "dan-papel", "dan-sobrancelha": "dan-pasta", "dan-sorriso": "dan-bracos",
  "gene-seco": "gene-balcao", "gene-lado": "gene-balcao", "gene-orgulho": "gene-chaves" };
const sPose = (n: string) => (POSES_P[n] ? n : S_POSE[n] ?? n);
// geometria: pés em Z0, altura em px Z0 (250 px por metro junto da parede). Gene atrás do balcão com as mãos no tampo (no R
// as mãos apoiadas ficam a ≈ 55 % da altura da imagem)
type Geo = { DAN_A: Pessoa; DAN_B: Pessoa; GENE: Pessoa; FAC: Pessoa };
const GEO: Record<Elenco, Geo> = {
  r: { DAN_A: { x: -1000, pe: 352, h: 457, d: 9.9 }, DAN_B: { x: 1250, pe: 352, h: 457, d: 9.9 }, GENE: { x: -1545, pe: TAMPO + 0.45 * 440, h: 440, d: 9.85 },
       FAC: { x: -390, pe: 196, h: 250, d: 9.995 } },
  s: { DAN_A: { x: -1000, pe: 352, h: 480, d: 9.9 }, DAN_B: { x: 1250, pe: 352, h: 480, d: 9.9 }, GENE: { x: -1545, pe: TAMPO + 0.486 * 455, h: 455, d: 9.85 },
       FAC: { x: -390, pe: 196, h: 265, d: 9.995 } },
};
const passoEm = (tr: Passo[], t: number) => { let s = tr[0]; for (const p of tr) if (t >= p[0]) s = p; return s; };
const junta = (a: Partial<LayerA>, b: Partial<LayerA>): Partial<LayerA> => ({ ...a, ...b,
  from: a.from === undefined ? b.from : b.from === undefined ? a.from : Math.max(a.from, b.from),
  to: a.to === undefined ? b.to : b.to === undefined ? a.to : Math.min(a.to, b.to) });
const caixaR = (pose: string, p: Pessoa, vira: boolean) => {
  const r = R[pose], w = p.h * r.asp, eixo = vira ? 1 - r.cx : r.cx;
  return { cx: p.x + (0.5 - eixo) * w, w, r };
};
// o recorte com a boca de quem fala por cima (mesma camada: a boca não treme em relação ao rosto)
const Boneco: React.FC<{ r: RImg; w: number; h: number; quem: string; suor?: [number, number] }> = ({ r, w, h, quem, suor }) => {
  const NOW = useNow(), a = r.boca ? abre(quem, NOW) : 0, lw = 0.0058 * h, pi = r.olhos ? pisca(quem, NOW) : 0;
  let boca: React.ReactNode = null;
  if (r.boca && a > 0.08) {
    const bw = r.boca[2] * w * 1.1, bh = Math.max(lw * 2.2, a * r.boca[2] * w * 0.62);
    boca = (
      <div style={{ position: "absolute", left: r.boca[0] * w - bw / 2, top: r.boca[1] * h - lw, width: bw, height: bh, borderRadius: `${bw / 2}px / ${bh * 0.45}px ${bh * 0.45}px ${bh * 0.6}px ${bh * 0.6}px`,
        background: "#4b1f18", border: `${lw}px solid #2b1912`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "22%", right: "22%", bottom: 0, height: "38%", borderRadius: "50% 50% 0 0", background: "#b4574c" }} />
      </div>
    );
  }
  // pálpebra: desce da sobrancelha até cobrir o olho (meio quadro, dois inteiros, meio), com o traço do olho fechado embaixo
  const palpebras = pi > 0 && r.olhos ? r.olhos.map(([x, y, ow, oh], i) => {
    const L = (x - ow * 0.2) * w, T = (y - oh * 0.15) * h, W = ow * 1.4 * w, H = oh * 1.4 * h * pi;
    return <div key={i} style={{ position: "absolute", left: L, top: T, width: W, height: H, background: PELE[quem.toLowerCase()] ?? "#fdece0",
      borderBottom: `${lw}px solid #2b1912`, borderRadius: `0 0 ${W / 2}px ${W / 2}px / 0 0 ${H * 0.5}px ${H * 0.5}px`, boxSizing: "border-box" }} />;
  }) : null;
  // gota de suor na têmpora do lado de perto: aparece, escorre 2 % da altura e some nos últimos 0,15 s
  let gota: React.ReactNode = null;
  if (suor && r.olhos && NOW >= suor[0] && NOW < suor[1]) {
    const u = (NOW - suor[0]) / (suor[1] - suor[0]), o = r.olhos[0], gw = 0.07 * w, pop = outC(lin(NOW, suor[0], suor[0] + 0.1)), some = 1 - lin(NOW, suor[1] - 0.15, suor[1]);
    gota = (
      <svg viewBox="0 0 20 28" style={{ position: "absolute", left: (o[0] - 0.1) * w, top: (o[1] - 0.06) * h + u * 0.02 * h, width: gw, height: gw * 1.4, opacity: some,
        transform: `scale(${pop})`, overflow: "visible" }}>
        <path d="M10 1 C10 1 19 13 19 18.5 A9 9 0 0 1 1 18.5 C1 13 10 1 10 1 Z" fill="#c4e8f8" stroke="#2b1912" strokeWidth={1.8} />
        <path d="M6 18 Q6 14 8.5 11" stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile("economics/proprio-r/" + r.f + ".png")} style={{ width: w, height: h, display: "block" }} maxRetries={10} />
      {palpebras}
      {boca}
      {gota}
    </div>
  );
};
// as camadas de um personagem: uma por passo (R, troca seca na palavra) ou uma por trecho de mesmo lugar e lado (S)
const gente = (el: Elenco, quem: Quem, tr: Passo[], P: Record<string, Pessoa>, extra: Partial<LayerA> = {}, chao = false): LayerA[] => {
  const out: LayerA[] = [];
  const trechos: { a: number; b?: number; onde: string; vira: boolean; passos: Passo[] }[] = [];
  tr.forEach((s) => {
    const onde = s[2] ?? "A", vira = !!s[3], ult = trechos[trechos.length - 1];
    if (el === "s" && ult && ult.onde === onde && ult.vira === vira) ult.passos.push(s);
    else { if (ult) ult.b = s[0]; trechos.push({ a: s[0], onde, vira, passos: [s] }); }
  });
  trechos.forEach((tc, i) => {
    const p = P[tc.onde], vida = junta({ ...(i > 0 ? { from: tc.a } : {}), ...(tc.b !== undefined ? { to: tc.b } : {}) }, extra);
    if (chao) out.push(sombra(p, vida));
    if (el === "s") {
      const k = p.h / 1000;
      out.push(html(<PalitoT quem={quem} vira={tc.vira} trilha={tc.passos.map((s) => [s[0], sPose(s[1])] as [number, string])} />, p.x, p.pe - 490 * k, 900 * k, 1100 * k, p.d, vida));
    } else {
      const c = caixaR(tc.passos[0][1], p, tc.vira), w = p.h * c.r.asp;
      const suor = tc.passos[0][4];
      out.push(html(<Boneco r={c.r} w={w} h={p.h} quem={quem} suor={suor} />, c.cx, p.pe - p.h / 2, w, p.h, p.d,
        { flip: tc.vira, mv: (x: number) => { const k = respira(x, p.x / 300); return { s: k, dy: -((k - 1) * p.h) / 2 }; }, ...vida }));
    }
  });
  return out;
};

// ---------- a conta em planos curtos (passada 3) ----------
// Cada plano tem um enquadramento q = [alvo, ampliação] e um cartão solto (papel sem alfinete, girado de leve) desenhado
// em px da tela naquele enquadramento: o tamanho dos números sai certo na tela e o cartão fica no mundo (anda com a câmera).
type Q = [V2, number];
const kQ = (q: Q, d: number) => d / (d - zZ(q[1]));
const noQuadro = (q: Q, d: number, sx: number, sy: number): V2 => { const s = F / (d - zZ(q[1])); return [(((sx - 960) / s + q[0][0]) * F) / d, (((sy - 540) / s + q[0][1]) * F) / d]; };
type Cart = { x: number; y: number; w: number; h: number; d: number; k: number; sw: number; sh: number };
const cartao = (q: Q, [sx, sy, sw, sh]: number[], d = 9.6): Cart => { const k = kQ(q, d), [x, y] = noQuadro(q, d, sx + sw / 2, sy + sh / 2); return { x, y, w: sw / k, h: sh / k, d, k, sw, sh }; };
// t0 = quando o cartão entra (junto do 1º dado; sem t0, já está lá quando o plano abre). alturas = [instante, altura em
// px]: o papel desce até a linha seguinte quando ela entra (em 0,22 s), então nunca há papel em branco esperando dado
const Cartao: React.FC<{ c: Cart; rot?: number; t0?: number; alturas?: [number, number][]; children?: React.ReactNode }> = ({ c, rot = 0, t0 = -1, alturas, children }) => {
  const NOW = useNow();
  let h = c.sh;
  if (alturas) { h = alturas[0][1]; for (let i = 1; i < alturas.length; i++) h += (alturas[i][1] - alturas[i - 1][1]) * outC(lin(NOW, alturas[i][0], alturas[i][0] + ENTRA)); }
  return (
    <div style={{ width: c.w, height: c.h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: c.sw, height: c.sh, transform: `scale(${1 / c.k})`, transformOrigin: "0 0" }}>
        <Entra t0={t0} style={{ left: 0, top: 0, width: c.sw, height: c.sh }}>
          <div style={{ position: "relative", width: c.sw, height: c.sh, transform: `rotate(${rot}deg)` }}>
            <Folha w={c.sw} h={h} pino={false}><div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>{children}</div></Folha>
          </div>
        </Entra>
      </div>
    </div>
  );
};
const camada = (c: Cart, node: React.ReactNode): LayerA => html(node, c.x, c.y, c.w, c.h, c.d);
const tx = (fs: number, top: number, extra: React.CSSProperties = {}, cor = TINTA, peso = 800): React.CSSProperties =>
  ({ top, fontFamily: NUM, fontWeight: peso, fontSize: fs, lineHeight: 1, color: cor, letterSpacing: peso === 800 ? -fs * 0.035 : 0, whiteSpace: "nowrap", ...extra });
const OCRE = "#7a5a1e";

// os enquadramentos da conta (alvo Z0 em d = 10, ampliação) e os cartões [x, y, w, h] em px da tela
const QC: Record<string, Q> = {
  A: [[-2120, -30], 1.32],   // a placa FOR SALE de perto, o Dan lendo a folha ao lado, o Gene no balcão
  B1: [[-1303, 27], 2.6],    // o Gene atrás do balcão (o salário é dele), olhando de lado para o cartão
  B1b: [[-755, 100], 2.2],   // o Dan na ponta do balcão com a carta do banco
  B2: [[1920, 199], 1.6],    // a máquina quebrada na ponta da parede e o Gene com as chaves (pés no chão)
  C: [[-960, 120], 1.3],     // o Dan aponta para o Gene e decide; o Gene ouve atrás do balcão (os dois de corpo inteiro)
  D1: [[1562, 142], 1.7],    // o Dan (B) segurando a carta do banco e a folha da conta ao lado
  D2: [[1601, 104], 2.1],    // a mesma folha mais de perto, o Dan na borda
  E: [[1419, 68], 2.7],      // o Dan de perto
};
const CB1 = cartao(QC.B1, [880, 120, 930, 620]), CB1b = cartao(QC.B1b, [860, 330, 980, 200]), CB2 = cartao(QC.B2, [40, 120, 880, 470]),
  CC = cartao(QC.C, [1180, 170, 680, 380]), CD = cartao(QC.D1, [820, 150, 900, 530]), CE = cartao(QC.E, [1000, 160, 860, 550]);
const vira = (t: number) => outC(lin(useNow(), t, t + ENTRA));
const CartaoB1: React.FC = () => (
  <Cartao c={CB1} rot={-1.2} t0={T_EARN2} alturas={[[T_EARN2, 150], [T.PROFIT, 292], [T.PAYCHECK, 620]]}>
    <Entra t0={T_EARN2} style={tx(84, 36, { left: 46 })}>owner's earnings</Entra>
    <Entra t0={T.PROFIT} style={tx(122, 150, { left: 46 })}>= profit</Entra>
    <Entra t0={T.PAYCHECK} style={tx(122, 296, { left: 46 }, OCRE)}>+ the owner's</Entra>
    <Entra t0={T.PAYCHECK} style={tx(122, 436, { left: 104 }, OCRE)}>paycheck</Entra>
  </Cartao>
);
const CartaoB1b: React.FC = () => (
  <Cartao c={CB1b} rot={1} t0={T.LOAN}><Entra t0={T.LOAN} style={tx(120, 40, { left: 44 })}>before the loan</Entra></Cartao>
);
const CartaoB2: React.FC = () => (
  <Cartao c={CB2} rot={-1} t0={T_MAQ}>
    <Entra t0={T_MAQ} style={tx(120, 30, { left: 46 })}>before</Entra>
    <Entra t0={T_MAQ} style={tx(120, 170, { left: 46 })}>the machines</Entra>
    <Entra t0={T_MAQ} style={tx(120, 310, { left: 46 }, OCRE)}>wear out</Entra>
  </Cartao>
);
const CartaoC: React.FC = () => {
  const b = vira(T.BANK);
  return (
    <Cartao c={CC} rot={1.2}>
      <div style={{ position: "absolute", ...tx(150, 26, { left: 40 }) }}>10%</div>
      <div style={{ position: "absolute", ...tx(60, 100, { left: 364 }, TINTA, 600) }}>down</div>
      <div style={{ position: "absolute", left: 40, top: 232, width: 60, height: 64, background: VERDE, outline: `2px solid ${TINTA}` }} />
      {b > 0 ? <div style={{ position: "absolute", left: 100, top: 232, width: 540 * b, height: 64, background: "#d8cbb0", outline: `2px solid ${TINTA}` }} /> : null}
      <div style={{ position: "absolute", ...tx(40, 312, { left: 40 }, TINTA, 600) }}>Dan</div>
      <Entra t0={T.BANK} style={tx(40, 312, { right: 40 }, TINTA, 600)}>the bank lends the rest</Entra>
    </Cartao>
  );
};
const CartaoD: React.FC<{ c: Cart }> = ({ c }) => {
  const r = outC(lin(useNow(), T.MINUS, T.MINUS + 0.35));
  return (
    <Cartao c={c} rot={-0.8} alturas={[[0, 180], [T.N44, 330], [T.MINUS, 362], [T.N33, 530]]}>
      <div style={{ position: "absolute", ...tx(120, 40, { right: 250 }) }}>$77,000</div>
      <div style={{ position: "absolute", ...tx(34, 86, { left: 672 }, CINZA_T, 600) }}>earnings</div>
      <Entra t0={T.N44} style={tx(120, 190, { right: 250 })}>−$44,000</Entra>
      <Entra t0={T.N44} style={tx(34, 236, { left: 672 }, CINZA_T, 600)}>loan, a year</Entra>
      {r > 0 ? <div style={{ position: "absolute", right: 250, top: 345, width: 590 * r, height: 6, background: TINTA }} /> : null}
      <Entra t0={T.N33} dur={0.3} style={tx(120, 370, { right: 250 })}>$33,000</Entra>
      <Entra t0={T.N33} dur={0.3} style={tx(34, 416, { left: 672 }, CINZA_T, 600)}>left</Entra>
    </Cartao>
  );
};
const CartaoE: React.FC = () => (
  <Cartao c={CE} rot={1} alturas={[[0, 170], [T.MONEY, 340], [T.AND_T, 550]]}>
    <div style={{ position: "absolute", ...tx(110, 34, { left: 50 }) }}>$33,000</div>
    <Entra t0={T.MONEY} style={tx(124, 196, { left: 50 })}>Dan's money</Entra>
    <Entra t0={T.AND_T} style={tx(124, 358, { left: 50 }, OCRE)}>+ Dan's time</Entra>
  </Cartao>
);
const CINZA_T = "#5a554b";

// ---------- a fachada ----------
const PANE = { x: (395 - 768) * KP, y: (517.5 - 512) * KP, w: 640, h: 360, d: 9.985 };
const PANE_W = mundo(PANE.x, PANE.y, PANE.d);
const camFAC: Key[] = [K(0, [-410, 0], zZ(1.5), "l"), K(1.0, [-470, 6], zZ(1.65)), K(1.15, [-470, 6], zZ(1.65), "l"),
  ...mergulho(1.15, T1, [-470, 6], zZ(1.65), PANE_W, PANE.d, PANE.h).slice(1)];
const PlacaVitrine: React.FC = () => (
  <div style={{ width: 79, height: 116, background: "#f1ead9", position: "relative", fontFamily: SERIFA, color: TINTA, textAlign: "center" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 16, fontWeight: 600, fontSize: 12.5, letterSpacing: 1.2 }}>FOR SALE</div>
    <div style={{ position: "absolute", left: 10, right: 10, top: 36, height: 1, background: TINTA }} />
    {[46, 54, 72, 80, 96].map((y, i) => <div key={y} style={{ position: "absolute", left: 12, width: [50, 40, 54, 36, 46][i], top: y, height: 3, background: "rgba(36,34,31,.3)" }} />)}
  </div>
);

// ---------- cartões: elementos que entram e janelas congeladas ----------
// caixa = [x, y, w, h] em px do quadro final
type Caixa = [number, number, number, number];
const uniao = (cs: Caixa[]): Caixa => { const x0 = Math.min(...cs.map((c) => c[0])), y0 = Math.min(...cs.map((c) => c[1])), x1 = Math.max(...cs.map((c) => c[0] + c[2])), y1 = Math.max(...cs.map((c) => c[1] + c[3]));
  return [x0, y0, x1 - x0, y1 - y0]; };
const local = (cam: Key[], t: number, p: { x: number; y: number; w: number; h: number }, c: number[]): Caixa => {
  const [x, y] = naTela(cam, t, D_PAPEL, p.x - p.w / 2 + c[0], p.y - p.h / 2 + c[1]), s = escala(cam, t, D_PAPEL);
  return [x, y, c[2] * s, c[3] * s];
};
// caixa dentro de um cartão solto (c em px da tela do enquadramento do cartão)
const localC = (cam: Key[], t: number, k: Cart, c: number[]): Caixa => {
  const [x, y] = naTela(cam, t, k.d, k.x - k.w / 2 + c[0] / k.k, k.y - k.h / 2 + c[1] / k.k), s = escala(cam, t, k.d);
  return [x, y, (c[2] / k.k) * s, (c[3] / k.k) * s];
};
const visivel = (c: Caixa) => c[0] + c[2] > 0 && c[0] < 1920 && c[1] + c[3] > 0 && c[1] < 1080;
const naCena = (cs: Caixa[]) => cs.filter(visivel);
// caixa do glifo de um texto de corpo fs no topo top (entrelinha 1): ≈ 82 % do corpo, a partir de 10 % dele
const gl = (left: number, top: number, w: number, fs: number, lin2 = 0) => [left, top + 0.1 * fs, w, 0.82 * fs + lin2];
type Tipo = "numero" | "rotulo" | "virada";
// um elemento: entra em a, assenta em b; a janela do cartão vai até b + 0,8 s (b + 1,5 s na frase-virada). Elementos do mesmo
// plano da conta formam uma janela só (câmera e pose paradas do 1º ao último)
type Elem = { id: string; tipo: Tipo; a: number; b: number; caixa: (t: number) => Caixa; folha: (t: number) => Caixa; cam: Key[]; hold?: number; plano?: string; gente?: (t: number) => Caixa[] };
export type JanelaNum = { id: string; plano: string; tipo: Tipo; t0: number; t1: number; entra: number; assenta: number; caixa: Caixa; gente: Caixa[]; folha: Caixa; cam?: Key[] };
const janelas = (E: Elem[], corte: number[]): [number, number][] => {
  const iv = E.map((e) => ({ a: e.a, b: Math.min(e.b + (e.hold ?? (e.tipo === "virada" ? VIRADA : SEGURA)), corte.find((c) => c > e.a + 1e-6) ?? 1e9), p: e.plano }))
    .sort((p, q) => p.a - q.a);
  const out: { a: number; b: number; p?: string }[] = [];
  for (const x of iv) {
    const u = out[out.length - 1];
    if (u && ((x.p && x.p === u.p) || (!x.p && !u.p && x.a <= u.b + 0.5))) u.b = Math.max(u.b, x.b);
    else out.push({ ...x });
  }
  return out.map((x) => [x.a, x.b] as [number, number]);
};

// ---------- a montagem de um elenco: os planos, as etiquetas e as janelas dos cartões ----------
type Ator = { quem: Quem; tr: Passo[]; P: Record<string, Pessoa>; chao?: boolean };
const monta = (el: Elenco) => {
  const G = GEO[el], DANS: Record<string, Pessoa> = { A: G.DAN_A, B: G.DAN_B }, GENES = { A: G.GENE };
  // trilhas da loja: troca seca na palavra, ao menos uma por frase de quem fala, e quem ouve reage; nunca dentro de uma
  // janela de cartão nem nos 0,5 s antes dela. Sem 4º campo o boneco olha para a direita; com `true`, para a esquerda
  const TR: Record<string, Passo[]> = {
    // Dan na ponta do balcão (A): desconfiado, a pasta debaixo do braço, olhando o Gene; a caneta no ≈ 4 («So it pays»);
    // a mão no queixo só em «The stock market» (2,4 s, a única do filme); sobrancelha levantada para o Gene («wrong with
    // it?»); braços cruzados ouvindo; meio sorriso de canto quando o Gene diz que vai se aposentar; olhando a folha
    // («buyers won't pay»); fora de quadro vai para junto do contrato (B), lendo a folha; braços cruzados em «Dan's
    // life»; a sobrancelha em «a debt»
    dan1: [[0, "dan-pasta", "A", true], [T.DAN, "dan-caneta"], [T.STOCK, "dan-queixo"], [T.WRONG, "dan-sobrancelha", "A", true],
      [T.WRONG2, "dan-bracos", "A", true], [T.RETIRING_FIM, "dan-sorriso", "A", true], [T.WONT, "dan-papel"], [24.95, "dan-papel", "B", true],
      [T.DANS, "dan-bracos", "B", true], [T.DEBT, "dan-sobrancelha", "B", true]],
    // Gene: cansado, mãos no balcão; as chaves na mão («And the median store»); seco, ofendido («Nothing's wrong with it»);
    // tira os óculos («I'm retiring»); olha de lado para o anúncio quando o Max diz «But a price»
    gene1: [[0, "gene-balcao"], [T.AND1, "gene-chaves"], [T.GENE, "gene-seco"], [T.IM, "gene-oculos"], [T.BUT, "gene-lado"]],
    // «Six days a week. Nineteen years.»: orgulho cansado, de perto
    gene2: [[0, "gene-orgulho"]],
    dan2: [[0, "dan-bracos", "A", true]],
    fac: [[0, "gene-chaves", "A", true]],                 // na vitrine, ao lado da placa, olhando para ela
  };
  const um = (p: Pessoa) => ({ A: p });
  // a conta: quem está em cada plano (pose fixa no plano; só o E troca, antes do 1º elemento)
  const ATORES: Record<string, Ator[]> = {
    A: [{ quem: "dan", tr: [[0, "dan-papel", "A", true]], P: um({ x: -1840, pe: 356, h: G.DAN_A.h, d: 9.7 }), chao: true },
      { quem: "gene", tr: [[0, "gene-lado"]], P: GENES }],
    B1: [{ quem: "gene", tr: [[0, "gene-lado", "A", true], [T_NUMBER, "gene-seco"]], P: GENES }],
    B1b: [{ quem: "dan", tr: [[0, "dan-papel"]], P: um(G.DAN_A) }],
    B2: [{ quem: "gene", tr: [[0, "gene-chaves", "A", true]], P: um({ x: 2250, pe: 362, h: G.GENE.h, d: 9.75 }), chao: true }],
    C: [{ quem: "dan", tr: [[0, "dan-caneta", "A", true]], P: um(G.DAN_A), chao: true }, { quem: "gene", tr: [[0, "gene-seco"]], P: GENES }],
    D1: [{ quem: "dan", tr: [[0, "dan-papel"]], P: um(G.DAN_B), chao: true }],
    D2: [{ quem: "dan", tr: [[0, "dan-papel"]], P: um(G.DAN_B) }],
    E: [{ quem: "dan", tr: [[0, "dan-bracos"], [T_DOIS, "dan-sobrancelha", "A", false, [T_TIME, T_TIME + 1.37]]], P: um(G.DAN_B) }],
  };
  // câmeras da conta: paradas, menos o D1 e o E, que chegam mais perto antes do 1º elemento
  const fixa = (a: number, b: number, q: Q): Key[] => [Kq(a, q, "l"), Kq(b, q, "l")];
  const CAM: Record<string, Key[]> = {
    A: fixa(C.A, C.B1, QC.A), B1: [Kq(C.B1, QC.B1, "l", 0.94), Kq(37.94, QC.B1, "o"), Kq(41.75, QC.B1, "l"), Kq(C.B1b, QC.B1, "io", 1.06)], B1b: fixa(C.B1b, C.B2, QC.B1b), B2: fixa(C.B2, C.C, QC.B2), C: fixa(C.C, C.D1, QC.C),
    D1: [Kq(C.D1, QC.D1, "l", 1.5 / 1.7), Kq(49.4, QC.D1, "o"), Kq(C.D2, QC.D1, "l")], D2: fixa(C.D2, C.E, QC.D2),
    E: [Kq(C.E, QC.E, "l", 2.35 / 2.7), Kq(56.8, QC.E, "o"), Kq(T3, QC.E, "l")],
  };
  const PLANOS: [string, number, number][] = [["A", C.A, C.B1], ["B1", C.B1, C.B1b], ["B1b", C.B1b, C.B2], ["B2", C.B2, C.C], ["C", C.C, C.D1], ["D1", C.D1, C.D2], ["D2", C.D2, C.E], ["E", C.E, T3]];
  let sA: Shot, sINT1: Shot;                        // o portal pede o plano seguinte por função
  // o mundo da loja sem gente: fase 1 = antes do mergulho (o portal na 1ª linha; tudo some quando a folha cobre o quadro)
  const mundo = (fase: 1 | 2): Layer[] => {
    const imgs = (fase === 1 ? { to: SOME1 } : {}) as Partial<LayerA>;
    return [
      img("fachada-ceu.jpg", -1540, -330, 1100, 13, ASP.ceu, imgs),
      img("sala-lav.png", 0, 0, 1400, 10, ASP.pano, imgs),
      img("sala-lav.png", -1400 * ASP.pano, 0, 1400, 10, ASP.pano, { flip: true, ...imgs }),
      html(<Tambores />, 0, 0, 3700 * KP, 1400, 9.999, imgs),
      luzINT(imgs),
      img("sala-chao.png", 0, (949.5 - 512) * KP, 149 * KP, 8.5, ASP.chao, imgs),
      img("sala-chao.png", -149 * KP * ASP.chao, (949.5 - 512) * KP, 149 * KP, 8.5, ASP.chao, { flip: true, ...imgs }),
      img("ilha.png", -700, 400, 244, 8.7, ASP.ilha, { base: true, ...imgs }),
      img("balcao.png", BALCAO.x, BALCAO.pe, BALCAO.h, BALCAO.d, ASP.balcao, { base: true, ...imgs }),
      html(<Anuncio t287={T.N287} t77={T.N77} tFonte={T.FONTE} tOpiniao={T.OPINION} tAnel={T.N77B} tLucro={T.ISNT} />, POS.anuncio.x, POS.anuncio.y, ANUNCIO.w, ANUNCIO.h, D_PAPEL),
      ...(fase === 1 ? [
        html(<Grafico tA={T.ABOUT} tB={T.MORE} tPaga={T.PAGA} />, POS.graf.x, POS.graf.y, GRAF.w, GRAF.h, D_PAPEL),
        html(<LinhasLease tN={T.N14} tLinha={T.LINE} portal={<Janela S={() => sA} tCam={T2} w={LINHAS.portal[2]} h={LINHAS.portal[3]} aparece={[T.HOME_FIM - 0.1, T.HOME_FIM]} />} />,
          POS.linhas.x, POS.linhas.y, LINHAS.w, LINHAS.h, D_PAPEL),
      ] : []),
    ];
  };
  const CARTOES: Record<string, LayerA[]> = {
    A: [], B1: [camada(CB1, <CartaoB1 />)], B1b: [camada(CB1b, <CartaoB1b />)], B2: [camada(CB2, <CartaoB2 />)], C: [camada(CC, <CartaoC />)],
    D1: [camada(CD, <CartaoD c={CD} />)], D2: [camada(CD, <CartaoD c={CD} />)], E: [camada(CE, <CartaoE />)],
  };
  const gentes = (atores: Ator[]) => atores.flatMap((a) => gente(el, a.quem, a.tr, a.P, {}, !!a.chao));
  const sCONTA: Shot[] = PLANOS.map(([id, a, b]) => ({ a, b, cam: CAM[id], focus: 10, layers: [...mundo(2), ...CARTOES[id], ...gentes(ATORES[id])] }));
  sA = sCONTA[0];
  sINT1 = { a: T1, b: T2, cam: camINT1, focus: 10, layers: [...mundo(1), ...gente(el, "gene", TR.gene1, GENES, { to: SOME1 }), ...gente(el, "dan", TR.dan1, DANS, { to: SOME1 }, true)] };
  const sINT2: Shot = { a: T3, b: FIM, cam: camINT2, focus: 10, layers: [...mundo(2), ...gente(el, "gene", TR.gene2, GENES), ...gente(el, "dan", TR.dan2, DANS, {}, true)] };
  const sFAC: Shot = { a: 0, b: T1, cam: camFAC, focus: 10, hits: [T.FOR], layers: [
    img("fachada-ceu.jpg", 0, 0, 1400, 14, 1.5, { cover: 1.5 }),
    img("fachada-loja.png", 0, 0, 1400, 10, 1.5),
    img("fachada-chao.png", 0, (896 - 512) * KP, 256 * KP, 7, 1536 / 256, { to: quando(camFAC, 4, 0) }),
    html(<PlacaVitrine />, (381 - 768) * KP, (512.5 - 512) * KP, 79, 116, 9.99),
    ...gente(el, "gene", TR.fac, { A: G.FAC }),
    html(<div style={{ width: 640, height: 400, background: "linear-gradient(115deg, rgba(210,225,230,.10) 0%, rgba(210,225,230,.03) 45%, rgba(210,225,230,.12) 60%, rgba(210,225,230,.02) 100%)" }} />, 440, 30, 640, 400, 9.99),
    html(<Janela S={() => sINT1} tCam={T1} w={PANE.w} h={PANE.h} aparece={[1.0, 1.3]} />, PANE.x, PANE.y, PANE.w, PANE.h, PANE.d),
  ] };
  const SHOTS: Shot[] = [sFAC, sINT1, ...sCONTA, sINT2];
  // quem está em cada plano (para as caixas da conferência)
  const ELENCO: { a: number; b: number; cam: Key[]; atores: Ator[] }[] = [
    { a: 0, b: T1, cam: camFAC, atores: [{ quem: "gene", tr: TR.fac, P: { A: G.FAC } }] },
    { a: T1, b: T2, cam: camINT1, atores: [{ quem: "dan", tr: TR.dan1, P: DANS }, { quem: "gene", tr: TR.gene1, P: GENES }] },
    ...PLANOS.map(([id, a, b]) => ({ a, b, cam: CAM[id], atores: ATORES[id] })),
    { a: T3, b: FIM + 1, cam: camINT2, atores: [{ quem: "dan", tr: TR.dan2, P: DANS }, { quem: "gene", tr: TR.gene2, P: GENES }] },
  ];

  // as etiquetas de quem fala (px de tela) acompanham o alto da cabeça
  const topo = (p: Pessoa) => p.pe - p.h * (el === "s" ? PALITO_TOPO / 1000 : 1);
  const cabeca = (p: Pessoa, t: number): [number, number] => { const [x, y] = naTela(camINT1, t, p.d, p.x, topo(p)); return [x - 80, y - 58]; };
  const ETIQUETAS = [
    { nome: "DAN", papel: "buyer", x: 0, y: 0, de: 11.1, ate: 15.7, onde: (t: number) => cabeca(DANS[passoEm(TR.dan1, t)[2] ?? "A"], t) },
    { nome: "GENE", papel: "seller, 19 years", x: 0, y: 0, de: T.GENE + 0.05, ate: 18.7, onde: (t: number) => cabeca(G.GENE, t) },
  ];

  // a caixa de cada personagem na tela: o recorte inteiro (R) ou a extensão do esqueleto (S)
  const caixaGente = (cam: Key[], t: number, P: Record<string, Pessoa>, tr: Passo[]): Caixa => {
    const s = passoEm(tr, t), p = P[s[2] ?? "A"], vira = !!s[3];
    let e: number[];
    if (el === "r") { const c = caixaR(s[1], p, vira); e = [c.cx - c.w / 2 - p.x, -p.h, c.cx + c.w / 2 - p.x, 0]; }
    else { const k = p.h / 1000, x = extensao(POSES_P[sPose(s[1])]).map((v) => v * k); e = vira ? [-x[2], x[1], -x[0], x[3]] : x; }
    const a = naTela(cam, t, p.d, p.x + e[0], p.pe + e[1]), b = naTela(cam, t, p.d, p.x + e[2], p.pe + e[3]);
    return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  };
  const planoEm = (t: number) => ELENCO.find((x) => t >= x.a && t < x.b)!;
  const genteEm = (t: number) => { const pl = planoEm(t); return naCena(pl.atores.map((a) => caixaGente(pl.cam, t, a.P, a.tr))); };
  const fA = (cam: Key[]) => (t: number) => local(cam, t, POS.anuncio, [0, 0, ANUNCIO.w, ANUNCIO.h]);
  const fG = (t: number) => local(camINT1, t, POS.graf, [0, 0, GRAF.w, GRAF.h]);
  const fL = (t: number) => local(camINT1, t, POS.linhas, [0, 0, 520, LINHAS.h]);
  const e = (id: string, tipo: Tipo, a: number, b: number, caixa: (t: number) => Caixa, folha: (t: number) => Caixa, cam: Key[], plano?: string): Elem => ({ id, tipo, a, b, caixa, folha, cam, plano });
  const lA = (cam: Key[], c: number[]) => (t: number) => local(cam, t, POS.anuncio, c);
  const lG = (...cs: number[][]) => (t: number) => uniao(cs.map((c) => local(camINT1, t, POS.graf, c)));
  const lK = (pl: string, k: Cart, ...cs: number[][]) => (t: number) => uniao(cs.map((c) => localC(CAM[pl], t, k, c)));
  const fK = (pl: string, k: Cart) => (t: number) => localC(CAM[pl], t, k, [0, 0, k.sw, k.sh]);
  const ELEM: Elem[] = [
    e("287k", "numero", T.N287, T.N287 + ENTRA, lA(camINT1, ANUNCIO.n287), fA(camINT1), camINT1),
    e("fonte", "rotulo", T.FONTE, T.FONTE + 0.35, lA(camINT1, [20, 446, 460, 50]), fA(camINT1), camINT1),
    e("77k-ano", "numero", T.N77, T.N77 + ENTRA, lA(camINT1, ANUNCIO.n77), fA(camINT1), camINT1),
    e("4-anos", "numero", T.ABOUT, T.ABOUT + 0.12 + ENTRA, lG(GRAF.nA, [120, GRAF.base - 4 * GRAF.u, 170, 4 * GRAF.u]), fG, camINT1),
    e("20-anos", "numero", T.MORE, T.MORE + 0.35, lG(GRAF.nB, [520, GRAF.base - 20 * GRAF.u, 170, 20 * GRAF.u]), fG, camINT1),
    e("sp500", "rotulo", T.MORE + 0.12, T.MORE + 0.12 + ENTRA, lG([702, GRAF.base - 112, 196, 112]), fG, camINT1),
    e("an-opinion", "virada", T.OPINION, T.OPINION + 0.3, lA(camINT1, ANUNCIO.opiniao), fA(camINT1), camINT1),
    e("what-buyers-pay", "rotulo", T.PAGA, T.PAGA + 0.3, lG([GRAF.rot[0], GRAF.rot[1], 340, 32], [120, GRAF.base + 44, 170, 10]), fG, camINT1),
    e("linhas-1-4", "numero", T.N14, T.N14 + 0.3 + ENTRA, (t) => local(camINT1, t, POS.linhas, LINHAS.num), fL, camINT1),
    e("fio-da-linha", "rotulo", T.LINE, T.LINE + 0.45, (t) => local(camINT1, t, POS.linhas, [104, 400, 466, 100]), fL, camINT1),
    // a conta
    e("77k-anel", "numero", T.N77B, T.N77B + 0.35, lA(CAM.A, ANUNCIO.anel), fA(CAM.A), CAM.A, "A"),
    e("not-profit", "numero", T.ISNT, T.ISNT + 0.25, lA(CAM.A, ANUNCIO.lucro), fA(CAM.A), CAM.A, "A"),
    e("owners-earnings", "rotulo", T_EARN2, T_EARN2 + ENTRA, lK("B1", CB1, gl(46, 36, 740, 84)), fK("B1", CB1), CAM.B1, "B1"),
    e("profit", "virada", T.PROFIT, T.PROFIT + ENTRA, lK("B1", CB1, gl(46, 150, 430, 122)), fK("B1", CB1), CAM.B1, "B1"),
    e("owners-paycheck", "virada", T.PAYCHECK, T.PAYCHECK + ENTRA, lK("B1", CB1, gl(46, 296, 790, 122, 140)), fK("B1", CB1), CAM.B1, "B1"),
    e("before-the-loan", "numero", T.LOAN, T.LOAN + ENTRA, lK("B1b", CB1b, gl(44, 40, 865, 120)), fK("B1b", CB1b), CAM.B1b, "B1b"),
    e("before-the-machines", "numero", T_MAQ, T_MAQ + ENTRA, lK("B2", CB2, gl(46, 30, 780, 120, 280)), fK("B2", CB2), CAM.B2, "B2"),
    e("10pct", "numero", C.C, C.C, lK("C", CC, gl(40, 26, 300, 150)), fK("C", CC), CAM.C, "C"),
    e("bank-lends", "rotulo", T.BANK, T.BANK + ENTRA, lK("C", CC, [100, 232, 540, 64], [196, 312, 444, 44]), fK("C", CC), CAM.C, "C"),
    e("44k", "numero", T.N44, T.N44 + ENTRA, lK("D1", CD, gl(53, 190, 597, 120)), fK("D1", CD), CAM.D1, "D1"),
    e("regua", "rotulo", T.MINUS, T.MINUS + 0.35, lK("D2", CD, [60, 343, 590, 10]), fK("D2", CD), CAM.D2, "D2"),
    e("33k", "numero", T.N33, T.N33 + 0.3, lK("D2", CD, gl(140, 370, 510, 120)), fK("D2", CD), CAM.D2, "D2"),
    e("dans-money", "virada", T.MONEY, T.MONEY + ENTRA, lK("E", CE, gl(50, 196, 760, 124)), fK("E", CE), CAM.E, "E"),
    e("dans-time", "virada", T.AND_T, T.AND_T + ENTRA, lK("E", CE, gl(50, 358, 730, 124)), fK("E", CE), CAM.E, "E"),
  ];
  const JN = janelas(ELEM, [...CORTES, FIM].filter((c) => c >= T2 - 1e-6));
  if (el === "r") JAN = JN;
  const NUMEROS: JanelaNum[] = ELEM.map((x) => {
    const [t0, t1] = (JN.find(([a, b]) => x.a >= a - 1e-6 && x.a < b - 1e-6) ?? JN.find(([a, b]) => x.a >= a - 1e-6 && x.a <= b))!, r = (c: Caixa) => c.map((v) => Math.round(v)) as Caixa;
    return { id: x.id, plano: x.plano ?? "loja", tipo: x.tipo, t0: +t0.toFixed(3), t1: +t1.toFixed(3), entra: +x.a.toFixed(3), assenta: +x.b.toFixed(3), caixa: r(x.caixa(t0)), gente: genteEm(t0).map(r), folha: r(x.folha(t0)), cam: x.cam };
  });
  // para a conferência: a caixa de quem está no quadro no instante t (null se não está) e a pose que se vê
  const caixaDe = (quem: Quem, t: number): Caixa | null => {
    const pl = planoEm(t), a = pl.atores.find((x) => x.quem === quem);
    if (!a) return null;
    const c = caixaGente(pl.cam, t, a.P, a.tr);
    return visivel(c) ? c : null;
  };
  const poseDe = (quem: Quem, t: number): string | null => { const a = planoEm(t).atores.find((x) => x.quem === quem); return a && caixaDe(quem, t) ? passoEm(a.tr, t)[1] : null; };
  const camDe = (t: number) => planoEm(t).cam;
  const TROCAS = [...Object.values(TR).flatMap((tr) => tr.slice(1).map((s) => s[0])), ...Object.values(ATORES).flatMap((as) => as.flatMap((a) => a.tr.slice(1).map((s) => s[0])))];
  return { SHOTS, ETIQUETAS, NUMEROS, JANELAS: JN, TROCAS, TR, caixaDe, poseDe, camDe };
};
export const MONTAGEM: Record<Elenco, ReturnType<typeof monta>> = { s: monta("s"), r: monta("r") };
