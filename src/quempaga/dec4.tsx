import { t, fim, SEC } from "./dec-base";
// Capítulo 4 de «A 2ª parcela do 13º» (Quem Paga?, em pé, filme em camadas, 18/12): 48,6245 («O» do motoboy) → 63,31 (fim do p6).
// A rua do bairro (cen-rua-bairro, quente), um plano contínuo com a câmera andando pela calçada de um caso para o outro.
// E · o motoboy (48,62 → 57,66): entra no quadro 0 da rua em z = 0 (o capítulo 3 mergulha na janela da cozinha que mostra
//     exatamente isso), ninguém nos primeiros 0,3 s; a câmera anda até a calçada e E entra pela esquerda com o celular na
//     orelha (e-celular). O cartão «MOTOBOY · R$ 4.500» pula e pulsa em «quatro mil e quinhentos». «Sem a regra nova»: a tela
//     do celular sai da orelha dele e cresce à direita (extrato por código: 2ª PARCELA R$ 2.250 · INSS R$ 431,51).
//     «Imposto de Renda»: a linha «≈ R$ 200» entra em vermelho; «duzentos»: ela pulsa, E protesta (e-grita) e a câmera chega
//     nela. «zero:» (impacto): a caneta vermelha risca e o selo verde «R$ 0» bate; E olha o papel (q-e-holerite). «fica só o
//     INSS»: a linha do INSS acende e o líquido «R$ 1.818,49» pula. «Ganhou.»: E comemora (e-comemora) e o carimbo verde
//     «GANHOU ≈ R$ 200» bate no celular. Etiqueta «conta nossa».
// B · o encarregado (57,66 → 63,31): a câmera anda pela calçada para a direita (com borrão) e B chega andando, de capacete,
//     lendo o papel (b-capacete). Cartão «ENCARREGADO DE OBRA · R$ 8.000» (pulsa em «oito mil»). «Pra ele»: o holerite sai do
//     papel dele e cresce à esquerda (1ª PARCELA R$ 4.000); «nada muda»: a faixa cinza «ACIMA DE R$ 7.350 · IGUAL»; «segunda»:
//     «≈ R$ 2.000»; «vem pela metade»: os descontos «INSS − R$ 921,51» e «IR − ≈ R$ 1.040» com «conta nossa · o IR depende da
//     dedução»; «fora.» (impacto): o carimbo preto «TÁ FORA» bate no cabeçalho do holerite (nenhum número embaixo) e B pula de susto. Saída: as letras «INSS» já mostram o
//     guichê (cen-reparticao-guiche) e a câmera mergulha nelas; a janela em pé enche o quadro no instante 63,31 (= quadro 0
//     do capítulo 5, z = 0, sem gente).
// Impactos: «zero:» 55,30 · «fora.» 62,71.
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulho } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração)
// =====================================================================================================================
const A4 = t("p6", "O", 2);          // 48,6245 (o 1º «o» do p6 é o «só o INSS» da doméstica)
export const FIM4 = SEC.p6.end;
const T_QUATRO = t("p6", "quatro"), T_SEM = t("p6", "Sem"), T_IMP = t("p6", "Imposto", 2), T_DUZ = t("p6", "duzentos");
const T_ZERO = t("p6", "zero:"), T_SO = t("p6", "só", 2), T_INSS = t("p6", "INSS.", 2), T_GAN = t("p6", "Ganhou.");
const T_OITO = t("p6", "oito"), T_PRA = t("p6", "Pra"), T_NADA = t("p6", "nada"), T_SEG = t("p6", "segunda");
const T_VEM = t("p6", "vem"), T_MET = t("p6", "metade."), T_FORA = t("p6", "fora.");
const T_13 = t("p6", "13º"), T_ESTE = t("p6", "Este");
void fim;
const T_E_ENTRA = A4 + 0.32;              // ninguém antes disso
const T_CARD_E = A4 + 0.5;                // «motoboy»: o cartão
const T_FONE = T_SEM - 0.04;              // a tela do celular sai da orelha de E
const T_ERRE0 = T_ZERO + 0.13;            // «R$ 0» bate depois do risco
const T_LIQ = T_INSS + 0.06;              // o líquido
const T_BATE_E = T_GAN - 0.03;            // GANHOU
const T_PAN0 = T_GAN + 0.56, T_PAN1 = T_PAN0 + 0.52, T_CUT = (T_PAN0 + T_PAN1) / 2;   // a câmera anda pela calçada
const T_B_ENTRA = T_PAN0 - 0.05;
const T_CARD_B = T_PAN1 - 0.06;
const T_HOL = T_PRA - 0.05;               // o holerite sai do papel de B
// 17/12 (coordenação): a voz ganhou 0,5 s de pausa depois de «fora.» (pausas.py); o mergulho fica ancorado no fim do
// capítulo, com a mesma duração de antes (≈ 0,45 s), e o TÁ FORA ganha esse meio segundo parado na tela.
const T_MERG = Math.max(T_FORA + 0.15, FIM4 - 0.45);   // mergulho no «INSS»
const T_LETRAS = T_MERG - 0.1, T_JANELA = FIM4 - 0.3;

// =====================================================================================================================
// cena e utilitários (de min3.tsx / min2.tsx)
// =====================================================================================================================
const REA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const GUI = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // quadro 0 do capítulo 5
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
// a câmera avança dz mantendo parado o ponto (px, py) do quadro (vale para qualquer profundidade)
const zoom = (C: C3, dz: number, px: number, py: number): C3 => [C[0] + ((px - FRAME.W2) * dz) / F, C[1] + ((py - FRAME.H2) * dz) / F, C[2] + dz];
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, (x0 + w / 2) / (2 * FRAME.W2), (y0 + h / 2) / (2 * FRAME.H2)), d, w, h, C[2], extra);
// ponto de mundo na profundidade d → tela (px), com a câmera c
const naTelaP = (p: V2, d: number, c: Key): V2 => { const s = F / (d - c[3]); return [FRAME.W2 + (p[0] - c[1]) * s, FRAME.H2 + (p[1] - c[2]) * s]; };

// ---------- chicote: fonte + filtro de borrão horizontal (cópia do min3) ----------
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

// ---------- gente (cópia do min3): a cabeça fica no ponto px da pintura, o pé em py; ph px de pintura; a troca de pose mantém a cabeça ----------
// e-comemora: a medida de cabeça em medidas.json caiu no punho erguido (0,108); a cabeça de verdade está em ≈ (0,52, 0,15)
const CAB: Record<string, [number, number]> = { "e-comemora": [0.52, 0.15] };
const cabeca = (src: string): [number, number] => CAB[src] ?? DIM[src].head ?? [0.5, 0.2];
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { anda?: (tt: number) => number; pula?: (tt: number) => number; gira?: (tt: number) => number };
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { anda, pula, gira, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -(cabeca(src)[0] - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(poses, tt)) + (anda ? pw(c, anda(tt), d) : 0), dy: -(pula ? pw(c, pula(tt), d) : 0),
      rot: 1.1 * Math.sin(tt * 2.6 + k) + (gira ? gira(tt) : 0), s: 1 + 0.012 * Math.sin(tt * 5.2 + k) })),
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

// ---------- peças de papel (min2 / min3) ----------
const TINTA = "#1c1a17", VERDE = "#14823a", VERMELHO = "#b3121b", CINZA = "#56625b";
const pulo = (NOW: number, t0: number) => { const a = NOW - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
const pulsa = (NOW: number, t0: number) => (NOW >= t0 ? Math.exp(-(NOW - t0) / 0.3) * Math.abs(Math.cos((NOW - t0) * 9)) : 0);
// marca de carimbo que bate em t0: cresce e assenta em 0,12 s e treme 2 quadros
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; fundo?: string }> = ({ txt, t0, fs, cor, rot = -8, fundo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.14}px ${fs * 0.22}px ${fs * 0.02}px`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.95, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,0)" }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até bate e subindo depois (min2)
const Carimbo: React.FC<{ bate: number; larg: number; cor: string }> = ({ bate, larg, cor }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.4) / 0.4), 2) : 0;
  const sobe = u > 0.12 ? outC((u - 0.12) / 0.4) : 0;
  const y = -1100 * desce - 1300 * sobe, o = u < -0.4 ? 0 : u > 0.45 ? 1 - clamp((u - 0.45) / 0.12) : 1;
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
// risco da caneta vermelha de quem narra (de x0 a x1 em y, traçado de t0 a t0 + dur, a caneta na ponta) (min2)
const Risco: React.FC<{ x0: number; x1: number; y: number; t0: number; dur?: number; esp?: number }> = ({ x0, x1, y, t0, dur = 0.3, esp = 12 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.3);
  if (NOW < t0) return null;
  const px = x0 + (x1 - x0) * outC(p), py = y - 6 * Math.sin(Math.PI * p);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x0} ${y + 4} Q ${(x0 + px) / 2} ${y - 8} ${px} ${py}`} fill="none" stroke="#d11a1a" strokeWidth={esp} strokeLinecap="round" />
      {sai < 1 ? <g transform={`translate(${px + 60 * sai} ${py - 160 * sai}) rotate(30) scale(1.5)`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// cartão de salário (460 × 250): rótulo pequeno em cima, número grande; pula em t0, pulsa em quando
const CARTAO: React.CSSProperties = { ...BALOO, position: "absolute", inset: 0, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 24,
  border: `6px solid ${TINTA}`, boxShadow: "0 18px 40px rgba(0,0,0,.5)", color: TINTA };
const CW = 460, CH = 250;
const Cartao: React.FC<{ rot: string; valor: string; t0: number; quando: number }> = ({ rot, valor, t0, quando }) => {
  const NOW = useNow(), k = pulo(NOW, t0), p = pulsa(NOW, quando);
  if (k <= 0) return null;
  return (
    <div style={{ ...CARTAO, transform: `scale(${k}) rotate(-2deg)`, boxShadow: p > 0.05 ? `0 0 ${60 * p}px rgba(255,214,60,${0.9 * p}), 0 18px 40px rgba(0,0,0,.5)` : CARTAO.boxShadow }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", fontSize: 38, lineHeight: 1, color: CINZA, whiteSpace: "nowrap" }}>{rot}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 84, textAlign: "center", fontSize: 120, lineHeight: 1, whiteSpace: "nowrap", transform: `scale(${1 + 0.12 * p})` }}>{valor}</div>
    </div>
  );
};
// sai voando para cima e para a direita entre sai e sai + 0,3 (em mundo, na profundidade d)
const saiCima = (d: number, t0: number, sai: number) => mvW(d, (tt) => {
  const q = Math.pow(lin(tt, sai, sai + 0.3), 2);
  return { dx: q * 500, dy: -q * 1500, rot: q * 14, o: tt < t0 ? 0 : 1 - lin(tt, sai + 0.2, sai + 0.3) };
});

// =====================================================================================================================
// gente na calçada (os dois pisam na fatia p3, d = 10,63: fatias.py ponto)
// =====================================================================================================================
const D_E = 10.6, P_E: P3 = [300, 1045, 540];
const E_POSES: Pose = [[0, "e-celular"], [T_DUZ, "e-grita"], [T_ZERO + 0.1, "q-e-holerite"], [T_GAN - 0.02, "e-comemora"]];
// entra pela esquerda; depois do «Ganhou.» sai comemorando pela esquerda enquanto a câmera anda para B
const eAnda = (tt: number) => -420 * (1 - outC(lin(tt, T_E_ENTRA, T_E_ENTRA + 0.7))) - 420 * Math.pow(lin(tt, T_PAN0 - 0.1, T_PAN1 + 0.4), 1.4);
const ePula = (tt: number) => passo(T_E_ENTRA, T_E_ENTRA + 0.7)(tt) + pulinho(T_ZERO, 34)(tt) + pulinho(T_GAN - 0.02, 46, 0.4)(tt) + passo(T_PAN0 - 0.1, T_PAN1 + 0.4)(tt);
const eE = gente(REA, E_POSES, P_E, D_E, { from: T_E_ENTRA, anda: eAnda, pula: ePula });
const D_B = 10.6, P_B: P3 = [735, 1000, 520];
const bAnda = (tt: number) => 460 * (1 - outC(lin(tt, T_B_ENTRA, T_B_ENTRA + 0.75)));
const bPula = (tt: number) => passo(T_B_ENTRA, T_B_ENTRA + 0.75)(tt) + pulinho(T_FORA, 52, 0.36)(tt);
// «nada muda»: balança a cabeça (o corpo inteiro gira de leve); «metade»: treme
const bGira = (tt: number) => (tt > T_NADA && tt < T_NADA + 0.6 ? 4.5 * Math.sin((tt - T_NADA) * 21) * (1 - (tt - T_NADA) / 0.6) : 0)
  + (tt > T_MET && tt < T_MET + 0.4 ? 2 * Math.sin((tt - T_MET) * 60) : 0);
const bB = gente(REA, [[0, "b-capacete"]], P_B, D_B, { from: T_B_ENTRA, anda: bAnda, pula: bPula, gira: bGira });
const R_E = rosto(REA, "e-celular", P_E, D_E), R_B = rosto(REA, "b-capacete", P_B, D_B);

// =====================================================================================================================
// câmeras
// =====================================================================================================================
const C_E1: C3 = camC(REA, R_E, D_E, 1.8, 0.3, 0.3);      // E chega; o cartão no alto à direita
const C_E2: C3 = camC(REA, R_E, D_E, 2.2, 0.2, 0.32);     // E à esquerda; o celular à direita
// os avanços seguram um ponto alto do papel: o topo do celular e do holerite nunca sobe para a faixa do selo (0–9%)
const C_E3: C3 = zoom(C_E2, 0.25, 600, 520);              // «duzentos»: chega na linha do IR
const C_E3b: C3 = zoom(C_E2, 0.33, 610, 520);             // «Este ano»: mais um passo, para o «zero»
const C_E4: C3 = zoom(C_E2, 0.1, 600, 520);               // «fica só o INSS»: o INSS e o líquido
const C_E5: C3 = zoom(C_E2, -0.3, 600, 700);              // «Ganhou.»: E inteiro e o carimbo
const C_B1: C3 = camC(REA, R_B, D_B, 2.0, 0.72, 0.3);     // B chega; o cartão no alto à esquerda
const C_B2: C3 = camC(REA, R_B, D_B, 2.3, 0.77, 0.3);     // B à direita; o holerite à esquerda
const C_B3: C3 = zoom(C_B2, 0.15, 440, 560);              // «segunda parcela»
const C_B4: C3 = zoom(C_B2, 0.28, 440, 620);              // «vem pela metade»: os descontos

// =====================================================================================================================
// E · o cartão e o celular
// =====================================================================================================================
const D_CE = 6.4;
const CARD_E = tela(<Cartao rot="MOTOBOY · SALÁRIO" valor="R$ 4.500" t0={T_CARD_E} quando={T_QUATRO} />, C_E1, D_CE, 430, 250, CW, CH,
  { from: T_CARD_E - 0.02, to: T_FONE + 0.35, mv: saiCima(D_CE, T_CARD_E, T_FONE - 0.02) });

// a tela do celular (520 × 1040, em px do quadro com a câmera em C_E2): o extrato do 13º
const FO = { x0: 380, y0: 215, w: 520, h: 1040 };
const Fone: React.FC = () => {
  const NOW = useNow(), ir = pulo(NOW, T_IMP), duz = pulsa(NOW, T_DUZ), zero = pulo(NOW, T_ERRE0), acende = lin(NOW, T_SO, T_SO + 0.2), liq = pulo(NOW, T_LIQ);
  const antiga = pulo(NOW, T_13);
  const brilho = acende > 0 ? acende * (0.75 + 0.25 * Math.cos((NOW - T_SO) * 8)) : 0;
  const riscado = NOW >= T_ZERO + 0.12;
  const lab = (top: number, txt: string) => <div style={{ position: "absolute", left: 26, top, fontSize: 36, lineHeight: 1, color: CINZA, whiteSpace: "nowrap" }}>{txt}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 66, background: "linear-gradient(145deg, #3a3d45, #121317 60%)", border: "5px solid #050506", boxShadow: "0 24px 50px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 22, top: 22, right: 22, bottom: 22, borderRadius: 46, background: "#f8f6ef", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", top: 10, width: 130, height: 26, marginLeft: -65, borderRadius: 13, background: "#121317" }} />
        <div style={{ position: "absolute", left: 34, top: 10, fontSize: 24, lineHeight: 1, color: "#333" }}>18:30</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, height: 82, background: "#1d4f7a", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#fff", fontSize: 44, lineHeight: 1, paddingTop: 8, letterSpacing: 2 }}>EXTRATO · 13º</span>
        </div>
        {lab(150, "2ª PARCELA")}
        <div style={{ position: "absolute", left: 20, top: 190, fontSize: 110, lineHeight: 1, whiteSpace: "nowrap" }}>R$ 2.250</div>
        <div style={{ position: "absolute", left: 6, right: 6, top: 316, height: 134, borderRadius: 16, background: brilho > 0 ? `rgba(255,214,40,${0.55 * brilho})` : undefined,
          boxShadow: brilho > 0 ? `0 0 ${36 * brilho}px rgba(255,200,40,${0.6 * brilho})` : undefined }} />
        {lab(326, "− INSS")}
        <div style={{ position: "absolute", left: 22, top: 366, fontSize: 74, lineHeight: 1, color: "#a8251c", whiteSpace: "nowrap" }}>R$ 431,51</div>
        {ir > 0 ? <div style={{ position: "absolute", left: 0, top: 462, width: 476, height: 150, transform: `scale(${ir})`, transformOrigin: "0 50%" }}>
          {lab(6, "− IMPOSTO DE RENDA")}
          <div style={{ position: "absolute", left: 10, top: 46, padding: "4px 10px 0", borderRadius: 12, fontSize: 66, lineHeight: 1, whiteSpace: "nowrap",
            color: riscado ? "#8a8480" : "#a8251c", background: duz > 0.02 && !riscado ? `rgba(255,214,40,${0.7 * duz})` : undefined }}>≈ R$ 200</div>
          <Risco x0={8} x1={276} y={84} t0={T_ZERO} dur={0.12} esp={13} />
        </div> : null}
        {antiga > 0 ? <div style={{ position: "absolute", left: 284, top: 528, transform: `scale(${antiga})`, transformOrigin: "0 50%", background: "#7d838b", color: "#fff",
          border: `3px solid ${TINTA}`, borderRadius: 999, padding: "5px 10px 0", fontSize: 22, lineHeight: 1.1, whiteSpace: "nowrap" }}>REGRA ANTIGA</div> : null}
        {zero > 0 ? <div style={{ position: "absolute", left: 284, top: 496, transform: `scale(${zero}) rotate(-7deg)`, transformOrigin: "20% 50%" }}>
          <div style={{ background: VERDE, color: "#fff", border: `5px solid ${TINTA}`, borderRadius: 18, padding: "6px 16px 0", fontSize: 76, lineHeight: 1.05, whiteSpace: "nowrap",
            boxShadow: "0 8px 18px rgba(0,0,0,.4)" }}>R$ 0</div>
        </div> : null}
        <div style={{ position: "absolute", left: 18, right: 18, top: 628, height: 4, background: TINTA, opacity: 0.3 }} />
        {lab(646, "LÍQUIDO")}
        {liq > 0 ? <div style={{ position: "absolute", left: 18, top: 686, fontSize: 84, lineHeight: 1, color: VERDE, whiteSpace: "nowrap", transform: `scale(${liq})`, transformOrigin: "0 50%" }}>R$ 1.818,49</div> : null}
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 28, lineHeight: 1, color: "#7a5a2a", whiteSpace: "nowrap" }}>conta nossa</div>
        <div style={{ position: "absolute", left: 238, top: 912, width: 0, height: 0 }}>
          <div style={{ position: "absolute", left: -240, top: -95, width: 480, height: 190, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Marca txt={<><div style={{ fontSize: 86 }}>GANHOU</div><div style={{ fontSize: 54, marginTop: 4 }}>≈ R$ 200</div></>} t0={T_BATE_E} fs={86} rot={-9} cor="#0f7a3c" fundo="rgba(240,255,240,.82)" />
          </div>
          <Carimbo bate={T_BATE_E} larg={300} cor={VERDE} />
        </div>
      </div>
    </div>
  );
};
const D_FO = 5.6;
const FO_C: V2 = ponto(C_E2, D_FO, (FO.x0 + FO.w / 2) / 1080, (FO.y0 + FO.h / 2) / 1920);
// voa de um ponto da pessoa (em mundo, na profundidade dSrc) até o lugar dele, crescendo de s0 a 1 (min2: holMv)
const voa = (keys: Key[], alvo: V2, d: number, de: V2, dSrc: number, t0: number, t1: number, s0 = 0.1, sai?: (tt: number) => Mv) => (tt: number): Mv => {
  const u = outC(lin(tt, t0, t1)), extra = sai?.(tt) ?? {};
  if (u >= 1) return extra;
  const c = camAt(keys, tt), m = naTelaP(de, dSrc, c), s = F / (d - c[3]);
  const mw: V2 = [(m[0] - FRAME.W2) / s + c[1], (m[1] - FRAME.H2) / s + c[2]];
  const dx = (mw[0] - alvo[0]) * (1 - u), dy = (mw[1] - alvo[1]) * (1 - u) - 90 * Math.sin(Math.PI * u);
  return { dx: (dx * F) / d, dy: (dy * F) / d, s: s0 + (1 - s0) * u, rot: 12 * (1 - u) };
};
const E_FONE = naImg(REA, "e-celular", P_E, D_E, 0.71, 0.16);   // o celular na orelha de E

// =====================================================================================================================
// B · o cartão e o holerite
// =====================================================================================================================
const D_CB = 6.4;
const CARD_B = tela(<Cartao rot="ENCARREGADO DE OBRA" valor="R$ 8.000" t0={T_CARD_B} quando={T_OITO} />, C_B1, D_CB, 170, 250, CW, CH,
  { from: T_CARD_B - 0.02, to: T_HOL + 0.35, mv: saiCima(D_CB, T_CARD_B, T_HOL - 0.02) });

// o holerite de B (480 × 1000, em px do quadro com a câmera em C_B2); a palavra «INSS» é a porta do mergulho
const HO = { x0: 200, y0: 230, w: 480, h: 1000 };
const INSS_FS = 76, INSS_X = 20, INSS_Y = 566, INSS_W = 2.086 * INSS_FS;
const INSS_C: V2 = [INSS_X + INSS_W / 2, INSS_Y + INSS_FS * 0.62];       // centro das letras
const JAN_H = 312, JAN_A = 9 / 16;                                        // a janela em pé que sai das letras (px do desenho)
const kGui = (JAN_H * GUI.h) / (2 * 960) / GUI.H;                         // px do desenho por px da pintura do guichê
const Holerite: React.FC = () => {
  const NOW = useNow(), faixa = pulo(NOW, T_NADA), seg = pulo(NOW, T_SEG), met = pulsa(NOW, T_MET), des1 = pulo(NOW, T_VEM), des2 = pulo(NOW, T_VEM + 0.22);
  const letras = lin(NOW, T_LETRAS, T_LETRAS + 0.2), img = { w: GUI.W * kGui, h: GUI.H * kGui };
  const lab = (top: number, txt: string) => <div style={{ position: "absolute", left: 24, top, fontSize: 36, lineHeight: 1, color: CINZA, whiteSpace: "nowrap" }}>{txt}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1ead9)", borderRadius: 12, boxShadow: "0 22px 44px rgba(0,0,0,.55)", border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: "#3d4a57", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#fff", fontSize: 48, lineHeight: 1, letterSpacing: 2, paddingTop: 10 }}>HOLERITE · 13º</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontSize: 32, lineHeight: 1, whiteSpace: "nowrap" }}>ENCARREGADO DE OBRA</div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 148, height: 4, background: TINTA, opacity: 0.3 }} />
      {lab(162, "1ª PARCELA")}
      <div style={{ position: "absolute", left: 18, top: 200, fontSize: 112, lineHeight: 1, whiteSpace: "nowrap" }}>R$ 4.000</div>
      {faixa > 0 ? <div style={{ position: "absolute", left: 18, top: 322, transform: `scale(${faixa})`, transformOrigin: "0 50%", background: "#7d838b", color: "#fff", borderRadius: 999,
        padding: "6px 18px 0", fontSize: 34, lineHeight: 1.1, whiteSpace: "nowrap", border: `4px solid ${TINTA}` }}>ACIMA DE R$ 7.350 · IGUAL</div> : null}
      {seg > 0 ? <div style={{ position: "absolute", left: 0, top: 384, width: 480, height: 150, transform: `scale(${seg})`, transformOrigin: "0 50%" }}>
        {lab(0, "2ª PARCELA")}
        <div style={{ position: "absolute", left: 10, top: 38, padding: "4px 10px 0", borderRadius: 12, fontSize: 96, lineHeight: 1, color: VERMELHO, whiteSpace: "nowrap",
          background: met > 0.02 ? `rgba(255,214,40,${0.7 * met})` : undefined }}>≈ R$ 2.000</div>
      </div> : null}
      <div style={{ position: "absolute", left: 16, right: 16, top: 548, height: 4, background: TINTA, opacity: 0.3 }} />
      {des1 > 0 ? <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${des1})`, transformOrigin: `0 ${INSS_Y + 40}px` }}>
        <div style={{ position: "absolute", left: INSS_X, top: INSS_Y, fontSize: INSS_FS, lineHeight: 1, color: "#34404c", whiteSpace: "nowrap" }}>INSS</div>
        {letras > 0 ? <div style={{ position: "absolute", left: INSS_X, top: INSS_Y, fontSize: INSS_FS, lineHeight: 1, whiteSpace: "nowrap", color: "transparent", opacity: letras,
          backgroundImage: `url(${staticFile(FRAME.dir + GUI.nome + ".jpg")})`, backgroundSize: `${img.w}px ${img.h}px`,
          backgroundPosition: `${INSS_C[0] - img.w / 2 - INSS_X}px ${INSS_C[1] - img.h / 2 - INSS_Y}px`, WebkitBackgroundClip: "text", backgroundClip: "text",
          WebkitTextStroke: "1.5px rgba(30,60,90,.8)" }}>INSS</div> : null}
        <div style={{ position: "absolute", left: 188, top: INSS_Y + 16, fontSize: 50, lineHeight: 1, color: "#a8251c", whiteSpace: "nowrap" }}>− R$ 921,51</div>
      </div> : null}
      {des2 > 0 ? <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${des2})`, transformOrigin: `0 ${INSS_Y + 130}px` }}>
        <div style={{ position: "absolute", left: INSS_X, top: INSS_Y + 90, fontSize: INSS_FS, lineHeight: 1, color: "#34404c", whiteSpace: "nowrap" }}>IR</div>
        <div style={{ position: "absolute", left: 188, top: INSS_Y + 106, fontSize: 50, lineHeight: 1, color: "#a8251c", whiteSpace: "nowrap" }}>− ≈ R$ 1.040</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 776, textAlign: "center", fontSize: 28, lineHeight: 1.25, color: "#7a5a2a", whiteSpace: "nowrap" }}>conta nossa<br />o IR depende da dedução</div>
      </div> : null}
      {/* 17/12 (crítico do v1): o TÁ FORA batia em cima do «≈ R$ 2.000» (o número do «vem pela metade»); agora bate no
          cabeçalho, sobre «ENCARREGADO DE OBRA», entre o «HOLERITE · 13º» (até y 73) e o «R$ 4.000» (de y ≈ 210), com papel
          quase opaco para ler em cima da faixa escura */}
      <div style={{ position: "absolute", left: 310, top: 124, width: 0, height: 0 }}>
        <div style={{ position: "absolute", left: -230, top: -80, width: 460, height: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Marca txt="TÁ FORA" t0={T_FORA} fs={66} rot={3} cor="#151515" fundo="rgba(253,250,241,.95)" />
        </div>
        <Carimbo bate={T_FORA} larg={300} cor="#151515" />
      </div>
    </div>
  );
};
const D_HO = 5.4;
const HO_C: V2 = ponto(C_B2, D_HO, (HO.x0 + HO.w / 2) / 1080, (HO.y0 + HO.h / 2) / 1920);
const B_PAPEL = naImg(REA, "b-capacete", P_B, D_B, 0.63, 0.31);   // o papel na mão de B
// a janela do guichê sobre o «INSS» (na frente do papel): acende no fim do mergulho
const INSS_T: V2 = [HO.x0 + INSS_C[0], HO.y0 + INSS_C[1]];       // centro do «INSS» na tela, em C_B2
const D_J = D_HO - 0.004, JAN_C: V2 = ponto(C_B2, D_J, INSS_T[0] / 1080, INSS_T[1] / 1920);
const JAN_HP = (JAN_H * (D_J - C_B2[2])) / D_J;                    // altura da janela vista em z = 0 (para o mergulho)

// =====================================================================================================================
// a câmera: um caminho só para os três planos
// =====================================================================================================================
// o último quadro (o do corte): o mergulho termina nele, com o soco do impacto de «fora.» ainda vivo descontado
const T_FIN = Math.floor(FIM4 * 30) / 30, K_FIN = Math.exp(-(T_FIN - T_FORA) / 0.17), SOCO = 1 + 0.12 * K_FIN + 0.03 * Math.min(1, K_FIN / 0.1);
const cam: Key[] = [
  K(A4, [0, 0], 0, 0),
  K(A4 + 0.12, [0, 0], 0, 0, "l"),                                          // quadro 0 parado (o mesmo da janela do capítulo 3)
  kc(T_QUATRO - 0.1, C_E1, "io"),                                           // anda pela calçada até E
  kc(T_FONE - 0.04, C_E1, "l", 0, 10, -6, 0.12),                            // pousa e segura
  kc(T_FONE + 0.3, C_E2, "o"),                                              // «Sem a regra nova»: o celular cresce
  kc(T_DUZ - 0.05, C_E2, "l", 0, 6, -4, 0.06),
  kc(T_DUZ + 0.35, C_E3, "o"),                                              // «duzentos»: chega na linha do IR
  kc(T_ESTE - 0.05, C_E3, "l", 0, 0, -4, 0.02),
  kc(T_ESTE + 0.3, C_E3b, "o"),                                             // «Este ano»: mais um passo
  kc(T_SO - 0.05, C_E3b, "l", 0, 0, -4, 0.03),                              // «zero:» (impacto) com a câmera parada
  kc(T_SO + 0.3, C_E4, "io"),                                               // «fica só o INSS»: recua para o líquido
  kc(T_GAN - 0.05, C_E4, "l", 0, 4, 4, 0.04),
  kc(T_GAN + 0.25, C_E5, "o"),                                              // «Ganhou.»: E inteiro comemorando
  kc(T_PAN0, C_E5, "l", 0, 4, -2, 0.03),
  kc(T_PAN1, C_B1, "io"),                                                   // anda pela calçada até B (com borrão)
  kc(T_HOL - 0.04, C_B1, "l", 0, 8, -6, 0.1),
  kc(T_HOL + 0.3, C_B2, "o"),                                               // «Pra ele»: o holerite
  kc(T_SEG - 0.05, C_B2, "l", 0, 4, -4, 0.05),
  kc(T_SEG + 0.35, C_B3, "o"),                                              // «a segunda parcela»
  kc(T_VEM - 0.05, C_B3, "l", 0, 2, -2, 0.04),
  kc(T_VEM + 0.35, C_B4, "o"),                                              // «vem pela metade»: os descontos
];
cam.push(kc(T_MERG, C_B4, "l", 0, 2, -3, 0.04));
const c0 = camAt(cam, T_MERG);
cam.push(...mergulho(T_MERG + 0.01, T_FIN, [c0[1], c0[2]], c0[3], JAN_C, D_J, JAN_HP, 8, (2 * FRAME.H2) / SOCO));

// =====================================================================================================================
// camadas e planos
// =====================================================================================================================
const FONE = { ...Hz(<Fone />, FO_C, D_FO, FO.w, FO.h, C_E2[2]), from: T_FONE, to: T_PAN1, mv: voa(cam, FO_C, D_FO, E_FONE, D_E, T_FONE, T_FONE + 0.32) };
const HOLERITE = { ...Hz(<Holerite />, HO_C, D_HO, HO.w, HO.h, C_B2[2]), from: T_HOL, mv: voa(cam, HO_C, D_HO, B_PAPEL, D_B, T_HOL, T_HOL + 0.34, 0.08) };
// a janela do guichê sobre o «INSS»: abre do miolo das letras para fora (máscara redonda que cresce até cobrir os cantos
// no penúltimo quadro), com o mesmo guichê, na mesma escala, que as letras já mostram; no corte ela enche o quadro
const Revela: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const NOW = useNow(), r = 10 + 145 * lin(NOW, T_JANELA, FIM4 - 0.01);
  const m = `radial-gradient(ellipse 50% 50% at 50% 50%, #000 ${r.toFixed(1)}%, transparent ${(r + 28).toFixed(1)}%)`;
  return <div style={{ position: "relative", WebkitMaskImage: m, maskImage: m }}>{children}</div>;
};
const JAN0 = janelaL(GUI, [], JAN_C[0], JAN_C[1], D_J, JAN_HP, JAN_A, { moldura: "nenhuma" });
const JANELA: Layer = { ...JAN0, html: <Revela>{JAN0.html}</Revela>, from: T_JANELA, mv: (tt) => ({ o: outC(lin(tt, T_JANELA, T_JANELA + 0.1)) }) };
// a rua: nítida no 1º quadro (igual à janela do capítulo 3, que é a pintura inteira), com o desfoque de profundidade depois
const rua = (): Layer[] => [...nitido(fatias(REA)).map((l) => ({ ...l, to: A4 + 0.3 })), ...fatias(REA).map((l) => ({ ...l, from: A4 + 0.3, sharp: false }))];
const ATM = { poeira: 12, seed: 413, de: A4, raios: { x: 0.86, ang: -22, cor: "rgba(255,214,150,.5)", forca: 0.3 } };
const borraPan = (tt: number) => sino(tt, T_PAN0 + 0.04, T_CUT, T_PAN1 - 0.02, 26);
const foco = (tt: number) => (tt < T_CUT ? D_E : D_B);
const sE: Shot = { a: A4, b: T_CUT, fade: 0, hits: [T_ZERO], tone: "url(#c4a)", cam, focus: foco, atmos: ATM,
  layers: [fonteL("c4a", cam, borraPan), ...rua(), eE, bB, CARD_E, FONE] };
const camadasB = (): Layer[] => [...fatias(REA), eE, bB, FONE, CARD_B, HOLERITE, JANELA];
const sB: Shot = { a: T_CUT, b: T_MERG, fade: 0, hits: [T_ZERO, T_FORA], tone: "url(#c4b)", cam, focus: foco, atmos: { ...ATM, de: undefined },
  layers: [fonteL("c4b", cam, borraPan), ...camadasB()] };
// o mesmo plano sem poeira nem raios, que entra dissolvendo no começo do mergulho: no corte as letras são o guichê limpo
const sB2: Shot = { a: T_MERG, b: FIM4, fade: 0.24, hits: [T_FORA], cam, focus: foco,
  layers: [{ html: <style>{FONTE}</style>, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true }, ...camadasB()] };

export const SHOTS: Shot[] = [sE, sB, sB2];
export const SONDA = { C_E1, C_E2, C_E3, C_E3b, C_E4, C_E5, C_B1, C_B2, C_B3, C_B4, FO_C, HO_C, JAN_C, JAN_HP, D_J, SOCO, T_MERG, T_FIN, T_PAN0, T_PAN1, T_CUT, R_E, R_B, cam, JANELA };
