// Canal novo, etapa 2 do protocolo de lançamento: cenário e composição de cena no estilo V5 (herói «Toon em 3D»).
// 16 s, 1920×1080, 25 q/s, 11 planos = a gramática de planos do canal numa micro-cena de quatro tempos, de dia:
//   L lugar (fachada) → M1 médio (sagaz) → P inserção em 1ª pessoa (a página vira e há mais questões) → O por cima do ombro
//   (o professor chega; sagaz vira nervoso) → C1 close nervoso → C2 contraplano do professor → I impacto (susto) → D dois no
//   quadro (determinação) → E contra-plongée → W aberto (a sala inteira vira a cabeça) → B botão (sagaz para a câmera).
// Corrige o teste de 19/12 10h18: rosto grande no plano médio (carteira no máximo no quinto de baixo), o cabelo do professor
// nunca na frente do rosto do herói (afastado ≥ 1 m no quadro a dois; por cima do ombro só na borda; close = um rosto só),
// topete com balanço forte e atrasado em cada batida. Câmera só anda com motivo; a vida vem da sala (alunos agindo, sol, ônibus).
// Tratamento (inputProps.trat): A = TOI fiel (sem fundo de impacto); B = impacto de anime só nos 2 picos (susto, determinação);
// C = anime em tudo (fundo de impacto e linhas de velocidade em 4 planos, tremida maior).
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, DepthOfField, Bloom, HueSaturation, Vignette, N8AO, BrightnessContrast } from "@react-three/postprocessing";
import { useFonts } from "./Beats";
import { Classroom, School, Bus, DESK_COLS, DESK_ROWS, HERO_DESK } from "./sets";
import { Char, STUDENTS, TEACHER, EXPR, Pose, Part, Look } from "./chars";
import { Heroi, STYLES, emo, Arm, Emo, HeroAnim, sweatTex, sparkTex } from "./heroi";
import { MotionBlur } from "./fx";
import { PovHand, cornerWorld } from "./Film";
import { canvasTex } from "./paint";

type V3 = [number, number, number];
export type Trat = "A" | "B" | "C";
export const CENA_FPS = 25;
export const CENA_DUR = 400; // 16 s
const ST = STYLES[4]; // V5
const V5LOOK: Look = { id: "v5", hair: "tuft", hairC: ST.hair, hairD: ST.ink, top: ST.top, topD: ST.topD, kind: "hoodie" }; // manga da mão em 1ª pessoa
const HPOS: V3 = [HERO_DESK[0], 1.12, HERO_DESK[2] + 0.55];

const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (x: number) => { const t = cl(x); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const back = (x: number) => { const t = cl(x), c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const snap = (tt: number) => (tt <= 0 ? 0 : 1 - Math.exp(-tt * 14) * Math.cos(tt * 22));
const ring = (tt: number, w = 28, d = 9) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.cos(tt * w));
const lag = (tt: number, w = 19, d = 5) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.sin(tt * w));
const drift = (t: number, a: number, seed = 1): V3 => [
  a * (Math.sin(t * 1.1 + seed) + 0.4 * Math.sin(t * 2.3 + seed * 2)), a * 0.7 * (Math.sin(t * 0.9 + seed * 3) + 0.3 * Math.sin(t * 2.9 + seed)), a * 0.5 * Math.sin(t * 0.7 + seed * 5)];

// ---------------- as batidas do herói ----------------
const ARM_REST: Arm = [0.22, -1.05, "open"];
type Key = { t: number; e: string; arms: [Arm, Arm]; point?: [boolean, boolean]; drop: number; tilt: number; look: number; j: number; dir: number };
const KEYS: Key[] = [
  { t: 0, e: "neutro", arms: [ARM_REST, ARM_REST], drop: 0, tilt: 0.02, look: 0.06, j: 0, dir: 0 },
  { t: 1.75, e: "sagaz", arms: [ARM_REST, [0.05, -3.0, "fist", true]], drop: 0.05, tilt: -0.09, look: 0.14, j: 0.16, dir: 1 }, // mão no queixo, nunca um dedo só levantado
  { t: 4.95, e: "nervoso", arms: [[0.22, -2.25, "fist"], [0.22, -2.25, "fist"]], drop: 0.08, tilt: 0.0, look: 0.18, j: 0.12, dir: -1 },
  { t: 8.4, e: "susto", arms: [[1.05, 1.9, "open"], [1.05, 1.9, "open"]], drop: -0.05, tilt: -0.05, look: 0.0, j: 0.26, dir: 1 },
  { t: 9.55, e: "determinado", arms: [[0.15, -1.7, "fist"], [0.75, 2.2, "fist"]], drop: 0.0, tilt: -0.04, look: -0.12, j: 0.18, dir: -1 },
  { t: 14.4, e: "sagaz", arms: [ARM_REST, [0.05, -3.0, "fist", true]], drop: 0.05, tilt: -0.1, look: 0.0, j: 0.2, dir: 1 },
];
const BLINKS = [2.5, 3.9, 6.3, 11.6, 13.4, 15.5];
export const SHOTS: [string, number][] = [["L", 0], ["M1", 1.6], ["P", 3.0], ["O", 4.2], ["C1", 5.6], ["C2", 7.0], ["I", 8.4], ["D", 9.4], ["E", 11.0], ["W", 12.6], ["B", 14.4]];
/** quadro do meio de cada plano (para a prancha) */
export const MIDS: [string, number][] = SHOTS.map(([id, t0], i) => [id, Math.round(((t0 + (SHOTS[i + 1]?.[1] ?? 16)) / 2) * CENA_FPS)]);

const lerpArm = (a: Arm, b: Arm, u: number): Arm => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, u < 0.5 ? a[2] : b[2], b[3]];

function heroAt(t: number, f: number): { e: Emo; an: HeroAnim } {
  let i = KEYS.length - 1;
  while (i > 0 && t < KEYS[i].t) i--;
  const K = KEYS[i], P = KEYS[Math.max(0, i - 1)], u = snap(t - K.t), dt = t - K.t;
  const L = (a: number, b: number) => a + (b - a) * u;
  const arms: [Arm, Arm] = [lerpArm(P.arms[0], K.arms[0], u), lerpArm(P.arms[1], K.arms[1], u)];
  let drop = L(P.drop, K.drop), tilt = L(P.tilt, K.tilt), look = L(P.look, K.look), nod = 0, brow = 0;
  // topete: balanço de base visível + em cada batida uma mola forte e atrasada (o teste de 19/12 tinha 0,42 rad e lia como parado)
  let jolt = 0, tuft = 0.1 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 5.3), c0 = 0.06 * Math.sin(t * 1.7), c1 = 0.06 * Math.sin(t * 1.7 + 0.8);
  for (const k of KEYS) {
    const d = t - k.t; if (d < 0 || d > 2.0) continue;
    jolt += k.j * ring(d); brow += 0.07 * ring(d, 24, 9) * (k.j > 0 ? 1 : 0);
    tuft += 1.15 * k.dir * lag(d - 0.04, 9, 2.4); c0 += 0.6 * k.dir * lag(d - 0.06, 13, 4); c1 += 0.55 * k.dir * lag(d - 0.09, 12, 4);
  }
  const body: V3 = [0, 0.012 * Math.sin(t * 2.2), 0];
  const breath = 0.012 * Math.sin(t * 2.2);
  let marksK: [number, number] = [1, 1], marksR = 0;
  const extra: React.ReactNode[] = [];
  const pop = (d: number) => cl(snap(d));
  switch (K.e) {
    case "neutro": look += 0.05 * Math.sin(t * 1.3); nod = 0.03 * Math.sin(t * 1.6); break;
    case "sagaz": {
      arms[1] = [arms[1][0] + 0.04 * Math.sin(dt * 6) * sm(0.25, 0.4, dt), arms[1][1], arms[1][2], arms[1][3]]; // esfrega o queixo
      tilt += 0.03 * Math.sin(dt * 3);
      const s = pop(dt - 0.06) * (1 + 0.14 * Math.sin(dt * 13)) * (1 - sm(2.45, 2.62, dt));
      if (s > 0.01) extra.push(<group key="spark" position={[0.5, 0.08, 0.66]} rotation={[0, 0, dt * 2.2]} scale={0.85 * s}><Part t={sparkTex(ST, 600)} w={0.4} h={0.4} o={13} /></group>);
      break;
    }
    case "nervoso": { // tremor no corpo, topete vibrando, gotas estourando — todas dentro do contorno do herói
      body[0] += 0.016 * Math.sin(t * 61) + 0.01 * Math.sin(t * 37); body[1] += 0.008 * Math.sin(t * 53);
      tilt += 0.025 * Math.sin(t * 47); tuft += 0.16 * Math.sin(t * 45); c0 += 0.08 * Math.sin(t * 40); c1 += 0.08 * Math.sin(t * 43);
      arms[0] = [arms[0][0], arms[0][1] + 0.05 * Math.sin(t * 50), arms[0][2]]; arms[1] = [arms[1][0], arms[1][1] + 0.05 * Math.sin(t * 46), arms[1][2]];
      marksR = f % 2 ? 0.035 : -0.035; marksK = [1, 1 + (f % 2 ? 0.03 : 0)];
      ([[0.4, -0.22, 1.0, 0.1], [-0.42, -0.1, 0.85, 0.35], [0.44, 0.04, 0.78, 0.6]] as [number, number, number, number][]).forEach(([x, y, k, t0], n) => {
        const d = dt - t0, s = pop(d) * k;
        if (s > 0.01) extra.push(<group key={`sw${n}`} position={[x, -y - 0.07 * eio((d - 0.2) / 1.8), 0.66]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>);
      });
      break;
    }
    case "susto": {
      body[1] += 0.12 * Math.max(0, ring(dt, 18, 6)); tuft += 0.45 * ring(dt, 30, 5);
      marksK = [(f % 2 ? 1.07 : 1.0) * pop(dt), 1]; marksR = f % 4 < 2 ? 0.02 : -0.02;
      const s = pop(dt - 0.08) * (dt < 1.0 ? 1 : 0);
      if (s > 0.01) extra.push(<group key="sw" position={[0.44 + 0.08 * cl(dt * 2), 0.2 + 0.12 * Math.sin(cl(dt * 1.5) * Math.PI), 0.66]} rotation={[0, 0, -0.4 * cl(dt * 2)]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>);
      break;
    }
    case "determinado": {
      const p2 = ring(dt - 1.0, 20, 6) * (dt > 1.0 ? 1 : 0);
      arms[1] = [arms[1][0] + 0.18 * p2, arms[1][1] - 0.25 * p2, arms[1][2]];
      jolt += 0.06 * p2; tuft += 0.22 * Math.sin(t * 9) * (1 - sm(0.0, 3.0, dt)) + 0.5 * p2; // o topete tremula com o fogo
      marksK = [pop(dt) * (1 + 0.05 * Math.sin(t * 31) + 0.03 * Math.sin(t * 19)), 1]; marksR = 0.03 * Math.sin(t * 23);
      break;
    }
  }
  const base = emo(K.e);
  let lid = 0;
  for (const b of BLINKS) { const df = f - Math.round(b * CENA_FPS); if (df >= 0 && df <= 2) lid = df === 1 ? 1 : 0.55; }
  const canBlink = base.eye === "open" || base.eye === "half" || base.eye === "angry";
  const L2 = canBlink && lid > 0 ? Math.max(base.lid ?? 0, lid) : base.lid;
  const e: Emo = { ...base, id: `${base.id}-an${canBlink && lid > 0 ? `-l${lid}` : ""}`, lid: L2, sweat: 0, spark: false };
  return { e, an: { arms, point: K.point ?? [false, false], jolt, drop, tilt, look, nod, body, breath, tuft, cords: [c0, c1], brow, marksK, marksR, extra } };
}

// ---------------- o professor (em pé; olha para +z, para o herói) ----------------
// O professor surge ATRÁS do herói (como o «à 2 cm» do TOI): a cabeça do herói fica sempre na frente dele em profundidade,
// então o cabelo espetado nunca cobre o rosto do herói, de nenhum ângulo de frente. Medido em 19/12: de pé, o tronco do professor
// fica na altura da cabeça do herói sentado, e qualquer câmera atrás do professor escondia o herói.
const O_PROF: V3 = [0.15, 1.72, 0.42];
const STERN: Pose = { look: 0, lids: 0.25, tilt: 0.06, ...EXPR.stern(), mouth: "grit", shade: 0.7 };
type TP = { pos: V3; pose: Pose; view?: "front" | "back" } | null;
function teacherAt(id: string, t: number, tt: number): TP {
  switch (id) {
    case "O": { // entra deslizando por trás do herói (da direita do quadro) e para olhando para ele de cima
      const slide = back((tt - 0.25) / 0.4), glint = tt > 0.85 && tt < 1.1 ? (tt - 0.85) / 0.25 : 0;
      return { pos: mix(add(O_PROF, [-1.3, 0, 0]), O_PROF, slide), pose: { ...STERN, look: -0.5, lookY: -0.3, browL: -14, browR: -14, shade: 0.5 * sm(0.6, 0.8, tt), glint, arms: "down" }, view: "front" };
    }
    case "C2": { // o V fecha num tranco, a sombra desce, a lente brilha, a veia salta
      const br = snap(tt + 0.08), glint = tt > 0.3 && tt < 0.55 ? (tt - 0.3) / 0.25 : 0;
      return { pos: O_PROF, pose: { ...STERN, look: -0.3, lookY: -0.35, browL: -14 - 16 * br, browR: -14 - 16 * br, shade: 0.7, glint, vein: snap(tt - 0.3) * (1 + 0.1 * Math.sin(t * 20)), arms: "down" }, view: "front" };
    }
    case "D": { // dois no quadro: atrás e à direita do herói; recua quando ele se decide
      const rec = snap(t - 10.05);
      return { pos: add(O_PROF, [-0.1 * rec, 0.02 * rec, 0.12 * rec]),
        pose: t < 10.05 ? { ...STERN, look: -0.55, lookY: -0.3, glint: tt > 0.2 && tt < 0.45 ? (tt - 0.2) / 0.25 : 0, arms: "down" }
          : { look: -0.55, eyes: "wide", mouth: "o", browL: 16, browR: 16, browY: 0.04, sweat: t > 10.2, tilt: -0.1 * rec, arms: "down" }, view: "front" };
    }
    case "W": { // aberto: recua quando a sala inteira vira
      const rec = snap(tt - 0.3);
      return { pos: add(O_PROF, [-0.25 * rec, 0, 0.35 * rec]), pose: { look: -0.6, eyes: "wide", mouth: "o", browL: 16, browR: 16, browY: 0.04, sweat: tt > 0.45, arms: "down", tilt: -0.08 * rec }, view: "front" };
    }
    default: return null;
  }
}

// ---------------- os alunos: cada um faz alguma coisa (bocejo, cochilo, olhar no relógio); no aberto, todos viram ----------------
const Students: React.FC<{ cam: V3; t: number; id: string; tt: number }> = ({ cam, t, id, tt }) => {
  const kids: React.ReactNode[] = []; let n = 0;
  const turn = id === "W" ? snap(tt - 0.25) : id === "B" ? 1 : 0; // a sala inteira vira a cabeça para o herói (e continua no botão)
  for (const z of DESK_ROWS) for (const x of DESK_COLS) {
    if (x === HERO_DESK[0] && z === HERO_DESK[2]) continue;
    if (dist([x, 1.12, z + 0.55], cam) < 1.3) { n++; continue; } // cabeça colada na lente: tapava o quadro a dois
    const blink = ((t + n * 0.37) % 3.1) < 0.12 ? 0.95 : 0, bob = Math.sin(t * 1.3 + n * 1.7) * 0.006;
    let pose: Pose = { lids: Math.max(blink, 0.25 + ((n * 13) % 4) * 0.1), look: (((n * 7) % 5) - 2) * 0.15, mouth: n % 3 === 0 ? "sad" : "flat", lookY: -0.4 };
    let tilt = 0;
    if (n % 5 === 1) { const ph = ((t + n * 0.7) % 3.2) / 3.2, y = sm(0.0, 0.2, ph) * (1 - sm(0.5, 0.65, ph)); pose = { ...pose, mouth: y > 0.4 ? "shout" : pose.mouth, lids: Math.max(pose.lids ?? 0, 0.9 * y) }; tilt = 0.26 * y; } // boceja
    if (n % 5 === 3) { const c = (t * 0.55 + n) % 2; tilt = c < 1.6 ? 0.34 * sm(0, 1.6, c) : 0.34 * (1 - snap(c - 1.6)); pose = { ...pose, lids: c < 1.6 ? 0.85 : 0.1, eyes: c >= 1.6 && c < 1.85 ? "wide" : undefined }; } // cochila e acorda num tranco
    if (n % 7 === 2) pose = { ...pose, lookY: 0.6, look: 0.3 * Math.sin(t * 0.7) }; // olha o relógio
    let view: "front" | "back" | undefined;
    if (turn > 0.4 && z < HERO_DESK[2]) view = "back"; // quem senta na frente dele se vira de costas para a câmera
    if (turn > 0) { // todos viram para o herói, olho arregalado
      const side = x > HERO_DESK[0] ? 1 : x < HERO_DESK[0] ? -1 : (n % 2 ? 1 : -1);
      pose = { ...pose, look: (pose.look ?? 0) * (1 - turn) + side * (z < HERO_DESK[2] ? 0.95 : 0.6) * turn, lookY: 0, eyes: turn > 0.5 ? "wide" : pose.eyes, lids: turn > 0.5 ? 0 : pose.lids, mouth: turn > 0.5 ? (n % 2 ? "o" : "flat") : pose.mouth };
      tilt *= 1 - turn;
    }
    kids.push(<Char key={`s${n}`} view={view} look={STUDENTS[n % STUDENTS.length]} pose={{ ...pose, tilt }} pos={[x, 1.12 + ((n * 37) % 5) * 0.012 + bob, z + 0.55]} k={0.56} cam={cam} q={id === "W" ? 360 : 420} />); n++;
  }
  return <>{kids}</>;
};

// ---------------- fundo de impacto de anime (raios + linhas), trocando a cada 2 quadros ----------------
export type ImpK = "susto" | "fogo" | "tremor" | "brilho";
const IMP: Record<ImpK, [string, string, string]> = { susto: ["#5b4fc4", "#e9e4ff", "#1a1530"], fogo: ["#ff7a1a", "#ffd166", "#7a1e00"], tremor: ["#1f8f80", "#bff3ea", "#0b3d36"], brilho: ["#ff8fb0", "#fff1f6", "#7a2a50"] };
const impactTex = (k: ImpK, seed: number) => canvasTex(`imp-${k}-${seed}`, 4, 4, 300, (g) => {
  const [c1, c2, ink] = IMP[k]; let s = seed * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  g.fillStyle = c1; g.fillRect(-2, -2, 4, 4);
  if (k === "tremor") { for (let i = 0; i < 46; i++) { g.fillStyle = i % 2 ? c2 : ink; g.globalAlpha = 0.35 + 0.4 * r(); g.fillRect(-2 + r() * 4, -2, 0.02 + r() * 0.05, 4); } g.globalAlpha = 1; return; }
  const N = 30; let a = r() * 0.3;
  for (let i = 0; i < N; i++) { const w = ((Math.PI * 2) / N) * (0.5 + r() * 0.7); g.fillStyle = i % 2 ? c2 : c1; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 3, a, a + w); g.closePath(); g.fill(); a += w; }
  const gr = g.createRadialGradient(0, 0, 0.1, 0, 0, 1.1); gr.addColorStop(0, c2); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(-2, -2, 4, 4);
  g.strokeStyle = ink; g.lineCap = "round";
  for (let i = 0; i < 70; i++) { const an = r() * Math.PI * 2, r0 = 0.75 + r() * 0.6, r1 = r0 + 0.3 + r() * 1.2; g.lineWidth = 0.008 + r() * 0.03; g.beginPath(); g.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); g.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); g.stroke(); }
});
export const Impact: React.FC<{ k: ImpK; cam: V3; at: V3; fov: number; f: number }> = ({ k, cam, at, fov, f }) => {
  const C = new THREE.Vector3(...cam), H = new THREE.Vector3(...at), u = H.clone().sub(C).normalize(), d = C.distanceTo(H) + 0.5;
  const p = H.clone().addScaledVector(u, 0.5), h = 2 * d * Math.tan((fov * Math.PI) / 360) * 1.3;
  // Matrix4.lookAt(olho, alvo) põe o +z em olho − alvo: o plano fica de frente para a câmera (sem prop `rotation`, que zeraria o quaternion)
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(C, p, new THREE.Vector3(0, 1, 0)));
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }), []);
  m.map = impactTex(k, Math.floor(f / 2) % 4); m.needsUpdate = true;
  return <mesh position={p} quaternion={q} material={m} renderOrder={-1}><planeGeometry args={[h * 1.8, h * 1.8]} /></mesh>;
};
/** linhas de velocidade por cima do quadro (tratamento C), deixando o miolo (o rosto) limpo */
export const SpeedLines: React.FC<{ f: number; color?: string }> = ({ f, color = "#ffffff" }) => {
  let s = Math.floor(f / 2) * 7919 + 13; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const L: React.ReactNode[] = [];
  for (let i = 0; i < 64; i++) { const a = r() * Math.PI * 2, r0 = 560 + r() * 260, r1 = 1300, w = 2 + r() * 7;
    L.push(<line key={i} x1={960 + Math.cos(a) * r0} y1={540 + Math.sin(a) * r0 * 0.75} x2={960 + Math.cos(a) * r1} y2={540 + Math.sin(a) * r1 * 0.75} stroke={color} strokeWidth={w} strokeLinecap="round" opacity={0.85} />); }
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{L}</svg>;
};

// ---------------- os planos ----------------
type Shot = { id: string; set: "school" | "class"; cam: V3; look: V3; fov: number; focus: number; range: number; bokeh: number; roll?: number;
  camBase: V3; ca?: number; imp?: ImpK | null; lines?: boolean; page?: number; extra?: React.ReactNode; tt: number; hero?: boolean };
const HEAD = HPOS;
function shotAt(t: number, trat: Trat): Shot {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][1]) i--;
  const [id, t0] = SHOTS[i];
  const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : CENA_DUR / CENA_FPS, x = (t - t0) / (t1 - t0), tt = t - t0;
  const C = trat === "C", shake = (k: number, p: number) => (p > 0 ? [k * ring(p, 40, 7), k * 0.6 * ring(p, 33, 7), 0] as V3 : [0, 0, 0] as V3);
  const S = (cam: V3, look: V3, fov: number, range: number, bokeh: number, o: Partial<Shot> = {}): Shot =>
    ({ id, set: "class", cam, look, fov, focus: dist(cam, HEAD), range, bokeh, camBase: cam, tt, hero: true, ...o });
  switch (id) {
    case "L": { // lugar: a câmera desce do relógio (8h) até a porta — motivo: chegar. O ônibus sai e revela a escola; alunos chegando
      const cam = mix([-7.5, 5.2, 18.5], [-6.0, 2.9, 17.0], eio(x)), look = mix([0, 4.6, 0], [0.4, 2.4, 0], eio(x));
      return { ...S(cam, look, 40, 6, 1.0, { set: "school", hero: false }), focus: 17, range: 12 };
    }
    case "M1": { // médio: rosto grande (≈ 45 % da altura), carteira só no quinto de baixo; empurra devagar (motivo: a ideia)
      const base = mix([0.74, 1.24, -2.05], [0.74, 1.23, -1.9], eio(x)), cam = add(base, drift(t, 0.006, 1));
      return { ...S(cam, [0.79, 1.08, -0.25], 34, 0.6, 3.2), camBase: base };
    }
    case "P": { // 1ª pessoa: a mão vira a página e embaixo há mais questões
      const cam = add(mix([0.84, 1.24, -0.16], [0.78, 1.27, -0.18], x), drift(t, 0.006, 9)), look = mix([0.86, 0.78, -0.8], [0.76, 0.84, -0.84], eio(x));
      const s = eio((tt - 0.15) / 0.75), reach = eout(tt / 0.2), c = cornerWorld(s);
      return { ...S(cam, look, 50, 0.4, 2.5, { hero: false, page: s, extra: <PovHand lk={V5LOOK} tip={mix([1.35, 0.95, -0.3], add(c, [0, 0.004, 0]), reach)} cam={cam} look={look} curl={0.25 * sm(0.25, 0.4, tt)} /> }), focus: dist(cam, [0.8, 0.76, -0.82]) };
    }
    case "O": { // o professor surge atrás: herói no médio (rosto ≈ 45 %), o professor entra pela direita do quadro, mais alto e atrás
      const base = mix([0.58, 1.3, -1.95], [0.58, 1.29, -1.85], eio(x)), cam = add(base, drift(t, 0.004, 3));
      return { ...S(cam, [0.56, 1.3, 0.0], 40, 1.0, 2.4), camBase: base };
    }
    case "C1": { // close: nervoso (um rosto só; as gotas ficam no contorno dele)
      const base = mix([0.88, 1.19, -1.64], [0.87, 1.185, -1.54], eio(x)), cam = add(base, drift(t, 0.004, 4));
      return { ...S(cam, [0.81, 1.22, -0.25], 34, 0.35, 4.0, { imp: C ? "tremor" : null, lines: C }), camBase: base };
    }
    case "C2": { // por cima da cabeça do herói (desfocada no canto de baixo à esquerda): o professor de cima, nítido
      const base: V3 = [0.46, 1.2, -1.2], cam = add(add(base, drift(t, 0.003, 6)), C ? shake(0.01, tt - 0.25) : [0, 0, 0]);
      const at: V3 = [O_PROF[0] + 0.05, 1.62, O_PROF[2]];
      return { ...S(cam, at, 36, 0.4, 3.8), camBase: base, focus: dist(cam, at) };
    }
    case "I": { // impacto: susto num close apertado; a câmera dá um tranco no quadro do susto
      const p = tt - 0.04, punch = p > 0 ? 1 - Math.exp(-p * 18) : 0;
      const base: V3 = [0.86, 1.18, -1.66 + 0.12 * punch], cam = add(base, shake(C ? 0.03 : 0.012, p));
      return { ...S(cam, [0.81, 1.23, -0.25], 36, 0.4, trat === "A" ? 4.0 : 1.2, { roll: 0.045 * punch, imp: trat === "A" ? null : "susto", lines: C }), camBase: base, ca: p > 0 ? 0.012 * Math.exp(-p * 6) : 0 };
    }
    case "D": { // dois no quadro: herói à esquerda, professor à direita e acima, separados
      const base: V3 = mix([0.46, 1.48, -2.75], [0.46, 1.47, -2.6], eio(x)), cam = add(base, drift(t, 0.004, 5));
      return { ...S(cam, [0.5, 1.36, 0.0], 38, 1.2, 2.2), camBase: base };
    }
    case "E": { // contra-plongée empurrando (motivo: a decisão cresce)
      const base: V3 = mix([0.92, 0.96, -1.78], [0.88, 0.99, -1.5], eout(x * 1.1)), cam = add(base, drift(t, 0.006, 5));
      return { ...S(cam, [0.74, 1.25, -0.27], 42, 0.8, trat === "A" ? 3.0 : 1.4, { roll: -0.03, imp: trat === "A" ? null : "fogo", lines: C }), camBase: base };
    }
    case "W": { // aberto, câmera parada (motivo: deixar a piada ler): a sala inteira vira a cabeça para ele
      const cam: V3 = [0.45, 3.3, -5.7]; // abaixo do teto (3,6 m): acima dele entrava a caixa da luminária
      return { ...S(cam, [0.75, 0.9, -0.2], 44, 3.5, 1.2), focus: dist(cam, HEAD) };
    }
    default: { // B: botão — sagaz para a câmera, o topete balança
      const base = mix([0.8, 1.17, -1.7], [0.8, 1.165, -1.6], eio(x)), cam = add(base, drift(t, 0.003, 7));
      return { ...S(cam, [0.8, 1.17, -0.25], 34, 0.4, 3.6, { imp: C ? "brilho" : null, lines: false }), camBase: base };
    }
  }
}

const Rig: React.FC<{ s: Shot }> = ({ s }) => {
  const { camera, scene } = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.fov = s.fov; c.near = 0.03; c.far = 600; c.position.set(...s.cam); c.lookAt(...s.look); if (s.roll) c.rotateZ(s.roll); c.updateProjectionMatrix();
  scene.fog = s.set === "school" ? new THREE.Fog("#d6ecff", 40, 220) : new THREE.Fog("#f3e2c0", 10, 50);
  return null;
};
const DayLights: React.FC<{ set: "school" | "class" }> = ({ set }) => set === "school" ? (<>
  <hemisphereLight args={["#d4e8ff", "#8a9a6a", 1.5]} />
  <directionalLight position={[9, 14, 12]} color="#fff1d6" intensity={2.3} castShadow shadow-mapSize={[2048, 2048]}
    shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-6} shadow-bias={-0.0005} />
</>) : (<>
  <hemisphereLight args={["#eef4ff", "#a8946e", 1.55]} />
  <ambientLight intensity={0.2} color="#ffffff" />
  <directionalLight position={[1.5, 4, -9]} color="#ffffff" intensity={1.5} />
  {/* sol da manhã entrando pelas janelas da direita (x = +6), inclinado */}
  <directionalLight position={[12, 7, 2]} color="#fff0cf" intensity={1.6} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5}
    shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-far={40} shadow-bias={-0.0004} />
</>);

export const Cena: React.FC<{ trat?: Trat }> = ({ trat = "B" }) => {
  const f = useCurrentFrame(), t = f / CENA_FPS, ok = useFonts();
  const S = shotAt(t, trat), H = heroAt(t, f), T = teacherAt(S.id, t, S.tt);
  const close = ["C1", "I", "B", "E"].includes(S.id);
  const ry = Math.atan2(S.camBase[0] - HPOS[0], S.camBase[2] - HPOS[2]);
  const busX = 3 + 26 * eio(S.tt / 1.1); // já saindo: revela a porta em ≈ 0,5 s
  return (
    <AbsoluteFill style={{ background: "#9fd0fb" }}>
      {ok ? (
        <ThreeCanvas key={S.id} width={1920} height={1080} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }}
          camera={{ fov: S.fov, near: 0.03, far: 600, position: S.cam }}>
          <Rig s={S} />
          <DayLights set={S.set} />
          {S.set === "school" ? (<>
            <School day />
            <Bus p={[busX, 0, 6.8]} ry={Math.PI / 2} />
            {([[-4.6, 4.3, 0, 0.0, 1], [-3.9, 4.7, 1, 0.6, 1], [3.8, 4.2, 2, 1.1, -1], [4.6, 4.6, 4, 0.3, -1], [-0.6, 1.6, 3, 0.9, 0], [0.5, 1.7, 6, 1.7, 0]] as number[][]).map(([x, z, n, ph, dir], i) => (
              <Char key={i} look={STUDENTS[n]} standing pose={{ look: dir ? dir * -0.5 : (i % 2 ? -0.4 : 0.4), mouth: Math.sin(t * 9 + ph) > 0.3 ? "o" : "smile", arms: "down", tilt: dir ? 0.06 * Math.sin(t * 9 + ph) : 0.03 * Math.sin(t * 3 + ph) }}
                pos={[x + dir * 1.5 * t, 1.25 + (dir ? 0.07 * Math.abs(Math.sin(t * 9 + ph)) : 0.01 * Math.sin(t * 4 + ph)), z]} k={0.5} cam={S.camBase} q={300} />))}
          </>) : (<>
            <Classroom day lights={[]} heroLamp={false} page={S.page ?? 0} />
            <Students cam={S.camBase} t={t} id={S.id} tt={S.tt} />
            {S.hero ? <Heroi st={ST} e={H.e} an={{ ...H.an, extra: ["M1", "O", "C1", "I", "E", "B"].includes(S.id) ? H.an.extra : null }} pos={HPOS} k={0.56} ry={ry} q={close ? 1500 : 1100} /> : null}
            {T ? <Char look={TEACHER} pose={T.pose} pos={T.pos} k={0.62} cam={S.camBase} facing={1} standing view={T.view} q={S.id === "C2" ? 1400 : 1000} /> : null}
            {S.imp ? <Impact k={S.imp} cam={S.cam} at={S.id === "E" ? [0.8, 1.2, -0.25] : HEAD} fov={S.fov} f={f} /> : null}
          </>)}
          {S.extra}
          <EffectComposer multisampling={4}>
            <N8AO aoRadius={S.set === "school" ? 2 : 0.6} distanceFalloff={1} intensity={2.2} color="#3a2a5a" halfRes />
            <DepthOfField worldFocusDistance={S.focus} worldFocusRange={S.range} bokehScale={S.bokeh} />
            <Bloom intensity={0.45} luminanceThreshold={0.95} luminanceSmoothing={0.3} mipmapBlur radius={0.7} />
            <MotionBlur ca={S.ca ?? 0} />
            <HueSaturation saturation={0.12} />
            <BrightnessContrast brightness={0.0} contrast={-0.04} />
            <Vignette offset={0.38} darkness={0.3} />
          </EffectComposer>
        </ThreeCanvas>
      ) : null}
      {S.lines ? <SpeedLines f={f} color={S.imp === "fogo" ? "#fff4d6" : "#ffffff"} /> : null}
    </AbsoluteFill>
  );
};
