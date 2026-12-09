// Capítulo 5a (274,6–336,65 s): o mecanismo (a bolha é uma fila de compradores; a fila para e todos se viram ao mesmo
// tempo), a lenda em tom de livro velho (sépia) e o arquivo de Anne Goldgar (350 / 37 / 0), o marinheiro sem fonte e o
// van Goyen. Tempos de palavras.json.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, F, G, H, K, LABEL, O, P, T, chuva, clamp, head, outC, popIn, useNow } from "./kit";
import { Brilho, Carimbo, Mesa, Pic } from "./pecas";

const SEPIA = "sepia(.6)";

// ── a fila do papel (fila-papel.png) cortada pessoa a pessoa: cada uma pula sozinha e vira de costas no lugar ──
const FW = 1527, FH = 667;
type Corte = { x0: number; x1: number; piv: number; poly?: [number, number][] };
// tecelã, padeiro, vidreiro, mercador, lavrador; o papel do vidreiro passa na frente da capa do mercador (polígono)
const CORTES: Corte[] = [
  { x0: 0, x1: 330, piv: 140 },
  { x0: 330, x1: 655, piv: 465 },
  { x0: 655, x1: 965, piv: 750, poly: [[655, 0], [925, 0], [925, 278], [965, 278], [965, 368], [925, 368], [925, 667], [655, 667]] },
  { x0: 925, x1: 1270, piv: 1065, poly: [[925, 0], [1270, 0], [1270, 667], [925, 667], [925, 368], [965, 368], [965, 278], [925, 278]] },
  { x0: 1270, x1: 1527, piv: 1385 },
];
const CAB: [number, number][] = [[160, 150], [450, 140], [765, 160], [1075, 150], [1385, 140]]; // centro do rosto (px da imagem)

const Recorte: React.FC<{ c: Corte; hpx: number; vira: number }> = ({ c, hpx, vira }) => {
  const NOW = useNow();
  const k = hpx / FH;
  const p = clamp((NOW - vira) / 0.2);
  const cs = Math.cos(Math.PI * p);
  const sx = NOW < vira ? 1 : Math.sign(cs || -1) * Math.max(0.1, Math.abs(cs));
  const hop = Math.sin(Math.PI * p) * 22;
  const poly = c.poly ? `polygon(${c.poly.map(([x, y]) => `${((x - c.x0) * k).toFixed(1)}px ${(y * k).toFixed(1)}px`).join(", ")})` : undefined;
  return (
    <div style={{ width: (c.x1 - c.x0) * k, height: hpx, position: "relative", overflow: "hidden", clipPath: poly,
      transform: `translateY(${-hop}px) scaleX(${sx})`, transformOrigin: `${((c.piv - c.x0) * k).toFixed(1)}px 50%` }}>
      <Img src={staticFile("tulipas/fila-papel.png")} style={{ position: "absolute", left: -c.x0 * k, top: 0, height: hpx }} maxRetries={10} />
    </div>
  );
};
const Sombra: React.FC<{ w: number }> = ({ w }) =>
  <div style={{ width: w, height: 70, background: "radial-gradient(ellipse, rgba(20,10,5,.42), rgba(20,10,5,0) 70%)" }} />;

// a fila inteira com o pé esquerdo da imagem em X0 (mundo), na profundidade d, com hpx de altura autorada
const fila = (X0: number, d: number, hpx: number, o: { vira?: number; pops?: number[] } = {}): Layer[] => {
  const k = hpx / FH, u = (k * d) / F, hw = (hpx * d) / F;
  return [
    H(<Sombra w={FW * k} />, FW * k, 70, X0 + (FW * u) / 2, G - 4, d + 0.02, 1, o.pops ? { from: o.pops[0] } : {}),
    ...CORTES.map((c, i) => H(<Recorte c={c} hpx={hpx} vira={o.vira ?? 1e9} />, (c.x1 - c.x0) * k, hpx,
      X0 + ((c.x0 + c.x1) / 2) * u, G - hw / 2, d, 1, { life: 0.5, mv: o.pops ? popIn(o.pops[i], 0.2) : undefined })),
  ];
};
const cab = (i: number, X0: number, d: number, hpx: number): [number, number] => {
  const u = ((hpx / FH) * d) / F;
  return [X0 + CAB[i][0] * u, G - (FH - CAB[i][1]) * u];
};

// contrato que voa de uma mão para a outra (arco), some ao chegar
const voa = (a: number, b: number, [x0, y0]: [number, number], [x1, y1]: [number, number], d = 6.8, hw = 110, arco = 160): Layer =>
  O("contrato", x0, y0, d, hw, { from: a, to: b + 0.05, sharp: true, mv: (t) => {
    const p = clamp((t - a) / (b - a)), e = 1 - Math.pow(1 - p, 2);
    return { dx: ((x1 - x0) * e * F) / d, dy: (((y1 - y0) * e - arco * Math.sin(Math.PI * p)) * F) / d, rot: -25 + 50 * p };
  } });

// lugar vazio no fim da fila: silhueta tracejada com «?»
const Vaga: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.2);
  const b = "10px dashed rgba(255,255,255,.95)";
  return (
    <div style={{ width: 260, height: 480, position: "relative", transform: `scale(${k})`, fontFamily: "Baloo", filter: "drop-shadow(0 0 5px rgba(0,0,0,.8))" }}>
      <div style={{ position: "absolute", left: 75, top: 10, width: 110, height: 110, borderRadius: "50%", border: b, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 30, top: 135, width: 200, height: 330, borderRadius: "90px 90px 20px 20px", border: b, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontSize: 170, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" }}>?</div>
    </div>
  );
};

// o dinheiro que nunca apareceu: moedas só no contorno, «0»
const MoedasVazias: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.18);
  const b = "9px dashed rgba(255,236,170,.95)";
  return (
    <div style={{ width: 300, height: 300, position: "relative", transform: `scale(${k})`, fontFamily: "Baloo", filter: "drop-shadow(0 0 6px rgba(0,0,0,.7))" }}>
      <div style={{ position: "absolute", left: 0, top: 120, width: 120, height: 120, borderRadius: "50%", border: b, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 190, top: 150, width: 110, height: 110, borderRadius: "50%", border: b, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 45, top: 20, width: 210, height: 210, borderRadius: "50%", border: b, boxSizing: "border-box",
        textAlign: "center", lineHeight: "195px", fontSize: 150, color: "#ff5a5a", WebkitTextStroke: "9px #000", paintOrder: "stroke fill" }}>0</div>
    </div>
  );
};

// ✕ vermelho que bate por cima
const Xis: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 1 + 0.9 * (1 - outC((NOW - from) / 0.12));
  const bar = (r: number) => <div style={{ position: "absolute", left: 0, top: 125, width: 300, height: 50, borderRadius: 14, background: "#d41e1e",
    border: "6px solid #fff", boxSizing: "border-box", transform: `rotate(${r}deg)` }} />;
  return <div style={{ width: 300, height: 300, position: "relative", transform: `scale(${k})` }}>{bar(45)}{bar(-45)}</div>;
};

// o livro de registros do arquivo: 350 negociantes (um bonequinho cada), 37 em vermelho, depois nenhum; lupa que procura
const N = 350, COLS = 25;
const R1 = (i: number) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
const HOT = new Set(Array.from({ length: N }, (_, i) => i).sort((p, q) => R1(p) - R1(q)).slice(0, 37)); // 37 espalhados
const E37 = (i: number) => HOT.has(i);
const Registro: React.FC<{ a: number; cheio: number; r37?: number; zero?: number; lupa?: [number, number] }> = ({ a, cheio, r37 = 1e9, zero = 1e9, lupa }) => {
  const NOW = useNow();
  const n = Math.floor(N * clamp((NOW - a) / (cheio - a)));
  const red = NOW >= r37, z = NOW >= zero;
  const pr = outC((NOW - r37) / 0.25), pz = clamp((NOW - zero) / 0.4);
  const lp = lupa ? clamp((NOW - lupa[0]) / (lupa[1] - lupa[0])) : 0;
  const showLupa = lupa && NOW >= lupa[0] - 0.2 && NOW <= lupa[1] + 0.6;
  return (
    <div style={{ width: 1000, height: 600, position: "relative", borderRadius: 14, background: "linear-gradient(#f4e6c4, #e1c895)",
      border: "10px solid #7a5428", boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,.45)", fontFamily: "Baloo", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 6, textAlign: "center", fontSize: 46, color: "#5a3a18", letterSpacing: 3 }}>TULIP TRADERS · 1636–37</div>
      {Array.from({ length: N }, (_, i) => {
        if (i >= n) return null;
        const c = i % COLS, r = Math.floor(i / COLS), hot = E37(i);
        const prev = red ? (hot ? 1 : 1 - 0.72 * pr) : 1;
        const op = z ? prev + (0.28 - prev) * pz : prev;
        const color = hot && red && !z ? "#c81e1e" : "#4a3216";
        const s = hot && red && !z ? 1.3 + 0.4 * (1 - pr) : 1;
        return (
          <div key={i} style={{ position: "absolute", left: 30 + c * 37.6, top: 84 + r * 35, width: 26, height: 30, opacity: op, transform: `scale(${s})` }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: color, margin: "0 auto" }} />
            <div style={{ width: 22, height: 14, borderRadius: "11px 11px 3px 3px", background: color, margin: "2px auto 0" }} />
          </div>
        );
      })}
      {showLupa ? (
        <div style={{ position: "absolute", left: 90 + 760 * lp, top: 250 + 140 * Math.sin(lp * Math.PI * 3), width: 170, height: 170, transform: "translate(-50%,-50%)" }}>
          <div style={{ position: "absolute", left: 120, top: 125, width: 120, height: 28, borderRadius: 12, background: "#3b2a16", transform: "rotate(45deg)", transformOrigin: "0 50%" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "14px solid #3b2a16", background: "rgba(255,255,255,.28)", boxSizing: "border-box" }} />
        </div>
      ) : null}
    </div>
  );
};

// balão de pensamento do mercador: o bulbo que ele nunca viu, apagado, com «?»
const Pensamento: React.FC = () => (
  <div style={{ width: 360, height: 330, position: "relative", fontFamily: "Baloo" }}>
    <div style={{ position: "absolute", left: 4, top: 286, width: 34, height: 34, borderRadius: "50%", background: "#fffaf0", border: "6px solid #2a1c10", boxSizing: "border-box" }} />
    <div style={{ position: "absolute", left: 34, top: 236, width: 52, height: 52, borderRadius: "50%", background: "#fffaf0", border: "7px solid #2a1c10", boxSizing: "border-box" }} />
    <div style={{ position: "absolute", left: 70, top: 0, width: 290, height: 250, borderRadius: "50%", background: "#fffaf0", border: "9px solid #2a1c10", boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Pic src="bulbo.png" h={170} style={{ filter: "grayscale(1)", opacity: 0.45 }} />
    </div>
    <div style={{ position: "absolute", left: 70, width: 290, top: 18, textAlign: "center", fontSize: 170, color: "#c81e1e", WebkitTextStroke: "10px #fff", paintOrder: "stroke fill" }}>?</div>
  </div>
);

// ── posições ──
// cena 5 (taverna): os três da corrente lado a lado
const TEC = -560, PAD = 0, VID = 560, HWP = 540;
const hTec: [number, number] = [-538, -80], hPad = head("padeiro", PAD, HWP), hVid: [number, number] = [553, -64];
// cena 6 (porto): o mercador que nunca viu o bulbo
const hInt = head("intermediario", 200, 560);
// cenas 13/19 (marinheiro): o rosto fica acima do padrão (gorro)
const hMar = (x: number, hw: number): [number, number] => [x, G - hw + 0.17 * hw];
// cenas 16–18 (arquivo): o registro à direita, a historiadora à esquerda
const REG: [number, number] = [240, -40];
const hHist = head("historiadora", -560, 560);
const hVG = head("van-goyen", 0, 560);

// fila das cenas 3/4/8/9
const F3 = { X0: -550, d: 8, hpx: 600 }, F4 = { X0: -480, d: 7, hpx: 600 }, F8 = { X0: -720, d: 8, hpx: 560 }, F9 = { X0: -511, d: 7.2, hpx: 620 };
const c4 = (i: number) => cab(i, F4.X0, F4.d, F4.hpx);
const TAG = (txt: string, i: number, at: number) => T(txt, c4(i)[0], -165, 6.8, 96, at, { ...LABEL, color: "#ffd84a" });

const reg = (o: { r37?: number; zero?: number; lupa?: [number, number] } = {}) =>
  H(<Registro a={315.2} cheio={316.75} {...o} />, 1000, 600, REG[0], REG[1], 7.6, 0.92);

export const CAP5A: Shot[] = [
  // 1 · «You see, a bubble isn't a lie about the thing.» — o bulbo de verdade na bancada; a câmera dá a volta
  { a: 274.6, b: 277.0, focus: 6, layers: [BG("oficina"), H(<Brilho size={560} />, 560, 560, 200, 190, 6.05, 1),
      H(<Mesa w={1600} h={260} />, 1600, 260, 0, 380, 6, 1), O("bulbo", 200, 205, 6, 200, { sharp: true })],
    cam: [K(274.45, [-60, 180], 1.2, -3), K(275.35, [150, 220], 2.2, -1, "o"), K(276.1, [235, 235], 2.6, 1, "l"),
      K(276.5, [200, 225], 3.0, 2, "o"), K(277.15, [190, 225], 3.1, 2, "l")] },

  // 2 · «The flower was real. The bulb was real.» — contraplano: a tulipa sobe da caixa; REAL, REAL
  { a: 277.0, b: 279.8, focus: 6, layers: [{ ...BG("oficina"), flip: true }, H(<Brilho size={620} />, 620, 620, 220, 10, 6.05, 1),
      H(<Mesa w={1600} h={260} />, 1600, 260, 0, 380, 6, 1),
      O("tulipa-listrada", 220, 30, 6.02, 330, { sharp: true, from: 277.15, mv: (t) => ({ dy: 300 * (1 - outC((t - 277.2) / 0.4)) }) }),
      O("caixa-aberta", 220, 175, 6, 190, { sharp: true }), O("bulbo", -200, 205, 6, 200, { sharp: true }),
      T("REAL", 30, -20, 5.8, 90, 277.8, { ...LABEL, color: "#6fe08a" }), T("REAL", -200, 40, 5.8, 90, 279.18, { ...LABEL, color: "#6fe08a" })],
    cam: [K(276.85, [-100, 120], 1.0, 2), K(277.45, [180, 75], 1.4, 0, "o"), K(278.35, [195, 65], 1.6, -1, "l"),
      K(278.85, [-200, 170], 2.6, 1, "o"), K(279.95, [-200, 165], 2.8, 1, "l")] },

  // 3 · «A bubble is a line of buyers.» — do papel na mão da tecelã, recua e mostra a fila inteira
  { a: 279.8, b: 281.75, focus: 8, layers: [BG("rua-haarlem"), ...fila(F3.X0, F3.d, F3.hpx)],
    cam: [K(279.65, [-340, 60], 3.2, -2), K(280.25, [-300, 40], 3.4, -1, "l"), K(280.9, [0, 40], 0.3, 0, "o"), K(281.9, [40, 30], 0.6, 1, "l")] },

  // 4 · «Every buyer only bought because the next buyer would pay more.» — a câmera anda pela fila; o preço sobe de um em um
  { a: 281.75, b: 284.95, focus: 7, layers: [BG("rua-haarlem"), ...fila(F4.X0, F4.d, F4.hpx),
      TAG("100", 0, 282.1), TAG("200", 1, 282.72), TAG("400", 2, 283.56), TAG("800", 3, 284.4)],
    cam: [K(281.6, [-480, -20], 2.0, -2), K(282.15, [c4(0)[0], -30], 2.4, -1, "o"), K(282.75, [c4(1)[0], -30], 2.5, 0, "o"),
      K(283.6, [c4(2)[0], -30], 2.6, 0, "o"), K(284.42, [c4(3)[0], -30], 2.7, 1, "o"), K(285.1, [260, -30], 2.8, 1, "l")] },

  // 5 · «The weaver owed the baker. The baker owed the glassmaker.» — na taverna, o papel passa de mão em mão
  { a: 284.95, b: 289.75, focus: 7, layers: [BG("taverna"),
      P("tecelao", TEC, 7, HWP), P("padeiro", PAD, 7, HWP), P("vidreiro", VID, 7, HWP),
      voa(285.63, 286.12, [-490, 33], [-106, -113]), voa(287.5, 287.93, [116, 6], [662, -59]), voa(289.4, 289.9, [662, -59], [1250, -260])],
    cam: [K(284.8, [-760, -40], 1.8, -2), K(285.3, hTec, 2.9, -1, "o"), K(285.8, [-330, -100], 2.4, 0, "o"), K(286.25, hPad, 2.9, 1, "o"),
      K(286.95, hPad, 3.0, 1, "l"), K(287.25, hPad, 3.4, 0, "o"), K(287.7, [330, -90], 2.4, 0, "o"), K(288.05, hVid, 2.9, 2, "o"),
      K(289.25, hVid, 3.1, 2, "l"), K(289.9, [860, -130], 2.4, 3, "o")] },

  // 6 · «The glassmaker owed a man who had never seen the bulb.» — no porto, o papel chega ao mercador; o bulbo é só sombra
  { a: 289.75, b: 292.2, focus: 6.8, layers: [BG("porto"), P("intermediario", 200, 6.8, 560),
      voa(289.78, 290.25, [-900, -260], [150, -20], 6.6, 120, 120),
      H(<Pensamento />, 360, 330, 500, -250, 6.6, 1, { mv: popIn(291.48, 0.2) })],
    cam: [K(289.6, [-350, -120], 1.6, -2), K(290.3, hInt, 3.0, 0, "o"), K(291.0, [hInt[0] + 10, hInt[1] - 3], 3.2, 0, "l"),
      K(291.55, [360, -160], 2.6, 1, "o"), K(292.35, [370, -165], 2.7, 1, "l")] },

  // 7 · «And almost nobody had put down real money.» — papéis na mesa, um por palavra; as moedas são só contorno
  { a: 292.2, b: 294.35, focus: 6.3, layers: [BG("taverna"), P("plateia-silencio", 0, 8.2, 420),
      H(<Mesa w={1700} h={260} />, 1700, 260, 0, 380, 6, 1),
      O("contrato", -430, 240, 5.95, 150, { sharp: true, mv: (t) => ({ ...popIn(292.4)(t), rot: -9 }) }),
      O("contrato", -200, 250, 5.95, 150, { sharp: true, mv: (t) => ({ ...popIn(292.76)(t), rot: 6 }) }),
      O("contrato", 20, 238, 5.95, 150, { sharp: true, mv: (t) => ({ ...popIn(293.16)(t), rot: -4 }) }),
      H(<MoedasVazias from={293.55} />, 300, 300, 300, 200, 5.9, 1)],
    cam: [K(292.05, [-250, 180], 1.4, -2), K(292.45, [-400, 240], 2.4, -1, "o"), K(292.85, [-200, 240], 2.5, 0, "o"),
      K(293.2, [0, 235], 2.6, 0, "o"), K(293.62, [290, 215], 3.0, 1, "o"), K(294.5, [300, 215], 3.2, 1, "l")] },

  // 8 · «It works perfectly… until the line stops growing.» — a fila cresce pessoa a pessoa; no fim, o lugar vazio
  { a: 294.35, b: 297.2, focus: 8, layers: [BG("rua-haarlem"), ...fila(F8.X0, F8.d, F8.hpx, { pops: [294.36, 294.56, 294.76, 294.96, 295.16] }),
      H(<Vaga from={296.15} />, 260, 480, 470, G - (480 * F8.d) / F / 2, F8.d, 1)],
    cam: [K(294.2, [-640, 20], 1.0, -2), K(295.5, [100, 30], 1.3, 0, "l"), K(296.2, [430, 40], 1.8, 1, "o"), K(297.35, [440, 40], 1.9, 1, "l")] },

  // 9 · «And when the line stops, everyone turns around at once.» — todos viram de costas no mesmo instante
  { a: 297.2, b: 300.35, focus: 7.2, layers: [BG("rua-haarlem"), ...fila(F9.X0, F9.d, F9.hpx, { vira: 298.98 })],
    cam: [K(297.05, [-300, 40], 2.0, -2), K(297.8, [-250, 30], 2.2, -1, "o"), K(298.65, [0, 60], 0.7, 0, "o"), K(299.2, [0, 50], 0.9, 0, "l"),
      K(299.6, [cab(2, F9.X0, F9.d, F9.hpx)[0], -20], 2.6, 0, "o"), K(300.5, [cab(2, F9.X0, F9.d, F9.hpx)[0], -20], 2.8, 0, "l")] },

  // 10 · «So how many people were ruined? The story you've heard says thousands.» — o livro velho (sépia)
  { a: 300.35, b: 303.98, focus: 7, tone: SEPIA, layers: [BG("estudo-1841"), O("livro-mackay", 0, 60, 7, 340, { sharp: true }),
      T("THOUSANDS", 0, -190, 6.8, 100, 303.13, LABEL)],
    cam: [K(300.2, [-250, -80], 0.6, -2), K(301.35, [0, 0], 1.6, 0, "o"), K(302.2, [0, 30], 2.4, 1, "l"), K(303.18, [0, -20], 2.2, -1, "o"),
      K(304.1, [0, -30], 2.4, -1, "l")] },

  // 11 · «Families on the street.» — sépia: uma família de mãos dadas na rua de Haarlem
  { a: 303.98, b: 305.33, focus: 7, tone: SEPIA, layers: [BG("rua-haarlem"),
      P("orfaos", 0, 7, 400, { mv: (t) => ({ dx: (-(t - 303.9) * 70 * F) / 7, dy: -Math.abs(Math.sin(t * 6)) * 10 }) })],
    cam: [K(303.85, [250, 0], 1.0, 2), K(304.6, [0, 40], 1.8, 0, "o"), K(305.45, [-90, 40], 2.0, -1, "l")] },

  // 12 · «Men throwing themselves into canals.» — sépia: a gente aflita na beira; a câmera vai só para a água
  { a: 305.33, b: 307.33, focus: 7, tone: SEPIA, layers: [BG("canal-1636"), P("holandeses-espanto", -300, 7, 560)],
    cam: [K(305.2, head("holandeses-espanto", -300, 560), 2.6, -1), K(305.9, [-200, -60], 2.4, 0, "l"), K(306.55, [300, 120], 1.4, 2, "o"),
      K(307.45, [380, 140], 1.6, 2, "l")] },

  // 13 · «A sailor who ate a priceless bulb because he thought it was an onion.» — sépia: o marinheiro mordendo o bulbo
  { a: 307.33, b: 310.45, focus: 6.6, tone: SEPIA, layers: [BG("porto"), P("marinheiro", -60, 6.6, 560),
      H(<Brilho size={380} />, 380, 380, 230, -80, 6.35, 1, { from: 308.77 }), O("bulbo", 230, -80, 6.3, 170, { sharp: true, mv: popIn(308.77) })],
    cam: [K(307.2, [-350, -150], 1.4, -2), K(307.6, [-60, -100], 2.0, 0, "o"), K(308.4, [60, -90], 2.3, 1, "l"), K(308.85, [200, -90], 2.7, 1, "o"),
      K(309.9, hMar(-60, 560), 3.5, -1, "o"), K(310.6, hMar(-60, 560), 3.7, -1, "l")] },

  // 14 · «Here's the problem.» — a lenda inteira num quadro de livro velho; carimbo LEGEND logo depois
  { a: 310.45, b: 312.3, focus: 7.8, tone: SEPIA, layers: [BG("canal-1636"), P("orfaos", -560, 8.6, 300), P("holandeses-espanto", -40, 7.8, 520),
      P("marinheiro", 430, 7.2, 520), H(<Carimbo txt="LEGEND" from={311.45} size={130} />, 560, 190, 0, -110, 6.6, 1)],
    cam: [K(310.3, [100, -60], 1.6, 1), K(311.3, [0, -40], 0.4, 0, "l"), K(311.55, [0, -80], 1.0, -1, "o"), K(312.45, [0, -80], 1.1, -1, "l")] },

  // 15 · «When historian Anne Goldgar went through the Dutch archives,» — o arquivo; o nome dela; papéis caindo das estantes
  { a: 312.3, b: 315.15, focus: 6.8, layers: [BG("arquivo"), P("historiadora", 60, 6.8, 560),
      { ...T("ANNE GOLDGAR", 290, -250, 6.6, 64, 313.55, LABEL), to: 314.5 },
      ...Array.from({ length: 6 }, (_, i) => chuva("contrato", i, 313.3, 600, 700, 60, 3.0))],
    cam: [K(312.15, [650, -160], 1.0, 2), K(312.95, [200, -120], 1.8, 0, "o"), K(313.65, [150, -150], 2.6, -1, "o"), K(314.3, [160, -150], 2.7, -1, "l"),
      K(314.6, [520, -100], 2.0, 1, "o"), K(315.3, [620, -80], 2.2, 1, "l")] },

  // 16 · «she could name about three hundred and fifty traders.» — o registro se enche de gente; 350
  { a: 315.15, b: 317.98, focus: 7.6, layers: [BG("arquivo"), reg(), P("historiadora", -560, 6.4, 560),
      T("350", REG[0], -330, 7.4, 150, 316.73, LABEL)],
    cam: [K(315.0, [-420, -80], 1.4, -2), K(315.6, [100, -60], 1.8, 0, "l"), K(316.3, [240, -80], 2.0, 0, "l"), K(316.8, [240, -120], 2.1, 0, "o"),
      K(318.1, [240, -115], 2.2, 1, "l")] },

  // 17 · «Only thirty-seven paid more than a year's wages for a bulb.» — 37 ficam vermelhos; o bulbo pula
  { a: 317.98, b: 321.35, focus: 7.6, layers: [BG("arquivo"), reg({ r37: 318.33 }), P("historiadora", -560, 6.4, 560),
      T("37", REG[0], -330, 7.4, 170, 318.33, { ...LABEL, color: "#ff6b5a" }), O("bulbo", 440, -300, 7.3, 140, { sharp: true, mv: popIn(320.66) })],
    cam: [K(317.85, [600, -40], 1.6, 2), K(318.45, [240, -120], 2.1, 0, "o"), K(319.6, [210, -110], 2.3, -1, "l"), K(320.75, [330, -200], 2.4, 1, "o"),
      K(321.5, [340, -200], 2.5, 1, "l")] },

  // 18 · «And people bankrupted by tulips? She couldn't find a single one.» — a lupa varre e não acha; 0 ao lado dela
  { a: 321.35, b: 325.25, focus: (t) => (t < 323.4 ? 7.6 : 6.4), layers: [BG("arquivo"), reg({ r37: 318.33, zero: 321.9, lupa: [321.95, 323.4] }),
      P("historiadora", -560, 6.4, 560), T("0", hHist[0] + 230, hHist[1] - 20, 6.2, 200, 324.55, { ...LABEL, color: "#ff5a5a" })],
    cam: [K(321.2, [100, -40], 1.6, -1), K(322.0, [240, -40], 2.2, 0, "o"), K(323.3, [320, -40], 2.3, 0, "l"), K(323.7, hHist, 3.2, -1, "o"),
      K(324.6, [hHist[0] + 70, hHist[1] - 10], 3.3, 0, "o"), K(325.4, [hHist[0] + 75, hHist[1] - 10], 3.4, 0, "l")] },

  // 19 · «The onion sailor? He shows up in books more than a century later, with no source.» — sépia; livros; NO SOURCE
  { a: 325.25, b: 330.0, focus: 6.8, tone: SEPIA, layers: [BG("estudo-1841"), P("marinheiro", -300, 6.8, 540),
      O("livro-mackay", 220, -40, 6.9, 300, { sharp: true, mv: (t) => ({ ...popIn(327.29)(t), rot: -8 }) }),
      O("livro-mackay", 420, -70, 6.9, 300, { sharp: true, mv: (t) => ({ ...popIn(327.42)(t), rot: 4 }) }),
      O("livro-mackay", 620, -40, 6.9, 300, { sharp: true, mv: (t) => ({ ...popIn(327.55)(t), rot: 10 }) }),
      T("+100 YEARS", 420, -290, 6.7, 90, 327.95, LABEL),
      H(<Carimbo txt="NO SOURCE" from={329.5} size={110} />, 600, 170, -300, -200, 6.4, 0.9)],
    cam: [K(325.1, [-500, -100], 1.6, -2), K(325.85, hMar(-300, 540), 3.0, 0, "o"), K(326.7, [-150, -80], 2.4, 0, "l"), K(327.4, [420, -60], 2.0, 1, "o"),
      K(328.1, [420, -120], 2.2, 1, "o"), K(328.9, [400, -120], 2.3, 1, "l"), K(329.55, [-250, -120], 1.8, -1, "o"), K(330.15, [-250, -120], 1.9, -1, "l")] },

  // 20 · «And the painter, van Goyen? He did die in debt,» — o pintor no canal, suando
  { a: 330.0, b: 332.65, focus: 6.6, layers: [BG("canal-1636"), P("van-goyen", 0, 6.6, 560)],
    cam: [K(329.85, [-450, -100], 1.2, -2), K(330.45, [-60, -60], 1.8, 0, "o"), K(331.15, hVG, 3.0, 1, "o"), K(331.95, hVG, 3.2, 1, "l"),
      K(332.4, [0, -50], 2.3, -1, "o"), K(332.8, [0, -50], 2.2, -1, "l")] },

  // 21 · «nineteen years later. Mostly from betting on houses, not tulips.» — 1656; as casas do canal brotam em volta; tulipa riscada
  { a: 332.65, b: 336.65, focus: (t) => (t < 335.3 ? 6.6 : 7.4), layers: [BG("canal-1636"),
      ...[-700, -430, 430, 700].map((x, i) => P("casa-canal", x, 8.4, 720, { life: 0, mv: popIn(335.42 + i * 0.09, 0.2) })),
      P("van-goyen", 0, 6.6, 560), ...Array.from({ length: 8 }, (_, i) => chuva("contrato", i, 332.5, 0, 900, 70, 3)),
      T("1656", 280, -260, 6.4, 150, 333.07, LABEL),
      O("tulipa-listrada", 330, 30, 6.2, 260, { sharp: true, mv: popIn(335.88) }), H(<Xis from={336.2} />, 300, 300, 330, 30, 6.1, 0.9)],
    cam: [K(332.5, [200, -60], 1.8, 2), K(333.15, [120, -150], 2.3, 0, "o"), K(334.4, [100, -130], 2.5, 0, "l"), K(334.55, hVG, 3.2, -1, "o"),
      K(335.5, [0, -120], 0.3, 0, "o"), K(336.05, [80, -80], 0.9, 1, "o"), K(336.8, [100, -80], 1.1, 1, "l")] },
];
