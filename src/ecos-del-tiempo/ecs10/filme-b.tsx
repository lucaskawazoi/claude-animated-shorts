// ECS10, capítulo B (29,67–59,07 s): o pai é você; «estoy preso» atrás de uma cadeira; o telegrama; o xale de verdade nos ombros de
// tinta; o baú que ninguém solta; ela duvida e a menina empalidece; os papéis do arquivo e a menina ganha sombra.
import "./medidas";
import React from "react";
import type { Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { aparece, brilho, Hc, KV, L, mvs, ptP, surge, ver, voa } from "./pecas";
import type { Pc } from "./pecas";
import { CEN, CH, cai, D, DF, Dentro, Folha, fundo, Gv, iris, Letra, mergulho, peDe, Sello, some, sombra, treme, troca, vis } from "./comum";
import { chal, COC, ESCR, halo, JD, OFI, prova } from "./quadro0";
import { Jul } from "./tinta";
import { q, T_B, T_C, U, VERDE, VERMELHO } from "./tempos";
import { lin } from "../vertical/camadas";
import { outC } from "../vertical/kit";

const Z0: [number, number, number] = [0, 0, 0];
const solta = (txt: string, t0: number, t1: number, [x, y]: [number, number], fs: number, rot = -4, sai = 99) =>
  Hc(COC, (a, b) => <div style={{ width: a, height: b, position: "relative" }}><Letra txt={txt} t0={t0} t1={t1} x={0} y={b * 0.1} fs={b * 0.8} rot={rot} /></div>, [x, y], DF - 0.1, fs * 4.4, fs, { mv: some(sai, 0.2) });

// ---------- B1 · 29,67–33,6 · ¿y por qué no la cuida su padre? … su padre eres tú ----------
const T1 = 33.6;
const JP: [number, number] = [470, 1335];
const PAI: Pc = { src: "est-telegrama-2", px: 700, py: 1335, ph: 740, d: D, base: true };
const B1: Shot = {
  a: T_B, b: T1, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T_B, ver(COC, [480, 940], D, 1.62, 0), -1), KV(30.3, ver(COC, [480, 930], D, 1.68, 0), -1, "l"), KV(30.95, ver(COC, [560, 900], D, 1.22, 0), 0, "io"), KV(32.3, ver(COC, [585, 890], D, 1.27, 0), 0, "l"),
    KV(32.85, ver(COC, [560, 890], D, 1.14, 0), 0, "io"), KV(33.05, ver(COC, [650, 800], D, 1.6, 0), 1.5, "o"), KV(T1, ver(COC, [655, 795], D, 1.68, 0), 1.5, "l")],
  layers: [...fundo(COC), halo(COC, [470, 1000], 560, 900),
    sombra(COC, JP, 240, {}, 0.3),
    // a mão estendida para ninguém
    Jul(COC, "jul-triste", JP, 540, JD, [[T_B, "t2"]], { to: 30.6 }),
    Jul(COC, "jul-mano", JP, 540, JD, [[30.6, "t2"]], { from: 30.6, flip: true, mv: surge(30.55, 0.16) }),
    solta("¿papá?", 30.95, 31.4, [745, 760], 120, -5, 32.6),
    sombra(COC, [700, 1335], 300, { mv: aparece(32.72, 0.2) }),
    Gv(COC, PAI, T1 - 1, 2, { from: 32.6, mv: (t) => ({ dx: (1 - outC(lin(t, 32.62, 33.0))) * 720 }) }),
  ],
  hits: [33.01], flash: [], atmos: { poeira: 14, raios: { x: 0.36, ang: 16, forca: 0.35 } },
};

// ---------- B2 · 33,6–35,85 · «estoy preso»: a grade é o encosto de uma cadeira ----------
const CEL = CEN("cen-celda"), T2 = 35.85, VIRA = 34.95;
const PRE: Pc = { src: "est-preso-1", px: 512, py: 1110, ph: 640, d: D, base: true };
const GRA: Pc = { src: "obj-silla-barrotes", px: 512, py: 1130, ph: 720, d: D - 0.05, base: true };
const REV = iris(CEL, [512, 768], CH - 0.02, 1230, VIRA, VIRA + 0.42, OFI);
const B2: Shot = {
  a: T1, b: T2, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T1, ver(CEL, [512, 700], D, 1.72, 0), 1), KV(34.75, ver(CEL, [512, 690], D, 1.85, 0), 0, "l"), KV(35.3, Z0, 0, "io"), KV(T2, ver(CEL, [512, 768], D, 1.05, 0), 0, "l")],
  layers: [...fundo(CEL), REV.layer,
    Gv(CEL, PRE, T1, 1, { shadow: false, to: VIRA + 0.14, mv: treme(T1 + 0.2, 1.4, 5) }),
    Gv(CEL, { ...PRE, src: "est-preso-2" }, T1, 1, { shadow: false, from: VIRA + 0.14 }),
    L(CEL, GRA, { mv: treme(T1 + 0.2, 1.4, 7) }),
    Hc(CEL, (a, b) => <Folha w={a} h={b}><Letra txt="«estoy preso»" t0={34.3} t1={34.85} x={a * 0.07} y={b * 0.16} fs={b * 0.62} rot={0} /></Folha>, [512, 432], DF - 0.12, 320, 92, { mv: mvs(() => ({ rot: -3 }), aparece(34.1, 0.12, 35.0, 0.2)) }),
    L(CEL, ESCR, { from: VIRA, mv: (t) => ({ dy: (1 - outC(lin(t, VIRA, VIRA + 0.35))) * 700 }) }),
  ],
  hits: [35.12], flash: [], linhas: false,
  atmos: { poeira: 10, raios: { x: 0.5, ang: 6, cor: "rgba(170,200,255,.6)", forca: 0.5 } },
};

// ---------- B3 · 35,85–38,65 · desde un castillo en España… que te estás muriendo ----------
const CAS = CEN("cen-castillo"), T3 = q(1105), T4 = q(1160); // 36,83 · 38,67
const CAMA: Pc = { src: "est-cama-1", px: 512, py: 1330, ph: 350, d: D, base: true };
const P3 = iris(CAS, [462, 372], CH - 0.1, 46, 36.12, T3 - U, CEL, <Dentro ps={[CAMA]} />);
const B3: Shot = {
  a: T2, b: T3, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T2, Z0, 0), KV(36.1, ver(CAS, [500, 560], CH, 1.35, 0), 0, "io"), ...mergulho(36.12, T3 - U, ver(CAS, [500, 555], CH, 1.36), P3)],
  layers: [...fundo(CAS), P3.layer],
};
const CARA = ptP(CAMA, 0.24, 0.24);
const B3b: Shot = {
  a: T3, b: T4, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T3, Z0), KV(37.0, Z0), KV(37.55, ver(CEL, [CARA[0] + 70, CARA[1]], D, 1.75, -90), 0, "io"), KV(38.05, ver(CEL, [CARA[0] + 60, CARA[1]], D, 1.85, -90), 0, "l"), KV(38.3, ver(CEL, [CARA[0] + 20, CARA[1]], D, 2.3, -60), -1.5, "o"), KV(T4, ver(CEL, [CARA[0] + 20, CARA[1]], D, 2.38, -60), -1.5, "l")],
  layers: [...fundo(CEL), sombra(CEL, [512, 1330], 640, {}, 0.7),
    Gv(CEL, CAMA, T3, 1, { swap: troca([38.05, "est-cama-2"]), mv: mvs(treme(37.05, 0.35, 9), treme(37.5, 0.35, 9)) }),
  ],
  atmos: { poeira: 14, raios: { x: 0.5, ang: 6, cor: "rgba(170,200,255,.6)", forca: 0.5 }, de: T3 },
};

// ---------- B4 · 38,67–40,75 · ella te contesta con un telegrama ----------
const T5 = 40.75;
const Telegrama: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(170deg,#f3cf74,#e0b04c)", boxShadow: "0 14px 34px rgba(0,0,0,.55), inset 0 0 40px rgba(120,70,10,.35)", position: "relative", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#3a2412" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.07, textAlign: "center", fontSize: h * 0.17, lineHeight: 1, letterSpacing: h * 0.02 }}>TELEGRAMA</div>
    <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.27, height: h * 0.018, background: "#3a2412" }} />
    <div style={{ position: "absolute", left: w * 0.07, top: h * 0.36, fontSize: h * 0.15, lineHeight: 1.45, whiteSpace: "pre" }}>{"— · · ·  · —  · — ·\n· ·  — ·  · — — ·\n— · —  · ·  — — —"}</div>
  </div>
);
const TEL: Pc = { src: "bare-telegrama", px: 360, py: 1330, ph: 750, d: D, base: true };
const B4: Shot = {
  a: T4, b: T5, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T4, ver(COC, [510, 890], D, 1.12, 0), 1), KV(39.0, ver(COC, [510, 890], D, 1.15, 0), 1, "l"), KV(39.5, ver(COC, [420, 840], D, 1.5, 0), 0, "io"), KV(40.0, ver(COC, [430, 835], D, 1.55, 0), 0, "l"), KV(40.35, ver(COC, [530, 850], D, 1.32, 0), 0, "io"), KV(T5, ver(COC, [535, 850], D, 1.36, 0), 0, "l")],
  layers: [...fundo(COC), sombra(COC, [360, 1330], 300),
    Gv(COC, TEL, T4, 2, { swap: troca([39.5, "bare-telegrama-b"], [40.5, "bare-telegrama"]) }),
    L(COC, { src: "obj-mesa", px: 700, py: 1430, ph: 330, d: DF, base: true }),
    L(COC, { src: "obj-telegrafo", px: 590, py: 1138, ph: 128, d: DF - 0.004, base: true }, { mv: (t) => ({ rot: Math.sin(t * 40) > 0.2 ? -1.6 : 0, dy: Math.sin(t * 40) > 0.2 ? 5 : 0 }) }),
    Hc(COC, (a, b) => <Telegrama w={a} h={b} />, [548, 850], DF - 0.5, 430, 260, { mv: (t) => { const p = outC(lin(t, 40.02, 40.4)); return { dx: (1 - p) * -330, dy: (1 - p) * -60, s: 0.14 + 0.86 * p, rot: -30 * (1 - p) - 4, o: t < 40.02 ? 0 : 1 }; } }),
  ],
  atmos: { poeira: 14, raios: { x: 0.36, ang: 16, forca: 0.4 } },
};

// ---------- B5 · 40,75–45,1 · «moriré tranquilo, mi hija tendrá quien la proteja» ----------
const T6 = 43.2, T7 = 45.0;
const AGR: Pc = { src: "est-telegrama-1", px: 400, py: 1370, ph: 800, d: D, base: true };
const B5: Shot = {
  a: T5, b: T6, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T5, ver(OFI, [400, 780], D, 1.75, 0), -1), KV(41.55, ver(OFI, [410, 770], D, 1.86, 0), -1, "l"), KV(42.15, ver(OFI, [540, 780], D, 1.22, 0), 0, "io"), KV(42.55, ver(OFI, [640, 700], DF, 1.55, -60), 0.5, "io"), KV(T6, ver(OFI, [650, 690], DF, 1.64, -60), 0.5, "l")],
  layers: [...fundo(OFI), sombra(OFI, [400, 1370], 300),
    Gv(OFI, AGR, T5, 1, { swap: troca([41.57, "est-telegrama-2"], [42.3, "est-telegrama-1"]) }),
    prova(OFI, "bare-6", [690, 870], 860, DF - 0.1, { mv: mvs(() => ({ rot: 2.5 }), voa(41.75, 42.15, 700, 500, 25)) }, [[0.06, 0.295, 0.88, 0.06, 42.6]]),
  ],
  atmos: { poeira: 10, raios: { x: 0.3, ang: 14, cor: "rgba(150,190,255,.5)", forca: 0.4 } },
};
const JX: [number, number] = [600, 1340], JX_H = 560;
const KNE: Pc = { src: "bare-chal", px: 330, py: 1335, ph: 590, d: D, base: true };
const MAOS = ptP(KNE, 0.92, 0.32);
const B5b: Shot = {
  a: T6, b: T7, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T6, ver(COC, [436, 948], D, 1.06, 0), 0), KV(43.7, ver(COC, [440, 970], D, 1.1, 0), 0, "l"), KV(44.2, ver(COC, [462, 930], D, 1.3, -40), -0.8, "io"), KV(T7, ver(COC, [464, 925], D, 1.36, -40), -0.8, "l")],
  layers: [...fundo(COC), halo(COC, [600, 1010], 560, 900), sombra(COC, [330, 1335], 420), sombra(COC, JX, 250, {}, 0.32),
    Gv(COC, KNE, T6, 1, { shadow: false, swap: troca([44.2, "bare-chal-b"]) }),
    Jul(COC, "jul-triste", JX, JX_H, JD, [[T6, "t2"]], { to: 43.86, life: 0 }),
    Jul(COC, "jul-parada-b", JX, JX_H, JD, [[43.86, "t2"]], { from: 43.86, life: 0 }),
    chal(COC, "jul-parada-b", JX, JX_H, JD - 0.02, { mv: (t) => { const p = outC(lin(t, 43.3, 43.8)), k = 1 - lin(t, 43.8, 43.95), s = t < 43.8 ? 1 : 1 + 0.08 * k; return { dx: (1 - p) * (MAOS[0] - JX[0]) * 1.5625, dy: (1 - p) * -90 - Math.sin(Math.PI * p) * 90, rot: (1 - p) * -24, s: (0.72 + 0.28 * p) * s }; } }),
    Hc(COC, (a, b) => <Sello w={a} h={b} txt="RESUELTO" from={44.32} cor={VERDE} rot={-9} />, [500, 735], DF - 0.5, 330, 94),
  ],
  hits: [44.32], flash: [], linhas: false, atmos: { poeira: 18, raios: { x: 0.36, ang: 16, forca: 0.5 } },
};

// ---------- B6 · 45,0–47,15 · ¿y ella qué gana? ----------
const T8 = 47.13;
const MES: Pc = { src: "obj-mesa", px: 512, py: 1400, ph: 330, d: DF, base: true };
const MAR: Pc = { src: "marido-piensa", px: 640, py: 1115, ph: 470, d: D - 0.02, base: true };
const DUD: Pc = { src: "bare-duda-b", px: 330, py: 1325, ph: 760, d: D, base: true };
const B6: Shot = {
  a: T7, b: T8, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T7, ver(COC, [640, 800], D, 1.7, 0), 1), KV(45.75, ver(COC, [630, 800], D, 1.78, 0), 1, "l"), KV(46.35, ver(COC, [500, 830], D, 1.2, 0), 0, "io"), KV(T8, ver(COC, [500, 830], D, 1.27, 0), 0, "l")],
  layers: [...fundo(COC),
    Gv(COC, DUD, T7, 2, { swap: troca([46.45, "bare-parada"]) }),
    Gv(COC, MAR, T7, 1, { shadow: false, swap: troca([46.1, "marido-piensa-b"]) }),
    L(COC, MES), L(COC, { src: "obj-sobre", px: 420, py: 1110, ph: 84, d: DF - 0.02, rot: -6 }),
  ],
  atmos: { poeira: 14, raios: { x: 0.36, ang: 16, forca: 0.35 } },
};

// ---------- B7 · 47,13–50,0 · un baúl, con un papel escondido que vale una fortuna ----------
const DEP = CEN("cen-deposito"), T9 = 50.0;
const BAU: Pc = { src: "obj-baul", px: 500, py: 1330, ph: 400, d: D - 0.03, base: true };
const BAA: Pc = { src: "obj-baul-abierto", px: 500, py: 1335, ph: 500, d: D - 0.03, base: true };
const Fortuna: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: h * 0.62, lineHeight: 1, color: "#1d4a33", whiteSpace: "nowrap" }}>una fortuna</div>;
const sobe = (t: number) => { const p = outC(lin(t, 48.3, 49.0)); return { dy: (1 - p) * 420, s: 0.45 + 0.55 * p, rot: -3 + 2 * Math.sin(t * 2.2), o: lin(t, 48.3, 48.42) }; };
const B7: Shot = {
  a: T8, b: T9, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T8, ver(DEP, [500, 960], D, 1.14, 0)), KV(47.4, ver(DEP, [500, 970], D, 1.18, 0), 0, "l"), KV(47.95, ver(DEP, [500, 1060], D, 1.42, -20), 0, "io"), KV(48.3, ver(DEP, [500, 1070], D, 1.45, -20), 0, "l"), KV(48.95, ver(DEP, [540, 860], D, 1.24, -20), 0, "io"), KV(T9, ver(DEP, [545, 840], D, 1.32, -20), 0, "l")],
  layers: [...fundo(DEP), sombra(DEP, [500, 1335], 700, { mv: aparece(47.25, 0.12) }, 0.75),
    // ela se inclina para ver, iluminada pelo ouro
    Gv(DEP, { src: "bare-sorpresa", px: 705, py: 1320, ph: 790, d: D, base: true }, T8, 2, { from: 47.95, swap: troca([49.05, "bare-sorpresa-b"]), mv: (t) => ({ dx: (1 - outC(lin(t, 47.95, 48.4))) * 520 }) }),
    L(DEP, BAU, { to: 47.93, mv: mvs(cai(47.1, 0.32, 1700), treme(47.32, 0.3, 14)) }),
    L(DEP, BAA, { from: 47.93, mv: surge(47.86, 0.2) }),
    Hc(DEP, brilho("255,196,70"), [490, 940], D - 0.04, 900, 760, { mv: aparece(48.0, 0.5) }),
    L(DEP, { src: "obj-papel-banco", px: 445, py: 755, ph: 245, d: DF - 0.2 }, { mv: sobe }),
    Hc(DEP, (a, b) => <Fortuna w={a} h={b} />, [445, 747], DF - 0.22, 280, 92, { mv: sobe }),
  ],
  hits: [47.32, 49.05], flash: [], atmos: { poeira: 30, raios: { x: 0.55, ang: 4, forca: 0.5 } },
};

// ---------- B8 · 50,0–53,45 · pero lo tiene el juzgado, y no lo suelta hasta que alguien pague ----------
const T10 = 53.45;
const JB = peDe("jul-baul", [380, 975], 470, 0.5, 0.53);
const B8: Shot = {
  a: T9, b: T10, focus: 10, fade: 0.1, desf: () => 0,
  cam: [KV(T9, ver(DEP, [512, 900], D, 1.2, 0)), KV(50.4, ver(DEP, [512, 960], D, 1.3, 0), 0, "io"), KV(50.6, ver(DEP, [512, 960], D, 1.32, 0), 0, "l"), KV(51.1, ver(DEP, [430, 900], D, 1.45, 0), -1, "io"), KV(51.9, ver(DEP, [420, 890], D, 1.52, 0), -1, "l"), KV(52.45, ver(DEP, [540, 860], D, 1.24, 0), 0, "io"), KV(T10, ver(DEP, [560, 850], D, 1.33, 0), 0.6, "l")],
  layers: [...fundo(DEP), sombra(DEP, [500, 1335], 700, {}, 0.75),
    L(DEP, BAA, { to: 50.12 }), L(DEP, BAU, { from: 50.12, mv: mvs(treme(50.12, 0.2, 8), treme(50.62, 0.3, 16)) }),
    // o golpista sai de trás do baú
    Gv(DEP, { src: "est-mira-b", px: 690, py: 1180, ph: 520, d: D, base: true }, T9, 1, { shadow: false, from: 51.9, mv: (t) => ({ dy: (1 - outC(lin(t, 51.95, 52.3))) * 560 }) }),
    Jul(DEP, "jul-baul", JB, 470, JD - 0.05, [[50.95, "t2"], [51.5, "t3"]], { life: 0.4, from: 50.95, mv: surge(50.95, 0.22) }),
    // o martelo do juizado
    L(DEP, { src: "obj-martillo", px: 640, py: 850, ph: 190, d: DF - 0.2 }, { mv: (t) => { const g = lin(t, 50.28, 50.5), b = outC(lin(t, 50.52, 50.62)), s = lin(t, 50.95, 51.2); return { rot: 6 + 46 * g * (1 - b), dx: 40 * g * (1 - b) + s * 900, dy: -120 * g * (1 - b) + 40 * b, o: lin(t, 50.12, 50.24) * (1 - s) }; } }),
    Hc(DEP, (a, b) => <Sello w={a} h={b} txt="RETENIDO" from={50.64} cor={VERMELHO} rot={-7} />, [425, 1180], DF - 0.3, 380, 106, { mv: some(52.5, 0.12) }),
    Hc(DEP, (a, b) => <Sello w={a} h={b} txt="PAGA PRIMERO" from={52.66} cor={VERMELHO} rot={-7} />, [552, 1180], DF - 0.32, 470, 94),
  ],
  hits: [50.62, 52.66], flash: [], linhas: false, atmos: { poeira: 24, raios: { x: 0.55, ang: 4, forca: 0.45 } },
};

export const SHOTS_B: Shot[] = [B1, B2, B3, B3b, B4, B5, B5b, B6, B7, B8];
export const SHOTS = SHOTS_B;
export const CARTOES_B: Cartao[] = [];
export const ROTULOS_B: Rotulo[] = [
  { a: 29.85, b: 32.4, txt: "PROBLEMA 2: ¿Y SU PADRE?" },
  { a: 32.62, b: 33.6, txt: "SU PADRE ERES TÚ", cor: "ouro" },
  { a: 35.95, b: 38.0, txt: "CASTILLO DE ALICANTE", cor: "branco" },
  { a: 38.85, b: 40.7, txt: "ELLA RESPONDE", cor: "branco" },
  { a: 41.9, b: 43.15, txt: "CARTA REAL · 1910" },
  { a: 45.12, b: 47.05, txt: "PROBLEMA 3: ¿QUÉ GANA?" },
];
