// Elenco da v4: todo mundo no desenho 3D do V5 (cabeça redonda, olho preto brilhante, contorno escuro), cada um com silhueta própria.
// Roupa = textura do tronco (frente no meio do canvas). Números podem; letras, nunca (o canal é dublado).
import { G, ell, rrect, txt } from "../paint";
import { Def } from "./atuar";
import { desenho } from "./malha";
import { FaceDef } from "./rosto";

const INK = "#1a1530";
const FACE: FaceDef = { rx: 0.074, ry: 0.12, th: 0.31, ey: 0.04, my: 0.25, bw: 0.044, bl: 0.17, ink: INK, mouth: "#3a1a40" };
const BASE = { ink: INK, skin: "#ffffff", leg: 0.46, foot: 0.1, torso: 0.78, sh: 0.3, hip: 0.15, arm: 0.76, aR: 0.078, lR: 0.095, girth: 0.84, depth: 0.76, neck: 0.0, headK: 1, shoe: "#ffffff", shoeD: "#17a38f" } as const;

/** o herói: o V5 aprovado pelo Lucas (topete em raio, curativo, moletom verde-água, cordões e raio laranja) + meio zíper no peito */
export const HEROI: Def = { ...BASE, id: "heroi", k: 0.56, top: "#17a38f", topD: "#0d7466", legs: "#33407a", shoeD: "#f5892a", cord: "#f5892a", hood: true, kind: "hoodie", hair: "raio", hairC: "#2b2764", hairD: "#5d55c0", face: { ...FACE, plaster: true }, paint: "heroi" };
/** o Teo: o maior da turma, fino e comprido, boné vermelho sempre, camisa 9 de quem nunca fez gol */
export const TEO: Def = { ...BASE, id: "teo", k: 0.55, leg: 0.86, torso: 0.98, sh: 0.33, arm: 1.02, aR: 0.076, lR: 0.092, girth: 0.86, neck: 0.03, top: "#ffc42e", topD: "#e09a12", legs: "#27509a", shoe: "#f4f6ff", shoeD: "#e63b2e", cord: "#ffffff", hood: true, kind: "hoodie", hair: "bone", hairC: "#5a3018", hairD: "#3b1d0d",
  capC: "#e63b2e", capD: "#a8231b", face: { ...FACE, ry: 0.112, my: 0.255, bw: 0.05, bl: 0.18, freckles: true, brow: "#3b1d0d" }, paint: "teo", hand: 1.12 };
/** a Lia: 7 anos, cabeçuda, marias-chiquinhas, um patinho no blusão, falta o dente da frente */
export const LIA: Def = { ...BASE, id: "lia", k: 0.455, leg: 0.4, torso: 0.62, sh: 0.25, arm: 0.6, aR: 0.07, lR: 0.085, girth: 0.74, top: "#ff7fae", topD: "#e0568a", legs: "#6a5bd8", shoe: "#fff6d8", shoeD: "#ffd23f", kind: "sweater", hair: "chiquinhas", hairC: "#8a431d", hairD: "#5c2a10", band: "#ffd23f", face: { ...FACE, rx: 0.082, ry: 0.13, th: 0.33, my: 0.255, lashes: true, gap: true, blush: 0.35, brow: "#5c2a10", bw: 0.036 }, paint: "lia" };
/** a dona Nora: baixinha, larga, coque, óculos gatinho, avental de bolsos */
export const NORA: Def = { ...BASE, id: "nora", k: 0.52, leg: 0.52, torso: 0.86, sh: 0.34, arm: 0.8, aR: 0.092, girth: 1.12, depth: 0.86, top: "#8a55dd", topD: "#6337ae", legs: "#4a2f77", shoe: "#4a2f77", shoeD: "#2f1c52", kind: "sweater", hair: "coque", hairC: "#b7aed6", hairD: "#8279a8", glasses: "gatinho", face: { ...FACE, rx: 0.066, ry: 0.1, my: 0.262, wr: true, bags: 0.25, brow: "#8e88ac", lashes: true }, paint: "nora" };
/** o professor Gil: alto, paletó verde, gravata laranja, cabelo de cientista, bigode, relógio de bolso */
export const GIL: Def = { ...BASE, id: "gil", k: 0.6, leg: 0.98, torso: 1.02, sh: 0.31, arm: 1.02, aR: 0.088, lR: 0.1, girth: 0.94, neck: 0.05, top: "#3f8f57", topD: "#286640", legs: "#4b5b4a", shoe: "#5a3a22", shoeD: "#33200f", kind: "jacket", hair: "maluco", hairC: "#c6ccdf", hairD: "#8b93b0", glasses: "redondo", face: { ...FACE, ry: 0.1, my: 0.29, wr: true, nose: 1.1, bags: 0.45, stache: "#c3c8da", brow: "#aab0c6", bw: 0.052 }, paint: "gil" };

const kid = (id: string, o: Omit<Partial<Def>, "face"> & { face?: Partial<FaceDef> }): Def => ({ ...BASE, id, k: 0.52, leg: 0.6, torso: 0.8, arm: 0.8, top: "#3d7be0", topD: "#2a5bb0", legs: "#3b3f78", kind: "hoodie", hair: "afro", hairC: "#25213b", hairD: "#4a4470", paint: "liso", ...o, face: { ...FACE, ...(o.face ?? {}) } });
export const TURMA: Def[] = [
  kid("bia", { hair: "liso", hairC: "#1e1b2e", hairD: "#3d3858", top: "#ff8a1f", topD: "#d4650a", kind: "sweater", paint: "faixa", face: { lashes: true }, girth: 0.78 }), // capitã
  kid("davi", { hair: "afro", hairC: "#2a2140", top: "#2f7df0", topD: "#1c56b8", k: 0.55, leg: 0.68, hood: true, cord: "#fff", skin: "#ffffff" }), // capitão
  kid("nina", { hair: "bob", hairC: "#ffcf4a", hairD: "#d69c1c", top: "#e8453b", topD: "#b52c25", kind: "sweater", paint: "estrela", k: 0.5, face: { lashes: true, blush: 0.3 } }),
  kid("ravi", { hair: "cachos", hairC: "#7a4524", hairD: "#4a2812", top: "#38c06a", topD: "#1f8f4b", paint: "listras", kind: "sweater", k: 0.51 }),
  kid("cora", { hair: "afro", hairC: "#f0762a", hairD: "#b8521a", top: "#9a5bea", topD: "#6f38bb", kind: "sweater", face: { freckles: true, lashes: true }, girth: 0.95, paint: "bolinhas" }),
  kid("leo", { hair: "gorro", hairC: "#6c7488", hairD: "#2b2840", band: "#ffc42e", top: "#4f60dd", topD: "#3543a8", kind: "sweater", paint: "goleiro", k: 0.54, leg: 0.66, girth: 0.98 }), // goleiro
  kid("mel", { hair: "rabo", hairC: "#a35a2a", hairD: "#6d3616", band: "#19b5a5", top: "#19b5a5", topD: "#0e8579", kind: "sweater", paint: "coracao", face: { lashes: true }, k: 0.5 }),
  kid("gui", { hair: "topo", hairC: "#3a2c24", hairD: "#1f1712", top: "#f05a8c", topD: "#bf3566", kind: "shirt", paint: "listras", k: 0.53, girth: 1.05 }),
  kid("yuki", { hair: "bob", hairC: "#15121f", hairD: "#37314f", top: "#ffd84a", topD: "#d8a91c", kind: "sweater", paint: "faixa", face: { th: 0.34 }, k: 0.49 }),
  kid("beto", { hair: "gorro", hairC: "#c43a6b", hairD: "#7f1e42", band: "#fff", top: "#7f8ba6", topD: "#566078", kind: "hoodie", hood: true, cord: "#fff", k: 0.56, leg: 0.7, girth: 0.92 }),
];
/** versão de 6 anos de alguém (lembranças): menor e mais cabeçudo, com a mesma roupa em miniatura */
export const crianca = (d: Def, f = 0.74): Def => ({ ...d, id: `${d.id}-6`, k: d.k * f * 1.02, leg: d.leg * 0.66, torso: d.torso * 0.74, arm: d.arm * 0.76, sh: d.sh * 0.84, girth: d.girth * 0.86, headK: 1.12, face: { ...d.face, gap: true } });

// ---------------- roupa: canvas do tronco (largura = volta inteira, frente em x = 0; y de −0,5 gola a +0,5 barra) ----------------
export const roupa = (d: Def, q = 512) => desenho(`roupa-${d.id}-${d.top}`, 2, 1, q, (g: G) => {
  const L = (w: number) => { g.lineWidth = w; g.strokeStyle = INK; }, tri = (x: number, w: number) => g.fillRect(x - w / 2, 0, w, 0);
  g.fillStyle = d.top; g.fillRect(-1, -0.5, 2, 1);
  const hem = (c: string, y = 0.36) => { g.fillStyle = c; g.fillRect(-1, y, 2, 0.2); L(0.012); g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y); g.stroke(); g.strokeStyle = "rgba(20,14,50,0.28)"; g.lineWidth = 0.007; for (let x = -1; x < 1; x += 0.032) { g.beginPath(); g.moveTo(x, y + 0.02); g.lineTo(x, 0.5); g.stroke(); } };
  const pocket = (w = 0.3, y = 0.08) => { L(0.013); g.fillStyle = d.topD; g.beginPath(); g.moveTo(-w * 0.62, y); g.lineTo(w * 0.62, y); g.lineTo(w, y + 0.16); g.lineTo(w, 0.33); g.lineTo(-w, 0.33); g.lineTo(-w, y + 0.16); g.closePath(); g.fill(); g.stroke(); };
  const dobras = () => { g.strokeStyle = d.topD; g.lineWidth = 0.013; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.42, -0.22); g.quadraticCurveTo(s * 0.33, -0.14, s * 0.35, -0.02); g.moveTo(s * 0.46, 0.06); g.quadraticCurveTo(s * 0.38, 0.13, s * 0.4, 0.24); g.stroke(); } };
  switch (d.paint) {
    case "heroi": pocket(0.27, 0.1); dobras(); hem(d.topD); g.strokeStyle = "#e9eef7"; g.lineWidth = 0.016; g.beginPath(); g.moveTo(0, -0.5); g.lineTo(0, -0.12); g.stroke(); L(0.006); g.setLineDash([0.012, 0.012]); g.beginPath(); g.moveTo(0, -0.5); g.lineTo(0, -0.12); g.stroke(); g.setLineDash([]); g.fillStyle = "#f5892a"; L(0.008); g.beginPath(); rrect(g, -0.014, -0.13, 0.028, 0.06, 0.01); g.fill(); g.stroke(); break;
    case "teo": pocket(0.29, 0.13); dobras(); hem(d.topD); for (const x of [0, -1, 1]) { g.fillStyle = "#ffffff"; txt(g, "9", x, x ? 0.16 : 0.055, x ? 0.52 : 0.34, { align: "center", color: "#ffffff", weight: 800 }); g.save(); g.translate(x, x ? 0.16 : 0.055); g.scale((x ? 0.52 : 0.34) / 100, (x ? 0.52 : 0.34) / 100); g.font = "800 100px Baloo"; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = INK; g.strokeText("9", 0, 0); g.fillStyle = "#e63b2e"; g.fillText("9", 0, 0); g.restore(); } break;
    case "lia": { g.fillStyle = "#fff3f7"; g.fillRect(-1, -0.2, 2, 0.05); g.fillRect(-1, 0.24, 2, 0.05); hem(d.topD, 0.38); // patinho
      g.save(); g.translate(-0.01, 0.05); L(0.012); g.fillStyle = "#ffd23f"; g.beginPath(); ell(g, 0.01, 0.05, 0.12, 0.08); g.fill(); g.stroke(); g.beginPath(); ell(g, 0.075, -0.045, 0.06, 0.062); g.fill(); g.stroke(); g.fillStyle = "#ff8a1f"; g.beginPath(); g.moveTo(0.125, -0.05); g.lineTo(0.185, -0.03); g.lineTo(0.125, -0.015); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); ell(g, 0.09, -0.058, 0.01, 0.013); g.fill(); g.strokeStyle = "#e09a12"; g.beginPath(); g.moveTo(-0.05, 0.04); g.quadraticCurveTo(0, 0.09, 0.05, 0.045); g.stroke(); g.restore(); break; }
    case "nora": { hem(d.topD, 0.42); g.fillStyle = "#1fb0a0"; L(0.014); g.beginPath(); g.moveTo(-0.17, -0.34); g.lineTo(0.17, -0.34); g.lineTo(0.2, -0.04); g.lineTo(0.34, 0.02); g.lineTo(0.36, 0.5); g.lineTo(-0.36, 0.5); g.lineTo(-0.34, 0.02); g.lineTo(-0.2, -0.04); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(-0.15, -0.34); g.lineTo(-0.2, -0.5); g.moveTo(0.15, -0.34); g.lineTo(0.2, -0.5); g.lineWidth = 0.035; g.strokeStyle = "#1fb0a0"; g.stroke(); g.fillStyle = "#158a7d"; L(0.012); for (const x of [-0.17, 0.17]) { g.beginPath(); rrect(g, x - 0.1, 0.12, 0.2, 0.18, 0.03); g.fill(); g.stroke(); } g.fillStyle = "#ffd23f"; for (const x of [-0.17, 0.17]) { g.beginPath(); ell(g, x, 0.15, 0.018, 0.018); g.fill(); g.stroke(); } break; }
    case "gil": { g.strokeStyle = "rgba(20,60,35,0.35)"; g.lineWidth = 0.008; for (let x = -1; x < 1; x += 0.07) { g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x + 0.1, 0.5); g.stroke(); g.beginPath(); g.moveTo(x + 0.1, -0.5); g.lineTo(x, 0.5); g.stroke(); }
      L(0.014); g.fillStyle = "#f7f5ff"; g.beginPath(); g.moveTo(-0.15, -0.5); g.lineTo(0.15, -0.5); g.lineTo(0, 0.02); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#f0862a"; g.beginPath(); g.moveTo(-0.035, -0.47); g.lineTo(0.035, -0.47); g.lineTo(0.05, -0.12); g.lineTo(0, -0.03); g.lineTo(-0.05, -0.12); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = d.topD; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.17, -0.5); g.lineTo(s * 0.01, 0.04); g.lineTo(s * 0.13, -0.02); g.lineTo(s * 0.17, -0.16); g.lineTo(s * 0.25, -0.16); g.lineTo(s * 0.27, -0.5); g.closePath(); g.fill(); g.stroke(); }
      g.beginPath(); g.moveTo(0, 0.04); g.lineTo(0, 0.5); g.stroke(); g.fillStyle = "#f0c25a"; for (const y of [0.12, 0.28]) { g.beginPath(); ell(g, 0.045, y, 0.022, 0.022); g.fill(); g.stroke(); } for (const s of [-1, 1]) { g.fillStyle = d.topD; g.beginPath(); rrect(g, s * 0.24 - 0.09, 0.2, 0.18, 0.05, 0.01); g.fill(); g.stroke(); } break; }
    case "listras": g.fillStyle = "#ffffff"; for (let y = -0.42; y < 0.36; y += 0.18) g.fillRect(-1, y, 2, 0.08); hem(d.topD, 0.4); break;
    case "faixa": g.fillStyle = "#fff6e6"; g.fillRect(-1, -0.08, 2, 0.16); hem(d.topD, 0.4); break;
    case "bolinhas": g.fillStyle = "rgba(255,255,255,0.9)"; for (let y = -0.4, r = 0; y < 0.36; y += 0.15, r++) for (let x = -1 + (r % 2) * 0.09; x < 1; x += 0.18) { g.beginPath(); ell(g, x, y, 0.03, 0.03); g.fill(); } hem(d.topD, 0.4); break;
    case "estrela": hem(d.topD, 0.4); g.fillStyle = "#ffd23f"; L(0.014); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, r = i % 2 ? 0.07 : 0.16; g.lineTo(Math.cos(a) * r, -0.02 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); break;
    case "coracao": hem(d.topD, 0.4); g.fillStyle = "#ff5f8f"; L(0.014); g.beginPath(); g.moveTo(0, 0.12); g.bezierCurveTo(-0.2, -0.02, -0.13, -0.18, 0, -0.08); g.bezierCurveTo(0.13, -0.18, 0.2, -0.02, 0, 0.12); g.closePath(); g.fill(); g.stroke(); break;
    case "goleiro": hem(d.topD, 0.4); g.fillStyle = "#ffc42e"; g.fillRect(-1, -0.5, 2, 0.16); L(0.012); g.beginPath(); g.moveTo(-1, -0.34); g.lineTo(1, -0.34); g.stroke(); txt(g, "1", 0, 0.14, 0.36, { align: "center", color: "#ffffff" }); break;
    case "cauboi": g.fillStyle = "#fff1d0"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#8a4d22"; L(0.016); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.1, -0.5); g.lineTo(s * 0.2, 0.3); g.lineTo(s * 1, 0.3); g.lineTo(s * 1, -0.5); g.closePath(); g.fill(); g.stroke(); } g.fillStyle = "#4a2a14"; g.fillRect(-1, 0.3, 2, 0.13); g.fillStyle = "#ffd23f"; g.beginPath(); rrect(g, -0.08, 0.29, 0.16, 0.15, 0.03); g.fill(); g.stroke(); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, r = i % 2 ? 0.07 : 0.15; g.lineTo(0.31 + Math.cos(a) * r, -0.14 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); break;
    case "romano": g.fillStyle = "#ffc42e"; g.fillRect(-1, -0.5, 2, 1); g.strokeStyle = "#b5730f"; g.lineWidth = 0.022; g.beginPath(); g.arc(-0.15, -0.2, 0.15, 0.1, Math.PI * 0.95); g.stroke(); g.beginPath(); g.arc(0.15, -0.2, 0.15, 0.05, Math.PI * 0.9); g.stroke(); g.beginPath(); g.moveTo(0, -0.32); g.lineTo(0, 0.1); g.stroke(); g.fillStyle = "#7a2a1a"; g.fillRect(-1, 0.13, 2, 0.08); for (let x = -1; x < 1; x += 0.16) { g.fillStyle = "#e8362a"; L(0.012); g.beginPath(); rrect(g, x + 0.01, 0.21, 0.14, 0.3, 0.04); g.fill(); g.stroke(); } break;
    default: pocket(0.28, 0.1); dobras(); hem(d.topD);
  }
  void tri;
});
