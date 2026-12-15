// Küster Konrad ep. 8, capítulo 6 (105,80 → 123,73 s, quadros 3174–3711): a obra perdida e a frase de Orígenes.
// Um plano só, na `sakristei`. Abre no FACE chapado: a câmera está colada num cartão em branco pregado no quadro de cortiça e
// recua até o Konrad («Eine Spur fehlt noch», o «?» aparece no cartão). Em «Sein Werk?» uma estante de papel se levanta do chão à
// esquerda (crachá ORIGENES, lacunas tracejadas); em «Großteils verloren» os três livros que restam viram pó; sobra um. Em «Nicht
// alles» o volume voa para as mãos do Konrad e a câmera pousa na capa «MATTHÄUSKOMMENTAR». Na pausa antes de «Darin» o livro abre:
// João (recorte) à esquerda em «Johannes», o perfil de Elias à direita em «Elia». Na pausa antes de «Er schreibt» a página vira e
// mostra a gravura real de Orígenes (Thevet, 1584); a câmera pousa nela e a boca de papel recortada fala a frase; três cartões
// âmbar, um por vez, com a fonte. IMPACTO 8 em «fremd» (123,53); a luz âmbar desce e enche a lente → AMBAR chapado em 123,70.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, F, FACE, FOLHA, H, K, PLACA, RUBI, TINTA, backOut, clamp, lin, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { Boneco, boneco, pose, pulo } from "../boneco";
import type { Chave } from "../boneco";
import NIV from "./niveis.json";
import { Q } from "./comum";

const A = Q[5] / 30, B = Q[6] / 30;                       // 105,80 e 123,733

// camada presa à lente (centro na tela sx, sy; w × h px); d à frente de tudo e sempre > z da câmera + 0,25
const lente = (cam: Key[], d: number, sx: number, sy: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), k = (d - c[3]) / d;
    return { dx: ((c[1] + ((sx - 540) * (d - c[3])) / F) * F) / d, dy: ((c[2] + ((sy - 960) * (d - c[3])) / F) * F) / d, s: k }; },
});
// recuo de dentro de uma peça (distância d − z cresce em escala log, chegada seca)
const recuo = (t0: number, t1: number, de: V2, d: number, dist0: number, para: V2, z1: number, n = 14): Key[] => {
  const z0 = d - dist0, d1 = d - z1;
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), e = 1 - Math.pow(1 - u, 2.2), dist = dist0 * Math.pow(d1 / dist0, e), z = d - dist, p = (z0 - z) / (z0 - z1);
    return [t0 + u * (t1 - t0), de[0] + (para[0] - de[0]) * p, de[1] + (para[1] - de[1]) * p, z, 0, "l"] as Key;
  });
};
const pop = (t: number, t0: number, s = 2) => (t < t0 ? 0 : 0.6 + 0.4 * backOut((t - t0) / 0.22, s));

// ================= o cartão em branco no quadro de cortiça (fatia p1, d 38,72) =================
const D_CARD = 38.7, CARD: V2 = [-556, -2649], CW = 665, CH = 847;     // pintura (420, 330), 110 × 140 px da pintura
const Cartao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = pop(t, 106.83, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: FACE, border: `${w * 0.025}px solid ${TINTA}`, boxSizing: "border-box",
        boxShadow: t > 106.2 ? `0 ${w * 0.03}px 0 rgba(0,0,0,.35)` : undefined }} />
      <div style={{ position: "absolute", left: "50%", top: -w * 0.06, width: w * 0.12, height: w * 0.12, marginLeft: -w * 0.06, borderRadius: "50%",
        background: RUBI, border: `${w * 0.02}px solid ${TINTA}` }} />
      {t >= 106.83 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton",
        fontSize: h * 0.7, color: RUBI, transform: `scale(${q})` }}>?</div> : null}
    </div>
  );
};

// ================= o Konrad (fatia p3, chão em y 1190 da pintura, d 17,46) =================
const KD = 17.46, KX = -114.6, KY = 1151.3, KH = 1921;          // pintura (470, 1190); ≈ 1100 px de altura em z = 0
const konrad: Chave[] = [
  [0, { expr: "nachdenklich", olhar: [-8, -16], cab: -4, boca: "fala" }],
  [106.2, { expr: "wissend", be1: 145, be2: 5, olhar: [-10, -18] }], ...pulo(106.2, 16),          // «Spur»: aponta o cartão
  [106.83, { be1: 6, be2: 4 }],
  [107.29, { expr: "skeptisch", olhar: [-16, -4], cab: -6, be1: 70, be2: -10 }],                    // «Sein Werk?»: mão à estante
  [108.07, { expr: "traurig", be1: 40, be2: 10 }],                                                  // «Großteils»
  [108.59, { cab: -10 }, 0.12], [108.71, { cab: 6 }, 0.12], [108.83, { cab: -2 }, 0.15],            // «verloren»
  [109.38, { expr: "aha", bd1: -150, bd2: -8, be1: 6, be2: 4, olhar: [0, -10], cab: 0 }], ...pulo(109.38, 20),   // «Nicht alles»
  [109.6, { bd1: -6, bd2: -4, be1: 95, be2: -25, olhar: [-16, 0] }],                                // pega o volume
  [110.0, { expr: "wissend", be1: 40, be2: -60, bd1: -40, bd2: 60, olhar: [0, 12] }],              // segura o livro
  [111.67, { expr: "aha" }], ...pulo(111.67, 12),                                                   // «erhalten»
  [112.58, { expr: "wissend", olhar: [0, 14] }],                                                    // «Darin»
  [113.89, { expr: "nachdenklich", olhar: [8, 12], cab: 4 }],                                       // «Rätsel»
  [114.83, { expr: "ehrfuerchtig", olhar: [-14, 14], cab: -4 }],                                    // «Johannes»
  [115.37, { olhar: [12, 14], cab: 4 }],                                                            // «Elia»
  [115.75, { expr: "wissend", olhar: [0, 14], cab: 0 }],
];

// ================= a estante de papel (fatia p3, pintura (250, 1170), d 17,48) =================
const SD = 17.48, SX = -715.6, SY = 1097.9, SW = 540, SH = 1450;    // SY = pé da estante
const SC: V2 = [SX, SY - SH / 2];
const Estante: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const up = backOut(lin(t, 107.3, 107.62), 1.3) * (1 - outC(lin(t, 110.2, 110.45)));
  const lac = "rgba(17,17,17,.38)";
  // [x, y, largura, altura] em unidades do desenho (100 × 270); compartimentos 30–85, 85–140, 140–195, 195–250
  const lacunas = [[10, 40, 13, 44], [25, 44, 11, 40], [40, 40, 14, 44], [56, 42, 12, 42], [74, 40, 15, 44],
    [10, 96, 12, 43], [24, 99, 14, 40], [42, 95, 12, 44], [80, 97, 12, 42],
    [12, 151, 15, 43], [30, 150, 11, 44], [45, 154, 14, 40], [62, 150, 12, 44], [78, 152, 12, 42],
    [12, 205, 14, 44], [30, 207, 12, 42], [48, 205, 15, 44], [66, 209, 11, 40]];
  const livros: [number, number, number, number, string][] = [[84, 205, 11, 44, RUBI], [14, 150, 13, 44, TINTA], [58, 95, 12, 44, TINTA]];
  const fim = (i: number) => 108.1 + i * 0.22;
  return (
    <div style={{ width: w, height: h, transform: `scaleY(${up})`, transformOrigin: "50% 100%" }}>
      <svg viewBox="0 0 100 270" width={w} height={h} preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
        <path d="M 4 30 L 4 20 Q 50 2 96 20 L 96 30 Z" fill={TINTA} />
        <rect x={3} y={28} width={94} height={232} fill={FACE} stroke={TINTA} strokeWidth={4} />
        {[85, 140, 195, 250].map((y) => <rect key={y} x={3} y={y - 2} width={94} height={5} fill={TINTA} />)}
        <rect x={0} y={250} width={100} height={20} fill={TINTA} />
        {lacunas.map(([x, y, bw, bh], i) => <rect key={i} x={x} y={y} width={bw} height={bh} fill="none" stroke={lac} strokeWidth={1.1} strokeDasharray="3 2.5" />)}
        {livros.map(([x, y, bw, bh, c], i) => {
          const p = lin(t, fim(i), fim(i) + 0.3);
          return <g key={i} opacity={1 - p}>
            <rect x={x} y={y + p * 6} width={bw} height={bh} fill={c} stroke={TINTA} strokeWidth={1} transform={`rotate(${p * (i % 2 ? 14 : -14)} ${x + bw / 2} ${y + bh})`} />
          </g>;
        })}
        {livros.map(([x, y, bw], i) => Array.from({ length: 9 }, (_, k) => {
          const dt = t - fim(i); if (dt < 0 || dt > 1.4) return null;
          const px = x + ((k * 37) % 11) / 11 * bw, py = y + 20 + dt * 18 + 70 * dt * dt * (0.6 + (k % 3) * 0.25);
          return <circle key={`${i}-${k}`} cx={px + Math.sin(k + dt * 4) * 2} cy={py} r={0.9 + (k % 3) * 0.4} fill={k % 2 ? FACE : AMBAR} opacity={Math.max(0, 1 - dt / 1.4)} />;
        }))}
        {t < 109.55 ? <g><rect x={62} y={94} width={14} height={45} fill={TINTA} stroke={TINTA} strokeWidth={1} />
          <rect x={62} y={104} width={14} height={4} fill={AMBAR} /><rect x={62} y={126} width={14} height={4} fill={AMBAR} /></g> : null}
      </svg>
      <div style={{ position: "absolute", left: "50%", top: h * 0.035, transform: "translate(-50%, -50%)", ...PLACA, fontSize: w * 0.16, padding: `${w * 0.01}px ${w * 0.05}px`,
        borderWidth: w * 0.015, whiteSpace: "nowrap" }}>ORIGENES</div>
    </div>
  );
};

// ================= o volume: voa da estante às mãos do Konrad, abre, vira a página (d 10) =================
const BD = 10, BW = 420, BHt = 540;                 // uma página (capa) em mundo; a camada tem 2 páginas, centro = lombada
const XS = -324.6, YB = 340.5;                      // lombada; capa fechada centrada em (XS + BW / 2, YB) = (−114,6, 340,5)
const VOO0: V2 = [-493, 131], S0 = 0.21;            // a capa vista na prateleira (câmera F2), escala inicial
const voo = (t: number) => {
  const p = outC(lin(t, 109.55, 109.95)), s = S0 + (1 - S0) * p;
  const cx = VOO0[0] + (XS + BW / 2 - VOO0[0]) * p, cy = VOO0[1] + (YB - VOO0[1]) * p;
  return { dx: ((cx - (BW / 2) * s - XS) * F) / BD, dy: ((cy - YB) * F) / BD, s, rot: (1 - p) * -18 };
};
const linhas = (n: number, top: number, cor = "rgba(17,17,17,.22)") => Array.from({ length: n }, (_, i) => (
  <div key={i} style={{ height: "2.2%", marginTop: i ? "2.6%" : `${top}%`, marginLeft: "9%", width: `${i % 4 === 3 ? 55 : 82}%`, background: cor }} />
));
const folha = (w: number, h: number, kids: React.ReactNode, lado: "e" | "d") => (
  <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `${w * 0.014}px solid ${TINTA}`, boxSizing: "border-box", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, bottom: 0, width: "14%", [lado === "e" ? "right" : "left"]: 0,
      background: `linear-gradient(${lado === "e" ? "to left" : "to right"}, rgba(17,17,17,.28), rgba(17,17,17,0))` }} />
    {kids}
  </div>
);
const Capa: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ position: "absolute", inset: 0, background: TINTA, border: `${w * 0.02}px solid ${TINTA}`, borderRadius: `${w * 0.01}px ${w * 0.03}px ${w * 0.03}px ${w * 0.01}px`,
    boxShadow: `inset 0 0 0 ${w * 0.035}px #2a2a2a`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start" }}>
    {[0.08, 0.92].map((y) => <div key={y} style={{ position: "absolute", left: "6%", right: "6%", top: `${y * 100}%`, height: h * 0.012, background: AMBAR }} />)}
    <div style={{ marginTop: h * 0.3, background: FACE, border: `${w * 0.012}px solid ${AMBAR}`, padding: `${h * 0.025}px ${w * 0.03}px`, textAlign: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.098, color: TINTA, whiteSpace: "nowrap", lineHeight: 1.1 }}>MATTHÄUSKOMMENTAR</div>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.075, color: RUBI, letterSpacing: w * 0.006, lineHeight: 1.2 }}>ORIGENES</div>
    </div>
  </div>
);
// boca de papel recortada sobre a gravura: abre pela voz (niveis.json do episódio) só durante a frase
const Boca: React.FC = () => {
  const t = useNow();
  const n = t >= 117.05 && t <= 123.55 ? (NIV as number[])[Math.round(t * 30)] ?? 0 : 0;
  const hh = [8, 20, 32, 44][n];
  return <div style={{ position: "absolute", left: "55.2%", top: "31.6%", width: "8%", height: `${hh / 10}%`, transform: "translate(-50%, -50%)",
    background: "#2a1a12", border: "2px solid " + FACE, borderRadius: "50%", boxShadow: "0 1px 0 rgba(17,17,17,.6)" }} />;
};
const Elia: React.FC<{ w: number }> = ({ w }) => (
  <svg viewBox="0 0 100 130" width={w} height={w * 1.3} style={{ display: "block", overflow: "visible" }}>
    <path d="M 70 18 C 56 4 30 8 28 30 L 22 40 L 28 44 L 26 52 C 24 62 30 70 38 72 L 36 84 C 18 90 8 104 6 130 L 96 130 C 94 100 84 86 70 80 C 80 66 86 40 70 18 Z"
      fill={TINTA} stroke={FACE} strokeWidth={2.5} />
    <path d="M 28 50 C 20 70 30 92 46 98 C 44 84 40 74 38 68 Z" fill={TINTA} stroke={FACE} strokeWidth={1.5} />
  </svg>
);
const Livro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pw = w / 2;
  const capa = Math.cos(Math.PI * outC(lin(t, 112.02, 112.42)));           // 1 → −1: a capa gira na lombada
  const pag = Math.cos(Math.PI * outC(lin(t, 115.72, 116.08)));            // a página de Elias vira
  const joao = pop(t, 114.75, 1.8), elia = pop(t, 115.3, 1.8);
  const vira = (c: number, z: number, frente: React.ReactNode, verso: React.ReactNode) => (
    <div style={{ position: "absolute", left: pw, top: 0, width: pw, height: h, transformOrigin: "0% 50%", transform: `scaleX(${c})`, zIndex: z }}>
      {c >= 0 ? frente : <div style={{ position: "absolute", inset: 0, transform: "scaleX(-1)" }}>{verso}</div>}
      {Math.abs(c) < 0.98 ? <div style={{ position: "absolute", inset: 0, background: `rgba(17,17,17,${0.35 * (1 - Math.abs(c))})` }} /> : null}
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {/* a página de baixo, à direita: a gravura de Orígenes (prova real) */}
      <div style={{ position: "absolute", left: pw, top: 0, width: pw, height: h }}>
        {folha(pw, h, <div style={{ position: "absolute", left: "8%", top: "5%", width: "84%", aspectRatio: "1452 / 1723", border: `${pw * 0.01}px solid ${TINTA}`, boxSizing: "border-box" }}>
          <Img src={staticFile("glaube/arquivo/origenes-thevet.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", display: "block" }} />
          <Boca />
        </div>, "d")}
      </div>
      {vira(pag, 2,
        folha(pw, h, <>{t >= 115.3 ? <div style={{ position: "absolute", left: "50%", top: "10%", transform: `translateX(-50%) scale(${elia})`, transformOrigin: "50% 100%" }}>
          <Elia w={pw * 0.42} />
          <div style={{ ...PLACA, fontSize: pw * 0.11, padding: `${pw * 0.005}px ${pw * 0.05}px`, borderWidth: pw * 0.014, marginTop: pw * 0.03 }}>ELIA</div>
        </div> : null}</>, "d"),
        folha(pw, h, linhas(12, 8, "rgba(17,17,17,.16)"), "e"))}
      {vira(capa, t < 113 ? 3 : 1, <Capa w={pw} h={h} />,
        folha(pw, h, <>{t >= 114.75 ? <div style={{ position: "absolute", left: "50%", top: "2%", width: pw * 0.95, height: pw * 0.95 * 760 / 600,
          transform: `translateX(-50%) scale(${joao})`, transformOrigin: "50% 92%" }}>
          <Boneco figur="johannes" rig={() => ({ expr: "ehrfuerchtig", olhar: [12, -6], bd1: -40, bd2: -60 })} sombra={false} />
        </div> : null}</>, "e"))}
    </div>
  );
};

// ================= os cartões da frase (d 9,9, abaixo da gravura) =================
const FRASES: [number, React.ReactNode][] = [
  [117.0, <>„Mit Elia ist hier, scheint mir, nicht die Seele gemeint.</>],
  [119.43, <>Sonst fiele ich in die Lehre der Reinkarnation.</>],
  [121.47, <>Und die ist der Kirche Gottes <Fremd />“</>],
];
function Fremd() {
  const t = useNow(), on = t >= 123.53, k = on ? 0.6 + 0.4 * backOut((t - 123.53) / 0.2, 2.5) : 1;
  return <span style={{ display: "inline-block", background: on ? RUBI : "transparent", color: on ? FACE : AMBAR, padding: "0 0.15em", transform: `scale(${k})` }}>fremd.</span>;
}
const QD = 9.9, QW = 470, QHt = 150, QX = -114.6, QY = 731.9;
const Zitat: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  let i = -1;
  FRASES.forEach(([t0], k) => { if (t >= t0) i = k; });
  if (i < 0) return null;
  const k = pop(t, FRASES[i][0], 1.6);
  return (
    <div style={{ width: w, height: h, transform: `scale(${k})`, boxSizing: "border-box", background: TINTA,
      border: `${w * 0.008}px solid ${AMBAR}`, borderLeftWidth: w * 0.03, borderLeftColor: RUBI, boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)`,
      display: "flex", flexDirection: "column", justifyContent: "center", padding: `0 ${w * 0.05}px` }}>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.058, lineHeight: 1.18, color: AMBAR }}>{FRASES[i][1]}</div>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.038, color: FACE, marginTop: h * 0.06, letterSpacing: w * 0.002 }}>ORIGENES · MATTHÄUSKOMMENTAR XIII,1</div>
    </div>
  );
};

// ================= a luz âmbar que desce e enche a lente =================
const Luz: React.FC = () => {
  const t = useNow(), p = lin(t, 123.56, 123.69), r = 30 + 260 * p;
  return <div style={{ width: 1400, height: 2300, opacity: Math.min(1, 0.5 + p),
    background: p >= 1 ? AMBAR : `radial-gradient(ellipse ${r}% ${r * 0.7}% at 50% 0%, ${AMBAR} 0%, ${AMBAR} 45%, rgba(247,201,72,0) 100%)` }} />;
};

// ================= câmera =================
const F1: V2 = [-200, -20], Z1 = 4;           // o Konrad e o cartão
const F2: V2 = [-380, 0], Z2 = 3;             // a estante e o Konrad
const F3: V2 = [-114.6, 76.5], Z3 = 4;        // a capa do volume
const F4: V2 = [XS, -30], Z4 = 1.5;             // o livro aberto (as duas páginas)
const F4B: V2 = [XS + 40, -20], Z4B = 1.75;
const G1: V2 = [XS + BW / 2, 555], ZG1 = 5;   // a gravura e o 1º cartão
const G2: V2 = [XS + BW / 2 + 12, 555], ZG2 = 5.2;
const G3: V2 = [XS + BW / 2 - 10, 560], ZG3 = 4.85;
const CAM: Key[] = [
  ...recuo(A, 106.55, CARD, D_CARD, 4.0, F1, Z1),
  K(107.27, F1, Z1 + 0.05, 0, "l"),
  K(107.75, F2, Z2, 0, "o"), K(110.15, F2, Z2 + 0.05, 0, "l"),
  K(110.62, F3, Z3, 0, "o"), K(112.02, F3, Z3 + 0.05, 0, "l"),
  K(112.55, F4, Z4, 0, "o"), K(114.6, F4, Z4 + 0.03, 0, "l"),
  K(115.0, F4B, Z4B, 0, "o"), K(115.85, F4B, Z4B + 0.02, 0, "l"),
  K(116.5, G1, ZG1, 0, "o"), K(119.38, G1, ZG1 + 0.04, 0, "l"),
  K(119.78, G2, ZG2, 0, "o"), K(121.42, G2, ZG2 + 0.03, 0, "l"),
  K(121.82, G3, ZG3, 0, "o"), K(B, G3, ZG3 + 0.04, 0, "l"),
];

const L: Layer[] = [
  ...BGP("sakristei").map((l, i) => (i === 4 ? { ...l, to: 115.9 } : l)),   // o chão da frente (d 6) sai antes de a câmera chegar ao livro
  H((w, h) => <Cartao w={w} h={h} />, CARD[0], CARD[1], D_CARD, CW, CH),
  H((w, h) => <Estante w={w} h={h} />, SC[0], SC[1], SD, SW, SH, { from: 107.29, to: 110.5 }),
  boneco("konrad", KX, KY, KD, KH, pose(konrad), { sharp: true, to: 116.6 }),
  H((w, h) => <Livro w={w} h={h} />, XS, YB, BD, 2 * BW, BHt, { from: 109.55, mv: (t) => voo(t) }),
  H((w, h) => <Zitat w={w} h={h} />, QX, QY, QD, QW, QHt, { from: 117.0 }),
];
const T_CORTE = 3708 / 30;                       // 123,60: logo depois do impacto, plano sem impacto (sem linhas) para a luz
const s1: Shot = { a: A, b: T_CORTE, fade: 0, cam: CAM, hits: [123.53], layers: L, atmos: { poeira: 10, seed: 86 },
  focus: (t) => (t < 106.4 ? D_CARD : t < 110.3 ? KD : 10) };
const s2: Shot = { a: T_CORTE, b: B, fade: 0, cam: CAM, layers: [...L, lente(CAM, 5.15, 540, 960, 1400, 2300, <Luz />)], atmos: { poeira: 10, seed: 86 }, focus: 10 };
export const CAP6: Shot[] = [s1, s2];
