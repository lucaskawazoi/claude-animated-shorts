// Capítulo 1 do episódio «laundromat» do «The Economics Of» (filme em camadas, 1920×1080): falas abre-1 … pista1-1,
// 0,06–46,28 s (tempos absolutos da voz do episódio, palavras-episodio.json). É a amostra (amostra.tsx, vista pelo Lucas na
// Ilha EO12) refeita no tempo da voz nova (3 % mais lenta), com o que mudou depois de ele ver a amostra (10/12 18h21: cada
// vídeo independente): «feed the machines quarters»; «Frank ran one for twelve years. Past tense.» (a foto que o Frank segura
// é da lavanderia dele: frank-foto-lav); um cartão só na parede, «TODAY'S CASE · THE LAUNDROMAT»; e o fim, que em vez de
// parar na fachada mergulha pela porta de vidro dela no interior (cen-lav-interior, onde abre o capítulo 2, câmera em [0, 0]).
// A câmera move, pousa e segura (regra de 10/12 16h21): cada chegada para num tamanho que se lê e fica 0,3–1,8 s; na conta do
// Max (o medidor, o papel de prova, a placa que vira) fica travada.
//   A  interior: macro da moeda entrando na fenda → a escotilha imprime dinheiro («printer») → o Brody no tripé → adesivo
//      «96%» no vidro → mergulho pela vitrine, que vira noite
//   N  a loja à noite: moedas voando até o balde do Brody, que dorme; ele senta com a placa para o celular; o Frank pega a
//      moeda no ar na porta («not» for you); o Brody trava; o Max surge do carrinho → mergulho pela porta
//   I  interior de dia: quem é quem (etiquetas); o Frank olha a foto da lavanderia dele e a guarda no bolso («Past tense»);
//      o Max gira a escotilha que vira o medidor MONEY PIT ↔ MONEY PRINTER («both») → mergulho no mural de cortiça
//   M  o mural: o papel de prova da BizBuySell («two» hundred eighty-seven)
//   I2 recuo: o maço cai nos braços do Brody ($77,000/year); o Frank pinça e vira papel («On paper»)
//   R  a fileira de três lavadoras: o Max risca «?» nos vidros; portas 1, 2 e 3; a nota que voa; o Max abre a 3 → mergulho
//   T  dentro do tambor (bolhas) → mergulho pelo vidro
//   P  a parede do Max: o cartão «TODAY'S CASE · THE LAUNDROMAT» batido (pancada na pausa) → mergulho na foto do cartão
//   F  a fachada ao entardecer: a placa vira de $220,000 · 2021 para $287,000 · 2025, «+30%» («thirty»); «?» no preço; o
//      Brody mede a vitrine, o Max convida, a porta de vidro abre → mergulho no interior (fim do capítulo)
// O Estouro no «case.», o aviso «Fictional characters · real numbers» e a legenda ficam na composição (index-episodio.tsx).
import React from "react";
import type { Key, Layer, Mv, Shot } from "./motor";
import { BG, BGP, F, K, O, T, YELLOW, clamp, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, nitido, FONT, DS_INT, DIM, asp } from "./camadas";
import type { Fig, V2 } from "./camadas";
import { MOSTRADOR } from "./mostrador";
import * as P from "./pecas";
import { PortaDupla } from "./pecas1";
import PAL from "./palavras-episodio.json";
import CX from "./caixas.json";

// ---------- tempo da voz (só as palavras deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem: string; trecho?: string };
export const B1 = 46.28;                                  // início do capítulo 2 (pista1-2)
export const WS = (PAL as Wd[]).filter((w) => w.start < B1);
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;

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
// instante em que a câmera passa de z (para tirar camadas que ela atravessa)
const quando = (ks: Key[], z: number, desde: number) => { for (let i = 1; i < ks.length; i++) if (ks[i][0] >= desde && ks[i][3] >= z && ks[i - 1][3] < z) { const a = ks[i - 1], b = ks[i]; return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]); } return 1e9; };
const some = (a: number, b: number) => (t: number) => ({ o: 1 - lin(t, a, b) });
// pulo de entrada (escala) e vaivém de quem anda
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.18 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
const add = (v: V2, dx: number, dy: number): V2 => [v[0] + dx, v[1] + dy];
// peça em HTML com centro c de mundo (o H do kit recebe x e y separados)
const H = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => H0(node, c[0], c[1], d, ww, hw, extra);

// ---------- a câmera move, pousa e segura ----------
// chega em t0 (curva e) e fica até t1: um respiro de 4 px e 0,05 de avanço; trava = parada de verdade (a conta do Max)
const pousa = (t0: number, t1: number, alvo: V2, z: number, r = 0, e: Key[5] = "o", trava = false): Key[] =>
  [K(t0, alvo, z, r, e), K(t1, trava ? alvo : add(alvo, 4, 3), trava ? z : z + 0.05, r, "l")];
// mergulho que parte da última chave (posição e avanço dela)
const mergulhaDe = (ks: Key[], t1: number, alvo: V2, d: number, hp: number): Key[] => {
  const k = ks[ks.length - 1]; return mergulho(k[0], t1, [k[1], k[2]], k[3], alvo, d, hp).slice(1);
};

// ---------- a lavadora (2,25 m, máquina comercial grande: o adesivo bate na altura da mão do Brody) ----------
const LAVM = 2.25;
const vidro = (L: Pos): V2 => ponto(L, 0.515, 0.451);              // centro do vidro da porta
const rVidro = (L: Pos) => 0.17 * L.hw, rAro = (L: Pos) => 0.25 * L.hw;
// a lavadora aberta casada com a fechada (mesmo aro): centro desloca (−102, −32) px da imagem, altura 1204 px
const aberta = (L: Pos): Pos => { const k = L.hw / 1272; return { ...L, src: "lavadora-aberta", x: L.x - 102 * k, y: L.y, hw: 1204 * k }; };

// =====================================================================================================================
// N · posições da noite (o portal da vitrine em A já mostra esta cena com o Brody dormindo)
// =====================================================================================================================
const dN = 10, dNp = 10;                                      // a noite fica plana em d = 10, como na amostra aprovada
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
const TA = 5.09, T_ADES = 2.62;          // o adesivo bate na pausa entre «slot.» e «Ninety-six» (o som vai na pausa)
const JAN_D = 39.9, JAN_HP = 407 * PX, JAN: V2 = Wp(917, 261.5, JAN_D);
const deJ: V2 = add(PORTA_A, 520, -380);
const largoA: V2 = [(bFaceA[0] + PORTA_A[0]) / 2, -250];
const camA0: Key[] = [
  K(0, add(CAIXA_A, 60, 25), 10.2, -4), K(0.71, add(CAIXA_A, -5, 0), 10.85, -1, "o"),   // a moeda entra na fenda
  K(1.02, add(LED_A, 40, 20), 10.4, 0, "io"),                                             // os botões acendem
  ...pousa(1.34, 1.76, PORTA_A, 10.05, 0, "io"),                                          // «printer»: a escotilha imprime
  ...pousa(2.27, 2.6, largoA, 0.6, -1),                                                   // recuo: o Brody no tripé
  ...pousa(2.98, 4.03, add(ADES_A, -50, 48), 6.6, 1),                                     // «Ninety-six percent succeed»
  K(4.45, deJ, 3.0, 0, "io"),
];
const camA: Key[] = [...camA0, ...mergulhaDe(camA0, TA, JAN, JAN_D, JAN_HP)];
const tA12 = quando(camA, 11.5, 4.4), tA13 = quando(camA, 13.2, 4.4);
const noiteFigs = [fig(BR_D), fig(BALDE), fig(TRIPE), fig(como(FR_P0, "frank-esfregao"))];
const sA: Shot = { a: 0, b: TA, hits: [fw("printer")], atmos: { poeira: 16, seed: 4 },
  focus: (t) => (t < 4.45 ? dA : dA + (JAN_D - dA) * lin(t, 4.48, 4.86)),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT, (i) => i === 1 ? { mv: some(4.64, 4.97) } : i === 2 ? { to: tA13 } : {}),
    em(LAV, { life: 0, to: tA12 }),
    H((w, h) => <P.CaixaMoeda w={w} h={h} t0={-0.15} t1={0.68} />, CAIXA_A, dA - 0.02, 0.17 * LW, 0.16 * LAV.hw, { to: tA12 }),
    H((w, h) => <P.Leds w={w} h={h} ts={[0.82, 0.95, 1.08]} pos={[[0.183, 0.5], [0.497, 0.5], [0.817, 0.5]]} cores={["#5cff8a", "#ffb43a", "#4ab8ff"]} />,
      LED_A, dA - 0.02, 0.3 * LW, 0.07 * LAV.hw, { from: 0.7, to: tA12 }),
    H((w, h) => <P.EscotilhaNotas w={w} h={h} t0={fw("printer") - 0.03} />, PORTA_A, dA - 0.02, 2 * RG_A, 2 * RG_A, { from: fw("printer") - 0.1, to: tA12 }),
    em(BR_S, { from: 1.02, to: T_ADES }),
    em(BR_AD, { from: T_ADES, to: tA12, mv: pulo(T_ADES) }),
    H((w, h) => <P.Adesivo96 w={w} h={h} t0={T_ADES + 0.02} />, ADES_A, dA - 0.03, 0.62 * RG_A, 0.62 * RG_A, { from: T_ADES, to: tA12 }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-noite" ini={[0.115, 0, 0.115, 0]} abre={[4.58, 4.97]} aparece={[4.45, 4.75]} figs={noiteFigs} />,
      JAN, JAN_D, JAN_HP, { from: 4.43 }),
    H((w, h) => <P.Caixilho w={w} h={h} vs={[0.145, 0.475, 0.72]} hs={[0.28]} some={[4.58, 4.86]} />, JAN, JAN_D - 0.05, 610 * PX * JAN_D / F, 313 * PX * JAN_D / F, { from: 4.43 }),
  ],
  cam: camA };

// =====================================================================================================================
// N · a loja à noite (TA → TN)
// =====================================================================================================================
const TN = 15.04;
// moedas em arco da porta até o balde («Strangers feed the machines quarters»), e a última que o Frank pega no ar
const arco = (i: number, t0: number, dur: number, S: V2, E: V2, alto: number, d: number, tam: number, fim = true): Layer => {
  const r = P.r01(i, 3);
  return O("moeda", S[0], S[1], d, tam, { from: t0, to: t0 + dur + (fim ? 0 : 0.02), sharp: true,
    mv: (t) => { const u = clamp((t - t0) / dur); const x = (E[0] - S[0]) * u, y = (E[1] - S[1]) * u - alto * 4 * u * (1 - u);
      return { dx: (x * F) / d, dy: (y * F) / d, rot: (t - t0) * (r > 0.5 ? 520 : -520), s: 0.75 + 0.35 * Math.sin(u * Math.PI) }; } });
};
const moedas: Layer[] = [5.05, 5.4, 5.75, 6.08, 6.4, 6.72, 7.05, 7.45, 7.85, 8.35, 8.85].map((t0, i) =>
  arco(i, t0, 0.62, add(PORTA_N, (P.r01(i, 5) - 0.5) * 60, 0), add(BOCA, (P.r01(i, 6) - 0.5) * 40, 0), 260 + 120 * P.r01(i, 7), dN - 0.03, 46));
const pega = arco(20, fw("Oh,") - 0.32, 0.32, PORTA_N, MAO_F, 140, dNp - 0.03, 40);
const brPF = rosto(BR_P), brUF = rosto(BR_U), frF = rosto(FR_E), frPF = rosto(FR_P0), mxF = rosto(MX_S);
const celular: V2 = ponto(TRIPE, 0.5, 0.07);
const PORTAI_D = dNp - 0.05, PORTAI_HP = 245 * PX, PORTAI: V2 = Wp(745, 532.5, PORTAI_D);
const camN0: Key[] = [
  K(TA, [0, 0], 0, 0),
  K(6.27, add(BOCA, -60, -150), 1.6, -1, "io"),                                          // «feed the machines quarters»: o balde
  ...pousa(6.69, 7.27, add(brPF, 45, 65), 2.7, 1, "io"),                                 // «while you sleep»: o Brody dorme
  ...pousa(7.61, 8.17, add(brPF, 130, 65), 4.1, -1),                                     // «I'm buying one»: a placa
  // «on camera»: o Brody e o celular no quadro (ele não sai do quadro enquanto fala)
  ...pousa(8.52, 9.31, [(brPF[0] + celular[0]) / 2 + 10, (brPF[1] + celular[1]) / 2 + 92], 3.3, 0),
  // o Frank à esquerda do centro: o rosto do Brody (sentado à esquerda dele) fica todo fora do quadro, não cortado na borda
  ...pousa(9.71, 10.85, add(frPF, 82, 48), 6.15, -1),                                    // «Oh, it prints money»: pega a moeda
  ...pousa(11.26, 12.27, add(frF, 78, 85), 6.55, 1, "io"),                               // «all right. Just»: no esfregão
  ...pousa(12.51, 13.05, add(frF, 71, 72), 7.3, 0),                                      // «not for you»: o polegar
  ...pousa(13.27, 13.87, add(brUF, 22, 62), 5.0, 0),                                     // «Then for who?»: o Brody trava
  ...pousa(14.18, 14.44, add(mxF, 2, 130), 2.9, 0),                                      // «Today's case»: o Max surge
];
const camN: Key[] = [...camN0, ...mergulhaDe(camN0, TN, PORTAI, PORTAI_D, PORTAI_HP)];
// figuras do interior de I (o portal da porta já as mostra)
const dI = DS_INT[2], dIf = DS_INT[3];
const LAV_I = pos(INT, "lavadora", 860, 690, dI, LAVM);
const PORTA_I = vidro(LAV_I), RM_I = rAro(LAV_I);
const MX_G = (() => { const m = pos(INT, "max-gira", 620, 690, dI - 0.01); const fy = ponto(m, 0.88, 0.2)[1] - PORTA_I[1];
  return encosta(m, 0.88, 0.2, PORTA_I[0] - Math.sqrt(Math.max(0, RM_I * RM_I - fy * fy)) + 10); })();
const MX_V = como(MX_G, "max-viseira");
const BR_I = pos(INT, "brody-selfie", 1290, 745, dIf);
// o Frank olha uma foto antiga da lavanderia que ele tocou por 12 anos (pose gerada em 10/12: a foto diz LAUNDROMAT)
const FR_I = pos(INT, "frank-foto-lav", 430, 640, dI);
const interiorFigs = [fig(FR_I), fig(LAV_I), fig(MX_V), fig(BR_I)];
const sN: Shot = { a: TA, b: TN, fade: 0, hits: [fw("not")],
  focus: (t) => (t < 14.44 ? dN : dN + 3 * lin(t, 14.48, 14.74)),
  layers: [FONT, ...nitido([BG("cen-lav-noite", 10, 1400)]),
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
    em(CARRO, { life: 0, from: 13.75 }),
    em(MX_S, { from: fw("Today's") - 0.05, mv: (t) => { const e = outC(lin(t, fw("Today's") - 0.05, fw("Today's") + 0.22)); return { dy: ((1 - e) * MX_S.hw * 0.75 * F) / MX_S.d }; } }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-interior" ini={[0, 0.227, 0, 0.227]} abre={[14.52, 14.74]} aparece={[14.38, 14.52]} figs={interiorFigs} />,
      PORTAI, PORTAI_D, PORTAI_HP, { from: 14.32 }),
  ],
  cam: camN };

// =====================================================================================================================
// I · interior de dia (TN → TM): quem é quem, a foto do Frank e o medidor
// =====================================================================================================================
const TM = 22.11;
const FR_B = como(FR_I, "frank-bolso"), MXGF = rosto(MX_V), brIF = rosto(BR_I), frIF = rosto(FR_I);
// detalhe: o rosto do Frank e a foto na mão dele no mesmo quadro (o Frank com ≈ 3300 px de altura na tela; o cotovelo do
// Max, à direita, fica fora)
const FOTO_FR: V2 = ponto(FR_I, 0.56, 0.21), Z_FOTO = FR_I.d - (FR_I.hw * F) / 3300;
const BOARD_D = DS_INT[1], BOARD: V2 = Wp(470, 218, BOARD_D), BOARD_HP = 290;
const etq = (nome: string, papel: string, cor: string, p: Pos, de: number, ate: number, dy: number) =>
  H((w, h) => <P.Etiqueta w={w} h={h} nome={nome} papel={papel} cor={cor} from={de} />, add(rosto(p), 0, dy), p.d - 0.02, 0.78 * p.hw, 0.2 * p.hw, { from: de, to: ate });
const valor = (t: number) => t < fw("they're") ? 0.05 * Math.sin(t * 5) : t < fw("both") ? -0.88 * outC(lin(t, fw("they're"), fw("they're") + 0.15))
  : t < fw("right.", 2) ? -0.88 + 1.76 * outC(lin(t, fw("both"), fw("both") + 0.09)) : 0.88 - 0.88 * outC(lin(t, fw("right.", 2), fw("right.", 2) + 0.25)) + 0.06 * Math.sin(t * 38);
const camI0: Key[] = [
  K(TN, [0, 0], 0, 0),
  ...pousa(15.45, 16.25, add(brIF, -45, 105), 2.9, 1),                                   // «Brody sells the dream»
  // o Frank à direita do centro: a etiqueta dele fica longe do aviso «Fictional characters», no canto de cima à esquerda
  ...pousa(16.75, 17.3, add(frIF, -92, 140), 6.9, 0),                                    // «Frank ran one»: a etiqueta
  ...pousa(17.68, 18.4, FOTO_FR, Z_FOTO, -1, "io"),                                      // «for twelve years»: a foto dele
  ...pousa(18.72, 19.4, add(frIF, 22, 215), 7.5, 0),                                     // «Past tense»: guarda no bolso
  ...pousa(19.87, 20.44, add(MXGF, 70, 95), 6.7, 1),                                     // «I do the math»: marcador na viseira
  ...pousa(20.74, 21.3, add(PORTA_I, -55, -15), 7.5, 0, "o", true),                      // «And they're both right»: o medidor
];
const camI: Key[] = [...camI0, ...mergulhaDe(camI0, TM + 0.2, BOARD, BOARD_D, BOARD_HP)];
const tI11 = quando(camI, 11.2, 21.25);
const sI: Shot = { a: TN, b: TM + 0.2, fade: 0, hits: [fw("both")], atmos: { poeira: 14, seed: 9, raios: { x: 0.62, ang: 22, forca: 0.3 } },
  focus: (t) => (t < 15.24 ? 12 : t < 16.42 ? dIf : t < 21.32 ? dI : dI + (BOARD_D - dI) * lin(t, 21.45, 21.89)),
  layers: [FONT, ...nitido(fatias("cen-lav-interior", DS_INT)),
    em(FR_I, { to: fw("Past"), life: 0.5 }), em(FR_B, { from: fw("Past"), mv: pulo(fw("Past")), to: tI11 }),
    em(LAV_I, { life: 0, to: tI11 }),
    ...MOSTRADOR(PORTA_I[0], PORTA_I[1], dI - 0.02, 2 * RM_I * 845 / 826, valor, { from: fw("And", 1) - 0.12, to: tI11 }),
    em(MX_V, { to: fw("And", 1) - 0.12 }), em(MX_G, { from: fw("And", 1) - 0.12, mv: pulo(fw("And", 1) - 0.12), to: tI11 }),
    em(BR_I, { to: 21.32 }),
    etq("BRODY", "sells the dream", P.COR.BRODY, BR_I, fw("Brody") + 0.05, fw("Frank") - 0.1, -0.18 * BR_I.hw),
    etq("FRANK", "ex-owner", P.COR.FRANK, FR_I, fw("Frank"), fw("Past"), -0.24 * FR_I.hw),
    etq("MAX", "the numbers guy", P.COR.MAX, MX_V, fw("I", 1) - 0.1, fw("And", 1) + 0.1, -0.2 * MX_V.hw),
  ],
  cam: camI };

// =====================================================================================================================
// M · o mural de cortiça (TM → TI2): o papel de prova, legível, com a fonte nele (câmera travada: é a conta do Max)
// =====================================================================================================================
const TI2 = 26.34;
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
  cam: [K(TM - 0.4, [120, -160], 0.4, -2), K(TM, [150, -130], 0.9, -1, "o"),
    ...pousa(23.3, 24.45, [195, -103], 1.45, 0, "io", true),                              // «sold in 2025»: o papel inteiro
    ...pousa(24.66, 25.15, [215, -95], 1.7, 0, "o", true),                                // «two» hundred eighty-seven: o soco
    ...pousa(25.5, 26.0, [-110, -42], 0.15, 0, "io", true),                               // recuo: o Max inteiro com o papel
    K(26.62, [210, -110], 1.6, 0, "io")] };

// =====================================================================================================================
// I2 · recuo: o maço nos braços do Brody, o Frank pinça e vira papel (TI2 → TR)
// =====================================================================================================================
const TR = 29.12;
const BR_O = pos(INT, "brody-ouve", 760, 760, dIf), BR_DIN = como(BR_O, "brody-dinheiro"), BR_SU = como(BR_O, "brody-susto");
const FR_BR = pos(INT, "frank-bracos", 1065, 745, dIf - 0.01, MT("frank-bracos"), true), FR_PA = como(FR_BR, "frank-papel");
const brOF = rosto(BR_O), frBF = rosto(FR_BR), papelF = ponto(FR_PA, 0.105, 0.24);
const MACO_ALVO = ponto(BR_DIN, 0.47, 0.33);
const sI2: Shot = { a: TI2, b: TR + 0.15, fade: 0.3, atmos: { poeira: 12, seed: 21 },
  focus: (t) => (t < 26.52 ? BOARD_D : dIf),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT),
    em(BR_O, { to: fw("seventy-seven", 1) }),
    em(BR_DIN, { from: fw("seventy-seven", 1), to: fw("On", 2), mv: pulo(fw("seventy-seven", 1)) }),
    em(BR_SU, { from: fw("On", 2), mv: pulo(fw("On", 2)) }),
    O("maco-notas", MACO_ALVO[0], MACO_ALVO[1], dIf - 0.03, 0.2 * BR_O.hw, { from: 26.52, to: fw("seventy-seven", 1),
      mv: (t) => { const u = lin(t, 26.52, fw("seventy-seven", 1)); return { dy: (-(1 - u * u) * 900 * F) / dIf, rot: (1 - u) * 40 }; } }),
    T("$77,000 / year", brOF[0] + 40, brOF[1] - 0.2 * BR_O.hw, dIf - 0.04, 74, fw("seventy-seven", 1) + 0.05, YELLOW, 0, fw("On", 2)),
    H((w, h) => <P.Puf w={w} h={h} t0={fw("On", 2)} />, MACO_ALVO, dIf - 0.05, 0.4 * BR_O.hw, 0.4 * BR_O.hw, { from: fw("On", 2), to: fw("On", 2) + 0.6 }),
    em(FR_BR, { to: fw("On", 2) }), em(FR_PA, { from: fw("On", 2), mv: pulo(fw("On", 2)) }),
    H((w, h) => <P.NoPapel w={w} h={h} from={fw("On", 2) + 0.1} />, papelF, dIf - 0.03, 0.15 * larg(FR_PA), 0.2 * FR_PA.hw, { from: fw("On", 2) }),
  ],
  cam: [K(TI2 - 0.3, add(BOARD, 40, 30), 7.6, 1), K(TI2, add(BOARD, 20, 20), 7.0, 0, "l"),
    ...pousa(26.82, 27.44, add(brOF, 50, 128), 2.15, -1),                                 // «seventy-seven thousand a year»
    ...pousa(28.11, 28.46, [(brOF[0] + frBF[0]) / 2 + 10, brOF[1] + 155], 1.45, 0, "io"),  // os dois
    ...pousa(28.76, 29.41, add(papelF, -50, 65), 5.45, 1)] };                             // «On paper»: vira papel

// =====================================================================================================================
// R · a fileira de três lavadoras (TR → TT): «?» nos vidros, as três portas, a nota que voa, o Max abre a terceira
// =====================================================================================================================
const TT = 38.69;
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
const tQ = [29.3, 29.7, 30.08];                                  // os três «?» («You'll leave with three things»)
const escreveX = (t: number) => { const u = lin(t, 29.22, 30.14); return MX_E3.x + (MX_E1.x - MX_E3.x) * u; };
const tNota = fw("prints", 2), tAbre = fw("Let's");
const camR0: Key[] = [
  K(TR - 0.3, add(G3, 120, 120), 1.6, 2), K(29.27, add(G3, 60, 110), 2.2, 0, "o"),
  ...pousa(30.25, 30.56, add(G1, 70, 90), 2.5, 0, "io"),                                 // os três «?»
  // câmera a cz ≤ 5,6: colada nos vidros, a soma das camadas estourava a memória de desenho do Chrome e o quadro saía preto
  // (amostra, 10/12). Mais longe, cada promessa mostra o Max inteiro + a porta com o objeto.
  ...pousa(30.91, 32.74, add(G1, -220, 35), 5.3, 0),                                     // porta 1: «catch a lying seller»
  ...pousa(33.23, 34.85, add(G2, -240, 38), 5.3, 1),                                     // porta 2: «Who that ninety-six…»
  ...pousa(35.58, 36.79, add(G3, -240, 50), 5.1, -1),                                    // porta 3: «one napkin number»
  ...pousa(37.23, 37.8, add(G3, 210, 38), 3.5, 0),                                       // «who the printer prints for»
  K(38.14, add(TAMBOR_C, -40, 20), 6.2, 0, "o"),                                         // «Let's open the books»
];
const camR: Key[] = [...camR0, ...mergulho(38.18, TT, add(TAMBOR_C, -40, 20), 6.2, TAMBOR_C, dR - 0.03, (2.4 * R_TAMB * F) / (dR - 0.03)).slice(1)];
const sR: Shot = { a: TR, b: TT, fade: 0.25, atmos: { poeira: 12, seed: 31 },
  focus: (t) => (t < 29.2 ? 12 : dR),
  layers: [FONT, ...fatias("cen-lav-interior", DS_INT).slice(0, 3),
    em(W1, { life: 0 }), em(W2, { life: 0 }), em(W3, { life: 0, to: tAbre }), em(W3A, { life: 0, from: tAbre, mv: pulo(tAbre) }),
    // o que está atrás dos vidros fica atrás de quem passa na frente (na amostra o Terno cobria o Max que abre a porta 3)
    H((w, h) => <P.ContaLupa w={w} h={h} from={30.54} />, G1, dR - 0.004, 2 * RGR, 2 * RGR, { from: 30.5 }),
    H((w, h) => <P.Terno w={w} h={h} from={32.82} />, G2, dR - 0.004, 2 * RGR, 2 * RGR, { from: 32.78 }),
    H((w, h) => <P.Adesivo96 w={w} h={h} t0={fw("ninety-six", 2)} rot={8} />, add(G2, 0.35 * RGR, -0.45 * RGR), dR - 0.006, 0.55 * RGR, 0.55 * RGR, { from: fw("ninety-six", 2) }),
    H((w, h) => <P.Guardanapo w={w} h={h} from={35.03} />, G3, dR - 0.004, 2 * RGR, 2 * RGR, { from: 34.97, to: tAbre }),
    ...[G1, G2, G3].map((g, i) => H((w, h) => <P.Risco w={w} h={h} t0={tQ[2 - i]} />, add(g, 0.05 * RGR, -0.05 * RGR), dR - 0.008, 1.0 * RGR, 1.4 * RGR,
      { from: tQ[2 - i], to: i === 2 ? tAbre : undefined })),
    em(MX_E3, { from: TR - 0.2, to: 30.14, mv: (t) => ({ dx: ((escreveX(t) - MX_E3.x) * F) / dR, dy: (-Math.abs(Math.sin(t * 9)) * 18 * F) / dR }) }),
    em(MX_P1, { from: 30.14, to: 32.86, mv: anda(30.14, 0.3, MX_E1.x, MX_P1.x) }),
    em(MX_P2, { from: 32.86, to: 34.97, mv: anda(32.86, 0.3, MX_P1.x, MX_P2.x) }),
    em(MX_GU, { from: 34.97, to: tAbre, mv: anda(34.97, 0.3, MX_P2.x, MX_GU.x) }),
    em(MX_PO, { from: tAbre, mv: pulo(tAbre) }),
    em(BR_R, { from: 35.83 }), em(FR_R, { from: 35.83 }),
    // a nota que a lavadora «imprime»: sai do vidro, passa entre as mãos do Brody e do Frank e voa para fora
    O("nota-dolar", G3[0], G3[1], dR - 0.05, 0.18 * W3.hw, { from: tNota, to: tNota + 1.0, sharp: true,
      mv: (t) => { const u = lin(t, tNota, tNota + 1.0), tgt = ponto(FR_R, 0.0, 0.05); const x = (tgt[0] - G3[0] + 500) * u, y = (tgt[1] - G3[1]) * u - 260 * Math.sin(u * Math.PI);
        return { dx: (x * F) / dR, dy: (y * F) / dR, rot: u * 540, s: 0.6 + 0.6 * u }; } }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-tambor" ini={{ x: 0.5, y: 0.5, r: 1 / 2.4 }} abre={[38.22, TT - 0.05]} aparece={[38.14, 38.31]} />,
      TAMBOR_C, dR - 0.03, (2.4 * R_TAMB * F) / (dR - 0.03), { from: 38.1 }),
  ],
  cam: camR };

// =====================================================================================================================
// T · dentro do tambor (TT → TP): bolhas; mergulho pelo vidro até a parede do Max
// =====================================================================================================================
const TP = 39.19;
const VID_D = 9.95, VID_HP = 836 * PX, VIDRO_T: V2 = Wp(776, 440, VID_D);
// P · a parede do Max (ladrilho fatiado com a parede achatada numa só distância)
const DS_PAR = [40, 38.6, 38.2, 14.89, 6.0], dP = 38.2;
const MX_B = { src: "max-bate", ...(() => { const [x, y] = Wp(600, 700, dP); return { x, y }; })(), d: dP - 0.05, hw: 440 * PX * dP / F } as Pos;
const PALMA = ponto(MX_B, 0.93, 0.15);
const CW = 215 * PX * dP / F, CH = CW * 816 / 1074;
const C2: V2 = add(PALMA, 0.36 * CW, 0.22 * CH);
const FOTO_W = 0.36 * CW, FOTO_H = FOTO_W / 1.5;
const FOTO: V2 = [C2[0] - CW / 2 + 0.56 * CW + FOTO_W / 2, C2[1] - CH / 2 + 0.48 * CH + FOTO_H / 2];   // a foto abaixo do nome do caso
const tBate = 39.57;                                              // na pausa de 2,4 s depois de «Let's open the books.»
const sT: Shot = { a: TT, b: TP, fade: 0, focus: 8,
  layers: [FONT, BG("cen-lav-tambor", 10, 1400),
    H((w, h) => <P.Bolhas w={w} h={h} n={18} seed={7} />, [0, 120], 7.5, 1500, 900, { sharp: false }),
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-max-parede" ini={{ x: 0.5, y: 0.5, r: 380 / 836 }} abre={[38.84, TP - 0.03]} aparece={[38.74, 38.89]} />,
      VIDRO_T, VID_D, VID_HP)],
  cam: [K(TT, [0, 0], 0, 0), K(38.82, [0, -15], 0.5, 0, "o"), ...mergulho(38.82, TP, [0, -15], 0.5, VIDRO_T, VID_D, VID_HP).slice(1)] };

// =====================================================================================================================
// P · a parede do Max (TP → TF): o cartão do caso batido na pausa; mergulho na foto do cartão
// =====================================================================================================================
const TF = 41.96;
// a fachada (F): quem está nela e a placa (a foto do cartão já mostra a cena)
const dF = 6.0;
const BR_F = pos(FAC, "brody-ouve", 420, 885, dF), BR_M = como(BR_F, "brody-mede");
const MX_F = pos(FAC, "max-aponta", 925, 850, dF - 0.01), MX_FP = como(MX_F, "max-porta");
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
const camP0: Key[] = [
  K(TP, [0, 0], 0, 0),
  ...pousa(39.53, 40.22, add(PALMA, 45, 62), 9.6, 0),                                    // o cartão batido na parede
  ...pousa(40.72, 41.15, add(FOTO, -38, 10), 21.6, 0, "io"),                              // «TODAY'S CASE · THE LAUNDROMAT»
];
const camP: Key[] = [...camP0, ...mergulhaDe(camP0, TF, FOTO, dP - 0.07, (FOTO_H * F) / (dP - 0.07))];
// a mesa e o tapete da frente: a câmera passa por eles no avanço (some quando a câmera chega perto da fatia)
const tP3 = quando(camP, 14.6, TP), tP4 = quando(camP, 5.7, TP);
const sP: Shot = { a: TP, b: TF, fade: 0, hits: [tBate], atmos: { poeira: 10, seed: 41 },
  focus: dP,
  layers: [FONT, ...nitido(fatias("cen-max-parede", DS_PAR, (i) => (i === 3 ? { to: tP3 } : i === 4 ? { to: tP4 } : {}))),
    // um cartão só, sem número de série (cada vídeo é independente: Lucas, 10/12 18h21)
    H((w, h) => <P.Cartao w={w} h={h} num="TODAY'S CASE" nome="THE LAUNDROMAT" from={tBate} rot={0} pista={fw("Clue")}
      foto={<div style={{ position: "absolute", left: 0.56 * w, top: 0.48 * h, width: 0.36 * w, height: 0.24 * w, boxShadow: "0 0 0 " + 0.012 * w + "px #fbf8ef, 0 4px 8px rgba(0,0,0,.45)" }}>
        <P.PortalJ w={0.36 * w} h={0.24 * w} bg="cen-lav-fachada" ini={[0, 0, 0, 0]} abre={[0, 0]} figs={fachadaFigs} dentro={fachadaDentro(1e9)} /></div>} />,
      C2, dP - 0.07, CW, CH, { from: tBate }),
    em(MX_B, { life: 0.7, from: TP, mv: (t) => ({ dy: ((1 - outC(lin(t, 39.22, 39.44))) * 0.7 * MX_B.hw * F) / MX_B.d }) }),
  ],
  cam: camP };

// =====================================================================================================================
// F · a fachada ao entardecer (TF → B1): o preço que vira, «+30%», «?» no preço, o Brody mede a vitrine, o Max convida e a
// porta de vidro abre: mergulho no interior (o capítulo 2 abre em cen-lav-interior com a câmera em [0, 0])
// =====================================================================================================================
// a porta de vidro (fatia p1, d = 27): retângulo das duas folhas na pintura, medido em 10/12
const PORTA_RECT: [number, number, number, number] = [648, 421, 860, 656];
const PF_D = DS_FAC[1] - 0.05, PF_HP = (PORTA_RECT[3] - PORTA_RECT[1]) * PX;
const PF_C: V2 = Wp((PORTA_RECT[0] + PORTA_RECT[2]) / 2, (PORTA_RECT[1] + PORTA_RECT[3]) / 2, PF_D);
const PF_INS = (1.5 * (PORTA_RECT[3] - PORTA_RECT[1]) - (PORTA_RECT[2] - PORTA_RECT[0])) / 2 / (1.5 * (PORTA_RECT[3] - PORTA_RECT[1]));
const tPerg = 44.3;                                       // o «?» bate no preço na pausa antes de «So what does…»
const tConvida = fw("eighty-seven", 2);                   // o Max convida e a porta abre
const brFF = rosto(BR_F), mxFF = rosto(MX_F);
const camF0: Key[] = [
  K(TF, [0, 0], 0, 0),
  ...pousa(42.55, 43.22, add(PL_C, -180, 0), 2.2, 0, "o", true),                        // «up thirty percent»: a placa vira
  ...pousa(43.62, 44.36, add(mxFF, 122, 22), 2.0, -1, "io"),                             // «since 2021»: o Max aponta; o «?»
  ...pousa(44.78, 45.4, [(brFF[0] + PL_C[0]) / 2, brFF[1] + 120], 1.3, 0),               // «So what does…»: os três
];
const camF: Key[] = [...camF0, ...mergulhaDe(camF0, B1, PF_C, PF_D, PF_HP)];
// quem está na frente some quando a câmera passa perto (z ≈ 4,2), já desfocado; o estacionamento sai pela borda de baixo
const tPerto = quando(camF, 4.2, 45.3), tF3 = quando(camF, 12.2, 45.3);
const sai = some(tPerto, tPerto + 0.08);
const com = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => Object.assign({}, ...fs.map((f) => f(t)));
const sF: Shot = { a: TF, b: B1, fade: 0, hits: [fw("thirty")], atmos: { poeira: 16, seed: 51, raios: { x: 0.86, ang: 26, forca: 0.35 } },
  focus: (t) => 6 + (PF_D - 6) * lin(t, 45.4, 45.85),
  layers: [FONT, ...nitido(fatias("cen-lav-fachada", DS_FAC, (i) => (i === 3 ? { to: tF3 } : i === 4 ? { to: tPerto + 0.1 } : {}))),
    // o interior atrás da porta (escondido pelas folhas até elas abrirem), que no fim enche o quadro
    portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-interior" ini={[0, PF_INS, 0, PF_INS]} abre={[45.98, 46.22]} />, PF_C, PF_D, PF_HP, { from: 45.0 }),
    H((w, h) => <PortaDupla w={w} h={h} bg="cen-lav-fachada" rect={PORTA_RECT} abre={[tConvida + 0.05, tConvida + 0.65]} some={[45.98, 46.14]} />,
      PF_C, PF_D - 0.02, ((PORTA_RECT[2] - PORTA_RECT[0]) * PX * (PF_D - 0.02)) / F, ((PORTA_RECT[3] - PORTA_RECT[1]) * PX * (PF_D - 0.02)) / F, { from: 45.0 }),
    em(PLACA, { life: 0, mv: sai }),
    H((w, h) => <P.PlacaPreco w={w} h={h} vira={fw("thirty")} pergunta={tPerg} />, PL_C, dF - 0.03, PL_W, PL_H, { mv: sai }),
    H((w, h) => <P.Seta30 w={w} h={h} t0={fw("thirty") + 0.02} />, add(PL_C, 0.05 * PL_W, 0.78 * PL_H), dF - 0.04, 0.55 * PL_W, 0.22 * PL_W, { from: fw("thirty"), mv: sai }),
    em(MX_F, { to: tConvida }), em(MX_FP, { from: tConvida, mv: com(pulo(tConvida), sai) }),
    em(BR_F, { to: fw("So") }), em(BR_M, { from: fw("So"), mv: com(pulo(fw("So")), sai) }),
  ],
  cam: camF };

export const SHOTS: Shot[] = [sA, sN, sI, sM, sI2, sR, sT, sP, sF];
