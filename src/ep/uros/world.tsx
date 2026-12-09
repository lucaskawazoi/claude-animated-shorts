// Mundo do E33: as ilhas flutuantes de totora num lago de brinquedo dos Andes altos. Cenários (só o do plano atual é desenhado):
// F = o piso dourado do quadro zero e do último plano (a mulher acaba de jogar a braçada de capim para a direita; casinha baixa à
//     esquerda; o lago azul-escuro a ≈68% da altura; o terço de cima só céu — versão de brinquedo do plano realista 1),
// I = a ilha inteira no lago (casinhas, panela, balsa, família, cordas; boia em «flota»; vai embora em «se va flotando»),
// S = a ilha em CORTE (camadas douradas em cima, as de baixo apodrecendo na água, a base de raízes, cordas até estacas no lodo),
// R = a coluna d'água (o bloco de raízes sobe do fundo e boia; a rolha; o serrote; os blocos atados),
// T = uma touceira viva de totora, A = o lago visto do alto com as ilhazinhas, N = a noite (a ilha sem corda cruza a linha).
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf). O gesto do quadro zero usa `tl = last ? t - LAST_T - DT : t`.
import React, { useMemo } from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, mat, outBack, pipeXf, prog, rnd, sstep } from "../../toy/kit";
import { Puffs } from "../../toy/scenery";
import { COSTUMES, Worker } from "../../toy/worker";
import type { Costume, Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, NISL, T, THIT, TISL, TLAYER, TNEW } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
export const ISL: Record<string, V3> = { F: [0, 0, 0], I: [300, 0, 0], S: [-300, 0, 0], R: [600, 0, 0], T: [0, 0, 300], A: [0, 0, -600], N: [-600, 0, 0] };
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.28) => (t < a ? 0 : Math.min(1.12, outBack(prog(t, a, a + d))));
const cache = new Map<string, unknown>();
const cached = <X,>(key: string, f: () => X): X => { if (!cache.has(key)) cache.set(key, f()); return cache.get(key) as X; };
/** cor entre a e b, quantizada (o cache de materiais não cresce sem fim) */
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), Math.round(clamp(k) * 24) / 24).getHexString();
const q05 = (x: number) => Math.round(clamp(x) * 20) / 20;

// ---------------------------------------------------------------- qual cenário está no ar
export const lastOf = (t: number) => t >= T.yHoy;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export type Isl = "F" | "I" | "S" | "R" | "T" | "A" | "N";
export const sceneAt = (t: number): Isl => {
  if (t < T.isla0 || t >= T.yHoy) return "F";
  if (t < T.abajo1) return "I";
  if (t < C2) return "S";
  if (t < T.laBase) return "I";
  if (t < C3) return "S";
  if (t < C4) return "R";
  if (t < T.siNo) return "S";
  if (t < C5) return "I";
  if (t < T.ese3) return "S";
  if (t < C6) return "T";
  if (t < T.cerca) return "I";
  if (t < C7) return "A";
  if (t < T.porEso) return "N";
  return "S";
};

// ---------------------------------------------------------------- cores
const GOLD = "#e9ba4c", GOLD2 = "#d6a63a", GOLD3 = "#f4d06a", FRESH = "#c8d24e", FRESH2 = "#9fc23e", SOAK = "#7a4a22", ROT = "#22160d";
/** cores para o painel (DOM) */
export const GOLD_C = "#e9ba4c", SOAK_C = "#7a4a22", ROT_C = "#22160d", FRESH_C = "#c8d24e";
const WATER = "#1d58c0", HAIR = "#141010", ROPE = "#ecd496", ROOT = "#8f5a2c", ROOT2 = "#a86e38", ROOT3 = "#6e4220", MUD = "#9a6436", MUD2 = "#7a4c28", MUD3 = "#b27a44", DEEP = "#1d64c8";

// ---------------------------------------------------------------- roupas (o lenço vermelho só no obreiro do canal)
/** a mulher uro: saia franzida marrom-escura até o meio da canela, cardigã, blusa clara, duas tranças pretas (desenhadas à parte) */
export const WOMAN: Costume = { skin: "#a8714a", top: "#8a6a55", bottom: "#a8714a", kilt: "#4a2c1c", kiltLen: 0.66, flare: 0.62, hat: "none", hatC: "#000", hair: HAIR, female: true, boot: "#2a1e18", sleeves: true, scarf: "#eee4d2" };
/** o pai: calça e suéter (lenço da cor do suéter: nada de vermelho) */
export const MAN: Costume = { skin: "#9a5f3a", top: "#3f6fa0", bottom: "#3a3a46", hat: "none", hatC: "#000", hair: HAIR, boot: "#2a2420", sleeves: true, scarf: "#3f6fa0" };
export const KID: Costume = { skin: "#a8714a", top: "#3aa06a", bottom: "#4a4a5a", hat: "none", hatC: "#000", hair: HAIR, boot: "#2a2420", sleeves: true, scarf: "#3aa06a" };
/** o obreiro do canal: bigode, lenço vermelho padrão, roupa simples de hoje, sem capacete */
export const GUIDE: Costume = { ...COSTUMES.worker, hat: "none", hair: "#22160e" };

// ---------------------------------------------------------------- poses
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
const idle = (t: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(t * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(t * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(t * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(t * 5.2)) });
const wave = (t: number, ph = 0): Pose => ({ l: A_(0.1, -0.12), r: A_(0, 2.45 + 0.3 * Math.sin((t + ph) * 10), -0.35), hx: -0.08, hy: 0.06 * Math.sin((t + ph) * 3), hz: 0.05 * Math.sin((t + ph) * 5), lean: 0, hop: 0.02 * Math.abs(Math.sin((t + ph) * 5)) });
const stir = (t: number): Pose => ({ l: A_(-0.3, -0.15, 0.3), r: A_(-0.85 + 0.12 * Math.sin(t * 6), 0.18 + 0.1 * Math.cos(t * 6), 0.55), hx: 0.3, hy: 0, hz: 0, lean: 0.14, hop: 0 });
/** empurra para baixo com as duas mãos (u 0..1 = quanto já desceu) */
const push = (u: number): Pose => ({ l: A_(-1.15 + 0.35 * u, -0.18, 0.15), r: A_(-1.15 + 0.35 * u, 0.18, 0.15), hx: 0.35, hy: 0, hz: 0, lean: 0.38 + 0.12 * u, hop: 0 });
const sawP = (t: number): Pose => ({ l: A_(-0.75, -0.3, 0.5), r: A_(-0.95 + 0.25 * Math.sin(t * 15), 0.12, 0.45 - 0.35 * Math.sin(t * 15)), hx: 0.4, hy: 0, hz: 0, lean: 0.4, hop: 0 });
const tieP = (t: number): Pose => ({ l: A_(-1.0 + 0.18 * Math.sin(t * 11), -0.2, 0.4), r: A_(-1.0 - 0.18 * Math.sin(t * 11), 0.2, 0.4), hx: 0.45, hy: 0, hz: 0, lean: 0.42, hop: 0 });
const amazed = (t: number, a: number): Pose => ({ l: A_(-0.2, -1.05, 0.5), r: A_(-0.2, 1.05, 0.5), hx: -0.12, hy: 0.55 * Math.sin((t - a) * 4.2), hz: 0, lean: -0.06, hop: 0.03 * Math.abs(Math.sin((t - a) * 9)) });
const sleepP: Pose = { l: A_(0.15, -0.1), r: A_(0.15, 0.1), hx: 0, hy: 0, hz: 0, lean: 0, hop: 0 };

/** onde a mão (direita +1 ou esquerda −1) está no mundo — mesma ordem de transformações do Worker */
const rotXZ = (rx: number, rz: number, v: V3): V3 => {
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  return [x, y, z];
};
export const handOf = (p: V3, yaw: number, scale: number, ps: Pose, side: 1 | -1 = 1): V3 => {
  const a = side === 1 ? ps.r : ps.l;
  const up = rotXZ(a.rx, a.rz, [0, -0.34, 0]), fx = rotXZ(a.rx, a.rz, [0, -0.32 * Math.cos(a.el), 0.32 * Math.sin(a.el)]);
  let x = side * 0.37 + up[0] + fx[0], y = 1.32 + up[1] + fx[1], z = up[2] + fx[2];
  const l = ps.lean; [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= scale; y = y * scale + ps.hop * scale; z *= scale;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};

// ---------------------------------------------------------------- gente
/** grupos que seguem o corpo e a cabeça do Worker (para tranças e pregas) */
const BodyG: React.FC<{ p: V3; yaw: number; sc: number; pose: Pose; children?: React.ReactNode }> = ({ p, yaw, sc, pose, children }) => (
  <G p={[p[0], p[1] + pose.hop * sc, p[2]]} r={[0, yaw, 0]} sc={sc}><G r={[pose.lean, 0, 0]}>{children}</G></G>
);
/** duas tranças pretas longas sobre o peito, com borlas escuras de lã */
const Braids: React.FC = () => (
  <G>
    {[-1, 1].map((sd) => (
      <G key={sd}>
        {Array.from({ length: 8 }, (_, k) => { const u = k / 7; return <Sph key={k} rad={0.064 - 0.014 * u} p={[sd * (0.245 - 0.03 * u) + (k % 2 ? 0.014 : -0.014) * sd, 0.04 - 0.64 * u, 0.13 + 0.16 * u]} sc={[1, 1.35, 1]} c={HAIR} ws={7} hs={5} cast={false} />; })}
        <Cyl rt={0.03} rb={0.06} h={0.16} p={[sd * 0.215, -0.69, 0.3]} c="#2a1c16" seg={7} cast={false} />
      </G>
    ))}
  </G>
);
/** pregas da saia franzida (riscos escuros que seguem o cone) */
const Pleats: React.FC<{ c: Costume }> = ({ c }) => {
  const L = c.kiltLen ?? 0.66, top = 0.92, rb = c.flare ?? 0.62, ang = Math.atan((rb - 0.31) / L), ym = top - L / 2, rm = (0.31 + rb) / 2 + 0.006;
  return <G>{Array.from({ length: 14 }, (_, i) => <G key={i} r={[0, (i / 14) * 2 * PI, 0]}><Box s={[0.022, L / Math.cos(ang) * 0.96, 0.02]} p={[0, ym, rm]} r={[-ang, 0, 0]} c="#2e1a10" cast={false} /></G>)}</G>;
};
const Uru: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; sc?: number }> = ({ p, yaw, pose, t, sc = 1.0 }) => (
  <G>
    <Worker p={p} yaw={yaw} pose={pose} t={t} scale={sc} c={WOMAN} mustache={false} />
    <BodyG p={p} yaw={yaw} sc={sc} pose={pose}>
      <Pleats c={WOMAN} />
      <G p={[0, 1.55, 0]} r={[pose.hx, pose.hy, pose.hz]}><Braids /></G>
    </BodyG>
  </G>
);
const Person: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; c: Costume; sc?: number; must?: boolean }> = ({ p, yaw, pose, t, c, sc = 1.0, must = false }) => (
  <Worker p={p} yaw={yaw} pose={pose} t={t} scale={sc} c={c} mustache={must} />
);

// ---------------------------------------------------------------- céu, água, montanhas, palhas
const SkyG: React.FC<{ a: string; b: string; c: string }> = ({ a, b, c }) => {
  const tex = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, a); gr.addColorStop(0.4, b); gr.addColorStop(0.5, c); gr.addColorStop(1, c);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [a, b, c]);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
const Lake: React.FC<{ c?: string; y?: number; size?: number; z0?: number; o?: number }> = ({ c = WATER, y = 0, size = 1800, z0, o }) => (
  z0 === undefined
    ? <Quad w={size} h={size} p={[0, y, 0]} r={[-PI / 2, 0, 0]} c={c} o={{ emissive: c, ei: 0.32, rough: 0.35, opacity: o, depthWrite: o === undefined }} />
    : <Quad w={size} h={size / 2} p={[0, y, z0 - size / 4]} r={[-PI / 2, 0, 0]} c={c} o={{ emissive: c, ei: 0.32, rough: 0.35, opacity: o, depthWrite: o === undefined }} />
);
/** brilhos que deslizam na água (textura barata: a régua precisa ver a água se mexer) */
const Glints: React.FC<{ t: number; x: [number, number]; z: [number, number]; n: number; y?: number; s?: number; seed?: number }> = ({ t, x, z, n, y = 0.02, s = 1, seed = 0 }) => (
  <G>
    {Array.from({ length: n }, (_, i) => {
      const u = fract(rnd(i + seed) + t * 0.035 * (0.6 + rnd(i + 7 + seed))), zz = lerp(z[0], z[1], rnd(i * 3 + 5 + seed)), op = 0.55 + 0.4 * Math.sin(t * 3 + i);
      return <Box key={i} s={[0.7 * s * (0.6 + rnd(i + 2)), 0.02, 0.07 * s]} p={[lerp(x[0], x[1], u), y, zz]} c="#cfe6ff" o={{ opacity: q05(op), emissive: "#cfe6ff", ei: 0.6, depthWrite: false }} cast={false} recv={false} />;
    })}
  </G>
);
const Ring: React.FC<{ p: V3; k: number; r0?: number; r1?: number }> = ({ p, k, r0 = 1, r1 = 4 }) =>
  k > 0 && k < 1 ? <mesh position={p} rotation={[-PI / 2, 0, 0]} material={mat("#ffffff", { opacity: q05(0.8 * (1 - k)), emissive: "#ffffff", ei: 0.6, depthWrite: false })}><torusGeometry args={[lerp(r0, r1, k), 0.07, 5, 48]} /></mesh> : null;
/** os Andes ao longe: morros marrons com neve no alto */
const Andes: React.FC<{ list: [number, number, number, number][]; base?: number }> = ({ list, base = -2 }) => (
  <G>
    {list.map(([x, z, r, h], i) => <G key={i}><Cone rad={r} h={h} seg={7} p={[x, h / 2 + base, z]} c={i % 2 ? "#9a7452" : "#8a6646"} o={{ flat: true }} cast={false} recv={false} /><Cone rad={r * 0.24} h={h * 0.24} seg={7} p={[x, h + base - h * 0.12 + 0.02, z]} c="#f4f6fa" o={{ flat: true }} cast={false} recv={false} /></G>)}
  </G>
);
type StrawDef = { p: V3; r: V3; l: number; w?: number; c: string };
/** palhas soltas instanciadas (piso de capim, borda da ilha) — caixas finas e compridas no eixo z local */
const Straws: React.FC<{ id: string; gen: () => StrawDef[] }> = ({ id, gen }) => {
  const m = cached("straw-" + id, () => {
    const list = gen(), im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, flatShading: true }), Math.max(1, list.length)), o = new THREE.Object3D(), col = new THREE.Color();
    list.forEach((s, i) => { o.position.set(...s.p); o.rotation.set(...s.r); o.scale.set(s.w ?? 0.05, (s.w ?? 0.05) * 0.6, s.l); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, col.set(s.c)); });
    im.count = list.length; im.castShadow = false; im.receiveShadow = true; return im;
  });
  return <primitive object={m} />;
};
const STRAWC = [GOLD, GOLD2, GOLD3, "#e0b048", "#cf9c34"];
/** palhas sobre um disco (centro cx,cz, raio r) na altura y */
const discStraws = (cx: number, cz: number, r: number, y: number, n: number, seed: number, fresh = 0): StrawDef[] =>
  Array.from({ length: n }, (_, i) => { const a = rnd(i * 3 + seed) * 2 * PI, d = r * Math.sqrt(rnd(i * 3 + 1 + seed)); return { p: [cx + d * Math.cos(a), y + 0.012 + 0.01 * rnd(i + seed), cz + d * Math.sin(a)] as V3, r: [0, rnd(i * 5 + seed) * PI, 0] as V3, l: 0.5 + 0.7 * rnd(i * 7 + seed), w: 0.045, c: rnd(i * 11 + seed) < fresh ? FRESH : STRAWC[i % STRAWC.length] }; });
/** pontas de capim que saem pela borda de uma ilha redonda */
const rimStraws = (r: number, y0: number, y1: number, n: number, seed: number, dark = SOAK): StrawDef[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI + rnd(i + seed) * 0.05, y = lerp(y0, y1, rnd(i * 3 + seed)), low = y < (y0 + y1) / 2; return { p: [Math.cos(a) * (r + 0.05), y, Math.sin(a) * (r + 0.05)] as V3, r: [0, -a + PI / 2, 0] as V3, l: 0.5 + 0.4 * rnd(i * 7 + seed), w: 0.06, c: low ? (i % 2 ? dark : "#5e3a1c") : STRAWC[i % STRAWC.length] }; });

// ---------------------------------------------------------------- objetos
/** empena triangular (geometria em cache) */
const gable = (d: number, rh: number) => cached("gable-" + d + "-" + rh, () => { const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, rh); sh.closePath(); return new THREE.ShapeGeometry(sh); });
/** casinha de esteiras de totora: paredes douradas com listras, telhado de duas águas de capim, porta escura SEM viga por cima.
 *  hollow = paredes separadas com a JANELA aberta de verdade na parede esquerda (−x local), para ver quem dorme lá dentro */
const ReedHouse: React.FC<{ p: V3; yaw?: number; w?: number; d?: number; h?: number; doorH?: number; doorOpen?: number; hingeR?: boolean; hollow?: boolean; simple?: boolean; s?: number; children?: React.ReactNode }> = ({ p, yaw = 0, w = 2.2, d = 1.8, h = 1.5, doorH = 1.15, doorOpen = 0, hingeR = false, hollow = false, simple = false, s = 1, children }) => {
  const rh = 0.85, slant = Math.hypot(d / 2 + 0.25, rh), ang = Math.atan2(rh, d / 2 + 0.25), W = "#dcb455", th = 0.08;
  const wz0 = -0.6, wz1 = 0.3, wy0 = 0.72, wy1 = 1.5;
  return (
    <G p={p} r={[0, yaw, 0]} sc={s}>
      {hollow ? <>
        <Box s={[w, h, th]} p={[0, h / 2, -d / 2 + th / 2]} c={W} o={{ rough: 1 }} />
        <Box s={[th, h, d]} p={[w / 2 - th / 2, h / 2, 0]} c={W} o={{ rough: 1 }} />
        <Box s={[w, h, th]} p={[0, h / 2, d / 2 - th / 2]} c={W} o={{ rough: 1 }} />
        <Box s={[th, wy0, d]} p={[-w / 2 + th / 2, wy0 / 2, 0]} c={W} o={{ rough: 1 }} />
        <Box s={[th, h - wy1, d]} p={[-w / 2 + th / 2, (h + wy1) / 2, 0]} c={W} o={{ rough: 1 }} />
        <Box s={[th, wy1 - wy0, wz0 + d / 2]} p={[-w / 2 + th / 2, (wy0 + wy1) / 2, (-d / 2 + wz0) / 2]} c={W} o={{ rough: 1 }} />
        <Box s={[th, wy1 - wy0, d / 2 - wz1]} p={[-w / 2 + th / 2, (wy0 + wy1) / 2, (d / 2 + wz1) / 2]} c={W} o={{ rough: 1 }} />
        <Box s={[w - 2 * th, 0.04, d - 2 * th]} p={[0, 0.02, 0]} c="#7a5a2a" cast={false} />
        <Box s={[w - 2 * th, 0.04, d - 2 * th]} p={[0, h - 0.02, 0]} c="#5a4020" cast={false} />
      </> : <Box s={[w, h, d]} p={[0, h / 2, 0]} c={W} o={{ rough: 1 }} />}
      {simple ? null : <>
        {Array.from({ length: Math.round(w / 0.2) }, (_, i) => <Box key={"f" + i} s={[0.035, h * 0.98, 0.02]} p={[-w / 2 + 0.1 + i * 0.2, h / 2, d / 2 + 0.006]} c="#b88e34" cast={false} />)}
        {Array.from({ length: Math.round(d / 0.2) }, (_, i) => [1, -1].map((sd) => { const z = -d / 2 + 0.1 + i * 0.2; if (hollow && sd < 0 && z > wz0 - 0.02 && z < wz1 + 0.02) return null; return <Box key={"s" + i + sd} s={[0.02, h * 0.98, 0.035]} p={[sd * (w / 2 + 0.006), h / 2, z]} c="#b88e34" cast={false} />; }))}
        {hollow ? null : <Box s={[w + 0.04, 0.08, d + 0.04]} p={[0, h * 0.55, 0]} c="#a07a2a" cast={false} />}
      </>}
      {/* porta: vão escuro (sem viga) e a folha de esteira que abre para fora pelo lado esquerdo */}
      <Box s={[0.72, doorH, 0.03]} p={[0.25, doorH / 2, d / 2 + 0.012]} c="#2e2014" cast={false} />
      {hingeR
        ? <G p={[0.25 + 0.36, 0, d / 2 + 0.03]} r={[0, doorOpen * 1.9, 0]}><Box s={[0.72, doorH * 0.98, 0.05]} p={[-0.36, doorH / 2, 0]} c="#c79a3e" /></G>
        : <G p={[0.25 - 0.36, 0, d / 2 + 0.03]} r={[0, -doorOpen * 1.9, 0]}><Box s={[0.72, doorH * 0.98, 0.05]} p={[0.36, doorH / 2, 0]} c="#c79a3e" /></G>}
      {children}
      {/* telhado */}
      <G p={[0, h, 0]}>
        <Box s={[w + 0.4, 0.14, slant]} p={[0, rh / 2, (d / 2 + 0.25) / 2]} r={[ang, 0, 0]} c="#e2bc4e" />
        <Box s={[w + 0.4, 0.14, slant]} p={[0, rh / 2, -(d / 2 + 0.25) / 2]} r={[-ang, 0, 0]} c="#c9a03c" />
        <Cyl rt={0.09} h={w + 0.5} p={[0, rh + 0.02, 0]} r={[0, 0, PI / 2]} c="#b08a30" seg={6} cast={false} />
        {[1, -1].map((sd) => <mesh key={sd} position={[sd * (w / 2 - 0.01), 0, 0]} rotation={[0, sd * PI / 2, 0]} geometry={gable(d, rh)} material={mat("#d6ac4a", { side: "double" })} />)}
      </G>
    </G>
  );
};
/** panela de barro no fogareiro de pedras, com vapor */
const Pot: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => (
  <G p={p} sc={s}>
    {[0, 1, 2].map((i) => <Sph key={i} rad={0.16} p={[0.3 * Math.cos(i * 2.1), 0.1, 0.3 * Math.sin(i * 2.1)]} sc={[1, 0.7, 1]} c={i % 2 ? "#8a8276" : "#9a9184"} ws={7} hs={5} />)}
    {[0, 1, 2].map((i) => <Cone key={i} rad={0.07} h={0.22 + 0.06 * Math.sin(t * 13 + i * 2)} seg={5} p={[0.08 * Math.cos(i * 2.1), 0.14, 0.08 * Math.sin(i * 2.1)]} c={i % 2 ? "#ff9a2a" : "#ffd23a"} o={{ emissive: "#ff8a1a", ei: 0.8 }} cast={false} />)}
    <Sph rad={0.34} p={[0, 0.48, 0]} sc={[1, 0.82, 1]} c="#8a4a2a" ws={12} hs={9} />
    <Cyl rt={0.24} h={0.06} p={[0, 0.74, 0]} c="#6a3a20" seg={12} cast={false} />
    <Puffs t={t} p={[0, 0.78, 0]} n={6} period={2.2} rise={1.4} size={0.16} c="#f4f8ff" drift={[0.25, 0, 0]} />
  </G>
);
/** balsa de totora: dois feixes amarrados, pontas que sobem */
const ReedBoat: React.FC<{ p: V3; yaw?: number; s?: number }> = ({ p, yaw = 0, s = 1 }) => (
  <G p={p} r={[0, yaw, 0]} sc={s}>
    {[-1, 1].map((sd) => (
      <G key={sd} p={[0, 0.12, sd * 0.3]}>
        <Cyl rt={0.3} h={2.8} r={[0, 0, PI / 2]} c={sd > 0 ? GOLD : GOLD2} seg={10} />
        {[1, -1].map((e) => <Cyl key={e} rt={0.24} rb={0.08} h={0.9} p={[e * 1.62, 0.3, 0]} r={[0, 0, -e * 0.85]} c={GOLD3} seg={8} />)}
        {[-0.9, 0, 0.9].map((x, i) => <Cyl key={i} rt={0.31} h={0.06} p={[x, 0, 0]} r={[0, 0, PI / 2]} c="#8a6224" seg={10} cast={false} />)}
      </G>
    ))}
    <Box s={[2.2, 0.06, 0.6]} p={[0, 0.4, 0]} c="#c99a3a" cast={false} />
  </G>
);
/** totora viva: hastes verdes com a ponta dourada e o penacho marrom, balançando */
const Reed: React.FC<{ p: V3; h: number; t: number; seed: number; s?: number }> = ({ p, h, t, seed, s = 1 }) => {
  const sw = 0.06 * Math.sin(t * 1.7 + seed * 2.3);
  return (
    <G p={p} r={[0.04 * Math.sin(seed * 5.1), seed, sw]} sc={s}>
      <Cyl rt={0.035} rb={0.06} h={h * 0.62} p={[0, h * 0.31, 0]} c={seed % 2 > 1 ? "#5f9a2e" : "#4f8a28"} seg={5} cast={false} />
      <Cyl rt={0.02} rb={0.035} h={h * 0.38} p={[0, h * 0.81, 0]} c={seed % 3 > 1.5 ? "#d6b84a" : "#9fbf3e"} seg={5} cast={false} />
      <Sph rad={0.07} p={[0.02, h + 0.04, 0]} sc={[0.8, 1.6, 0.8]} c="#8a5a2a" ws={5} hs={4} cast={false} />
    </G>
  );
};
/** faixa de totora estática (instanciada): hastes verdes com ponta dourada */
const ReedBand: React.FC<{ id: string; x: [number, number]; z: [number, number]; n: number; h?: [number, number]; ok?: (x: number, z: number) => boolean }> = ({ id, x, z, n, h = [1.8, 3.4], ok }) => {
  const m = cached("rb-" + id, () => {
    const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.06, 1, 5), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, flatShading: true }), n * 2), o = new THREE.Object3D(), c = new THREE.Color();
    let k = 0;
    for (let i = 0; i < n * 4 && k < n * 2; i++) {
      const xx = lerp(x[0], x[1], rnd(i * 3 + 1)), zz = lerp(z[0], z[1], rnd(i * 3 + 2)); if (ok && !ok(xx, zz)) continue;
      const hh = lerp(h[0], h[1], rnd(i * 3 + 3)), lean = (rnd(i + 9) - 0.5) * 0.25;
      o.position.set(xx, hh * 0.32, zz); o.rotation.set(lean * 0.5, 0, lean); o.scale.set(1, hh * 0.64, 1); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k++, c.set(i % 3 ? "#4f8a28" : "#62a032"));
      o.position.set(xx + Math.sin(lean) * -hh * 0.5, hh * 0.82, zz + Math.sin(lean * 0.5) * hh * 0.5); o.scale.set(0.7, hh * 0.36, 0.7); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k++, c.set(i % 2 ? "#d6b84a" : "#b8c042"));
    }
    im.count = k; im.castShadow = false; im.receiveShadow = true; return im;
  });
  return <primitive object={m} />;
};
/** bloco de raízes de totora: massa marrom com fios enredados por fora e cabelos que pendem embaixo (hair 0..1 cresce os fios) */
const RootBlock: React.FC<{ p: V3; w: number; h: number; d: number; t: number; seed?: number; hair?: number; glow?: number }> = ({ p, w, h, d, t, seed = 0, hair = 1, glow = 0 }) => {
  const c1 = glow > 0 ? qcol(ROOT, "#b8783a", glow) : ROOT;
  return (
    <G p={p}>
      <Box s={[w, h, d]} c={c1} o={{ rough: 1, flat: true }} />
      {Array.from({ length: 7 }, (_, i) => <Sph key={i} rad={0.18 + 0.14 * rnd(i + seed)} p={[(rnd(i * 3 + seed) - 0.5) * w * 0.9, (rnd(i * 5 + seed) - 0.5) * h * 0.9, (i % 2 ? 1 : -1) * d * 0.45]} sc={[1.4, 0.8, 0.6]} c={i % 2 ? ROOT2 : ROOT3} ws={7} hs={5} cast={false} />)}
      {/* fios enredados na face da frente e no topo */}
      {Array.from({ length: 16 }, (_, i) => { const x = (rnd(i * 7 + seed) - 0.5) * w * 0.92, y = (rnd(i * 11 + seed) - 0.5) * h * 0.9, a = rnd(i * 13 + seed) * PI, L = 0.35 + 0.5 * rnd(i + seed); return <Box key={i} s={[L, 0.04, 0.035]} p={[x, y, d / 2 + 0.02]} r={[0, 0, a]} c={i % 2 ? "#d09a58" : "#e2b06a"} cast={false} />; })}
      {Array.from({ length: 10 }, (_, i) => { const x = (rnd(i * 17 + seed) - 0.5) * w * 0.9, z = (rnd(i * 19 + seed) - 0.5) * d * 0.9, a = rnd(i * 23 + seed) * PI; return <Box key={i} s={[0.5, 0.035, 0.035]} p={[x, h / 2 + 0.02, z]} r={[0, a, 0]} c="#a87040" cast={false} />; })}
      {/* cabelos que pendem embaixo */}
      {hair > 0.02 ? Array.from({ length: 18 }, (_, i) => { const x = (rnd(i * 29 + seed) - 0.5) * w * 0.95, z = (rnd(i * 31 + seed) - 0.5) * d * 0.95, L = (0.3 + 0.6 * rnd(i * 37 + seed)) * hair, sw = 0.25 * Math.sin(t * 2.2 + i); return <Cyl key={i} rt={0.03} rb={0.012} h={L} p={[x + Math.sin(sw) * L * 0.5, -h / 2 - L / 2 * Math.cos(sw), z]} r={[0, 0, sw]} c={i % 2 ? "#8a5a30" : "#a06a38"} seg={4} cast={false} />; }) : null}
    </G>
  );
};
/** seta chapada de frente para a câmera (lição do E32: o cone de 3 lados visto de lado lia ao contrário); ang = direção no plano xy */
const FArrow: React.FC<{ p: V3; ang: number; s?: number; c?: string; k?: number }> = ({ p, ang, s = 1, c = "#ffd400", k = 1 }) => k <= 0.01 ? null : (
  <G p={p} r={[0, 0, ang - PI / 2]} sc={[s * k, s * k, s * k * 0.15]}>
    <Cone rad={0.36} h={0.5} seg={4} r={[0, PI / 4, 0]} p={[0, 0.25, 0]} c={c} o={{ emissive: c, ei: 0.5 }} cast={false} />
    <Box s={[0.18, 0.55, 0.18]} p={[0, -0.27, 0]} c={c} o={{ emissive: c, ei: 0.5 }} cast={false} />
  </G>
);
const Splash: React.FC<{ p: V3; t: number; a: number; n?: number; s?: number }> = ({ p, t, a, n = 10, s = 1 }) => {
  const sp = t - a; if (sp <= 0 || sp > 0.7) return null;
  return <G p={p}>{Array.from({ length: n }, (_, i) => { const ang = (i / n) * 2 * PI, v = (1.2 + rnd(i) * 1.2) * s, vy = (2.2 + 1.6 * rnd(i + 5)) * s, y = vy * sp - 6 * sp * sp; return y > -0.05 ? <Sph key={i} rad={0.07 * s} p={[Math.cos(ang) * v * sp, y, Math.sin(ang) * v * sp]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.7 }} ws={6} hs={4} cast={false} /> : null; })}</G>;
};

// ================================================================ F: o piso dourado do quadro zero e do último plano
export const FLF = 0.42;
const FDISCS: [number, number, number][] = [[0.6, -0.6, 3.8], [-3.4, -4.6, 3.6], [-9.0, -10.0, 9.5]];
export const FZ_W: V3 = [0, FLF, 0], FZ_YAW = 1.05, FZ_SC = 1.3;
export const FZ_CAM: V3 = [0.32, FLF + 1.2, 6.0], FZ_LOOK: V3 = [0.32, FLF + 1.2 + 6.0 * Math.tan((8 * PI) / 180), 0];
/** o gesto de jogar a braçada: segura no peito → recua → lança (solta em REL) → braços à frente, baixando devagar. tl = tempo local. */
const REL = -0.2;
export const throwPose = (tl: number): Pose => {
  let rx: number, el: number, lean: number, hx = 0.06;
  if (tl < -1.15) { const s = Math.sin(tl * 3.2); rx = -0.55 + 0.04 * s; el = 1.0; lean = 0.03; }
  else if (tl < -0.62) { const u = sstep(prog(tl, -1.15, -0.62)); rx = lerp(-0.55, -0.4, u); el = lerp(1.0, 0.85, u); lean = lerp(0.03, -0.12, u); hx = lerp(0.06, -0.04, u); } // E33 v3: recuo menor (o feixe descia para dentro da saia)
  else if (tl < REL + 0.02) { const u = sstep(prog(tl, -0.62, REL + 0.02)); rx = lerp(-0.4, -1.42, u); el = lerp(0.85, 0.12, u); /* E33 v4: começa onde o recuo terminou (na v3f o braço saltava num quadro) */ lean = lerp(-0.12, 0.15, u); hx = lerp(-0.04, 0.08, u); }
  else { const u = sstep(prog(tl, REL + 0.02, 1.8)); rx = lerp(-1.42, -0.6, u); el = lerp(0.12, 0.45, u); lean = lerp(0.15, 0.04, u); hx = 0.08; }
  return { l: A_(rx, -0.2, el), r: A_(rx + 0.04, 0.2, el), hx, hy: -0.05, hz: 0, lean, hop: 0 };
};
const FWD: V3 = [Math.sin(FZ_YAW), 0, Math.cos(FZ_YAW)], SIDE: V3 = [Math.cos(FZ_YAW), 0, -Math.sin(FZ_YAW)];
const bundleAt = (tl: number): V3 => {
  const ps = throwPose(tl), a = handOf(FZ_W, FZ_YAW, FZ_SC, ps, -1), b = handOf(FZ_W, FZ_YAW, FZ_SC, ps, 1);
  return [(a[0] + b[0]) / 2 + FWD[0] * 0.5, (a[1] + b[1]) / 2 + 0.1, (a[2] + b[2]) / 2 + FWD[2] * 0.5]; // E33 v3: feixe à frente da saia
};
const NTHR = 64, G_ = 7;
/** as varas da braçada: presas no feixe antes de REL, voando depois, deitadas no piso quando pousam */
const stickAt = (tl: number, i: number): { a: V3; b: V3; c: string } => {
  const u = (rnd(i * 3 + 1) - 0.5) * 0.5 * FZ_SC, v = (rnd(i * 3 + 2) - 0.66) * 0.34 * FZ_SC, al = (rnd(i * 3 + 3) - 0.3) * 0.6, L = (0.75 + 0.9 * rnd(i * 5 + 4)) * FZ_SC * 0.8;
  const jy = (rnd(i * 7 + 5) - 0.5) * 0.6, p0 = -0.08 + (rnd(i * 7 + 6) - 0.5) * 0.6, spin = 0.5 + 1.3 * rnd(i * 7 + 12);
  const c = rnd(i * 11 + 7) < 0.45 ? FRESH : rnd(i * 11 + 8) < 0.5 ? FRESH2 : GOLD3;
  const hor: V3 = [FWD[0] * Math.cos(jy) + SIDE[0] * Math.sin(jy), 0, FWD[2] * Math.cos(jy) + SIDE[2] * Math.sin(jy)];
  const held = (tt: number): V3 => { const bc = bundleAt(tt); return [bc[0] + SIDE[0] * u + FWD[0] * al, bc[1] + v, bc[2] + SIDE[2] * u + FWD[2] * al]; };
  let ctr: V3, pitch = p0;
  if (tl < REL) ctr = held(tl);
  else {
    const c0 = held(REL), vf = 2.2 + 1.6 * rnd(i * 13 + 9), vy = -0.7 + 1.8 * rnd(i * 13 + 10), vs = (rnd(i * 13 + 11) - 0.5) * 1.8, yf = FLF + 0.035;
    const tau = tl - REL, tLand = (vy + Math.sqrt(vy * vy + 2 * G_ * Math.max(0, c0[1] - yf))) / G_, tt = Math.min(tau, tLand);
    ctr = [c0[0] + (FWD[0] * vf + SIDE[0] * vs) * tt, Math.max(yf, c0[1] + vy * tt - 0.5 * G_ * tt * tt), c0[2] + (FWD[2] * vf + SIDE[2] * vs) * tt];
    pitch = tau >= tLand ? 0 : clamp(p0 - spin * tau, -0.7, 0.6);
  }
  const d: V3 = [hor[0] * Math.cos(pitch), Math.sin(pitch), hor[2] * Math.cos(pitch)];
  return { a: [ctr[0] - d[0] * L / 2, ctr[1] - d[1] * L / 2, ctr[2] - d[2] * L / 2], b: [ctr[0] + d[0] * L / 2, ctr[1] + d[1] * L / 2, ctr[2] + d[2] * L / 2], c };
};
const ThrownReeds: React.FC<{ tl: number }> = ({ tl }) => (
  <G>{Array.from({ length: NTHR }, (_, i) => { const s = stickAt(tl, i), x = pipeXf(s.a, s.b); return <Cyl key={i} rt={0.036} rb={0.026} h={x.len} p={x.p} r={x.r} c={s.c} seg={5} cast={false} />; })}</G>
);
const FloorF: React.FC<{ tl: number }> = ({ tl }) => {
  const ps = throwPose(tl);
  return (
    <G>
      <Lake />
      <Glints t={tl + 100} x={[-30, 40]} z={[-70, -5]} n={40} s={1.2} />
      {FDISCS.map(([x, z, r], i) => (
        <G key={i}>
          <Cyl rt={r} h={0.36} p={[x, FLF - 0.18 - i * 0.006, z]} c={GOLD} seg={40} o={{ rough: 1 }} />
          <Cyl rt={r * 1.004} h={0.2} p={[x, 0.02, z]} c={SOAK} seg={40} o={{ rough: 1 }} cast={false} />
        </G>
      ))}
      <Straws id="F-floor" gen={() => FDISCS.flatMap(([x, z, r], k) => discStraws(x, z, r * 0.97, FLF - k * 0.006, k === 2 ? 700 : 320, 50 + k * 1000, k === 0 ? 0.25 : 0.05))} />
      <Straws id="F-rim" gen={() => FDISCS.flatMap(([x, z, r], k) => rimStraws(r, 0.04, FLF - 0.04, 140, 7 + k * 300).map((s) => ({ ...s, p: [s.p[0] + x, s.p[1], s.p[2] + z] as V3 })))} />
      <ReedHouse p={[-2.75, FLF, -10]} yaw={0.4} w={1.6} d={1.4} h={1.1} />
      <ReedBand id="F" x={[-60, 60]} z={[-120, -90]} n={160} h={[2, 3.5]} />
      <Uru p={FZ_W} yaw={FZ_YAW} pose={ps} t={tl} sc={FZ_SC} />
      <ThrownReeds tl={tl} />
    </G>
  );
};

// ================================================================ I: a ilha inteira no lago
export const RI = 7, FLI = 0.5;
/** a ilha boia (um pouco sempre; balança forte em «flota») */
export const bobI = (t: number) => {
  const a = T.flota - 0.05, k = t >= a ? 0.2 * Math.exp(-2.6 * (t - a)) * Math.sin(8.5 * (t - a)) : 0;
  return 0.025 * Math.sin(t * 1.6) + k;
};
/** a ilha vai embora em «se va flotando» (sai do quadro à direita) e ⏪ volta */
export const T_GO = T.seVa + 0.08, T_BACK = T.flotandoEnd - 0.08, T_HOME = T.flotandoEnd + 0.38;
export const driftI = (t: number) => (t < T_GO || t >= T_HOME ? 0 : t < T_BACK ? 24 * prog(t, T_GO, T_BACK) ** 2 : 24 * (1 - sstep(prog(t, T_BACK, T_HOME))));
/** corda presa: 1 = presa e esticada, 0 = solta caída na água */
export const ropeHeld = (t: number) => (t < T.seVa ? 1 : t < T_BACK ? 1 - ease(t, T.seVa, T.seVa + 0.3) : ease(t, T_BACK, T_HOME));
export const ROPE_I = [{ a: PI * 0.62, out: 2.3 }, { a: PI * 1.25, out: 2.2 }, { a: PI * 0.3, out: 2.2 }];
export const I_W: V3 = [-0.6, FLI, 1.6], I_M: V3 = [-2.4, FLI, 0.6], I_K: V3 = [2.0, FLI, 2.2], I_POT: V3 = [0.9, FLI, 0.9];
export const I_H1: V3 = [-2.4, FLI, -1.9], I_H2: V3 = [2.6, FLI, -2.9];
const IslandI: React.FC<{ t: number }> = ({ t }) => {
  const dx = driftI(t), yb = bobI(t), last = t >= C6, fam = true;
  const wPose = last ? wave(t, 0.3) : t >= C2 && t < T.laBase ? stir(t) : idle(t, 0.1), mPose = last ? wave(t, 0) : idle(t + 1.3, 0.05), kPose = last ? wave(t, 0.7) : t >= T.piso1 - 0.05 && t < T.piso1 + 0.9 ? { ...idle(t + 2.1, -0.2), hop: 0.32 * Math.abs(Math.sin((t - T.piso1 + 0.05) * PI / 0.45)), l: A_(0, -1.2, 0.2), r: A_(0, 1.2, 0.2) } : idle(t + 2.1, -0.15);
  const ring = (i: number) => prog(t, T.flota + 0.05 + i * 0.3, T.flota + 1.4 + i * 0.3);
  const mark = t >= T.hundirse - 0.05 && t < T.laBase ? grow(t, T.hundirse - 0.05, 0.3) : 0;
  return (
    <G>
      <Lake />
      <Glints t={t} x={[-40, 40]} z={[-60, 20]} n={50} s={1.2} />
      <Andes list={[[-160, -380, 120, 70], [0, -420, 150, 90], [170, -390, 120, 66], [330, -420, 150, 80], [-330, -400, 130, 70]]} base={-6} />
      <ReedBand id="I" x={[-34, 34]} z={[-32, -15]} n={260} />
      <ReedBand id="I2" x={[16, 34]} z={[-15, 12]} n={120} />
      {[0, 1, 2].map((i) => <Ring key={i} p={[dx, 0.04, 0]} k={ring(i)} r0={RI + 0.2} r1={RI + 4.5} />)}
      {/* cordas da âncora: da borda para dentro d'água (a da esquerda solta em «se va») */}
      {ROPE_I.map((r, i) => {
        const top: V3 = [dx + Math.cos(r.a) * (RI - 0.25), FLI - 0.05 + yb, Math.sin(r.a) * (RI - 0.25)], wat: V3 = [Math.cos(r.a) * (RI + r.out), -0.3, Math.sin(r.a) * (RI + r.out)];
        const hk = i === 0 ? ropeHeld(t) : 1, end: V3 = [lerp(wat[0] - Math.cos(r.a) * 0.6, top[0], hk), lerp(0.03, top[1], hk), lerp(wat[2] - Math.sin(r.a) * 0.6, top[2], hk)];
        return <G key={i}><Pipe a={wat} b={end} rad={0.075} c="#c9a86a" seg={6} cast={false} />{hk > 0.9 ? <Cyl rt={0.11} h={0.5} p={[top[0], top[1] + 0.12, top[2]]} c="#8a6236" seg={6} /> : null}</G>;
      })}
      <G p={[dx, yb, 0]}>
        <Cyl rt={RI} h={0.32} p={[0, FLI - 0.16, 0]} c={GOLD} seg={48} o={{ rough: 1 }} />
        <Cyl rt={RI * 1.003} h={0.22} p={[0, 0.07, 0]} c={SOAK} seg={48} o={{ rough: 1 }} />
        <Cyl rt={RI * 0.99} h={0.5} p={[0, -0.25, 0]} c={ROT} seg={48} cast={false} />
        <Straws id="I-floor" gen={() => discStraws(0, 0, RI * 0.97, FLI, 900, 11, 0.04)} />
        <Straws id="I-rim" gen={() => rimStraws(RI, 0.0, FLI - 0.03, 260, 3)} />
        {/* linha d'água marcada (amarela tracejada) em «hundirse» */}
        {mark > 0 ? Array.from({ length: 56 }, (_, i) => { const a = (i / 56) * 2 * PI; return <Box key={i} s={[0.06, 0.07, 0.42]} p={[Math.cos(a) * (RI + 0.06), 0.03, Math.sin(a) * (RI + 0.06)]} r={[0, -a, 0]} sc={[1, mark, 1]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.6 }} cast={false} />; }) : null}
        <ReedHouse p={I_H1} yaw={0.3} />
        <ReedHouse p={I_H2} yaw={-0.4} w={2.0} d={1.7} h={1.4} />
        <Pot p={I_POT} t={t} />
        <ReedBoat p={[Math.cos(-0.35) * (RI + 1.0), -0.02, Math.sin(-0.35) * (RI + 1.0)]} yaw={0.35 - PI / 2} />
        {/* feixes de totora cortada no piso */}
        {[[3.6, 1.6, 0.4], [4.1, 1.1, 0.5], [-4.3, 1.6, -0.3]].map(([x, z, a], i) => <G key={i} p={[x, FLI + 0.18, z]} r={[0, a, PI / 2]}><Cyl rt={0.2} h={1.6} c={i % 2 ? GOLD3 : FRESH} seg={8} /><Cyl rt={0.21} h={0.06} p={[0, 0.3, 0]} c="#8a6224" seg={8} cast={false} /><Cyl rt={0.21} h={0.06} p={[0, -0.3, 0]} c="#8a6224" seg={8} cast={false} /></G>)}
        {fam ? <>
          <Uru p={I_W} yaw={last ? 0.1 : Math.atan2(I_POT[0] - I_W[0], I_POT[2] - I_W[2])} pose={wPose} t={t} sc={1.0} />
          <Person p={I_M} yaw={last ? 0.25 : 0.6} pose={mPose} t={t} c={MAN} sc={1.05} />
          <Person p={I_K} yaw={last ? -0.15 : -0.5} pose={kPose} t={t} c={KID} sc={0.74} />
        </> : null}
      </G>
      {/* uma ilha vizinha ao fundo (as ilhas são muitas) */}
      <G p={[-24, 0.02 * Math.sin(t * 1.3), -40]}>
        <Cyl rt={5} h={0.5} p={[0, 0.2, 0]} c={GOLD} seg={32} /><Cyl rt={5.02} h={0.2} p={[0, 0.0, 0]} c={SOAK} seg={32} cast={false} />
        <ReedHouse p={[0, 0.45, 0]} yaw={0.5} simple /><ReedHouse p={[2.6, 0.45, 1.2]} yaw={-0.3} simple s={0.8} />
      </G>
      <G p={[30, 0, -60]}><Cyl rt={4} h={0.5} p={[0, 0.2, 0]} c={GOLD2} seg={28} /><ReedHouse p={[0, 0.45, 0]} yaw={-0.4} simple /></G>
    </G>
  );
};

// ================================================================ S: a ilha em CORTE (face cortada em z = 0, a água da frente translúcida)
export const RS = 5.6, LH = 0.34, BASE_TOP = -1.0, BASE_H = 1.9, MUD_Y = -10.5;
type Lay = { b: number; d: number; dir: 0 | 1; fresh?: boolean };
const BIG = 1e9;
/** as camadas do piso por trecho (de baixo para cima): b = pousa, d = começa a se desfazer */
export const layersAt = (t: number): Lay[] => {
  if (t < C5) return [0, 1, 2, 3, 4].map((i) => ({ b: -1, d: BIG, dir: (i % 2) as 0 | 1 }));
  if (t < T.porEso) return [
    { b: TLAYER[0], d: T.pudre3, dir: 0 }, { b: TLAYER[1], d: T.pudre4, dir: 1 }, { b: TLAYER[2], d: BIG, dir: 0 }, { b: TLAYER[3], d: BIG, dir: 1 }, { b: TLAYER[4], d: BIG, dir: 0 },
    { b: T.nueva - 0.05, d: BIG, dir: 1, fresh: true }, { b: T.arriba - 0.05, d: BIG, dir: 0, fresh: true },
  ];
  return [
    ...[0, 1, 2, 3, 4].map((i) => ({ b: -1, d: i < 4 ? TNEW[i] - 0.5 : BIG, dir: (i % 2) as 0 | 1 })),
    ...TNEW.map((a, i) => ({ b: a, d: BIG, dir: ((i + 1) % 2) as 0 | 1, fresh: true })),
  ];
};
export const FALL = 0.42;
export const occ = (t: number, L: Lay) => (t < L.b ? 0 : 1 - ease(t, L.d + 0.3, L.d + 0.75));
/** topo do piso agora (para a linha de nível e as setas) */
export const stackTop = (t: number) => BASE_TOP + layersAt(t).reduce((s, L) => s + occ(t, L) * LH, 0);
const colByY = (yc: number) => (yc > 0.15 ? GOLD : yc > -0.35 ? qcol(GOLD2, "#c47a2c", (0.15 - yc) / 0.5) : qcol("#c47a2c", "#7a4018", (-0.35 - yc) / 0.6));
const LayerFace: React.FC<{ dir: 0 | 1; col: string; seed: number }> = ({ dir, col, seed }) => {
  const dark = qcol(col, "#000000", 0.35), lite = qcol(col, "#ffffff", 0.18);
  return (
    <G>
      <Cyl rt={RS} h={LH - 0.012} p={[0, LH / 2, 0]} c={col} seg={36} ts={PI / 2} tl={PI} o={{ rough: 1 }} />
      <Box s={[2 * RS, LH - 0.012, 0.05]} p={[0, LH / 2, -0.025]} c={col} o={{ rough: 1 }} />
      {dir === 0
        ? [0.25, 0.5, 0.75].map((f, k) => <Box key={k} s={[2 * RS - 0.2 - 0.3 * rnd(k + seed), 0.028, 0.02]} p={[(rnd(k * 3 + seed) - 0.5) * 0.2, LH * f, 0.006]} c={k % 2 ? dark : lite} cast={false} />)
        : Array.from({ length: 22 }, (_, k) => <Cyl key={k} rt={0.075} h={0.02} p={[-RS + 0.26 + k * ((2 * RS - 0.5) / 21), LH * (0.32 + 0.36 * (k % 2)), 0.006]} r={[PI / 2, 0, 0]} c={k % 3 ? lite : dark} seg={8} cast={false} />)}
    </G>
  );
};
/** o piso em camadas: cada uma pousa (cai de cima), ocupa a vaga e, quando apodrece, escurece, encolhe e some (a pilha desce) */
const Stack: React.FC<{ t: number }> = ({ t }) => {
  const L = layersAt(t), out: React.ReactNode[] = [];
  let y = BASE_TOP, topY = BASE_TOP, topI = -1;
  L.forEach((ly, i) => { if (occ(t, ly) > 0.5) topI = i; });
  L.forEach((ly, i) => {
    const o = occ(t, ly), falling = t >= ly.b - FALL && t < ly.b;
    if (o <= 0.001 && !falling) { return; }
    let yy = y;
    if (falling) { const u = prog(t, ly.b - FALL, ly.b); yy = y + 7.0 * (1 - u) * (1 - u); }
    const dis = ly.d < BIG ? prog(t, ly.d, ly.d + 0.7) : 0, extra = i === 0 && t >= T.abajo1 - 0.3 && t < C2 ? ease(t, T.agua, T.pudre1End + 0.3) * 0.85 : 0;
    let col = colByY(yy + LH / 2);
    if (ly.fresh && t >= ly.b - FALL) col = qcol(FRESH, col, prog(t, ly.b + 0.4, ly.b + 1.6));
    if (extra > 0) col = qcol(col, ROT, extra);
    if (dis > 0) col = qcol(col, ROT, Math.min(1, dis * 2));
    const sy = dis > 0 ? Math.max(0.02, 1 - ease(t, ly.d + 0.3, ly.d + 0.75)) : 1;
    out.push(
      <G key={i} p={[0, yy, 0]} sc={[1, sy, 1]}>
        <LayerFace dir={ly.dir} col={col} seed={i * 7} />
        {i === topI && !falling ? <Straws id="S-top" gen={() => discStraws(0, -2.4, 2.6, LH - 0.01, 260, 77).filter((s) => s.p[2] < -0.2)} /> : null}
      </G>,
    );
    // farelos escuros que afundam enquanto a camada se desfaz
    if (dis > 0 && dis < 1) out.push(<G key={"f" + i}>{Array.from({ length: 12 }, (_, k) => { const u = prog(t, ly.d + 0.15 + 0.03 * k, ly.d + 1.0 + 0.03 * k); return u > 0 && u < 1 ? <Box key={k} s={[0.16, 0.06, 0.06]} p={[-RS + 0.5 + k * 0.9, yy + LH / 2 - u * 1.6, 0.12]} r={[0, 0, k + u * 3]} c={ROT} cast={false} /> : null; })}</G>);
    y += o * LH; topY = Math.max(topY, y);
  });
  return <G>{out}</G>;
};
/** a base: blocos de raízes enredadas (cortados e atados), em corte */
const BaseSection: React.FC<{ t: number; glow: number }> = ({ t, glow }) => {
  const c = glow > 0 ? qcol(ROOT, "#d8944a", glow) : ROOT;
  return (
    <G p={[0, BASE_TOP - BASE_H, 0]}>
      <Cyl rt={RS - 0.1} h={BASE_H} p={[0, BASE_H / 2, 0]} c={ROOT3} seg={36} ts={PI / 2} tl={PI} o={{ rough: 1 }} />
      <Box s={[2 * RS - 0.2, BASE_H, 0.05]} p={[0, BASE_H / 2, -0.025]} c={c} o={{ rough: 1 }} />
      {Array.from({ length: 46 }, (_, i) => { const x = (rnd(i * 7 + 3) - 0.5) * (2 * RS - 0.5), y = 0.15 + rnd(i * 11 + 4) * (BASE_H - 0.3), a = rnd(i * 13 + 5) * PI, L = 0.3 + 0.55 * rnd(i + 6); return <Box key={i} s={[L, 0.045, 0.02]} p={[x, y, 0.008]} r={[0, 0, a]} c={i % 3 ? "#d09a58" : "#e2b06a"} cast={false} />; })}
      {[-RS / 2, 0, RS / 2].map((x, i) => <G key={i}><Box s={[0.12, BASE_H + 0.06, 0.04]} p={[x, BASE_H / 2, 0.02]} c={ROPE} cast={false} /><Box s={[0.5, 0.08, 0.04]} p={[x, BASE_H * 0.3, 0.03]} r={[0, 0, 0.5]} c={ROPE} cast={false} /><Box s={[0.5, 0.08, 0.04]} p={[x, BASE_H * 0.7, 0.03]} r={[0, 0, -0.5]} c={ROPE} cast={false} /></G>)}
      {Array.from({ length: 30 }, (_, i) => { const x = (rnd(i * 29 + 1) - 0.5) * (2 * RS - 0.6), L = 0.35 + 0.7 * rnd(i * 31 + 2), sw = 0.25 * Math.sin(t * 2 + i), z = -0.1 - 2.4 * rnd(i * 37 + 3); return <Cyl key={i} rt={0.035} rb={0.012} h={L} p={[x + Math.sin(sw) * L / 2, -L / 2 * Math.cos(sw), z]} r={[0, 0, sw]} c={i % 2 ? "#8a5a30" : "#a06a38"} seg={4} cast={false} />; })}
      {glow > 0 ? [[0, BASE_H + 0.04, 2 * RS + 0.1, 0.09], [0, -0.04, 2 * RS + 0.1, 0.09]].map(([x, y, w, h], i) => <Box key={i} s={[w, h, 0.05]} p={[x, y, 0.06]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.9, opacity: q05(glow) }} cast={false} />) : null}
      {glow > 0 ? [-1, 1].map((sd) => <Box key={sd} s={[0.09, BASE_H + 0.16, 0.05]} p={[sd * (RS + 0.02), BASE_H / 2, 0.06]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.9, opacity: q05(glow) }} cast={false} />) : null}
    </G>
  );
};
/** as estacas: descem no lodo a cada golpe (três golpes cada) */
export const STAKES: V3[] = [[8.4, 0, -0.7], [9.9, 0, -2.6]];
const stakeDrive = (t: number, k: number) => {
  if (t < C4 || t >= T.siNo) return 1;
  let n = 0; for (let j = 0; j < 3; j++) n += ease(t, THIT(k * 3 + j), THIT(k * 3 + j) + 0.08); return n / 3;
};
export const stakeTop = (t: number, k: number): V3 => [STAKES[k][0], MUD_Y + lerp(2.0, 0.75, stakeDrive(t, k)), STAKES[k][2]];
export const ropeA = (k: number): V3 => [RS - 0.4 - 0.5 * k, BASE_TOP - BASE_H + 0.35, -0.7 - 1.6 * k];
const Section: React.FC<{ t: number }> = ({ t }) => {
  const glow = t >= T.laBase && t < C3 ? 0.55 + 0.45 * Math.sin((t - T.base) * 9) * (t >= T.base ? 1 : 0) : 0;
  const rotting = t < C2 ? ease(t, T.agua, T.pudre1) : t >= T.lo && t < T.ese3 ? 1 : 0.4;
  const nb = 16;
  return (
    <G>
      <SkyG a="#1f5fc8" b="#4a92e6" c="#9fd0f6" />
      {/* lago atrás da face (translúcido para ver o que afunda) e o fundo azul-escuro */}
      <Lake z0={-0.4} o={0.9} />
      <Glints t={t} x={[-40, 40]} z={[-60, -2]} n={30} />
      <Quad w={260} h={20} p={[0, -10, -40]} c={DEEP} o={{ emissive: DEEP, ei: 0.75 }} recv={false} />
      <Box s={[160, -MUD_Y + 0.3, 0.04]} p={[0, MUD_Y / 2 - 0.15, -6.2]} c={DEEP} o={{ opacity: 0.6, emissive: DEEP, ei: 0.5, depthWrite: false }} cast={false} recv={false} />
      <Andes list={[[-120, -380, 110, 66], [40, -420, 150, 90], [200, -390, 120, 70], [-280, -420, 130, 80]]} base={-6} />
      <ReedBand id="S" x={[-40, 40]} z={[-60, -30]} n={160} />
      {/* lodo do fundo, em corte */}
      <Box s={[120, 4, 40]} p={[0, MUD_Y - 2, -20]} c={MUD} o={{ rough: 1 }} />
      {[MUD_Y - 0.6, MUD_Y - 1.3, MUD_Y - 2.1].map((y, i) => <Box key={i} s={[120, 0.12, 0.04]} p={[0, y, 0.01]} c={i % 2 ? MUD2 : MUD3} cast={false} />)}
      {Array.from({ length: 16 }, (_, i) => <Sph key={i} rad={0.18 + 0.12 * rnd(i)} p={[-14 + i * 2.2, MUD_Y + 0.05, -0.5 - 3 * rnd(i + 4)]} sc={[1.3, 0.6, 1]} c={i % 2 ? MUD3 : MUD2} ws={6} hs={4} cast={false} />)}
      {/* o piso em camadas e a base de raízes */}
      <Stack t={t} />
      <BaseSection t={t} glow={glow} />
      {/* cordas da base até as estacas e as estacas no lodo */}
      {STAKES.map((s, k) => { const tp = stakeTop(t, k); return <G key={k}>
        <Pipe a={ropeA(k)} b={[tp[0], tp[1] - 0.15, tp[2]]} rad={0.06} c={ROPE} seg={6} cast={false} />
        <Cyl rt={0.17} h={2.4} p={[tp[0], tp[1] - 1.2, tp[2]]} c="#d8a464" seg={8} /><Cone rad={0.17} h={0.4} seg={8} p={[tp[0], tp[1] - 2.6, tp[2]]} r={[PI, 0, 0]} c="#d8a464" cast={false} />
        <Cyl rt={0.14} h={0.1} p={[tp[0], tp[1] - 0.2, tp[2]]} c={ROPE} seg={7} cast={false} />
      </G>; })}
      {/* golpe: estrela branca no topo e nuvem de lama no pé da estaca */}
      {Array.from({ length: 6 }, (_, j) => {
        const k = Math.floor(j / 3), a = THIT(j), sp = t - a; if (sp < 0 || sp > 0.9 || t < C4 || t >= T.siNo) return null;
        const tp = stakeTop(t, k);
        return <G key={j}>
          {sp < 0.16 ? Array.from({ length: 7 }, (_, q) => { const ang = (q / 7) * 2 * PI; return <Box key={q} s={[0.5, 0.07, 0.07]} p={[tp[0] + Math.cos(ang) * 0.45, tp[1] + Math.sin(ang) * 0.45, tp[2] + 0.4]} r={[0, 0, ang]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1 }} cast={false} />; }) : null}
          {Array.from({ length: 8 }, (_, q) => { const ang = (q / 8) * PI, r = 0.3 + 1.1 * Math.sqrt(sp), s = Math.max(0.001, 0.3 * (1 - sp / 0.9)); return <Sph key={q} rad={1} p={[tp[0] + Math.cos(ang) * r, MUD_Y + 0.15 + Math.sin(ang) * r * 0.45, tp[2] + 0.5]} sc={s} c="#7a5434" o={{ rough: 1 }} ws={7} hs={5} cast={false} />; })}
        </G>;
      })}
      {/* bolhas do capim que apodrece (sobem pela face até a superfície) */}
      {Array.from({ length: nb }, (_, i) => {
        const per = 1.6 + rnd(i) * 0.8, u = fract(t / per + rnd(i + 3)), on = rotting * (i < nb * (0.35 + 0.65 * rotting) ? 1 : 0); if (on <= 0.05) return null;
        const y0 = BASE_TOP + 0.15 + 0.3 * rnd(i + 5), y = lerp(y0, -0.05, u), x = -RS + 0.4 + (2 * RS - 0.8) * rnd(i + 9) + 0.08 * Math.sin(t * 5 + i);
        return <Sph key={i} rad={0.07 + 0.06 * rnd(i + 2)} p={[x, y, 0.16]} c="#dff2ff" o={{ opacity: 0.85, emissive: "#bfe4ff", ei: 0.5, depthWrite: false }} ws={7} hs={5} cast={false} />;
      })}
      {/* a água da frente (vidro do aquário): só abaixo da superfície; a linha branca da superfície */}
      <Box s={[120, 13.5, 0.04]} p={[0, -6.75, 0.32]} c="#3a9af0" o={{ opacity: 0.12, emissive: "#3a9af0", ei: 0.3, depthWrite: false }} cast={false} recv={false} />
      <Box s={[120, 0.07, 0.4]} p={[0, 0.0, 0.14]} c="#e8f6ff" o={{ opacity: 0.9, emissive: "#ffffff", ei: 0.6 }} cast={false} />
      <SectionMarks t={t} />
    </G>
  );
};
/** setas ↓ (a de baixo apodrece) e ↑ (camada nova em cima); linha de nível do piso com o ✔ no fim (só nos planos do corte) */
const SectionMarks: React.FC<{ t: number }> = ({ t }) => {
  const dn = (a: number) => (t >= a && t < a + 1.3 ? grow(t, a, 0.25) : 0), up = (a: number) => (t >= a - 0.35 && t < a + 1.1 ? grow(t, a - 0.35, 0.25) : 0);
  const top0 = BASE_TOP + 5 * LH, level = t >= T.sePudre4 && t < T.ese3 ? grow(t, T.sePudre4 + 0.1, 0.3) : t >= T.porEso ? grow(t, T.porEso + 0.15, 0.3) : 0;
  const bob = 0.12 * Math.sin(t * 9);
  return (
    <G>
      {[T.pudre3, T.pudre4].map((a, i) => <FArrow key={"d" + i} p={[i ? -1.2 : -2.4, BASE_TOP - 0.55 - bob, 0.5]} ang={-PI / 2} s={1.1} c="#ff8a3a" k={dn(a)} />)}
      {[T.nueva, T.arriba].map((a, i) => <FArrow key={"u" + i} p={[i ? 1.2 : -0.8, top0 + 0.55 + bob, 0.5]} ang={PI / 2} s={1.1} c="#5cff7a" k={up(a)} />)}
      {level > 0 ? Array.from({ length: 16 }, (_, i) => <Box key={i} s={[0.5, 0.06, 0.04]} p={[-RS - 0.2 + i * 0.78, top0 + 0.02, 0.46]} sc={[level, 1, 1]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.7 }} cast={false} />) : null}
    </G>
  );
};

// ================================================================ R: a coluna d'água (o bloco de raízes)
export const R_MUD = -7.0, BW = 2.0, BH = 1.5, BD = 1.8;
/** o bloco: no lodo, sobe depois da foto f-1 (em «enredadas») até boiar em «grueso»; afunda com as mãos e volta («solitos») */
export const blockY = (t: number) => {
  const yFloat = -BH / 2 + 0.38, y0 = R_MUD + BH / 2 - 0.25;
  if (t < T.flotan) { const u = ease(t, T.enredadas + 0.05, T.gruesoEnd - 0.2); const bob = t > T.gruesoEnd - 0.2 ? 0.1 * Math.exp(-3 * (t - T.gruesoEnd + 0.2)) * Math.sin(9 * (t - T.gruesoEnd + 0.2)) : 0; return lerp(y0, yFloat, u) + bob; }
  const pd = ease(t, T.flotan + 0.15, T.solitos + 0.05), pu = t >= T.solitos + 0.18 ? 1 - Math.exp(-4 * (t - T.solitos - 0.18)) * Math.cos(7 * (t - T.solitos - 0.18)) : 0;
  return yFloat - 0.95 * pd + 0.95 * (t >= T.solitos + 0.18 ? pu : 0) + 0.03 * Math.sin(t * 2.2);
};
export const B_POS: V3 = [0.25, 0, -1.0];
export const corkY = (t: number) => -0.12 + 0.07 * Math.sin((t - T.corcho) * 7) * Math.exp(-1.2 * Math.max(0, t - T.corcho)) + 0.03 * Math.sin(t * 2.2);
/** a balsa: o bloco grande é serrado em dois em «cortan», as metades se afastam, e são atadas (com um terceiro) em «atan … otros» */
const SAW_Z = -2.65;
const Water3: React.FC<{ t: number; o?: number }> = ({ t, o = 0.82 }) => (
  <G>
    <SkyG a="#1f5fc8" b="#4a92e6" c="#9fd0f6" />
    <Lake z0={-0.4} o={o} />
    <Glints t={t} x={[-30, 30]} z={[-50, -1]} n={30} />
    <Quad w={240} h={16} p={[0, -8, -36]} c={DEEP} o={{ emissive: DEEP, ei: 0.75 }} recv={false} />
    <Box s={[120, 4, 40]} p={[0, R_MUD - 2, -20]} c={MUD} o={{ rough: 1 }} />
    {[R_MUD - 0.6, R_MUD - 1.3].map((y, i) => <Box key={i} s={[120, 0.12, 0.04]} p={[0, y, 0.01]} c={i % 2 ? MUD2 : MUD3} cast={false} />)}
    {Array.from({ length: 12 }, (_, i) => <Sph key={i} rad={0.18 + 0.12 * rnd(i)} p={[-10 + i * 1.9, R_MUD + 0.05, -0.5 - 3 * rnd(i + 4)]} sc={[1.3, 0.6, 1]} c={i % 2 ? MUD3 : MUD2} ws={6} hs={4} cast={false} />)}
    {/* totora crescendo do fundo, ao lado */}
    {Array.from({ length: 9 }, (_, i) => <Reed key={i} p={[-5.6 + (i % 3) * 0.5 + rnd(i) * 0.3, R_MUD, -1.2 - Math.floor(i / 3) * 0.8]} h={8.6 + rnd(i + 2) * 1.6} t={t} seed={i * 1.37} />)}
    {Array.from({ length: 7 }, (_, i) => <Reed key={"b" + i} p={[5.4 + (i % 3) * 0.55, R_MUD, -1.4 - Math.floor(i / 3) * 0.9]} h={8.4 + rnd(i + 5) * 1.8} t={t} seed={i * 2.11 + 4} />)}
    <Box s={[160, -R_MUD + 0.3, 0.04]} p={[0, R_MUD / 2 - 0.15, -5.6]} c={DEEP} o={{ opacity: 0.6, emissive: DEEP, ei: 0.5, depthWrite: false }} cast={false} recv={false} />
    <Andes list={[[-120, -380, 110, 66], [40, -420, 150, 90], [200, -390, 120, 70]]} base={-6} />
    <ReedBand id="R" x={[-40, 40]} z={[-60, -30]} n={160} />
    <Box s={[120, -R_MUD + 0.2, 0.04]} p={[0, R_MUD / 2, 0.32]} c="#3a9af0" o={{ opacity: 0.12, emissive: "#3a9af0", ei: 0.3, depthWrite: false }} cast={false} recv={false} />
    <Box s={[120, 0.07, 0.4]} p={[0, 0.0, 0.14]} c="#e8f6ff" o={{ opacity: 0.9, emissive: "#ffffff", ei: 0.6 }} cast={false} />
  </G>
);
const Saw: React.FC<{ p: V3; yaw: number; k: number }> = ({ p, yaw, k }) => k <= 0 ? null : (
  <G p={p} r={[0, yaw, 0]}>
    <Box s={[0.12, 0.2, 0.26]} p={[0, 0.12, 0]} c="#7a4a2a" />
    <Box s={[0.02, 0.18, 1.0]} p={[0, -0.02, -0.58]} c="#d6dde4" o={{ metal: 0.4, rough: 0.4 }} />
    {Array.from({ length: 9 }, (_, i) => <Cone key={i} rad={0.03} h={0.06} seg={3} p={[0, -0.13, -0.16 - i * 0.105]} r={[PI, 0, 0]} c="#c4ccd4" cast={false} />)}
  </G>
);
const RiverR: React.FC<{ t: number }> = ({ t }) => {
  const by = blockY(t), raft = t >= T.losCortan;
  if (!raft) {
    const hair = ease(t, T.enredadas - 0.05, T.enredadasEnd), pd = ease(t, T.flotan + 0.15, T.solitos + 0.05), up = t >= T.solitos + 0.18 ? 1 : 0;
    const wp: V3 = [-1.45, 0.26, -1.0], wy = PI / 2 - 0.1;
    const cork = t >= T.corcho - 0.25 ? grow(t, T.corcho - 0.25, 0.3) : 0;
    return (
      <G>
        <Water3 t={t} />
        <RootBlock p={[B_POS[0], by, B_POS[2]]} w={BW} h={BH} d={BD} t={t} seed={3} hair={0.25 + 0.75 * hair} />
        {/* bolhas que escapam quando o bloco sobe */}
        {t < T.flotan ? Array.from({ length: 8 }, (_, i) => { const u = fract(t * 0.9 + i / 8); return u > 0.05 && ease(t, T.enredadas, T.enredadas + 0.3) > 0 ? <Sph key={i} rad={0.07} p={[B_POS[0] - 0.8 + i * 0.22, by + BH / 2 + u * 2.4, 0.15]} c="#dff2ff" o={{ opacity: 0.8, emissive: "#bfe4ff", ei: 0.5, depthWrite: false }} ws={6} hs={4} cast={false} /> : null; }) : null}
        {/* régua «1–2 M» presa ao bloco (só no 3D, depois da foto) */}
        {t >= T.uno - 0.05 && t < T.flotan ? <G p={[B_POS[0] + BW / 2 + 0.28, by, 0.35]} sc={[1, grow(t, T.uno - 0.05, 0.3), 1]}>
          <Box s={[0.09, BH, 0.04]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.6 }} cast={false} />
          {[-1, 1].map((sd) => <Box key={sd} s={[0.36, 0.08, 0.04]} p={[0, sd * BH / 2, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.6 }} cast={false} />)}
        </G> : null}
        {/* «Flotan solitos»: o obreiro na balsa de totora afunda o bloco com as mãos e ele volta */}
        {t >= T.flotan ? <>
          <ReedBoat p={[wp[0], -0.02, wp[2]]} yaw={PI / 2} s={0.8} />
          <Person p={wp} yaw={wy} pose={t < T.solitos + 0.18 ? push(pd) : idle(t, 0.15)} t={t} c={GUIDE} sc={0.95} must />
          {t >= T.solitos + 0.18 && t < T.solitos + 0.9 ? <Splash p={[B_POS[0], 0.05, B_POS[2] + 0.4]} t={t} a={T.solitos + 0.22} n={12} s={0.8} /> : null}
          <Ring p={[B_POS[0], 0.03, B_POS[2]]} k={prog(t, T.solitos + 0.2, T.solitos + 1.2)} r0={1.2} r1={2.6} />
          {cork > 0 ? <G p={[1.62, corkY(t), -0.3]} sc={cork}>
            <Cyl rt={0.24} h={0.36} c="#c8955a" seg={14} /><Cyl rt={0.245} h={0.02} p={[0, 0.18, 0]} c="#b07a42" seg={14} cast={false} />
            {Array.from({ length: 6 }, (_, i) => <Sph key={i} rad={0.025} p={[0.24 * Math.cos(i), -0.1 + 0.04 * i, 0.24 * Math.sin(i)]} c="#8a5a30" ws={4} hs={3} cast={false} />)}
          </G> : null}
          {cork > 0 ? <Ring p={[1.62, 0.03, -0.3]} k={prog(t, T.corcho, T.corcho + 1.0)} r0={0.3} r1={1.0} /> : null}
        </> : null}
      </G>
    );
  }
  // a balsa (do «Los cortan» até o corte da âncora)
  const sep = t < T.cortanEnd ? 0 : t < T.atan ? 0.45 * ease(t, T.cortanEnd - 0.05, T.cortanEnd + 0.25) : 0.45 * (1 - ease(t, T.atan, T.unos + 0.1));
  const c3 = 3.4 - 1.25 * ease(t, T.unos, T.otros);
  const fy = -BH / 2 + 0.38 + 0.03 * Math.sin(t * 2.2), wp: V3 = [0, fy + BH / 2 + 0.01, -1.4], wy = PI;
  const sawK = t >= T.losCortan && t < T.cortanEnd + 0.1 ? 1 : 0, sawX = 0.25 * Math.sin(t * 15);
  const ties = [T.atan + 0.05, T.unos + 0.1, T.otros + 0.05], tieK = (i: number) => grow(t, ties[i], 0.25);
  const dropR = t >= T.ancla1 ? ease(t, T.ancla1 + 0.05, T.ancla1 + 0.45) : 0;
  return (
    <G>
      <Water3 t={t} />
      <RootBlock p={[0, fy, -1.525]} w={2.2} h={BH} d={2.25} t={t} seed={11} />
      <RootBlock p={[0, fy, SAW_Z - 1.125 - sep]} w={2.2} h={BH} d={2.25} t={t} seed={17} />
      <RootBlock p={[c3, fy, -1.525]} w={2.0} h={BH} d={2.25} t={t} seed={23} />
      {/* serragem e o corte */}
      {sawK > 0 ? Array.from({ length: 10 }, (_, i) => { const u = fract(t * 2.5 + i / 10); return <Sph key={i} rad={0.045} p={[sawX * 0.8 + (rnd(i) - 0.5) * 0.6, fy + BH / 2 + 0.1 + u * 0.5, SAW_Z + (rnd(i + 3) - 0.5) * 0.3]} c="#c8964e" ws={4} hs={3} cast={false} />; }) : null}
      {t >= T.cortan ? <Box s={[2.2 * ease(t, T.cortan, T.cortanEnd), 0.04, 0.06]} p={[-1.1 + 1.1 * ease(t, T.cortan, T.cortanEnd), fy + BH / 2 + 0.02, SAW_Z + 0.02]} c="#2a1a10" cast={false} /> : null}
      {/* nós de corda: atravessam a emenda e puxam os blocos */}
      {[[-0.6, SAW_Z], [0.6, SAW_Z]].map(([x, z], i) => tieK(i) > 0 ? <G key={i} p={[x, fy, z - sep / 2]} sc={[tieK(i), 1, 1]}><Box s={[0.14, BH + 0.08, 0.7 + sep]} c={ROPE} /><Box s={[0.18, 0.12, 0.2]} p={[0, BH / 2 + 0.06, 0]} c="#c8aa6a" cast={false} /></G> : null)}
      {tieK(2) > 0 ? <G p={[(c3 - 1.0 + 1.1) / 2, fy, -1.525]} sc={[tieK(2), 1, 1]}><Box s={[c3 - 1.0 - 1.1 + 0.7, BH + 0.08, 0.14]} c={ROPE} /></G> : null}
      <Person p={wp} yaw={wy} pose={t < T.cortanEnd + 0.1 ? sawP(t) : t < T.otrosEnd ? tieP(t) : idle(t, 0.1)} t={t} c={GUIDE} sc={0.95} must />
      <Saw p={[sawX, fy + BH / 2 + 0.2, SAW_Z + 0.95]} yaw={0} k={sawK} />
      {/* «El ancla»: duas cordas descem dos cantos da balsa até o fundo */}
      {dropR > 0 ? [[-1.0, -0.5], [c3 + 0.9, -0.5]].map(([x, z], i) => <Pipe key={i} a={[x, fy - BH / 2 + 0.1, z]} b={[x + 0.6 * i - 0.3, lerp(fy - BH / 2, R_MUD + 0.3, dropR), z + 0.2]} rad={0.05} c={ROPE} seg={6} cast={false} />) : null}
    </G>
  );
};

// ================================================================ T: a touceira de totora viva
const TotoraT: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <SkyG a="#1f5fc8" b="#4a92e6" c="#9fd0f6" />
    <Lake />
    <Glints t={t} x={[-30, 30]} z={[-50, 8]} n={40} />
    <Andes list={[[-140, -380, 120, 70], [10, -420, 150, 92], [180, -390, 120, 66], [-300, -400, 130, 70]]} base={-6} />
    <ReedBand id="T" x={[-40, 40]} z={[-40, -14]} n={240} />
    {Array.from({ length: 34 }, (_, i) => { const a = rnd(i * 3 + 1) * 2 * PI, d = 1.1 * Math.sqrt(rnd(i * 3 + 2)); return <Reed key={i} p={[Math.cos(a) * d, -0.2, Math.sin(a) * d]} h={2.6 + 1.3 * rnd(i * 3 + 3)} t={t} seed={i * 1.91 + 0.3} />; })}
    {[0, 1].map((i) => <Ring key={i} p={[0, 0.03, 0]} k={fract(t * 0.45 + i * 0.5)} r0={1.3} r1={3.4} />)}
    <G p={[-9, 0, -16]}><Cyl rt={4} h={0.5} p={[0, 0.2, 0]} c={GOLD} seg={28} /><Cyl rt={4.02} h={0.2} p={[0, 0, 0]} c={SOAK} seg={28} cast={false} /><ReedHouse p={[0, 0.45, 0]} yaw={0.6} simple /></G>
  </G>
);

// ================================================================ A: o lago visto do alto, com dezenas de ilhazinhas
export const AISL: { p: V3; r: number; h: number; yaw: number }[] = Array.from({ length: NISL }, (_, i) => {
  const ring = i < 6 ? 0 : 1 + Math.floor((i - 6) / 14), a = i < 6 ? (i / 6) * 2 * PI : ((i - 6) % 14) / 14 * 2 * PI + ring * 0.6;
  const rr = i < 6 ? 9 : 9 + ring * 11 + rnd(i * 5) * 4;
  return { p: [Math.cos(a) * rr * 1.25 + (rnd(i) - 0.5) * 3, 0, Math.sin(a) * rr + (rnd(i + 3) - 0.5) * 3 - 6] as V3, r: 2.0 + 1.2 * rnd(i * 7), h: rnd(i * 11) < 0.5 ? 1 : 2, yaw: rnd(i * 13) * PI };
});
const LakeA: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <SkyG a="#1f5fc8" b="#4a92e6" c="#9fd0f6" />
    <Lake />
    <Glints t={t} x={[-80, 80]} z={[-100, 40]} n={80} s={2.2} />
    <Andes list={[[-160, -330, 130, 80], [20, -360, 160, 100], [200, -330, 130, 76], [-320, -340, 140, 80], [340, -340, 140, 70]]} base={-6} />
    {/* margem com totora em manchas */}
    {Array.from({ length: 10 }, (_, i) => <Cyl key={i} rt={6 + 6 * rnd(i)} h={0.12} p={[-70 + i * 16, 0.03, -70 - 14 * rnd(i + 2)]} sc={[1.4, 1, 0.6]} c={i % 2 ? "#5f9a2e" : "#78a83a"} seg={14} cast={false} />)}
    {/* duas balsas de totora com remador cruzam entre as ilhas (a imagem segue viva até o corte da noite) */}
    {[{ x0: -12, x1: 4, z: -19.5, yaw: 0, ph: 0 }, { x0: 22, x1: 11, z: -23.2, yaw: PI, ph: 1.3 }].map((b, i) => {
      const x = lerp(b.x0, b.x1, prog(t, T.cerca, C7)), bob = 0.05 * Math.sin(t * 2 + i);
      return (
        <G key={"bt" + i} p={[x, bob, b.z]} r={[0, b.yaw, 0]}>
          <ReedBoat p={[0, 0, 0]} yaw={0} s={2.4} />
          <Worker p={[-0.8, 1.0, 0]} yaw={PI / 2} pose={{ l: A_(-0.9 + 0.5 * Math.sin(t * 4 + b.ph), -0.3, 0.3), r: A_(-0.9 + 0.5 * Math.sin(t * 4 + b.ph), 0.3, 0.3), hx: 0.1, hy: 0, hz: 0, lean: 0.15, hop: 0 }} t={t} scale={2.2} c={i ? WOMAN : MAN} mustache={false} />
          {[1, 2, 3].map((k) => <Box key={k} s={[1.6, 0.03, 0.18]} p={[-3.6 - k * 1.9, 0.03, (k % 2 ? 0.5 : -0.5)]} r={[0, (k % 2 ? 0.25 : -0.25), 0]} c="#e8f6ff" o={{ opacity: 0.7, emissive: "#ffffff", ei: 0.5, depthWrite: false }} cast={false} />)}
        </G>
      );
    })}
    {AISL.map((q, i) => {
      const g = i < 6 ? 1 : grow(t, TISL(i), 0.3); if (g <= 0) return null;
      return (
        <G key={i} p={[q.p[0], 0.02 * Math.sin(t * 1.4 + i), q.p[2]]} r={[0, q.yaw, 0]} sc={Math.max(0.001, g)}>
          <Cyl rt={q.r} h={0.45} p={[0, 0.18, 0]} c={i % 3 ? GOLD : GOLD3} seg={20} />
          <Cyl rt={q.r * 1.01} h={0.16} p={[0, 0.0, 0]} c={SOAK} seg={20} cast={false} />
          <ReedHouse p={[q.r * 0.3, 0.4, -q.r * 0.2]} yaw={0} w={1.4} d={1.2} h={0.9} simple s={0.9} />
          {q.h > 1 ? <ReedHouse p={[-q.r * 0.35, 0.4, q.r * 0.25]} yaw={0.9} w={1.2} d={1.0} h={0.8} simple s={0.85} /> : null}
        </G>
      );
    })}
  </G>
);

// ================================================================ N: a noite — a ilha sem corda desliza do Peru para a Bolívia
export const N_Z0 = -3.4, N_Z1 = 3.0;
/** a ilha desliza devagar durante a noite (de «acuestas» até antes de «despiertas») e para do outro lado da linha (z = 0: lá atrás o Peru, aqui na frente a Bolívia) */
export const islN = (t: number): V3 => [0, 0.02 * Math.sin(t * 1.4), t < T.peru2End ? lerp(N_Z0, -1.5, ease(t, T.acuestas - 0.2, T.peru2End)) : lerp(-1.5, N_Z1, ease(t, T.peru2End, T.despiertas - 0.05))];
/** amanhecer 0..1 (≥1,5 s, a luz nunca abaixo de ~0,6) */
export const dawnK = (t: number) => (t < C7 ? 0 : ease(t, T.peru2End - 0.15, T.boliviaEnd - 0.1));
export const N_HOUSE: V3 = [-0.2, 0.45, 0.1], N_YAW = PI / 2, N_DOOR_H = 1.95;
const NightN: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.round(dawnK(t) * 12) / 12, ip = islN(t);
  const sky: [string, string, string] = [qcol("#0b1a46", "#3a6ac8", k), qcol("#1a3474", "#f0a070", k), qcol("#2e4e8e", "#ffd8a0", k)];
  const door = ease(t, T.despiertas - 0.55, T.despiertas - 0.12); // E33 v3: a porta abre INTEIRA antes de o obreiro aparecer (a folha cortava o corpo dele)
  const up = t >= T.despiertas - 0.05, cockA = T.despiertas + 0.05;
  // o obreiro: deitado na cama (janela) até acordar; depois na porta, espantado, olhando em volta
  const hw = (x: number, z: number): V3 => { const c = Math.cos(N_YAW), s = Math.sin(N_YAW); return [ip[0] + N_HOUSE[0] + x * c + z * s, ip[1] + N_HOUSE[1], ip[2] + N_HOUSE[2] - x * s + z * c]; };
  const doorP = hw(0.25, 0.9 + 0.32);
  return (
    <G>
      <SkyG a={sky[0]} b={sky[1]} c={sky[2]} />
      <Lake c={qcol("#14306e", WATER, k)} />
      <Glints t={t} x={[-40, 40]} z={[-60, 10]} n={40} />
      <Andes list={[[-140, -380, 120, 70], [10, -420, 150, 92], [180, -390, 120, 66]]} base={-6} />
      {/* estrelas e lua (somem no amanhecer) */}
      {k < 0.6 ? Array.from({ length: 36 }, (_, i) => { const a = rnd(i) * PI * 0.9 + 0.15, e = 0.12 + rnd(i + 3) * 0.6; return <Sph key={i} rad={1.1 + rnd(i + 7)} p={[Math.cos(a) * 500 * Math.cos(e), 500 * Math.sin(e), -Math.sin(a) * 500 * Math.cos(e)]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1, opacity: q05(1 - k / 0.6) }} cast={false} recv={false} ws={4} hs={3} />; }) : null}
      {k < 0.7 ? (() => { const a = lerp(2.3, 1.2, prog(t, C7, T.despiertas)); return <Sph rad={14} p={[Math.cos(a) * 420, 120 + 140 * Math.sin(a), -380]} c="#fff6d8" o={{ emissive: "#fff6d8", ei: 1, opacity: q05(1 - k / 0.7) }} cast={false} recv={false} />; })() : null}
      {/* a linha tracejada da fronteira no lago */}
      {Array.from({ length: 44 }, (_, i) => <Box key={i} s={[0.9, 0.04, 0.16]} p={[-35 + i * 1.6, 0.03, 0]} c="#fff4b0" o={{ emissive: "#fff4b0", ei: 0.8 }} cast={false} />)}
      <G p={ip}>
        <Cyl rt={2.5} h={0.4} p={[0, 0.25, 0]} c={GOLD} seg={32} o={{ rough: 1 }} />
        <Cyl rt={2.52} h={0.2} p={[0, 0.04, 0]} c={SOAK} seg={32} cast={false} />
        <Straws id="N-floor" gen={() => discStraws(0, 0, 2.4, 0.45, 140, 31)} />
        <Straws id="N-rim" gen={() => rimStraws(2.5, 0.0, 0.42, 110, 9)} />
        {/* a corda solta (sem âncora): arrasta na água atrás da ilha */}
        <Pipe a={[-1.2, 0.3, -2.2]} b={[-1.6 + 0.3 * Math.sin(t * 2), 0.02, -3.9]} rad={0.05} c={ROPE} seg={6} cast={false} />
        <Box s={[0.12, 0.06, 0.3]} p={[-1.6 + 0.3 * Math.sin(t * 2), 0.03, -4.0]} r={[0, 0.5, 0]} c="#c8aa6a" cast={false} />
      </G>
      <ReedHouse p={add(ip, N_HOUSE)} yaw={N_YAW} w={2.0} d={1.8} h={2.15} doorH={N_DOOR_H} doorOpen={door} hingeR hollow>
        {/* cama encostada na janela e o obreiro deitado (cabeça no travesseiro, ao fundo) */}
        {!up ? <G p={[-0.5, 0, -0.05]}>
          <Box s={[0.8, 0.55, 1.5]} p={[0, 0.275, 0]} c="#b88e34" /><Box s={[0.5, 0.14, 0.32]} p={[0, 0.62, -0.5]} c="#f2ead8" />
          <Box s={[0.7, 0.12, 0.85]} p={[0, 0.97, 0.28]} c="#6a8ac8" cast={false} />
          <G p={[0, 0.84, 0.6]} r={[-PI / 2, 0, 0]}><Worker p={[0, 0, 0]} yaw={0} pose={sleepP} t={t} scale={0.62} c={GUIDE} /></G>
        </G> : null}
      </ReedHouse>
      {up ? <Person p={[doorP[0], doorP[1], doorP[2]]} yaw={N_YAW} pose={amazed(t, T.despiertas + 0.2)} t={t} c={GUIDE} sc={0.85} must /> : null}
      {/* o galo no telhado (canta em «despiertas») */}
      {(() => { const rp = hw(0.75, 0), cr = t >= cockA && t < cockA + 0.6 ? Math.sin(prog(t, cockA, cockA + 0.6) * PI) : 0; return (
        <G p={[rp[0], rp[1] + 2.15 + 0.8, rp[2]]} r={[0, N_YAW + PI / 2, 0]} sc={0.55}>
          <Sph rad={0.32} sc={[1.2, 1, 0.9]} p={[0, 0.35, 0]} c="#f4efe6" ws={10} hs={8} />
          {[0, 1, 2].map((q) => <Box key={q} s={[0.06, 0.5, 0.18]} p={[-0.38, 0.6 + 0.04 * q, 0]} r={[0, 0, 0.4 + 0.25 * q]} c={q % 2 ? "#2a6a4a" : "#1e4a6a"} cast={false} />)}
          <G p={[0.3, 0.65, 0]} r={[0, 0, 0.3 + 0.5 * cr]}>
            <Sph rad={0.18} p={[0, 0.12, 0]} c="#f4efe6" ws={8} hs={6} />
            <Box s={[0.18, 0.12, 0.04]} p={[0, 0.3, 0]} c="#e03a2a" cast={false} />
            <Cone rad={0.05} h={0.16} seg={4} p={[0.2, 0.12, 0]} r={[0, 0, -PI / 2]} c="#f2b43a" cast={false} />
            <Sph rad={0.025} p={[0.1, 0.17, 0.13]} c="#141010" ws={4} hs={3} cast={false} />
          </G>
          {[-1, 1].map((sd) => <Cyl key={sd} rt={0.025} h={0.32} p={[0, 0.0, sd * 0.1]} c="#f2b43a" seg={4} cast={false} />)}
        </G>
      ); })()}
    </G>
  );
};

// ================================================================ o mundo
export const SKY: Record<Isl, [string, string, string]> = {
  F: ["#1650b8", "#2c74d6", "#7db6ee"], I: ["#1c5cc4", "#3f8ae2", "#9fd0f6"], S: ["#1f5fc8", "#4a92e6", "#9fd0f6"], R: ["#1f5fc8", "#4a92e6", "#9fd0f6"],
  T: ["#1f5fc8", "#4a92e6", "#9fd0f6"], A: ["#1f5fc8", "#4a92e6", "#9fd0f6"], N: ["#0b1a46", "#1a3474", "#2e4e8e"],
};
export const UrosWorld: React.FC<{ t: number }> = ({ t }) => {
  const s = sceneAt(t), tl = tlOf(t), sk = SKY[s];
  return (
    <G>
      <G p={ISL[s]}>
        {s === "F" || s === "I" ? <SkyG a={sk[0]} b={sk[1]} c={sk[2]} /> : null}
        {s === "F" ? <FloorF tl={tl} /> : null}
        {s === "I" ? <IslandI t={t} /> : null}
        {s === "S" ? <Section t={t} /> : null}
        {s === "R" ? <RiverR t={t} /> : null}
        {s === "T" ? <TotoraT t={t} /> : null}
        {s === "A" ? <LakeA t={t} /> : null}
        {s === "N" ? <NightN t={t} /> : null}
      </G>
    </G>
  );
};
export const World = UrosWorld;
export { C1, C2, C3, C4, C5, C6, C7, Quad };
