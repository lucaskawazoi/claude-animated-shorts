// Teste de emoções ANIMADAS do herói V5 («Toon em 3D», escolhido pelo Lucas na Ilha em 19/12/2026 ≈ 09h45):
// 15 s, 1920×1080, 25 quadros/s. Ele na carteira da sala 3D passa por neutro → sagacidade → vergonha → nervoso → susto
// → determinação, numa mini cena com o professor. Câmera sempre derivando; close nas emoções que moram no rosto.
// Cada troca: o rosto troca no quadro da batida, a cabeça estica e achata (mola), braços, cabeça e ombros chegam em ~3
// quadros passando ≈ 16 % do alvo; o topete e os cordões do moletom vêm atrasados (movimento secundário). Piscadas
// de 3 quadros. Suor e brilho são partes próprias (escorrem, piscam); as marcas (raios, fogo, tremor) vibram por quadro.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { EffectComposer, DepthOfField, Bloom, HueSaturation, Vignette, N8AO, BrightnessContrast } from "@react-three/postprocessing";
import { Beat, CamRig, Lights, useFonts } from "./Beats";
import { Classroom, DESK_COLS, DESK_ROWS, HERO_DESK } from "./sets";
import { Char, STUDENTS, TEACHER, EXPR, Pose, Part } from "./chars";
import { Heroi, STYLES, RUBBER, RUB_EMOS, emo, Arm, Emo, HeroAnim, Style, sweatTex, sparkTex } from "./heroi";
import { MotionBlur } from "./fx";

type V3 = [number, number, number];
export const EMO_FPS = 25;
export const EMO_DUR = 375; // 15 s
// V5Borracha (19/12, depois do «Faz parecer o Luffy»): o mesmo roteiro com a opção A de borracha, uma gargalhada depois da
// ideia (cabeça para trás, corpo pulando, punho batendo na carteira), antecipação achatando antes de cada batida, braços que
// esticam ao chegar e passam do ponto, queixo que cai no susto. Escolha por props: { v: "borracha" }.
type V = "v5" | "borracha";
let ST: Style = STYLES[4]; // V5 (trocado por quadro em Emocoes conforme a versão)
const HPOS: V3 = [HERO_DESK[0], 1.12, HERO_DESK[2] + 0.55];

const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (x: number) => { const t = cl(x); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const back = (x: number) => { const t = cl(x), c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** tempo de anime: chega em ~3 quadros passando ≈ 16 % do alvo e assenta; 0 antes de tt = 0 */
const snap = (tt: number) => (tt <= 0 ? 0 : 1 - Math.exp(-tt * 14) * Math.cos(tt * 22));
/** mola que começa no pico (quadro da batida já esticado) e oscila amortecida */
const ring = (tt: number, w = 28, d = 9) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.cos(tt * w));
/** mola atrasada (secundário): começa em 0, sobe, oscila */
const lag = (tt: number, w = 19, d = 5) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.sin(tt * w));
const drift = (t: number, a: number, seed = 1): V3 => [
  a * (Math.sin(t * 1.1 + seed) + 0.4 * Math.sin(t * 2.3 + seed * 2)), a * 0.7 * (Math.sin(t * 0.9 + seed * 3) + 0.3 * Math.sin(t * 2.9 + seed)), a * 0.5 * Math.sin(t * 0.7 + seed * 5)];

// ---------------- as batidas de emoção ----------------
const ARM_REST: Arm = [0.22, -1.05, "open"];
type Key = { t: number; e: string; arms: [Arm, Arm]; point?: [boolean, boolean]; drop: number; tilt: number; look: number; j: number; dir: number; stretch?: [number, number] };
export const KEYS_V5: Key[] = [
  { t: 0, e: "neutro", arms: [ARM_REST, ARM_REST], drop: 0, tilt: 0.02, look: 0.06, j: 0, dir: 0 },
  { t: 1.8, e: "sagaz", arms: [ARM_REST, [1.9, 1.2, "fist"]], point: [false, true], drop: 0.05, tilt: -0.09, look: 0.14, j: 0.16, dir: 1 },
  { t: 4.48, e: "vergonha", arms: [[0.14, -1.62, "open"], [0.14, -1.62, "open"]], drop: 0.14, tilt: 0.11, look: -0.22, j: 0.12, dir: -1 },
  { t: 7.28, e: "nervoso", arms: [[0.22, -2.25, "fist"], [0.22, -2.25, "fist"]], drop: 0.08, tilt: 0.0, look: 0.1, j: 0.1, dir: 1 },
  { t: 10.08, e: "susto", arms: [[1.05, 1.9, "open"], [1.05, 1.9, "open"]], drop: -0.05, tilt: -0.05, look: 0.1, j: 0.26, dir: -1 },
  { t: 12.64, e: "determinado", arms: [[0.15, -1.7, "fist"], [0.75, 2.2, "fist"]], drop: 0.0, tilt: -0.04, look: 0.0, j: 0.18, dir: 1 },
];
/** borracha: braços mais compridos (os ângulos param a mão mais longe), gargalhada às 2,75 s, esticões por batida */
export const KEYS_B: Key[] = [
  { t: 0, e: "neutro", arms: [ARM_REST, ARM_REST], drop: 0, tilt: 0.02, look: 0.06, j: 0, dir: 0 },
  { t: 1.5, e: "sagaz", arms: [ARM_REST, [2.05, 1.05, "fist"]], point: [false, true], drop: 0.05, tilt: -0.09, look: 0.14, j: 0.22, dir: 1, stretch: [0, 0.4] },
  { t: 2.75, e: "riso", arms: [[0.3, -1.9, "fist"], [0.9, 0.9, "fist"]], drop: -0.03, tilt: -0.08, look: 0.02, j: 0.28, dir: -1, stretch: [0.15, 0.3] },
  { t: 4.48, e: "vergonha", arms: [ARM_REST, [2.45, 1.95, "open"]], drop: 0.12, tilt: 0.11, look: -0.22, j: 0.14, dir: -1, stretch: [0, 0.25] },
  { t: 7.28, e: "nervoso", arms: [[0.22, -2.25, "fist"], [0.22, -2.25, "fist"]], drop: 0.08, tilt: 0.0, look: 0.1, j: 0.12, dir: 1 },
  { t: 10.08, e: "susto", arms: [[1.25, 2.05, "open"], [1.25, 2.05, "open"]], drop: -0.05, tilt: -0.05, look: 0.1, j: 0.36, dir: -1, stretch: [0.45, 0.45] },
  { t: 12.64, e: "determinado", arms: [[0.15, -1.7, "fist"], [0.75, 2.2, "fist"]], drop: 0.0, tilt: -0.04, look: 0.0, j: 0.24, dir: 1, stretch: [0, 0.45] },
];
/** picos para a prancha (s) */
export const PEAKS: [string, number][] = [["neutro", 1.2], ["sagacidade", 2.7], ["vergonha", 5.6], ["nervoso", 8.4], ["susto", 10.7], ["determinação", 13.9]];
export const PEAKS_B: [string, number][] = [["neutro", 1.2], ["sagacidade", 2.2], ["gargalhada", 3.4], ["vergonha", 5.6], ["nervoso", 8.4], ["susto", 10.6], ["determinação", 13.9]];
let KEYS: Key[] = KEYS_V5, BLINKS = [0.9, 3.3, 6.0, 8.1, 8.42, 14.4];
const BLINKS_B = [0.9, 6.0, 8.1, 8.42, 14.4];
const EM = (v: V, id: string): Emo => (v === "borracha" ? RUB_EMOS.find((e) => e.id === `b-${id}`) ?? emo(id) : emo(id));
const SHOTS: [string, number][] = [["A", 0], ["B", 4.4], ["C", 7.2], ["D", 10.0], ["E", 12.4]];

const lerpArm = (a: Arm, b: Arm, u: number): Arm => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, u < 0.5 ? a[2] : b[2], b[3]];

/** estado do herói no tempo t: emoção (com piscada) e camada de animação */
function heroAt(t: number, f: number, v: V = "v5"): { e: Emo; an: HeroAnim } {
  const B = v === "borracha";
  let i = KEYS.length - 1;
  while (i > 0 && t < KEYS[i].t) i--;
  const K = KEYS[i], P = KEYS[Math.max(0, i - 1)], u = snap(t - K.t), dt = t - K.t;
  const L = (a: number, b: number) => a + (b - a) * u;
  const arms: [Arm, Arm] = [lerpArm(P.arms[0], K.arms[0], u), lerpArm(P.arms[1], K.arms[1], u)];
  let drop = L(P.drop, K.drop), tilt = L(P.tilt, K.tilt), look = L(P.look, K.look), nod = 0, brow = 0;
  let jolt = 0, tuft = 0.04 * Math.sin(t * 2.1), c0 = 0.05 * Math.sin(t * 1.7), c1 = 0.05 * Math.sin(t * 1.7 + 0.8);
  let sq = 0, jaw = 1; const armLen: [number, number] = [1, 1];
  for (const k of KEYS) { // cada batida deixa sua mola: cabeça estica/achata, sobrancelha salta, topete e cordões vêm atrasados
    const d = t - k.t;
    if (B && d < 0 && d > -0.16) { const a = sm(-0.16, -0.02, d); sq -= 0.45 * k.j * a; jolt -= 0.5 * k.j * a; } // antecipação: achata antes
    if (d < 0 || d > 1.6) continue;
    jolt += k.j * ring(d); brow += 0.07 * ring(d, 24, 9) * (k.j > 0 ? 1 : 0);
    tuft += 0.42 * k.dir * lag(d - 0.04); c0 += 0.55 * k.dir * lag(d - 0.06, 13, 4); c1 += 0.5 * k.dir * lag(d - 0.09, 12, 4);
    if (B) { sq += 0.55 * k.j * ring(d, 22, 7); if (k.stretch) for (const i of [0, 1]) armLen[i] += k.stretch[i] * ring(d, 20, 6); }
  }
  const body: V3 = [0, 0.012 * Math.sin(t * 2.2), 0];
  const breath = 0.012 * Math.sin(t * 2.2);
  let marksK: [number, number] = [1, 1], marksR = 0;
  const extra: React.ReactNode[] = [];
  const pop = (d: number) => cl(snap(d)); // escala de entrada com passada
  switch (K.e) {
    case "riso": { // gargalhada: cabeça para trás balançando no ritmo do riso, corpo pulando, punho batendo na carteira, estrelas pulsando
      const w = sm(0.1, 0.3, dt) * (1 - sm(1.55, 1.73, dt)), hh = Math.sin(dt * 15);
      nod = -0.34 * sm(0.0, 0.18, dt) * (1 - sm(1.6, 1.73, dt)) + 0.07 * hh * w; tilt += 0.05 * Math.sin(dt * 7.5) * w;
      body[1] += 0.035 * Math.abs(hh) * w; sq += 0.09 * hh * w; jolt += 0.07 * hh * w;
      arms[1] = [arms[1][0] + 0.35 * Math.max(0, hh) * w, arms[1][1] + 0.5 * Math.max(0, hh) * w, arms[1][2]];
      arms[0] = [arms[0][0], arms[0][1] + 0.12 * Math.sin(dt * 15 + 1) * w, arms[0][2]]; armLen[1] += 0.12 * Math.max(0, -hh) * w;
      marksK = [pop(dt) * (1 + 0.09 * Math.abs(hh)), 1 + 0.05 * Math.abs(hh)]; marksR = 0.04 * Math.sin(dt * 5);
      break;
    }
    case "neutro": { // dedos tamborilando na carteira, olhar leve passeando
      arms[1] = [arms[1][0], arms[1][1] + 0.07 * Math.sin(t * 24) * sm(0.2, 0.5, t) * (1 - sm(1.5, 1.75, t)), arms[1][2]];
      look += 0.05 * Math.sin(t * 1.3); nod = 0.03 * Math.sin(t * 1.6); break;
    }
    case "sagaz": { // ideia: o dedo sobe e balança, o brilho estoura no canto do olho e pisca
      arms[1] = [arms[1][0], arms[1][1] + 0.1 * Math.sin(dt * 10) * sm(0.25, 0.4, dt) * (1 - sm(1.1, 1.5, dt)), arms[1][2]];
      tilt += 0.03 * Math.sin(dt * 3); brow += 0.05 * Math.max(0, Math.sin((dt - 1.3) * 9)) * (dt > 1.3 && dt < 1.65 ? 1 : 0);
      const s = (pop(dt - 0.06) * (1 + 0.14 * Math.sin(dt * 13))) * (1 - sm(2.45, 2.62, dt));
      if (s > 0.01) extra.push(<group key="spark" position={[0.5, 0.08, 0.66]} rotation={[0, 0, dt * 2.2]} scale={0.85 * s}><Part t={sparkTex(ST, 600)} w={0.4} h={0.4} o={13} /></group>);
      break;
    }
    case "vergonha": { // mãos se torcendo na frente, ombros encolhidos, uma gota escorrendo devagar
      const w = 0.11 * Math.sin(dt * 15) * sm(0.15, 0.35, dt);
      arms[0] = [arms[0][0], arms[0][1] + w, arms[0][2]]; arms[1] = [arms[1][0], arms[1][1] - w, arms[1][2]];
      drop += 0.012 * Math.sin(dt * 2.5); look += 0.03 * Math.sin(dt * 1.9);
      const d = dt - 0.35, s = pop(d);
      if (s > 0.01) extra.push(<group key="sw" position={[0.44, 0.22 - 0.16 * eio((d - 0.3) / 2.0), 0.66]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>);
      break;
    }
    case "nervoso": { // tremor no corpo inteiro, três gotas estourando uma a uma, o contorno tremido vibra
      body[0] += 0.016 * Math.sin(t * 61) + 0.01 * Math.sin(t * 37); body[1] += 0.008 * Math.sin(t * 53);
      tilt += 0.025 * Math.sin(t * 47); tuft += 0.07 * Math.sin(t * 45); c0 += 0.08 * Math.sin(t * 40); c1 += 0.08 * Math.sin(t * 43);
      arms[0] = [arms[0][0], arms[0][1] + 0.05 * Math.sin(t * 50), arms[0][2]]; arms[1] = [arms[1][0], arms[1][1] + 0.05 * Math.sin(t * 46), arms[1][2]];
      marksR = f % 2 ? 0.035 : -0.035; marksK = [1, 1 + (f % 2 ? 0.03 : 0)];
      ([[0.44, -0.22, 1.0, 0.1], [-0.48, -0.08, 0.85, 0.35], [0.52, 0.06, 0.78, 0.6]] as [number, number, number, number][]).forEach(([x, y, k, t0], n) => {
        const d = dt - t0, s = pop(d) * k;
        if (s > 0.01) extra.push(<group key={`sw${n}`} position={[x, -y - 0.07 * eio((d - 0.2) / 1.8), 0.66]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>);
      });
      break;
    }
    case "susto": { // pulo: o corpo sobe e cai, os raios vibram a cada 2 quadros, a gota salta da cabeça
      body[1] += (B ? 0.2 : 0.12) * Math.max(0, ring(dt, 18, 6)); tuft += 0.25 * ring(dt, 30, 5);
      if (B) jaw = 0.15 + 0.85 * snap(dt - 0.05) + 0.12 * ring(dt - 0.05, 16, 5) * (dt > 0.05 ? 1 : 0); // o queixo cai com passada
      marksK = [(f % 2 ? 1.07 : 1.0) * pop(dt), 1]; marksR = f % 4 < 2 ? 0.02 : -0.02;
      const s = pop(dt - 0.08);
      if (s > 0.01) extra.push(<group key="sw" position={[0.48 + 0.1 * cl(dt * 2), 0.2 + 0.14 * Math.sin(cl(dt * 1.5) * Math.PI), 0.66]} rotation={[0, 0, -0.4 * cl(dt * 2)]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>);
      break;
    }
    case "determinado": { // punho sobe duas vezes, aura de fogo cresce e tremula
      const p2 = ring(dt - 1.0, 20, 6) * (dt > 1.0 ? 1 : 0);
      arms[1] = [arms[1][0] + 0.18 * p2, arms[1][1] - 0.25 * p2, arms[1][2]];
      jolt += 0.06 * p2; if (B) { armLen[1] += 0.35 * p2; sq += 0.1 * p2; if (dt > 0.85 && dt < 1.0) sq -= 0.12 * sm(0.85, 0.98, dt); }
      marksK = [pop(dt) * (1 + 0.05 * Math.sin(t * 31) + 0.03 * Math.sin(t * 19)), 1]; marksR = 0.03 * Math.sin(t * 23);
      break;
    }
  }
  // piscada de 3 quadros (meio, fechado, meio) nos olhos que piscam
  const base = EM(v, K.e);
  let lid = 0;
  for (const b of BLINKS) { const df = f - Math.round(b * EMO_FPS); if (df >= 0 && df <= 2) lid = df === 1 ? 1 : 0.55; }
  const canBlink = base.eye === "open" || base.eye === "half" || base.eye === "angry";
  const L2 = canBlink && lid > 0 ? Math.max(base.lid ?? 0, lid) : base.lid;
  const e: Emo = { ...base, id: `${base.id}-an${canBlink && lid > 0 ? `-l${lid}` : ""}`, lid: L2, sweat: 0, spark: false };
  return { e, an: { arms, point: K.point ?? [false, false], jolt, drop, tilt, look, nod, body, breath, tuft, cords: [c0, c1], brow, marksK, marksR, extra, armLen, sq, jaw } };
}

// ---------------- o professor ----------------
const STERN: Pose = { look: -0.85, lids: 0.25, mouth: "frown", tilt: 0.14, ...EXPR.stern() };
const T_FAR: V3 = [-1.25, 1.2, -0.55], T_AT: V3 = [0.38, 1.16, -0.42], T_SIDE: V3 = [0.24, 1.17, -0.4]; // T_SIDE: no plano C, afastado para não cobrir o rosto dele
function teacherAt(t: number, t0 = 3.2): { pos: V3; pose: Pose } | null { // borracha: entra às 3,75 s, depois da gargalhada
  const o = t0 - 3.2;
  if (t < t0) return null;
  if (t < 7.2) { // entra deslizando e para colado, olhando para ele; brilho corre na lente
    const slide = back((t - t0) / 0.36), glint = t > 3.75 + o && t < 4.0 + o ? (t - 3.75 - o) / 0.25 : 0;
    return { pos: mix(T_FAR, T_AT, slide), pose: { ...STERN, browL: -12, browR: -12, shade: 0.4 * sm(3.5 + o, 3.7 + o, t), glint, tilt: 0.14 + 0.06 * (1 - cl((t - t0) / 0.4)) } };
  }
  if (t < 12.7) { // inclina para perto; o V fecha num tranco, a sombra desce, a veia salta, a lente brilha
    const lean = eio((t - 7.2) / 1.2), br = snap(t - 8.7), glint = t > 9.45 && t < 9.7 ? (t - 9.45) / 0.25 : 0;
    return { pos: add(t < 10.0 ? T_SIDE : T_AT, [0.04 * lean, 0.02 * lean, 0.03 * lean]), pose: { ...STERN, browL: -12 - 16 * br, browR: -12 - 16 * br,
      shade: sm(8.7, 8.9, t), glint, vein: snap(t - 9.2) * (1 + 0.1 * Math.sin(t * 20)), tilt: 0.16 + 0.06 * lean } };
  }
  // a determinação dele assusta o professor: recua, olho arregalado, gota
  const rec = snap(t - 12.78);
  return { pos: add(T_AT, [-0.2 * rec, 0.03 * rec, -0.06 * rec]), pose: { look: -0.85, eyes: "wide", mouth: "o", browL: 16, browR: 16, browY: 0.04, sweat: t > 12.95, tilt: 0.14 - 0.24 * rec } };
}

// ---------------- os planos ----------------
type Shot = { b: Beat; camBase: V3; ca?: number };
const beat = (id: string, cam: V3, look: V3, fov: number, focus: number, range: number, bokeh: number, roll = 0): Beat =>
  ({ id, label: id, set: "class", cam, look, fov, focus, range, bokeh, ref: 0, ai: 0, roll });
const HEAD = HPOS;
function shotAt(t: number, v: V = "v5"): Shot {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][1]) i--;
  const [id, t0] = SHOTS[i];
  const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : EMO_DUR / EMO_FPS, x = (t - t0) / (t1 - t0), tt = t - t0;
  switch (id) {
    case "A": { // plano médio, empurrando devagar; o professor entra pela direita
      const push = v === "borracha" ? eout((t - 2.72) / 0.3) * (1 - sm(3.5, 3.85, t)) : 0; // borracha: fecha a lente na gargalhada e abre quando o professor chega
      const base: V3 = mix([0.68, 1.2, -1.8], [0.68, 1.18, -1.6], eio(x)), cam = add(base, drift(t, 0.01, 1)); // atrás dela, a cabeça da fileira da frente (z −2,0)
      const look: V3 = mix([0.76, 1.05, -0.3], [0.66, 1.06, -0.3], sm(0.7, 0.9, x));
      return { b: beat("A", cam, mix(look, [0.78, 1.1, -0.3], push), 44 - 10 * push, dist(cam, HEAD), 0.7, 3.0), camBase: base };
    }
    case "B": { // close: vergonha (o professor fica desfocado na borda)
      const base: V3 = mix([0.98, 1.14, -1.46], [0.96, 1.135, -1.34], eio(x)), cam = add(base, drift(t, 0.006, 2));
      return { b: beat("B", cam, [0.86, 1.1, -0.25], 34, dist(cam, HEAD), 0.35, 4.0), camBase: base };
    }
    case "C": { // plano médio de outro ângulo: nervoso, o professor inclinado sobre ele
      const base: V3 = mix([0.98, 1.21, -1.7], [0.95, 1.2, -1.58], eio(x)), cam = add(base, drift(t, 0.01, 3));
      return { b: beat("C", cam, [0.68, 1.08, -0.3], 46, dist(cam, HEAD), 0.75, 3.2), camBase: base };
    }
    case "D": { // close apertado: susto; a câmera dá um tranco para dentro no quadro do susto, com aberração
      const p = tt - 0.08, punch = p > 0 ? 1 - Math.exp(-p * 18) : 0;
      const base: V3 = [0.9, 1.13, -1.52 + 0.12 * punch], cam = add(base, add(drift(t, 0.005, 4), [0.012 * ring(p, 40, 8) * (p > 0 ? 1 : 0), 0, 0]));
      return { b: beat("D", cam, [0.82, 1.12, -0.25], 36, dist(cam, HEAD), 0.35, 4.0, 0.045 * punch), camBase: base, ca: p > 0 ? 0.012 * Math.exp(-p * 6) : 0 };
    }
    default: { // E: contra-plongée empurrando: determinação
      const base: V3 = mix([0.92, 0.96, -1.78], [0.88, 0.99, -1.55], eout(x * 1.1)), cam = add(base, drift(t, 0.01, 5));
      return { b: beat("E", cam, [0.72, 1.17, -0.27], 38, dist(cam, HEAD), 0.8, 3.0, -0.03), camBase: base };
    }
  }
}

const Students: React.FC<{ cam: V3; t: number }> = ({ cam, t }) => {
  const kids: React.ReactNode[] = []; let n = 0;
  for (const z of DESK_ROWS) for (const x of DESK_COLS) {
    if (x === HERO_DESK[0] && z === HERO_DESK[2]) continue;
    const blink = ((t + n * 0.37) % 3.1) < 0.12 ? 0.95 : 0, bob = Math.sin(t * 1.3 + n * 1.7) * 0.006;
    const pose: Pose = { lids: Math.max(blink, 0.3 + ((n * 13) % 4) * 0.12), look: (((n * 7) % 5) - 2) * 0.15, mouth: n % 3 === 0 ? "sad" : "flat", lookY: -0.4 };
    kids.push(<Char key={`s${n}`} look={STUDENTS[n % STUDENTS.length]} pose={pose} pos={[x, 1.12 + ((n * 37) % 5) * 0.012 + bob, z + 0.55]} k={0.56} cam={cam} q={420} />); n++;
  }
  return <>{kids}</>;
};

export const Emocoes: React.FC<{ v?: V }> = ({ v = "v5" }) => {
  const f = useCurrentFrame(), t = f / EMO_FPS, ok = useFonts();
  ST = v === "borracha" ? RUBBER[0] : STYLES[4]; KEYS = v === "borracha" ? KEYS_B : KEYS_V5; BLINKS = v === "borracha" ? BLINKS_B : [0.9, 3.3, 6.0, 8.1, 8.42, 14.4];
  const S = shotAt(t, v), b = S.b, H = heroAt(t, f, v), T = teacherAt(t, v === "borracha" ? 3.75 : 3.2);
  const close = b.id === "B" || b.id === "D";
  const ry = Math.atan2(S.camBase[0] - HPOS[0], S.camBase[2] - HPOS[2]);
  return (
    <AbsoluteFill style={{ background: "#101030" }}>
      {ok ? (
        <ThreeCanvas key={b.id} width={1920} height={1080} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }}
          camera={{ fov: b.fov, near: 0.03, far: 500, position: b.cam }}>
          <CamRig b={b} />
          <Lights set="class" />
          <Classroom lights={[[DESK_COLS[2], DESK_ROWS[2]], [DESK_COLS[1], DESK_ROWS[2]], [DESK_COLS[2], DESK_ROWS[3]], [DESK_COLS[3], DESK_ROWS[2]]]} heroLamp={false} page={0} />
          <Students cam={S.camBase} t={t} />
          <Heroi st={ST} e={H.e} an={H.an} pos={HPOS} k={0.56} ry={ry} q={close ? 1500 : 1100} />
          {T ? <Char look={TEACHER} pose={T.pose} pos={T.pos} k={0.6} cam={S.camBase} facing={-1} view="front" q={close ? 1300 : 1100} /> : null}
          <EffectComposer multisampling={4}>
            <N8AO aoRadius={0.6} distanceFalloff={1} intensity={2.4} color="#3a2a5a" halfRes />
            <DepthOfField worldFocusDistance={b.focus} worldFocusRange={b.range} bokehScale={b.bokeh} />
            <Bloom intensity={0.55} luminanceThreshold={0.95} luminanceSmoothing={0.3} mipmapBlur radius={0.75} />
            <MotionBlur ca={S.ca ?? 0} />
            <HueSaturation saturation={0.15} />
            <BrightnessContrast brightness={0.0} contrast={-0.05} />
            <Vignette offset={0.35} darkness={0.36} />
          </EffectComposer>
        </ThreeCanvas>
      ) : null}
    </AbsoluteFill>
  );
};
