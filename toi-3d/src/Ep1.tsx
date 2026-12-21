// Canal novo, ep. 1 «E se você pudesse escolher o seu TAMANHO toda manhã?» — os primeiros ≈ 2 min 13 s (cenas 1 a 4 do
// roteiro), 1920×1080, 25 q/s. Um plano por oração da narração (o corte cai na 1ª palavra, pelos tempos da voz do Johnny,
// cenas montadas com 0,55 s de respiro). Regras aprovadas na etapa 2: rosto do herói nunca coberto; topete com mola forte em
// cada troca de emoção; câmera só anda com motivo e a vida vem da cena; nenhuma letra na imagem; fundo de impacto de anime
// só nos 2 picos de cada cena (tratamento B); o gancho segura antes de explicar (os gols com 2 cm nos primeiros 25 s).
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, DepthOfField, Bloom, HueSaturation, Vignette, N8AO, BrightnessContrast } from "@react-three/postprocessing";
import { useFonts } from "./Beats";
import { Char, STUDENTS, TEACHER, TEO, LIA, NORA, Pose, EXPR } from "./chars";
import { Heroi, STYLES, emo, Arm, Emo, HeroAnim, sweatTex, sparkTex, TM, GEO } from "./heroi";
import { Part } from "./chars";
import { MotionBlur } from "./fx";
import { Impact, ImpK } from "./Cena";
import { Patio, HairField, Rein, Goal, Ball, GOAL_X, GOAL_H, Market, PocketWatch, BeanJar, Hourglass, Mushroom, Toy, Piggy, Coin,
  Despertador, sizeAngle, Bedroom, BedLump, ROOM, NIGHTSTAND, WIN, DOOR, GiantArm, GiantFoot, Books, BoringBook } from "./sets2";
import { RB, Bx, Glow } from "./sets";
import { canvasTex, ell } from "./paint";

type V3 = [number, number, number];
export const EP1_FPS = 25;
export const EP1_NARR = 132.917; // c01–c04 montadas (35,97 + 24,69 + 30,82 + 39,24 s + 3 × 0,55 s)
export const EP1_DUR = Math.ceil((EP1_NARR + 0.9) * EP1_FPS); // + respiro final
const ST = STYLES[4];

const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (x: number) => { const t = cl(x); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const snap = (tt: number) => (tt <= 0 ? 0 : 1 - Math.exp(-tt * 14) * Math.cos(tt * 22));
const ring = (tt: number, w = 28, d = 9) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.cos(tt * w));
const lag = (tt: number, w = 19, d = 5) => (tt < 0 ? 0 : Math.exp(-tt * d) * Math.sin(tt * w));
const drift = (t: number, a: number, seed = 1): V3 => [a * (Math.sin(t * 1.1 + seed) + 0.4 * Math.sin(t * 2.3 + seed * 2)), a * 0.7 * Math.sin(t * 0.9 + seed * 3), a * 0.5 * Math.sin(t * 0.7 + seed * 5)];
const hop = (t: number, w: number, a: number, ph = 0) => a * Math.abs(Math.sin(t * w + ph));

// ---------------- tempos: um plano por oração (1ª palavra, s) ----------------
export const SHOTS: [string, number][] = [
  ["a0", 0], ["a0b", 1.66], ["a1", 3.23], ["a1s", 5.1], ["a2", 6.4], ["a2s", 7.77], ["a3", 8.95], ["a4", 10.16], ["a4s", 11.03], ["a5", 12.18],
  ["a5s", 13], ["a6", 14.38], ["a6s", 16.38], ["a7", 17.74], ["a8", 18.74], ["a9", 20.56], ["a10", 21.85], ["a11", 23.3], ["a12", 24.04], ["a13", 25.08],
  ["a14", 25.64], ["a14b", 26.21], ["a15", 27.06], ["a15s", 28.58], ["a16", 29.89], ["a17", 31.35], ["a18", 33.12], ["a18s", 34.59], ["b0", 36.52], ["b0s", 37.72],
  ["b1", 39.57], ["b2", 41.15], ["b3", 42.66], ["b4", 43.83], ["b5", 45.51], ["b5s", 46.42], ["b6", 48.32], ["b6s", 49.26], ["b7", 51.07], ["b8", 52.88],
  ["b8s", 53.69], ["b9", 55.04], ["b10", 56.47], ["b11", 58.46], ["b11s", 59.72], ["c0", 61.76], ["c0s", 63.33], ["c1", 64.74], ["c2", 65.84], ["c3", 67.12],
  ["c4", 68.95], ["c4s", 71.04], ["c5", 72.02], ["c6", 73.42], ["c7", 74.69], ["c8", 75.86], ["c8s", 76.96], ["c9", 78.35], ["c9s", 80.08], ["c10", 81.15],
  ["c10s", 81.9], ["c11", 83.28], ["c11s", 84.84], ["c12", 85.87], ["c13", 87.67], ["c13s", 88.5], ["c14", 90], ["c14s", 90.97], ["d0", 93.13], ["d1", 94.77],
  ["d2", 95.77], ["d3", 97.03], ["d4", 98.78], ["d5", 100.63], ["d5s", 101.73], ["d6", 103.8], ["d6s", 104.93], ["d7", 106.21], ["d7b", 107.64], ["d8", 108.69],
  ["d9", 109.8], ["d9s", 110.41], ["d10", 111.6], ["d10s", 112.44], ["d11", 113.61], ["d12", 114.97], ["d13", 116.76], ["d13s", 117.61], ["d14", 118.8], ["d15", 120.45],
  ["d15s", 121.44], ["d16", 122.52], ["d17", 124.3], ["d17s", 125.42], ["d18", 126.96], ["d18b", 128.37], ["d19", 130.25], ["d19s", 131.03],
];
/** quadro do meio de cada plano (prancha e conferência) */
export const EP1_MIDS: [string, number][] = SHOTS.map(([id, t0], i) => [id, Math.round(((t0 + (SHOTS[i + 1]?.[1] ?? EP1_DUR / EP1_FPS)) / 2) * EP1_FPS)]);

// ---------------- o herói: emoção + mola (topete forte e atrasado em cada troca) ----------------
const REST: Arm = [0.22, -1.05, "open"];
type HO = { arms?: [Arm, Arm]; from?: [Arm, Arm]; look?: number; tilt?: number; dir?: number; lid?: number; fx?: boolean; drop?: number; jolt?: number; e?: Partial<Emo>; tuft?: number; body?: V3; lean?: number };
const lerpArm = (a: Arm, b: Arm, u: number): Arm => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, u < 0.5 ? a[2] : b[2], b[3]];
function hero(id: string, dt: number, t: number, f: number, o: HO = {}): { e: Emo; an: HeroAnim } {
  const base = { ...emo(id), ...(o.e ?? {}) } as Emo;
  const u = snap(dt), to = o.arms ?? base.arms, from = o.from ?? [REST, REST];
  const arms: [Arm, Arm] = [lerpArm(from[0], to[0], u), lerpArm(from[1], to[1], u)];
  const dir = o.dir ?? 1, j = o.jolt ?? (id === "susto" ? 0.26 : id === "alegria" ? 0.2 : 0.15);
  let tuft = 0.1 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 5.3) + 1.15 * dir * lag(dt - 0.04, 9, 2.4) + (o.tuft ?? 0);
  let c0 = 0.06 * Math.sin(t * 1.7) + 0.6 * dir * lag(dt - 0.06, 13, 4), c1 = 0.06 * Math.sin(t * 1.7 + 0.8) + 0.55 * dir * lag(dt - 0.09, 12, 4);
  let jolt = j * ring(dt), tilt = (o.tilt ?? base.tilt ?? 0), look = (o.look ?? (base.look ?? 0) * 0.62), drop = o.drop ?? base.drop ?? 0;
  const body: V3 = o.body ? [...o.body] : [0, 0.012 * Math.sin(t * 2.2), 0];
  let marksK: [number, number] = [cl(snap(dt)), cl(snap(dt))], marksR = 0;
  const extra: React.ReactNode[] = [];
  const pop = (d: number) => cl(snap(d));
  if (id === "nervoso") {
    body[0] += 0.016 * Math.sin(t * 61) + 0.01 * Math.sin(t * 37); tilt += 0.025 * Math.sin(t * 47); tuft += 0.16 * Math.sin(t * 45);
    c0 += 0.08 * Math.sin(t * 40); c1 += 0.08 * Math.sin(t * 43); marksR = f % 2 ? 0.035 : -0.035;
    if (o.fx) ([[0.4, -0.22, 1.0, 0.1], [-0.42, -0.1, 0.85, 0.35]] as number[][]).forEach(([x, y, k, t0], n) => { const s = pop(dt - t0) * k;
      if (s > 0.01) extra.push(<group key={`sw${n}`} position={[x, -y - 0.07 * eio((dt - t0 - 0.2) / 1.8), 0.66]} scale={0.7 * s}><Part t={sweatTex(ST, 600)} w={0.3} h={0.3} o={13} /></group>); });
  }
  if (id === "susto") { body[1] += 0.12 * Math.max(0, ring(dt, 18, 6)); tuft += 0.45 * ring(dt, 30, 5); marksK = [(f % 2 ? 1.07 : 1.0) * pop(dt), 1]; }
  if (id === "determinado") { tuft += 0.22 * Math.sin(t * 9); marksK = [pop(dt) * (1 + 0.05 * Math.sin(t * 31)), 1]; marksR = 0.03 * Math.sin(t * 23); }
  if (id === "alegria") { body[1] += hop(t, 9, 0.03); tuft += 0.2 * Math.sin(t * 11); }
  if (id === "sagaz" && o.fx) { const s = pop(dt - 0.06) * (1 + 0.14 * Math.sin(dt * 13));
    extra.push(<group key="spark" position={[0.5, 0.08, 0.66]} rotation={[0, 0, dt * 2.2]} scale={0.85 * s}><Part t={sparkTex(ST, 600)} w={0.4} h={0.4} o={13} /></group>); }
  let lid = base.lid;
  if (o.lid !== undefined && base.eye !== "happy") lid = o.lid;
  else if (base.eye === "open" || base.eye === "half") { const b = (t * 0.37 + 0.3) % 1; if (b < 0.035) lid = Math.max(lid ?? 0, b < 0.018 ? 1 : 0.55); }
  const e: Emo = { ...base, id: `${base.id}-ep${lid !== undefined ? `-l${lid.toFixed(2)}` : ""}${o.e ? JSON.stringify(o.e).length : ""}`, lid, sweat: 0, spark: false };
  return { e, an: { arms, jolt: (o.jolt ?? 0) === 0 ? jolt : jolt, drop, tilt, look, body, lean: o.lean, breath: 0.012 * Math.sin(t * 2.2), tuft, cords: [c0, c1], brow: 0.07 * ring(dt, 24, 9), marksK, marksR, extra } };
}
/** 3º passe: cabeça deitada no travesseiro, inclinada o bastante para o rosto (olhos fechados, sorriso) ler no celular */
const SLEEP_TILT = 0.6;
const SLEEP: Partial<Emo> = { eye: "happy", mouth: "tired", brow: 6, bags: false, gloom: false, fx: undefined, tilt: 0.15 };

/** posição da mão do herói no mundo (para os fios-rédea encostarem no punho) */
function handWorld(a: Arm, s: -1 | 1, k: number, pos: V3, ry = 0, drop = 0): V3 {
  const R = (x: number, y: number, th: number): [number, number] => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
  const [ex, ey] = R(0, -0.44, s * a[1]); const [hx, hy] = R(ex, -0.36 + ey, s * a[0]);
  let x = s * 0.4 + hx, y = -0.64 + drop * 0.7 + hy; x = 0.84 * x; y = -0.48 + 0.84 * (y + 0.48);
  const z = (a[3] ? 0.34 : 0.04) * 0.84;
  return [pos[0] + k * (x * Math.cos(ry) + z * Math.sin(ry)), pos[1] + k * y, pos[2] + k * (-x * Math.sin(ry) + z * Math.cos(ry))];
}

// ---------------- os outros (bonecos 2D) ----------------
/** boneco 2D virado para +z (as câmeras deste episódio ficam na frente deles) */
const C: React.FC<React.ComponentProps<typeof Char>> = (p) => <Char facing={1} {...p} />;
const TEO_K = 0.58, KID_K = 0.48, LIA_K = 0.37, NORA_K = 0.5, GIL_K = 0.62;
const headY = (k: number) => 2.72 * k;
/** 3º passe: o Gil de pé NA FRENTE do banco do pátio (o boneco chapado não senta; antes as pernas atravessavam o assento) */
const GIL_SIT: [number, number, number] = [6.3, 2.72 * 0.62, -6.6]; // cabeça de quem está de pé no chão (pés em y = 0)
const run = (t: number, w = 11, ph = 0): Pose => ({ stride: 0.55 * Math.sin(t * w + ph), armA: [0.35 + 0.5 * Math.sin(t * w + ph), 0.35 - 0.5 * Math.sin(t * w + ph)], elbow: [-0.9, -0.9], tilt: 0.04 * Math.sin(t * w + ph) });
/** cabeça de quem mergulha/cai inclinado τ (rad) sem atravessar o chão: o corpo deita por cima do chão */
const diveY = (k: number, tau: number) => 2.72 * k * Math.cos(tau) + 0.32 * k * Math.abs(Math.sin(tau));
/** fala: boca abre e fecha enquanto `on` */
const talk = (t: number, on: boolean, rest: Pose["mouth"] = "flat"): Pose["mouth"] => (on && (t * 7) % 1 < 0.55 ? "talk" : rest);
/** mão do boneco 2D no mundo (alvo canônico em unidades do boneco → metros), para objetos segurados */
const hand2D = (pos: V3, k: number, cam: V3, x: number, y: number): V3 => { const ry = Math.atan2(cam[0] - pos[0], cam[2] - pos[2]);
  return [pos[0] + k * x * Math.cos(ry), pos[1] + k * y, pos[2] - k * x * Math.sin(ry) + 0.05 * k]; };
const blinkP = (t: number, seed = 0) => (((t + seed * 0.71) % 3.3) < 0.1 ? 0.95 : 0);
type Sh = { set: string; cam: V3; look: V3; fov: number; focus?: number; range: number; bokeh: number; roll?: number; nodes: React.ReactNode;
  imp?: { k: ImpK; at: V3 }; ca?: number; light: "day" | "room" | "night" | "under" | "hair" | "dawn"; ao?: number };

/** torcida: alunos de pé na lateral do pátio, cada um fazendo algo; `cheer` 0..1 = pulando de braços para cima */
const Crowd: React.FC<{ t: number; cam: V3; cheer: number; z?: number; x0?: number; n?: number; skip?: number }> = ({ t, cam, cheer, z = -6.6, x0 = -6, n = 10, skip = -1 }) => (<>{Array.from({ length: n }, (_, i) => {
  if (i === skip) return null;
  const x = x0 + i * 1.15 + ((i * 37) % 5) * 0.08, zz = z + ((i * 13) % 3) * 0.35, ch = cheer * (0.7 + 0.3 * ((i * 7) % 3) / 2);
  const p: Pose = ch > 0.2 ? { arms: "down", armA: [2.3 + 0.3 * Math.sin(t * 12 + i), 2.3 + 0.3 * Math.sin(t * 12 + i + 1)], mouth: i % 2 ? "shout" : "smile", eyes: i % 3 ? undefined : "wide", look: 0.3 * Math.sin(i), tilt: 0.06 * Math.sin(t * 9 + i) }
    : { arms: "down", mouth: i % 3 ? "flat" : "smile", look: 0.4 * Math.sin(t * 0.8 + i), lids: blinkP(t, i), tilt: 0.03 * Math.sin(t * 2 + i) };
  return <C key={i} look={STUDENTS[i % STUDENTS.length]} standing pose={p} pos={[x, headY(KID_K) + hop(t, 10, 0.12 * ch, i), zz]} k={KID_K} cam={cam} q={260} />;
})}</>);

// ---------------- os planos ----------------
const CAP: V3 = [0, headY(TEO_K) + 0.2, 0]; // topo do boné (relativo ao Teo)
const HPOS: V3 = [0, 0.99, 0]; // herói em pé no couro cabeludo (cena «a 2 cm»)
/** 3º passe: braços cruzados (antebraço passa da linha do meio; um acima do outro) */
const CROSSED: [Arm, Arm] = [[-0.22, -1.8, "fist", true], [-0.12, -1.98, "fist", true]];
const REINS_UP: [Arm, Arm] = [[1.35, 0.9, "fist"], [1.35, 0.9, "fist"]];
function hairShot(t: number, tt: number, f: number, o: { e: string; arms: [Arm, Arm]; cam: V3; look: V3; fov?: number; lean?: number; pull?: [number, number]; dir?: number; brim?: boolean; ex?: Partial<Emo>; hang?: boolean; wind?: number; imp?: ImpK; bounce?: number; fall?: number; fx?: boolean; from?: [Arm, Arm]; noRein?: boolean; point?: [boolean, boolean]; flip?: number; extra?: React.ReactNode; range?: number }): Sh {
  const pull = o.pull ?? [0, 0], lean = o.lean ?? 0;
  const bounce = o.bounce ?? 0, fall = o.fall ?? 0;
  const pos: V3 = add(HPOS, [0, bounce + fall, 0]);
  const H = hero(o.e, tt, t, f, { arms: o.arms, from: o.from, dir: o.dir, fx: o.fx, lean: lean + (o.flip ?? 0), tilt: lean * 0.6, e: o.ex });
  if (o.point) H.an.point = o.point;
  const reins: React.ReactNode[] = [];
  if (!o.hang && !o.noRein) ([-1, 1] as const).forEach((s, i) => {
    const hw = handWorld(H.an.arms![i], s, 0.56, add(pos, H.an.body ?? [0, 0, 0]), 0, 0);
    reins.push(<Rein key={s} from={[s * 1.3, -0.05, 1.6]} to={hw} sag={0.25 - pull[i] * 0.3} />);
  });
  else if (!o.noRein) { const hw = handWorld(H.an.arms![1], 1, 0.56, add(pos, H.an.body ?? [0, 0, 0]), 0, 0); reins.push(<Rein key="h" from={add(hw, [0.15, 3.2, -0.2])} to={hw} sag={0.08} />); }
  return { set: "hair", cam: o.cam, look: o.look, fov: o.fov ?? 40, range: 0.9, bokeh: 3.2, light: o.brim === false ? "day" : "hair",
    nodes: (<><HairField brim={o.brim !== false} t={t} wind={o.wind ?? 0.4} />{reins}
      <Heroi st={ST} e={H.e} an={H.an} pos={pos} k={0.56} ry={Math.atan2(o.cam[0] - pos[0], o.cam[2] - pos[2]) * 0.6} q={1400} full />{o.extra}</>),
    imp: o.imp ? { k: o.imp, at: add(pos, [0, 0, 0]) } : undefined, focus: dist(o.cam, pos), ...(o.range ? { range: o.range } : {}) };
}
const pullT = (tt: number, d = 0.25) => eout(tt / d) * (1 - 0.25 * sm(0.6, 1.2, tt));

function shotAt(t: number, f: number): Sh {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][1]) i--;
  const [id, t0] = SHOTS[i];
  const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : EP1_DUR / EP1_FPS, tt = t - t0, x = tt / (t1 - t0);
  const D = (cam: V3, look: V3, fov: number, nodes: React.ReactNode, o: Partial<Sh> = {}): Sh => ({ set: "patio", cam, look, fov, range: 3, bokeh: 1.2, light: "day", nodes, ...o });
  switch (id) {
    // ======================= CENA 1 · o futebol do recreio =======================
    case "a0": // o gancho: a 2 cm, o herói desce por um fio debaixo da aba e cai de pé, sorrindo (ação antes de explicar)
      { const land = 0.75, L = tt > land; // cai segurando o fio, pousa num tranco, solta o fio e vira sagaz com faísca (2 trocas de desenho)
        return hairShot(t, L ? tt - land : tt, f, { e: L ? "sagaz" : "alegria", arms: L ? [REST, [0.05, -3.0, "fist", true]] : [[2.4, 0.4, "fist"], [2.6, 0.2, "fist"]], from: L ? [[2.4, 0.4, "fist"], [2.6, 0.2, "fist"]] : undefined,
          cam: add(mix([0.5, 1.6, 2.9], [0.35, 1.15, 2.4], eio(x)), [0, -0.03 * Math.max(0, ring(tt - land, 30, 7)), 0]), look: [0, 1.1 + 0.9 * (1 - eout(tt / land)), 0], hang: !L, noRein: L, fall: 1.6 * (1 - eout(tt / land)), wind: 0.8, fx: L, dir: -1 }); }
    case "a1": { // «hoje, 2 cm»: o pátio de cima; a câmera desce até o boné do Teo (motivo: mostrar onde ele está)
      const teo: V3 = [-1.5, headY(TEO_K), 1.5], cam = mix([-5, 7, 11], [-1.5, 2.15, 3.2], eout(x * 1.1)), look = mix([0, 0.5, -2], add(teo, [0, 0.25, 0]), eio(x));
      return D(cam, look, 40, (<><Patio /><Crowd t={t} cam={cam} cheer={0.35} />
        <C look={TEO} standing pose={{ arms: "down", armA: [0.3 + 0.25 * Math.sin(t * 7), 0.3 - 0.25 * Math.sin(t * 7)], look: 0.5 * Math.sin(t * 2.2), lids: blinkP(t), mouth: Math.sin(t * 3) > 0.6 ? "o" : "flat", lookY: -0.2, tilt: 0.05 * Math.sin(t * 3.5) }} pos={add(teo, [0, hop(t, 7, 0.04), 0])} k={TEO_K} cam={cam} q={900} />
        {[[2.5, 0.5, 0], [4, -1.2, 3], [1, -2.5, 5]].map(([xx, z, n], k) => <C key={k} look={STUDENTS[n]} standing pose={{ ...run(t, 10, k), mouth: "smile", look: 0.5 }} pos={[xx + Math.sin(t * 0.8 + k) * 1.2, headY(KID_K) + hop(t, 10, 0.05, k), z]} k={KID_K} cam={cam} q={400} />)}
        <Ball p={[2.5 + Math.sin(t * 0.8) * 1.2 + 0.3, 0.11, 0.7]} spin={t * 6} /></>), { focus: dist(cam, teo), range: 4 + 6 * (1 - x) });
    }
    case "a0b": { // «tamanho toda manhã»: o mostrador do despertador, o ponteiro varre do bonequinho pequeno ao grande (planta a regra)
      const c: V3 = [0, 1.0, 0], hand = sizeAngle(0) + (sizeAngle(6) - sizeAngle(0)) * eio((tt - 0.05) / 1.2);
      const cam = add(mix([0.05, 1.12, 0.36], [0.0, 1.105, 0.25], eout(x)), drift(t, 0.001));
      return { set: "room", light: "dawn", cam, look: add(c, [0, 0.105, 0]), fov: 32, range: 0.1, bokeh: 2.4, focus: dist(cam, add(c, [0, 0.105, 0])), nodes: (<><Bedroom /><Despertador p={c} s={1.4} t={t} glow={0.8} hand={hand} /></>) };
    }
    // ---------- 2º passe: planos novos e refeitos da cena 1 ----------
    case "a1s": { // «2 centímetros.»: de pé no couro cabeludo, mãos na cintura, entre fios mais grossos que o braço dele (escala)
      const sh = hairShot(t, tt, f, { e: tt < 0.4 ? "sagaz" : "alegria", arms: [[0.55, -1.7, "fist", true], [0.55, -1.7, "fist", true]], from: [REST, [0.05, -3.0, "fist", true]], cam: add(mix([0.55, 0.98, 2.3], [0.5, 0.96, 2.1], eio(x)), drift(t, 0.003)), look: [0.05, 0.95, 0], noRein: true, fov: 40, dir: tt < 0.4 ? 1 : -1 });
      return { ...sh, nodes: <>{sh.nodes}<Rein from={[0.42, 2.6, 0.05]} to={[0.4, 0.95, 0.08]} sag={0.04} /><Rein from={[-0.5, 2.5, -0.1]} to={[-0.46, 0.95, -0.08]} sag={0.05} /></> };
    }
    case "a2": // «E está escondido debaixo»: debaixo da aba, o herói faz «shh» com o dedo na boca e segura a borda da aba
      return hairShot(t, tt, f, { e: "sagaz", arms: [[2.5, 0.35, "fist"], [0.12, -2.75, "open", true]], from: [[0.55, -1.7, "fist"], [0.55, -1.7, "fist"]], cam: add(mix([0.2, 1.02, 1.85], [0.18, 1.02, 1.7], eio(x)), drift(t, 0.003)), look: [0, 1.08, 0], noRein: true, fov: 40 });
    case "a2s": { // «do boné do Teo.»: o Teo de frente sente algo e olha para cima, desconfiado, coçando o boné; o herói minúsculo espia
      const teo: V3 = [0, headY(TEO_K), 0], cam = add(mix([0.03, headY(TEO_K) + 0.02, 0.8], [0.03, headY(TEO_K) + 0.02, 0.56], eio(x)), drift(t, 0.002));
      const hp: V3 = [0.1, headY(TEO_K) + 0.215, 0.09], H = hero("sagaz", tt, t, f, { arms: [[2.6, 0.2, "fist"], [0.12, -2.75, "open", true]], fx: true });
      return D(cam, add(teo, [0, 0.08, 0]), 32, (<><Patio /><Crowd t={t} cam={cam} cheer={0} />
        <C look={TEO} standing pose={{ armP: ["down", "scratch"], look: 0.25, lids: 0.35, eyes: "small", mouth: "wobble", lookY: 1.0, browL: 18, browR: -14, tilt: 0.06 }} pos={teo} k={TEO_K} cam={cam} q={1600} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.03} q={900} full /></>), { focus: dist(cam, teo), range: 0.25, bokeh: 1.6 });
    }
    case "a4": { // «o Teo é sempre o»: o capitão aponta o colega; no muro, o Teo ergue a mão, esperançoso; o escolhido pula
      const cam: V3 = add([-1.4, 1.35, -2.4], drift(t, 0.01)), teo: V3 = [0.8, headY(TEO_K), -6.0];
      return D(cam, [0.4, 1.3, -5.6], 38, (<><Patio />
        <C look={STUDENTS[4]} standing pose={{ armP: [undefined, "point"], mouth: "smile", look: 0.5, lids: blinkP(t, 2) }} pos={[-1.1, headY(KID_K), -3.6]} k={KID_K} cam={cam} q={600} />
        <C look={STUDENTS[2]} standing pose={{ armP: ["cheer", "cheer"], eyes: "happy", mouth: "grin", tilt: 0.05 * Math.sin(t * 9) }} pos={[2.2, headY(KID_K) + hop(t, 9, 0.12), -5.4]} k={KID_K} cam={cam} q={500} />
        <C look={TEO} standing pose={{ armP: [undefined, "pointUp"], elbow: [0.1, 0.2 * Math.sin(t * 8)], eyes: "wide", mouth: "smile", browL: 16, browR: 16, look: 0.3, lookY: 0.1 }} pos={add(teo, [0, hop(t, 6, 0.04), 0])} k={TEO_K} cam={cam} q={800} /></>), { focus: dist(cam, teo), range: 3 });
    }
    case "a4s": { // «último escolhido.»: o Teo sozinho; o braço desce e ele coça a cabeça; câmera baixa (céu e árvore atrás, contraste)
      const cam: V3 = [0.9, 1.05, -3.3], teo: V3 = [0.6, headY(TEO_K), -6.0], dn = sm(0, 0.35, x);
      return D(cam, add(teo, [0, 0.05, 0]), 34, (<><Patio />
        <C look={TEO} standing pose={{ ...(x < 0.4 ? { armA: [0.14, 2.5 - 2.3 * dn] as [number, number] } : { armP: [undefined, "scratch"] as Pose["armP"] }), look: -0.25, lids: 0.45, mouth: "wobble", gloom: 0.5 + 0.5 * sm(0, 0.4, x), lookY: -0.3, tilt: 0.06, sweat: x > 0.25 }} pos={teo} k={TEO_K} cam={cam} q={1000} />
        <Ball p={[-1.6 + x * 0.6, 0.11, -5.6]} spin={t * 3} /></>), { focus: dist(cam, teo), range: 1.2, bokeh: 2.6 });
    }
    case "a5s": { // «ele nunca fez um gol.»: o goleiro boceja e se espreguiça; lá atrás, o Teo põe a mão na cara
      const cam: V3 = add([GOAL_X - 2.4, 1.25, 2.5], drift(t, 0.006)), gk: V3 = [GOAL_X - 0.5, headY(KID_K), 0.2];
      return D(cam, add(gk, [-0.6, -0.15, 0]), 38, (<><Patio /><Goal />
        <C look={STUDENTS[5]} standing pose={{ armP: x < 0.75 ? ["cheer", "cheer"] : ["cross", "cross"], lids: x < 0.75 ? 1 : 0.5, mouth: x < 0.75 ? "o" : "flat", tilt: 0.08 * Math.sin(t * 2), look: -0.3 }} pos={gk} k={KID_K} cam={cam} q={800} />
        <C look={TEO} standing pose={{ armP: ["face", "down"], gloom: 0.6, lids: 0.4, mouth: "wobble", look: 0.4 }} pos={[GOAL_X - 1.9, headY(TEO_K), -2.8]} k={TEO_K} cam={cam} q={600} />
        <Ball p={[GOAL_X + 1.2, 0.11, -3.2]} spin={0} /></>), { focus: dist(cam, gk), range: 2.5, bokeh: 1.6 });
    }
    case "a6": // «Você segura dois fios do cabelo dele,»: de perto, as duas mãos fecham nos fios
      return hairShot(t, tt, f, { e: "determinado", arms: REINS_UP, from: [REST, REST], cam: add(mix([0.05, 0.98, 1.5], [0.05, 0.98, 1.35], eio(x)), drift(t, 0.003)), look: [0, 0.95, 0], fov: 38, pull: [0.3 * snap(tt - 0.5), 0.3 * snap(tt - 0.5)] });
    case "a6s": // «como rédeas.»: mais aberto, postura de jóquei, punhos no alto
      return hairShot(t, tt, f, { e: "determinado", arms: REINS_UP, cam: add(mix([0.1, 1.15, 2.9], [0.1, 1.12, 2.45], eio(x)), drift(t, 0.006)), look: [0, 1.05, 0], pull: [0.3, 0.3], lean: -0.06 });
    case "a15s": { // «de braços abertos.»: de frente, olhos felizes e sorriso aberto; a torcida pula atrás
      const teo: V3 = [0, headY(TEO_K) + hop(t, 9, 0.05), -3.4], cam: V3 = add([0.15, 1.45, -0.6], drift(t, 0.01));
      return D(cam, add(teo, [0, -0.2, 0]), 40, (<><Patio /><Crowd t={t} cam={cam} cheer={1} z={-7.4} x0={-5.5} />
        <C look={TEO} standing pose={{ armA: [1.75, 1.75], elbow: [0.25, 0.25], eyes: "happy", mouth: "grin", stride: 0.3 * Math.sin(t * 9), tilt: 0.04 * Math.sin(t * 9) }} pos={teo} k={TEO_K} cam={cam} q={1000} /></>), { focus: dist(cam, teo), range: 2, bokeh: 1.6 });
    }
    case "a18": // «Pendurado num fio de cabelo,»: no susto, pendurado com as duas mãos, pernas balançando
      return hairShot(t, tt, f, { e: "susto", arms: [[2.6, 0.2, "fist"], [2.5, 0.3, "fist"]], cam: add([0.4, 1.4, 2.6], drift(t, 0.01)), look: [0, 1.5, 0], brim: false, hang: true, bounce: 0.8 + 0.12 * Math.sin(t * 5), wind: 1.2, lean: 0.12 * Math.sin(t * 4) });
    case "a18s": // «você comemora também.»: uma mão no fio, a outra comemorando; pico 2 (impacto)
      return hairShot(t, tt, f, { e: "alegria", arms: [[1.5, 1.2, "fist"], [2.6, 0.2, "fist"]], cam: add([0.3, 1.45, 2.3], drift(t, 0.01)), look: [0, 1.55, 0], brim: false, hang: true, bounce: 0.8 + 0.1 * Math.sin(t * 6), wind: 1.2, imp: "brilho" });
    // ---------- 2º passe: cena 2 ----------
    case "b0": { // «Desde o primeiro ano, o Teo»: o Teo, de sorriso de lado, aponta para baixo, para o herói, falando
      const hp: V3 = [-0.8, 0.99, 0.1], teo: V3 = [0.35, headY(TEO_K), -0.3], cam: V3 = add([0.6, 1.3, 2.9], drift(t, 0.008));
      const H = hero("neutro", tt, t, f, { look: 0.35 });
      return D(cam, [0.05, 1.2, -0.1], 36, (<><Patio /><Crowd t={t} cam={cam} cheer={0} z={-7} />
        <C look={TEO} standing pose={{ armP: ["point", undefined], mouth: talk(t, tt > 0.9, "smirk"), lids: 0.4, browL: 6, browR: -8, look: -0.5, lookY: -0.3, tilt: 0.08 }} pos={teo} k={TEO_K} cam={cam} q={1000} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.3} q={1100} full /></>), { focus: dist(cam, hp), range: 1.4, bokeh: 1.8 });
    }
    case "b0s": { // «te chama de tampinha.»: o herói de perto, vergonha; a mão do Teo bate no topete (o topete amassa e volta)
      const hp: V3 = [-0.1, 0.99, 0.1], teo: V3 = [0.32, headY(TEO_K), -0.35], cam: V3 = add([-0.05, 1.12, 1.55], drift(t, 0.004));
      const pat = Math.max(0, Math.sin(tt * 9)), H = hero("vergonha", tt, t, f, { fx: true, tuft: -0.5 * pat });
      return D(cam, [0.0, 1.15, 0], 36, (<><Patio />
        <C look={TEO} standing pose={{ armT: [[0.72, -0.3 + 0.08 * pat], undefined], mouth: "smirk", lids: 0.4, look: -0.5, lookY: -0.4 }} pos={teo} k={TEO_K} cam={cam} q={1000} />
        <Heroi st={ST} e={H.e} an={{ ...H.an, drop: (H.an.drop ?? 0) + 0.06 * pat }} pos={hp} k={0.56} ry={0.15} q={1300} full /></>), { focus: dist(cam, hp), range: 0.8, bokeh: 2 });
    }
    case "b5": { // «Na foto da turma,»: do lado da máquina no tripé, a turma posando (cada um de um jeito)
      const cam: V3 = add([0.9, 1.45, -1.7], drift(t, 0.006)), kids: React.ReactNode[] = [];
      const ARMS: Pose["armP"][] = [["wave", "down"], ["cross", "cross"], ["down", "pointUp"], ["hips", "hips"], ["chest", "down"], ["down", "cheer"], ["hold", "hold"]];
      for (let k = 0; k < 7; k++) { if (k === 3) continue; kids.push(<C key={k} look={STUDENTS[k]} standing pose={{ armP: ARMS[k], mouth: k % 3 === 0 ? "grin" : "smile", eyes: k === 5 ? "happy" : undefined, lids: k === 2 ? 1 : blinkP(t, k), look: 0.1 * Math.sin(k) }} pos={[-1.5 + k * 0.6, headY(KID_K) + (k % 2) * 0.05, -6.6]} k={KID_K} cam={cam} q={420} />); }
      return D(cam, [0.1, 1.25, -6.6], 38, (<><Patio />{kids}<Tripod p={[0.25, 0, -2.6]} />
        <C look={TEO} standing pose={{ armP: ["hips", "hips"], mouth: "grin", lids: 0.3, look: -0.1 }} pos={[0.3, headY(TEO_K), -6.95]} k={TEO_K} cam={cam} q={700} /></>), { focus: dist(cam, [0.3, 1.5, -7]), range: 3.5, bokeh: 1.2 });
    }
    case "b6": { // «Mesmo assim,»: atrás do Teo, o herói na ponta dos pés em cima dos livros, esticado, no esforço
      const cam: V3 = add([-2.4, 1.45, -7.4], drift(t, 0.006)), hp: V3 = [-0.02, 0.99 + 0.62 + 0.04 * Math.abs(Math.sin(t * 6)), -7.55];
      const H = hero("nervoso", tt, t, f, { arms: [[2.5, 0.3, "open"], [2.6, 0.2, "open"]], look: 0.5 });
      return D(cam, [0.0, 1.35, -7.4], 38, (<><Patio /><Books p={[-0.02, 0, -7.55]} n={6} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={Math.atan2(cam[0] - hp[0], cam[2] - hp[2])} q={1100} full />
        <C look={TEO} standing pose={{ armP: [undefined, "head"], mouth: "grin", look: 0.1 }} pos={[0.3, headY(TEO_K), -6.95]} k={TEO_K} cam={cam} q={800} /></>), { focus: dist(cam, hp), range: 1.2, bokeh: 2 });
    }
    case "b8": { // «O professor»: o Teo tonto, mão na cabeça, estrelinhas; os colegas de mão na boca
      const cam: V3 = add([GOAL_X - 2.0, 1.4, 3.0], drift(t, 0.006)), teo: V3 = [GOAL_X - 0.5, headY(TEO_K), 0.35];
      return D(cam, add(teo, [-0.4, -0.3, 0]), 40, (<><Patio /><Goal />
        <C look={TEO} standing pose={{ armP: ["down", "head"], eyes: "shock", mouth: "wobble", sweat: true, tilt: 0.12 * Math.sin(t * 5), look: 0.2 }} pos={teo} k={TEO_K} cam={cam} q={1000} />
        {[0, 1].map((k) => <C key={k} look={STUDENTS[k * 2]} standing pose={{ armP: ["chest", "down"], eyes: "wide", mouth: "o", browL: 14, browR: 14, look: 0.5 }} pos={[GOAL_X - 1.9 - k * 0.6, headY(KID_K), -1.0 - k * 0.5]} k={KID_K} cam={cam} q={500} />)}
        {[0, 1, 2].map((k) => <group key={`s${k}`} position={add(teo, [Math.cos(t * 6 + k * 2.1) * 0.3, 0.45, Math.sin(t * 6 + k * 2.1) * 0.18])} scale={0.17} rotation={[0, 0, t * 4]}><Part t={sparkTex(ST, 400)} w={0.4} h={0.4} o={13} /></group>)}</>),
        { focus: dist(cam, teo), range: 1.6, bokeh: 1.6 });
    }
    case "b11": { // «você quica no cabelo dele»: quicando, susto que vira alegria
      const ph = (tt * 1.6) % 1, b = 4 * ph * (1 - ph) * 1.5;
      return hairShot(t, tt, f, { e: tt < 0.5 ? "susto" : "alegria", arms: [[2.3, 0.5, "open"], [2.3, 0.5, "open"]], cam: add([0.3, 1.5, 3.4], drift(t, 0.01)), look: [0, 1.4 + b * 0.5, 0], bounce: b * 0.8, hang: true, noRein: true, wind: 0.9, fov: 46 });
    }
    case "b11s": { // «como numa cama elástica.»: lá no alto, uma cambalhota; pico 2 (impacto)
      const ph = cl(tt / 1.2), b = 4 * ph * (1 - ph) * 1.6;
      return hairShot(t, tt, f, { e: "alegria", arms: [[1.6, 0.3, "open"], [1.6, 0.3, "open"]], cam: add([0.25, 1.75, 3.1], drift(t, 0.01)), look: [0, 1.6 + b * 0.4, 0], bounce: b, flip: -Math.PI * 2 * eio(cl((tt - 0.15) / 0.8)), hang: true, noRein: true, wind: 0.9, imp: "brilho", fov: 46 });
    }
    // ---------- 2º passe: cena 3 ----------
    case "c0": case "c0s": { // a Lia ergue o martelinho, decidida (c0) e quebra o cofrinho no criado-mudo (c0s)
      const S2 = id === "c0s", lia: V3 = [0.44, headY(LIA_K), -1.3], cam: V3 = add(S2 ? [0.15, 0.95, 0.85] : [0.35, 1.05, 1.1], drift(t, 0.006)), hit = S2 ? sm(0.08, 0.2, x) : 0;
      const a = S2 ? 2.8 - 2.0 * hit : 2.4 + 0.4 * sm(0, 0.8, x), ry = Math.atan2(cam[0] - lia[0], cam[2] - lia[2]);
      const hw = hand2D(lia, LIA_K, cam, 0.5 + 0.76 * Math.sin(a), -0.62 - 0.76 * Math.cos(a));
      return { set: "room", light: "room", cam, look: [0.85, 0.75, -1.1], fov: 40, range: 1.0, bokeh: 2, focus: dist(cam, [0.85, 0.7, -1.2]), nodes: (<><Bedroom />
        <C look={LIA} standing pose={{ armA: [0.3, a], elbow: [0.1, 0.15], mouth: S2 ? (hit > 0.5 ? "shout" : "grit") : "grit", eyes: hit > 0.5 ? "wide" : undefined, browL: -18, browR: -18, look: 0.5, lookY: -0.4, tilt: -0.1 * hit }} pos={lia} k={LIA_K} cam={cam} q={1000} />
        <Hammer p={hw} a={a - Math.PI} ry={ry} />
        <Piggy p={[NIGHTSTAND[0], 0.5, NIGHTSTAND[2] + 0.05]} s={1.4} broken={S2 ? sm(0.18, 0.6, x) : 0} />
        {S2 && hit > 0.5 ? Array.from({ length: 9 }, (_, k) => { const b = sm(0.18, 0.7, x); return <Coin key={k} p={[NIGHTSTAND[0] + Math.cos(k) * 0.18 * b, 0.52 + Math.max(0, 0.25 * b * Math.sin(k + 1) - 0.4 * b * b), NIGHTSTAND[2] + 0.1 + Math.sin(k) * 0.12 * b]} r={[k, k * 2, 0]} s={1.2} />; }) : null}</>) };
    }
    case "c4s": { // «tem de tudo.»: a dona Nora abre os braços sobre a mesa, orgulhosa; a Lia de olhos arregalados
      const cam: V3 = add([0.75, 1.2, 2.3], drift(t, 0.006)), H = hero("neutro", tt, t, f, { look: -0.4 });
      return { set: "market", light: "day", cam, look: [0.25, 1.1, -0.3], fov: 40, range: 1.6, bokeh: 1.6, focus: dist(cam, [0.2, 1.3, -0.65]), nodes: (<><Market /><StallGoods t={t} />
        <C look={NORA} standing pose={{ armA: [1.35 * sm(0, 0.3, x) + 0.14, 1.35 * sm(0, 0.3, x) + 0.14], elbow: [0.3, 0.3], eyes: "happy", mouth: "grin", look: 0.15, tilt: 0.03 * Math.sin(t * 3) }} pos={[0.2, headY(NORA_K), -0.65]} k={NORA_K} cam={cam} q={800} />
        <C look={LIA} standing pose={{ armP: ["hold", "hold"], eyes: "wide", mouth: "o", look: -0.5, lookY: 0.2, browL: 14, browR: 14 }} pos={[1.05, headY(LIA_K), 0.75]} k={LIA_K} cam={cam} q={700} />
        {void H}</>) };
    }
    case "c8s": { // «de bolinhas brancas.»: o herói segura o cogumelo na altura do rosto e cutuca, sagaz
      const hp: V3 = [0.75, 0.99, 0.75], cam: V3 = add([0.6, 0.95, 2.25], drift(t, 0.003)), arms: [Arm, Arm] = [[0.3, -2.55, "open", true], [0.3, -2.55, "open", true]];
      const H = hero("sagaz", tt, t, f, { arms, fx: true }), a = handWorld(arms[0], -1, 0.56, hp, 0.1), b = handWorld(arms[1], 1, 0.56, hp, 0.1);
      return { set: "market", light: "day", cam, look: add(hp, [0, -0.1, 0]), fov: 36, range: 0.5, bokeh: 2.4, focus: dist(cam, hp), nodes: (<><Market /><StallGoods t={t} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.1} q={1300} full />
        <Mushroom p={add(mix(a, b, 0.5), [0, 0.01, 0.03])} s={0.9} bob={Math.max(0, ring(tt - 0.4, 18, 4))} /></>) };
    }
    case "c9s": { // «de brinquedo.»: o herói brinca com o caubói e o romano, um em cada mão
      const hp: V3 = [0.75, 0.99, 0.75], cam: V3 = add([0.55, 0.95, 2.25], drift(t, 0.003)), w = 0.25 * Math.sin(t * 6);
      const arms: [Arm, Arm] = [[0.35 + w, -2.45, "fist", true], [0.35 - w, -2.45, "fist", true]], H = hero("alegria", tt, t, f, { arms });
      return { set: "market", light: "day", cam, look: add(hp, [0, -0.1, 0]), fov: 36, range: 0.5, bokeh: 2.4, focus: dist(cam, hp), nodes: (<><Market /><StallGoods t={t} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.1} q={1300} full />
        <Toy p={add(handWorld(arms[0], -1, 0.56, hp, 0.1), [0, 0.0, 0.04])} kind="cowboy" s={1.0} ry={0.3} tip={0.15 * Math.sin(t * 6)} />
        <Toy p={add(handWorld(arms[1], 1, 0.56, hp, 0.1), [0, 0.0, 0.04])} kind="roman" s={1.0} ry={-0.3} tip={-0.15 * Math.sin(t * 6)} /></>) };
    }
    case "c10": { // «A Lia escolhe»: mão no queixo, pensando; depois aponta
      const lia: V3 = [0.25, headY(LIA_K), 0.75], cam = add([0.45, 1.0, 1.9], drift(t, 0.004)), dec = x > 0.5;
      return { set: "market", light: "day", cam, look: [0.2, 0.95, 0.3], fov: 36, range: 0.8, bokeh: 2, focus: dist(cam, lia), nodes: (<><Market /><StallGoods t={t} />
        <C look={NORA} standing pose={{ armP: ["hold", "hold"], lids: blinkP(t), mouth: "smile", look: 0.3, lookY: -0.3 }} pos={[0.2, headY(NORA_K), -0.65]} k={NORA_K} cam={cam} q={700} />
        <C look={LIA} standing pose={{ armP: ["down", dec ? "point" : "chin"], eyes: dec ? "wide" : undefined, mouth: dec ? "o" : "pout", browL: dec ? 14 : 6, browR: dec ? 14 : -10, look: dec ? -0.5 : -0.2, lookY: dec ? -0.2 : 0.3, jolt: dec ? 0.12 * ring(x * 2.1 - 1.05, 20, 6) : 0 }} pos={lia} k={LIA_K} cam={cam} q={1000} /></>) };
    }
    case "c11s": { // «duas vezes.»: a dona Nora, desconfiada, ergue uma moeda e olha por cima dos óculos; a Lia, de bico, braços cruzados
      const nora: V3 = [0.2, headY(NORA_K), -0.65], cam: V3 = add([0.85, 1.12, 2.45], drift(t, 0.004)), lia: V3 = [0.78, headY(LIA_K) + 0.02 * Math.abs(Math.sin(t * 7)), 0.62]; // 3º passe: na frente do balcão (antes afundava no tampo)
      return { set: "market", light: "day", cam, look: [0.5, 0.98, -0.1], fov: 38, range: 1.6, bokeh: 1.6, focus: dist(cam, nora), nodes: (<><Market /><StallGoods t={t} noClock />
        <C look={NORA} standing pose={{ armP: ["down", "cheer"], lids: 0.3, browL: 12, browR: -12, lookY: 0.05, mouth: "pout", look: 0.25, glint: (tt % 1.2) < 0.25 ? (tt % 1.2) / 0.25 : 0 }} pos={nora} k={NORA_K} cam={cam} q={1000} />
        <Coin p={hand2D(nora, NORA_K, cam, 0.62, 0.14 + 0.12)} r={[1.4, 0, 0.3 * Math.sin(t * 6)]} s={1.4} />
        <C look={LIA} standing pose={{ armP: ["cross", "cross"], stride: 0.12 * Math.max(0, Math.sin(t * 9)), mouth: "pout", lids: 0.3, browL: -20, browR: -20, look: -0.45, lookY: 0.25, tilt: 0.04 * Math.sin(t * 7) }} pos={lia} k={LIA_K} cam={cam} q={800} /></>) };
    }
    case "c13s": { // «Meu irmão também não.»: o herói, ofendido, de braços cruzados; atrás, a dona Nora ri
      const hp: V3 = [0.75, 0.99, 0.85], cam: V3 = add([0.5, 1.0, 2.9], drift(t, 0.004)), H = hero("raiva", tt, t, f, { arms: CROSSED, look: -0.55, tilt: -0.08, e: { mouth: "wavy", vein: false, lid: 0.4 } });
      return { set: "market", light: "day", cam, look: [0.55, 1.05, 0.2], fov: 38, range: 0.8, bokeh: 2, focus: dist(cam, hp), nodes: (<><Market /><StallGoods t={t} noClock />
        <C look={NORA} standing pose={{ armP: ["chest", "down"], eyes: "happy", mouth: "grin", look: 0.3, tilt: 0.04 * Math.sin(t * 8) }} pos={[0.2, headY(NORA_K), -0.65]} k={NORA_K} cam={cam} q={700} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={-0.2} q={1300} full /></>) };
    }
    case "c14": { // «Debaixo da lona,»: a Lia sai abraçada ao despertador; o herói ao lado, curioso, olhando o relógio
      const cam: V3 = add([0.5, 1.1, 3.3], drift(t, 0.006)), lia: V3 = [-0.1 + 0.5 * x, headY(LIA_K) + hop(t, 7, 0.02), 1.05], H = hero("sagaz", tt, t, f, { look: -0.4 });
      return { set: "market", light: "day", cam, look: [0.3, 0.95, 0.6], fov: 38, range: 1.2, bokeh: 1.8, focus: dist(cam, lia), nodes: (<><Market /><StallGoods t={t} noClock />
        <C look={LIA} standing pose={{ ...run(t, 7), armP: ["hold", "hold"], eyes: "happy", mouth: "smile", look: 0.3 }} pos={lia} k={LIA_K} cam={cam} q={800} />
        <Despertador p={hand2D(lia, LIA_K, cam, 0, -0.98)} s={1.3} t={t} glow={0.3} hand={sizeAngle(0)} r={[0, -0.2, 0]} />
        <Heroi st={ST} e={H.e} an={H.an} pos={[0.6 + 0.5 * x, 0.99, 1.25]} k={0.56} ry={-0.3} q={800} full /></>) };
    }
    // ---------- 2º passe: cena 4 ----------
    case "d5": { // «No lugar das horas,»: sentado na cama, o herói segura o relógio com as duas mãos, confuso
      const hp: V3 = [-0.5, 1.15, -1.1], cam = add(mix([0.08, 1.12, 0.72], [0.05, 1.11, 0.62], eio(x)), drift(t, 0.003)), arms: [Arm, Arm] = [[0.3, -2.55, "open", true], [0.3, -2.55, "open", true]];
      const H = hero("nervoso", tt, t, f, { arms, look: 0.15 }), cp = mix(handWorld(arms[0], -1, 0.56, hp, 0.35), handWorld(arms[1], 1, 0.56, hp, 0.35), 0.5);
      return { set: "room", light: "dawn", cam, look: add(hp, [0.05, -0.05, 0]), fov: 34, range: 0.5, bokeh: 2.2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.35} q={1400} /><Despertador p={add(cp, [0, 0.02, 0.05])} s={1.1} t={t} glow={0.6} hand={sizeAngle(0)} r={[0, 0.35, 0]} /></>) };
    }
    case "d6s": { // «a 30 metros.»: o herói, de olhos brilhando, ergue o punho; o relógio na outra mão
      const hp: V3 = [-0.5, 1.15, -1.1], cam = add([0.05, 1.11, 0.62], drift(t, 0.003)), arms: [Arm, Arm] = [[0.3, -2.55, "open", true], [2.4, 0.5, "fist"]];
      const H = hero("alegria", tt, t, f, { arms, from: [[0.3, -2.55, "open", true], [0.3, -2.55, "open", true]], fx: true });
      return { set: "room", light: "dawn", cam, look: add(hp, [0.05, 0, 0]), fov: 34, range: 0.5, bokeh: 2.2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.35} q={1400} /><Despertador p={add(handWorld(arms[0], -1, 0.56, hp, 0.35), [0, 0.02, 0.05])} s={1.1} t={t} glow={0.7} hand={sizeAngle(6)} r={[0, 0.35, 0]} /></>) };
    }
    case "d9": { // «o botão afunda e»: o dedo aperta de novo e de novo; o botão não sobe
      const c: V3 = [0, 1.0, 0], cam = add([0.17, 1.26, 0.24], drift(t, 0.001)), at = add(c, [0, 0.19, -0.01]), pr = Math.abs(Math.sin(tt * 8));
      return { set: "room", light: "dawn", cam, look: at, fov: 34, range: 0.08, bokeh: 3, focus: dist(cam, at), nodes: (<><Bedroom />
        <Despertador p={c} s={1.4} t={t} btn={1} glow={1} hand={sizeAngle(4)} /><HandPress p={add(c, [0, 0.167 + 0.03 * pr, -0.01])} arm={[1, 0.55, 0.1]} /></>) };
    }
    case "d10": { // «A sua cabeça»: de baixo, ele cresce num tranco, da cama até o teto (o quarto encolhe em volta)
      const g = eio(sm(0.0, 0.95, x)), k = 0.56 + (GK - 0.56) * g, hp = mix([-0.5, 1.15, -1.1], add(G_HEAD, [0, -0.12, 0]), g);
      const cam: V3 = add([0.25, 0.5, 2.6], drift(t, 0.004)), H = hero("susto", tt, t, f, { arms: [[1.0, 1.9, "open"], [1.0, 1.9, "open"]] });
      return { set: "room", light: "room", cam, look: mix([-0.3, 1.0, -1.0], [0.3, 1.5, -0.3], g), fov: 58, range: 2, bokeh: 0.8, focus: dist(cam, hp),
        nodes: (<><Bedroom />{g > 0.92 ? giant(H, { outArm: false }) : <Heroi st={ST} e={H.e} an={{ ...H.an, lean: G_LEAN * g }} pos={hp} k={k} ry={0.2} q={1300} full={g < 0.3} />}</>) };
    }
    case "d10s": { // «bate no teto.»: a cabeça AMASSA no teto (sombra de contato, poeira, tremor); pico 1 (impacto)
      const cam = add([0.95, 1.2, 1.7], [0.03 * ring(tt, 40, 7), 0.03 * ring(tt, 33, 7), 0]) /* 3º passe: menos de baixo (o capuz subia na frente da boca) */, H = hero("susto", tt, t, f, { arms: [[1.45, -0.35, "open"], [1.45, -0.35, "open"]], drop: -0.16 }); // 3º passe: braços abertos para os lados, longe do rosto (o braço erguido passava na frente da boca)
      return { set: "room", light: "room", cam, look: [0.4, 2.0, -0.35], fov: 62, range: 1.2, bokeh: 1.0, focus: dist(cam, G_HEAD), roll: 0.02 * ring(tt, 20, 5), imp: tt < 0.7 ? { k: "susto", at: G_HEAD } : undefined, ca: 0.012 * Math.exp(-tt * 6),
        nodes: (<><Bedroom dent={0.9} />{giant(H, { squash: -0.1 - 0.1 * Math.exp(-tt * 5), outArm: false })}<Dust p={[G_HEAD[0], 2.36, G_HEAD[2]]} t={tt} /></>) };
    }
    case "d13": case "d13s": { // entalado, plano geral (d13); o relógio na palma gigante (d13s)
      const S2 = id === "d13s", arm: Arm = [0.55, -1.5, "open", true], H = hero("nervoso", tt + 0.5, t, f, { arms: [arm, REST], look: 0.25, lid: 0.3, e: { mouth: "wavy" } });
      const hw = giantHand(arm, -1), cp = add(hw, [0.02, 0.02, 0.17]) /* 3º passe: o relógio apoiado NA palma (antes pairava acima da mão) */, cam: V3 = S2 ? add(hw, [0.15, 0.32, 0.8]) : add([0.0, 0.75, 1.55], drift(t, 0.004));
      return { set: "room", light: "room", cam, look: S2 ? add(hw, [0, 0.08, 0.05]) : [0.15, 1.45, -0.4], fov: S2 ? 36 : 70, range: S2 ? 0.3 : 2.5, bokeh: S2 ? 2.4 : 0.8, focus: dist(cam, S2 ? hw : G_HEAD),
        nodes: (<><Bedroom dent={0.9} />{giant(H)}<Despertador p={cp} s={1.6} t={t} btn={1} glow={0.8 + (S2 ? 0.2 * Math.sin(t * 6) : 0)} hand={sizeAngle(4)} r={[0, 0.3, 0]} /></>) };
    }
    case "d14": { // «E você acabou de acordar.»: de perto, a cara amassada no teto, olhos de ponto, tremendo; pico 2
      const cam = add(mix([G_HEAD[0] + 0.2, 1.45, G_HEAD[2] + 1.6], [G_HEAD[0] + 0.2, 1.45, G_HEAD[2] + 1.45], eio(x)), drift(t, 0.003)), H = hero("nervoso", tt, t, f, { fx: true, e: { pupil: 0.35 } });
      return { set: "room", light: "room", cam, look: add(G_HEAD, [0, 0.22, 0]), fov: 44, range: 0.6, bokeh: 1.2, focus: dist(cam, G_HEAD), imp: { k: "tremor", at: G_HEAD }, nodes: (<><Bedroom dent={0.9} />{giant(H, { outArm: false })}</>) };
    }
    case "d15": case "d17": { // de fora: a cara gigante enche a janela (d15: cansaço fingido, esperançoso; d17: sagaz, conta 1 segundo)
      const D17 = id === "d17", cam = add([ROOM.w / 2 + 2.1, 1.5, WIN[2] + 0.8], drift(t, 0.004)), wp: V3 = [ROOM.w / 2 - 0.36, WIN[1] + 0.08, WIN[2]];
      const H = hero(D17 ? "sagaz" : "cansaco", tt, t, f, { e: D17 ? undefined : { gloom: false, bags: false }, lid: D17 ? undefined : 0.55, fx: D17, arms: [[0.12, 0.05, "open"], [0.12, 0.05, "open"]] });
      return { set: "ext", light: "day", cam, look: [ROOM.w / 2, WIN[1] + 0.05, WIN[2]], fov: 40, range: 1.0, bokeh: 1.6, focus: dist(cam, wp), nodes: (<><Bedroom exterior />
        <pointLight position={[ROOM.w / 2 + 1.0, WIN[1] + 0.1, WIN[2] + 0.5]} intensity={2.2} distance={2.5} color="#ffffff" />
        <Heroi st={ST} e={H.e} an={{ ...H.an, jolt: -0.1 }} pos={wp} k={GK} ry={Math.PI / 2} q={1100} /></>) };
    }
    case "d18": { // «Às 10 da noite, você dorme»: entalado, ele dorme ali mesmo (lua, Z)
      const cam = add([0.15, 1.3, 3.5], drift(t, 0.003)), H = hero("cansaco", 3, t, f, { e: SLEEP, arms: [[0.5, -0.6, "open"], REST], lid: 1 });
      return { set: "room", light: "night", cam, look: [0.1, 1.2, -0.3], fov: 54, range: 2.5, bokeh: 0.9, focus: dist(cam, G_HEAD), nodes: (<><Bedroom night={1} dent={0.9} />
        {giant(H, { asleep: true })}<ZZZ p={add(G_HEAD, [0.5, 0.0, 0.4])} t={t} s={1.6} />
        <pointLight position={add(G_HEAD, [-0.6, 0.1, -0.9])} intensity={4} distance={3} color="#ffc887" /><pointLight position={add(G_HEAD, [0.2, -0.2, 1.4])} intensity={0.8} distance={3} color="#fff0d8" />
        <Despertador p={[NIGHTSTAND[0] - 0.05, 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} glow={1} hand={sizeAngle(4)} r={[0, -0.5, 0]} /></>) };
    }
    case "d18b": { // «e volta para 1 metro e 38.»: dormindo, encolhe numa luz verde e cai deitado na cama
      const g = 1 - eio(sm(0.1, 0.9, tt / 1.8)), k = 0.56 + (GK - 0.56) * g, hp = mix([-0.55, 0.78, -1.35], add(G_HEAD, [0, -0.12, 0]), g);
      const cam = add([0.5, 1.3, 1.6], drift(t, 0.004)), H = hero("cansaco", 3, t, f, { e: SLEEP, arms: [REST, REST], tilt: 0.25 + (SLEEP_TILT - 0.25) * (1 - g) });
      return { set: "room", light: "night", cam, look: mix([-0.4, 1.0, -1.1], [0.1, 1.4, -0.3], g), fov: 46, range: 1.4, bokeh: 1.2, focus: dist(cam, hp), nodes: (<><Bedroom night={1} dent={0.9} />
        <Heroi st={ST} e={H.e} an={{ ...H.an, lean: G_LEAN * g, headOnly: g < 0.06 }} pos={hp} k={k} ry={0.3} q={1200} />
        {g > 0.02 && g < 0.98 ? <Glow p={add(hp, [0, 0, 0.3])} s={1.2 * k} c="#5dff8a" o={0.5} rot={[0, 0.4, 0]} /> : null}{g < 0.06 ? <BedLump t={t} /> : null}
        <Despertador p={[NIGHTSTAND[0] - 0.05, 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} glow={1} hand={sizeAngle(4)} r={[0, -0.5, 0]} /></>) };
    }
    case "d19": { // «No teto,»: na cama, ele dorme sorrindo, abraçado ao travesseiro
      const hp: V3 = [-0.55, 0.78, -1.35], H = hero("cansaco", 3, t, f, { e: { ...SLEEP, mouth: "smirk" }, arms: [[0.6, -2.0, "open", true], [0.6, -2.0, "open", true]], tilt: SLEEP_TILT });
      const cam: V3 = add([0.45, 1.1, -0.45], drift(t, 0.003));
      return { set: "room", light: "night", cam, look: add(hp, [0.1, 0.0, 0]), fov: 42, range: 0.8, bokeh: 1.6, focus: dist(cam, hp), nodes: (<><Bedroom night={1} dent={1} />
        <Heroi st={ST} e={H.e} an={{ ...H.an, headOnly: true }} pos={hp} k={0.56} ry={0.78} q={1200} /><BedLump t={t} /><ZZZ p={add(hp, [0.25, 0.45, 0])} t={t} /></>) };
    }
    case "a1x": // (antigo a1, guardado: o herói sagaz no meio dos fios)
      return hairShot(t, tt, f, { e: "sagaz", arms: [REST, [0.05, -3.0, "fist", true]], cam: add(mix([0.35, 1.0, 2.5], [0.3, 0.98, 2.2], eio(x)), drift(t, 0.01)), look: [0, 0.98, 0], fx: true, hang: false, pull: [0, 0] });
    case "a3": { // dois capitães escolhem; todo mundo vai para um lado, o Teo fica encostado no muro
      const cam: V3 = add([-0.6, 1.8, 3.2], drift(t, 0.02)), cap: V3[] = [[-2.5, headY(KID_K), -2], [2.5, headY(KID_K), -2]];
      return D(cam, [0, 1.0, -4], 38, (<><Patio />
        {cap.map((p, k) => <C key={k} look={STUDENTS[k ? 0 : 4]} standing pose={{ armP: [k ? "down" : "point", k ? "point" : "down"], mouth: "smile", look: k ? -0.5 : 0.5 }} pos={p} k={KID_K} cam={cam} q={500} />)}
        {Array.from({ length: 6 }, (_, k) => { const go = sm(0.1 + k * 0.12, 0.4 + k * 0.12, x), side = k % 2 ? 1 : -1;
          return <C key={`k${k}`} look={STUDENTS[(k + 1) % 7]} standing pose={{ ...(go > 0.05 && go < 0.95 ? run(t, 11, k) : { arms: "down" }), mouth: go > 0.5 ? "smile" : "flat", look: side * 0.4 }}
            pos={[(-1.2 + k * 0.5) * (1 - go) + side * (3.2 + (k % 3) * 0.5) * go, headY(KID_K) + (go > 0.05 && go < 0.95 ? hop(t, 11, 0.04, k) : 0), -5.5 * (1 - go) + (-2.6 - (k % 3) * 0.6) * go]} k={KID_K} cam={cam} q={420} />; })}
        <C look={TEO} standing pose={{ armP: ["hold", "hold"], look: 0.2 + 0.3 * Math.sin(t * 2), lids: 0, mouth: "smile", browL: 16, browR: 16, lookY: 0.1 }} pos={[0.6, headY(TEO_K), -6.2]} k={TEO_K} cam={cam} q={600} /></>), { focus: dist(cam, [0, 1, -4]), range: 4 });
    }
    case "a5": { // seis anos sem gol: o chute sobe e passa muito por cima; o goleiro boceja
      const cam: V3 = [3.2, 1.3, 5.6], k0 = sm(0.08, 0.2, x), bt = cl((x - 0.18) / 0.7);
      const bp: V3 = [5.0 + 6 * bt, 0.11 + 7 * bt - 5 * bt * bt, -0.2 - 2.5 * bt];
      return D(cam, [7.2, 1.2, 0], 40, (<><Patio />
        <C look={TEO} standing pose={{ stride: 0.6 * k0 - 0.3, armA: [0.9 * k0, 0.2], mouth: bt > 0.3 ? "o" : "grit", eyes: bt > 0.4 ? "wide" : undefined, look: bt > 0.4 ? 0.5 : 0.7, lookY: bt > 0.3 ? 0.6 : 0, tilt: -0.08 * k0 }} pos={[4.6, headY(TEO_K), -0.1]} k={TEO_K} cam={cam} q={700} />
        <C look={STUDENTS[5]} standing pose={{ armP: ["cross", "cross"], mouth: "flat", lids: 0.35, tilt: 0.05 * Math.sin(t) }} pos={[GOAL_X - 0.4, headY(KID_K), 0.2]} k={KID_K} cam={cam} q={500} />
        <Ball p={bp} spin={t * 9} /></>), { focus: dist(cam, [7, 1, 0]), range: 4 });
    }
    case "a7": // puxa o da esquerda
      return hairShot(t, tt, f, { e: "determinado", arms: [[1.0, 0.6, "fist"], [1.5, 1.1, "fist"]], from: REINS_UP, ex: { fireEyes: false, mouth: "grit", fx: undefined }, cam: [0.6, 1.1, 2.4], look: [0, 1.0, 0], lean: 0.18 * pullT(tt), pull: [pullT(tt), 0], dir: 1 });
    case "a8": case "a10": case "a12": { // no campo: o Teo, conduzido, vai à esquerda / dribla o goleiro / chuta
      const L = id === "a8", R = id === "a10", K = id === "a12";
      const tx = L ? 0.5 + 2.4 * x : R ? 3.2 + 2.4 * x : 6.0 + 0.4 * sm(0, 0.4, x), tz = L ? 1.2 - 1.6 * x : R ? -0.4 + 1.2 * Math.sin(x * Math.PI) : 0.2;
      const teo: V3 = [tx, headY(TEO_K) + hop(t, 11, 0.05), tz], cam: V3 = L ? [tx - 1.6, 1.5, 5.2] : R ? [tx - 0.5, 1.3, 4.6] : [4.7, 0.8, 2.5];
      const kick = K ? sm(0.35, 0.55, x) : 0, ballp: V3 = K ? [tx + 0.5 + 3.4 * sm(0.5, 1, x), 0.11 + 0.5 * sm(0.5, 1, x), tz - 0.1] : [tx + 0.45, 0.11 + hop(t, 11, 0.04), tz + 0.1];
      const gk = R ? sm(0.35, 0.7, x) : 0;
      return D(cam, K ? [tx + 0.4, 1.0, tz] : add(teo, [0.4, -0.5, 0]), K ? 46 : 38, (<><Patio />
        <C look={TEO} standing pose={{ ...(K ? { stride: -0.4 + 1.1 * kick, armA: [0.4 + 0.6 * kick, 0.8 - 0.4 * kick], tilt: -0.1 * kick } : run(t, 11)), mouth: K ? "grit" : R && x > 0.5 ? "grin" : "o", eyes: K ? undefined : R && x > 0.5 ? "happy" : "wide", look: L ? -0.4 : 0.5, browL: K ? -18 : 16, browR: K ? -18 : 16 }} pos={teo} k={TEO_K} cam={cam} q={900} />
        {R || K ? <C look={STUDENTS[5]} standing pose={{ arms: "down", armA: [0.4 + 1.6 * gk, 0.4 + 1.6 * gk], eyes: gk > 0.3 ? "shock" : undefined, mouth: gk > 0.3 ? "shout" : "flat", tilt: R ? 1.2 * gk * (gk > 0.6 ? 1 : 0.6) : 0, look: -0.5 }}
          pos={[R ? 6.4 : GOAL_X - 0.4, diveY(KID_K, R ? 1.2 * gk * (gk > 0.6 ? 1 : 0.6) : 0), R ? 0.6 - 0.5 * gk : 0.2]} k={KID_K} cam={cam} q={500} /> : null}
        <Ball p={ballp} spin={t * 10} />
        {L ? <Crowd t={t} cam={cam} cheer={0.2} /> : null}</>), { focus: dist(cam, teo), range: 2.2, bokeh: 1.8 });
    }
    case "a9": // puxa o da direita
      return hairShot(t, tt, f, { e: "sagaz", arms: [[1.5, 1.1, "fist"], [1.0, 0.6, "fist"]], from: [[1.0, 0.6, "fist"], [1.5, 1.1, "fist"]], cam: [-0.6, 1.1, 2.4], look: [0, 1.0, 0], lean: -0.18 * pullT(tt), pull: [0, pullT(tt)], dir: -1 });
    case "a11": // puxa os dois: o herói dá um tranco para trás
      return hairShot(t, tt, f, { e: "determinado", arms: [[1.0, 0.5, "fist"], [1.0, 0.5, "fist"]], from: [[1.5, 1.1, "fist"], [1.0, 0.6, "fist"]], cam: add([0.0, 0.9, 2.1], [0, 0, -0.25 * eout(tt / 0.3)]), look: [0, 1.05, 0], fov: 44, pull: [pullT(tt, 0.18), pullT(tt, 0.18)], dir: -1 });
    case "a13": case "a14": case "a14b": { // gol (e mais dois): a bola estufa a rede; a câmera treme no impacto
      const n = id === "a13" ? 0 : id === "a14" ? 1 : 2, bz = [0.4, -0.9, 1.0][n], by = [0.6, 1.1, 0.35][n];
      const bt = cl(tt / 0.22), bulge = sm(0.15, 0.3, tt) * (1 + 0.3 * ring(tt - 0.3, 20, 6)) * (1 - sm(0.45, 1.0, tt) * 0.5);
      const cam: V3 = add([[6.2, 1.15, 2.5], [6.3, 1.2, 2.4], [6.2, 1.1, 2.6]][n] as V3, [0.02 * ring(tt - 0.22, 40, 7), 0.015 * ring(tt - 0.22, 33, 7), 0]);
      return D(cam, [GOAL_X, 0.8, bz * 0.3], [36, 37, 36][n], (<><Patio /><Goal bulge={bulge} bz={bz} by={by} shake={ring(tt - 0.22, 30, 6)} />
        <Ball p={[GOAL_X - 3 + 3.6 * bt, by * bt + 0.11 * (1 - bt), bz * bt]} spin={t * 14} s={1.7} />
        <C look={STUDENTS[5]} standing pose={{ armA: n === 2 ? [0.5, 0.5] : [1.6, 1.6], eyes: "shock", mouth: n === 2 ? "wobble" : "shout", lines: n === 2 ? 0.6 : 0, linesSeed: f % 2, tilt: [0.9, -0.9, 1.25][n] * sm(0, 0.3, tt) }} pos={[GOAL_X - 0.95, diveY(KID_K, Math.abs([0.9, -0.9, 1.25][n]) * sm(0, 0.3, tt)), -bz * 0.6]} k={KID_K} cam={cam} q={500} /></>),
        { focus: dist(cam, [GOAL_X, 0.8, bz]), range: 2, bokeh: 1.8 });
    }
    case "a15": { // o Teo corre para a torcida de braços abertos (câmera vai junto: motivo, a corrida)
      const teo: V3 = [1.5 - 1.0 * x, headY(TEO_K) + hop(t, 11, 0.07), -1.0 - 3.2 * x], cam: V3 = [teo[0] - 0.5, 1.6, teo[2] + 4.8];
      return D(cam, add(teo, [0, -0.3, -1]), 40, (<><Patio /><Crowd t={t} cam={cam} cheer={1} />
        <C look={TEO} standing pose={{ stride: 0.55 * Math.sin(t * 11), armA: [2.0, 2.0], mouth: "shout", eyes: "wide", look: 0, tilt: 0.05 * Math.sin(t * 11) }} pos={teo} k={TEO_K} cam={cam} q={900} /></>), { focus: dist(cam, teo), range: 2.5, bokeh: 1.6 });
    }
    case "a16": { // «Dia inspirado.» — o pico: o Teo de perto, todo prosa, brilho; fundo de impacto (B)
      const teo: V3 = [0, headY(TEO_K), 0], cam = add(mix([0.15, headY(TEO_K) - 0.05, 1.3], [0.12, headY(TEO_K) - 0.04, 1.15], eio(x)), drift(t, 0.004));
      return D(cam, add(teo, [0, -0.05, 0]), 34, (<><Patio />
        <C look={TEO} standing pose={{ armP: ["chest", x > 0.45 ? "cheer" : "down"], mouth: talk(t, tt < 1.0, "smirk"), lids: 0.45, browL: 8, browR: -6, look: 0.15, tilt: -0.06 + 0.02 * Math.sin(t * 3), glint: 0, jolt: 0.12 * ring(tt, 20, 6) }} pos={teo} k={TEO_K} cam={cam} q={1400} />
        <group position={add(teo, [0.42, 0.28, 0.1])} scale={0.25 * cl(snap(tt - 0.1)) * (1 + 0.15 * Math.sin(t * 13))} rotation={[0, 0, t * 2]}><Part t={sparkTex(ST, 600)} w={0.4} h={0.4} o={13} /></group></>),
        { focus: dist(cam, teo), range: 0.6, bokeh: 1.2, imp: { k: "brilho", at: teo } });
    }
    case "a17": { // ele tira o boné para comemorar; a torcida pula
      const teo: V3 = [-0.5, headY(TEO_K) + hop(t, 8, 0.06), -4.6], cam: V3 = add([0.6, 1.4, -1.2], drift(t, 0.02)), up = sm(0.08, 0.3, x);
      return D(cam, add(teo, [0, 0.2, 0]), 40, (<><Patio /><Crowd t={t} cam={cam} cheer={1} z={-7.2} />
        <C look={TEO} standing pose={{ arms: "down", armA: [0.6, 0.4 + 2.3 * up], mouth: up > 0.5 ? "grin" : "shout", eyes: up > 0.5 ? "happy" : "wide", noCap: up > 0.5, look: 0.2 }} pos={teo} k={TEO_K} cam={cam} q={900} />
        {up > 0.5 ? <group position={add(teo, [0.46 + 0.04 * Math.sin(t * 12), 0.08, 0.06])} rotation={[0, 0, 0.4 * Math.sin(t * 12)]}>
          <mesh material={new THREE.MeshToonMaterial({ color: "#e0473d" })} scale={[0.17, 0.11, 0.17]}><sphereGeometry args={[1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          <mesh material={new THREE.MeshToonMaterial({ color: "#a8281e" })} position={[0.16, 0, 0]} rotation={[0, 0, 0]} scale={[0.14, 0.012, 0.11]}><cylinderGeometry args={[1, 1, 1, 18]} /></mesh></group> : null}</>),
        { focus: dist(cam, teo), range: 2.5, bokeh: 1.6 });
    }
    // ======================= CENA 2 · o apelido e a foto da turma =======================
    case "b1": case "b3": { // a fila por altura no muro: do menor (o herói, ponta da esquerda) ao maior (o Teo, ponta da direita)
      const B1 = id === "b1", cam: V3 = B1 ? mix([-4.6, 1.2, -5.6], [-3.6, 1.2, -5.6], eio(x)) : mix([3.0, 1.6, -5.4], [3.5, 1.6, -5.4], eio(x));
      const lineup: React.ReactNode[] = [];
      for (let k = 0; k < 6; k++) lineup.push(<C key={k} look={STUDENTS[(k + 2) % 7]} standing pose={{ armP: ([["cross", "cross"], ["hips", "hips"], ["down", "scratch"], ["hold", "hold"], ["down", "down"], ["chest", "down"]] as Pose["armP"][])[k], look: (B1 ? -0.3 : 0.3), lids: blinkP(t, k), mouth: k % 3 === 0 ? "smirk" : k % 2 ? "smile" : "flat", tilt: 0.02 * Math.sin(t * 2 + k) }}
        pos={[-3.2 + k * 1.0, headY(0.46 + k * 0.004), -8.4]} k={0.46 + k * 0.004} cam={cam} q={420} />);
      const H = hero(B1 ? "vergonha" : "raiva", tt, t, f, { look: 0.25 });
      return D(cam, B1 ? [-4.1, 1.0, -8.4] : [3.5, 1.4, -8.4], 40, (<><Patio />{lineup}
        <Heroi st={ST} e={H.e} an={H.an} pos={[-4.3, 0.99, -8.35]} k={0.56} q={900} full />
        <C look={TEO} standing pose={{ armP: ["hips", "hips"], look: -0.3, lookY: B1 ? 0 : 0.35, mouth: "smirk", lids: 0.4 }} pos={[3.6, headY(TEO_K), -8.4]} k={TEO_K} cam={cam} q={800} /></>), { focus: 3, range: 1.6, bokeh: 2 });
    }
    case "b2": { // «1 metro e 38»: a régua pintada no muro e o topete batendo no risco (só números)
      const cam: V3 = add([-4.1, 1.1, -6.45], drift(t, 0.004)), H = hero("raiva", tt, t, f, { look: 0.2, arms: CROSSED, e: { mouth: "tiny", lid: 0.2 } });
      return D(cam, [-4.25, 1.1, -8.6], 40, (<><Patio /><HeightChart p={[-4.3, 0, -8.78]} />
        <Heroi st={ST} e={H.e} an={H.an} pos={[-4.3, 0.99, -8.42]} k={0.56} q={1200} full /></>), { focus: 1.45, range: 0.6, bokeh: 2.2 });
    }
    case "b4": { // e bate a cabeça em tudo: passa pelo portão baixo do muro e bate (estrelinhas)
      const cam: V3 = [-6.3, 0.95, -4.4], hit = sm(0.25, 0.35, x), teo: V3 = [-7.9, headY(TEO_K) - 0.06 * hit + hop(t, 9, 0.03 * (1 - hit)), -8.7 + 0.8 * sm(0, 0.3, x) - 0.08 * hit];
      return D(cam, [-7.9, 1.5, -7.9], 40, (<><Patio /><Gate p={[-7.9, 0, -7.6]} shake={ring(x * 2.6 - 0.7, 30, 6)} />
        <C look={TEO} standing pose={{ ...(hit < 0.5 ? run(t, 9) : { armP: ["head", "head"] as Pose["armP"] }), eyes: hit > 0.5 ? "shock" : undefined, mouth: hit > 0.5 ? "shout" : "smile", lines: hit > 0.5 ? 1 - sm(0.5, 0.9, x) * 0.5 : 0, linesSeed: f % 2, look: 0.4, tilt: -0.15 * hit }} pos={teo} k={TEO_K} cam={cam} q={900} />
        {hit > 0.5 ? [0, 1, 2].map((k) => <group key={k} position={add(teo, [Math.cos(t * 5 + k * 2.1) * 0.35, 0.42, Math.sin(t * 5 + k * 2.1) * 0.2])} scale={0.18} rotation={[0, 0, t * 3]}><Part t={sparkTex(ST, 400)} w={0.4} h={0.4} o={13} /></group>) : null}</>),
        { focus: dist(cam, teo), range: 1.5, bokeh: 1.6 });
    }
    case "b5s": { // a foto da turma: duas fileiras; atrás do Teo, o herói sobe numa pilha de livros
      const cam: V3 = mix([-2.7, 1.25, -7.45], [-2.5, 1.4, -7.4], eio(x)), climb = sm(0.1, 0.8, x); // do alto: o herói subindo atrás do Teo
      const kids: React.ReactNode[] = [];
      for (let k = 0; k < 7; k++) { if (k === 3) continue; kids.push(<C key={k} look={STUDENTS[k]} standing pose={{ arms: "down", mouth: "smile", lids: blinkP(t, k), look: 0.1 * Math.sin(k) }} pos={[-1.5 + k * 0.6, headY(KID_K) + (k % 2) * 0.05, -6.6]} k={KID_K} cam={cam} q={420} />); }
      const up = sm(0.3, 0.62, x), hp: V3 = [-0.02 - 0.5 * (1 - up), 0.99 + 0.62 * up + 0.22 * Math.sin(Math.PI * up), -7.55], H = hero("determinado", tt, t, f, { arms: up > 0.02 && up < 0.98 ? [[2.3, 0.5, "open"], [2.3, 0.5, "open"]] : [[1.6, 0.6, "fist"], [0.4, -0.5, "open"]], look: 0.2 }); void climb;
      return D(cam, [0.0, 1.1, -7.4], 40, (<><Patio />{kids}<Books p={[-0.02, 0, -7.55]} n={6} />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={Math.atan2(cam[0] - hp[0], cam[2] - hp[2])} q={900} full />
        <C look={TEO} standing pose={{ arms: "down", mouth: "smile", look: -0.1, lids: blinkP(t, 5) }} pos={[0.3, headY(TEO_K), -6.95]} k={TEO_K} cam={cam} q={700} /></>), { focus: dist(cam, [0.3, 1.5, -7]), range: 2.5 });
    }
    case "b6s": { // a foto: só aparece o topete atrás do boné do Teo (moldura branca de foto e flash)
      const cam: V3 = [0.3, 1.45, -2.3], flash = 1 - sm(0, 0.25, tt);
      const kids: React.ReactNode[] = [];
      for (let k = 0; k < 7; k++) { if (k === 3) continue; kids.push(<C key={k} look={STUDENTS[k]} standing pose={{ arms: "down", mouth: "smile", look: 0.1 * Math.sin(k), lids: 0 }} pos={[-1.5 + k * 0.6, headY(KID_K) + (k % 2) * 0.05, -6.6]} k={KID_K} cam={cam} q={420} />); }
      const H = hero("vergonha", 3, 3, 0, {});
      return D(cam, [0.3, 1.45, -7], 34, (<><Patio />{kids}<Books p={[0.32, 0, -7.55]} n={6} />
        <Heroi st={ST} e={H.e} an={H.an} pos={[0.33, 1.93, -7.55]} k={0.56} q={900} full />
        <C look={TEO} standing pose={{ arms: "down", mouth: "smile", look: 0, lids: 0 }} pos={[0.3, headY(TEO_K) + 0.02, -6.95]} k={TEO_K} cam={cam} q={800} /></>),
        { focus: dist(cam, [0.3, 1.5, -7]), range: 3, bokeh: 0.6, overlay: { photo: true, flash } } as any);
    }
    case "b7": { // agora: o Teo, comemorando, bate o boné na trave — o gol inteiro treme; pico 1 (impacto)
      const hitT = 0.5, hit = tt > hitT, back = hit ? 0.45 * eout((tt - hitT) / 0.35) : 0;
      const teo: V3 = [GOAL_X + 0.06 - back - (hit ? 0 : 2.4 * (1 - tt / hitT)), headY(TEO_K) + (hit ? -0.08 * Math.exp(-(tt - hitT) * 4) : hop(t, 11, 0.05)), 0.3];
      const cam: V3 = add([GOAL_X - 1.6, 1.4, 2.9], [0.03 * ring(tt - hitT, 40, 7), 0.025 * ring(tt - hitT, 33, 7), 0]);
      const wob = hit ? 0.25 * Math.sin((tt - hitT) * 9) * Math.exp(-(tt - hitT) * 1.2) : 0;
      return D(cam, [GOAL_X - 0.5, 1.4, 0.3], 40, (<><Patio /><Goal shake={ring(tt - hitT, 30, 4)} /><Crowd t={t} cam={cam} cheer={hit ? 0 : 1} x0={2} n={6} />
        <C look={TEO} standing pose={{ ...(hit ? { armP: ["head", "head"] as Pose["armP"] } : { stride: 0.55 * Math.sin(t * 11), armA: [2.0, 2.0] as [number, number] }), eyes: hit ? "shock" : "wide", mouth: hit ? "shout" : "smile", lines: hit ? 1 - sm(0.3, 1.0, tt - hitT) : 0, linesSeed: f % 2, tilt: hit ? wob : 0.05 * Math.sin(t * 11), look: 0.3 }} pos={teo} k={TEO_K} cam={cam} q={1000} />
        {hit ? [0, 1, 2].map((k) => <group key={k} position={add(teo, [Math.cos(t * 6 + k * 2.1) * 0.3, 0.45, Math.sin(t * 6 + k * 2.1) * 0.18])} scale={0.17} rotation={[0, 0, t * 4]}><Part t={sparkTex(ST, 400)} w={0.4} h={0.4} o={13} /></group>) : null}</>),
        { focus: dist(cam, teo), range: 1.4, bokeh: 1.6, imp: hit && tt - hitT < 0.6 ? { k: "susto", at: add(teo, [0.6, 0, -0.3]) } : undefined, ca: hit ? 0.012 * Math.exp(-(tt - hitT) * 6) : 0 });
    }
    case "b8s": { // o professor Gil no banco, de olho no relógio de bolso; nem levanta os olhos
      const gil: V3 = GIL_SIT, cam: V3 = add([5.4, 1.55, -4.0], drift(t, 0.006));
      return D(cam, add(gil, [0, -0.4, 0]), 36, (<><Patio />
        <C look={TEACHER} standing pose={{ arms: "down", armA: [0.12, -0.55], lookY: -0.8, lids: 0.6, mouth: "flat", look: 0.2, glint: (tt % 2.5) < 0.3 ? (tt % 2.5) / 0.3 : 0 }} pos={gil} k={GIL_K} cam={cam} q={900} />
        <PocketWatch p={add(gil, [-0.12, -0.62, 0.25])} r={[1.2, 0, 0]} s={1.3} open={1} />
        <C look={TEO} standing pose={{ arms: "down", armA: [0.3, 0.3], eyes: "shock", mouth: "o", lines: 0.6, linesSeed: f % 2 }} pos={[3.4, headY(TEO_K), -5.4]} k={TEO_K} cam={cam} q={500} /></>), { focus: dist(cam, gil), range: 1.2, bokeh: 2.4 });
    }
    case "b9": { // «Abaixa, Teo.» — o Gil de perto, seco; a lente brilha
      const gil: V3 = GIL_SIT, cam = add(mix([6.05, GIL_SIT[1] - 0.05, -5.45], [6.06, GIL_SIT[1] - 0.05, -5.32], eio(x)), drift(t, 0.003));
      return D(cam, add(gil, [0, -0.05, 0]), 34, (<><Patio />
        <C look={TEACHER} standing pose={{ armP: [undefined, "pointDown"], lookY: -0.7, lids: 0.55, mouth: talk(t, tt > 0.05 && tt < 1.0), look: 0.15, browL: -10, browR: -10, glint: tt > 0.8 && tt < 1.1 ? (tt - 0.8) / 0.3 : 0 }} pos={gil} k={GIL_K} cam={cam} q={1400} /></>), { focus: dist(cam, gil), range: 0.5, bokeh: 2 });
    }
    case "b10": // de 2 cm: depois da pancada, o herói despenca do alto pelos fios
      return hairShot(t, tt, f, { e: "susto", arms: [[1.1, 1.9, "open"], [1.1, 1.9, "open"]], cam: add([0.2, 1.6, 3.2], drift(t, 0.01)), look: [0, 1.3 + 1.6 * (1 - eio(x * 1.4)), 0], fall: 2.4 * (1 - eio(x * 1.4)), hang: true, noRein: true, wind: 1.4 });
    // ======================= CENA 3 · a barraca da dona Nora =======================
    case "c1": { // nove moedas: em fila no tampo, uma a uma caindo no lugar
      const cam: V3 = add([NIGHTSTAND[0], 0.78, NIGHTSTAND[2] + 0.42], drift(t, 0.003)), at: V3 = [NIGHTSTAND[0], 0.51, NIGHTSTAND[2] + 0.05];
      return { set: "room", light: "room", cam, look: at, fov: 36, range: 0.25, bokeh: 3, focus: dist(cam, at), nodes: (<><Bedroom />
        {Array.from({ length: 9 }, (_, k) => { const d = sm(k * 0.08, k * 0.08 + 0.12, x); return d > 0.01 ? <Coin key={k} p={[NIGHTSTAND[0] - 0.17 + k * 0.042, 0.505 + 0.08 * (1 - d), NIGHTSTAND[2] + 0.05]} r={[0, k, 0]} s={0.95} /> : null; })}</>) };
    }
    case "c2": { // a Lia, 7 anos, orgulhosa com as moedas na mão (a fitinha amarela balança)
      const lia: V3 = [0.4, headY(LIA_K), -0.4], cam = add(mix([0.32, headY(LIA_K) - 0.08, 0.82], [0.33, headY(LIA_K) - 0.08, 0.74], eio(x)), drift(t, 0.003));
      return { set: "room", light: "room", cam, look: add(lia, [0, -0.03, 0]), fov: 34, range: 0.4, bokeh: 2.4, focus: dist(cam, lia), nodes: (<><Bedroom />
        <C look={LIA} standing pose={{ armP: ["hold", "hold"], eyes: "happy", mouth: "grin", lids: 0, browL: 10, browR: 10, look: 0.05, tilt: -0.05 + 0.03 * Math.sin(t * 3), jolt: 0.1 * ring(tt, 20, 6) }} pos={lia} k={LIA_K} cam={cam} q={1300} />
        {[0, 1, 2].map((k) => <Coin key={k} p={add(hand2D(lia, LIA_K, cam, -0.04 + k * 0.04, -0.86), [0, 0, 0.08])} r={[1.3, 0, k]} s={1.2} />)}</>) };
    }
    case "c3": { // e acha que você dorme demais: o herói apagado na cama, a Lia de braços cruzados
      const cam: V3 = add([0.2, 1.25, 1.3], drift(t, 0.004)), hp: V3 = [-0.55, 0.78, -1.35], H = hero("cansaco", 3, t, f, { e: SLEEP, arms: [REST, REST], tilt: SLEEP_TILT, lid: 1 });
      return { set: "room", light: "room", cam, look: [-0.2, 0.75, -1.0], fov: 40, range: 1.2, bokeh: 2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={{ ...H.an, headOnly: true }} pos={hp} k={0.56} ry={0.2} q={1000} /><BedLump t={t} />
        <ZZZ p={add(hp, [0.25, 0.45, 0])} t={t} />
        <C look={LIA} standing pose={{ armP: ["cross", "cross"], stride: 0.12 * Math.max(0, Math.sin(t * 9)), mouth: "pout", browL: -18, browR: -18, look: -0.5, lookY: -0.3, lids: 0.3, tilt: 0.04 * Math.sin(t * 4) }} pos={[0.45, headY(LIA_K), -0.35]} k={LIA_K} cam={cam} q={900} /></>) };
    }
    case "c4": { // o mercado: a câmera chega à barraca de coisas velhas; a dona Nora atrás da mesa, a Lia e o herói chegando
      const cam = add(mix([0.8, 1.6, 6.0], [0.4, 1.35, 3.4], eio(x)), drift(t, 0.01)), H = hero("neutro", tt, t, f, { look: 0.45 * Math.sin(t * 1.6), arms: [[0.3 + 0.25 * Math.sin(t * 6), -0.4, "open"], [0.3 - 0.25 * Math.sin(t * 6), -0.4, "open"]] });
      return { set: "market", light: "day", cam, look: [0, 1.05, 0], fov: 40, range: 2.5, bokeh: 1.4, focus: dist(cam, [0, 1, 0]), nodes: (<><Market /><StallGoods t={t} />
        <C look={NORA} standing pose={{ arms: "down", lids: blinkP(t), mouth: "flat", look: 0.2, tilt: 0.02 * Math.sin(t * 1.5) }} pos={[0.2, headY(NORA_K), -0.65]} k={NORA_K} cam={cam} q={600} />
        <C look={LIA} standing pose={{ ...run(t, 9), eyes: "happy", mouth: "grin", browL: 12, browR: 12, look: -0.3 }} pos={[0.75 - 0.5 * x, headY(LIA_K) + hop(t, 9, 0.03), 1.3]} k={LIA_K} cam={cam} q={600} />
        <Heroi st={ST} e={H.e} an={H.an} pos={[1.45 - 0.55 * x, 0.99, 1.6]} k={0.56} q={700} full />
        {[[-3, 2.6, 1], [3.6, 2.2, 6], [-1.2, 4.5, 3]].map(([xx, z, n], k) => <C key={k} look={STUDENTS[n]} standing pose={{ ...run(t, 8, k), mouth: "flat", look: 0.4 }} pos={[xx + 0.5 * Math.sin(t * 0.5 + k), headY(0.55), z]} k={0.55} cam={cam} q={360} />)}</>) };
    }
    case "c5": case "c6": case "c7": case "c8": case "c9": { // os objetos da barraca, um por oração (homenagens, sem letra)
      const k = ["c5", "c6", "c7", "c8", "c9"].indexOf(id), P = ITEM[k], dir = k % 2 ? -1 : 1;
      const cam: V3 = add(add(P, [dir * (0.06 - 0.12 * eio(x)), 0.14, 0.38]), drift(t, 0.002));
      return { set: "market", light: "day", cam, look: add(P, [0, 0.07, 0]), fov: 34, range: 0.15, bokeh: 3, focus: dist(cam, add(P, [0, 0.07, 0])), nodes: (<><Market /><StallGoods t={t} focus={k} tt={tt} noClock={k === 4} /></>) };
    }
    case "c10s": { // a Lia escolhe o despertador e o ergue, feliz
      const lia: V3 = [0.25, headY(LIA_K), 0.75], cam = add([0.4, 1.0, 2.1], drift(t, 0.004)), up = sm(0.1, 0.4, x);
      return { set: "market", light: "day", cam, look: [0.2, 1.0, 0.3], fov: 36, range: 0.8, bokeh: 2, focus: dist(cam, lia), nodes: (<><Market /><StallGoods t={t} noClock />
        <C look={NORA} standing pose={{ arms: "down", lids: blinkP(t), mouth: "flat", look: 0.3, lookY: -0.3 }} pos={[0.2, headY(NORA_K), -0.65]} k={NORA_K} cam={cam} q={700} />
        <C look={LIA} standing pose={{ armA: [0.4, 0.4 + 2.2 * up], mouth: up > 0.5 ? "grin" : "smile", eyes: up > 0.5 ? "happy" : undefined, browL: 12, browR: 12, look: 0.2, lookY: 0.4 * up, jolt: 0.12 * ring(x * 2.6 - 0.4, 20, 6) }} pos={lia} k={LIA_K} cam={cam} q={1000} />
        <Despertador p={add(hand2D(lia, LIA_K, cam, 0.5 + 0.76 * Math.sin(0.4 + 2.2 * up), -0.62 - 0.76 * Math.cos(0.4 + 2.2 * up)), [0, 0.07, 0.03])} s={1.6} t={t} glow={0.4} hand={sizeAngle(0)} r={[0, -0.3, 0]} /></>) };
    }
    case "c11": { // a dona Nora conta as moedas duas vezes (cada moeda passa de um monte ao outro)
      const nora: V3 = [0.2, headY(NORA_K), -0.65], cam = add([0.5, 1.45, 0.75], drift(t, 0.003)), n = Math.floor(x * 18) % 9;
      return { set: "market", light: "day", cam, look: [0.18, 1.15, -0.4], fov: 36, range: 0.6, bokeh: 2.2, focus: dist(cam, nora), nodes: (<><Market /><StallGoods t={t} noClock />
        <C look={NORA} standing pose={{ armT: [[0.3, -0.85], [0.25 + 0.15 * Math.sin(t * 9), -0.85]], lookY: -0.7, lids: 0.35, mouth: talk(t, true), look: 0.1, glint: x > 0.45 && x < 0.6 ? (x - 0.45) / 0.15 : 0 }} pos={nora} k={NORA_K} cam={cam} q={1000} />
        {Array.from({ length: 9 }, (_, k) => <Coin key={k} p={k < n ? [0.32, 0.9 + (k) * 0.009, -0.25] : [0.05, 0.9 + (k - n) * 0.009, -0.22]} r={[0, k, 0]} s={1.2} />)}</>) };
    }
    case "c12": { // «Ele não marca as horas.» — a dona Nora de perto, seca, mostrando o despertador
      const nora: V3 = [0.2, headY(NORA_K), -0.65], cam = add(mix([0.32, headY(NORA_K) - 0.08, 0.35], [0.31, headY(NORA_K) - 0.08, 0.25], eio(x)), drift(t, 0.003));
      return { set: "market", light: "day", cam, look: add(nora, [0, -0.1, 0]), fov: 36, range: 0.5, bokeh: 2.2, focus: dist(cam, nora), nodes: (<><Market />
        <C look={NORA} standing pose={{ armT: [[0.3, -0.85], [0.3, -0.85]], lids: 0.5, mouth: talk(t, tt < 1.1), look: 0.1, browL: -8, browR: -8, glint: tt > 1.1 && tt < 1.4 ? (tt - 1.1) / 0.3 : 0 }} pos={nora} k={NORA_K} cam={cam} q={1400} />
        <Despertador p={add(hand2D(nora, NORA_K, cam, 0, -0.85), [0, 0, 0.06])} s={1.5} t={t} glow={0.3} hand={sizeAngle(0)} r={[0, -0.4, 0]} /></>) };
    }
    case "c13": { // «Melhor. Meu irmão também não.» — a Lia, sagaz; atrás, o herói de olho meio fechado; pico (impacto)
      const lia: V3 = [0.25, headY(LIA_K), 0.75], cam = add(mix([0.18, headY(LIA_K) - 0.08, 1.75], [0.18, headY(LIA_K) - 0.08, 1.62], eio(x)), drift(t, 0.003));
      return { set: "market", light: "day", cam, look: add(lia, [0, -0.02, 0]), fov: 34, range: 0.4, bokeh: 1.4, focus: dist(cam, lia), imp: { k: "brilho", at: lia }, nodes: (<><Market />
        <C look={LIA} standing pose={{ armP: ["down", "point"], lids: 0.5, mouth: talk(t, tt < 0.7, "smirk"), browL: 10, browR: -12, look: -0.15, tilt: -0.08, jolt: 0.12 * ring(tt, 20, 6) }} pos={lia} k={LIA_K} cam={cam} q={1400} />
        <group position={add(lia, [0.3, 0.2, 0.1])} scale={0.2 * cl(snap(tt - 0.2)) * (1 + 0.15 * Math.sin(t * 13))} rotation={[0, 0, t * 2]}><Part t={sparkTex(ST, 600)} w={0.4} h={0.4} o={13} /></group></>) };
    }
    case "c14s": { // debaixo da lona, na sombra: os ponteiros brilham verde (a câmera empurra devagar: o mistério)
      const at: V3 = [0.05, 1.0, 0.05], cam = add(mix([0.05, 1.08, 0.75], [0.05, 1.06, 0.4], eio(x)), drift(t, 0.002));
      return { set: "market", light: "under", cam, look: at, fov: 34, range: 0.18, bokeh: 3, focus: dist(cam, at), nodes: (<><Market /><StallGoods t={t} noClock />
        <Despertador p={[0.05, 0.9, 0.05]} s={1.4} t={t} glow={0.3 + 0.3 * sm(0.1, 0.6, x) + 0.05 * Math.sin(t * 6)} hand={sizeAngle(0) + 0.05 * Math.sin(t * 2)} /></>) };
    }

    // ======================= CENA 4 · o quarto =======================
    case "d0": { // segunda, 6h30: o sol nascendo na janela, o herói dormindo; a câmera desce devagar
      const cam = add(mix([0.5, 1.6, 0.6], [0.35, 1.2, 0.35], eio(x)), drift(t, 0.004)), hp: V3 = [-0.55, 0.78, -1.35], H = hero("cansaco", 3, t, f, { e: SLEEP, arms: [REST, REST], tilt: SLEEP_TILT, lid: 1 });
      return { set: "room", light: "dawn", cam, look: [-0.2, 0.7, -1.1], fov: 42, range: 1.4, bokeh: 1.6, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={{ ...H.an, headOnly: true }} pos={hp} k={0.56} ry={0.2} q={1000} /><BedLump t={t} /><ZZZ p={add(hp, [0.25, 0.45, 0])} t={t} />
        <Despertador p={[NIGHTSTAND[0] - 0.05, 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} glow={0.5} hand={sizeAngle(0)} r={[0, -0.5, 0]} /></>) };
    }
    case "d1": { // ele toca: o despertador tremendo no criado-mudo, sinos e martelinho
      const at: V3 = [NIGHTSTAND[0] - 0.05, 0.62, NIGHTSTAND[2] + 0.08], cam = add([NIGHTSTAND[0] + 0.12, 0.7, NIGHTSTAND[2] + 0.55], [0.004 * Math.sin(t * 60), 0.003 * Math.sin(t * 50), 0]);
      return { set: "room", light: "dawn", cam, look: at, fov: 34, range: 0.25, bokeh: 3, focus: dist(cam, at), nodes: (<><Bedroom />
        <Despertador p={[NIGHTSTAND[0] - 0.05 + 0.01 * Math.sin(t * 40), 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} ring={1} glow={0.5} hand={sizeAngle(0)} r={[0, -0.3, 0]} />
        <RingLines p={add(at, [0, 0.12, 0])} t={t} /></>) };
    }
    case "d2": { // para ele parar: o herói acorda num susto, sentado na cama, e estica a mão
      const hp: V3 = [-0.5, 1.15, -1.1], cam = add([0.25, 1.2, 0.6], drift(t, 0.004)), H = hero("susto", tt, t, f, { arms: [REST, [0.9, -0.2, "open"]], fx: true });
      return { set: "room", light: "dawn", cam, look: add(hp, [0.2, 0, 0]), fov: 36, range: 0.7, bokeh: 2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.4} q={1300} />
        <Despertador p={[NIGHTSTAND[0] - 0.05 + 0.01 * Math.sin(t * 40), 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} ring={1} glow={0.5} hand={sizeAngle(0)} r={[0, -0.5, 0]} /></>) };
    }
    case "d3": case "d4": { // a chave de trás gira (a mão do herói); «a chave do tamanho» brilha
      const D4 = id === "d4", c: V3 = [0, 1.0, 0];
      const cam = add(D4 ? mix([0.12, 1.12, -0.26], [0.08, 1.11, -0.2], eio(x)) : [-0.16, 1.1, -0.3], drift(t, 0.001));
      return { set: "room", light: "dawn", cam, look: add(c, [0, 0.1, -0.03]), fov: 32, range: 0.12, bokeh: 3, focus: dist(cam, add(c, [0, 0.1, -0.03])), nodes: (<><Bedroom front />
        <Despertador p={c} s={1.4} t={t} keyA={D4 ? 2.4 + tt * 0.4 : tt * 3.2} glow={0.5} hand={sizeAngle(0)} />
        {D4 ? <><Glow p={add(c, [0, 0.105, -0.065])} s={0.22 + 0.04 * Math.sin(t * 7)} c="#5dff8a" o={0.55} rot={[0, Math.PI, 0]} />
          {[0, 1, 2].map((k) => <group key={k} position={add(c, [Math.cos(t * 2 + k * 2.1) * 0.08, 0.11 + Math.sin(t * 3 + k) * 0.05, -0.07])} scale={0.09 * (0.6 + 0.4 * Math.sin(t * 6 + k))} rotation={[0, Math.PI, t * 2]}><Part t={sparkTex(ST, 300)} w={0.4} h={0.4} o={13} /></group>)}</>
          : <HandBall p={add(c, [0.035 * Math.cos(tt * 3.2), 0.105 + 0.035 * Math.sin(tt * 3.2), -0.09])} arm={[1, -0.35, -0.45]} />}</>) };
    }
    case "d5s": case "d6": case "d7b": { // o mostrador de tamanhos: números e bonequinhos; o ponteiro vai de 2 a 30, e para no 3
      const c: V3 = [0, 1.0, 0], hand = id === "d5s" ? sizeAngle(0) + 0.08 * Math.sin(t * 1.5) : id === "d6" ? sizeAngle(0) + (sizeAngle(6) - sizeAngle(0)) * eio((tt - 0.1) / 1.6) : sizeAngle(6) + (sizeAngle(4) - sizeAngle(6)) * snap(tt - 0.1);
      const cam = add(id === "d5s" ? mix([0.03, 1.115, 0.32], [0.02, 1.11, 0.27], eio(x)) : id === "d6" ? [0.0, 1.105, 0.24] : [0.02, 1.11, 0.22], drift(t, 0.001));
      return { set: "room", light: "dawn", cam, look: add(c, [0, 0.105, 0]), fov: 32, range: 0.1, bokeh: 2.4, focus: dist(cam, add(c, [0, 0.105, 0])), nodes: (<><Bedroom /><Despertador p={c} s={1.4} t={t} glow={0.6} hand={hand} /></>) };
    }
    case "d7": { // você para no 3 m, só para ver: o herói sentado, sagaz, girando o ponteiro
      const hp: V3 = [-0.5, 1.15, -1.1], cam = add(mix([0.0, 1.18, 0.35], [-0.02, 1.17, 0.25], eio(x)), drift(t, 0.003)), H = hero("sagaz", tt, t, f, { arms: [REST, [0.5, 1.5, "fist"]], fx: true });
      return { set: "room", light: "dawn", cam, look: add(hp, [0.1, 0, 0]), fov: 34, range: 0.5, bokeh: 2.2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.35} q={1400} />
        <Despertador p={add(hp, [0.4, -0.32, 0.16])} s={1.2} t={t} glow={0.6} hand={sizeAngle(5) - 0.3 * Math.sin(tt * 3)} r={[0, 0.3, 0]} /></>) };
    }
    case "d8": { // Clique: o botão afunda
      const c: V3 = [0, 1.0, 0], cam = add([0.17, 1.27, 0.24], [0, 0.004 * ring(tt - 0.15, 40, 8), 0]), at = add(c, [0, 0.19, -0.01]);
      return { set: "room", light: "dawn", cam, look: at, fov: 34, range: 0.08, bokeh: 3, focus: dist(cam, at), nodes: (<><Bedroom />
        <Despertador p={c} s={1.4} t={t} btn={sm(0.1, 0.18, tt)} glow={0.6 + 0.4 * sm(0.12, 0.3, tt)} hand={sizeAngle(4)} />
        <HandPress p={add(c, [0, 0.175 - 0.008 * sm(0.1, 0.18, tt) + 0.035 * sm(0.5, 0.9, tt), -0.01])} arm={[1, 0.55, 0.1]} /></>) };
    }
    case "d9s": { // e não sobe mais: nervoso, o herói aperta e o botão não volta
      const hp: V3 = [-0.5, 1.15, -1.1], cam = add(mix([-0.05, 1.15, 0.15], [-0.06, 1.15, 0.08], eio(x)), drift(t, 0.003)), arms: [Arm, Arm] = [[0.3, -2.55, "open", true], [0.3, -2.55, "open", true]], H = hero("nervoso", tt, t, f, { arms, fx: true });
      const cp = mix(handWorld(arms[0], -1, 0.56, hp, 0.45), handWorld(arms[1], 1, 0.56, hp, 0.45), 0.5); // 3º passe: o relógio nas duas mãos (antes pairava junto da bochecha)
      return { set: "room", light: "dawn", cam, look: add(hp, [0.05, -0.05, 0]), fov: 34, range: 0.4, bokeh: 2.2, focus: dist(cam, hp), nodes: (<><Bedroom />
        <Heroi st={ST} e={H.e} an={H.an} pos={hp} k={0.56} ry={0.45} q={1400} />
        <Despertador p={add(cp, [0, 0.02, 0.05])} s={1.1} t={t} btn={1} glow={1} hand={sizeAngle(4)} r={[0, 0.45, 0]} /></>) };
    }
    case "d11": { // um braço sai pela janela (a casa vista de fora)
      const cam = add([4.3, 1.45, 2.5], drift(t, 0.01)), out = eout(tt / 0.3);
      return { set: "ext", light: "day", cam, look: [ROOM.w / 2, 1.4, -0.2], fov: 40, range: 2.5, bokeh: 1.2, focus: dist(cam, [ROOM.w / 2, 1.4, -0.2]), nodes: (<><Bedroom exterior />
        <GiantArm p={[ROOM.w / 2 - 0.55 + 0.35 * out, WIN[1] - 0.15, WIN[2]]} /* 3º passe: o braço nasce DENTRO do vão da janela */ r={[0, 0, -Math.PI / 2 + 0.4 * Math.sin(t * 5) * out]} s={1.25} wave={0.4 * Math.sin(t * 9)} />
        <C look={STUDENTS[2]} standing pose={{ armP: out > 0.5 ? ["head", "point"] : ["down", "down"], eyes: out > 0.5 ? "shock" : undefined, mouth: out > 0.5 ? "shout" : "flat", browL: 14, browR: 14, look: -0.6, lines: out > 0.5 ? 0.7 : 0, linesSeed: f % 2 }} pos={[2.5, headY(KID_K), 1.75]} k={KID_K} cam={cam} q={600} /></>) };
    }
    case "d12": { // e um pé vai parar no corredor
      // 3º passe: de perfil e baixo, do corredor; o batente da porta à direita, a perna da calça vem do quarto e o tênis
      // (sola, cadarço, bico) desliza para o corredor e bate no chão
      const out = eout(tt / 0.35), fx = -ROOM.w / 2 + 0.15 - 1.0 * out, land = Math.max(0, 0.06 * (1 - out)) - 0.012 * Math.max(0, ring(tt - 0.35, 30, 8));
      const cam = add([-ROOM.w / 2 - 1.75, 0.85, DOOR[2] + 1.25], drift(t, 0.002)), at: V3 = [-ROOM.w / 2 - 0.55, 0.3, DOOR[2] - 0.05];
      return { set: "room", light: "room", cam, look: at, fov: 44, range: 1.2, bokeh: 1.4, focus: dist(cam, [fx, 0.25, DOOR[2]]), nodes: (<><Bedroom />
        <Limb a={[-ROOM.w / 2 + 1.1, 0.62, DOOR[2] + 0.02]} b={[fx + 0.3, 0.55 + land, DOOR[2]]} r={0.17} c={ST.legs} />
        <GiantFoot p={[fx, land, DOOR[2]]} r={[0, -Math.PI / 2, 0]} s={1.0} shin={false} pant={ST.legs} />
        <pointLight position={[-ROOM.w / 2 - 0.4, 1.2, DOOR[2] + 1.2]} intensity={1.2} distance={3} color="#fff4e0" /></>) };
    }
    case "d15s": case "d17s": { // o Teo do lado de fora lê o livro chato pela janela; em 1 segundo, ele dorme em pé
      const D17 = id === "d17s", cam = add(D17 ? [6.0, 1.6, 1.4] : mix([6.4, 1.65, 1.9], [6.0, 1.62, 1.6], eio(x)), drift(t, 0.006)), teo: V3 = [ROOM.w / 2 + 1.1, headY(TEO_K), 0.85];
      const sl = D17 ? sm(0.0, 0.25, tt) : 0, H = hero(D17 ? "sagaz" : "nervoso", D17 ? tt : tt + 1, t, f, D17 ? { look: -0.3, fx: true, arms: [[0.12, 0.05, "open"], [0.12, 0.05, "open"]] } : { lid: 0, look: -0.3, arms: [[0.12, 0.05, "open"], [0.12, 0.05, "open"]] });
      return { set: "ext", light: "day", cam, look: [ROOM.w / 2 + 0.6, 1.45, -0.05], fov: 40, range: 3.2, bokeh: 1.0, focus: dist(cam, teo), nodes: (<><Bedroom exterior />
        <pointLight position={[ROOM.w / 2 + 1.0, WIN[1] + 0.1, WIN[2] + 0.5]} intensity={2.2} distance={2.5} color="#ffffff" />
        <C look={TEO} standing pose={{ armT: [[0.42, -1.02 - 0.22 * sl], [0.42, -1.02 - 0.22 * sl]], lookY: -0.4 - 0.3 * sl, lids: D17 ? 1 : 0.15, mouth: D17 ? "o" : (t * 5) % 1 < 0.5 ? "o" : "flat", tilt: 0.25 * sl + 0.05 * sl * Math.sin(t * 2), zzz: D17 ? 0.5 + 0.5 * Math.sin(t * 2.5) : 0, look: -0.4 }} pos={add(teo, [0, -0.06 * sl, 0])} k={TEO_K} cam={cam} q={900} />
        <BoringBook p={add(hand2D(add(teo, [0, -0.06 * sl, 0]), TEO_K, cam, 0, -1.02 - 0.22 * sl), [0, 0, 0.04])} r={[0.2 + 0.8 * sl, 1.28 + Math.PI, 0]} s={0.9} open={1 - 0.3 * sl} /> {/* 3º passe: o livro NAS mãos do Teo (antes flutuava) */}
        <Heroi st={ST} e={H.e} an={{ ...H.an, jolt: -0.1 }} pos={[ROOM.w / 2 - 0.36, WIN[1] + 0.08, WIN[2]]} k={GK} ry={Math.PI / 2} q={900} />
        {D17 ? <ZZZ p={add(teo, [0.3, 0.45, 0])} t={t} s={1.6} /> : null}</>) };
    }
    case "d16": { // o livro mais chato da escola: cinza, grosso, sem título; a poeira sobe
      const P: V3 = [ROOM.w / 2 + 1.05, 1.05, 0.35], cam = add(mix([ROOM.w / 2 + 1.05, 1.32, 0.95], [ROOM.w / 2 + 1.05, 1.3, 0.85], eio(x)), drift(t, 0.002));
      return { set: "ext", light: "day", cam, look: P, fov: 36, range: 0.3, bokeh: 2.6, focus: dist(cam, P), nodes: (<><Bedroom exterior />
        <BoringBook p={P} r={[-0.45, 0, 0]} s={1} open={1} /><Dust p={add(P, [0, 0.12, 0.05])} t={tt * 0.5 + 0.3} gray /></>) };
    }
    default: { // d19: no teto, fica a marca da sua cabeça (a câmera sobe do herói dormindo até o teto)
      const hp: V3 = [-0.55, 0.78, -1.35], H = hero("cansaco", 3, t, f, { e: SLEEP, arms: [REST, REST], tilt: SLEEP_TILT, lid: 1 });
      const cam: V3 = add([0.55, 1.2, 0.9], drift(t, 0.003)), look = mix([-0.4, 0.8, -1.2], [0.2, 2.4, -0.55], eio((tt - 0.3) / 1.6));
      return { set: "room", light: "night", cam, look, fov: 46, range: 2, bokeh: 1.2, focus: dist(cam, look), nodes: (<><Bedroom night={1} dent={1} /><pointLight position={[0.3, 1.6, -0.2]} intensity={1.6} distance={2.6} color="#ffe2b0" />
        <Heroi st={ST} e={H.e} an={{ ...H.an, headOnly: true }} pos={hp} k={0.56} ry={0.2} q={1000} /><BedLump t={t} /><ZZZ p={add(hp, [0.25, 0.45, 0])} t={t} />
        <Despertador p={[NIGHTSTAND[0] - 0.05, 0.5, NIGHTSTAND[2] + 0.08]} s={1.3} t={t} glow={1} hand={sizeAngle(0)} r={[0, -0.5, 0]} /></>) };
    }
  }
}

// ---------------- pedaços de cena ----------------
/** cápsula entre dois pontos (perna/braço esticado do gigante), com contorno */
const Limb: React.FC<{ a: V3; b: V3; r: number; c: string }> = ({ a, b, r, c }) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return <TM geo={GEO.leg} c={c} ink={ST.ink} p={mix(a, b, 0.5)} r={[e.x, e.y, e.z]} s={[r / 0.1, L / 0.52, r / 0.1]} ol={1.08} />;
};
/** martelinho de brinquedo (cabo + cabeça), `p` = mão, `a` = ângulo do braço */
const Hammer: React.FC<{ p: V3; a: number; ry: number }> = ({ p, a, ry }) => (
  <group position={p} rotation={[0, ry, a]}>
    <TM geo={GEO.box} c="#c47a3a" ink={ST.ink} p={[0, 0.09, 0]} s={[0.025, 0.2, 0.025]} ol={1.15} />
    <TM geo={GEO.box} c="#e0473d" ink={ST.ink} p={[0, 0.2, 0]} s={[0.11, 0.05, 0.05]} ol={1.1} />
  </group>);
/** máquina de fotos antiga no tripé, com pano */
const Tripod: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}>
  {[-0.25, 0.25, 0].map((x, i) => <Limb key={i} a={[0, 1.15, 0]} b={[x, 0, i === 2 ? -0.28 : 0.15]} r={0.018} c="#6a4a2a" />)}
  <TM geo={GEO.box} c="#2b2840" ink={ST.ink} p={[0, 1.25, 0]} s={[0.28, 0.22, 0.3]} ol={1.05} />
  <TM geo={GEO.box} c="#1a1530" ink={ST.ink} p={[0, 1.25, -0.2]} s={[0.12, 0.12, 0.14]} ol={1.05} />
  <TM geo={GEO.box} c="#3a2a5a" ink={ST.ink} p={[0, 1.3, 0.25]} s={[0.36, 0.34, 0.25]} ol={1.04} />
</group>);
// ---------------- o gigante de 3 m entalado no quarto (2º passe) ----------------
// Sentado na beira da cama, curvado: a cabeça AMASSADA no teto, encostada na parede da janela; o braço da direita sai pela
// janela; a perna da esquerda atravessa a porta até o corredor; a outra perna dobrada com o pé no chão. Quarto com 2,6 m.
const GK = 1.22, G_LEAN = -0.62;
export const G_HEAD: V3 = [0.62, 1.88, -0.25];
function giantHand(a: Arm, s: -1 | 1): V3 { // mão do gigante no mundo (com a inclinação do corpo)
  const o = handWorld(a, s, GK, [0, 0, 0], 0), x = o[0] * Math.cos(G_LEAN) - o[1] * Math.sin(G_LEAN), y = o[0] * Math.sin(G_LEAN) + o[1] * Math.cos(G_LEAN), ry = 0.2;
  return [G_HEAD[0] + x * Math.cos(ry) + o[2] * Math.sin(ry), G_HEAD[1] + y, G_HEAD[2] - x * Math.sin(ry) + o[2] * Math.cos(ry)];
}
function giant(H: { e: Emo; an: HeroAnim }, o: { squash?: number; clock?: boolean; outArm?: boolean; asleep?: boolean } = {}): React.ReactNode {
  const R = (x: number, y: number): [number, number] => [x * Math.cos(G_LEAN) - y * Math.sin(G_LEAN), x * Math.sin(G_LEAN) + y * Math.cos(G_LEAN)];
  const hipL = R(-0.17 * GK, -1.62 * GK), hipR = R(0.17 * GK, -1.62 * GK);
  const hl: V3 = [G_HEAD[0] + hipL[0], G_HEAD[1] + hipL[1], G_HEAD[2] + 0.05], hr: V3 = [G_HEAD[0] + hipR[0], G_HEAD[1] + hipR[1], G_HEAD[2] + 0.1];
  const footL: V3 = [-ROOM.w / 2 - 0.55, 0.12, DOOR[2]], kneeR: V3 = [hr[0] + 0.35, hr[1] + 0.3, hr[2] + 0.45], footR: V3 = [hr[0] + 0.45, 0.12, hr[2] + 0.55];
  const sq = o.squash ?? -0.16;
  const arms: [Arm, Arm] = o.asleep ? [[0.5, -0.6, "open"], [2.05 - G_LEAN * 0, 0.1, "open"]] : (H.an.arms ?? [REST, REST]);
  return (<>
    <Heroi st={ST} e={H.e} an={{ ...H.an, arms: [arms[0], o.outArm === false ? arms[1] : [2.15, 0.12, "open"]], lean: G_LEAN, jolt: sq, tilt: 0.5 + (H.an.tilt ?? 0) * 0.3 }} pos={G_HEAD} k={GK} ry={0.2} q={1300} />
    <Limb a={hl} b={footL} r={0.13} c={ST.legs} /><TM geo={GEO.ball} c="#ffffff" ink={ST.ink} p={footL} s={[2.2, 1.2, 1.6]} ol={1.08} />
    <Limb a={hr} b={kneeR} r={0.13} c={ST.legs} /><Limb a={kneeR} b={footR} r={0.13} c={ST.legs} />
    <TM geo={GEO.ball} c="#ffffff" ink={ST.ink} p={footR} s={[1.6, 1.0, 2.3]} ol={1.08} />
  </>);
}
const Toon2: React.FC = () => null;
/** régua de altura pintada no muro: riscos e números (sem letra), o risco do herói em destaque */
const chartTex = () => canvasTex("hchart2", 0.5, 1.0, 600, (g) => { // 1 unidade = 1 m: de 100 (embaixo) a 200 (em cima)
  g.fillStyle = "#fbf3dc"; g.fillRect(-0.25, -0.5, 0.5, 1);
  g.textAlign = "left"; g.textBaseline = "middle";
  for (let cm = 100; cm <= 198; cm += 2) { const y = 0.5 - (cm - 100) / 100;
    const big = cm % 10 === 0; g.fillStyle = "#2b2060"; g.fillRect(-0.25, y - 0.004, big ? 0.16 : 0.08, 0.008);
    if (big) { g.save(); g.translate(-0.06, y); g.scale(0.0009, 0.0009); g.font = "800 60px Baloo"; g.fillText(String(cm), 0, 0); g.restore(); } }
  const y = 0.5 - 0.38; g.fillStyle = "#e0473d"; g.fillRect(-0.25, y - 0.008, 0.5, 0.016);
  g.save(); g.translate(0.02, y - 0.035); g.scale(0.001, 0.001); g.fillStyle = "#e0473d"; g.font = "800 60px Baloo"; g.fillText("138", 0, 0); g.restore();
});
const HeightChart: React.FC<{ p: V3 }> = ({ p }) => {
  const m = React.useMemo(() => new THREE.MeshStandardMaterial({ map: chartTex(), roughness: 0.9 }), []);
  return <mesh material={m} position={[p[0], 1.5, p[2]]}><planeGeometry args={[0.5, 1.0]} /></mesh>;
};
/** portão baixo no muro (onde o Teo bate a cabeça) */
const Gate: React.FC<{ p: V3; shake?: number }> = ({ p, shake = 0 }) => (
  <group position={p}>
    <group position={[0, 0.01 * shake, 0]}><RB s={[1.6, 0.25, 0.5]} p={[0, 1.78, 0]} c="#f3eee6" r={0.04} /></group>
    {[-0.75, 0.75].map((x) => <RB key={x} s={[0.2, 1.8, 0.5]} p={[x, 0.9, 0]} c="#f3eee6" r={0.04} />)}
  </group>
);
/** «Z» de sono desenhado (é um ícone de quadrinho, não palavra) subindo em espiral */
const zTex = () => canvasTex("zz", 0.3, 0.3, 200, (g) => { g.strokeStyle = "#5a4fc4"; g.lineWidth = 0.035; g.lineJoin = "miter"; g.beginPath(); g.moveTo(-0.08, -0.08); g.lineTo(0.08, -0.08); g.lineTo(-0.08, 0.08); g.lineTo(0.08, 0.08); g.stroke(); });
const ZZZ: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => (<>{[0, 1, 2].map((k) => { const u = ((t * 0.5 + k / 3) % 1);
  return <group key={k} position={add(p, [0.1 * Math.sin(u * 6 + k) * s, u * 0.45 * s, 0])} scale={(0.35 + 0.5 * u) * s}><Part t={zTex()} w={0.3} h={0.3} o={14} /></group>; })}</>);
/** riscos de «trim-trim» em volta do despertador (traços, não letra) */
const RingLines: React.FC<{ p: V3; t: number }> = ({ p, t }) => (<>{Array.from({ length: 6 }, (_, k) => { const a = -0.9 + k * 0.36, r = 0.13 + 0.015 * Math.sin(t * 40 + k);
  return <mesh key={k} position={[p[0] + Math.sin(a) * r, p[1] + Math.cos(a) * r * 0.8, p[2]]} rotation={[0, 0, -a]} material={new THREE.MeshBasicMaterial({ color: "#1a1530" })}><boxGeometry args={[0.006, 0.035 + 0.01 * ((k + Math.floor(t * 20)) % 2), 0.002]} /></mesh>; })}</>);
/** a ponta do dedo do herói (luva branca) para os insertos do despertador */
const HAND_W = new THREE.MeshBasicMaterial({ color: "#fbf8ff" }), HAND_OL = new THREE.MeshBasicMaterial({ color: "#1a1530", side: THREE.BackSide });
const HandBall: React.FC<{ p: V3; arm?: V3 }> = ({ p, arm }) => { const n = arm ? Math.hypot(...arm) : 1, u: V3 = arm ? [arm[0] / n, arm[1] / n, arm[2] / n] : [0, 0, 0];
  const at = (d: number): V3 => add(p, [u[0] * d, u[1] * d, u[2] * d]);
  return (<>{arm ? <><Limb a={at(0.035)} b={at(0.06)} r={0.019} c={ST.topD} /><Limb a={at(0.06)} b={at(0.24)} r={0.022} c={ST.top} /></> : null}
  {/* 3º passe: punho e antebraço saindo para o lado (não por cima do botão), polegar — lê como mão */}
  {arm ? <group position={add(p, [-u[0] * 0.004 + 0.022 * (u[0] >= 0 ? -1 : 1), -0.004, 0.012])}><mesh material={HAND_W} scale={[0.011, 0.016, 0.011]} rotation={[0, 0, 0.7]}><sphereGeometry args={[1, 10, 8]} /></mesh><mesh material={HAND_OL} scale={[0.013, 0.018, 0.013]} rotation={[0, 0, 0.7]}><sphereGeometry args={[1, 10, 8]} /></mesh></group> : null}
  <group position={p}>
  <mesh material={HAND_W} scale={[0.032, 0.026, 0.03]}><sphereGeometry args={[1, 16, 12]} /></mesh>
  <mesh material={HAND_OL} scale={[0.0345, 0.0285, 0.0325]}><sphereGeometry args={[1, 16, 12]} /></mesh>
  {[-0.016, 0, 0.016].map((x) => <group key={x} position={[x, 0.028, 0.004]}><mesh material={HAND_W} scale={[0.0085, 0.014, 0.0085]}><sphereGeometry args={[1, 10, 8]} /></mesh><mesh material={HAND_OL} scale={[0.0105, 0.016, 0.0105]}><sphereGeometry args={[1, 10, 8]} /></mesh></group>)}
  </group></>); };
/** 3º passe: o dedo que aperta o botão — indicador apontando para baixo com a ponta em `p`, punho fechado acima, polegar e
 * manga saindo para o lado `arm` (a luva vista de cima, com dedos para cima, lia como cara de bicho) */
const HandPress: React.FC<{ p: V3; arm: V3 }> = ({ p, arm }) => { const n = Math.hypot(...arm), u: V3 = [arm[0] / n, arm[1] / n, arm[2] / n];
  const g: V3 = add(p, [0.012, 0.05, 0.004]), at = (d: number): V3 => add(g, [u[0] * d, u[1] * d, u[2] * d]);
  const ball = (q: V3, sc: V3, k: string) => <group key={k} position={q}><mesh material={HAND_W} scale={sc}><sphereGeometry args={[1, 16, 12]} /></mesh><mesh material={HAND_OL} scale={[sc[0] * 1.12, sc[1] * 1.1, sc[2] * 1.12]}><sphereGeometry args={[1, 16, 12]} /></mesh></group>;
  return (<><Limb a={at(0.03)} b={at(0.055)} r={0.02} c={ST.topD} /><Limb a={at(0.055)} b={at(0.24)} r={0.023} c={ST.top} />
    {ball(g, [0.03, 0.026, 0.028], "punho")}{ball(add(p, [0.004, 0.022, 0.004]), [0.0085, 0.022, 0.0085], "indicador")}{ball(add(g, [-0.027, -0.008, 0.014]), [0.009, 0.014, 0.009], "polegar")}</>); };
/** poeira de reboco / do livro */
const Dust: React.FC<{ p: V3; t: number; gray?: boolean }> = ({ p, t, gray }) => (<>{Array.from({ length: 14 }, (_, k) => { const a = k * 2.4, u = cl(t / 1.2);
  return <mesh key={k} position={[p[0] + Math.cos(a) * 0.4 * u, p[1] - (gray ? -0.25 : 0.5) * u * (0.5 + (k % 3) * 0.25), p[2] + Math.sin(a) * 0.3 * u]} scale={(0.02 + (k % 3) * 0.01) * (1 - u * 0.5)}
    material={new THREE.MeshToonMaterial({ color: gray ? "#c9c6d6" : "#f7f2ea", transparent: true, opacity: 1 - u * 0.7 })}><icosahedronGeometry args={[1, 0]} /></mesh>; })}</>);

// ---------------- a barraca: onde está cada objeto ----------------
const ITEM: V3[] = [[-0.75, 0.9, 0.12], [-0.4, 0.9, -0.1], [0.42, 0.9, -0.05], [0.72, 0.9, 0.15], [-0.05, 0.9, -0.25]];
const StallGoods: React.FC<{ t: number; focus?: number; tt?: number; noClock?: boolean }> = ({ t, focus = -1, tt = 0, noClock }) => (<>
  <PocketWatch p={ITEM[0]} r={[0, 0.5, 0]} s={1.2} open={focus === 0 ? sm(0.1, 0.5, tt) : 1} />
  <BeanJar p={ITEM[1]} s={1.1} />
  <Hourglass p={ITEM[2]} s={1.0} flow={0.3 + 0.03 * t % 1 * 0} />
  <Mushroom p={ITEM[3]} s={1.0} bob={focus === 3 ? Math.max(0, ring(tt - 0.1, 18, 4)) : 0} />
  <Toy p={add(ITEM[4], [-0.06, 0, 0])} kind="cowboy" s={1.1} ry={0.3} tip={focus === 4 ? 0.08 * Math.sin(t * 3) : 0} />
  <Toy p={add(ITEM[4], [0.08, 0, 0])} kind="roman" s={1.1} ry={-0.3} tip={focus === 4 ? -0.08 * Math.sin(t * 3) : 0} />
  {noClock ? null : <Despertador p={[0.05, 0.9, 0.05]} s={1.2} t={t} glow={0.2} hand={sizeAngle(0)} r={[0, -0.2, 0]} />}
  <RB s={[0.18, 0.12, 0.14]} p={[-1.0, 0.96, -0.2]} c="#8a5a33" r={0.02} />
  <RB s={[0.12, 0.2, 0.1]} p={[1.0, 1.0, -0.25]} c="#3a63c9" r={0.03} />
</>);

// ---------------- luz, câmera ----------------
const Rig: React.FC<{ s: Sh }> = ({ s }) => {
  const { camera, scene } = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.fov = s.fov; c.near = s.set === "patio" && s.fov < 34 ? 0.01 : 0.03; c.far = 600; c.position.set(...s.cam); c.lookAt(...s.look); if (s.roll) c.rotateZ(s.roll); c.updateProjectionMatrix();
  scene.fog = s.set === "room" ? null : s.set === "hair" ? new THREE.Fog("#5a1a14", 8, 22) : new THREE.Fog("#d6ecff", 40, 220);
  return null;
};
const Lights: React.FC<{ k: Sh["light"] }> = ({ k }) => {
  if (k === "hair") return (<><hemisphereLight args={["#ffd9c0", "#7a3a30", 1.3]} /><ambientLight intensity={0.25} />
    <directionalLight position={[1, 2.2, -10]} color="#fff1d6" intensity={2.4} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0005} />
    <directionalLight position={[0.5, 1.6, 6]} color="#ffffff" intensity={1.1} /></>);
  if (k === "under") return (<><hemisphereLight args={["#9fb0d8", "#5a4a3a", 0.55]} /><directionalLight position={[0, 3, 4]} color="#ffffff" intensity={0.35} />
    <pointLight position={[0.05, 1.2, 0.4]} color="#5dff8a" intensity={0.15} distance={0.8} /></>);
  if (k === "night") return (<><hemisphereLight args={["#6a76d0", "#34346a", 1.8]} /><ambientLight intensity={0.35} color="#8f9cff" />
    <directionalLight position={[6, 4, 1]} color="#a8b8ff" intensity={0.9} castShadow shadow-mapSize={[1024, 1024]} />
    <pointLight position={[NIGHTSTAND[0], 0.75, NIGHTSTAND[2] + 0.2]} color="#5dff8a" intensity={0.8} distance={2.2} />
    <directionalLight position={[0.5, 1.5, 3]} color="#c8d0ff" intensity={0.5} /></>);
  if (k === "room" || k === "dawn") return (<><hemisphereLight args={["#fff6ea", "#a8946e", k === "dawn" ? 1.25 : 1.5]} /><ambientLight intensity={0.2} />
    <directionalLight position={[0.5, 1.6, 3]} color="#ffffff" intensity={1.1} />
    <directionalLight position={[7, 3.5, -0.2]} color={k === "dawn" ? "#ffcf96" : "#fff0cf"} intensity={1.8} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={4}
      shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-far={20} shadow-bias={-0.0004} /></>);
  return (<><hemisphereLight args={["#d4e8ff", "#8a9a6a", 1.5]} /><directionalLight position={[2, 3, 10]} color="#ffffff" intensity={0.6} />
    <directionalLight position={[9, 14, 12]} color="#fff1d6" intensity={2.3} castShadow shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-12} shadow-bias={-0.0005} /></>);
};

export const Ep1: React.FC = () => {
  const f = useCurrentFrame(), t = f / EP1_FPS, ok = useFonts();
  const S = shotAt(t, f);
  let id = SHOTS[0][0]; for (const [k, t0] of SHOTS) if (t >= t0) id = k;
  const ov = (S as any).overlay as { photo?: boolean; flash?: number } | undefined;
  return (
    <AbsoluteFill style={{ background: "#9fd0fb" }}>
      {ok ? (
        <ThreeCanvas key={id} width={1920} height={1080} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }}
          camera={{ fov: S.fov, near: 0.03, far: 600, position: S.cam }}>
          <Rig s={S} />
          <Lights k={S.light} />
          {S.nodes}
          {S.imp ? <Impact k={S.imp.k} cam={S.cam} at={S.imp.at} fov={S.fov} f={f} /> : null}
          <EffectComposer multisampling={4}>
            <N8AO aoRadius={S.set === "patio" || S.set === "ext" || S.set === "market" ? 0.8 : 0.5} distanceFalloff={1} intensity={S.light === "night" ? 1.2 : 2.0} color="#3a2a5a" halfRes />
            <DepthOfField worldFocusDistance={S.focus ?? 3} worldFocusRange={S.range} bokehScale={S.bokeh} />
            <Bloom intensity={S.light === "under" ? 0.35 : S.light === "night" ? 0.55 : 0.45} luminanceThreshold={S.light === "night" || S.light === "under" ? 0.88 : 0.95} luminanceSmoothing={0.3} mipmapBlur radius={0.7} />
            <MotionBlur ca={S.ca ?? 0} />
            <HueSaturation saturation={0.12} />
            <BrightnessContrast brightness={0.0} contrast={-0.04} />
            <Vignette offset={0.38} darkness={S.light === "night" || S.light === "under" ? 0.5 : 0.3} />
          </EffectComposer>
        </ThreeCanvas>
      ) : null}
      {ov?.photo ? <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 70px #fbf8ef, inset 0 0 0 76px #1a1530", transform: `rotate(${-1.2}deg) scale(1.04)` }} /> : null}
      {ov?.flash ? <div style={{ position: "absolute", inset: 0, background: "#ffffff", opacity: ov.flash }} /> : null}
    </AbsoluteFill>
  );
};
