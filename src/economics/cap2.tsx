// Capítulo 2 do episódio «laundromat» do The Economics Of (46,28–96,64 s; falas pista1-2 … pista1-7). Abre no interior com a
// câmera em [0, 0] (o capítulo 1 mergulha num portal que mostra o interior vazio) e termina mergulhando no tambor aberto da
// terceira lavadora, que mostra a sala dos fundos (o capítulo 3 abre ali). Um palco só, uma câmera só:
//   - três lavadoras caem no salão; o Brody pula abraçado ao dinheiro («Seventy-seven grand a year!»), cola o adesivo «27%» no
//     vidro da 1ª (a etiqueta de prova com o selo da BizBuySell fica presa embaixo) e chora o fundo de índice no celular;
//   - o Max bate o razão no vidro da 2ª («Slow down»): sete tijolos de dinheiro (US$ 11 mil cada) caem em cima das máquinas
//     ($77K); o empréstimo e a prestação se datilografam; a 3ª abre a porta e come quatro tijolos («the payments eat»), ficam
//     três ($33K); o Frank: «not an investment», «a job» (carimbo no razão), «with lint» (o fiapo na mão);
//   - «fragile»: os três tijolos balançam; o Max puxa o guardanapo e a câmera trava nele: a Regra 1 escrita à mão, «= 2» giros;
//   - recuo: o razão cai e a 2ª vira o seletor-medidor contado em giros por dia (MONEY PIT ↔ MONEY PRINTER), com o painel do
//     pagamento do dono embaixo; chegam cinco carrinhos (os clientes) e as máquinas giram: 2,5 giros, $33K; «half a spin» (o arco
//     acende); um carrinho vai embora com um X: 2,0 e $0 («free»); o Brody empurra o carrinho de volta, 3,5 giros, $100K;
//   - «fixed»: quatro etiquetas com cadeado (RENT, LOAN, REPAIRS, PAYROLL) travam juntas; o giro a mais cospe dinheiro; os
//     clientes da 3ª somem, o Brody vira os bolsos e a nota voa do bolso para o tambor aberto: mergulho na sala dos fundos.
// Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md (my-hub). Selos na tela: CONFERENCIA-FATOS.md, Parte 5.
import React from "react";
import type { Key, Layer, Shot } from "./motor";
import { BGP, F, O, T, YELLOW, clamp, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, DS_INT, DIM, asp, STAMPL, FONT } from "./camadas";
import type { V2 } from "./camadas";
import * as P from "./pecas";
import * as Q from "./pecas2";
import PAL from "./palavras-episodio.json";
import CX from "./caixas.json";

// ---------- tempo da voz (só as palavras deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem: string; trecho: string };
export const WS = PAL as Wd[];
export const A0 = 46.28, B0 = 96.64;
const MEU = WS.filter((x) => x.start >= A0 - 0.05 && x.start < B0);
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of MEU) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;

// ---------- geometria da pintura do interior (mesma régua da amostra) ----------
type Cena = { hor: number; cam: number };
const INT: Cena = { hor: 427, cam: 0.95 };
// altura da IMAGEM de cada pose em metros
const MT = (s: string) => s === "frank-pega" ? 1.67 : s === "c2-brody-empurra" ? 1.78 : s.startsWith("brody") || s.startsWith("c2-brody") ? 1.85
  : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const mPx = (c: Cena, py: number) => (py - c.hor) / c.cam;
const pos = (c: Cena, src: string, px: number, py: number, d: number, m = MT(src), flip = false): Pos => {
  const [x, y] = Wp(px, py, d); return { src, x, y, d, hw: (m * mPx(c, py) * PX * d) / F, flip };
};
const como = (p: Pos, src: string, flip = p.flip, x = p.x): Pos => ({ ...p, src, flip, x, hw: (p.hw * MT(src)) / MT(p.src) });
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const rosto = (p: Pos): V2 => { const f = DIM[p.src].head ?? [0.5, 0.15]; return ponto(p, f[0], f[1]); };
const encosta = (p: Pos, fx: number, fy: number, ax: number): Pos => ({ ...p, x: p.x + ax - ponto(p, fx, fy)[0] });
const alinha = (p: Pos, fx: number, ax: number): Pos => encosta(p, fx, 0.5, ax);
const larg = (p: Pos) => p.hw * asp(p.src);
const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], ...extra });
const CXS = CX as Record<string, number[]>;
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
const portalH = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, hp: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (c[0] * F) / d, y: (c[1] * F) / d, d, sharp: true, ...extra });
const H = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => H0(node, c[0], c[1], d, ww, hw, extra);
const add = (v: V2, dx: number, dy: number): V2 => [v[0] + dx, v[1] + dy];
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.18 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
// texto do mundo com altura em unidades de mundo na profundidade d (o T do kit mede em px de tela com a câmera em z = 0)
const Tw = (txt: string, c: V2, d: number, alt: number, from: number, style: React.CSSProperties, to?: number, extra: Partial<Layer> = {}): Layer =>
  ({ ...T(txt, c[0], c[1], d, (alt * F) / d, from, style, 0, to), ...extra });
// enquadra a região [x0, x1] × [y0, y1] (mundo, na profundidade d) inteira; folga = 1/frac. Com leg, a região cabe na tela
// entre y 40 e 830 (a faixa da legenda, 860–1000, fica livre: selo e texto nunca caem atrás dela)
const enq = (t: number, x0: number, x1: number, y0: number, y1: number, d: number, e: Key[5] = "o", r = 0, frac = 1, leg = true): Key => {
  const dist = Math.max(((x1 - x0) * F) / 1920, ((y1 - y0) * F) / (leg ? 790 : 1080)) / frac;
  if (!leg) return [t, (x0 + x1) / 2, (y0 + y1) / 2, d - dist, r, e];
  // a câmera nunca recua para trás da pintura (z < 0) nem passa da borda dela na profundidade do palco: fora da pintura só sobra
  // a capa esticada e borrada do fundo (p0), que parecia uma mancha na esquerda (crítico, 11/12). Mantém a região dentro do
  // quadro enquanto houver folga; se não houver, a borda da pintura manda.
  const z = Math.max(0.25, d - dist), hx = (960 * (DS_INT[2] - z)) / F, hy = (540 * (DS_INT[2] - z)) / F;
  const X = (1050 * DS_INT[2]) / F - 30, Y = (700 * DS_INT[2]) / F - 30;
  const lim = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(Math.max(v, lo), hi));
  const cx = lim(lim((x0 + x1) / 2, x1 - hx, x0 + hx), -X + hx, X - hx);
  const cy = lim((y0 + y1) / 2 + (105 * dist) / F, -Y + hy, Y - hy);
  return [t, cx, cy, z, r, e];
};
// segura o enquadramento k até t, andando um pouco (deriva dx, dy em mundo; dz)
const seg = (k: Key, t: number, dx = 0, dy = 0, dz = 0.15, r = 0): Key => [t, k[1] + dx, k[2] + dy, k[3] + dz, r, "l"];

// =====================================================================================================================
// o palco: três lavadoras numa ilha no meio do salão (como na amostra), o Brody à esquerda, o Frank à direita, o Max na frente
// =====================================================================================================================
const LAVM = 2.25, PY = 655;
const dR = DS_INT[2], dW = dR - 0.005, dP = dR - 0.01, dMx = dR - 0.012, dK = dR - 0.05;
// a ilha fica 93 px da pintura à direita do centro da amostra: o Brody, na ponta esquerda, cabe dentro da pintura (crítico, 11/12)
const W2: Pos = pos(INT, "lavadora", 793, PY, dW, LAVM), LW = larg(W2);
const W1: Pos = { ...W2, x: W2.x - LW }, W3: Pos = { ...W2, x: W2.x + LW };
const vidro = (L: Pos): V2 => ponto(L, 0.515, 0.451);
const G1 = vidro(W1), G2 = vidro(W2), G3 = vidro(W3), RG = 0.17 * W2.hw, RA = 0.25 * W2.hw;
const FY = W2.y, TOPO = W2.y - W2.hw;
const aberta = (L: Pos): Pos => { const k = L.hw / 1272; return { ...L, src: "lavadora-aberta", x: L.x - 102 * k, y: L.y, hw: 1204 * k }; };
const W3A = aberta(W3), TAMB = ponto(W3A, 0.62, 0.475), R_TAMB = 0.235 * W3A.hw;
const FENDA3 = ponto(W3, 0.86, 0.075);

// Brody à esquerda da 1ª: com o adesivo, a palma cai no alto do vidro; as outras poses com o corpo no mesmo lugar
const BR_AD = encosta(pos(INT, "brody-adesivo", 300, PY, dP), 0.93, 0.17, G1[0] - 0.32 * RG);
const ADES: V2 = add(ponto(BR_AD, 0.93, 0.17), 0, 0.06 * RG);
const BRX = ponto(BR_AD, 0.4, 0.5)[0];
const br = (src: string, fx: number, flip = false) => alinha(como(BR_AD, src, flip), fx, BRX);
const BR_DIN = br("brody-dinheiro", 0.47), BR_SEL = br("brody-selfie", 0.36, true), BR_OU = br("brody-ouve", 0.5), BR_SU = br("brody-susto", 0.5);
const BR_ME = br("brody-mede", 0.5), BR_BOL = br("c2-brody-bolso", 0.5);
// Frank à direita da 3ª
const FRX = W3.x + LW / 2 + 175;
const fr = (src: string, fx: number, flip = false) => alinha(como(pos(INT, "frank-bracos", 1290, PY, dP), src, flip), fx, FRX);
const FR_BR = fr("frank-bracos", 0.5), FR_POL = fr("frank-polegar", 0.6), FR_PEG = fr("frank-pega", 0.42), FR_ESF = fr("frank-esfregao", 0.42), FR_BOL = fr("frank-bolso", 0.5);
// o razão do Max no vidro da 2ª
const PAPW = 0.92 * LW, PAPH = 0.8 * PAPW, PAPC: V2 = [G2[0] + 0.02 * LW, G2[1] - 0.02 * W2.hw];
// Max na frente, entre a 1ª e a 2ª
const MX0 = pos(INT, "max-viseira", 560, PY, dMx);
// a palma (com o cartão branco da pose) prende a borda esquerda do papel: não tapa nenhuma linha escrita (crítico, 11/12)
const MX_B = encosta(como(MX0, "max-bate"), 0.9, 0.17, PAPC[0] - 0.55 * PAPW);
const MXX = ponto(MX_B, 0.35, 0.5)[0];
const mx = (src: string, fx: number, flip = false) => alinha(como(MX0, src, flip), fx, MXX);
const MX_V = mx("max-viseira", 0.45), MX_POR = mx("max-porta", 0.45), MX_APB = mx("max-aponta", 0.3, true);
const MX_AP = encosta(como(MX0, "max-aponta"), 0.95, 0.17, PAPC[0] - 0.42 * PAPW);
// o medidor no vidro da 2ª (o razão cai e ele aparece); o punho do max-gira no aro, à esquerda
const GH = (2 * RA * 845) / 826;
const MX_GI = (() => { const m = como(MX0, "max-gira"); const fy = ponto(m, 0.88, 0.2)[1] - G2[1]; return encosta(m, 0.88, 0.2, G2[0] - Math.sqrt(Math.max(0, RA * RA - fy * fy)) + 14); })();
const LED: V2 = [W2.x, FY - 140], LEDW = 0.86 * LW, LEDH = 0.42 * LW;
// o guardanapo: o Max o bate no vidro da 2ª por cima do razão («Napkin Rule one») e escreve nele; cai quando o medidor entra
const GUW = PAPW, GUH = GUW * 1.12, GUC: V2 = [PAPC[0], PAPC[1] + 0.06 * GUH];
// a etiqueta de prova do Brody na frente da 1ª, embaixo do vidro (só durante a fala dele)
const TAGW = 0.74 * LW, TAGH = 0.62 * TAGW, TAGC: V2 = [W1.x, G1[1] + RG + 30 + TAGH / 2];

// ---------- tempos (palavras) ----------
const tW2 = 46.36, tW1 = 46.46, tW3 = 46.56, tBR = 46.62;
const tAdes = fw("That's", 1), t27 = fw("twenty-seven"), tSel = fw("My"), tSlow = fw("Slow");
const tTij = fw("That", 1), tSub = fw("loan", 1), tPag = fw("pay"), tEmp = fw("Borrow"), tEat = fw("eat"), t44 = fw("forty-four"), tLeft = fw("Left");
const t33 = fw("thirty-three"), tRun = fw("For", 1), tNot = fw("That's", 2), tJob = fw("job,"), tLint = fw("lint."), tFrag = fw("And", 3);
const tNap = fw("Napkin"), tCima = fw("loan", 3), tDiv = fw("divided"), tLoja = fw("thirty-washer"), tDois = fw("two", 1), tDia = fw("per", 1), tEmpate = fw("break");
const tTip = fw("typical"), tHalf = fw("two", 2), tMeio = fw("Half", 2), tLose = fw("Lose"), tFive = fw("five,"), tFree = fw("free.");
const tOr = fw("Or"), tGain = fw("gain"), tThree = fw("three"), tSpins = fw("spins,", 2), tSame = fw("same", 1), tHund = fw("hundred");
const tRight = fw("He's"), tMost = fw("Most"), tFixed = fw("fixed."), tSo = fw("So"), tProfit = fw("profit,"), tMiss = fw("missing"), tComes = fw("comes");
const tPocket = fw("pocket.");
const tPapelSai = 78.45, tMed = 78.45;

// giros por dia no medidor (o «2,5» da loja típica é 2,53, que paga os 33 mil)
const giros = (t: number) => t < tHalf ? 2 + 0.53 * outC(lin(t, tTip, tTip + 0.5)) * 0
  : t < tFive ? 2 + 0.53 * outC(lin(t, tHalf, tHalf + 0.45))
  : t < tGain ? 2.53 - 0.53 * outC(lin(t, tFive, tFive + 0.45))
  : t < tThree ? 2.0 + 0.53 * outC(lin(t, tGain, tGain + 0.4))
  : 2.53 + 0.97 * outC(lin(t, tThree + 0.1, tSpins + 0.25)) + 0.05 * Math.sin(lin(t, tSpins, tSpins + 0.6) * Math.PI * 3) * (1 - lin(t, tSpins, tSpins + 0.6));
// pagamento do dono (modelo: 68,56 mil por giro diário menos 139,95 mil de custos fixos com a prestação)
const paga = (t: number) => Math.max(0, 68.56 * giros(t) - 139.95);
const pagaTxt = (t: number) => `$${Math.floor(paga(t))}K/yr`;
const pagaCor = (t: number) => paga(t) < 2 ? "#ff5a4a" : paga(t) < 20 ? "#ffd84a" : "#7fe3a6";

// =====================================================================================================================
// a câmera (uma só para o capítulo)
// =====================================================================================================================
const brF = rosto(BR_OU), frF = rosto(FR_BR), mxF = rosto(MX_V);
const telefone = ponto(BR_SEL, 0.66, 0.17);
const FUNDO: V2 = add(telefone, -0.2 * BR_SEL.hw, -0.02 * BR_SEL.hw);
const LINT: V2 = ponto(FR_PEG, 0.83, 0.04);
const bolso = ponto(BR_BOL, 0.83, 0.5);
const TIJ_X = (i: number) => W2.x - 3.68 * 0.34 * LW + (0.34 * LW) / 2 + i * 1.06 * 0.34 * LW;
const TW = 0.34 * LW, TH = (TW * 440) / 897, TIJ_Y = TOPO - TH / 2 + 10;
const k0 = enq(A0, -960, 960, -540, 540, 10, "o", 0, 1, false);                                                            // a pintura inteira
const PTOP = PAPC[1] - PAPH / 2, PBOT = PAPC[1] + PAPH / 2, PDIR = PAPC[0] + PAPW / 2;
const kBr = enq(46.95, BRX - 380, TAGC[0] + TAGW / 2 + 40, FY - BR_DIN.hw - 60, FY + 30, dP);                  // Brody com o dinheiro e a etiqueta
const kAd = enq(48.02, BRX - 230, TAGC[0] + TAGW / 2 + 40, FY - BR_AD.hw - 30, FY - 20, dP);                    // o adesivo no vidro e a etiqueta
const kSel = enq(49.5, FUNDO[0] - 160, BRX + 250, FY - BR_SEL.hw - 40, TAGC[1] + TAGH / 2 + 20, dP);             // o celular
const kSlow = enq(50.92, MXX - 260, PDIR + 40, Math.min(mxF[1] - 120, PTOP - 30), PBOT + 40, dW);              // o Max bate o razão
const kTij = enq(tTij + 0.3, W1.x - LW / 2 - 80, W3.x + LW / 2 + 80, TOPO - TH - 120, PBOT + 30, dW);           // os sete tijolos
const kPap = enq(tSub - 0.15, MXX - 230, PDIR + 40, Math.min(mxF[1] - 120, PTOP - 30), PBOT + 30, dW);         // o Max e o razão
const kEmp = enq(tEmp + 0.25, BRX - 250, PDIR + 50, Math.min(brF[1] - 120, PTOP - 30), PBOT + 30, dW);         // o Brody ouve o empréstimo
const kEat = enq(tEat - 0.2, MXX - 200, FRX + 220, TOPO - TH - 130, G3[1] + RG + 40, dW);                       // a 3ª come quatro tijolos
const kLeft = enq(tLeft + 0.2, BRX - 250, PDIR + 40, TOPO - TH - 110, PBOT + 30, dW);                           // sobram três
const kRun = enq(tRun + 0.3, MXX - 250, FRX + 260, Math.min(mxF[1], frF[1]) - 130, FY - 0.3 * FR_BR.hw, dW);   // «running a laundromat»
const kNot = enq(tNot + 0.25, FRX - 330, FRX + 330, frF[1] - 160, FY - 0.35 * FR_BR.hw, dP);
const kJob = enq(tJob - 0.12, PAPC[0] - 0.1 * PAPW, FRX + 260, frF[1] - 200, PBOT + 20, dP);
const kLint = enq(tLint - 0.04, LINT[0] - 260, LINT[0] + 200, LINT[1] - 110, frF[1] + 170, dP);
const kFrag = enq(tFrag + 0.25, TIJ_X(0) - 200, TIJ_X(2) + 260, TOPO - TH - 130, mxF[1] + 260, dW);
// o guardanapo: inteiro com o Max; depois a metade de baixo (o «= 2», o empate e o selo)
const kGu1 = enq(tNap + 0.25, MXX - 230, GUC[0] + GUW / 2 + 40, Math.min(mxF[1] - 120, GUC[1] - GUH / 2 - 30), GUC[1] + GUH / 2 + 30, dW);
const kGu3 = enq(tDois - 0.1, GUC[0] - GUW / 2 - 90, GUC[0] + GUW / 2 + 40, GUC[1] - 0.06 * GUH, GUC[1] + GUH / 2 + 30, dW);
const kMed = enq(tTip + 0.1, MXX - 260, G2[0] + GH / 2 + 260, G2[1] - GH / 2 - 60, LED[1] + LEDH / 2 + 40, dW);
const kMeio = enq(tMeio - 0.05, G2[0] - GH / 2 - 60, G2[0] + GH / 2 + 60, G2[1] - GH / 2 - 30, LED[1] + LEDH / 2 + 30, dW);
const kLose = enq(tLose + 0.15, W1.x - 1.6 * LW, G2[0] + GH / 2 + 80, G2[1] - GH / 2 - 80, FY + 80, dW);
const kFree = enq(tFree - 0.3, G2[0] - GH / 2 - 120, G2[0] + GH / 2 + 120, G2[1] - GH / 2 - 40, LED[1] + LEDH / 2 + 30, dW);
const kGain = enq(tGain + 0.15, BRX - 700, W1.x + LW / 2 + 60, FY - BR_OU.hw - 60, FY + 70, dP);
const kThree = enq(tThree + 0.2, W1.x - LW / 2 - 200, W3.x + LW / 2 + 200, TOPO - 80, FY + 70, dW);
const kSame = enq(tSame + 0.15, BRX - 300, G2[0] + GH / 2 + 60, FY - BR_ME.hw - 60, FY + 60, dP);
const kHund = enq(tHund - 0.08, BRX - 250, G2[0] + LEDW / 2 + 20, FY - BR_DIN.hw - 40, FY + 20, dP);
const kRight = enq(tRight + 0.15, BRX - 280, MXX + 260, FY - BR_OU.hw - 70, FY + 40, dP);
const kMost = enq(tMost + 0.55, -960, 960, -540, 540, 10, "o", 0, 1, false);
const kSo = enq(tSo + 0.25, W2.x - 0.45 * LW, W3.x + LW / 2 + 60, TOPO - 60, LED[1] + LEDH / 2 + 30, dW);
const kMiss = enq(tMiss + 0.1, BRX - 330, W1.x + 0.3 * LW, FY - BR_BOL.hw - 50, FY + 40, dP);
const kVoa = enq(tComes + 0.55, W1.x, W3.x, TOPO - 40, FY - 0.1 * W2.hw, dW, "io");
const kTamb = enq(tPocket - 0.06, TAMB[0] - 1.3 * R_TAMB, TAMB[0] + 1.3 * R_TAMB, TAMB[1] - 1.05 * R_TAMB, TAMB[1] + 1.05 * R_TAMB, dW, "o", 0, 1, false);
const PORT_D = dW - 0.03, PORT_HP = (2.4 * R_TAMB * F) / PORT_D, T_MERG = tPocket + 0.08;
export const CAM: Key[] = [
  k0, kBr, seg(kBr, 47.7, 20, 8),
  kAd, seg(kAd, 49.2, -15, 6, 0.2, 1),
  kSel, seg(kSel, tSlow - 0.1, 10, 0, 0.15, -1),
  kSlow, seg(kSlow, tTij, 12, 4),
  kTij, seg(kTij, tSub - 0.45, 10, 0, 0.12),
  kPap, seg(kPap, tEmp - 0.1, 6, 4, 0.1),
  kEmp, seg(kEmp, tEat - 0.5, 4, 6, 0.1),
  kEat, seg(kEat, tLeft - 0.1, -12, 0, 0.15),
  kLeft, seg(kLeft, tRun - 0.05, 10, 0, 0.12),
  kRun, seg(kRun, tNot - 0.12, -10, 0, 0.1),
  kNot, seg(kNot, tJob - 0.42, 6, 4, 0.15, 1),
  kJob, seg(kJob, tLint - 0.3, -8, 0, 0.12),
  kLint, seg(kLint, tFrag - 0.05, 4, 0, 0.1),
  kFrag, seg(kFrag, tNap - 0.08, 6, 0, 0.12),
  kGu1, seg(kGu1, tDois - 0.45, 6, 0, 0.12),
  kGu3, seg(kGu3, tTip - 0.55, 4, 0, 0.12),
  kMed, seg(kMed, tMeio - 0.35, 8, 0, 0.12),
  kMeio, seg(kMeio, tLose - 0.05, 0, 0, 0.1),
  kLose, seg(kLose, tFree - 0.6, -10, 0, 0.1),
  kFree, seg(kFree, tOr - 0.02, 0, 0, 0.12, 1),
  kGain, seg(kGain, tThree - 0.12, 10, 0, 0.12),
  kThree, seg(kThree, tSame - 0.1, 0, 0, 0.12),
  kSame, seg(kSame, tHund - 0.4, 8, 0, 0.1),
  kHund, seg(kHund, tRight - 0.04, 6, 0, 0.15),
  kRight, seg(kRight, tMost - 0.05, 0, 0, 0.1),
  kMost, seg(kMost, tSo - 0.05, 0, 0, 0.1),
  kSo, seg(kSo, tMiss - 0.4, -6, 0, 0.15),
  kMiss, seg(kMiss, tComes + 0.12, 6, 0, 0.12),
  kVoa, kTamb,
  ...mergulho(T_MERG, B0, [kTamb[1], kTamb[2]], kTamb[3], TAMB, PORT_D, PORT_HP).slice(1),
];

// =====================================================================================================================
// as camadas
// =====================================================================================================================
// a lavadora cai do alto e quica (o capítulo 1 mergulha no salão vazio)
const cai = (t0: number, d: number) => (t: number) => {
  const u = (t - t0) / 0.18;
  if (u < 1) return { dy: (-(1 - u * u) * 1500 * F) / d };
  const v = t - t0 - 0.18; return { dy: (-Math.max(0, Math.sin(v * 18)) * 34 * Math.exp(-v * 7) * F) / d };
};
const sobe = (t0: number, p: Pos, dur = 0.22) => (t: number) => ({ dy: ((1 - outC(lin(t, t0, t0 + dur))) * p.hw * 0.8 * F) / p.d });
const anda = (t0: number, dur: number, dxw: number, d: number) => (t: number) => ({ dx: ((1 - outC(lin(t, t0, t0 + dur))) * dxw * F) / d });

// os sete tijolos: caem um a um, quatro voam para o tambor da 3ª, três balançam («fragile») e saem antes do medidor
const tijolo = (i: number): Layer => {
  const x = TIJ_X(i), t0 = tTij + 0.05 + i * 0.09, come = tEat + 0.06 + (i - 3) * 0.17;
  return O("c2-tijolo", x, TIJ_Y, dW - 0.004, TH, { sharp: true, from: t0, to: i >= 3 ? come + 0.42 : tPapelSai,
    mv: (t) => {
      if (t < t0 + 0.16) { const u = clamp((t - t0) / 0.16); return { dy: (-(1 - u * u) * 700 * F) / dW }; }
      if (i >= 3 && t >= come) {
        const u = clamp((t - come) / 0.42), ex = TAMB[0] - x, ey = TAMB[1] - TIJ_Y;
        return { dx: (ex * u * F) / dW, dy: ((ey * u - 260 * Math.sin(u * Math.PI)) * F) / dW, rot: u * (i % 2 ? 160 : -160), s: 1 - 0.55 * u };
      }
      if (i < 3 && t >= tFrag) { const v = t - tFrag, a = Math.exp(-v * 2.2); return { rot: Math.sin(v * 26 + i) * 7 * a, dx: (Math.sin(v * 19 + i * 2) * 10 * a * F) / dW }; }
      return {};
    } });
};
// carrinhos (os clientes): 2 na frente da 1ª, 3 na frente e à direita da 3ª; o da ponta esquerda vai embora e volta empurrado
const CAR0 = pos(INT, "carrinho-roupa", 700, 682, dK, 1.05), CARW = larg(CAR0);
const carro = (xw: number) => ({ ...CAR0, x: xw });
const C1 = carro(W1.x - 0.22 * LW), C2 = carro(W1.x + 0.28 * LW), C3 = carro(W3.x - 0.22 * LW), C4 = carro(W3.x + 0.28 * LW), C5 = carro(W3.x + 0.85 * LW);
const chega = [79.0, 79.15, 78.55, 78.7, 78.85];
const tSai1 = tLose + 0.08, tVolta1 = tGain - 0.05, tSome = tMiss + 0.15;
const rodaDe = (t0: number, dxw: number) => (t: number) => { const e = outC(lin(t, t0, t0 + 0.55)); return { dx: ((1 - e) * dxw * F) / dK, dy: (-Math.abs(Math.sin(e * Math.PI * 3)) * 6 * (1 - e) * F) / dK }; };
const somePraEsquerda = (t0: number) => (t: number) => { const e = lin(t, t0, t0 + 0.7); return { dx: ((-e * e * 2.6 * LW) * F) / dK }; };
const carro1mv = (t: number) => {
  if (t >= tSome) return somePraEsquerda(tSome)(t);
  if (t < tSai1) return rodaDe(chega[0], -1.6 * LW)(t);
  if (t < tVolta1) { const e = lin(t, tSai1, tSai1 + 0.6); return { dx: ((-e * e * 2.2 * LW) * F) / dK, rot: -3 * Math.sin(e * 20) * (1 - e) }; }
  return rodaDe(tVolta1, -1.3 * LW)(t);
};
const somePraDireita = (t0: number) => (t: number) => { const e = lin(t, t0, t0 + 0.7); return { dx: ((e * e * 2.6 * LW) * F) / dK }; };
const carros: Layer[] = [
  // «every missing one»: os dois da 1ª saem para a esquerda (na frente do Brody), os dois da 3ª para a direita
  em(C1, { life: 0, sharp: true, from: chega[0], to: tSome + 0.75, mv: carro1mv }),
  em(C2, { life: 0, sharp: true, from: chega[1], to: tSome + 0.8, mv: (t) => t < tSome + 0.06 ? rodaDe(chega[1], -1.6 * LW)(t) : somePraEsquerda(tSome + 0.06)(t) }),
  em(C3, { life: 0, sharp: true, from: chega[2], to: tSome + 0.75, mv: (t) => t < tSome ? rodaDe(chega[2], 2.4 * LW)(t) : somePraDireita(tSome)(t) }),
  em(C4, { life: 0, sharp: true, from: chega[3], to: tSome + 0.8, mv: (t) => t < tSome ? rodaDe(chega[3], 2.4 * LW)(t) : somePraDireita(tSome + 0.06)(t) }),
  em(C5, { life: 0, sharp: true, from: chega[4], mv: rodaDe(chega[4], 2.4 * LW) }),
  H((w, h) => <Q.Xis w={w} h={h} t0={tSai1 - 0.02} ate={tVolta1} />, add(ponto(C1, 0.5, 0.55), 0, 0), dK - 0.01, 0.7 * CARW, 0.7 * CARW,
    { from: tSai1 - 0.02, to: tVolta1, mv: carro1mv }),
];
// Brody empurra o carrinho de volta («Or gain one!»): as mãos na alça esquerda do carrinho, os dois chegam juntos
const BR_EMP = encosta(como(BR_AD, "c2-brody-empurra", false), 0.9, 0.45, C1.x - CARW / 2 + 30);

// o dinheiro que chove no Brody, na profundidade dele (a chuva do kit cai perto da lente: notas enormes e borradas na cara)
const chuvaB = (i: number, t0: number, x0: number): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const st = t0 + i * 0.09, d = dP - 0.05 - 0.02 * r(6), v = 1000 + 500 * r(3);
  return O("nota-dolar", x0 + (r(2) - 0.5) * 760, TOPO - 450 - 350 * r(1), d, 95 + 45 * r(5), { from: st, to: st + 1.9, sharp: true,
    mv: (t) => ({ dy: ((t - st) * v * F) / d, dx: (Math.sin((t - st) * 3 + i) * 70 * F) / d, rot: (t - st) * (r(4) > 0.5 ? 170 : -170) }) });
};
// as fatias da frente da pintura (a fileira de máquinas da esquerda e a mesa) ficam na frente do palco: no 1º plano passam pela
// câmera e somem enquanto ela avança; no 2º não entram (como o plano de perto da amostra)
const voaFrente = (t: number) => { const u = lin(t, 46.32, 46.64); return { s: 1 + 0.9 * u * u, o: 1 - u }; };

// atmosfera: a mesma luz da janela da amostra
const atmos = { poeira: 8, seed: 12, raios: { x: 0.62, ang: 22, forca: 0.22 } };

const mundo = (nitidoBG: boolean): Layer[] => [
  FONT,
  ...fatias("cen-lav-interior", DS_INT, (i) => (nitidoBG ? { sharp: true, ...(i >= 3 ? { to: 46.66, mv: voaFrente } : {}) } : {}) as Partial<Layer>)
    .filter((_, i) => nitidoBG || i < 3),
  // a fatia do meio acaba numa borda arredondada; sem as da frente, o fundo borrado (p0) aparecia ali como mancha. As duas da
  // frente voltam ATRÁS do palco (logo depois da do meio): a pintura nítida preenche a esquerda e o chão sem tapar ninguém
  ...fatias("cen-lav-interior", [DS_INT[0], DS_INT[1], DS_INT[2], dR + 0.035, dR + 0.03], () => ({ sharp: true })).slice(3),
  // as três lavadoras (a 3ª abre duas vezes: come os tijolos; engole a nota e vira o portal)
  em(W2, { life: 0, sharp: true, from: tW2, mv: cai(tW2, dW) }),
  em(W1, { life: 0, sharp: true, from: tW1, mv: cai(tW1, dW) }),
  em(W3, { life: 0, sharp: true, from: tW3, to: tEat - 0.35, mv: cai(tW3, dW) }),
  em(W3A, { life: 0, sharp: true, from: tEat - 0.35, to: t33 - 0.4, mv: pulo(tEat - 0.35) }),
  em(W3, { life: 0, sharp: true, from: t33 - 0.4, to: tComes + 0.2, mv: pulo(t33 - 0.4) }),
  em(W3A, { life: 0, sharp: true, from: tComes + 0.2, mv: pulo(tComes + 0.2) }),
  ...[[W2, tW2], [W1, tW1], [W3, tW3]].map(([w, t0]) => H((ww, hh) => <P.Puf w={ww} h={hh} t0={(t0 as number) + 0.18} />, [(w as Pos).x, FY - 40], dW - 0.03, 1.1 * LW, 0.55 * LW,
    { from: (t0 as number) + 0.17, to: (t0 as number) + 0.8 })),
  // o tambor girando atrás dos vidros da 1ª e da 3ª (as máquinas ligam quando os clientes chegam)
  H((w, h) => <Q.TamborGira w={w} h={h} from={78.6} vel={(t) => t < tThree ? 0.9 : t < tMiss ? 1.9 : 0.9} />, G1, dW - 0.01, 2 * RG, 2 * RG, { from: 78.6 }),
  H((w, h) => <Q.TamborGira w={w} h={h} from={78.75} ate={tComes + 0.15} vel={(t) => t < tThree ? 1.0 : t < tSo + 0.4 ? 2.0 : t < tMiss ? 3.2 : 0.6} />, G3, dW - 0.01, 2 * RG, 2 * RG,
    { from: 78.75, to: tComes + 0.45 }),
  // ---- Brody ----
  em(BR_DIN, { from: tBR, to: tAdes, mv: sobe(tBR, BR_DIN) }),
  em(BR_AD, { from: tAdes, to: tSel, mv: pulo(tAdes) }),
  em(BR_SEL, { from: tSel, to: tSlow + 0.1, mv: pulo(tSel) }),
  // o Brody ouve o razão: leva susto no «pay yourself a dime», faz a conta nos dedos no «ninety percent»
  em(BR_OU, { from: tSlow + 0.1, to: tPag }),
  em(BR_SU, { from: tPag, to: tEmp + 0.3, mv: pulo(tPag) }),
  em(BR_ME, { from: tEmp + 0.3, to: tEat, mv: pulo(tEmp + 0.3) }),
  em(BR_SU, { from: tEat, to: t33, mv: pulo(tEat) }),
  em(BR_OU, { from: t33, to: tFree }),
  em(BR_SU, { from: tFree, to: tVolta1, mv: pulo(tFree) }),
  em(BR_EMP, { from: tVolta1, to: tSame, mv: (t) => ({ ...anda(tVolta1, 0.55, -1.3 * LW, dP)(t), ...pulo(tVolta1)(t) }) }),
  em(alinha(como(BR_AD, "brody-mede"), 0.5, ponto(BR_EMP, 0.45, 0.5)[0]), { from: tSame, to: fw("that's", 5), mv: pulo(tSame) }),
  em(alinha(como(BR_AD, "brody-dinheiro"), 0.47, ponto(BR_EMP, 0.45, 0.5)[0]), { from: fw("that's", 5), to: tRight, mv: pulo(fw("that's", 5)) }),
  em(BR_OU, { from: tRight, to: tComes, mv: pulo(tRight) }),
  em(BR_BOL, { from: tComes, mv: pulo(tComes) }),
  // o dinheiro que chove no Brody: «seventy-seven grand» e «a hundred grand»
  ...Array.from({ length: 9 }, (_, i) => chuvaB(i, tBR - 0.05, BRX)),
  ...Array.from({ length: 9 }, (_, i) => chuvaB(i + 20, tHund + 0.05, ponto(BR_EMP, 0.45, 0.5)[0])),
  // a etiqueta de prova (só na fala do Brody: cai quando o Max bate o razão) e o adesivo
  H((w, h) => <Q.EtiquetaProva w={w} h={h} from={tBR + 0.1} titulo="BRODY'S MATH"
    linhas={[{ de: tBR + 0.12, rot: "Owner earnings", val: "$77,104/yr" }, { de: tAdes + 0.05, rot: "÷ Price", val: "$287,000" },
      { de: t27, rot: "= 27% a year", cor: "#a8740a", grande: true }]}
    selo="BizBuySell, median of sales reported in 2025 · owner earnings = SDE, before loan payments, taxes and the owner's own pay" />,
    TAGC, dW - 0.02, TAGW, TAGH, { from: tBR + 0.1, to: tSlow + 0.6,
      mv: (t) => { const u = lin(t, tSlow, tSlow + 0.55); return { dy: ((u * u * 700) * F) / dW, rot: -u * 30, o: 1 - u }; } }),
  H((w, h) => <Q.AdesivoTxt w={w} h={h} t0={t27 - 0.02} big="27%" small="A YEAR" />, ADES, dW - 0.03, 0.66 * RG, 0.66 * RG, { from: t27 - 0.02, to: tSlow + 0.75, mv: (t) => { const u = lin(t, tSlow + 0.2, tSlow + 0.7); return { dy: ((u * u * 600) * F) / dW, rot: u * 60, o: 1 - u }; } }),
  H((w, h) => <Q.FundoChora w={w} h={h} from={tSel + 0.12} />, FUNDO, dP - 0.02, 0.24 * BR_SEL.hw, 0.38 * BR_SEL.hw, { from: tSel + 0.12, to: tSlow + 0.2 }),
  // ---- Max ----
  em(MX_V, { from: 49.55, to: tSlow, mv: sobe(49.55, MX_V, 0.25) }),
  em(MX_B, { from: tSlow, to: tTij - 0.05, mv: pulo(tSlow) }),
  em(MX_AP, { from: tTij - 0.05, to: tEmp, mv: pulo(tTij - 0.05) }),
  em(MX_B, { from: tEmp, to: fw("government-backed"), mv: pulo(tEmp) }),
  em(MX_AP, { from: fw("government-backed"), to: tEat - 0.3, mv: pulo(fw("government-backed")) }),
  em(MX_V, { from: tEat - 0.3, to: tLeft - 0.05 }),
  em(MX_AP, { from: tLeft - 0.05, to: tRun, mv: pulo(tLeft - 0.05) }),
  em(MX_POR, { from: tRun, to: tNot, mv: pulo(tRun) }),
  em(MX_V, { from: tNot, to: tNap }),
  em(MX_B, { from: tNap, to: tCima - 0.1, mv: pulo(tNap) }),
  em(MX_AP, { from: tCima - 0.1, to: tMed, mv: pulo(tCima - 0.1) }),
  em(MX_GI, { from: tMed, to: tFree + 0.4, mv: pulo(tMed) }),
  em(MX_V, { from: tFree + 0.4, to: tRight }),
  em(MX_APB, { from: tRight, to: tMost, mv: pulo(tRight) }),
  em(MX_POR, { from: tMost, to: tSo, mv: pulo(tMost) }),
  em(MX_V, { from: tSo }),
  // ---- Frank ----
  em(FR_BR, { from: 50.5, to: tEat + 0.1 }),
  em(FR_BOL, { from: tEat + 0.1, to: tNot + 0.02, mv: pulo(tEat + 0.1) }),
  em(FR_BR, { from: tNot + 0.02, to: fw("That's", 3), mv: pulo(tNot + 0.02) }),
  em(FR_POL, { from: fw("That's", 3), to: fw("with", 2), mv: pulo(fw("That's", 3)) }),
  em(FR_PEG, { from: fw("with", 2), to: tFrag + 0.3, mv: pulo(fw("with", 2)) }),
  O("c2-fiapo", LINT[0], LINT[1] + 0.02 * FR_PEG.hw, dP - 0.02, 0.15 * FR_PEG.hw, { from: fw("with", 2), to: tFrag + 0.3, sharp: true,
    mv: (t) => ({ rot: 8 * Math.sin(t * 6), s: 1 + 0.25 * (1 - outC((t - tLint) / 0.15)) * (t >= tLint ? 1 : 0) }) }),
  em(FR_ESF, { from: tFrag + 0.3, to: tMiss, mv: pulo(tFrag + 0.3) }),
  em(FR_BR, { from: tMiss, mv: pulo(tMiss) }),
  // ---- o razão do Max no vidro da 2ª ----
  H((w, h) => <Q.Razao w={w} h={h} from={tSlow + 0.03} ts={{ sub: tSub, pag: tPag, emp: tEmp + 0.05, prest: t44, sobra: t33 }} />, PAPC, dW - 0.003, PAPW, PAPH,
    { from: tSlow + 0.03, to: tNap + 0.5,
      mv: (t) => { const u = lin(t, tNap - 0.04, tNap + 0.5); return { dy: ((u * u * 900) * F) / dW, rot: u * 25, o: 1 - u }; } }),
  // o carimbo cai na pausa depois de «job,» (o som do carimbo vai ali, fora da palavra)
  STAMPL("A JOB", PAPC[0] + 0.18 * PAPW, PAPC[1] + 0.12 * PAPH, dW - 0.004, 0.42 * PAPW, tJob + 0.26, -10, { to: tNap + 0.02 }),
  // os tijolos e as etiquetas deles
  ...Array.from({ length: 7 }, (_, i) => tijolo(i)),
  Tw("$77K / yr", [W2.x, TOPO + 70], dW - 0.01, 78, tTij + 0.7, YELLOW, tEat + 0.1),
  Tw("− $44K / yr", [(TIJ_X(3) + TIJ_X(6)) / 2, TOPO + 70], dW - 0.01, 78, t44, { ...YELLOW, color: "#ff6a5a" }, tLeft),
  Tw("$33K / yr", [(TIJ_X(0) + TIJ_X(2)) / 2, TOPO + 70], dW - 0.01, 78, t33, { ...YELLOW, color: "#9ff0c0" }, tNap),
  // ---- o guardanapo ----
  H((w, h) => <Q.GuardanapoRegra w={w} h={h} from={tNap + 0.05}
    ts={{ titulo: tNap + 0.1, cima: tCima, barra: tDiv, baixo: fw("what"), loja: tLoja, dois: tDois, dia: tDia, empate: tEmpate }} />, GUC, dW - 0.006, GUW, GUH,
    { from: tNap + 0.02, to: tPapelSai + 0.55,
      mv: (t) => { const u = lin(t, tPapelSai, tPapelSai + 0.55); return { ...pulo(tNap + 0.02)(t), dy: ((u * u * 900) * F) / dW, rot: u * 25, o: 1 - u }; } }),
  // ---- o medidor, o painel do pagamento ----
  O("mostrador", G2[0], G2[1], dW - 0.02, GH, { sharp: true, from: tMed, mv: (t) => ({ s: 0.3 + 0.7 * outC(lin(t, tMed, tMed + 0.25)) }) }),
  H((w, h) => <Q.MedidorGiros w={w} h={h} giros={giros} meio={[tMeio, fw("zero.") + 0.5]} from={tMed} />,
    [G2[0] + (0.491 - 0.5) * (GH * 826) / 845, G2[1] + (0.498 - 0.5) * GH], dW - 0.025, 2 * 0.375 * (GH * 826) / 845, 2 * 0.375 * (GH * 826) / 845,
    { from: tMed, mv: (t) => ({ s: 0.3 + 0.7 * outC(lin(t, tMed, tMed + 0.25)) }) }),
  H((w, h) => <Q.PainelPaga w={w} h={h} from={tMed + 0.1} valor={pagaTxt} cor={pagaCor} bates={[tHalf + 0.3, tFree, tHund]} />, LED, dW - 0.02, LEDW, LEDH, { from: tMed + 0.1 }),
  ...carros,
  // o «Or gain one!»: o carrinho volta (já está em carros) — o «X» some junto
  // ---- custos fixos: quatro etiquetas com cadeado ----
  ...[
    { txt: "RENT", c: ponto(W2, 0.5, 0.04), d: dW - 0.04, s: 0.62, de: tMost + 0.1 },
    { txt: "LOAN", c: ponto(W3, 0.5, 0.06), d: dW - 0.04, s: 0.62, de: tMost + 0.3 },
    { txt: "REPAIRS", c: ponto(W1, 0.5, 0.06), d: dW - 0.04, s: 0.62, de: tMost + 0.5 },
    { txt: "PAYROLL", c: ponto(FR_ESF, 0.6, 0.34), d: dP - 0.03, s: 0.8, de: tMost + 0.7 },
  ].map((k) => { const ww = (k.s * 230 * k.d) / F, hh = ww * 1.25;
    return H((w, h) => <Q.CustoFixo w={w} h={h} from={k.de} trava={tFixed} txt={k.txt} />, add(k.c, 0, hh / 2), k.d, ww, hh, { from: k.de, to: tSo + 0.5 }); }),
  // ---- o giro a mais: moeda na fenda, nota que sai do vidro ----
  O("moeda", FENDA3[0] + 300, FENDA3[1] - 500, dW - 0.05, 60, { from: tSo + 0.1, to: tSo + 0.55, sharp: true,
    mv: (t) => { const u = clamp((t - tSo - 0.1) / 0.45); return { dx: ((-300 * u) * F) / dW, dy: ((500 * u * u) * F) / dW, rot: u * 720, s: 1 - 0.4 * u }; } }),
  O("nota-dolar", G3[0], G3[1], dW - 0.05, 0.12 * W3.hw, { from: tProfit, to: tProfit + 0.9, sharp: true,
    mv: (t) => { const u = clamp((t - tProfit) / 0.9); return { dx: ((-200 * u) * F) / dW, dy: ((-650 * u + 200 * u * u) * F) / dW, rot: u * 400, s: 0.6 + 0.8 * u }; } }),
  H((w, h) => <Q.MaisDinheiro w={w} h={h} t0={tProfit} txt="+$" />, add(G3, 0.45 * RG, -0.4 * RG), dW - 0.06, 0.9 * RG, 0.5 * RG, { from: tProfit, to: tProfit + 1.2 }),
  // ---- a nota que sai do bolso do Brody e voa para o tambor aberto ----
  O("nota-dolar", bolso[0], bolso[1], dK - 0.1, 0.1 * W3.hw, { from: tComes + 0.05, to: T_MERG + 0.05, sharp: true,
    mv: (t) => { const u = clamp((t - tComes - 0.05) / (T_MERG - tComes - 0.15)), e = u * u * (3 - 2 * u);
      return { dx: (((TAMB[0] - bolso[0]) * e) * F) / (dK - 0.1), dy: (((TAMB[1] - bolso[1]) * e - 420 * Math.sin(e * Math.PI)) * F) / (dK - 0.1), rot: u * 900, s: 1 - 0.5 * clamp((u - 0.8) / 0.2) }; } }),
  // ---- o portal: o tambor aberto da 3ª mostra a sala dos fundos ----
  portalH((w, h) => <P.PortalJ w={w} h={h} bg="cen-lav-fundos" ini={{ x: 0.5, y: 0.5, r: 1 / 2.4 }} abre={[T_MERG + 0.12, B0 - 0.06]} aparece={[tPocket - 0.25, tPocket + 0.05]} />,
    TAMB, PORT_D, PORT_HP, { from: tPocket - 0.3 }),
];

// =====================================================================================================================
// os planos: o primeiro com o cenário nítido (casa com o portal do capítulo 1); o segundo com o desfoque de profundidade
// =====================================================================================================================
const foco = (t: number) => (t < T_MERG ? dR : dR + (PORT_D - dR) * lin(t, T_MERG, T_MERG + 0.3));
const TROCA = 50.72;
const sA: Shot = { a: A0, b: TROCA, fade: 0, hits: [t27], atmos, focus: foco, layers: mundo(true), cam: CAM };
const sB: Shot = { a: TROCA, b: B0, fade: 0.35, hits: [t44, tLint, tFree, tHund], atmos, focus: foco, layers: mundo(false), cam: CAM };
export const SHOTS: Shot[] = [sA, sB];
// nada na tela fora do mundo neste capítulo
export const TELA: React.FC = () => null;
