// Amostra «bonecos com estilo próprio» do «The Economics Of» (12/12/2026, ≈ 62 s, 1920×1080, 30 qps), 3ª rodada da abertura
// da lavanderia. Pedido: videos/economics-of-lavanderia/pedidos/amostra-estilo-proprio.md (worktree the-economics-of-camadas).
// O Lucas viu a A («bonecos adultos») e a B («mesa e documentos») e respondeu (11/12 14h02): «Bonecos não tão adultos, com
// algum estilo próprio, tvz stick figures ou ricks clips estilo». Tudo da versão A fica (mundo, papéis, números, câmera,
// legenda, som, a regra 1 do número); muda só o elenco, em dois estilos candidatos, escolhidos pela prop `elenco`:
//   r  o traço do filme das tulipas deste canal (cabeça redonda grande, olho de ponto, contorno grosso, mão de luva), em
//      imagens recortadas (public/economics/proprio-r/), uma pose por imagem, troca por fusão curta
//   s  boneco-palito com estilo próprio, desenhado por código (Palito, em pecas-proprio.tsx): as poses se interpolam
// Percurso de câmera da A (sem corte seco):
//   FAC  fachada à noite, «FOR SALE» no papel lá dentro (soco no «for») → mergulho pela vitrine
//   INT1 a parede da loja (panorama): o anúncio ($287,000 · $77,000 a year, fonte BizBuySell) → Dan e o gráfico
//        (≈ 4 years · 20+ years) → Gene atrás do balcão («I'm retiring») → o anúncio («opinion») → o 4 do gráfico
//        («what buyers pay») → a folha das quatro linhas e o contrato fechado («a single line in the lease») → o contrato
//        e o Dan («Dan's life») → mergulho na 1ª linha
//   CONTA dentro da 1ª linha: a folha de contas em pé sobre o balcão, a sala atrás em paralaxe; um pouso por bloco:
//        $77,000 (a tira se parte em profit | the owner's paycheck) → 10% down (Dan na ponta do balcão) → a fatia de
//        44 mil sai da tira para «the bank» → $33,000 (o que sobra desce) → a tira se parte em Dan's money | Dan's time
//   INT2 a câmera sai da 1ª linha (que agora guarda a conta) e pousa no Gene com as chaves («Nineteen years»)
// Tempos: todos tirados das palavras da voz (bloco <palavras>, gerado de voz/amostra-v2/palavras.json).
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
  ["I'm", 17.710, 17.854, "GENE"], ["retiring.", 17.912, 18.595, "GENE"], ["Maybe.", 18.710, 19.189, "MAX"], ["But", 19.370, 19.445, "MAX"], ["a", 19.480, 19.520, "MAX"], ["price", 19.550, 19.805, "MAX"],
  ["is", 19.840, 19.910, "MAX"], ["an", 19.945, 20.003, "MAX"], ["opinion.", 20.038, 20.460, "MAX"], ["All", 20.720, 20.877, "MAX"], ["over", 20.924, 21.051, "MAX"], ["the", 21.086, 21.156, "MAX"],
  ["country,", 21.191, 21.539, "MAX"], ["buyers", 21.585, 21.969, "MAX"], ["won't", 22.003, 22.189, "MAX"], ["pay", 22.224, 22.352, "MAX"], ["much", 22.410, 22.572, "MAX"], ["more", 22.630, 22.781, "MAX"],
  ["than", 22.805, 22.921, "MAX"], ["four", 22.990, 23.211, "MAX"], ["years", 23.292, 23.606, "MAX"], ["of", 23.698, 23.791, "MAX"], ["what", 23.838, 23.977, "MAX"], ["stores", 24.024, 24.267, "MAX"],
  ["like", 24.302, 24.442, "MAX"], ["this", 24.476, 24.604, "MAX"], ["earn.", 24.662, 24.964, "MAX"], ["They", 25.130, 25.236, "MAX"], ["see", 25.306, 25.422, "MAX"], ["four", 25.480, 25.643, "MAX"],
  ["things", 25.689, 25.921, "MAX"], ["the", 25.956, 26.026, "MAX"], ["listing", 26.061, 26.293, "MAX"], ["doesn't", 26.328, 26.572, "MAX"], ["show.", 26.606, 27.001, "MAX"], ["The", 27.270, 27.336, "MAX"],
  ["last", 27.394, 27.626, "MAX"], ["one", 27.695, 27.812, "MAX"], ["is", 27.847, 27.916, "MAX"], ["a", 27.963, 28.003, "MAX"], ["single", 28.079, 28.404, "MAX"], ["line", 28.439, 28.671, "MAX"],
  ["in", 28.694, 28.741, "MAX"], ["the", 28.775, 28.845, "MAX"], ["lease.", 28.880, 29.170, "MAX"], ["It", 29.460, 29.542, "MAX"], ["decides", 29.577, 29.913, "MAX"], ["whether", 29.936, 30.169, "MAX"],
  ["this", 30.215, 30.343, "MAX"], ["is", 30.389, 30.459, "MAX"], ["the", 30.517, 30.587, "MAX"], ["best", 30.645, 30.842, "MAX"], ["deal", 30.890, 31.063, "MAX"], ["of", 31.097, 31.144, "MAX"],
  ["Dan's", 31.179, 31.423, "MAX"], ["life,", 31.469, 31.771, "MAX"], ["or", 31.980, 32.066, "MAX"], ["a", 32.112, 32.152, "MAX"], ["debt", 32.193, 32.356, "MAX"], ["that", 32.391, 32.518, "MAX"],
  ["follows", 32.565, 32.809, "MAX"], ["him", 32.843, 32.925, "MAX"], ["home.", 32.971, 33.225, "MAX"], ["One.", 34.150, 34.649, "MAX"], ["The", 34.840, 34.909, "MAX"], ["seventy-seven", 34.955, 35.571, "MAX"],
  ["thousand", 35.617, 36.000, "MAX"], ["isn't", 36.058, 36.279, "MAX"], ["profit.", 36.314, 36.690, "MAX"], ["Brokers", 36.950, 37.247, "MAX"], ["call", 37.293, 37.456, "MAX"], ["it", 37.514, 37.595, "MAX"],
  ["owner's", 37.665, 37.978, "MAX"], ["earnings:", 38.013, 38.430, "MAX"], ["the", 38.690, 38.757, "MAX"], ["profit", 38.815, 39.233, "MAX"], ["and", 39.300, 39.407, "MAX"], ["the", 39.442, 39.511, "MAX"],
  ["owner's", 39.569, 39.837, "MAX"], ["own", 39.895, 39.999, "MAX"], ["paycheck,", 40.057, 40.510, "MAX"], ["counted", 40.812, 41.125, "MAX"], ["as", 41.160, 41.230, "MAX"], ["one", 41.299, 41.439, "MAX"],
  ["number.", 41.474, 41.799, "MAX"], ["It's", 42.010, 42.159, "MAX"], ["counted", 42.217, 42.519, "MAX"], ["before", 42.566, 42.810, "MAX"], ["the", 42.844, 42.914, "MAX"], ["loan.", 42.961, 43.332, "MAX"],
  ["And", 43.540, 43.646, "MAX"], ["before", 43.693, 43.925, "MAX"], ["the", 43.960, 44.030, "MAX"], ["machines", 44.064, 44.366, "MAX"], ["wear", 44.401, 44.540, "MAX"], ["out.", 44.587, 44.780, "MAX"],
  ["I", 44.900, 44.941, "DAN"], ["put", 45.060, 45.220, "DAN"], ["ten", 45.266, 45.429, "DAN"], ["percent", 45.487, 45.800, "DAN"], ["down.", 45.847, 46.218, "DAN"], ["The", 46.400, 46.470, "DAN"],
  ["bank", 46.528, 46.749, "DAN"], ["lends", 46.818, 47.039, "DAN"], ["the", 47.074, 47.143, "DAN"], ["rest.", 47.201, 47.520, "DAN"], ["At", 47.640, 47.744, "MAX"], ["today's", 47.779, 48.081, "MAX"],
  ["rates,", 48.150, 48.418, "MAX"], ["the", 48.490, 48.545, "MAX"], ["payments", 48.592, 48.917, "MAX"], ["take", 48.963, 49.126, "MAX"], ["about", 49.161, 49.335, "MAX"], ["forty-four", 49.393, 49.811, "MAX"],
  ["thousand", 49.846, 50.124, "MAX"], ["dollars", 50.159, 50.438, "MAX"], ["a", 50.472, 50.512, "MAX"], ["year.", 50.554, 50.856, "MAX"], ["Seventy-seven,", 51.134, 51.924, "MAX"], ["minus", 52.017, 52.295, "MAX"],
  ["forty-four.", 52.342, 52.887, "MAX"], ["Thirty-three", 53.100, 53.467, "MAX"], ["thousand.", 53.501, 53.954, "MAX"], ["And", 54.170, 54.242, "MAX"], ["that", 54.277, 54.393, "MAX"], ["thirty-three", 54.430, 54.915, "MAX"],
  ["has", 54.962, 55.089, "MAX"], ["to", 55.136, 55.194, "MAX"], ["pay", 55.240, 55.368, "MAX"], ["for", 55.414, 55.507, "MAX"], ["two", 55.542, 55.681, "MAX"], ["things", 55.751, 55.983, "MAX"],
  ["at", 56.018, 56.088, "MAX"], ["once:", 56.146, 56.529, "MAX"], ["Dan's", 56.744, 57.081, "MAX"], ["money,", 57.116, 57.475, "MAX"], ["and", 57.560, 57.661, "MAX"], ["Dan's", 57.719, 57.975, "MAX"],
  ["time.", 58.021, 58.380, "MAX"], ["Six", 58.490, 58.812, "GENE"], ["days", 58.910, 59.183, "GENE"], ["a", 59.230, 59.270, "GENE"], ["week.", 59.323, 59.610, "GENE"], ["Nineteen", 59.910, 60.514, "GENE"],
  ["years.", 60.583, 61.185, "GENE"],
];
// </palavras>
export const WS: Wd[] = PAL.map(([text, start, end, quem]) => ({ text, start, end, quem }));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;
export const FIM = WS[WS.length - 1].end + 0.8;

export const T = {
  FOR: fw("for"), N287: fw("two"), FONTE: fw("That's"), N77: fw("seventy-seven"), DAN: fw("So"), ABOUT: fw("about"), MORE: fw("more"),
  GENE: fw("Nothing's"), IM: fw("I'm"), OPINION: fw("opinion"), PAGA: fw("four", 2), N14: fw("four", 3), LINE: fw("line"),
  ONE: fw("one", 3), N77B: fw("seventy-seven", 2), ISNT: fw("isn't"), EARN: fw("owner's"), PROFIT: fw("profit", 2), PAYCHECK: fw("owner's", 2),
  LOAN: fw("before"), MACH: fw("before", 2), TEN: fw("ten"), RESTO: acha("rest.").end, N44: fw("forty-four"), MINUS: fw("minus"),
  N33: fw("thirty-three"), N33B: fw("thirty-three", 2), BANK: fw("bank"), MONEY: fw("Dan's", 2), TIME: fw("Dan's", 3), SIX: fw("Six"),
};
const ENTRA = 0.22, SEGURA = 0.8;                 // duração da entrada de um número; câmera pousada até 0,8 s depois
export const T1 = 1.95;                           // fachada → loja (fim do mergulho pela vitrine)
export const T2 = T.ONE - 0.05;                   // loja → conta (fim do mergulho na 1ª linha), na pausa antes de «One.»
export const T3 = T.TIME + ENTRA + SEGURA + 0.02; // página → loja (depois de «Dan's time» assentar)

// ---------- geometria ----------
// Coordenadas «Z0»: posição na tela (relativa ao centro) com a câmera em [0, 0, 0]. Numa camada de profundidade d o mundo é
// Z0·d/10; a câmera mira o mundo. zZ(Z) = avanço da câmera que amplia Z vezes o que está em d = 10.
type V2 = [number, number];
const F = 10;
const zZ = (Z: number, d = 10) => d * (1 - 1 / Z);
const K = (t: number, [x, y]: V2, z: number, e: Key[5] = "io"): Key => [t, x, y, z, 0, e];
const mundo = (x0: number, y0: number, d: number): V2 => [(x0 * d) / F, (y0 * d) / F];
// mergulho num portal 16 : 9 de altura hp (Z0) na profundidade d: a distância cai em progressão geométrica até o portal
// encher o quadro (1080 px) no tempo t1 — o corte para o plano seguinte é invisível
const mergulho = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / 1080), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
// primeiro instante (depois de desde) em que a câmera passa de z, subindo ou descendo
const quando = (ks: Key[], z: number, desde: number, sobe = true) => {
  for (let i = 1; i < ks.length; i++) {
    const a = ks[i - 1], b = ks[i];
    if (b[0] < desde) continue;
    if (sobe ? a[3] < z && b[3] >= z : a[3] >= z && b[3] < z) return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]);
  }
  return sobe ? 1e9 : -1;
};
// projeção: ponto Z0 de uma camada em d → px na tela, com a câmera do instante t; escala = px de tela por px Z0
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
// O cenário é o da versão A, lido de public/economics/adulto-a/ sem cópia (sala-lav = a sala com a fileira de máquinas e a
// janela para a rua atrás do balcão, montar-lavanderia.py)
const KP = 1400 / 1024;
const ASP = { pano: 3700 / 1024, ilha: 380 / 155, ceu: 1536 / 1024, chao: 3700 / 149, balcao: 941 / 317 } as Record<string, number>;
const BALCAO = { x: -1541, pe: 354, h: 262, d: 9.8 };
const TAMPO = BALCAO.pe - BALCAO.h;               // y (Z0) do tampo do balcão: as mãos do Gene pousam nele
const D_PAPEL = 9.98;
export const POS = {
  anuncio: { x: -730, y: -150, w: ANUNCIO.w, h: ANUNCIO.h },
  linhas: { x: 130, y: -135, w: LINHAS.w, h: LINHAS.h },
  graf: { x: 1520, y: -150, w: GRAF.w, h: GRAF.h },
};
// o portal da 1ª linha em Z0
const PORT = { x: POS.linhas.x - LINHAS.w / 2 + LINHAS.portal[0] + LINHAS.portal[2] / 2, y: POS.linhas.y - LINHAS.h / 2 + LINHAS.portal[1] + LINHAS.portal[3] / 2, hp: LINHAS.portal[3] };
const PORT_W = mundo(PORT.x, PORT.y, D_PAPEL);
const Z_SOME = zZ(4.6);                         // com a folha cobrindo o quadro, as imagens da loja saem (ampliação ≤ 4,6×)

// enquadramentos (alvo Z0 ≈ mundo em d = 10, ampliação)
const QUADRO = {
  anuncio: [[-730, -100], 1.45] as [V2, number],
  loja: [[-1050, -120], 0.9] as [V2, number],     // aberto: janela com a rua, Gene no balcão, anúncio, máquinas
  // Dan e o gráfico: mais perto que na A (lá o Dan ficava com 42 % da altura e o rosto miúdo): Dan inteiro na borda da
  // esquerda com ≈ 56 % da altura, o gráfico inteiro à direita
  danB: [[1395, -42], 1.37] as [V2, number],
  dan: [[1370, -35], 1.32] as [V2, number],
  danPerto: [[1065, 40], 1.9] as [V2, number],  // na fala dele, entre o ≈ 4 e o 20+: plano médio do Dan, o ≈ 4 ainda inteiro ao lado
  gene: [[-1545, -42], 2.3] as [V2, number],
  geneAnuncio: [[-1135, -120], 1.45] as [V2, number],
  linhas: [[130, -72], 1.8] as [V2, number],
  danContrato: [[600, -60], 1.8] as [V2, number],
};
const Kq = (t: number, q: [V2, number], e: Key[5] = "io", dz = 1): Key => K(t, q[0], zZ(q[1] * dz), e);

const camINT1: Key[] = [
  // o anúncio (287 mil); a fonte legível; a câmera recua até a loja inteira e volta ao anúncio para os 77 mil, que ficam
  // ≥ 2 s inteiros; depois o Dan (≈ 4) e um avanço até o 20+ entre as duas janelas
  Kq(T1, QUADRO.anuncio, "l"), Kq(3.4, QUADRO.anuncio, "l"), Kq(5.95, QUADRO.anuncio, "io", 1.02), Kq(7.35, QUADRO.loja),
  Kq(8.9, QUADRO.anuncio), Kq(11.05, QUADRO.anuncio, "l"),
  Kq(11.9, QUADRO.dan), Kq(13.25, QUADRO.dan, "l"), Kq(13.8, QUADRO.danPerto), Kq(14.0, QUADRO.danPerto, "l"), Kq(14.5, QUADRO.danB), Kq(15.75, QUADRO.danB, "l"),
  K(16.08, [-60, -10], zZ(0.93)), Kq(16.42, QUADRO.gene, "o"), Kq(18.75, QUADRO.gene, "l"),
  Kq(19.85, QUADRO.geneAnuncio), Kq(20.6, QUADRO.geneAnuncio, "l", 1.01),
  Kq(22.75, QUADRO.dan), Kq(24.1, QUADRO.dan, "l"),
  Kq(25.35, QUADRO.linhas), Kq(29.3, QUADRO.linhas, "l"),
  Kq(30.05, QUADRO.danContrato), Kq(33.2, QUADRO.danContrato, "l", 1.02),
  K(33.62, PORT_W, zZ(2.4)),
  ...mergulho(33.62, T2, PORT_W, zZ(2.4), PORT_W, D_PAPEL, PORT.hp).slice(1),
];
const SOME1 = quando(camINT1, Z_SOME, 33.5);
// cada troca fora das janelas de número. dan1 saiu de 13,5 (A) para 14,05: no plano médio (13,8–14,0) o Dan ainda olha o
// gráfico, cético, com a pasta; baixa o olho para a folha quando a câmera volta, antes do 20+ (14,54)
const GESTO = { dan1: 14.05, dan2: 46.6, gene2: 59.76 };
// a volta: o mergulho ao contrário, e o Gene com as chaves
const volta = mergulho(0, 0.5, PORT_W, zZ(2.4), PORT_W, D_PAPEL, PORT.hp).map((k) => [T3 + 0.5 - k[0], k[1], k[2], k[3], 0, "l"] as Key).reverse();
const camINT2: Key[] = [...volta, K(59.6, [-760, -60], zZ(0.95)), Kq(59.95, QUADRO.gene, "o"), Kq(FIM, QUADRO.gene, "l", 1.03)];
const VOLTA2 = quando(camINT2, Z_SOME, T3, false);

// respiração (só R): 0,45 % de altura, só fora das janelas de número (some 0,3 s antes de cada uma e volta 0,3 s depois)
const calmo = (t: number) => { let k = 1; for (const n of MONTAGEM.r.NUMEROS) k = Math.min(k, clamp(Math.max((n.t0 - 0.3 - t) / 0.3, (t - n.t1 - 0.3) / 0.3))); return k; };
const respira = (t: number, ph: number) => 1 + 0.0045 * Math.sin((t / 3.4) * 2 * Math.PI + ph) * calmo(t);
// troca de pose por fusão de 0,2 s (R): a pose nova entra por cima em 0,2 s; a antiga fica opaca até a metade e sai na 2ª
const sai = (tg: number) => (t: number) => 1 - lin(t, tg, tg + 0.1);
const entra = (tg: number) => (t: number) => lin(t, tg - 0.1, tg + 0.1);
// sombra de contato no chão (o recorte não fica colado no rodapé)
const Sombra: React.FC = () => <div style={{ width: 240, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(14,18,16,.5) 0%, rgba(14,18,16,.25) 55%, rgba(14,18,16,0) 75%)" }} />;
const sombra = (p: { x: number; pe: number; d: number }, extra: Partial<LayerA> = {}) => html(<Sombra />, p.x, p.pe - 2, 240, 26, p.d + 0.002, extra);
// tambores girando devagar nas portas das máquinas da parede (duas em cada três ligadas)
const UW = 95, NMAQ = 39;
const Tambores: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ width: 3700 * KP, height: 1400, position: "relative" }}>
      {Array.from({ length: NMAQ }, (_, i) => i).filter((i) => i % 3 !== 1).map((i) => {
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
// alguém passa na calçada, lá fora (silhueta escura atrás da janela), fora das janelas de número
const PASSOS: [number, number, number][] = [[3.4, 5.6, 1], [6.2, 8.6, -1], [16.4, 18.7, 1], [59.9, 62.1, -1]];
const passa = (t: number) => {
  for (const [a, b, dir] of PASSOS) if (t >= a && t <= b) { const p = (t - a) / (b - a); return { dx: dir * (-760 + 1520 * p), dy: 4 * Math.sin(t * 11), o: 1 }; }
  return { o: 0 };
};

// ---------- o elenco: R (imagens no traço das tulipas) ou S (boneco-palito por código) ----------
export type Elenco = "r" | "s";
type Pessoa = { x: number; pe: number; h: number; d: number };
type Trilha = [number, string][];                 // [instante da troca, pose]: a mesma marcação serve aos dois estilos
// R: recortes em proprio-r/. Na Etapa 1 há 2 poses por personagem; as que faltam usam a mais próxima
const R_SRC: Record<string, string> = { "dan-pasta": "dan-pasta-r", "dan-papel": "dan-papel-r", "dan-bracos": "dan-pasta-r",
  "gene-balcao": "gene-balcao-r", "gene-oculos": "gene-oculos-r", "gene-chaves": "gene-oculos-r" };
const R_ASP: Record<string, number> = { "dan-pasta-r": 502 / 1392, "dan-papel-r": 476 / 1375, "gene-balcao-r": 588 / 1369, "gene-oculos-r": 477 / 1361 };
// geometria: pés em Z0, altura em px Z0 (250 px por metro junto da parede), a estatura da A. O Gene fica atrás do balcão
// com as mãos no tampo: no R as mãos estão a 58,5 % da altura da imagem (os pés ficam escondidos pelo balcão); no S, em
// y = -500 da figura de 1000 unidades, menos o raio da mão (o alto da cabeça do palito fica em 935)
const GEO: Record<Elenco, { DAN: Pessoa; GENE: Pessoa; DAN_C: Pessoa; FAC: Pessoa }> = {
  r: { DAN: { x: 800, pe: 352, h: 457, d: 9.9 }, GENE: { x: -1545, pe: TAMPO + 0.415 * 440, h: 440, d: 9.85 },
       DAN_C: { x: -820, pe: 361, h: 471, d: 9.6 }, FAC: { x: 400, pe: 196, h: 250, d: 9.995 } },
  s: { DAN: { x: 800, pe: 352, h: 480, d: 9.9 }, GENE: { x: -1545, pe: TAMPO + 0.486 * 455, h: 455, d: 9.85 },
       DAN_C: { x: -820, pe: 361, h: 495, d: 9.6 }, FAC: { x: 400, pe: 196, h: 265, d: 9.995 } },
};
const poseEm = (tr: Trilha, t: number) => { let n = tr[0][1]; for (const [a, p] of tr) if (t >= a) n = p; return n; };
// junta a vida própria de uma camada (from/to) com a do plano: vale a mais curta
const junta = (a: Partial<LayerA>, b: Partial<LayerA>): Partial<LayerA> => ({ ...a, ...b,
  from: a.from === undefined ? b.from : b.from === undefined ? a.from : Math.max(a.from, b.from),
  to: a.to === undefined ? b.to : b.to === undefined ? a.to : Math.min(a.to, b.to) });
const gente = (el: Elenco, quem: Quem, tr: Trilha, p: Pessoa, extra: Partial<LayerA> = {}): LayerA[] => {
  if (el === "s") {
    // S: uma camada só; o Palito passa de uma pose à outra mexendo as juntas (0,3 s), sem fusão
    const k = p.h / 1000;
    return [html(<PalitoT quem={quem} trilha={tr} />, p.x, p.pe - 490 * k, 900 * k, 1100 * k, p.d, extra)];
  }
  // R: uma imagem por pose; na troca, fusão de 0,2 s (a nova por cima)
  return tr.map(([t, n], i) => {
    const prox = tr[i + 1]?.[0], src = R_SRC[n];
    const op = (x: number) => (i > 0 ? entra(t)(x) : 1) * (prox !== undefined ? sai(prox)(x) : 1);
    const vida: Partial<LayerA> = { ...(i > 0 ? { from: t - 0.1 } : {}), ...(prox !== undefined ? { to: prox + 0.1 } : {}) };
    return { src: "proprio-r/" + src + ".png", x: p.x, y: p.pe, h: p.h, d: p.d, asp: R_ASP[src], sharp: true, base: true,
      mv: (x: number) => ({ s: respira(x, p.x / 300), o: op(x) }), ...junta(vida, extra) } as LayerA;
  });
};

// ---------- a conta (dentro da 1ª linha): a folha de contas em pé sobre o balcão, a loja atrás em paralaxe ----------
// A folha (1240 × 640 Z0) fica em d 9,62, apoiada num balcão (d 9,6); a parede vai para d 10,8, então cada movimento da
// câmera desliza a sala atrás da folha. Dan de pé na ponta do balcão, parado: só entra em quadro no bloco do «10% down».
// A tira de 520 px vale $77,000 (33/77 → 223 px).
export const LIVRO = { w: 1240, h: 640, x: 0, y: -210, d: 9.62 };
const BAR = { x: 680, w: 520, h: 60, y1: 80, y2: 310, y3: 485, k33: 223, gap: 14 };
const COL = 640;                                  // a coluna dos números encosta à direita em x = 640 da folha
const BALCAO_C = { pe: 361, h: 267.5, w: 1400, d: 9.6 };
const MURO = -800;                                // a parede da conta desliza 800 para a esquerda: a janela fica fora de quadro
const numL = (fs: number, top: number): React.CSSProperties => ({ right: LIVRO.w - COL, top, fontFamily: NUM, fontWeight: 800, fontSize: fs, lineHeight: 1, color: TINTA, letterSpacing: -3, whiteSpace: "nowrap" });
const rot = (fs: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: NUM, fontWeight: 600, fontSize: fs, lineHeight: 1.1, color: TINTA, whiteSpace: "nowrap", ...extra });
const ital = (fs: number, cor = "#6b5427"): React.CSSProperties => ({ fontFamily: SERIFA, fontStyle: "italic", fontSize: fs, lineHeight: 1.1, color: cor, whiteSpace: "nowrap" });
const T44 = { solta: T.N44 + 0.15, desce: T.N44 + 0.55 };
const T33 = T.N33 + 0.5;
const Tira: React.FC<{ x: number; y: number; w: number; cor?: string; o?: number }> = ({ x, y, w, cor = VERDE, o = 1 }) =>
  w > 0.5 ? <div style={{ position: "absolute", left: x, top: y, width: w, height: BAR.h, background: cor, opacity: o, outline: `1.5px solid ${TINTA}` }} /> : null;
const Livro: React.FC = () => {
  const NOW = useNow(), { x: bx, w: bw, k33, gap, y1, y2, y3 } = BAR;
  const fase1: [number, number] = [T.RESTO - 0.1, T.RESTO + 0.3], limpa = lin(NOW, fase1[0], fase1[1]);
  const op = (t0: number, comFase = true) => outC(lin(NOW, t0, t0 + ENTRA)) * (comFase ? 1 - limpa : 1);
  const cresce = outC(lin(NOW, T.N77B, T.N77B + ENTRA));
  const sa = outC(lin(NOW, T.N44, T44.solta)), sd = outC(lin(NOW, T44.solta, T44.desce)), d33 = outC(lin(NOW, T.N33, T33));
  const regua = outC(lin(NOW, T.MINUS, T.MINUS + 0.35)), banco = outC(lin(NOW, T.BANK, T.BANK + ENTRA));
  const fio = (t0: number) => outC(lin(NOW, t0, t0 + 0.3));
  return (
    <div style={{ width: LIVRO.w, height: LIVRO.h, position: "relative" }}>
      <Folha w={LIVRO.w} h={LIVRO.h} pino={false}>
        <div style={{ position: "absolute", left: 40, top: 18, fontFamily: NUM, fontWeight: 600, fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#6b5427" }}>One year of this laundromat</div>
        <div style={{ position: "absolute", left: 660, top: 60, width: 1, height: 560, background: "rgba(36,34,31,.18)" }} />
        <div style={{ position: "absolute", left: 20, top: 272, width: 1200, height: 1, background: "rgba(36,34,31,.15)" }} />
        {/* linha 1: o que a loja paga ao dono — uma tira só (o texto não diz quanto é lucro e quanto é salário) */}
        <Entra t0={T.N77B} style={numL(124, 50)}>$77,000</Entra>
        <Entra t0={T.EARN} style={{ left: bx, top: 34, ...ital(34, VERDE) }}>owner's earnings</Entra>
        {NOW < T.N44 ? <Tira x={bx} y={y1} w={bw * cresce} /> : null}
        <div style={{ position: "absolute", left: bx, top: 152, display: "flex", gap: 12, ...rot(34) }}>
          <span style={{ opacity: op(T.PROFIT) }}>profit</span><span style={{ opacity: op(T.PAYCHECK) }}>+ the owner's paycheck</span></div>
        <Entra t0={T.LOAN} sai={fase1} style={{ left: bx, top: 202, ...ital(32) }}>before the loan</Entra>
        <Entra t0={T.MACH} sai={fase1} style={{ left: bx, top: 240, ...ital(32) }}>before the machines wear out</Entra>
        {/* linha 2, fala do Dan: 10% de entrada, o banco empresta o resto (90%, à escala) */}
        <Entra t0={T.TEN} sai={fase1} style={numL(150, 280)}>10%<span style={{ fontSize: 48, fontWeight: 600, letterSpacing: 0, marginLeft: 12 }}>down</span></Entra>
        {NOW >= T.TEN && limpa < 1 ? (
          <div style={{ opacity: outC(lin(NOW, T.TEN, T.TEN + ENTRA)) * (1 - limpa) }}>
            <Tira x={bx} y={y2} w={bw * 0.1} />
            <Tira x={bx + bw * 0.1} y={y2} w={bw * 0.9 * banco} cor="#d8cbb0" />
            <div style={{ position: "absolute", left: bx, top: y2 + 70, ...rot(34) }}>Dan</div>
            <div style={{ position: "absolute", right: LIVRO.w - bx - bw, top: y2 + 70, opacity: banco, ...rot(34) }}>the bank lends the rest</div>
          </div>
        ) : null}
        {/* linha 2, a parcela: a fatia de 44 mil sai da tira (à escala) e desce para o campo do banco */}
        <Entra t0={T.N44} style={numL(124, 296)}>−$44,000</Entra>
        <Entra t0={T.N44} dur={0.3} style={{ left: bx + k33 + gap, top: y2 }}>
          <div style={{ width: bw - k33, height: BAR.h, border: `1.5px dashed ${TINTA}`, boxSizing: "border-box" }} />
          <div style={{ marginTop: 8, ...rot(34, { fontWeight: 800 }) }}>the bank</div>
          <div style={{ marginTop: 0, ...rot(28) }}>loan payments, a year</div>
          <div style={{ marginTop: 6, fontFamily: MONO, fontWeight: 500, fontSize: 17, lineHeight: 1.3, color: "#4c4840", whiteSpace: "nowrap" }}>SBA 7(a) · 90% financed<br />10 years · rate cap 11.75%</div>
        </Entra>
        {NOW >= T.N44 ? (
          <>
            <div style={{ position: "absolute", left: bx, top: y1, width: bw, height: BAR.h, border: "1.5px dashed rgba(36,34,31,.4)", boxSizing: "border-box", opacity: sa }} />
            <Tira x={bx + k33 + gap * sa} y={y1 + (y2 - y1) * sd} w={bw - k33} />
            <Tira x={bx} y={y1 + (y3 - y1) * d33} w={k33} />
          </>
        ) : null}
        {/* a soma; e os mesmos 33 mil pagam duas coisas ao mesmo tempo */}
        {regua > 0 ? <div style={{ position: "absolute", left: COL - 580, top: 444, width: 580 * regua, height: 3, background: TINTA }} /> : null}
        <Entra t0={T.N33} style={numL(124, 458)}>$33,000</Entra>
        {fio(T.MONEY) > 0 ? <div style={{ position: "absolute", left: bx, top: y3 + BAR.h + 6, width: k33 * fio(T.MONEY), height: 10, borderLeft: `3px solid ${LATAO}`, borderRight: `3px solid ${LATAO}`, borderBottom: `3px solid ${LATAO}`, boxSizing: "border-box" }} /> : null}
        <div style={{ position: "absolute", left: bx, top: 566, display: "flex", gap: 14, ...rot(40) }}>
          <span style={{ opacity: op(T.MONEY, false) }}>Dan's money</span><span style={{ opacity: op(T.TIME, false), color: "#7a5a1e" }}>+ Dan's time</span></div>
      </Folha>
    </div>
  );
};
// câmera da conta: alvo em Z0 do plano da folha e ampliação da folha; um movimento e um pouso por bloco, cada pouso
// terminando antes da janela do número
const LK = (t: number, q: [V2, number], e: Key[5] = "io"): Key => K(t, mundo(q[0][0], q[0][1], LIVRO.d), zZ(q[1], LIVRO.d), e);
const QB: Record<string, [V2, number]> = {
  b1: [[60, -390], 1.25],     // $77,000 e a tira (profit + paycheck, as ressalvas); Dan fora de quadro
  b1w: [[-250, -170], 0.95],  // entre as janelas do bloco 1: recua e mostra o Dan, o balcão e as máquinas
  b1r: [[120, -260], 1.15],   // as ressalvas («before the loan», «before the machines wear out»), a folha inteira
  b2: [[-170, -112], 1.12],   // 10% down: Dan inteiro na borda esquerda (≈ 51 % da altura), de pé na ponta do balcão
  b3: [[30, -300], 1.3],      // − $44,000: a fatia sai da tira e desce para «the bank»
  b4: [[80, -200], 1.2],      // a coluna inteira: a régua e $33,000
  b4b: [[90, -260], 1.28],    // entre as janelas: sobe e chega um pouco mais perto (a coluna sempre inteira)
  b5: [[90, -205], 1.2],      // o fecho: a conta inteira centrada (77, −44, 33) com Dan's money e Dan's time
};
const camCONTA: Key[] = [
  LK(T2, QB.b1, "l"), LK(36.1, QB.b1, "l"), LK(37.35, QB.b1w), LK(38.65, QB.b1), LK(40.65, QB.b1, "l"), LK(42.3, QB.b1r), LK(43.95, QB.b1r, "l"), LK(45.05, QB.b2), LK(47.7, QB.b2, "l"), LK(48.9, QB.b3), LK(50.95, QB.b3, "l"),
  LK(51.95, QB.b4), LK(54.45, QB.b4, "l"), LK(55.5, QB.b4b), LK(56.55, QB.b5), LK(T3, QB.b5, "l"),
];

// ---------- a fachada ----------
const PANE = { x: (395 - 768) * KP, y: (517.5 - 512) * KP, w: 640, h: 360, d: 9.985 };
const PANE_W = mundo(PANE.x, PANE.y, PANE.d);
const camFAC: Key[] = [K(0, [-100, 20], 0, "l"), K(0.95, [-380, 12], zZ(1.35)), K(1.3, [-450, 10], zZ(1.6), "l"),
  ...mergulho(1.3, T1, [-450, 10], zZ(1.6), PANE_W, PANE.d, PANE.h).slice(1)];
const PlacaVitrine: React.FC = () => (
  <div style={{ width: 79, height: 116, background: "#f1ead9", position: "relative", fontFamily: SERIFA, color: TINTA, textAlign: "center" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 16, fontWeight: 600, fontSize: 12.5, letterSpacing: 1.2 }}>FOR SALE</div>
    <div style={{ position: "absolute", left: 10, right: 10, top: 36, height: 1, background: TINTA }} />
    {[46, 54, 72, 80, 96].map((y, i) => <div key={y} style={{ position: "absolute", left: 12, width: [50, 40, 54, 36, 46][i], top: y, height: 3, background: "rgba(36,34,31,.3)" }} />)}
  </div>
);

// ---------- números: janelas para a conferência «o número é a estrela» ----------
// caixa = [x, y, w, h] em px do quadro final; gente = caixa de cada personagem no quadro nesse intervalo
type Caixa = [number, number, number, number];
const uniao = (cs: Caixa[]): Caixa => { const x0 = Math.min(...cs.map((c) => c[0])), y0 = Math.min(...cs.map((c) => c[1])), x1 = Math.max(...cs.map((c) => c[0] + c[2])), y1 = Math.max(...cs.map((c) => c[1] + c[3]));
  return [x0, y0, x1 - x0, y1 - y0]; };
const local = (cam: Key[], t: number, p: { x: number; y: number; w: number; h: number }, c: number[]): Caixa => {
  const [x, y] = naTela(cam, t, D_PAPEL, p.x - p.w / 2 + c[0], p.y - p.h / 2 + c[1]), s = escala(cam, t, D_PAPEL);
  return [x, y, c[2] * s, c[3] * s];
};
const visivel = (c: Caixa) => c[0] + c[2] > 0 && c[0] < 1920 && c[1] + c[3] > 0 && c[1] < 1080;
const naCena = (cs: Caixa[]) => cs.filter(visivel);
const localL = (t: number, c: number[]): Caixa => {
  const [x, y] = naTela(camCONTA, t, LIVRO.d, LIVRO.x - LIVRO.w / 2 + c[0], LIVRO.y - LIVRO.h / 2 + c[1]), s = escala(camCONTA, t, LIVRO.d);
  return [x, y, c[2] * s, c[3] * s];
};
const numBox = (fs: number, top: number, w: number) => [COL - w, top + 0.1 * fs, w, 0.82 * fs];
const LB = (t: number, cs: number[][]) => uniao(cs.map((c) => localL(t, c)));
export type JanelaNum = { id: string; t0: number; t1: number; caixa: Caixa; gente: Caixa[]; cam?: Key[] };
const J = (id: string, t0: number, fim: number, caixa: (t: number) => Caixa, gente: (t: number) => Caixa[], cam?: Key[]): JanelaNum => {
  const t1 = fim + SEGURA;
  return { id, t0: +t0.toFixed(3), t1: +t1.toFixed(3), caixa: caixa(t0).map((v) => Math.round(v)) as Caixa, gente: gente(t0).map((g) => g.map((v) => Math.round(v)) as Caixa), cam };
};

// ---------- a montagem de um elenco: os planos, as etiquetas e as janelas dos números ----------
const monta = (el: Elenco) => {
  const G = GEO[el];
  // trilhas de pose (as mesmas marcações da A): Gene tira os óculos em «I'm»; Dan baixa o olho para a folha depois do ≈ 4 e
  // depois do 10%; Gene devolve as mãos ao balcão entre «week» e «Nineteen»
  const TR: Record<string, Trilha> = {
    gene1: [[0, "gene-balcao"], [T.IM, "gene-oculos"]],
    dan1: [[0, "dan-pasta"], [GESTO.dan1, "dan-papel"], [25.3, "dan-bracos"]],
    danC: [[0, "dan-pasta"], [GESTO.dan2, "dan-papel"]],
    gene2: [[0, "gene-chaves"], [GESTO.gene2, "gene-balcao"]],
    dan2: [[0, "dan-bracos"]],
    fac: [[0, "gene-chaves"]],
  };
  let sCONTA: Shot, sINT1: Shot;                    // os portais pedem o plano seguinte por função
  // a rua à noite atrás da janela (d 13) e o passante (d 12), uma silhueta do próprio elenco
  const rua = (extra: Partial<LayerA>): LayerA[] => {
    const fil = { mv: passa, filtro: "brightness(0.16) saturate(0)", ...extra };
    return [
      img("fachada-ceu.jpg", -1540, -330, 1100, 13, ASP.ceu, extra),
      el === "r"
        ? { src: "proprio-r/dan-papel-r.png", x: -1540, y: 230, h: 360, d: 12, asp: R_ASP["dan-papel-r"], sharp: true, base: true, ...fil } as LayerA
        : html(<PalitoT quem="dan" trilha={[[0, "dan-bracos"]]} />, -1540, 230 - 490 * 0.38, 900 * 0.38, 1100 * 0.38, 12, fil),
    ];
  };
  const camadasINT = (fase: 1 | 2): Layer[] => {
    const imgs = (fase === 1 ? { to: SOME1 } : { from: VOLTA2 }) as Partial<LayerA>;
    return [
      ...rua(imgs),
      img("sala-lav.png", 0, 0, 1400, 10, ASP.pano, imgs),
      html(<Tambores />, 0, 0, 3700 * KP, 1400, 9.999, imgs),
      img("sala-chao.png", 0, (949.5 - 512) * KP, 149 * KP, 8.5, ASP.chao, imgs),
      img("ilha.png", -700, 400, 244, 8.7, ASP.ilha, { base: true, ...imgs }),
      sombra(G.DAN, imgs),
      img("balcao.png", BALCAO.x, BALCAO.pe, BALCAO.h, BALCAO.d, ASP.balcao, { base: true, ...imgs }),
      ...(fase === 1
        ? [...gente(el, "gene", TR.gene1, G.GENE, imgs), ...gente(el, "dan", TR.dan1, G.DAN, imgs)]
        : [...gente(el, "gene", TR.gene2, G.GENE, imgs), ...gente(el, "dan", TR.dan2, G.DAN, imgs)]),
      html(<Anuncio t287={T.N287} t77={T.N77} tFonte={T.FONTE} tOpiniao={T.OPINION} />, POS.anuncio.x, POS.anuncio.y, ANUNCIO.w, ANUNCIO.h, D_PAPEL),
      html(<Grafico tA={T.ABOUT} tB={T.MORE} tPaga={T.PAGA} />, POS.graf.x, POS.graf.y, GRAF.w, GRAF.h, D_PAPEL),
      html(<LinhasLease tN={T.N14} tLinha={T.LINE}
        portal={<Janela S={() => sCONTA} tCam={fase === 1 ? T2 : T3 - 0.001} w={LINHAS.portal[2]} h={LINHAS.portal[3]} aparece={fase === 1 ? [33.55, 33.65] : undefined} />} />,
        POS.linhas.x, POS.linhas.y, LINHAS.w, LINHAS.h, D_PAPEL),
    ];
  };
  sCONTA = { a: T2, b: T3, cam: camCONTA, focus: 10, hits: [T.ISNT, T.N33B], layers: [
    img("sala-lav.png", MURO, -150, 1400, 10.8, ASP.pano),
    html(<Tambores />, MURO, -150, 3700 * KP, 1400, 10.799),
    img("sala-chao.png", 0, (949.5 - 512) * KP, 149 * KP, 8.5, ASP.chao),
    html(<Livro />, LIVRO.x, LIVRO.y, LIVRO.w, LIVRO.h, LIVRO.d),
    img("balcao.png", 0, BALCAO_C.pe, BALCAO_C.h, BALCAO_C.d, BALCAO_C.w / BALCAO_C.h, { base: true, estica: true }),
    sombra(G.DAN_C),
    ...gente(el, "dan", TR.danC, G.DAN_C),
  ] };
  sINT1 = { a: T1, b: T2, cam: camINT1, focus: 10, hits: [T.OPINION], layers: camadasINT(1) };
  const sINT2: Shot = { a: T3, b: FIM, cam: camINT2, focus: 10, layers: camadasINT(2) };
  const sFAC: Shot = { a: 0, b: T1, cam: camFAC, focus: 10, hits: [T.FOR], layers: [
    img("fachada-ceu.jpg", 0, 0, 1400, 14, 1.5, { cover: 1.5 }),
    img("fachada-loja.png", 0, 0, 1400, 10, 1.5),
    img("fachada-chao.png", 0, (896 - 512) * KP, 256 * KP, 7, 1536 / 256, { to: quando(camFAC, 4, 0) }),
    html(<PlacaVitrine />, (381 - 768) * KP, (512.5 - 512) * KP, 79, 116, 9.99),
    ...gente(el, "gene", TR.fac, G.FAC),
    html(<div style={{ width: 640, height: 400, background: "linear-gradient(115deg, rgba(210,225,230,.10) 0%, rgba(210,225,230,.03) 45%, rgba(210,225,230,.12) 60%, rgba(210,225,230,.02) 100%)" }} />, 440, 30, 640, 400, 9.99),
    html(<Janela S={() => sINT1} tCam={T1} w={PANE.w} h={PANE.h} aparece={[1.0, 1.3]} />, PANE.x, PANE.y, PANE.w, PANE.h, PANE.d),
  ] };

  // as etiquetas de quem fala (em px de tela, com a câmera pousada), sobre o alto da cabeça
  const topo = (p: Pessoa) => p.pe - p.h * (el === "s" ? PALITO_TOPO / 1000 : 1);
  const danTopo = naTela(camINT1, 13, G.DAN.d, G.DAN.x, topo(G.DAN));
  const geneTopo = naTela(camINT1, 17, G.GENE.d, G.GENE.x, topo(G.GENE));
  // a do Dan acompanha a cabeça (a câmera chega perto dele no meio da fala)
  const danOnde = (t: number): [number, number] => { const [x, y] = naTela(camINT1, t, G.DAN.d, G.DAN.x, topo(G.DAN)); return [x - 80, y - 58]; };
  const ETIQUETAS = [
    { nome: "DAN", papel: "buyer", x: danTopo[0] - 80, y: danTopo[1] - 58, de: 11.1, ate: 15.7, onde: danOnde },
    { nome: "GENE", papel: "seller, 19 years", x: geneTopo[0] + (el === "r" ? 230 : 205), y: geneTopo[1] + 40, de: T.GENE + 0.05, ate: 18.7 },
  ];

  // a caixa de cada personagem na tela: o recorte (R) ou a extensão do esqueleto na pose do instante (S)
  const caixaGente = (cam: Key[], t: number, p: Pessoa, pose: string): Caixa => {
    if (el === "r") {
      const [x, y] = naTela(cam, t, p.d, p.x, p.pe), s = escala(cam, t, p.d), h = p.h * s, w = h * R_ASP[R_SRC[pose]];
      return [x - w / 2, y - h, w, h];
    }
    const k = p.h / 1000, [x0, y0, x1, y1] = extensao(POSES_P[pose]);
    const a = naTela(cam, t, p.d, p.x + x0 * k, p.pe + y0 * k), b = naTela(cam, t, p.d, p.x + x1 * k, p.pe + y1 * k);
    return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  };
  const genteINT = (t: number) => naCena([caixaGente(camINT1, t, G.DAN, poseEm(TR.dan1, t)), caixaGente(camINT1, t, G.GENE, poseEm(TR.gene1, t))]);
  const genteCONTA = (t: number) => naCena([caixaGente(camCONTA, t, G.DAN_C, poseEm(TR.danC, t))]);
  const NUMEROS: JanelaNum[] = [
    J("287k", T.N287, T.N287 + ENTRA, (t) => local(camINT1, t, POS.anuncio, ANUNCIO.n287), genteINT, camINT1),
    J("77k-ano", T.N77, T.N77 + ENTRA, (t) => local(camINT1, t, POS.anuncio, ANUNCIO.n77), genteINT, camINT1),
    J("4-anos", T.ABOUT, T.ABOUT + 0.12 + ENTRA, (t) => uniao([local(camINT1, t, POS.graf, GRAF.nA), local(camINT1, t, POS.graf, [120, GRAF.base - 4 * GRAF.u, 170, 4 * GRAF.u])]), genteINT, camINT1),
    J("20-anos", T.MORE, T.MORE + 0.12 + ENTRA, (t) => uniao([local(camINT1, t, POS.graf, GRAF.nB), local(camINT1, t, POS.graf, [520, GRAF.base - 20 * GRAF.u, 170, 20 * GRAF.u])]), genteINT, camINT1),
    J("4-anos-compradores", T.PAGA, T.PAGA + 0.3, (t) => uniao([local(camINT1, t, POS.graf, GRAF.nA), local(camINT1, t, POS.graf, [GRAF.rot[0], GRAF.rot[1], 340, 32]), local(camINT1, t, POS.graf, [120, GRAF.base + 44, 170, 10])]), genteINT, camINT1),
    J("linhas-1-4", T.N14, T.N14 + 0.3 + ENTRA, (t) => local(camINT1, t, POS.linhas, LINHAS.num), genteINT, camINT1),
    J("77k-lucro", T.N77B, T.N77B + ENTRA, (t) => LB(t, [numBox(124, 50, 505), [BAR.x, BAR.y1, BAR.w, BAR.h]]), genteCONTA, camCONTA),
    J("lucro-mais-salario", T.PROFIT, T.PAYCHECK + ENTRA, (t) => LB(t, [[BAR.x, BAR.y1, BAR.w, BAR.h], [BAR.x, 152, 520, 40]]), genteCONTA, camCONTA),
    J("10pct", T.TEN, T.TEN + ENTRA, (t) => LB(t, [numBox(150, 280, 440), [BAR.x, BAR.y2, BAR.w * 0.1, BAR.h]]), genteCONTA, camCONTA),
    J("44k", T.N44, T44.desce, (t) => LB(t, [numBox(124, 296, 605), [BAR.x + BAR.k33 + BAR.gap, BAR.y2, BAR.w - BAR.k33, 120]]), genteCONTA, camCONTA),
    J("33k", T.N33, T33, (t) => LB(t, [numBox(124, 458, 505), [BAR.x, BAR.y3, BAR.k33, BAR.h]]), genteCONTA, camCONTA),
    J("dinheiro-tempo", T.MONEY, T.TIME + ENTRA, (t) => LB(t, [[BAR.x, BAR.y3, BAR.k33, BAR.h + 16], [BAR.x, 566, 500, 44]]), genteCONTA, camCONTA),
  ];
  return { SHOTS: [sFAC, sINT1, sCONTA, sINT2] as Shot[], ETIQUETAS, NUMEROS };
};
export const MONTAGEM: Record<Elenco, ReturnType<typeof monta>> = { r: monta("r"), s: monta("s") };
