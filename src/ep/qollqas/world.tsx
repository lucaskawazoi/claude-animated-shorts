// Mundo do E32: as qollqas de brinquedo nos Andes altos. Cenários (só o do plano atual é desenhado):
// F = a encosta do quadro zero e do último plano (o lavrador sobe contra o vento com o saco de milho no ombro direito, o vale verde
//     lá embaixo à direita, o terço de cima só céu — versão de brinquedo do plano realista 1),
// M = a montanha: vale verde e úmido embaixo (rio, neblina, milharal, aldeia), encosta íngreme de capim dourado com a trilha em
//     zigue-zague, crista ventosa com a fileira de qollqas redondas de pedra e teto cônico de palha,
// K = o cesto de milho no chão úmido do vale (o mofo verde grão a grão), J = o pátio com os jarros dos dias, C = o milharal do vale
//     (seca e geada), Q = a qollqa em corte (canal sob o piso, jarros, buraco sob o teto), V = um vale com fileiras de qollqas.
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf). O gesto do quadro zero usa `tl = last ? t - LAST_T - DT : t`.
import React, { useMemo } from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Quad, Sph, V3, clamp, ease, fract, lerp, outBack, pipeXf, prog, rnd, sstep } from "../../toy/kit";
import { Worker } from "../../toy/worker";
import type { Costume, Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, NGRAIN, NVQ, T, TJAR, TMOLD, TVQ } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
export const ISL: Record<string, V3> = { F: [0, 0, 0], M: [0, 0, -900], K: [300, 0, 0], J: [600, 0, 0], C: [-300, 0, 0], Q: [0, 0, 400], V: [-700, 0, 0] };
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.28) => (t < a ? 0 : Math.min(1.12, outBack(prog(t, a, a + d))));
const cache = new Map<string, unknown>();
const cached = <X,>(key: string, f: () => X): X => { if (!cache.has(key)) cache.set(key, f()); return cache.get(key) as X; };

// ---------------------------------------------------------------- qual cenário está no ar
export const lastOf = (t: number) => t >= T.porque2;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export type Isl = "F" | "M" | "K" | "J" | "C" | "Q" | "V";
export const sceneAt = (t: number): Isl => {
  if (t < T.cerro0 || t >= T.porque2) return "F";
  if (t < T.elMoho) return "M";
  if (t < T.yNo) return "K";
  if (t < T.era2) return "J";
  if (t < T.como) return "C";
  if (t < C5) return "M";
  if (t < C6) return "Q";
  if (t < C7) return "V";
  if (t < T.yCuando) return "Q";
  if (t < T.laComida) return "C";
  return "M";
};

// ---------------------------------------------------------------- roupas (o lenço vermelho só no lavrador, o obreiro do canal)
/** o lavrador: túnica de lã crua até o joelho com cinto simples, sandálias, lenço vermelho (assinatura do canal) */
export const FARMER: Costume = { skin: "#a8673f", top: "#eee2c4", bottom: "#a8673f", kilt: "#eee2c4", kiltLen: 0.62, flare: 0.4, hat: "none", hatC: "#000", hair: "#15100c", boot: "#7a5232", belt: "#8a6040", sleeves: false };
const WOOL = ["#cdb894", "#8a6a4a", "#6e5c4a", "#b9a284", "#7a8796", "#a65e3e", "#5d6b7a", "#d9c9a6"];
const SKINS = ["#a8673f", "#9a5f3a", "#b07a52", "#8f5634", "#a8714a"];
/** gente comum do vale: roupa de lã simples, sem chapéu, sem traje de festa (lenço da cor da roupa) */
export const folk = (i: number): Costume => {
  const w = WOOL[(i * 3 + 1) % WOOL.length], w2 = WOOL[(i * 5 + 2) % WOOL.length], sk = SKINS[i % SKINS.length];
  return i % 2
    ? { skin: sk, top: w2, bottom: w, kilt: w, kiltLen: 0.86, flare: 0.5, hat: "none", hatC: "#000", hair: "#14100c", braid: true, female: true, boot: "#6a4a2a", sleeves: true, scarf: w2 }
    : { skin: sk, top: w, bottom: sk, kilt: w, kiltLen: 0.6, flare: 0.4, hat: "none", hatC: "#000", hair: "#14100c", boot: "#6a4a2a", belt: w2, sleeves: false, scarf: w };
};

// ---------------------------------------------------------------- poses
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
const STEP = 1.1; // período da passada do lavrador (s): gesto periódico que atravessa a emenda do loop
const sw = (tl: number, ph = 0) => Math.sin(((tl + ph) * 2 * PI) / STEP);
/** carrega o saco no ombro direito com as duas mãos, inclinado para a frente, passada no lugar (sobe e desce) */
export const carry = (tl: number, ph = 0): Pose => {
  const s = sw(tl, ph), s2 = Math.sin(((tl + ph) * 4 * PI) / STEP);
  return { l: A_(-1.8 + 0.05 * s, -0.2, 2.15), r: A_(-0.25 + 0.18 * s, 0.14, -0.35), hx: 0.02 + 0.03 * s2, hy: 0.1, hz: 0.03 * s, lean: 0.26 + 0.04 * s2, hop: 0.035 * Math.abs(s) };
};
const carryWalk = (t: number, ph = 0): Pose => ({ ...carry(t, ph), lean: 0.12, hop: 0.07 * Math.abs(Math.sin((t + ph) * 8)), hy: 0 });
const carryLookUp = (t: number, u: number): Pose => { const c = carry(t); return { ...c, hx: lerp(c.hx, -0.5, u), lean: lerp(c.lean, 0.04, u), hop: c.hop * (1 - u) }; };
const idle = (t: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(t * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(t * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(t * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(t * 5.2)) });
const think = (t: number): Pose => ({ l: A_(0.05, -0.1), r: A_(-2.2, 0.35, -1.9), hx: -0.42, hy: 0.15 + 0.05 * Math.sin(t * 2), hz: -0.08, lean: -0.04, hop: 0 });
const lookUp = (t: number): Pose => ({ ...idle(t, -0.45), lean: -0.05 });
/** de pé contra o vento: um braço segura o lenço, o corpo inclinado para o vento */
const brace = (t: number): Pose => ({ l: A_(-0.25 + 0.05 * Math.sin(t * 7), -0.35, -0.3), r: A_(-2.25, 0.25, -1.75), hx: 0.08, hy: -0.25, hz: 0.06 * Math.sin(t * 6), lean: 0.14 + 0.03 * Math.sin(t * 5), hop: 0 });
const pour = (t: number): Pose => ({ l: A_(-1.25, -0.25, -0.55), r: A_(-1.1, 0.3, -0.8), hx: 0.3, hy: 0, hz: 0.04 * Math.sin(t * 3), lean: 0.22, hop: 0 });
const present = (t: number, ph = 0): Pose => ({ l: A_(-0.95, -0.45, -0.55), r: A_(-0.95 + 0.06 * Math.sin((t + ph) * 5), 0.45, -0.55), hx: -0.1, hy: 0, hz: 0.04 * Math.sin((t + ph) * 3), lean: 0, hop: 0.02 * Math.abs(Math.sin((t + ph) * 5)) });
const point = (t: number): Pose => ({ l: A_(0.05, -0.12), r: A_(-1.45 + Math.sin(t * 5) * 0.05, 0.28, -0.1), hx: -0.1, hy: -0.2, hz: 0, lean: 0.05, hop: 0 });

/** ponto do corpo (coordenadas locais do boneco, antes da escala) no mundo — mesma ordem de transformações do Worker */
const bodyPt = (p: V3, yaw: number, sc: number, ps: Pose, loc: V3): V3 => {
  let [x, y, z] = loc; const l = ps.lean;
  [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= sc; y = y * sc + ps.hop * sc; z *= sc;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};

// ---------------------------------------------------------------- bonecos e o saco
const SACK = "#c9a266", SACK2 = "#9a7a46", MAIZE = "#f2c230", MAIZE2 = "#e8a91c";
/** o saco de milho no ombro direito (local −x), meio para trás; a boca aberta mostra o milho */
const ShoulderSack: React.FC = () => (
  <G>
    <G p={[-0.4, 1.76, -0.2]} r={[-0.45, 0, 0.3]}>
      <Sph rad={1} sc={[0.26, 0.3, 0.38]} c={SACK} ws={12} hs={9} o={{ rough: 1, flat: true }} />
      <Box s={[0.05, 0.44, 0.56]} p={[0.24, 0, 0]} r={[0.5, 0, 0]} c={SACK2} cast={false} />
      {[[0.05, 0.27, 0.1], [-0.08, 0.28, 0.0], [0.1, 0.26, -0.08], [-0.02, 0.29, -0.14]].map((q, i) => <Sph key={i} rad={0.06} p={q as V3} c={MAIZE} ws={6} hs={4} cast={false} />)}
    </G>
  </G>
);
const Person: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; c: Costume; sc?: number; must?: boolean; sack?: boolean }> = ({ p, yaw, pose, t, c, sc = 1.15, must = false, sack = false }) => (
  <G>
    <Worker p={p} yaw={yaw} pose={pose} t={t} scale={sc} c={c} mustache={must} />
    {sack ? <G p={[p[0], p[1] + pose.hop * sc, p[2]]} r={[0, yaw, 0]} sc={sc}><G r={[pose.lean, 0, 0]}><ShoulderSack /></G></G> : null}
  </G>
);
/** ponta do lenço vermelho batendo ao vento (direção `dir` no mundo, comprimento `len`), presa no nó do pescoço */
const ScarfTail: React.FC<{ p: V3; yaw: number; sc: number; pose: Pose; t: number; dir: V3; len?: number; amp?: number }> = ({ p, yaw, sc, pose, t, dir, len = 0.8, amp = 1 }) => {
  const a = bodyPt(p, yaw, sc, pose, [0.05, 1.33, 0.18]), n = 6, dl = Math.hypot(...dir), d: V3 = [dir[0] / dl, dir[1] / dl, dir[2] / dl];
  const pts: V3[] = Array.from({ length: n + 1 }, (_, k) => {
    const u = k / n, w = amp * 0.11 * u * Math.sin(t * 15 - k * 1.25), w2 = amp * 0.05 * u * Math.sin(t * 11 - k * 0.9 + 1);
    return [a[0] + d[0] * len * sc * u, a[1] + d[1] * len * sc * u + w * sc, a[2] + d[2] * len * sc * u + w2 * sc];
  });
  return (
    <G>
      {pts.slice(0, n).map((q, k) => { const x = pipeXf(q, pts[k + 1]); return <Box key={k} s={[0.17 * sc * (1 - k * 0.07), x.len * 1.06, 0.045 * sc]} p={x.p} r={x.r} c={k % 2 ? "#d81f25" : "#e0262b"} cast={false} />; })}
    </G>
  );
};

// ---------------------------------------------------------------- céu, terreno, capim, neblina, montanhas
const SkyG: React.FC<{ a: string; b: string; c: string }> = ({ a, b, c }) => {
  const tex = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, a); gr.addColorStop(0.42, b); gr.addColorStop(0.62, c); gr.addColorStop(1, c);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [a, b, c]);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
const terrainMat = () => cached("tmat", () => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 }));
/** terreno em grade: altura H(x, z) e cor col(x, z, y) por vértice (cacheado por nome) */
const Terrain: React.FC<{ id: string; H: (x: number, z: number) => number; col: (x: number, z: number, y: number) => string; x0: number; x1: number; z0: number; z1: number; step: number }> = ({ id, H, col, x0, x1, z0, z1, step }) => {
  const geo = cached("terr-" + id, () => {
    const nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step);
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); g.rotateX(-PI / 2);
    const pos = g.attributes.position, cols = new Float32Array(pos.count * 3), c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + (x0 + x1) / 2, z = pos.getZ(i) + (z0 + z1) / 2, y = H(x, z);
      pos.setXYZ(i, x, y, z); c.set(col(x, z, y)); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals(); return g;
  });
  return <mesh geometry={geo} material={terrainMat()} receiveShadow />;
};
/** tufos de capim estáticos (instanciados) sobre um terreno */
const Tufts: React.FC<{ id: string; H: (x: number, z: number) => number; n: number; x: [number, number]; z: [number, number]; ok?: (x: number, z: number, y: number) => boolean; c?: string; s?: number }> = ({ id, H, n, x, z, ok, c = "#c99a34", s = 1 }) => {
  const m = cached("tuft-" + id, () => {
    const im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.22, 0.9, 4), new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 1 }), n), o = new THREE.Object3D();
    let k = 0;
    for (let i = 0; i < n * 3 && k < n; i++) {
      const xx = lerp(x[0], x[1], rnd(i * 3 + 11)), zz = lerp(z[0], z[1], rnd(i * 3 + 12)), yy = H(xx, zz);
      if (ok && !ok(xx, zz, yy)) continue;
      o.position.set(xx, yy + 0.3 * s, zz); o.rotation.set(0, rnd(i + 5) * 6, 0.25); o.scale.setScalar(s * lerp(0.6, 1.4, rnd(i * 7 + 1))); o.updateMatrix(); im.setMatrixAt(k++, o.matrix);
    }
    im.count = k; im.castShadow = false; im.receiveShadow = true; return im;
  });
  return <primitive object={m} />;
};
/** capim alto que chicoteia ao vento para +x (perto da câmera) */
const WindGrass: React.FC<{ tl: number; H: (x: number, z: number) => number; n: number; x: [number, number]; z: [number, number]; seed?: number; h?: number; amp?: number }> = ({ tl, H, n, x, z, seed = 0, h = 0.8, amp = 1 }) => (
  <G>
    {Array.from({ length: n }, (_, i) => {
      const xx = lerp(x[0], x[1], rnd(i * 5 + seed + 1)), zz = lerp(z[0], z[1], rnd(i * 5 + seed + 2)), hh = h * lerp(0.6, 1.4, rnd(i * 5 + seed + 3));
      const bend = amp * (0.42 + 0.22 * Math.sin(tl * 6.5 + xx * 0.9 + zz * 0.4) + 0.08 * Math.sin(tl * 13 + i));
      return <Cone key={i} rad={0.02 + 0.012 * rnd(i + seed)} h={hh} seg={3} p={[xx + Math.sin(bend) * hh * 0.5, H(xx, zz) + Math.cos(bend) * hh * 0.5 - 0.02, zz]} r={[0, 0, -bend]} c={i % 3 ? "#d8b04a" : "#c4962e"} cast={false} />;
    })}
  </G>
);
const Mist: React.FC<{ t: number; x: [number, number]; z: [number, number]; y: number; n: number; s?: number; seed?: number; o?: number }> = ({ t, x, z, y, n, s = 4, seed = 0, o = 0.42 }) => (
  <G>
    {Array.from({ length: n }, (_, i) => {
      const u = fract(rnd(i + seed) + t * 0.012 * (0.5 + rnd(i + 3 + seed)));
      return <Sph key={i} rad={1} p={[lerp(x[0], x[1], rnd(i * 2 + 7 + seed)), y + rnd(i + 9 + seed) * 1.2, lerp(z[0], z[1], u)]} sc={[s * (1 + rnd(i + seed)), s * 0.32, s * 0.8]} c="#ffffff" o={{ opacity: o, depthWrite: false, rough: 1 }} cast={false} recv={false} ws={10} hs={6} />;
    })}
  </G>
);
const FarRange: React.FC<{ list: [number, number, number, number][]; c?: string; cap?: boolean; base?: number }> = ({ list, c = "#6f9ad6", cap = false, base = -2 }) => (
  <G>
    {list.map(([x, z, r, h], i) => <G key={i}><Cone rad={r} h={h} seg={7} p={[x, h / 2 + base, z]} c={i % 2 ? c : "#7fa8e0"} o={{ flat: true }} cast={false} recv={false} />{cap ? <Cone rad={r * 0.26} h={h * 0.26} seg={7} p={[x, h + base - h * 0.13 + 0.02, z]} c="#f4f8ff" o={{ flat: true }} cast={false} recv={false} /> : null}</G>)}
  </G>
);

// ---------------------------------------------------------------- a qollqa (casinha redonda de pedra com teto cônico de palha)
const STONE = ["#a59c8e", "#958c7f", "#b0a798"], THATCH = "#e0b040", THATCH2 = "#b8862a";
export const QR = 1.3, QH = 2.3;
/** qollqa: `build` 0→1 sobe anel por anel (cada anel cai no lugar), `roof` 0→1 põe o teto; a porta olha para +z local */
export const Qollqa: React.FC<{ p: V3; s?: number; yaw?: number; build?: number; roof?: number; door?: boolean }> = ({ p, s = 1, yaw = 0, build = 1, roof = 1, door = true }) => {
  const n = 6, hh = QH / n;
  return (
    <G p={p} r={[0, yaw, 0]} sc={s}>
      <Cyl rt={QR + 0.18} h={0.22} p={[0, 0.06, 0]} c="#8c8376" seg={14} />
      {Array.from({ length: n }, (_, k) => { const f = clamp(build * n - k); if (f <= 0) return null; return <Cyl key={k} rt={QR * (k === n - 1 ? 0.97 : 1)} rb={QR} h={hh * 0.98} p={[0, (k + 0.5) * hh + 0.12 + (1 - f) * 0.9, 0]} c={STONE[k % 3]} seg={14} />; })}
      {build >= 1 && door ? <Box s={[0.46, 0.7, 0.12]} p={[0, 0.5, QR - 0.02]} c="#3a2a1e" cast={false} /> : null}
      {build >= 1 ? <Box s={[0.3, 0.2, 0.12]} p={[0, QH - 0.12, -(QR - 0.02)]} c="#2a1e16" cast={false} /> : null}
      {roof > 0 ? <G p={[0, QH + 0.1, 0]} sc={[Math.max(0.001, roof), Math.max(0.001, roof), Math.max(0.001, roof)]}>
        <Cone rad={QR * 1.28} h={1.75} seg={14} p={[0, 0.875, 0]} c={THATCH} o={{ flat: true, rough: 1 }} />
        <Cyl rt={QR * 1.3} rb={QR * 1.32} h={0.14} p={[0, 0.05, 0]} c={THATCH2} seg={14} cast={false} />
        <Sph rad={0.14} p={[0, 1.72, 0]} c={THATCH2} ws={8} hs={6} cast={false} />
      </G> : null}
    </G>
  );
};

// ================================================================ F: a encosta do quadro zero (e do último plano)
export const GF = (x: number, z: number) => {
  let g = -0.3 * x;
  g = g - Math.log(1 + Math.exp(4 * (g - 0.7))) / 4;  // a encosta sobe à esquerda mas nunca passa da linha do olho (o céu fica livre)
  g -= 10 * sstep(clamp((x - 1.6) / 10));      // o ombro da encosta cai à direita: lá embaixo, o vale
  g -= 6 * sstep(clamp((-z - 3) / 12));        // e cai atrás dele (a crista do ombro): atrás, só céu e névoa
  g -= 3.5 * sstep(clamp((z - 1.5) / 9));      // e cai para a câmera (a câmera fica abaixo dele na encosta)
  return g + 0.07 * Math.sin(x * 1.7 + z * 1.3);
};
const colF = (x: number, z: number, y: number) => {
  const r = rnd(Math.floor(x * 1.3) * 31 + Math.floor(z * 1.3) * 7);
  if (y < -6) return r < 0.5 ? "#8fa65a" : "#9fb064";
  return r < 0.33 ? "#d6ad48" : r < 0.66 ? "#c99f3e" : "#e0bb56";
};
export const FZ_MAN: V3 = [0, GF(0, 0), 0], FZ_YAW = 1.12, FZ_SC = 1.3;
export const FZ_CAM: V3 = [-0.1, FZ_MAN[1] + 1.95, 6.4], FZ_LOOK: V3 = [-0.1, FZ_MAN[1] + 1.78, 0];
const HV_F = (x: number, z: number) => -78 + 6 * Math.sin(x * 0.02) + 4 * Math.sin(z * 0.017) + 20 * sstep(clamp((-z - 700) / 300));
const colVF = (x: number, z: number) => { const r = rnd(Math.floor(x / 14) * 13 + Math.floor(z / 14) * 5); return r < 0.3 ? "#5f9e3e" : r < 0.55 ? "#76b048" : r < 0.75 ? "#8fb85a" : r < 0.9 ? "#a7b862" : "#4f8e3a"; };
const SlopeF: React.FC<{ tl: number }> = ({ tl }) => {
  const ps = carry(tl);
  return (
    <G>
      <Terrain id="F" H={GF} col={colF} x0={-30} x1={16} z0={-40} z1={10} step={0.5} />
      {/* o vale verde lá embaixo, enevoado; serras ao longe */}
      <Terrain id="FV" H={HV_F} col={colVF} x0={-60} x1={900} z0={-1000} z1={-20} step={14} />
      <FarRange list={[[120, -620, 120, 70], [300, -640, 140, 90], [470, -600, 120, 66], [640, -650, 150, 96], [-40, -660, 120, 80], [820, -620, 130, 70]]} base={-55} />
      <WindGrass tl={tl} H={GF} n={260} x={[-4.5, 4.5]} z={[-2.5, 4.2]} seed={0} h={0.8} />
      <WindGrass tl={tl} H={GF} n={70} x={[-9, -3]} z={[-8, 1]} seed={500} h={0.9} />
      <Tufts id="F1" H={GF} n={500} x={[-28, 10]} z={[-38, 6]} ok={(x, z) => z < -5 || x < -7} s={0.9} />
      {/* pedrinhas da encosta */}
      {Array.from({ length: 10 }, (_, i) => { const x = lerp(-3.5, 3, rnd(i + 40)), z = lerp(-1.5, 3.5, rnd(i + 60)); return <Sph key={i} rad={0.14 + 0.1 * rnd(i)} p={[x, GF(x, z) + 0.03, z]} sc={[1.3, 0.6, 1]} c={i % 2 ? "#9a9184" : "#8a8276"} ws={6} hs={4} />; })}
      <Person p={FZ_MAN} yaw={FZ_YAW} pose={ps} t={tl} c={FARMER} sc={FZ_SC} must sack />
      <ScarfTail p={FZ_MAN} yaw={FZ_YAW} sc={FZ_SC} pose={ps} t={tl} dir={[1, 0.1, -0.2]} len={1.25} amp={1.3} />
    </G>
  );
};

// ================================================================ M: a montanha (vale, encosta, crista)
export const HM = (x: number, z: number) => {
  const u = clamp((30 - x) / 42);
  let h = 24 * (0.5 * sstep(u) + 0.5 * u * u);  // côncava: de baixo se vê a crista
  if (x < -18) h = 24 - 12 * sstep(clamp((-18 - x) / 30));
  h += 1.1 * Math.sin(z * 0.07 + 0.5) * Math.sin(u * PI);
  h += 20 * sstep(clamp((x - 74) / 34)) + 3 * Math.sin(z * 0.05) * sstep(clamp((x - 74) / 34));
  h -= 0.8 * Math.exp(-(((x - 47) / 2.4) ** 2));
  return h;
};
export const PATH: [number, number][] = [[32, 0], [24, 8], [16, -6], [8, 6], [0, -5], [-7, 4], [-12, 0]];
const segD = (x: number, z: number, a: [number, number], b: [number, number]) => {
  const dx = b[0] - a[0], dz = b[1] - a[1], u = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz));
  return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz);
};
const pathD = (x: number, z: number) => { let d = 99; for (let i = 0; i < PATH.length - 1; i++) d = Math.min(d, segD(x, z, PATH[i], PATH[i + 1])); return d; };
const PATH_L = PATH.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - PATH[i][0], q[1] - PATH[i][1]), 0);
/** ponto da trilha a `s` unidades da crista (s = 0) para baixo, com a direção da descida */
export const pathAt = (s: number): { p: V3; yaw: number } => {
  const P = [...PATH].reverse(); let r = clamp(s, 0, PATH_L);
  for (let i = 0; i < P.length - 1; i++) {
    const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
    if (r <= L || i === P.length - 2) { const u = clamp(r / L), x = lerp(P[i][0], P[i + 1][0], u), z = lerp(P[i][1], P[i + 1][1], u); return { p: [x, HM(x, z), z], yaw: Math.atan2(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) }; }
    r -= L;
  }
  return { p: [32, 0, 0], yaw: 0 };
};
const colM = (x: number, z: number, y: number) => {
  const r = rnd(Math.floor(x * 0.9) * 17 + Math.floor(z * 0.9) * 29);
  if (x > 70 && y > 3) return y > 14 ? (r < 0.5 ? "#c9a446" : "#b89a48") : r < 0.5 ? "#6aa84a" : "#7cb552";
  if (y < 0.9) return Math.abs(x - 47) < 3.2 ? "#3f8f46" : r < 0.4 ? "#45a33e" : r < 0.75 ? "#3d9a3a" : "#56b046";
  if (pathD(x, z) < 0.95 && x < 33) return r < 0.5 ? "#b48655" : "#a87a4a";
  if (y < 3.2) return r < 0.5 ? "#7fb04a" : "#93b24c";
  if (y > 23.3 && x < -11) return r < 0.5 ? "#e6cc6c" : "#dcc062";
  return r < 0.33 ? "#d8ae46" : r < 0.66 ? "#cb9f3c" : "#e2bc54";
};
/** a fileira de qollqas na crista (portas para o vale, +x) */
export const ROW: V3[] = Array.from({ length: 10 }, (_, i) => { const z = -19.8 + i * 4.4; return [-15, HM(-15, z), z]; });
/** a qollqa que se monta peça por peça em «El segundo truco» (na ponta da fileira) */
export const QNEW: V3 = [-15, HM(-15, 24.2), 24.2];
const VIL: [number, number, number][] = [[54, 3, 0], [58, 8, 0.4], [55, 12, -0.3], [61, 3.5, 0.2], [62, 10, -0.2], [57, -2, 0.5]];
const House: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => (
  <G p={p} r={[0, yaw, 0]}>
    <Box s={[2.6, 1.6, 2.0]} p={[0, 0.8, 0]} c="#d6b085" />
    <Box s={[0.6, 1.0, 0.1]} p={[0, 0.5, 1.01]} c="#4a3424" cast={false} />
    <G p={[0, 1.6, 0]}><Box s={[3.0, 0.16, 1.5]} p={[0, 0.48, 0.55]} r={[0.72, 0, 0]} c={THATCH} /><Box s={[3.0, 0.16, 1.5]} p={[0, 0.48, -0.55]} r={[-0.72, 0, 0]} c={THATCH2} /></G>
  </G>
);
const MaizeSmall: React.FC<{ x: [number, number]; z: [number, number]; H: (x: number, z: number) => number; dead?: number }> = ({ x, z, H, dead = 0 }) => (
  <G>
    {Array.from({ length: Math.round((x[1] - x[0]) / 1.1) }, (_, i) => Array.from({ length: Math.round((z[1] - z[0]) / 1.0) }, (_, j) => {
      const xx = x[0] + i * 1.1, zz = z[0] + j * 1.0, y = H(xx, zz);
      return <G key={i * 50 + j} p={[xx, y, zz]} r={[0, 0, dead * 1.2]}><Cyl rt={0.06} h={1.5} p={[0, 0.75, 0]} c={dead > 0 ? "#a88a50" : "#4f9a32"} seg={5} /><Cyl rt={0.11} h={0.36} p={[0.1, 0.95, 0]} c={MAIZE} seg={6} /><Box s={[0.8, 0.04, 0.16]} p={[0, 0.7, 0]} r={[0, i + j, 0.5]} c="#5fb03a" cast={false} /></G>;
    }))}
  </G>
);
/** o lavrador na montanha em cada plano */
const farmerM = (t: number): { vis: boolean; p: V3; yaw: number; pose: Pose; sack: boolean; dir: V3; len: number; amp: number } => {
  const off = { vis: false, p: [0, -50, 0] as V3, yaw: 0, pose: idle(t), sack: false, dir: [1, 0, 0] as V3, len: 0.6, amp: 1 };
  if (t < T.arriba1) { const q = pathAt(lerp(14, 11, prog(t, T.cerro0, T.arriba1))); return { vis: true, p: q.p, yaw: q.yaw + PI, pose: carryWalk(t), sack: true, dir: [1, 0.1, 0.3], len: 0.7, amp: 1 }; }
  if (t < T.elMoho) { const x = 12.6, z = 0.4; return { vis: true, p: [x, HM(x, z), z], yaw: -PI / 2 - 0.25, pose: carryLookUp(t, ease(t, T.arriba1 + 0.05, T.arriba1 + 0.35)), sack: true, dir: [1, 0.15, 0.6], len: 0.75, amp: 1 }; }
  if (t >= T.como && t < T.elPrimer) { const x = 36.5, z = 4; return { vis: true, p: [x, HM(x, z), z], yaw: -PI / 2 + 0.15, pose: t < C3 + 0.25 ? lookUp(t) : think(t), sack: false, dir: [0.4, 0.1, 1], len: 0.45, amp: 0.4 }; }
  if (t >= T.elPrimer && t < C4) { const x = -10.6, z = 4.2; return { vis: true, p: [x, HM(x, z), z], yaw: PI / 2 + 0.55, pose: t < T.ySopla ? idle(t, 0.05) : brace(t), sack: false, dir: [1, 0.1, 0.1], len: t < T.ySopla ? 0.55 : 0.6 + 0.45 * ease(t, T.sopla, T.viento1End), amp: t < T.ySopla ? 0.6 : 1.4 }; }
  if (t >= C4 && t < T.elSegundo) { const x = -10.6, z = 4.2; return { vis: true, p: [x, HM(x, z), z], yaw: PI / 2 + 0.3, pose: brace(t), sack: false, dir: [1, 0.1, 0.1], len: 1.0, amp: 1.4 }; }
  return off;
};
/** a fila que desce a trilha com os sacos, no ano ruim (de «la comida bajaba» ao corte final) */
export const NCAR = 7;
const carrierS = (t: number, i: number) => 22 + 3.0 * (t - T.laComida) + i * 3.4;
const carrierAt = (t: number, i: number) => pathAt(carrierS(t, i));
/** manchas verdes do mofo subindo do vale pela encosta (param no meio em «cuesta» e somem até o fim de «llegar») */
export const NMOLD = 12;
export const moldSpot = (t: number, i: number): { p: V3; s: number } => {
  const a = T.yCon + 0.05 + 0.05 * i, z = -5 + 10 * rnd(i + 70), x = lerp(31.5 + 3 * rnd(i + 3), 15.5 + 3 * rnd(i + 9), ease(t, a, T.cuesta)), s = t < a ? 0 : Math.min(1, prog(t, a, a + 0.35)) * (1 - prog(t, T.cuesta + 0.25, T.llegarEnd - 0.1));
  return { p: [x, HM(x, z) + 0.15, z], s };
};
const Mountain: React.FC<{ t: number }> = ({ t }) => {
  const fm = farmerM(t), rain = t >= C4 && t < T.yCon + 0.6 ? 1 - prog(t, T.yCon, T.yCon + 0.6) : 0;
  const newBuild = t < T.elSegundo ? 0 : clamp((t - T.elSegundo - 0.1) / Math.max(0.3, T.laCasita - T.elSegundo - 0.25));
  const newRoof = grow(t, T.laCasita - 0.08, 0.35);
  return (
    <G>
      <Terrain id="M" H={HM} col={colM} x0={-60} x1={130} z0={-70} z1={70} step={1.0} />
      <Tufts id="M1" H={HM} n={1400} x={[-20, 30]} z={[-60, 60]} ok={(x, z, y) => y > 2 && pathD(x, z) > 1.3} s={1.1} />
      <Tufts id="M2" H={HM} n={500} x={[34, 74]} z={[-60, 60]} ok={(x, z) => Math.abs(x - 47) > 3.5 && !(x > 33 && x < 43 && z > -15 && z < -3)} c="#3f9a36" s={0.9} />
      <FarRange list={[[200, -60, 60, 70], [220, 40, 70, 80], [180, 120, 60, 60], [-130, -40, 70, 60], [-140, 60, 80, 70], [60, -170, 70, 70], [40, 170, 70, 66], [-40, 190, 70, 80], [-60, -190, 60, 70]]} cap />
      {/* rio e neblina baixa do vale úmido */}
      <Box s={[3.6, 0.1, 140]} p={[47, -0.42, 0]} c="#3a9ad6" o={{ rough: 0.3 }} cast={false} />
      {Array.from({ length: 30 }, (_, i) => <Box key={i} s={[0.4, 0.05, 1.6]} p={[46 + 2 * rnd(i), -0.34, -60 + fract(rnd(i + 5) + t * 0.05) * 120]} c="#cfefff" cast={false} />)}
      <Mist t={t} x={[39, 52]} z={[-62, -14]} y={0.9} n={16} s={4.5} o={0.32} />
      {/* milharal e aldeia do vale */}
      <MaizeSmall x={[34, 42]} z={[-14, -4]} H={HM} />
      {VIL.map(([x, z, yaw], i) => <House key={i} p={[x, HM(x, z), z]} yaw={yaw - PI / 2} />)}
      {Array.from({ length: 10 }, (_, i) => { const x = 36 + 30 * rnd(i + 80), z = -50 + 100 * rnd(i + 90); if (Math.abs(x - 47) < 4) return null; return <G key={i} p={[x, HM(x, z), z]}><Cyl rt={0.2} h={1.4} p={[0, 0.7, 0]} c="#6b4a2a" seg={6} /><Sph rad={1.2} p={[0, 2.0, 0]} sc={[1, 1.1, 1]} c={i % 2 ? "#3f9a3a" : "#4fae3e"} ws={8} hs={6} o={{ flat: true }} /></G>; })}
      {/* a fileira de qollqas na crista e a que se monta */}
      {ROW.map((q, i) => <Qollqa key={i} p={q} yaw={PI / 2} />)}
      {newBuild > 0 ? <Qollqa p={QNEW} yaw={PI / 2} build={newBuild} roof={newRoof} /> : null}
      {newBuild > 0 && newBuild < 1 ? <G p={[QNEW[0] + 2.4, QNEW[1], QNEW[2] - 1.0]}>{Array.from({ length: Math.round(6 * (1 - newBuild)) }, (_, k) => <Box key={k} s={[0.5, 0.3, 0.4]} p={[0.3 * (k % 3), 0.15 + 0.3 * Math.floor(k / 3), 0.4 * (k % 2)]} c={STONE[k % 3]} />)}</G> : null}
      {/* um saco aberto de milho na crista: o milho segue amarelo */}
      <G p={[-11.6, HM(-11.6, 6.8), 6.8]}><Sph rad={0.55} sc={[1, 1.15, 1]} p={[0, 0.55, 0]} c={SACK} ws={10} hs={8} /><Sph rad={0.42} p={[0, 1.12, 0]} sc={[1, 0.4, 1]} c={MAIZE} ws={10} hs={6} cast={false} /></G>
      {/* sacos empilhados ao pé da encosta (a pergunta) */}
      {[[35.2, 5.6], [35.8, 6.6], [34.6, 6.5], [35.3, 6.1]].map(([x, z], i) => <Sph key={i} rad={0.5} sc={[1, 1.15, 1]} p={[x, HM(x, z) + 0.5 + (i === 3 ? 0.85 : 0), z]} c={i % 2 ? SACK2 : SACK} ws={10} hs={8} />)}
      {fm.vis ? <><Person p={fm.p} yaw={fm.yaw} pose={fm.pose} t={t} c={FARMER} sc={1.15} must sack={fm.sack} /><ScarfTail p={fm.p} yaw={fm.yaw} sc={1.15} pose={fm.pose} t={t} dir={fm.dir} len={fm.len} amp={fm.amp} /></> : null}
      {/* chuva que cai na crista e escorre encosta abaixo (setas de água) */}
      {rain > 0 ? <G>
        {Array.from({ length: 70 }, (_, i) => { const x = lerp(-14, 22, rnd(i + 200)), z = lerp(-14, 14, rnd(i + 300)), y = HM(x, z) + 1 + 12 * (1 - fract(t * 1.6 + rnd(i + 400))); return <Box key={i} s={[0.06, 0.9, 0.06]} p={[x, y, z]} c="#bfe4ff" o={{ opacity: 0.85 * rain }} cast={false} />; })}
        {Array.from({ length: 16 }, (_, i) => { const z = -10 + (i % 8) * 2.8, u = fract(t * 0.55 + i * 0.37), x = lerp(-9, 31, u), y = HM(x, z) + 0.25, d = HM(x + 0.5, z) - HM(x - 0.5, z); return <G key={i} p={[x, y, z]} r={[0, 0, Math.atan(d)]}><Box s={[1.3, 0.12, 0.28]} c="#3aa0ff" o={{ opacity: rain, emissive: "#3aa0ff", ei: 0.3 }} cast={false} /><Cone rad={0.32} h={0.55} seg={3} p={[0.85, 0, 0]} r={[0, 0, -PI / 2]} c="#3aa0ff" o={{ opacity: rain, emissive: "#3aa0ff", ei: 0.3 }} cast={false} /></G>; })}
      </G> : null}
      {/* o mofo que sobe do vale e para no meio da encosta */}
      {t >= T.yCon && t < T.elSegundo ? Array.from({ length: NMOLD }, (_, i) => { const m = moldSpot(t, i); if (m.s <= 0.01) return null; return <G key={i} p={m.p} sc={m.s}><Sph rad={0.7} c="#4f9a2a" o={{ flat: true }} ws={7} hs={5} /><Sph rad={0.45} p={[0.5, 0.15, 0.3]} c="#7ac43a" ws={6} hs={4} /><Sph rad={0.38} p={[-0.45, 0.1, -0.35]} c="#3d7f22" ws={6} hs={4} /></G>; }) : null}
      {/* o ano ruim: a fila desce com os sacos; gente da aldeia recebe ao pé da trilha */}
      {t >= T.laComida ? <G>
        {Array.from({ length: NCAR }, (_, i) => { if (carrierS(t, i) > PATH_L - 1) return null; const q = carrierAt(t, i); return <Person key={i} p={q.p} yaw={q.yaw} pose={carryWalk(t, i * 0.37)} t={t + i} c={folk(i)} sc={1.0} sack />; })}
        {[[33.8, 1.2, 0], [34.6, -1.0, 1], [35.6, 2.6, 2], [36.4, 0.2, 3]].map(([x, z, k], i) => <Person key={i} p={[x, HM(x, z), z]} yaw={-PI / 2 + (rnd(i) - 0.5) * 0.6} pose={present(t, k)} t={t} c={folk(k + 20)} sc={1.0} />)}
      </G> : null}
    </G>
  );
};

// ================================================================ K: o cesto de milho no chão úmido do vale
const GRAIN_POS: V3[] = Array.from({ length: NGRAIN }, (_, i) => { const r = 0.88 * Math.sqrt((i + 0.5) / NGRAIN), a = i * 2.39996; return [r * Math.cos(a), 0.92 + 0.26 * (1 - (r / 0.9) ** 2), r * Math.sin(a)]; });
const BasketK: React.FC<{ t: number }> = ({ t }) => {
  const grey = (i: number) => t >= T.perder - 0.1 + (i % 11) * 0.045;
  return (
    <G>
      <Box s={[60, 0.4, 60]} p={[0, -0.2, 0]} c="#4d6a34" o={{ rough: 1 }} />
      {Array.from({ length: 9 }, (_, i) => <Cyl key={i} rt={0.5 + 0.6 * rnd(i)} h={0.02} p={[-4 + 8 * rnd(i + 3), 0.01, -4 + 6 * rnd(i + 7)]} sc={[1.5, 1, 1]} c="#5e7f8a" o={{ rough: 0.2 }} cast={false} seg={14} />)}
      {Array.from({ length: 40 }, (_, i) => <Cone key={i} rad={0.07} h={0.4} seg={3} p={[-5 + 10 * rnd(i + 20), 0.2, -5 + 7 * rnd(i + 30)]} c={i % 2 ? "#3f8a2e" : "#5aa03a"} cast={false} />)}
      {/* o cesto */}
      <Cyl rt={1.05} rb={0.82} h={0.92} p={[0, 0.46, 0]} c="#b8894e" seg={18} o={{ rough: 1 }} />
      {[0.18, 0.38, 0.58, 0.78].map((y, i) => <Cyl key={i} rt={0.84 + y * 0.24 + 0.015} h={0.05} p={[0, y, 0]} c={i % 2 ? "#8a6236" : "#d0a466"} seg={18} cast={false} />)}
      <Cyl rt={1.08} h={0.08} p={[0, 0.92, 0]} c="#7a5430" seg={18} cast={false} />
      <Sph rad={0.95} p={[0, 0.88, 0]} sc={[1, 0.26, 1]} c={grey(3) ? "#8b8a78" : MAIZE2} ws={14} hs={6} cast={false} />
      {GRAIN_POS.map((q, i) => {
        const mold = t >= TMOLD(i) && t < T.yNo, g = grey(i), ms = mold ? Math.min(1, prog(t, TMOLD(i), TMOLD(i) + 0.25)) : 0;
        return <G key={i} p={q}><Sph rad={0.1} sc={[1, 0.75, 1.2]} r={[0, i, 0]} c={g ? "#8d8b7a" : i % 3 ? MAIZE : MAIZE2} ws={6} hs={5} cast={false} />{ms > 0 ? <Sph rad={0.075} p={[0.02, 0.07, 0]} sc={ms} c={g ? "#5d7a4a" : "#4fae3a"} o={{ flat: true }} ws={5} hs={4} cast={false} /> : null}</G>;
      })}
      {/* espigas soltas no chão */}
      {[[1.6, 0.9, 0.4], [-1.5, 1.2, -0.6], [1.2, -1.3, 1.2]].map(([x, z, r], i) => <G key={i} p={[x, 0.12, z]} r={[0, r, PI / 2]}><Cyl rt={0.12} rb={0.09} h={0.6} c={t >= T.perder + 0.2 ? "#8d8b7a" : MAIZE} seg={8} /><Cyl rt={0.13} rb={0.05} h={0.35} p={[0, -0.4, 0]} c="#8fae5a" seg={6} /></G>)}
      <Mist t={t} x={[-8, 8]} z={[-14, -3]} y={0.6} n={10} s={2.4} o={0.5} />
      {/* fundo: a margem úmida, árvores, a aldeia */}
      {Array.from({ length: 7 }, (_, i) => <G key={i} p={[-9 + i * 3, 0, -9 - 3 * rnd(i)]}><Cyl rt={0.2} h={1.4} p={[0, 0.7, 0]} c="#6b4a2a" seg={6} /><Sph rad={1.3} p={[0, 2.1, 0]} c={i % 2 ? "#3f9a3a" : "#4fae3e"} ws={8} hs={6} o={{ flat: true }} /></G>)}
      <House p={[4, 0, -7]} yaw={-0.4} />
    </G>
  );
};

// ================================================================ J: o pátio com os jarros dos dias
export const JAR_AT = (i: number): V3 => { const c = 5 - (i % 6), r = Math.floor(i / 6); return [-2.6 + c * 1.04, 0, -2.2 + r * 0.95]; };
const Jar: React.FC<{ p: V3; s?: number; full?: boolean; grey?: boolean }> = ({ p, s = 1, full = true, grey = false }) => (
  <G p={p} sc={Math.max(0.001, s)}>
    <Sph rad={0.36} p={[0, 0.4, 0]} sc={[1, 1.12, 1]} c="#c0703a" ws={12} hs={9} />
    <Cyl rt={0.17} rb={0.22} h={0.2} p={[0, 0.82, 0]} c="#a85e2e" seg={10} />
    <Cyl rt={0.2} h={0.05} p={[0, 0.93, 0]} c="#8f4f26" seg={10} cast={false} />
    {full ? <Sph rad={0.16} p={[0, 0.93, 0]} sc={[1, 0.5, 1]} c={grey ? "#8d8b7a" : MAIZE} ws={8} hs={5} cast={false} /> : null}
  </G>
);
const Yard: React.FC<{ t: number }> = ({ t }) => {
  const fp: V3 = [3.55, 0, -2.75], ps = pour(t), j0 = JAR_AT(0), fyaw = Math.atan2(j0[0] - fp[0], j0[2] - fp[2]);
  return (
    <G>
      <Box s={[40, 0.4, 40]} p={[0, -0.2, 0]} c="#cfa86c" o={{ rough: 1 }} />
      <Box s={[14, 2.4, 0.6]} p={[0, 1.2, -4.4]} c="#d6b085" />
      <Box s={[14, 0.2, 0.9]} p={[0, 2.5, -4.4]} c={THATCH} />
      <Box s={[0.6, 2.4, 9]} p={[-6.8, 1.2, 0]} c="#cfa77c" />
      {Array.from({ length: 30 }, (_, i) => { const p = JAR_AT(i), s = i === 0 ? 1 : grow(t, TJAR(i), 0.25); return s > 0 ? <Jar key={i} p={p} s={s} /> : null; })}
      {/* o lavrador despeja o milho do saco no primeiro jarro */}
      {t < C2 ? <G>
        <Person p={fp} yaw={fyaw} pose={ps} t={t} c={FARMER} sc={1.15} must />
        <G p={[lerp(fp[0], j0[0], 0.72), 1.3, lerp(fp[2], j0[2], 0.72)]} r={[0, fyaw, 0]}><G r={[1.1, 0, 0]}><Sph rad={0.36} sc={[1, 1.35, 1]} c={SACK} ws={10} hs={8} /></G></G>
        {Array.from({ length: 10 }, (_, k) => { const u = fract(t * 2.2 + k / 10); return <Sph key={k} rad={0.06} p={[lerp(lerp(fp[0], j0[0], 0.7), j0[0], u), 1.45 - 0.5 * u, lerp(lerp(fp[2], j0[2], 0.7), j0[2], u)]} c={MAIZE} ws={5} hs={4} cast={false} />; })}
      </G> : null}
    </G>
  );
};

// ================================================================ C: o milharal do vale (seca, geada; o ano ruim)
const PLANTS: [number, number][] = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) PLANTS.push([-5 + i * 1.1 + (rnd(i * 9 + j) - 0.5) * 0.2, -4 + j * 1.1 + (rnd(i * 7 + j + 3) - 0.5) * 0.2]);
const fieldState = (t: number, x: number): { dry: boolean; frost: boolean; down: number } => {
  if (t < T.como) return { dry: x < 0 && t >= T.sequia + 0.05 + (x + 5.5) * 0.06, frost: x >= 0 && t >= T.helada + (5.5 - x) * 0.09, down: 0 };
  const frost = t >= T.anoMalo + (x + 5.5) * 0.07;
  return { dry: false, frost, down: ease(t, T.perdia + (x + 5.5) * 0.04, T.perdia + 0.45 + (x + 5.5) * 0.04) };
};
const Field: React.FC<{ t: number }> = ({ t }) => {
  const dryG = t < T.como ? ease(t, T.sequia, T.sequia + 0.5) : 0, frostR = t < T.como ? ease(t, T.helada, T.helada + 0.9) : 0, frostA = t >= T.como ? ease(t, T.anoMalo, T.anoMalo + 0.9) : 0;
  return (
    <G>
      <Box s={[90, 0.4, 90]} p={[0, -0.2, 0]} c="#58a83c" o={{ rough: 1 }} />
      <Box s={[11.8, 0.06, 9.4]} p={[0.05, 0.02, -0.15]} c="#7d5c38" cast={false} />
      {Array.from({ length: 8 }, (_, j) => <Box key={j} s={[11.6, 0.08, 0.32]} p={[0.05, 0.05, -4 + j * 1.1]} c="#6a4a2c" cast={false} />)}
      {/* seca: a metade da esquerda clareia e racha */}
      {dryG > 0 ? <G><Box s={[5.9, 0.07, 9.4]} p={[-2.9, 0.06, -0.15]} c="#c9a56a" o={{ opacity: dryG }} cast={false} />
        {Array.from({ length: 14 }, (_, i) => { const len = 0.6 + 1.4 * rnd(i + 3); return <Box key={i} s={[len * dryG, 0.04, 0.07]} p={[-5.4 + 5 * rnd(i + 11), 0.11, -4.4 + 8.6 * rnd(i + 17)]} r={[0, rnd(i) * PI, 0]} c="#3a2614" cast={false} />; })}</G> : null}
      {/* geada: branco que cobre a metade da direita (e o campo todo no ano ruim) */}
      {frostR > 0 ? <Box s={[5.9, 0.08, 9.4]} p={[2.95, 0.07, -0.15]} c="#f2f8ff" o={{ opacity: 0.85 * frostR }} cast={false} /> : null}
      {frostA > 0 ? <Box s={[11.8, 0.08, 9.4]} p={[0.05, 0.07, -0.15]} c="#f2f8ff" o={{ opacity: 0.85 * frostA }} cast={false} /> : null}
      {PLANTS.map(([x, z], k) => {
        const st = fieldState(t, x), col = st.frost ? "#5f8a6a" : st.dry ? "#b8945a" : "#4f9a32", leaf = st.frost ? "#e4f1fa" : st.dry ? "#c9a46a" : "#62b23e";
        const droop = st.dry ? 0.55 : st.frost ? 0.75 : 0, fall = st.down * 1.35;
        return (
          <G key={k} p={[x, 0, z]} r={[fall * 0.3, rnd(k) * 6, fall + (st.dry ? 0.18 : 0)]}>
            <Cyl rt={0.06} rb={0.08} h={1.7} p={[0, 0.85, 0]} c={col} seg={5} />
            {[0.5, 0.9, 1.25].map((y, j) => <G key={j} p={[0, y, 0]} r={[0, j * 2.1, 0]}><Box s={[0.9, 0.04, 0.17]} p={[0.42, -0.08 - droop * 0.25, 0]} r={[0, 0, -0.35 - droop]} c={leaf} cast={false} /></G>)}
            <G p={[0.13, 0.95, 0]} r={[0, 0, -0.3]}><Cyl rt={0.12} rb={0.1} h={0.4} c={st.frost ? "#d9c98a" : st.dry ? "#a8834a" : MAIZE} seg={7} /><Cyl rt={0.13} rb={0.04} h={0.22} p={[0, -0.28, 0]} c={leaf} seg={6} cast={false} /></G>
            <Cone rad={0.1} h={0.18} seg={4} p={[0, 1.76, 0]} c={st.frost ? "#c4dbe6" : st.dry ? "#c9a46a" : "#e8d070"} cast={false} />
          </G>
        );
      })}
      {/* cristais de gelo */}
      {(frostR > 0 || frostA > 0) ? Array.from({ length: 26 }, (_, i) => { const x = frostA > 0 ? -5 + 10.5 * rnd(i + 40) : 0.3 + 5 * rnd(i + 40), z = -4.2 + 8 * rnd(i + 50), s = (frostA > 0 ? frostA : frostR) * (0.6 + 0.6 * rnd(i)); return <Sph key={i} rad={0.12} p={[x, 0.2 + 1.5 * rnd(i + 60), z]} sc={s} c="#ffffff" o={{ emissive: "#dff2ff", ei: 0.6, flat: true }} ws={4} hs={2} cast={false} />; }) : null}
      {/* fundo: a encosta dourada que sobe até a crista com as casinhas */}
      <Sph rad={40} p={[-8, -18, -46]} sc={[1.6, 1, 0.6]} c="#d4aa44" ws={14} hs={8} o={{ flat: true }} />
      {Array.from({ length: 6 }, (_, i) => <Qollqa key={i} p={[-24 + i * 4.2, 21.2 - Math.abs(i - 2.5) * 0.4, -44]} yaw={0} s={0.8} />)}
      <FarRange list={[[60, -140, 50, 60], [-80, -150, 60, 70], [10, -170, 50, 55]]} cap />
      <House p={[9.5, 0, -6]} yaw={-0.6} />
      <House p={[11, 0, -1]} yaw={-1.3} />
    </G>
  );
};

// ================================================================ Q: a qollqa em corte (o ar entra por baixo e sai por cima)
export const QW = 3.2, QWI = 2.7, QWALL0 = 0.55, QWALL1 = 4.65, QFLOOR = 0.82;
export const VENT_Y = 4.15;
/** caminho do ar no corte (x, y), na frente da face cortada */
export const AIR: [number, number][] = [[7.5, 0.3], [3.3, 0.3], [0.0, 0.3], [0.0, 0.95], [0.0, 2.35], [-1.05, 3.45], [-2.55, VENT_Y], [-3.45, VENT_Y], [-5.5, 4.75], [-8.5, 5.4]];
const AIR_L = AIR.slice(1).map((q, i) => Math.hypot(q[0] - AIR[i][0], q[1] - AIR[i][1]));
const AIR_CUM = AIR_L.reduce((a, l) => [...a, a[a.length - 1] + l], [0]);
export const AIR_TOT = AIR_CUM[AIR_CUM.length - 1];
export const airAt = (s: number): [number, number] => {
  const r = clamp(s, 0, AIR_TOT); let i = 0; while (i < AIR_L.length - 1 && r > AIR_CUM[i + 1]) i++;
  const u = clamp((r - AIR_CUM[i]) / AIR_L[i]); return [lerp(AIR[i][0], AIR[i + 1][0], u), lerp(AIR[i][1], AIR[i + 1][1], u)];
};
/** arco do caminho na boca do canal, no buraco de saída */
export const S_MOUTH = AIR_CUM[1], S_VENT = AIR_CUM[7];
/** o ar anda: a frente chega na boca do canal em «entrar» e no buraco sob o teto em «salir»; depois segue contínuo */
const AIR_V = (S_VENT - S_MOUTH) / Math.max(0.5, T.salir - T.entrar);
const airFront = (t: number) => S_MOUTH + (t - T.entrar) * AIR_V;
export const JARS_X = [-1.85, -0.95, 0.95, 1.85];
const CutQollqa: React.FC<{ t: number }> = ({ t }) => {
  const front = airFront(t), NP = 46, gap = AIR_TOT / NP * 1.0;
  const loop = ease(t, T.entra, T.entra + 0.4), bottomA = t >= T.abajo2, topA = t >= T.arriba5;
  return (
    <G>
      {/* a terra cortada embaixo, o capim da crista em volta */}
      <Box s={[40, 4, 12]} p={[0, -2, -6]} c="#8a6a48" />
      <Box s={[40, 0.06, 12]} p={[0, 0.01, -6]} c="#d6ad48" cast={false} />
      <Box s={[40, 4, 30]} p={[0, -2.02, 15]} c="#c99f3e" />
      {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[40, 0.12, 0.05]} p={[0, -0.4 - i * 0.4, 0.01]} c={i % 2 ? "#7a5c3c" : "#96764f"} cast={false} />)}
      <Tufts id="Q1" H={() => 0} n={260} x={[-20, 20]} z={[-12, 14]} ok={(x, z) => Math.hypot(x, z) > 3.8 && !(Math.abs(z) < 1.4)} s={0.8} />
      {/* base de pedra com o CANAL por dentro (face do corte em z = 0) */}
      <Cyl rt={3.5} h={QWALL0} p={[0, QWALL0 / 2, 0]} c="#8c8376" seg={28} ts={PI / 2} tl={PI} />
      <Box s={[7.0, QWALL0, 0.04]} p={[0, QWALL0 / 2, 0.0]} c="#9a9184" cast={false} />
      <Box s={[3.6, 0.34, 0.08]} p={[1.75, 0.3, 0.03]} c="#1e1712" cast={false} />
      {Array.from({ length: 7 }, (_, i) => <Box key={i} s={[0.06, QWALL0, 0.07]} p={[-3.3 + i * 1.1, QWALL0 / 2, 0.03]} c="#6e665b" cast={false} />)}
      {/* piso de pedra com a fresta por onde o ar sobe */}
      <Box s={[2.6, QFLOOR - QWALL0, 0.06]} p={[-1.45, (QWALL0 + QFLOOR) / 2, 0.02]} c="#b3a998" cast={false} />
      <Box s={[2.6, QFLOOR - QWALL0, 0.06]} p={[1.45, (QWALL0 + QFLOOR) / 2, 0.02]} c="#b3a998" cast={false} />
      <Cyl rt={QWI} h={QFLOOR - QWALL0} p={[0, (QWALL0 + QFLOOR) / 2, 0]} c="#a89e8e" seg={24} ts={PI / 2} tl={PI} />
      <Box s={[0.3, QFLOOR - QWALL0 + 0.02, 2.0]} p={[0, (QWALL0 + QFLOOR) / 2, -1.0]} c="#1e1712" cast={false} />
      {/* parede: meia casca de pedra (por dentro e por fora) e as duas faces cortadas, com o buraco sob o teto à esquerda */}
      <Cyl rt={QW} h={QWALL1 - QWALL0} p={[0, (QWALL0 + QWALL1) / 2, 0]} c="#9a9184" seg={28} ts={PI / 2} tl={PI} open />
      <Cyl rt={QWI} h={QWALL1 - QWALL0} p={[0, (QWALL0 + QWALL1) / 2, 0]} c="#c9bfae" seg={28} ts={PI / 2} tl={PI} open o={{ side: "back" }} />
      {Array.from({ length: 7 }, (_, k) => <Cyl key={k} rt={QWI - 0.01} h={0.04} p={[0, QWALL0 + 0.6 + k * 0.58, 0]} c="#a89e8e" seg={28} ts={PI / 2} tl={PI} open o={{ side: "back" }} cast={false} />)}
      <Box s={[QW - QWI, QWALL1 - QWALL0, 0.06]} p={[(QW + QWI) / 2, (QWALL0 + QWALL1) / 2, 0.0]} c="#8f8678" cast={false} />
      <Box s={[QW - QWI, VENT_Y - 0.2 - QWALL0, 0.06]} p={[-(QW + QWI) / 2, (QWALL0 + VENT_Y - 0.2) / 2, 0.0]} c="#8f8678" cast={false} />
      <Box s={[QW - QWI, QWALL1 - VENT_Y - 0.2, 0.06]} p={[-(QW + QWI) / 2, (VENT_Y + 0.2 + QWALL1) / 2, 0.0]} c="#8f8678" cast={false} />
      {Array.from({ length: 8 }, (_, k) => [1, -1].map((sd) => (sd < 0 && Math.abs(QWALL0 + 0.3 + k * 0.52 - VENT_Y) < 0.3) ? null : <Box key={k * 2 + sd} s={[QW - QWI + 0.02, 0.05, 0.07]} p={[sd * (QW + QWI) / 2, QWALL0 + 0.3 + k * 0.52, 0.01]} c="#6e665b" cast={false} />))}
      <Box s={[0.5, 0.4, 0.5]} p={[-(QW + QWI) / 2, VENT_Y, -0.3]} c="#1e1712" cast={false} />
      {/* teto: meio cone de palha (por dentro dourado-escuro), borda do corte */}
      <Cyl rt={0.06} rb={QW + 0.75} h={2.7} p={[0, QWALL1 + 1.35 - 0.05, 0]} c={THATCH} seg={28} ts={PI / 2} tl={PI} open o={{ side: "double", flat: true }} />
      <Box {...(() => { const x = pipeXf([QW + 0.75, QWALL1 - 0.05, 0.03], [0.05, QWALL1 + 2.65, 0.03]); return { p: x.p, r: x.r, s: [0.32, x.len, 0.08] as V3 }; })()} c={THATCH2} cast={false} />
      <Box {...(() => { const x = pipeXf([-(QW + 0.75), QWALL1 - 0.05, 0.03], [-0.05, QWALL1 + 2.65, 0.03]); return { p: x.p, r: x.r, s: [0.32, x.len, 0.08] as V3 }; })()} c={THATCH2} cast={false} />
      {/* os jarros de milho debulhado no piso */}
      {JARS_X.map((x, i) => <Jar key={i} p={[x, QFLOOR, -0.8 - 0.25 * (i % 2)]} s={1.25} />)}
      {/* o ar: fumacinha branca pelo caminho (entra pelo canal, sobe entre os jarros, sai pelo buraco) */}
      {Array.from({ length: NP }, (_, i) => {
        const s = front - i * gap - fract(t * 0.6) * gap * 0; if (s < 0 || s > AIR_TOT || t < T.entrar - 0.6) return null;
        const [x, y] = airAt(s), wob = 0.08 * Math.sin(t * 6 + i);
        const fade = s > S_VENT ? 1 - clamp((s - S_VENT) / (AIR_TOT - S_VENT)) : 1;
        return <Sph key={i} rad={0.2} p={[x, y + wob, 0.35]} sc={Math.max(0.001, (0.8 + 0.35 * Math.sin(i * 1.7)) * fade)} c="#ffffff" o={{ opacity: 0.85, emissive: "#ffffff", ei: 0.35, depthWrite: false }} cast={false} ws={8} hs={6} />;
      })}
      {/* setas do laço contínuo: de baixo para cima */}
      {loop > 0 && t < C6 ? Array.from({ length: 9 }, (_, i) => {
        const s = fract(i / 9 + t * 0.12) * AIR_TOT, [x, y] = airAt(s), [x2, y2] = airAt(s + 0.3), ang = Math.atan2(y2 - y, x2 - x);
        const on = (s < S_VENT * 0.45 ? bottomA : s > S_VENT * 0.55 ? topA : bottomA) ? 1 : 0.0;
        if (!on) return null;
        return <G key={i} p={[x, y, 0.7]} r={[0, 0, ang - PI / 2]} sc={[loop, loop, loop * 0.15]}>{/* E32 v2: seta chapada de frente para a câmera (o cone de 3 lados lia ao contrário) */}<Cone rad={0.32} h={0.5} seg={4} r={[0, PI / 4, 0]} p={[0, 0.1, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.4 }} cast={false} /><Box s={[0.14, 0.38, 0.14]} p={[0, -0.32, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.4 }} cast={false} /></G>;
      }) : null}
      {/* a umidade: gotinhas azuis que sobem dos jarros e saem com o ar */}
      {t >= T.humedad - 0.1 && t < C6 + 0.2 ? Array.from({ length: 10 }, (_, i) => {
        const a = T.humedad - 0.1 + i * 0.12, u = prog(t, a, a + 1.6); if (u <= 0 || u >= 1) return null;
        const s0 = AIR_CUM[4] - 0.4, [x, y] = airAt(s0 + u * (AIR_TOT - s0)), jx = JARS_X[i % 4];
        const px = u < 0.25 ? lerp(jx, x, u / 0.25) : x, py = u < 0.25 ? lerp(QFLOOR + 1.3, y, u / 0.25) : y;
        return <G key={i} p={[px, py, 0.55]}><Sph rad={0.13} p={[0, 0, 0]} sc={[1, 1.2, 1]} c="#2f8cf0" o={{ emissive: "#2f8cf0", ei: 0.35 }} cast={false} ws={8} hs={6} /><Cone rad={0.09} h={0.16} p={[0, 0.16, 0]} c="#2f8cf0" cast={false} seg={6} /></G>;
      }) : null}
      {/* fundo: outras qollqas da fileira e as serras */}
      <Qollqa p={[-9.5, 0, -9]} yaw={0} />
      <Qollqa p={[9.8, 0, -9.5]} yaw={0} />
      <Qollqa p={[15.5, 0, -14]} yaw={0} />
      <FarRange list={[[-60, -200, 70, 60], [40, -220, 80, 70], [130, -200, 60, 50]]} cap />
      <TimeLapse t={t} />
    </G>
  );
};
/** o milho dura anos: sol e lua passam rápido por trás, à direita (só no plano do jarro intacto) */
const TimeLapse: React.FC<{ t: number }> = ({ t }) => {
  if (t < C7 || t >= T.yCuando) return null;
  const per = 0.95, u = fract((t - C7) / per), sun = Math.floor((t - C7) / per) % 2 === 0, a = PI * (0.15 + 0.7 * u);
  return <G p={[4.4 + 1.1 * Math.cos(a), 3.0 + 2.4 * Math.sin(a), 0.6]}><Sph rad={sun ? 0.5 : 0.36} c={sun ? "#ffd84a" : "#eef4ff"} o={{ emissive: sun ? "#ffc400" : "#dfe8ff", ei: 1.1 }} cast={false} ws={12} hs={8} /></G>;
};

// ================================================================ V: um vale com fileiras de qollqas em várias encostas (não em todas)
export const HVV = (x: number, z: number) => {
  let h = 15 * sstep(clamp((Math.abs(x) - 7) / 26)) + 18 * sstep(clamp((-z - 38) / 28));
  h += 1.2 * Math.sin(z * 0.11) * sstep(clamp((Math.abs(x) - 7) / 10));
  h -= 0.6 * Math.exp(-((x / 1.8) ** 2));
  return h;
};
const colV = (x: number, z: number, y: number) => {
  const r = rnd(Math.floor(x / 2.2) * 19 + Math.floor(z / 2.2) * 23);
  if (y < 0.8) return Math.abs(x) < 1.4 ? "#3f8fb0" : r < 0.3 ? "#4caa3e" : r < 0.6 ? "#6ab646" : r < 0.8 ? "#8fbe4e" : "#3f9a3a";
  if (y < 4) return r < 0.5 ? "#86b04a" : "#9cb24c";
  return r < 0.33 ? "#d8ae46" : r < 0.66 ? "#cb9f3c" : "#e2bc54";
};
const ROWDEF: [string, number, number, number, number][] = [
  ["z", -13, -30, 14, 4], ["z", -19, -34, 18, 4], ["z", -25, -26, 10, 4.5], ["z", -31, -18, 10, 4], ["z", 14, -28, -4, 4], ["z", 20, -32, -8, 4],
  ["x", -46, -12, 12, 4], ["x", -52, -16, 16, 4], ["x", -58, -20, 20, 4],
];
export const VQ: V3[] = (() => {
  const out: V3[] = [];
  for (const [ax, c, a, b, st] of ROWDEF) for (let v = a; v <= b + 0.01; v += st) { const x = ax === "z" ? c : v, z = ax === "z" ? v : c; out.push([x, HVV(x, z), z]); }
  return out.slice(0, NVQ);
})();
const ValleyV: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <Terrain id="V" H={HVV} col={colV} x0={-90} x1={90} z0={-110} z1={70} step={1.2} />
    <Tufts id="V1" H={HVV} n={900} x={[-60, 60]} z={[-80, 40]} ok={(x, z, y) => y > 3} s={1.0} />
    <FarRange list={[[-150, -150, 70, 80], [0, -190, 90, 90], [140, -160, 70, 76], [190, 0, 70, 70], [-190, 10, 70, 70]]} cap />
    <Mist t={t} x={[-6, 6]} z={[-60, 60]} y={0.8} n={10} s={3.5} o={0.35} />
    {VQ.map((q, i) => { const g = i < 9 ? 1 : grow(t, TVQ(i), 0.3); return g > 0 ? <Qollqa key={i} p={q} s={0.62 * Math.max(0.001, g)} yaw={q[0] < -5 ? PI / 2 : q[0] > 5 ? -PI / 2 : 0} /> : null; })}
    {Array.from({ length: 5 }, (_, i) => <House key={i} p={[4 + (i % 2) * 3.5, 0, 8 + i * 3.4]} yaw={-PI / 2 + i * 0.2} />)}
  </G>
);

// ================================================================ o mundo
export const SKY: Record<Isl, [string, string, string]> = {
  F: ["#5aa6e6", "#9dcdf2", "#d4ecfa"], M: ["#3f97ea", "#8cc6f4", "#e2f2fc"], K: ["#5aa6e6", "#a8d0ee", "#dfeef6"], J: ["#3f97ea", "#8cc6f4", "#e2f2fc"],
  C: ["#3f97ea", "#8cc6f4", "#e2f2fc"], Q: ["#3f97ea", "#8cc6f4", "#e2f2fc"], V: ["#3f97ea", "#8cc6f4", "#e2f2fc"],
};
export const QollqasWorld: React.FC<{ t: number }> = ({ t }) => {
  const s = sceneAt(t), tl = tlOf(t), sk = SKY[s];
  return (
    <G>
      <G p={ISL[s]}>
        <SkyG a={sk[0]} b={sk[1]} c={sk[2]} />
        {s === "F" ? <SlopeF tl={tl} /> : null}
        {s === "M" ? <Mountain t={t} /> : null}
        {s === "K" ? <BasketK t={t} /> : null}
        {s === "J" ? <Yard t={t} /> : null}
        {s === "C" ? <Field t={t} /> : null}
        {s === "Q" ? <CutQollqa t={t} /> : null}
        {s === "V" ? <ValleyV t={t} /> : null}
      </G>
    </G>
  );
};
export const World = QollqasWorld;
export { C1, C2, C3, C4, C5, C6, C7, Quad };
