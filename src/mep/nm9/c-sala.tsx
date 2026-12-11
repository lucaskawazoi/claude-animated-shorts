// «Nesse mundo» 9 · Elogiou, levou — plano C: a sala (T_BC = 17,40 → FIM = 41,2), um plano só, câmera contínua.
// Começa onde o mergulho pelo janelão do plano B termina (câmera em [0, 0], z = 0, as figuras de ./c-entrada no lugar).
// Decupagem: videos/nesse-mundo/ep9-elogiou-levou/plano.md (my-hub), linhas do plano C. Tempos: ./words.json.
// v2 (crítico do vídeo v1): a sala é um plano só em d 12 (o chão fatiado rasgava), menos a parede do fundo (p0); quem pisa
// no chão fica em 12 e a frente/trás entre eles é a ordem das camadas. Regra do formato (Lucas, 10/12 16h21): a câmera
// move, POUSA e SEGURA 0,5–3,5 s no boneco enquanto ele atua.
// Quem está onde (px da pintura cen-sala 1024×1536): sofá à esquerda; a tia na frente dele (já no corte); convidados
// sentados no fundo olhando o teto, com o Robson sentado no meio deles disfarçando; o tio de pé na ponta da mesa, que sai
// com a bacia em «bacia.»; o rapaz do carreto atravessa da direita para a esquerda; o Robson volta com o plano, anda até
// embaixo da TV e sai pela direita com ela; a Lívia, à esquerda e longe dele, fica no sorriso de canto até o fim.
// A câmera mira pontos da pintura numa fatia (mira): «pôr o rosto da tia em (440, 860) da tela com z = 3,8».
import React from "react";
import { staticFile } from "remotion";
import { camAt } from "../motor";
import type { Key, Layer, Mv, Shot } from "../motor";
import { K, O, T, YELLOW, DIM, clamp, outC } from "../kit";
import { FONT, H, Pf, STAMPL, Wc, fatias, figura, lin, nitido, useNow } from "../camadas";
import type { V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_BC, FIM, CARIMBO_TIO, CARIMBO_TV } from "./tempos";
import { SALA, CONVIDADOS, TV, KOMBI, PALHACO, TIA_F, D_P0, D_P1, D_P2, D_P3 } from "./c-entrada";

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
const T_HMMM = 22.64, T_CONTA = 23.8, T_TIO_SAI = 28.55, T_RAPAZ = 29.05, T_PLANO = 33.3, T_GRITO = 35.26, T_BRACOS = 35.96, T_70 = 36.8;
const T_PASSO = 36.6, T_VOA = 39.0, T_PEGA = 39.15, T_SAI = 39.15;
const PASSO = 220; // px da pintura que o Robson anda até ficar embaixo da TV (depois do grito)

// ---------- a câmera ----------
type Alvo = [number, number, number]; // ponto da pintura e a d da fatia dele
// câmera que põe o ponto (px, py) da fatia d na posição (sx, sy) da tela, com avanço z
const mira = ([px, py, d]: Alvo, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = W(px, py, d), k = (d - z) / 10;
  return [wx - (sx - 540) * k, wy - (sy - 960) * k];
};
const Km = (t: number, a: Alvo, z: number, sx: number, sy: number, e?: Key[5]): Key => K(t, mira(a, z, sx, sy), z, 0, e);
const TIA_CAB: Alvo = [280, 655, D_P3], GRUPO: Alvo = [610, 700, D_P1];
const TIO_CAB: Alvo = [763, 659, D_P3], TIO_BACIA: Alvo = [778, 683, D_P3];
const KOMBI_C: Alvo = [515, 527, D_P0], ROB_CAB: Alvo = [513, 637, D_P3], TV_P: Alvo = [880, 440, D_P2], LIV_CAB: Alvo = [451, 657, D_P2];
// o rapaz do carreto: anda em linha reta da direita (atrás da ponta da mesa) até sair pela esquerda; DUDU_EM(t) = ele em t
const DUDU_X0 = 980, DUDU_V = 300, DUDU_X = (t: number) => DUDU_X0 - DUDU_V * Math.max(0, t - T_RAPAZ);
const DUDU_EM = (t: number): Alvo => [DUDU_X(t), 700, D_P2];
// enquadramento da TV com o Robson embaixo dela (centro da TV na tela em TV_SX, TV_SY)
const TV_Z = 3.5, TV_SX = 790, TV_SY = 420;
const cam: Key[] = [
  K(T_BC - 1 / 30, [0, 0], 0),                  // um quadro antes do corte: o 1º quadro do C já anda (sem quadro parado no B→C)
  Km(17.95, TIA_CAB, 3.8, 440, 860, "o"),      // pousa na tia (ela à esquerda, o balão à direita) e segura
  Km(18.3, TIA_CAB, 3.84, 442, 860, "l"),
  Km(19.0, TIA_CAB, 3.92, 446, 862, "l"),      // silêncio: só a deriva mínima
  Km(19.6, GRUPO, 2.2, 540, 930, "io"),        // os convidados congelados (o Robson sentado no meio, disfarçando)
  Km(22.45, TIO_CAB, 4.8, 520, 950, "l"),      // um empurrão lento e contínuo sobre eles até o tio; o garfo cai no caminho
  Km(25.6, TIO_CAB, 5.25, 515, 950, "l"),      // pousa no tio: saboreia, se dá conta (um empurrão lento só); o soco é do motor
  Km(25.95, TIO_CAB, 5.3, 515, 950, "l"),
  Km(26.6, TIO_BACIA, 3.79, 680, 900, "io"),   // recua: o tio com a bacia, «8 kg»; segura
  Km(28.5, TIO_BACIA, 3.72, 685, 900, "l"),
  Km(29.05, TIO_BACIA, 3.7, 690, 900, "l"),    // em «bacia.» ele sai pela direita com ela
  Km(29.7, DUDU_EM(29.7), 3.1, 690, 900, "io"), // o rapaz do carreto entra pela direita com a bacia no ombro; a câmera vai com ele
  Km(31.1, DUDU_EM(31.1), 3.2, 520, 900, "l"),
  Km(32.4, KOMBI_C, 11.2, 540, 900, "io"),     // ele sai pela esquerda e a câmera entra pela janela: a Kombi grande, fumaçando
  Km(32.95, KOMBI_C, 11.3, 540, 900, "l"),
  Km(33.55, ROB_CAB, 3.79, 470, 860, "io"),    // o Robson com o plano (esfrega as mãos); segura
  Km(34.3, ROB_CAB, 3.9, 472, 860, "l"),
  Km(34.9, TV_P, 2.6, 820, 560, "io"),         // dele para a TV
  Km(35.4, ROB_CAB, 5.05, 380, 1000, "o"),     // fecha nele (grito) e segura
  Km(36.5, ROB_CAB, 5.3, 385, 1000, "l"),
  Km(37.0, TV_P, TV_Z, TV_SX, TV_SY, "io"),    // ele anda até embaixo da TV: a TV inteira em cima, o Robson olhando para ela
  Km(CARIMBO_TV, TV_P, TV_Z + 0.1, TV_SX, TV_SY, "l"),
  Km(T_SAI, TV_P, TV_Z + 0.1, TV_SX, TV_SY, "l"), // a TV voa para os braços dele
  Km(39.6, LIV_CAB, 4.0, 560, 820, "io"),      // ele sai pela direita; a câmera vai para a dona da casa
  Km(FIM, LIV_CAB, 4.15, 560, 820, "l"),       // e segura no sorriso de canto até o fim
];
// foco: a sala inteira está em 12; só a Kombi (pela janela) pede o fundo
const FOCO: [number, number][] = [[T_BC, D_P3], [31.5, D_P3], [32.2, D_P0], [32.95, D_P0], [33.4, D_P3], [FIM, D_P3]];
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
// passo de quem anda: sobe e desce e balança
const passo = (t: number, k: number, alto: number, giro: number): Mv => ({ dy: -alto * Math.abs(Math.sin(t * k)), rot: giro * Math.sin(t * k) });

// ---------- gente (pé no chão pintado; altura em px da pintura) ----------
// a tia já está no corte, de bacia no peito; ergue a bacia num pulinho em «salpicão»; em «conta» vibra (neide-triunfo, já
// sem a bacia: a bacia passou para o tio); some enquanto está fora do quadro (o punho dela aparecia sozinho na borda) e,
// na travessia, fica ATRÁS do rapaz do carreto; em 31,4 vai atrás do salpicão, pela esquerda
const tiaMv = (t: number): Mv => {
  const ergue = outC((t - T_ERGUE) / 0.12), pulo = clamp((t - T_ERGUE) / 0.24);
  const vibra = t >= CARIMBO_TIO && t < 31.4 ? -18 * Math.abs(Math.sin((t - CARIMBO_TIO) * 13)) : 0;
  const vai = clamp((t - 31.4) / 0.5);
  return { dx: -800 * vai * vai - (t >= 27.0 ? 150 * PXC : 0), // fora do quadro, recua 150 px (o punho não fica na borda)
    dy: -24 * ergue - 30 * Math.sin(Math.PI * pulo) + vibra - 30 * Math.sin(Math.PI * vai), o: t >= 27.0 && t < 29.75 ? 0 : 1 };
};
const TIA = figura(TIA_F, T_BC, 0, { mv: tiaMv, swap: [[CARIMBO_TIO, "neide-triunfo.png"]] });

// o tio, de pé na frente da ponta da mesa (entra fora do quadro, com a câmera já na tia): mastiga, engasga em «engasgar», saboreia no «Hmmm!» (olhos fechados), se dá conta em
// «"Hmmm" conta» (mãos na boca, suor), leva a bacia no carimbo e, em «bacia.», sai andando pela direita com ela (não volta)
const tioSai = (t: number): Mv => {
  const p = clamp((t - T_TIO_SAI) / 0.6);
  return p > 0 ? { dx: 950 * p * (0.4 + 0.6 * p), ...passo(t - T_TIO_SAI, 13, 16, 3.5) } : {};
};
const tioMv = (t: number): Mv => {
  if (t >= T_MASTIGA && t < T_ENGASGA) return { dy: -4 * Math.abs(Math.sin((t - T_MASTIGA) * 17)), s: 1 + 0.008 * Math.sin((t - T_MASTIGA) * 34) };
  if (t >= T_ENGASGA && t < T_HMMM) return { rot: 1.5 * Math.sin((t - T_ENGASGA) * 40) * Math.exp(-(t - T_ENGASGA) * 3) };
  if (t >= T_HMMM && t < T_CONTA) return { rot: 2.2 * Math.sin((t - T_HMMM) * 4), dy: -3 * Math.sin((t - T_HMMM) * 4) };  // saboreia, balançando
  if (t >= T_CONTA && t < CARIMBO_TIO) return { dx: 2.5 * Math.sin((t - T_CONTA) * 47), s: 1 - 0.02 * clamp((t - T_CONTA) / 0.3) }; // treme, encolhe
  if (t >= CARIMBO_TIO && t < T_TIO_SAI) return { dy: 3 * Math.sin((t - CARIMBO_TIO) * 2.2) }; // arrasado, afunda devagar
  return tioSai(t);
};
const TIO = Pf(SALA, "ademar-come", 790, 1070, D_P3, 480, { life: 0, from: 17.75, to: T_RAPAZ, mv: tioMv,
  swap: [[T_ENGASGA, "ademar-engasga.png"], [T_HMMM, "ademar-saboreia.png"], [T_CONTA, "ademar-se-da-conta.png"], [CARIMBO_TIO, "ademar-bacia.png"]] });

// o Robson sentado no meio dos convidados, olhando o teto como eles (disfarçando); entra fora do quadro, com a câmera na tia
const ROBSON_D = Pf(SALA, "robson-teto", 620, 790, D_P1, 206, { life: 0, from: 18.4, to: 32.5 }); // sai com a câmera na Kombi

// o Robson com o plano: entra pela direita, esfrega as mãos, abre os braços em «maravilhosa», anda até embaixo da TV,
// pega a TV e sai pela DIREITA abraçado nela (a Lívia está à esquerda; robSai: só a saída, para o carimbo da TV dos braços)
const robSai = (t: number): Mv => { const p = clamp((t - T_SAI) / 0.6); return { dx: 900 * p * p, dy: p > 0 ? -12 * Math.abs(Math.sin((t - T_SAI) * 15)) : 0 }; };
const robsonMv = (t: number): Mv => {
  const entra = 600 * (1 - outC((t - 32.9) / 0.55));
  const esfrega = t >= T_PLANO && t < T_GRITO;
  const q = clamp((t - T_PASSO) / 0.45), anda = q * q * (3 - 2 * q), sai = robSai(t);
  return { dx: entra + PASSO * PXC * anda + (sai.dx ?? 0),
    dy: (esfrega ? -2 * Math.abs(Math.sin(t * 19)) : 0) - (q > 0 && q < 1 ? 14 * Math.abs(Math.sin((t - T_PASSO) * 14)) : 0) + (sai.dy ?? 0),
    rot: esfrega ? 1.4 * Math.sin(t * 19) : 0 };
};
const ROBSON = Pf(SALA, "robson-plano", 500, 1010, D_P3, 460, { life: 0, from: 32.9, mv: robsonMv,
  swap: [[T_BRACOS, "robson-elogia.png"], [T_PEGA, "robson-tv.png"]] });

// a dona da casa, de braços cruzados e sorriso de canto, à esquerda e longe do caminho do Robson (a pista de que ela armou
// tudo); entra fora do quadro, no clarão do carimbo da TV
const LIVIA = Pf(SALA, "livia-canto", 420, 985, D_P2, 439, { life: 0, from: CARIMBO_TV });

// o rapaz do carreto com a bacia no ombro (espelhado: anda para a esquerda), atravessa a sala na frente dos convidados
const dudMv = (t: number): Mv => ({ dx: (DUDU_X(t) - 560) * PXC, ...passo(t - T_RAPAZ, 9, 10, 2.5) });
const DUDU = Pf(SALA, "dudu-bacia", 560, 1000, D_P2, 470, { life: 0, flip: true, from: T_RAPAZ, to: 32.2, mv: dudMv });

// ---------- objetos ----------
// o garfo parado no ar na frente da boca da convidada de tranças; cai no colo dela em «respirou.» (o único movimento)
const garfoMv = (t: number): Mv => {
  const p = clamp((t - T_GARFO) / 0.22), q = t - T_GARFO - 0.22;
  return { dy: 185 * p * p - (q > 0 ? 16 * Math.exp(-q * 12) * Math.abs(Math.sin(q * 28)) : 0), rot: 82 * p };
};
// to: some quando a câmera sai dos convidados (22,45); depois ele flutuava na frente do Robson (36 s) e da sogra (47 s, bloco D)
const GARFO = Op("garfo", 574, 632, D_P1 - 0.01, 92, { from: 18.0, to: 22.45, mv: garfoMv, sharp: true });

// a TV no suporte; em 39,0 sai da parede e voa para os braços do Robson (uma cópia na d dele, no mesmo lugar da tela)
const TV_P_CENTRO: [number, number] = [880, 513 - 145 / 2];
const RTV_W = (460 * DIM["robson-tv"].w) / DIM["robson-tv"].h;
const TV_BRACO: [number, number] = [500 + PASSO - RTV_W / 2 + 0.53 * RTV_W, 1010 - 460 + 0.4 * 460];   // centro da TV nos braços (robson-tv)
const [VX, VY, VH] = equivalente(880, 513, 145, D_P2, D_P3, T_VOA);                                      // a TV da parede vista na d do Robson
const voo = (t: number) => { const p = clamp((t - T_VOA) / (T_PEGA - T_VOA)); return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
const vooMv = (t: number): Mv => {
  const e = voo(t), p = clamp((t - T_VOA) / (T_PEGA - T_VOA));
  return { dx: (TV_BRACO[0] - VX) * PXC * e, dy: (TV_BRACO[1] - (VY - VH / 2)) * PXC * e - 140 * Math.sin(Math.PI * p), rot: -20 * e,
    s: 1 + ((0.86 * RTV_W) / (VH * DIM["tv-70"].w / DIM["tv-70"].h) - 1) * e };
};
const TV_VOA = Pf(SALA, "tv-70", VX, VY, D_P3, VH, { life: 0, from: T_VOA, to: T_PEGA, mv: vooMv, sharp: true, shadow: false });
// a Kombi treme de motor ligado a partir de quando o rapaz entra
const kombiMv = (t: number): Mv => (t >= 29 ? { dy: 1.4 * Math.sin(t * 71) } : {});

// fumaça do escapamento da Kombi (a traseira dela está à esquerda, vista pela janela): baforadas cinza que saem do para-choque
// e sobem. Cor lisa + blur: o radial-gradient com rgba não pintava nada neste Chrome (quadro de teste 977, 10/12)
const Escape: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  if (NOW < de) return null;
  const entra = clamp((NOW - de) / 0.5);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((NOW - de) / 1.3 + i / 6) % 1, r = w * (0.07 + 0.3 * p);
        return <div key={i} style={{ position: "absolute", left: w * 0.75 - p * w * 0.4 - r, top: h * 0.9 - p * h * 0.8 - r, width: 2 * r, height: 2 * r,
          borderRadius: "50%", background: "rgb(128,130,137)", border: `${(w * 0.02).toFixed(1)}px solid rgb(84,86,92)`, filter: `blur(${(w * 0.008).toFixed(1)}px)`, opacity: entra * (1 - p * p) }} />;
      })}
    </div>
  );
};
const FUMACINHA = Hp((w, h) => <Escape w={w} h={h} de={29.0} />, 450, 532, D_P0 - 0.02, 70, 70, { from: 29.0 });

// ---------- texto no mundo ----------
const ROT_8KG = Tp("8 kg", 672, 735, D_P3 - 0.03, 92, 25.93, YELLOW, T_TIO_SAI);
const ROT_70 = Tp("70″", TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.03, 120, T_70, YELLOW, CARIMBO_TV);

// o carimbo (objeto) desce do alto e bate em from; sobe logo depois
const desce = (px: number, py: number, d: number, from: number): Layer => Op("carimbo", px + 25, py - 60, d, 135, { from: from - 0.24, to: from + 0.24, sharp: true,
  mv: (t) => { const a = clamp((t - (from - 0.24)) / 0.24), b = clamp((t - from) / 0.24); return { dy: -620 * (1 - a * a) - 520 * b * b, rot: -8 + 8 * a, o: 1 - b }; } });
// testa do tio na pose da bacia; sai com ele
const TESTA_BACIA: [number, number] = [778, 645];
const CARIMBO_TESTA = Sp(TESTA_BACIA[0], TESTA_BACIA[1], D_P3 - 0.03, 154, CARIMBO_TIO, -10, { to: T_RAPAZ, mv: tioSai });
// carimbo na TV da parede; no voo, uma cópia na d do Robson anda com a TV; depois, outra na TV nos braços dele
const CARIMBO_TV1 = Sp(TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.03, 218, CARIMBO_TV, -8, { to: T_VOA });
const [CX, CY, CH] = equivalente(TV_P_CENTRO[0], TV_P_CENTRO[1], 218, D_P2, D_P3, T_VOA);
const CARIMBO_VOA = Sp(CX, CY, D_P3 - 0.03, CH, CARIMBO_TV, -8, { from: T_VOA, to: T_PEGA, mv: (t) => ({ ...vooMv(t), rot: -12 * voo(t) }) });
const CARIMBO_TV2 = Sp(TV_BRACO[0], TV_BRACO[1] - 4, D_P3 - 0.03, 0.75 * 0.86 * RTV_W, CARIMBO_TV, -26, { from: T_PEGA, mv: robSai });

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
        backgroundImage: "repeating-linear-gradient(transparent 0 76px, rgba(60,90,160,.28) 76px 79px)", backgroundPosition: "0 62px" }} />
      <div style={{ position: "absolute", left: 34, top: 14, fontFamily: "Baloo", fontSize: 40, color: "#8a2a1e", letterSpacing: 2 }}>ROMANEIO DO CARRETO</div>
      <div style={{ position: "absolute", left: 34, top: 72, fontSize: 74, ...mao, clipPath: `inset(0 ${(1 - l1) * 100}% 0 0)` }}>1 BACIA DE SALPICÃO · 8 kg</div>
      <div style={{ position: "absolute", left: 34, top: 152, fontSize: 104, ...mao, clipPath: `inset(0 ${(1 - l2) * 100}% 0 0)` }}>motivo: “hmmm”</div>
    </div>
  );
};
const ROMANEIO = naTela(<Romaneio w={940} h={290} de={30.0} ate={32.3} />, 940, 290, 500, 350, 30.0, 32.3);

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
    LIVIA, TIA, DUDU, ROBSON, TIO, TV_VOA,
    ROT_8KG, ROT_70,
    Balao("E o meu salpicão?", sobreCabeca(TIA), TIA.d, T_TIA + 0.03, 18.9, { grito: true, tamanho: 58 }),
    Balao("Hmmm!", sobreCabeca(TIO, { pose: "ademar-saboreia" }), TIO.d, T_HMMM, 23.75, { grito: true, lado: "dir", tamanho: 64 }),
    Balao("Que televisão maravilhosa!", sobreCabeca(ROBSON), ROBSON.d, T_GRITO, 36.6, { grito: true, tamanho: 46 }),
    desce(TESTA_BACIA[0], TESTA_BACIA[1], D_P3 - 0.04, CARIMBO_TIO), CARIMBO_TESTA,
    desce(TV_P_CENTRO[0], TV_P_CENTRO[1], D_P2 - 0.04, CARIMBO_TV), CARIMBO_TV1, CARIMBO_VOA, CARIMBO_TV2,
    ROMANEIO],
  cam };

export const SHOTS_C: Shot[] = [sC];
export const SHOTS = SHOTS_C; // para o confere.ts
