// Herói do canal novo no estilo TOI: UM boneco (mesma identidade), CINCO estilos de arte, DEZ emoções — tudo por código.
// Identidade fixa: cabelo escuro curto com um topete em RAIO, curativo na bochecha, moletom verde-água com cordões laranja
// e um raio laranja no peito. O estilo muda o desenho (silhueta da cabeça, olhos, traço, sombra), nunca quem ele é.
// V1–V4: partes planas com textura de canvas (o mesmo esquema de chars.tsx: pivô por parte, filhos herdam o pivô).
// V5: cabeça e corpo em malha 3D com sombreamento toon e contorno (casca invertida); rosto como decalque na esfera.
// Emoção = preset de partes do rosto + marcas de anime + pose do corpo (braços com ombro e cotovelo). Raio da cabeça 0,5.
import React from "react";
import * as THREE from "three";
import { canvasTex, flatMat, G, ell, rrect } from "./paint";
import { Part } from "./chars";

type V3 = [number, number, number];
type HeadK = "round" | "chin" | "bean";
type EyeK = "toi" | "shonen" | "manga" | "bean" | "gloss" | "rubber";
/** herói de borracha (pedido do Lucas, 19/12 10h41, «Faz parecer o Luffy»: a ENERGIA de shōnen de borracha, nunca o desenho
 *  dele): proporção (braço, mão, perna, tronco, cabeça), traço mais grosso e um acessório NOSSO. */
export type Rub = { arm: number; hand: number; leg: number; torsoW: number; torsoH: number; head: number; ol: number; acc: "oculos" | "faixa" | "cachecol"; rolled?: boolean; note: string };
export type Style = {
  id: string; n: number; name: string; ink: string; lw: number; lwi: number; taper: number;
  skin: string; shade: string; mode: "soft" | "cel" | "tone" | "flat" | "toon";
  head: HeadK; headK: number; bodyK: number; eye: EyeK; rubber: number;
  hair: string; hairHi: string; top: string; topD: string; cord: string; legs: string; blush: string; mouthC: string; tear: string; rub?: Rub;
};
const IDT = { top: "#17a38f", topD: "#0d7466", cord: "#f5892a" }; // identidade: moletom verde-água, cordões e raio laranja
export const STYLES: Style[] = [
  { id: "v1", n: 1, name: "TOI de perto", ink: "#1f1b4d", lw: 0.022, lwi: 0.014, taper: 0.011, skin: "#ffffff", shade: "#d4cdf0", mode: "soft",
    head: "round", headK: 1, bodyK: 0.84, eye: "toi", rubber: 1, hair: "#2e2a6b", hairHi: "#6f66c9", ...IDT, legs: "#3a4580", blush: "#ff7fa6", mouthC: "#3a2160", tear: "#8fd0ff" },
  { id: "v2", n: 2, name: "Shōnen de ação", ink: "#0c0a12", lw: 0.036, lwi: 0.019, taper: 0, skin: "#ffe2c9", shade: "#f0a988", mode: "cel",
    head: "chin", headK: 1.13, bodyK: 0.8, eye: "shonen", rubber: 1, hair: "#1d1a33", hairHi: "#4f6fe0", ...IDT, legs: "#262c4e", blush: "#ff4d63", mouthC: "#4a0f22", tear: "#7cc8ff" },
  { id: "v3", n: 3, name: "Mangá de tela", ink: "#111111", lw: 0.014, lwi: 0.0095, taper: 0, skin: "#ffffff", shade: "#000000", mode: "tone",
    head: "round", headK: 1, bodyK: 0.86, eye: "manga", rubber: 1, hair: "#121212", hairHi: "#ffffff", ...IDT, cord: "#ffffff", legs: "#262626", blush: "#111111", mouthC: "#151515", tear: "#ffffff" },
  { id: "v4", n: 4, name: "Feijão de borracha", ink: "#3b2849", lw: 0.03, lwi: 0.022, taper: 0, skin: "#fff1d6", shade: "#f3d6ae", mode: "flat",
    head: "bean", headK: 1.06, bodyK: 0.72, eye: "bean", rubber: 2.6, hair: "#3b2849", hairHi: "#7a62a0", top: "#1fb39c", topD: "#138a79", cord: "#ff9a3d", legs: "#4a3e7a", blush: "#ff9db4", mouthC: "#5c2747", tear: "#8fd6ff" },
  { id: "v5", n: 5, name: "Toon em 3D", ink: "#1a1530", lw: 0, lwi: 0.016, taper: 0, skin: "#fbf8ff", shade: "#c9c0ec", mode: "toon",
    head: "round", headK: 1, bodyK: 0.84, eye: "gloss", rubber: 1.3, hair: "#2b2764", hairHi: "#5d55c0", ...IDT, legs: "#33407a", blush: "#ff8fb0", mouthC: "#3a1a40", tear: "#8fd0ff" },
];
// Opções de borracha: o mesmo V5 (malha toon), olho de ponto que vira disco no susto, boca enorme, sobrancelha grossa.
// Proibido (parecido demais com One Piece): chapéu de aba de qualquer tipo, colete vermelho aberto, cicatriz sob o olho,
// bermuda azul com sandália, soco esticado para a frente. Calça comprida e tênis ficam; o raio, o curativo e o moletom ficam.
const RB = { ...STYLES[4], eye: "rubber" as EyeK, lwi: 0.024, rubber: 2 };
export const RUBBER: Style[] = [
  { ...RB, id: "rA", n: 6, name: "A · Óculos na testa", rub: { arm: 1.32, hand: 1.4, leg: 1.3, torsoW: 0.9, torsoH: 1.1, head: 0.92, ol: 1.6, acc: "oculos", rolled: true,
    note: "magro e comprido, mangas arregaçadas, óculos de corrida na testa" } },
  { ...RB, id: "rB", n: 7, name: "B · Faixa esfiapada", rub: { arm: 1.5, hand: 1.6, leg: 1.45, torsoW: 0.8, torsoH: 1.16, head: 0.86, ol: 1.8, acc: "faixa",
    note: "o mais elástico: braço e mão enormes, cabeça menor, faixa laranja com pontas soltas" } },
  { ...RB, id: "rC", n: 8, name: "C · Cachecol", rub: { arm: 1.18, hand: 1.3, leg: 1.12, torsoW: 1, torsoH: 1.04, head: 0.98, ol: 1.45, acc: "cachecol",
    note: "corpo perto do V5, cachecol laranja no lugar do capuz; a energia vem do rosto" } },
];

// ---------------- emoções ----------------
/** braço: [ombro (rad, + abre para fora), cotovelo (rad, + dobra para fora/cima, − cruza para dentro), mão, na frente da cabeça] */
export type Arm = [number, number, "open" | "fist", boolean?];
export type Emo = {
  id: string; label: string;
  eye: "open" | "wide" | "dot" | "happy" | "half" | "cry" | "angry";
  lid?: number; lidTilt?: number; lx?: number; ly?: number; pupil?: number;
  brow: number; browY?: number; browUp?: number;
  mouth: "neutral" | "grin" | "smirk" | "wavy" | "tiny" | "drop" | "grit" | "wail" | "tired" | "set" | "laugh" | "sly" | "grit2"; nod?: number;
  blush?: number; sweat?: number; vein?: boolean; shadow?: number; tears?: boolean; bags?: boolean; gloom?: boolean;
  fx?: "radial" | "shake" | "fire" | "stars" | "focus"; spark?: boolean; fireEyes?: boolean;
  look?: number; tilt?: number; jolt?: number; drop?: number; arms: [Arm, Arm];
};
const DOWN: Arm = [0.12, 0.05, "open"];
export const EMOS: Emo[] = [
  { id: "neutro", label: "neutro", eye: "open", brow: 0, mouth: "neutral", arms: [DOWN, DOWN] },
  { id: "alegria", label: "alegria / triunfo", eye: "happy", brow: 12, browY: 0.04, mouth: "grin", fx: "stars", jolt: 0.07, tilt: -0.05,
    arms: [[1.25, 1.65, "fist"], [2.45, 0.45, "fist"]] },
  { id: "vergonha", label: "vergonha", eye: "open", lx: -0.8, ly: 0.5, brow: 18, mouth: "tiny", blush: 1, sweat: 1, look: -0.3, tilt: 0.09, drop: 0.09,
    arms: [[0.12, -1.55, "open"], [0.12, -1.55, "open"]] },
  { id: "sagaz", label: "sagacidade", eye: "half", lid: 0.5, lx: 0.5, brow: -8, browUp: 0.075, mouth: "smirk", spark: true, look: 0.22, tilt: -0.07, drop: 0.07,
    arms: [DOWN, [0.05, -3.0, "fist", true]] },
  { id: "nervoso", label: "nervoso", eye: "open", pupil: 0.5, lx: 0.85, brow: 24, mouth: "wavy", sweat: 3, fx: "shake", drop: 0.07,
    arms: [[0.18, -2.25, "fist"], [0.18, -2.25, "fist"]] },
  { id: "susto", label: "susto / choque", eye: "dot", brow: 20, browY: 0.08, mouth: "drop", fx: "radial", jolt: 0.13, sweat: 1,
    arms: [[1.0, 1.9, "open"], [1.0, 1.9, "open"]] },
  { id: "raiva", label: "raiva", eye: "angry", lid: 0.3, lidTilt: 1, pupil: 0.62, brow: -30, browY: -0.03, mouth: "grit", vein: true, shadow: 1, fx: "focus",
    jolt: -0.05, drop: 0.05, arms: [[0.38, 0.12, "fist"], [0.38, 0.12, "fist"]] },
  { id: "choro", label: "tristeza / choro", eye: "cry", brow: 28, browY: 0.02, mouth: "wail", tears: true, drop: 0.07,
    arms: [[0.05, 0, "open"], [0.05, 0, "open"]] },
  { id: "cansaco", label: "cansaço", eye: "half", lid: 0.64, ly: 0.35, brow: 8, browY: -0.02, mouth: "tired", bags: true, gloom: true, tilt: 0.17, jolt: -0.06, drop: 0.11,
    arms: [[0.02, 0, "open"], [0.02, 0, "open"]] },
  { id: "determinado", label: "determinação", eye: "angry", lid: 0.16, lidTilt: 0.85, fireEyes: true, brow: -22, mouth: "set", fx: "fire",
    arms: [[0.15, -1.7, "fist"], [0.6, 2.0, "fist"]] },
];
export const emo = (id: string) => EMOS.find((e) => e.id === id)!;
/** as 6 emoções da prancha de borracha (a gargalhada joga a cabeça para trás; o susto vira disco branco e o queixo cai) */
export const RUB_EMOS: Emo[] = [
  { id: "b-neutro", label: "neutro", eye: "open", brow: 0, mouth: "neutral", arms: [DOWN, DOWN] },
  { id: "b-riso", label: "alegria / gargalhada", eye: "happy", brow: 16, browY: 0.06, mouth: "laugh", fx: "stars", jolt: 0.06, tilt: -0.08, nod: -0.2,
    arms: [[0.2, -1.85, "fist"], [2.5, 0.5, "fist"]] },
  { id: "b-sagaz", label: "sagacidade", eye: "half", lid: 0.42, lx: 0.5, brow: -10, browUp: 0.08, mouth: "sly", spark: true, look: 0.22, tilt: -0.07, drop: 0.05,
    arms: [DOWN, [0.05, -3.0, "fist", true]] },
  { id: "b-vergonha", label: "vergonha", eye: "open", lx: -0.8, ly: 0.5, brow: 20, mouth: "tiny", blush: 1, sweat: 1, look: -0.28, tilt: 0.1, drop: 0.08,
    arms: [DOWN, [2.45, 1.95, "open"]] },
  { id: "b-susto", label: "susto", eye: "dot", brow: 26, browY: 0.1, mouth: "drop", fx: "radial", jolt: 0.17, sweat: 1, arms: [[1.3, 2.1, "open"], [1.3, 2.1, "open"]] },
  { id: "b-determinado", label: "determinação", eye: "angry", lid: 0.18, lidTilt: 0.9, brow: -26, browY: -0.02, mouth: "grit2", fx: "fire",
    arms: [[0.15, -1.7, "fist"], [0.6, 2.0, "fist"]] },
];
export const emoR = (id: string) => RUB_EMOS.find((e) => e.id === id)!;

// ---------------- geometria do rosto ----------------
const LAY: Record<HeadK, { eyeY: number; mouthY: number }> = { round: { eyeY: 0.04, mouthY: 0.25 }, chin: { eyeY: 0.04, mouthY: 0.28 }, bean: { eyeY: 0.11, mouthY: 0.3 } };
const EYE_P: Record<EyeK, { rx: number; ry: number; th: number }> = {
  toi: { rx: 0.085, ry: 0.122, th: 0.34 }, shonen: { rx: 0.112, ry: 0.104, th: 0.375 }, manga: { rx: 0.102, ry: 0.088, th: 0.375 },
  bean: { rx: 0.05, ry: 0.068, th: 0.3 }, gloss: { rx: 0.074, ry: 0.12, th: 0.31 }, rubber: { rx: 0.05, ry: 0.074, th: 0.25 },
};
const headPath = (g: G, h: HeadK, k = 1) => {
  if (h === "round") { ell(g, 0, 0, 0.5 * k, 0.5 * k); return; }
  if (h === "chin") { // queixo de shōnen: alto redondo, bochecha que desce para um queixo macio
    g.moveTo(-0.5 * k, 0); g.ellipse(0, 0, 0.5 * k, 0.5 * k, 0, Math.PI, 2 * Math.PI);
    g.bezierCurveTo(0.5 * k, 0.25 * k, 0.33 * k, 0.48 * k, 0, 0.55 * k); g.bezierCurveTo(-0.33 * k, 0.48 * k, -0.5 * k, 0.25 * k, -0.5 * k, 0); g.closePath(); return;
  }
  g.moveTo(0, -0.5 * k); g.bezierCurveTo(0.3 * k, -0.5 * k, 0.5 * k, -0.2 * k, 0.52 * k, 0.12 * k); g.bezierCurveTo(0.54 * k, 0.4 * k, 0.3 * k, 0.52 * k, 0, 0.52 * k);
  g.bezierCurveTo(-0.3 * k, 0.52 * k, -0.54 * k, 0.4 * k, -0.52 * k, 0.12 * k); g.bezierCurveTo(-0.5 * k, -0.2 * k, -0.3 * k, -0.5 * k, 0, -0.5 * k); g.closePath();
};
const halfW = (h: HeadK, y: number) => {
  if (h === "bean") return y < 0.12 ? 0.52 * Math.sqrt(Math.max(0, 1 - ((y - 0.12) / 0.62) ** 2)) : 0.52 * Math.sqrt(Math.max(0, 1 - ((y - 0.12) / 0.42) ** 2));
  if (h === "chin" && y > 0) return 0.5 * Math.sqrt(Math.max(0, 1 - (y / 0.56) ** 2));
  return Math.sqrt(Math.max(0, 0.25 - y * y));
};
const sph = (st: Style, yaw: number) => (th: number, y: number) => { const a = th + yaw; return { x: halfW(st.head, y) * 0.97 * Math.sin(a), c: Math.max(0.15, Math.cos(a)) }; };

const tone = (g: G, r = 1.5, color = "#000", sc = 0.0042) => {
  const c = document.createElement("canvas"); c.width = c.height = 8; const p = c.getContext("2d")!;
  p.fillStyle = color; p.beginPath(); p.arc(4, 4, r, 0, 7); p.fill(); p.beginPath(); p.arc(0, 0, r * 0.7, 0, 7); p.arc(8, 0, r * 0.7, 0, 7); p.arc(0, 8, r * 0.7, 0, 7); p.arc(8, 8, r * 0.7, 0, 7); p.fill();
  const pat = g.createPattern(c, "repeat")!; pat.setTransform(new DOMMatrix().scale(sc)); return pat;
};
const fillStroke = (g: G, f: () => void, fill: string | CanvasGradient | CanvasPattern, lw: number, ink: string) => {
  g.beginPath(); f(); g.fillStyle = fill; g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); }
};
/** sombra de corpo por estilo, recortada no caminho f (lado direito/baixo = sombra) */
const bodyShade = (g: G, st: Style, f: () => void, x0: number, x1: number, y0: number, y1: number) => {
  g.save(); g.beginPath(); f(); g.clip();
  const w = x1 - x0;
  if (st.mode === "soft") { const gr = g.createLinearGradient(x0 + w * 0.45, 0, x1, 0); gr.addColorStop(0, "rgba(40,30,90,0)"); gr.addColorStop(1, "rgba(40,30,90,0.22)"); g.fillStyle = gr; g.fillRect(x0, y0, w, y1 - y0); }
  else if (st.mode === "cel") { g.fillStyle = "rgba(10,30,50,0.3)"; g.beginPath(); g.moveTo(x0 + w * 0.68, y0); g.lineTo(x1, y0); g.lineTo(x1, y1); g.lineTo(x0 + w * 0.6, y1); g.closePath(); g.fill(); }
  else if (st.mode === "tone") { g.fillStyle = tone(g, 1.05, "#000", 0.0034); g.fillRect(x0 + w * 0.76, y0, w, y1 - y0); g.strokeStyle = "#111"; g.lineWidth = 0.005; for (let k = 0; k < 6; k++) { const xx = x0 + w * (0.68 + k * 0.016); g.beginPath(); g.moveTo(xx, y0 + (y1 - y0) * 0.1); g.lineTo(xx, y0 + (y1 - y0) * 0.9); g.stroke(); } }
  else if (st.mode === "flat") { g.fillStyle = "rgba(255,255,255,0.28)"; g.fillRect(x0 + w * 0.12, y0 + (y1 - y0) * 0.12, w * 0.1, (y1 - y0) * 0.5); }
  g.restore();
};
const star4 = (g: G, x: number, y: number, r: number, fill: string, ink: string, lw: number) => {
  g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
  g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); }
};
const dropShape = (g: G, st: Style, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s, s);
  const p = () => { g.moveTo(0, -0.1); g.quadraticCurveTo(0.065, 0, 0.055, 0.04); g.arc(0, 0.04, 0.055, 0, Math.PI); g.quadraticCurveTo(-0.065, 0, 0, -0.1); };
  let fill: string | CanvasGradient = "#ffffff";
  if (st.id !== "v3") { const gr = g.createLinearGradient(0, -0.1, 0, 0.1); gr.addColorStop(0, "#d4f0ff"); gr.addColorStop(1, "#5cb6f2"); fill = gr; }
  g.lineJoin = "round"; fillStroke(g, p, fill, Math.max(0.012, st.lwi * 1.3), st.ink);
  g.fillStyle = st.id === "v3" ? st.ink : "#ffffff"; g.beginPath(); ell(g, -0.018, 0.035, 0.011, 0.02, -0.3); g.fill();
  g.restore();
};
const bolt = (g: G, s = 1) => { // raio: a marca do herói (topete, emblema)
  const P: [number, number][] = [[-0.05, 0.02], [0.015, -0.15], [-0.035, -0.14], [0.06, -0.33], [0.045, -0.18], [0.1, -0.19], [0.035, 0.02]];
  P.forEach(([x, y], i) => (i ? g.lineTo(x * s, y * s) : g.moveTo(x * s, y * s))); g.closePath();
};
const flame = (g: G, cx: number, cy: number, w: number, h: number, c1: string, c2: string) => {
  const f = (k: number) => { g.beginPath(); g.moveTo(cx, cy - h * k); g.bezierCurveTo(cx + w * 0.25 * k, cy - h * 0.55 * k, cx + w * k, cy - h * 0.3 * k, cx + w * 0.6 * k, cy);
    g.bezierCurveTo(cx + w * 0.45 * k, cy + h * 0.28 * k, cx - w * 0.45 * k, cy + h * 0.28 * k, cx - w * 0.6 * k, cy); g.bezierCurveTo(cx - w * k, cy - h * 0.4 * k, cx - w * 0.3 * k, cy - h * 0.6 * k, cx, cy - h * k); };
  f(1); g.fillStyle = c1; g.fill(); f(0.55); g.fillStyle = c2; g.fill();
};

// ---------------- olhos (um por estilo) ----------------
const eyePath = (g: G, st: Style, rx: number, ry: number) => { // coordenada local: +x = canto de FORA
  if (st.eye === "shonen") { g.moveTo(-rx, ry * 0.18); g.bezierCurveTo(-rx * 0.75, -ry * 1.2, rx * 0.55, -ry * 1.2, rx * 1.08, -ry * 0.3); g.bezierCurveTo(rx * 0.8, ry * 0.95, -rx * 0.5, ry * 1.05, -rx, ry * 0.18); g.closePath(); }
  else if (st.eye === "manga") { g.moveTo(-rx, ry * 0.12); g.bezierCurveTo(-rx * 0.62, -ry * 1.28, rx * 0.7, -ry * 1.22, rx * 1.08, -ry * 0.1); g.bezierCurveTo(rx * 0.75, ry * 1.08, -rx * 0.6, ry * 1.12, -rx, ry * 0.12); g.closePath(); }
  else ell(g, 0, 0, rx, ry);
};
const drawEye = (g: G, st: Style, e: Emo, s: number, x: number, y: number, c: number) => {
  const P = EYE_P[st.eye], ink = st.ink, lw = st.lwi;
  let rx = P.rx, ry = P.ry;
  g.save(); g.translate(x, y); g.scale(c * s, 1); g.strokeStyle = ink; g.fillStyle = ink; g.lineCap = "round"; g.lineJoin = "round";
  const H = (hx: number) => hx * s; // brilho em x de tela (luz sempre de cima-esquerda)
  if (e.eye === "happy") {
    if (st.eye === "rubber") { rx *= 1.5; ry *= 1.5; } // arco espremido, alto
    g.lineWidth = lw * (st.eye === "bean" ? 2.6 : st.eye === "manga" ? 2.2 : st.eye === "rubber" ? 2.3 : 2.5);
    g.beginPath(); g.moveTo(-rx * 1.1, ry * 0.35); g.quadraticCurveTo(0, -ry * 1.2, rx * 1.1, ry * 0.35); g.stroke(); g.restore(); return;
  }
  if (e.eye === "cry") {
    g.lineWidth = lw * (st.eye === "bean" ? 2.6 : 2.3);
    if (st.eye === "bean") { g.beginPath(); g.moveTo(-rx * 1.7, 0); g.lineTo(rx * 1.7, 0); g.stroke(); }
    else {
      g.beginPath(); g.moveTo(-rx * 1.15, -ry * 0.3); g.quadraticCurveTo(-rx * 0.1, ry * 0.4, rx * 1.15, ry * 0.0); g.stroke();
      g.lineWidth = lw * 1.4; g.beginPath(); g.moveTo(rx * 0.95, -ry * 0.05); g.lineTo(rx * 1.4, -ry * 0.35); g.moveTo(rx * 0.85, ry * 0.15); g.lineTo(rx * 1.3, ry * 0.25); g.stroke();
    }
    g.restore(); return;
  }
  if (e.eye === "wide") { rx *= 1.14; ry *= 1.14; }
  if (e.eye === "dot") { // olho branco, pupila de ponto
    if (st.eye === "bean") { rx = 0.1; ry = 0.105; } else if (st.eye === "rubber") { rx = 0.14; ry = 0.17; } else { rx *= 1.28; ry *= 1.22; }
    g.beginPath(); eyePath(g, st, rx, ry); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = lw * (st.eye === "manga" ? 1.4 : 1.7); g.stroke();
    const pr = st.eye === "manga" ? 0.012 : st.eye === "bean" ? 0.02 : 0.018;
    g.fillStyle = ink; g.beginPath(); ell(g, 0, ry * 0.05, pr, pr); g.fill();
    if (st.eye === "manga") { g.lineWidth = lw * 0.8; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.3; g.beginPath(); g.moveTo(Math.cos(a) * 0.03, ry * 0.05 + Math.sin(a) * 0.03); g.lineTo(Math.cos(a) * 0.05, ry * 0.05 + Math.sin(a) * 0.05); g.stroke(); } }
    g.restore(); return;
  }
  const lx = (e.lx ?? 0) * s, ly = e.ly ?? 0, pu = e.pupil ?? 1;
  if (st.eye === "bean" || st.eye === "rubber") g.translate(lx * 0.03, ly * 0.024); // o ponto inteiro anda
  g.save(); g.beginPath(); eyePath(g, st, rx, ry); g.clip();
  const ix = lx * rx * 0.45, iy = ly * ry * 0.35;
  if (st.eye === "toi") {
    const gr = g.createLinearGradient(0, -ry, 0, ry); gr.addColorStop(0, "#1c0e66"); gr.addColorStop(0.45, "#1c0e66"); gr.addColorStop(0.75, "#33209a"); gr.addColorStop(1, "#8a6cec");
    g.fillStyle = gr; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
    g.fillStyle = "rgba(8,2,36,0.6)"; g.beginPath(); ell(g, ix, iy - ry * 0.05, rx * 0.44 * pu, ry * 0.44 * pu); g.fill();
  } else if (st.eye === "shonen") {
    g.fillStyle = "#ffffff"; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
    const ir = ry * 0.9 * pu, gr = g.createLinearGradient(0, iy - ir, 0, iy + ir);
    gr.addColorStop(0, "#7a3400"); gr.addColorStop(0.35, "#e0700c"); gr.addColorStop(1, "#ffd04a");
    g.fillStyle = gr; g.beginPath(); ell(g, ix, iy + ry * 0.05, ir * 0.8, ir); g.fill(); g.lineWidth = lw * 0.8; g.stroke();
    g.fillStyle = ink; g.beginPath(); ell(g, ix, iy + ry * 0.05, ir * 0.36, ir * 0.48); g.fill();
    g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 0.62); // sombra dura da pálpebra no topo
  } else if (st.eye === "manga") {
    g.fillStyle = "#ffffff"; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
    const pr = ry * 0.52 * pu; g.lineWidth = lw * 0.7; g.beginPath(); ell(g, ix, iy + ry * 0.08, pr * 1.45, pr * 1.45); g.stroke();
    g.fillStyle = tone(g, 1.4, "#000"); g.beginPath(); ell(g, ix, iy + ry * 0.08, pr * 1.45, pr * 1.45); g.fill();
    g.fillStyle = ink; g.beginPath(); ell(g, ix, iy + ry * 0.08, pr, pr); g.fill();
  } else if (st.eye === "bean" || st.eye === "rubber") {
    g.fillStyle = ink; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
  } else {
    const gr = g.createLinearGradient(0, -ry, 0, ry); gr.addColorStop(0, "#07060c"); gr.addColorStop(0.7, "#14121e"); gr.addColorStop(1, "#3a3550");
    g.fillStyle = gr; g.fillRect(-rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
  }
  if (e.fireEyes) flame(g, ix, ry * 0.75, rx * 0.85, ry * 1.35, st.id === "v3" ? "#ffffff" : "#ff5a14", st.id === "v3" ? "#111111" : "#ffd83a");
  g.fillStyle = "#ffffff"; // brilhos
  const hx = ix * 0.3;
  if (st.eye === "toi") { g.beginPath(); ell(g, H(-rx * 0.32) + hx, -ry * 0.4, rx * 0.36, rx * 0.36); g.fill(); g.beginPath(); ell(g, H(rx * 0.34) + hx, ry * 0.32, rx * 0.15, rx * 0.15); g.fill(); }
  else if (st.eye === "shonen") {
    g.save(); g.translate(H(-rx * 0.28) + ix, -ry * 0.28); g.rotate(-0.5 * s); g.fillRect(-rx * 0.2, -ry * 0.16, rx * 0.4, ry * 0.32); g.restore();
    g.beginPath(); ell(g, H(rx * 0.32) + ix, ry * 0.42, rx * 0.1, rx * 0.1); g.fill();
  } else if (st.eye === "manga") { g.beginPath(); ell(g, ix + H(-ry * 0.22), iy - ry * 0.12, ry * 0.15, ry * 0.15); g.fill(); }
  else if (st.eye === "bean") { g.beginPath(); ell(g, H(-rx * 0.3), -ry * 0.4, rx * 0.28, rx * 0.28); g.fill(); }
  else if (st.eye === "rubber") { g.beginPath(); ell(g, H(-rx * 0.22), -ry * 0.36, rx * 0.36, rx * 0.36); g.fill(); } // um brilho só
  else { g.beginPath(); ell(g, H(-rx * 0.22) + hx, -ry * 0.38, rx * 0.46, ry * 0.3, -0.5 * s); g.fill(); g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); ell(g, hx, ry * 0.62, rx * 0.55, ry * 0.16); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); ell(g, H(rx * 0.35) + hx, ry * 0.2, rx * 0.14, rx * 0.14); g.fill(); }
  const lid = e.lid ?? 0, tilt = e.lidTilt ?? 0;
  const yc = (xx: number) => -ry * 1.12 + 2.24 * ry * lid + tilt * (-xx / rx) * ry * 0.6; // canto de dentro (x<0) desce com tilt
  if (lid > 0.01 || tilt) {
    g.fillStyle = st.skin; g.beginPath(); g.moveTo(-rx * 1.4, -ry * 1.6); g.lineTo(rx * 1.4, -ry * 1.6); g.lineTo(rx * 1.4, yc(rx * 1.4)); g.lineTo(-rx * 1.4, yc(-rx * 1.4)); g.closePath(); g.fill();
  }
  g.restore();
  const lidded = lid > 0.01 || tilt;
  const lidLine = (w: number, ext = 1.08) => { g.lineWidth = w; g.beginPath(); g.moveTo(-rx * ext, yc(-rx * ext)); g.lineTo(rx * ext, yc(rx * ext)); g.stroke(); };
  if (st.eye === "toi") {
    g.lineWidth = lw; g.beginPath(); eyePath(g, st, rx, ry); g.stroke();
    if (!lidded) {
      g.beginPath(); g.ellipse(0, -0.006, rx + 0.012, ry + 0.016, 0, Math.PI * 1.08, Math.PI * 1.92); g.ellipse(0, 0, rx - 0.002, ry - 0.002, 0, Math.PI * 1.9, Math.PI * 1.1, true); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(rx * 0.82, -ry * 0.55); g.lineTo(rx + 0.032, -ry * 0.62); g.lineTo(rx * 0.98, -ry * 0.28); g.closePath(); g.fill();
    } else lidLine(lw * 2.6, 1.12);
  } else if (st.eye === "shonen") {
    if (!lidded) { g.lineWidth = lw * 2.6; g.beginPath(); g.moveTo(-rx * 1.02, ry * 0.12); g.bezierCurveTo(-rx * 0.75, -ry * 1.2, rx * 0.55, -ry * 1.2, rx * 1.08, -ry * 0.3); g.lineTo(rx * 1.38, -ry * 0.55); g.stroke(); }
    else lidLine(lw * 2.8, 1.15);
    g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(rx * 0.95, -ry * 0.18); g.bezierCurveTo(rx * 0.75, ry * 0.9, -rx * 0.2, ry * 1.0, -rx * 0.45, ry * 0.85); g.stroke();
  } else if (st.eye === "manga") {
    g.lineWidth = lw; g.beginPath(); eyePath(g, st, rx, ry); g.stroke();
    if (!lidded) {
      g.lineWidth = lw * 2.4; g.beginPath(); g.moveTo(-rx * 1.0, ry * 0.05); g.bezierCurveTo(-rx * 0.62, -ry * 1.28, rx * 0.7, -ry * 1.22, rx * 1.08, -ry * 0.1); g.stroke();
      g.lineWidth = lw * 1.2; for (const [a, b] of [[0.95, -0.35], [1.05, -0.05]]) { g.beginPath(); g.moveTo(rx * a, ry * b); g.lineTo(rx * (a + 0.32), ry * (b - 0.28)); g.stroke(); }
    } else lidLine(lw * 2.4, 1.12);
  } else if (st.eye === "bean") { if (lidded) lidLine(lw * 2.0, 1.7); }
  else if (st.eye === "rubber") { if (lidded) lidLine(lw * 2.2, 1.4); }
  else if (lidded) lidLine(lw * 1.5, 1.1);
  g.restore();
};

const drawBrow = (g: G, st: Style, s: number, x: number, y: number, c: number, ang: number) => {
  g.save(); g.translate(x, y); g.scale(c * s, 1); g.rotate((ang * Math.PI) / 180); g.fillStyle = st.ink; g.strokeStyle = st.ink; g.lineCap = "round";
  const taper = (x0: number, x1: number, arch: number, w0: number, w1: number) => {
    const P = (t: number): [number, number] => [x0 + (x1 - x0) * t, 4 * arch * t * (1 - t)];
    const L: [number, number][] = [], R: [number, number][] = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16, [px, py] = P(t), w = (w0 + (w1 - w0) * t) / 2; L.push([px, py - w]); R.push([px, py + w]); }
    g.beginPath(); g.moveTo(...L[0]); for (const p of L) g.lineTo(...p); for (const p of R.reverse()) g.lineTo(...p); g.closePath(); g.fill();
    g.beginPath(); ell(g, x0, 0, w0 / 2, w0 / 2); g.fill();
  };
  if (st.eye === "toi") taper(-0.095, 0.095, -0.028, 0.052, 0.024);
  else if (st.eye === "shonen") { g.beginPath(); g.moveTo(-0.115, 0.022); g.lineTo(-0.12, -0.03); g.lineTo(0.0, -0.052); g.lineTo(0.14, -0.04); g.lineTo(0.01, -0.004); g.closePath(); g.fill(); }
  else if (st.eye === "manga") { taper(-0.1, 0.105, -0.018, 0.024, 0.006); g.lineWidth = 0.006; g.beginPath(); g.moveTo(-0.07, 0.016); g.lineTo(-0.02, 0.012); g.stroke(); }
  else if (st.eye === "bean") { g.lineWidth = 0.02; g.beginPath(); g.moveTo(-0.048, 0.006); g.quadraticCurveTo(0, -0.02, 0.048, 0.006); g.stroke(); }
  else if (st.eye === "rubber") taper(-0.11, 0.11, -0.03, 0.07, 0.048); // grossa e móvel
  else { g.beginPath(); rrect(g, -0.085, -0.024, 0.17, 0.048, 0.024); g.fill(); }
  g.restore();
};

const drawMouth = (g: G, st: Style, e: Emo, x: number, y: number, c: number) => {
  const big = st.eye === "rubber", own = big && (e.mouth === "laugh" || e.mouth === "sly" || e.mouth === "grit2" || e.mouth === "drop");
  const ink = st.ink, w = st.eye === "bean" ? 0.85 : st.eye === "shonen" ? 1.08 : big && !own ? 1.35 : 1;
  g.save(); g.translate(x, y); g.scale(c * w, w); g.strokeStyle = ink; g.lineCap = "round"; g.lineJoin = "round";
  const lw = st.lwi * (st.eye === "bean" ? 1.9 : big && !own ? 1.0 : 1.7); g.lineWidth = lw;
  const open = (path: () => void, extras: () => void, olw = lw * 0.9) => { g.beginPath(); path(); g.fillStyle = st.mouthC; g.fill(); g.save(); g.beginPath(); path(); g.clip(); extras(); g.restore(); g.lineWidth = olw; g.beginPath(); path(); g.stroke(); };
  const tongue = (cx: number, cy: number, rx: number, ry: number) => { g.fillStyle = st.id === "v3" ? "#ffffff" : "#f07c98"; g.beginPath(); ell(g, cx, cy, rx, ry); g.fill(); if (st.id === "v3") { g.lineWidth = lw * 0.6; g.stroke(); } };
  const wave = (x0: number, x1: number, n: number, a: number, y0 = 0) => { const d = (x1 - x0) / n; g.moveTo(x0, y0); for (let i = 0; i < n; i++) g.quadraticCurveTo(x0 + d * (i + 0.5), y0 + (i % 2 ? a : -a), x0 + d * (i + 1), y0); };
  const teeth = (p: () => void, n: number[], mid: number) => { // boca de dentes à mostra: branco, linha do meio, divisões, contorno grosso
    g.beginPath(); p(); g.fillStyle = "#ffffff"; g.fill(); g.save(); g.beginPath(); p(); g.clip();
    g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(-0.3, mid); g.quadraticCurveTo(0, mid + 0.025, 0.3, mid); for (const xx of n) { g.moveTo(xx, -0.12); g.lineTo(xx, 0.16); } g.stroke(); g.restore();
    g.lineWidth = lw * 1.15; g.beginPath(); p(); g.stroke(); };
  if (big && e.mouth === "laugh") { // gargalhada: metade do rosto, dentes de cima, língua
    open(() => { g.moveTo(-0.25, -0.08); g.quadraticCurveTo(0, 0.0, 0.25, -0.08); g.bezierCurveTo(0.24, 0.11, 0.12, 0.24, 0, 0.24); g.bezierCurveTo(-0.12, 0.24, -0.24, 0.11, -0.25, -0.08); g.closePath(); },
      () => { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(-0.3, -0.13); g.quadraticCurveTo(0, -0.03, 0.3, -0.13); g.lineTo(0.3, -0.04); g.quadraticCurveTo(0, 0.05, -0.3, -0.04); g.closePath(); g.fill();
        tongue(0, 0.19, 0.12, 0.07); }, lw * 1.15);
    for (const s of [-1, 1]) { g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(s * 0.23, -0.13); g.quadraticCurveTo(s * 0.3, -0.1, s * 0.29, -0.02); g.stroke(); }
    g.restore(); return;
  }
  if (big && e.mouth === "sly") { // sorriso de lado com os dentes
    teeth(() => { g.moveTo(-0.2, -0.02); g.quadraticCurveTo(0.0, 0.03, 0.23, -0.08); g.quadraticCurveTo(0.17, 0.1, 0.0, 0.11); g.quadraticCurveTo(-0.15, 0.1, -0.2, -0.02); g.closePath(); }, [-0.1, 0.0, 0.1], 0.03);
    g.lineWidth = lw; g.beginPath(); g.moveTo(0.22, -0.12); g.quadraticCurveTo(0.26, -0.08, 0.25, -0.03); g.stroke(); g.restore(); return;
  }
  if (big && e.mouth === "grit2") { // determinação: dentes cerrados num sorriso largo
    teeth(() => { g.moveTo(-0.23, -0.07); g.quadraticCurveTo(0, 0.0, 0.23, -0.07); g.quadraticCurveTo(0.18, 0.13, 0, 0.14); g.quadraticCurveTo(-0.18, 0.13, -0.23, -0.07); g.closePath(); }, [-0.12, -0.04, 0.04, 0.12], 0.035);
    g.restore(); return;
  }
  if (big && e.mouth === "drop") { // o queixo cai: a boca desce reta até sair da cabeça (o resto é a parte jawTex, abaixo do queixo)
    open(() => { g.moveTo(-0.13, 0.6); g.lineTo(-0.13, 0.04); g.quadraticCurveTo(-0.13, -0.06, 0, -0.06); g.quadraticCurveTo(0.13, -0.06, 0.13, 0.04); g.lineTo(0.13, 0.6); g.closePath(); },
      () => { g.fillStyle = "#ffffff"; g.fillRect(-0.14, -0.08, 0.28, 0.05); }, lw * 1.15);
    g.restore(); return;
  }
  switch (e.mouth) {
    case "grin": open(() => { g.moveTo(-0.13, -0.035); g.quadraticCurveTo(0, -0.06, 0.13, -0.035); g.quadraticCurveTo(0.11, 0.15, 0, 0.16); g.quadraticCurveTo(-0.11, 0.15, -0.13, -0.035); g.closePath(); },
      () => { g.fillStyle = "#ffffff"; g.fillRect(-0.2, -0.08, 0.4, 0.07); tongue(0, 0.15, 0.07, 0.05); }); break;
    case "smirk": g.beginPath(); g.moveTo(-0.075, 0.012); g.quadraticCurveTo(0.0, 0.04, 0.09, -0.035); g.stroke();
      g.lineWidth = lw * 0.8; g.beginPath(); g.moveTo(0.085, -0.055); g.quadraticCurveTo(0.105, -0.035, 0.1, -0.012); g.stroke();
      g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(0.035, 0.012); g.lineTo(0.065, -0.006); g.lineTo(0.055, 0.03); g.closePath(); g.fill(); g.lineWidth = lw * 0.5; g.stroke(); break;
    case "wavy": g.lineWidth = lw * 1.1; g.beginPath(); wave(-0.1, 0.1, 5, 0.03); g.stroke(); break;
    case "tiny": g.beginPath(); wave(-0.045, 0.045, 3, 0.016, 0.01); g.stroke(); break;
    case "drop": { const k = st.rubber > 2 ? 1.45 : 1; open(() => { g.moveTo(0, -0.05); g.bezierCurveTo(0.075, -0.05, 0.095 * k, 0.1 * k, 0.07, 0.2 * k); g.bezierCurveTo(0.04, 0.25 * k, -0.04, 0.25 * k, -0.07, 0.2 * k); g.bezierCurveTo(-0.095 * k, 0.1 * k, -0.075, -0.05, 0, -0.05); g.closePath(); },
      () => { tongue(0, 0.22 * k, 0.06, 0.05); g.fillStyle = "#ffffff"; g.fillRect(-0.06, -0.06, 0.12, 0.03); }); break; }
    case "grit": { const p = () => { g.moveTo(-0.125, -0.04); g.quadraticCurveTo(0, -0.065, 0.125, -0.04); g.lineTo(0.11, 0.05); g.quadraticCurveTo(0, 0.07, -0.11, 0.05); g.closePath(); };
      g.beginPath(); p(); g.fillStyle = "#ffffff"; g.fill(); g.save(); g.beginPath(); p(); g.clip();
      g.lineWidth = lw * 0.7; g.beginPath(); g.moveTo(-0.13, 0.005); g.quadraticCurveTo(0, -0.004, 0.13, 0.005); for (const xx of [-0.075, -0.025, 0.025, 0.075]) { g.moveTo(xx, -0.07); g.lineTo(xx * 0.98, 0.07); } g.stroke(); g.restore();
      g.lineWidth = lw; g.beginPath(); p(); g.stroke();
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.14, -0.06); g.lineTo(s * 0.155, -0.02); g.moveTo(s * 0.14, 0.07); g.lineTo(s * 0.155, 0.035); g.stroke(); } break; }
    case "wail": open(() => { wave(-0.1, 0.1, 4, 0.018, -0.02); g.lineTo(0.125, 0.11); g.quadraticCurveTo(0, 0.17, -0.125, 0.11); g.closePath(); }, () => tongue(0, 0.15, 0.07, 0.045)); break;
    case "tired": open(() => { ell(g, 0.02, 0.01, 0.04, 0.026, 0.15); }, () => {}, lw * 0.85); break;
    case "set": { const p = () => { g.moveTo(-0.115, -0.045); g.quadraticCurveTo(0, -0.02, 0.115, -0.045); g.quadraticCurveTo(0.09, 0.07, 0, 0.07); g.quadraticCurveTo(-0.09, 0.07, -0.115, -0.045); g.closePath(); };
      g.beginPath(); p(); g.fillStyle = "#ffffff"; g.fill(); g.save(); g.beginPath(); p(); g.clip();
      g.lineWidth = lw * 0.65; g.beginPath(); g.moveTo(-0.12, 0.012); g.quadraticCurveTo(0, 0.022, 0.12, 0.012); for (const xx of [-0.06, 0, 0.06]) { g.moveTo(xx, -0.05); g.lineTo(xx, 0.08); } g.stroke(); g.restore();
      g.lineWidth = lw; g.beginPath(); p(); g.stroke(); break; }
    default: g.beginPath(); g.moveTo(-0.05, 0.006); g.quadraticCurveTo(0, -0.012, 0.05, 0.006); g.stroke();
  }
  g.restore();
};

// ---------------- texturas da cabeça ----------------
const headTex = (st: Style, q: number) => canvasTex(`h5-${st.id}`, 1.3, 1.3, q, (g) => {
  const ink = st.ink;
  if (st.taper) { g.save(); g.translate(st.taper * 0.55, st.taper * 0.65); g.beginPath(); headPath(g, st.head, 1 + st.taper * 1.6); g.fillStyle = ink; g.fill(); g.restore(); }
  g.beginPath(); headPath(g, st.head); g.fillStyle = st.skin; g.fill();
  g.save(); g.beginPath(); headPath(g, st.head); g.clip();
  if (st.mode === "soft") {
    const gr = g.createRadialGradient(-0.14, -0.18, 0, -0.14, -0.18, 0.8);
    gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.6, "rgba(222,216,246,0)"); gr.addColorStop(0.7, "rgba(222,216,246,0.95)"); gr.addColorStop(0.86, st.shade); gr.addColorStop(1, "#bfb4e6");
    g.fillStyle = gr; g.fillRect(-0.7, -0.7, 1.4, 1.4);
    g.strokeStyle = "rgba(250,248,255,0.95)"; g.lineWidth = 0.02; g.beginPath(); g.arc(0, 0, 0.479, 0.02 * Math.PI, 0.6 * Math.PI); g.stroke();
  } else if (st.mode === "cel") { // sombra dura em crescente (embaixo-direita) + sombra do queixo
    g.fillStyle = st.shade; g.fillRect(-0.7, -0.7, 1.4, 1.4);
    g.save(); g.translate(-0.075, -0.07); g.beginPath(); headPath(g, st.head, 0.99); g.fillStyle = st.skin; g.fill(); g.restore();
  } else if (st.mode === "tone") { // retícula de mangá no crescente + hachura na borda
    g.save(); g.beginPath(); g.rect(-0.7, -0.7, 1.4, 1.4); g.translate(-0.06, -0.065); headPath(g, st.head, 1.0); g.restore();
    g.fillStyle = tone(g, 1.0, "#000", 0.0034); g.fill("evenodd");
    g.strokeStyle = ink; g.lineWidth = 0.006; for (let i = 0; i < 7; i++) { const a = 0.15 + i * 0.12; g.beginPath(); g.moveTo(Math.cos(a) * 0.36, Math.sin(a) * 0.36); g.lineTo(Math.cos(a) * 0.47, Math.sin(a) * 0.47); g.stroke(); }
  } else if (st.mode === "flat") {
    g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); ell(g, -0.24, -0.26, 0.09, 0.05, -0.6); g.fill();
    g.fillStyle = "rgba(240,190,140,0.35)"; g.beginPath(); ell(g, 0.05, 0.46, 0.42, 0.1); g.fill();
  }
  g.restore();
  g.beginPath(); headPath(g, st.head); g.lineWidth = st.lw; g.strokeStyle = ink; g.stroke();
});

/** cabelo da frente: calota com franja (desenho por estilo) + topete em raio; desliza com o giro da cabeça */
const hairTex = (st: Style, yaw: number, q: number) => canvasTex(`hr5-${st.id}-${yaw.toFixed(2)}`, 1.9, 1.9, q, (g) => {
  const ink = st.ink, dx = 0.26 * Math.sin(yaw), lw = Math.max(st.lw, 0.016);
  const tri = (t: number) => 2 * Math.abs(t - Math.floor(t + 0.5));
  const fr = (x: number) => { const u = x - dx;
    if (st.id === "v2") return -0.11 - 0.14 * tri(u * 3.3 + 0.25);
    if (st.id === "v3") return -0.11 - 0.15 * Math.pow(tri(u * 4.6 + 0.1), 0.7);
    if (st.id === "v4") return -0.25 + 0.028 * Math.sin(u * 6);
    return -0.255 + 0.07 * Math.abs(Math.sin(u * 6.5 + 0.4)); };
  const region = () => { g.moveTo(-0.95, -0.95); g.lineTo(0.95, -0.95); g.lineTo(0.95, fr(0.62)); for (let i = 60; i >= 0; i--) { const x = -0.62 + (1.24 * i) / 60; g.lineTo(x, fr(x)); } g.lineTo(-0.95, fr(-0.62)); g.closePath(); };
  // topete em raio (antes da calota, que cobre a base)
  g.save(); g.translate(dx * 0.7 + 0.02, st.head === "bean" ? -0.47 : -0.46); g.rotate(0.12 + yaw * 0.2);
  const bs = st.id === "v2" ? 1.35 : st.id === "v4" ? 0.85 : 1.1;
  g.beginPath(); bolt(g, bs); g.fillStyle = st.hair; g.fill(); g.lineWidth = lw * (st.id === "v3" ? 1.3 : 1); g.strokeStyle = ink; g.lineJoin = st.id === "v4" ? "round" : "miter"; g.stroke();
  if (st.id === "v3") { g.strokeStyle = "#fff"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(0.0, -0.05 * bs); g.lineTo(0.03, -0.12 * bs); g.stroke(); }
  g.restore(); g.lineJoin = "round";
  if (st.id === "v2") { // coroa espetada que sai da silhueta (só acima da franja)
    g.save(); g.beginPath(); region(); g.clip(); g.beginPath(); const n = 8, a0 = Math.PI * 1.02, a1 = Math.PI * 1.98;
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), am = a0 + (a1 - a0) * ((i + 0.5) / n);
      const p = [dx * 0.5 + Math.cos(a) * 0.5, -0.02 + Math.sin(a) * 0.5]; if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]);
      if (i < n) { const r = 0.64 + 0.06 * Math.sin(i * 2.3); g.lineTo(dx * 0.5 + Math.cos(am + 0.12) * r, -0.02 + Math.sin(am + 0.12) * r); } }
    g.lineTo(0.3, 0); g.lineTo(-0.3, 0); g.closePath(); g.fillStyle = st.hair; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.restore();
  }
  // sombra da franja na pele (shōnen: chapada; mangá: retícula)
  if (st.id === "v2" || st.id === "v3") {
    g.save(); g.beginPath(); headPath(g, st.head); g.clip(); g.translate(0.02, 0.055); g.beginPath(); region();
    g.fillStyle = st.id === "v2" ? st.shade : tone(g, 0.9, "#000", 0.0034); g.fill(); g.restore();
  }
  // calota
  const capK = st.id === "v2" ? 1.035 : 1.03;
  g.save(); g.beginPath(); region(); g.clip(); g.beginPath(); headPath(g, st.head, capK); g.fillStyle = st.hair; g.fill();
  // brilho do cabelo
  if (st.id === "v1") { g.strokeStyle = st.hairHi; g.globalAlpha = 0.75; g.lineWidth = 0.05; g.beginPath(); g.arc(dx * 0.6, 0.05, 0.4, Math.PI * 1.2, Math.PI * 1.55); g.stroke(); g.globalAlpha = 1; }
  if (st.id === "v2") { g.fillStyle = st.hairHi; g.beginPath(); g.moveTo(dx * 0.6 - 0.3, -0.39); for (let i = 0; i <= 8; i++) { const x = dx * 0.6 - 0.3 + i * 0.075; g.lineTo(x, i % 2 ? -0.3 : -0.36); } g.lineTo(dx * 0.6 + 0.3, -0.43); g.quadraticCurveTo(dx * 0.6, -0.47, dx * 0.6 - 0.3, -0.39); g.closePath(); g.fill(); }
  if (st.id === "v3") { g.strokeStyle = "#ffffff"; g.lineWidth = 0.012; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.2 + i * 0.085); g.beginPath(); g.moveTo(dx * 0.6 + Math.cos(a) * 0.36, Math.sin(a) * 0.36 - 0.02); g.lineTo(dx * 0.6 + Math.cos(a + 0.05) * 0.36, Math.sin(a + 0.05) * 0.36 + 0.03); g.stroke(); }
    g.strokeStyle = "#ffffff"; g.lineWidth = 0.004; for (let i = 0; i < 9; i++) { const x = -0.4 + i * 0.1 + dx; g.beginPath(); g.moveTo(x, -0.44); g.quadraticCurveTo(x + 0.03, -0.3, x + 0.01, -0.2); g.stroke(); } }
  if (st.id === "v4") { g.fillStyle = st.hairHi; g.beginPath(); ell(g, dx * 0.5 - 0.18, -0.38, 0.07, 0.03, -0.5); g.fill(); }
  g.restore();
  // contorno da calota: metade de dentro do traço da silhueta + linha da franja
  g.save(); g.beginPath(); region(); g.clip(); g.beginPath(); headPath(g, st.head, capK); g.lineWidth = lw * 2; g.strokeStyle = ink; g.stroke(); g.restore();
  g.save(); g.beginPath(); headPath(g, st.head, capK); g.clip(); g.beginPath(); for (let i = 0; i <= 60; i++) { const x = -0.62 + (1.24 * i) / 60; i ? g.lineTo(x, fr(x)) : g.moveTo(x, fr(x)); }
  g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.restore();
});

/** rosto (sem sobrancelhas): humor recortado na cabeça, olhos, boca, curativo, lágrimas, suor, veia, brilho */
const faceTex = (st: Style, e: Emo, yaw: number, q: number, decal = false) => canvasTex(`f5-${st.id}-${e.id}-${yaw.toFixed(2)}-${decal}`, 1.3, 1.3, q, (g) => {
  const S = sph(st, yaw), Ly = LAY[st.head], P = EYE_P[st.eye], ink = st.ink;
  g.save(); g.beginPath(); headPath(g, st.head); g.clip();
  if (e.gloom) { // desânimo: alto do rosto escuro + riscos verticais
    const gr = g.createLinearGradient(0, -0.5, 0, 0.0); const c = st.id === "v3" ? "0,0,0" : "72,44,150";
    gr.addColorStop(0, `rgba(${c},0.6)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(-0.7, -0.7, 1.4, 0.7);
    g.strokeStyle = st.id === "v3" ? "#000" : "rgba(40,22,110,0.75)"; g.lineWidth = 0.011;
    for (const [x, l] of [[-0.22, 0.2], [-0.13, 0.3], [-0.04, 0.24], [0.05, 0.32], [0.14, 0.25], [0.23, 0.18]] as [number, number][]) { g.beginPath(); g.moveTo(x + yaw * 0.2, -0.5); g.lineTo(x + yaw * 0.2, -0.5 + l); g.stroke(); }
  }
  if (e.shadow) { // bronca: sombra baixando sobre os olhos
    const yb = Ly.eyeY + 0.09;
    if (st.id === "v3") { g.fillStyle = tone(g, 2.2, "#000"); g.fillRect(-0.7, -0.7, 1.4, yb + 0.7); g.strokeStyle = "#000"; g.lineWidth = 0.006; for (let i = 0; i < 30; i++) { const x = -0.5 + i * 0.035; g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x - 0.05, yb); g.stroke(); } }
    else if (st.id === "v2") { g.fillStyle = "rgba(25,10,40,0.62)"; g.beginPath(); g.moveTo(-0.7, -0.7); g.lineTo(0.7, -0.7); for (let i = 0; i <= 14; i++) { const x = 0.7 - i * 0.1; g.lineTo(x, yb + (i % 2 ? 0.04 : -0.02)); } g.closePath(); g.fill(); }
    else { const gr = g.createLinearGradient(0, -0.5, 0, yb); const c = st.id === "v4" ? "90,40,120" : "40,24,110"; gr.addColorStop(0, `rgba(${c},0.68)`); gr.addColorStop(1, `rgba(${c},0.42)`); g.fillStyle = gr; g.fillRect(-0.7, -0.7, 1.4, yb + 0.7); }
  }
  if (e.blush) { // vergonha: faixa de rubor atravessando o nariz + riscos
    const b = S(0, Ly.eyeY + 0.13), by = Ly.eyeY + 0.13;
    if (st.id !== "v3") { g.fillStyle = st.blush; g.globalAlpha = st.id === "v2" ? 0.55 : 0.6; g.beginPath(); ell(g, b.x, by, 0.29, 0.075); g.fill(); g.globalAlpha = 1; }
    else { g.fillStyle = tone(g, 2.0, "#000", 0.0034); g.beginPath(); ell(g, b.x, by, 0.29, 0.07); g.fill(); }
    g.strokeStyle = st.id === "v1" ? "#e0457a" : st.id === "v2" ? "#c8102e" : st.id === "v4" ? "#e46a8c" : "#000"; g.lineWidth = st.id === "v3" ? 0.008 : 0.012;
    for (let i = 0; i < 9; i++) { const xx = b.x - 0.24 + i * 0.06; g.beginPath(); g.moveTo(xx + 0.02, by - 0.045); g.lineTo(xx - 0.015, by + 0.045); g.stroke(); }
  }
  g.restore();
  // curativo na bochecha (lado esquerdo da tela)
  { const b = S(-0.62, Ly.eyeY + 0.15), by = Ly.eyeY + 0.15;
    g.save(); g.translate(b.x, by); g.scale(b.c, 1); g.rotate(-0.55);
    const band = () => rrect(g, -0.07, -0.024, 0.14, 0.048, 0.022);
    fillStroke(g, band, st.id === "v3" ? "#ffffff" : "#f4cf9a", Math.max(0.008, st.lwi * 0.8), ink);
    g.fillStyle = st.id === "v3" ? "#ffffff" : "#fbe5c2"; g.beginPath(); rrect(g, -0.024, -0.02, 0.048, 0.04, 0.008); g.fill(); g.lineWidth = Math.max(0.006, st.lwi * 0.55); g.stroke();
    g.fillStyle = ink; for (const xx of [-0.05, 0.05]) { g.beginPath(); ell(g, xx, 0, 0.005, 0.005); g.fill(); } g.restore(); }
  // olhos (+ olheiras, lágrimas)
  for (const s of [-1, 1]) {
    const { x, c } = S(s * P.th, Ly.eyeY);
    if (e.bags) { g.save(); g.translate(x, Ly.eyeY); g.scale(c, 1); const rx = P.rx * (st.eye === "bean" ? 1.8 : 1), ry = P.ry * (st.eye === "bean" ? 1.6 : 1);
      g.strokeStyle = st.id === "v3" ? "#000" : "#6a52c4"; g.lineWidth = st.lwi * 0.9;
      for (const k of [1, 1.35]) { g.beginPath(); g.ellipse(0, ry * 0.25, rx * 1.05 * k, ry * 0.95 * k, 0, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke(); }
      if (st.id !== "v3") { g.fillStyle = "rgba(150,120,220,0.35)"; g.beginPath(); g.ellipse(0, ry * 0.3, rx * 1.1, ry * 1.05, 0, 0.1 * Math.PI, 0.9 * Math.PI); g.fill(); } g.restore(); }
    drawEye(g, st, e, s, x, Ly.eyeY, c);
    if (e.tears) { // rios de lágrima descendo
      const w = st.eye === "bean" ? 0.06 : 0.05, x0 = x + s * (st.eye === "bean" ? 0 : P.rx * 0.55) * c, y0 = Ly.eyeY + (st.eye === "bean" ? 0.0 : P.ry * 0.25);
      g.save(); const p = () => { g.moveTo(x0 - w / 2, y0); for (let i = 0; i <= 10; i++) { const t = i / 10; g.lineTo(x0 - w / 2 + s * 0.04 * t + Math.sin(t * 9) * 0.008, y0 + t * 0.52); }
        for (let i = 10; i >= 0; i--) { const t = i / 10; g.lineTo(x0 + w / 2 + s * 0.06 * t + Math.sin(t * 9 + 1) * 0.008, y0 + t * 0.52); } g.closePath(); };
      g.beginPath(); p(); g.fillStyle = st.tear; g.globalAlpha = st.id === "v3" ? 1 : 0.92; g.fill(); g.globalAlpha = 1; g.lineWidth = st.lwi * 0.9; g.strokeStyle = ink; g.stroke();
      g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(x0 - w * 0.15, y0 + 0.05); g.lineTo(x0 - w * 0.1 + s * 0.02, y0 + 0.3); g.stroke(); g.restore();
    }
  }
  const m = S(0, Ly.mouthY);
  drawMouth(g, st, e, m.x, Ly.mouthY, 0.7 + 0.3 * m.c);
  if (e.vein) { const v = S(0.62, -0.26), cx = v.x, cy = -0.26; g.save(); g.translate(cx, cy); g.scale(0.9, 0.9);
    const draw = () => { for (let i = 0; i < 4; i++) { g.save(); g.rotate((i * Math.PI) / 2); g.beginPath(); g.moveTo(0.024, -0.082); g.quadraticCurveTo(0.026, -0.026, 0.082, -0.024); g.stroke(); g.restore(); } };
    g.lineCap = "round"; g.strokeStyle = st.id === "v3" ? "#000" : "#7a1426"; g.lineWidth = 0.038; draw(); g.strokeStyle = st.id === "v3" ? "#fff" : "#f0384c"; g.lineWidth = 0.02; draw(); g.restore(); }
  if (!decal) faceExtras(g, st, e, yaw);
});
/** suor e brilho (ficam fora do decalque da cabeça 3D: no V5 vão para a camada de marcas da frente) */
const faceExtras = (g: G, st: Style, e: Emo, yaw: number) => {
  const sw: [number, number, number][] = [[0.43, -0.22, 1.0], [-0.47, -0.08, 0.8], [0.5, 0.06, 0.75]];
  for (let i = 0; i < (e.sweat ?? 0); i++) { const [x, y, s] = sw[i]; dropShape(g, st, x + yaw * 0.05, y, s); }
  if (e.spark) { const x = 0.43 + yaw * 0.1, y = -0.06; star4(g, x, y, 0.075, st.id === "v3" ? "#ffffff" : "#fff6b0", st.ink, st.lwi * 0.8); star4(g, x + 0.08, y - 0.08, 0.035, "#ffffff", st.ink, st.lwi * 0.6); }
};
/** o queixo que cai (borracha): continua a boca do decalque abaixo da cabeça, com o queixo em volta; topo = 0,3 abaixo do centro */
const jawTex = (st: Style, q: number) => canvasTex(`jw5-${st.id}`, 0.5, 0.6, q, (g) => {
  const lw = st.lwi * 1.7 * 1.15, ink = st.ink;
  const outer = () => { g.moveTo(-0.19, -0.3); g.lineTo(-0.19, 0.1); g.quadraticCurveTo(-0.19, 0.29, 0, 0.29); g.quadraticCurveTo(0.19, 0.29, 0.19, 0.1); g.lineTo(0.19, -0.3); };
  const side = () => { g.moveTo(-0.13, -0.32); g.lineTo(-0.13, 0.1); g.quadraticCurveTo(-0.13, 0.22, 0, 0.22); g.quadraticCurveTo(0.13, 0.22, 0.13, 0.1); g.lineTo(0.13, -0.32); };
  g.beginPath(); outer(); g.closePath(); g.fillStyle = "#e4def8"; g.fill(); // queixo esticado (pele na sombra)
  g.lineWidth = lw; g.strokeStyle = ink; g.beginPath(); outer(); g.stroke();
  g.beginPath(); side(); g.closePath(); g.fillStyle = st.mouthC; g.fill();
  g.save(); g.beginPath(); side(); g.closePath(); g.clip(); g.fillStyle = "#f07c98"; g.beginPath(); ell(g, 0, 0.17, 0.1, 0.07); g.fill(); g.restore();
  g.beginPath(); side(); g.stroke();
});
/** gota de suor e brilho soltos (o V5 animado desenha estes como partes próprias, para escorrer e piscar) */
export const sweatTex = (st: Style, q: number) => canvasTex(`sw5-${st.id}`, 0.3, 0.3, q, (g) => dropShape(g, st, 0, 0, 1.25));
export const sparkTex = (st: Style, q: number) => canvasTex(`sp5-${st.id}`, 0.4, 0.4, q, (g) => { star4(g, -0.02, 0.03, 0.12, "#fff6b0", st.ink, st.lwi * 1.1); star4(g, 0.12, -0.11, 0.055, "#ffffff", st.ink, st.lwi * 0.8); });
const browTex = (st: Style, e: Emo, yaw: number, q: number) => canvasTex(`b5-${st.id}-${e.id}-${yaw.toFixed(2)}`, 1.3, 1.3, q, (g) => {
  const S = sph(st, yaw), Ly = LAY[st.head], P = EYE_P[st.eye];
  const ry = e.eye === "dot" ? (st.eye === "rubber" ? 0.17 : P.ry * 1.22) : P.ry;
  for (const s of [-1, 1]) {
    const up = s > 0 ? e.browUp ?? 0 : 0, by = Ly.eyeY - ry - (st.eye === "bean" ? 0.06 : 0.075) - (e.browY ?? 0) - up;
    const B = S(s * (P.th + 0.02), by);
    drawBrow(g, st, s, B.x, by, B.c, e.brow + (up ? 14 : 0));
  }
});

/** marcas atrás da cabeça (raios de choque, aura de fogo, explosão de alegria, linhas de foco do mangá, contorno tremido) */
const marksBackTex = (st: Style, e: Emo, q: number) => canvasTex(`mb5-${st.id}-${e.id}`, 2.6, 2.6, q, (g) => {
  const ink = st.ink, fx = st.id === "v3" && e.fx && e.fx !== "shake" && e.fx !== "stars" ? "focus" : e.fx;
  if (fx === "focus" && st.id === "v3") { g.fillStyle = ink; for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2 + (i % 3) * 0.03, r0 = 0.64 + (i % 4) * 0.05, r1 = 0.86 + (i % 5) * 0.025, w = 0.007 + (i % 3) * 0.004, ca = Math.cos(a), sa = Math.sin(a);
      g.beginPath(); g.moveTo(ca * r0 - sa * w * 0.1, sa * r0 + ca * w * 0.1); g.lineTo(ca * r1 - sa * w, sa * r1 + ca * w); g.lineTo(ca * r1 + sa * w, sa * r1 - ca * w); g.closePath(); g.fill(); } return; }
  if (fx === "radial") { g.fillStyle = ink; for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.5 + (i - 6.5) * 0.3, r0 = 0.64, L = 0.16 + 0.08 * ((i * 5) % 4) / 3, w = 0.024, ca = Math.cos(a), sa = Math.sin(a);
      g.beginPath(); g.moveTo(ca * r0 - sa * w * 0.2, sa * r0 + ca * w * 0.2); g.lineTo(ca * (r0 + L) - sa * w, sa * (r0 + L) + ca * w); g.lineTo(ca * (r0 + L) + sa * w, sa * (r0 + L) - ca * w); g.lineTo(ca * r0 + sa * w * 0.2, sa * r0 - ca * w * 0.2); g.closePath(); g.fill(); } }
  if (fx === "stars") { g.fillStyle = st.id === "v3" ? "rgba(0,0,0,0.13)" : "rgba(255,214,80,0.55)"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = a + 0.16; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 0.8, Math.sin(a) * 0.8); g.lineTo(Math.cos(b) * 0.8, Math.sin(b) * 0.8); g.closePath(); g.fill(); } }
  if (fx === "fire") { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.112), r = 0.5; const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.9 - 0.05;
      g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2); flame(g, 0, 0, 0.13, 0.42 + 0.1 * (i % 2), "#ff6a1a", "#ffd23a"); g.restore(); } }
  if (fx === "shake") { g.save(); g.globalAlpha = 0.45; g.strokeStyle = ink; g.lineWidth = Math.max(0.012, st.lw * 0.8); for (const d of [-0.035, 0.035]) { g.save(); g.translate(d, 0); g.beginPath(); headPath(g, st.head, 1.0); g.stroke(); g.restore(); } g.restore(); }
});
const marksFrontTex = (st: Style, e: Emo, q: number) => canvasTex(`mf5-${st.id}-${e.id}`, 2.6, 2.6, q, (g) => {
  const ink = st.ink;
  if (e.fx === "shake") { g.strokeStyle = ink; g.lineWidth = Math.max(0.014, st.lw * 0.9); g.lineCap = "round";
    for (const s of [-1, 1]) for (const k of [0, 1, 2]) { const r = 0.62 + k * 0.06; g.beginPath(); g.arc(0, 0, r, s > 0 ? -0.35 + k * 0.05 : Math.PI - 0.35 + k * 0.05, s > 0 ? 0.35 - k * 0.05 : Math.PI + 0.35 - k * 0.05); g.stroke(); } }
  if (e.fx === "stars") for (const [x, y, r] of [[-0.66, -0.42, 0.11], [0.7, -0.5, 0.09], [-0.5, -0.72, 0.06], [0.55, -0.82, 0.07]] as [number, number, number][]) star4(g, x, y, r, st.id === "v3" ? "#fff" : "#ffe060", ink, Math.max(0.01, st.lwi));
  if (st.mode === "toon") faceExtras(g, st, e, 0);
});

// ---------------- corpo 2D ----------------
const torsoPath = (g: G, st: Style, sx: number) => {
  if (st.head === "bean") { g.moveTo(-0.2 * sx, -0.47); g.bezierCurveTo(-0.52 * sx, -0.45, -0.62 * sx, 0.1, -0.52 * sx, 0.45); g.lineTo(0.52 * sx, 0.45); g.bezierCurveTo(0.62 * sx, 0.1, 0.52 * sx, -0.45, 0.2 * sx, -0.47); g.closePath(); return; }
  g.moveTo(-0.22 * sx, -0.47); g.quadraticCurveTo(-0.48 * sx, -0.46, -0.53 * sx, -0.2); g.quadraticCurveTo(-0.58 * sx, 0.1, -0.56 * sx, 0.45); g.lineTo(0.56 * sx, 0.45);
  g.quadraticCurveTo(0.58 * sx, 0.1, 0.53 * sx, -0.2); g.quadraticCurveTo(0.48 * sx, -0.46, 0.22 * sx, -0.47); g.closePath();
};
const torsoTex = (st: Style, yaw: number, q: number) => canvasTex(`t5-${st.id}-${yaw.toFixed(2)}`, 1.5, 1.2, q, (g) => {
  const ink = st.ink, sx = 1 - 0.1 * Math.abs(Math.sin(yaw)), dx = 0.22 * Math.sin(yaw), lw = Math.max(st.lw, 0.016), lwi = st.lwi;
  const body = () => torsoPath(g, st, sx);
  g.beginPath(); body(); g.fillStyle = st.top; g.fill();
  bodyShade(g, st, body, -0.6, 0.6, -0.5, 0.5);
  g.save(); g.beginPath(); body(); g.clip();
  fillStroke(g, () => { g.moveTo(-0.3 + dx, -0.5); g.quadraticCurveTo(dx, -0.16, 0.3 + dx, -0.5); g.quadraticCurveTo(dx, -0.3, -0.3 + dx, -0.5); }, st.topD, lwi * 1.2, ink); // gola do capuz
  fillStroke(g, () => rrect(g, -0.3 + dx, 0.08, 0.6, 0.24, 0.09), st.topD, lwi * 1.2, ink); // bolso
  fillStroke(g, () => rrect(g, -0.62, 0.36, 1.24, 0.1, 0.03), st.topD, lwi * 1.2, ink); // barra
  g.strokeStyle = st.cord; g.lineWidth = 0.024; g.beginPath(); g.moveTo(-0.07 + dx, -0.36); g.quadraticCurveTo(-0.09 + dx, -0.24, -0.085 + dx, -0.13); g.moveTo(0.07 + dx, -0.36); g.quadraticCurveTo(0.095 + dx, -0.24, 0.09 + dx, -0.12); g.stroke();
  if (st.id === "v3") { g.strokeStyle = ink; g.lineWidth = 0.006; g.beginPath(); g.moveTo(-0.07 + dx - 0.013, -0.36); g.lineTo(-0.085 + dx - 0.013, -0.13); g.moveTo(-0.07 + dx + 0.013, -0.36); g.lineTo(-0.085 + dx + 0.013, -0.13); g.moveTo(0.07 + dx - 0.013, -0.36); g.lineTo(0.09 + dx - 0.013, -0.12); g.moveTo(0.07 + dx + 0.013, -0.36); g.lineTo(0.09 + dx + 0.013, -0.12); g.stroke(); }
  for (const [x, y] of [[-0.085, -0.12], [0.09, -0.11]]) fillStroke(g, () => rrect(g, x + dx - 0.02, y - 0.01, 0.04, 0.055, 0.016), st.id === "v3" ? "#fff" : "#fff6ea", lwi * 0.9, ink);
  g.save(); g.translate(0.26 + dx, -0.08); g.scale(0.55, 0.55); g.beginPath(); bolt(g, 1); g.fillStyle = st.id === "v3" ? "#ffffff" : st.cord; g.fill(); g.lineWidth = lwi * 1.6; g.strokeStyle = ink; g.stroke(); g.restore(); // raio no peito
  g.strokeStyle = st.topD; g.lineWidth = lwi * 1.1; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.5 * sx, -0.18); g.quadraticCurveTo(s * 0.42 * sx, -0.1, s * 0.44 * sx, 0.0); g.stroke(); }
  g.restore();
  g.beginPath(); body(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
});
const hoodTex = (st: Style, q: number) => canvasTex(`hd5-${st.id}`, 1.4, 0.8, q, (g) => {
  const lw = Math.max(st.lw, 0.016);
  fillStroke(g, () => ell(g, 0, 0, 0.52, 0.27), st.top, lw, st.ink); fillStroke(g, () => ell(g, 0, -0.04, 0.4, 0.16), st.topD, st.lwi, st.ink);
});
const upperTex = (st: Style, q: number) => canvasTex(`ua5-${st.id}`, 0.3, 0.5, q, (g) => {
  const p = () => rrect(g, -0.1, -0.22, 0.2, 0.44, 0.1); g.beginPath(); p(); g.fillStyle = st.top; g.fill(); bodyShade(g, st, p, -0.1, 0.1, -0.22, 0.22);
  g.beginPath(); p(); g.lineWidth = Math.max(st.lw, 0.016); g.strokeStyle = st.ink; g.stroke();
});
const foreTex = (st: Style, q: number) => canvasTex(`fa5-${st.id}`, 0.3, 0.52, q, (g) => {
  const p = () => rrect(g, -0.095, -0.23, 0.19, 0.45, 0.09); g.beginPath(); p(); g.fillStyle = st.top; g.fill(); bodyShade(g, st, p, -0.095, 0.095, -0.23, 0.22);
  fillStroke(g, () => rrect(g, -0.1, 0.13, 0.2, 0.09, 0.04), st.topD, st.lwi, st.ink);
  g.beginPath(); p(); g.lineWidth = Math.max(st.lw, 0.016); g.strokeStyle = st.ink; g.stroke();
});
/** mão (dedos para cima no canvas = para longe do braço): aberta (luva com polegar) ou punho */
const handTex = (st: Style, kind: "open" | "fist", q: number) => canvasTex(`hn5-${st.id}-${kind}`, 0.34, 0.34, q, (g) => {
  const ink = st.ink, lw = Math.max(st.lw, 0.016), skin = st.skin;
  const shadeFill = () => { if (st.mode === "soft") { const gr = g.createLinearGradient(-0.1, -0.12, 0.12, 0.14); gr.addColorStop(0, skin); gr.addColorStop(0.55, skin); gr.addColorStop(1, st.shade); return gr; } return skin; };
  if (kind === "open") {
    const parts = [() => rrect(g, -0.1, -0.06, 0.2, 0.17, 0.08), () => ell(g, -0.06, -0.075, 0.038, 0.06), () => ell(g, 0.0, -0.09, 0.04, 0.065), () => ell(g, 0.06, -0.075, 0.038, 0.06), () => ell(g, 0.11, 0.02, 0.035, 0.05, -0.6)];
    g.strokeStyle = ink; g.lineWidth = lw * 2; for (const p of parts) { g.beginPath(); p(); g.stroke(); }
    g.fillStyle = shadeFill(); for (const p of parts) { g.beginPath(); p(); g.fill(); }
    g.lineWidth = st.lwi * 0.9; for (const x of [-0.03, 0.03]) { g.beginPath(); g.moveTo(x, -0.11); g.lineTo(x, -0.05); g.stroke(); }
  } else {
    const p = () => rrect(g, -0.105, -0.09, 0.21, 0.19, 0.075);
    fillStroke(g, p, shadeFill(), lw, ink);
    if (st.mode === "cel") { g.save(); g.beginPath(); p(); g.clip(); g.fillStyle = st.shade; g.fillRect(0.04, -0.1, 0.1, 0.22); g.restore(); g.beginPath(); p(); g.lineWidth = lw; g.stroke(); }
    if (st.mode === "tone") { g.save(); g.beginPath(); p(); g.clip(); g.fillStyle = tone(g, 1.4); g.fillRect(0.04, -0.1, 0.1, 0.22); g.restore(); }
    g.lineWidth = st.lwi; g.strokeStyle = ink; for (const x of [-0.035, 0.035]) { g.beginPath(); g.moveTo(x, -0.09); g.lineTo(x, -0.04); g.stroke(); }
    fillStroke(g, () => { g.moveTo(-0.1, 0.0); g.quadraticCurveTo(-0.02, -0.03, 0.06, 0.01); g.quadraticCurveTo(0.02, 0.05, -0.1, 0.05); g.closePath(); }, skin, st.lwi, ink); // polegar dobrado
  }
});
const legsTex = (st: Style, yaw: number, q: number) => canvasTex(`lg5-${st.id}-${yaw.toFixed(2)}`, 0.9, 0.8, q, (g) => {
  const lw = Math.max(st.lw, 0.016), d = 0.07 * Math.sin(yaw);
  for (const s of [-1, 1]) {
    fillStroke(g, () => rrect(g, s * 0.16 - 0.1, -0.4, 0.2, 0.58, 0.07), st.legs, lw, st.ink);
    fillStroke(g, () => ell(g, s * 0.18 + d, 0.24, 0.15, 0.085), "#ffffff", lw, st.ink);
    g.fillStyle = st.cord; g.fillRect(s * 0.18 + d - 0.13, 0.27, 0.26, 0.022);
  }
});

// ---------------- boneco 2D ----------------
/** camada de animação do V5 (tudo opcional; sem ela o boneco fica no preset da emoção): ângulos contínuos para interpolar
 *  com mola entre emoções, achata/estica, tremor, movimento secundário do topete e dos cordões, sobrancelha saltando */
export type HeroAnim = {
  arms?: [Arm, Arm]; point?: [boolean, boolean]; jolt?: number; drop?: number; tilt?: number; look?: number; nod?: number;
  body?: V3; lean?: number; breath?: number; tuft?: number; cords?: [number, number]; brow?: number;
  marksK?: [number, number]; marksR?: number; extra?: React.ReactNode;
  /** borracha: comprimento de cada braço (1 = normal; estica na antecipação e passa do ponto), achata/estica o corpo
   *  inteiro a partir do assento (+ estica, − achata), queixo caindo (escala do queixo, 0–1,2) */
  armLen?: [number, number]; sq?: number; jaw?: number;
};
export type HeroP = { st: Style; e: Emo; pos: V3; k: number; ry?: number; cam?: V3; yaw?: number; q?: number; full?: boolean; an?: HeroAnim };
const Z = (n: number) => n * 0.01;
const armGeo = (s: number, a: Arm, drop: number, yaw: number) => {
  const [sh, el, hand, front] = a, far = s * yaw > 0.2;
  return { x: s * 0.4 * (1 - 0.2 * Math.abs(Math.sin(yaw))) + 0.06 * Math.sin(yaw), y: -0.64 + drop * 0.7, rs: s * sh, re: s * el, hand, front: !!front, far };
};
const Heroi2D: React.FC<HeroP> = ({ st, e, pos, k, ry, cam, yaw = 0, q = 600, full }) => {
  const r = ry ?? (cam ? Math.atan2(cam[0] - pos[0], cam[2] - pos[2]) : 0);
  const hy = yaw + (e.look ?? 0) * 0.62, j = (e.jolt ?? 0) * st.rubber, drop = e.drop ?? 0, hk = st.headK, bk = st.bodyK;
  const arms = [-1, 1].map((s, i) => {
    const A = armGeo(s, e.arms[i], drop, yaw), z = A.front ? Z(10) : A.far ? Z(2.5) : Z(5), o = A.front ? 10 : A.far ? 3.5 : 5;
    return (
      <group key={`a${s}`} position={[A.x, A.y, z]} rotation={[0, 0, A.rs]}>
        <Part t={upperTex(st, q)} w={0.3} h={0.5} y={-0.17} sx={s} o={o} />
        <group position={[0, -0.36, Z(0.3)]} rotation={[0, 0, A.re]}>
          <Part t={foreTex(st, q)} w={0.3} h={0.52} y={-0.19} sx={s} o={o + 0.1} />
          <Part t={handTex(st, A.hand, q)} w={0.34} h={0.34} y={-0.44} z={Z(0.3)} rot={Math.PI} sx={-s} o={o + 0.2} />
        </group>
      </group>);
  });
  return (
    <group position={pos} rotation={[0, r, 0]} scale={k}>
      <group position={[0, -0.48, 0]} scale={bk}><group position={[0, 0.48, 0]}>
        <Part t={hoodTex(st, q)} w={1.4} h={0.8} x={-0.15 * Math.sin(yaw)} y={-0.42} z={Z(1)} o={2} />
        {full ? <Part t={legsTex(st, yaw, q)} w={0.9} h={0.8} y={-1.66} z={Z(2)} o={3} /> : null}
        <Part t={torsoTex(st, yaw, q)} w={1.5} h={1.2} y={-0.95} z={Z(3)} o={4} />
        {arms}
      </group></group>
      <group position={[0, -0.48 - drop, 0]} rotation={[0, 0, e.tilt ?? 0]} scale={[hk * (1 - 0.45 * j), hk * (1 + j), 1]}><group position={[0, 0.48, 0]}>
        <Part t={marksBackTex(st, e, Math.min(q, 700))} w={2.6} h={2.6} z={Z(0)} o={1} />
        <Part t={headTex(st, q)} w={1.3} h={1.3} z={Z(6)} o={6} />
        <Part t={faceTex(st, e, hy, q)} w={1.3} h={1.3} z={Z(7)} o={7} />
        <Part t={hairTex(st, hy, q)} w={1.9} h={1.9} z={Z(8)} o={8} />
        <Part t={browTex(st, e, hy, q)} w={1.3} h={1.3} z={Z(9)} o={9} />
        <Part t={marksFrontTex(st, e, Math.min(q, 700))} w={2.6} h={2.6} z={Z(12)} o={12} />
      </group></group>
    </group>
  );
};

// ---------------- boneco 3D (V5): malha toon + contorno de casca invertida, rosto em decalque ----------------
const gradMap = (() => { const t = new THREE.DataTexture(new Uint8Array([70, 150, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toonC = new Map<string, THREE.MeshToonMaterial>(), olC = new Map<string, THREE.MeshBasicMaterial>();
const toon = (c: string) => { let m = toonC.get(c); if (!m) { m = new THREE.MeshToonMaterial({ color: c, gradientMap: gradMap }); toonC.set(c, m); } return m; };
const olMat = (c: string) => { let m = olC.get(c); if (!m) { m = new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide }); olC.set(c, m); } return m; };
const GEO = {
  head: new THREE.SphereGeometry(0.5, 48, 32),
  hair: new THREE.SphereGeometry(0.515, 48, 20, 0, Math.PI * 2, 0, 1.16),
  torso: new THREE.LatheGeometry([[0.001, -0.46], [0.4, -0.46], [0.43, -0.38], [0.42, -0.1], [0.37, 0.15], [0.27, 0.36], [0.12, 0.44], [0.001, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)), 32),
  hood: new THREE.TorusGeometry(0.27, 0.085, 12, 36),
  upper: new THREE.CapsuleGeometry(0.085, 0.24, 6, 14),
  fore: new THREE.CapsuleGeometry(0.08, 0.26, 6, 14),
  cuff: new THREE.CylinderGeometry(0.095, 0.095, 0.07, 18),
  ball: new THREE.SphereGeometry(0.11, 20, 14),
  leg: new THREE.CapsuleGeometry(0.1, 0.32, 6, 14),
  box: new THREE.BoxGeometry(1, 1, 1),
  cord: new THREE.CylinderGeometry(0.013, 0.013, 0.22, 8),
  finger: new THREE.CapsuleGeometry(0.036, 0.13, 6, 12),
  bolt: (() => { const sh = new THREE.Shape(); const P: [number, number][] = [[-0.05, 0.02], [0.015, -0.15], [-0.035, -0.14], [0.06, -0.33], [0.045, -0.18], [0.1, -0.19], [0.035, 0.02]];
    P.forEach(([x, y], i) => (i ? sh.lineTo(x * 1.1, -y * 1.1) : sh.moveTo(x * 1.1, -y * 1.1))); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: false }); g.translate(0, 0, -0.035); return g; })(),
};
/** casca da frente da esfera com UV planar (x, y) → o canvas do rosto (1,3 × 1,3 unidades) cai certo na cabeça */
const shellGeo = (r: number) => { const g = new THREE.SphereGeometry(r, 64, 48, 0, Math.PI); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.3 + 0.5, p.getY(i) / 1.3 + 0.5); uv.needsUpdate = true; return g; };
const FACE_GEO = shellGeo(0.506), BROW_GEO = shellGeo(0.53);
const decalC = new Map<THREE.Texture, THREE.MeshBasicMaterial>();
const decal = (t: THREE.Texture) => { let m = decalC.get(t); if (!m) { m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, alphaTest: 0.02 }); decalC.set(t, m); } return m; };
/** espessura do contorno (borracha: traço mais grosso) */
const OlK = React.createContext(1);
const TM: React.FC<{ geo: THREE.BufferGeometry; c: string; ink: string; ol?: number; p?: V3; r?: V3; s?: V3 }> = ({ geo, c, ink, ol = 1.06, p, r, s }) => {
  const k = React.useContext(OlK);
  return (
    <group position={p} rotation={r} scale={s}>
      <mesh geometry={geo} material={toon(c)} castShadow />
      <mesh geometry={geo} material={olMat(ink)} scale={1 + (ol - 1) * k} />
    </group>
  );
};
/** peça virada para fora da cabeça na direção n (eixo Y da geometria → n) */
const Out: React.FC<{ n: V3; d: number; children: React.ReactNode }> = ({ n, d, children }) => {
  const v = new THREE.Vector3(...n).normalize(), qt = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
  return <group position={[v.x * d, v.y * d, v.z * d]} quaternion={qt}>{children}</group>;
};
const GEO2 = {
  strap: new THREE.TorusGeometry(0.445, 0.03, 10, 64), band: new THREE.TorusGeometry(0.448, 0.042, 10, 64),
  lens: new THREE.CylinderGeometry(0.1, 0.1, 0.07, 28), glass: new THREE.CylinderGeometry(0.076, 0.076, 0.08, 28),
  scarf: new THREE.TorusGeometry(0.28, 0.125, 14, 40),
};
/** acessórios de borracha na cabeça (giram com ela): óculos de corrida na testa, ou faixa com duas pontas soltas */
const HeadAcc: React.FC<{ st: Style; sway: number }> = ({ st, sway }) => {
  const R = st.rub!, ink = st.ink;
  if (R.acc === "oculos") return (<>
    <group position={[0, 0.3, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]} scale={[0.93, 1, 1]}><TM geo={GEO2.strap} c="#2a2445" ink={ink} ol={1.05} /></group>
    {[-1, 1].map((s) => <Out key={s} n={[s * 0.2, 0.26, 0.39]} d={0.56}>
      <TM geo={GEO2.lens} c={st.cord} ink={ink} ol={1.1} /><mesh geometry={GEO2.glass} material={toon("#8fe8ff")} />
      <mesh geometry={GEO.ball} material={toon("#ffffff")} position={[-s * 0.03, 0.045, -0.03]} scale={[0.18, 0.05, 0.12]} /></Out>)}
  </>);
  if (R.acc === "faixa") return (<>
    <group position={[0, 0.3, 0]} rotation={[Math.PI / 2 + 0.1, 0, 0]} scale={[0.93, 1, 1]}><TM geo={GEO2.band} c={st.cord} ink={ink} ol={1.06} /></group>
    <group position={[0.4, 0.3, -0.12]}>
      <TM geo={GEO.ball} c={st.cord} ink={ink} ol={1.12} s={[0.6, 0.6, 0.6]} />
      {([[-1.95, 0.5], [-2.45, 0.42]] as [number, number][]).map(([a, L], i) => <group key={i} rotation={[0, 0, a + sway * (1 + i * 0.4)]}>
        <TM geo={GEO.box} c={st.cord} ink={ink} ol={1.1} p={[0, L / 2, 0]} s={[0.085, L, 0.02]} />
        {[-1, 0, 1].map((k) => <TM key={k} geo={GEO.box} c={st.cord} ink={ink} ol={1.12} p={[k * 0.026, L + 0.03, 0]} r={[0, 0, k * 0.25]} s={[0.022, 0.07, 0.018]} />)}
      </group>)}
    </group>
  </>);
  return null;
};
const Heroi3D: React.FC<HeroP> = ({ st, e, pos, k, ry, cam, yaw = 0, q = 600, full, an = {} }) => {
  const r = ry ?? (cam ? Math.atan2(cam[0] - pos[0], cam[2] - pos[2]) : 0);
  const look = an.look ?? (e.look ?? 0) * 0.62, j = an.jolt ?? (e.jolt ?? 0) * st.rubber, drop = an.drop ?? e.drop ?? 0, ink = st.ink;
  const tilt = an.tilt ?? e.tilt ?? 0, armsP = an.arms ?? e.arms, br = an.breath ?? 0, mk = an.marksK ?? [1, 1];
  const R = st.rub, hk = R?.hand ?? 1, tw = R?.torsoW ?? 1, th = R?.torsoH ?? 1, L = R?.leg ?? 1, hs = R?.head ?? 1, sq = an.sq ?? 0;
  const hip = -0.95 - 0.46 * th;
  const arms = [-1, 1].map((s, i) => {
    const A = armGeo(s, armsP[i], drop, 0), z = A.front ? 0.34 : 0.04, pt = an.point?.[i], a = (R?.arm ?? 1) * (an.armLen?.[i] ?? 1);
    const ax = A.x * (0.55 + 0.45 * tw), hy = -0.44 * a - 0.05 * (hk - 1);
    return (
      <group key={`a${s}`} position={[ax, A.y, z]} rotation={[0, 0, A.rs]}>
        <TM geo={GEO.upper} c={st.top} ink={ink} p={[0, -0.18 * a, 0]} s={[1, a, 1]} ol={1.08} />
        <group position={[0, -0.36 * a, 0.02]} rotation={[0, 0, A.re]}>
          <TM geo={GEO.fore} c={R?.rolled ? st.skin : st.top} ink={ink} p={[0, -0.18 * a, 0]} s={[R?.rolled ? 0.85 : 1, a, R?.rolled ? 0.85 : 1]} ol={1.08} />
          {R?.rolled ? <TM geo={GEO.cuff} c={st.topD} ink={ink} p={[0, -0.03, 0]} s={[1.18, 1.5, 1.18]} ol={1.1} /> : <TM geo={GEO.cuff} c={st.topD} ink={ink} p={[0, -0.33 * a, 0]} ol={1.1} />}
          <group position={[0, hy, 0]} scale={hk}>
          <TM geo={GEO.ball} c={st.skin} ink={ink} s={A.hand === "fist" || pt ? [1.05, 0.95, 0.95] : [1, 1.12, 0.7]} ol={1.1} />
          {A.hand === "open" && !pt ? <TM geo={GEO.ball} c={st.skin} ink={ink} p={[-s * 0.1, 0.04, 0.02]} s={[0.38, 0.5, 0.38]} ol={1.15} /> : null}
          {pt ? <TM geo={GEO.finger} c={st.skin} ink={ink} p={[s * 0.02, -0.16, 0.03]} ol={1.14} /> : null}
          </group>
        </group>
      </group>);
  });
  return (
    <OlK.Provider value={R?.ol ?? 1}>
    <group position={pos} rotation={[0, r + yaw, 0]} scale={k}>
    <group position={an.body} rotation={[0, 0, an.lean ?? 0]}>
    <group position={[0, -1.25, 0]} scale={[1 - 0.5 * sq, 1 + sq, 1 - 0.3 * sq]}><group position={[0, 1.25, 0]}>
      <group position={[0, -0.48, 0]} scale={st.bodyK}><group position={[0, 0.48, 0]}>
      {full ? <>{[-1, 1].map((s) => <group key={`l${s}`}><TM geo={GEO.leg} c={st.legs} ink={ink} p={[s * 0.17 * tw, hip + 0.05 - 0.26 * L, 0]} s={[1, L, 1]} ol={1.08} />
        <TM geo={GEO.ball} c="#ffffff" ink={ink} p={[s * 0.18 * tw, hip + 0.02 - 0.52 * L, 0.06]} s={[1.35, 0.75, 1.9]} ol={1.08} /></group>)}</> : null}
      <TM geo={GEO.torso} c={st.top} ink={ink} p={[0, -0.95, 0]} s={[(1 - br * 0.4) * tw, (1 + br) * th, 0.72 * (0.6 + 0.4 * tw)]} ol={1.04} />
      {R?.acc === "cachecol" ? <>
        <TM geo={GEO2.scarf} c="#f07f22" ink={ink} p={[0, -0.5 + br * 0.4, -0.02]} r={[Math.PI / 2 - 0.22, 0, 0]} ol={1.06} />
        <group position={[-0.2, -0.56, 0.3]} rotation={[-0.2, 0, 0.1 + (an.cords?.[0] ?? 0) * 0.8]}>
          <TM geo={GEO.box} c="#f07f22" ink={ink} p={[0, -0.27, 0]} s={[0.17, 0.54, 0.05]} ol={1.1} />
          {[-0.2, -0.36].map((y) => <mesh key={y} geometry={GEO.box} material={toon("#ffd166")} position={[0, y, 0.027]} scale={[0.172, 0.04, 0.004]} />)}
          {[-0.06, -0.02, 0.02, 0.06].map((x) => <TM key={x} geo={GEO.box} c="#f07f22" ink={ink} p={[x, -0.57, 0]} s={[0.026, 0.07, 0.03]} ol={1.15} />)}
        </group></> :
      <TM geo={GEO.hood} c={st.top} ink={ink} p={[0, -0.47 + br * 0.4, -0.04]} r={[Math.PI / 2 - 0.25, 0, 0]} ol={1.06} />}
      <TM geo={GEO.box} c={st.topD} ink={ink} p={[0, -1.1, 0.29]} s={[0.5, 0.18, 0.04]} r={[-0.12, 0, 0]} ol={1.08} />
      {[-1, 1].map((s, i) => <group key={`c${s}`} position={[s * 0.075, -0.57, 0.31]} rotation={[-0.25, 0, an.cords?.[i] ?? 0]}>
        <mesh geometry={GEO.cord} material={toon(st.cord)} position={[0, -0.11, 0]} /></group>)}
      <group position={[0.22, -0.82, 0.3]} rotation={[-0.2, 0, -0.1]} scale={0.5}><TM geo={GEO.bolt} c={st.cord} ink={ink} ol={1.12} /></group>
      {arms}
      </group></group>
      <group position={[0, -0.48 - drop, 0]} rotation={[an.nod ?? e.nod ?? 0, 0, tilt]} scale={[(1 - 0.45 * j) * hs, (1 + j) * hs, (1 - 0.2 * j) * hs]}><group position={[0, 0.48, 0]}>
        <group rotation={[0, look, 0]}>
          <mesh geometry={GEO.head} material={toon(st.skin)} />
          <mesh geometry={GEO.head} material={olMat(ink)} scale={1 + 0.04 * (R?.ol ?? 1)} />
          {R && e.mouth === "drop" ? <group position={[0, -0.35, 0.42]} scale={[1, an.jaw ?? 1, 1]}><Part t={jawTex(st, q)} w={0.5} h={0.6} y={-0.3} o={6} /></group> : null}
          {R ? <HeadAcc st={st} sway={an.tuft ?? 0} /> : null}
          <mesh geometry={FACE_GEO} material={decal(faceTex(st, e, 0, q, true))} renderOrder={5} />
          <TM geo={GEO.hair} c={st.hair} ink={ink} ol={1.03} r={[-0.2, 0, 0]} />
          {[-0.24, -0.08, 0.08, 0.24].map((x, i) => <TM key={`fr${i}`} geo={GEO.ball} c={st.hair} ink={ink} ol={1.1}
            p={[x, 0.27 - Math.abs(x) * 0.12, Math.sqrt(0.27 - x * x - 0.07) + 0.01]} r={[-0.5, x * 1.2, (i % 2 ? -1 : 1) * 0.3]} s={[0.95, 0.72, 0.5]} />)}
          <mesh geometry={BROW_GEO} material={decal(browTex(st, e, 0, q))} renderOrder={6} rotation={[-(an.brow ?? 0), 0, 0]} />
          <group position={[0.03, 0.5, 0]} rotation={[0, 0, -0.12 + (an.tuft ?? 0)]}><TM geo={GEO.bolt} c={st.hair} ink={ink} ol={1.1} /></group>
          <group position={[0, 0, -0.6]} rotation={[0, 0, an.marksR ?? 0]} scale={mk[0]}><Part t={marksBackTex(st, e, Math.min(q, 700))} w={2.6} h={2.6} o={1} /></group>
          <group position={[0, 0, 0.62]} rotation={[0, 0, -(an.marksR ?? 0)]} scale={mk[1]}><Part t={marksFrontTex(st, e, Math.min(q, 700))} w={2.6} h={2.6} o={12} /></group>
          {an.extra}
        </group>
      </group></group>
    </group></group>
    </group>
    </group>
    </OlK.Provider>
  );
};

export const Heroi: React.FC<HeroP> = (p) => (p.st.mode === "toon" ? <Heroi3D {...p} /> : <Heroi2D {...p} />);
