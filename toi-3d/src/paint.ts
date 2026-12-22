// Texturas desenhadas em canvas (preenchimento chapado + contorno azul-marinho) e materiais compartilhados.
// Coordenadas do desenho: unidades do boneco (raio da cabeça = 0,5), origem no centro do canvas, y para BAIXO.
import * as THREE from "three";

export const NAVY = "#1f1b4d";
export type G = CanvasRenderingContext2D;
const texCache = new Map<string, THREE.CanvasTexture>();

export function canvasTex(key: string, w: number, h: number, ppu: number, draw: (g: G) => void, max = 2048): THREE.CanvasTexture {
  const s = Math.min(ppu, max / Math.max(w, h));
  const k = `${key}|${w}|${h}|${Math.round(s)}`;
  const hit = texCache.get(k);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = Math.max(4, Math.round(w * s));
  c.height = Math.max(4, Math.round(h * s));
  const g = c.getContext("2d")!;
  g.translate(c.width / 2, c.height / 2);
  g.scale(c.width / w, c.height / h);
  g.lineJoin = "round";
  g.lineCap = "round";
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  texCache.set(k, t);
  return t;
}

const basicCache = new Map<THREE.Texture, THREE.MeshBasicMaterial>();
/** Material sem luz para as partes do boneco: cor chapada como na referência (a névoa da cena ainda age). */
export const flatMat = (t: THREE.Texture) => {
  let m = basicCache.get(t);
  if (!m) {
    m = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.03, depthWrite: true, side: THREE.DoubleSide });
    basicCache.set(t, m);
  }
  return m;
};

const stdCache = new Map<string, THREE.MeshStandardMaterial>();
export type StdOpt = { e?: string; ei?: number; flat?: boolean; rough?: number; map?: THREE.Texture; emap?: THREE.Texture; fog?: boolean; side?: THREE.Side };
export const std = (color: string, o: StdOpt = {}) => {
  const k = `${color}|${o.e}|${o.ei}|${o.flat}|${o.rough}|${o.map?.uuid}|${o.emap?.uuid}|${o.fog}|${o.side}`;
  let m = stdCache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.85, metalness: 0, flatShading: o.flat ?? false,
      emissive: o.e ?? "#000000", emissiveIntensity: o.ei ?? 1, map: o.map ?? null, emissiveMap: o.emap ?? null, side: o.side ?? THREE.FrontSide });
    if (o.fog === false) m.fog = false;
    stdCache.set(k, m);
  }
  return m;
};

// ---- primitivas de desenho ----
export const shape = (g: G, f: () => void, fill: string | CanvasGradient | CanvasPattern, ol = 0.035, stroke = NAVY) => {
  g.beginPath(); f(); g.fillStyle = fill; g.fill();
  if (ol > 0) { g.lineWidth = ol; g.strokeStyle = stroke; g.stroke(); }
};
/** raio nunca negativo: a curva «back» passa um triz do zero e o canvas lança erro, o que derrubou 366 quadros do render final (711,52 s) */
export const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2);
export const rrect = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  r = Math.min(r, w / 2, h / 2);
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** contorno ondulado (cabelo crespo, copa de árvore): n bolinhas sobre um círculo */
export const scallop = (g: G, cx: number, cy: number, rx: number, ry: number, n: number, amp: number, seed = 1) => {
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    if (i === 0) { g.moveTo(x, y); continue; }
    const am = ((i - 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const f = 1 + amp * (1.6 + 0.5 * Math.sin(i * 2.7 + seed));
    g.quadraticCurveTo(cx + Math.cos(am) * rx * f, cy + Math.sin(am) * ry * f, x, y);
  }
  g.closePath();
};
/** contorno espetado (cabelo desgrenhado): pontas alternadas */
export const spiky = (g: G, cx: number, cy: number, r0: number, r1: number, n: number, a0: number, a1: number, seed = 1) => {
  g.moveTo(cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, a = a0 + (a1 - a0) * t, an = a0 + (a1 - a0) * ((i + 1) / n);
    const rr = r1 * (0.8 + 0.35 * Math.abs(Math.sin(i * 1.9 + seed)));
    g.quadraticCurveTo(cx + Math.cos(a - 0.08) * rr * 0.75, cy + Math.sin(a - 0.08) * rr * 0.75, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    g.quadraticCurveTo(cx + Math.cos(an) * r0 * 1.05, cy + Math.sin(an) * r0 * 1.05, cx + Math.cos(an) * r0, cy + Math.sin(an) * r0);
  }
};
/** texto em unidades pequenas: o Chrome zera fontes < 1px no canvas transformado, então desenha a 100px e escala */
export const txt = (g: G, str: string, x: number, y: number, size: number, opt: { weight?: number; align?: CanvasTextAlign; color?: string } = {}) => {
  g.save(); g.translate(x, y); g.scale(size / 100, size / 100);
  g.font = `${opt.weight ?? 800} 100px Baloo`; g.textAlign = opt.align ?? "left"; g.textBaseline = "alphabetic";
  if (opt.color) g.fillStyle = opt.color; g.fillText(str, 0, 0); g.restore();
};
