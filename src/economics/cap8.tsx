// Capítulo 8 do episódio da lavanderia («The Economics Of», filme em camadas): o fecho, falas fim-1 … fim-4 + tela final,
// 364,19–396,0 s, na parede do Max. Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md, seção «Capítulo 8».
//   F1 abre na parede vazia ([0,0], ninguém por 0,3 s); o Max entra pulando e bate na cortiça o cartão da pergunta, que se
//      escreve enquanto ele fala («Which business on your street should we open the books on next?»), e «Name it in the
//      comments» em vermelho; ao lado, a vaga «YOUR PICK», e o alfinete cai no «pinned»
//   F2 o Frank (atrás da mesa) dobra o pedido num avião de papel e o lança para fora do quadro, rumo à lente («send this to
//      the friend…»); «Before he does.» com o polegar
//   F3 o Brody bate um adesivo de curtir na cortiça («hit like») e se deita na cadeira de praia («passive income»)
//   F4 a câmera volta ao plano aberto e TRAVA às 380 s: a tela final deixa livre o retângulo 16:9 à direita (vídeo) e o
//      círculo embaixo à esquerda (inscrição); o Max aponta para o retângulo no «there's another one on the channel».
import React from "react";
import { AbsoluteFill } from "remotion";
import { camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { F, K, outC } from "./kit";
import { PX, lin, FONT } from "./camadas";
import type { V2 } from "./camadas";
import PAL from "./palavras-episodio.json";
import {
  pos, como, ponto, larg, em, fatias, pulo, add, H, CartaoPergunta, Vaga, aviaoVoo, AdesivoLike, TelaFinal, sublinha,
} from "./pecas78";
import type { Cena, Trecho, Troca } from "./pecas78";

// ---------- tempo da voz (só as falas deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem: string; trecho: string };
const WS = (PAL as Wd[]).filter((w) => w.trecho.startsWith("fim"));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, desde = 0) => { for (const x of WS) if (x.start >= desde - 0.01 && nrm(x.text) === nrm(txt)) return x; throw new Error("palavra " + txt + " " + desde); };
const fw = (txt: string, desde = 0) => acha(txt, desde).start;
const fe = (txt: string, desde = 0) => acha(txt, desde).end;
export const A8 = 364.19, B8 = 396.0;

// ---------- a cena: a parede do Max (ladrilho fatiado com a parede achatada numa só distância, como na amostra) ----------
// horizonte e altura da câmera da pintura: 251 px por metro no pé da parede (y = 700), como o Max da amostra
const PAR: Cena = { hor: 260, cam: 1.75 };
const DS_PAR = [40, 38.6, 38.2, 14.89, 6.0], dP = 38.2;
// ponto de tela com a câmera em [0,0,0] → ponto da pintura
const zp = (sx: number, sy: number): [number, number] => [(sx - 960) / PX + 768, (sy - 540) / PX + 512];
const Wz = (sx: number, sy: number, d: number): V2 => { const [px, py] = zp(sx, sy); return [((px - 768) * PX * d) / F, ((py - 512) * PX * d) / F]; };
const mP = (m: number, d: number) => (m * ((700 - PAR.hor) / PAR.cam) * PX * d) / F;     // m metros no pé da parede → mundo

// ---------- quem está onde (x de tela com a câmera em [0,0,0]) ----------
const pe = 695;
const MX0 = pos(PAR, "max-aponta", zp(940, 0)[0], pe, dP - 0.1);
const FR0 = pos(PAR, "frank-bracos", zp(360, 0)[0], pe, dP - 0.09);
const BR0 = pos(PAR, "brody-adesivo", zp(640, 0)[0], pe + 2, dP - 0.08);
// o cartão da pergunta (acima do Frank e do Brody, à esquerda do Max: cabeça de quem está em pé fica em y ≈ 210–300), a vaga
// do melhor comentário acima da cabeça do Max, e o adesivo de curtir na palma do Brody, que cai no canto do cartão
const dC = dP - 0.03;
const CARD: V2 = Wz(610, 156, dC), CARD_W = mP(1.21, dC), CARD_H = (CARD_W * 816) / 1074;
const VAGA: V2 = Wz(945, 105, dC), VAGA_W = mP(0.73, dC), VAGA_H = mP(0.51, dC);
const tCard = fe("turn.") + 0.02;                     // o cartão bate na pausa depois de «Your turn.»
const tPino = fw("pinned"), tLike = fw("like.");
const STICK: V2 = ponto(BR0, 0.93, 0.17), STICK_D = mP(0.38, dP - 0.04);

// ---------- o Max ----------
const tEntra = A8 + 0.32;
const MX_T: Troca[] = [
  [tEntra, "max-surge"], [tCard, "max-bate", true], [fw("Name"), "max-aponta", true], [fw("The", 369), "max-aponta"], [fe("wall.") + 0.1, "max-viseira"],
  [fw("And", fw("if") - 0.5), "max-porta"], [fw("there's"), "max-aponta"], [fw("There,"), "max-viseira"], [fw("and", 386), "max-porta", true],
  [fe("even.") + 0.15, "max-aponta"],
];
const maxLayers: Layer[] = MX_T.map(([t0, s_, fl], i) => {
  const p = como(MX0, s_, fl ?? false), to = i + 1 < MX_T.length ? MX_T[i + 1][0] : B8 + 1;
  if (i === 0) return em(p, { from: t0, to, mv: (t) => { const u = lin(t, t0, tCard); return { dx: ((1 - outC(u)) * mP(1.6, p.d) * F) / p.d, dy: (-Math.sin(u * Math.PI) * mP(0.35, p.d) * F) / p.d }; } });
  return em(p, { from: t0, to, mv: pulo(t0) });
});
// ---------- o Frank (entra pela esquerda no «And send this») ----------
const tFr = fw("And", 370.5);
const FR_T: Troca[] = [[tFr, "frank-bolso"], [fw("send"), "frank-pega"], [fw("who") - 0.1, "frank-bracos"], [fw("Before"), "frank-polegar", true], [fe("does.") + 0.2, "frank-bracos"]];
const frankLayers: Layer[] = FR_T.map(([t0, s_, fl], i) => {
  const p = como(FR0, s_, fl ?? false), to = i + 1 < FR_T.length ? FR_T[i + 1][0] : B8 + 1;
  if (i === 0) return em(p, { from: t0, to, mv: (t) => ({ dx: (-(1 - outC(lin(t, t0, t0 + 0.22))) * mP(1.2, p.d) * F) / p.d }) });
  return em(p, { from: t0, to, mv: pulo(t0) });
});
const FR_PG = como(FR0, "frank-pega"), MAO_F: V2 = ponto(FR_PG, 0.83, 0.05);
const tLanca = fw("friend") + 0.05, tSome = tLanca + 0.75;
// ---------- o Brody (entra pela direita no «And hit like», deita na cadeira no «passive») ----------
const tBr = fw("And", 376);
const BR_T: Troca[] = [[tBr, "brody-adesivo"], [fw("only"), "brody-dorme"]];
const brodyLayers: Layer[] = BR_T.map(([t0, s_, fl], i) => {
  const p = como(BR0, s_, fl ?? false), to = i + 1 < BR_T.length ? BR_T[i + 1][0] : B8 + 1;
  if (i === 0) return em(p, { from: t0, to, mv: (t) => ({ dx: ((1 - outC(lin(t, t0, t0 + 0.2))) * mP(0.7, p.d) * F) / p.d, ...pulo(t0)(t) }) });
  return em(p, { from: t0, to, mv: pulo(t0) });
});

// ---------- a câmera ----------
const Z = (zoom: number, d = dP - 0.1) => d * (1 - 1 / zoom);
const Mz = (sx: number, sy: number): V2 => Wz(sx, sy, dP - 0.1);      // enquadramento pelo centro em px de tela com a câmera em [0,0,0]
const tFinal = fe("time,") - 0.55;                   // a câmera trava no plano aberto antes do «there's»
const CAM: Key[] = [
  K(A8, [0, 0], 0, 0), K(A8 + 0.3, [8, -6], 0.6, 0, "io"),
  K(tCard + 0.12, Mz(680, 290), Z(1.75), 0, "o"), K(fe("next?") + 0.1, add(Mz(680, 290), 12, -6), Z(1.85), 1, "l"),
  K(fw("Name") + 0.3, Mz(625, 225), Z(2.2), 0, "o"), K(fw("The", 369) - 0.05, add(Mz(625, 225), 10, 0), Z(2.25), 0, "l"),
  K(fw("best") + 0.35, Mz(800, 240), Z(1.95), 0, "o"), K(fe("wall.") - 0.05, add(Mz(800, 240), -8, 4), Z(2.0), -1, "l"),
  K(fw("send") + 0.25, Mz(500, 320), Z(1.85), 0, "o"), K(fe("one.", 374) - 0.05, add(Mz(500, 320), 14, -4), Z(1.95), 1, "l"),
  K(fw("Before") + 0.3, Mz(420, 340), Z(2.4), 0, "o"), K(fe("does.") - 0.02, add(Mz(420, 340), 6, 3), Z(2.45), 0, "l"),
  K(tLike + 0.2, Mz(700, 300), Z(2.0), 0, "o"), K(fw("only") + 0.05, add(Mz(700, 300), 8, 0), Z(2.05), -1, "l"),
  K(fw("passive") + 0.2, Mz(660, 470), Z(1.9), 0, "o"), K(fe("video.") + 0.05, add(Mz(660, 470), 6, 4), Z(1.95), 0, "l"),
  K(tFinal, [0, 0], 0, 0, "io"), K(B8, [0, 0], 0, 0, "l"),
];
// fatias que a câmera atravessa (o tapete em 14,89 e a mesa em 6): só enquanto ela está bem antes delas
const janelas = (zMax: number): [number, number][] => {
  const out: [number, number][] = []; let ini = -1;
  for (let f = Math.round(A8 * 30); f <= Math.round(B8 * 30); f++) {
    const t = f / 30, ok = camAt(CAM, t)[3] < zMax;
    if (ok && ini < 0) ini = t; if (!ok && ini >= 0) { out.push([ini, t]); ini = -1; }
  }
  if (ini >= 0) out.push([ini, B8 + 1]);
  return out;
};
const JAN3 = janelas(12.5), JAN4 = janelas(3.4);
const FAT = fatias("cen-max-parede", DS_PAR);
const recortes = (L: Layer, js: [number, number][]) => js.map(([a, b]) => ({ ...L, from: a, to: b, sharp: true }));

// ---------- o cartão: a pergunta se escreve enquanto o Max fala ----------
const T1 = 0.105;
const PERGUNTA: Trecho[] = [
  { txt: "WHICH BUSINESS ON", t: fw("Which"), dur: fe("on") - fw("Which"), x: 0.07, y: 0.2, size: T1 },
  { txt: "YOUR STREET SHOULD WE", t: fw("your", 365.5), dur: fe("we") - fw("your", 365.5), x: 0.07, y: 0.345, size: T1 },
  { txt: "OPEN THE BOOKS ON NEXT?", t: fw("open"), dur: fe("next?") - fw("open"), x: 0.07, y: 0.49, size: T1 },
  { txt: "→ name it in the comments", t: fw("Name"), dur: fe("comments.") - fw("Name"), x: 0.07, y: 0.68, size: 0.1, cor: "#c81e1e" },
];

const sF: Shot = {
  a: A8, b: B8, fade: 0, hits: [tCard, tPino, tLike], atmos: { poeira: 12, seed: 81 },
  focus: dP - 0.1,
  layers: [FONT,
    ...FAT.slice(0, 3).map((L) => ({ ...L, sharp: true })),
    ...recortes(FAT[3], JAN3), ...recortes(FAT[4], JAN4),
    H((w, h) => <CartaoPergunta w={w} h={h} from={tCard} trechos={PERGUNTA} marcas={[{ d: sublinha(70, 880, 800), t: fe("comments."), dur: 0.25, esp: 0.012 }]} />,
      CARD, dC, CARD_W, CARD_H, { from: tCard }),
    H((w, h) => <Vaga w={w} h={h} from={fw("The", 369)} pino={tPino} />, VAGA, dC, VAGA_W, VAGA_H, { from: fw("The", 369) }),
    H((w, h) => <AdesivoLike w={w} h={h} t0={tLike} />, STICK, dP - 0.04, STICK_D, STICK_D, { from: tLike }),
    ...frankLayers, ...brodyLayers, ...maxLayers,
    aviaoVoo(MAO_F, FR_PG.d - 0.02, fw("send"), tLanca, tSome, mP(0.26, dP), add(MAO_F, mP(3.2, dP), mP(-0.9, dP))),
  ],
  cam: CAM,
};
export const SHOTS: Shot[] = [sF];

// ---------- na tela, fora do mundo: a moldura das duas áreas livres da tela final (380–396 s) ----------
export const TELA: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <TelaFinal de={380.0} ate={B8 + 0.5} nome={fw("car")} />
  </AbsoluteFill>
);
export const MARCOS8 = { tEntra, tCard, tPino, tLike, tLanca, tSome, tFinal, JAN3, JAN4 };
void larg;
