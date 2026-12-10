// «Nesse mundo» 9 · Elogiou, levou — plano C: a sala (T_BC = 16,75 → FIM = 40,4), um plano só, câmera contínua.
// Começa onde o mergulho pelo janelão do plano B termina (câmera em [0, 0], z = 0, as figuras de ./c-entrada no lugar).
// Decupagem: videos/nesse-mundo/ep9-elogiou-levou/plano.md (my-hub), linhas do plano C. Tempos: ./words.json.
// Quem está onde (px da pintura cen-sala 1024×1536, cada um na fatia do chão onde pisa): sofá à esquerda; convidados
// sentados no fundo (p1) olhando o teto; a tia irrompe pela esquerda na frente do sofá (p3); o tio de pé na ponta da mesa,
// embaixo da TV (p3); o Robson primeiro disfarça atrás dos convidados (p0), depois volta de lado com o plano (p3); a Lívia
// (p2) aparece atrás dele no clarão do carimbo da TV e fica à vista quando ele sai com a TV.
// A câmera mira pontos da pintura numa fatia (mira): «pôr o rosto da tia em (440, 860) da tela com z = 3».
import React from "react";
import { staticFile } from "remotion";
import { camAt } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K, O, T, LABEL, YELLOW, DIM, clamp, outC } from "../kit";
import { FONT, Fumaca, H, Pf, STAMPL, Wc, fatias, figura, lin, nitido, useNow } from "../camadas";
import type { V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_BC, FIM, CARIMBO_TIO, CARIMBO_TV } from "./tempos";
import { SALA, CONVIDADOS, TV, KOMBI, PALHACO, D_P0, D_P1, D_P2, D_P3 } from "./c-entrada";

const PXC = SALA.h / SALA.H; // px de tela (z = 0) por px da pintura
const W = (px: number, py: number, d: number): V2 => Wc(SALA, px, py, d);
// objeto e caixa HTML posicionados em px da pintura, com tamanho em px da pintura (vale para qualquer d)
const Op = (src: string, px: number, py: number, d: number, ph: number, extra: Partial<Layer> = {}): Layer =>
  O(src, ...W(px, py, d), d, (ph * PXC * d) / 10, extra);
const Hp = (render: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, pw: number, ph: number, extra: Partial<Layer> = {}): Layer =>
  H(render, ...W(px, py, d), d, (pw * PXC * d) / 10, (ph * PXC * d) / 10, extra);
const Tp = (txt: string, px: number, py: number, d: number, size: number, from: number, style: React.CSSProperties, to: number): Layer =>
  T(txt, ...W(px, py, d), d, size, from, style, 0, to);
const Sp = (px: number, py: number, d: number, larg: number, from: number, rot: number, extra: Partial<Layer> = {}): Layer =>
  STAMPL("ELOGIOU,\nLEVOU", ...W(px, py, d), d, (larg * PXC * d) / 10, from, rot, extra);

// ---------- tempos (palavras: ./words.json) ----------
const T_TIA = 17.42, T_ERGUE = 17.82, T_GARFO = 20.3, T_MASTIGA = 20.56, T_ENGASGA = 21.2;
const T_HMMM = 22.64, T_RAPAZ = 29.05, T_PLANO = 33.3, T_GRITO = 35.26, T_BRACOS = 35.96, T_70 = 36.8;
const T_VOA = 39.3, T_PEGA = 39.5, T_SAI = 39.55;

// ---------- a câmera ----------
type Alvo = [number, number, number]; // ponto da pintura e a d da fatia dele
// câmera que põe o ponto (px, py) da fatia d na posição (sx, sy) da tela, com avanço z
const mira = ([px, py, d]: Alvo, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = W(px, py, d), k = (d - z) / 10;
  return [wx - (sx - 540) * k, wy - (sy - 960) * k];
};
const Km = (t: number, a: Alvo, z: number, sx: number, sy: number, e?: Key[5]): Key => K(t, mira(a, z, sx, sy), z, 0, e);
const SOFA: Alvo = [215, 760, D_P2], TIA_CAB: Alvo = [280, 655, D_P3], TRANCAS: Alvo = [539, 633, D_P1];
const TIO_CAB: Alvo = [693, 659, D_P3], TIO_BACIA: Alvo = [708, 683, D_P3], DUDU_MEIO: Alvo = [444, 647, D_P2];
const KOMBI_C: Alvo = [515, 527, D_P0], ROB_CAB: Alvo = [513, 637, D_P3], TV_P: Alvo = [880, 440, D_P2], LIV_CAB: Alvo = [531, 657, D_P2];
const cam: Key[] = [
  K(T_BC, [0, 0], 0),
  Km(17.5, SOFA, 1.3, 268, 960, "o"),          // pousa no sofá marrom
  Km(17.95, TIA_CAB, 3.0, 440, 860, "io"),     // corre para a tia (ela à esquerda, o balão à direita)
  Km(18.3, TIA_CAB, 3.04, 442, 860, "o"),
  Km(19.3, TIA_CAB, 3.1, 448, 862, "l"),       // silêncio: só a deriva mínima
  Km(20.35, TRANCAS, 3.3, 520, 790, "io"),     // travelling pelos convidados; o garfo cai no meio do quadro
  Km(21.15, TIO_CAB, 3.5, 620, 940, "io"),     // fecha no tio
  Km(22.6, TIO_CAB, 3.8, 600, 950, "l"),
  Km(23.7, TIO_CAB, 4.0, 595, 950, "l"),
  Km(25.6, TIO_CAB, 4.4, 590, 950, "l"),       // chega perto da testa; o soco de zoom é do motor (hits)
  Km(25.95, TIO_CAB, 4.45, 590, 950, "l"),
  Km(28.5, TIO_BACIA, 3.0, 680, 900, "io"),    // recua: o tio com a bacia, «8 kg»
  Km(29.25, TIO_BACIA, 2.95, 690, 900, "l"),
  Km(30.4, DUDU_MEIO, 3.2, 420, 900, "io"),    // acompanha o rapaz
  Km(32.4, KOMBI_C, 6.5, 540, 1000, "io"),     // a Kombi ligada na janela, em «Kombi» (cabeças dos convidados abaixo da legenda)
  Km(32.7, KOMBI_C, 6.6, 540, 1000, "l"),
  Km(33.35, ROB_CAB, 3.0, 470, 860, "io"),     // o Robson com o plano
  Km(34.9, TV_P, 2.6, 865, 560, "io"),         // dele para a TV
  Km(35.4, ROB_CAB, 4.0, 310, 1000, "o"),      // fecha nele (grito); o tio fica fora da coluna de botões
  Km(36.4, ROB_CAB, 4.2, 315, 1000, "l"),
  Km(36.85, TV_P, 1.9, 880, 560, "io"),        // a TV e o Robson
  Km(CARIMBO_TV, TV_P, 2.0, 878, 560, "l"),
  Km(39.45, TV_P, 2.0, 878, 560, "l"),        // segura até a legenda «levou» sumir
  Km(40.25, LIV_CAB, 4.0, 610, 800, "io"),     // termina na dona da casa (o rosto do tio sai pela direita, fora dos botões)
  Km(FIM, LIV_CAB, 4.03, 610, 800, "l"),
];
// foco no rosto de quem importa (a d dele); quem está em outra fatia desfoca de leve
const FOCO: [number, number][] = [[T_BC, D_P1], [17.3, D_P1], [17.6, D_P3], [19.4, D_P3], [19.8, D_P1], [20.6, D_P1], [20.95, D_P3],
  [29.1, D_P3], [29.4, D_P2], [30.9, D_P2], [31.5, D_P0], [32.75, D_P0], [33.1, D_P3], [39.3, D_P3], [39.9, D_P2], [FIM, D_P2]];
const foco = (t: number) => {
  for (let i = 1; i < FOCO.length; i++) if (t < FOCO[i][0]) { const [a, fa] = FOCO[i - 1], [b, fb] = FOCO[i]; return fa + (fb - fa) * clamp((t - a) / (b - a)); }
  return FOCO[FOCO.length - 1][1];
};
// ponto e altura (px da pintura) na fatia dNovo que aparecem na tela iguais a (px, py, ph) da fatia d, com a câmera de t
const equivalente = (px: number, py: number, ph: number, d: number, dNovo: number, t: number): [number, number, number] => {
  const [, cx, cy, cz] = camAt(cam, t), [wx, wy] = W(px, py, d);
  const ox = ((wx - cx) * 10) / (d - cz), oy = ((wy - cy) * 10) / (d - cz);
  const wx2 = cx + (ox * (dNovo - cz)) / 10, wy2 = cy + (oy * (dNovo - cz)) / 10;
  return [SALA.W / 2 + (wx2 * 10) / (dNovo * PXC), SALA.H / 2 + (wy2 * 10) / (dNovo * PXC), ph * (d / (d - cz)) * ((dNovo - cz) / dNovo)];
};

// ---------- gente (pé no chão pintado; altura em px da pintura) ----------
// a tia irrompe pela esquerda em «E» (desliza 0,2 s com um pulinho), ergue a bacia em «salpicão» e congela; em «conta»
// vibra (neide-triunfo, já sem a bacia: a bacia passou para o tio); em 31,4 vai atrás do salpicão, pela esquerda
const tiaMv = (t: number): Mv => {
  const p = clamp((t - T_TIA) / 0.2), ergue = outC((t - T_ERGUE) / 0.12);
  const vibra = t >= CARIMBO_TIO && t < 31.4 ? -18 * Math.abs(Math.sin((t - CARIMBO_TIO) * 13)) : 0;
  const vai = clamp((t - 31.4) / 0.5);
  return { dx: -700 * (1 - outC(p)) - 800 * vai * vai, dy: -45 * Math.sin(Math.PI * p) - 24 * ergue + vibra - 30 * Math.sin(Math.PI * vai) };
};
const TIA = Pf(SALA, "neide-bacia", 280, 1100, D_P3, 534, { life: 0, from: T_TIA, mv: tiaMv, swap: [[CARIMBO_TIO, "neide-triunfo.png"]] });

// o tio, de pé ao lado da ponta da mesa (na frente dela): mastiga, arregala em «engasgar», treme no «Hmmm», leva a bacia no carimbo; quando o rapaz
// leva a bacia, fica com a mão no peito (engasga) e o carimbo na testa
const tioMv = (t: number): Mv => {
  if (t >= T_MASTIGA && t < T_ENGASGA) return { dy: -4 * Math.abs(Math.sin((t - T_MASTIGA) * 17)), s: 1 + 0.008 * Math.sin((t - T_MASTIGA) * 34) };
  if (t >= T_HMMM && t < T_HMMM + 0.9) return { rot: 2.2 * Math.sin((t - T_HMMM) * 60) * (1 - (t - T_HMMM) / 0.9) };
  if (t >= CARIMBO_TIO && t < 28.6) return { dy: 3 * Math.sin((t - CARIMBO_TIO) * 2.2) }; // arrasado, afunda devagar
  return {};
};
const TIO = Pf(SALA, "ademar-come", 720, 1070, D_P3, 480, { life: 0, from: 17.3, mv: tioMv,
  swap: [[T_ENGASGA, "ademar-engasga.png"], [CARIMBO_TIO, "ademar-bacia.png"], [T_RAPAZ, "ademar-engasga.png"]] });

// o Robson entra disfarçando pela direita (durante a fala da tia) e para de pé atrás dos convidados, assobiando, olho na TV
const robDMv = (t: number): Mv => { const p = clamp((t - 17.55) / 0.65); return { dx: 520 * (1 - outC(p)), dy: p < 1 ? -9 * Math.abs(Math.sin((t - 17.55) * 14)) : 0 }; };
const ROBSON_D = Pf(SALA, "robson-desvia", 590, 790, D_P0, 277, { life: 0, flip: true, from: 17.55, to: 25.5, sharp: true, mv: robDMv });

// o Robson com o plano: entra pela direita, esfrega as mãos, abre os braços em «maravilhosa», pega a TV e sai pela esquerda
const robsonMv = (t: number): Mv => {
  const entra = 600 * (1 - outC((t - 32.9) / 0.55));
  const esfrega = t >= T_PLANO && t < T_GRITO;
  const p = clamp((t - T_SAI) / 0.7);
  return { dx: entra - 760 * p * p, dy: (esfrega ? -2 * Math.abs(Math.sin(t * 19)) : 0) - (p > 0 ? 12 * Math.abs(Math.sin((t - T_SAI) * 15)) : 0),
    rot: esfrega ? 1.4 * Math.sin(t * 19) : 0 };
};
const ROBSON = Pf(SALA, "robson-plano", 500, 1010, D_P3, 460, { life: 0, from: 32.9, mv: robsonMv,
  swap: [[T_BRACOS, "robson-elogia.png"], [T_PEGA, "robson-tv.png"]] });

// a dona da casa, de braços cruzados e sorriso de canto, logo atrás do Robson (a pista de que ela armou tudo)
const LIVIA = Pf(SALA, "livia-canto", 500, 985, D_P2, 439, { life: 0, from: CARIMBO_TV });

// o rapaz do carreto com a bacia no ombro (espelhado: anda para a esquerda), atravessa a sala na frente dos convidados
const dudMv = (t: number): Mv => {
  const p = clamp((t - 29.25) / 2.55), a = (t - 29.25) * 9;
  return { dx: -1100 * p, dy: t > 29.25 ? -10 * Math.abs(Math.sin(a)) : 0, rot: t > 29.25 ? 2.5 * Math.sin(a) : 0 };
};
const DUDU = Pf(SALA, "dudu-bacia", 680, 1000, D_P2, 470, { life: 0, flip: true, from: T_RAPAZ, to: 32.2, mv: dudMv });

// ---------- objetos ----------
// o garfo parado no ar na frente da boca da convidada de tranças; cai no colo dela em «respirou.» (o único movimento)
const garfoMv = (t: number): Mv => {
  const p = clamp((t - T_GARFO) / 0.22), q = t - T_GARFO - 0.22;
  return { dy: 185 * p * p - (q > 0 ? 16 * Math.exp(-q * 12) * Math.abs(Math.sin(q * 28)) : 0), rot: 82 * p };
};
const GARFO = Op("garfo", 574, 632, D_P1 - 0.01, 92, { from: 18.0, mv: garfoMv, sharp: true });

// a TV no suporte; em 39,3 sai da parede e voa para os braços do Robson (uma cópia na d dele, no mesmo lugar da tela)
const TV_P_CENTRO: [number, number] = [880, 513 - 145 / 2];
const RTV_W = (460 * DIM["robson-tv"].w) / DIM["robson-tv"].h;
const TV_BRACO: [number, number] = [500 - RTV_W / 2 + 0.53 * RTV_W, 1010 - 460 + 0.4 * 460];   // centro da TV nos braços (robson-tv)
const [VX, VY, VH] = equivalente(880, 513, 145, D_P2, D_P3, T_VOA);                               // a TV da parede vista na d do Robson
const voo = (t: number) => { const p = clamp((t - T_VOA) / (T_PEGA - T_VOA)); return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
const vooMv = (t: number): Mv => {
  const e = voo(t), p = clamp((t - T_VOA) / (T_PEGA - T_VOA));
  return { dx: (TV_BRACO[0] - VX) * PXC * e, dy: (TV_BRACO[1] - (VY - VH / 2)) * PXC * e - 140 * Math.sin(Math.PI * p), rot: -20 * e,
    s: 1 + ((0.86 * RTV_W) / (VH * DIM["tv-70"].w / DIM["tv-70"].h) - 1) * e };
};
const TV_VOA = Pf(SALA, "tv-70", VX, VY, D_P3, VH, { life: 0, from: T_VOA, to: T_PEGA, mv: vooMv, sharp: true, shadow: false });
// a Kombi treme de motor ligado a partir de quando o rapaz entra
const kombiMv = (t: number): Mv => (t >= 29 ? { dy: 1.4 * Math.sin(t * 71) } : {});

// fumacinha do escapamento da Kombi (vista pela janela)
const Escape: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  if (NOW < de) return null;
  const entra = clamp((NOW - de) / 0.5);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((NOW - de) / 1.3 + i / 6) % 1, r = w * (0.1 + 0.3 * p);
        return <div key={i} style={{ position: "absolute", left: w * 0.12 + p * w * 0.55 - r, top: h * 0.85 - p * h * 0.65 - r, width: 2 * r, height: 2 * r,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(105,108,116,.85), rgba(150,152,160,0) 70%)", opacity: entra * (1 - p) * 0.9 }} />;
      })}
    </div>
  );
};
const FUMACINHA = Hp((w, h) => <Escape w={w} h={h} de={29.0} />, 598, 540, D_P0 - 0.02, 90, 90, { from: 29.0 });

// ---------- texto no mundo ----------
const ROT_MARROM = Tp("…MARROM.", 262, 628, D_P2 - 0.02, 70, 16.92, { ...LABEL, color: "#ffd84a" }, T_TIA);
const ROT_8KG = Tp("8 kg", 610, 735, D_P3 - 0.03, 92, 25.93, YELLOW, 28.9);
const ROT_70 = Tp("70″", TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.03, 120, T_70, YELLOW, CARIMBO_TV);

// o carimbo (objeto) desce do alto e bate em from; sobe logo depois
const desce = (px: number, py: number, d: number, from: number): Layer => Op("carimbo", px + 25, py - 60, d, 135, { from: from - 0.24, to: from + 0.24, sharp: true,
  mv: (t) => { const a = clamp((t - (from - 0.24)) / 0.24), b = clamp((t - from) / 0.24); return { dy: -620 * (1 - a * a) - 520 * b * b, rot: -8 + 8 * a, o: 1 - b }; } });
// testa do tio na pose da bacia (carimbo 1) e na pose da mão no peito (carimbo 2, mesma marca, sem nova batida)
const TESTA_BACIA: [number, number] = [708, 645], TESTA_PEITO: [number, number] = [693, 621];
const CARIMBO_TESTA = Sp(TESTA_BACIA[0], TESTA_BACIA[1], D_P3 - 0.03, 154, CARIMBO_TIO, -10, { to: T_RAPAZ });
const CARIMBO_TESTA2 = Sp(TESTA_PEITO[0], TESTA_PEITO[1], D_P3 - 0.03, 154, CARIMBO_TIO, -10, { from: T_RAPAZ });
// carimbo na TV da parede; no voo, uma cópia na d do Robson anda com a TV; depois, outra na TV nos braços dele
const CARIMBO_TV1 = Sp(TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.03, 218, CARIMBO_TV, -8, { to: T_VOA });
const [CX, CY, CH] = equivalente(TV_P_CENTRO[0], TV_P_CENTRO[1], 218, D_P2, D_P3, T_VOA);
const CARIMBO_VOA = Sp(CX, CY, D_P3 - 0.03, CH, CARIMBO_TV, -8, { from: T_VOA, to: T_PEGA, mv: (t) => ({ ...vooMv(t), rot: -12 * voo(t) }) });
const CARIMBO_TV2 = Sp(TV_BRACO[0], TV_BRACO[1] - 4, D_P3 - 0.03, 0.75 * 0.86 * RTV_W, CARIMBO_TV, -26, { from: T_PEGA, mv: (t) => ({ ...robsonMv(t), rot: 0 }) });

// ---------- o romaneio no canto (papel preso à tela, por cima do mundo) ----------
// camada numa d fixa (7) que anula a câmera: fica parada na tela em (sx, sy) com o tamanho autorado
const naTela = (html: React.ReactNode, w: number, h: number, sx: number, sy: number, from: number, to: number): Layer => {
  const d = 7;
  return { html, w, h, x: 0, y: 0, d, from, to, sharp: true, mv: (t) => {
    const [, cx, cy, cz] = camAt(cam, t), k = (d - cz) / 10;
    return { dx: ((cx + (sx - 540) * k) * 10) / d, dy: ((cy + (sy - 960) * k) * 10) / d, s: (d - cz) / d };
  } };
};
const Romaneio: React.FC<{ w: number; h: number; de: number; ate: number }> = ({ w, h, de, ate }) => {
  const NOW = useNow();
  const desceY = -h * 1.3 * (1 - outC((NOW - de) / 0.22)) - h * 1.3 * clamp((NOW - (ate - 0.2)) / 0.2);
  const l1 = lin(NOW, de + 0.25, de + 0.95), l2 = lin(NOW, de + 0.95, de + 1.3);
  const mao: React.CSSProperties = { fontFamily: "Caveat", fontWeight: 700, color: "#1d2f7a", whiteSpace: "nowrap", lineHeight: 1 };
  return (
    <div style={{ width: w, height: h, transform: `translateY(${desceY}px) rotate(-2.5deg)`, position: "relative" }}>
      <style>{`@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
      <div style={{ position: "absolute", inset: 0, background: "#f4ecd4", boxShadow: "0 10px 24px rgba(0,0,0,.5)", borderRadius: 6,
        backgroundImage: "repeating-linear-gradient(transparent 0 66px, rgba(60,90,160,.28) 66px 69px)", backgroundPosition: "0 62px" }} />
      <div style={{ position: "absolute", left: 34, top: 14, fontFamily: "Baloo", fontSize: 40, color: "#8a2a1e", letterSpacing: 2 }}>ROMANEIO DO CARRETO</div>
      <div style={{ position: "absolute", left: 34, top: 74, fontSize: 74, ...mao, clipPath: `inset(0 ${(1 - l1) * 100}% 0 0)` }}>1 BACIA DE SALPICÃO · 8 kg</div>
      <div style={{ position: "absolute", left: 34, top: 150, fontSize: 74, ...mao, clipPath: `inset(0 ${(1 - l2) * 100}% 0 0)` }}>motivo: “hmmm”</div>
    </div>
  );
};
const ROMANEIO = naTela(<Romaneio w={940} h={250} de={30.0} ate={32.85} />, 940, 250, 500, 330, 30.0, 32.85);

// ---------- o plano ----------
const sC: Shot = { a: T_BC, b: FIM, fade: 0, focus: foco, hits: [CARIMBO_TIO, CARIMBO_TV],
  atmos: { poeira: 6, seed: 9, de: T_BC },
  layers: [FONT, ...nitido(fatias(SALA)),
    figura(PALHACO, T_BC, 0, { mv: undefined, sharp: true }),
    figura(KOMBI, T_BC, 0, { mv: kombiMv, sharp: true }), FUMACINHA,
    ROBSON_D,
    figura(CONVIDADOS, T_BC, 0, { mv: undefined }),
    GARFO,
    figura(TV, T_BC, 0, { mv: undefined, sharp: true, to: T_VOA }),
    LIVIA, DUDU, ROBSON, TIO, TV_VOA, TIA,
    Hp((w, h) => <Fumaca w={w} h={h} t0={28.85} />, 670, 720, D_P3 - 0.05, 320, 320, { from: 28.85, to: 29.65 }),
    ROT_MARROM, ROT_8KG, ROT_70,
    Balao("E o meu salpicão?", sobreCabeca(TIA), TIA.d, T_TIA + 0.13, 18.9, { grito: true, tamanho: 58 }), // quando ela termina de entrar
    Balao("Hmmm!", sobreCabeca(TIO, { pose: "ademar-engasga" }), TIO.d, T_HMMM, 23.75, { grito: true, lado: "dir", tamanho: 64 }),
    Balao("Que televisão maravilhosa!", sobreCabeca(ROBSON), ROBSON.d, T_GRITO, 36.6, { grito: true, tamanho: 46 }),
    desce(TESTA_BACIA[0], TESTA_BACIA[1], D_P3 - 0.04, CARIMBO_TIO), CARIMBO_TESTA, CARIMBO_TESTA2,
    desce(TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.04, CARIMBO_TV), CARIMBO_TV1, CARIMBO_VOA, CARIMBO_TV2,
    ROMANEIO],
  cam };

export const SHOTS_C: Shot[] = [sC];
export const SHOTS = SHOTS_C; // para o confere.ts
