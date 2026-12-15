// Küster Konrad ep. 8, capítulo 8 (142,97 → 167,27 s, quadros 4289–5017): a tese, a prova do códice, a pergunta e o laço.
// 1. `sakristei`: abre no RUBI chapado = a câmera colada no alfinete vermelho do vale (pendurado no fio desde o cap. 3) e recua
//    até o Konrad com a lanterna diante da cortiça. Em «zeigt» a lanterna apaga; em «Bibel» desce no fio o último bilhete
//    «AUFTRAG ✓ / SEELE ✗» (o Konrad o prende em «Auftrag»; câmera travada). «Gutschein?»: a câmera sobe até o vale (verso).
//    «älteste Abschrift»: o vale sobe, a página real do Codex Sinaiticus (Mt 11) desce no fio e a câmera desliza até ela;
//    recua um passo com o Konrad embaixo e a placa «200 JAHRE / VOR DEM KONZIL» (travada). A câmera entra nas linhas: a lupa
//    pousa em ΑΥΤΟΣ ΕΣΤΙΝ ΗΛΙΑΣ («ER IST ELIA ✓»), desliza de lado até Hb 9,27 (ΑΠΑΞ ΑΠΟΘΑΝΕΙΝ, «EINMAL ZU STERBEN ✓»),
//    corre a margem; «GESTRICHEN?» e o carimbo «KEINE» no impacto (157,89). Uma folha cruza a lente.
// 2. `wohnzimmer`: a IRMÃ olha o irmão, três placas entram uma a uma; ele se ajoelha e empurra o envelope de volta; ela sai;
//    «GESTRICHEN?» volta em «Frage» e a câmera chega ao quadro 0 (saida); os últimos 20 quadros são abertura() congelada.
import React from "react";
import { Freeze, Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, H, K, PLACA, RUBI, TINTA, Wp, backOut, clamp, lin, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Chave } from "../boneco";
import { BRUDER0, D_BRUDER0, Gutschein, Q, abertura, pxw, saida } from "./comum";

const A = Q[7] / 30, B = Q[8] / 30;                       // 142,967 e 167,267
const T_X = 4753 / 30;                                     // 158,433: a folha cobre a lente (sacristia → sala)
const T_FRZ = 4998 / 30;                                   // 166,6: daqui ao fim, o quadro 0 congelado

// camada presa à lente (como no ep. 7): centro na tela (sx, sy), w × h px de tela
const lente = (cam: Key[], d: number, sx: number, sy: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), k = (d - c[3]) / d;
    return { dx: ((c[1] + ((sx - 540) * (d - c[3])) / F) * F) / d, dy: ((c[2] + ((sy - 960) * (d - c[3])) / F) * F) / d, s: k }; },
});
// recuo de dentro de uma peça (distância d − z cresce em escala log, chegada seca)
const recuo = (t0: number, t1: number, de: V2, d: number, dist0: number, para: V2, z1: number, n = 16): Key[] => {
  const z0 = d - dist0, d1 = d - z1;
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), e = 1 - Math.pow(1 - u, 2.2), dist = dist0 * Math.pow(d1 / dist0, e), z = d - dist, p = (z0 - z) / (z0 - z1);
    return [t0 + u * (t1 - t0), de[0] + (para[0] - de[0]) * p, de[1] + (para[1] - de[1]) * p, z, 0, "l"] as Key;
  });
};
const pop = (t: number, t0: number, s = 2) => (t < t0 ? 0 : 0.6 + 0.4 * backOut((t - t0) / 0.22, s));
// desce no fio (com um quique) em t0 e sobe de volta em t1 (unidades da camada)
const fio = (t0: number, t1 = 1e9, alto = 1300) => (t: number) => {
  const u = clamp((t - t0) / 0.32), v = clamp((t - t1) / 0.3);
  return { dy: -alto * (1 - backOut(u, 1.4)) - 1800 * v * v };
};
const Fios: React.FC<{ w: number; xs: number[]; cor?: string }> = ({ w, xs, cor = RUBI }) => (
  <>{xs.map((x) => <div key={x} style={{ position: "absolute", left: w * x - w * 0.006, bottom: "100%", width: w * 0.012, height: 2400, background: cor }} />)}</>
);
const Pino: React.FC<{ r: number; x: string; y: number }> = ({ r, x, y }) => (
  <div style={{ position: "absolute", left: x, top: y - r, width: 2 * r, height: 2 * r, marginLeft: -r, borderRadius: "50%", background: RUBI }} />
);
// marca ✓ / ✗ desenhada (p = 0…1)
const Marca: React.FC<{ s: number; ok: boolean; p: number; cor?: string }> = ({ s, ok, p, cor }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ overflow: "visible", display: "inline-block", verticalAlign: "middle" }}>
    {ok ? <path d="M -36 0 L -10 28 L 38 -32" fill="none" stroke={cor ?? TINTA} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(p)} /> : <>
      <path d="M -32 -32 L 32 32" stroke={cor ?? RUBI} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(p * 2)} />
      <path d="M 32 -32 L -32 32" stroke={cor ?? RUBI} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(p * 2 - 1)} /></>}
  </svg>
);

// ================= 1. a sacristia =================
// O Konrad no chão da frente (fatia p4), à direita; segura a lanterna com a mão esquerda (be1 40, be2 60 → mão em (−217, −267) do desenho).
const KD = DS.sakristei ? DS.sakristei[4] - 0.02 : 5.98;
const [KX, KY] = Wp(720, 1330, KD), KH = 420, KU = KH / 627;
const MAO: V2 = [KX - 217 * KU, KY - 286 * KU];
const DPEC = 8;                                             // as peças penduradas nos fios, à frente da cortiça

// enquadramentos (mundo) e o z de cada pouso
const FA: V2 = [65, -20], ZA = 1;                           // o Konrad à direita, o bilhete no meio, o vale no alto
const GX = -110, GY = -520, GW = 340;                       // o vale (verso), pendurado desde o cap. 3
const FG: V2 = [GX, GY + 360 / 2.237], ZG = DPEC - 10 / 2.237;   // o vale com 760 px, centro em y 600
const VX = -19, VY = -272, VW = 520, VH = 250;              // o bilhete do veredito
const MX = 65, MY = -300, PW_ = 400;                        // a página de Mateus (Sinaiticus fol. 6b)
const HX = MX + PW_ + 30;                                   // a de Hebreus (fol. 92b), à direita
const MT = { src: "glaube/arquivo/sinaiticus-mt11.jpg", ar: 2237 / 2400 }, HB = { src: "glaube/arquivo/sinaiticus-hebr9.jpg", ar: 2321 / 2400 };
const MH = PW_ * MT.ar, HH = PW_ * HB.ar;
const FP: V2 = [MX, MY + 340 / 1.7], ZP = DPEC - 10 / 1.7;  // a página com 680 px, centro em y 620; o Konrad embaixo
const FW: V2 = [20, -79], ZW = 1.5;                          // um passo atrás: a placa dos 200 anos
// a lupa: escala 4,545 (z 5,8), o alvo em y 560 da tela
const ZL = 5.8, SL = 10 / (DPEC - ZL);
const alvo = (ph: number, cx: number, fx: number, fy: number): V2 => [cx - PW_ / 2 + fx * PW_, MY - ph / 2 + fy * ph];
const LM = alvo(MH, MX, 0.458, 0.188), LH = alvo(HH, HX, 0.383, 0.898);
const FM: V2 = [LM[0], LM[1] + 400 / SL], FH: V2 = [LH[0], LH[1] + 400 / SL];

const PIN: V2 = [GX, GY - GW / 1.5 / 2];              // o alfinete do vale: a lente começa colada nele
const CAM1: Key[] = [
  ...recuo(A, 143.6, PIN, DPEC, 0.09, FA, ZA),
  K(146.5, FA, ZA + 0.03, 0, "l"),                           // travada no veredito
  K(147.05, FG, ZG, 0, "o"), K(148.3, FG, ZG + 0.04, 0, "l"),     // sobe até o vale
  K(148.85, FP, ZP, 0, "o"), K(150.55, FP, ZP + 0.04, 0, "l"),    // desliza até a página
  K(150.95, FW, ZW, 0, "o"), K(152.72, FW, ZW + 0.02, 0, "l"),    // recua: o Konrad e o número (travada)
  K(153.17, FM, ZL, 0, "o"), K(154.5, FM, ZL, 0, "l"),            // a lupa em Mt 11,14 (travada na citação)
  K(154.95, FH, ZL, 0, "o"), K(T_X, FH, ZL, 0, "l"),              // de lado até Hb 9,27 (travada)
];
const foco1 = (t: number) => (t < 143.3 ? DPEC : t < 146.6 ? 7 : DPEC);

// a lanterna de ferro na mão esquerda: apaga em «zeigt»
const Laterne: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), luz = 1 - outC(lin(t, 143.6, 143.85)), fl = 1 + 0.06 * Math.sin(t * 21) * Math.sin(t * 6.3);
  return (
    <svg width={w} height={h} viewBox="-35 -10 70 130" style={{ overflow: "visible", display: "block" }}>
      <defs><radialGradient id="c8lat"><stop offset="0" stopColor="rgba(247,201,72,.55)" /><stop offset="1" stopColor="rgba(247,201,72,0)" /></radialGradient></defs>
      {luz > 0.01 ? <circle cx={0} cy={70} r={120} fill="url(#c8lat)" opacity={luz} /> : null}
      <path d="M -8 0 Q 0 -10 8 0" fill="none" stroke={TINTA} strokeWidth={5} />
      <path d="M -18 22 L 18 22 L 10 8 L -10 8 Z" fill={TINTA} />
      <rect x={-22} y={22} width={44} height={70} rx={4} fill={luz > 0.01 ? "rgba(247,201,72,.25)" : "rgba(17,17,17,.6)"} stroke={TINTA} strokeWidth={6} />
      <path d="M 0 22 V 92 M -22 57 H 22" stroke={TINTA} strokeWidth={3} />
      {luz > 0.01 ? <g transform={`translate(0 74) scale(${luz * fl})`}><path d="M 0 -26 C 7 -14 11 -6 11 2 C 11 10 -11 10 -11 2 C -11 -6 -7 -14 0 -26 Z" fill={AMBAR} /></g> : null}
      <path d="M -26 92 L 26 92 L 20 106 L -20 106 Z" fill={TINTA} />
    </svg>
  );
};

const konS1: Chave[] = [
  [0, { expr: "wissend", olhar: [-14, -14], cab: -4, boca: "fala", be1: 40, be2: 60 }],
  [143.27, { expr: "nachdenklich", olhar: [-16, -6] }],                              // «Die Spur»: olha a lanterna
  [143.55, { expr: "wissend", cab: -8 }], ...pulo(143.55, 10),                       // «zeigt»: a lanterna apaga
  [144.25, { olhar: [-14, -16], cab: -2 }],
  [144.47, { bd1: -150, bd2: -12 }],                                                 // «Bibel»: o braço sobe ao bilhete
  [144.93, { expr: "aha", bd1: -138, bd2: -30 }], ...pulo(144.93, 20),               // «Auftrag»: prende
  [145.43, { expr: "wissend", bd1: -6, bd2: -4 }],
  [145.95, { expr: "skeptisch" }],
  [146.13, { cab: -9 }, 0.12], [146.29, { cab: 7 }, 0.12], [146.45, { cab: 0 }, 0.15],   // «keine Seele»: não com a cabeça
  [148.9, { expr: "nachdenklich", olhar: [-14, -18], cab: -4 }],                      // a página desce
  [150.84, { expr: "wissend", bd1: -145, bd2: -20, olhar: [-12, -18] }],              // «zweihundert»: aponta a página
  [151.45, { expr: "aha" }], ...pulo(151.45, 16),                                     // «älter»
  [152.25, { expr: "wissend", bd1: -6, bd2: -4, olhar: [0, -4], cab: 0 }],             // «Konzil»
];

// o bilhete do veredito
const Veredito: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fs = h * 0.36, alf = pop(t, 144.93, 2.6);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <Fios w={w} xs={[0.5]} />
      <div style={{ position: "absolute", inset: 0, background: FACE, border: `${h * 0.04}px solid ${TINTA}`, borderRadius: h * 0.04, boxSizing: "border-box",
        boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)`, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        {[["AUFTRAG", true, 144.93, 145.0], ["SEELE", false, 145.95, 146.13]].map(([s, ok, t0, tm]) => (
          <div key={s as string} style={{ display: "flex", alignItems: "center", gap: fs * 0.3, fontFamily: "Anton", fontSize: fs, lineHeight: 1.12,
            color: ok ? TINTA : t >= (t0 as number) ? TINTA : "rgba(17,17,17,.35)", whiteSpace: "nowrap" }}>
            <span style={{ textDecoration: !ok && t >= 146.3 ? `line-through ${RUBI} ${fs * 0.08}px` : undefined }}>{s as string}</span>
            <Marca s={fs * 0.9} ok={ok as boolean} p={lin(t, tm as number, (tm as number) + 0.25)} cor={ok ? TINTA : RUBI} />
          </div>
        ))}
      </div>
      {alf > 0 ? <div style={{ position: "absolute", left: "50%", top: -h * 0.06, transform: `translate(-50%, 0) scale(${alf})` }}>
        <div style={{ width: h * 0.13, height: h * 0.13, borderRadius: "50%", background: RUBI, border: `${h * 0.02}px solid ${TINTA}` }} /></div> : null}
    </div>
  );
};

// o vale (verso, riscado), pendurado num fio com o alfinete vermelho no alto (a 1ª imagem do capítulo é esse alfinete)
const ValePendurado: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ position: "relative", width: w, height: h }}>
    <Fios w={w} xs={[0.5]} />
    <div style={{ boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)` }}><Gutschein w={w} seite="hinten" riscado={1} /></div>
    <Pino r={w * 0.045} x="50%" y={0} />
  </div>
);

// a página real, com o realce âmbar que entra na palavra (frações da imagem)
type Realce = [number, number, number, number, number];     // x0, y0, x1, y1 (frações), instante
const R_MT: Realce[] = [[0.43, 0.168, 0.545, 0.19, 153.2], [0.375, 0.188, 0.43, 0.207, 153.39]];            // ΑΥΤΟΣ ΕΣΤΙ · ΗΛΙΑΣ
const R_HB: Realce[] = [[0.338, 0.886, 0.392, 0.904, 155.05], [0.388, 0.886, 0.485, 0.904, 155.29], [0.298, 0.904, 0.338, 0.921, 155.29]];  // ΑΠΑΞ · ΑΠΟΘΑ|ΝΕΙΝ
const Folio: React.FC<{ w: number; h: number; src: string; realce: Realce[] }> = ({ w, h, src, realce }) => {
  const t = useNow();
  return (
    <div style={{ position: "relative", width: w, height: h, background: FOLHA }}>
      <Img src={staticFile(src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, display: "block" }} />
      {realce.map(([x0, y0, x1, y1, t0], i) => {
        const p = outC(lin(t, t0, t0 + 0.25));
        return p > 0 ? <div key={i} style={{ position: "absolute", left: w * x0, top: h * y0, width: w * (x1 - x0) * p, height: h * (y1 - y0),
          background: "rgba(247,201,72,.75)", mixBlendMode: "multiply" }} /> : null;
      })}
    </div>
  );
};
const Seite: React.FC<{ w: number; h: number; src: string; realce: Realce[] }> = (p) => (
  <div style={{ position: "relative", width: p.w, height: p.h }}>
    <Fios w={p.w} xs={[0.1, 0.9]} />
    <div style={{ position: "absolute", inset: -p.w * 0.018, background: TINTA, boxShadow: `0 ${p.w * 0.03}px 0 rgba(0,0,0,.45)` }} />
    <Folio {...p} />
    {[0.1, 0.9].map((x) => <Pino key={x} r={p.w * 0.022} x={`${x * 100}%`} y={p.w * 0.01} />)}
  </div>
);

// a lupa do Konrad, numa camada que cobre as duas páginas (mundo: x de MX − 220 a HX + 220, y de MY − 230 a MY + 330)
const LX0 = MX - 220, LY0 = MY - 230, LW = HX + 220 - LX0, LHT = 560;
const lupaEm = (t: number): V2 => {                          // centro da lupa (mundo) no instante t
  if (t < 154.5) return [LM[0] + 260 * (1 - outC(lin(t, 152.95, 153.3))), LM[1] + 120 * (1 - outC(lin(t, 152.95, 153.3)))];
  if (t < 155.0) { const p = outC(lin(t, 154.5, 154.95)); return [LM[0] + (LH[0] - LM[0]) * p, LM[1] + (LH[1] - LM[1]) * p]; }
  const p = outC(lin(t, 155.93, 157.55)), q = outC(lin(t, 155.93, 156.3));
  return [LH[0] + 34 * q, LH[1] - 62 * p];                   // corre a margem da 2ª coluna para cima
};
const R_L = 52, MAG = 1.75;
const Lupa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = w / LW;                            // px da camada por unidade de mundo
  const [lx, ly] = lupaEm(t), cx = (lx - LX0) * k, cy = (ly - LY0) * k, r = R_L * k;
  const pag = (src: string, realce: Realce[], px: number, ph: number) => {
    const x = (px - PW_ / 2 - lx) * k * MAG + r, y = (MY - ph / 2 - ly) * k * MAG + r;
    return <div style={{ position: "absolute", left: x, top: y }}><Folio w={PW_ * k * MAG} h={ph * k * MAG} src={src} realce={realce} /></div>;
  };
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: cx, top: cy, width: r * 4.2, height: r * 0.34, background: TINTA, borderRadius: r * 0.17,
        transform: "rotate(48deg)", transformOrigin: "0% 50%", marginTop: -r * 0.17 }} />
      <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", background: "#e8dcc0" }}>
        {pag(MT.src, R_MT, MX, MH)}{pag(HB.src, R_HB, HX, HH)}
      </div>
      <div style={{ position: "absolute", left: cx - r * 1.09, top: cy - r * 1.09, width: r * 2.18, height: r * 2.18, borderRadius: "50%", boxSizing: "border-box",
        border: `${r * 0.13}px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: cx - r * 0.62, top: cy - r * 0.78, width: r * 0.5, height: r * 0.22, borderRadius: "50%", background: "rgba(255,255,255,.35)",
        transform: "rotate(-35deg)" }} />
    </div>
  );
};

// placas presas à lente (fora da faixa da legenda, 1150–1500)
const Placa2: React.FC<{ l1: string; l2?: string; t0: number; t1?: number; fs?: number; cor?: string; check?: number; bg?: string }> = ({ l1, l2, t0, t1 = 1e9, fs = 66, cor = TINTA, check, bg = FACE }) => {
  const t = useNow(); if (t < t0 || t > t1 + 0.25) return null;
  const sai = lin(t, t1, t1 + 0.22);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, background: bg, fontSize: fs, lineHeight: 1.08, color: cor, whiteSpace: "nowrap", transform: `scale(${pop(t, t0)}) translateY(${-900 * sai * sai}px)`,
        display: "flex", alignItems: "center", gap: fs * 0.25 }}>
        <div>{l1}{l2 ? <><br />{l2}</> : null}</div>
        {check !== undefined ? <Marca s={fs * 0.95} ok p={lin(t, check, check + 0.25)} cor={TINTA} /> : null}
      </div>
    </div>
  );
};
const Keine: React.FC = () => {
  const t = useNow(), k = t < 157.89 ? 0 : 1 + 1.6 * (1 - outC(lin(t, 157.89, 157.99)));
  return k > 0 ? (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 1, color: RUBI, border: `14px solid ${RUBI}`, borderRadius: 14, padding: "6px 34px",
        background: "rgba(243,230,196,.9)", transform: `rotate(-8deg) scale(${k})`, opacity: Math.min(1, 2 - k) }}>KEINE</div>
    </div>
  ) : null;
};
// escurece o pé do quadro enquanto a página enche a lente (a legenda e as placas leem sobre o grego)
const Pe: React.FC = () => <div style={{ width: 1300, height: 1300, background: "linear-gradient(rgba(17,17,17,0), rgba(17,17,17,.86) 22%, rgba(17,17,17,.9))" }} />;

// a folha que cruza a lente (sacristia → sala)
const Blatt: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const t = useNow(), off = ((t - t0) / (t1 - t0) - 0.5) * 2;
  return (
    <div style={{ width: 1300, height: 2200, transform: `translate(${-off * 1350}px, 0) rotate(-3deg)`, background: FOLHA,
      border: `16px solid ${TINTA}`, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
      {Array.from({ length: 4 }, (_, c) => Array.from({ length: 26 }, (_, i) => (
        <div key={`${c}-${i}`} style={{ position: "absolute", left: 90 + c * 290, top: 160 + i * 74, width: 200 - ((i * 7 + c * 3) % 5) * 22, height: 16, background: "rgba(17,17,17,.22)" }} />)))}
    </div>
  );
};

const T_BL0 = T_X - 0.2;
// o pé escuro só entra quando a câmera já está colada na página
const PE0 = lente(CAM1, 7.05, 540, 1450, 1300, 1300, <Pe />, { from: 152.95 });
const PE: Layer = { ...PE0, mv: (t) => ({ ...PE0.mv!(t), o: outC(lin(t, 152.95, 153.2)) }) };
const L1: Layer[] = [
  ...BGP("sakristei"),
  H((w, h) => <ValePendurado w={w} h={h} />, GX, GY, DPEC, GW, GW / 1.5, { mv: fio(-1, 148.3) }),
  H((w, h) => <Veredito w={w} h={h} />, VX, VY, DPEC - 0.1, VW, VH, { from: 144.4, to: 147.0, mv: fio(144.47, 146.5) }),
  H((w, h) => <Seite w={w} h={h} src={MT.src} realce={R_MT} />, MX, MY, DPEC, PW_, MH, { from: 148.3, mv: fio(148.36, 1e9, 1500) }),
  H((w, h) => <Seite w={w} h={h} src={HB.src} realce={R_HB} />, HX, MY, DPEC, PW_, HH, { from: 154.0 }),
  H((w, h) => <Lupa w={w} h={h} />, LX0 + LW / 2, LY0 + LHT / 2, DPEC, LW, LHT, { from: 152.95 }),
  boneco("konrad", KX, KY, KD, KH, pose(konS1), { sharp: true }),
  H((w, h) => <Laterne w={w} h={h} />, MAO[0], MAO[1] + 65 * KU, KD - 0.01, 70 * KU, 130 * KU),
  lente(CAM1, 4.9, 330, 1290, 600, 200, <Placa2 l1="ÄLTESTE" l2="ABSCHRIFT" t0={148.49} t1={150.5} fs={58} />, { from: 148.4, to: 150.8 }),
  lente(CAM1, 4.9, 330, 1290, 600, 200, <Placa2 l1="200 JAHRE" l2="VOR DEM KONZIL" t0={150.84} t1={152.75} fs={62} />, { from: 150.8, to: 153.05 }),
  lente(CAM1, 7.0, 540, 1290, 900, 200, <Placa2 l1="ER IST ELIA" t0={153.55} t1={154.85} fs={70} check={154.3} bg={AMBAR} />, { from: 153.5, to: 155.15 }),
  lente(CAM1, 7.0, 540, 1290, 1000, 200, <Placa2 l1="EINMAL ZU STERBEN" t0={155.25} t1={156.45} fs={66} check={155.65} bg={AMBAR} />, { from: 155.2, to: 156.75 }),
  lente(CAM1, 7.0, 540, 1250, 900, 200, <Placa2 l1="GESTRICHEN?" t0={156.5} fs={70} />, { from: 156.45 }),
  lente(CAM1, 6.95, 560, 1420, 700, 260, <Keine />, { from: 157.85 }),
  PE,
  lente(CAM1, 6.9, 540, 960, 1300, 2200, <Blatt t0={T_BL0} t1={2 * T_X - T_BL0} />, { from: T_BL0 - 0.02 }),
];
const s1: Shot = { a: A, b: T_X, fade: 0, cam: CAM1, focus: foco1, layers: L1, hits: [157.89] };

// ================= 2. a sala, a pergunta e o laço =================
const DS_W = DS.wohnzimmer ?? [40, 18.88, 16.14, 10.53, 6];
const SD = DS_W[3] - 0.02, [SX, SY] = Wp(780, 1150, SD), SH = pxw(520, D_BRUDER0) * 0.95;
const [BX, BY] = Wp(560, 1010, D_BRUDER0);
const SA: V2 = [220, 120], ZSA = 2, SB: V2 = [180, 60], ZSB = 2.6, SC: V2 = [-20, 150], ZSC = 2.2;
const CAM3: Key[] = [
  K(T_X, SA, ZSA), K(160.3, SA, ZSA + 0.04, 0, "l"),
  K(160.8, SB, ZSB, 0, "o"), K(163.55, SB, ZSB + 0.04, 0, "l"),
  K(164.1, SC, ZSC, 0, "o"),
  ...saida(166.0, T_FRZ, SC, ZSC + 0.03),
];
// o irmão de pé (pés onde o quadro 0 o põe ajoelhado); em «schiebt» volta exatamente à pose do quadro 0
const DE_PE = { bd1: -6, bd2: -4, be1: 6, be2: 4, pd1: 0, pd2: 0, pe1: 0, pe2: 0, cab: 0 };
const brCh: Chave[] = [
  [0, { ...DE_PE, expr: "nachdenklich", olhar: [14, -4] }],
  [159.53, { expr: "traurig", olhar: [14, -6] }],                                 // «Immer wieder»
  [160.49, { expr: "neutral", olhar: [0, 0], cab: 0 }],                           // «du?»: para a lente
  [161.2, { expr: "nachdenklich", bd1: -150, bd2: -5 }], ...pulo(161.2, 12),      // «Leben»: um dedo
  [161.89, { bd1: -6, bd2: -4, cab: 6 }],                                          // «Gericht»
  [162.75, { expr: "verwirrt", bd1: -40, bd2: -80, be1: 40, be2: 80, cab: 0 }],    // «gar nichts»: ombros
  [163.4, { ...DE_PE, expr: "nachdenklich", olhar: [-14, 10] }],                   // olha o envelope
  [163.91, { ...BRUDER0 }, 0.45],                                                  // «schiebt»: ajoelha e empurra
];
const svCh: Chave[] = [
  [0, { expr: "wissend", olhar: [-16, -4], cab: -5 }],
  [159.53, { expr: "ehrfuerchtig", bd1: -55, bd2: -35, be1: 55, be2: 35 }], ...pulo(159.53, 12),   // «Immer wieder»: mãos abertas
  [160.1, { bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [160.49, { expr: "neutral", olhar: [0, 0], cab: 0 }],                           // «du?»
  [161.89, { expr: "nachdenklich", olhar: [-12, -2] }],
  [163.76, { expr: "wissend", olhar: [-16, 4], cab: -4 }],                        // olha o irmão
  [165.25, { expr: "nachdenklich", olhar: [10, 0] }],
  ...andar(165.55, 0.85),
];
const SCHWESTER = boneco("schwester", SX, SY, SD, SH, pose(svCh), { sharp: true, caminho: vem(165.55, 0.85, [SX, SY], [SX + 420, SY], 1, 1, (p) => p) });
// o quadro 0 (o irmão com as chaves daqui); a placa «GESTRICHEN?» do quadro 0 só volta em «Frage»
const T_GQ = 166.29;
const L3: Layer[] = [
  ...abertura(brCh).map((l) => (l.from === -1 && l.html ? { ...l, from: T_GQ, mv: (t: number) => ({ s: pop(t, T_GQ, 2.2) }) } : l)),
  SCHWESTER,
  lente(CAM3, 3.2, 700, 330, 700, 180, <Placa2 l1="IMMER WIEDER" t0={159.53} t1={163.2} fs={64} />, { to: 163.5 }),
  lente(CAM3, 3.2, 700, 555, 700, 260, <Placa2 l1="EIN LEBEN," l2="DANN GERICHT?" t0={161.2} t1={163.25} fs={60} />, { to: 163.55 }),
  lente(CAM3, 3.2, 700, 780, 700, 180, <Placa2 l1="GAR NICHTS?" t0={162.75} t1={163.3} fs={64} />, { to: 163.6 }),
  lente(CAM3, 3.0, 540, 960, 1300, 2200, <Blatt t0={T_BL0} t1={2 * T_X - T_BL0} />, { to: T_X + 0.25 }),
];
const s3: Shot = { a: T_X, b: T_FRZ, fade: 0, cam: CAM3, focus: 10, layers: L3 };
// o laço: o quadro 0 exato (camadas congeladas no instante 0)
const s4: Shot = { a: T_FRZ, b: B, fade: 0, cam: [[T_FRZ, 0, 0, 0, 0]], focus: 10, clock: () => 0,
  layers: abertura().map((l) => (l.html ? { ...l, html: <Freeze frame={0}>{l.html}</Freeze> } : l)) };

export const CAP8: Shot[] = [s1, s3, s4];
