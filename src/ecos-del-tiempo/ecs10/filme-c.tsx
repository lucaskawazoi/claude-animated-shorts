// ECS10, capítulo C (59,07–116,67 s): ele «morre»; a carta da menina; o cobro; 49 días; o segredo; «y funciona»; os três de mãos
// dadas até o banco; o banco pergunta por outro lado; «esa cuenta no existe» e a tinta escorre (o plano impossível).
import "./medidas";
import React from "react";
import { Img } from "remotion";
import type { Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { aparece, brilho, Contador, Hc, KV, L, mvs, ptP, surge, ver, voa, Xis } from "./pecas";
import type { Pc } from "./pecas";
import { CEN, CH, cai, D, DF, Dentro, Folha, fundo, Gv, img, iris, Letra, mergulho, peDe, Sello, some, sombra, treme, troca, vis } from "./comum";
import { chal, COC, ESCR, EST, halo, JD, mesa1910, OFI, prova } from "./quadro0";
import { caixa, desenho, Jul, ptJ } from "./tinta";
import { q, T_C, T_D, U, VERDE, VERMELHO } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import { clamp, outC } from "../vertical/kit";

const Z0: [number, number, number] = [0, 0, 0];
const K = 1.5625;

// ---------- C1 · 59,07–61,3 · lo va a pensar demasiado ----------
const T1 = 61.25;
const Reloj: React.FC<{ w: number; h: number; vel: number }> = ({ w, h, vel }) => {
  const t = useNow(), pt = (comp: number, gr: number, ang: number) => <div style={{ position: "absolute", left: "50%", top: "53.5%", width: w * gr, height: h * comp, marginLeft: -w * gr / 2, marginTop: -h * comp, transformOrigin: "50% 100%", transform: `rotate(${ang}deg)`, background: "#1d1510", borderRadius: w * gr }} />;
  return <div style={{ width: w, height: h, position: "relative" }}><Img src={img("obj-reloj")} maxRetries={10} style={{ width: "100%", height: "100%" }} />{pt(0.19, 0.035, t * vel / 12)}{pt(0.28, 0.022, t * vel)}</div>;
};
const MES: Pc = { src: "obj-mesa", px: 512, py: 1405, ph: 330, d: DF, base: true };
const entra = (t0: number) => (t: number) => ({ dy: (1 - outC(lin(t, t0, t0 + 0.4))) * 1300 });
const C1: Shot = {
  a: T_C, b: T1, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_C, ver(COC, [505, 470], D, 1.95, 0), -2), KV(59.75, ver(COC, [505, 480], D, 1.85, 0), -2, "l"), KV(60.4, ver(COC, [508, 770], D, 1.1, 0), 0, "io"), KV(T1, ver(COC, [508, 772], D, 1.15, 0), 0, "l")],
  layers: [...fundo(COC),
    Hc(COC, (a, b) => <Reloj w={a} h={b} vel={420} />, [505, 470], D + 0.1, 270, 300, { mv: (t) => ({ rot: 2 * Math.sin(t * 24) }) }),
    Gv(COC, { src: "bare-duda-b", px: 300, py: 1330, ph: 760, d: D, base: true }, T_C, 1, { swap: troca([60.55, "bare-parada"]), mv: entra(59.62) }),
    Gv(COC, { src: "marido-piensa", px: 690, py: 1120, ph: 480, d: D, base: true }, T_C, 2, { shadow: false, mv: entra(59.74) }),
    L(COC, MES), L(COC, { src: "obj-sobre", px: 470, py: 1112, ph: 84, d: DF - 0.02, rot: 5 }),
  ],
  atmos: { poeira: 12, raios: { x: 0.36, ang: 16, forca: 0.3 } },
};

// ---------- C2 · 61,25–62,95 · entonces… te mueres ----------
const T2 = 62.95;
const MUE: Pc = { src: "est-muerto-1", px: 540, py: 1062, ph: 158, d: DF - 0.04, base: true };
const CMU = ptP(MUE, 0.1, 0.5);
const C2: Shot = {
  a: T1, b: T2, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T1, ver(OFI, [500, 840], D, 1.25, 0), 0), KV(62.1, ver(OFI, [500, 850], D, 1.3, 0), 0, "l"), KV(62.37, ver(OFI, [512, 930], D, 1.28, 0), 0, "i"), KV(62.55, ver(OFI, [CMU[0] + 130, 990], DF, 1.95, 0), -2, "io"), KV(T2, ver(OFI, [CMU[0] + 120, 990], DF, 2.05, 0), -2, "l")],
  layers: [...fundo(OFI),
    Gv(OFI, EST, T1, 2, { shadow: false, to: 62.2, swap: troca([61.6, "est-escribe-b"], [61.9, "est-mira"]), mv: (t) => ({ rot: -14 * lin(t, 62.02, 62.2), dx: -160 * lin(t, 62.02, 62.2), dy: 120 * lin(t, 62.02, 62.2) }) }),
    L(OFI, ESCR),
    L(OFI, MUE, { from: 62.12, swap: troca([62.72, "est-muerto-2"]), mv: mvs((t) => { const p = lin(t, 62.12, 62.37); return { dy: -(1 - p * p) * 420, rot: -16 * (1 - p) }; }, treme(62.37, 0.3, 12)) }),
  ],
  hits: [62.37], flash: [], atmos: { poeira: 22, raios: { x: 0.3, ang: 14, cor: "rgba(150,190,255,.5)", forca: 0.4 } },
};

// ---------- C3 · 62,95–67,3 · la niña escribe desde su escuela ----------
const COL = CEN("cen-colegio"), TLA = CEN("cen-tela"), T3 = 64.7, T4 = 67.3;
const SIL: Pc = { src: "obj-silla", px: 450, py: 1345, ph: 470, d: JD + 0.03, base: true, flip: true };
const JE = peDe("jul-escribe", [470, 1130], 620, 0.42, 0.64);
const HOJ = ptJ("jul-escribe", JE, 620, 0.62, 0.35);
const C3: Shot = {
  a: T2, b: T3, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T2, ver(COL, [500, 900], D, 1.12, 0)), KV(63.3, ver(COL, [500, 900], D, 1.16, 0), 0, "l"), KV(63.95, ver(COL, [HOJ[0] - 40, HOJ[1] - 20], D, 1.75, -40), -1, "io"), KV(T3, ver(COL, [HOJ[0] - 30, HOJ[1] - 20], D, 1.86, -40), -1, "l")],
  layers: [...fundo(COL), sombra(COL, [470, 1345], 420, {}, 0.6), L(COL, SIL),
    Jul(COL, "jul-escribe", JE, 620, JD, [[T2, "t3"]], { life: 0.4, to: 63.9 }), Jul(COL, "jul-escribe-b", JE, 620, JD, [[63.9, "t3"]], { life: 0.4, from: 63.9 }),
  ],
  atmos: { poeira: 22, raios: { x: 0.25, ang: 20, forca: 0.55 } },
};
const C3b: Shot = {
  a: T3, b: T4, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T3, ver(TLA, [446, 570], DF, 1.18, 0), -2), KV(65.45, ver(TLA, [472, 580], DF, 1.2, 0), -2, "l"), KV(65.95, ver(TLA, [540, 720], DF, 1.12, 0), 1, "io"), KV(66.3, ver(TLA, [560, 640], DF, 1.5, -40), 1.5, "io"), KV(T4, ver(TLA, [560, 650], DF, 1.6, -40), 1.5, "l")],
  layers: [...fundo(TLA),
    Hc(TLA, (a, b) => <Folha w={a} h={b}><Letra txt="Mi querido tío:" t0={64.75} t1={65.5} x={a * 0.08} y={b * 0.14} fs={a * 0.135} pena={a * 0.9} /></Folha>, [512, 800], DF, 640, 860, { mv: () => ({ rot: -3 }) }),
    prova(TLA, "bare-4", [560, 800], 1000, DF - 0.15, { mv: mvs(() => ({ rot: 2 }), voa(65.6, 65.95, 700, 500, 22)) }, [[0.07, 0.205, 0.4, 0.04, 65.98], [0.07, 0.345, 0.86, 0.085, 66.2]]),
  ],
};

// ---------- C4 · 67,3–72,1 · llega el cobro: unos mil dólares ----------
const PTA = CEN("cen-cocina-puerta"), PUE = CEN("cen-pueblo"), T5 = 69.95, T6 = 72.1;
const Dolares: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}><Contador w={w} h={h * 0.72} n={1000} t0={68.6} t1={69.42} /><div style={{ position: "absolute", bottom: 0, width: w, textAlign: "center", fontFamily: "Baloo", fontWeight: 800, fontSize: h * 0.26, lineHeight: 1, color: "#fff", WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill" }}>DÓLARES</div></div>
);
const C4: Shot = {
  a: T4, b: T5, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T4, ver(PTA, [400, 960], CH, 1.7, 0), 1), KV(67.75, ver(PTA, [420, 970], CH, 1.72, 0), 1, "l"), KV(68.3, ver(PTA, [512, 850], D, 1.12, 0), 0, "io"), KV(69.3, ver(PTA, [512, 840], D, 1.17, 0), 0, "l"), KV(69.45, ver(PTA, [520, 800], D, 1.26, 0), 0, "o"), KV(T5, ver(PTA, [520, 800], D, 1.29, 0), 0, "l")],
  layers: [...fundo(PTA),
    L(PTA, { src: "obj-sobre", px: 400, py: 1010, ph: 130, d: CH - 0.03, rot: 4 }, { from: T4, mv: mvs((t) => { const p = outC(lin(t, 67.42, 67.8)); return { dy: (1 - p) * -150, s: 0.7 + 0.3 * p, o: lin(t, 67.42, 67.5) }; }, some(68.15, 0.15)) }),
    Gv(PTA, { src: "bare-sorpresa", px: 715, py: 1345, ph: 760, d: D, base: true }, T4, 2, { swap: troca([68.55, "bare-sorpresa-b"], [69.42, "bare-sorpresa"]) }),
    prova(PTA, "bare-3", [350, 840], 820, DF, { mv: mvs(() => ({ rot: -4 }), voa(68.0, 68.35, 60, 700, 14)) }, [[0.08, 0.57, 0.84, 0.11, 68.6]]),
    Hc(PTA, (a, b) => <Dolares w={a} h={b} />, [488, 600], DF - 0.3, 420, 190, { from: 68.55, mv: surge(68.55, 0.15) }),
  ],
  hits: [69.42], flash: [], atmos: { poeira: 14 },
};
const C4b: Shot = {
  a: T5, b: T6, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T5, ver(PUE, [330, 930], D, 1.5, 0), 0), KV(70.5, ver(PUE, [340, 920], D, 1.52, 0), 0, "l"), KV(71.25, ver(PUE, [512, 780], D, 1.08, 0), 0, "io"), KV(T6, ver(PUE, [512, 770], D, 1.12, 0), 0, "l")],
  layers: [...fundo(PUE), sombra(PUE, [330, 1350], 340, {}, 0.7), sombra(PUE, [690, 1352], 460, {}, 0.7),
    Gv(PUE, { src: "minero-1", px: 330, py: 1345, ph: 760, d: D, base: true }, T5, 1, { swap: troca([71.2, "minero-2"]) }),
    L(PUE, { src: "obj-monedas", px: 690, py: 1350, ph: 960, d: D - 0.02, base: true }, { mv: (t) => ({ dy: (1 - outC(lin(t, 70.35, 71.7))) * 1750, dx: 3 * Math.sin(t * 60) * (t < 71.7 ? 1 : 0) }) }),
  ],
  atmos: { poeira: 16 },
};

// ---------- C5 · 72,1–74,9 · 49 días, o pierden el baúl ----------
const DEP = CEN("cen-deposito"), T7 = 74.9;
const BAU: Pc = { src: "obj-baul", px: 500, py: 1330, ph: 400, d: D - 0.03, base: true };
const JA = peDe("jul-agarra", [470, 985], 560, 0.5, 0.36);
const foge = (t: number) => { const p = lin(t, 74.12, 74.75); return { dx: 1500 * p * p * p }; };
const C5: Shot = {
  a: T6, b: T7, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T6, ver(DEP, [470, 900], D, 1.55, 0), 0), KV(72.6, ver(DEP, [480, 880], D, 1.3, 0), 0, "io"), KV(73.9, ver(DEP, [490, 880], D, 1.42, 0), 0, "l"), KV(74.3, ver(DEP, [540, 900], D, 1.2, 0), 0, "io"), KV(T7, ver(DEP, [540, 900], D, 1.22, 0), 0, "l")],
  layers: [...fundo(DEP), sombra(DEP, [500, 1335], 700, { mv: foge }, 0.75),
    Jul(DEP, "jul-agarra", JA, 560, D, [[T6, "t3"]], { life: 0.4, mv: mvs(foge, treme(73.3, 1.4, 5)) }),
    L(DEP, BAU, { mv: mvs(foge, treme(73.3, 1.4, 6)) }),
    Hc(DEP, (a, b) => <Contador w={a} h={b} n={49} t0={72.25} t1={72.6} />, [500, 672], DF - 0.3, 330, 190, { to: 73.3 }),
    Hc(DEP, (a, b) => <Contador w={a} h={b} n={0} de={49} t0={73.3} t1={74.15} />, [500, 672], DF - 0.3, 330, 190, { from: 73.3 }),
  ],
  hits: [74.15], flash: [], linhas: false, atmos: { poeira: 22, raios: { x: 0.55, ang: 4, forca: 0.45 } },
};

// ---------- C6 · 74,9–81,4 · se lo va a contar a alguien; «que nadie sepa que la niña es mi hija» ----------
const CAL = CEN("cen-calle-banco"), T8 = 77.5, T9 = 79.6, T10 = 81.4;
const passo = (t: number) => Math.floor(t / 0.27) % 2;
const C6: Shot = {
  a: T7, b: T8, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T7, ver(CAL, [690, 820], D, 1.55, 0), 1), KV(75.5, ver(CAL, [680, 820], D, 1.6, 0), 1, "l"), KV(76.2, ver(CAL, [512, 850], D, 1.12, 0), 0, "io"), KV(76.85, ver(CAL, [512, 850], D, 1.15, 0), 0, "l"), KV(77.1, ver(CAL, [640, 800], D, 1.5, 0), -1, "o"), KV(T8, ver(CAL, [650, 800], D, 1.55, 0), -1, "l")],
  layers: [...fundo(CAL), sombra(CAL, [720, 1345], 460, {}, 0.6), sombra(CAL, [330, 1345], 300, {}, 0.6),
    Gv(CAL, { src: "vecinas-1", px: 720, py: 1340, ph: 740, d: D, base: true }, T7, 1, { swap: troca([75.45, "vecinas-2"], [76.2, "vecinas-1"], [77.0, "vecinas-2"]) }),
    L(CAL, { src: "bare-camina-1", px: 330, py: 1340, ph: 750, d: D, base: true }, { shadow: true, life: 0, to: 76.45, seq: (t) => `bare-camina-${1 + passo(t)}.png`, mv: (t) => ({ dx: -520 * (1 - lin(t, 75.5, 76.45)), dy: -Math.abs(Math.sin((t * Math.PI) / 0.27)) * 8 }) }),
    Gv(CAL, { src: "bare-duda-b", px: 330, py: 1340, ph: 750, d: D, base: true }, 76.45, 2, { from: 76.45, swap: troca([77.0, "bare-sorpresa"]) }),
  ],
  atmos: { poeira: 14 },
};
const JS: [number, number] = [430, 1340];
const cort = (lado: 1 | -1) => (t: number) => { const p = outC(lin(t, 77.62, 78.15)); return { dx: lado * (1 - p) * 300, dy: 6 * Math.sin(t * 5) * (1 - p) }; };
const C6b: Shot = {
  a: T8, b: T9, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T8, ver(COC, [560, 640], D, 1.35, 0), 0), KV(78.0, ver(COC, [560, 660], D, 1.4, 0), 0, "l"), KV(78.5, ver(COC, [530, 860], D, 1.3, 0), 0, "io"), KV(T9, ver(COC, [530, 850], D, 1.4, 0), 0, "l")],
  layers: [...fundo(COC),
    L(COC, { src: "obj-cortina", px: 365, py: 340, ph: 700, d: CH + 0.5 }, { mv: cort(-1) }), L(COC, { src: "obj-cortina", px: 612, py: 340, ph: 700, d: CH + 0.5, flip: true }, { mv: cort(1) }),
    halo(COC, [430, 1020], 540, 900, { mv: aparece(78.0, 0.3) }, "255,244,214", 0.6),
    sombra(COC, [715, 1340], 300), sombra(COC, [470, 1346], 420, {}, 0.6),
    Gv(COC, { src: "bare-cortina-1", px: 715, py: 1335, ph: 780, d: D, base: true }, T8, 2, { swap: troca([78.42, "bare-cortina-2"]) }),
    Jul(COC, "jul-parada-b", JS, 590, JD, [[T8, "t3"]], { to: 78.42 }), Jul(COC, "jul-shh", JS, 590, JD, [[78.42, "t3"]], { from: 78.42, mv: surge(78.36, 0.14) }),
  ],
  atmos: { poeira: 10 },
};
const C6c: Shot = {
  a: T9, b: T10, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T9, ver(TLA, [512, 880], DF, 1.2, 0), -1), KV(80.1, ver(TLA, [512, 1010], DF, 1.62, -90), -1.5, "io"), KV(T10, ver(TLA, [530, 1010], DF, 1.72, -90), -1.5, "l")],
  layers: [...fundo(TLA),
    prova(TLA, "bare-6", [512, 770], 1080, DF, { mv: mvs(() => ({ rot: -1.5 }), voa(79.5, 79.85, -600, 400, -20)) }, [[0.06, 0.755, 0.88, 0.06, 80.05]]),
    Hc(TLA, (a, b) => <Sello w={a} h={b} txt="RESUELTO" from={80.98} cor={VERDE} rot={-8} />, [530, 885], DF - 0.4, 350, 74),
  ],
  hits: [80.98], flash: [], linhas: false,
};

// ---------- C7 · 81,4–86,05 · y funciona; «una vieja estafa» ----------
const T11 = 83.2, T12 = 86.05;
const C7: Shot = {
  a: T10, b: T11, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T10, ver(COC, [525, 880], D, 1.02, 0), 0), KV(81.5, ver(COC, [525, 880], D, 1.03, 0), 0, "l"), KV(81.75, ver(COC, [530, 930], D, 1.14, 0), 0, "o"), KV(82.4, ver(COC, [530, 930], D, 1.16, 0), 0, "l"), KV(T11, ver(COC, [505, 880], D, 1.06, 0), 0, "io")],
  layers: [...fundo(COC), ...mesa1910(T10, troca([81.58, "bare-mesa-c"], [82.6, "bare-mesa"]), [[T10, "t3"]]), sombra(COC, [700, 1348], 460, {}, 0.6)],
  hits: [81.58], flash: [], linhas: false, atmos: { poeira: 18, raios: { x: 0.36, ang: 16, forca: 0.5 } },
};
const Diario: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), se = "Georgia, 'Times New Roman', serif";
  return (
    <div style={{ width: w, height: h, background: "linear-gradient(175deg,#ece4d0,#d8ccb0)", boxShadow: "0 18px 44px rgba(0,0,0,.6), inset 0 0 60px rgba(110,80,40,.35)", padding: `${h * 0.04}px ${w * 0.06}px`, boxSizing: "border-box", fontFamily: se, color: "#221c14", position: "relative", overflow: "hidden" }}>
      <div style={{ textAlign: "center", fontSize: w * 0.095, fontWeight: 700, lineHeight: 1.05, whiteSpace: "nowrap" }}>The New York Times</div>
      <div style={{ textAlign: "center", borderTop: "3px solid #221c14", borderBottom: "3px solid #221c14", margin: `${h * 0.02}px 0`, fontSize: w * 0.045, padding: `${h * 0.008}px 0` }}>20 de marzo de 1898 · pág. 12</div>
      <div style={{ textAlign: "center", fontSize: w * 0.135, fontWeight: 700, lineHeight: 1.02 }}>AN OLD SWINDLE REVIVED</div>
      <div style={{ textAlign: "center", marginTop: h * 0.02, fontFamily: "Baloo", fontWeight: 800, fontSize: w * 0.098, lineHeight: 1.1, whiteSpace: "nowrap" }}>
        <span style={{ backgroundImage: "linear-gradient(rgba(255,214,40,.75),rgba(255,214,40,.75))", backgroundRepeat: "no-repeat", backgroundSize: `${100 * outC(lin(NOW, 85.0, 85.8))}% 82%`, backgroundPosition: "0 40%" }}>«una vieja estafa»</span></div>
      <div style={{ display: "flex", gap: w * 0.04, marginTop: h * 0.03 }}>{[0, 1, 2].map((c) => <div key={c} style={{ flex: 1 }}>{Array.from({ length: 16 }, (_, i) => <div key={i} style={{ height: h * 0.009, marginBottom: h * 0.011, background: "rgba(34,28,20,.5)", width: `${i % 5 === 4 ? 62 : 100}%` }} />)}</div>)}</div>
    </div>
  );
};
const LOZ: Pc = { src: "obj-loza", px: 420, py: 1130, ph: 400, d: DF - 0.02, base: true };
const C7b: Shot = {
  a: T11, b: 86.7, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T11, ver(COC, [555, 930], D, 1.2, 0), -1), KV(84.0, ver(COC, [555, 920], D, 1.26, 0), -1, "l"), KV(84.6, ver(COC, [512, 800], D, 1.15, 0), 0, "io"), KV(85.1, ver(COC, [505, 730], DF, 1.27, 0), 0, "io"), KV(86.7, ver(COC, [505, 735], DF, 1.33, 0), 0.6, "l")],
  layers: [...fundo(COC),
    Gv(COC, { src: "bare-parada-b", px: 715, py: 1335, ph: 770, d: D, base: true }, T11, 2, { swap: troca([83.9, "bare-parada"]) }),
    L(COC, MES), L(COC, LOZ),
    Hc(COC, (a, b) => <Diario w={a} h={b} />, [500, 780], DF - 0.4, 560, 700, { mv: (t) => { const p = outC(lin(t, 84.05, 84.6)); return { dx: (1 - p) * -60, dy: (1 - p) * 330, s: 0.18 + 0.82 * p, rot: 30 * (1 - p) - 2, o: lin(t, 84.05, 84.12) }; } }),
  ],
  atmos: { poeira: 14, raios: { x: 0.36, ang: 16, forca: 0.35 } },
};

// ---------- C8 · 86,7–91,95 · los tres de la mano, al banco; ¿quién los salva? ----------
const BAN = CEN("cen-banco"), T13 = 91.95, P = 86.7;
const BC: Pc = { src: "bare-camina-1", px: 275, py: 1340, ph: 530, d: D, base: true };
const MB = ptP(BC, 0.95, 0.5), JW = 432;
const JC = peDe("jul-camina-1", MB, JW, 0.22, 0.375); JC[1] = 1340;
const MJ = ptJ("jul-camina-1", JC, JW, 0.78, 0.375);
const MC0: Pc = { src: "marido-camina-1", px: 0, py: 1340, ph: 581, d: D, base: true };
const MC: Pc = { ...MC0, px: MJ[0] - ptP(MC0, 0.07, 0.55)[0] };
const anda3 = (k: number) => (t: number) => { const p = lin(t, P, 90.6), v = t < 90.6 ? 1 : 0; return { dx: (-250 + 250 * p) * K, dy: -Math.abs(Math.sin(((t + k) * Math.PI) / 0.27)) * 9 * v }; };
const parado = (nome: string) => (t: number) => `${nome}-${t < 90.6 ? 1 + passo(t) : 1}.png`;
const cj = caixa("jul-camina-1", JC, JW);
const jn = (n: number) => desenho(`jul-camina-${n}`, [[0, "t3"]]);
const PB = iris(CAL, [845, 965], CH + 0.05, 120, 91.25, T13 - U, BAN, <Dentro ps={[]} />);
const C8: Shot = {
  a: P, b: T13, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(P, ver(CAL, [350, 1000], D, 1.2, 0), 0), KV(87.3, ver(CAL, [360, 1000], D, 1.24, 0), 0, "l"), KV(87.85, ver(CAL, [345, 1060], D, 2.05, 0), 0, "io"), KV(88.7, ver(CAL, [400, 1060], D, 2.08, 0), 0, "l"), KV(89.3, ver(CAL, [570, 1040], D, 1.8, 0), 0, "io"), KV(89.75, ver(CAL, [595, 1040], D, 1.8, 0), 0, "l"), KV(90.3, ver(CAL, [512, 830], D, 1.04, 0), 0, "io"),
    ...mergulho(91.0, T13 - U, ver(CAL, [530, 800], D, 1.07, 0), PB)],
  layers: [...fundo(CAL), PB.layer,
    ...[[BC.px, 240], [JC[0], 240], [MC.px, 280]].map(([x, w], i) => sombra(CAL, [x, 1345], w, { mv: (t) => ({ dx: anda3(0)(t).dx, o: 1 - lin(t, 91.2, 91.4) }) }, i === 1 ? 0.4 : 0.6)),
    L(CAL, BC, { life: 0, seq: parado("bare-camina"), mv: mvs(anda3(0), some(91.2, 0.2)) }),
    L(CAL, { src: "tinta/jul-camina-1", px: cj.px, py: cj.py, ph: cj.h, d: JD, base: true }, { life: 0, seq: (t) => (t < 90.6 ? jn(1 + passo(t + 0.13)) : jn(1))(t), mv: mvs(anda3(0.13), some(91.2, 0.2)) }),
    L(CAL, MC, { life: 0, seq: parado("marido-camina"), mv: mvs(anda3(0.08), some(91.2, 0.2)) }),
  ],
  atmos: { poeira: 16 },
};

// ---------- C9 · 91,95–96,5 · su banco: preguntó por otro lado ----------
const MAPA = CEN("cen-mapa"), T14 = 94.7, T15 = 96.5, DM = CH - 0.4;
const BQ: Pc = { src: "banquero-1", px: 505, py: 1000, ph: 560, d: D, base: true };
const MOS: Pc = { src: "obj-escritorio", px: 512, py: 1405, ph: 440, d: DF, base: true };
const C9: Shot = {
  a: T13, b: T14, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T13, Z0), KV(92.1, Z0), KV(92.6, ver(BAN, [512, 700], D, 1.5, 0), 0, "io"), KV(93.3, ver(BAN, [512, 700], D, 1.56, 0), 0, "l"), KV(93.95, ver(BAN, [530, 770], D, 1.22, 0), 1, "io"), KV(T14, ver(BAN, [520, 775], D, 1.3, 0), 1, "l")],
  layers: [...fundo(BAN),
    Gv(BAN, BQ, T13, 1, { shadow: false, from: T13, swap: troca([92.9, "banquero-3"], [93.7, "banquero-1"], [94.2, "banquero-2"]), mv: (t) => ({ dy: (1 - outC(lin(t, 91.95, 92.2))) * 260 }) }),
    L(BAN, MOS),
  ],
  atmos: { poeira: 14, raios: { x: 0.5, ang: 8, forca: 0.35 }, de: T13 },
};
const ESPm: [number, number] = [780, 660], EUA: [number, number] = [335, 440], LON: [number, number] = [795, 425];
const curva = (A: [number, number], B: [number, number], alto: number) => (u: number): [number, number] => { const mx = (A[0] + B[0]) / 2, my = Math.min(A[1], B[1]) - alto; return [(1 - u) ** 2 * A[0] + 2 * u * (1 - u) * mx + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * my + u * u * B[1]]; };
const paraEsp = curva(EUA, ESPm, -330), paraLon = curva(EUA, LON, 150);
const Rota: React.FC<{ w: number; h: number; f: (u: number) => [number, number]; t0: number; t1: number; cor: string }> = ({ w, h, f, t0, t1, cor }) => {
  const p = lin(useNow(), t0, t1), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2;
  const pts = Array.from({ length: 41 }, (_, i) => f((i / 40) * e)).map(([x, y]) => `${(x / 1024) * w},${(y / 1536) * h}`).join(" ");
  return <svg width={w} height={h} style={{ overflow: "visible" }}><polyline points={pts} fill="none" stroke="#1e1818" strokeWidth={23} strokeLinecap="round" strokeDasharray="4 34" /><polyline points={pts} fill="none" stroke={cor} strokeWidth={15} strokeLinecap="round" strokeDasharray="4 34" /></svg>;
};
const chip = (src: string, [x, y]: [number, number], ph: number, t0: number, flip = false) => L(MAPA, { src, px: x, py: y, ph, d: DM - 0.05, base: true, flip }, { mv: surge(t0, 0.18) });
const C9b: Shot = {
  a: T14, b: T15, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T14, ver(MAPA, [550, 600], DM, 1.06), 0), KV(95.25, ver(MAPA, [548, 600], DM, 1.1), 0, "l"), KV(95.75, ver(MAPA, [552, 540], DM, 1.17, 20), 0, "io"), KV(T15, ver(MAPA, [555, 535], DM, 1.2, 20), 0, "l")],
  layers: [...fundo(MAPA),
    Hc(MAPA, (a, b) => <Rota w={a} h={b} f={paraEsp} t0={94.55} t1={94.95} cor={VERMELHO} />, [512, 768], DM + 0.05, 1024, 1536),
    Hc(MAPA, (a, b) => <Rota w={a} h={b} f={paraLon} t0={95.3} t1={95.9} cor="#25b45c" />, [512, 768], DM + 0.05, 1024, 1536),
    chip("est-mira-b", [748, 880], 230, 94.6), chip("banquero-3", [345, 432], 210, 94.45),
    Hc(MAPA, (a, b) => <Xis w={a} h={b} t0={95.12} />, [446, 577], DM - 0.1, 120, 120),
  ],
  hits: [95.12], flash: [], linhas: false,
};

// ---------- C10 · 96,5–100,15 · Julia tenía una cuenta en el Banco de Inglaterra ----------
const T16 = 98.75, T17 = 100.1;
const C10: Shot = {
  a: T15, b: T16, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T15, ver(TLA, [446, 600], DF, 1.3, 0), -2), KV(97.3, ver(TLA, [450, 606], DF, 1.3, 0), -2, "l"), KV(97.75, ver(TLA, [500, 680], DF, 1.1, 0), -1.5, "io"), KV(T16, ver(TLA, [500, 690], DF, 1.13, 0), -1.5, "l")],
  layers: [...fundo(TLA),
    Hc(TLA, (a, b) => <Folha w={a} h={b}>
      <Letra txt="Julia tiene" t0={96.75} t1={97.3} x={a * 0.09} y={b * 0.13} fs={a * 0.155} pena={a * 0.9} />
      <Letra txt="una cuenta en el" t0={97.4} t1={97.9} x={a * 0.09} y={b * 0.28} fs={a * 0.115} pena={a * 0.9} />
      <Letra txt="Banco de Inglaterra" t0={97.95} t1={98.65} x={a * 0.09} y={b * 0.41} fs={a * 0.105} pena={a * 0.9} />
    </Folha>, [512, 800], DF, 680, 900, { mv: () => ({ rot: -2 }) }),
  ],
};
const C10b: Shot = {
  a: T16, b: T17, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T16, ver(BAN, [505, 662], D, 1.52, 0), -1), KV(99.4, ver(BAN, [505, 658], D, 1.58, 0), -1, "l"), KV(T17, ver(BAN, [515, 760], D, 1.36, 0), 0, "io")],
  layers: [...fundo(BAN), Gv(BAN, { ...BQ, src: "banquero-3", py: 1080, ph: 640 }, T16, 1, { shadow: false, swap: troca([99.5, "banquero-2"]) }), L(BAN, MOS)],
  atmos: { poeira: 14, raios: { x: 0.5, ang: 8, forca: 0.35 } },
};

// ---------- C11 · 100,1–105,5 · le escribió al Banco de Inglaterra; esa cuenta no existe ----------
const LDN = CEN("cen-londres"), T18 = 102.1, T19 = 105.5;
const NOMES = ["Judd, Mary", "Jukes, Robert", "Julian, Henry", "", "Justice, Anne", "Kane, William"];
const Libro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}><Img src={img("obj-libro")} maxRetries={10} style={{ width: "100%", height: "100%" }} />
    {NOMES.map((n, i) => <div key={i} style={{ position: "absolute", left: w * 0.08, top: h * (0.1 + 0.128 * i), width: w * 0.4, height: h * 0.11, fontFamily: "Caveat", fontWeight: 700, fontSize: h * 0.105, lineHeight: 1, color: "#2b2118", whiteSpace: "nowrap", borderBottom: "2px solid rgba(60,40,20,.35)" }}>{n}</div>)}
    {NOMES.map((n, i) => n ? <div key={i} style={{ position: "absolute", left: w * 0.57, top: h * (0.1 + 0.128 * i), fontFamily: "Caveat", fontWeight: 700, fontSize: h * 0.105, lineHeight: 1, color: "#2b2118" }}>£ {[210, 85, 1200, 0, 640, 95][i]}</div> : null)}
  </div>
);
const LIB = { px: 505, py: 1000, w: 700, h: 438 };
const linhaY = (i: number) => LIB.py - LIB.h / 2 + LIB.h * (0.155 + 0.128 * i);
const envLon = (t: number) => { const p = lin(t, 100.4, 101.45), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, [x, y] = paraLon(e); return { dx: (x - EUA[0]) * K, dy: (y - EUA[1]) * K, rot: 14 - 24 * e, s: 1 + 0.4 * Math.sin(Math.PI * e), o: 1 - lin(t, 101.45, 101.6) }; };
const PL = iris(MAPA, LON, DM - 0.1, 90, 101.4, T18 - U, LDN);
const C11: Shot = {
  a: T17, b: T18, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T17, ver(MAPA, [400, 450], DM, 1.4)), KV(100.5, ver(MAPA, [430, 440], DM, 1.4), 0, "i"), KV(101.35, ver(MAPA, [700, 455], DM, 1.42), 0, "io"), ...mergulho(101.4, T18 - U, ver(MAPA, [703, 455], DM, 1.43), PL)],
  layers: [...fundo(MAPA),
    Hc(MAPA, (a, b) => <Rota w={a} h={b} f={paraLon} t0={100.35} t1={101.4} cor="#25b45c" />, [512, 768], DM + 0.05, 1024, 1536),
    L(MAPA, { src: "obj-sobre", px: EUA[0], py: EUA[1], ph: 110, d: DM - 0.02 }, { mv: envLon }), PL.layer],
};
const dedo = (t: number) => { // desce linha por linha e para na vazia
  const paradas = [102.75, 103.05, 103.35, 103.75]; let y = 0;
  paradas.forEach((a, i) => { if (i) y += outC(lin(t, a - 0.12, a)); });
  return { dx: (1 - outC(lin(t, 102.35, 102.7))) * 420, dy: (y * LIB.h * 0.128 + (1 - outC(lin(t, 102.35, 102.7))) * 500) * K, rot: -18 };
};
const C11b: Shot = {
  a: T18, b: T19, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T18, Z0), KV(102.2, Z0), KV(102.75, ver(LDN, [490, 937], DF, 1.1, 0), 0, "io"), KV(103.3, ver(LDN, [460, 960], DF, 1.25, 0), 0, "l"), KV(103.9, ver(LDN, [405, 1000], DF, 1.62, -60), -1, "io"), KV(104.88, ver(LDN, [405, 1002], DF, 1.68, -60), -1, "l"), KV(105.0, ver(LDN, [480, 975], DF, 1.28, -40), 0, "o"), KV(T19, ver(LDN, [480, 973], DF, 1.32, -40), 0, "l")],
  layers: [...fundo(LDN),
    Hc(LDN, (a, b) => <Libro w={a} h={b} />, [LIB.px, LIB.py], DF, LIB.w, LIB.h, { mv: voa(102.12, 102.5, 0, 700, 8) }),
    L(LDN, { src: "mano-dedo-largo", px: 528, py: linhaY(0) + 429, ph: 897, d: DF - 0.2 }, { mv: dedo, to: 104.95 }),
    Hc(LDN, (a, b) => <div style={{ width: a, height: b, border: `${b * 0.09}px solid ${VERMELHO}`, borderRadius: b * 0.2, boxSizing: "border-box" }} />, [LIB.px - LIB.w * 0.21, linhaY(3)], DF - 0.05, 300, 66, { mv: surge(104.0, 0.15) }),
    Hc(LDN, (a, b) => <Sello w={a} h={b} txt="NO EXISTE" from={104.94} cor={VERMELHO} rot={-10} />, [480, 950], DF - 0.4, 430, 112),
  ],
  hits: [104.94], atmos: { poeira: 18, raios: { x: 0.6, ang: 10, forca: 0.4 }, de: T18 },
};

// ---------- C12 · 105,5–112,85 · no hay niña: a tinta escorre ----------
const T20 = 112.85;
const JM: [number, number] = [650, 1330], JMH = 590, CAE = 108.45, CAE_D = 3.0;
const KN: Pc = { src: "bare-chal-b", px: 350, py: 1335, ph: 590, d: D, base: true };
const SU1: Pc = { src: "bare-suelta-1", px: 370, py: 1338, ph: 600, d: D, base: true };
const SU2: Pc = { src: "bare-suelta-2", px: 330, py: 1338, ph: 585, d: D, base: true };
const ABR: Pc = { src: "bare-abraza", px: 330, py: 1338, ph: 585, d: D, base: true }; // o xale é a única coisa que era de verdade
const Noite: React.FC<{ w: number; h: number }> = ({ w, h }) => { const o = lin(useNow(), 106.6, 109.6); return <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 54% 62%, rgba(20,26,60,0) 0, rgba(16,20,50,.62) 62%)", opacity: o }} />; };
const C12: Shot = {
  a: T19, b: T20, focus: 10, fade: 0.24, desf: () => 0, linhas: false,
  cam: [KV(T19, ver(COC, [512, 960], D, 1.22, 0), 0), KV(106.2, ver(COC, [520, 960], D, 1.27, 0), 0, "l"), KV(106.95, ver(COC, [640, 960], D, 1.75, 0), 0, "io"), KV(107.8, ver(COC, [645, 970], D, 1.86, 0), 0, "l"), KV(108.6, ver(COC, [560, 980], D, 1.3, 0), 0, "io"), KV(110.9, ver(COC, [540, 1010], D, 1.4, 0), 0, "l"), KV(111.7, ver(COC, [470, 1040], D, 1.5, 0), 0, "io"), KV(T20, ver(COC, [470, 1045], D, 1.58, 0), 0, "l")],
  layers: [...fundo(COC),
    halo(COC, [650, 1000], 560, 940, { mv: some(108.4, 2.2) }),
    Hc(COC, (a, b) => <Noite w={a} h={b} />, [512, 768], CH + 0.03, 1500, 2100),
    sombra(COC, [350, 1335], 440), sombra(COC, [690, 1338], 460, { mv: some(106.7, 1.6) }, 0.7),
    Gv(COC, KN, T19, 1, { shadow: false, to: 107.95, swap: troca([106.75, "bare-chal"]) }),
    Gv(COC, SU1, T19, 1, { shadow: false, ...vis(107.95, 111.15) }),
    Gv(COC, SU2, T19, 1, { shadow: false, ...vis(111.15, 111.95) }),
    Gv(COC, ABR, T19, 1, { shadow: false, from: 111.95, swap: troca([112.45, "bare-abraza-b"]) }),
    Jul(COC, "jul-parada-b", JM, JMH, JD, [[T19, "t3"]], { life: 0, to: 106.62 }),
    Jul(COC, "jul-manos", JM, JMH, JD, [[106.62, "t3"]], { life: 0, ...vis(106.62, 107.75) }),
    Jul(COC, "jul-manos-b", JM, JMH, JD, [[107.75, "t3"]], { life: 0, ...vis(107.75, CAE) }),
    Jul(COC, "jul-manos", JM, JMH, JD, [[CAE, "cae", CAE_D]], { life: 0, from: CAE }),
    chal(COC, "jul-parada-b", JM, JMH, JD - 0.02, { to: 110.7, mv: (t) => { const p = lin(t, 109.75, 110.7); return { dy: p * p * 640, rot: 16 * p, s: 1 - 0.1 * p }; } }),
    L(COC, { src: "obj-chal-caido", px: 650, py: 1372, ph: 170, d: JD - 0.03, base: true }, { ...vis(110.7, 111.95), mv: (t) => ({ s: 1 + 0.12 * (1 - lin(t, 110.7, 110.9)) }) }),
  ],
  atmos: { poeira: 12 },
};

// ---------- C13 · 112,85–116,67 · el dinero esperó meses… y volvió a casa ----------
const T21 = 115.0;
const MESES = ["ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO"];
const Hoja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const p = lin(useNow(), 113.05, 114.75) * MESES.length, i = Math.min(MESES.length - 1, Math.floor(p)), f = p - i;
  const folha = (n: number, sai = 0) => n < MESES.length ? <div style={{ position: "absolute", inset: 0, background: "#f4efe3", borderTop: `${h * 0.2}px solid ${VERMELHO}`, boxShadow: "0 8px 20px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontWeight: 800, fontSize: h * 0.26, color: "#1e1818", transform: `translate(${sai * w * 0.5}px, ${sai * sai * h * 2.2}px) rotate(${sai * 38}deg)`, opacity: 1 - clamp(sai * 1.3 - 0.3) }}>{MESES[n]}</div> : null;
  return <div style={{ width: w, height: h, position: "relative" }}>{folha(i + 1)}{folha(i, i < MESES.length - 1 ? clamp((f - 0.5) / 0.5) : 0)}</div>;
};
const C13: Shot = {
  a: T20, b: T21, focus: 10, fade: 0.3, desf: () => 0,
  cam: [KV(T20, ver(BAN, [525, 860], D, 1.14, 0), 0), KV(T21, ver(BAN, [525, 860], D, 1.28, 0), 0, "l")],
  layers: [...fundo(BAN), L(BAN, MOS),
    ...[[300, 250], [390, 330], [480, 290]].map(([x, ph], i) => L(BAN, { src: "obj-monedas", px: x, py: 1034 + 4 * i, ph, d: DF - 0.03 - 0.01 * i, base: true })),
    Hc(BAN, (a, b) => <Hoja w={a} h={b} />, [655, 925], DF - 0.1, 250, 215, { mv: () => ({ rot: 3 }) }),
  ],
  atmos: { poeira: 34, raios: { x: 0.5, ang: 8, forca: 0.55 } },
};
const C13b: Shot = {
  a: T21, b: T_D, focus: 10, fade: 0.24, desf: () => 0,
  cam: [KV(T21, ver(COC, [495, 985], D, 1.12, 0), 0), KV(115.75, ver(COC, [500, 985], D, 1.15, 0), 0, "l"), KV(T_D, ver(COC, [600, 965], D, 1.34, 0), 0, "io")], // o dinheiro volta; a câmera vai para ela, que só segura o xale
  layers: [...fundo(COC),
    Hc(COC, (a, b) => <Noite w={a} h={b} />, [512, 768], CH + 0.03, 1500, 2100),
    Jul(COC, "jul-manos", [710, 1352], JMH, JD, [[0, "cae", 0.5]], { life: 0 }),
    sombra(COC, [660, 1340], 420), Gv(COC, { ...ABR, px: 660, py: 1340, ph: 600 }, T21, 1, { shadow: false, swap: troca([116.0, "bare-abraza-b"]) }),
    L(COC, { src: "obj-mesa", px: 225, py: 1400, ph: 320, d: DF, base: true }),
    ...[[255, 210], [340, 270], [425, 235]].map(([x, ph], i) => L(COC, { src: "obj-monedas", px: x, py: 1125 + 3 * i, ph, d: DF - 0.03 - 0.01 * i, base: true }, { mv: cai(115.05 + 0.18 * i, 0.3, 900) })),
  ],
  hits: [], atmos: { poeira: 16 },
};

export const SHOTS_C: Shot[] = [C1, C2, C3, C3b, C4, C4b, C5, C6, C6b, C6c, C7, C7b, C8, C9, C9b, C10, C10b, C11, C11b, C12, C13, C13b];
export const SHOTS = SHOTS_C;
export const CARTOES_C: Cartao[] = [];
export const ROTULOS_C: Rotulo[] = [
  { a: 59.2, b: 60.25, txt: "PROBLEMA 4: LO PIENSA" },
  { a: 62.42, b: 62.95, txt: "TE MUERES", cor: "ouro", grande: true },
  { a: 63.1, b: 64.6, txt: "JULIA ESCRIBE", cor: "branco" },
  { a: 65.95, b: 67.2, txt: "CARTA REAL · 1910" },
  { a: 67.4, b: 68.5, txt: "LLEGA EL COBRO" },
  { a: 70.1, b: 72.0, txt: "MÁS DE UN AÑO DE SUELDO", cor: "branco" },
  { a: 72.25, b: 74.8, txt: "PLAZO: 49 DÍAS" },
  { a: 75.05, b: 77.4, txt: "PROBLEMA 5: LO CUENTA" },
  { a: 79.85, b: 81.3, txt: "CARTA REAL · 1910" },
  { a: 81.58, b: 83.1, txt: "Y FUNCIONA", cor: "verde" },
  { a: 83.75, b: 85.85, txt: "TITULAR REAL · 1898", cor: "branco" },
  { a: 89.95, b: 91.85, txt: "¿QUIÉN LOS SALVA?", grande: true },
  { a: 92.15, b: 93.6, txt: "SU BANCO", cor: "verde" },
  { a: 95.2, b: 96.45, txt: "POR OTRO LADO", cor: "verde" },
  { a: 99.0, b: 101.9, txt: "PREGUNTA A LONDRES", cor: "verde" },
  { a: 115.2, b: 116.6, txt: "EL DINERO VOLVIÓ", cor: "verde" },
];

