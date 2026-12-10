// «Nesse mundo» 9 · plano A · porta à noite (0 → 10,2). Montador A+B.
// Quadro 0 (capa): de dentro da casa, por cima do ombro da esposa (de costas, grande, fora de foco, embaixo à direita); no
// degrau, o Robson com a sogra no colo (ela abraçada no quadro do palhaço), carimbo «ELOGIOU, LEVOU» já batido nela; o
// balão da esposa no ar. Atrás: o Wesley de pijama acenando, o rapaz do carreto encostado, a Kombi com a TV no teto.
// 2,4 → 3,05: a câmera empurra até o rosto do Robson; 3,12: ele troca de pose e grita (balão de grito, tremor leve).
// 4,8 → 6,45: viagem sem corte, do Robson pela sogra e pelo Wesley até a prancheta do rapaz do carreto: o ROMANEIO (HTML no
// mundo), parado e legível até 9,4; 9,42 («embora»): o carimbo bate no papel (impacto). Presa no romaneio com um clipe, a
// foto da casa nova = portal: 9,5 → 10,2 mergulho na foto (o plano B abre igual a ela).
import React from "react";
import { staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../motor";
import { BG, K } from "../kit";
import { cena, Wc, Pf, Pg, H, FONT, STAMPL, fatias } from "../camadas";
import { F } from "../kit";
import type { Cena, V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_AB, CARIMBO_ROMANEIO } from "./tempos";
import { FACH, FIGS_B, DENTRO_B, janelaG, mergulhoSuave, viagem, ultimo } from "./b-fachada";

// ---------- a cena (fatiada: prof/cen-porta-noite-prof.json) ----------
// p0 40 (céu e casas) · p1 21,73 (caminho, portão, rua) · p2 9,01 (degrau, piso da varanda e o canteiro da esquerda) ·
// p3 6,9 e p4 6 (porta, batente e o piso de dentro). Em z = 0 as fatias coincidem com a pintura.
export const PORTA: Cena = cena("cen-porta-noite", [40, 21.73, 9.01, 6.9, 6.0], 1024, 1536);
export const D_RUA = 21.73, D_DEGRAU = 9.01; // fatias.py ponto nos pés de cada um

// ---------- tempos (voz gravada, words.json) ----------
const T_ES_FIM = 2.82, T_GRITO = 3.12, T_GRITO_FIM = 4.44, T_N = 4.8;
const T_HOLD = 6.45, T_MERG = 9.5;

// ---------- o Robson e a sogra (espelhado: a sogra do lado da viagem; ele olha para ela) ----------
const RX = 640, RY = 1125, RH = 540; // pé no degrau da porta (pintura), altura em px da pintura
// vida própria (giro leve em volta do pé), para o carimbo na sogra acompanhar
const giro = (t: number) => 0.8 * Math.sin(t * 2.3 + 0.4);
const pulo = (t: number) => (t >= T_GRITO && t < T_GRITO + 0.15 ? 1 + 0.05 * (1 - (t - T_GRITO) / 0.15) : 1);
export const ROBSON = Pf(PORTA, "robson-colo-sorri", RX, RY, D_DEGRAU, RH, { flip: true, life: 0, swap: [[T_GRITO, "robson-colo-explica.png"]],
  mv: (t) => ({ rot: giro(t) }) });
// carimbo já batido na sogra (ombro e quadro do palhaço): centro na pintura, preso ao giro e ao pulo do Robson
const CS: [number, number] = [600, 798];
const D_SELO = D_DEGRAU - 0.01, [pxR, pyR] = Wc(PORTA, RX, RY, D_DEGRAU), [pxS, pyS] = Wc(PORTA, CS[0], CS[1], D_SELO);
const segue = (t: number): Mv => {
  const th = (giro(t) * Math.PI) / 180, ox = pxS - pxR, oy = pyS - pyR, k = pulo(t);
  const x = k * (ox * Math.cos(th) - oy * Math.sin(th)), y = k * (ox * Math.sin(th) + oy * Math.cos(th));
  return { dx: ((x - ox) * F) / D_SELO, dy: ((y - oy) * F) / D_SELO, rot: giro(t), s: k };
};
// o Stamp do kit é multiply (some no escuro do quadro do palhaço): aqui um selo já batido, com o papel claro por baixo
const Selo: React.FC<{ w: number; h: number; rot: number }> = ({ w, h, rot }) => {
  const fs = h * 0.36;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1.02, color: "#c81e1e", whiteSpace: "pre", textAlign: "center",
        letterSpacing: fs * 0.03, border: `${fs * 0.11}px solid #c81e1e`, borderRadius: fs * 0.18, padding: `${fs * 0.08}px ${fs * 0.24}px ${fs * 0.02}px`,
        background: "rgba(255,248,236,.86)", boxShadow: "0 3px 8px rgba(0,0,0,.35)", transform: `rotate(${rot}deg)` }}>{"ELOGIOU,\nLEVOU"}</div>
    </div>
  );
};
export const CARIMBO_SOGRA = H((w, h) => <Selo w={w} h={h} rot={-12} />, pxS, pyS, D_SELO, 300 * (D_SELO / 10), 140 * (D_SELO / 10), { mv: segue });

// ---------- o fundo: Wesley, rapaz do carreto, Kombi com a TV no teto ----------
export const WESLEY = Pf(PORTA, "wesley-acena", 410, 1012, D_RUA, 270);
const DX = 255, DY = 1045, DH = 290;
export const DUDU = Pf(PORTA, "dudu-encostado", DX, DY, D_DEGRAU, DH);
export const KOMBI = Pf(PORTA, "kombi-noite", 330, 905, D_RUA, 360, { life: 0, shadow: false, mv: (t) => ({ dy: 1.2 * Math.sin(t * 41) }) });

// ---------- a esposa (nuca e ombro, de costas, na frente, fora de foco) ----------
// posta pela tela do quadro 0 (câmera C0, z 1): pé do recorte em (880, 1970) de tela, 800 px de altura de tela
export const Z0 = 1.0, C0: V2 = [183, 181], D_ES = 4.5; // na frente do batente (p4, 6)
const telaW = (sx: number, sy: number, d: number, c: V2, z: number): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const [exw, eyw] = telaW(880, 1985, D_ES, C0, Z0);
export const ESPOSA = Pg("esposa-ombro", exw, eyw, D_ES, (820 * (D_ES - Z0)) / F, { life: 0.4, shadow: false });

// ---------- o romaneio (prancheta do rapaz do carreto) ----------
// tamanho em mundo e a folha desenhada em 550 × 750 «pontos» (escala = mundo / 5)
export const RW = 110, RHh = 150, D_R = 8.5, PT = RW / 550;
const [rcx, rcy] = Wc(PORTA, 300, 893, D_R);                    // na mão do rapaz (a prancheta dele), um pouco à frente
const ponto = (x: number, y: number): V2 => [rcx + (x - 275) * PT, rcy + (y - 375) * PT];
// a foto: 242 × 290 pontos (a = 0,83, a proporção da pintura em pé que enche o quadro), canto (40, 442): mais alto, a borda
// da foto cobria a cedilha de «PALHAÇO»
const FOTO_A = (FACH.W / FACH.H) * (FACH.h / 1920), FOTO_HW = 290 * PT, FOTO_D = D_R - 0.005;
const FOTO_C = ponto(40 + (290 * FOTO_A) / 2, 442 + 145);
const FOTO_HP = (FOTO_HW * F) / FOTO_D;
export const CAVEAT: Layer = { html: <style>{`@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
export const LINHAS: [string, string][] = [["TV 70″", "ELOGIOU"], ["SOGRA", "ELOGIOU"], ["WESLEY", "ELOGIOU"], ["PALHAÇO", "ELOGIOU"]];
// linhas: quantas linhas estão escritas (fracionário = a linha seguinte se escrevendo da esquerda para a direita)
export const Romaneio: React.FC<{ w: number; h: number; linhas?: number }> = ({ w, h, linhas = LINHAS.length }) => {
  const k = w / 550;
  const tinta = "#1c2f7a";
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 550, height: 750, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {/* a prancha */}
        <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "linear-gradient(160deg, #a8743f, #7d4f24 60%, #6a401c)",
          boxShadow: "0 10px 24px rgba(0,0,0,.55), inset 0 0 0 4px rgba(40,20,5,.35)" }} />
        {/* a folha pautada */}
        <div style={{ position: "absolute", left: 20, top: 52, width: 510, height: 682, background: "#fbf7ea", borderRadius: 4,
          boxShadow: "0 2px 6px rgba(0,0,0,.35)",
          backgroundImage: "linear-gradient(90deg, transparent 58px, rgba(214,60,60,.55) 58px, rgba(214,60,60,.55) 61px, transparent 61px), repeating-linear-gradient(180deg, transparent 0 59px, rgba(70,120,200,.38) 59px 61px)",
          backgroundPosition: "0 0, 0 118px" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", fontFamily: "Baloo", fontWeight: 800, fontSize: 47, color: "#20232b", letterSpacing: -0.5 }}>ROMANEIO DO CARRETO</div>
          <div style={{ position: "absolute", left: 70, right: 14, top: 104, display: "flex", fontFamily: "Baloo", fontWeight: 800, fontSize: 34, color: "#6b6b6b", letterSpacing: 2 }}>
            <span style={{ width: 210 }}>ITEM</span><span>MOTIVO</span>
          </div>
          {LINHAS.map(([item, motivo], i) => (
            <div key={i} style={{ position: "absolute", left: 14, right: 10, top: 132 + i * 60, height: 60, display: "flex", alignItems: "flex-end",
              fontFamily: "Caveat", fontWeight: 700, fontSize: 58, lineHeight: 1, color: tinta, transform: `rotate(${[-0.8, 0.5, -0.3, 0.7][i]}deg)`,
              clipPath: `inset(0 ${(1 - Math.max(0, Math.min(1, linhas - i))) * 100}% 0 0)` }}>
              <span style={{ width: 56, textAlign: "center" }}>1</span><span style={{ width: 210 }}>{item}</span><span>{motivo}</span>
            </div>
          ))}
        </div>
        {/* o clipe de metal da prancheta */}
        <div style={{ position: "absolute", left: 175, top: 18, width: 200, height: 58, borderRadius: 12,
          background: "linear-gradient(180deg, #f2f2f2, #9a9a9a 55%, #cfcfcf)", boxShadow: "0 4px 8px rgba(0,0,0,.45)" }} />
      </div>
    </div>
  );
};
// clipe de papel na borda branca de cima da foto (fora do retângulo da foto: no fim do mergulho ele sai do quadro)
const Clipe: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 40 90" style={{ display: "block" }}>
    <path d="M12 86 V20 a8 8 0 0 1 16 0 V74 a5 5 0 0 1 -10 0 V28" fill="none" stroke="#c9ccd2" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M12 86 V20 a8 8 0 0 1 16 0 V74 a5 5 0 0 1 -10 0 V28" fill="none" stroke="#6d7179" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
// clipe pequeno (12 × 27 pontos) só na borda branca, y 411–438: abaixo das letras da 4ª linha (o grande cobria o «1» ou o
// «PALHAÇO») e inteiro acima do retângulo da foto (442): no 305 a foto enche o quadro e o clipe já saiu, como no 306.
// (o svg é display: block: em linha ele assentava na linha de base de um texto de 16 px e descia ≈ 30 pontos, para dentro da foto)
const CLIPE_C = ponto(214, 425), CLIPE_W = 40 * 0.3 * PT, CLIPE_H = 90 * 0.3 * PT;
const CARIMBO_PAPEL_C = ponto(392, 528);

// ---------- câmera ----------
// rosto do Robson (pose do grito), em mundo
const CR: V2 = [270, -134], ZR = 3.3;
// viagem Robson → romaneio: abre no meio e fecha no romaneio
const RECUO = 1.6; // quanto a viagem Robson → romaneio abre no meio (z)
// segurando o romaneio: folha a ≈ 1060 px de altura, centro em (500, 700) de tela
const ZH = D_R - (RHh * F) / 1060;
const HOLD: V2 = [rcx + (40 * (D_R - ZH)) / F, rcy + (260 * (D_R - ZH)) / F];
const DE: V2 = [HOLD[0] - 3, HOLD[1] + 4], ZDE = ZH + 0.05;
// v2 (vídeo v1 + crítico): sem tranco em 2,73 (o empurrão ao Robson saía na velocidade máxima de um quadro parado: agora
// entra-e-sai e pousa no grito); de Robson ao romaneio uma viagem só que abre no meio (a vovó passa menor e nítida, antes
// passava grande e borrada a caminho do Wesley); o mergulho sai devagar (a borda da foto some em vários quadros)
const CR_FIM: V2 = [CR[0] - 12, CR[1] + 6];
export const camA: Key[] = [
  K(0, C0, Z0),
  K(2.8, [C0[0] + 14, C0[1] - 12], Z0 + 0.3, 0, "io"),          // deriva enquanto ela pergunta (o balão dela fica no lugar)
  K(3.12, CR, ZR - 0.1, 0, "io"),                                  // empurra até o rosto do Robson e pousa no grito
  K(3.2, [CR[0] + 7, CR[1] - 5], ZR - 0.05, 0.9, "o"),             // tremor leve no grito
  K(3.33, [CR[0] - 6, CR[1] + 4], ZR, -0.8, "io"),
  K(3.47, [CR[0] + 3, CR[1] - 1], ZR + 0.02, 0.4, "io"),
  K(3.62, CR, ZR + 0.04, 0, "io"),
  K(T_N - 0.05, CR_FIM, ZR + 0.2, 0, "io"),                        // segura no Robson até o narrador entrar
  ...viagem(T_N - 0.05, T_HOLD, [CR_FIM[0], CR_FIM[1], ZR + 0.2], [HOLD[0], HOLD[1], ZH], RECUO, 0.3).slice(1), // pousa no romaneio
  K(T_MERG, DE, ZDE, 0, "io"),                                     // segura (deriva lenta) até o carimbo
  ...mergulhoSuave(T_MERG, ultimo(T_AB), DE, ZDE, FOTO_C, FOTO_D, FOTO_HP).slice(1),
];
// foco: no Robson (degrau); na viagem assenta no romaneio (a rua e o Wesley ficam desfocados ao fundo)
const W_FOCO: [number, number][] = [[0, D_DEGRAU], [5.2, D_DEGRAU], [T_HOLD, D_R]]; // v2: a varanda fica nítida na viagem
export const foco = (t: number) => {
  for (let i = 1; i < W_FOCO.length; i++) if (t < W_FOCO[i][0]) {
    const [a, fa] = W_FOCO[i - 1], [b, fb] = W_FOCO[i], p = (t - a) / (b - a);
    return fa + (fb - fa) * p * p * (3 - 2 * p);
  }
  return D_R;
};

const sA: Shot = { a: 0, b: T_AB, hits: [CARIMBO_ROMANEIO], focus: foco,
  atmos: { poeira: 12, seed: 9 },
  layers: [FONT, CAVEAT, ...fatias(PORTA),
    KOMBI, DUDU, WESLEY, ROBSON, CARIMBO_SOGRA,
    H((w, h) => <Romaneio w={w} h={h} />, rcx, rcy, D_R, RW, RHh),
    janelaG(FACH, FIGS_B, FOTO_C[0], FOTO_C[1], FOTO_D, FOTO_HP, FOTO_A, { moldura: "foto", dentro: DENTRO_B }),
    H((w, h) => <Clipe w={w} h={h} />, CLIPE_C[0], CLIPE_C[1], FOTO_D - 0.002, CLIPE_W, CLIPE_H),
    STAMPL("ELOGIOU,\nLEVOU", CARIMBO_PAPEL_C[0], CARIMBO_PAPEL_C[1], D_R - 0.01, 47, CARIMBO_ROMANEIO, -10),
    ESPOSA,
    Balao("Robson. Por que a minha mãe tá no teu colo?", sobreCabeca(ESPOSA, { folga: 10 }), D_ES, -0.2, T_ES_FIM + 0.04, { lado: "dir", tamanho: 50 }),
    Balao("Eu só elogiei a televisão!", sobreCabeca(ROBSON, { pose: "robson-colo-explica" }), ROBSON.d, T_GRITO, T_GRITO_FIM + 0.15, { grito: true, lado: "dir", tamanho: 44 })],
  cam: camA };

export const SHOTS_A: Shot[] = [sA];
export const SHOTS = SHOTS_A; // para o conferidor de bordas
