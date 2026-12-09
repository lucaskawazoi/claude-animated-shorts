// Capítulo 1, 0,0–59,5 s: o gancho (a torre vendida duas vezes, Capone, «el Conde») e a torre que enferruja, até o Conde
// convidar os seis sucateiros ao hotel (ver my-hub videos/ecos-ricks-largo/PLANO.md). Tempos absolutos da voz (palavras.json).
// Coordenadas de mundo do kit: chão em y = G, profundidade d, cenário em d = 10; a câmera K(t, alvo, z, rotação, curva).
import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, F, G, HW, K, O, P, T, YELLOW, chuva, clamp, outC } from "./kit";
import MED from "./medidas.json";

// ---------- medidas e pontos do corpo ----------
const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null }>;
const asp = (s: string) => { const m = DIM[s]; if (!m) throw new Error("sem medida: " + s); return m.w / m.h; };
// centro da cabeça (fração da imagem), conferido nos recortes; vários rostos quando a imagem é um grupo
const HEADS: Record<string, [number, number][]> = {
  "conde-apresenta": [[0.5, 0.17]], "conde-calmo": [[0.49, 0.19]], "conde-chapeu": [[0.56, 0.2]], "conde-jornal": [[0.5, 0.18]],
  "conde-segredo": [[0.54, 0.19]], "conde-sorriso": [[0.55, 0.19]], "conde-documento": [[0.43, 0.18]],
  "c1-conde-gravata": [[0.48, 0.19]], "c1-conde-triunfo": [[0.5, 0.18]], "c1-poisson-recibo": [[0.5, 0.16]],
  "c1-capone-serio": [[0.507, 0.216]], "c1-rival": [[0.52, 0.13]], "c1-capone-aperto": [[0.257, 0.237], [0.741, 0.238]],
  "c1-damas": [[0.31, 0.25], [0.69, 0.24]], "c1-passantes": [[0.161, 0.221], [0.465, 0.236], [0.8, 0.269]],
  "c1-visitantes": [[0.148, 0.276], [0.428, 0.296], [0.839, 0.293]], "c1-comerciantes": [[0.54, 0.27]],
  "c1-operarios": [[0.291, 0.27], [0.673, 0.242]],
};
// ponto (fx, fy da imagem) de quem está de pé em xw com os pés em yF
const pt = (src: string, xw: number, fx: number, fy: number, hw = HW, yF = G, flip = false): [number, number] => {
  const w = hw * asp(src);
  return [xw - w / 2 + (flip ? 1 - fx : fx) * w, yF - hw + fy * hw];
};
const hd = (src: string, xw: number, hw = HW, yF = G, flip = false, i = 0): [number, number] => {
  const [fx, fy] = HEADS[src][i];
  return pt(src, xw, fx, fy, hw, yF, flip);
};
// pessoa com os pés num chão próprio do plano (em cima de uma pilha, dentro do espelho)
const Pg = (src: string, xw: number, yF: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({ ...P(src, xw, d, hw, extra), y: (yF * F) / d });
// camada HTML com tamanho em mundo; render recebe o tamanho autoral em px
const H = (render: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => {
  const w = (ww * F) / d, h = (hw * F) / d;
  return { html: render(w, h), w, h, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra };
};
const useNow = () => useCurrentFrame() / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// a fonte da legenda some quando não há palavra; cada plano carrega a sua
const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 30, sharp: true };

// ---------- peças em HTML ----------
// carimbo vermelho que bate: entra grande e assenta
const Stamp: React.FC<{ txt: string; from: number; rot?: number; w: number; h: number }> = ({ txt, from, rot = -9, w, h }) => {
  const NOW = useNow();
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12));
  const fs = h * 0.55;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: "#c81e1e", border: `${fs * 0.1}px solid #c81e1e`, borderRadius: fs * 0.16,
        padding: `${fs * 0.04}px ${fs * 0.22}px 0`, transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), mixBlendMode: "multiply",
        background: "rgba(255,240,240,.18)", whiteSpace: "nowrap", letterSpacing: fs * 0.03 }}>{txt}</div>
    </div>
  );
};
const STAMPL = (txt: string, xw: number, yw: number, d: number, ww: number, from: number, rot = -9, extra: Partial<Layer> = {}) =>
  H((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} />, xw, yw, d, ww, ww * 0.34, { from, ...extra });

// crachá de nome cuja letra some debaixo de um rabisco (ninguém sabe o nome dele); txt = null → só garranchos
const Cracha: React.FC<{ txt: string | null; from: number; risca: number; rot: number; w: number; h: number }> = ({ txt, from, risca, rot, w, h }) => {
  const NOW = useNow();
  const p = outC((NOW - from) / 0.18), q = clamp((NOW - risca) / 0.35);
  const garrancho = "M6 30 C14 8 20 44 28 24 S40 6 46 28 S58 46 64 22 S78 8 84 30 S96 44 104 20 S118 10 124 30 S136 42 144 24 S156 12 164 28 S176 40 184 22 S196 14 200 28";
  const rabisco = "M2 18 L198 30 L6 40 L196 14 L10 28 L194 44 L4 12 L198 36";
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: p, transform: `scale(${0.6 + 0.4 * p}) rotate(${rot}deg)` }}>
      <div style={{ width: w * 0.94, height: h * 0.9, background: "linear-gradient(#f4ead3, #e6d6b4)", borderRadius: h * 0.08, border: `${h * 0.03}px solid #8a6a3e`,
        boxShadow: "0 10px 24px rgba(0,0,0,.55)", position: "relative", overflow: "hidden" }}>
        <div style={{ height: h * 0.22, background: "#8f2a1e" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.27, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: h * 0.3, color: "#26324a", whiteSpace: "nowrap" }}>
          {txt ?? <svg viewBox="0 0 206 52" style={{ width: "86%", height: "70%" }}><path d={garrancho} fill="none" stroke="#26324a" strokeWidth={4} strokeLinecap="round" /></svg>}
        </div>
        <svg viewBox="0 0 200 52" preserveAspectRatio="none" style={{ position: "absolute", left: "4%", width: "92%", top: h * 0.3, height: h * 0.55 }}>
          <path d={txt ? "M4 28 L196 22" : rabisco} fill="none" stroke={txt ? "#d42020" : "#111"} strokeWidth={txt ? 7 : 9} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
        </svg>
      </div>
    </div>
  );
};
// balão de fala com rabinho
const Balao: React.FC<{ txt: string; from: number; w: number; h: number; tail?: number }> = ({ txt, from, w, h, tail = 0.3 }) => {
  const NOW = useNow();
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.14) + 0.08 * Math.sin(clamp((NOW - from) / 0.3) * Math.PI);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.78, background: "#fffdf6", border: `${h * 0.05}px solid #1d140e`,
        borderRadius: h * 0.39, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.4, color: "#22170f", whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ position: "absolute", left: w * tail, top: h * 0.72, width: 0, height: 0, borderLeft: `${h * 0.1}px solid transparent`,
        borderRight: `${h * 0.1}px solid transparent`, borderTop: `${h * 0.24}px solid #1d140e` }} />
    </div>
  );
};
// etiqueta de papelão pendurada num barbante (o pivô do balanço fica no meio da caixa = ponta de cima do barbante)
const Etiqueta: React.FC<{ txt: string; w: number; h: number }> = ({ txt, w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w / 2 - 3, top: h / 2, width: 6, height: h * 0.16, background: "#2c2017" }} />
    <div style={{ position: "absolute", left: w * 0.04, top: h * 0.64, width: w * 0.92, height: h * 0.34, background: "linear-gradient(#d7b98a, #c4a06c)",
      border: `${h * 0.012}px solid #5a4024`, borderRadius: h * 0.03, clipPath: "polygon(8% 0, 92% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: Math.min(h * 0.15, w * 0.14), color: "#5b1a10", letterSpacing: h * 0.01 }}>{txt}</div>
    <div style={{ position: "absolute", left: w / 2 - h * 0.025, top: h * 0.65, width: h * 0.05, height: h * 0.05, borderRadius: "50%", background: "#2c2017" }} />
  </div>
);
const Fundo: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => <div style={{ width: w, height: h, background: bg }} />;
const Anel: React.FC<{ from: number; w: number; h: number }> = ({ from, w, h }) => {
  const NOW = useNow();
  const p = clamp((NOW - from) / 0.3);
  return <div style={{ width: w, height: h, borderRadius: "50%", border: `${h * 0.07}px solid #e3262b`, boxSizing: "border-box",
    clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: "rotate(-12deg)", filter: "drop-shadow(0 0 4px rgba(0,0,0,.5))" }} />;
};
const GOLD: React.CSSProperties = { color: "#f5cf6e", WebkitTextStroke: "4px #5a3608", paintOrder: "stroke fill", letterSpacing: 8,
  textShadow: "0 0 22px rgba(255,196,80,.85), 0 5px 0 #5a3608" };
const SIGN: React.CSSProperties = { color: "#f6e6c2", background: "#3a2313", border: "7px solid #c9a24a", borderRadius: 12, padding: "0 28px",
  letterSpacing: 4, boxShadow: "0 8px 18px rgba(0,0,0,.45)", display: "inline-block" };
const PLACA: React.CSSProperties = { fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, color: "#3b2a0e", letterSpacing: 3,
  textShadow: "0 1px 0 rgba(255,236,190,.7), 0 -1px 0 rgba(60,35,5,.5)" };

// flocos de ferrugem caindo
const floco = (i: number, a: number, x0: number, spread: number, y0 = -500, d0 = 6.9, dr = 2.6): Layer => {
  const d = d0 + r01(i, 1) * dr, start = a + i * 0.05, xw = x0 + (r01(i, 2) - 0.5) * spread, v = 200 + r01(i, 3) * 180, sz = 7 + r01(i, 5) * 10;
  return H((w, h) => <Fundo w={w} h={h} bg={r01(i, 6) > 0.5 ? "#8f4316" : "#b8622a"} />, xw, y0, d, sz, sz * 0.7, {
    from: start, to: start + 5, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: (Math.sin((t - start) * 2.2 + i) * 40 * F) / d, rot: (t - start) * 200 * (r01(i, 4) > 0.5 ? 1 : -1) }),
  });
};
// moedas caindo (o kit já faz a chuva; aqui só o tamanho)
const moedas = (n: number, a: number, x0: number, spread: number, size = 55) => Array.from({ length: n }, (_, i) => chuva("c1-moeda", i, a, x0, spread, size));

// ---------- 1: a torre vendida (quadro zero já andando pela torre; carimbo no «vendió»; recua até o Conde) ----------
const CAFE18 = BG("cen-cafe-paris", 10, 1800); // torre em x = 648, ponta em y = -900
const s1: Shot = { a: 0, b: 1.72, focus: (t) => (t < 0.95 ? 9.8 : 9.8 - 3.8 * outC((t - 0.95) / 0.4)), layers: [FONT, CAFE18,
    STAMPL("VENDIDA", 648, -350, 9.6, 560, 0.46, -8),
    P("conde-chapeu", 210, 6.0)],
  cam: [K(-0.15, [655, -500], 3.9, -2), K(0.46, [645, -420], 3.5, 0, "l"), K(0.53, [640, -414], 3.62, 1.2, "o"), K(0.64, [642, -418], 3.55, -0.6, "o"),
    K(0.89, [636, -400], 3.4, 0, "l"), K(1.4, [430, -90], 0.9, 0, "o"), K(1.95, [415, -85], 1.15, 0, "l")] };

// ---------- 2: o comprador (Poisson com o recibo carimbado; recuo rápido; «ganga» no rosto) ----------
const PO = "c1-poisson-recibo";
const papel = pt(PO, 0, 0.5, 0.407, 540);
const s2: Shot = { a: 1.72, b: 3.84, focus: (t) => (t < 2.3 ? 7.4 : 7.5), layers: [FONT, BG("cen-casa-poisson"),
    P(PO, 0, 7.5, 540, { life: 0.35 }),
    STAMPL("VENDIDA", papel[0], papel[1], 7.45, 150, 1.92, -10),
    ...moedas(12, 3.22, 0, 700)],
  cam: [K(1.55, [papel[0], papel[1]], 4.6, -3), K(1.92, [papel[0], papel[1] - 5], 4.8, 0, "l"), K(2.0, [papel[0], papel[1]], 4.55, 0, "o"),
    K(2.6, [0, -90], 1.7, 0, "o"), K(3.15, [10, -95], 2.0, 0, "l"), K(3.5, hd(PO, 0, 540), 3.2, 0, "o", 30), K(3.98, hd(PO, 0, 540), 3.45, 1, "l", 30)] };

// ---------- 3: e voltou para vender de novo (dois recibos caem; o segundo carimbo no «otra»; o Conde pisca) ----------
const recibo = (xw: number, yw: number, rot: number, cai: number): Layer =>
  O("c1-recibo", xw, yw, 6.8, 300, { from: cai - 0.05, mv: (t) => { const p = outC((t - cai) / 0.3); return { dy: (-900 * (1 - p) * F) / 6.8, rot: rot + (1 - p) * 40 * Math.sign(rot) }; } });
const s3: Shot = { a: 3.84, b: 6.32, focus: 6.9, layers: [FONT, BG("cen-cafe-paris"),
    P("conde-calmo", 330, 7.2, HW, { swap: [[5.55, "conde-sorriso.png"]] }),
    recibo(-260, -110, -7, 3.6), STAMPL("VENDIDA", -260, -95, 6.75, 190, 3.6, -16),
    recibo(-70, -90, 6, 5.06), STAMPL("VENDIDA", -70, -75, 6.75, 190, 5.55, -2)],
  cam: [K(3.7, [-200, -100], 2.6, -3), K(4.3, [-220, -100], 2.9, 0, "o"), K(5.0, [-170, -95], 3.0, 1, "l"),
    K(5.5, [60, -110], 1.9, 2, "o"), K(6.55, [82, -115], 2.25, 3, "l")] };

// ---------- 4: anos depois, dinheiro do Capone (Capone sério estende o maço; o Conde de mão aberta) ----------
const CS = "c1-capone-serio";
const s4: Shot = { a: 6.32, b: 8.85, focus: (t) => (t < 7.4 ? 7.5 : 7.6), tone: "brightness(.96) contrast(1.05)", layers: [FONT, BG("cen-capone-escritorio"),
    P("conde-apresenta", -70, 7.4, HW, { flip: true }), P(CS, 185, 7.6, 540)],
  cam: [K(6.15, [40, -40], 0.8, -2), K(6.7, [50, -60], 1.4, 0, "o"), K(7.45, [55, -60], 1.7, 0, "l"),
    K(7.85, [70, 0], 3.7, 0, "o"), K(8.15, [75, 0], 3.8, 0, "l"), K(8.5, hd(CS, 185, 540), 3.9, 0, "o", 25), K(9.0, hd(CS, 185, 540), 4.1, -1, "l", 25)] };

// ---------- 5: e o Capone agradeceu (aperto de mão; empurrão no rosto do Capone no «gracias») ----------
const CA = "c1-capone-aperto";
const s5: Shot = { a: 8.85, b: 10.43, focus: 7.2, layers: [FONT, { ...BG("cen-capone-escritorio", 10, 1500), flip: true },
    P(CA, 0, 7.2, 560, { life: 0.6 })],
  cam: [K(8.7, [-40, -60], 1.4, 3), K(9.2, [-20, -70], 1.9, 0, "o"), K(9.75, [0, -80], 2.1, 0, "l"),
    K(10.05, hd(CA, 0, 560, G, false, 1), 4.3, 0, "o", 15), K(10.6, hd(CA, 0, 560, G, false, 1), 4.5, -1, "l", 15)] };

// ---------- 6: «el Conde» (de frente no bar do hotel; letras douradas na parede) ----------
const CC = "conde-calmo";
const s6: Shot = { a: 10.43, b: 12.35, focus: 6.0, layers: [FONT, BG("cen-crillon-salao"),
    T("EL CONDE", 175, -175, 9.6, 92, 11.45, GOLD, 0.32),
    P(CC, -200, 6.0, HW, { life: 0.7 })],
  cam: [K(10.28, [-130, -95], 1.6, 2), K(10.9, [-110, -115], 2.6, 0, "o"), K(11.4, [-95, -120], 3.15, 0, "io"),
    K(11.95, [-90, -122], 3.35, -1, "o"), K(12.5, [-88, -124], 3.5, -1, "l")] };

// ---------- 7: o melhor vendedor (no alto da pilha de coisas vendidas, Paris lá embaixo; recuo que revela) ----------
const G7 = 470, TOPO = G7 - 480 + 0.06 * 480, TRI = "c1-conde-triunfo";
const s7: Shot = { a: 12.35, b: 14.86, focus: 7.64, layers: [FONT, BG("cen-torre-ferrugem", 10, 1600),
    Pg("c1-pilha", 140, G7, 7.6, 480, { life: 0 }),
    Pg(TRI, 135, TOPO + 6, 7.64, 380)],
  cam: [K(12.2, hd(TRI, 135, 380, TOPO + 6), 4.0, -2), K(12.6, hd(TRI, 135, 380, TOPO + 6), 4.2, 0, "l"),
    K(13.25, [130, -60], 0.4, 0, "o"), K(13.75, [128, -70], 0.6, 0, "l"), K(14.25, [130, -220], 2.4, 2, "o"), K(15.0, [132, -225], 2.6, 2, "l")] };

// ---------- 8: ninguém sabe o nome dele (nomes riscados em volta; o «?» gigante; recua para o escuro) ----------
const SEG = "conde-segredo";
const s8: Shot = { a: 14.86, b: 18.19, focus: 7.4, layers: [FONT, BG("cen-cafe-paris", 14, 1500),
    H((w, h) => <Fundo w={w} h={h} bg="radial-gradient(ellipse at 50% 45%, rgba(20,10,4,.35) 0, rgba(12,6,3,.7) 45%, rgba(5,2,1,.88) 80%)" />, 0, -100, 12, 9000, 6000),
    T("?", 300, -150, 9.0, 560, 16.45, YELLOW),
    P(SEG, 0, 7.4),
    H((w, h) => <Cracha txt={null} from={15.66} risca={15.85} rot={-8} w={w} h={h} />, -330, -300, 9.0, 300, 130, { from: 15.66 }),
    H((w, h) => <Cracha txt="Robert Duval" from={15.95} risca={16.25} rot={6} w={w} h={h} />, 250, -430, 9.0, 330, 130, { from: 15.95 }),
    H((w, h) => <Cracha txt={null} from={16.23} risca={16.4} rot={4} w={w} h={h} />, -310, -60, 9.0, 280, 125, { from: 16.23 }),
    H((w, h) => <Fundo w={w} h={h} bg="#000" />, 0, 0, 5.5, 9000, 6000, { mv: (t) => ({ o: 0.7 * clamp((t - 17.2) / 1.0) }) })],
  cam: [K(14.7, hd(SEG, 0), 4.2, 0), K(15.5, hd(SEG, 0), 4.0, 0, "l"), K(16.2, [10, -160], 2.4, 0, "o"),
    K(16.9, [30, -160], 2.1, 2, "o"), K(18.4, [30, -140], 0.6, 2, "io")] };

// ---------- 9: Paris, 1925 (voo baixando dos telhados até o café; letreiro sob o toldo) ----------
const s9: Shot = { a: 18.19, b: 20.66, focus: 9.6, layers: [FONT, BG("cen-cafe-paris", 10, 1600),
    T("PARÍS · 1925", -470, -390, 9.9, 66, 18.19, SIGN, 0.8),
    P("conde-jornal", 470, 9.5, 500, { life: 0.5 })],
  cam: [K(18.05, [-150, -520], 4.2, 4), K(19.05, [-40, -200], 1.3, 0, "o"), K(20.8, [-60, -120], 0.5, -1, "l")] };

// ---------- 10: o Conde lê o jornal (rosto, depois a câmera entra no jornal) ----------
const JO = "conde-jornal";
const s10: Shot = { a: 20.66, b: 22.93, focus: (t) => (t < 21.2 ? 7.2 : 7.1), layers: [FONT, BG("cen-cafe-paris"),
    P("c1-damas", -380, 9.2, 480, { life: 0.5 }),
    P(JO, 250, 7.2)],
  cam: [K(20.5, [160, -60], 1.0, 2), K(21.0, hd(JO, 250), 2.7, 0, "o", 10), K(21.4, hd(JO, 250), 2.9, 0, "l", 15),
    K(22.0, [250, -10], 4.6, 0, "o"), K(23.1, [250, -5], 5.9, 0, "i")] };

// ---------- 11: a torre está enferrujando (câmera rente às vigas; flocos de ferrugem) ----------
const s11: Shot = { a: 22.93, b: 24.93, focus: 10, tone: "contrast(1.06) saturate(1.1)", layers: [FONT, BG("cen-torre-ferrugem", 10, 1800),
    ...Array.from({ length: 30 }, (_, i) => floco(i, 22.95, -880, 320, -300))],
  cam: [K(22.78, [-830, -330], 5.0, -4), K(23.8, [-860, -20], 5.2, -2, "l"), K(24.2, [-900, 40], 6.2, 0, "o"), K(25.1, [-905, 55], 6.4, 0, "l")] };

// ---------- 12: pintá-la custa uma fortuna (pintores pendurados; o balde cai; moedas pingando) ----------
const balanco = (k: number) => (t: number) => ({ rot: 2.5 * Math.sin(t * 1.4 + k), dx: 8 * Math.sin(t * 1.4 + k) });
const s12: Shot = { a: 24.93, b: 26.79, focus: (t) => (t < 25.7 ? 7 : 8), layers: [FONT, BG("cen-torre-ferrugem"),
    O("c1-pintor", 330, -210, 8.8, 620, { flip: true, life: 0.6, mv: balanco(1) }),
    O("c1-pintor", -260, -150, 7.0, 760, { life: 0.6, mv: balanco(0) }),
    O("c1-balde", -170, 90, 6.9, 70, { from: 25.42, mv: (t) => { const k = t - 25.42; return { dy: (k * k * 2400 * F) / 6.9, rot: k * 260 }; } }),
    ...moedas(16, 25.87, 40, 900, 50)],
  cam: [K(24.78, [-270, -190], 2.7, 3), K(25.3, [-250, -200], 3.0, 0, "o"), K(25.55, [-235, -170], 3.1, 0, "l"),
    K(25.95, [20, -110], 0.9, 0, "o"), K(26.95, [30, -110], 1.2, -1, "l")] };

// ---------- 13: dizem que vão desmontá-la (em sépia, imaginado: operários levam vigas; vigas despencam da torre) ----------
const OP = "c1-operarios", opX = (t: number) => -430 + (t - 26.6) * 195;
const viga = (i: number, at: number, xw: number, yEnd: number, rot: number): Layer =>
  O("c1-viga", xw, yEnd, 9.0, 120, { from: at - 0.45, mv: (t) => { const p = clamp((t - (at - 0.45)) / 0.45);
    const bounce = t > at ? -40 * Math.abs(Math.sin((t - at) * 9)) * Math.exp(-(t - at) * 6) : 0;
    return { dy: ((-900 * (1 - p * p) + bounce) * F) / 9.0, rot: rot + (1 - p) * 30 * (i % 2 ? 1 : -1) }; } });
const s13: Shot = { a: 26.79, b: 29.88, focus: (t) => (t < 28.1 ? 7.6 : 9), tone: "sepia(.75) saturate(.85) brightness(.95) contrast(1.05)", layers: [FONT,
    { ...BG("cen-cafe-paris", 10, 1600), flip: true },
    viga(0, 28.72, -520, 120, -6), viga(1, 28.9, -360, 135, 9), viga(2, 29.1, -650, 145, -14),
    P(OP, 0, 7.6, 470, { mv: (t) => ({ dx: ((opX(t) * F) / 7.6), dy: -Math.abs(Math.sin(t * 9)) * 8 }) })],
  cam: [K(26.65, [opX(26.65) + 30, -40], 2.4, -2), K(27.2, [opX(27.2) + 40, -50], 2.6, 0, "o"), K(28.1, [opX(28.1) + 60, -60], 2.7, 0, "l"),
    K(28.6, [-300, -150], 0.8, 0, "o"), K(28.8, [-300, -146], 0.86, 1.5, "o"), K(28.95, [-300, -150], 0.8, -1, "o"), K(30.05, [-310, -145], 1.1, 0, "l")] };

// ---------- 14: a torre era de uma feira de 1889 (visitantes apontando; panorâmica até a torre; «1889») ----------
const VI = "c1-visitantes";
const s14: Shot = { a: 29.88, b: 33.94, focus: (t) => (t < 31.3 ? 7.6 : 9.8), tone: "sepia(.25)", layers: [FONT, BG("cen-feira-1889", 10, 1600),
    T("1889", 200, -470, 9.8, 160, 32.05, YELLOW),
    P(VI, -560, 7.6, 480)],
  cam: [K(29.7, [-455, -20], 2.3, -2), K(30.3, [-450, -25], 2.6, 0, "o"), K(31.25, [-420, -30], 2.7, 0, "l"),
    K(31.8, [410, -345], 1.8, 0, "o"), K(32.4, [410, -348], 1.95, 0, "l"), K(34.1, [412, -340], 2.2, 1, "l")] };

// ---------- 15: nunca foi pensada para ficar (etiqueta «TEMPORAL» cai e balança presa na torre) ----------
const s15: Shot = { a: 33.94, b: 35.72, focus: 9.6, tone: "sepia(.25)", layers: [FONT, BG("cen-feira-1889"),
    H((w, h) => <Etiqueta txt="TEMPORAL" w={w} h={h} />, 420, -330, 9.6, 440, 560, { from: 34.1,
      mv: (t) => { const k = t - 34.1, p = outC(k / 0.3); return { dy: (-500 * (1 - p) * F) / 9.6, rot: 14 * Math.sin(k * 3.4) * Math.exp(-k * 0.7) }; } })],
  cam: [K(33.8, [420, -380], 3.0, 4), K(34.45, [420, -230], 3.7, 0, "o"), K(35.0, [420, -215], 4.0, -2, "l"), K(35.86, [425, -205], 4.25, -2, "l")] };

// ---------- 16: qualquer um veria um problema (passantes apontam para a ferrugem, balançando a cabeça) ----------
const PA = "c1-passantes";
const s16: Shot = { a: 35.72, b: 37.04, focus: 7.4, layers: [FONT, BG("cen-cafe-paris"), P(PA, -150, 7.4, 500, { life: 1.4 })],
  cam: [K(35.58, [-170, -50], 2.5, -2), K(36.1, [-160, -60], 2.7, 0, "o"), K(37.2, [60, -240], 1.6, 3, "o")] };

// ---------- 17: ele viu 7.000 toneladas de ferro (do rosto do Conde para a torre, que vira sucata) ----------
const CAFE16 = BG("cen-cafe-paris", 10, 1800);
const s17: Shot = { a: 37.04, b: 39.22, focus: (t) => (t < 37.32 ? 6.2 : 9.9), layers: [FONT, CAFE16,
    H((w, h) => <Fundo w={w} h={h} bg="radial-gradient(ellipse, rgba(255,214,120,.75) 0, rgba(255,190,90,.25) 40%, rgba(255,190,90,0) 70%)" />, 648, -470, 9.95, 900, 1100,
      { from: 37.38, mv: (t) => ({ o: clamp((t - 37.38) / 0.3) }) }),
    O("torre-sucata", 648, -450, 9.9, 800, { from: 37.38, mv: (t) => ({ o: clamp((t - 37.38) / 0.22), s: 0.94 + 0.06 * outC((t - 37.38) / 0.4) }) }),
    T("7.000", 110, -640, 9.8, 160, 37.66, YELLOW), T("TONELADAS", 110, -500, 9.8, 80, 37.89, YELLOW),
    ...moedas(10, 37.75, 420, 900, 50),
    P("conde-calmo", -200, 6.2)],
  cam: [K(36.9, hd("conde-calmo", -200), 3.4, 0), K(37.22, hd("conde-calmo", -200), 3.6, 0, "l"),
    K(37.6, [440, -460], 1.9, 0, "o"), K(39.4, [455, -470], 2.25, 0, "l")] };

// ---------- 18: elegante, cinco idiomas (ajeita a gravata diante do espelho; balões em cinco línguas) ----------
const GR = "c1-conde-gravata", gx = -440;
const s18: Shot = { a: 39.22, b: 41.72, focus: 7.5, layers: [FONT, BG("c1-cen-quarto", 10, 1600),
    Pg(GR, -744, 205, 9.95, 470, { flip: true, life: 0.8, shadow: false, mv: () => ({ o: 0.55 }), swap: [[40.54, "conde-apresenta.png"]] }),
    P(GR, gx, 7.5, HW, { swap: [[40.54, "conde-apresenta.png"]] }),
    ...([["Bonjour", -720, -250, 40.91, 0.72], ["Hello", -160, -280, 41.03, 0.25], ["Guten Tag", -680, -80, 41.15, 0.75], ["Ciao", -150, -100, 41.27, 0.2], ["Szia", -450, -345, 41.39, 0.5]] as [string, number, number, number, number][])
      .map(([txt, x, y, at, tail]) => H((w, h) => <Balao txt={txt} from={at} w={w} h={h} tail={tail} />, x, y, 7.3, 64 + txt.length * 24, 90, { from: at }))],
  cam: [K(39.08, [gx + 60, -60], 2.2, 2), K(39.7, hd(GR, gx), 3.5, 0, "o", 50), K(40.45, hd(GR, gx), 3.8, 0, "l", 50),
    K(41.0, [gx, -170], 2.7, 0, "o"), K(41.95, [gx - 10, -175], 2.95, -1, "l")] };

// ---------- 19: a cicatriz (empurrão até a bochecha; anel vermelho em volta) ----------
const CM = "conde-calmo", cx19 = -440;
const cicatriz = pt(CM, cx19, 0.716, 0.207);
const s19: Shot = { a: 41.72, b: 43.76, focus: 7.4, layers: [FONT, BG("c1-cen-quarto", 10, 1600),
    P(CM, cx19, 7.4, HW, { life: 0.5 }),
    H((w, h) => <Anel from={42.3} w={w} h={h} />, cicatriz[0], cicatriz[1], 7.35, 30, 26, { from: 42.3 })],
  cam: [K(41.58, hd(CM, cx19), 3.3, 2), K(42.2, hd(CM, cx19), 3.6, 0, "l"), K(42.55, cicatriz, 5.75, 0, "o"), K(43.9, cicatriz, 6.0, 1, "l")] };

// ---------- 20: presente de um rival de amores (clarão sépia; o rival de bigode furioso; Paris atrás) ----------
const RI = "c1-rival";
const s20: Shot = { a: 43.76, b: 45.83, focus: 7.2, tone: "sepia(.85) contrast(1.1) brightness(.92)", fade: 0.12, layers: [FONT, BG("cen-cafe-paris"),
    P(RI, -150, 7.2, 540, { life: 1.4 }),
    H((w, h) => <Fundo w={w} h={h} bg="#fff6e0" />, 0, 0, 5, 9000, 6000, { mv: (t) => ({ o: 0.95 * (1 - clamp((t - 43.7) / 0.3)) }) })],
  cam: [K(43.6, [-150, -90], 2.0, -3), K(44.1, hd(RI, -150, 540), 3.0, 0, "o", 25), K(44.45, hd(RI, -150, 540), 4.0, 2, "o", 20),
    K(44.56, hd(RI, -150, 540), 4.0, -2, "l", 20), K(44.68, hd(RI, -150, 540), 4.05, 0, "l", 20), K(45.35, [90, -180], 1.0, 0, "o"), K(46.0, [110, -190], 1.25, 0, "l")] };

// ---------- 21: e era encantador (ele tira o chapéu; as duas senhoras suspiram) ----------
const coracao = (i: number, x0: number, y0: number, at: number): Layer => {
  const st = at + i * 0.1;
  return T("♥", x0 + (r01(i, 1) - 0.5) * 160, y0, 7.6, 46 + r01(i, 2) * 30, st, { color: "#ff6f91", WebkitTextStroke: "3px #7a1d33", paintOrder: "stroke fill" }, 0, st + 1.4);
};
const s21: Shot = { a: 45.83, b: 46.86, focus: 7.5, layers: [FONT, BG("cen-cafe-paris"),
    P("c1-damas", 200, 7.8, 480, { life: 1 }), P("conde-chapeu", -280, 7.4),
    ...Array.from({ length: 6 }, (_, i) => ({ ...coracao(i, 200, -230, 46.05), mv: (t: number) => ({ dy: (-(t - 46.05 - i * 0.1) * 160 * F) / 7.6, o: 1 - clamp((t - 46.6 - i * 0.1) / 0.6) }) }))],
  cam: [K(45.68, hd("conde-chapeu", -280), 3.0, -2, undefined, 20), K(46.05, [-160, -120], 2.0, 0, "o"), K(47.0, [-40, -130], 2.2, 1, "l")] };

// ---------- 22: papel timbrado com selo oficial (a prensa cospe as folhas; o carimbo bate no «sello») ----------
const folha = (k: number, xw: number, yw: number, rot: number, at: number): Layer =>
  O("c1-timbre", xw, yw, 7.0, 520, { from: at, mv: (t) => { const p = outC((t - at) / 0.42); return { dx: ((-560 - xw) * (1 - p) * F) / 7.0, dy: ((-120 - yw) * (1 - p) * F) / 7.0,
    rot: rot - (1 - p) * 25, s: 0.35 + 0.65 * p }; } });
const TOP: [number, number] = [210, -20]; // a folha de cima: 520 de altura, 370 de largura
const tpt = (fx: number, fy: number): [number, number] => [TOP[0] + (fx - 0.5) * 520 * asp("c1-timbre"), TOP[1] + (fy - 0.5) * 520];
const linha = tpt(0.5, 0.346), marca = tpt(0.5, 0.63);
const s22: Shot = { a: 46.86, b: 51.14, focus: (t) => (t < 47.9 ? 9 : 7.0), layers: [FONT, BG("cen-grafica"),
    folha(0, 30, 15, -11, 47.98), folha(1, 105, 0, 7, 48.12), folha(2, 160, -12, -4, 48.26), folha(3, TOP[0], TOP[1], 0, 48.4),
    STAMPL("OFICIAL", marca[0], marca[1], 6.98, 230, 49.95, -12),
    O("c1-carimbo", marca[0], marca[1] - 110, 6.9, 230, { from: 49.2, to: 50.6, mv: (t) => {
      const down = outC((t - 49.25) / 0.38), up = clamp((t - 49.98) / 0.35);
      return { dy: ((-700 * (1 - down) - 600 * up * up) * F) / 6.9 }; } })],
  cam: [K(46.7, [-480, -150], 1.4, -3), K(47.3, [-450, -140], 1.9, 0, "o"), K(47.95, [-430, -140], 2.1, 0, "l"),
    K(48.7, [140, -40], 2.0, 0, "o"), K(49.25, [linha[0], linha[1] + 30], 4.4, 0, "o"), K(49.55, [marca[0], marca[1] - 40], 3.4, 0, "o"),
    K(49.9, [marca[0], marca[1] - 20], 3.5, 0, "l"), K(50.25, marca, 4.4, -2, "o"), K(51.3, marca, 4.7, -2, "l")] };

// ---------- 23: subdiretor do Ministério de Correios e Telégrafos (o Conde com o documento; a placa atrás) ----------
const DO = "conde-documento";
const s23: Shot = { a: 51.14, b: 54.82, focus: (t) => (t < 52.5 ? 7.6 : t < 53.9 ? 9.9 : 7.8), layers: [FONT, BG("c1-cen-ministerio"),
    T("MINISTÈRE DES POSTES", 0, -545, 9.9, 36, 52.72, PLACA, 0.45), T("ET TÉLÉGRAPHES", 0, -500, 9.9, 36, 53.2, PLACA, 0.4),
    P(DO, 0, 7.6)],
  cam: [K(51.0, [0, -40], 0.9, 2), K(51.6, hd(DO, 0), 2.9, 0, "o", 20), K(52.0, hd(DO, 0), 3.1, 0, "l", 20),
    K(52.4, pt(DO, 0, 0.78, 0.25), 3.6, 0, "o"), K(53.0, [0, -345], 3.5, 0, "o"), K(53.8, [0, -335], 3.7, 0, "l"),
    K(54.55, [0, -120], 0.6, 0, "o"), K(55.0, [0, -118], 0.7, 0, "l")] };

// ---------- 24: seis sucateiros a um dos hotéis mais finos de Paris (o grupo chega; recuo revela a fachada) ----------
const CO = "c1-comerciantes", coX = (t: number) => -300 + (t - 54.6) * 75, coD = 8.8, coH = 440;
const bob = (t: number) => -Math.abs(Math.sin(t * 8)) * 6;
const s24: Shot = { a: 54.82, b: 59.5, focus: (t) => (t < 57.1 ? coD : coD + 0.8 * outC((t - 57.1) / 0.8)), layers: [FONT, BG("cen-crillon-fachada", 10, 1600),
    T("6", 0, -200, coD - 0.1, 120, 55.32, YELLOW, 0, 57.4),
    P(CO, 0, coD, coH, { mv: (t) => ({ dx: (coX(t) * F) / coD, dy: bob(t) }) })],
  cam: [K(54.65, [coX(54.65) + 10, 30], 3.1, 2), K(55.3, [coX(55.3) + 20, 25], 3.3, 0, "o"), K(56.45, [coX(56.45) + 40, 20], 3.4, 0, "l"),
    K(57.9, [260, -80], 0.65, 0, "o"), K(59.0, [320, -95], 0.9, 0, "l"), K(60.3, [390, -110], 1.25, 1, "l")] };
// o «6» anda com o grupo
s24.layers[2] = { ...s24.layers[2], mv: (t) => ({ dx: (coX(t) * F) / (coD - 0.1), dy: (bob(t) * coD) / (coD - 0.1) }) };

export const SHOTS: Shot[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
