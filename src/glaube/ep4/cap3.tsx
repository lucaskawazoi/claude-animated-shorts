// Küster Konrad ep. 4, capítulo 3 (quadros 1530 → 2346, 51,0 → 78,2 s): «a cristandade quebra duas vezes».
//  s1  preto chapado → o foco acende numa igreja de papel (mapa da Europa atrás); rasga ao meio em «einmal», de novo em «zweimal»
//      (impacto 55,39); em «Alltag» os pedaços caem e a câmera cai junto para dentro de uma luz quente que enche o quadro.
//  s2  a cozinha (kueche) fatiada: três pilhas de bonequinhos de papel na mesa (1 boneco = 1 milhão), gota e mãos postas iguais
//      sobre cada uma; depois o papiro de Paulus e o contracheque lado a lado; mergulho (íris) na luz da luminária.
//  s3  a sacristia (sakristei): o Konrad prega «3 KIRCHEN = ?», os fios acendem até três cartões virados; mergulho no cartão 1
//      até o papel FOLHA encher a lente (costura com o cap. 4).
// Peças novas (só aqui): Igreja, Europa, Foco, Luz, Pilha, Zahl, Gota, Haende, Iris, Quadro (cartões e fios), Cartao1.
import React from "react";
import type { Layer, Shot } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow, Cena } from "../kit";
import type { V2 } from "../kit";
import { boneco, pose, pulo, vem } from "../boneco";
import { Lohnzettel, Papyrus, Q } from "./comum";

const s2w = (s: number, d: number) => (s * d) / 10;      // px de tela (câmera em z = 0) → mundo na profundidade d
const A = Q[2] / 30, B = Q[3] / 30;                       // 51,0 e 78,2
const CUT2 = 2226 / 30, A3 = 2227 / 30;                    // fim do mergulho na luminária (quadro 2226) e 1º quadro da sacristia
const LUZ = "#f8dc96";                                     // cor da luz que enche o quadro na costura s1 → s2
const zz = (zoom: number, d: number) => d * (1 - 1 / zoom); // z da câmera para dar `zoom` no plano d

// =====================================================================================================================
// s1 · a igreja de papel
// =====================================================================================================================
const jag = (frac: number, seed: number): [number, number][] =>
  Array.from({ length: 13 }, (_, i) => [frac * 100 + (((Math.sin(i * 12.9 + seed * 7.7) * 43758.5) % 1 + 1) % 1 - 0.5) * 7, (i / 12) * 100] as [number, number]);
const J1 = jag(0.5, 1), J2 = jag(0.27, 2);
const pts = (a: [number, number][]) => a.map(([x, y]) => `${x}% ${y}%`).join(", ");
const rev = (a: [number, number][]) => [...a].reverse();
const CLIP = {
  A: `polygon(0% 0%, ${pts(J2)}, 0% 100%)`,
  B: `polygon(${pts(J2)}, ${pts(rev(J1))})`,
  C: `polygon(${pts(J1)}, 100% 100%, 100% 0%)`,
};
// a igreja de papel recortado (viewBox 600 × 800): nave, torre com flecha e cruz, rosácea, portal e janelas vazadas
const IgrejaSvg: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 600 800" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d="M60 760 V420 L250 330 V240 L300 40 L350 240 V330 L540 420 V760 Z" fill={FACE} stroke={TINTA} strokeWidth={9} strokeLinejoin="round" />
    <path d="M300 40 V-10 M278 12 H322" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
    <path d="M250 330 H350 M60 420 H250 M350 420 H540" stroke={TINTA} strokeWidth={6} fill="none" />
    <circle cx={300} cy={430} r={62} fill={TINTA} /><circle cx={300} cy={430} r={42} fill={AMBAR} />
    <path d="M300 388 V472 M258 430 H342" stroke={TINTA} strokeWidth={7} />
    {[110, 170, 410, 470].map((x, i) => <path key={i} d={`M${x} 640 V540 a 22 22 0 0 1 44 0 V640 Z`} fill={TINTA} />)}
    <path d="M300 760 V650 a 62 62 0 0 1 0 0 M238 760 V660 a 62 62 0 0 1 124 0 V760 Z" fill={RUBI} stroke={TINTA} strokeWidth={7} />
    <path d="M276 196 V150 a 24 24 0 0 1 48 0 V196 Z" fill={TINTA} />
    <path d="M40 760 H560" stroke={TINTA} strokeWidth={9} strokeLinecap="round" />
  </svg>
);
// a igreja em três pedaços (A | B | C): rasga ao meio em 54,07 (C se afasta) e de novo em 55,39 (A se afasta de B); em 57,37 caem
const PEDACO: Record<"A" | "B" | "C", { dx: number; dy: number; rot: number; queda: number }> = {
  A: { dx: -92, dy: 14, rot: -9, queda: -1 }, B: { dx: 8, dy: 0, rot: 2, queda: 0.6 }, C: { dx: 58, dy: 6, rot: 4.5, queda: 1 } };
const mvPedaco = (k: "A" | "B" | "C") => (t: number) => {
  const e1 = outC(lin(t, 54.07, 54.3)), e2 = outC(lin(t, 55.39, 55.5)), fall = lin(t, 57.37, 57.85), f2 = fall * fall;
  const dx1 = k === "C" ? 52 * e1 : -30 * e1, dx2 = k === "A" ? PEDACO.A.dx * e2 : k === "B" ? 18 * e2 : 6 * e2;
  const r1 = k === "C" ? 3.5 * e1 : -2 * e1, r2 = k === "A" ? -8 * e2 : k === "B" ? 2 * e2 : 1 * e2;
  const tr = Math.sin(t * 60) * (t > 55.39 && t < 55.52 ? 4 : 0);
  return { dx: dx1 + dx2 + tr + PEDACO[k].queda * 160 * fall, dy: 1900 * f2 + (k === "A" ? 12 * e2 : 0), rot: r1 + r2 + PEDACO[k].queda * 26 * fall };
};
// pedaço = a igreja inteira recortada pela sua forma rasgada (a parte de cima da beira fica de papel, sem sombra dura)
const Pedaco: React.FC<{ w: number; h: number; k: "A" | "B" | "C" }> = ({ w, h, k }) => (
  <div style={{ width: w, height: h, clipPath: CLIP[k], filter: "none" }}><IgrejaSvg w={w} h={h} /></div>
);
// o mapa da Europa, de papel (contornos grosseiros: só para situar)
const Europa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pulso = 0.86 + 0.14 * Math.sin(t * 2.2);
  return (
    <svg viewBox="0 0 400 460" width={w} height={h} style={{ display: "block", overflow: "visible", opacity: 0.95 }}>
      <g fill="#6d5528" stroke={AMBAR} strokeWidth={4} strokeLinejoin="round" opacity={pulso}>
        <path d="M70 330 L58 300 L72 278 L112 282 L108 256 L92 246 L108 228 L140 222 L152 204 L176 196 L196 178 L192 150 L206 138 L214 172 L246 176 L262 160 L286 150 L300 168 L326 164 L346 190 L352 236 L336 268 L342 296 L318 322 L292 318 L272 300 L248 312 L262 340 L244 352 L222 326 L204 296 L176 292 L150 312 L132 330 L112 338 L98 358 L74 352 Z" />
        <path d="M176 132 L196 90 L214 60 L236 40 L262 46 L274 84 L254 112 L238 142 L220 124 L210 152 Z" />
        <path d="M118 188 L132 170 L142 192 L130 214 Z" />
        <path d="M270 296 L296 326 L300 360 L286 392 L270 372 L262 332 Z" />
      </g>
    </svg>
  );
};
const Foco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), r = outC(lin(t, A + 0.1, A + 1.0)), sai = 1 - lin(t, 56.9, 57.45), k = Math.max(0.001, r);
  return <div style={{ width: w, height: h, opacity: sai, background: `radial-gradient(ellipse ${720 * k}px ${1300 * k}px at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,.985) 100%)` }} />;
};
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: `radial-gradient(circle, #fff6d0 0%, ${LUZ} 32%, rgba(248,220,150,0) 68%)` }} />
);

const SD = 9;                                       // profundidade da igreja
const CHX = 0, CHY = -380;                          // centro da igreja (px de tela, z = 0, relativo ao centro do quadro)
const CHW = 620, CHH = 826;
const KD1 = 8.6, KH1 = s2w(520, KD1), KY1 = s2w(800, KD1), KX1 = s2w(200, KD1);
const kon1 = pose([
  [A, { expr: "verwirrt", olhar: [8, -10], boca: "fala" }],
  [52.85, { expr: "nachdenklich", olhar: [-4, -14], cab: -4 }],                                // «Christenheit»
  [53.93, { expr: "ueberrascht", olhar: [-10, -14], cab: 0, bd1: -50, bd2: -50, be1: 50, be2: 50 }], // «nicht einmal»
  [54.07, { expr: "schock" }], ...pulo(54.07, 22),
  [55.39, { expr: "schock", bd1: -120, be1: 120 }], ...pulo(55.39, 40),                        // «zweimal»: segundo rasgo
  [56.0, { expr: "ehrfuerchtig", olhar: [0, -12], bd1: -6, be1: 6, bd2: -4, be2: 4 }],
  [57.0, { expr: "ueberrascht", olhar: [0, 10], bd1: -60, be1: 60 }],                          // «Alltag»: tudo cai
]);
const s1: Shot = { a: A, b: B1(), hits: [55.39], atmos: { poeira: 14, seed: 31 }, focus: SD,
  layers: [
    H((w, h) => <div style={{ width: w, height: h, background: "#000" }} />, 0, 0, 40, s2w(3600, 40), s2w(5200, 40)),
    H((w, h) => <Europa w={w} h={h} />, 0, s2w(-330, 12), 12, s2w(900, 12), s2w(1035, 12)),
    ...(["C", "B", "A"] as const).map((k): Layer => H((w, h) => <Pedaco w={w} h={h} k={k} />, s2w(CHX, SD), s2w(CHY, SD), SD, s2w(CHW, SD), s2w(CHH, SD), { mv: mvPedaco(k), from: A + 0.05 })),
    H((w, h) => <div style={{ width: w, height: h, background: `linear-gradient(90deg, rgba(142,27,27,0), ${RUBI}, rgba(142,27,27,0))`, opacity: 0.9 }} />, s2w(8, 9.4), s2w(CHY, 9.4), 9.4, s2w(70, 9.4), s2w(CHH * 0.95, 9.4),
      { from: 54.1, to: 56.0 }),
    boneco("konrad", KX1, KY1, KD1, KH1, kon1, { sharp: true, from: A + 0.05 }),
    H((w, h) => <Foco w={w} h={h} />, 0, 0, 8, s2w(1900, 8), s2w(2900, 8)),
    H((w, h) => <Luz w={w} h={h} />, 0, s2w(0, 7), 7, s2w(2500, 7), s2w(2500, 7), { from: 57.3, mv: (t) => ({ dy: 1500 * (1 - outC(lin(t, 57.3, 57.75))), o: lin(t, 57.3, 57.5) }) }),
    H((w, h) => <div style={{ width: w, height: h, background: LUZ }} />, 0, 150, 6.5, s2w(1500, 6.5), s2w(2300, 6.5), { from: 57.55, mv: (t) => ({ o: lin(t, 57.55, 57.85) }) }),
  ],
  cam: [K(A, [0, s2w(-120, 9)], 0.2), K(52.5, [0, s2w(-170, 9)], 0.9, 0, "o"), K(53.95, [0, s2w(-150, 9)], 1.1, 0, "l"), K(54.3, [s2w(-10, 9), s2w(-120, 9)], 1.5, 0, "o"),
    K(55.3, [0, s2w(-140, 9)], 1.4, 0, "l"), K(56.0, [0, s2w(-90, 9)], 0.9, 0, "o"), K(57.3, [0, s2w(-60, 9)], 0.8, 0, "l"),
    K(B1(), [0, s2w(700, 9)], 4.2, 0, "i")] };
function B1() { return 57.9; }

// =====================================================================================================================
// s2 · a cozinha: três pilhas, gota, mãos postas, papiro e contracheque; mergulho na luz da luminária
// =====================================================================================================================
const DKU = [30, 24, 16, 10.4, 7.5];                 // fatias da kueche (profundidades achatadas: o zoom da câmera pouco difere entre planos)
const DT = 10.38;                                    // plano da mesa (p3 = 10,4)
const P = (px: number, py: number, d = DT) => Wp(px, py, d);
const MESA_Y = 690;                                  // pé das pilhas e dos papéis: o tampo da mesa na pintura
const PILE = [{ x: 415, n: 19, t0: 59.2, t1: 59.93, nome: "KATHOLISCH", tn: 59.93, tk: 60.7, gota: 65.2, mao: 66.59 },
  { x: 585, n: 17, t0: 61.15, t1: 61.71, nome: "EVANGELISCH", tn: 61.71, tk: 62.45, gota: 65.35, mao: 66.74 },
  { x: 755, n: 2, t0: 63.23, t1: 63.77, nome: "ORTHODOX", tn: 63.77, tk: 64.45, gota: 65.5, mao: 66.89 }] as const;
const PW = 150, PHT = 190;                          // pilha: largura e altura em px de pintura (3 colunas, bonecos em multidão)
const PTELA = (_n: number) => ({ w: PW * 1.5625, h: PHT * 1.5625 });
const Mini: React.FC<{ s: number; r: number }> = ({ s, r }) => (
  <svg viewBox="0 0 20 32" width={s} height={s * 1.6} style={{ transform: `rotate(${r}deg)`, overflow: "visible", display: "block" }}>
    <circle cx={10} cy={7} r={5.6} fill={FACE} stroke={TINTA} strokeWidth={1.8} />
    <path d="M10 13 L3 30 H17 Z" fill={FACE} stroke={TINTA} strokeWidth={1.8} strokeLinejoin="round" />
    <path d="M10 15 V24" stroke={RUBI} strokeWidth={2.2} />
  </svg>
);
const Pilha: React.FC<{ w: number; h: number; n: number; t0: number; t1: number; fim: number }> = ({ w, h, n, t0, t1, fim }) => {
  const t = useNow(), p = outC(lin(t, t0, t1)), mostra = Math.ceil(n * p), fw = w / 3, fh = fw * 1.6, step = (h - fh) / 6, saida = 1 - lin(t, fim, fim + 0.25);
  return (
    <div style={{ position: "relative", width: w, height: h, opacity: saida }}>
      {Array.from({ length: Math.min(n, mostra) }, (_, i) => {
        const col = i % 3, row = Math.floor(i / 3), na = Math.min(3, n - row * 3), r = (((Math.sin(i * 91.7) * 1e3) % 1 + 1) % 1 - 0.5) * 12;
        const pop = 0.6 + 0.4 * backOut(((t - (t0 + (i / Math.max(1, n)) * (t1 - t0))) / 0.18), 2);
        return <div key={i} style={{ position: "absolute", left: col * fw + ((3 - na) * fw) / 2 + fw * 0.03, bottom: row * step, zIndex: 20 - row, transform: `scale(${Math.min(1, pop)})`, transformOrigin: "50% 100%" }}><Mini s={fw * 0.94} r={r} /></div>;
      })}
    </div>
  );
};
const Zahl: React.FC<{ w: number; h: number; n: number; t0: number; t1: number; fim: number }> = ({ w, h, n, t0, t1, fim }) => {
  const t = useNow(), v = Math.round(n * outC(lin(t, t0, t1))), pop = 0.7 + 0.3 * backOut((t - t0) / 0.22, 2), saida = 1 - lin(t, fim, fim + 0.2);
  return <div style={{ ...PLACA, width: w, height: h, boxSizing: "border-box", fontSize: h * 0.62, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${Math.min(1, pop)})`, opacity: saida, padding: 0 }}>≈ {v} Mio.</div>;
};
const Gota: React.FC<{ w: number; h: number; t0: number; fim: number }> = ({ w, h, t0, fim }) => {
  const t = useNow(), q = lin(t, t0, t0 + 0.28), cai = q * q, sp = lin(t, t0 + 0.28, t0 + 0.5), saida = 1 - lin(t, fim, fim + 0.2);
  return (
    <svg viewBox="0 0 100 130" width={w} height={h} style={{ overflow: "visible", display: "block", opacity: saida }}>
      <g transform={`translate(0 ${(cai - 1) * 40})`} opacity={q < 1 ? 1 : 1 - sp}>
        <path d="M50 8 C 50 8 14 60 14 88 a 36 36 0 0 0 72 0 C 86 60 50 8 50 8 Z" fill={AMBAR} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
        <path d="M34 90 a 16 16 0 0 0 14 16" fill="none" stroke={TINTA} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      </g>
      {sp > 0 ? <g opacity={1 - sp}>{[-1, 1].map((s) => <circle key={s} cx={50 + s * (14 + 36 * sp)} cy={118 - 30 * Math.sin(sp * Math.PI)} r={6} fill={AMBAR} stroke={TINTA} strokeWidth={3} />)}</g> : null}
    </svg>
  );
};
const Haende: React.FC<{ w: number; h: number; t0: number; fim: number }> = ({ w, h, t0, fim }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - t0) / 0.2, 2), saida = 1 - lin(t, fim, fim + 0.2);
  return (
    <svg viewBox="0 0 100 130" width={w} height={h} style={{ overflow: "visible", display: "block", transform: `scale(${Math.min(1, pop)})`, opacity: saida, transformOrigin: "50% 100%" }}>
      <path d="M46 124 C 40 96 34 60 44 14 C 50 30 54 70 52 124 Z" fill={FACE} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <path d="M54 124 C 60 96 66 60 56 14 C 50 30 46 70 48 124 Z" fill={FACE} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <path d="M30 128 H70" stroke={TINTA} strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
};

const PapiroAnim: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${0.15 + 0.85 * outC(lin(t, 68.62, 69.0))})` }}>
      <Papyrus w={w} h={h}><div style={{ fontSize: h * 0.2, lineHeight: 1.15, textAlign: "center" }}>Ist Christus nun zertrennt?<div style={{ fontFamily: "Anton", fontSize: h * 0.165, color: RUBI, marginTop: h * 0.03 }}>1. KORINTHER 1,13</div></div></Papyrus>
    </div>
  );
};
const KD2 = 10.37, KX2 = P(480, 1190, KD2)[0], KY2 = P(480, 1190, KD2)[1], KH2 = s2w(380 * 1.5625, KD2);
const kon2 = pose([
  [B1(), { expr: "aha", olhar: [14, -10], cab: 5, boca: "fala" }],
  [59.2, { expr: "wissend", olhar: [18, -14], bd1: -105, bd2: -30 }],                          // «neunzehn»: mostra a 1ª pilha
  [61.15, { expr: "nachdenklich", olhar: [18, -14], bd1: -90, bd2: -30 }],                     // «siebzehn»
  [63.23, { expr: "verwirrt", olhar: [18, -12], bd1: -80, bd2: -28 }],                         // «zwei»: tão poucos
  [64.6, { expr: "wissend", olhar: [8, -12], bd1: -6, bd2: -4 }],
  [65.2, { expr: "ehrfuerchtig", olhar: [14, -16], cab: 4, bd1: -130, be1: 130 }],             // «taufen»
  [66.59, { expr: "ehrfuerchtig", olhar: [14, -18], bd1: -150, bd2: -60, be1: 150, be2: 60 }], // «beten»: mãos postas
  [67.95, { expr: "nachdenklich", olhar: [10, -10], bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [68.66, { expr: "wissend", olhar: [16, -18], bd1: -100, bd2: -20 }],                         // «Bibel»: papiro
  [70.0, { expr: "aha", olhar: [12, -14] }],                                                    // «Christus zertrennt»
  [71.04, { expr: "skeptisch", olhar: [14, -12], bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [72.19, { expr: "wissend", olhar: [16, -16], be1: 120, be2: 30 }],                           // «Lohnabrechnung»: põe o contracheque
  [72.7, { expr: "aha", olhar: [14, -14], be1: 6, be2: 4 }],
  [73.37, { expr: "ueberrascht", olhar: [10, -10] }],
]);
const TAMPO = (): Layer[] => [];
void TAMPO;
const PAPY = P(458, 620), LOHN = P(697, 565);
const PPW = 250, PPH = 140, LZW = 180, LZH = 250;       // px de pintura
const upx = (v: number, d = DT) => s2w(v * 1.5625, d);
const IRD = 10.3, IRH = 480, LAMPE = P(474, 486, IRD);   // a luminária: boca do abajur
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const t = useNow(), p = lin(t, t0, t1), r0 = 52, r = (r0 + (0.66 * h - r0) * Math.pow(p, 2.2)) * (0.4 + 0.6 * backOut(lin(t, 72.9, 73.15), 2));
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: w / 2 - r * 1.35, top: h / 2 - r * 1.35, width: r * 2.7, height: r * 2.7, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,226,150,.85) 0%, rgba(247,201,72,.35) 55%, rgba(247,201,72,0) 70%)", opacity: 1 - p }} />
      <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="sakristei" w={w} h={h} /></div>
      <div style={{ position: "absolute", left: w / 2 - r, top: h / 2 - r, width: r * 2, height: r * 2, borderRadius: "50%", boxSizing: "border-box",
        border: `${8 * (1 - p)}px solid ${AMBAR}` }} />
    </div>
  );
};
const fadeOut = (t0: number, t1: number) => (t: number) => ({ o: 1 - lin(t, t0, t1) });
const CAM_PILHA = (i: number): V2 => [P(i === 2 ? 640 : PILE[i].x, 700)[0], P(0, 700)[1]];
const WIDE = P(567, 700), ZW = zz(1.08, DT);
const TIDE = zz(1.3, DT), PAPC = P(545, 705);
const s2: Shot = { a: B1(), b: A3, fade: 0, atmos: { poeira: 10, seed: 3 }, focus: DT,
  layers: [
    ...BGP("kueche", DKU),
    ...PILE.flatMap((p, i): Layer[] => {
      const [px] = P(p.x, 0), cx = px, d = DT, base = MESA_Y, { w, h } = PTELA(p.n);
      const wy = P(0, base - (h / 1.5625) / 2)[1];
      return [
        H((ww, hh) => <Pilha w={ww} h={hh} n={p.n} t0={p.t0} t1={p.t1} fim={68.1} />, cx, wy, d, s2w(w, d), s2w(h, d), { from: p.t0 - 0.05, to: 68.5 }),
        H((ww, hh) => <Zahl w={ww} h={hh} n={p.n} t0={p.t0} t1={p.t1} fim={68.1} />, cx, P(0, 418)[1], d, upx(150), upx(44), { from: p.t0, to: 68.4 }),
        T(p.nome, cx, P(0, 372)[1], d, 32, p.tn, { ...CARTAO, fontSize: 32 }, 0, 68.1),
        H((ww, hh) => <Gota w={ww} h={hh} t0={p.gota} fim={p.mao - 0.1} />, cx, P(0, 462)[1], d, upx(46), upx(60), { from: p.gota - 0.02, to: p.mao + 0.05 }),
        H((ww, hh) => <Haende w={ww} h={hh} t0={p.mao} fim={68.1} />, cx, P(0, 462)[1], d, upx(46), upx(60), { from: p.mao - 0.02, to: 68.4 }),
      ];
    }),
    boneco("konrad", KX2, KY2, KD2, KH2, kon2, { sharp: true, mv: (t) => (t > 73.3 ? { o: 1 - lin(t, 73.3, 73.6) } : {}) }),
    H((w, h) => <PapiroAnim w={w} h={h} />, PAPY[0], PAPY[1], DT - 0.01, upx(PPW), upx(PPH), { from: 68.5, mv: (t) => ({ o: 1 - lin(t, 73.25, 73.4), dy: -upx(40) * (1 - outC(lin(t, 68.5, 68.75))) * 0 }) }),
    H((w, h) => <Lohnzettel w={w} h={h} konf="rk" />, LOHN[0], LOHN[1], DT - 0.02, upx(LZW), upx(LZH),
      { from: 72.15, mv: (t) => { const e = outC(lin(t, 72.19, 72.55)); return { dx: -upx(210) * (1 - e) * 1.5625, dy: -upx(60) * (1 - e) * 1.5625, rot: -14 * (1 - e), o: Math.min(1, lin(t, 72.15, 72.25)) * (1 - lin(t, 73.25, 73.4)) }; } }),
    H((w, h) => <Iris w={w} h={h} t0={73.38} t1={CUT2} />, LAMPE[0], LAMPE[1], IRD, s2w((IRH * 2) / 3, IRD), s2w(IRH, IRD), { from: 72.85 }),
    H((w, h) => <div style={{ width: w, height: h, background: LUZ }} />, 0, 0, 8, s2w(1500, 8), s2w(2300, 8), { to: B1() + 0.5, mv: (t) => ({ o: 1 - lin(t, B1() + 0.02, B1() + 0.42) }) }),
  ],
  cam: [K(B1(), P(450, 500), zz(2.6, DT)), K(58.7, WIDE, ZW, 0, "o"), K(59.0, WIDE, ZW, 0, "l"),
    K(59.3, CAM_PILHA(0), zz(1.25, DT), 0, "o"), K(60.95, CAM_PILHA(0), zz(1.26, DT), 0, "l"),
    K(61.3, CAM_PILHA(1), zz(1.25, DT), 0, "o"), K(63.0, CAM_PILHA(1), zz(1.26, DT), 0, "l"),
    K(63.3, CAM_PILHA(2), zz(1.25, DT), 0, "o"), K(64.5, CAM_PILHA(2), zz(1.26, DT), 0, "l"),
    K(64.95, [P(585, 700)[0], P(0, 700)[1]], zz(1.3, DT), 0, "o"), K(68.2, [P(585, 700)[0], P(0, 700)[1]], zz(1.32, DT), 0, "l"),
    K(68.55, PAPC, TIDE, 0, "o"), K(72.0, [PAPC[0] + 6, PAPC[1]], zz(1.3, DT), 0, "l"), K(72.7, [PAPC[0] + 4, PAPC[1]], zz(1.3, DT), 0, "l"), K(73.37, [PAPC[0], PAPC[1]], zz(1.3, DT), 0, "l"),
    ...mergulho(73.38, CUT2, [PAPC[0], PAPC[1]], zz(1.3, DT), LAMPE, IRD, IRH)],
};
void CUT2;

// =====================================================================================================================
// s3 · a sacristia: o cartão «3 KIRCHEN = ?», os fios, mergulho no cartão 1
// =====================================================================================================================
const DS3 = [30, 20, 14, 10.5, 6.5];
const DB = 19.9;                                       // quadro de cortiça (parede p1 = 20)
const CARD1 = { x: 372, y: 300, w: 76, h: 104 }, CARD2 = { x: 482, y: 252, w: 60, h: 64 }, CARD3 = { x: 408, y: 492, w: 62, h: 82 }, MID = { x: 520, y: 392, w: 214, h: 104 };
const PX = 1.5625;
const Carta: React.FC<{ w: number; h: number; n: string; t0: number }> = ({ w, h, n, t0 }) => {
  const t = useNow(), p = lin(t, t0, t0 + 0.26), sx = Math.abs(Math.cos(p * Math.PI)), frente = p >= 0.5;
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${Math.max(0.02, sx)})`, background: FOLHA, border: `${h * 0.05}px solid ${TINTA}`, boxSizing: "border-box",
      boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.4)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.62, color: frente ? TINTA : "rgba(17,17,17,.35)" }}>
      {frente ? n : "?"}
      {p > 0.98 ? <div style={{ position: "absolute", inset: 0, boxShadow: `0 0 ${h * 0.25}px ${h * 0.05}px rgba(247,201,72,${0.8 * (1 - lin(t, t0 + 0.26, t0 + 0.7))})` }} /> : null}
    </div>
  );
};
const Quadro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pin = 1 + 0.12 * Math.exp(-(t - 76.1) / 0.07);   // o cartão que voa pousa em 76,1 já no tamanho final: só um pulso (crescer do zero piscava 3 quadros)
  const fios: [typeof CARD1, number][] = [[CARD1, 76.95], [CARD2, 77.12], [CARD3, 77.29]];
  return (
    <svg viewBox="0 0 1024 1536" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      {fios.map(([c, t0], i) => {
        const p = outC(lin(t, t0, t0 + 0.28));
        return p > 0 ? <g key={i}>
          <line x1={MID.x} y1={MID.y} x2={MID.x + (c.x - MID.x) * p} y2={MID.y + (c.y - MID.y) * p} stroke={AMBAR} strokeWidth={9} strokeLinecap="round" opacity={0.55 * (1 - lin(t, t0 + 0.3, t0 + 0.8))} />
          <line x1={MID.x} y1={MID.y} x2={MID.x + (c.x - MID.x) * p} y2={MID.y + (c.y - MID.y) * p} stroke={RUBI} strokeWidth={4.5} strokeLinecap="round" />
        </g> : null;
      })}
      {t >= 76.1 ? <g transform={`translate(${MID.x} ${MID.y}) scale(${pin}) translate(${-MID.x} ${-MID.y})`}>
        <rect x={MID.x - MID.w / 2} y={MID.y - MID.h / 2} width={MID.w} height={MID.h} fill={FOLHA} stroke={TINTA} strokeWidth={6} />
        <text x={MID.x} y={MID.y + 6} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={TINTA}>3 KIRCHEN = ?</text>
        <text x={MID.x} y={MID.y + 34} textAnchor="middle" fontFamily="Anton" fontSize={22} fill={RUBI}>EINE SPUR</text>
        <circle cx={MID.x} cy={MID.y - MID.h / 2 + 4} r={9} fill={RUBI} stroke={TINTA} strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
const cartaH = (c: typeof CARD1, n: string, t0: number, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Carta w={w} h={h} n={n} t0={t0} />, Wp(c.x, c.y, DB - 0.05)[0], Wp(c.x, c.y, DB - 0.05)[1], DB - 0.05, s2w(c.w * PX, DB - 0.05), s2w(c.h * PX, DB - 0.05), extra);
const KD3 = 15, KH3 = s2w(470 * PX, KD3), [KX3, KY3] = Wp(520, 990, KD3);
const kon3 = pose([
  [A3, { expr: "nachdenklich", olhar: [-16, -8], cab: -6, boca: "fala" }],
  [73.9, { expr: "wissend", olhar: [-18, -10], bd1: -40, bd2: -50 }],                          // «Wenn alle drei fast dasselbe bekennen»
  [75.69, { expr: "verwirrt", olhar: [-20, -14], cab: -8, bd1: -140, bd2: -20 }],             // «warum sind es dann drei Kirchen?»: ergue o cartão
  [76.43, { expr: "ueberrascht", olhar: [-22, -12], bd1: -150 }],
  [76.85, { expr: "wissend", olhar: [-20, -10], bd1: -6, bd2: -4, cab: -4 }],
  [77.26, { expr: "aha", olhar: [-20, -6], bd1: -90, bd2: -30 }],                              // «Folgen wir der Spur»
]);
const s3: Shot = { a: A3, b: B, fade: 0, atmos: { poeira: 10, seed: 41 }, focus: 14,
  layers: [
    ...nitido(BGP("sakristei", DS3)),
    boneco("konrad", KX3, KY3, KD3, KH3, kon3, { sharp: true, mv: (t) => ({ o: 1 - lin(t, 77.4, 77.62) }) }),
    H((w, h) => <Quadro w={w} h={h} />, 0, 0, DB, s2w(1024 * PX, DB), s2w(1536 * PX, DB)),
    cartaH(CARD2, "2", 77.12, { from: 77.1 }),
    cartaH(CARD3, "3", 77.29, { from: 77.27 }),
    // o cartão que o Konrad ergue voa até o quadro em «Kirchen»
    H((w, h) => <div style={{ width: w, height: h, background: FOLHA, border: `5px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 6px 0 rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Anton", color: TINTA, fontSize: h * 0.34, lineHeight: 1 }}>3 KIRCHEN = ?<div style={{ fontSize: h * 0.21, color: RUBI, marginTop: h * 0.06 }}>EINE SPUR</div></div>,
      Wp(MID.x, MID.y, DB - 0.2)[0], Wp(MID.x, MID.y, DB - 0.2)[1], DB - 0.2, s2w(MID.w * PX, DB - 0.2), s2w(MID.h * PX, DB - 0.2),
      { from: 75.7, to: 76.12, mv: (t) => { const e = outC(lin(t, 75.7, 76.1)); return { dx: (1 - e) * 360, dy: (1 - e) * 340, rot: -16 * (1 - e), s: 0.45 + 0.55 * e }; } }),
    cartaH(CARD1, "1", 77.0, { from: 76.95 }),
    H((w, h) => <div style={{ width: w, height: h, background: FOLHA }} />, Wp(CARD1.x, CARD1.y, 19.6)[0], Wp(CARD1.x, CARD1.y, 19.6)[1], 19.6, s2w(3200, 19.6), s2w(4000, 19.6),
      { from: 77.8, mv: (t) => ({ o: lin(t, 77.8, 78.0) }) }),
  ],
  cam: [K(A3, [0, 0], 0), K(74.55, Wp(470, 455, DB), zz(1.35, DB) * 0.6, 0, "o"), K(75.65, Wp(480, 455, DB), zz(1.5, DB) * 0.6, 0, "l"),
    K(77.4, Wp(CARD1.x + 40, 455, DB), zz(1.55, DB) * 0.6, 0, "l"),
    ...mergulho(77.45, B - 1 / 30, Wp(CARD1.x + 40, 455, DB), zz(1.55, DB) * 0.6, Wp(CARD1.x, CARD1.y, DB - 0.05), DB - 0.05, 104 * PX * 0.9)] };

export const CAP3: Shot[] = [s1, s2, s3];
