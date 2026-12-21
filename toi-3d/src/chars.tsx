// Bonecos 2D montados em partes (planos com textura de canvas) dentro do mundo 3D, desenhados como anime expressivo.
// Cada parte é um recorte com pivô próprio: cabeça (com volume: faixa de sombra lilás + luz de borda), cabelo (atrás/frente),
// olhos (íris em degradê, dois brilhos, linha grossa da pálpebra de cima), pálpebras, olheiras, sobrancelhas afinando,
// boca, nariz, óculos (lente por olho, com brilho que corre), tronco, pernas, braços, mãos, gota de suor.
// Rosto em 3/4: `look` gira a cabeça (rad = look × 0,62) e cada traço anda sobre a esfera (o olho de longe encolhe).
// Expressão = pose das partes + marcas de anime trocáveis por quadro: linhas de choque, sombra de desânimo, sombra nos
// olhos, veia de raiva, brilho dos óculos, solavanco (achata/estica a cabeça). Unidades: raio da cabeça 0,5; y para cima.
import React from "react";
import * as THREE from "three";
import { canvasTex, flatMat, NAVY, G, shape, ell, rrect, scallop, spiky } from "./paint";

type V3 = [number, number, number];
const OL = 0.02; // contorno de silhueta (cabelo, roupa)
const OLI = 0.013; // traço de dentro (olho, boca, dobras)
const SKIN = "#ffffff", SHADE = "#d4cdf0", IRIS0 = "#1c0e66", IRIS1 = "#33209a", IRIS2 = "#8468e6";

export type Hair = "tuft" | "wild" | "afro" | "bob" | "bun" | "straight" | "beanie" | "curls" | "cap" | "pigtails";
export type Look = { id: string; hair: Hair; hairC: string; hairD: string; top: string; topD: string; kind?: "hoodie" | "jacket" | "sweater";
  tie?: string; glasses?: boolean; legs?: string; band?: string; capC?: string; capD?: string };
type EyeK = "normal" | "wide" | "small" | "stretched" | "shock" | "happy";
/** poses de braço (2º passe: todo boneco tem braço, e o braço atua) */
export type ArmP = "down" | "hips" | "point" | "pointUp" | "cheer" | "wave" | "chin" | "scratch" | "cross" | "hold" | "shrug" | "face" | "head" | "pointDown" | "chest" | "thumb";
export type Pose = {
  look?: number; lookY?: number; lids?: number; browL?: number; browR?: number; browY?: number;
  eyes?: EyeK; mouth?: "flat" | "sad" | "o" | "frown" | "smile" | "shout" | "grit" | "wobble" | "grin" | "smirk" | "pout" | "talk"; sweat?: boolean; bags?: boolean;
  arms?: "down" | "desk" | "none"; hands?: "stretch" | "none"; tilt?: number; nose?: boolean;
  // animação (etapa B): por olho [esquerdo, direito]; mãos soltando (0 segura, 1 solta e desce); tremor; olho molhado; olhos saltando
  eyeK?: [EyeK | undefined, EyeK | undefined]; lidLR?: [number, number]; eyeS?: number; wet?: number;
  handOff?: [number, number]; shake?: [number, number]; sleeves?: boolean;
  // marcas de anime (0..1, quantizadas): olheira pesada por olho, sombra de desânimo no alto do rosto, sombra sobre os olhos,
  // brilho correndo nos óculos (posição do brilho), veia de raiva (escala), linhas de choque, solavanco (+estica / −achata)
  heavy?: [number, number]; gloom?: number; shade?: number; glint?: number; vein?: number; lines?: number; linesSeed?: number; jolt?: number;
  veins?: boolean;
  // ep. 1: ângulo livre de cada braço (rad, + abre para fora; ≈ 2,6 = para cima), passada das pernas (rad), sem o boné (Teo)
  armA?: [number, number]; stride?: number; noCap?: boolean; zzz?: number;
  // 2º passe: cotovelo por braço (rad; − dobra para dentro), pose pronta por braço (vence armA/elbow), rubor, sem sombra no chão
  elbow?: [number, number]; armP?: [ArmP | undefined, ArmP | undefined]; armT?: [[number, number] | undefined, [number, number] | undefined]; blush?: number; noShadow?: boolean;
};
const qz = (v: number, n: number) => Math.round(Math.min(1, Math.max(0, v)) * n) / n;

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

// ---------------- cabeça: volume ----------------
// contorno afinando: disco azul-marinho deslocado para baixo-direita (lado da sombra) sob o disco do rosto → traço fino em
// cima-esquerda, grosso embaixo-direita. Uma faixa de sombra lilás (cel) e uma luz fina de borda dentro do contorno.
const headTex = (q: number) => canvasTex("head2", 1.12, 1.12, q, (g) => {
  g.fillStyle = NAVY; g.beginPath(); ell(g, 0.006, 0.007, 0.513, 0.513); g.fill();
  g.save(); g.beginPath(); ell(g, 0, 0, 0.5, 0.5); g.clip();
  g.fillStyle = SKIN; g.fillRect(-0.6, -0.6, 1.2, 1.2);
  const gr = g.createRadialGradient(-0.14, -0.18, 0, -0.14, -0.18, 0.8);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.6, "rgba(222,216,246,0)"); gr.addColorStop(0.7, "rgba(222,216,246,0.95)");
  gr.addColorStop(0.86, SHADE); gr.addColorStop(1, "#bfb4e6");
  g.fillStyle = gr; g.fillRect(-0.6, -0.6, 1.2, 1.2);
  g.strokeStyle = "rgba(250,248,255,0.95)"; g.lineWidth = 0.02; g.beginPath(); g.arc(0, 0, 0.479, 0.02 * Math.PI, 0.6 * Math.PI); g.stroke();
  g.restore();
});

// ---------------- olhos ----------------
const EYE: Record<string, [number, number]> = { happy: [0.082, 0.06], normal: [0.082, 0.118], wide: [0.094, 0.138], small: [0.062, 0.088], stretched: [0.108, 0.12], shock: [0.078, 0.096] };
/** olho de anime: íris alta em degradê (violeta fundo → violeta claro embaixo), brilho grande + pequeno (luz de cima-esquerda),
 *  linha grossa da pálpebra de cima com ponta no canto de fora (`side` −1 olho da esquerda da tela, +1 da direita). */
const eyeTex = (kind: string, side: number, q: number) => canvasTex(`eye2-${kind}-${side}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  if (kind === "happy") { // feliz: arco grosso para cima (^), sem íris
    g.strokeStyle = NAVY; g.lineCap = "round"; g.lineWidth = OLI * 2.6; g.beginPath(); g.moveTo(-0.085, 0.03); g.quadraticCurveTo(0, -0.1, 0.085, 0.03); g.stroke();
    return;
  }
  if (kind === "shock") { // choque: olho branco pequeno, pupila virando um ponto
    shape(g, () => ell(g, 0, 0, rx, ry), "#ffffff", OLI * 1.7);
    g.fillStyle = IRIS0; g.beginPath(); ell(g, 0, ry * 0.08, rx * 0.2, rx * 0.2); g.fill();
    return;
  }
  g.save(); g.beginPath(); ell(g, 0, 0, rx, ry); g.clip();
  const gr = g.createLinearGradient(0, -ry, 0, ry);
  gr.addColorStop(0, IRIS0); gr.addColorStop(0.42, IRIS0); gr.addColorStop(0.72, IRIS1); gr.addColorStop(1, IRIS2);
  g.fillStyle = gr; g.fillRect(-rx, -ry, 2 * rx, 2 * ry);
  if (kind !== "stretched") { // pupila mais escura, sutil
    g.fillStyle = "rgba(10,4,40,0.55)"; g.beginPath(); ell(g, 0, -ry * 0.05, rx * 0.42, ry * 0.42); g.fill();
  }
  if (kind === "stretched") { // pálpebra de baixo esticada: borda rosa-avermelhada
    g.fillStyle = "#e0566e"; g.beginPath(); ell(g, 0, ry * 1.02, rx * 0.95, ry * 0.32); g.fill();
    g.fillStyle = "#f3b7c3"; g.beginPath(); ell(g, 0, ry * 1.12, rx * 0.8, ry * 0.2); g.fill();
  }
  g.restore();
  g.beginPath(); ell(g, 0, 0, rx, ry); g.lineWidth = OLI; g.strokeStyle = NAVY; g.stroke();
  if (kind !== "stretched") {
    // pálpebra de cima: meia-lua grossa no meio, afinando nos cantos, com ponta no canto de fora
    g.fillStyle = NAVY; g.beginPath();
    g.ellipse(0, -0.006, rx + 0.012, ry + 0.016, 0, Math.PI * 1.08, Math.PI * 1.92);
    g.ellipse(0, 0, rx - 0.002, ry - 0.002, 0, Math.PI * 1.9, Math.PI * 1.1, true); g.closePath(); g.fill();
    const s = side;
    g.beginPath(); g.moveTo(s * rx * 0.82, -ry * 0.55); g.lineTo(s * (rx + 0.032), -ry * 0.62); g.lineTo(s * rx * 0.98, -ry * 0.28); g.closePath(); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); ell(g, -rx * 0.3, -ry * 0.4, rx * 0.38, rx * 0.38); g.fill();
    g.beginPath(); ell(g, rx * 0.34, ry * 0.3, rx * 0.16, rx * 0.16); g.fill();
  } else { // esticado: só um brilho pequeno (olho seco, sem a linha de cima)
    g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); ell(g, -rx * 0.38, -ry * 0.42, rx * 0.13, rx * 0.13); g.fill();
  }
});

/** cor da pele da cabeça no ponto (x, y em unidades do boneco, y para baixo): a mesma faixa de sombra de headTex */
const skinAt = (x: number, y: number) => {
  const d = Math.hypot(x + 0.14, y + 0.18) / 0.8, f = Math.min(1, Math.max(0, (d - 0.6) / 0.1)) * 0.95;
  const c = [255 + (222 - 255) * f, 255 + (216 - 255) * f, 255 + (246 - 255) * f].map(Math.round);
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};
const lidTex = (kind: string, lids: number, skin: string, q: number) => canvasTex(`lid2-${kind}-${lids.toFixed(2)}-${skin}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  if (kind === "stretched") { // pálpebra desabada do olho que foi solto (TOI 13,0 s): pele só DENTRO do olho redondo, barra grossa
    const cut = -ry + 2 * ry * lids; // e reta por cima da íris (um pouco mais larga que o olho) e um vinco grosso logo acima
    g.save(); g.beginPath(); ell(g, 0, 0, rx + OLI * 0.6, ry + OLI * 0.6); g.clip();
    g.fillStyle = skin; g.fillRect(-rx - 0.03, -ry - 0.03, 2 * rx + 0.06, cut + ry + 0.03);
    g.restore();
    g.strokeStyle = NAVY; g.lineCap = "round";
    g.lineWidth = OLI * 2.6; g.beginPath(); g.moveTo(-rx * 1.1, cut); g.quadraticCurveTo(0, cut + 0.006, rx * 1.1, cut + 0.004); g.stroke();
    g.lineWidth = OLI * 1.9; g.beginPath(); g.moveTo(-rx * 1.0, cut - 0.05); g.quadraticCurveTo(0, cut - 0.056, rx * 1.0, cut - 0.046); g.stroke();
    return;
  }
  const cut = -ry - 0.02 + (2 * ry + 0.04) * lids;
  g.save(); g.beginPath(); ell(g, 0, -0.01, rx + 0.05, ry + 0.03); g.clip();
  g.fillStyle = skin; g.fillRect(-rx - 0.05, -ry - 0.06, 2 * rx + 0.1, cut + ry + 0.06);
  g.restore();
  // linha da pálpebra caída: grossa como cílio, afinando nas pontas; vinco fino acima quando o olho pesa
  g.fillStyle = NAVY; g.beginPath(); g.moveTo(-rx - 0.012, cut - 0.008); g.quadraticCurveTo(0, cut + 0.05, rx + 0.012, cut - 0.008);
  g.quadraticCurveTo(0, cut + 0.012, -rx - 0.012, cut - 0.008); g.fill();
  if (lids > 0.3) { g.lineWidth = OLI * 0.8; g.strokeStyle = NAVY; g.beginPath(); g.moveTo(-rx * 0.7, cut - 0.028); g.quadraticCurveTo(0, cut - 0.0, rx * 0.7, cut - 0.028); g.stroke(); }
});

/** olheira: borda rosa colada embaixo do olho + meia-lua lilás em degradê + arco violeta fino mais abaixo (mesmo canvas do olho) */
const bagTex = (kind: string, heavy: number, q: number) => canvasTex(`bag2-${kind}-${heavy}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  const dy = 0.03 + heavy * 0.02, a = 0.55 + heavy * 0.4;
  g.save(); g.beginPath(); ell(g, 0, dy, rx * (1.12 + heavy * 0.12), ry * (1.1 + heavy * 0.12)); g.clip();
  const gr = g.createLinearGradient(0, ry * 0.3, 0, ry + dy * 2 + 0.02);
  gr.addColorStop(0, `rgba(176,140,232,${a})`); gr.addColorStop(1, "rgba(176,140,232,0)");
  g.fillStyle = gr; g.fillRect(-rx * 1.4, -ry, rx * 2.8, ry * 2.6);
  g.globalCompositeOperation = "destination-out"; g.beginPath(); ell(g, 0, 0, rx + 0.003, ry + 0.003); g.fill();
  g.restore();
  g.lineWidth = 0.012; g.strokeStyle = "#e2607e"; g.beginPath(); g.ellipse(0, 0.006, rx * 0.95, ry * 1.0, 0, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
  g.lineWidth = 0.007 + heavy * 0.004; g.strokeStyle = "#6a52c4"; g.beginPath();
  g.ellipse(0, dy + 0.012, rx * (1.0 + heavy * 0.1), ry * (1.04 + heavy * 0.1), 0, 0.28 * Math.PI, 0.72 * Math.PI); g.stroke();
  if (heavy > 0.5) { g.beginPath(); g.ellipse(0, dy + 0.04, rx * 0.95, ry * 1.04, 0, 0.32 * Math.PI, 0.68 * Math.PI); g.stroke(); }
});

/** sobrancelha grossa afinando para fora (canônica: olho da direita da tela, ponta de dentro em x<0); espelhar com sx=−1 */
const browTex = (arch: number, q: number) => canvasTex(`brow2-${arch}`, 0.34, 0.14, q, (g) => { // arch: arco (−0,034) ou reta de bronca (−0,004)
  const P = (t: number): [number, number] => { const u = 1 - t; return [u * u * -0.095 + 2 * u * t * 0 + t * t * 0.095, u * u * 0.012 + 2 * u * t * arch + t * t * 0.022]; };
  const W = (t: number) => 0.054 - 0.03 * t;
  const L: [number, number][] = [], R: [number, number][] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, [x, y] = P(t), [x2, y2] = P(Math.min(1, t + 0.01)), [x1, y1] = P(Math.max(0, t - 0.01));
    const nx = -(y2 - y1), ny = x2 - x1, n = Math.hypot(nx, ny) || 1;
    L.push([x + (nx / n) * W(t) / 2, y + (ny / n) * W(t) / 2]); R.push([x - (nx / n) * W(t) / 2, y - (ny / n) * W(t) / 2]);
  }
  g.fillStyle = NAVY; g.beginPath(); g.moveTo(...L[0]); for (const p of L) g.lineTo(...p); for (const p of R.reverse()) g.lineTo(...p); g.closePath(); g.fill();
  const [x0, y0] = P(0), [x1, y1] = P(1);
  g.beginPath(); ell(g, x0, y0, W(0) / 2, W(0) / 2); g.fill(); g.beginPath(); ell(g, x1, y1, W(1) / 2, W(1) / 2); g.fill();
});

const mouthTex = (kind: string, q: number) => canvasTex(`mouth2-${kind}`, 0.36, 0.3, q, (g) => {
  g.strokeStyle = NAVY; g.lineWidth = 0.03;
  if (kind === "o") {
    shape(g, () => ell(g, 0, 0, 0.04, 0.054), "#3a2160", OLI * 1.6);
    g.fillStyle = "#f08aa0"; g.beginPath(); ell(g, 0, 0.026, 0.024, 0.016); g.fill();
  } else if (kind === "shout") { // boca de susto: escancarada, dentes de cima, língua
    const m = () => { g.moveTo(0, -0.075); g.bezierCurveTo(0.055, -0.075, 0.085, 0.02, 0.08, 0.075); g.bezierCurveTo(0.075, 0.13, -0.075, 0.13, -0.08, 0.075);
      g.bezierCurveTo(-0.085, 0.02, -0.055, -0.075, 0, -0.075); g.closePath(); };
    shape(g, m, "#2e1548", OLI * 1.8);
    g.save(); g.beginPath(); m(); g.clip();
    g.fillStyle = "#ef7f98"; g.beginPath(); ell(g, 0.0, 0.125, 0.06, 0.045); g.fill();
    g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); ell(g, 0, -0.068, 0.05, 0.016); g.fill();
    g.restore();
  } else if (kind === "grit") { // dentes cerrados: retângulo de dentes com risco no meio, cantos tensos
    const m = () => { g.moveTo(-0.1, -0.035); g.quadraticCurveTo(0, -0.05, 0.1, -0.035); g.lineTo(0.09, 0.04); g.quadraticCurveTo(0, 0.055, -0.09, 0.04); g.closePath(); };
    shape(g, m, "#ffffff", OLI * 1.6);
    g.lineWidth = OLI * 0.9; g.beginPath(); g.moveTo(-0.095, 0.003); g.quadraticCurveTo(0, -0.004, 0.095, 0.003);
    for (const x of [-0.06, -0.02, 0.02, 0.06]) { g.moveTo(x, -0.04); g.lineTo(x * 0.98, 0.048); } g.stroke();
    g.lineWidth = OLI; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.115, -0.05); g.lineTo(s * 0.128, -0.015); g.moveTo(s * 0.118, 0.06); g.lineTo(s * 0.13, 0.03); g.stroke(); }
  } else if (kind === "wobble") { // linha tremida (cansado/nervoso)
    g.lineWidth = 0.02; g.beginPath(); g.moveTo(-0.075, 0.01);
    for (let i = 0; i < 4; i++) { const x = -0.075 + i * 0.0375; g.quadraticCurveTo(x + 0.019, 0.01 + (i % 2 ? 0.02 : -0.02), x + 0.0375, 0.01); } g.stroke();
  } else if (kind === "grin") { // sorriso aberto (D), dentes de cima e língua
    const m = () => { g.moveTo(-0.1, -0.03); g.quadraticCurveTo(0, -0.045, 0.1, -0.03); g.quadraticCurveTo(0.09, 0.09, 0, 0.095); g.quadraticCurveTo(-0.09, 0.09, -0.1, -0.03); g.closePath(); };
    shape(g, m, "#2e1548", OLI * 1.6); g.save(); g.beginPath(); m(); g.clip();
    g.fillStyle = "#ffffff"; g.fillRect(-0.1, -0.05, 0.2, 0.035); g.fillStyle = "#ef7f98"; g.beginPath(); ell(g, 0, 0.085, 0.055, 0.035); g.fill(); g.restore();
  } else if (kind === "smirk") { // sorriso de lado (um canto sobe)
    g.beginPath(); g.moveTo(-0.07, 0.01); g.quadraticCurveTo(0.01, 0.04, 0.08, -0.04); g.stroke();
    g.lineWidth = OLI; g.beginPath(); g.moveTo(0.07, -0.055); g.quadraticCurveTo(0.09, -0.035, 0.085, -0.015); g.stroke();
  } else if (kind === "pout") { // bico (birra)
    shape(g, () => ell(g, 0, 0.0, 0.035, 0.026), "#e86a86", OLI * 1.4);
    g.lineWidth = OLI; g.beginPath(); g.moveTo(-0.06, -0.035); g.quadraticCurveTo(-0.045, -0.05, -0.03, -0.03); g.moveTo(0.06, -0.035); g.quadraticCurveTo(0.045, -0.05, 0.03, -0.03); g.stroke();
  } else if (kind === "talk") { // falando: boca entreaberta
    const m = () => { g.moveTo(-0.075, -0.02); g.quadraticCurveTo(0, -0.04, 0.075, -0.02); g.quadraticCurveTo(0.07, 0.085, 0, 0.09); g.quadraticCurveTo(-0.07, 0.085, -0.075, -0.02); g.closePath(); };
    shape(g, m, "#3a2160", OLI * 1.5); g.save(); g.beginPath(); m(); g.clip(); g.fillStyle = "#ef7f98"; g.beginPath(); ell(g, 0, 0.08, 0.045, 0.03); g.fill(); g.restore();
  } else if (kind === "sad") { g.beginPath(); g.moveTo(-0.09, 0.045); g.quadraticCurveTo(0, -0.055, 0.09, 0.045); g.stroke(); }
  else if (kind === "frown") { g.beginPath(); g.moveTo(-0.085, 0.03); g.quadraticCurveTo(-0.03, -0.03, 0.0, 0.0); g.quadraticCurveTo(0.04, 0.03, 0.085, -0.01); g.stroke(); }
  else if (kind === "smile") { g.beginPath(); g.moveTo(-0.085, -0.02); g.quadraticCurveTo(0, 0.075, 0.085, -0.02); g.stroke(); }
  else { g.beginPath(); g.moveTo(-0.055, 0); g.lineTo(0.055, 0); g.stroke(); }
});

const noseTex = (q: number) => canvasTex("nose2", 0.1, 0.1, q, (g) => { // risquinho de nariz em 3/4
  g.strokeStyle = NAVY; g.lineWidth = 0.014; g.beginPath(); g.moveTo(-0.012, -0.02); g.quadraticCurveTo(0.02, 0.012, -0.008, 0.02); g.stroke();
});

/** lente dos óculos (uma por olho, encolhe junto no 3/4); `gl` = posição do brilho que atravessa a lente (0 = nenhum) */
const lensTex = (gl: number, q: number) => canvasTex(`lens-${gl}`, 0.3, 0.3, q, (g) => {
  const r = 0.104;
  g.beginPath(); ell(g, 0, 0, r, r * 0.95); g.fillStyle = "rgba(205,222,255,0.3)"; g.fill();
  if (gl > 0) {
    g.save(); g.beginPath(); ell(g, 0, 0, r, r * 0.95); g.clip();
    const p = -0.2 + 0.4 * gl; g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath();
    g.moveTo(p - 0.07, -0.15); g.lineTo(p + 0.0, -0.15); g.lineTo(p - 0.12, 0.15); g.lineTo(p - 0.19, 0.15); g.closePath();
    g.moveTo(p + 0.03, -0.15); g.lineTo(p + 0.06, -0.15); g.lineTo(p - 0.06, 0.15); g.lineTo(p - 0.09, 0.15); g.closePath(); g.fill();
    g.restore();
    if (gl > 0.3 && gl < 0.8) { // estrelinha no aro
      g.fillStyle = "#ffffff"; g.save(); g.translate(r * 0.62, -r * 0.62); g.beginPath();
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, rr = i % 2 ? 0.012 : 0.05; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); g.restore();
    }
  }
  g.beginPath(); ell(g, 0, 0, r, r * 0.95); g.lineWidth = 0.022; g.strokeStyle = NAVY; g.stroke();
});
const bridgeTex = (q: number) => canvasTex("bridge", 1, 0.1, q, (g) => {
  g.lineWidth = 0.022; g.strokeStyle = NAVY; g.lineCap = "butt"; g.beginPath(); g.moveTo(-0.5, 0.0); g.quadraticCurveTo(0, -0.05, 0.5, 0.0); g.stroke();
});

/** sombras de expressão recortadas no círculo da cabeça: "gloom" = desânimo no alto do rosto (com riscos verticais),
 *  "eyes" = sombra baixando sobre os olhos (bronca) */
const moodTex = (kind: "gloom" | "eyes", v: number, q: number) => canvasTex(`mood-${kind}-${v}`, 1.12, 1.12, q, (g) => {
  g.save(); g.beginPath(); ell(g, 0, 0, 0.49, 0.49); g.clip();
  if (kind === "gloom") {
    const gr = g.createLinearGradient(0, -0.5, 0, -0.02);
    gr.addColorStop(0, `rgba(72,44,150,${0.62 * v})`); gr.addColorStop(1, "rgba(72,44,150,0)");
    g.fillStyle = gr; g.fillRect(-0.6, -0.6, 1.2, 0.6);
    g.strokeStyle = `rgba(40,22,110,${0.6 * v})`; g.lineWidth = 0.011;
    for (const [x, l] of [[-0.2, 0.2], [-0.12, 0.28], [-0.04, 0.22], [0.04, 0.3], [0.12, 0.24], [0.2, 0.18]] as [number, number][]) {
      g.beginPath(); g.moveTo(x, -0.48); g.lineTo(x, -0.48 + l * v); g.stroke(); }
  } else {
    g.beginPath(); ell(g, 0, -0.36, 0.62, 0.46); g.clip();
    const gr = g.createLinearGradient(0, -0.5, 0, 0.1);
    gr.addColorStop(0, `rgba(40,24,110,${0.6 * v})`); gr.addColorStop(1, `rgba(40,24,110,${0.36 * v})`);
    g.fillStyle = gr; g.fillRect(-0.6, -0.6, 1.2, 0.72);
  }
  g.restore();
});

/** veia de raiva (💢): quatro curvas com o canto virado para o centro */
const angerTex = (q: number) => canvasTex("anger", 0.24, 0.24, q, (g) => {
  const draw = () => { for (let i = 0; i < 4; i++) { g.save(); g.rotate((i * Math.PI) / 2); g.beginPath(); g.moveTo(0.024, -0.082); g.quadraticCurveTo(0.026, -0.026, 0.082, -0.024); g.stroke(); g.restore(); } };
  g.strokeStyle = "#7a1426"; g.lineWidth = 0.036; draw();
  g.strokeStyle = "#f0384c"; g.lineWidth = 0.022; draw();
});

/** linhas de choque saindo da cabeça (comprimento × v); `seed` alterna o desenho para vibrar */
const shockTex = (v: number, seed: number, q: number) => canvasTex(`shock-${v}-${seed}`, 2.2, 2.2, q, (g) => {
  g.fillStyle = NAVY;
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI * 0.5 + (i - 6) * 0.27 + (seed ? 0.11 : 0), r0 = 0.64 + 0.04 * ((i * 7 + seed * 3) % 3), L = (0.2 + 0.12 * (((i * 5 + seed) % 4) / 3)) * v;
    const w = 0.022, ca = Math.cos(a), sa = Math.sin(a);
    g.beginPath(); g.moveTo(ca * r0 - sa * w * 0.2, sa * r0 + ca * w * 0.2); g.lineTo(ca * (r0 + L) - sa * w, sa * (r0 + L) + ca * w);
    g.lineTo(ca * (r0 + L) + sa * w, sa * (r0 + L) - ca * w); g.lineTo(ca * r0 + sa * w * 0.2, sa * r0 - ca * w * 0.2); g.closePath(); g.fill();
  }
});

/** bolha de sono saindo do nariz (anime) */
const bubbleTex = (q: number) => canvasTex("bubble", 0.4, 0.4, q, (g) => {
  g.fillStyle = "rgba(190,230,255,0.75)"; g.beginPath(); ell(g, 0.03, 0.03, 0.15, 0.15); g.fill(); g.lineWidth = 0.014; g.strokeStyle = NAVY; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -0.03, -0.04, 0.035, 0.025, -0.5); g.fill();
});
export const sweatTex = (q: number) => canvasTex("sweat", 0.16, 0.24, q, (g) => {
  const gr = g.createLinearGradient(0, -0.1, 0, 0.1); gr.addColorStop(0, "#bfe6ff"); gr.addColorStop(1, "#6cbcf2");
  shape(g, () => { g.moveTo(0, -0.1); g.quadraticCurveTo(0.06, 0.0, 0.055, 0.04); g.arc(0, 0.04, 0.055, 0, Math.PI); g.quadraticCurveTo(-0.06, 0.0, 0, -0.1); }, gr, 0.02);
  g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -0.018, 0.035, 0.012, 0.02, -0.3); g.fill();
});

// brilho de lágrima por cima do olho (faixa azulada embaixo + reflexo)
const wetTex = (kind: string, q: number) => canvasTex(`wet-${kind}`, 0.46, 0.5, q, (g) => {
  const [rx, ry] = EYE[kind] ?? EYE.normal;
  g.save(); g.beginPath(); ell(g, 0, 0, rx, ry); g.clip();
  g.fillStyle = "rgba(150,205,255,0.55)"; g.beginPath(); ell(g, 0, ry * 0.95, rx * 1.1, ry * 0.42); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 0.012; g.beginPath(); g.arc(0, ry * 0.2, rx * 0.78, 0.35 * Math.PI, 0.65 * Math.PI); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -rx * 0.35, -ry * 0.4, rx * 0.2, rx * 0.2); g.fill();
  g.restore();
});

const veinTex = (q: number) => canvasTex("veins2", 0.2, 0.2, q, (g) => { // veias vermelhas no canto do olho
  g.strokeStyle = "#e0485e"; g.lineWidth = 0.011;
  for (const [a, b, c, d] of [[0.07, 0, -0.05, -0.035], [0.07, 0, -0.06, 0.02], [0.02, -0.012, -0.02, -0.07], [-0.01, 0.008, -0.03, 0.05], [0.07, 0, -0.07, -0.005]]) {
    g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 0.008, (b + d) / 2 - 0.006, c, d); g.stroke(); }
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
      case "cap": { // boné do Teo: calota + aba larga para a frente (de frente, a aba é uma meia-lua escura logo acima dos olhos)
        const cc = lk.capC ?? "#d8402c", cd = lk.capD ?? "#a52a1c";
        if (layer === "back") { shape(g, () => scallop(g, 0, -0.06, 0.55, 0.5, 13, 0.035, 4), c, OL); }
        if (layer === "front") {
          g.save(); g.beginPath(); g.rect(-0.7, -0.8, 1.4, 0.6); g.clip(); shape(g, () => ell(g, 0, -0.1, 0.545, 0.56), cc, OL); g.restore();
          g.strokeStyle = cd; g.lineWidth = 0.02; g.beginPath(); g.moveTo(0, -0.66); g.quadraticCurveTo(-0.05, -0.4, 0, -0.2); g.stroke();
          shape(g, () => ell(g, 0, -0.665, 0.05, 0.03), cd, OLI);
          if (view === "front") shape(g, () => { g.moveTo(-0.6, -0.2); g.quadraticCurveTo(0, -0.31, 0.6, -0.2); g.quadraticCurveTo(0.66, -0.08, 0.5, -0.06); g.quadraticCurveTo(0, -0.14, -0.5, -0.06); g.quadraticCurveTo(-0.66, -0.08, -0.6, -0.2); }, cd, OL);
          else shape(g, () => rrect(g, -0.16, -0.24, 0.32, 0.1, 0.04), cd, OLI);
          // mechas saindo do boné nos lados
          for (const sx of [-1, 1]) shape(g, () => { g.moveTo(sx * 0.5, -0.16); g.lineTo(sx * 0.6, -0.02); g.lineTo(sx * 0.5, -0.04); g.lineTo(sx * 0.56, 0.07); g.lineTo(sx * 0.44, -0.02); g.closePath(); }, c, OLI);
        }
        break;
      }
      case "pigtails": { // a Lia: franja reta e duas marias-chiquinhas com laço
        if (layer === "back") for (const sx of [-1, 1]) {
          shape(g, () => ell(g, sx * 0.62, 0.02, 0.17, 0.24, sx * 0.4), c, OL);
          shape(g, () => { g.moveTo(sx * 0.5, -0.12); g.lineTo(sx * 0.62, -0.2); g.lineTo(sx * 0.6, -0.04); g.closePath(); }, lk.band ?? "#ff5c8a", OLI);
        }
        if (layer === "front") {
          // 3º passe: franja mais curta e com as pontas cheias (antes a faixa branca em «V» lia como sobrancelha brava e
          // escondia as sobrancelhas de verdade, então a Lia tinha sempre a mesma cara)
          const fy = -0.3, fx = Math.sqrt(0.535 * 0.535 - (fy + 0.04) * (fy + 0.04)) - 0.01;
          g.save(); g.beginPath(); g.rect(-0.7, -0.75, 1.4, 0.75 + fy); g.clip(); shape(g, () => scallop(g, 0, -0.04, 0.535, 0.55, 16, 0.02, 2), c, OL); g.restore();
          const zig = () => { g.moveTo(-fx, fy); for (let i = 0; i <= 8; i++) g.lineTo(-fx + (i * 2 * fx) / 8, fy + (i % 2 ? 0.045 : 0)); };
          g.beginPath(); zig(); g.closePath(); g.fillStyle = c; g.fill();
          g.beginPath(); zig(); g.lineWidth = OL; g.strokeStyle = NAVY; g.stroke();
        }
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
      // cordões com ponteira, bolso, barra canelada e dobras (moletom com volume)
      g.strokeStyle = NAVY; g.lineWidth = 0.022; g.beginPath(); g.moveTo(-0.08, -0.4); g.quadraticCurveTo(-0.1, -0.26, -0.09, -0.14); g.moveTo(0.08, -0.4); g.quadraticCurveTo(0.11, -0.26, 0.105, -0.12); g.stroke();
      for (const [x, y] of [[-0.09, -0.12], [0.105, -0.1]]) shape(g, () => rrect(g, x - 0.022, y - 0.01, 0.044, 0.06, 0.02), "#f4f2ff", OLI);
      shape(g, () => rrect(g, -0.32, 0.1, 0.64, 0.25, 0.1), lk.topD, OLI * 1.4);
      shape(g, () => rrect(g, -0.63, 0.38, 1.26, 0.1, 0.03), lk.topD, OLI * 1.4);
      g.strokeStyle = "rgba(30,20,80,0.3)"; g.lineWidth = 0.008; for (let x = -0.58; x < 0.6; x += 0.05) { g.beginPath(); g.moveTo(x, 0.4); g.lineTo(x, 0.46); g.stroke(); }
      g.strokeStyle = lk.topD; g.lineWidth = OLI * 1.2;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.52, -0.2); g.quadraticCurveTo(s * 0.44, -0.12, s * 0.46, -0.02); g.moveTo(s * 0.55, 0.05); g.quadraticCurveTo(s * 0.47, 0.12, s * 0.5, 0.22); g.stroke(); }
      g.beginPath(); g.moveTo(-0.2, -0.05); g.quadraticCurveTo(-0.15, 0.0, -0.2, 0.06); g.stroke();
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

const legTex = (lk: Look, q: number) => canvasTex(`leg1-${lk.id}`, 0.45, 1.6, q, (g) => {
  shape(g, () => rrect(g, -0.15, -0.75, 0.3, 1.32, 0.1), lk.legs ?? "#3b4a8a", OL);
  shape(g, () => rrect(g, -0.17, 0.52, 0.38, 0.2, 0.1), "#4a3320", OL);
});
export const armTex = (lk: Look, q: number) => canvasTex(`arm2-${lk.id}`, 0.3, 0.75, q, (g) => {
  const body = () => rrect(g, -0.11, -0.33, 0.22, 0.66, 0.11);
  shape(g, body, lk.kind === "jacket" ? tweed(g, lk.top, lk.topD) : lk.top, OL);
  g.save(); g.beginPath(); body(); g.clip(); g.fillStyle = "rgba(40,30,90,0.14)"; g.fillRect(0.03, -0.4, 0.12, 0.8); g.restore();
  g.strokeStyle = lk.topD; g.lineWidth = OLI; // dobras no cotovelo
  g.beginPath(); g.moveTo(-0.07, 0.02); g.quadraticCurveTo(-0.01, 0.05, 0.05, 0.0); g.moveTo(-0.05, 0.09); g.quadraticCurveTo(0.0, 0.11, 0.04, 0.07); g.stroke();
});
/** mão-luva gorda: palma + três dedos arredondados em cima, sombra lilás embaixo e risco de sombra nas pontas */
export const mittenTex = (q: number) => canvasTex("mitten2", 0.38, 0.38, q, (g) => {
  const gr = g.createLinearGradient(-0.1, -0.14, 0.12, 0.15); gr.addColorStop(0, SKIN); gr.addColorStop(0.55, SKIN); gr.addColorStop(1, SHADE);
  const parts = [() => rrect(g, -0.15, -0.1, 0.3, 0.25, 0.12), () => ell(g, -0.085, -0.1, 0.052, 0.055), () => ell(g, 0.0, -0.12, 0.055, 0.058), () => ell(g, 0.085, -0.1, 0.052, 0.055)];
  g.strokeStyle = NAVY; g.lineWidth = OL * 2; for (const p of parts) { g.beginPath(); p(); g.stroke(); }
  g.fillStyle = gr; for (const p of parts) { g.beginPath(); p(); g.fill(); }
  g.lineWidth = OLI; g.strokeStyle = NAVY;
  for (const x of [-0.042, 0.043]) { g.beginPath(); g.moveTo(x, -0.13); g.quadraticCurveTo(x + 0.004, -0.09, x - 0.002, -0.06); g.stroke(); }
  g.strokeStyle = "rgba(90,70,170,0.55)"; g.beginPath(); g.moveTo(-0.11, -0.085); g.quadraticCurveTo(0, -0.06, 0.11, -0.085); g.stroke();
  g.strokeStyle = NAVY; g.beginPath(); g.moveTo(-0.05, 0.05); g.quadraticCurveTo(0, 0.085, 0.06, 0.055); g.stroke();
});
export const fingerTex = (len: number, q: number) => canvasTex(`finger2-${len}`, len + 0.08, 0.17, q, (g) => {
  const r = 0.062;
  const gr = g.createLinearGradient(0, -r, 0, r); gr.addColorStop(0, SKIN); gr.addColorStop(0.5, SKIN); gr.addColorStop(0.62, "#e6e1f8"); gr.addColorStop(1, SHADE);
  shape(g, () => rrect(g, -len / 2, -r, len, 2 * r, r), gr, OL);
  g.lineWidth = OLI; g.strokeStyle = NAVY;
  for (const x of [-len * 0.08, len * 0.16]) { g.beginPath(); g.moveTo(x, -r * 0.5); g.quadraticCurveTo(x + 0.012, 0, x, r * 0.5); g.stroke(); }
  g.strokeStyle = "rgba(90,70,170,0.6)"; g.beginPath(); g.moveTo(len / 2 - r * 1.2, r * 0.55); g.quadraticCurveTo(len / 2 - r * 0.45, r * 0.8, len / 2 - r * 0.12, r * 0.3); g.stroke();
});
export const cuffTex = (lk: Look, q: number) => canvasTex(`cuff2-${lk.id}`, 0.42, 0.5, q, (g) => {
  shape(g, () => rrect(g, -0.17, -0.22, 0.34, 0.44, 0.08), lk.top, OL);
  g.save(); g.beginPath(); rrect(g, -0.17, -0.22, 0.34, 0.44, 0.08); g.clip(); g.fillStyle = "rgba(40,30,90,0.14)"; g.fillRect(0.05, -0.3, 0.2, 0.6); g.restore();
  shape(g, () => rrect(g, -0.18, -0.22, 0.36, 0.11, 0.05), lk.topD, OL);
  g.strokeStyle = "rgba(30,20,80,0.35)"; g.lineWidth = 0.008; for (let x = -0.14; x < 0.16; x += 0.035) { g.beginPath(); g.moveTo(x, -0.2); g.lineTo(x, -0.13); g.stroke(); }
});

// ---------------- braço com cotovelo (2º passe) ----------------
const UA = 0.38, FA = 0.38; // braço e antebraço (raio da cabeça = 0,5)
export const limbTex = (lk: Look, part: "u" | "f", q: number) => canvasTex(`limb-${lk.id}-${part}`, 0.26, 0.52, q, (g) => {
  const len = part === "u" ? 0.44 : 0.42, body = () => rrect(g, -0.1, -len / 2, 0.2, len, 0.1);
  shape(g, body, lk.kind === "jacket" ? tweed(g, lk.top, lk.topD) : lk.top, OL);
  g.save(); g.beginPath(); body(); g.clip(); g.fillStyle = "rgba(40,30,90,0.14)"; g.fillRect(0.03, -0.3, 0.1, 0.6); g.restore();
  if (part === "f") shape(g, () => rrect(g, -0.11, len / 2 - 0.09, 0.22, 0.09, 0.04), lk.topD, OLI * 1.3); // punho
});
/** alvo da mão (em relação ao ombro, lado canônico = direita da tela) → ângulos de ombro e cotovelo, cotovelo para fora */
const ik = (tx: number, ty: number): [number, number] => {
  const d = Math.min(UA + FA - 0.001, Math.max(0.12, Math.hypot(tx, ty))), phi = Math.atan2(tx, -ty);
  const al = Math.acos(Math.min(1, Math.max(-1, (UA * UA + d * d - FA * FA) / (2 * UA * d))));
  const be = Math.acos(Math.min(1, Math.max(-1, (UA * UA + FA * FA - d * d) / (2 * UA * FA))));
  return [phi + al, -(Math.PI - be)];
};
const ARM_T: Partial<Record<ArmP, [number, number]>> = { // alvo da mão no corpo (x, y), ombro em (0,5; −0,62)
  hips: [0.66, -1.05], chin: [0.1, -0.5], face: [0.12, -0.12], scratch: [0.4, 0.1], head: [0.3, 0.16], cross: [-0.2, -0.8],
  hold: [0.18, -1.0], chest: [0.12, -0.82], thumb: [0.3, -0.8] };
const ARM_A: Partial<Record<ArmP, [number, number]>> = { down: [0.14, 0.1], point: [1.45, 0.05], pointUp: [2.55, 0.1], cheer: [2.8, 0.15],
  wave: [2.35, 0.5], shrug: [0.95, 1.5], pointDown: [0.75, 0.25] };
export const armPose = (n: ArmP, _s: number): [number, number] => {
  const t = ARM_T[n]; if (t) return ik(t[0] - 0.5, t[1] + 0.62);
  return ARM_A[n] ?? [0.14, 0.1];
};
const SHADOW_MAT = new THREE.MeshBasicMaterial({ color: "#1a1530", transparent: true, opacity: 0.24, depthWrite: false });
const blushTex = (q: number) => canvasTex("blush", 0.2, 0.12, q, (g) => {
  g.fillStyle = "rgba(255,120,150,0.55)"; g.beginPath(); ell(g, 0, 0, 0.085, 0.04); g.fill();
  g.strokeStyle = "rgba(220,70,110,0.8)"; g.lineWidth = 0.008; for (const x of [-0.04, 0, 0.04]) { g.beginPath(); g.moveTo(x + 0.012, -0.02); g.lineTo(x - 0.012, 0.02); g.stroke(); }
});

// ---------------- boneco ----------------
type CharP = { look: Look; pose?: Pose; q?: number; pos: V3; k: number; cam: V3; facing?: 1 | -1; standing?: boolean; view?: "front" | "back" };
const EYE_TH = 0.335; // ângulo do olho no globo (rad): olhos um pouco mais afastados que antes
/** pos = centro da cabeça em metros; o boneco gira para a câmera (recorte), e a vista (frente/costas) sai da direção em que ele olha */
export const Char: React.FC<CharP> = ({ look: lk0, pose = {}, q = 400, pos, k, cam, facing = -1, standing = false, view: vForce }) => {
  const lk: Look = pose.noCap && lk0.hair === "cap" ? { ...lk0, id: `${lk0.id}-nocap`, hair: "curls" } : lk0;
  const ry = Math.atan2(cam[0] - pos[0], cam[2] - pos[2]);
  const view: "front" | "back" = vForce ?? (Math.sign(cam[2] - pos[2]) === facing ? "front" : "back");
  const yaw = (pose.look ?? 0) * 0.62, ly = (pose.lookY ?? 0) * 0.08;
  // traço sobre a esfera: ângulo horizontal th, altura y → x na tela e quanto ele encolhe (cos)
  const S = (th: number, y: number, bulge = 1) => { const R = Math.sqrt(Math.max(0.01, 0.25 - y * y)) * bulge, a = th + yaw; return { x: R * Math.sin(a), c: Math.max(0.2, Math.cos(a)) }; };
  const ek = pose.eyes ?? "normal";
  const L = (n: number) => n * 0.012; // afastamento entre camadas (evita briga de profundidade)
  const body: React.ReactNode[] = [], head: React.ReactNode[] = [], top: React.ReactNode[] = [];
  const add = (arr: React.ReactNode[], key: string, p: PartP) => arr.push(<Part key={key} {...p} />);
  const far = yaw < 0 ? 1 : -1; // lado da cabeça oposto ao rosto (têmpora visível)
  const hairShift = lk.hair === "tuft" || lk.hair === "wild" ? 0.3 * Math.sin(yaw) : 0;
  add(head, "hairB", { t: hairTex(lk, "back", view, q), w: 1.9, h: 1.9, x: lk.hair === "wild" ? -0.12 * Math.sin(yaw) : 0, z: L(0), o: 1 });
  if (standing && pose.stride === undefined) add(body, "legs", { t: legsTex(lk, q), w: 0.9, h: 1.6, y: -2.0, z: L(1), o: 2 });
  if (standing && pose.stride !== undefined) for (const s of [-1, 1]) body.push( // passada: cada perna gira no quadril
    <Part key={`leg${s}`} t={legTex(lk, q)} w={0.45} h={1.6} x={s * 0.2} y={-1.3} z={L(1 + (s > 0 ? 0.2 : 0))} py={0.7} rot={s * pose.stride} o={2} />);
  if (pose.arms !== "none") for (const s of [-1, 1] as const) { // braços SEMPRE (2º passe): ombro → cotovelo → mão, na frente do tronco
    const si = s < 0 ? 0 : 1, nm = pose.armP?.[si];
    const tg = pose.armT?.[si];
    const [a, e] = tg ? ik(tg[0] - 0.5, tg[1] + 0.62) : nm ? armPose(nm, s) : [pose.armA ? pose.armA[si] : 0.14, pose.elbow ? pose.elbow[si] : (pose.armA ? 0.12 : 0.1)];
    const up = nm === "chin" || nm === "face" || nm === "scratch" || nm === "head";
    const pt = nm === "point" || nm === "pointUp" || nm === "pointDown";
    const z = up ? L(7.4 + si * 0.05) : L(2.4 + si * 0.05), o = up ? 11 : 3.5;
    body.push(
      <group key={`arm${s}`} position={[s * 0.5, -0.62, z]} scale={[s, 1, 1]}>
        <group rotation={[0, 0, a]}>
          <Part t={limbTex(lk, "u", q)} w={0.26} h={0.5} y={-UA / 2} o={o} />
          <group position={[0, -UA, L(0.1)]} rotation={[0, 0, e]}>
            <Part t={limbTex(lk, "f", q)} w={0.26} h={0.52} y={-FA / 2} o={o + 0.05} />
            <Part t={mittenTex(q)} w={0.38} h={0.38} y={-FA - 0.09} z={L(0.15)} rot={Math.PI} o={o + 0.1} />
            {pt ? <Part t={fingerTex(0.28, q)} w={0.36} h={0.17} y={-FA - 0.26} z={L(0.2)} rot={-Math.PI / 2} o={o + 0.15} /> : null}
          </group>
        </group>
      </group>);
  }
  if (standing && !pose.noShadow) { const hgt = Math.max(0, pos[1] - 2.72 * k), sc = Math.max(0.3, 1 - hgt * 0.8); // sombra de contato no chão (y = 0)
    top.push(<mesh key="shadow" position={[0, -pos[1] + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.62 * sc, 0.3 * sc, 1]} material={SHADOW_MAT} renderOrder={0}><circleGeometry args={[1, 28]} /></mesh>); }
  add(body, "torso", { t: torsoTex(lk, view, q), w: 1.5, h: 1.2, y: -0.95, z: L(2), o: 3 });
  add(head, "head", { t: headTex(q), w: 1.12, h: 1.12, z: L(3), o: 4 });
  if ((pose.gloom ?? 0) > 0.05) add(head, "gloom", { t: moodTex("gloom", qz(pose.gloom!, 4), q), w: 1.12, h: 1.12, z: L(5.2), o: 7.5 });
  const ey = 0.01 + ly, es = pose.eyeS ?? 1;
  const eyeX: number[] = [], eyeC: number[] = [];
  if (view === "front") {
    for (const s of [-1, 1]) {
      const si = s < 0 ? 0 : 1, kk = pose.eyeK?.[si] ?? ek, lids = pose.lidLR?.[si] ?? pose.lids ?? 0;
      const { x, c } = S(s * EYE_TH, ey); eyeX.push(x); eyeC.push(c);
      const [, rY] = EYE[kk] ?? EYE.normal;
      if (pose.bags !== false && kk !== "shock" && kk !== "happy") add(head, `bag${s}`, { t: bagTex(kk, qz(pose.heavy?.[si] ?? 0, 2), q), w: 0.46, h: 0.5, x, y: ey, z: L(4), sx: es * c, sy: es, o: 5 });
      add(head, `eye${s}`, { t: eyeTex(kk, s, q), w: 0.46, h: 0.5, x, y: ey, z: L(4.5), sx: es * c, sy: es, o: 6 });
      if ((pose.wet ?? 0) > 0.25 && kk !== "shock") add(head, `wet${s}`, { t: wetTex(kk, q), w: 0.46, h: 0.5, x, y: ey, z: L(4.7), sx: es * c, sy: es, o: 6 });
      if (lids > 0.02 && kk !== "shock" && kk !== "happy") add(head, `lid${s}`, { t: lidTex(kk, Math.round(lids * 20) / 20, skinAt(x, -ey), q), w: 0.46, h: 0.5, x, y: ey, z: L(5), sx: es * c, sy: es, o: 7 });
      const br = s < 0 ? pose.browL ?? 0 : pose.browR ?? 0, by = ey + rY * es + 0.075 + (pose.browY ?? 0);
      const B = S(s * (EYE_TH + 0.01), by);
      add(head, `brow${s}`, { t: browTex(br < -15 ? -0.004 : -0.034, q), w: 0.34, h: 0.14, x: B.x, y: by, z: L(5.5), sx: s * B.c, rot: (-s * br * Math.PI) / 180, o: 8 });
      if (kk === "stretched" || pose.veins) for (const side of [-1, 1]) // veias nos dois cantos
        add(head, `vein${s}${side}`, { t: veinTex(q), w: 0.14, h: 0.14, x: x + side * s * 0.125 * c * es, y: ey + 0.005, z: L(4.2), sx: -side * s * 0.9, o: 5 });
      if ((pose.wet ?? 0) > 0.4) { const w = Math.min(1, ((pose.wet ?? 0) - 0.4) / 0.6); // lágrima crescendo no canto de fora
        add(head, `tear${s}`, { t: sweatTex(q), w: 0.13, h: 0.2, x: x + s * 0.09 * c, y: ey - 0.1 - w * 0.05, z: L(5.2), sx: 0.4 + w * 0.5, sy: 0.4 + w * 0.5, o: 8 }); }
    }
    if ((pose.blush ?? 0) > 0.05) for (const s of [-1, 1]) { const b = S(s * (EYE_TH + 0.05), ey - 0.13); add(head, `blush${s}`, { t: blushTex(q), w: 0.2, h: 0.12, x: b.x, y: ey - 0.13, z: L(4.8), sx: b.c * pose.blush!, sy: pose.blush!, o: 6.5 }); }
    if (pose.nose) { const n = S(0, -0.07 + ly, 1.1); add(head, "nose", { t: noseTex(q), w: 0.1, h: 0.1, x: n.x, y: -0.07 + ly, z: L(5), sx: yaw < 0 ? -1 : 1, o: 7 }); }
    const m = S(0, -0.2 + ly);
    add(head, "mouth", { t: mouthTex(pose.mouth ?? "flat", q), w: 0.29, h: 0.2417, x: m.x, y: -0.2 + ly, z: L(5), sx: 0.65 + 0.35 * m.c, o: 7 });
    if ((pose.shade ?? 0) > 0.05) add(head, "shade", { t: moodTex("eyes", qz(pose.shade!, 4), q), w: 1.12, h: 1.12, z: L(5.8), o: 8.5 });
    if (lk.glasses) {
      const gl = qz(pose.glint ?? 0, 10);
      for (let i = 0; i < 2; i++) add(head, `lens${i}`, { t: lensTex(gl, q), w: 0.3, h: 0.3, x: eyeX[i], y: ey, z: L(6), sx: eyeC[i], o: 9 });
      const a = eyeX[0] + 0.104 * eyeC[0], b = eyeX[1] - 0.104 * eyeC[1];
      add(head, "bridge", { t: bridgeTex(q), w: 1, h: 0.1, x: (a + b) / 2, y: ey + 0.025, z: L(6), sx: Math.max(0.01, b - a), o: 9 });
    }
    if ((pose.vein ?? 0) > 0.05) { const v = S(far * 0.85, 0.27); add(head, "anger", { t: angerTex(q), w: 0.24, h: 0.24, x: v.x, y: 0.27, z: L(6.2), sx: pose.vein! * (0.6 + 0.4 * v.c), sy: pose.vein!, o: 9.5 }); }
  }
  add(head, "hairF", { t: hairTex(lk, "front", view, q), w: 1.9, h: 1.9, x: hairShift, z: L(6.5), o: 10 });
  if ((pose.zzz ?? 0) > 0.05) { const z = pose.zzz!; add(head, "bubble", { t: bubbleTex(q), w: 0.4, h: 0.4, x: 0.1, y: -0.24, z: L(7.2), sx: 0.3 + 0.9 * z, sy: 0.3 + 0.9 * z, o: 11 }); }
  if (pose.sweat) add(head, "sweat", { t: sweatTex(q), w: 0.13, h: 0.2, x: far * 0.39 + 0.04 * Math.sin(yaw), y: 0.3, z: L(7), sx: 1.05, sy: 1.05, o: 11 });
  if ((pose.lines ?? 0) > 0.05) add(top, "lines", { t: shockTex(qz(pose.lines!, 4), pose.linesSeed ?? 0, q), w: 2.2, h: 2.2, z: L(-0.5), o: 0.5 });
  if (pose.hands === "stretch") for (const s of [-1, 1]) { // mãos abrindo as pálpebras: indicador em cima, polegar embaixo
    const ex = S(s * EYE_TH, ey).x, off = pose.handOff?.[s < 0 ? 0 : 1] ?? 0, sh = pose.shake ?? [0, 0];
    const hx = ex + s * 0.22 + s * off * 0.18 + sh[0] * (s < 0 ? 1 : -0.8), hy = ey - 0.06 - off * 0.95 + sh[1] * (s < 0 ? 1 : 1.3);
    if (pose.sleeves) top.push( // antebraço do ombro até a mão (plano médio)
      <Part key={`sleeve${s}`} t={armTex(lk, q)} w={0.3} h={0.75} sy={1.15} sx={s} x={hx + s * 0.1} y={hy - 0.2} z={L(7.6)} py={0.3} rot={s * (0.32 - off * 0.25)} o={11} />);
    top.push(
      <group key={`hand${s}`} position={[hx, hy, L(8)]} rotation={[0, 0, -s * off * 0.7]} scale={[s * 0.7, 0.7, 1]}>
        <Part t={cuffTex(lk, q)} w={0.42} h={0.5} x={0.14} y={-0.36} rot={0.35} o={12} />
        <Part t={mittenTex(q)} w={0.38} h={0.38} x={0.0} y={-0.04} rot={0.2} o={13} />
        <Part t={fingerTex(0.34, q)} w={0.42} h={0.17} x={-0.06} y={0.06} px={0.17} rot={-0.667} o={14} />
        <Part t={fingerTex(0.27, q)} w={0.35} h={0.17} x={-0.08} y={-0.06} px={0.135} rot={0.08} o={14} />
      </group>);
  }
  const j = pose.jolt ?? 0; // solavanco: estica (j>0) ou achata (j<0) a cabeça a partir do pescoço
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <group scale={k} rotation={[0, 0, pose.tilt ?? 0]}>
        {body}
        <group position={[0, -0.5, 0]} scale={[1 - 0.45 * j, 1 + j, 1]}><group position={[0, 0.5, 0]}>{head}</group></group>
        {top.filter((n: any) => n?.key !== "shadow")}
      </group>
      {top.filter((n: any) => n?.key === "shadow")}
    </group>
  );
};

// ---------------- expressões (pose das partes + marcas), para misturar por quadro ----------------
export const EXPR = {
  /** esforço/pânico segurando as pálpebras: olhos enormes tremendo, veias, lágrima subindo, dentes cerrados */
  strain: (t: number, wet: number): Pose => ({ eyes: "stretched", hands: "stretch", mouth: "grit", browL: 20, browR: 20, browY: 0.03,
    eyeS: 1.06 + 0.02 * Math.sin(t * 53), wet, veins: true }),
  /** exausto: pálpebra pela metade, olheira pesada, gota de suor, sombra de desânimo no alto do rosto */
  exhausted: (k = 1): Pose => ({ lids: 0.5, heavy: [k, k], gloom: k, sweat: true, mouth: "wobble", browL: -4, browR: -4, browY: -0.01 }),
  /** choque: olho branco com pupila de ponto, boca escancarada, linhas saindo da cabeça */
  shock: (): Pose => ({ eyes: "shock", mouth: "shout", lines: 1, sweat: true, browL: 14, browR: 14, browY: 0.05 }),
  /** bronca do professor: sobrancelhas em V fechado, sombra sobre os olhos, brilho nos óculos, veia na têmpora */
  stern: (): Pose => ({ browL: -28, browR: -28, browY: -0.045, shade: 1, mouth: "frown", lids: 0.22 }),
};

// ---------------- elenco ----------------
export const HERO: Look = { id: "hero", hair: "tuft", hairC: "#7b4a26", hairD: "#4e2c14", top: "#e9b330", topD: "#c48a17", kind: "hoodie" };
export const TEACHER: Look = { id: "teacher", hair: "wild", hairC: "#cdd1de", hairD: "#8e94ab", top: "#4f8f52", topD: "#2f6436", kind: "jacket", tie: "#f0862a", glasses: true, legs: "#3d6e43" };
// ep. 1: o Teo (o maior da turma, boné vermelho sempre), a Lia (7 anos, marias-chiquinhas), a dona Nora (barraca de coisas velhas)
export const TEO: Look = { id: "teo", hair: "cap", hairC: "#4a2a14", hairD: "#2e180a", top: "#f2c23a", topD: "#c99a17", kind: "hoodie", legs: "#2f4a8a", capC: "#e0473d", capD: "#a8281e" };
export const LIA: Look = { id: "lia", hair: "pigtails", hairC: "#7a3b1c", hairD: "#552612", top: "#ff8fb0", topD: "#e0608a", kind: "sweater", legs: "#5b6bd6", band: "#ffd23f" };
export const NORA: Look = { id: "nora", hair: "bun", hairC: "#d6d3e2", hairD: "#9a96b0", top: "#8a5cd6", topD: "#6a42ad", kind: "sweater", glasses: true, legs: "#5a3f7a" };
export const STUDENTS: Look[] = [
  { id: "s-afro", hair: "afro", hairC: "#25213b", hairD: "#4a4470", top: "#3d7be0", topD: "#2a5bb0", kind: "hoodie" },
  { id: "s-orange", hair: "afro", hairC: "#e8742a", hairD: "#b8521a", top: "#8a5cd6", topD: "#6a42ad", kind: "sweater" },
  { id: "s-blonde", hair: "bob", hairC: "#f2c860", hairD: "#cf9f35", top: "#e0473d", topD: "#b33128", kind: "sweater" },
  { id: "s-bun", hair: "bun", hairC: "#9a5a33", hairD: "#70391b", top: "#2fb5a8", topD: "#1f8a80", kind: "hoodie" },
  { id: "s-straight", hair: "straight", hairC: "#1e1b2e", hairD: "#3d3858", top: "#f08a2b", topD: "#c46a17", kind: "hoodie" },
  { id: "s-beanie", hair: "beanie", hairC: "#7d8597", hairD: "#2b2840", top: "#5b6bd6", topD: "#4150ad", kind: "sweater", band: "#f2c23a" },
  { id: "s-curls", hair: "curls", hairC: "#6b3f22", hairD: "#4a2812", top: "#e86aa0", topD: "#c24a7d", kind: "sweater" },
];
