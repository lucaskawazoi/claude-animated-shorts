// Bonecos 2D chapados montados em partes (planos com textura de canvas) dentro do mundo 3D.
// Cada parte é um recorte com pivô próprio: cabeça, cabelo (atrás/frente), olhos, pálpebras, olheiras, sobrancelhas,
// boca, nariz, óculos, tronco, pernas, braços, mãos (palma, indicador, polegar), gota de suor.
// Animar = mudar a pose (números) por quadro: pálpebra 0..1, sobrancelha em graus, olhar (desliza o rosto = virar a cabeça),
// rotação de braço/dedo no pivô. Unidades do boneco: raio da cabeça 0,5; y para cima; `k` converte para metros.
import React from "react";
import * as THREE from "three";
import { canvasTex, flatMat, NAVY, G, shape, ell, rrect, scallop, spiky } from "./paint";

type V3 = [number, number, number];
const OL = 0.022;
const SKIN = "#ffffff", SHADE = "#d6d2f0", IRIS0 = "#22165a", IRIS1 = "#5b40c2", BAG = "#c7a3e2";

export type Hair = "tuft" | "wild" | "afro" | "bob" | "bun" | "straight" | "beanie" | "curls";
export type Look = { id: string; hair: Hair; hairC: string; hairD: string; top: string; topD: string; kind?: "hoodie" | "jacket" | "sweater";
  tie?: string; glasses?: boolean; legs?: string; band?: string };
export type Pose = {
  look?: number; lookY?: number; lids?: number; browL?: number; browR?: number; browY?: number;
  eyes?: "normal" | "wide" | "small" | "stretched"; mouth?: "flat" | "sad" | "o" | "frown" | "smile"; sweat?: boolean; bags?: boolean;
  arms?: "down" | "desk" | "none"; hands?: "stretch" | "none"; tilt?: number; nose?: boolean;
  // animação (etapa B): por olho [esquerdo, direito]; mãos soltando (0 segura, 1 solta e desce); tremor; olho molhado; olhos saltando
  eyeK?: [Pose["eyes"], Pose["eyes"]]; lidLR?: [number, number]; eyeS?: number; wet?: number;
  handOff?: [number, number]; shake?: [number, number]; sleeves?: boolean;
};
// brilho de lágrima por cima do olho (faixa azulada embaixo + reflexo)
const wetTex = (kind: string, q: number) => canvasTex(`wet-${kind}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  g.save(); g.beginPath(); ell(g, 0, 0, rx, ry); g.clip();
  g.fillStyle = "rgba(150,205,255,0.55)"; g.beginPath(); ell(g, 0, ry * 0.95, rx * 1.1, ry * 0.42); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 0.012; g.beginPath(); g.arc(0, ry * 0.2, rx * 0.78, 0.35 * Math.PI, 0.65 * Math.PI); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -rx * 0.35, -ry * 0.4, rx * 0.2, rx * 0.2); g.fill();
  g.restore();
});

// ---------------- parte genérica ----------------
type PartP = { t: THREE.Texture; w: number; h: number; x?: number; y?: number; z?: number; rot?: number; sx?: number; sy?: number;
  px?: number; py?: number; o?: number; children?: React.ReactNode };
/** plano texturizado; (px,py) = pivô em relação ao centro do plano; filhos herdam o pivô (braço → mão → dedo) */
export const Part: React.FC<PartP> = ({ t, w, h, x = 0, y = 0, z = 0, rot = 0, sx = 1, sy = 1, px = 0, py = 0, o = 0, children }) => (
  <group position={[x, y, z]} rotation={[0, 0, rot]} scale={[sx, sy, 1]}>
    <mesh position={[-px, -py, 0]} renderOrder={o} material={flatMat(t)}>
      <planeGeometry args={[w, h]} />
    </mesh>
    {children}
  </group>
);

// ---------------- desenhos ----------------
const headTex = (q: number) => canvasTex("head", 1.12, 1.12, q, (g) => {
  const gr = g.createRadialGradient(0.1, -0.16, 0.1, 0.02, -0.04, 0.56);
  gr.addColorStop(0, SKIN); gr.addColorStop(0.62, SKIN); gr.addColorStop(0.86, "#ebe8f8"); gr.addColorStop(1, SHADE);
  shape(g, () => ell(g, 0, 0, 0.5, 0.5), gr, OL);
});

const EYE: Record<string, [number, number]> = { normal: [0.078, 0.112], wide: [0.09, 0.128], small: [0.06, 0.082], stretched: [0.105, 0.115] };
const eyeTex = (kind: string, q: number) => canvasTex(`eye-${kind}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  g.save(); g.beginPath(); ell(g, 0, 0, rx, ry); g.clip();
  const gr = g.createLinearGradient(0, -ry, 0, ry);
  gr.addColorStop(0, IRIS0); gr.addColorStop(0.55, IRIS0); gr.addColorStop(1, IRIS1);
  g.fillStyle = gr; g.fillRect(-rx, -ry, 2 * rx, 2 * ry);
  if (kind === "stretched") { // pálpebra de baixo esticada: borda rosa-avermelhada
    g.fillStyle = "#e0566e"; g.beginPath(); ell(g, 0, ry * 1.02, rx * 0.95, ry * 0.32); g.fill();
    g.fillStyle = "#f3b7c3"; g.beginPath(); ell(g, 0, ry * 1.12, rx * 0.8, ry * 0.2); g.fill();
  }
  g.restore();
  g.beginPath(); ell(g, 0, 0, rx, ry); g.lineWidth = OL; g.strokeStyle = NAVY; g.stroke();
  if (kind !== "stretched") {
    g.fillStyle = "#ffffff";
    g.beginPath(); ell(g, -rx * 0.32, -ry * 0.36, rx * 0.36, rx * 0.36); g.fill();
    g.beginPath(); ell(g, rx * 0.34, ry * 0.3, rx * 0.15, rx * 0.15); g.fill();
  }
});

const lidTex = (kind: string, lids: number, q: number) => canvasTex(`lid-${kind}-${lids.toFixed(2)}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  const cut = -ry - 0.02 + (2 * ry + 0.04) * lids;
  g.save(); g.beginPath(); ell(g, 0, 0, rx + OL * 0.6, ry + OL * 0.6); g.clip();
  g.fillStyle = SKIN; g.fillRect(-rx - 0.05, -ry - 0.05, 2 * rx + 0.1, cut + ry + 0.05);
  g.restore();
  g.beginPath(); g.moveTo(-rx - 0.01, cut - 0.01); g.quadraticCurveTo(0, cut + 0.035, rx + 0.01, cut - 0.01);
  g.lineWidth = OL; g.strokeStyle = NAVY; g.stroke();
});

const bagTex = (q: number) => canvasTex("bag", 0.36, 0.18, q, (g) => {
  g.lineWidth = 0.034; g.strokeStyle = BAG; g.beginPath(); g.arc(0, -0.1, 0.12, 0.3 * Math.PI, 0.7 * Math.PI); g.stroke();
  g.lineWidth = 0.011; g.strokeStyle = NAVY; g.beginPath(); g.arc(0, -0.085, 0.14, 0.34 * Math.PI, 0.66 * Math.PI); g.stroke();
});

const browTex = (q: number) => canvasTex("brow", 0.34, 0.14, q, (g) => {
  g.lineWidth = 0.048; g.strokeStyle = NAVY; g.beginPath(); g.moveTo(-0.09, 0.02); g.quadraticCurveTo(0, -0.035, 0.09, 0.015); g.stroke();
});

const mouthTex = (kind: string, q: number) => canvasTex(`mouth-${kind}`, 0.36, 0.22, q, (g) => {
  g.strokeStyle = NAVY; g.lineWidth = 0.04;
  if (kind === "o") {
    shape(g, () => ell(g, 0, 0, 0.045, 0.06), "#3a2160", 0.03);
    g.fillStyle = "#f08aa0"; g.beginPath(); ell(g, 0, 0.03, 0.028, 0.018); g.fill();
  } else if (kind === "sad") { g.beginPath(); g.moveTo(-0.1, 0.05); g.quadraticCurveTo(0, -0.06, 0.1, 0.05); g.stroke(); }
  else if (kind === "frown") { g.beginPath(); g.moveTo(-0.09, 0.03); g.quadraticCurveTo(-0.03, -0.03, 0.0, 0.0); g.quadraticCurveTo(0.04, 0.03, 0.09, -0.01); g.stroke(); }
  else if (kind === "smile") { g.beginPath(); g.moveTo(-0.09, -0.02); g.quadraticCurveTo(0, 0.08, 0.09, -0.02); g.stroke(); }
  else { g.beginPath(); g.moveTo(-0.06, 0); g.lineTo(0.06, 0); g.stroke(); }
});

const noseTex = (q: number) => canvasTex("nose", 0.1, 0.1, q, (g) => { g.fillStyle = NAVY; g.beginPath(); ell(g, 0, 0, 0.022, 0.017); g.fill(); });

const glassesTex = (q: number) => canvasTex("glasses", 0.8, 0.34, q, (g) => {
  for (const s of [-1, 1]) shape(g, () => ell(g, s * 0.19, 0, 0.135, 0.125), "rgba(205,222,255,0.28)", 0.04);
  g.lineWidth = 0.04; g.strokeStyle = NAVY; g.beginPath(); g.moveTo(-0.06, -0.02); g.quadraticCurveTo(0, -0.06, 0.06, -0.02); g.stroke();
});

export const sweatTex = (q: number) => canvasTex("sweat", 0.16, 0.24, q, (g) => {
  const gr = g.createLinearGradient(0, -0.1, 0, 0.1); gr.addColorStop(0, "#bfe6ff"); gr.addColorStop(1, "#6cbcf2");
  shape(g, () => { g.moveTo(0, -0.1); g.quadraticCurveTo(0.06, 0.0, 0.055, 0.04); g.arc(0, 0.04, 0.055, 0, Math.PI); g.quadraticCurveTo(-0.06, 0.0, 0, -0.1); }, gr, 0.025);
});

const veinTex = (q: number) => canvasTex("veins", 0.2, 0.2, q, (g) => {
  g.strokeStyle = "#e0485e"; g.lineWidth = 0.012;
  for (const [a, b, c, d] of [[0.06, 0, -0.04, -0.03], [0.06, 0, -0.05, 0.02], [0.0, 0.0, -0.02, -0.06]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
});

// cabelo: camada de trás (atrás da cabeça) e da frente (sobre a cabeça); na vista de costas a da frente cobre a nuca
const hairTex = (lk: Look, layer: "back" | "front", view: "front" | "back", q: number) =>
  canvasTex(`hair-${lk.id}-${layer}-${view}`, 1.9, 1.9, q, (g) => {
    const c = lk.hairC, d = lk.hairD;
    const cap = (bottom: number, scal = 0) => { // calota sobre o alto da cabeça até a altura `bottom`
      g.save(); g.beginPath(); g.rect(-0.7, -0.75, 1.4, 0.75 + bottom); g.clip();
      shape(g, () => (scal ? scallop(g, 0, -0.02, 0.54, 0.55, 14, scal, 3) : ell(g, 0, -0.02, 0.535, 0.545)), c, OL);
      g.restore();
      g.beginPath(); g.moveTo(-0.52, bottom); g.quadraticCurveTo(0, bottom + 0.06, 0.52, bottom); g.lineWidth = OL; g.strokeStyle = NAVY; g.stroke();
    };
    switch (lk.hair) {
      case "tuft": // topete castanho pequeno e bagunçado
        if (layer === "front") {
          shape(g, () => spiky(g, 0, -0.42, 0.1, 0.26, 5, -2.75, -0.35, 2), c, OL);
          g.strokeStyle = d; g.lineWidth = 0.02; g.beginPath(); g.moveTo(-0.04, -0.47); g.lineTo(-0.02, -0.58); g.moveTo(0.05, -0.47); g.lineTo(0.08, -0.56); g.stroke();
        }
        break;
      case "wild": // cabeleira branca espetada do professor
        if (layer === "back") { shape(g, () => { spiky(g, 0.16, -0.06, 0.4, 0.76, 9, -1.8, 1.15, 5); g.closePath(); }, c, OL); g.strokeStyle = d; g.lineWidth = 0.016; for (let i = 0; i < 6; i++) { const a = -1.5 + i * 0.45; g.beginPath(); g.moveTo(0.16 + Math.cos(a) * 0.45, -0.06 + Math.sin(a) * 0.45); g.lineTo(0.16 + Math.cos(a) * 0.62, -0.06 + Math.sin(a) * 0.62); g.stroke(); } }
        else if (view === "front") shape(g, () => { spiky(g, 0.05, -0.38, 0.12, 0.28, 4, -2.6, -0.4, 7); g.closePath(); }, c, OL);
        else shape(g, () => { spiky(g, 0.1, -0.05, 0.38, 0.75, 11, -3.1, 1.2, 5); g.closePath(); }, c, OL);
        break;
      case "afro": case "curls": {
        const r = lk.hair === "afro" ? 0.7 : 0.6, n = lk.hair === "afro" ? 15 : 12;
        if (layer === "back" && view === "front") shape(g, () => scallop(g, 0, -0.12, r, r * 0.95, n, 0.05, 2), c, OL);
        if (layer === "front" && view === "front") cap(-0.2, 0.05);
        if (layer === "front" && view === "back") {
          shape(g, () => scallop(g, 0, -0.1, r, r * 0.95, n, 0.05, 2), c, OL);
          g.strokeStyle = d; g.lineWidth = 0.018;
          for (let i = 0; i < 9; i++) { const a = i * 0.7, rr = r * 0.55; g.beginPath(); g.arc(Math.cos(a) * rr * 0.8, -0.1 + Math.sin(a) * rr * 0.7, 0.07, 0.2, 2.6); g.stroke(); }
        }
        break;
      }
      case "bob": case "straight": case "bun": {
        const long = lk.hair === "straight" ? 0.42 : lk.hair === "bob" ? 0.2 : 0.05;
        if (layer === "back") shape(g, () => rrect(g, -0.58, -0.6, 1.16, 0.6 + long + 0.05, 0.45), c, OL);
        if (layer === "front" && view === "front") {
          cap(-0.16);
          g.fillStyle = d; g.beginPath(); g.moveTo(-0.53, -0.12); g.lineTo(-0.36, -0.12); g.lineTo(-0.48, long); g.lineTo(-0.56, long); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(0.53, -0.12); g.lineTo(0.36, -0.12); g.lineTo(0.48, long); g.lineTo(0.56, long); g.closePath(); g.fill();
        }
        if (layer === "front" && view === "back") {
          shape(g, () => rrect(g, -0.56, -0.58, 1.12, 0.58 + long + 0.04, 0.46), c, OL);
          g.strokeStyle = d; g.lineWidth = 0.02; for (const x of [-0.25, 0, 0.25]) { g.beginPath(); g.moveTo(x * 0.6, -0.5); g.quadraticCurveTo(x, -0.1, x * 1.1, long); g.stroke(); }
        }
        if (lk.hair === "bun" && ((layer === "back" && view === "front") || (layer === "front" && view === "back"))) shape(g, () => ell(g, 0, -0.6, 0.2, 0.17), c, OL);
        break;
      }
      case "beanie":
        if (layer === "front") {
          g.save(); g.beginPath(); g.rect(-0.7, -0.8, 1.4, 0.72); g.clip(); shape(g, () => ell(g, 0, -0.06, 0.55, 0.58), c, OL); g.restore();
          shape(g, () => rrect(g, -0.56, -0.2, 1.12, 0.14, 0.06), lk.band ?? "#f2c23a", OL);
          if (view === "back") shape(g, () => rrect(g, -0.5, -0.1, 1.0, 0.45, 0.25), lk.hairD, OL);
        }
        break;
    }
  });

const tweed = (g: G, base: string, dark: string) => {
  const c = document.createElement("canvas"); c.width = c.height = 16; const p = c.getContext("2d")!;
  p.fillStyle = base; p.fillRect(0, 0, 16, 16); p.strokeStyle = dark; p.globalAlpha = 0.55; p.lineWidth = 1.2;
  p.beginPath(); p.moveTo(0, 0); p.lineTo(16, 16); p.moveTo(8, 0); p.lineTo(16, 8); p.moveTo(0, 8); p.lineTo(8, 16); p.stroke();
  const pat = g.createPattern(c, "repeat")!; pat.setTransform(new DOMMatrix().scale(0.006)); return pat;
};

const torsoTex = (lk: Look, view: "front" | "back", q: number) => canvasTex(`torso-${lk.id}-${view}`, 1.5, 1.2, q, (g) => {
  // centro do canvas = (0, -0.95) do boneco; topo do tronco y=-0.5 (logo abaixo do queixo), base y=+0.48
  const body = () => { g.moveTo(-0.3, -0.52); g.quadraticCurveTo(-0.55, -0.48, -0.6, -0.18); g.lineTo(-0.64, 0.48); g.lineTo(0.64, 0.48); g.lineTo(0.6, -0.18); g.quadraticCurveTo(0.55, -0.48, 0.3, -0.52); g.closePath(); };
  const fill = lk.kind === "jacket" ? tweed(g, lk.top, lk.topD) : lk.top;
  shape(g, body, fill, OL);
  g.save(); g.beginPath(); body(); g.clip(); g.fillStyle = "rgba(40,30,90,0.13)"; g.fillRect(0.28, -0.6, 0.5, 1.2); g.restore();
  if (lk.kind === "hoodie" || !lk.kind) {
    if (view === "front") {
      shape(g, () => { g.moveTo(-0.34, -0.5); g.quadraticCurveTo(0, -0.28, 0.34, -0.5); g.quadraticCurveTo(0, -0.62, -0.34, -0.5); }, lk.topD, OL);
      g.strokeStyle = NAVY; g.lineWidth = 0.025; g.beginPath(); g.moveTo(-0.08, -0.4); g.lineTo(-0.1, -0.12); g.moveTo(0.08, -0.4); g.lineTo(0.1, -0.12); g.stroke();
      shape(g, () => rrect(g, -0.32, 0.12, 0.64, 0.28, 0.1), lk.topD, 0.025);
    } else shape(g, () => { g.moveTo(-0.38, -0.5); g.quadraticCurveTo(-0.4, -0.08, 0, -0.02); g.quadraticCurveTo(0.4, -0.08, 0.38, -0.5); g.closePath(); }, lk.topD, OL);
  } else if (lk.kind === "jacket" && view === "front") {
    shape(g, () => { g.moveTo(-0.17, -0.5); g.lineTo(0, -0.1); g.lineTo(0.17, -0.5); g.closePath(); }, "#f4f2ff", 0.025);
    if (lk.tie) shape(g, () => { g.moveTo(-0.04, -0.46); g.lineTo(0.04, -0.46); g.lineTo(0.06, -0.2); g.lineTo(0, -0.1); g.lineTo(-0.06, -0.2); g.closePath(); }, lk.tie, 0.022);
    for (const s of [-1, 1]) shape(g, () => { g.moveTo(s * 0.18, -0.52); g.lineTo(s * 0.02, -0.08); g.lineTo(s * 0.12, 0.05); g.lineTo(s * 0.34, -0.34); g.closePath(); }, lk.topD, 0.025);
  } else if (view === "back") { /* sweater: liso */ }
});

const legsTex = (lk: Look, q: number) => canvasTex(`legs-${lk.id}`, 0.9, 1.6, q, (g) => {
  for (const s of [-1, 1]) {
    shape(g, () => rrect(g, s * 0.2 - 0.15, -0.75, 0.3, 1.32, 0.1), lk.legs ?? "#3b4a8a", OL);
    shape(g, () => rrect(g, s * 0.22 - 0.19, 0.52, 0.38, 0.2, 0.1), "#4a3320", OL);
  }
});

export const armTex = (lk: Look, q: number) => canvasTex(`arm-${lk.id}`, 0.3, 0.75, q, (g) => {
  shape(g, () => rrect(g, -0.11, -0.33, 0.22, 0.66, 0.11), lk.kind === "jacket" ? tweed(g, lk.top, lk.topD) : lk.top, OL);
});
export const mittenTex = (q: number) => canvasTex("mitten", 0.36, 0.36, q, (g) => {
  const gr = g.createLinearGradient(-0.1, -0.12, 0.12, 0.14); gr.addColorStop(0, SKIN); gr.addColorStop(0.6, SKIN); gr.addColorStop(1, SHADE);
  shape(g, () => rrect(g, -0.14, -0.13, 0.28, 0.27, 0.12), gr, OL);
  g.lineWidth = 0.016; g.strokeStyle = NAVY; g.beginPath(); g.moveTo(-0.05, 0.02); g.quadraticCurveTo(0, 0.06, 0.06, 0.03); g.stroke();
});
export const fingerTex = (len: number, q: number) => canvasTex(`finger-${len}`, len + 0.08, 0.16, q, (g) => {
  const r = 0.058;
  const gr = g.createLinearGradient(0, -r, 0, r); gr.addColorStop(0, SKIN); gr.addColorStop(0.55, SKIN); gr.addColorStop(1, SHADE);
  shape(g, () => rrect(g, -len / 2, -r, len, 2 * r, r), gr, OL);
  g.lineWidth = 0.013; g.strokeStyle = NAVY;
  for (const x of [-len * 0.05, len * 0.18]) { g.beginPath(); g.moveTo(x, -r * 0.55); g.quadraticCurveTo(x + 0.012, 0, x, r * 0.55); g.stroke(); }
});
export const cuffTex = (lk: Look, q: number) => canvasTex(`cuff-${lk.id}`, 0.42, 0.5, q, (g) => {
  shape(g, () => rrect(g, -0.17, -0.22, 0.34, 0.44, 0.08), lk.top, OL);
  shape(g, () => rrect(g, -0.18, -0.22, 0.36, 0.1, 0.05), lk.topD, OL);
});

// ---------------- boneco ----------------
type CharP = { look: Look; pose?: Pose; q?: number; pos: V3; k: number; cam: V3; facing?: 1 | -1; standing?: boolean; view?: "front" | "back" };
/** pos = centro da cabeça em metros; o boneco gira para a câmera (recorte), e a vista (frente/costas) sai da direção em que ele olha */
export const Char: React.FC<CharP> = ({ look: lk, pose = {}, q = 400, pos, k, cam, facing = -1, standing = false, view: vForce }) => {
  const ry = Math.atan2(cam[0] - pos[0], cam[2] - pos[2]);
  const view: "front" | "back" = vForce ?? (Math.sign(cam[2] - pos[2]) === facing ? "front" : "back");
  const fx = (pose.look ?? 0) * 0.17, fy = (pose.lookY ?? 0) * 0.08 + 0.02;
  const ek = pose.eyes ?? "normal";
  const L = (n: number) => n * 0.012; // afastamento entre camadas (evita briga de profundidade)
  const parts: React.ReactNode[] = [];
  const add = (key: string, p: PartP) => parts.push(<Part key={key} {...p} />);
  add("hairB", { t: hairTex(lk, "back", view, q), w: 1.9, h: 1.9, z: L(0), o: 1 });
  if (standing) add("legs", { t: legsTex(lk, q), w: 0.9, h: 1.6, y: -2.0, z: L(1), o: 2 });
  if (pose.arms === "down") for (const s of [-1, 1]) parts.push(
    <Part key={`arm${s}`} t={armTex(lk, q)} w={0.3} h={0.75} x={s * 0.5} y={-0.62} z={L(1.5)} py={0.3} rot={s * 0.12} o={2}>
      <Part t={mittenTex(q)} w={0.36} h={0.36} y={-0.66} z={L(0.2)} o={3} />
    </Part>);
  add("torso", { t: torsoTex(lk, view, q), w: 1.5, h: 1.2, y: -0.95, z: L(2), o: 3 });
  add("head", { t: headTex(q), w: 1.12, h: 1.12, z: L(3), o: 4 });
  if (view === "front") {
    const ex = ek === "stretched" ? 0.165 : 0.14, ey = fy + 0.02;
    const es = pose.eyeS ?? 1;
    for (const s of [-1, 1]) {
      const si = s < 0 ? 0 : 1, k = pose.eyeK?.[si] ?? ek, lids = pose.lidLR?.[si] ?? pose.lids ?? 0;
      const x = fx + s * ex * (1 - Math.abs(pose.look ?? 0) * 0.12 * s * Math.sign(pose.look ?? 0));
      if (pose.bags !== false) add(`bag${s}`, { t: bagTex(q), w: 0.36, h: 0.18, x, y: ey - 0.13, z: L(4), o: 5 });
      add(`eye${s}`, { t: eyeTex(k ?? "normal", q), w: 0.46, h: 0.5, x, y: ey, z: L(4.5), sx: es, sy: es, o: 6 });
      if ((pose.wet ?? 0) > 0.25) add(`wet${s}`, { t: wetTex(k ?? "normal", q), w: 0.46, h: 0.5, x, y: ey, z: L(4.7), sx: es, sy: es, o: 6 });
      if (lids > 0.02 && k !== "stretched") add(`lid${s}`, { t: lidTex(k ?? "normal", Math.round(lids * 20) / 20, q), w: 0.46, h: 0.5, x, y: ey, z: L(5), sx: es, sy: es, o: 7 });
      const br = s < 0 ? pose.browL ?? 0 : pose.browR ?? 0;
      add(`brow${s}`, { t: browTex(q), w: 0.34, h: 0.14, x: x + s * 0.01, y: ey + (k === "wide" || k === "stretched" ? 0.205 : 0.18) * Math.sqrt(es) + (pose.browY ?? 0), z: L(5.5), rot: (-s * br * Math.PI) / 180, o: 8 });
      if (k === "stretched") add(`vein${s}`, { t: veinTex(q), w: 0.14, h: 0.14, x: x - s * 0.115, y: ey, z: L(4.2), sx: s, o: 5 });
      if ((pose.wet ?? 0) > 0.4) { const w = Math.min(1, ((pose.wet ?? 0) - 0.4) / 0.6); // lágrima crescendo no canto de fora
        add(`tear${s}`, { t: sweatTex(q), w: 0.13, h: 0.2, x: x + s * 0.09, y: ey - 0.1 - w * 0.05, z: L(5.2), sx: 0.4 + w * 0.5, sy: 0.4 + w * 0.5, o: 8 }); }
    }
    if (pose.nose) add("nose", { t: noseTex(q), w: 0.08, h: 0.08, x: fx * 1.15, y: fy - 0.11, z: L(5), o: 7 });
    add("mouth", { t: mouthTex(pose.mouth ?? "flat", q), w: 0.29, h: 0.18, x: fx * 1.1, y: fy - 0.21, z: L(5), o: 7 });
    if (lk.glasses) add("glasses", { t: glassesTex(q), w: 0.6, h: 0.255, x: fx, y: ey, z: L(6), o: 9 });
  }
  add("hairF", { t: hairTex(lk, "front", view, q), w: 1.9, h: 1.9, z: L(6.5), o: 10 });
  if (pose.sweat) add("sweat", { t: sweatTex(q), w: 0.13, h: 0.2, x: fx + 0.3, y: 0.3, z: L(7), o: 11 });
  if (pose.hands === "stretch") for (const s of [-1, 1]) { // mãos abrindo as pálpebras: indicador em cima, polegar embaixo
    const ex = fx + s * 0.165, ey = fy + 0.02, off = pose.handOff?.[s < 0 ? 0 : 1] ?? 0, sh = pose.shake ?? [0, 0];
    const hx = ex + s * 0.22 + s * off * 0.18 + sh[0] * (s < 0 ? 1 : -0.8), hy = ey - 0.07 - off * 0.95 + sh[1] * (s < 0 ? 1 : 1.3);
    if (pose.sleeves) parts.push( // antebraço do ombro até a mão (plano médio)
      <Part key={`sleeve${s}`} t={armTex(lk, q)} w={0.3} h={0.75} sy={1.15} x={hx + s * 0.1} y={hy - 0.2} z={L(7.6)} py={0.3} rot={s * (0.32 - off * 0.25)} o={11} />);
    parts.push(
      <group key={`hand${s}`} position={[hx, hy, L(8)]} rotation={[0, 0, -s * off * 0.7]} scale={[s * 0.7, 0.7, 1]}>
        <Part t={cuffTex(lk, q)} w={0.42} h={0.5} x={0.14} y={-0.36} rot={0.35} o={12} />
        <Part t={mittenTex(q)} w={0.36} h={0.36} x={0.0} y={-0.04} rot={0.2} o={13} />
        <Part t={fingerTex(0.34, q)} w={0.42} h={0.16} x={-0.06} y={0.06} px={0.17} rot={-0.667} o={14} />
        <Part t={fingerTex(0.27, q)} w={0.35} h={0.16} x={-0.08} y={-0.06} px={0.135} rot={0.08} o={14} />
      </group>);
  }
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <group scale={k} rotation={[0, 0, pose.tilt ?? 0]}>{parts}</group>
    </group>
  );
};

// ---------------- elenco ----------------
export const HERO: Look = { id: "hero", hair: "tuft", hairC: "#7b4a26", hairD: "#4e2c14", top: "#e9b330", topD: "#c48a17", kind: "hoodie" };
export const TEACHER: Look = { id: "teacher", hair: "wild", hairC: "#cdd1de", hairD: "#8e94ab", top: "#4f8f52", topD: "#2f6436", kind: "jacket", tie: "#f0862a", glasses: true, legs: "#3d6e43" };
export const STUDENTS: Look[] = [
  { id: "s-afro", hair: "afro", hairC: "#25213b", hairD: "#4a4470", top: "#3d7be0", topD: "#2a5bb0", kind: "hoodie" },
  { id: "s-orange", hair: "afro", hairC: "#e8742a", hairD: "#b8521a", top: "#8a5cd6", topD: "#6a42ad", kind: "sweater" },
  { id: "s-blonde", hair: "bob", hairC: "#f2c860", hairD: "#cf9f35", top: "#e0473d", topD: "#b33128", kind: "sweater" },
  { id: "s-bun", hair: "bun", hairC: "#9a5a33", hairD: "#70391b", top: "#2fb5a8", topD: "#1f8a80", kind: "hoodie" },
  { id: "s-straight", hair: "straight", hairC: "#1e1b2e", hairD: "#3d3858", top: "#f08a2b", topD: "#c46a17", kind: "hoodie" },
  { id: "s-beanie", hair: "beanie", hairC: "#7d8597", hairD: "#2b2840", top: "#5b6bd6", topD: "#4150ad", kind: "sweater", band: "#f2c23a" },
  { id: "s-curls", hair: "curls", hairC: "#6b3f22", hairD: "#4a2812", top: "#e86aa0", topD: "#c24a7d", kind: "sweater" },
];
