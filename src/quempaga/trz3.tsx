import { t, fim, SEC } from "./trz-base";
// Capítulo 3 de «O 13º e o governo» (QP1812 v4, 18/12): 24,952 → 37,698 (p3, a fala do motoboy, + p4). Um plano contínuo na
// rua do bairro (cen-rua-bairro, quente), num trecho da calçada com a quitanda de B (a banca sob o toldo listrado).
// · Entra no quadro 0 da rua em z = 0, sem gente nos primeiros 0,3 s (o capítulo 2 sai pelo pacote aberto que mostra isso).
// · p3 (voz do motoboy): E entra pela esquerda lendo o papel (q-e-holerite); o balão branco «ISSO É / IMPOSTO / DE RICO!»
//   pula em «isso»; em «imposto» E faz o gesto da objeção (e-grita); em «meu!» a câmera dá um soquinho nele.
// · «Governo»: o cartão grande «GOVERNO / NÃO TEM / DINHEIRO» pula; em «tudo» ele se rasga ao meio e mostra «TUDO SAI /
//   DE ALGUÉM». Depois de «alguém.» a câmera chicoteia (com borrão) para a quitanda.
// · «Imposto em cima de quem investe»: B (b-conta, o dono, crachá «DONO DA LOJA») e F (o governo em pessoa, f-pega, crachá
//   «GOVERNO»; a nota verde da mão dele fica coberta por notas de real por código) — as notas saem do bolso de B, uma a uma,
//   e vão parar na mão de F. Em «vira» F sai pela direita com o dinheiro.
// · A cadeia, um objeto por palavra: «loja» a porta de enrolar desce e a placa «ABERTO» vira «FECHADO»; «vaga» a caneta
//   vermelha risca o papel «VAGA» colado na coluna; «aumento» o cartão «AUMENTO» cai no chão.
// · «Quem paga no fim»: a câmera chicoteia de volta para E; uma seta vermelha corre até o bolso dele e a carteira pula para
//   fora, aberta. O carimbo «QUEM PAGA: / VOCÊ» bate no fim de «é», preso à tela; impacto de anime em «você.»; o carimbo fica
//   parado na pausa e a câmera mergulha na janelinha da carteira, que mostra o guichê (cen-reparticao-guiche, z = 0, sem
//   gente) e enche o quadro no instante 37,698 (= quadro 0 do capítulo 4).
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulho } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, H } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz, Hw, Doc } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração)
// =====================================================================================================================
const A3 = SEC.p3.start, B3 = SEC.p4.end;
const T_ISSO = t("p3", "isso"), T_IMP3 = t("p3", "imposto"), T_MEU3 = t("p3", "meu!");
const T_GOV = t("p4", "Governo"), T_MEU4 = t("p4", "meu"), F_AMIGO = fim("p4", "amigo:"), T_TUDO = t("p4", "tudo"), F_ALG = fim("p4", "alguém.");
const T_SAI = t("p4", "sai"), T_ALG = t("p4", "alguém.");
const T_IMP4 = t("p4", "Imposto"), F_IMP4 = fim("p4", "Imposto"), T_INV = t("p4", "investe"), T_VIRA = t("p4", "vira");
const T_LOJA = t("p4", "loja"), T_ABERTA = t("p4", "aberta,"), F_ABERTA = fim("p4", "aberta,"), T_VAGA = t("p4", "vaga"), T_AUM = t("p4", "aumento.");
const T_QUEM = t("p4", "Quem", 2), T_FIM = t("p4", "fim"), F_E = fim("p4", "é", 2), T_VOCE = t("p4", "você.");
void T_MEU4; void F_AMIGO; void T_ABERTA;
const T_BANG = F_ABERTA - 0.01;   // a porta de enrolar desce durante «loja aberta» e bate no chão na pausa (o som da porta)

const T_E_ENTRA = A3 + 0.32;                 // ninguém antes disso
const T_BALAO = T_ISSO, T_BALAO_SAI = T_GOV - 0.08;
const T_CARD = T_GOV + 0.01, T_RASGA = T_TUDO, T_CARD_SAI = F_ALG + 0.02;
const T_W0 = F_ALG + 0.01, T_W1 = T_W0 + 0.3, T_WC = (T_W0 + T_W1) / 2;   // chicote rua → quitanda
const T_F_ENTRA = T_IMP4 + 0.06, T_F_SAI = T_VIRA - 0.02;
const NOTAS = [F_IMP4 - 0.02, F_IMP4 + 0.24, F_IMP4 + 0.5, F_IMP4 + 0.76];   // cada nota sai do bolso de B
const VOO = 0.36;
const T_V0 = T_QUEM - 0.02, T_V1 = T_V0 + 0.3, T_VC = (T_V0 + T_V1) / 2;  // chicote quitanda → E
const T_SETA = T_V1 - 0.02, T_CART = T_FIM + 0.02;
const T_BATE = F_E;                          // o carimbo bate no fim de «é»; o impacto, no começo de «você.»
// o mergulho fica ancorado no fim do capítulo (≈ 0,45 s, como os capítulos da v2)
const T_MERG = B3 - 0.45;
const T_FIMM = (Math.ceil(B3 * 30 - 1e-6) - 1) / 30;   // o último quadro do capítulo: a janela enche o quadro nele

// =====================================================================================================================
// cenas e utilitários (de dec4.tsx / dec3.tsx)
// =====================================================================================================================
const REA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const GUI = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // quadro 0 do capítulo 4
const BD = BORDAS as Record<string, number[]>;
const lims = (c: Cena, z: number) => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    const dist = d - z;
    if (dist < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`${c.nome}-p${i}`] ?? [1, 1, 1, 1], hh = (c.h * d) / 2, ww = (c.h * (c.W / c.H) * d) / 2, m = 8 * dist;
    if (b[0] > 0.02) y0 = Math.max(y0, (FRAME.H2 * dist + m - hh) / F);
    if (b[2] > 0.02) y1 = Math.min(y1, (hh - FRAME.H2 * dist - m) / F);
    if (b[3] > 0.02) x0 = Math.max(x0, (FRAME.W2 * dist + m - ww) / F);
    if (b[1] > 0.02) x1 = Math.min(x1, (ww - FRAME.W2 * dist - m) / F);
  });
  return { x0, x1, y0, y1 };
};
const cabe = (c: Cena, [x, y]: V2, z: number): V2 => { const L = lims(c, z); return [Math.max(L.x0, Math.min(L.x1, x)), Math.max(L.y0, Math.min(L.y1, y))]; };
type C3 = [number, number, number];
const camC = (c: Cena, p: V2, d: number, z: number, fx: number, fy: number): C3 => [...cabe(c, mira(p, d, z, fx, fy), z), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
const zoom = (C: C3, dz: number, px: number, py: number): C3 => [C[0] + ((px - FRAME.W2) * dz) / F, C[1] + ((py - FRAME.H2) * dz) / F, C[2] + dz];
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, (x0 + w / 2) / (2 * FRAME.W2), (y0 + h / 2) / (2 * FRAME.H2)), d, w, h, C[2], extra);
const naTelaP = (p: V2, d: number, c: Key): V2 => { const s = F / (d - c[3]); return [FRAME.W2 + (p[0] - c[1]) * s, FRAME.H2 + (p[1] - c[2]) * s]; };

// ---------- chicote: fonte + filtro de borrão horizontal (dec4) ----------
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao }) => {
  const NOW = useNow(), b = Math.max(0, borrao(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${b.toFixed(1)} ${(b * 0.05).toFixed(2)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const fonteL = (id: string, keys: Key[], borrao: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={borrao} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// ---------- gente (dec4): a cabeça fica no ponto px da pintura, o pé em py; ph px de pintura; a troca de pose mantém a cabeça ----------
const CAB: Record<string, [number, number]> = { "e-comemora": [0.52, 0.15] };
const cabeca = (src: string): [number, number] => CAB[src] ?? DIM[src].head ?? [0.5, 0.2];
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { anda?: (tt: number) => number; pula?: (tt: number) => number; gira?: (tt: number) => number; quieto?: boolean };
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { anda, pula, gira, quieto, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28, v = quieto ? 0 : 1;
  const cab = (src: string) => -(cabeca(src)[0] - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(poses, tt)) + (anda ? pw(c, anda(tt), d) : 0), dy: -(pula ? pw(c, pula(tt), d) : 0),
      rot: v * 1.1 * Math.sin(tt * 2.6 + k) + (gira ? gira(tt) : 0), s: 1 + v * 0.012 * Math.sin(tt * 5.2 + k) })),
    ...resto,
  };
};
// ponto (fx, fy) da imagem src de quem está em gente(c, …, [px, py, ph], d), em mundo (sem andar)
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = cabeca(src)[0], w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const rosto = (c: Cena, src: string, P: P3, d: number): V2 => naImg(c, src, P, d, cabeca(src)[0], cabeca(src)[1]);
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);
const pulinho = (t0: number, alto: number, dur = 0.32) => (tt: number) => (tt > t0 && tt < t0 + dur ? alto * Math.sin(Math.PI * (tt - t0) / dur) : 0);

// ---------- papel por código (dec3 / dec4) ----------
const TINTA = "#1c1a17", VERDE = "#14823a", VERM = "#c81e1e", CINZA = "#56625b";
const pulo = (NOW: number, t0: number) => { const a = NOW - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.5)", color: TINTA };
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; fundo?: string }> = ({ txt, t0, fs, cor, rot = -8, fundo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.14}px ${fs * 0.26}px ${fs * 0.02}px`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.96, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,0)" }}>{txt}</div>
  );
};
const Carimbo: React.FC<{ bate: number; larg: number; cor: string }> = ({ bate, larg, cor }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.4) / 0.4), 2) : 0;
  const sobe = u > 0.1 ? outC((u - 0.1) / 0.35) : 0;
  const y = -1100 * desce - 1300 * sobe, o = u < -0.4 ? 0 : u > 0.4 ? 1 - clamp((u - 0.4) / 0.12) : 1;
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: cor, border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
// risco da caneta vermelha de quem narra (de x0 a x1 em y, traçado de t0 a t0 + dur, a caneta na ponta) (dec4)
const Risco: React.FC<{ x0: number; x1: number; y: number; t0: number; dur?: number; esp?: number; k?: number }> = ({ x0, x1, y, t0, dur = 0.3, esp = 12, k = 1 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.3);
  if (NOW < t0) return null;
  const px = x0 + (x1 - x0) * outC(p), py = y - 6 * k * Math.sin(Math.PI * p);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x0} ${y + 4 * k} Q ${(x0 + px) / 2} ${y - 8 * k} ${px} ${py}`} fill="none" stroke="#d11a1a" strokeWidth={esp} strokeLinecap="round" />
      {sai < 1 ? <g transform={`translate(${px + 60 * k * sai} ${py - 160 * k * sai}) rotate(30) scale(${1.5 * k})`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// camada presa à tela (dec3): path dá o centro (x, y) e a altura h em px do quadro
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });
const saiCima = (d: number, t0: number, sai: number) => mvW(d, (tt) => {
  const q = Math.pow(lin(tt, sai, sai + 0.3), 2);
  return { dx: q * 500, dy: -q * 1500, rot: q * 14, o: tt < t0 ? 0 : 1 - lin(tt, sai + 0.2, sai + 0.3) };
});

// =====================================================================================================================
// gente na calçada (os três pisam na fatia p3, d = 10,63: fatias.py ponto)
// =====================================================================================================================
const D_P = 10.6;
const P_E: P3 = [300, 1048, 520], P_B: P3 = [640, 1005, 500], P_F: P3 = [800, 1012, 515];
const T_E_PULA = T_VOCE;
const E_POSES: Pose = [[0, "q-e-holerite"], [T_IMP3, "e-grita"], [T_GOV + 0.9, "q-e-holerite"], [T_VOCE, "e-grita"]];
const eAnda = (tt: number) => -430 * (1 - outC(lin(tt, T_E_ENTRA, T_E_ENTRA + 0.5)));
const ePula = (tt: number) => passo(T_E_ENTRA, T_E_ENTRA + 0.5)(tt) + pulinho(T_MEU3, 26)(tt) + pulinho(T_ALG, 22)(tt) + pulinho(T_E_PULA, 40, 0.36)(tt);
const eE0 = gente(REA, E_POSES, P_E, D_P, { from: T_E_ENTRA, anda: eAnda, pula: ePula });
// na cadeia E ficaria cortado na beirada esquerda: some no chicote para a quitanda e volta no chicote de volta (borrão)
const eE: Layer[] = [{ ...eE0, to: T_WC }, { ...eE0, from: T_VC - 0.04 }];
const B_POSES: Pose = [[0, "b-conta"], [T_BANG, "b-grita"], [T_AUM, "b-celular"]];
const T_B_SAI = T_AUM + 0.12;   // depois de «aumento» o dono vai embora pela direita (no plano final ele ficaria cortado na beirada)
const bPula = (tt: number) => pulinho(T_BANG, 30)(tt) + pulinho(T_AUM + 0.05, 24)(tt) + passo(T_B_SAI, T_B_SAI + 0.55)(tt);
const bAnda = (tt: number) => 560 * Math.pow(lin(tt, T_B_SAI, T_B_SAI + 0.55), 1.3);
const bB = gente(REA, B_POSES, P_B, D_P, { from: T_W0, to: T_VC, pula: bPula, anda: bAnda });
const F_POSE = "f-pega";
const fAnda = (tt: number) => 420 * (1 - outC(lin(tt, T_F_ENTRA, T_F_ENTRA + 0.45))) + 520 * Math.pow(lin(tt, T_F_SAI, T_F_SAI + 0.55), 1.3);
const fPula = (tt: number) => passo(T_F_ENTRA, T_F_ENTRA + 0.45)(tt) + passo(T_F_SAI, T_F_SAI + 0.55)(tt);
const fF = gente(REA, [[0, F_POSE]], P_F, D_P, { from: T_F_ENTRA, to: T_F_SAI + 0.6, anda: fAnda, pula: fPula, quieto: true });
const R_E = rosto(REA, "q-e-holerite", P_E, D_P), R_B = rosto(REA, "b-conta", P_B, D_P), R_F = rosto(REA, F_POSE, P_F, D_P);
const E_BOLSO = naImg(REA, "q-e-holerite", P_E, D_P, 0.6, 0.56);
const B_BOLSO = naImg(REA, "b-conta", P_B, D_P, 0.33, 0.56);
const F_MAO = naImg(REA, F_POSE, P_F, D_P, 0.15, 0.455);

// =====================================================================================================================
// câmeras
// =====================================================================================================================
const C_E1: C3 = camC(REA, R_E, D_P, 1.6, 0.42, 0.36);      // E fala; o balão à direita
const C_E1b: C3 = zoom(C_E1, 0.3, 455, 690);                 // «meu!»: soquinho no rosto
const C_E2: C3 = camC(REA, R_E, D_P, 1.4, 0.37, 0.5);      // «Governo»: o cartão em cima, E embaixo à esquerda
const C_E2b: C3 = zoom(C_E2, 0.22, 560, 520);                // «tudo sai de alguém»
const C_B: C3 = camC(REA, R_B, D_P, 1.7, 0.4, 0.33);       // B e F; a quitanda atrás
const C_S: C3 = camC(REA, Wc(REA, 442, 735, 30.55), 30.55, 2.4, 0.4, 0.48);   // a cadeia: a porta da banca e B
const C_E3: C3 = camC(REA, R_E, D_P, 1.8, 0.34, 0.45);       // «Quem paga no fim é você»

// =====================================================================================================================
// E · o balão e o cartão do governo
// =====================================================================================================================
const BA = { dw: 520, dh: 400 };
const Balao: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_BALAO), sai = outC(lin(NOW, T_BALAO_SAI, T_BALAO_SAI + 0.12));
  const meu = NOW >= T_MEU3 ? 1 + 0.1 * Math.exp(-(NOW - T_MEU3) / 0.12) * Math.abs(Math.cos((NOW - T_MEU3) * 18)) : 1;
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${k * (1 - sai) * meu})`, transformOrigin: "12% 96%", opacity: 1 - sai }}>
      <svg width={BA.dw} height={BA.dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 40 300 L 6 392 L 130 312 Z" fill="#fff" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{ ...BALOO, position: "absolute", left: 0, top: 0, width: BA.dw, height: 320, boxSizing: "border-box", background: "#fff", border: `8px solid ${TINTA}`,
        borderRadius: 150, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA, boxShadow: "0 14px 30px rgba(0,0,0,.35)" }}>
        <div style={{ fontSize: 70, lineHeight: 0.98, paddingTop: 12, whiteSpace: "nowrap" }}>ISSO É</div>
        <div style={{ fontSize: 92, lineHeight: 0.98, whiteSpace: "nowrap", color: VERM }}>IMPOSTO</div>
        <div style={{ fontSize: 70, lineHeight: 0.98, whiteSpace: "nowrap" }}>DE RICO!</div>
      </div>
      <svg width={BA.dw} height={BA.dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 46 296 L 14 380 L 124 306" fill="#fff" stroke="none" />
      </svg>
    </div>
  );
};
// o balão sai da boca de E (na profundidade dele, logo à frente), à direita da cabeça
const BA_P: V2 = ponto(C_E1, D_P - 0.05, 0.62, 0.25);
const BALAO = Hz(<Balao />, BA_P, D_P - 0.05, BA.dw, BA.dh, C_E1[2], { from: T_BALAO - 0.02, to: T_BALAO_SAI + 0.15 });

// o cartão grande: «GOVERNO / NÃO TEM / DINHEIRO» que se rasga e mostra «TUDO SAI / DE ALGUÉM»
const CG = { dw: 800, dh: 500 };
const RASGO = "0,0 52,0 47,12 55,24 46,37 54,50 45,63 53,76 46,89 52,100 0,100";   // meia esquerda (%), borda dentada
const RASGO_D = "100,0 52,0 47,12 55,24 46,37 54,50 45,63 53,76 46,89 52,100 100,100";
const CartaoGov: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_CARD), r = lin(NOW, T_RASGA, T_RASGA + 0.4), q = r * r, baixo = pulo(NOW, T_RASGA + 0.04);
  const sai = Math.pow(lin(NOW, T_CARD_SAI, T_CARD_SAI + 0.25), 2);
  if (k <= 0) return null;
  const frente = (
    <div style={{ ...CARTAO, position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: 132, lineHeight: 0.95, paddingTop: 14, whiteSpace: "nowrap", color: "#3d4a57" }}>GOVERNO</div>
      <div style={{ fontSize: 104, lineHeight: 0.95, whiteSpace: "nowrap" }}>NÃO TEM</div>
      <div style={{ fontSize: 132, lineHeight: 0.95, whiteSpace: "nowrap", color: VERDE }}>DINHEIRO</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-sai * 900}px, ${-sai * 300}px) rotate(${-sai * 14}deg) scale(${k})`, opacity: 1 - lin(NOW, T_CARD_SAI + 0.15, T_CARD_SAI + 0.25) }}>
      {baixo > 0 ? <div style={{ ...CARTAO, position: "absolute", inset: 0, transform: `scale(${baixo})`, background: "linear-gradient(#fff5d6, #ffe7a3)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 140, lineHeight: 0.95, paddingTop: 16, whiteSpace: "nowrap" }}>TUDO SAI</div>
        <div style={{ fontSize: 124, lineHeight: 0.95, whiteSpace: "nowrap", color: VERM, transform: `scale(${1 + 0.14 * (NOW >= T_SAI ? Math.exp(-(NOW - T_SAI) / 0.25) * Math.abs(Math.cos((NOW - T_SAI) * 9)) : 0)})` }}>DE ALGUÉM</div>
      </div> : null}
      {r < 1 ? <>
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${RASGO.split(" ").map((p) => p.split(",").map((v) => v + "%").join(" ")).join(", ")})`,
          transform: `translate(${-q * 700}px, ${q * 500}px) rotate(${-q * 38}deg)`, transformOrigin: "0% 100%" }}>{frente}</div>
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${RASGO_D.split(" ").map((p) => p.split(",").map((v) => v + "%").join(" ")).join(", ")})`,
          transform: `translate(${q * 700}px, ${q * 520}px) rotate(${q * 34}deg)`, transformOrigin: "100% 100%" }}>{frente}</div>
      </> : null}
    </div>
  );
};
const D_CG = 5.6;
const CARD = tela(<CartaoGov />, C_E2, D_CG, 150, 200, CG.dw, CG.dh, { from: T_CARD - 0.02, to: T_CARD_SAI + 0.3 });

// =====================================================================================================================
// B e F · crachás, as notas do bolso de B para a mão de F
// =====================================================================================================================
const Cracha: React.FC<{ txt: string; t0: number; t1: number; cor: string; lado: 1 | -1 }> = ({ txt, t0, t1, cor, lado }) => {
  const NOW = useNow(), e = pulo(NOW, t0), sai = outC(lin(NOW, t1, t1 + 0.18));
  if (e <= 0 || sai >= 1) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${e * (1 - sai)}) rotate(${lado * 3}deg)`, opacity: 1 - sai }}>
      <div style={{ position: "absolute", top: "50%", marginTop: -30, [lado > 0 ? "left" : "right"]: -44, width: 0, height: 0, borderTop: "30px solid transparent",
        borderBottom: "30px solid transparent", [lado > 0 ? "borderRight" : "borderLeft"]: `46px solid ${TINTA}` } as React.CSSProperties} />
      <div style={{ ...CARTAO, position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: cor }} />
        <div style={{ fontSize: 66, lineHeight: 1, whiteSpace: "nowrap", paddingTop: 10, paddingLeft: 18 }}>{txt}</div>
      </div>
    </div>
  );
};
const T_TAG_B = T_W1 - 0.04, T_TAG_F = T_F_ENTRA + 0.42;
const TAG_B = Hz(<Cracha txt="DONO DA LOJA" t0={T_TAG_B} t1={T_VIRA} cor="#2b5f8a" lado={-1} />, ponto(C_B, D_P - 0.08, 0.36, 0.15), D_P - 0.08, 520, 120, C_B[2],
  { from: T_TAG_B - 0.02, to: T_VIRA + 0.25 });
const TAG_F = Hz(<Cracha txt="GOVERNO" t0={T_TAG_F} t1={T_F_SAI - 0.1} cor="#62666c" lado={-1} />, ponto(C_B, D_P - 0.08, 0.72, 0.225), D_P - 0.08, 380, 120, C_B[2],
  { from: T_TAG_F - 0.02, to: T_F_SAI + 0.15 });

// uma nota de real por código (laranja, «R$ 20»)
const Nota: React.FC<{ w: number; rot?: number }> = ({ w, rot = 0 }) => (
  <div style={{ width: w, height: w * 0.48, transform: `rotate(${rot}deg)`, background: "linear-gradient(135deg, #f6b35a, #e98a2c 55%, #f4a64a)", border: `${w * 0.035}px solid #6a3a0c`,
    borderRadius: w * 0.05, boxShadow: "0 4px 10px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${w * 0.06}px`, boxSizing: "border-box" }}>
    <div style={{ width: w * 0.26, height: w * 0.26, borderRadius: "50%", background: "rgba(255,240,210,.65)", border: `${w * 0.02}px solid #8a4a10` }} />
    <div style={{ ...BALOO, fontSize: w * 0.2, lineHeight: 1, color: "#5a2a06", paddingTop: w * 0.04, whiteSpace: "nowrap" }}>R$ 20</div>
  </div>
);
// as notas que voam: uma camada só, do bolso de B até a mão de F (as duas pontas na mesma profundidade)
const D_N = D_P - 0.06;
const NA: V2 = [(B_BOLSO[0] * (D_N)) / D_P, (B_BOLSO[1] * D_N) / D_P], NB: V2 = [(F_MAO[0] * D_N) / D_P, (F_MAO[1] * D_N) / D_P];
const N_W = 150;   // largura da nota em px de projeto (= px de tela com a câmera em C_B)
const sB = F / (D_N - C_B[2]);                     // px de tela por unidade de mundo em C_B
const NBOX = { w: Math.abs(NB[0] - NA[0]) * sB + 400, h: Math.abs(NB[1] - NA[1]) * sB + 500 };
const Voo: React.FC = () => {
  const NOW = useNow();
  const ax = 200, ay = NBOX.h - 160 - Math.max(0, (NB[1] - NA[1]) * sB), bx = ax + (NB[0] - NA[0]) * sB, by = ay + (NB[1] - NA[1]) * sB;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {NOTAS.map((t0, i) => {
        const u = lin(NOW, t0, t0 + VOO);
        if (u <= 0 || u >= 1) return null;
        const e = outC(u), x = ax + (bx - ax) * e, y = ay + (by - ay) * e - 220 * Math.sin(Math.PI * u);
        return <div key={i} style={{ position: "absolute", left: x - N_W / 2, top: y - N_W * 0.24, transform: `rotate(${(1 - u) * -40 + u * 15 + i * 6}deg) scale(${0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, u * 1.4))})` }}>
          <Nota w={N_W} /></div>;
      })}
    </div>
  );
};
const N_C: V2 = [(NA[0] + NB[0]) / 2, (NA[1] + NB[1]) / 2 - 0];
const VOO_L: Layer = (() => {
  const L = Hz(<Voo />, [0, 0], D_N, NBOX.w, NBOX.h, C_B[2], { from: NOTAS[0], to: NOTAS[3] + VOO + 0.02 });
  // a caixa: o ponto (200, h − 160 − …) dela é o bolso de B
  const sx = (NBOX.w / 2 - 200) / sB, sy = (NBOX.h / 2 - (NBOX.h - 160 - Math.max(0, (NB[1] - NA[1]) * sB))) / sB;
  const c: V2 = [NA[0] + sx, NA[1] + sy];
  return { ...L, x: (c[0] * F) / D_N, y: (c[1] * F) / D_N };
})();
void N_C;
// o maço na mão de F (cobre a nota verde do recorte): cresce a cada nota que chega; anda com F
const Maco: React.FC = () => {
  const NOW = useNow(), n = 1 + NOTAS.filter((t0) => NOW >= t0 + VOO).length;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 10 + i * 4, top: 40 + i * -7, transform: i === n - 1 && i > 0 ? `scale(${pulo(NOW, NOTAS[i - 1] + VOO) || 1})` : undefined }}>
          <Nota w={170} rot={-68 + i * 9} /></div>
      ))}
    </div>
  );
};
const D_M = D_P - 0.02;
const MACO: Layer = { ...Hz(<Maco />, [(F_MAO[0] * D_M) / D_P, (F_MAO[1] * D_M) / D_P], D_M, 190, 220, C_B[2]), from: T_F_ENTRA, to: T_F_SAI + 0.6,
  mv: mvW(D_M, (tt) => ({ dx: pw(REA, fAnda(tt), D_P) * (D_M / D_P), dy: -pw(REA, fPula(tt), D_P) * (D_M / D_P) })) };

// =====================================================================================================================
// a quitanda: porta de enrolar + placa ABERTO/FECHADO + cartão AUMENTO (na profundidade da banca, p1) e o papel VAGA (na
// coluna amarela do bar, p2)
// =====================================================================================================================
// o papel VAGA (colado no poste da esquerda da banca) e o cartão AUMENTO (colado na banca, à direita), em px da pintura
const VG = { cx: 374, cy: 752, w: 116, h: 78 }, AU = { cx: 500, cy: 790, w: 150, h: 56 };
const Vaga: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO }}>
    <div style={{ position: "absolute", inset: 0, background: "#fbf8ee", border: "3px solid #1c1a17", borderRadius: 4, transform: "rotate(-3deg)", boxShadow: "0 4px 8px rgba(0,0,0,.35)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: 14, lineHeight: 1, color: CINZA, paddingTop: 4, whiteSpace: "nowrap" }}>PRECISA-SE</div>
      <div style={{ fontSize: 46, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>VAGA</div>
      <div style={{ position: "absolute", left: 6, top: -5, width: 24, height: 9, background: "rgba(230,220,170,.85)", transform: "rotate(-20deg)" }} />
      <div style={{ position: "absolute", right: 6, top: -5, width: 24, height: 9, background: "rgba(230,220,170,.85)", transform: "rotate(18deg)" }} />
    </div>
    <Risco x0={8} x1={108} y={51} t0={T_VAGA} dur={0.24} esp={6} k={0.35} />
  </div>
);
const D_L = 30.55;
const LJ = { x0: 300, y0: 560, w: 330, h: 320 };   // caixa em px da pintura
const PORTA = { x0: 323, x1: 561, y0: 603, y1: 851 };
const Loja: React.FC = () => {
  const NOW = useNow(), desce = Math.pow(lin(NOW, T_LOJA, T_BANG), 1.5), quica = NOW > T_BANG && NOW < T_BANG + 0.2 ? -4 * Math.sin((NOW - T_BANG) * 31) : 0;
  const vira = lin(NOW, T_BANG, T_BANG + 0.18), fechado = vira >= 0.5, sx = Math.abs(Math.cos(Math.PI * vira));
  const cai = lin(NOW, T_AUM, T_AUM + 0.4), q = cai * cai;
  const X = (x: number) => x - LJ.x0, Y = (y: number) => y - LJ.y0;
  const alt = (PORTA.y1 - PORTA.y0) * desce + quica;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO }}>
      {/* a caixa da porta de enrolar, sob o toldo */}
      <div style={{ position: "absolute", left: X(PORTA.x0) - 4, top: Y(PORTA.y0) - 12, width: PORTA.x1 - PORTA.x0 + 8, height: 16, background: "linear-gradient(#9aa0a6, #5d6268)", border: "2px solid #2a2c2e", borderRadius: 3 }} />
      {alt > 1 ? <div style={{ position: "absolute", left: X(PORTA.x0), top: Y(PORTA.y0) + 3, width: PORTA.x1 - PORTA.x0, height: alt, overflow: "hidden",
        background: "repeating-linear-gradient(#b9bec3 0px, #9ea4aa 6px, #7f858b 9px, #c4c9ce 10px)", border: "2px solid #3a3d40", boxShadow: "0 6px 12px rgba(0,0,0,.35)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 9, background: "#4d5257" }} />
      </div> : null}
      {/* a placa pendurada no meio da porta */}
      <svg width={LJ.w} height={LJ.h} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={X(410)} y1={Y(606)} x2={X(416)} y2={Y(640)} stroke="#3a2a1a" strokeWidth={2.5} />
        <line x1={X(474)} y1={Y(606)} x2={X(468)} y2={Y(640)} stroke="#3a2a1a" strokeWidth={2.5} />
      </svg>
      <div style={{ position: "absolute", left: X(442) - 92, top: Y(636), width: 184, height: 64, transform: `scaleY(${Math.max(0.04, sx)})`, background: fechado ? "#b3121b" : "#14823a",
        border: "4px solid #1c1a17", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 8px rgba(0,0,0,.4)" }}>
        <span style={{ color: "#fff", fontSize: fechado ? 40 : 46, lineHeight: 1, paddingTop: 6, letterSpacing: 1 }}>{fechado ? "FECHADO" : "ABERTO"}</span>
      </div>
      {/* o papel VAGA colado no poste da esquerda: a caneta vermelha risca em «vaga» */}
      <div style={{ position: "absolute", left: X(VG.cx) - VG.w / 2, top: Y(VG.cy) - VG.h / 2, width: VG.w, height: VG.h }}><Vaga /></div>
      {/* o cartão AUMENTO, colado na banca à direita; cai no chão em «aumento» */}
      <div style={{ position: "absolute", left: X(AU.cx) - AU.w / 2, top: Y(AU.cy) - AU.h / 2, width: AU.w, height: AU.h, transformOrigin: "50% 50%",
        transform: `translate(${q * 6}px, ${q * (Y(840) - Y(AU.cy))}px) rotate(${q * 12 + Math.sin(cai * 9) * 10 * (1 - cai)}deg) scaleY(${1 - 0.4 * q})`, ...CARTAO, border: "3px solid #1c1a17", borderRadius: 8,
        display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 8px rgba(0,0,0,.4)" }}>
        <span style={{ fontSize: 37, lineHeight: 1, paddingTop: 5, color: VERDE }}>AUMENTO</span>
      </div>
    </div>
  );
};
const LOJA = Hw(<Loja />, Wc(REA, LJ.x0 + LJ.w / 2, LJ.y0 + LJ.h / 2, D_L), D_L, pw(REA, LJ.w, D_L), pw(REA, LJ.h, D_L), LJ.w, LJ.h, { from: T_W0, to: T_V1 + 0.1 });

// =====================================================================================================================
// o fim: a seta até o bolso de E, a carteira com a janelinha do guichê, o carimbo
// =====================================================================================================================
const D_S = D_P - 0.1;
// a seta: da porta fechada (atrás, à direita) até o bolso de E, desenhada em px do quadro com a câmera em C_E3
// ponta = o bolso de E na tela (com a câmera em C_E3), um pouco à direita; começo na porta fechada; controle por fora do corpo
const BOLSO_T: V2 = naTelaP(E_BOLSO, D_P, [0, C_E3[0], C_E3[1], C_E3[2]] as Key);
const SB: V2 = [BOLSO_T[0] + 85, BOLSO_T[1] - 15], SA: V2 = [SB[0] + 290, SB[1] - 355], SQ: V2 = [SB[0] + 275, SB[1] - 20];
const SBX = { x0: SB[0] - 50, y0: SA[1] - 60, w: 400, h: 470 };
const Seta: React.FC = () => {
  const NOW = useNow(), p = outC(lin(NOW, T_SETA, T_SETA + 0.28)), sai = lin(NOW, T_CART + 0.22, T_CART + 0.36);
  const [x0, y0] = [SA[0] - SBX.x0, SA[1] - SBX.y0], [x1, y1] = [SB[0] - SBX.x0, SB[1] - SBX.y0], [cx, cy] = [SQ[0] - SBX.x0, SQ[1] - SBX.y0];
  const L = 700, ang = Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI;
  if (sai >= 1) return null;
  return (
    <svg width={SBX.w} height={SBX.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - sai }}>
      <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="#1c1a17" strokeWidth={30} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="#e0261c" strokeWidth={18} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {p > 0.95 ? <g transform={`translate(${x1} ${y1}) rotate(${ang})`}>
        <polygon points="16,0 -44,-32 -44,32" fill="#e0261c" stroke="#1c1a17" strokeWidth={6} strokeLinejoin="round" />
      </g> : null}
    </svg>
  );
};
const SETA = tela(<Seta />, C_E3, D_S, SBX.x0, SBX.y0, SBX.w, SBX.h, { from: T_SETA, to: T_CART + 0.4 });

// a carteira: pula do bolso de E e abre; a janelinha da direita é a porta do mergulho (o guichê)
const D_W = D_P - 0.3;
const CW = { w: 340, h: 238 };                 // px de tela em C_E3 (a carteira aberta)
const JW = { w: 118, h: 176 };                 // a janelinha (a ≈ 0,667)
const sW = F / (D_W - C_E3[2]);
const W_C: V2 = [(E_BOLSO[0] * D_W) / D_P + 250 / sW, (E_BOLSO[1] * D_W) / D_P - 150 / sW];   // centro da carteira, em mundo
const JAN_OFF: V2 = [CW.w / 4, 0];            // centro da janelinha dentro da carteira (px de tela)
const JAN_C: V2 = [W_C[0] + JAN_OFF[0] / sW, W_C[1] + JAN_OFF[1] / sW];
const JAN_HP = (JW.h * (D_W - C_E3[2])) / D_W; // altura da janelinha vista em z = 0
const sobeW = (tt: number) => 1 - outC(lin(tt, T_CART, T_CART + 0.26));   // 1 → 0: da boca do bolso até o lugar
const wMv = (tt: number): Mv => { const u = sobeW(tt); return { dx: (-250 / sW) * u * F / D_W, dy: (150 / sW) * u * F / D_W, s: 0.3 + 0.7 * (1 - u), rot: -25 * u }; };
const Carteira: React.FC = () => {
  const NOW = useNow(), abre = outC(lin(NOW, T_CART + 0.16, T_CART + 0.36));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* metade direita (fixa) com a janelinha */}
      <div style={{ position: "absolute", left: CW.w / 2, top: 0, width: CW.w / 2, height: CW.h, background: "linear-gradient(135deg, #7a4a24, #5a3216)", border: "5px solid #2a1406",
        borderRadius: "4px 14px 14px 4px", boxShadow: "0 10px 20px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: CW.w / 4 - JW.w / 2 - 5 - 9, top: CW.h / 2 - JW.h / 2 - 5 - 9, width: JW.w + 18, height: JW.h + 18, border: "4px dashed #d9b48a", borderRadius: 8 }} />
      </div>
      {/* metade esquerda: a aba que abre (gira no vinco) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: CW.w / 2, height: CW.h, transformOrigin: "100% 50%", transform: `perspective(600px) rotateY(${(1 - abre) * 178}deg)`,
        background: "linear-gradient(135deg, #8a5a2c, #64391a)", border: "5px solid #2a1406", borderRadius: "14px 4px 4px 14px", backfaceVisibility: "visible" }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 14, right: 12, top: 34 + i * 62, height: 40, background: "#4a2a12", borderRadius: 4, border: "2px solid #2a1406" }} />)}
        <div style={{ position: "absolute", left: 16, top: 8, width: 120, height: 50, transform: "rotate(-6deg)" }}><Nota w={112} rot={0} /></div>
      </div>
    </div>
  );
};
const CART = { ...Hz(<Carteira />, W_C, D_W + 0.004, CW.w, CW.h, C_E3[2]), from: T_CART, mv: wMv };
const JAN0 = janelaL(GUI, [], JAN_C[0], JAN_C[1], D_W, JAN_HP, JW.w / JW.h, { moldura: "nenhuma" });
const T_JAN = T_CART + 0.3;
// a janelinha: plástico com reflexo até o mergulho; o reflexo some no caminho e no corte ela é o guichê limpo
const Plastico: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const NOW = useNow(), o = 0.35 * (1 - lin(NOW, T_MERG, T_MERG + 0.2));
  return (
    <div style={{ position: "relative" }}>
      {children}
      {o > 0.01 ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.9) 45%, rgba(255,255,255,0) 60%)", opacity: o }} /> : null}
    </div>
  );
};
const JANELA: Layer = { ...JAN0, html: <Plastico>{JAN0.html}</Plastico>, from: T_JAN, mv: (tt) => ({ o: outC(lin(tt, T_JAN, T_JAN + 0.12)) }) };

// =====================================================================================================================
// a câmera: um caminho só para o capítulo
// =====================================================================================================================
const T_FIN = T_FIMM, K_FIN = Math.exp(-(T_FIN - T_VOCE) / 0.17), SOCO = 1 + 0.12 * K_FIN + 0.03 * Math.min(1, K_FIN / 0.1);
const cam: Key[] = [
  K(A3, [0, 0], 0, 0),
  K(A3 + 0.14, [0, 0], 0, 0, "l"),                         // quadro 0 parado (o mesmo do pacote do capítulo 2)
  kc(T_IMP3 - 0.08, C_E1, "io"),                            // anda até E, que entra pela esquerda
  kc(T_MEU3 - 0.02, C_E1, "l", 0, 8, -6, 0.1),              // pousa e segura
  kc(T_MEU3 + 0.25, C_E1b, "o"),                            // «meu!»: soquinho
  kc(T_GOV - 0.02, C_E1b, "l", 0, 0, 0, 0.03),
  kc(T_GOV + 0.4, C_E2, "o"),                               // «Governo»: recua; o cartão em cima
  kc(T_TUDO - 0.03, C_E2, "l", 0, 6, -4, 0.06),
  kc(T_TUDO + 0.32, C_E2b, "o"),                            // «tudo sai de alguém»: um passo
  kc(T_W0, C_E2b, "l", 0, 4, -2, 0.04),
  kc(T_W1, C_B, "io"),                                      // chicote para a quitanda (com borrão)
  kc(T_VIRA - 0.04, C_B, "l", 0, 10, -4, 0.12),             // pousa e segura: as notas
  kc(T_LOJA - 0.06, C_S, "io"),                             // «vira menos loja»: a porta e a coluna
  kc(T_BANG - 0.02, C_S, "l", 0, 0, 6, 0.1),
  kc(T_BANG + 0.2, C_S, "o", 0, 0, 12, 0.18),               // a porta bate
  kc(T_VAGA - 0.05, C_S, "l", 0, -10, 6, 0.18),
  kc(T_VAGA + 0.3, C_S, "o", 0, -40, 0, 0.3),               // «vaga»: chega no papel
  kc(T_AUM - 0.04, C_S, "l", 0, -36, 4, 0.32),
  kc(T_AUM + 0.4, C_S, "o", 0, 30, 30, 0.3),                // «aumento»: segue o cartão que cai
  kc(T_V0, C_S, "l", 0, 32, 32, 0.3),
  kc(T_V1, C_E3, "io"),                                     // chicote de volta para E
  kc(T_FIM, C_E3, "l", 0, 6, 6, 0.06),
  kc(T_MERG, C_E3, "l", 0, 10, 10, 0.1),
];
const c0 = camAt(cam, T_MERG);
cam.push(...mergulho(T_MERG + 0.01, T_FIN, [c0[1], c0[2]], c0[3], JAN_C, D_W, JAN_HP, 9, (2 * FRAME.H2) / SOCO));
{ const u = cam[cam.length - 1]; cam.push([B3, u[1], u[2], u[3], 0, "l"]); }
const quandoZ = (z: number) => { for (let tt = A3; tt <= B3; tt += 1 / 300) if (camAt(cam, tt)[3] >= z) return tt; return B3 + 1; };

// o carimbo «QUEM PAGA: VOCÊ», preso à tela (no mergulho a câmera atravessa a rua da frente: duas cópias, a 2ª logo à frente
// da carteira, trocadas quando a 1ª fica rente à lente); sai voando para cima no fim
const SE = { dw: 660, dh: 330 };
const Selo: React.FC = () => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Marca txt={<><div style={{ fontSize: 92 }}>QUEM PAGA:</div><div style={{ fontSize: 132, marginTop: 2 }}>VOCÊ</div></>} t0={T_BATE} fs={92} cor={VERM} rot={-7} fundo="rgba(253,250,241,.93)" />
    </div>
    <div style={{ position: "absolute", left: SE.dw / 2, top: SE.dh / 2 - 40 }}><Carimbo bate={T_BATE} larg={330} cor={VERM} /></div>
  </div>
);
const T_SELO_SAI = T_FIMM - 0.17;
const seloPath = (tt: number) => {
  const q = Math.pow(lin(tt, T_SELO_SAI, T_SELO_SAI + 0.13), 2);
  return { x: 560 + q * 200, y: 420 - q * 900, h: SE.dh, rot: q * 18, o: tt < T_BATE - 0.45 ? 0 : 1 };
};
const Z_TROCA = quandoZ(5.6);
const SELO: Layer[] = [5.95, D_W - 0.2].map((d, i) => presa(cam, folha(<Selo />, SE.dw, SE.dh, d, { from: i === 0 ? T_BATE - 0.45 : Z_TROCA, to: i === 0 ? Z_TROCA : T_SELO_SAI + 0.14 }), seloPath))
  .filter((L) => (L.from ?? 0) < (L.to ?? 1e9));

// =====================================================================================================================
// camadas e plano
// =====================================================================================================================
const rua = (): Layer[] => [...nitido(fatias(REA)).map((l) => ({ ...l, to: A3 + 0.3 })), ...fatias(REA).map((l) => ({ ...l, from: A3 + 0.3, sharp: false }))];
const ATM = { poeira: 12, seed: 313, de: A3, raios: { x: 0.86, ang: -22, cor: "rgba(255,214,150,.5)", forca: 0.3 } };
const borra = (tt: number) => sino(tt, T_W0 + 0.03, T_WC, T_W1 - 0.02, 26) + sino(tt, T_V0 + 0.03, T_VC, T_V1 - 0.02, 26);
// foco: nas pessoas; na cadeia, entre B e a banca (a porta e os papéis legíveis)
const foco = (tt: number) => {
  const a = lin(tt, T_LOJA - 0.4, T_LOJA), b = lin(tt, T_V0, T_V1);
  return D_P + (15 - D_P) * a * (1 - b);
};
const shot: Shot = { a: A3, b: B3, fade: 0, hits: [T_VOCE], tone: "url(#c3a)", cam, focus: foco, atmos: ATM,
  layers: [fonteL("c3a", cam, borra), ...rua(), LOJA, ...eE, bB, fF, MACO, VOO_L, TAG_B, TAG_F, BALAO, CARD, SETA, CART, JANELA, ...SELO] };

export const SHOTS: Shot[] = [shot];
export const SONDA = { C_E1, C_E1b, C_E2, C_E2b, C_B, C_S, C_E3, R_E, R_B, R_F, E_BOLSO, B_BOLSO, F_MAO, JAN_C, JAN_HP, D_W, W_C, SOCO, T_MERG, T_FIN, cam, Z_TROCA, NA, NB, NBOX };
void H; void saiCima;
