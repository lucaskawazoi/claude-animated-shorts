import { t, fim, SEC } from "./dec-base";
// Capítulo 2 de «A 2ª parcela do 13º» (Quem Paga?, em pé, filme em camadas, 18/12): 19,788 → 40,977 (p4 e p5 inteiros).
// Um plano só, na máquina que divide o dinheiro (cen-divisao, fria), com a câmera pousando a cada batida.
// A · p4 «Calma, que é conta»: entra no quadro 0 da máquina em z = 0 (o capítulo 1 mergulha na janelinha do envelope que mostra
//     isso), ninguém nos primeiros 0,3 s. A câmera anda até o cubo; a etiqueta «13º» pula no cano de cima. O motoboy E entra pela
//     esquerda lendo o papel (q-e-holerite). «A primeira parcela»: o 2º tubo acende (o 1º tubo da explicação, selo «1ª») e o
//     cartão «1ª PARCELA / = METADE / SEM DESCONTO» cai sobre ele; em «nenhum» a mão A dá o visto com a caneta vermelha.
//     «A segunda»: o tubo grande acende (selo «2ª»), o visor redondo aparece no balde dele e E atravessa para a direita; em
//     «dezoito» o calendário «ATÉ 18 DEZ» cai e a caneta circula o 18; em «conta do 13º inteiro» o cartão «2ª PARCELA / PAGA OS
//     DESCONTOS / DO 13º INTEIRO» (impacto em «inteiro:», a caneta sublinha). «o INSS» e «o Imposto de Renda»: duas bocas descem
//     por mangueiras com as placas e puxam notas do tubo grande; E grita. «descontados todos dela»: a sucção aperta.
// B · p5 «A novidade deste ano»: a placa do INSS sobe, a régua de salário sobe à esquerda com as três faixas (verde «ATÉ R$ 5.000
//     · IR ZERO», amarela «ATÉ R$ 7.350 · IR MENOR», cinza «ACIMA · IGUAL») e a etiqueta «Lei 15.270/2025 · vale para o 13º».
//     «cinco mil»: a verde enche; «não» (impacto): a boca do IR fecha, E comemora; «13º.»: etiqueta «ZERO» na boca. «sete mil…»:
//     a amarela enche e a boca abre pela metade; «Acima disso, nada» (impacto): a cinza enche e a boca abre toda.
//     Saída: a câmera mergulha no visor redondo do balde do tubo grande, que mostra a cozinha (cen-cozinha) como o capítulo 3 a
//     abre (z = 0, sem gente): no instante 40,977 o vidro enche o quadro.
// Impactos: «inteiro:», «não», «nada».
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt, impacto, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, Wc, fatias, nitido, FONT, useNow, lin, DIM, asp } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mvW, Doc, Hw } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A2 = SEC.p4.start, B2 = SEC.p5.end;
const T_CONTA = t("p4", "conta."), T_PRIMEIRA = t("p4", "primeira"), T_PARCELA = t("p4", "parcela"), T_METADE = t("p4", "metade");
const T_SEM = t("p4", "sem"), T_NENHUM = t("p4", "nenhum."), T_SEGUNDA = t("p4", "segunda"), T_DEZOITO = t("p4", "dezoito");
const T_CONTA2 = t("p4", "conta", 2), T_13 = t("p4", "13º"), T_INTEIRO = t("p4", "inteiro:"), T_INSS = t("p4", "INSS");
const T_IMPOSTO = t("p4", "Imposto"), T_DESC = t("p4", "descontados"), T_DELA = t("p4", "dela.");
const T_NOV = t("p5", "novidade"), T_ANO = t("p5", "ano:"), T_CINCO = t("p5", "cinco"), T_NAO = t("p5", "não"), T_13B = t("p5", "13º.");
const T_SETE = t("p5", "sete"), F_CINQ = fim("p5", "cinquenta,"), T_PAGA2 = t("p5", "paga", 2), T_ACIMA = t("p5", "Acima"), T_NADA = t("p5", "nada");
const HITS = [T_INTEIRO, T_NAO, T_NADA];
const T_MERG = 40.12, T_FIM_M = B2 - 0.07;    // o mergulho termina 2 quadros antes do corte: os dois últimos já são a cozinha

// =====================================================================================================================
// cena, profundidades e utilitários (de min2.tsx)
// =====================================================================================================================
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);   // quadro 0 do capítulo 3
const D_M = 13.8, D_V = 13.79, D_E = 13.75;   // peças da máquina (a máquina e o chão de E são a fatia p3, d = 13,87); visor; E
const PP = (px: number, py: number, d = D_M): V2 => Wc(DIV, px, py, d);
// camada HTML desenhada em px da pintura (1 px de desenho = 1 px da pintura) no retângulo x0..x1 × y0..y1
const Hpin = (el: React.ReactNode, x0: number, y0: number, x1: number, y1: number, d = D_M, extra: Partial<Layer> = {}): Layer =>
  Hw(el, PP((x0 + x1) / 2, (y0 + y1) / 2, d), d, pw(DIV, x1 - x0, d), pw(DIV, y1 - y0, d), x1 - x0, y1 - y0, extra);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const io = (p: number) => { const x = clamp(p); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
// e-comemora: a «cabeça» medida (0,108) é o punho erguido; a cabeça de verdade fica em ≈ 0,45 da largura
const CAB: Record<string, number> = { "e-comemora": 0.45 };
const cabX = (src: string) => CAB[src] ?? (DIM[src]?.head ? DIM[src].head![0] : 0.5);
type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, o: Partial<Layer> & { anda?: (tt: number) => Mv } = {}): Layer => {
  const { anda, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), fl = o.flip ? -1 : 1;
  const cab = (src: string) => -fl * (cabX(src) - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    ...resto,
    mv: mvW(d, (tt) => { const m = anda?.(tt) ?? {}; return { ...m, dx: cab(qual(poses, tt)) + (m.dx ?? 0) }; }),
  };
};
// camada presa à tela: path dá o centro (x, y) e a altura h em px do quadro, girada rot, opacidade o
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });
// poeira fria com entrada e saída (a do motor não sai: no fim do mergulho ela passaria rente à lente)
const poeira = (n: number, seed: number, a: number, b: number, cor = "205,228,255", ds = [7, 11, 17]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 6, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.85), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.3 + 0.6 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// pulo de entrada (0 → 1,12 → 1)
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
const caminhoPula = (x: number, y: number, h: number, a: number, b: number, rot = 0, sai: 1 | -1 = 1) => (tt: number) => {
  const e = pulo(tt, a), q = Math.pow(lin(tt, b, b + 0.28), 2);
  return { x: x + sai * q * 900, y: y - q * 260, h: h * Math.max(0.001, e), rot: rot + sai * q * 16, o: tt < a ? 0 : 1 - lin(tt, b + 0.18, b + 0.28) };
};

// =====================================================================================================================
// papéis e peças por código
// =====================================================================================================================
const TINTA = "#1c1a17", VERDE = "#14823a", AZUL = "#2b5f8a", VERMELHO = "#b3261e";
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.55)", color: TINTA, position: "relative", overflow: "visible" };
const Pilula: React.FC<{ txt: string; bg: string; fs: number; cor?: string }> = ({ txt, bg, fs, cor = "#fff" }) => (
  <div style={{ ...BALOO, display: "inline-block", background: bg, color: cor, borderRadius: 999, padding: `${fs * 0.12}px ${fs * 0.5}px 0`, fontSize: fs, lineHeight: 1.15, whiteSpace: "nowrap" }}>{txt}</div>
);
const centro = (top: number, el: React.ReactNode, s = 1) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}><div style={{ transform: `scale(${s})` }}>{el}</div></div>
);

// a mão de quem narra (A) com a caneta vermelha: a ponta da caneta em (x, y); espelho = a mão vem da esquerda
const Mao: React.FC<{ x: number; y: number; o?: number; esp?: boolean; k?: number }> = ({ x, y, o = 1, esp, k = 1 }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    <g transform={`translate(${x} ${y}) scale(${esp ? -k : k} ${k}) rotate(28)`}>
      <rect x={-64} y={-262} width={86} height={104} rx={16} fill="#2f4a6a" stroke="#16202c" strokeWidth={5} transform="rotate(-10)" />
      <polygon points="-9,-24 9,-24 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      <rect x={-11} y={-178} width={22} height={156} rx={6} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
      <rect x={-11} y={-178} width={22} height={28} rx={5} fill="#8a1010" />
      <path d="M -10 -62 C -58 -66, -82 -112, -66 -152 C -50 -190, 16 -192, 32 -154 C 44 -122, 32 -84, 12 -66 Z" fill="#f2c7a0" stroke="#3a2418" strokeWidth={5} />
      <path d="M 12 -66 C 22 -56, 18 -36, 6 -34 C -4 -33, -9 -46, -7 -60" fill="#f2c7a0" stroke="#3a2418" strokeWidth={5} />
      <path d="M -44 -146 C -24 -128, 8 -128, 26 -138" fill="none" stroke="#3a2418" strokeWidth={4} opacity={0.55} />
    </g>
  </svg>
);
// traço da caneta (polilinha) de t0 a t0 + dur; a mão chega 0,25 s antes, segue a ponta e sai depois
const Traco: React.FC<{ pts: V2[]; t0: number; dur: number; esp?: number; cor?: string; mao?: boolean }> = ({ pts, t0, dur, esp = 12, cor = "#d11a1a", mao = true }) => {
  const NOW = useNow();
  if (NOW < t0 - 0.25) return null;
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const L = segs.reduce((a, b) => a + b, 0), p = io((NOW - t0) / dur);
  let resto = p * L, cur: V2 = pts[0];
  for (let i = 0; i < segs.length; i++) {
    if (resto <= segs[i]) { const u = segs[i] ? resto / segs[i] : 0; cur = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; break; }
    resto -= segs[i]; cur = pts[i + 1];
  }
  const chega = 1 - outC(clamp((NOW - (t0 - 0.25)) / 0.25)), sai = clamp((NOW - t0 - dur - 0.12) / 0.3);
  const d = "M " + pts.map((q) => `${q[0]} ${q[1]}`).join(" L ");
  return (
    <>
      <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p > 0 ? <path d={d} fill="none" stroke={cor} strokeWidth={esp} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${p * L} ${L + 20}`} /> : null}
      </svg>
      {mao && sai < 1 ? <Mao x={cur[0] + 260 * chega + 220 * sai} y={cur[1] + 320 * chega + 280 * sai} o={1 - sai} k={0.9} /> : null}
    </>
  );
};
const elipse = (cx: number, cy: number, rx: number, ry: number, n = 40, a0 = -110, volta = 1.12): V2[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (i / n) * 360 * volta) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as V2; });

// ---------- cartão 1 «1ª PARCELA = METADE · SEM DESCONTO», sobre o primeiro tubo ----------
const C1 = { dw: 760, dh: 470 }, T_C1 = T_PARCELA - 0.02, T_C1_SAI = T_SEGUNDA - 0.06;
const Cartao1: React.FC = () => {
  const NOW = useNow(), m = pulo(NOW, T_METADE - 0.03), s = pulo(NOW, T_SEM - 0.03);
  return (
    <div style={{ ...CARTAO, width: C1.dw, height: C1.dh }}>
      {centro(24, <Pilula txt="1ª PARCELA" bg={AZUL} fs={66} />)}
      {m > 0 ? centro(128, <div style={{ fontSize: 140, lineHeight: 1.05, whiteSpace: "nowrap" }}>= METADE</div>, m) : null}
      {s > 0 ? centro(322, <Pilula txt="SEM DESCONTO" bg={VERDE} fs={72} />, s) : null}
      <Traco pts={[[598, 372], [640, 420], [736, 300]]} t0={T_NENHUM - 0.02} dur={0.3} esp={16} />
    </div>
  );
};

// ---------- calendário «ATÉ 18 DEZ» (obj-calendario, 845 × 1187) em «dezoito»; a caneta circula o 18 ----------
const CAL = { dw: 330, dh: 463 }, T_CAL = T_DEZOITO - 0.12, T_CAL_SAI = T_INSS - 0.14;
const Calendario: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh }}>
    <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh, filter: "drop-shadow(0 12px 14px rgba(0,0,0,.5))" }} />
    <div style={{ position: "absolute", left: 24, top: 111, width: 282, height: 37, display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 32, lineHeight: 1, color: "#fff", letterSpacing: 2 }}>DEZEMBRO</div>
    <div style={{ position: "absolute", left: 14, top: 156, width: 301, height: 293, background: "#fbf6ea", borderRadius: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...BALOO, color: TINTA }}>
      <div style={{ fontSize: 54, lineHeight: 1, color: "#5b5446" }}>ATÉ</div>
      <div style={{ fontSize: 172, lineHeight: 0.92, color: "#c81e1e" }}>18</div>
      <div style={{ fontSize: 64, lineHeight: 1 }}>DEZ</div>
    </div>
    <Traco pts={elipse(165, 300, 112, 88)} t0={T_DEZOITO + 0.1} dur={0.45} esp={11} />
  </div>
);

// ---------- cartão 2 «2ª PARCELA PAGA OS DESCONTOS DO 13º INTEIRO» ----------
// 17/12 (crítico do v1): com 900 px de largura e o soco de 1,14× do impacto em «inteiro:» ele saía dos 2/3 do meio e era
// cortado pela borda na saída para a esquerda. Agora 560 px em 4 linhas: girado 2° e no pico do soco (1,137× + tremor de
// ≈ 20 px) ocupa x 195–885; sai encolhendo no lugar, sem andar para a borda.
const C2 = { dw: 560, dh: 380 }, T_C2 = T_CONTA2 - 0.06, T_C2_SAI = T_INSS - 0.1;
const Cartao2: React.FC = () => (
  <div style={{ ...CARTAO, width: C2.dw, height: C2.dh }}>
    {centro(18, <Pilula txt="2ª PARCELA" bg={AZUL} fs={54} />)}
    {centro(92, <div style={{ fontSize: 72, lineHeight: 1.0, whiteSpace: "nowrap" }}>PAGA OS</div>)}
    {centro(166, <div style={{ fontSize: 72, lineHeight: 1.0, whiteSpace: "nowrap" }}>DESCONTOS</div>)}
    {centro(244, <div style={{ fontSize: 74, lineHeight: 1.0, whiteSpace: "nowrap", color: VERMELHO }}>DO 13º INTEIRO</div>)}
    <Traco pts={[[44, 338], [280, 333], [516, 340]]} t0={T_13 - 0.02} dur={0.55} esp={12} />
  </div>
);
// saída no lugar: encolhe para o centro em 0,24 s e some (nada anda para a borda)
const caminhoSome = (x: number, y: number, h: number, a: number, b: number, rot = 0) => (tt: number) => {
  const e = pulo(tt, a), q = Math.pow(lin(tt, b, b + 0.24), 2);
  return { x, y: y + q * 30, h: h * Math.max(0.001, e * (1 - 0.85 * q)), rot: rot - q * 8, o: tt < a ? 0 : 1 - lin(tt, b + 0.14, b + 0.24) };
};

// ---------- régua de salário (p5): três faixas que enchem de baixo para cima; a mão aponta a faixa falada ----------
const RG = { dw: 450, dh: 900 }, T_RG = T_NOV - 0.06, T_RG_SAI = T_MERG;
const FX = [
  { y0: 500, y1: 860, cor: "#22a24a", fundo: "#d5efd9", t0: T_CINCO - 0.05, t1: T_NAO, l: ["ATÉ", "R$ 5.000", "IR ZERO"] },
  { y0: 280, y1: 500, cor: "#e8b417", fundo: "#f6ecc6", t0: T_SETE - 0.05, t1: F_CINQ, l: ["ATÉ", "R$ 7.350", "IR MENOR"] },
  { y0: 80, y1: 280, cor: "#8c9095", fundo: "#e4e5e6", t0: T_ACIMA - 0.05, t1: T_NADA + 0.08, l: ["ACIMA", "IGUAL"] },
];
const Regua: React.FC = () => {
  const NOW = useNow();
  const ativa = NOW >= FX[2].t0 ? 2 : NOW >= FX[1].t0 ? 1 : 0;
  const mira = (FX[ativa].y0 + FX[ativa].y1) / 2, ant = ativa > 0 ? (FX[ativa - 1].y0 + FX[ativa - 1].y1) / 2 : mira;
  const yMao = ant + (mira - ant) * outC(lin(NOW, FX[ativa].t0 - 0.1, FX[ativa].t0 + 0.15));
  const chega = 1 - outC(lin(NOW, FX[0].t0 - 0.35, FX[0].t0 - 0.05)), sai = lin(NOW, T_RG_SAI - 0.1, T_RG_SAI + 0.1);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(255,253,246,.97)", borderRadius: 24, border: `6px solid ${TINTA}`, boxShadow: "0 18px 40px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 22, top: 18, fontSize: 44, lineHeight: 1, color: "#5b6670", whiteSpace: "nowrap" }}>SALÁRIO</div>
      <div style={{ position: "absolute", left: 22, top: 80, width: 84, height: 780, borderRadius: 14, background: "#ebe5d6", border: `5px solid ${TINTA}`, boxSizing: "border-box", overflow: "hidden" }}>
        {FX.map((f, i) => {
          const e = outC(lin(NOW, f.t0, f.t1)), alt = (f.y1 - f.y0) * e;
          return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: f.y1 - 80 - alt, height: alt, background: f.cor, boxShadow: e > 0 && e < 1 ? `0 0 18px ${f.cor}` : undefined }} />;
        })}
        {FX.slice(0, 2).map((f, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: f.y0 - 82, height: 4, background: TINTA, opacity: 0.6 }} />)}
      </div>
      {FX.map((f, i) => {
        const e = lin(NOW, f.t0, f.t0 + 0.2), cy = (f.y0 + f.y1) / 2, n = f.l.length;
        return (
          <div key={i} style={{ position: "absolute", left: 120, right: 12, top: cy - (n === 3 ? 100 : 66), borderRadius: 16, padding: "8px 0 4px", background: e > 0 ? f.fundo : "transparent",
            opacity: 0.38 + 0.62 * e, transform: `scale(${1 + 0.08 * Math.sin(Math.PI * e)})`, textAlign: "center", whiteSpace: "nowrap" }}>
            {f.l.map((s, k) => <div key={k} style={{ fontSize: k === 1 || n === 2 && k === 0 ? 66 : 50, lineHeight: 1.08, color: k === f.l.length - 1 && n === 3 ? (i === 0 ? VERDE : "#9a6c00") : TINTA }}>{s}</div>)}
          </div>
        );
      })}
      {sai < 1 && NOW > FX[0].t0 - 0.35 ? <Mao x={14 - 260 * chega - 200 * sai} y={yMao + 300 * chega + 200 * sai} o={1 - sai} esp k={0.9} /> : null}
    </div>
  );
};
const LEI = { dw: 380, dh: 100 }, T_LEI = T_ANO - 0.02;
const Lei: React.FC = () => (
  <div style={{ ...BALOO, width: LEI.dw, height: LEI.dh, borderRadius: 18, background: "rgba(28,26,23,.92)", color: "#f4efe2", border: "3px solid #f4efe2", boxSizing: "border-box",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>
    <div style={{ fontSize: 38, lineHeight: 1.1 }}>Lei 15.270/2025</div>
    <div style={{ fontSize: 32, lineHeight: 1.1, color: "#bfe6c6" }}>vale para o 13º</div>
  </div>
);

// ---------- peças da máquina, em px da pintura (camadas na frente da fatia p3) ----------
// etiqueta «13º» no cano de cima (o dinheiro que entra é o 13º)
const T_TAG = A2 + 0.33, T_TAG_SAI = T_METADE - 0.36;   // sai antes de a câmera descer (senão é cortada pelo alto)
const Tag13: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_TAG) * (1 - outC(lin(NOW, T_TAG_SAI, T_TAG_SAI + 0.14)));
  return <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${e}) rotate(-6deg)` }}>
    <div style={{ ...BALOO, background: "#fffdf6", border: `4px solid ${TINTA}`, borderRadius: 14, padding: "6px 16px 0", fontSize: 50, lineHeight: 1.05, color: TINTA, boxShadow: "0 6px 14px rgba(0,0,0,.55)" }}>13º</div>
  </div>;
};
// selo redondo «1ª» / «2ª» preso no tubo
const Selo: React.FC<{ txt: string; t0: number }> = ({ txt, t0 }) => {
  const NOW = useNow(), e = pulo(NOW, t0);
  return <div style={{ position: "absolute", inset: 4, borderRadius: "50%", background: "#ffd84a", border: `4px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center",
    justifyContent: "center", transform: `scale(${e}) rotate(${-10 + 10 * clamp((NOW - t0) / 0.3)}deg)`, boxShadow: "0 5px 12px rgba(0,0,0,.5)", ...BALOO, fontSize: 40, lineHeight: 1, color: TINTA, paddingTop: 5 }}>{txt}</div>;
};
// luz correndo dentro do tubo (o dinheiro descendo): faixa larga translúcida + traços claros que descem
const TUBO_B = "M 442 420 C 436 500, 402 590, 398 690 L 396 806";
const TUBO_D = "M 566 432 C 640 432, 700 470, 700 600 L 700 796";
const TB = { x0: 330, y0: 400, x1: 770, y1: 830 };
const Tubos: React.FC = () => {
  const NOW = useNow();
  const b = clamp((NOW - T_PRIMEIRA) / 0.25) * (1 - lin(NOW, T_SEGUNDA + 0.3, T_SEGUNDA + 0.7));
  const dd = clamp((NOW - T_SEGUNDA) / 0.25) * (1 - 0.55 * lin(NOW, T_INSS, T_INSS + 0.5));
  const off = -NOW * 160;
  const tubo = (d: string, w: number, o: number) => o <= 0 ? null : (
    <g opacity={o}>
      <path d={d} fill="none" stroke="rgba(150,225,255,.32)" strokeWidth={w} strokeLinecap="round" />
      <path d={d} fill="none" stroke="rgba(235,250,255,.85)" strokeWidth={w * 0.28} strokeLinecap="round" strokeDasharray="22 38" strokeDashoffset={off} />
    </g>
  );
  return <svg width={TB.x1 - TB.x0} height={TB.y1 - TB.y0} viewBox={`${TB.x0} ${TB.y0} ${TB.x1 - TB.x0} ${TB.y1 - TB.y0}`} style={{ position: "absolute", left: 0, top: 0 }}>
    {tubo(TUBO_B, 54, b)}{tubo(TUBO_D, 84, dd)}
  </svg>;
};

// boca que puxa dinheiro: mangueira que desce do alto, bico com duas mandíbulas que abrem (ab = 1) e fecham (ab = 0);
// notas saem do tubo grande e entram entre as mandíbulas. Coordenadas da pintura; (ox, oy) = canto da camada.
type BocaG = { ox: number; oy: number; w: number; h: number; hx: number; ny: number; mx: number; L: 1 | -1; nome: string; t0: number; ab: (tt: number) => number; seed: number };
const TUBO_X = 700;
const Boca: React.FC<{ g: BocaG }> = ({ g }) => {
  const NOW = useNow(), a = NOW - g.t0;
  if (a < 0) return null;
  const dy = -950 * (1 - outC(clamp(a / 0.35))) - (a > 0.35 ? 14 * Math.exp(-7 * (a - 0.35)) * Math.sin(24 * (a - 0.35)) : 0);
  const X = (x: number) => x - g.ox, Y = (y: number) => y - g.oy, L = g.L;
  const ab = clamp(g.ab(NOW)), th = 30 * ab;                                     // meia abertura da boca, graus
  const J = 46, xn0 = g.hx + L * 28, xh = g.mx - L * J;                         // fim da curva da mangueira; dobradiça das mandíbulas
  const hose = `M ${X(g.hx)} ${Y(-300)} L ${X(g.hx)} ${Y(g.ny - 28)} Q ${X(g.hx)} ${Y(g.ny)} ${X(xn0)} ${Y(g.ny)}`;
  const id = `lat${g.seed}`;
  const jaw = (s: 1 | -1) => {   // s = -1 de cima, +1 de baixo
    const pts = [[0, s * 3], [L * J, s * 3], [L * (J - 6), s * 26], [0, s * 29]].map(([x, y]) => `${x},${y}`).join(" ");
    const dentes = [9, 21, 33].map((x) => `${L * x},${s * 3} ${L * (x + 5)},${-s * 6} ${L * (x + 10)},${s * 3}`);
    return (
      <g transform={`translate(${X(xh)} ${Y(g.ny)}) rotate(${-L * s * -th})`}>
        {dentes.map((p, k) => <polygon key={k} points={p} fill="#f4f1e8" stroke="#2a1a0c" strokeWidth={1.5} />)}
        <polygon points={pts} fill={`url(#${id})`} stroke="#2a1a0c" strokeWidth={2.5} />
      </g>
    );
  };
  const speed = 1.5 * (1 + 0.9 * lin(NOW, T_DESC, T_DESC + 0.3));
  const notas = ab < 0.08 || a < 0.4 ? [] : Array.from({ length: 9 }, (_, i) => {
    if (r01(i, g.seed + 9) > ab + 0.05) return null;
    const ph = (((a - 0.4) * speed + i / 9) % 1 + 1) % 1;
    const S: V2 = [TUBO_X - L * 14 + (r01(i, g.seed) - 0.5) * 24, g.ny - 110 + r01(i, g.seed + 1) * 200], E: V2 = [g.mx - L * 6, g.ny];
    const C: V2 = [(S[0] + E[0]) / 2 - L * 30, Math.min(S[1], E[1]) - 40 - 40 * r01(i, g.seed + 2)];
    const u = ph, x = (1 - u) * (1 - u) * S[0] + 2 * u * (1 - u) * C[0] + u * u * E[0], y = (1 - u) * (1 - u) * S[1] + 2 * u * (1 - u) * C[1] + u * u * E[1];
    const k = 1 - 0.55 * u * u, o = clamp(u / 0.12) * (1 - lin(u, 0.86, 1));
    return <g key={i} transform={`translate(${X(x)} ${Y(y)}) rotate(${(i % 2 ? 1 : -1) * u * 420 + 20 * i}) scale(${k})`} opacity={o}>
      <rect x={-17} y={-9} width={34} height={18} rx={2} fill={i % 2 ? "#dfe9d3" : "#e9dcae"} stroke="#4d5e52" strokeWidth={1.5} />
      <circle cx={0} cy={0} r={5} fill="none" stroke="#4d5e52" strokeWidth={1.2} />
    </g>;
  });
  return (
    <svg width={g.w} height={g.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0cf82" /><stop offset="0.5" stopColor="#b8893a" /><stop offset="1" stopColor="#7a5418" /></linearGradient></defs>
      <g transform={`translate(0 ${dy})`}>
        <path d={hose} fill="none" stroke="#22282e" strokeWidth={40} strokeLinecap="butt" />
        <path d={hose} fill="none" stroke="#5d666f" strokeWidth={32} strokeDasharray="5 8" />
        <path d={hose} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth={5} transform={`translate(${-L * 9} 0)`} />
        <polygon points={`${X(xn0) - L * 4},${Y(g.ny - 20)} ${X(xh)},${Y(g.ny - 30)} ${X(xh)},${Y(g.ny + 30)} ${X(xn0) - L * 4},${Y(g.ny + 20)}`} fill={`url(#${id})`} stroke="#2a1a0c" strokeWidth={2.5} />
        <polygon points={`${X(xh)},${Y(g.ny)} ${X(xh + L * J * Math.cos((th * Math.PI) / 180))},${Y(g.ny - (J + 2) * Math.sin((th * Math.PI) / 180))} ${X(xh + L * J * Math.cos((th * Math.PI) / 180))},${Y(g.ny + (J + 2) * Math.sin((th * Math.PI) / 180))}`} fill="#140c07" />
        {jaw(-1)}{jaw(1)}
        <text x={X((xn0 + xh) / 2 - L * 2)} y={Y(g.ny - 30)} fontFamily="Baloo" fontSize={g.nome.length > 2 ? 17 : 21} fill="#fff" stroke="#000" strokeWidth={4} paintOrder="stroke" textAnchor="middle">{g.nome}</text>
        {notas}
      </g>
    </svg>
  );
};
// placa pendurada por correntes (cai em t0, balança, sobe em sai): px da pintura
const Placa: React.FC<{ linhas: string[]; t0: number; sai?: number; w: number; h: number; fs: number; bg: string; cor: string }> = ({ linhas, t0, sai, w, h, fs, bg, cor }) => {
  const NOW = useNow(), a = Math.max(0, NOW - t0);
  if (NOW < t0) return null;
  const desce = (1 - outC(lin(NOW, t0, t0 + 0.3))) * -700 - (sai ? Math.pow(lin(NOW, sai, sai + 0.35), 2) * 1200 : 0);
  const rot = 10 * Math.exp(-2.6 * a) * Math.sin(8.5 * a);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={w * 0.28} y1={-500} x2={w * 0.3} y2={h * 0.42} stroke="#8a8f96" strokeWidth={3} strokeDasharray="7 4" />
        <line x1={w * 0.72} y1={-500} x2={w * 0.7} y2={h * 0.42} stroke="#8a8f96" strokeWidth={3} strokeDasharray="7 4" />
      </svg>
      <div style={{ position: "absolute", left: -60, right: -60, top: h * 0.4, display: "flex", justifyContent: "center" }}>
        <div style={{ ...BALOO, background: bg, color: cor, border: `4px solid ${TINTA}`, borderRadius: 8, padding: `${fs * 0.12}px ${fs * 0.35}px 0`, textAlign: "center", whiteSpace: "nowrap",
          boxShadow: "0 8px 16px rgba(0,0,0,.55)" }}>
          {linhas.map((s, k) => <div key={k} style={{ fontSize: fs, lineHeight: 1.08 }}>{s}</div>)}
        </div>
      </div>
    </div>
  );
};
// etiqueta verde «ZERO» na boca do IR fechada
const Zero: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const NOW = useNow(), e = pulo(NOW, t0), s = 1 - lin(NOW, t1, t1 + 0.15);
  if (NOW < t0 || s <= 0) return null;
  return <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${e * s}) rotate(-8deg)` }}>
    <div style={{ ...BALOO, background: "#22a24a", color: "#fff", border: `4px solid ${TINTA}`, borderRadius: 12, padding: "5px 14px 0", fontSize: 34, lineHeight: 1.05, boxShadow: "0 6px 12px rgba(0,0,0,.5)" }}>ZERO</div>
  </div>;
};

// ---------- o visor redondo (escotilha) no balde do tubo grande: mostra a cozinha como o capítulo 3 a abre ----------
// Desenho 1000 × 1000 = aro de RING_P px da pintura; vidro de WIN_P. No fim do mergulho o retângulo 9:16 inscrito no vidro
// (altura hR) tem 1920 px de tela e mostra a cozinha a 2400 px de altura, centrada: o quadro 0 do capítulo 3.
const VIS = { x: 708, y: 905 }, RING_P = 160, WIN_P = 120, DIAG = Math.hypot(1, 9 / 16);
const VD = 1000, VW = (VD * WIN_P) / RING_P, VHR = VW / DIAG, KH = (VHR * COZ.h) / (2 * 960), KW = (KH * COZ.W) / COZ.H;
const Visor: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_SEGUNDA - 0.02), luz = clamp((NOW - T_SEGUNDA) / 0.35);
  const vidro = 1 - lin(NOW, T_MERG + 0.15, T_FIM_M - 0.12);   // reflexo e tom frio do vidro somem antes do corte
  const m = (VD - VW) / 2;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${e})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "conic-gradient(from 20deg, #6f4a14, #f2cf6a, #9c6a1a, #f6d77c, #7a4d10, #e2b85a, #6f4a14)",
        boxShadow: "0 0 0 10px #2a1a08, 0 18px 40px rgba(0,0,0,.6)" }} />
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, r = (VD + VW) / 4; return (
        <div key={i} style={{ position: "absolute", left: VD / 2 + r * Math.cos(a) - 22, top: VD / 2 + r * Math.sin(a) - 22, width: 44, height: 44, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #fff1c4, #a77a2a 60%, #4a300a)" }} />); })}
      <div style={{ position: "absolute", left: m, top: m, width: VW, height: VW, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(circle, #6b4a2c 30%, #2a1a10 75%)" }}>
        <Img src={staticFile(`${FRAME.dir}${COZ.nome}.jpg`)} maxRetries={10} style={{ position: "absolute", left: VW / 2 - KW / 2, top: VW / 2 - KH / 2, width: KW, height: KH, opacity: luz,
          WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: `rgba(150,200,240,${0.22 * vidro + 0.5 * (1 - luz)})` }} />
        <div style={{ position: "absolute", left: VW * 0.16, top: VW * 0.1, width: VW * 0.5, height: VW * 0.26, borderRadius: "50%", opacity: 0.55 * vidro,
          background: "radial-gradient(ellipse, rgba(255,255,255,.75), rgba(255,255,255,0) 70%)", transform: "rotate(-30deg)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: `inset 0 0 ${40 * vidro}px ${20 * vidro}px rgba(10,20,30,${0.7 * vidro})` }} />
      </div>
    </div>
  );
};

// =====================================================================================================================
// gente: o motoboy E (lendo o papel), perto da máquina; atravessa para a direita em «A segunda»
// =====================================================================================================================
const E_X0 = 175, E_X1 = 878, E_Y = 1015, E_PH = 370;
const T_E_ENTRA = A2 + 0.32, T_E_VAI = T_SEGUNDA - 0.02, T_E_CHEGA = T_E_VAI + 0.85;
const E_POSES: Pose = [[0, "q-e-holerite"], [T_INSS + 0.02, "e-grita"], [T_DELA, "q-e-holerite"], [T_NAO, "e-comemora"], [T_SETE, "q-e-holerite"]];
const eX = (tt: number) => tt < T_E_VAI ? E_X0 - 220 * (1 - outC(lin(tt, T_E_ENTRA, T_E_ENTRA + 0.6))) : E_X0 + (E_X1 - E_X0) * io(lin(tt, T_E_VAI, T_E_CHEGA));
const eAnda = (tt: number): Mv => {
  const andando = (tt > T_E_ENTRA && tt < T_E_ENTRA + 0.6) || (tt > T_E_VAI && tt < T_E_CHEGA);
  const hop = (t0: number, h: number) => (tt > t0 && tt < t0 + 0.4 ? -Math.sin(Math.PI * lin(tt, t0, t0 + 0.4)) * h : 0);
  return { dx: pw(DIV, eX(tt) - E_X1, D_E), dy: (andando ? -Math.abs(Math.sin((tt - T_E_VAI) * 11)) * 14 : 0) + hop(T_METADE, 18) + hop(T_DEZOITO + 0.05, 14) + hop(T_NAO, 46),
    rot: andando ? 2.5 * Math.sin((tt - T_E_VAI) * 11) : 0 };
};

// =====================================================================================================================
// câmera
// =====================================================================================================================
const kp = (tt: number, px: number, py: number, z: number, e?: Key[5]): Key => K(tt, PP(px, py), z, 0, e);
const cam: Key[] = [
  K(A2, [0, 0], 0, 0),
  K(A2 + 0.14, [0, 0], 0, 0, "l"),                // quadro 0 parado (o mesmo da janelinha do envelope do capítulo 1)
  kp(T_CONTA + 0.2, 500, 560, 1.0, "io"),         // «Calma, que é conta»: anda até o cubo (a etiqueta 13º)
  kp(T_PRIMEIRA - 0.05, 492, 575, 1.12, "l"),
  kp(T_METADE + 0.2, 380, 700, 2.5, "io"),        // «A primeira parcela»: o tubo aceso, o cartão, E lendo
  kp(T_SEM - 0.05, 384, 694, 2.62, "l"),
  kp(T_SEM + 0.3, 388, 700, 2.8, "o"),            // «sem desconto»
  kp(T_SEGUNDA - 0.1, 392, 702, 2.86, "l"),
  kp(T_SEGUNDA + 0.55, 680, 682, 2.2, "io"),      // «A segunda»: anda para o tubo grande (alto o bastante para a beirada
  kp(T_DEZOITO + 0.2, 676, 676, 2.32, "o"),       //  direita da fatia da frente, a mesa, ficar abaixo do quadro); o calendário
  kp(T_CONTA2 + 0.1, 680, 680, 2.42, "l"),
  kp(T_INTEIRO, 682, 684, 2.58, "o"),             // «inteiro:»
  kp(T_INSS - 0.05, 684, 680, 2.6, "l"),
  kp(T_INSS + 0.45, 690, 640, 1.9, "io"),         // as bocas descem: recua e sobe
  kp(T_IMPOSTO + 0.3, 700, 636, 2.0, "l"),
  kp(T_DESC + 0.35, 705, 650, 2.38, "o"),         // «descontados»: chega perto
  kp(T_DELA + 0.2, 706, 655, 2.44, "l"),
  kp(T_NOV + 0.55, 680, 650, 1.6, "io"),          // p5: a régua à esquerda, a boca do IR e E à direita; alto: o mergulho
  kp(T_NAO + 0.12, 683, 652, 1.74, "o"),          //  desce até o visor sem mostrar a beirada direita da fatia da frente
  kp(T_SETE - 0.1, 685, 653, 1.84, "l"),          // «não»: a boca fecha
  kp(T_SETE + 0.35, 688, 655, 1.94, "io"),
  kp(T_MERG, 690, 656, 2.04, "l"),
];
const VIS_C = PP(VIS.x, VIS.y, D_V);
const HR0 = (WIN_P * DIV.h) / DIV.H / DIAG;    // altura (vista em z = 0) do retângulo 9:16 inscrito no vidro
{
  const c0 = camAt(cam, T_MERG);
  cam.push(...mergulhoJanela(T_MERG, T_FIM_M, [c0[1], c0[2]], c0[3], VIS_C, D_V, HR0, 9).slice(1));
}

// =====================================================================================================================
// camadas
// =====================================================================================================================
const D_P = 5.5;   // papéis presos à tela
const cartao1 = presa(cam, folha(<Cartao1 />, C1.dw, C1.dh, D_P, { from: T_C1, to: T_C1_SAI + 0.3 }), caminhoPula(560, 505, C1.dh, T_C1, T_C1_SAI, -2, 1));
// 17/12 (crítico do v1): o calendário caía de cima e saía subindo pelo selo (topo a ≈ 6%). Agora fica em y 310–730 (topo a
// 16%: no pico do soco de «inteiro:» o topo vai a ≈ 201 px = 10,5%), entra caindo só 120 px com o pulo e sai encolhendo no lugar.
const CAL_H = 420, CAL_X = 360, CAL_Y = 520;
const calPath = (tt: number) => {
  const a = Math.max(0, tt - T_CAL), cai = (1 - outC(lin(tt, T_CAL, T_CAL + 0.25))) * -120, e = pulo(tt, T_CAL), q = Math.pow(lin(tt, T_CAL_SAI, T_CAL_SAI + 0.24), 2);
  return { x: CAL_X, y: CAL_Y + cai + q * 30, h: CAL_H * Math.max(0.001, e * (1 - 0.85 * q)), rot: 9 * Math.exp(-2.4 * a) * Math.sin(8 * a) - q * 8,
    o: tt < T_CAL ? 0 : 1 - lin(tt, T_CAL_SAI + 0.14, T_CAL_SAI + 0.24) };
};
const calendario = presa(cam, folha(<Calendario />, CAL.dw, CAL.dh, D_P + 0.05, { from: T_CAL, to: T_CAL_SAI + 0.32 }), calPath);
const cartao2 = presa(cam, folha(<Cartao2 />, C2.dw, C2.dh, D_P - 0.05, { from: T_C2, to: T_C2_SAI + 0.3 }), caminhoSome(540, 990, C2.dh, T_C2, T_C2_SAI, 2));
const reguaPath = (tt: number) => {
  const sobe = 1 - outC(lin(tt, T_RG, T_RG + 0.4)), sai = Math.pow(lin(tt, T_RG_SAI, T_RG_SAI + 0.3), 2);
  return { x: 355 - 700 * sai, y: 800 + 1150 * sobe, h: RG.dh, rot: -6 * sai, o: 1 - lin(tt, T_RG_SAI + 0.2, T_RG_SAI + 0.3) };
};
const regua = presa(cam, folha(<Regua />, RG.dw, RG.dh, D_P, { from: T_RG, to: T_RG_SAI + 0.32 }), reguaPath);
const lei = presa(cam, folha(<Lei />, LEI.dw, LEI.dh, D_P - 0.02, { from: T_LEI, to: T_RG_SAI + 0.32 }), (tt) => {
  const e = pulo(tt, T_LEI), sai = Math.pow(lin(tt, T_RG_SAI, T_RG_SAI + 0.3), 2);
  return { x: 355 - 700 * sai, y: 292, h: LEI.dh * Math.max(0.001, e), o: 1 - lin(tt, T_RG_SAI + 0.2, T_RG_SAI + 0.3) };
});

// boca do INSS (à esquerda do tubo grande, aponta para a direita) e do IR (à direita, aponta para a esquerda)
const abIR = (tt: number) => (tt < T_NAO ? 1 : tt < T_PAGA2 ? 1 - outC(lin(tt, T_NAO, T_NAO + 0.12)) : tt < T_NADA ? 0.5 * outC(lin(tt, T_PAGA2, T_PAGA2 + 0.2)) : 0.5 + 0.5 * outC(lin(tt, T_NADA, T_NADA + 0.15)));
const G_INSS: BocaG = { ox: 520, oy: -200, w: 220, h: 920, hx: 573, ny: 662, mx: 664, L: 1, nome: "INSS", t0: T_INSS - 0.08, ab: () => 1, seed: 3 };
const G_IR: BocaG = { ox: 690, oy: -200, w: 200, h: 1000, hx: 832, ny: 722, mx: 738, L: -1, nome: "IR", t0: T_IMPOSTO - 0.08, ab: abIR, seed: 11 };

// o momento em que o aro do visor já cobre o quadro inteiro: dali em diante nada atrás dele aparece (e não se desenha)
const T_DESENHO = T_MERG + 0.2;   // provisório; recalculado abaixo com a camada do visor
// desenhado em VD × VD (não em px da pintura): o aro ocupa a camada inteira
const visorBase: Layer = Hw(<Visor />, PP(VIS.x, VIS.y, D_V), D_V, pw(DIV, RING_P, D_V), pw(DIV, RING_P, D_V), VD, VD, { from: T_SEGUNDA - 0.03 });
const soco = (tt: number) => { const { k } = impacto(HITS, tt); return 1 + 0.12 * k + 0.03 * Math.min(1, k / 0.1); };
// o soco de zoom do impacto em «nada» ainda vale ≈ 1% no corte: o visor encolhe o mesmo para o último quadro bater com a cozinha
const visor: Layer = { ...visorBase, mv: (tt) => ({ s: tt > T_NADA - 0.01 ? 1 / soco(tt) : 1 }) };
const T_RING = (() => {
  const cobre = (tt: number) => {
    const c = camAt(cam, tt), p = naTela(visor, tt, c);
    if (!p) return false;
    const R = (p.h / 2) * 0.97;
    return [[0, 0], [2 * FRAME.W2, 0], [0, 2 * FRAME.H2], [2 * FRAME.W2, 2 * FRAME.H2]].every(([x, y]) => Math.hypot(x - p.sx, y - p.sy) < R);
  };
  let tt = B2;
  for (let f = Math.floor(B2 * 30); f / 30 > T_MERG; f--) { if (!cobre(f / 30)) break; tt = f / 30; }
  return Math.max(T_DESENHO, tt - 1 / 30);
})();

const tag13 = Hpin(<Tag13 />, 540, 150, 640, 230, D_M, { from: T_TAG - 0.02, to: T_TAG_SAI + 0.16 });
const tubos = Hpin(<Tubos />, TB.x0, TB.y0, TB.x1, TB.y1, D_M + 0.02, { from: T_PRIMEIRA - 0.02, to: T_RING });
const selo1 = Hpin(<Selo txt="1ª" t0={T_PRIMEIRA} />, 362, 690, 434, 762, D_M - 0.01, { from: T_PRIMEIRA - 0.02, to: T_SEGUNDA + 0.8 });
const selo2 = Hpin(<Selo txt="2ª" t0={T_SEGUNDA} />, 664, 720, 736, 792, D_M - 0.01, { from: T_SEGUNDA - 0.02, to: T_RING });
const bocaINSS = Hpin(<Boca g={G_INSS} />, G_INSS.ox, G_INSS.oy, G_INSS.ox + G_INSS.w, G_INSS.oy + G_INSS.h, D_M, { from: G_INSS.t0, to: T_RING });
const bocaIR = Hpin(<Boca g={G_IR} />, G_IR.ox, G_IR.oy, G_IR.ox + G_IR.w, G_IR.oy + G_IR.h, D_M - 0.005, { from: G_IR.t0, to: T_RING });
const T_PL_SAI = T_NOV - 0.1;
const placaINSS = Hpin(<Placa linhas={["INSS"]} t0={T_INSS} sai={T_PL_SAI} w={170} h={130} fs={44} bg="#f2c230" cor={TINTA} />, 475, 400, 645, 530, D_M - 0.02, { from: T_INSS, to: T_PL_SAI + 0.4 });
// a do IR fica no terço do meio (centro em x 780 da pintura) e sobe no começo do mergulho (senão sai cortada pela direita)
const placaIR = Hpin(<Placa linhas={["IMPOSTO", "DE RENDA"]} t0={T_IMPOSTO} sai={T_MERG - 0.05} w={170} h={150} fs={28} bg="#f2c230" cor={TINTA} />, 695, 430, 865, 580, D_M - 0.02, { from: T_IMPOSTO, to: T_MERG + 0.4 });
const zero = Hpin(<Zero t0={T_13B} t1={T_PAGA2 - 0.05} />, 712, 752, 812, 800, D_M - 0.03, { from: T_13B, to: T_PAGA2 + 0.2 });

const eLayer = gente(DIV, E_POSES, E_X1, E_Y, D_E, E_PH, { flip: true, from: T_E_ENTRA, to: T_RING, anda: eAnda });

// o cenário: fatias nítidas no corte da entrada (a janelinha do capítulo 1 mostra a pintura nítida), depois as de foco
const fundo: Layer[] = [
  ...nitido(fatias(DIV)).map((l) => ({ ...l, to: A2 + 0.35 })),
  ...fatias(DIV).map((l) => ({ ...l, from: A2 + 0.1, to: T_RING, mv: (tt: number) => ({ o: clamp(lin(tt, A2 + 0.12, A2 + 0.34)) }) })),
];

const shot: Shot = {
  a: A2, b: B2, fade: 0, hits: HITS, cam, focus: D_M,
  layers: [FONT, ...fundo, ...poeira(14, 31, A2 + 0.25, T_MERG + 0.15),
    tubos, tag13, selo1, selo2, bocaINSS, bocaIR, placaINSS, placaIR, zero, visor, eLayer,
    cartao1, calendario, cartao2, regua, lei,
  ],
};

export const SHOTS: Shot[] = [shot];
export const SONDA = { cam, VIS_C, HR0, T_RING, visor, eLayer, regua, cartao1, cartao2, calendario };
