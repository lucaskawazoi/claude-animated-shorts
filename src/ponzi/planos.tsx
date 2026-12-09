// Os 21 planos do Short dos selos, presos às palavras da voz do Liam (palavras.json). Tudo em coordenadas de mundo:
// chão em y = G, profundidade d (cenário em 10, ou mais longe quando a câmera voa para dentro).
// Roteiro e plano: my-hub videos/ref-ricks-clips/short/{roteiro.txt,PLANO.md}.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import type { Key, Layer, Shot } from "./motor";

const F = 10, G = 455, HW = 720;
// largura/altura e centro da cabeça (fração da imagem) dos recortes, medidos em public/ponzi
const DIM: Record<string, [number, number, number]> = {
  "ponzi-selo": [0.515, 0.43, 0.17], "ponzi-bracos": [0.761, 0.5, 0.2], "ponzi-dinheiro": [0.458, 0.5, 0.18],
  "ponzi-nervoso": [0.358, 0.567, 0.2], "ponzi-certificado": [0.615, 0.6, 0.17], "ponzi-congelado": [0.402, 0.533, 0.17],
  "ponzi-joga": [0.618, 0.56, 0.2], "ponzi-acena": [0.494, 0.55, 0.26], barbeiro: [0.677, 0.393, 0.193],
  clientes: [0.919, 0.5, 0.3], investidor: [0.429, 0.45, 0.22], investidora: [0.45, 0.525, 0.234], fofoca: [0.719, 0.584, 0.208],
  "fila-a": [1.035, 0.64, 0.27], "fila-b": [1.339, 0.52, 0.24], gerente: [0.492, 0.523, 0.159], reporter: [0.531, 0.613, 0.2],
  "auditor-livro": [0.519, 0.48, 0.234], "auditor-gaveta": [0.496, 0.599, 0.199], "balde-pessoa": [0.75, 0.55, 0.277],
  "balde-ultimo": [0.707, 0.533, 0.217], multidao: [0.775, 0.54, 0.28], balde: [0.876, 0.5, 0.5], montanha: [0.669, 0.5, 0.5],
};

// pessoa (ou objeto) de pé no chão, em x de mundo
const P = (src: string, xw: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (G * F) / d, h: (hw * F) / d, d, base: true, life: 1, shadow: true, ...extra,
});
// objeto solto com centro em (xw, yw)
const O = (src: string, xw: number, yw: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({
  src, x: (xw * F) / d, y: (yw * F) / d, h: (hw * F) / d, d, ...extra,
});
const BG = (src: string, d = 10, h = 2400, yw = 0): Layer => ({ src: src + ".jpg", x: 0, y: yw, h, d, cover: 1024 / 1536 });
// centro da cabeça de quem está em P(src, xw, d, hw), em mundo
export const head = (src: string, xw: number, hw = HW): [number, number] => {
  const [asp, hx, hy] = DIM[src];
  return [xw - (hw * asp) / 2 + hx * hw * asp, G - hw + hy * hw];
};
const K = (t: number, [x, y]: [number, number], z: number, r = 0, e?: Key[5], dy = 0): Key => [t, x, y + dy, z, r, e];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);

// texto no mundo (giz, etiqueta)
const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0): Layer => ({
  html: <TextAt txt={txt} size={size} style={style} from={from} write={write} />, w: size * txt.length * 0.62 + 40,
  x: (xw * F) / d, y: (yw * F) / d, h: size * 1.4, d, from, sharp: true,
});
const useNow = () => useCurrentFrame() / 30;
const TextAt: React.FC<{ txt: string; size: number; style: React.CSSProperties; from: number; write: number }> = ({ txt, size, style, from, write }) => {
  const NOW = useNow();
  const p = write ? clamp((NOW - from) / write) : 1;
  const pop = write ? 1 : 0.6 + 0.4 * outC((NOW - from) / 0.15);
  return (
    <div style={{ fontFamily: "Baloo", fontSize: size, lineHeight: 1.2, whiteSpace: "nowrap", textAlign: "center", color: "#fff",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `scale(${pop})`, ...style }}>{txt}</div>
  );
};

const nota = (i: number, a: number, x0: number, spread: number): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 4.2 + r(1) * 4.5, start = a + i * 0.12, xw = x0 + (r(2) - 0.5) * spread, v = 520 + r(3) * 260;
  return O("nota.png", xw, -1000, d, 95, {
    from: start, to: start + 4, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 140 : -140) }),
  });
};

const CHALK: React.CSSProperties = { color: "rgba(250,248,240,.88)", textShadow: "0 0 6px rgba(255,255,255,.35)" };
const LABEL: React.CSSProperties = { WebkitTextStroke: "9px #000", paintOrder: "stroke fill" };
const STAMP: React.CSSProperties = { color: "#c81e1e", border: "10px solid #c81e1e", borderRadius: 18, padding: "0 26px", transform: "rotate(-9deg)", background: "rgba(255,255,255,.85)" };

const Phone: React.FC = () => {
  const NOW = useNow();
  const ponzi = NOW >= 64.17;
  const pop = 0.5 + 0.5 * outC((NOW - 64.17) / 0.12);
  return (
    <div style={{ width: 560, height: 1120, borderRadius: 70, background: "#111", padding: 22, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 50, overflow: "hidden", background: "#f4f1ea", position: "relative", fontFamily: "Georgia, serif" }}>
        <div style={{ height: 70, background: "#1d2a3a", color: "#fff", fontFamily: "Baloo", fontSize: 34, lineHeight: "78px", paddingLeft: 28 }}>NEWS</div>
        <Img maxRetries={10} src={staticFile("ponzi/rua.jpg")} style={{ width: "100%", height: 470, objectFit: "cover", objectPosition: "50% 60%" }} />
        <div style={{ padding: "24px 30px", fontSize: 44, fontWeight: 700, lineHeight: 1.15, color: "#16120e" }}>
          Investment club collapses: early investors were paid with new investors' money
        </div>
        <div style={{ padding: "0 30px", fontSize: 26, color: "#6a625a" }}>Thousands lose their savings</div>
        {ponzi && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", transform: `scale(${pop})` }}>
            <div style={{ fontFamily: "Baloo", fontSize: 96, lineHeight: 1.25, ...STAMP }}>PONZI</div>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- plano 1: o gancho (o selo na mão; quadro 0 = último quadro, para a emenda) ----------
const selo = (() => { // o selo de verdade por cima do desenhado na mão do Ponzi
  const xw = -40, hw = 720, asp = 0.515;
  return O("selo.png", xw - (hw * asp) / 2 + 0.175 * hw * asp, G - hw + 0.251 * hw, 6.48, 62, { mv: () => ({ rot: -10 }), sharp: true });
})();
const SELO_W: [number, number] = [selo.x * 6.48 / F, selo.y * 6.48 / F];
const gancho: Layer[] = [BG("rua"), P("fila-b", 470, 9.3, 430), P("fila-a", 190, 8.6, 520), P("ponzi-selo", -40, 6.5), selo];
const K0 = K(0, SELO_W, 5.96, -6);

export const SHOTS: Shot[] = [
  { a: 0, b: 4.3, focus: (t) => (t < 0.5 ? 6.48 : 6.5), layers: gancho, cam: [
    K0, K(0.95, [20, 0], 0.6, 0, "o"), K(2.75, [60, -10], 0.9, 1, "l"),
    K(3.3, head("ponzi-selo", -40), 3.9, 0, "o", 25), K(4.45, head("ponzi-selo", -40), 4.2, -1, "l", 20)] },

  // ---------- 2: o cupom no correio italiano; a moeda; o cupom sai voando ----------
  { a: 4.3, b: 7.75, focus: 8, layers: [BG("correio-it"),
      O("cupom.png", 150, -130, 8, 110, { mv: (t) => t < 7.42 ? { rot: -4 } : { dx: (t - 7.42) ** 2 * 7000, dy: -(t - 7.42) * 1100, rot: -4 + (t - 7.42) * 400 } }),
      O("moeda.png", 300, -100, 8, 45, { from: 6.72, mv: (t) => { const p = (t - 6.72) / 0.25; return { dy: p < 1 ? -700 * (1 - p * p) : -40 * Math.abs(Math.sin((p - 1) * 6)) * Math.exp(-(p - 1) * 3) }; } })],
    cam: [K(4.15, [150, -130], 6.9, 3), K(5.2, [150, -130], 6.6, 1, "l"), K(5.85, [260, -380], 0.4, 0, "o"), K(6.65, [270, -360], 0.7, 0, "l"),
      K(7.05, [230, -115], 5.0, 0, "o"), K(7.42, [235, -120], 5.2, 0, "l"), K(7.95, [700, -250], 5.6, 8, "i")] },

  // ---------- 3: o cupom atravessa o oceano ----------
  { a: 7.75, b: 8.45, fade: 0.2, focus: 6, layers: [BG("oceano"),
      O("cupom.png", 0, -200, 6, 110, { mv: (t) => ({ dx: (t - 8.1) * 2400, dy: Math.sin(t * 9) * 40, rot: (t - 7.75) * 500 }) })],
    cam: [K(7.6, [-100, -150], 2.5, 6), K(8.6, [100, -230], 3.0, -4, "l")] },

  // ---------- 4: correio americano: o cupom vira selos que valem mais ----------
  { a: 8.45, b: 10.55, focus: 8, layers: [BG("correio-us"),
      O("cupom.png", 0, -45, 8, 110, { to: 9.04, mv: (t) => { const p = outC((t - 8.45) / 0.22); return { dy: -600 * (1 - p), rot: -60 * (1 - p) - 4 }; } }),
      O("pilha-selos.png", 0, 40, 8, 200, { base: true, from: 9.04, mv: (t) => ({ s: t < 9.42 ? 0.4 + 0.6 * outC((t - 9.04) / 0.18) : 1 + 0.45 * outC((t - 9.42) / 0.35) }) })],
    cam: [K(8.3, [0, -60], 5.0, -3), K(8.75, [0, -70], 4.6, 0, "o"), K(9.5, [0, -110], 4.2, 0, "l"), K(10.0, [0, -130], 2.2, 0, "o"), K(10.7, [30, -160], 1.9, 0, "l")] },

  // ---------- 5: barbearia: todo mundo ri; o Ponzi no fundo, tranquilo ----------
  { a: 10.55, b: 15.35, focus: (t) => (t < 14.3 ? 6.8 : 6.8 + 2.6 * outC((t - 14.3) / 0.7)), layers: [BG("barbearia"),
      P("ponzi-selo", 560, 9.4, 640), P("clientes", 190, 7.2, 600), P("barbeiro", -170, 6.4, 760)],
    cam: [K(10.4, [0, 20], -0.3, 2), K(10.9, [-20, 0], 0.5, 0, "o"), K(11.6, [-40, -20], 0.8, 0, "l"),
      K(12.0, head("barbeiro", -170, 760), 3.6, -2, "o", 15), K(13.1, head("barbeiro", -170, 760), 3.9, -2, "l", 15),
      K(13.45, [120, 60], 3.7, 2, "o"), K(14.2, [110, 60], 4.0, 2, "l"),
      K(15.0, [420, -60], 2.0, 0), K(15.5, [450, -80], 2.2, 0, "l")] },

  // ---------- 6: os primeiros recebem: 50% em 45 dias ----------
  { a: 15.35, b: 19.55, focus: 6.5, layers: [BG("escritorio"),
      P("ponzi-bracos", 20, 8.6, 700), P("investidora", 200, 7.0, 680), P("investidor", -190, 6.3, 700),
      ...[0, 1, 2].map((i) => O("nota.png", -215 + i * 15, 40, 6.2, 70, { from: 17.6 + i * 0.12, mv: (t) => { const k = t - 17.6 - i * 0.12; return { dy: -k * 350 + k * k * 600, dx: [-1, 1, 1.7][i] * k * 800, rot: [-1, 1, 1.7][i] * k * 300 }; } }))],
    cam: [K(15.2, [0, 0], -0.2, -2), K(15.75, [0, -20], 0.6, 0, "o"), K(17.3, [20, -30], 1.0, 0, "l"),
      K(17.85, head("investidor", -190, 700), 3.6, 1, "o", 40), K(19.7, head("investidor", -190, 700), 4.0, 1, "l", 35)] },

  // ---------- 7: contaram aos amigos ----------
  { a: 19.55, b: 21.1, focus: 6.5, layers: [BG("rua"), P("fofoca", -330, 6.5, 700)],
    cam: [K(19.4, [-330, -60], 1.2, -2), K(19.9, head("fofoca", -330, 700), 2.4, 0, "o", 30), K(21.3, head("fofoca", -330, 700), 2.9, 0, "l", 25)] },

  // ---------- 8: e a cidade inteira (fila até a porta) ----------
  { a: 21.1, b: 23.1, focus: 7, layers: [BG("rua"),
      P("fila-b", 520, 9.9, 430), P("fila-a", -380, 9.7, 520), P("fila-b", 120, 9.4, 430), P("fila-a", 330, 8.5, 520), P("fila-b", 80, 7.4, 430), P("fila-a", -260, 6.2, 520)],
    cam: [K(20.95, [-260, 120], 3.4, 3), K(21.6, [-120, 60], 1.4, 0, "o"), K(23.25, [20, -10], -1.2, -1)] },

  // ---------- 9: um milhão por semana: chuva de notas ----------
  { a: 23.1, b: 26.55, focus: 6.5, layers: [BG("escritorio"), P("ponzi-dinheiro", 250, 6.5),
      ...Array.from({ length: 26 }, (_, i) => nota(i, 23.15, 250, 900))],
    cam: [K(22.95, [250, 0], 0.2, -2), K(23.5, [250, -40], 1.0, 0, "o"), K(24.0, [250, -50], 1.2, 0, "l"), K(24.35, [270, -90], 2.3, -2, "o"), K(25.2, [265, -95], 2.5, -1, "l"),
      K(25.8, head("ponzi-dinheiro", 250), 3.4, 0, "o", 30), K(26.7, head("ponzi-dinheiro", 250), 3.6, 0, "l", 30)] },

  // ---------- 10: a mansão ----------
  { a: 26.55, b: 27.85, focus: 6.4, layers: [BG("mansao"), P("ponzi-acena", -30, 6.4, 780)],
    cam: [K(26.4, [-30, -60], 3.2, 2), K(27.0, [0, -10], 0.3, 0, "o"), K(28.0, [10, -20], 0.0, 0, "l")] },

  // ---------- 11: o banco que o recusou ----------
  { a: 27.85, b: 30.6, focus: 6.7, layers: [BG("banco"), P("gerente", 230, 7.0), P("ponzi-certificado", -200, 6.4)],
    cam: [K(27.7, [0, -20], -0.2, -2), K(28.3, [0, -30], 0.5, 0, "o"), K(29.2, [10, -40], 0.8, 0, "l"),
      K(29.75, head("gerente", 230), 4.0, 2, "o", 20), K(30.75, head("gerente", 230), 4.3, 2, "l", 20)] },

  // ---------- 12: «Wait.» a câmera para ----------
  { a: 30.6, b: 33.0, fade: 0.1, focus: 6.4, tone: "saturate(.75)", layers: [BG("banco"), P("ponzi-congelado", 0, 6.4, HW, { life: 0.25 })],
    cam: [K(30.6, head("ponzi-congelado", 0), 3.4, 0, "l", 30), K(31.3, head("ponzi-congelado", 0), 3.4, 0, "l", 30),
      K(33.1, head("ponzi-congelado", 0), 4.1, 0, "io", 15)] },

  // ---------- 13: o jornal faz a conta ----------
  { a: 33.0, b: 37.0, focus: (t) => (t < 34.5 ? 4.2 : 4.2 + 3.6 * outC((t - 34.5) / 0.5)), layers: [BG("redacao"),
      T("160,000,000", -440, -540, 9.9, 92, 35.97, CHALK, 0.7),
      P("reporter", -60, 8.8, 700),
      O("jornal.png", 0, -60, 4.2, 330, { to: 35.0, mv: (t) => { const p = outC((t - 33.0) / 0.55); return { rot: (1 - p) * 720, s: 0.15 + 0.85 * p, o: t > 34.6 ? clamp(1 - (t - 34.6) / 0.35) : 1 }; } })],
    cam: [K(32.85, [0, -60], 1.6, 4), K(33.5, [0, -60], 2.2, 0, "o"), K(34.4, [0, -70], 2.5, 0, "l"),
      K(34.95, [-250, -220], 0.8, 0), K(37.1, [-300, -260], 1.3, 0, "l")] },

  // ---------- 14: 160 milhões contra 27 mil ----------
  { a: 37.0, b: 40.95, focus: (t) => (t < 38.2 ? 8 : 8 - 1.8 * outC((t - 38.2) / 0.5)), layers: [BG("praca", 12, 2700),
      P("montanha", -60, 8, 1500, { life: 0, shadow: false }),
      T("160,000,000", -60, -1010, 7.9, 120, 37.0, LABEL),
      ...[0, 1, 2].map((i) => O("cupom.png", 290 + i * 18, G - 18 - i * 6, 6.2, 38, { mv: () => ({ rot: [-12, 8, -3][i] }) })),
      T("27,000", 318, 380, 6.1, 34, 38.56, LABEL)],
    cam: [K(36.85, [-60, -1050], 1.0, 2), K(37.6, [-60, -400], 0.2, 0), K(38.0, [-40, -250], -0.6, 0, "l"),
      K(38.6, [300, 400], 4.6, 0, "o"), K(39.6, [305, 400], 4.8, 0, "l"), K(41.1, [250, 330], 3.6, 2)] },

  // ---------- 15: os auditores acham US$ 61 ----------
  { a: 40.95, b: 45.95, focus: 6.4, layers: [BG("auditoria"), P("auditor-livro", -210, 6.6), P("auditor-gaveta", 220, 6.2, 700),
      T("$61", 110, -150, 6.1, 90, 43.69, LABEL)],
    cam: [K(40.8, [-217, -60], 2.0, -2), K(41.35, head("auditor-livro", -210), 3.1, 0, "o", 30), K(43.2, head("auditor-livro", -210), 3.4, 0, "l", 25),
      K(43.6, [190, -60], 3.0, 2, "o"), K(45.0, [200, -70], 3.5, 2, "l"), K(46.1, [200, -75], 3.6, 2, "l")] },

  // ---------- 16: ele nunca precisou dos cupons ----------
  { a: 45.95, b: 48.2, focus: 6.5, layers: [BG("escritorio"), P("ponzi-selo", -260, 6.5, HW, { swap: [[46.97, "ponzi-joga.png"]] })],
    cam: [K(45.8, [-260, -40], 0.4, -2), K(46.3, [-260, -60], 1.2, 0, "o"), K(46.97, [-265, -80], 1.6, 0, "l"),
      K(47.3, [-300, -110], 2.8, -2, "o"), K(48.35, [-305, -115], 3.0, -2, "l")] },

  // ---------- 17: o dinheiro do novo paga o antigo ----------
  { a: 48.2, b: 50.6, focus: 6.3, layers: [BG("rua"), P("fila-b", 230, 6.3, 520),
      O("nota.png", 530, 150, 6.1, 80, { from: 48.5, mv: (t) => { const p = clamp((t - 48.6) / 1.3); return { dx: (-600 * p * F) / 6.1, dy: (-Math.sin(p * Math.PI) * 160 * F) / 6.1, rot: p * 360 }; } })],
    cam: [K(48.05, [400, 40], 1.4, 2), K(48.6, [380, 20], 2.0, 0, "o"), K(49.6, [80, 20], 2.2, 0), K(50.75, [60, 10], 2.4, 0, "l")] },

  // ---------- 18: o balde furado e a fila que acaba (câmera voa pela fila) ----------
  { a: 50.6, b: 57.45, focus: (t) => (t < 52.4 ? 6.5 : t < 54.6 ? 7 : 7 + 11.5 * outC((t - 54.6) / 1.8)), layers: [BG("praca", 25, 2800),
      P("balde-ultimo", 0, 18.5, 640), P("fila-a", 430, 14, 520, { flip: true }), P("fila-b", -380, 11.5, 430), P("fila-a", 420, 9, 520),
      P("balde-pessoa", 150, 6.6, 640), P("balde", -110, 6.5, 300, { life: 0 })],
    cam: [K(50.45, [-110, 250], 3.6, -3), K(51.0, [-110, 260], 3.9, 0, "o"), K(52.0, [-90, 270], 4.0, 0, "l"),
      K(52.7, [60, 120], 0.8, 0, "o"), K(54.1, [80, 100], 1.4, 0, "l"), K(55.6, [100, 160], 9.5, 0),
      K(56.4, [0, 200], 13.0, 0, "o"), K(57.6, [0, 190], 13.5, 0, "l")] },

  // ---------- 19: e acabou: a multidão na porta ----------
  { a: 57.45, b: 60.25, focus: 6.3, tone: "brightness(.78) saturate(.85) sepia(.15)", layers: [BG("rua"), P("multidao", 150, 7, 700), P("ponzi-nervoso", -300, 6.0, 700)],
    cam: [K(57.3, [150, -40], 1.6, 2), K(57.8, [150, -60], 2.2, 0, "o"), K(58.5, [140, -60], 2.4, 0, "l"),
      K(58.9, head("ponzi-nervoso", -300, 700), 3.0, -2, "o", 40), K(59.56, head("ponzi-nervoso", -300, 700), 3.2, -2, "l", 40),
      K(59.86, head("ponzi-nervoso", -300, 700), 3.2, -2, "l", 40), K(59.94, head("ponzi-nervoso", -300, 700), 3.55, 1, "l", 52), K(60.08, head("ponzi-nervoso", -300, 700), 3.3, -1, "o", 40),
      K(60.4, head("ponzi-nervoso", -300, 700), 3.4, 0, "l", 40)] },

  // ---------- 20: hoje: o celular ----------
  { a: 60.25, b: 64.55, fade: 0.3, focus: 7, layers: [
      { html: <div style={{ width: 3000, height: 4000, background: "radial-gradient(circle at 30% 25%, #6b4a2e 0, transparent 18%), radial-gradient(circle at 75% 60%, #5a3a26 0, transparent 22%), radial-gradient(circle at 40% 80%, #4a3020 0, transparent 20%), linear-gradient(#2a1a10, #140c08)" }} />, w: 3000, x: 0, y: 0, h: 4000, d: 20 },
      { html: <Phone />, w: 560, x: 0, y: (-20 * F) / 7, h: 1120, d: 7, sharp: true }],
    cam: [K(60.1, [0, -190], 5.2, 2), K(61.2, [0, 45], 1.5, 0, "o"), K(63.6, [0, 45], 1.9, 0, "l"), K(64.1, [0, -124], 3.4, 0, "o"), K(64.7, [0, -124], 3.6, 0, "l")] },

  // ---------- 21: a emenda: volta ao quadro 0 ----------
  { a: 64.55, b: 65, fade: 0.38, focus: 6.48, clock: () => 0, layers: gancho,
    cam: [K(64.36, SELO_W, 5.0, -3), [64.9334, K0[1], K0[2], K0[3], K0[4], "o"]] },
];
