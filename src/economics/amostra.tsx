// Amostra do «The Economics Of» no formato filme em camadas (≈ 44 s, 1920×1080): a abertura do episódio da lavanderia, falas
// abre-1 a abre-4 e pista1-1 (roteiro de 10/12). Plano em videos/economics-of-lavanderia/PLANO-AMOSTRA.md; briefing em
// MONTAGEM-AMOSTRA.md. Uma câmera contínua:
//   A  interior: macro da moeda entrando na fenda → a escotilha imprime dinheiro («printer») → recuo até o Brody no tripé →
//      adesivo «96%» batido no vidro → mergulho pela vitrine, que vira noite
//   N  a loja à noite: moedas voando até o balde do Brody, que dorme; ele senta com a placa para o celular; o Frank pega a
//      moeda no ar na porta («not» for you); o Brody trava; o Max surge do carrinho e as luzes estouram → mergulho pela porta
//   I  interior de dia: quem é quem (etiquetas), o Max gira a escotilha que vira o medidor MONEY PIT ↔ MONEY PRINTER («both»)
//      → mergulho no mural de cortiça
//   M  o mural: o papel de prova da BizBuySell («two» hundred eighty-seven)
//   I2 recuo: o maço cai nos braços do Brody ($77,000/year); o Frank pinça e vira papel («On paper»)
//   R  a fileira de três lavadoras: o Max risca «?» nos vidros; porta 1 (conta e lupa), 2 (96% e o terno), 3 (guardanapo, a
//      nota que voa); o Max abre a 3 → mergulho pela escotilha
//   T  dentro do tambor (bolhas) → mergulho pelo vidro
//   P  a parede do Max: o cartão «CASE #002» é batido ao lado do #001 (pancada na pausa) → mergulho na foto do cartão
//   F  a fachada ao entardecer: a placa vira de $220,000 · 2021 para $287,000 · 2025, «+30%» («thirty»); o Brody mede a
//      vitrine; «?» na placa no «buy».
import React from "react";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { BG, BGP, F, K, O, T, YELLOW, clamp, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, nitido, FONT, DS_INT, DIM, asp } from "./camadas";
import type { Fig, V2 } from "./camadas";
import { MOSTRADOR } from "./mostrador";
import * as P from "./pecas";
import PAL from "./palavras-amostra.json";
import CX from "./caixas.json";

// ---------- tempo da voz ----------
type Wd = { text: string; start: number; end: number; quem: string };
export const WS = PAL as Wd[];
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;
export const FIM = WS[WS.length - 1].end + 0.8;

// ---------- geometria das pinturas ----------
// Cena: linha do horizonte (px da pintura) e altura da câmera da pintura (m): quem tem H m e pisa na linha y mede (y − hor)·H/cam px.
type Cena = { hor: number; cam: number };
const INT: Cena = { hor: 427, cam: 0.95 }, FAC: Cena = { hor: 546, cam: 1.3 }, NOI: Cena = { hor: 540, cam: 1.3 };
// altura da IMAGEM de cada pose em metros (braço erguido ou cadeira mudam a altura da imagem, não a da pessoa)
const MT = (s: string) => s === "brody-placa" ? 1.3 : s === "brody-dorme" ? 1.25 : s === "frank-pega" ? 1.67 : s === "max-surge" ? 2.1
  : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const mPx = (c: Cena, py: number) => (py - c.hor) / c.cam;
const pos = (c: Cena, src: string, px: number, py: number, d: number, m = MT(src), flip = false): Pos => {
  const [x, y] = Wp(px, py, d); return { src, x, y, d, hw: (m * mPx(c, py) * PX * d) / F, flip };
};
const como = (p: Pos, src: string, flip = p.flip, x = p.x): Pos => ({ ...p, src, flip, x, hw: (p.hw * MT(src)) / MT(p.src) });
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const FACES: Record<string, [number, number]> = { "frank-pega": [0.42, 0.14], "max-surge": [0.5, 0.27], "max-escreve": [0.42, 0.1] };
const rosto = (p: Pos): V2 => { const f = FACES[p.src] ?? DIM[p.src].head ?? [0.5, 0.15]; return ponto(p, f[0], f[1]); };
// desloca em x para que o ponto (fx, fy) da pose caia em x = alvo
const encosta = (p: Pos, fx: number, fy: number, ax: number): Pos => ({ ...p, x: p.x + ax - ponto(p, fx, fy)[0] });
const larg = (p: Pos) => p.hw * asp(p.src);
const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], ...extra });
const fig = (p: Pos): Fig => ({ src: p.src, x: p.x, yF: p.y, d: p.d, hw: p.hw, flip: p.flip });
const CXS = CX as Record<string, number[]>;
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
// portal (a pintura seguinte numa camada 1,5:1) com centro c de mundo, altura hp vista com a câmera em z = 0
const portalH = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, hp: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (c[0] * F) / d, y: (c[1] * F) / d, d, sharp: true, ...extra });
// camada presa à câmera (flash que cobre a tela)
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// instante em que a câmera passa de z (para tirar camadas que ela atravessa)
const quando = (ks: Key[], z: number, desde: number) => { for (let i = 1; i < ks.length; i++) if (ks[i][0] >= desde && ks[i][3] >= z && ks[i - 1][3] < z) { const a = ks[i - 1], b = ks[i]; return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]); } return 1e9; };
const some = (a: number, b: number) => (t: number) => ({ o: 1 - lin(t, a, b) });
// pulo de entrada (escala) e vaivém de quem anda
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.18 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
const add = (v: V2, dx: number, dy: number): V2 => [v[0] + dx, v[1] + dy];
// peça em HTML com centro c de mundo (o H do kit recebe x e y separados)
const H = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => H0(node, c[0], c[1], d, ww, hw, extra);

// ---------- a lavadora (2,25 m, máquina comercial grande: o adesivo bate na altura da mão do Brody) ----------
const LAVM = 2.25;
const vidro = (L: Pos): V2 => ponto(L, 0.515, 0.451);              // centro do vidro da porta
const rVidro = (L: Pos) => 0.17 * L.hw, rAro = (L: Pos) => 0.25 * L.hw;
// a lavadora aberta casada com a fechada (mesmo aro): centro desloca (−102, −32) px da imagem, altura 1204 px
const aberta = (L: Pos): Pos => { const k = L.hw / 1272; return { ...L, src: "lavadora-aberta", x: L.x - 102 * k, y: L.y, hw: 1204 * k }; };

// =====================================================================================================================
// N · posições da noite (o portal da vitrine em A já mostra esta cena com o Brody dormindo)
// =====================================================================================================================
const DS_NOI = [10, 10, 10, 10, 10];                         // (fachada à noite ainda sem fatias: tudo em d = 10)
const dN = 10, dNp = 10;                                      // chão da frente e linha da porta
const BR_D = pos(NOI, "brody-dorme", 430, 905, dN);
const BR_P = como(BR_D, "brody-placa"), BR_U = como(BR_D, "brody-susto");
const BALDE = pos(NOI, "balde-moedas", 618, 915, dN - 0.01, 0.42);
const TRIPE = pos(NOI, "tripe-celular", 850, 905, dN - 0.01, 1.35);      // à direita do Frank: o celular não o cobre
const PORTA_N: V2 = Wp(745, 560, dNp);
const BOCA: V2 = ponto(BALDE, 0.5, 0.14);
// o Frank na porta (à esquerda dela): a mão erguida do «pega» é onde a moeda passa no alto do arco
const FR_P0 = pos(NOI, "frank-pega", 680, 692, dNp - 0.02);
const MAO_F: V2 = ponto(FR_P0, 0.83, 0.04);
const FR_E = como(FR_P0, "frank-esfregao"), FR_POL = como(FR_P0, "frank-polegar");
const CARRO = pos(NOI, "carrinho-roupa", 600, 805, dN - 0.02, 1.05);
const MX_S = pos(NOI, "max-surge", 600, 800, dN - 0.01);

// =====================================================================================================================
// A · interior (0 → TA)
// =====================================================================================================================
const dA = DS_INT[2];
const LAV = pos(INT, "lavadora", 640, 690, dA, LAVM);
const PORTA_A = vidro(LAV), RG_A = rVidro(LAV), LW = larg(LAV);
const CAIXA_A = ponto(LAV, 0.905, 0.1), LED_A = ponto(LAV, 0.61, 0.115);
// Brody: com o adesivo, a palma cai no alto do vidro; no tripé (espelhado), o corpo no mesmo lugar
const BR_AD = encosta(pos(INT, "brody-adesivo", 470, 690, dA - 0.01), 0.93, 0.17, PORTA_A[0] - 0.32 * RG_A);
const ADES_A: V2 = add(ponto(BR_AD, 0.93, 0.17), 0, 0.06 * RG_A);
const BR_S = (() => { const s = pos(INT, "brody-selfie", 470, 690, dA - 0.01, MT("brody-selfie"), true); const corpoAd = ponto(BR_AD, 0.4, 0.5)[0];
  return { ...s, x: s.x + corpoAd - ponto(s, 0.36, 0.5)[0] }; })();
const bFaceA = rosto(BR_S);
const TA = 4.5, T_ADES = 2.2;            // o adesivo bate na pausa antes de «Ninety-six» (o som vai na pausa)
const JAN_D = 39.9, JAN_HP = 407 * PX, JAN: V2 = Wp(917, 261.5, JAN_D);
const deJ: V2 = add(PORTA_A, 520, -380);
const largoA: V2 = [(bFaceA[0] + PORTA_A[0]) / 2, -250];
const camA: Key[] = [
  K(0, add(CAIXA_A, 60, 25), 10.2, -4), K(0.62, add(CAIXA_A, -5, 0), 10.85, -1, "o"),
  K(0.9, add(LED_A, 40, 20), 10.4, 0, "io"),
  K(1.17, PORTA_A, 10.05, 0, "io"), K(1.5, add(PORTA_A, 6, -6), 10.25, 1, "l"),
  K(1.95, largoA, 0.6, 0, "o"), K(2.2, add(largoA, -12, 4), 0.45, -1, "l"),
  K(2.55, add(ADES_A, -60, 40), 6.4, 0, "o"), K(3.55, add(ADES_A, -40, 55), 6.8, 1, "l"),
  K(3.92, deJ, 3.0, 0, "io"),
  ...mergulho(3.92, TA, deJ, 3.0, JAN, JAN_D, JAN_HP).slice(1),
];
const tA12 = quando(camA, 11.5, 3.9), tA13 = quando(camA, 13.2, 3.9);
const noiteFigs = [fig(BR_D), fig(BALDE), fig(TRIPE), fig(como(FR_P0, "frank-esfregao"))];
const sA: Shot = { a: 0, b: TA, hits: [fw("printer")], atmos: { poeira: 16, seed: 4 },
  focus: (t) => (t < 3.92 ? dA : dA + (JAN_D - dA) * lin(t, 3.95, 4.3)),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT, (i) => i === 1 ? { mv: some(4.1, 4.4) } : i === 2 ? { to: tA13 } : {}),
    em(LAV, { life: 0, to: tA12 }),
    H((w, h) => <P.CaixaMoeda w={w} h={h} t0={-0.15} t1={0.6} />, CAIXA_A, dA - 0.02, 0.17 * LW, 0.16 * LAV.hw, { to: tA12 }),
    H((w, h) => <P.Leds w={w} h={h} ts={[0.72, 0.84, 0.96]} pos={[[0.183, 0.5], [0.497, 0.5], [0.817, 0.5]]} cores={["#5cff8a", "#ffb43a", "#4ab8ff"]} />,
      LED_A, dA - 0.02, 0.3 * LW, 0.07 * LAV.hw, { from: 0.6, to: tA12 }),
    H((w, h) => <P.EscotilhaNotas w={w} h={h} t0={fw("printer") - 0.03} />, PORTA_A, dA - 0.02, 2 * RG_A, 2 * RG_A, { from: 1.1, to: tA12 }),
    em(BR_S, { from: 0.9, to: T_ADES }),
    em(BR_AD, { from: T_ADES, to: tA12, mv: pulo(T_ADES) }),
    H((w, h) => <P.Adesivo96 w={w} h={h} t0={T_ADES + 0.02} />, ADES_A, dA - 0.03, 0.62 * RG_A, 0.62 * RG_A, { from: T_ADES, to: tA12 }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-noite" ini={[0.115, 0, 0.115, 0]} abre={[4.05, 4.4]} aparece={[3.92, 4.2]} figs={noiteFigs} />,
      JAN, JAN_D, JAN_HP, { from: 3.9 }),
    H((w, h) => <P.Caixilho w={w} h={h} vs={[0.145, 0.475, 0.72]} hs={[0.28]} some={[4.05, 4.3]} />, JAN, JAN_D - 0.05, 610 * PX * JAN_D / F, 313 * PX * JAN_D / F, { from: 3.9 }),
  ],
  cam: camA };

// =====================================================================================================================
// N · a loja à noite (TA → TN)
// =====================================================================================================================
const TN = 13.32;
// moedas em arco da porta até o balde («Strangers feed it quarters»), e a última que o Frank pega no ar
const arco = (i: number, t0: number, dur: number, S: V2, E: V2, alto: number, d: number, tam: number, fim = true): Layer => {
  const r = P.r01(i, 3);
  return O("moeda", S[0], S[1], d, tam, { from: t0, to: t0 + dur + (fim ? 0 : 0.02), sharp: true,
    mv: (t) => { const u = clamp((t - t0) / dur); const x = (E[0] - S[0]) * u, y = (E[1] - S[1]) * u - alto * 4 * u * (1 - u);
      return { dx: (x * F) / d, dy: (y * F) / d, rot: (t - t0) * (r > 0.5 ? 520 : -520), s: 0.75 + 0.35 * Math.sin(u * Math.PI) }; } });
};
const moedas: Layer[] = [4.45, 4.75, 5.0, 5.3, 5.55, 5.85, 6.2, 6.6, 7.0, 7.45, 7.85].map((t0, i) =>
  arco(i, t0, 0.62, add(PORTA_N, (P.r01(i, 5) - 0.5) * 60, 0), add(BOCA, (P.r01(i, 6) - 0.5) * 40, 0), 260 + 120 * P.r01(i, 7), dN - 0.03, 46));
const pega = arco(20, fw("Oh,") - 0.32, 0.32, PORTA_N, MAO_F, 140, dNp - 0.03, 40);
const brPF = rosto(BR_P), brUF = rosto(BR_U), frF = rosto(FR_E), frPF = rosto(FR_P0), mxF = rosto(MX_S);
const celular: V2 = ponto(TRIPE, 0.5, 0.07);
const PORTAI_D = dNp - 0.05, PORTAI_HP = 245 * PX, PORTAI: V2 = Wp(745, 532.5, PORTAI_D);
const camN: Key[] = [
  K(TA, [0, 0], 0, 0), K(5.25, add(BOCA, -60, -150), 1.6, -1, "io"), K(5.62, add(brPF, 40, 60), 2.6, 0, "io"),
  K(6.2, add(brPF, 55, 70), 2.9, 1, "l"),
  K(6.5, add(brPF, 120, 70), 4.2, 0, "o"), K(7.15, add(brPF, 150, 60), 4.0, -1, "l"),
  K(7.5, [(brPF[0] + celular[0]) / 2, (brPF[1] + celular[1]) / 2 + 90], 3.4, 0, "o"), K(8.2, [(brPF[0] + celular[0]) / 2 + 20, (brPF[1] + celular[1]) / 2 + 95], 3.2, 1, "l"),
  // o Frank à esquerda do centro: o rosto do Brody (sentado à esquerda dele) fica todo fora do quadro, não cortado na borda
  K(8.58, add(frPF, 80, 40), 6.0, 0, "o"), K(9.4, add(frPF, 85, 55), 6.3, -1, "l"),
  K(9.75, add(frF, 80, 90), 6.4, 0, "io"), K(10.85, add(frF, 75, 80), 6.7, 1, "l"),
  K(11.1, add(frF, 70, 70), 7.4, 0, "o"), K(11.55, add(frF, 72, 75), 7.2, 0, "l"),
  K(11.74, add(brUF, 20, 60), 4.9, 0, "o"), K(12.32, add(brUF, 25, 65), 5.1, 0, "l"),
  K(12.62, add(mxF, 0, 140), 2.8, 0, "o"), K(12.86, add(mxF, 5, 120), 3.0, 0, "l"),
  ...mergulho(12.86, TN, add(mxF, 5, 120), 3.0, PORTAI, PORTAI_D, PORTAI_HP).slice(1),
];
// figuras do interior de I (o portal da porta já as mostra)
const dI = DS_INT[2], dIf = DS_INT[3];
const LAV_I = pos(INT, "lavadora", 860, 690, dI, LAVM);
const PORTA_I = vidro(LAV_I), RM_I = rAro(LAV_I);
const MX_G = (() => { const m = pos(INT, "max-gira", 620, 690, dI - 0.01); const fy = ponto(m, 0.88, 0.2)[1] - PORTA_I[1];
  return encosta(m, 0.88, 0.2, PORTA_I[0] - Math.sqrt(Math.max(0, RM_I * RM_I - fy * fy)) + 10); })();
const MX_V = como(MX_G, "max-viseira");
const BR_I = pos(INT, "brody-selfie", 1290, 745, dIf);
const FR_I = pos(INT, "frank-foto", 430, 640, dI);
const interiorFigs = [fig(FR_I), fig(LAV_I), fig(MX_V), fig(BR_I)];
const sN: Shot = { a: TA, b: TN, fade: 0, hits: [fw("not")],
  focus: (t) => (t < 12.86 ? dN : dN + 3 * lin(t, 12.9, 13.2)),
  layers: [FONT, ...nitido(DS_NOI[0] === 10 ? [BG("cen-lav-noite", 10, 1400)] : fatias("cen-lav-noite", DS_NOI)),
    em(BALDE, { life: 0 }), em(TRIPE, { life: 0 }),
    H((w, h) => <P.Rec w={w} h={h} from={fw("camera,")} />, add(celular, 0, -0.06 * TRIPE.hw), dN - 0.04, 0.16 * TRIPE.hw, 0.045 * TRIPE.hw, { from: fw("camera,") }),
    em(BR_D, { life: 0.6, to: fw("I'm") }),
    em(BR_P, { from: fw("I'm"), to: fw("Then"), mv: pulo(fw("I'm")) }),
    H((w, h) => <P.TextoPlaca w={w} h={h} rot={-6} />, ponto(BR_P, 0.59, 0.357), dN - 0.005, 0.2 * larg(BR_P), 0.035 * BR_P.hw, { from: fw("I'm"), to: fw("Then") }),
    em(BR_U, { from: fw("Then"), mv: pulo(fw("Then")) }),
    H((w, h) => <P.PlacaCai w={w} h={h} t0={fw("Then")} />, ponto(BR_P, 0.6, 0.4), dN - 0.03, 0.3 * larg(BR_P), 0.17 * BR_P.hw, { from: fw("Then"), to: fw("Then") + 0.9 }),
    ...moedas, pega,
    em(como(FR_P0, "frank-esfregao"), { to: fw("Oh,") }),
    em(FR_P0, { from: fw("Oh,"), to: fw("all"), mv: pulo(fw("Oh,")) }),
    em(FR_E, { from: fw("all"), to: fw("not") }),
    em(FR_POL, { from: fw("not") }),
    em(CARRO, { life: 0, from: 12.2 }),
    em(MX_S, { from: fw("Today's") - 0.05, mv: (t) => { const e = outC(lin(t, fw("Today's") - 0.05, fw("Today's") + 0.22)); return { dy: ((1 - e) * MX_S.hw * 0.75 * F) / MX_S.d }; } }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-interior" ini={[0, 0.227, 0, 0.227]} abre={[12.95, 13.2]} aparece={[12.8, 12.95]} figs={interiorFigs} />,
      PORTAI, PORTAI_D, PORTAI_HP, { from: 12.75 }),
  ],
  cam: camN };

// =====================================================================================================================
// I · interior de dia (TN → TM): quem é quem e o medidor
// =====================================================================================================================
const TM = 19.3;
const FR_B = como(FR_I, "frank-bolso"), MXGF = rosto(MX_V), brIF = rosto(BR_I), frIF = rosto(FR_I);
const BOARD_D = DS_INT[1], BOARD: V2 = Wp(470, 218, BOARD_D), BOARD_HP = 290;
const etq = (nome: string, papel: string, cor: string, p: Pos, de: number, ate: number, dy: number) =>
  H((w, h) => <P.Etiqueta w={w} h={h} nome={nome} papel={papel} cor={cor} from={de} />, add(rosto(p), 0, dy), p.d - 0.02, 0.78 * p.hw, 0.2 * p.hw, { from: de, to: ate });
const valor = (t: number) => t < fw("they're") ? 0.05 * Math.sin(t * 5) : t < fw("both") ? -0.88 * outC(lin(t, fw("they're"), fw("they're") + 0.15))
  : t < fw("right.", 2) ? -0.88 + 1.76 * outC(lin(t, fw("both"), fw("both") + 0.09)) : 0.88 - 0.88 * outC(lin(t, fw("right.", 2), fw("right.", 2) + 0.25)) + 0.06 * Math.sin(t * 38);
const camI: Key[] = [
  K(TN, [0, 0], 0, 0), K(13.75, add(brIF, -40, 100), 2.8, 1, "o"), K(14.5, add(brIF, -50, 110), 3.1, 0, "l"),
  K(14.95, add(frIF, 30, 130), 6.8, 0, "o"), K(15.9, add(frIF, 35, 150), 7.1, -1, "l"),
  K(16.2, add(frIF, 20, 220), 7.6, 0, "o"), K(16.85, add(frIF, 25, 210), 7.4, 0, "l"),
  K(17.2, add(MXGF, 60, 90), 6.6, 0, "o"), K(17.7, add(MXGF, 80, 100), 6.8, 1, "l"),
  K(18.0, add(PORTA_I, -60, -20), 7.4, 0, "o"), K(18.55, add(PORTA_I, -50, -10), 7.6, -1, "l"),
  ...mergulho(18.62, TM + 0.2, add(PORTA_I, -50, -10), 7.6, BOARD, BOARD_D, BOARD_HP),
];
const tI11 = quando(camI, 11.2, 18.6);
const sI: Shot = { a: TN, b: TM + 0.2, fade: 0, hits: [fw("both")], atmos: { poeira: 14, seed: 9, raios: { x: 0.62, ang: 22, forca: 0.3 } },
  focus: (t) => (t < 13.55 ? 12 : t < 14.6 ? dIf : t < 18.6 ? dI : dI + (BOARD_D - dI) * lin(t, 18.7, 19.1)),
  layers: [FONT, ...nitido(fatias("cen-lav-interior", DS_INT)),
    em(FR_I, { to: fw("Past") }), em(FR_B, { from: fw("Past"), mv: pulo(fw("Past")), to: tI11 }),
    em(LAV_I, { life: 0, to: tI11 }),
    ...MOSTRADOR(PORTA_I[0], PORTA_I[1], dI - 0.02, 2 * RM_I * 845 / 826, valor, { from: fw("And", 1) - 0.12, to: tI11 }),
    em(MX_V, { to: fw("And", 1) - 0.12 }), em(MX_G, { from: fw("And", 1) - 0.12, mv: pulo(fw("And", 1) - 0.12), to: tI11 }),
    em(BR_I, { to: 18.6 }),
    etq("BRODY", "sells the dream", P.COR.BRODY, BR_I, fw("Brody") + 0.05, fw("Frank") - 0.1, -0.2 * BR_I.hw),
    etq("FRANK", "ex-owner", P.COR.FRANK, FR_I, fw("Frank"), fw("Past"), -0.24 * FR_I.hw),
    etq("MAX", "the numbers guy", P.COR.MAX, MX_V, fw("I", 1) - 0.1, fw("And", 1) + 0.1, -0.2 * MX_V.hw),
  ],
  cam: camI };

// =====================================================================================================================
// M · o mural de cortiça (TM → TI2): o papel de prova, legível, com a fonte nele
// =====================================================================================================================
const TI2 = 23.12;
const MUR_W = 2700, MUR_H = 1560;
const MX_A = { src: "max-aponta", x: 0, y: 0, d: 10, hw: 1300 } as Pos;
const MX_AM: Pos = (() => { const tip: V2 = [(0.42 - 0.5) * MUR_W - 20, (0.15 - 0.5) * MUR_H + 0.27 * 0.44 * MUR_H + 40];
  const b = { ...MX_A, y: tip[1] + 0.8 * MX_A.hw }; return { ...b, x: b.x + tip[0] - ponto(b, 0.95, 0.2)[0] }; })();
const sM: Shot = { a: TM, b: TI2 + 0.15, fade: 0.35, hits: [fw("two")],
  focus: 10,
  layers: [FONT,
    H((w, h) => <P.Mural w={w} h={h} circula={fw("two")} sublinha={fw("owner")} papel={[0.42, 0.15, 0.36, 0.44]} />, [0, 0], 10, MUR_W, MUR_H),
    em(MX_AM, { life: 0.6, shadow: false, sharp: true }),
  ],
  cam: [K(TM - 0.4, [120, -160], 0.4, -2), K(TM, [150, -130], 0.9, -1, "o"), K(20.4, [190, -105], 1.4, 0, "io"),
    K(21.1, [200, -100], 1.5, 0, "l"), K(21.35, [215, -95], 1.7, 0, "o"), K(21.95, [-120, -40], 0.1, 0, "io"), K(22.55, [-100, -45], 0.2, 1, "l"),
    K(23.3, [210, -110], 1.6, 0, "io")] };

// =====================================================================================================================
// I2 · recuo: o maço nos braços do Brody, o Frank pinça e vira papel (TI2 → TR)
// =====================================================================================================================
const TR = 26.0;
const BR_O = pos(INT, "brody-ouve", 760, 760, dIf), BR_DIN = como(BR_O, "brody-dinheiro"), BR_SU = como(BR_O, "brody-susto");
const FR_BR = pos(INT, "frank-bracos", 1065, 745, dIf - 0.01, MT("frank-bracos"), true), FR_PA = como(FR_BR, "frank-papel");
const brOF = rosto(BR_O), frBF = rosto(FR_BR), papelF = ponto(FR_PA, 0.105, 0.24);
const MACO_ALVO = ponto(BR_DIN, 0.47, 0.33);
const sI2: Shot = { a: TI2, b: TR + 0.15, fade: 0.3, atmos: { poeira: 12, seed: 21 },
  focus: (t) => (t < 23.3 ? BOARD_D : dIf),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT),
    em(BR_O, { to: fw("seventy-seven", 1) }),
    em(BR_DIN, { from: fw("seventy-seven", 1), to: fw("On", 2), mv: pulo(fw("seventy-seven", 1)) }),
    em(BR_SU, { from: fw("On", 2), mv: pulo(fw("On", 2)) }),
    O("maco-notas", MACO_ALVO[0], MACO_ALVO[1], dIf - 0.03, 0.2 * BR_O.hw, { from: 23.3, to: fw("seventy-seven", 1),
      mv: (t) => { const u = lin(t, 23.3, fw("seventy-seven", 1)); return { dy: (-(1 - u * u) * 900 * F) / dIf, rot: (1 - u) * 40 }; } }),
    T("$77,000 / year", brOF[0] + 40, brOF[1] - 0.2 * BR_O.hw, dIf - 0.04, 74, fw("seventy-seven", 1) + 0.05, YELLOW, 0, fw("On", 2)),
    H((w, h) => <P.Puf w={w} h={h} t0={fw("On", 2)} />, MACO_ALVO, dIf - 0.05, 0.4 * BR_O.hw, 0.4 * BR_O.hw, { from: fw("On", 2), to: fw("On", 2) + 0.6 }),
    em(FR_BR, { to: fw("On", 2) }), em(FR_PA, { from: fw("On", 2), mv: pulo(fw("On", 2)) }),
    H((w, h) => <P.NoPapel w={w} h={h} from={fw("On", 2) + 0.1} />, papelF, dIf - 0.03, 0.15 * larg(FR_PA), 0.2 * FR_PA.hw, { from: fw("On", 2) }),
  ],
  cam: [K(TI2 - 0.3, add(BOARD, 40, 30), 7.6, 1), K(TI2, add(BOARD, 20, 20), 7.0, 0, "l"), K(23.6, add(brOF, 40, 120), 2.3, 0, "o"),
    K(24.2, add(brOF, 60, 135), 2.0, -1, "l"), K(24.9, [(brOF[0] + frBF[0]) / 2, brOF[1] + 150], 1.4, 0, "io"), K(25.28, [(brOF[0] + frBF[0]) / 2 + 20, brOF[1] + 160], 1.5, 0, "l"),
    K(25.62, add(papelF, -40, 60), 5.6, 0, "o"), K(26.3, add(papelF, -60, 70), 5.3, 1, "l")] };

// =====================================================================================================================
// R · a fileira de três lavadoras (TR → TT): «?» nos vidros, as três portas, a nota que voa, o Max abre a terceira
// =====================================================================================================================
const TT = 35.55;
const dR = DS_INT[2];
const W2 = pos(INT, "lavadora", 650, 650, dR, LAVM), LWR = larg(W2);
const W1 = { ...W2, x: W2.x - LWR }, W3 = { ...W2, x: W2.x + LWR };
const G1 = vidro(W1), G2 = vidro(W2), G3 = vidro(W3), RGR = rVidro(W2);
const W3A = aberta(W3), TAMBOR_C = ponto(W3A, 0.62, 0.475), R_TAMB = 0.235 * W3A.hw;
const mx = (src: string, fx: number, fy: number, alvoX: number) => encosta(pos(INT, src, 650, 650, dR - 0.01), fx, fy, alvoX);
const MX_E3 = mx("max-escreve", 0.93, 0.1, G3[0] - 0.1 * RGR), MX_E1 = mx("max-escreve", 0.93, 0.1, G1[0] - 0.1 * RGR);
const MX_P1 = mx("max-aponta", 0.95, 0.2, G1[0] - 0.95 * RGR), MX_P2 = mx("max-aponta", 0.95, 0.2, G2[0] - 0.95 * RGR);
const MX_GU = mx("max-guardanapo", 0.8, 0.2, G3[0] - 1.6 * RGR), MX_PO = mx("max-porta", 0.9, 0.3, W3A.x - larg(W3A) / 2 + 0.06 * larg(W3A));
const BR_R = pos(INT, "brody-susto", 1235, 660, dR - 0.01), FR_R = pos(INT, "frank-pega", 1395, 655, dR - 0.01);
// o Max anda (desliza com pulinho) da posição da pose anterior até a sua
const anda = (de: number, a: number, x0: number, x1: number) => (t: number) => { const e = outC(lin(t, de, de + a)); return { dx: ((1 - e) * (x0 - x1) * F) / dR, dy: (-Math.abs(Math.sin(e * Math.PI * 2)) * 40 * (1 - e) * F) / dR }; };
const tQ = [26.2, 26.55, 26.9];                                  // os três «?»
const escreveX = (t: number) => { const u = lin(t, 26.12, 26.95); return MX_E3.x + (MX_E1.x - MX_E3.x) * u; };
const tNota = fw("prints", 2), tAbre = fw("Let's");
const camR: Key[] = [
  K(TR - 0.3, add(G3, 120, 120), 1.6, 2), K(TR + 0.15, add(G3, 60, 110), 2.2, 0, "o"), K(27.05, add(G1, 80, 100), 2.4, 0, "io"),
  K(27.4, add(G1, 60, 80), 2.6, 0, "l"),
  // câmera a cz ≤ 5,6 (era 7,6–8,0): colada nos vidros, a soma das camadas estourava a memória de desenho do Chrome e o
  // quadro saía preto de 30 a 33,7 s em escala cheia (bissecção de 10/12: tirar qualquer uma de quatro peças resolvia).
  // Mais longe, cada promessa mostra o Max inteiro + a porta com o objeto (crítico de fora, 10/12).
  K(27.85, add(G1, -230, 40), 5.2, 0, "o"), K(29.8, add(G1, -210, 30), 5.6, 1, "l"),
  K(30.35, add(G2, -250, 40), 5.2, 0, "o"), K(31.8, add(G2, -230, 35), 5.5, -1, "l"),
  K(32.4, add(G3, -250, 50), 5.0, 0, "o"), K(33.55, add(G3, -230, 50), 5.3, 1, "l"),
  K(34.0, add(G3, 220, 40), 3.6, 0, "o"), K(34.6, add(G3, 200, 35), 3.4, 0, "l"),
  K(34.95, add(TAMBOR_C, -40, 20), 6.2, 0, "o"),
  ...mergulho(35.0, TT, add(TAMBOR_C, -40, 20), 6.2, TAMBOR_C, dR - 0.03, (2.4 * R_TAMB * F) / (dR - 0.03)).slice(1),
];
const sR: Shot = { a: TR, b: TT, fade: 0.25, atmos: { poeira: 12, seed: 31 },
  focus: (t) => (t < 26.1 ? 12 : dR),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT).slice(0, 3),
    em(W1, { life: 0 }), em(W2, { life: 0 }), em(W3, { life: 0, to: tAbre }), em(W3A, { life: 0, from: tAbre, mv: pulo(tAbre) }),
    H((w, h) => <P.ContaLupa w={w} h={h} from={27.35} />, G1, dR - 0.02, 2 * RGR, 2 * RGR, { from: 27.3 }),
    H((w, h) => <P.Terno w={w} h={h} from={29.9} />, G2, dR - 0.02, 2 * RGR, 2 * RGR, { from: 29.85 }),
    H((w, h) => <P.Adesivo96 w={w} h={h} t0={fw("ninety-six", 2)} rot={8} />, add(G2, 0.35 * RGR, -0.45 * RGR), dR - 0.035, 0.55 * RGR, 0.55 * RGR, { from: fw("ninety-six", 2) }),
    H((w, h) => <P.Guardanapo w={w} h={h} from={31.95} />, G3, dR - 0.02, 2 * RGR, 2 * RGR, { from: 31.9, to: tAbre }),
    ...[G1, G2, G3].map((g, i) => H((w, h) => <P.Risco w={w} h={h} t0={tQ[2 - i]} />, add(g, 0.05 * RGR, -0.05 * RGR), dR - 0.04, 1.0 * RGR, 1.4 * RGR,
      { from: tQ[2 - i], to: i === 2 ? tAbre : undefined })),
    em(MX_E3, { from: TR - 0.2, to: 26.95, mv: (t) => ({ dx: ((escreveX(t) - MX_E3.x) * F) / dR, dy: (-Math.abs(Math.sin(t * 9)) * 18 * F) / dR }) }),
    em(MX_P1, { from: 26.95, to: 29.95, mv: anda(26.95, 0.3, MX_E1.x, MX_P1.x) }),
    em(MX_P2, { from: 29.95, to: 31.9, mv: anda(29.95, 0.3, MX_P1.x, MX_P2.x) }),
    em(MX_GU, { from: 31.9, to: tAbre, mv: anda(31.9, 0.3, MX_P2.x, MX_GU.x) }),
    em(MX_PO, { from: tAbre, mv: pulo(tAbre) }),
    em(BR_R, { from: 32.6 }), em(FR_R, { from: 32.6 }),
    // a nota que a lavadora «imprime»: sai do vidro, passa entre as mãos do Brody e do Frank e voa para fora
    O("nota-dolar", G3[0], G3[1], dR - 0.05, 0.18 * W3.hw, { from: tNota, to: tNota + 1.0, sharp: true,
      mv: (t) => { const u = lin(t, tNota, tNota + 1.0), tgt = ponto(FR_R, 0.0, 0.05); const x = (tgt[0] - G3[0] + 500) * u, y = (tgt[1] - G3[1]) * u - 260 * Math.sin(u * Math.PI);
        return { dx: (x * F) / dR, dy: (y * F) / dR, rot: u * 540, s: 0.6 + 0.6 * u }; } }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-tambor" ini={{ x: 0.5, y: 0.5, r: 1 / 2.4 }} abre={[35.05, TT - 0.05]} aparece={[34.95, 35.15]} />,
      TAMBOR_C, dR - 0.03, (2.4 * R_TAMB * F) / (dR - 0.03), { from: 34.9 }),
  ],
  cam: camR };

// =====================================================================================================================
// T · dentro do tambor (TT → TP): bolhas; mergulho pelo vidro até a parede do Max
// =====================================================================================================================
const TP = 36.05;
const VID_D = 9.95, VID_HP = 836 * PX, VIDRO_T: V2 = Wp(776, 440, VID_D);
// P · a parede do Max (ladrilho fatiado com a parede achatada numa só distância)
const DS_PAR = [40, 38.6, 38.2, 14.89, 6.0], dP = 38.2;
const MX_B = { src: "max-bate", ...(() => { const [x, y] = Wp(600, 700, dP); return { x, y }; })(), d: dP - 0.05, hw: 440 * PX * dP / F } as Pos;
const PALMA = ponto(MX_B, 0.93, 0.15);
const CW = 215 * PX * dP / F, CH = CW * 816 / 1074;
const C2: V2 = add(PALMA, 0.36 * CW, 0.22 * CH), C1: V2 = Wp(860, 245, dP);
const FOTO_W = 0.36 * CW, FOTO_H = FOTO_W / 1.5;
const FOTO: V2 = [C2[0] - CW / 2 + 0.56 * CW + FOTO_W / 2, C2[1] - CH / 2 + 0.48 * CH + FOTO_H / 2];   // a foto abaixo do «CASE #002»
const tBate = 36.42;
const sT: Shot = { a: TT, b: TP, fade: 0, focus: 8,
  layers: [FONT, BG("cen-lav-tambor", 10, 1400),
    H((w, h) => <P.Bolhas w={w} h={h} n={18} seed={7} />, [0, 120], 7.5, 1500, 900, { sharp: false }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-max-parede" ini={{ x: 0.5, y: 0.5, r: 380 / 836 }} abre={[35.7, TP - 0.03]} aparece={[35.6, 35.75]} />,
      VIDRO_T, VID_D, VID_HP)],
  cam: [K(TT, [0, 0], 0, 0), K(35.68, [0, -15], 0.5, 0, "o"), ...mergulho(35.68, TP, [0, -15], 0.5, VIDRO_T, VID_D, VID_HP).slice(1)] };

// =====================================================================================================================
// P · a parede do Max (TP → TF): o cartão do caso batido na pausa; mergulho na foto do cartão
// =====================================================================================================================
const TF = 38.78;
// a fachada (F): quem está nela e a placa (a foto do cartão já mostra a cena)
const dF = 6.0;
const BR_F = pos(FAC, "brody-ouve", 420, 885, dF), BR_M = como(BR_F, "brody-mede");
const MX_F = pos(FAC, "max-aponta", 925, 850, dF - 0.01), MX_FV = como(MX_F, "max-viseira");
const PLACA = pos(FAC, "placa-vende", 1190, 880, dF - 0.02, 1.75);
const PL_C = ponto(PLACA, 0.575, 0.36), PL_W = 0.61 * larg(PLACA), PL_H = 0.32 * PLACA.hw;
const DS_FAC = [40, 27, 25.46, 12.48, 6.0];
const placaPx = (() => { const [x, y] = [PL_C[0] * F / dF / PX + 768, PL_C[1] * F / dF / PX + 512]; return { x, y, w: PL_W * F / dF / PX, h: PL_H * F / dF / PX }; })();
const fachadaDentro = (vira: number) => (
  <div style={{ position: "absolute", left: placaPx.x - placaPx.w / 2, top: placaPx.y - placaPx.h / 2, width: placaPx.w, height: placaPx.h }}>
    <P.PlacaPreco w={placaPx.w} h={placaPx.h} vira={vira} pergunta={1e9} />
  </div>
);
const fachadaFigs = [fig(BR_F), fig(MX_F), fig(PLACA)];
const camP: Key[] = [
  K(TP, [0, 0], 0, 0), K(36.38, add(PALMA, 40, 60), 9.5, 0, "o"), K(37.1, add(PALMA, 60, 70), 11.0, -1, "l"),
  K(37.7, add(FOTO, -40, 10), 21.5, 0, "io"), K(37.98, add(FOTO, -30, 8), 22.5, 0, "l"),
  ...mergulho(37.98, TF, add(FOTO, -30, 8), 22.5, FOTO, dP - 0.07, (FOTO_H * F) / (dP - 0.07)).slice(1),
];
// a mesa e o tapete da frente: a câmera passa por eles no avanço (some quando a câmera chega perto da fatia)
const tP3 = quando(camP, 14.6, TP), tP4 = quando(camP, 5.7, TP);
const sP: Shot = { a: TP, b: TF, fade: 0, hits: [tBate], atmos: { poeira: 10, seed: 41 },
  focus: (t) => (t < 37.9 ? dP : dP),
  layers: [FONT, ...nitido(fatias("cen-max-parede", DS_PAR, (i) => (i === 3 ? { to: tP3 } : i === 4 ? { to: tP4 } : {}))),
    H((w, h) => <P.Cartao w={w} h={h} num="CASE #001" nome="THE CAR WASH" />, C1, dP - 0.06, CW, CH),
    H((w, h) => <P.Cartao w={w} h={h} num="CASE #002" nome="THE LAUNDROMAT" from={tBate} rot={0} pista={fw("Clue")}
      foto={<div style={{ position: "absolute", left: 0.56 * w, top: 0.48 * h, width: 0.36 * w, height: 0.24 * w, boxShadow: "0 0 0 " + 0.012 * w + "px #fbf8ef, 0 4px 8px rgba(0,0,0,.45)" }}>
        <P.PortalJ w={0.36 * w} h={0.24 * w} bg="cen-lav-fachada" ini={[0, 0, 0, 0]} abre={[0, 0]} figs={fachadaFigs} dentro={fachadaDentro(1e9)} /></div>} />,
      C2, dP - 0.07, CW, CH, { from: tBate }),
    em(MX_B, { life: 0.7, from: 36.05, mv: (t) => ({ dy: ((1 - outC(lin(t, 36.08, 36.3))) * 0.7 * MX_B.hw * F) / MX_B.d }) }),
  ],
  cam: camP };

// =====================================================================================================================
// F · a fachada ao entardecer (TF → FIM): o preço que vira, «+30%», o Brody mede a vitrine, «?»
// =====================================================================================================================
const brFF = rosto(BR_F), mxFF = rosto(MX_F);
const sF: Shot = { a: TF, b: FIM, fade: 0, hits: [fw("thirty")], atmos: { poeira: 16, seed: 51, raios: { x: 0.86, ang: 26, forca: 0.35 } },
  focus: (t) => (t < 39.0 ? 6 : 6),
  layers: [FONT, ...nitido(fatias("cen-lav-fachada", DS_FAC)),
    em(PLACA, { life: 0 }),
    H((w, h) => <P.PlacaPreco w={w} h={h} vira={fw("thirty")} pergunta={acha("buy?").end} />, PL_C, dF - 0.03, PL_W, PL_H),
    H((w, h) => <P.Seta30 w={w} h={h} t0={fw("thirty") + 0.02} />, add(PL_C, 0.05 * PL_W, 0.78 * PL_H), dF - 0.04, 0.55 * PL_W, 0.22 * PL_W, { from: fw("thirty") }),
    em(MX_F, { to: fw("So") }), em(MX_FV, { from: fw("So"), mv: pulo(fw("So")) }),
    em(BR_F, { to: fw("So") }), em(BR_M, { from: fw("So"), mv: pulo(fw("So")) }),
  ],
  cam: [K(TF, [0, 0], 0, 0), K(39.45, add(PL_C, -180, 0), 2.2, 0, "o"), K(40.1, add(PL_C, -170, -5), 2.4, 1, "l"),
    K(40.5, add(mxFF, 120, 20), 2.0, 0, "io"), K(41.4, add(mxFF, 130, 30), 1.9, -1, "l"),
    // os três no quadro: o Brody mede, o Max pergunta, a placa com o preço
    K(41.95, [(brFF[0] + PL_C[0]) / 2, brFF[1] + 120], 1.3, 0, "o"), K(42.9, [(brFF[0] + PL_C[0]) / 2 + 15, brFF[1] + 125], 1.5, 1, "l"),
    K(FIM, [(brFF[0] + PL_C[0]) / 2, -40], 0.6, 0, "io")] };

export const SHOTS: Shot[] = [sA, sN, sI, sM, sI2, sR, sT, sP, sF];
