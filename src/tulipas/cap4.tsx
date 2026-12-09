// Capítulo 4 (202,0–274,6 s): o maior dia (Alkmaar, 5/2/1637, o leilão dos órfãos de Winckel, 4.203 florins) e o «Wait.»:
// dois dias antes, em Haarlem, ninguém levantou a mão. Tempos absolutos de palavras.json.
import React from "react";
import type { Layer, Mv, Shot } from "../ponzi/motor";
import { BG, CHALK, F, G, H, K, LABEL, O, P, T, clamp, head, outC, popIn, useNow } from "./kit";
import { Carimbo, Mesa, Phone, Pic } from "./pecas";
import MED from "./medidas.json";

// ponto de um recorte de pé em P(src, xw, d, hw), por fração da imagem (rostos de grupo, punho, mãos)
const DIM = MED as unknown as Record<string, { w: number; h: number }>;
const pt = (src: string, xw: number, hw: number, fx: number, fy: number): [number, number] => {
  const m = DIM[src], wd = (hw * m.w) / m.h;
  return [xw - wd / 2 + fx * wd, G - hw + fy * hw];
};
// anda em x de mundo (v por s, a partir de t0) com passada
const anda = (t0: number, v: number, d: number, bob = 14) => (t: number): Mv => ({
  dx: ((t - t0) * v * F) / d, dy: (-Math.abs(Math.sin((t - t0) * 8)) * bob * F) / d,
});
const junta = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m, f) => ({ ...m, ...f(t) }), {} as Mv);
const pula = (at: number) => (NOW: number) => (NOW < at ? 0 : 0.3 + 0.7 * outC((NOW - at) / 0.16) + 0.12 * Math.sin(clamp((NOW - at) / 0.16) * Math.PI));
const GOLD = { ...LABEL, color: "#ffd84a" };

// ---------------------------------------------------------------- peças deste capítulo (HTML)

// cartaz do leilão pregado no púlpito: cada linha pula na palavra
const Aviso: React.FC = () => {
  const NOW = useNow();
  const s = (at: number): React.CSSProperties => ({ transform: `scale(${pula(at)(NOW)})`, display: "inline-block" });
  return (
    <div style={{ width: 520, height: 700, position: "relative", background: "linear-gradient(170deg,#f7e9c6,#e2c78d)", border: "5px solid #5a3b1a",
      borderRadius: 10, boxShadow: "0 20px 40px rgba(0,0,0,.5)", fontFamily: "Baloo", color: "#3a2412", textAlign: "center" }}>
      {[[30, 24], [470, 24]].map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x, top: y, width: 22, height: 22, borderRadius: 11, background: "#3a2a1a" }} />)}
      <div style={{ position: "absolute", top: 56, left: 0, right: 0, fontSize: 78 }}><span style={s(204.21)}>THURSDAY</span></div>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <span style={{ ...s(205.31), fontSize: 210, lineHeight: 1, color: "#8b1e1e" }}>5</span>
        <span style={{ ...s(204.79), fontSize: 70 }}>FEBRUARY</span>
      </div>
      <div style={{ position: "absolute", top: 370, left: 0, right: 0, fontSize: 160, lineHeight: 1.1, color: "#8b1e1e" }}><span style={s(205.73)}>1637</span></div>
      <div style={{ position: "absolute", top: 585, left: 34, right: 34, height: 88, ...s(207.76), display: "block", background: "#8b1e1e", color: "#f7e9c6",
        fontSize: 64, lineHeight: "92px", borderRadius: 8, boxShadow: "0 6px 0 #5a1010" }}>ALKMAAR</div>
    </div>
  );
};

// retrato do estalajadeiro Wouter Winckel: placa com o nome; na morte, fita preta e o quadro perde a cor
const Retrato: React.FC<{ nome: number; morte: number }> = ({ nome, morte }) => {
  const NOW = useNow();
  const g = NOW < morte ? 0 : outC((NOW - morte) / 0.5);
  const fita = NOW < morte ? 0 : 0.3 + 0.7 * outC((NOW - morte) / 0.18);
  return (
    <div style={{ width: 380, height: 600, position: "relative", fontFamily: "Baloo" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 380, height: 470, boxSizing: "border-box", border: "24px solid #b8913a", borderRadius: 8,
        background: "#3d2c1c", overflow: "hidden", boxShadow: "inset 0 0 0 6px #7a5a1e, 0 18px 30px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", left: -112, top: 36, filter: `grayscale(${g}) brightness(${1 - 0.12 * g})` }}><Pic src="taverneiro.png" h={720} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 380, height: 470, overflow: "hidden", borderRadius: 8 }}>
        <div style={{ position: "absolute", left: 205, top: 40, width: 280, height: 46, background: "#0d0d0d", transform: `rotate(45deg) scaleX(${fita})`,
          boxShadow: "0 4px 8px rgba(0,0,0,.5)" }} />
      </div>
      <div style={{ position: "absolute", left: 20, top: 492, width: 340, height: 78, borderRadius: 10, background: "linear-gradient(#e8c46a,#a87a2a)",
        border: "4px solid #5a3b10", color: "#2a1a08", fontSize: 38, lineHeight: "72px", whiteSpace: "nowrap", boxSizing: "border-box", textAlign: "center", transform: `scale(${pula(nome)(NOW)})` }}>WOUTER WINCKEL</div>
    </div>
  );
};

// martelo do leiloeiro preso ao punho (pivô = centro da caixa); bate em cada tempo de hits
const Martelo: React.FC<{ hits: number[]; rest?: number }> = ({ hits, rest = -28 }) => {
  const NOW = useNow();
  let p = 0;
  for (const h of hits) {
    if (NOW >= h - 0.13 && NOW < h) p = Math.max(p, Math.pow((NOW - (h - 0.13)) / 0.13, 2));
    else if (NOW >= h && NOW < h + 0.45) p = Math.max(p, 1 - outC((NOW - h) / 0.45));
  }
  return (
    <div style={{ width: 260, height: 260, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${rest + 85 * p}deg)` }}>
        <div style={{ position: "absolute", left: 119, top: 40, width: 22, height: 86, borderRadius: 10, background: "linear-gradient(90deg,#5a3418,#9a6838,#5a3418)", border: "4px solid #24140a" }} />
        <div style={{ position: "absolute", left: 66, top: 0, width: 128, height: 56, borderRadius: 16, background: "linear-gradient(#a06a3a,#5e3618)", border: "5px solid #24140a" }} />
        <div style={{ position: "absolute", left: 86, top: 0, width: 12, height: 56, background: "#c9a24a", borderLeft: "3px solid #24140a", borderRight: "3px solid #24140a" }} />
        <div style={{ position: "absolute", left: 162, top: 0, width: 12, height: 56, background: "#c9a24a", borderLeft: "3px solid #24140a", borderRight: "3px solid #24140a" }} />
      </div>
    </div>
  );
};

// balança: o bulbo Viceroy num prato, oito cubos de açúcar no outro; o braço volta ao nível
const BW = 1100, PIV: [number, number] = [550, 130], ARM = 300, FIO = 200;
const Balanca: React.FC<{ bulbo: number; oito: number; cubos: number; gap?: number }> = ({ bulbo, oito, cubos, gap = 0.1 }) => {
  const NOW = useNow();
  const wb = outC((NOW - bulbo - 0.18) / 0.4);
  let ang = -14 * wb;
  for (let k = 0; k < 8; k++) ang += (14 / 8) * outC((NOW - cubos - k * gap - 0.06) / 0.3);
  if (NOW > bulbo + 0.18) ang += -3 * Math.sin((NOW - bulbo - 0.18) * 13) * Math.exp(-(NOW - bulbo - 0.18) * 4);
  const tl = cubos + 7 * gap + 0.2;
  if (NOW > tl) ang += 2.2 * Math.sin((NOW - tl) * 12) * Math.exp(-(NOW - tl) * 3.5);
  const r = (ang * Math.PI) / 180;
  const L: [number, number] = [PIV[0] - ARM * Math.cos(r), PIV[1] - ARM * Math.sin(r)], R: [number, number] = [PIV[0] + ARM * Math.cos(r), PIV[1] + ARM * Math.sin(r)];
  const pl: [number, number] = [L[0], L[1] + FIO], pr: [number, number] = [R[0], R[1] + FIO];
  const prato = ([x, y]: [number, number]) => (
    <div style={{ position: "absolute", left: x - 125, top: y - 20, width: 250, height: 46, borderRadius: "50%", background: "linear-gradient(#f0cf72,#a8781e)", border: "5px solid #3a2608" }} />
  );
  const queda = NOW < bulbo ? 1 : 1 - outC((NOW - bulbo) / 0.22);
  const CUBO = [[-84, 0], [-28, 0], [28, 0], [84, 0], [-56, 1], [0, 1], [56, 1], [0, 2]];
  return (
    <div style={{ width: BW, height: 640, position: "relative", fontFamily: "Baloo" }}>
      <div style={{ position: "absolute", left: PIV[0] - 15, top: PIV[1], width: 30, height: 470, background: "linear-gradient(90deg,#7a5418,#e0b64e,#7a5418)", border: "5px solid #3a2608", borderRadius: 8 }} />
      <div style={{ position: "absolute", left: PIV[0] - 150, top: 590, width: 300, height: 46, background: "linear-gradient(#c99a3a,#7a5418)", border: "5px solid #3a2608", borderRadius: "18px 18px 8px 8px" }} />
      <svg width={BW} height={640} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {[[L, pl], [R, pr]].map(([e, p], i) => (
          <g key={i} stroke="#3a2608" strokeWidth={5}>
            <line x1={e[0]} y1={e[1]} x2={p[0] - 110} y2={p[1]} /><line x1={e[0]} y1={e[1]} x2={p[0] + 110} y2={p[1]} />
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: PIV[0] - ARM - 30, top: PIV[1] - 12, width: 2 * ARM + 60, height: 24, borderRadius: 12, transform: `rotate(${ang}deg)`,
        background: "linear-gradient(#f0cf72,#a8781e)", border: "5px solid #3a2608" }} />
      <div style={{ position: "absolute", left: PIV[0] - 26, top: PIV[1] - 26, width: 52, height: 52, borderRadius: 26, background: "#e0b64e", border: "5px solid #3a2608" }} />
      {NOW >= bulbo - 0.3 && (
        <div style={{ position: "absolute", left: pl[0] - 62, top: pl[1] - 186 - 320 * queda, opacity: NOW < bulbo ? 0 : 1 }}><Pic src="bulbo.png" h={190} /></div>
      )}
      {prato(pl)}
      {CUBO.map(([dx, row], k) => {
        const at = cubos + k * gap;
        if (NOW < at) return null;
        const s = 0.2 + 0.8 * outC((NOW - at) / 0.14) + 0.12 * Math.sin(clamp((NOW - at) / 0.14) * Math.PI);
        return <div key={k} style={{ position: "absolute", left: pr[0] + dx - 28, top: pr[1] - 76 - row * 54, width: 56, height: 56, boxSizing: "border-box",
          background: "linear-gradient(135deg,#ffffff 55%,#e3e7ee)", border: "4px solid #2a1f18", borderRadius: 7, transform: `scale(${s})` }} />;
      })}
      {prato(pr)}
      <div style={{ position: "absolute", left: pl[0] - 300, top: pl[1] - 210, transform: `rotate(-8deg) scale(${pula(bulbo)(NOW)})`, background: "#f3e2b8",
        border: "4px solid #5a3b1a", borderRadius: 8, padding: "0 18px", fontSize: 48, color: "#3a2412", whiteSpace: "nowrap" }}>VICEROY</div>
      <div style={{ position: "absolute", left: pr[0] + 130, top: pr[1] - 190, fontSize: 150, lineHeight: 1, color: "#fff", ...LABEL, transform: `scale(${pula(oito)(NOW)})` }}>8</div>
    </div>
  );
};

// número que troca de valor na palavra (4,000 → 4,200 → 4,203), com subtítulo
const Valor: React.FC<{ steps: [number, string][]; sub?: [number, string]; size: number }> = ({ steps, sub, size }) => {
  const NOW = useNow();
  let i = -1;
  steps.forEach(([at], k) => { if (NOW >= at) i = k; });
  if (i < 0) return null;
  const at = steps[i][0], k = i === 0 ? pula(at)(NOW) : 1 + 0.22 * (1 - outC((NOW - at) / 0.2));
  return (
    <div style={{ fontFamily: "Baloo", textAlign: "center", lineHeight: 1.05 }}>
      <div style={{ fontSize: size, ...GOLD, transform: `scale(${k})` }}>{steps[i][1]}</div>
      {sub && <div style={{ fontSize: size * 0.36, ...LABEL, color: "#fff", transform: `scale(${pula(sub[0])(NOW)})` }}>{sub[1]}</div>}
    </div>
  );
};

// lousa de giz da venda de Haarlem: preço escrito e riscado; racha ao meio em `racha`
type Linha = { txt: string; a: number; dur: number; risca?: number };
const ZIG = [[52, 0], [45, 17], [57, 36], [43, 55], [55, 74], [47, 100]];
const Lousa: React.FC<{ linhas: Linha[]; racha?: number }> = ({ linhas, racha }) => {
  const NOW = useNow();
  const corpo = (
    <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", border: "22px solid #6b4423", borderRadius: 12, background: "linear-gradient(160deg,#2e3d35,#1d2722)",
      boxShadow: "inset 0 0 30px rgba(0,0,0,.6)", fontFamily: "Baloo" }}>
      {linhas.map((l, i) => {
        if (NOW < l.a) return null;
        const w = clamp((NOW - l.a) / l.dur), s = l.risca !== undefined && NOW >= l.risca ? outC((NOW - l.risca) / 0.16) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 26 + i * 165, height: 150, textAlign: "center" }}>
            <div style={{ fontSize: 124, lineHeight: "150px", ...CHALK, clipPath: `inset(0 ${(1 - w) * 100}% 0 0)` }}>{l.txt}</div>
            {s > 0 && <div style={{ position: "absolute", left: 40, top: 66, width: 316 * s, height: 14, borderRadius: 7, background: "rgba(255,120,110,.95)",
              transform: "rotate(-9deg)", transformOrigin: "0 50%", boxShadow: "0 0 6px rgba(255,140,120,.6)" }} />}
          </div>
        );
      })}
    </div>
  );
  const box: React.CSSProperties = { width: 440, height: 540, position: "relative" };
  if (racha === undefined || NOW < racha) return <div style={box}>{corpo}</div>;
  const sep = outC((NOW - racha - 0.1) / 0.35);
  const poly = (lado: 0 | 1) => `polygon(${lado ? "100% 0," : "0 0,"}${(lado ? ZIG : [...ZIG].reverse()).map(([x, y]) => `${x}% ${y}%`).join(",")}${lado ? ",100% 100%" : ",0 100%"})`;
  const linha = <svg width={440} height={540} style={{ position: "absolute", left: 0, top: 0 }}><polyline points={ZIG.map(([x, y]) => `${x * 4.4},${y * 5.4}`).join(" ")}
    fill="none" stroke="#0b0b0b" strokeWidth={9} strokeLinejoin="round" /></svg>;
  return (
    <div style={box}>
      <div style={{ position: "absolute", inset: 0, clipPath: poly(0), transform: `translate(${-46 * sep}px, ${34 * sep}px) rotate(${-8 * sep}deg)` }}>{corpo}{linha}</div>
      <div style={{ position: "absolute", inset: 0, clipPath: poly(1), transform: `translate(${46 * sep}px, ${56 * sep}px) rotate(${10 * sep}deg)` }}>{corpo}{linha}</div>
    </div>
  );
};

// neve caindo (determinística): n flocos numa caixa W x Hh
const Neve: React.FC<{ n: number; seed: number; sz: number; v?: number }> = ({ n, seed, sz, v = 1 }) => {
  const NOW = useNow(), W = 2600, Hh = 1500;
  const r = (i: number, k: number) => ((Math.sin((i + seed * 31) * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <div style={{ width: W, height: Hh, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const vy = (70 + r(i, 1) * 90) * v, y = ((r(i, 2) * Hh + NOW * vy) % Hh), x = (r(i, 3) * W + NOW * 60 * v + Math.sin(NOW * 1.3 + i) * 22) % W, s = sz * (0.6 + r(i, 4) * 0.8);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: "rgba(255,255,255,.9)", boxShadow: "0 0 4px rgba(255,255,255,.6)" }} />;
      })}
    </div>
  );
};

// chuva de contratos que já nasce perto do quadro (papel flutua: cai devagar, balança e gira)
const papel = (i: number, a: number, x0: number, spread: number): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 5.4 + r(1) * 3.2, start = a + i * 0.055, v = 260 + r(3) * 130, y0 = -280 - r(5) * 380;
  let xw = x0 + (r(2) - 0.5) * spread;
  if (d < 7.2 && Math.abs(xw - x0) < 320) xw += (xw < x0 ? -1 : 1) * 380; // na frente dos rostos, só pelas bordas
  return O("contrato", xw, y0, d, 95 + r(6) * 40, { from: start, to: start + 3.4,
    mv: (t) => ({ dy: ((t - start) * v * F) / d, dx: (Math.sin((t - start) * 2.6 + i) * 70 * F) / d, rot: Math.sin((t - start) * 3 + i) * 35 + (r(4) - 0.5) * 60 }) });
};

// gota de suor que pula no rosto
const Gota: React.FC<{ at: number }> = ({ at }) => {
  const NOW = useNow();
  if (NOW < at) return null;
  const k = 0.2 + 0.8 * outC((NOW - at) / 0.14), dy = Math.max(0, NOW - at - 0.25) * 26;
  return <div style={{ width: 40, height: 40, background: "#7cc6f0", border: "5px solid #1f1a16", borderRadius: "0 50% 50% 50%", transform: `translateY(${dy}px) rotate(45deg) scale(${k})` }} />;
};

// ---------------------------------------------------------------- elenco e cenários

// leiloeiro de Alkmaar com o martelo no punho erguido
const leiloeiro = (xw: number, d: number, hw: number, hits: number[], extra: Partial<Layer> = {}): Layer[] => {
  const [fx, fy] = pt("leiloeiro", xw, hw, 0.155, 0.205);
  return [P("leiloeiro", xw, d, hw, { life: 0.25, ...extra }), H(<Martelo hits={hits} />, 260, 260, fx, fy, d - 0.03, (0.34 * hw * F) / (260 * d))];
};
const LH = 560, LX = -300; // leiloeiro dos planos médios
const rostoL = (x = LX, hw = LH) => head("leiloeiro", x, hw);

// Haarlem de noite: lousa na parede, o vendedor à esquerda com a mesa, o banco de braços cruzados à direita
const LOUSA_XY: [number, number] = [250, -250], VX = -390, VH = 560, BX = 330, BH = 340;
const LINHAS: Linha[] = [
  { txt: "1,250", a: 247.69, dur: 0.62, risca: 250.49 },
  { txt: "1,100", a: 250.98, dur: 0.5, risca: 252.6 },
  { txt: "1,000", a: 252.78, dur: 0.45 },
];
const tosse = (t: number): Mv => (t >= 254.15 && t < 254.6 ? { dy: (-Math.abs(Math.sin((t - 254.15) * 34)) * 9 * (1 - (t - 254.15) / 0.45) * F) / 7.2 } : {});
const haarlem = (racha?: number, carimbo = true): Layer[] => [
  BG("taverna-noite"),
  H(<Lousa linhas={LINHAS} racha={racha} />, 440, 540, LOUSA_XY[0], LOUSA_XY[1], 9.5, 0.78),
  ...(carimbo ? [H(<Carimbo txt="NO SALE" from={255.65} size={92} />, 520, 150, LOUSA_XY[0], LOUSA_XY[1] - 10, 9.3, 0.62)] : []),
  P("leiloeiro-mudo", VX, 7.6, VH, { life: 0.6 }),
  H(<Mesa w={900} h={220} />, 900, 220, VX + 40, 300, 6.9, 1),
  ...[[-60, 0], [0, 0], [60, 0], [-30, -52], [30, -52]].map(([dx, dy], i) => O("bulbo", VX + 40 + dx, 182 + dy, 6.85, 92, { mv: popIn(246.84 + i * 0.05), sharp: true })),
  P("plateia-silencio", BX, 7.2, BH, { life: 0.25, mv: tosse }),
];
const TOSSE = pt("plateia-silencio", BX, BH, 0.58, 0.265);
const ROSTO_V = head("leiloeiro-mudo", VX, VH);

// fila do papel: cada um segura o contrato do próximo
const FH = 520;
const filaRosto = (x0: number, f: number, hw = FH) => pt("fila-papel", x0, hw, f, 0.235);
const FACES = [0.098, 0.288, 0.498, 0.694, 0.897];

// ---------------------------------------------------------------- planos

export const CAP4: Shot[] = [
  // 1 · «Then came the biggest day of all.» — da cumeeira da Pesagem ao povo marchando para o leilão, remos no ar
  { a: 202.0, b: 204.15, focus: 7.6, layers: [BG("praca-mercado"),
      P("plateia-lance", 60, 9.3, 470, { flip: true, mv: anda(201.8, 95, 9.3) }),
      P("plateia-lance", -560, 7.4, 440, { mv: anda(201.8, 140, 7.4) })],
    cam: [K(201.85, [266, -290], 3.0, -3), K(202.4, [266, -270], 3.2, -2, "l"), K(203.25, [-280, 20], 1.0, 1, "o"), K(204.3, [-120, 10], 1.4, 0, "l")] },

  // 2 · «Thursday, February 5th, 1637. In the town of Alkmaar,» — o cartaz no púlpito do salão; cada linha pula na palavra
  { a: 204.15, b: 208.55, focus: 9.7, layers: [BG("salao-leilao"), H(<Aviso />, 520, 700, 173, -40, 9.7, 0.36)],
    cam: [K(204.0, [173, -150], 5.2, -3), K(204.35, [173, -112], 6.1, -1, "o"), K(205.2, [173, -80], 6.2, 0, "l"), K(205.85, [173, -35], 6.7, 1, "o"),
      K(207.0, [173, 0], 6.8, 1, "l"), K(207.9, [173, 40], 6.5, 0, "o"), K(208.7, [150, -20], 4.2, 0, "o")] },

  // 3 · «an innkeeper named Wouter Winckel had died, leaving his children a collection of tulips.» — o retrato; a fita preta; os órfãos e as caixas
  { a: 208.55, b: 213.55, focus: (t) => (t < 211.2 ? 9.7 : 9.7 - 2.5 * outC((t - 211.2) / 0.5)), layers: [BG("taverna"),
      H(<Retrato nome={209.49} morte={210.57} />, 380, 600, -62, -300, 9.7, 0.6),
      P("orfaos", 0, 7.2, 380, { life: 0.4 }),
      ...[-270, -90, 90, 270].map((x, i) => O("caixa-aberta", x, 268, 6.2, 120, { mv: popIn(212.74 + i * 0.08), sharp: true }))],
    cam: [K(208.4, [-62, -300], 4.4, 2), K(209.6, [-62, -280], 5.3, 0, "o"), K(210.55, [-62, -290], 5.5, 0, "l"), K(210.95, [-62, -380], 6.3, 0, "o"),
      K(211.3, [-62, -370], 6.35, 0, "l"), K(211.95, [-10, 70], 2.2, 0, "o"), K(212.7, [20, 90], 2.5, 0, "l"), K(213.1, [0, 160], 2.7, 0, "o"), K(213.7, [0, 150], 2.9, 0, "l")] },

  // 4 · «The town put them up for auction, for the orphans.» — o leiloeiro com as caixas na mesa; martelo; chicote até os órfãos
  { a: 213.55, b: 216.25, focus: (t) => (t < 215.4 ? 8.4 : 7.4), layers: [BG("salao-leilao"), ...leiloeiro(-200, 8.4, 540, [215.22]),
      H(<Mesa w={1300} h={240} />, 1300, 240, -150, 200, 7.0, 1),
      ...[-560, 40, 300].map((x) => O("caixa-aberta", x, 58, 6.95, 130, { sharp: true })),
      P("orfaos", 760, 7.4, 330, { life: 0.4 })],
    cam: [K(213.4, [-150, -60], 1.0, -2), K(214.3, head("leiloeiro", -200, 540), 2.5, 0, "o", 40), K(215.15, head("leiloeiro", -200, 540), 2.7, 0, "l", 40),
      K(215.3, head("leiloeiro", -200, 540), 3.1, 2, "o", 40), K(215.45, head("leiloeiro", -200, 540), 3.0, 1, "l", 40), K(215.9, [760, 90], 2.4, 0, "o"), K(216.4, [790, 95], 2.6, 0, "l")] },

  // 5 · «The hall was packed. The bids kept coming.» — o salão enche na palavra; no «bids» os remos sobem (troca)
  { a: 216.25, b: 218.9, focus: 7.6, layers: [BG("salao-leilao"),
      P("holandeses-espanto", -540, 9.3, 470, { mv: popIn(216.83), swap: [[217.86, "plateia-lance.png"]] }),
      P("holandeses-espanto", 560, 9.3, 470, { flip: true, mv: popIn(216.9), swap: [[217.95, "plateia-lance.png"]] }),
      P("holandeses-espanto", 0, 7.6, 520, { mv: popIn(216.97), swap: [[217.74, "plateia-lance.png"]] })],
    cam: [K(216.1, [0, 140], 1.6, 2), K(216.75, [0, 130], 1.8, 0, "l"), K(217.1, [0, -60], 0.1, 0, "o"), K(217.6, [0, -70], 0.3, 0, "l"),
      K(218.0, [0, -60], 2.4, -1, "o"), K(219.05, [220, -80], 2.8, 1, "l")] },

  // 6 · «One Viceroy bulb, about as heavy as eight sugar cubes,» — a balança: bulbo num prato, oito cubos no outro
  { a: 218.9, b: 222.35, focus: 6.5, layers: [BG("salao-leilao"), P("plateia-lance", 560, 9.4, 470), ...leiloeiro(-560, 9.0, 540, []),
      H(<Mesa w={1800} h={300} />, 1800, 300, 0, 349, 6.6, 1),
      H(<Balanca bulbo={219.3} oito={221.17} cubos={221.3} />, BW, 640, 0, 42, 6.5, 0.82)],
    cam: [K(218.75, [0, -10], 0.6, 2), K(219.55, [-140, 40], 2.2, 0, "o"), K(220.9, [-150, 55], 2.5, 0, "l"), K(221.4, [130, 40], 2.6, 1, "o"),
      K(221.95, [140, 45], 2.7, 1, "l"), K(222.3, [0, 0], 1.4, 0, "o"), K(222.5, [0, -5], 1.5, 0, "l")] },

  // 7 · «went for four thousand two hundred and three guilders.» — o número troca na palavra; martelo e SOLD logo depois
  { a: 222.35, b: 225.25, focus: 7.8, layers: [BG("salao-leilao"), P("plateia-lance", 380, 9.4, 480), ...leiloeiro(LX, 7.8, LH, [224.84]),
      H(<Valor steps={[[222.72, "4,000"], [223.35, "4,200"], [223.95, "4,203"]]} sub={[224.22, "GUILDERS"]} size={190} />, 760, 320, 300, -230, 8.0, 0.8),
      H(<Carimbo txt="SOLD" from={224.84} size={120} />, 380, 170, -40, -300, 7.4, 0.75)],
    cam: [K(222.2, [-60, -110], 0.8, -2), K(222.85, [150, -170], 1.6, 0, "o"), K(223.9, [170, -180], 1.8, 0, "l"), K(224.1, [220, -200], 2.3, 1, "o"),
      K(224.7, [150, -180], 2.0, 0, "l"), K(224.95, [20, -210], 2.4, -1, "o"), K(225.4, [10, -210], 2.5, -1, "l")] },

  // 8 · «Fourteen years of a craftsman's pay.» — espanto: avanço no rosto na palavra, «14 YEARS» pula
  { a: 225.25, b: 227.35, focus: 6.8, layers: [BG("salao-leilao"), P("holandeses-espanto", 0, 6.8, 600, { life: 0.6 }),
      T("14 YEARS OF PAY", 16, -262, 6.8, 46, 225.09, GOLD)],
    cam: [K(225.1, [0, -130], 1.8, 2), K(225.45, [16, -175], 3.1, 0, "o"), K(226.4, [16, -170], 3.25, 0, "l"),
      K(226.8, pt("holandeses-espanto", 0, 600, 0.3, 0.42), 3.3, -1, "o"), K(227.5, pt("holandeses-espanto", 0, 600, 0.3, 0.42), 3.4, -1, "l")] },

  // 9 · «By the end of the day, the sale added up to around ninety thousand guilders.» — fim de tarde: os papéis empilham; «90,000»
  { a: 227.35, b: 231.2, focus: (t) => (t < 229.5 ? 6.7 : 6.7 + 1.6 * outC((t - 229.5) / 0.5)), tone: "sepia(.28) saturate(1.12)", layers: [BG("salao-leilao"),
      P("plateia-lance", 430, 9.4, 470), ...leiloeiro(-520, 8.6, 540, []),
      H(<Mesa w={1400} h={240} />, 1400, 240, 0, 282, 6.8, 1),
      ...Array.from({ length: 8 }, (_, k) => O("contrato", ((k * 37) % 50) - 25, 150 - k * 13, 6.7 - k * 0.01, 120, {
        mv: junta(popIn(227.6 + k * 0.24), () => ({ rot: ((k * 53) % 30) - 15 })), sharp: true })),
      T("90,000", 0, -250, 8.4, 170, 229.65, GOLD), T("GUILDERS", 0, -120, 8.4, 66, 230.42, LABEL)],
    cam: [K(227.2, [0, 110], 3.0, 2), K(228.6, [0, 80], 3.2, 0, "l"), K(229.35, [0, 70], 3.3, 0, "l"), K(229.75, [0, -140], 1.0, 0, "o"), K(231.35, [0, -150], 1.3, 0, "l")] },

  // 10 · «On paper, the orphans were rich.» — chuva de contratos (papel, não moedas) sobre os órfãos; avanço no «rich»
  { a: 231.2, b: 233.4, focus: 7.0, layers: [BG("salao-leilao"), P("orfaos", 0, 7.0, 420, { life: 0.5 }),
      ...Array.from({ length: 44 }, (_, i) => papel(i, 230.5, 0, 1300))],
    cam: [K(231.05, [0, 40], 0.8, -2), K(232.0, [0, 50], 1.5, 0, "l"), K(232.85, pt("orfaos", 0, 420, 0.533, 0.33), 3.0, 1, "o"),
      K(233.55, pt("orfaos", 0, 420, 0.533, 0.33), 3.15, 1, "l")] },

  // 11 · «Everyone walked out sure of one thing.» — a praça no fim do dia, a multidão saindo da Pesagem em festa
  { a: 233.4, b: 235.55, focus: 7.4, tone: "sepia(.22) brightness(.97)", layers: [BG("praca-mercado"),
      P("holandeses-espanto", 640, 9.2, 470, { flip: true, mv: anda(233.2, -110, 9.2) }),
      P("plateia-lance", 200, 7.4, 470, { mv: anda(233.2, -150, 7.4) })],
    cam: [K(233.25, [380, -40], 0.8, 2), K(234.4, [80, -50], 1.2, 0, "l"), K(234.8, pt("plateia-lance", 200 - 1.55 * 150, 470, 0.44, 0.27), 2.6, 0, "o"),
      K(235.7, pt("plateia-lance", 200 - 2.4 * 150, 470, 0.44, 0.27), 2.7, 0, "l")] },

  // 12 · «Tulips only go up.» — eco do começo: o celular com a linha subindo, agora com o nome TULIP
  { a: 235.55, b: 237.3, focus: 6, tone: "sepia(.15)", layers: [BG("praca-mercado"), P("plateia-lance", -60, 9.0, 480),
      H(<Phone a={235.6} b={236.95} reveal={235.65} label="TULIP" />, 520, 1040, 0, -40, 6, 0.55)],
    cam: [K(235.4, [0, -30], 1.3, -3), K(235.75, [0, -40], 2.0, 0, "o"), K(236.5, [0, -60], 2.3, 0, "l"), K(236.7, [0, -110], 3.0, 2, "o"), K(237.45, [0, -115], 3.1, 2, "l")] },

  // 13 · «Wait.» — corte seco: o rosto do leiloeiro congelado, cor lavada, nada se mexe
  { a: 237.3, b: 238.45, fade: 0.05, focus: 7.2, tone: "saturate(.35) contrast(1.08)", clock: () => 237.3,
    layers: [BG("salao-leilao"), P("plateia-lance", 300, 9.4, 480), ...leiloeiro(0, 7.2, LH, [])],
    cam: [K(237.2, rostoL(0), 3.4, 0, "l", 30), K(238.7, rostoL(0), 3.4, 0, "l", 30)] },

  // 14 · «Two days earlier, in Haarlem, something strange had happened.» — a taverna de noite; rótulos na janela
  { a: 238.45, b: 242.1, fade: 0.4, focus: 7.4, layers: [...haarlem(),
      T("2 DAYS EARLIER", -620, -420, 9.4, 76, 238.54, LABEL), T("HAARLEM", -620, -300, 9.4, 120, 239.8, GOLD)],
    cam: [K(238.3, [-520, -230], 0.9, -2), K(239.75, [-540, -250], 1.3, 0, "l"), K(240.25, [-560, -230], 2.4, 0, "o"),
      K(241.3, [-220, -120], 0.9, 1, "io"), K(242.25, [-120, -110], 0.8, 1, "l")] },

  // 15 · «According to one story from the time, at an ordinary tavern sale,» — a câmera corre o banco de braços cruzados e abre na sala
  { a: 242.1, b: 245.85, focus: 7.2, layers: haarlem(),
    cam: [K(241.95, [700, 50], 2.5, 2), K(244.1, [180, 40], 2.6, 0, "l"), K(245.05, [-40, -140], 0.3, 0, "o"), K(246.0, [-80, -150], 0.5, 0, "l")] },

  // 16 · «a seller offered a pound of bulbs for twelve hundred and fifty guilders.» — o vendedor; os bulbos pulam na mesa; o giz escreve 1,250
  { a: 245.85, b: 249.4, focus: (t) => (t < 247.6 ? 7.4 : 9.5), layers: haarlem(),
    cam: [K(245.7, [ROSTO_V[0], -50], 2.0, -2), K(246.2, ROSTO_V, 3.0, 0, "o", 20), K(246.7, ROSTO_V, 3.1, 0, "l", 20), K(247.05, [VX + 40, 130], 2.7, 0, "o"),
      K(247.55, [VX + 40, 125], 2.8, 0, "l"), K(247.9, LOUSA_XY, 4.0, 1, "o", -20), K(249.55, LOUSA_XY, 4.3, 1, "l", -20)] },

  // 17 · «No hands. He dropped it to eleven hundred. Silence.» — o banco; a lousa risca e escreve; o banco de novo
  { a: 249.4, b: 252.7, focus: (t) => (t > 250.45 && t < 251.9 ? 9.5 : 7.2), layers: haarlem(),
    cam: [K(249.3, [BX, 30], 1.8, -1), K(249.65, [BX, 50], 2.4, 0, "o"), K(250.35, [BX, 55], 2.55, 0, "l"), K(250.7, LOUSA_XY, 4.0, -1, "o", -20),
      K(251.75, LOUSA_XY, 4.2, -1, "l", -10), K(252.1, [BX + 60, 70], 2.7, 0, "o"), K(252.85, [BX + 70, 70], 2.85, 0, "l")] },

  // 18 · «One thousand. Somebody coughed. Nobody bought.» — 1,000 no giz; o homem que tosse; o vendedor sozinho e NO SALE
  { a: 252.7, b: 256.3, focus: (t) => (t < 253.75 ? 9.5 : t < 254.8 ? 7.2 : 8.4), layers: haarlem(),
    cam: [K(252.55, LOUSA_XY, 3.8, 1, undefined, -10), K(252.85, LOUSA_XY, 4.2, 1, "o", 20), K(253.6, LOUSA_XY, 4.3, 1, "l", 20), K(253.95, TOSSE, 3.7, 0, "o"),
      K(254.7, TOSSE, 3.85, 0, "l"), K(255.25, [-40, -60], 0.8, 0, "o"), K(256.45, [-20, -70], 1.0, 0, "l")] },

  // 19 · «And the next day, nobody in Haarlem was trading at all.» — a rua de Haarlem vazia, neve e vento; um contrato rola sozinho
  { a: 256.3, b: 258.75, focus: 9, layers: [BG("rua-haarlem"), H(<Neve n={70} seed={1} sz={9} />, 2600, 1500, 0, -60, 8.5, 1),
      O("contrato", -900, 200, 6.5, 95, { mv: (t) => ({ dx: ((t - 256.2) * 620 * F) / 6.5, dy: ((Math.sin((t - 256.2) * 6) * 50 - (t - 256.2) * 40) * F) / 6.5, rot: (t - 256.2) * 380 }) }),
      H(<Neve n={36} seed={2} sz={18} v={1.7} />, 2600, 1500, 0, -40, 5.0, 1)],
    cam: [K(256.15, [260, 10], 0.4, 2), K(257.3, [20, -30], 0.8, 0, "l"), K(258.05, [-600, -320], 2.4, -1, "o"), K(258.9, [-610, -325], 2.6, -1, "l")] },

  // 20 · «The biggest auction of the whole mania» — Alkmaar: o salão lotado, remos no ar, martelo; grua subindo
  { a: 258.75, b: 260.7, focus: 7.8, layers: [BG("salao-leilao"),
      P("plateia-lance", -560, 9.4, 470), P("plateia-lance", 600, 9.4, 470, { flip: true }), ...leiloeiro(-640, 8.2, 540, [259.75, 260.52]),
      P("plateia-lance", 160, 7.8, 500)],
    cam: [K(258.6, [160, 130], 2.6, 3), K(259.5, [80, -60], 1.2, 0, "o"), K(260.85, [0, -150], 0.2, -1, "l")] },

  // 21 · «happened after the market had already cracked.» — a lousa de Haarlem racha ao meio na palavra
  { a: 260.7, b: 263.05, focus: 9.5, layers: haarlem(262.42),
    cam: [K(260.55, LOUSA_XY, 2.8, -2, undefined, 30), K(261.9, LOUSA_XY, 3.6, 0, "l", 10), K(262.5, LOUSA_XY, 4.2, 2, "o", 10), K(262.7, LOUSA_XY, 4.0, -1, "o", 10),
      K(263.2, LOUSA_XY, 3.7, 0, "l", 20)] },

  // 22 · «Alkmaar just hadn't heard the news.» — ironia: Alkmaar ainda em festa; avanço no sorriso do leiloeiro
  { a: 263.05, b: 264.9, focus: 7.4, layers: [BG("salao-leilao"), P("plateia-lance", -520, 9.3, 470), P("plateia-lance", 380, 9.3, 470, { flip: true }),
      P("orfaos", 560, 8.2, 330, { life: 0.4 }), ...leiloeiro(-150, 7.4, LH, [263.75, 264.75])],
    cam: [K(262.9, [100, -80], 0.6, 2), K(263.45, [-60, -100], 1.3, 0, "o"), K(264.05, [-100, -100], 1.6, 0, "l"), K(264.4, rostoL(-150), 3.2, -1, "o", 20),
      K(265.05, rostoL(-150), 3.35, -1, "l", 20)] },

  // 23 · «Within days, it reached every tavern in Holland.» — a notícia chega: panfletos batem na parede; espanto
  { a: 264.9, b: 267.65, focus: (t) => (t < 267.0 ? 9.0 : 7.2), layers: [BG("taverna"),
      ...[[-300, -330, 266.0, -6], [220, -300, 266.33, 7], [600, -320, 266.63, -4]].map(([x, y, at, r]) =>
        O("panfleto", x, y, 9.0, 270, { mv: junta(popIn(at, 0.14), () => ({ rot: r })), sharp: true })),
      P("holandeses-espanto", 40, 7.2, 560, { life: 0.7 })],
    cam: [K(264.75, [-300, -120], 1.0, -2), K(265.8, [-200, -200], 1.4, 0, "l"), K(266.15, [-60, -310], 2.6, 1, "o"), K(266.7, [300, -300], 2.4, 2, "o"),
      K(266.95, [320, -300], 2.5, 2, "l"), K(267.25, head("holandeses-espanto", 40, 560), 3.0, 0, "o", 40), K(267.8, head("holandeses-espanto", 40, 560), 3.1, 0, "l", 40)] },

  // 24 · «And everyone holding a piece of paper realized something terrible.» — a fila do papel; as mãos; o suor brota
  { a: 267.65, b: 271.0, focus: 7.0, tone: "brightness(.95) saturate(.85)", layers: [BG("rua-haarlem"),
      P("fila-papel", 0, 7.0, 500, { life: 0.5 }),
      ...FACES.map((f, i) => { const [x, y] = pt("fila-papel", 0, 500, f, 0.235); return H(<Gota at={269.95 + i * 0.07} />, 50, 50, x + 62, y - 52, 6.95, 1); }),
      H(<Neve n={40} seed={3} sz={14} v={1.4} />, 2600, 1500, 0, -40, 5.2, 1)],
    cam: [K(267.5, [0, -40], 0.4, 2), K(268.5, [80, -10], 1.2, 0, "l"), K(269.0, pt("fila-papel", 0, 500, 0.605, 0.465), 2.8, 0, "o"),
      K(269.4, pt("fila-papel", 0, 500, 0.605, 0.465), 2.9, 0, "l"), K(269.75, pt("fila-papel", 0, 500, 0.694, 0.25), 3.6, -1, "o"),
      K(270.25, pt("fila-papel", 0, 500, 0.694, 0.25), 3.7, -1, "l"), K(270.5, pt("fila-papel", 0, 500, 0.694, 0.25), 4.2, 2, "o"), K(271.15, pt("fila-papel", 0, 500, 0.694, 0.25), 4.3, 2, "l")] },

  // 25 · «The man who owed them… was waiting for someone else to pay him.» — a fila sem fim: a câmera passa de um para o próximo e abre
  { a: 271.0, b: 274.6, focus: 6.6, tone: "brightness(.95) saturate(.85)", layers: [BG("rua-haarlem"),
      ...[-1190, 0, 1190].map((x0) => P("fila-papel", x0, 6.6, FH, { life: 0.5 })),
      H(<Neve n={40} seed={4} sz={14} v={1.4} />, 2600, 1500, 0, -40, 5.0, 1)],
    cam: [K(270.85, filaRosto(-1190, FACES[3]), 3.0, 0), K(271.6, filaRosto(-1190, FACES[3]), 3.2, 0, "l"), K(272.1, filaRosto(-1190, FACES[4]), 3.1, 1, "o"),
      K(272.65, filaRosto(0, FACES[0]), 3.0, -1, "o"), K(273.1, filaRosto(0, FACES[1]), 2.9, 1, "o"), K(273.5, filaRosto(0, FACES[2]), 2.8, -1, "o"),
      K(273.85, filaRosto(0, FACES[3]), 2.6, 0, "o"), K(274.35, [200, -40], -2.6, 0, "o"), K(274.75, [220, -40], -2.9, 0, "l")] },
];
