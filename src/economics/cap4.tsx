// Capítulo 4 do episódio da lavanderia («The Economics Of», filme em camadas): a pista 3, falas pista3-1 … pista3-9,
// 172,88–235,28 s. Abre em cen-lav-noite (câmera em [0, 0], ninguém por 0,3 s) e termina mergulhando num buraco no chão que
// mostra os canos dos fundos (cen-lav-fundos), onde começa o capítulo 5. Briefing: videos/economics-of-lavanderia/
// MONTAGEM-EPISODIO.md. Um plano só, câmera contínua na loja à noite:
//   · «Clue three»: o Max entra pulando e o cavalete de papel cai do céu; «CLUE 3» batido na página.
//   · 37 % dos inquilinos sem lavadora: o Max escreve; dois inquilinos com roupa atravessam o estacionamento e entram.
//   · o Brody: «They can't leave!» (abraça o dinheiro).
//   · o Censo: 13.983 (1998) → 10.890 (2023), cinco lavadorinhas, um X na quinta («gone», impacto).
//   · o Frank ergue o «LEASE». A câmera sobe: a loja vira a Wash Quarters, São Francisco, 2018 — letreiro aceso, a silhueta
//     do dono na porta (pessoa real: só silhueta e papel tipografado), a casa acorrentada à porta, o aluguel em barras no
//     cavalete, o aviso colado na porta ($11,500, impacto).
//   · «So move the machines!» (o Brody empurra o ar); o Frank aponta o chão, que se abre: água, ralos, gás (os canos dos fundos).
//   · «Somebody can't leave»: a silhueta baixa a cabeça. «Half a million» (impacto), o papel «And I'll never do it again.»
//   · «By August… gone» (impacto): a loja apaga, «FOR LEASE» na vitrine.
//   · a associação do setor: dois papéis tipografados no cavalete, a lupa na letra miúda, o círculo em «little or even no
//     value» («nothing», impacto); a câmera recua e mergulha no buraco do chão.
import React from "react";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { BGP, F, K, clamp, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, FONT, DIM, asp, useNow } from "./camadas";
import type { V2 } from "./camadas";
import * as Q from "./pecas4";
import { VERMELHO } from "./pecas";
import PAL from "./palavras-episodio.json";
import CX from "./caixas.json";

// ---------- tempo da voz (só as palavras deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem?: string; trecho?: string };
export const A4 = 172.88, B4 = 235.28;
const WS = (PAL as Wd[]).filter((w) => w.start >= A4 - 0.05 && w.start < B4);
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;
const fe = (txt: string, n = 1) => acha(txt, n).end;

// ---------- geometria da pintura da noite (horizonte e altura da câmera da pintura, como na amostra) ----------
type Cena = { hor: number; cam: number };
const NOI: Cena = { hor: 540, cam: 1.3 };
// fatias da noite: a fachada (p1 vitrines e porta, p2 letreiro e pilastras) achatada num plano só, como a parede do Max na
// amostra; p3 = calçada e fundo do estacionamento (com as árvores), p4 = estacionamento da frente
const DS4 = [26.2, 26.04, 25.95, 14.7, 6.0];
const dF = 25.9, dL = 14.69, dPad = 14.695, dBur = 14.68;
const MT = (s: string) => s === "max-surge" ? 2.1 : s === "brody-empurra" ? 1.62 : s === "frank-chao" ? 1.52 : s.startsWith("cliente") ? 1.72
  : s === "homem-silhueta" ? 1.75 : s === "casa-hipoteca" ? 1.05 : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const mPx = (c: Cena, py: number) => (py - c.hor) / c.cam;
const pos = (c: Cena, src: string, px: number, py: number, d: number, m = MT(src), flip = false): Pos => {
  const [x, y] = Wp(px, py, d); return { src, x, y, d, hw: (m * mPx(c, py) * PX * d) / F, flip };
};
const como = (p: Pos, src: string, flip = p.flip): Pos => ({ ...p, src, flip, hw: (p.hw * MT(src)) / MT(p.src) });
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const encosta = (p: Pos, fx: number, fy: number, ax: number): Pos => ({ ...p, x: p.x + ax - ponto(p, fx, fy)[0] });
const larg = (p: Pos) => p.hw * asp(p.src);
const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], ...extra });
const L = (px: number, py: number): V2 => Wp(px, py, dL);
const Fa = (px: number, py: number): V2 => Wp(px, py, dF);
// peça em HTML com centro (px, py) da pintura, na profundidade d, com largura e altura em px da pintura
const Hp = (node: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d); return H0(node, x, y, d, (wp * PX * d) / F, (hp * PX * d) / F, extra);
};
const CXS = CX as Record<string, number[]>;
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((Ly, i) => ({ ...Ly, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));

// ---------- movimentos ----------
type Mv = ReturnType<NonNullable<Layer["mv"]>>;
const pulo = (t0: number) => (t: number): Mv => ({ s: 1 + 0.16 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
// junta movimentos: escalas multiplicam, deslocamentos somam; quem esconde (s = 0) vence
const junta = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => {
  let r: Mv = {};
  for (const f of fs) {
    const m = f(t);
    if (m.s === 0) return { s: 0, o: 0 };
    r = { dx: (r.dx ?? 0) + (m.dx ?? 0), dy: (r.dy ?? 0) + (m.dy ?? 0), rot: (r.rot ?? 0) + (m.rot ?? 0), s: (r.s ?? 1) * (m.s ?? 1), o: (r.o ?? 1) * (m.o ?? 1) };
  }
  return r;
};
// esconde a camada quando a câmera chega a menos de `m` dela (ela já está fora do quadro nesses trechos; sem isso, uma
// camada a 1–2 unidades da câmera é desenhada ampliada 5–10× e o quadro fica lento ou preto). `livre(t)` = não esconder.
const longe = (d: number, m: number, livre?: (t: number) => boolean) => (t: number): Mv => (camAt(CAM, t)[3] > d - m && !(livre?.(t)) ? { s: 0 } : {});
const noLote = longe(dL, 1.7);
// entra deslizando de lado (dx em px da pintura) em 0,4 s
const entra = (t0: number, dxp: number) => (t: number): Mv => { const e = outC(lin(t, t0, t0 + 0.4)); return { dx: (1 - e) * dxp * PX, o: clamp((t - t0) / 0.1) }; };
const treme = (a: number, b: number, k = 3) => (t: number): Mv => (t >= a && t < b ? { dx: Math.sin(t * 61) * k * PX, rot: Math.sin(t * 47) * 0.8 } : {});

// =====================================================================================================================
// posições (px da pintura; pés na linha y)
// =====================================================================================================================
// o cavalete do Max: bloco de papel de 1,0 × 1,25 m, de 0,65 a 1,9 m do chão, pés em (1165, 790)
const PB = { x: 1165, y: 790 }, ppm = mPx(NOI, PB.y);
const PAD = { l: PB.x - 0.5 * ppm, r: PB.x + 0.5 * ppm, t: PB.y - 1.9 * ppm, b: PB.y - 0.65 * ppm };
const PADc: [number, number] = [(PAD.l + PAD.r) / 2, (PAD.t + PAD.b) / 2];
const PW = (PAD.r - PAD.l) * PX, PH = (PAD.b - PAD.t) * PX;           // tamanho do bloco em px de tela com a câmera em z = 0
// ponto do bloco (fração) → px da pintura
const noBloco = (fx: number, fy: number): [number, number] => [PAD.l + fx * (PAD.r - PAD.l), PAD.t + fy * (PAD.b - PAD.t)];
// o Max ao lado esquerdo do bloco: a ponta do marcador (escreve), a palma (bate) e a ponta do marcador (aponta) no bloco
const MX0 = pos(NOI, "max-escreve", 1010, 787, dL);
const MX_E = encosta(MX0, 0.92, 0.12, Wp(PAD.l + 16, 0, dL)[0]);
const MX_B = encosta(como(MX_E, "max-bate"), 0.93, 0.17, Wp(PAD.l + 20, 0, dL)[0]);
const MX_A = encosta(como(MX_E, "max-aponta"), 0.97, 0.15, Wp(PAD.l + 10, 0, dL)[0]);
const MX_P = como(MX_E, "max-porta"), MX_V = como(MX_E, "max-viseira"), MX_S = como(MX_E, "max-surge");
// o Brody à esquerda, o Frank perto do buraco (à esquerda dele)
const BR = pos(NOI, "brody-ouve", 330, 800, dL);
const FR = pos(NOI, "frank-bracos", 560, 772, dL - 0.015);           // na frente do buraco (a borda passa atrás dos pés dele)
// o buraco no chão, em frente à porta: corte de 165 × 110 px da pintura (1,5:1), borda até 1,6×
const BUR_PX: [number, number] = [735, 752], BUR_HP = 110 * PX, BUR: V2 = Wp(BUR_PX[0], BUR_PX[1], dBur);
// a porta (fachada): silhueta atrás do vidro da folha esquerda, rótulos e aviso na folha direita
const dSil = 26.12;                                                 // entre a vitrine (26,04) e o salão (26,2)
const SIL = pos(NOI, "homem-silhueta", 703, 648, dSil);
const CASA = pos(NOI, "casa-hipoteca", 908, 657, dF - 0.01);

// =====================================================================================================================
// tempos
// =====================================================================================================================
const T0 = A4 + 0.32;                                   // ninguém em quadro antes disso
const T_CLUE = fe("three.") + 0.02;                     // «CLUE 3» batido na pausa
const T_P2 = fw("And", 1) + 0.08, T_P3 = 199.0, T_P4 = fw("industry's") - 0.15;   // páginas que viram
const G1 = fw("gone.", 1), E2 = fw("eleven", 2), HALF = fw("half"), G2 = fw("gone.", 2), NADA = fw("nothing,");
const T_SF = fw("San") + 0.25, T_PAUL = fw("Paul"), T_WQ = fw("Wash", 1), T_16 = fw("sixteen");
const T_CASA = fw("borrowed") + 0.25, T_CORR = fe("it.", 1) - 0.29;    // o cadeado bate no fim de «it.»
const T_AV = fe("notice.") + 0.0, T_AUG = fw("From"), T_HOLE = fe("where?") + 0.01;
const T_CARD = fe("million.") + 0.04, T_PAP1 = fw("industry's") + 0.25, T_PAP2 = fw("valuation") - 0.1, T_LUPA = fw("nobody") - 0.15;
const T_FIM_DIVE = 234.45;

// =====================================================================================================================
// a câmera (alvo [x, y] de mundo, z): move, pousa em quem fala e segura; travada na conta do Max
// =====================================================================================================================
const BUR_DE: V2 = L(680, 630);
// o bloco inteiro no quadro: alto do bloco (com a régua) em y = 36 de tela; até z = 8,7 o selo da fonte fica acima da faixa da
// legenda e a cabeça do Max dentro. dx = deslocamento lateral em px da pintura (centro no Max + bloco)
const PADK = (t: number, cz: number, dx = 0, r = 0, e?: Key[5]): Key => {
  const m = (PX * dPad) / (dPad - cz); return K(t, L(1090 + dx, PAD.t - 0.035 * (PAD.b - PAD.t) + 504 / m), cz, r, e);
};
export const CAM: Key[] = [
  K(A4, [0, 0], 0, 0),
  K(173.75, L(1060, 560), 3.0, 0, "io"),                         // o Max entra pulando, o cavalete cai
  K(174.3, L(1080, 585), 5.6, 0, "o"), K(174.85, L(1085, 582), 5.9, 1, "l"),       // «Here's a riddle.»
  PADK(175.3, 8.2, 0, 0, "o"), PADK(177.2, 8.4, 0, -1, "l"),                      // 37 % (travada)
  K(177.85, L(860, 620), 3.6, 0, "io"), K(178.65, L(820, 625), 3.2, 1, "l"),       // os inquilinos entram na loja
  K(179.05, L(380, 638), 6.3, 0, "o"), K(180.3, L(386, 634), 6.6, -1, "l"),        // o Brody
  PADK(180.85, 8.2, 0, 0, "o"), PADK(182.9, 8.4, 0, 0, "l"),                      // o Censo
  PADK(183.3, 8.6, 45, 0, "io"), PADK(185.2, 8.6, 50, 1, "l"),
  PADK(185.6, 7.2, -40, 0, "io"), PADK(187.5, 7.4, -40, -1, "l"),
  PADK(187.85, 8.6, 55, 0, "o"), PADK(188.95, 8.6, 55, 0, "l"),                   // «One in five, gone.»
  K(189.6, L(900, 612), 6.0, 0, "io"), K(190.55, L(885, 612), 5.8, 0, "l"),
  K(191.45, L(560, 605), 8.0, 0, "io"), K(192.95, L(563, 605), 8.0, -1, "l"),      // o Frank: «the lease.» (o Brody inteiro à esquerda)
  K(193.75, Fa(752, 392), 12.2, 0, "io"), K(195.05, Fa(752, 394), 13.0, 0, "l"),   // o recorte do Mission Local (San Francisco, 2018)
  K(195.6, Fa(748, 470), 15.2, 0, "o"), K(196.55, Fa(752, 474), 15.8, 1, "l"),     // a silhueta e o nome (o recorte ainda no alto)
  K(197.15, Fa(768, 322), 6.0, 0, "io"), K(198.5, Fa(768, 326), 5.4, 0, "l"),      // WASH QUARTERS acende (os bonecos abaixo do quadro)
  K(199.05, Fa(800, 598), 13.5, 0, "io"), K(200.25, Fa(800, 598), 14.0, 0, "l"),   // a casa e a corrente
  K(200.55, L(800, 590), 9.6, 0, "i"), PADK(200.95, 8.3, 0, 0, "o"),            // recua pelo vão entre o Frank e o Max e vira para o bloco
  PADK(204.0, 8.6, 0, 1, "l"),                                                    // aluguel em barras
  K(204.38, L(780, 585), 9.2, 0, "i"), K(204.75, Fa(800, 548), 15.0, 0, "o"), K(205.9, Fa(805, 558), 16.5, 0, "l"),    // o aviso voa até a porta
  K(206.35, Fa(807, 588), 19.0, 0, "o"), K(207.55, Fa(807, 590), 19.3, 0, "l"),    // $11,500 (o rótulo do nome fica acima do quadro)
  K(208.1, L(400, 635), 6.6, 0, "io"), K(208.85, L(404, 635), 6.9, -1, "l"),       // «So move the machines!»
  K(209.3, L(565, 628), 6.6, 0, "io"), K(209.95, L(568, 628), 6.9, 0, "l"),        // «Move them where?»
  K(210.5, L(735, 760), 12.2, 0, "o"), K(212.5, L(737, 760), 12.35, 0, "l"),       // água, ralos, gás: o buraco enche o quadro
  K(213.0, L(660, 640), 5.2, 0, "o"), K(213.5, L(662, 640), 5.4, 0, "l"),          // «All under the floor.» (os três e o buraco)
  K(214.05, L(790, 630), 7.6, 0, "io"), K(214.7, L(792, 630), 7.8, 1, "l"),        // «You were right, kid.» (o Frank e o Max)
  K(215.35, Fa(706, 528), 15.0, 0, "io"), K(216.0, Fa(706, 532), 15.6, 0, "l"),    // «Somebody can't leave.»
  PADK(216.6, 8.6, -20, 0, "io"), PADK(217.85, 8.6, -20, 0, "l"),                 // meio milhão
  PADK(218.4, 8.4, 10, 0, "o"), PADK(220.1, 8.6, 10, -1, "l"),                    // «I'll never do it again.»
  K(221.25, L(768, 565), 1.0, 0, "io"), K(222.0, L(768, 560), 1.4, 0, "l"),        // a loja apaga
  PADK(222.6, 8.4, 0, 0, "io"), K(223.2, L(1125, 505), 10.6, 0, "o"), K(225.3, L(1125, 507), 10.8, 0, "l"),
  K(225.9, L(410, 640), 6.4, 0, "io"), K(227.75, L(414, 640), 6.7, -1, "l"),       // «cannot pick up and move»
  PADK(228.4, 8.4, 0, 0, "io"), PADK(229.9, 8.6, 0, 0, "l"),                      // o guia de avaliação
  K(230.5, L(1110, 575), 9.2, 0, "o"), K(233.5, L(1110, 576), 9.4, 0, "l"),        // a linha que ninguém lê
  K(T_FIM_DIVE, BUR_DE, 6.5, 0, "io"),
  ...mergulho(T_FIM_DIVE, B4, BUR_DE, 6.5, BUR, dBur, BUR_HP).slice(1),
];
// a borda do buraco (1,6× com serrilhado de ±0,1) cobre o quadro inteiro? Então a fatia do estacionamento já pode sair.
const RIM = 1.48;
const bordaCobre = (t: number) => {
  if (t < T_FIM_DIVE) return false;
  const c = camAt(CAM, t), dist = dBur - c[3];
  if (dist <= 0.25) return true;
  const s = F / dist, hs = BUR_HP * (dBur / F) * s, sx = 960 + (BUR[0] - c[1]) * s, sy = 540 + (BUR[1] - c[2]) * s;
  return sx - 0.75 * hs * RIM < -30 && sx + 0.75 * hs * RIM > 1950 && sy - 0.5 * hs * RIM < -30 && sy + 0.5 * hs * RIM > 1110;
};
const noMergulho = (t: number) => t >= T_FIM_DIVE;

// foco: no plano do estacionamento, na fachada quando a câmera vai até ela
const FOCO: [number, number][] = [[A4, 20], [173.6, dL], [193.4, dL], [193.7, dF], [196.6, dF], [197.15, dF], [200.3, dF], [200.75, dL], [204.2, dL], [204.75, dF],
  [207.6, dF], [207.95, dL], [214.75, dL], [215.3, dF], [216.1, dF], [216.6, dL], [221.0, dL], [221.3, 18], [222.1, 18], [222.6, dL], [B4, dBur]];
const foco = (t: number) => { for (let i = 1; i < FOCO.length; i++) if (t < FOCO[i][0]) { const [a, da] = FOCO[i - 1], [b, db] = FOCO[i]; return da + (db - da) * clamp((t - a) / (b - a)); } return dBur; };

// =====================================================================================================================
// as páginas do cavalete (desenhadas no tamanho do bloco: w × h px de tela com a câmera em z = 0)
// =====================================================================================================================
const TINTA = Q.TINTA, RED = "#b81d1d";
const mao = (h: number, k: number, cor = TINTA): React.CSSProperties => ({ fontFamily: Q.MAO, fontWeight: 700, fontSize: h * k, color: cor });
const Pag1: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <>
    <Q.TagPista t0={T_CLUE} fs={h * 0.095} style={{ left: w * 0.06, top: h * 0.035 }} />
    <Q.Escreve a={fw("third") - 0.05} b={fw("third") + 0.35} style={{ left: w * 0.1, top: h * 0.18, ...mao(h, 0.3, RED) }}>37%</Q.Escreve>
    <Q.Escreve a={fw("of", 1)} b={fw("renters") + 0.25} style={{ left: w * 0.1, top: h * 0.49, ...mao(h, 0.095) }}>of renter homes</Q.Escreve>
    <Q.Escreve a={fw("have", 1)} b={fe("home.") - 0.1} style={{ left: w * 0.1, top: h * 0.6, ...mao(h, 0.095) }}>have <span style={{ color: RED }}>NO</span> washer</Q.Escreve>
    <Q.Fita t0={fw("third") + 0.1} fs={h * 0.036} rot={-1} style={{ left: w * 0.05, top: h * 0.78, width: w * 0.9 }}
      txt="Source: EIA RECS 2024 (preliminary), renter households" />
  </>
);
const ICON_T = [183.45, 183.65, 183.85, 184.05, 184.25];
const Pag2: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <>
    <Q.TagPista t0={T_CLUE - 0.5} fs={h * 0.095} style={{ left: w * 0.06, top: h * 0.035 }} />
    <Q.Escreve a={T_P2 + 0.25} b={T_P2 + 0.85} style={{ left: w * 0.06, top: h * 0.165, ...mao(h, 0.072) }}>laundromats with staff</Q.Escreve>
    <Q.Escreve a={fw("fourteen") - 0.15} b={fw("fourteen") + 0.05} style={{ left: w * 0.15, top: h * 0.28, ...mao(h, 0.095) }}>1998</Q.Escreve>
    <Q.Escreve a={fw("fourteen") + 0.1} b={fe("thousand", 1)} style={{ left: w * 0.44, top: h * 0.255, ...mao(h, 0.14, RED) }}>13,983</Q.Escreve>
    {ICON_T.map((t, i) => <Q.Lavadorinha key={i} t0={t} x0={i === 4 ? G1 - 0.04 : undefined} s={w * 0.15} style={{ left: w * (0.065 + i * 0.18), top: h * 0.43 }} />)}
    <Q.Escreve a={fw("under", 1) - 0.1} b={fw("under", 1) + 0.15} style={{ left: w * 0.15, top: h * 0.665, ...mao(h, 0.095) }}>2023</Q.Escreve>
    <Q.Escreve a={fw("eleven", 1) - 0.05} b={fe("thousand", 2)} style={{ left: w * 0.44, top: h * 0.64, ...mao(h, 0.14, RED) }}>10,890</Q.Escreve>
    <Q.Fita t0={T_P2 + 0.3} fs={h * 0.031} rot={0.6} style={{ left: w * 0.04, top: h * 0.83, width: w * 0.92 }}
      txt="Source: Census County Business Patterns, NAICS 812310 (coin-op laundries & drycleaners), establishments with paid employees" />
  </>
);
// aluguel: barras proporcionais (2.300 → 0,11 h; 4.800; 11.500 = 5×)
const RB = 0.66, RK = 0.095 / 2300;
const Pag3: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const fs = h * 0.075;
  return (
    <>
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.03, ...mao(h, 0.06), whiteSpace: "nowrap" }}>Wash Quarters · rent</div>
      <div style={{ position: "absolute", left: w * 0.06, top: h * RB, width: w * 0.88, height: Math.max(1.5, h * 0.008), background: TINTA }} />
      <Q.Barra t0={fw("twenty-three")} x={w * 0.08} base={h * RB} larg={w * 0.2} alt={h * 2300 * RK} cor="#7fb8a8" valor="$2,300" rot="when he opened" fs={fs} />
      <Q.Barra t0={fw("forty-eight")} x={w * 0.4} base={h * RB} larg={w * 0.2} alt={h * 4800 * RK} cor="#d9b44a" valor="$4,800" rot="2018" fs={fs} />
      <Q.Barra t0={E2} x={w * 0.72} base={h * RB} larg={w * 0.2} alt={h * 11500 * RK} cor="#e05a4a" valor="$11,500" rot="from August" fs={fs} vermelho />
      <Q.Escreve a={HALF - 0.12} b={fe("million.") - 0.15} style={{ left: w * 0.06, top: h * 0.745, ...mao(h, 0.09, RED) }}>to move: ≈ $500,000</Q.Escreve>
      <Q.Escreve a={fe("million.") - 0.12} b={fe("million.") + 0.1} style={{ left: w * 0.1, top: h * 0.835, ...mao(h, 0.058) }}>(his estimate)</Q.Escreve>
      <Q.Fita t0={T_P3} fs={h * 0.034} rot={-0.8} style={{ left: w * 0.3, top: h * 0.905, width: w * 0.66 }} txt="Source: Mission Local, June 19, 2018" />
      {/* a frase dele, batida pelo Max por cima das barras (tipografada, com quem disse, a quem e quando) */}
      <Q.Papel t0={T_CARD} rot={-1.5} style={{ left: w * 0.03, top: h * 0.11, width: w * 0.95, height: h * 0.5, padding: `${h * 0.05}px ${w * 0.04}px ${h * 0.05}px ${w * 0.11}px` }}>
        <div style={{ fontFamily: Q.MONO, fontWeight: 700, fontSize: h * 0.074, lineHeight: 1.18, color: "#1f2a33" }}>“And I'll never do it again.”</div>
        <div style={{ position: "absolute", left: w * 0.11, right: w * 0.04, bottom: h * 0.045, fontFamily: Q.MONO, fontWeight: 700, fontSize: h * 0.036, lineHeight: 1.2, color: "#3d4852" }}>
          — Paul Fiol, owner of Wash Quarters, to Mission Local, June 19, 2018</div>
      </Q.Papel>
    </>
  );
};
// os dois papéis da associação: o guia de contratos (0,035–0,50 da altura) e o guia de avaliação (0,51–0,975), cada um com a
// fonte escrita em duas linhas; a linha miúda aumentada sai logo acima da lupa (0,52–0,72) e a lupa fica sobre a linha miúda
const fonteCLA = (w: number, h: number) => (
  <div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.018, fontSize: h * 0.027, lineHeight: 1.12, fontWeight: 700, color: "#3d4852" }}>
    Source: Coin Laundry<br />Association white papers</div>
);
const Pag4: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const fsq = h * 0.042;
  return (
    <>
      <Q.Papel t0={T_PAP1} rot={-1} style={{ left: w * 0.04, top: h * 0.035, width: w * 0.92, height: h * 0.465, padding: `${h * 0.025}px ${w * 0.05}px` }}>
        <div style={{ fontSize: h * 0.028, fontWeight: 700, color: "#55606a", letterSpacing: 1 }}>THE LAUNDRY OWNER'S GUIDE TO LEASES</div>
        <div style={{ marginTop: h * 0.012, fontSize: fsq, fontWeight: 700, lineHeight: 1.2, position: "relative" }}>
          “…a landlord has a built-in advantage in negotiating with a business that <span style={{ position: "relative", whiteSpace: "nowrap" }}>cannot pick up and move.”
            <Q.Sublinha a={fw("cannot") - 0.05} dur={0.6} style={{ left: 0, width: "92%", bottom: -h * 0.01, height: h * 0.018 }} /></span></div>
        {fonteCLA(w, h)}
      </Q.Papel>
      <Q.Papel t0={T_PAP2} rot={1.2} style={{ left: w * 0.06, top: h * 0.51, width: w * 0.9, height: h * 0.465, padding: `${h * 0.025}px ${w * 0.05}px` }}>
        <div style={{ fontSize: h * 0.034, fontWeight: 700, color: "#1f2a33", letterSpacing: 0.5 }}>HOW TO VALUE A COIN LAUNDRY</div>
        {[0.085, 0.125, 0.165, 0.205].map((y, i) => <div key={i} style={{ position: "absolute", left: w * 0.05, top: h * y, width: w * (0.78 - (i % 3) * 0.07),
          height: Math.max(1, h * 0.011), background: "rgba(60,70,90,.3)" }} />)}
        <div style={{ position: "absolute", left: w * 0.05, top: h * 0.255, width: w * 0.8, fontSize: h * 0.016, lineHeight: 1.25, fontWeight: 700, color: "#3d4852" }}>
          Leases shorter than 10 years may contribute little or even no value to the valuation.</div>
        {fonteCLA(w, h)}
      </Q.Papel>
      {/* a linha miúda, aumentada pela lupa */}
      <Lente w={w} h={h} />
    </>
  );
};
const LUPA_DE: [number, number] = [1.25, 1.1], LUPA_ATE: [number, number] = [0.72, 0.8];
const Lente: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const lupa = <Q.Lupa t0={T_LUPA} de={[w * LUPA_DE[0], h * LUPA_DE[1]]} ate={[w * LUPA_ATE[0], h * LUPA_ATE[1]]} L={w * 0.3} />;
  if (NOW < T_LUPA + 0.3) return lupa;
  const k = outC(lin(NOW, T_LUPA + 0.3, T_LUPA + 0.55)), fs = h * 0.045;
  return (
    <>
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.52, width: w * 0.88, transform: `scale(${0.4 + 0.6 * k})`, transformOrigin: "72% 100%", opacity: k,
        background: "#fffdf5", border: `${h * 0.007}px solid #1f2a33`, borderRadius: h * 0.015, padding: `${h * 0.018}px ${w * 0.035}px`, boxSizing: "border-box",
        boxShadow: "0 6px 14px rgba(0,0,0,.45)", fontFamily: Q.MONO, fontWeight: 700, fontSize: fs, lineHeight: 1.2, color: "#1f2a33" }}>
        Leases shorter than 10 years may contribute <span style={{ position: "relative", whiteSpace: "nowrap" }}>little or even no value
          <Q.Circula a={NADA - 0.55} dur={0.55} style={{ left: "-6%", top: "-32%", width: "112%", height: "165%" }} /></span> to the valuation.
      </div>
      {lupa}
    </>
  );
};
const PAGINAS: Q.Pagina[] = [[A4 + 0.33, Pag1], [T_P2, Pag2], [T_P3, Pag3], [T_P4, Pag4]];

// =====================================================================================================================
// as camadas
// =====================================================================================================================
// o cavalete cai do alto (pernas e bloco juntos) e quica
const T_CAI = A4 + 0.33;
const cai = (t: number): Mv => { const u = clamp((t - T_CAI) / 0.26); const q = lin(t, T_CAI + 0.26, T_CAI + 0.5);
  return { dy: -(1 - u * u) * 900 * PX - Math.sin(q * Math.PI) * 16 * PX * (1 - q) }; };
const CAV: Layer[] = [
  Hp((w, h) => <Q.Pernas w={w} h={h} />, PB.x, (PAD.t + PB.y) / 2, dPad + 0.004, (PAD.r - PAD.l) * 1.12, PB.y - PAD.t, { from: T_CAI, mv: junta(noLote, cai), sharp: false }),
  Hp((w, h) => <Q.Bloco w={w} h={h} paginas={PAGINAS} />, PADc[0], PADc[1], dPad, PAD.r - PAD.l, PAD.b - PAD.t, { from: T_CAI, mv: junta(noLote, cai), sharp: false }),
];
// poses em sequência: [início, pose]; cada uma até a seguinte; pulo na troca
const seqPoses = (passos: [number, Pos][], fim = B4 + 1, extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  passos.map(([t0, p], i) => {
    if (i > 0 && t0 <= passos[i - 1][0]) throw new Error("poses fora de ordem em " + t0);
    const t1 = i + 1 < passos.length ? passos[i + 1][0] : fim, e = extra(i);
    const mvs = [noLote, ...(i > 0 ? [pulo(t0)] : []), ...(e.mv ? [e.mv] : [])];
    return em(p, { ...e, from: t0, to: t1, mv: junta(...mvs) });
  });
const MAX: Layer[] = seqPoses([
  [T0, MX_S], [fw("Here's"), MX_V], [fw("More") + 0.15, MX_E], [fw("They", 1), MX_P], [T_P2 - 0.05, MX_E], [fw("By", 1), MX_A], [fw("under", 1) - 0.15, MX_E],
  [fw("So", 1), MX_P], [fw("San") + 0.4, MX_V], [fw("Rent") + 0.2, MX_E], [fw("Then,") + 0.1, MX_A], [fw("You", 2) + 0.35, MX_V], [fw("He", 3), MX_E], [T_CARD - 0.1, MX_B], [T_CARD + 0.45, MX_P],
  [fw("By", 2), MX_V], [T_PAP1 - 0.1, MX_B], [T_PAP1 + 0.55, MX_V], [fw("cannot") - 0.3, MX_A], [T_PAP2 - 0.1, MX_B], [T_PAP2 + 0.45, MX_P],
  [fe("nothing,") + 0.1, MX_V],
], B4 + 1, (i) => i === 0 ? { mv: (t: number) => { const u = outC(lin(t, T0, T0 + 0.42)); return { dx: (1 - u) * 300 * PX, dy: -Math.sin(u * Math.PI) * 140 * PX }; } } : {});
const BRODY: Layer[] = seqPoses([
  [T0, BR], [fw("Told"), como(BR, "brody-mede")], [fw("They", 2), como(BR, "brody-dinheiro")], [fw("So", 1), BR], [fw("So", 2) - 0.05, como(BR, "brody-empurra")],
  [fw("Move", 2) + 0.3, BR], [fw("You", 2) + 0.25, como(BR, "brody-mede")], [fw("Somebody"), como(BR, "brody-susto")], [fw("He", 3), BR], [G2, como(BR, "brody-susto")],
  [fw("cannot") - 0.35, como(BR, "brody-puxa-cano")], [fw("And", 3), como(BR, "brody-susto")],
], B4 + 1, (i) => i === 0 ? { mv: entra(T0, -420) } : i === 4 || i === 10 ? { mv: treme(0, 1e9, i === 4 ? 2 : 3.5) } : {});
const FRANK: Layer[] = seqPoses([
  [T0, FR], [fw("So", 1) + 0.1, como(FR, "frank-esfregao")], [fw("My") - 0.05, como(FR, "frank-papel")], [fw("San") + 0.5, como(FR, "frank-bolso")], [fw("Move", 2) - 0.04, FR],
  [T_HOLE, como(FR, "frank-chao", true)], [fw("You", 2), como(FR, "frank-polegar")], [fw("He", 3), como(FR, "frank-chave-inglesa")], [233.65, como({ ...FR, x: FR.x - (90 * PX * dL) / F }, "frank-chao", true)],
], B4 + 1, (i) => i === 0 ? { mv: entra(T0 + 0.1, -480) } : {}).map((Ly) => ({ ...Ly, mv: junta(Ly.mv!, longe(dL, 2.3)) }));
const FR_PA = como(FR, "frank-papel");
const papelLease = Hp((w, h) => <Q.PapelLease w={w} h={h} from={fw("My")} />, ...xy(ponto(FR_PA, 0.89, 0.24), dL - 0.02), dL - 0.02,
  0.13 * larg(FR_PA) * F / dL / PX, 0.2 * FR_PA.hw * F / dL / PX, { from: fw("My") - 0.05, to: fw("San") + 0.5, mv: junta(noLote, pulo(fw("My") - 0.05)), sharp: false });
function xy(v: V2, d: number): [number, number] { return [v[0] * F / d / PX + 768, v[1] * F / d / PX + 512]; }

// os dois inquilinos com roupa: andam pela calçada (que está na fatia da fachada) até a porta e entram (somem nela)
const anda = (img: string, de: [number, number], ate: [number, number], t0: number, t1: number, flip: boolean): Layer => {
  const fim = pos(NOI, img, ate[0], ate[1], dF + 0.02, MT(img), flip);
  return em(fim, { from: t0, to: t1 + 0.32, life: 0, mv: junta(noLote, (t) => {
    const u = clamp((t - t0) / (t1 - t0)), px = de[0] + (ate[0] - de[0]) * u, py = de[1] + (ate[1] - de[1]) * u;
    const s = mPx(NOI, py) / mPx(NOI, ate[1]);
    return { dx: (px - ate[0]) * PX, dy: (py - ate[1]) * PX - Math.abs(Math.sin(t * 8)) * 5 * PX * s, s, rot: Math.sin(t * 8) * 1.5, o: 1 - lin(t, t1, t1 + 0.3) };
  }) });
};
const CLIENTES = [anda("cliente-cesto", [60, 680], [700, 664], 176.55, fw("somewhere."), false), anda("cliente-saco", [1250, 682], [805, 664], 177.25, 179.0, true)];

// a fachada que vira a Wash Quarters
const FACHADA: Layer[] = [
  // o vidro da folha esquerda da porta: a silhueta do dono contra a luz (dentro da loja)
  Hp((w, h) => <Q.Silhueta w={w} h={h} img="homem-silhueta" de={T_PAUL - 0.05} ate={G2 + 0.02} baixa={fw("Somebody") + 0.4} />, ...xy([SIL.x, SIL.y - SIL.hw / 2], dSil), dSil,
    larg(SIL) * F / dSil / PX, SIL.hw * F / dSil / PX, { from: T_PAUL - 0.1, sharp: false }),
  // o letreiro
  Hp((w, h) => <Q.Letreiro w={w} h={h} txt="WASH QUARTERS" acende={T_WQ} apaga={G2 - 0.04} />, 768, 272, dF, 860, 66, { from: T_WQ, sharp: false }),
  // local, ano e a fonte: rótulo no vidro de cima da porta
  // a prova real: recorte do Mission Local com a manchete exata, pregado no vidro de cima da porta («San Francisco, 2018»)
  Hp((w, h) => <Q.Recorte w={w} h={h} t0={T_SF} veiculo="Mission Local" data="June 19, 2018"
    manchete="Wash Quarters laundromat will close after a $7,000 rent hike" />, 752, 388, dF, 230, 95, { from: T_SF, sharp: false }),
  // o nome: rótulo tipografado na folha direita (nunca um boneco com o nome dele)
  Hp((w, h) => <Q.Rotulo w={w} h={h} t0={T_PAUL + 0.1} rot={2} linhas={[["PAUL FIOL", 0.36, T_PAUL + 0.1], ["owner · 16 years", 0.24, T_PAUL + 0.1]]} />, 806, 468, dF, 96, 40,
    { from: T_PAUL, sharp: false }),
  // a casa que ele deu de garantia, acorrentada à maçaneta
  em(CASA, { life: 0, from: T_CASA, mv: (t) => { const u = clamp((t - T_CASA) / 0.22), q = lin(t, T_CASA + 0.22, T_CASA + 0.45);
    return { dy: -(1 - u * u) * 500 * PX, s: 1 + 0.08 * Math.sin(q * Math.PI) * (1 - q) }; } }),
  Hp((w, h) => <Q.Corrente w={w} h={h} t0={T_CORR} de={[0.86, 0.76]} ate={[0.07, 0.11]} />, 812, 596, dF - 0.02, 116, 112, { from: T_CORR, sharp: false }),
  // o aviso na porta
  Hp((w, h) => <Q.Aviso w={w} h={h} t0={T_AV} t1={T_AUG} t2={E2} />, 806, 566, dF - 0.025, 72, 96, { from: T_AV - 0.4, sharp: false }),
  // «FOR LEASE» na vitrine apagada
  Hp((w, h) => <Q.PlacaAluga w={w} h={h} t0={G2 + 0.25} />, 551, 455, dF - 0.03, 124, 74, { from: G2 + 0.2, sharp: false }),
];
// as luzes apagam: cópias escurecidas das fatias do fundo (céu e salão), da fachada e do letreiro entram por cima das originais
// (só onde a fatia tem pintura, sem retângulo à mostra); a calçada, iluminada pela loja, escurece com um degradê
const ESCURAS: Layer[] = [0, 1, 2].map((i) => ({
  html: <Q.FatiaEscura w={2100} h={1400} img={`prof/cen-lav-noite-p${i}.png`} t0={G2 - 0.02} k={i === 0 ? 0.3 : 0.42} />, w: 2100, h: 1400, x: 0, y: 0,
  d: DS4[i] - 0.001, from: G2 - 0.04, ...(i === 0 ? { cover: 1536 / 1024 } : {}),
}));
const CALCADA_ESCURA = Hp((w, h) => <Q.Escuro w={w} h={h} t0={G2 - 0.02} dur={0.2}
  cor="linear-gradient(90deg, rgba(4,10,24,0), rgba(4,10,24,.42) 16%, rgba(4,10,24,.42) 84%, rgba(4,10,24,0))" />, 768, 733, 14.698, 1500, 162,
  { from: G2 - 0.05, sharp: false, mv: noLote });

// o buraco no chão (o portal para os fundos)
const BURACO = ((): Layer => {
  const node = (w: number, h: number) => <Q.Buraco w={w} h={h} abre={[T_HOLE, T_HOLE + 0.4]} exp={[T_FIM_DIVE + 0.1, B4 - 0.06]} fora={1.6} somem={212.45}
    rotulos={[["WATER", 520, 330, fw("Water,") + 0.04, "#2f7fd0"], ["DRAINS", 1060, 770, fw("drains,") + 0.04, "#6a6f73"], ["GAS", 850, 480, fw("gas.") + 0.04, "#d49a12"]]} />;
  return { html: node(BUR_HP * 1.5, BUR_HP), w: BUR_HP * 1.5, h: BUR_HP, x: (BUR[0] * F) / dBur, y: (BUR[1] * F) / dBur, d: dBur, sharp: true, from: T_HOLE,
    mv: longe(dBur, 1.7, noMergulho) };
})();

// fatias da noite: as nítidas por cima no corte (a foto do portal do capítulo 3 é nítida) saem em 0,3 s; o estacionamento (p3)
// e o asfalto da frente (p4) saem quando a câmera chega perto (já fora do quadro) e, no mergulho, quando a borda do buraco
// cobre tudo
const someP = (i: number) => i === 4 ? longe(6.0, 3.3) : i === 3 ? longe(14.7, 1.7, (t) => noMergulho(t) && !bordaCobre(t)) : () => ({});
const FATIAS: Layer[] = [
  ...fatias("cen-lav-noite", DS4, (i) => ({ mv: someP(i) })),
  ...fatias("cen-lav-noite", DS4.map((d) => d - 0.002), (i) => ({ sharp: true, to: A4 + 0.75, mv: junta(someP(i), (t) => ({ o: 1 - lin(t, A4 + 0.4, A4 + 0.72) })) })),
];

export const SHOTS: Shot[] = [{
  a: A4, b: B4, fade: 0, cam: CAM, focus: foco,
  hits: [G1, E2, HALF, G2, NADA],
  layers: [FONT, ...FATIAS, ...ESCURAS, ...FACHADA, CALCADA_ESCURA, BURACO, ...CLIENTES, ...CAV, ...MAX, ...BRODY, ...FRANK, papelLease],
}];
// nada deste capítulo fica na tela fora do mundo
export const TELA: React.FC = () => null;
export { DIM, VERMELHO };
