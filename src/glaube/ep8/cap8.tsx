// Küster Konrad ep. 8, capítulo 8 (142,97 → 167,27 s, quadros 4289–5017): a tese, a prova do códice, a pergunta e o laço.
// 1. `sakristei`: abre no RUBI chapado = a câmera colada no alfinete vermelho do vale (pendurado no fio desde o cap. 3) e recua
//    até o Konrad com a lanterna diante da cortiça. Em «zeigt» a lanterna apaga; em «Bibel» desce no fio o último bilhete
//    «AUFTRAG ✓ / SEELE ✗» (o Konrad o prende em «Auftrag»; câmera travada). «Gutschein?»: a câmera sobe até o vale (verso).
//    «älteste Abschrift»: o vale sobe, a página real do Codex Sinaiticus (Mt 11) desce no fio e a câmera desliza até ela;
//    recua um passo com o Konrad embaixo e a placa «200 JAHRE / VOR DEM KONZIL» (travada). A câmera entra nas linhas: a lupa
//    pousa em ΑΥΤΟΣ ΕΣΤΙΝ ΗΛΙΑΣ («ER IST ELIA ✓»), desliza de lado até Hb 9,27 (ΑΠΑΞ ΑΠΟΘΑΝΕΙΝ, «EINMAL ZU STERBEN ✓»),
//    corre a margem; «GESTRICHEN?» e o carimbo «KEINE» no impacto (157,89). Uma folha cruza a lente.
//    Nas linhas (153,1 → 158,4) o Konrad em busto, preso à lente embaixo à direita, reage; as placas ficam à esquerda.
// 2. `wohnzimmer`: a IRMÃ fala e o irmão, EM PÉ (corpo próprio, giro 0) com o envelope na mão esquerda, escuta; três placas
//    entram uma a uma; em «Bruder» ele se ajoelha (assenta em CORPO0/BRUDER0 de comum.tsx) e empurra o envelope de volta, que
//    deita no chão; ela sai; «GESTRICHEN?» volta em «Frage» e a câmera chega ao quadro 0 (saida); em T_FRZ a tampa e o envelope
//    desenhado saem juntos (ali ele coincide com o pintado) e os últimos 20 quadros são abertura() congelada.
import React from "react";
import { Freeze, Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, TINTA, Wp, backOut, clamp, lin, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Chave } from "../boneco";
import { BRUDER0, CORPO0, D_BRUDER0, Gutschein, Q, US_BRUDER, Umschlag, abertura, maoD, pxw, saida, telaBruder } from "./comum";
import type { Corpo } from "./comum";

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
const FP: V2 = [MX + 35, MY + 340 / 1.7], ZP = DPEC - 10 / 1.7;  // a página com 680 px, centro em y 620; o Konrad embaixo
const FW: V2 = [55, -79], ZW = 1.5;                           // um passo atrás: a placa dos 200 anos
// a lupa: escala 4,545 (z 5,8), o alvo em y 560 da tela
const ZL = 5.8, SL = 10 / (DPEC - ZL);
const alvo = (ph: number, cx: number, fx: number, fy: number): V2 => [cx - PW_ / 2 + fx * PW_, MY - ph / 2 + fy * ph];
const LM = alvo(MH, MX, 0.458, 0.188), LH = alvo(HH, HX, 0.383, 0.898);
const FM: V2 = [LM[0], LM[1] + 400 / SL], FH: V2 = [LH[0], LH[1] + 400 / SL];

const PIN: V2 = [GX, GY - GW / 1.5 / 2];              // o alfinete do vale: a lente começa colada nele
// conserto 0: o recuo parte a 2,0 do vale, com ele INTEIRO acima da legenda (antes colado no alfinete a 0,09: 143,0–143,3 era
// cortiça borrada sem o Konrad), e chega em 143,35; FP e FW 35 à direita: o rosto do Konrad saía pela borda direita;
// o 1º quadro (Q[7]) é o RUBI chapado de uma camada presa à lente que some em 2 quadros (RUBI0 abaixo)
const CAM1: Key[] = [
  ...recuo(A, 143.35, [GX, -395], DPEC, 2.0, FA, ZA),
  K(147.2, FA, ZA + 0.03, 0, "l"),                           // travada no veredito (SEELE ✗ de 146,15 a 147,2)
  K(147.62, FG, ZG, 0, "o"), K(148.42, FG, ZG + 0.04, 0, "l"),    // sobe até o vale («Gutschein?»)
  K(148.92, FP, ZP, 0, "o"), K(150.55, FP, ZP + 0.04, 0, "l"),    // desliza até a página
  K(150.95, FW, ZW, 0, "o"), K(152.72, FW, ZW + 0.02, 0, "l"),    // recua: o Konrad e o número (travada)
  K(153.17, FM, ZL, 0, "o"), K(154.5, FM, ZL, 0, "l"),            // a lupa em Mt 11,14 (travada na citação)
  K(154.95, FH, ZL, 0, "o"), K(T_X, FH, ZL, 0, "l"),              // de lado até Hb 9,27 (travada)
];
const foco1 = (t: number) => (t < 143.15 ? DPEC : t < 147.3 ? 7 : DPEC);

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
        {[["AUFTRAG", true, 144.93, 145.0], ["SEELE", false, 145.95, 145.95]].map(([s, ok, t0, tm]) => (
          <div key={s as string} style={{ display: "flex", alignItems: "center", gap: fs * 0.3, fontFamily: "Anton", fontSize: fs, lineHeight: 1.12,
            color: ok ? TINTA : t >= (t0 as number) ? TINTA : "rgba(17,17,17,.35)", whiteSpace: "nowrap" }}>
            <span style={{ position: "relative" }}>{s as string}
              {!ok ? <span style={{ position: "absolute", left: -fs * 0.08, top: "50%", height: fs * 0.12, marginTop: -fs * 0.06, borderRadius: fs * 0.06,
                width: `${116 * outC(lin(t, 146.0, 146.2))}%`, background: RUBI }} /> : null}</span>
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
const Placa2: React.FC<{ l1: string; l2?: string; t0: number; t1?: number; fs?: number; cor?: string; check?: number; bg?: string; desce?: boolean }> = ({ l1, l2, t0, t1 = 1e9, fs = 66, cor = TINTA, check, bg = FACE, desce = false }) => {
  const t = useNow(); if (t < t0 || t > t1 + 0.25) return null;
  const sai = lin(t, t1, t1 + 0.22);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, background: bg, fontSize: fs, lineHeight: 1.08, color: cor, whiteSpace: "nowrap", transform: `scale(${pop(t, t0)}) translateY(${(desce ? 900 : -900) * sai * sai}px)`,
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
// o pé escuro entra JUNTO com a partida da câmera rumo às linhas (conserto 0: em 153,0 o grego passava sob a legenda)
const PE0 = lente(CAM1, 7.05, 540, 1450, 1300, 1300, <Pe />, { from: 152.7 });
const PE: Layer = { ...PE0, mv: (t) => ({ ...PE0.mv!(t), o: outC(lin(t, 152.72, 152.88)) }) };
// o 1º quadro do capítulo: RUBI chapado preso à lente, some em 2 quadros (a costura Q[7] continua vermelha)
const RUBI0: Layer = lente(CAM1, DPEC - 0.3, 540, 960, 1300, 2200, <div style={{ width: 1300, height: 2200, background: RUBI }} />, { to: A + 0.07 });
const RUBI0o: Layer = { ...RUBI0, mv: (t) => ({ ...RUBI0.mv!(t), o: 1 - lin(t, A + 0.01, A + 0.067) }) };
// conserto 0: 154–158 s a metade de baixo era preta e vazia. O Konrad em busto, preso à lente no canto de baixo à direita,
// olha as linhas e reage (rosto em y ≈ 1460, alto da cabeça abaixo de 1150: fora da faixa da legenda; placas à esquerda)
const KB_PX = 1000, KB_D = 6.98, KB_SX = 800, KB_FACE = 1460;      // altura inteira em px de tela; rosto do desenho em y −490
const KB_SY = KB_FACE + (190 * KB_PX) / 627;                       // centro da camada = ponto (0, −300) do desenho
const konS2: Chave[] = [
  [0, { expr: "nachdenklich", olhar: [-14, -18], cab: -6, boca: "fala", bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [153.39, { expr: "aha", cab: -2 }], ...pulo(153.39, 14),                           // «Elia»
  [154.25, { expr: "wissend", cab: -8 }, 0.12], [154.41, { cab: 0 }, 0.15],          // «steht drin»: sim com a cabeça
  [155.29, { expr: "ueberrascht", olhar: [-16, -16] }],                              // «sterben»
  [155.93, { expr: "skeptisch", olhar: [-18, -20], cab: -5, be1: 140, be2: 20 }],    // «gestrichene Stelle?»: aponta a margem
  [157.42, { expr: "wissend", olhar: [0, -4], be1: 6, be2: 4 }],                     // «Belegt ist keine»: para a lente
  [157.6, { cab: -9 }, 0.1], [157.72, { cab: 8 }, 0.1], [157.84, { cab: 0 }, 0.12],
];
const KB0 = boneco("konrad", 0, (19 + 300) * ((KB_PX * KB_D) / 10 / 627), KB_D, (KB_PX * KB_D) / 10, pose(konS2), { sharp: true, sombra: false, from: 153.1, to: T_X + 0.05 });
const KBL = lente(CAM1, KB_D, KB_SX, KB_SY, 10, 10, null);
const KONRAD_BUSTO: Layer = { ...KB0, mv: (t) => { const m = KBL.mv!(t), sobe = 1 - outC(lin(t, 153.1, 153.4));
  return { ...m, dy: (m.dy ?? 0) + (sobe * 520 * (KB_D - camAt(CAM1, t)[3])) / KB_D }; } };
const L1: Layer[] = [
  ...BGP("sakristei"),
  H((w, h) => <ValePendurado w={w} h={h} />, GX, GY, DPEC, GW, GW / 1.5, { mv: fio(-1, 148.45) }),
  H((w, h) => <Veredito w={w} h={h} />, VX, VY, DPEC - 0.1, VW, VH, { from: 144.4, to: 147.6, mv: fio(144.47, 147.22) }),
  H((w, h) => <Seite w={w} h={h} src={MT.src} realce={R_MT} />, MX, MY, DPEC, PW_, MH, { from: 148.4, mv: fio(148.46, 1e9, 1500) }),
  H((w, h) => <Seite w={w} h={h} src={HB.src} realce={R_HB} />, HX, MY, DPEC, PW_, HH, { from: 154.0 }),
  H((w, h) => <Lupa w={w} h={h} />, LX0 + LW / 2, LY0 + LHT / 2, DPEC, LW, LHT, { from: 152.95 }),
  boneco("konrad", KX, KY, KD, KH, pose(konS1), { sharp: true }),
  H((w, h) => <Laterne w={w} h={h} />, MAO[0], MAO[1] + 65 * KU, KD - 0.01, 70 * KU, 130 * KU),
  lente(CAM1, 4.9, 330, 1290, 600, 200, <Placa2 l1="ÄLTESTE" l2="ABSCHRIFT" t0={148.49} t1={150.5} fs={58} />, { from: 148.4, to: 150.8 }),
  lente(CAM1, 4.9, 330, 1290, 600, 200, <Placa2 l1="200 JAHRE" l2="VOR DEM KONZIL" t0={150.84} t1={152.75} fs={62} />, { from: 150.8, to: 153.05 }),
  lente(CAM1, 7.0, 400, 1215, 760, 200, <Placa2 l1="ER IST ELIA" t0={153.55} t1={154.85} fs={70} check={154.3} bg={AMBAR} />, { from: 153.5, to: 155.15 }),
  lente(CAM1, 7.0, 400, 1215, 760, 200, <Placa2 l1="EINMAL ZU STERBEN" t0={155.25} t1={156.45} fs={62} check={155.65} bg={AMBAR} />, { from: 155.2, to: 156.75 }),
  lente(CAM1, 7.0, 380, 1215, 700, 200, <Placa2 l1="GESTRICHEN?" t0={156.5} fs={70} />, { from: 156.45 }),
  lente(CAM1, 6.95, 360, 1410, 620, 260, <Keine />, { from: 157.85 }),
  KONRAD_BUSTO,
  PE,
  RUBI0o,
  lente(CAM1, 6.9, 540, 960, 1300, 2200, <Blatt t0={T_BL0} t1={2 * T_X - T_BL0} />, { from: T_BL0 - 0.02 }),
];
const s1: Shot = { a: A, b: T_X, fade: 0, cam: CAM1, focus: foco1, layers: L1, hits: [157.89] };

// ================= 2. a sala, a pergunta e o laço =================
const DS_W = DS.wohnzimmer ?? [40, 18.88, 16.14, 10.53, 6];
// conserto 0 (trava 4): a irmã do tamanho de gente (≈ 93 % do irmão), pés no tapete à direita; o irmão EM PÉ inteiro (giro 0) até
// «Bruder», com o envelope na mão esquerda; ajoelha em «Bruder/schiebt» e assenta no corpo do quadro 0 (CORPO0, BRUDER0).
// Px «z0» = px de tela com a câmera em z = 0 (origem no canto); rostos fora da faixa 980–1130 nos três pousos.
const SD = DS_W[3] - 0.02, [SX, SY] = Wp(800, 1110, SD), SH = pxw(612, D_BRUDER0);
const D = D_BRUDER0;
// câmera baixa demais (cy grande) faz a fatia da frente (p4, d 6) subir sobre as pernas: cy ≤ 130 com z 2,2 e ≤ 170 com z 1,2
const SA: V2 = [310, 130], ZSA = 2.2, SB: V2 = [268, 170], ZSB = 1.2, SC: V2 = [-115, 0], ZSC = 2.2;
const CAM3: Key[] = [
  K(T_X, SA, ZSA), K(160.3, SA, ZSA + 0.04, 0, "l"),             // a irmã fala («Immer wieder»)
  K(160.8, SB, ZSB, 0, "o"), K(163.58, SB, ZSB + 0.04, 0, "l"),    // os dois e as três placas
  K(164.0, SC, ZSC, 0, "o"),                                       // o pé da árvore: ele ajoelha e empurra
  ...saida(166.0, T_FRZ, SC, ZSC + 0.03),
];
// o irmão de pé: pés em (600, 1495) z0 (chão da fatia p3, pintura y 1110); ao ajoelhar desce até o joelho do quadro 0 (y 1678);
// joelho do desenho 109 u acima da sola
const T_AJ = 163.7, T_EMP = 164.67, T_SOLTA = 165.3;
const PE_DE: Corpo = { th: 0, jx: 600 - 540 + 22 * US_BRUDER, jy: 1495 - 960 - 109 * US_BRUDER };
const corpo3 = (t: number): Corpo => {
  const p = outC(lin(t, T_AJ, T_AJ + 0.4));
  return { th: PE_DE.th + (CORPO0.th - PE_DE.th) * p, jx: PE_DE.jx + (CORPO0.jx - PE_DE.jx) * p, jy: PE_DE.jy + (CORPO0.jy - PE_DE.jy) * p };
};
const DE_PE = { bd1: -6, bd2: -4, be1: 6, be2: 4, pd1: 0, pd2: 0, pe1: 0, pe2: 0, cab: 0 };
const brCh: Chave[] = [
  [0, { ...DE_PE, expr: "nachdenklich", olhar: [14, -4] }],
  [159.53, { expr: "traurig", olhar: [14, -6] }],                                 // «Immer wieder»
  [160.49, { expr: "neutral", olhar: [0, 0], cab: 0 }],                           // «du?»: para a lente
  [161.2, { expr: "nachdenklich", bd1: -150, bd2: -5 }], ...pulo(161.2, 12),      // «Leben»: um dedo
  [161.89, { bd1: -6, bd2: -4, cab: 6 }],                                          // «Gericht»
  [162.75, { expr: "verwirrt", bd1: -40, bd2: -80, be1: 25, be2: 60, cab: 0 }],    // «gar nichts»: ombros (o envelope não sai pela borda)
  [163.4, { ...DE_PE, expr: "nachdenklich", olhar: [-14, 10] }],                   // olha para baixo da árvore
  // «Bruder»: ajoelha com o envelope à frente; «zurück»: o braço esquerdo estica até o canto do envelope (pose do quadro 0)
  [T_AJ, { bd1: -6, bd2: -4, be1: 80, be2: 10, pd1: 10, pd2: -90, pe1: 18, pe2: -90, cab: 6, expr: "nachdenklich", olhar: [-16, 6] }, 0.4],
  [T_EMP, { ...BRUDER0 }, 0.55],
];
const BR3 = pose(brCh, BRUDER0);
const mundoB = (p: V2): V2 => [(p[0] * D) / F, (p[1] * D) / F];
// o envelope na mão esquerda; ao empurrar, deita no chão (achatado, como o cap. 1 o tira em 0,3) e a mão fica no canto direito.
// Em T_FRZ a câmera está no quadro 0 e ele coincide com o envelope pintado: a tampa e ele saem juntos (laço sem salto).
const ENV_W = 211, ENV_OFF: V2 = [-96, -14], ENV_SEG: V2 = [-6, 34], DE3 = D - 0.03;
const deita = (t: number) => outC(lin(t, T_EMP, T_SOLTA));
const EnvMao3: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = deita(t);
  return (<div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ transform: `scale(${0.7 + 0.3 * k}, ${(0.7 + 0.3 * k) * (1 - 0.53 * k)}) rotate(${k * -4}deg)`, filter: "drop-shadow(0 6px 0 rgba(0,0,0,.35))" }}>
      <Umschlag w={w} aberto={1} />
    </div>
  </div>);
};
const ENV3 = H((w, h) => <EnvMao3 w={w} h={h} />, 0, 0, DE3, pxw(ENV_W, D), pxw(ENV_W * 0.62, D), { from: T_X, to: T_FRZ - 0.001, mv: (t) => {
  const r = BR3(t), [mx, my] = telaBruder(r, corpo3(t), maoD(r, -1)), k = deita(t);
  const [x, y] = mundoB([mx + ENV_SEG[0] + (ENV_OFF[0] - ENV_SEG[0]) * k, my + ENV_SEG[1] + (ENV_OFF[1] - ENV_SEG[1]) * k]);
  return { dx: (x * F) / DE3, dy: (y * F) / DE3 };
} });
// tampa própria do envelope pintado (a de comum.tsx copia as tábuas 52 px abaixo, onde está a sombra do próprio envelope, e no
// pé da árvore com a câmera perto virava uma mancha escura com dois riscos): tábuas limpas 84 px abaixo, bordas macias
const tampa8 = (from: number, to?: number, d = (DS.wohnzimmer?.[2] ?? 16.14) - 0.02, x0 = 286, y0 = 928, pw = 178, ph = 68, desce = 84,
  luz = 0.5): Layer => {
  const k = PX;
  const [xc, yc] = Wp(x0 + pw / 2, y0 + ph / 2, d);
  const mask = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, rgba(0,0,0,0) 100%)";
  return H((w, h) => (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={staticFile("glaube/wohnzimmer.jpg")} maxRetries={10} style={{ position: "absolute", maxWidth: "none", width: 1024 * k, height: 1536 * k,
        left: -x0 * k, top: -(y0 + desce) * k, filter: `brightness(${luz})` }} />
    </div>
  ), xc, yc, d, pxw(pw * k, d), pxw(ph * k, d), { from, to });
};
const tampas8 = (from: number, to: number): Layer[] => [tampa8(from, to),
  tampa8(from, to, (DS.wohnzimmer?.[3] ?? 10.53) - 0.01, 318, 962, 120, 32, 34, 0.72)];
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
// o quadro 0 (o irmão com as chaves e o corpo daqui); a placa «GESTRICHEN?» do quadro 0 só volta em «Frage»
const T_GQ = 166.29;
const L3: Layer[] = [
  ...abertura(brCh, [...tampas8(T_X, T_FRZ - 0.001), ENV3], corpo3).map((l) => (l.from === -1 && l.html ? { ...l, from: T_GQ, mv: (t: number) => ({ s: pop(t, T_GQ, 2.2) }) } : l)),
  SCHWESTER,
  lente(CAM3, 3.2, 540, 250, 700, 180, <Placa2 l1="IMMER WIEDER" t0={159.53} t1={163.7} fs={58} />, { to: 164.0 }),
  lente(CAM3, 3.2, 540, 380, 700, 260, <Placa2 l1="EIN LEBEN," l2="DANN GERICHT?" t0={161.2} t1={163.7} fs={52} />, { to: 164.0 }),
  lente(CAM3, 3.2, 540, 505, 700, 180, <Placa2 l1="GAR NICHTS?" t0={162.51} t1={163.7} fs={58} />, { to: 164.0 }),
  lente(CAM3, 3.0, 540, 960, 1300, 2200, <Blatt t0={T_BL0} t1={2 * T_X - T_BL0} />, { to: T_X + 0.25 }),
];
const s3: Shot = { a: T_X, b: T_FRZ, fade: 0, cam: CAM3, focus: 10, layers: L3 };
// o laço: o quadro 0 exato (camadas congeladas no instante 0)
const s4: Shot = { a: T_FRZ, b: B, fade: 0, cam: [[T_FRZ, 0, 0, 0, 0]], focus: 10, clock: () => 0,
  layers: abertura().map((l) => (l.html ? { ...l, html: <Freeze frame={0}>{l.html}</Freeze> } : l)) };

export const CAP8: Shot[] = [s1, s3, s4];
