// Capítulo 7 do episódio da lavanderia («The Economics Of», filme em camadas): o veredito, falas veredito-1 … veredito-6,
// 328,49–364,19 s. Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md. Uma câmera contínua no interior da loja:
//   V1 abre no interior vazio ([0,0], ninguém por 0,3 s); um carrinho de roupa cruza colado na lente e revela a lavadora com o
//      seletor-medidor e o Max girando; o ponteiro vai e volta (printer/pit) e PARA DE VEZ no «printer.» (impacto); o visor
//      do painel pergunta «HELD BY: ???», o Brody entra apontando para si mesmo; o Max ergue o guardanapo («Napkin Rule
//      number two») e o bate na porta da lavadora
//   V2 a conta da Regra nº 2 no guardanapo, câmera TRAVADA: preço ÷ lucro do ano antes do empréstimo (a conta de água
//      confirma) = retorno, $287,000 ÷ $77,104 ≈ 3.7 anos («four», impacto); anos de contrato − retorno ≥ 10 («under 10:
//      the lease adds little or nothing»); a loja típica ≈ 14 anos de contrato («fourteen», impacto, o Max bate a palma)
//   V3 o desfecho, plano aberto TRAVADO com os três: o contrato do Brody («Mine has seven»), «yours?» no visor, o ✗, a
//      moeda do Brody entra na fenda, o visor vira LANDLORD («landlord's», impacto) e o carimbo; o Frank ergue o contrato;
//      o Brody com o guardanapo pequeno; o guardanapo descola e o mostrador vira o portal → mergulho na parede do Max.
import React from "react";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { F, K, outC } from "./kit";
import { PX, lin, FONT, DS_INT, DIM } from "./camadas";
import type { V2 } from "./camadas";
import { PortalJ } from "./pecas";
import PAL from "./palavras-episodio.json";
import {
  pos, como, ponto, rosto, encosta, larg, em, fatias, portalH, pulo, add, H, poseEm, MOSTRADOR78, Visor, GuardanapoConta,
  PapelTexto, Carimbo, moedaVoa, oval, caixaMao, sublinha, xis,
} from "./pecas78";
import type { Cena, Pos, Trecho, Marca, Troca } from "./pecas78";

// ---------- tempo da voz (só as falas deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem: string; trecho: string };
const WS = (PAL as Wd[]).filter((w) => w.trecho.startsWith("veredito"));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
// a 1ª ocorrência da palavra que começa em «desde» ou depois (várias palavras se repetem no capítulo)
const acha = (txt: string, desde = 0) => { for (const x of WS) if (x.start >= desde - 0.01 && nrm(x.text) === nrm(txt)) return x; throw new Error("palavra " + txt + " " + desde); };
const fw = (txt: string, desde = 0) => acha(txt, desde).start;
const fe = (txt: string, desde = 0) => acha(txt, desde).end;
export const A7 = 328.49, B7 = 364.19;

// ---------- a cena: interior da loja (horizonte e altura da câmera da pintura, como na amostra) ----------
const INT: Cena = { hor: 427, cam: 0.95 };
const dW = 9.5;                                       // na fatia do chão da frente (p3 em 9,57), um pouco à frente dela
const LAVM = 2.1;                                     // altura da lavadora comercial (m)
const W = pos(INT, "lavadora", 760, 690, dW, LAVM);
const mW = W.hw / LAVM;                               // unidades de mundo por metro nesta profundidade
const PORTA = ponto(W, 0.515, 0.451), R_ARO = 0.25 * W.hw;
const FENDA = ponto(W, 0.905, 0.1);                    // a caixa de moedas do painel
const VISOR = ponto(W, 0.285, 0.075);                  // visor do painel (por cima do visorzinho da imagem)

// o seletor-medidor: vai e volta e para de vez no «printer.»
const tPr = fw("printer.", 331), tPit = fw("money", 330);
const valor = (t: number) => t < fw("Money") ? 0.12 * Math.sin(t * 6)
  : t < tPit ? 0.85 * outC(lin(t, fw("Money"), fw("Money") + 0.28))
  : t < tPr ? 0.85 - 1.7 * outC(lin(t, tPit, tPit + 0.28))
  : -0.85 + 1.82 * outC(lin(t, tPr, tPr + 0.07)) - 0.06 * Math.sin(Math.min(1, (t - tPr) / 0.3) * Math.PI * 3) * (1 - lin(t, tPr, tPr + 0.3));
const tremor = (t: number) => (t < tPr ? 1 : 0);
const MOST_H = (2 * R_ARO * 845) / 826, MOST_W = 2 * R_ARO;
const FACE: V2 = [PORTA[0] + (0.491 - 0.5) * MOST_W, PORTA[1] + (0.498 - 0.5) * MOST_H], R_FACE = 0.375 * MOST_W;

// o guardanapo da Regra nº 2, colado na porta (por cima do mostrador)
// alto na porta (1,13–1,77 m do chão): cabe no quadro junto com a cabeça do Max, e a mão de quem escreve alcança as linhas
const NAP: V2 = add(PORTA, 0, -0.3 * mW), NAP_W = 0.78 * mW, NAP_H = 0.64 * mW, dNap = dW - 0.04;
const NAP_L = NAP[0] - NAP_W / 2;                      // borda esquerda (o Max escreve e aponta por ali)
const tBate = fe("two.") + 0.01;                       // o guardanapo bate na porta na pausa depois de «two.»
const tConta = fe("loan,") + 0.03;                     // a conta de água presa no canto, na pausa depois de «loan,»
const S = 0.074, s = 0.042;                            // tamanho da letra (fração da altura do guardanapo)
const TRECHOS: Trecho[] = [
  { txt: "NAPKIN RULE #2", t: tBate, dur: 0, x: 0.07, y: 0.06, size: 0.085, cor: "#0d4a47" },
  { txt: "PRICE", t: fw("Take"), dur: 0.45, x: 0.07, y: 0.19, size: S },
  { txt: "÷ YEARLY PROFIT", t: fw("Divide"), dur: 1.2, x: 0.27, y: 0.19, size: S },
  { txt: "(before the loan · the water bill backs it up)", t: fw("the", 338.7), dur: 1.4, x: 0.07, y: 0.285, size: s },
  { txt: "= PAYBACK", t: fw("That's"), dur: 0.55, x: 0.07, y: 0.355, size: S },
  { txt: "$287,000 ÷ $77,104 ≈", t: fw("For"), dur: 1.5, x: 0.07, y: 0.465, size: 0.066 },
  { txt: "3.7 yrs", t: fw("four"), dur: 0.3, x: 0.6, y: 0.462, size: 0.072, cor: "#c81e1e" },
  { txt: "LEASE LEFT", t: fw("take", 344), dur: 0.9, x: 0.07, y: 0.575, size: S },
  { txt: "− PAYBACK", t: fw("minus"), dur: 0.65, x: 0.405, y: 0.575, size: S },
  { txt: "≥ 10", t: fw("ten"), dur: 0.3, x: 0.735, y: 0.575, size: S, cor: "#c81e1e" },
  { txt: "under 10: the lease adds little or nothing", t: fw("under", 348.5), dur: 2.6, x: 0.07, y: 0.67, size: s },
  { txt: "TYPICAL STORE:", t: fw("For", 351.8), dur: 0.7, x: 0.07, y: 0.76, size: 0.05 },
  { txt: "≈ 14 YRS OF LEASE", t: fw("fourteen"), dur: 0.55, x: 0.34, y: 0.735, size: 0.08, cor: "#c81e1e" },
];
const MARCAS: Marca[] = [
  { d: sublinha(70, 640, 152), t: tBate, dur: 0.01, cor: "#0d4a47", esp: 0.008 },
  { d: oval(585, 452, 815, 548), t: fw("four") + 0.25, dur: 0.3 },
  { d: oval(720, 565, 880, 660), t: fw("ten") + 0.25, dur: 0.3 },
  { d: caixaMao(318, 718, 832, 835), t: fw("fourteen") + 0.4, dur: 0.35, esp: 0.011 },   // acima do selo (0,855–0,95)
];
const SELO: [number, string[]] = [fw("For"), ["Our rule of thumb · numbers: BizBuySell,", "median of sales reported in 2025"]];

// ---------- o elenco ----------
// O Max à esquerda da lavadora; cada pose encosta a mão no ponto que importa (o aro do mostrador, a borda do guardanapo).
const dMx = dW - 0.05, MX0 = pos(INT, "max-gira", 525, 700, dMx);
const mxGira = (() => { const fy = ponto(MX0, 0.88, 0.2)[1] - PORTA[1]; return encosta(MX0, 0.88, 0.2, PORTA[0] - Math.sqrt(Math.max(0, R_ARO * R_ARO - fy * fy)) + 12); })();
const mxPose = (s_: string, fx: number, fy: number, alvo: number, flip = false): Pos => encosta(como(MX0, s_, flip), fx, fy, alvo);
const MX: Record<string, Pos> = {
  gira: mxGira,
  viseira: { ...como(mxGira, "max-viseira"), x: mxGira.x - 0.05 * mW },
  porta: encosta(como(MX0, "max-porta", true), 0.06, 0.4, PORTA[0] - R_ARO * 0.95),   // a palma (virada) mostra a lavadora
  guardanapo: { ...como(mxGira, "max-guardanapo"), x: mxGira.x - 0.12 * mW },
  bate: mxPose("max-bate", 0.93, 0.16, NAP_L + 0.16 * NAP_W),
  escreve: mxPose("max-escreve", 0.93, 0.1, NAP_L + 0.1 * NAP_W),
  aponta: mxPose("max-aponta", 0.95, 0.2, NAP_L + 0.04 * NAP_W),
};
const MAX_T: [number, keyof typeof MX][] = [
  [328.9, "gira"], [tPr + 0.22, "viseira"], [fw("who's"), "porta"], [fw("Napkin"), "guardanapo"], [tBate - 0.06, "bate"],
  [fw("Divide"), "escreve"], [fw("the", 338.7), "aponta"], [fw("That's"), "escreve"], [fw("four"), "aponta"], [fw("Now"), "escreve"],
  [fw("ten"), "aponta"], [fw("remember,"), "viseira"], [fw("For", 351.8), "escreve"], [fw("fourteen"), "aponta"], [fw("Mine") + 0.1, "viseira"],
  [fw("Ten", 355), "aponta"], [fw("Less,"), "viseira"], [fe("landlord's.") + 0.01, "bate"], [fw("Read") + 0.5, "viseira"],
];
const maxLayers: Layer[] = MAX_T.map(([t0, k], i) => em(MX[k], { from: t0, to: i + 1 < MAX_T.length ? MAX_T[i + 1][0] : B7, mv: i === 0 ? undefined : pulo(t0) }));
const maxEm = (t: number): Pos => { let k: keyof typeof MX = "gira"; for (const [t0, kk] of MAX_T) if (t >= t0) k = kk; return MX[k]; };

// o Brody à direita da lavadora (entra apontando para si mesmo no «who's»)
const BR0 = pos(INT, "brody-eu", 1085, 705, dW - 0.06);
const tSeven = fw("seven."), tMoeda = fw("feeding");
const BR_T: Troca[] = [[fw("who's"), "brody-eu"], [fe("it.", 333) + 0.1, "brody-ouve"], [fw("Mine"), "brody-anuncio"], [tMoeda, "brody-moeda", true],
  [fw("landlord's.") + 0.12, "brody-susto"], [fw("I'm"), "brody-guardanapo"]];
const brodyLayers: Layer[] = BR_T.map(([t0, s_, fl], i) => em(como(BR0, s_, fl ?? false), {
  from: t0, to: i + 1 < BR_T.length ? BR_T[i + 1][0] : B7,
  mv: i === 0 ? (t) => { const e = outC(lin(t, t0, t0 + 0.2)); return { dx: ((1 - e) * 0.9 * mW * F) / BR0.d, ...pulo(t0)(t) }; } : pulo(t0) }));
const BR_AN = como(BR0, "brody-anuncio"), BR_MO = como(BR0, "brody-moeda", true);
const PAPEL_BR: V2 = ponto(BR_AN, 0.5, 0.3585), PB_W = 0.548 * larg(BR_AN), PB_H = 0.173 * BR_AN.hw;

// o Frank na ponta esquerda (só aparece no desfecho, quando a câmera abre)
const FR0 = pos(INT, "frank-bracos", 235, 705, dW - 0.055);
const tFrank = fw("Mine") - 0.25;
const FR_T: Troca[] = [[tFrank, "frank-bracos"], [fw("Read"), "frank-papel"], [fe("listing.") + 0.08, "frank-polegar", true]];
const frankLayers: Layer[] = FR_T.map(([t0, s_, fl], i) => em(como(FR0, s_, fl ?? false), { from: t0, to: i + 1 < FR_T.length ? FR_T[i + 1][0] : B7, mv: i === 0 ? undefined : pulo(t0) }));
const FR_PA = como(FR0, "frank-papel");
const FOLHA_FR: V2 = add(ponto(FR_PA, 0.86, 0.16), 0.13 * mW, 0.17 * mW), FF_W = 0.27 * mW, FF_H = 0.36 * mW;

// ---------- a câmera ----------
// pontos de mira (mundo): o mostrador com o rosto do Max; a conta (guardanapo + o Max da cintura para cima); o plano aberto
const mxF = rosto(MX.gira), brF = rosto(como(BR0, "brody-eu"));
const MIRA_DIAL: V2 = [(PORTA[0] * 2 + mxF[0]) / 3, (PORTA[1] * 2 + mxF[1]) / 3 - 0.06 * mW];
const MIRA_MEIO: V2 = [(mxF[0] + brF[0]) / 2, (VISOR[1] + PORTA[1]) / 2 + 0.25 * mW];
// a conta: o quadro tem 1 m de altura (0,9–1,9 m do chão); o guardanapo encostado na direita, o Max à esquerda
const MIRA_CONTA: V2 = [NAP[0] - 0.425 * mW, NAP[1] + 0.05 * mW];
const frF = rosto(FR0);
const MIRA_FIM: V2 = [(frF[0] - 0.4 * mW + brF[0] + 0.45 * mW) / 2, W.y - 0.5 * W.hw - 0.02 * mW];
const zDial = 4.1, zMeio = 1.9, zConta = 6.18, zFim = 1.75;
// o portal no vidro da porta (o guardanapo descola e o mostrador vira a parede do Max), à frente de todos. O recorte é um
// círculo de meia altura, sempre dentro do retângulo (nenhuma borda reta aparece no voo), e abre de vez no penúltimo quadro,
// quando a pintura (mergulho parado 0,04 s antes do corte) já é mais larga que a tela
const dPor = dW - 0.075, PORT_HP = (2.4 * R_FACE * F) / dPor;
const tSai = fe("napkin.", 363) - 0.15, tMerg = fe("napkin.", 363) + 0.02;
const mergulho7 = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / 1400), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = 1 - Math.pow(1 - (d0 - dist) / (d0 - d1), 2);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
const tWipe = fe("So.") + 0.0;                          // o carrinho cruza a lente na pausa depois de «So.»
const CAM: Key[] = [
  K(A7, [0, 0], 0, 0), K(tWipe, [6, -4], 0.35, 0, "io"),
  K(fw("Money") + 0.35, MIRA_DIAL, zDial, 0, "o"), K(tPr, add(MIRA_DIAL, 10, -6), zDial + 0.35, 1, "l"),
  K(fw("The") + 0.45, MIRA_MEIO, zMeio, 0, "o"), K(fw("Napkin") - 0.05, add(MIRA_MEIO, 12, 4), zMeio + 0.15, -1, "l"),
  K(tBate - 0.2, add(MIRA_CONTA, -0.05 * mW, -0.06 * mW), 4.3, 0, "o"),
  K(fw("Take") - 0.05, MIRA_CONTA, zConta, 0, "o"), K(fe("lease.", 354) - 0.15, add(MIRA_CONTA, 6, 3), zConta + 0.08, 0, "l"),
  K(fw("Mine") + 0.15, MIRA_FIM, zFim, 0, "o"), K(tMerg, add(MIRA_FIM, 8, -3), zFim + 0.12, 0, "l"),
  ...mergulho7(tMerg, B7 - 0.04, add(MIRA_FIM, 8, -3), zFim + 0.12, FACE, dPor, PORT_HP).slice(1),
];
// a fatia da frente (chão perto da lente, d = 6) só enquanto a câmera está longe dela: perto, ela ficaria gigante
const janelas = (zMax: number): [number, number][] => {
  const out: [number, number][] = []; let ini = -1;
  for (let f = Math.round(A7 * 30); f <= Math.round(B7 * 30); f++) {
    const t = f / 30, ok = camAt(CAM, t)[3] < zMax;
    if (ok && ini < 0) ini = t; if (!ok && ini >= 0) { out.push([ini, t]); ini = -1; }
  }
  if (ini >= 0) out.push([ini, B7 + 1]);
  return out;
};
const P4 = janelas(3.2);

// ---------- o carrinho que cruza a lente (revela a lavadora e o Max) ----------
const dCar = 3.0, CAR_H = 1500;
const carT0 = tWipe - 0.12, carT1 = tWipe + 0.3;
const carrinho: Layer = { src: "carrinho-roupa.png", x: 0, y: (60 * F) / dCar, h: CAR_H, d: dCar, from: carT0, to: carT1,
  mv: (t) => { const u = lin(t, carT0, carT1), c = camAt(CAM, t); return { dx: ((c[1] + (-1700 + 3400 * u) * (dCar - c[3]) / F) * F) / dCar - 0 }; } };
// quando o centro do carrinho passa pelo x de tela de cada um (a troca fica escondida atrás dele)
const passa = (xw: number, d: number) => { const sx = 960 + xw * F / d; return carT0 + (carT1 - carT0) * ((sx - 960 + 1700) / 3400); };
const tRevMx = passa(MX.gira.x, dMx) - 0.02, tRevW = passa(W.x, dW) - 0.02;

// o contrato do Frank: folha branca com «LEASE», as linhas miúdas e «READ FIRST» a marcador
function FolhaLease({ w, h, t0 }: { w: number; h: number; t0: number }) {
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(#fdfaf2, #f0e8d6)", boxShadow: "0 6px 10px rgba(0,0,0,.35)", transform: "rotate(4deg)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.06, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.17, color: "#1f2a33", letterSpacing: 2, lineHeight: 1 }}>LEASE</div>
      {[0.3, 0.38, 0.46, 0.54, 0.62].map((y, i) => <div key={i} style={{ position: "absolute", left: w * 0.1, top: h * y, width: w * (0.8 - (i % 2) * 0.15), height: h * 0.02, background: "rgba(60,70,90,.35)" }} />)}
      <PapelTexto w={w} h={h} linhas={[{ txt: "READ FIRST", t: t0 + 0.15, dur: 0.5, x: 0.08, y: 0.72, size: 0.15, cor: "#c81e1e" }]} />
    </div>
  );
}

// ---------- o plano ----------
const sV: Shot = {
  a: A7, b: B7, fade: 0, hits: [tPr, fw("four"), fw("fourteen"), fw("landlord's.")], atmos: { poeira: 12, seed: 71, raios: { x: 0.64, ang: 22, forca: 0.22 } },
  focus: (t) => (t < tWipe ? 12 : t < tMerg ? dW : dW),
  layers: [FONT,
    ...fatias("cen-lav-interior", DS_INT, (i) => (i === 4 ? { to: P4[0][1] } : {})),
    ...P4.slice(1).map(([a, b]) => ({ ...fatias("cen-lav-interior", DS_INT)[4], from: a, to: b })),
    em(W, { life: 0, from: tRevW }),
    H((w, h) => <Visor w={w} h={h} estados={[[fw("holding"), "???", "#ffcf3f"], [fw("yours."), "YOU?", "#7fe3a6"], [fw("landlord's."), "LANDLORD", "#ff4d4d"]]} />,
      VISOR, dW - 0.02, 0.44 * larg(W), 0.105 * W.hw, { from: tRevW }),
    ...MOSTRADOR78(PORTA, dW - 0.02, MOST_H, valor, tremor, { from: tRevW }),
    portalH((w, h) => <PortalJ w={w} h={h} bg="cen-max-parede" ini={{ x: 0.5, y: 0.5, r: 0.5 }} abre={[B7 - 0.065, B7 - 0.06]} aparece={[tSai + 0.05, tSai + 0.22]} />,
      FACE, dPor, PORT_HP, { from: tSai }),
    H((w, h) => <GuardanapoConta w={w} h={h} trechos={TRECHOS} marcas={MARCAS} conta={tConta} selo={SELO} bate={tBate} sai={[tSai, tSai + 0.42]} />,
      NAP, dNap, NAP_W, NAP_H, { from: tBate, to: tSai + 0.42 }),
    H((w, h) => <Carimbo w={w} h={h} txt="LANDLORD'S" from={fe("landlord's.") + 0.01} rot={-12} />, add(NAP, 0.02 * mW, -0.12 * mW), dNap - 0.01, 0.62 * mW, 0.18 * mW,
      { from: fe("landlord's.") + 0.01, to: tSai }),
    // o «#2» no guardanapinho da pose e o contrato do Frank (folha maior que a da pose, presa nos dedos)
    H((w, h) => <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Caveat, Baloo", fontWeight: 700,
      fontSize: h * 0.7, color: "#1d2f8a", transform: "rotate(-6deg)" }}>#2</div>,
      ponto(MX.guardanapo, 0.763, 0.22), dMx - 0.01, 0.25 * larg(MX.guardanapo), 0.11 * MX.guardanapo.hw, { from: fw("Napkin"), to: tBate - 0.06 }),
    ...maxLayers, ...brodyLayers, ...frankLayers,
    H((w, h) => <PapelTexto w={w} h={h} linhas={[
      { txt: "MY LEASE", t: fw("Mine"), dur: 0, x: 0.1, y: 0.07, size: 0.21, fonte: "Baloo", cor: "#1f2a33" },
      { txt: "7 YRS LEFT", t: tSeven, dur: 0.25, x: 0.08, y: 0.36, size: 0.33, cor: "#1d2f8a" },
      { txt: "− 3.7 = 3.3", t: fw("over,", 356) + 0.05, dur: 0.55, x: 0.12, y: 0.72, size: 0.22, cor: "#c81e1e" },
    ]} marcas={[{ d: xis(60, 60, 940, 940), t: fw("Less,"), dur: 0.22, esp: 0.05 }]} />,
      PAPEL_BR, BR_AN.d - 0.01, PB_W, PB_H, { from: fw("Mine"), to: tMoeda, mv: pulo(fw("Mine")) }),
    moedaVoa(ponto(BR_MO, 0.2, 0.43), FENDA, BR_MO.d - 0.01, tMoeda + 0.05, tMoeda + 0.55, 0.07 * mW),
    H((w, h) => <FolhaLease w={w} h={h} t0={fw("Read")} />, FOLHA_FR, FR_PA.d - 0.01, FF_W, FF_H, { from: fw("Read"), to: FR_T[2][0], mv: pulo(fw("Read")) }),
    carrinho,
  ],
  cam: CAM,
};

export const SHOTS: Shot[] = [sV];
// quadros para conferir (segundos): exportados para a prancha
export const MARCOS7 = { tWipe, tRevMx, tRevW, tPr, tBate, tConta, tSeven, tMoeda, tSai, tMerg, P4 };
void DIM; void PX; void maxEm; void poseEm; void tFrank;
