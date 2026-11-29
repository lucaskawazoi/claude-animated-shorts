// Mundo do E23: o Estadio Azteca de brinquedo. O terreno (lote x ±46, z ±34, topo y=0) é uma maquete em blocos: 8 lajes em volta de um
// poço (x ±17, z ±13) cujo fundo desce até y=-10 (a água do subsuelo). O estádio é uma bacia elíptica (cone aberto, escalado x30 z23),
// 66 marcos de concreto, um anel de teto de 24 placas. A planta/linhas de visão ficam na mesa azul DEMO; o problema da vista no P3.
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, Pipe, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog, rnd } from "../../toy/kit";
import { Clouds, Puffs, Sky } from "../../toy/scenery";
import { COSTUMES, Crowd, Worker, poseOf } from "../../toy/worker";
import type { Costume, PoseName } from "../../toy/worker";
import { C1, C3, C5, C7, T } from "./cues";

const PI = Math.PI;
// ---------------------------------------------------------------- geografia
export const RX = 30, RZ = 23, YF = -10, HT = 16, S0 = 0.55;
export const LOTX = 46, LOTZ = 34, PX = 22, PZ = 17, THK = 14;
export const DEMO: V3 = [220, 0, 0];     // a mesa azul: linhas de visão e planta
export const P3: V3 = [-170, 0, -110];   // a arquibancada plana onde ninguém vê
export const BH: V3 = [-98, 0, 22];      // a rocha do gancho (dinamite)
export const XIT: V3 = [-45, 0, -175];   // o vulcão Xitle
export const CUP: V3 = [0, 0, 62];       // a taça
export const WALLX = -11, WALLH = 12;
export const PILE: V3[] = [[60, 0, -7], [60, 0, 7]];
export const ARQ1: V3 = [-8, 0, 22], ARQ2: V3 = [-3.9, 0, 22.3];
export const ROOFY = HT + 1.3, ROOFN = 24, RIBN = 66;
export const EL = (s: number, a: number): [number, number] => [s * RX * Math.cos(a), s * RZ * Math.sin(a)];
const GRASS = "#86c05a", EARTH = "#b88a58", LAVA = "#26262c", LAVA2 = "#31313a", NAVY = "#0c1a30";
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();
const popK = (t: number, a: number, d = 0.25) => (t < a ? 0 : outBack(prog(t, a, a + d)));

/** noite/raio-x: a cúpula azul-marinho cobre o céu e o chão escurece (só muda dentro de planos inteiros: C7→desde e m2026→fim) */
export const XRAY = (_t: number) => false; // o raio-x ciano saiu: «sin un solo apoyo» é o corte lateral (Section)
export const NIGHT = (t: number) => t >= T.m2026 && t < T.manda;
const DUSK = (t: number) => t >= T.manda; // o cartão final: entardecer claro, o estádio brilha
const DARK = (t: number) => NIGHT(t) || DUSK(t);
const gc = (c: string, t: number) => (NIGHT(t) ? qcol(c, NAVY, 0.82) : DUSK(t) ? qcol(c, "#3a5aa8", 0.1) : c);

/** profundidade do poço: pronto no gancho (o estádio existe), zero no terreno de 1962, escavado entre «todo sale volando» e «el hueco» */
export const DEP = (t: number) => (t < T.ciudad ? 10 : 10 * ease(t, T.sale + 0.5, T.hueco + 0.5));
/** o corte lateral (a laje sul some) só entre C3 e «cómo haces» */
export const CUTAWAY = (t: number) => t >= C3 && t < T.como2;
export const PITCH_ON = (t: number) => t < T.ciudad || t >= T.gradas;
const BOWL_K = (t: number) => (t < T.ciudad ? 1 : ease(t, T.gradas, T.gradas + 1.0));
const RIB_AT = (t: number, i: number) => (t < T.ciudad ? 1 : popK(t, T.marcos + (i / RIBN) * 1.5, 0.3));
const WALL_K = (t: number) => ease(t, T.muro, T.invade + 0.3) * (1 - 0.82 * ease(t, T.sale, T.sale + 0.9)) * (1 - ease(t, T.unas + 0.3, T.asi1 + 0.3));

export const XMark: React.FC<{ t: number; a: number; b: number; p: V3; sc?: number }> = ({ t, a, b, p, sc = 1 }) => {
  if (t < a || t > b) return null;
  const k = lerp(1.8, 1, ease(t, a, a + 0.14)) * sc, o = { emissive: "#ff2a1a", ei: 0.9 };
  return <G p={p} sc={k}>{[-1, 1].map((d) => <G key={d} r={[0, 0, (d * PI) / 4]}><Box s={[0.28, 1.1, 0.08]} c="#3a0808" cast={false} /><Box s={[0.18, 0.98, 0.1]} c="#ff3b30" o={o} cast={false} /></G>)}</G>;
};
const Check: React.FC<{ t: number; a: number; p: V3; sc?: number; b?: number; flat?: boolean }> = ({ t, a, p, sc = 1, b = 1e9, flat }) => {
  if (t < a || t > b) return null;
  const k = popK(t, a, 0.3) * sc, o = { emissive: "#35e060", ei: 1 };
  return (
    <G p={p} sc={k} r={flat ? [-PI / 2, 0, 0] : undefined}>
      <G r={[0, 0, PI / 4]} p={[-0.34, -0.02, 0]}><Box s={[0.3, 0.7, 0.1]} c="#063a14" cast={false} /><Box s={[0.2, 0.62, 0.12]} c="#3df06a" o={o} cast={false} /></G>
      <G r={[0, 0, -PI / 4]} p={[0.2, 0.2, 0]}><Box s={[0.3, 1.5, 0.1]} c="#063a14" cast={false} /><Box s={[0.2, 1.42, 0.12]} c="#3df06a" o={o} cast={false} /></G>
    </G>
  );
};
const Arrow: React.FC<{ p: V3; len: number; dir?: 1 | -1; c?: string; w?: number }> = ({ p, len, dir = -1, c = "#ff3b30", w = 0.9 }) => (len < 0.05 ? null : (
  <G p={p}>
    <Box s={[w, len, 0.5]} p={[0, (dir * len) / 2, 0]} c={c} o={{ emissive: c, ei: 0.7 }} cast={false} />
    <Cone rad={w * 1.6} h={w * 2.4} seg={3} p={[0, dir * (len + w * 1.0), 0]} r={[dir < 0 ? PI : 0, 0, 0]} c={c} o={{ emissive: c, ei: 0.7 }} cast={false} />
  </G>
));

// ---------------------------------------------------------------- terreno
const Slab: React.FC<{ x0: number; x1: number; z0: number; z1: number; c: string; y1?: number; y0?: number }> = ({ x0, x1, z0, z1, c, y1 = 0, y0 = -THK }) => (
  <Box s={[x1 - x0, y1 - y0, z1 - z0]} p={[(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]} c={c} o={{ rough: 0.95 }} />
);
const ROCKS: V3[] = Array.from({ length: 40 }, (_, i) => [rnd(i * 3 + 1) * 26 - 45, 0, rnd(i * 3 + 2) * 56 - 28] as V3).filter((p) => !(p[0] > -23.5 && p[2] > -18.5 && p[2] < 18.5) && p[2] < 14);
const Rocks: React.FC = () => (
  <G>{ROCKS.map((q, i) => { const s = lerp(0.8, 2.2, rnd(i + 7)); return <Cone key={i} rad={s} h={s * 1.6} seg={5} p={[q[0], s * 0.7, q[2]]} r={[0, rnd(i) * 3, 0]} c={i % 3 ? "#1b1b20" : "#2d2c33"} o={{ flat: true }} />; })}</G>
);
const HOUSE_C = ["#efe3c6", "#e9d3a8", "#f4ead2", "#dcc08f", "#e8b9a0", "#c9dcc0"];
const Houses: React.FC<{ t: number }> = ({ t }) => (
  <G>
    {Array.from({ length: 22 }, (_, i) => {
      const x = -110 + i * 10 + rnd(i) * 3, z = -70 - rnd(i + 3) * 18, w = 5 + rnd(i + 4) * 3, h = 3 + rnd(i + 8) * 4;
      return <G key={i} p={[x, 0, z]}><Box s={[w, h, 5]} p={[0, h / 2, 0]} c={gc(HOUSE_C[i % 6], t)} /><Box s={[w + 0.5, 0.4, 5.5]} p={[0, h + 0.2, 0]} c={gc("#b5683f", t)} /></G>;
    })}
  </G>
);
const TREES: V3[] = [[70, 0, 40], [78, 0, -30], [-70, 0, 50], [-62, 0, -45], [88, 0, 8], [-80, 0, -20], [52, 0, 60], [-40, 0, 66], [95, 0, 45], [100, 0, -50]];

const Terrain: React.FC<{ t: number }> = ({ t }) => {
  const dep = DEP(t), cut = CUTAWAY(t), hook = t < T.ciudad;
  const west = gc(LAVA, t), east = gc(hook ? LAVA : EARTH, t), g = gc(GRASS, t);
  const BIG = 420;
  return (
    <G>
      <Slab x0={-BIG} x1={BIG} z0={-BIG} z1={BIG} c="#3a2f26" y0={-60} y1={-14.02} />
      <Slab x0={-BIG} x1={BIG} z0={-BIG} z1={-LOTZ} c={g} y0={-2} /><Slab x0={-BIG} x1={BIG} z0={LOTZ} z1={BIG} c={g} y0={-2} />
      <Slab x0={-BIG} x1={-LOTX} z0={-LOTZ} z1={LOTZ} c={g} y0={-2} /><Slab x0={LOTX} x1={BIG} z0={-LOTZ} z1={LOTZ} c={g} y0={-2} />
      {/* lote: norte, sul (some no corte), oeste (lava), leste, poço */}
      <Slab x0={-LOTX} x1={0} z0={-LOTZ} z1={-PZ} c={west} /><Slab x0={0} x1={LOTX} z0={-LOTZ} z1={-PZ} c={east} />
      {cut ? null : <><Slab x0={-LOTX} x1={0} z0={PZ} z1={LOTZ} c={west} /><Slab x0={0} x1={LOTX} z0={PZ} z1={LOTZ} c={east} /></>}
      <Slab x0={-LOTX} x1={-PX} z0={-PZ} z1={PZ} c={west} /><Slab x0={PX} x1={LOTX} z0={-PZ} z1={PZ} c={east} />
      <Slab x0={-PX} x1={0} z0={-PZ} z1={PZ} c={west} y1={-dep} /><Slab x0={0} x1={PX} z0={-PZ} z1={PZ} c={east} y1={-dep} />
      <Rocks />{hook ? <G sc={[-1, 1, 1]}><Rocks /></G> : null}
      {cut ? <Strata t={t} /> : null}
      <Houses t={t} />
      {TREES.map((q, i) => <G key={i} p={q} sc={lerp(1.3, 2.1, rnd(i))}><Cyl rt={0.2} rb={0.28} h={1.4} p={[0, 0.7, 0]} c="#7a4a2a" seg={6} /><Cone rad={1.4} h={2.2} p={[0, 2.4, 0]} c={gc("#3fae2c", t)} seg={6} o={{ flat: true }} /></G>)}
    </G>
  );
};

/** o corte: bandas de terra na face z=PZ (a laje sul foi tirada), do topo ao aquífero azul */
const BANDS_W = [[0, -2, "#3a3a42"], [-2, -5, "#26262c"], [-5, -8, "#32323a"], [-8, -10, "#6a5a48"]] as [number, number, string][];
const BANDS_E = [[0, -2, "#7a5230"], [-2, -5, "#c49a63"], [-5, -8, "#a47a4a"], [-8, -10, "#6a5a48"]] as [number, number, string][];
const Strata: React.FC<{ t: number }> = ({ t }) => {
  const z = PZ + 0.04, face = (x0: number, x1: number, bands: [number, number, string][]) => bands.map(([a, b, c], i) => <Box key={x0 + "_" + i} s={[x1 - x0, a - b, 0.06]} p={[(x0 + x1) / 2, (a + b) / 2, z]} c={c} cast={false} />);
  return (
    <G>
      {face(-LOTX, -PX, BANDS_W)}{face(PX, LOTX, BANDS_E)}
      {/* aquífero (a água do subsuelo) */}
      <Box s={[2 * LOTX, 4, 0.06]} p={[0, -12, z]} c="#3fa0e0" o={{ emissive: "#3fa0e0", ei: 0.35 }} cast={false} />
      {/* régua de profundidade: 10 m */}
      {t >= T.a10 - 0.05 ? <DepthRuler t={t} /> : null}
    </G>
  );
};
const DepthRuler: React.FC<{ t: number }> = ({ t }) => {
  const k = ease(t, T.a10 - 0.05, T.prof + 0.2), L = 10 * k;
  return (
    <G p={[4, 0, 12]}>
      <Box s={[1.5, L + 0.3, 0.9]} p={[0, -L / 2, 0]} c="#1c1208" cast={false} />
      <Box s={[1.0, L, 1.1]} p={[0, -L / 2, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.4 }} cast={false} />
      {Array.from({ length: 6 }, (_, i) => (L > i * 2 + 0.1 ? <Box key={i} s={[3.4, 0.3, 1.2]} p={[1.2, -i * 2, 0]} c="#1c1208" cast={false} /> : null))}
      <Box s={[0.6, 0.12, 1.2]} p={[1.0, 0.3, 0]} c="#ffffff" cast={false} />
      <Box s={[3.6, 0.9, 1.3]} p={[0.9, -L, 0]} c="#ff3b30" o={{ emissive: "#ff3b30", ei: 0.6 }} cast={false} />
    </G>
  );
};

/** água do subsuelo: sobe no fundo do poço e esguicha (T.agua2 → T.brotar); some quando o gramado cobre */
const Water: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.agua2 - 0.1 || PITCH_ON(t)) return null;
  const wl = 1.3 * ease(t, T.agua2, T.brotar + 0.8);
  return (
    <G>
      <Box s={[2 * PX - 0.2, wl + 0.05, 2 * PZ - 0.2]} p={[0, YF + wl / 2, 0]} c="#3aa6ee" o={{ opacity: 0.86, emissive: "#3aa6ee", ei: 0.3, depthWrite: false }} cast={false} />
      {t < T.envez ? Array.from({ length: 7 }, (_, i) => {
        const h = (0.9 + 1.6 * rnd(i + 2)) * (0.6 + 0.4 * Math.sin(t * 8 + i * 2)) * ease(t, T.agua2 + 0.05 * i, T.agua2 + 0.5 + 0.05 * i);
        return h < 0.05 ? null : <G key={i}><Cyl rt={0.28} rb={0.4} h={h} p={[(rnd(i + 9) - 0.5) * 22, YF + h / 2, (rnd(i + 5) - 0.5) * 14]} c="#9fd8ff" o={{ emissive: "#6fc0ff", ei: 0.6, opacity: 0.9 }} seg={8} cast={false} /></G>;
      }) : null}
    </G>
  );
};

// ---------------------------------------------------------------- o estádio
const TIERC = ["#e2553b", "#f2c230", "#3a82d0"];
const Bowl: React.FC<{ k: number; ghost?: boolean }> = ({ k, ghost }) => {
  if (k < 0.02) return null;
  const N = 12, h = (HT - YF) / N;
  return (
    <G p={[0, YF, 0]} sc={[1, Math.max(k, 0.001), 1]}>
      {Array.from({ length: N }, (_, i) => {
        const s0 = S0 + ((1 - S0) * i) / N, s1 = S0 + ((1 - S0) * (i + 1)) / N, c = i % 2 === 0 ? TIERC[Math.floor(i / 4)] : "#d4cfc4";
        return <Cyl key={i} rt={s1} rb={s0} h={h} open seg={56} sc={[RX, 1, RZ]} p={[0, (i + 0.5) * h, 0]} c={ghost ? "#4fdcff" : c} o={ghost ? { side: "double", opacity: 0.3, emissive: "#47d8ff", ei: 0.7, depthWrite: false } : { side: "double", rough: 0.9 }} cast={false} />;
      })}
    </G>
  );
};
const Pitch: React.FC<{ t: number }> = ({ t }) => (PITCH_ON(t) ? (
  <G p={[0, YF + 0.7, 0]}>
    <Box s={[2 * S0 * RX - 0.8, 1.4, 2 * S0 * RZ - 0.8]} c={gc("#3fae3a", t)} cast={false} />
    <Box s={[0.3, 0.05, 2 * S0 * RZ - 2]} p={[0, 0.72, 0]} c="#ffffff" cast={false} />
    <Cyl rt={3.6} h={0.05} p={[0, 0.72, 0]} c="#ffffff" seg={24} cast={false} /><Cyl rt={3.3} h={0.06} p={[0, 0.74, 0]} c={gc("#3fae3a", t)} seg={24} cast={false} />
  </G>
) : null);

/** o marco de concreto (todos IGUAIS, a mesma peça no estádio pronto): um pórtico em «Γ» num plano radial: coluna externa inclinada,
 *  viga inclinada que carrega a arquibancada e viga de topo em balanço que vai segurar o teto. Espaçados por igual ao longo do contorno. */
export const FR = { colB: 1.18, colT: 1.02, colY: 16.9, rakeB: 0.56, rakeY: 14.3, rakeBY: -12.2, cantI: 0.64, cantY: 16.55 };
const Beam: React.FC<{ a: [number, number]; b: [number, number]; th: number; w: number; c: string; z?: number; cast?: boolean }> = ({ a, b, th, w, c, z = 0, cast = true }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return <G p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z]} r={[0, 0, Math.atan2(dy, dx)]}><Box s={[Math.hypot(dx, dy), th, w]} c={c} o={{ rough: 0.9 }} cast={cast} /></G>;
};
export const FRC = "#d2cab8";
const RANG: number[] = (() => { // 66 ângulos com o MESMO espaçamento em arco ao longo da elipse
  const M = 2400, cum = [0]; let pr = EL(1.02, 0);
  for (let j = 1; j <= M; j++) { const q = EL(1.02, (j / M) * 2 * PI); cum.push(cum[j - 1] + Math.hypot(q[0] - pr[0], q[1] - pr[1])); pr = q; }
  return Array.from({ length: RIBN }, (_, i) => { const tg = ((i + 0.3) / RIBN) * cum[M]; let j = 0; while (cum[j + 1] < tg) j++; return ((j + (tg - cum[j]) / (cum[j + 1] - cum[j])) / M) * 2 * PI; });
})();
const Rib: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k < 0.01) return null;
  const dx = RX * Math.cos(a), dz = RZ * Math.sin(a), R = Math.hypot(dx, dz), yaw = -Math.atan2(dz, dx), X = (s: number) => (s - FR.colB) * R;
  return (
    <G p={[FR.colB * dx, 0, FR.colB * dz]} r={[0, yaw, 0]} sc={k}>
      <Beam a={[0, 0]} b={[X(FR.colT), FR.colY]} th={1.1} w={1.7} c={FRC} />
      <Beam a={[X(FR.rakeB), FR.rakeBY]} b={[X(FR.colT) * (FR.rakeY / FR.colY), FR.rakeY]} th={0.9} w={1.5} c={FRC} />
      <Beam a={[X(FR.colT) + 0.55, FR.cantY]} b={[X(FR.cantI), FR.cantY]} th={0.9} w={1.7} c={FRC} />
    </G>
  );
};
const Ribs: React.FC<{ t: number }> = ({ t }) => (
  <G>{Array.from({ length: RIBN }, (_, i) => <Rib key={i} a={-RANG[i]} k={RIB_AT(t, i)} />)}</G>
);

// peças do teto: 24 placas em anel; voam da pilha para o anel
const PLATE = (i: number) => {
  const a = (i / ROOFN) * 2 * PI, [x, z] = EL(0.83, a), R = Math.hypot(RX * Math.cos(a), RZ * Math.sin(a)), phi = Math.atan2(RZ * Math.sin(a), RX * Math.cos(a));
  return { a, p: [x, ROOFY, z] as V3, L: 0.38 * R, W: ((2 * PI * 0.83 * (RX + RZ)) / 2 / ROOFN) * 1.05, yaw: -phi };
};
const PILEJ = (i: number) => 11 - Math.floor(i / 2);
const PILEP = (i: number): V3 => [PILE[i % 2][0], 0.3 + PILEJ(i) * 0.62, PILE[i % 2][2]];
const roofU = (t: number, i: number) => (t < T.ciudad ? 1 : ease(t, T.llego + (i / ROOFN) * 1.9, T.llego + (i / ROOFN) * 1.9 + 0.9));
/** o anel do teto: faixa branca larga que sai do topo dos marcos e avança sobre as gradas; a borda interna (vermelha) fica aberta para o céu */
const RoofRing: React.FC = () => (
  <G>
    <SuperRing a={RX} b={RZ} n={2} f0={0.64} f1={1.04} y0={ROOFY - 0.28} h={0.56} c="#f6f2ea" />
    <SuperRing a={RX} b={RZ} n={2} f0={0.64} f1={0.685} y0={ROOFY - 0.4} h={0.95} c="#d3202c" />
  </G>
);
const Roof: React.FC<{ t: number }> = ({ t }) => {
  if (t >= T.ciudad && t < T.prefab - 0.01) return null;
  if (t < T.ciudad || t >= T.llego + 2.9) return <RoofRing />;
  return (
    <G>
      {Array.from({ length: ROOFN }, (_, i) => {
        const pl = PLATE(i), u = roofU(t, i), seen = t >= T.prefab + (PILEJ(i) / 12) * 1.5 + (i % 2) * 0.05;
        if (!seen) return null;
        const pp = PILEP(i), p: V3 = [lerp(pp[0], pl.p[0], u), lerp(pp[1], pl.p[1], u) + 15 * Math.sin(PI * u), lerp(pp[2], pl.p[2], u)];
        return <G key={i} p={p} r={[0, lerp(0, pl.yaw, u), 0]}><Box s={[pl.L, 0.55, pl.W]} c="#f6f2ea" o={{ rough: 0.6 }} /></G>;
      })}
    </G>
  );
};
const GhostRoof: React.FC<{ t: number }> = ({ t }) => {
  const k = ease(t, T.planeado, T.planeado + 0.4); if (t < T.planeado || t >= T.prefab) return null;
  return (
    <G>
      {[1.03, 0.64].map((s, ri) => Array.from({ length: 56 }, (_, i) => {
        if (i % 2) return null;
        const a = (i / 56) * 2 * PI, [x, z] = EL(s, a), tx = -RX * s * Math.sin(a), tz = RZ * s * Math.cos(a), yaw = -Math.atan2(tz, tx);
        return <Box key={ri + "_" + i} s={[2.1, 0.22, 0.5]} p={[x, ROOFY + 0.4, z]} r={[0, yaw, 0]} sc={k} c="#7ae8ff" o={{ emissive: "#4fdcff", ei: 1 }} cast={false} />;
      }))}
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI, [x, z] = EL(1.03, a), [x2, z2] = EL(0.64, a); return <Pipe key={i} a={[x, ROOFY + 0.4, z]} b={[x2, ROOFY + 0.4, z2]} rad={0.07} c="#7ae8ff" o={{ emissive: "#4fdcff", ei: 1 }} cast={false} seg={4} />; })}
    </G>
  );
};

/** a rua de bandeiras da inauguração: mexicanas, verde-branco-vermelho com o escudo dourado no centro */
const Flags: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.dia - 0.1 || t >= T.m2026) return null;
  const k = ease(t, T.dia - 0.1, T.dia + 0.4);
  return (
    <G sc={[1, k, 1]}>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * 2 * PI + 0.1, [x, z] = EL(1.04, a), sw = 0.18 * Math.sin(t * 4 + i);
        return (
          <G key={i} p={[x, HT - 0.5, z]} r={[0, -a + PI / 2, 0]}>
            <Cyl rt={0.14} h={6} p={[0, 3, 0]} c="#e8e4d8" seg={6} />
            <G p={[0, 5.0, 0]} r={[0, sw, 0]}>
              <Box s={[1.2, 1.5, 0.1]} p={[0.6, 0, 0]} c="#0a8a3c" /><Box s={[1.2, 1.5, 0.12]} p={[1.8, 0, 0]} c="#f6f6f0" /><Box s={[1.2, 1.5, 0.1]} p={[3.0, 0, 0]} c="#d3202c" />
              <Sph rad={0.36} p={[1.8, 0, 0.1]} c="#b8892a" ws={8} hs={6} sc={[1, 1, 0.3]} cast={false} />
            </G>
          </G>);
      })}
    </G>
  );
};
const CROWDN = 420;
const CrowdDots: React.FC<{ t: number }> = ({ t }) => {
  const m = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.95, 1.3, 0.95), inst = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: "#ffffff" }), CROWDN), d = new THREE.Object3D();
    const cols = ["#e2553b", "#f2c230", "#ffffff", "#0a8a3c", "#d3202c", "#3a82d0", "#ff9aa0"];
    for (let i = 0; i < CROWDN; i++) {
      const s = lerp(S0 + 0.03, 0.97, rnd(i * 5 + 1)), a = rnd(i * 5 + 2) * 2 * PI, [x, z] = EL(s, a), y = YF + ((s - S0) / (1 - S0)) * (HT - YF) + 0.7;
      d.position.set(x, y, z); d.rotation.y = -a; d.updateMatrix(); inst.setMatrixAt(i, d.matrix); inst.setColorAt(i, new THREE.Color(cols[i % cols.length]));
    }
    inst.castShadow = false; return inst;
  }, []);
  m.count = Math.round(CROWDN * ease(t, T.dia, T.dia + 1.0));
  return m.count > 0 && t >= T.dia - 0.05 ? <primitive object={m} /> : null;
};

export const Stadium: React.FC<{ t: number }> = ({ t }) => {
  const bowl = BOWL_K(t), ribsOn = t < T.ciudad || t >= T.marcos - 0.05;
  return (
    <G>
      {ribsOn ? <Ribs t={t} /> : null}
      {bowl > 0.02 ? <Bowl k={bowl} /> : null}
      <Pitch t={t} />
      <Roof t={t} />
      <GhostRoof t={t} />
      <Flags t={t} /><CrowdDots t={t} />
      <HeightRuler t={t} />
      <Outline t={t} />
    </G>
  );
};
/** a régua de 60 m (altura dos marcos) ao lado da bacia */
const HeightRuler: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.hasta - 0.1 || t >= T.esq + 1.3) return null;
  const k = ease(t, T.hasta - 0.1, T.alto + 0.1), L = HT * k;
  return (
    <G p={[RX + 9, 0, 6]}>
      <Box s={[0.7, L, 0.5]} p={[0, L / 2, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.35 }} cast={false} />
      {Array.from({ length: 5 }, (_, i) => (L > i * 4 + 0.1 ? <Box key={i} s={[2.2, 0.3, 0.6]} p={[-0.8, i * 4, 0]} c="#1c1208" cast={false} /> : null))}
      <Box s={[2.2, 0.5, 0.7]} p={[0, L, 0]} c="#ff3b30" o={{ emissive: "#ff3b30", ei: 0.5 }} cast={false} />
    </G>
  );
};
const OUTLN = 56;
const Outline: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.quieren || t >= T.asi1) return null;
  const n = Math.round(OUTLN * ease(t, T.quieren, T.cien - 0.1));
  return (
    <G>{Array.from({ length: n }, (_, i) => {
      const a = (i / OUTLN) * 2 * PI, [x, z] = EL(1.0, a), tx = -RX * Math.sin(a), tz = RZ * Math.cos(a), yaw = -Math.atan2(tz, tx);
      return <Box key={i} s={[3.0, 0.18, 0.7]} p={[x, 0.1, z]} r={[0, yaw, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} />;
    })}</G>
  );
};

// ---------------------------------------------------------------- Xitle e a rocha do gancho
export const Xitle: React.FC<{ t: number }> = ({ t }) => (
  <G p={XIT}>
    <Cone rad={70} h={62} seg={9} p={[0, 31, 0]} c={gc("#3a3a42", t)} o={{ flat: true }} />
    <Cone rad={50} h={46} seg={9} p={[10, 25, 12]} c={gc("#2c2c33", t)} o={{ flat: true }} />
    <Cyl rt={9} rb={13} h={3} seg={9} p={[0, 62, 0]} c={gc("#26262c", t)} o={{ flat: true }} />
    <Cyl rt={7} h={0.6} seg={9} p={[0, 63.4, 0]} c="#ff6a1a" o={{ emissive: "#ff5a10", ei: 1.2 }} cast={false} />
    <Puffs t={t} p={[0, 64, 0]} n={8} period={4.5} rise={36} size={7} c="#7a7a82" drift={[6, 0, 3]} />
  </G>
);
const BlastRock: React.FC<{ t: number }> = ({ t }) => (
  <G p={BH}>
    <Box s={[16, 5, 12]} p={[0, 2.5, 0]} c={gc(LAVA, t)} o={{ flat: true }} />
    {[[-5, 4], [-1, 5.8], [4, 4.6]].map(([x, h], i) => <Cone key={i} rad={3.6} h={h} seg={5} p={[x, 5 + h / 2 - 0.3, 0]} c={LAVA2} o={{ flat: true }} />)}
    {[-4.5, -1.5, 1.5, 4.5].map((x, i) => <Sph key={i} rad={0.45} p={[x, 3.2, 6.05]} c="#050507" sc={[1, 1, 0.3]} ws={8} hs={6} cast={false} />)}
    {Array.from({ length: 4 }, (_, i) => <Cyl key={i} rt={0.22} h={1.6} p={[-4.5 + i * 3, 3.2, 6.6]} r={[PI / 2, 0, 0]} c="#d3202c" seg={8} cast={false} />)}
  </G>
);

// ---------------------------------------------------------------- explosões
const ROCKC = ["#1b1b20", "#2d2c33", "#3a3a42", "#252529"];
const Blast: React.FC<{ t: number; p: V3; t0: number; sz?: number; seed?: number; dirX?: number }> = ({ t, p, t0, sz = 1, seed = 0, dirX = 1 }) => {
  const u = t - t0; if (u < -0.02 || u > 3.4) return null;
  const flash = u < 0.45 ? Math.sin(prog(u, 0, 0.45) * PI) : 0, fade = 1 - prog(u, 2.4, 3.4);
  return (
    <G p={p}>
      {flash > 0.01 ? <>
        <Sph rad={1} sc={flash * 3.4 * sz} c="#fff2a8" o={{ emissive: "#ffd24a", ei: 1.6 }} cast={false} />
        <Sph rad={1} sc={flash * 4.6 * sz} c="#ff7a1a" o={{ emissive: "#ff5a10", ei: 1.1, opacity: 0.55, depthWrite: false }} cast={false} /></> : null}
      {Array.from({ length: 5 }, (_, i) => { const s = (0.5 + 0.5 * i / 5) * (1.4 + u * 1.4) * sz * fade * prog(u, 0.05, 0.3); return s < 0.02 ? null : <Sph key={i} rad={1} p={[(rnd(seed + i) - 0.3) * 3 * u * sz * dirX, 1.0 + u * 2.4 + i * 0.3, (rnd(seed + i + 9) - 0.5) * 3 * u * sz]} sc={s} c={i % 2 ? "#5a5a60" : "#3a3a40"} o={{ rough: 1, opacity: 0.85 }} cast={false} ws={8} hs={6} />; })}
      {Array.from({ length: 12 }, (_, i) => {
        const vx = (rnd(seed + i * 3 + 1) - 0.35) * 22 * sz * dirX, vy = (9 + rnd(seed + i * 3 + 2) * 12) * sz, vz = (rnd(seed + i * 3 + 3) - 0.5) * 22 * sz, g = 24;
        const uu = Math.min(u, 1.9), y = vy * uu - 0.5 * g * uu * uu, yy = Math.max(-p[1] + 0.35, y), s = lerp(0.5, 1.4, rnd(seed + i)) * sz * fade;
        return <Box key={i} s={[s, s * 0.8, s * 0.9]} p={[vx * uu * 0.62, yy, vz * uu * 0.62]} r={[u * 4 + i, u * 3, i]} c={ROCKC[i % 4]} o={{ flat: true }} />;
      })}
    </G>
  );
};
/** a parede de lava, os furos, a dinamite, a perfuratriz */
const Wall: React.FC<{ t: number }> = ({ t }) => {
  const k = WALL_K(t), lift = -DEP(t); if (k < 0.01) return null;
  return (
    <G p={[WALLX, lift, 0]}>
      <G sc={[1, k, 1]}>
        <Box s={[8, WALLH, 32]} p={[0, WALLH / 2, 0]} c={LAVA} o={{ flat: true }} />
        {Array.from({ length: 8 }, (_, i) => { const h = 3.5 + rnd(i * 2 + 3) * 4; return <Cone key={i} rad={2.6 + rnd(i) * 1.2} h={h} seg={5} p={[(rnd(i + 5) - 0.5) * 3, WALLH + h / 2 - 0.4, -14 + i * 4]} c={i % 2 ? LAVA2 : "#1b1b20"} o={{ flat: true }} />; })}
        {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[0.8 + rnd(i) * 0.8, 2 + rnd(i + 4) * 2.5, 3 + rnd(i + 8) * 2]} p={[3.8, 1.5 + rnd(i + 2) * 8, -13 + i * 3.2]} r={[rnd(i) * 0.2, rnd(i + 3) * 0.3, rnd(i + 6) * 0.2]} c={i % 2 ? LAVA2 : "#1b1b20"} o={{ flat: true }} />)}
        {Array.from({ length: 6 }, (_, i) => <Box key={i} s={[0.12, 4 + rnd(i) * 3, 0.5]} p={[4.05, 3 + rnd(i + 2) * 5, -12 + i * 4.8]} c="#ff6a1a" o={{ emissive: "#ff5a10", ei: 1.2 }} cast={false} />)}
      </G>
      {t >= T.perforan - 0.1 && t < T.sale + 0.12 ? <Holes t={t} /> : null}
    </G>
  );
};
const HOLES: [number, number][] = [[-12, 4.2], [-6, 7.4], [0, 4.2], [6, 7.4], [12, 4.2]];
const Holes: React.FC<{ t: number }> = ({ t }) => (
  <G>
    {HOLES.map(([z, y], i) => {
      const hk = prog(t, T.perforan + 0.05 + i * 0.16, T.perforan + 0.3 + i * 0.16), dk = prog(t, T.meten + 0.04 + i * 0.1, T.meten + 0.4 + i * 0.1), drilling = hk > 0 && hk < 1;
      return (
        <G key={i}>
          {hk > 0.3 ? <Sph rad={0.6} p={[4.5, y, z]} sc={[0.35, 1, 1]} c="#050507" ws={8} hs={6} cast={false} /> : null}
          {drilling ? <G p={[4.6 + 3.6 - 3.1 * hk + 0.12 * Math.sin(t * 40), y, z]} r={[0, 0, PI / 2]}><Cyl rt={0.16} h={7} c="#8a8f94" seg={6} /><Cyl rt={0.3} h={0.8} p={[0, 3.2, 0]} c="#f2c230" seg={6} /></G> : null}
          {drilling ? <Puffs t={t} p={[4.8, y, z]} n={4} period={0.6} rise={1.4} size={0.5} c="#8a8a90" drift={[1.6, 0, 0]} /> : null}
          {dk > 0 ? <G p={[8.8 - 4.0 * ease(dk, 0, 1), y, z]} r={[0, 0, PI / 2]}><Cyl rt={0.3} h={2.0} c="#d3202c" seg={8} /><Cyl rt={0.31} h={0.35} p={[0, 0.2, 0]} c="#ffffff" seg={8} /><Cyl rt={0.04} h={1.3} p={[0, 1.6, 0]} c="#1c1208" seg={4} />{dk > 0.9 ? <Sph rad={0.18} p={[0, 2.25, 0]} c="#ffd24a" o={{ emissive: "#ffb000", ei: 1.4 }} ws={6} hs={4} cast={false} /> : null}</G> : null}
        </G>
      );
    })}
  </G>
);
const Truck: React.FC<{ p: V3; load: number }> = ({ p, load }) => (
  <G p={p} r={[0, -PI / 2, 0]}>
    <Box s={[2.3, 0.5, 4.6]} p={[0, 1.0, 0]} c="#3a3a40" /><Box s={[2.5, 1.4, 3.2]} p={[0, 1.7, -0.7]} c="#f2c230" /><Box s={[2.3, 1.5, 1.5]} p={[0, 2.0, 1.7]} c="#ffd400" /><Box s={[2.0, 0.5, 0.1]} p={[0, 2.4, 2.46]} c="#9fd8ff" cast={false} />
    {load > 0.02 ? Array.from({ length: 5 }, (_, i) => <Cone key={i} rad={0.7 + 0.2 * (i % 2)} h={1.4} seg={5} p={[(i % 3 - 1) * 0.7, 2.6 * load + 0.2, -1.8 + i * 0.6]} sc={load} c={ROCKC[i % 4]} o={{ flat: true }} />) : null}
    {[[-1.3, -1.5], [1.3, -1.5], [-1.3, 1.5], [1.3, 1.5]].map(([x, z], i) => <Cyl key={i} rt={0.72} h={0.5} p={[x, 0.72, z]} r={[0, 0, PI / 2 + 0]} c="#1c1c20" seg={10} />)}
  </G>
);
const Trucks: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.sale + 0.4) return null;
  const u = ease(t, T.unas + 0.2, T.asi1 + 1.2), load = t < T.unas - 0.2 ? 0 : 1;
  return (
    <G>
      {[-7, 8].map((z, i) => <Truck key={i} p={[-24 - u * (52 + 8 * i), 0, z]} load={load} />)}
    </G>
  );
};

// ---------------------------------------------------------------- pessoas
const FAN: Costume = { skin: "#e0aa82", top: "#e2553b", bottom: "#3b4a6b", hat: "cap", hatC: "#0a8a3c", boot: "#3a2b24", sleeves: true, scarf: "#0a8a3c" };
export const ARQ: Costume = { skin: "#e0aa82", top: "#f4f1ea", bottom: "#2f3340", hat: "none", hatC: "#000", boot: "#241c18", sleeves: true, tie: "#1c2230" };
const ARQ_B: Costume = { skin: "#d39a6c", top: "#f4f1ea", bottom: "#3a3326", hat: "none", hatC: "#000", boot: "#241c18", sleeves: true, scarf: "#2f6fb0", tie: "#5a2a20" };
const CREW: { p: V3; yaw: number; pose: PoseName; ph: number }[] = [
  { p: [-3.4, 0, -10], yaw: -PI / 2, pose: "chisel", ph: 0 }, { p: [-3.2, 0, 0], yaw: -PI / 2, pose: "chisel", ph: 1.3 }, { p: [-3.4, 0, 10], yaw: -PI / 2, pose: "chisel", ph: 2.1 },
  { p: [-3, 0, 5], yaw: -PI / 2, pose: "present", ph: 0.7 }, { p: [-3.4, 0, -5], yaw: -PI / 2, pose: "pull", ph: 1.9 },
];
const WORKERS = (t: number) => (
  <G>
    {t >= T.cien + 0.2 && t < T.sale ? <Crowd t={t} c={COSTUMES.worker} scale={1.15} list={CREW.map((m) => ({ ...m, p: [m.p[0] + (t < T.perforan - 0.3 ? 3 : 0), 0, m.p[2]] as V3 }))} /> : null}
  </G>
);

// o poço e a pilha de rocha: trabalhadores com capacete amarelo cercam a borda do hueco
const RIM: { p: V3; yaw: number; pose: PoseName; ph: number }[] = [
  { p: [-25, 0, 9], yaw: PI / 2, pose: "idle", ph: 0 }, { p: [-25, 0, -8], yaw: PI / 2, pose: "present", ph: 1 }, { p: [25, 0, 6], yaw: -PI / 2, pose: "point", ph: 2 },
  { p: [18, 0, -20], yaw: PI, pose: "idle", ph: 0.4 }, { p: [-10, 0, -21], yaw: PI, pose: "chisel", ph: 3 },
];
const PitCrew: React.FC<{ t: number }> = ({ t }) => (t >= T.asi1 - 0.2 && t < T.marcos ? (
  <G>
    <Crowd t={t} c={COSTUMES.worker} scale={1.15} list={RIM} />
    {t >= T.nose - 0.3 ? <PitDigger t={t} /> : null}
  </G>
) : null);
const PitDigger: React.FC<{ t: number }> = ({ t }) => {
  const sw = Math.sin(t * 7);
  return (
    <G p={[2, YF + 0.5, 3]}>
      <Worker p={[0, 0, 0]} yaw={PI} pose={poseOf("chisel", t)} t={t} scale={1.35} c={COSTUMES.worker} prop="none" mustache />
      <G p={[0.5, 1.1 + 0.2 * Math.abs(sw), 1.2]} r={[0.5 + 0.3 * sw, 0, 0.1]}><Cyl rt={0.07} h={3.2} c="#7a4a2a" seg={6} /><Box s={[0.7, 0.9, 0.12]} p={[0, -1.7, 0]} c="#9aa0a6" /></G>
      <XMark t={t} a={T.nose + 0.3} b={T.como2 - 0.1} p={[0, 5.8, 0]} sc={1.8} />
    </G>
  );
};

/** os dois arquitetos desenrolam a planta (azul) */
export const Blueprint: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.arq - 0.1 || t >= T.pero1 + 0.4) return null;
  const u = ease(t, C1, C1 + 0.5), w = 2.9 * u;
  return (
    <G>
      <Worker p={ARQ2} yaw={0.15} pose={poseOf("present", t + 1)} t={t} scale={1.25} c={ARQ_B} prop="none" />
      {u > 0.02 ? (
        <G p={[(ARQ1[0] + ARQ2[0]) / 2, 2.0, ARQ1[2] + 0.2]}>
          <Box s={[w, 1.7, 0.08]} c="#1f6fd0" o={{ emissive: "#1f6fd0", ei: 0.35 }} cast={false} />
          {u > 0.6 ? <><Box s={[w * 0.86, 0.06, 0.1]} p={[0, 0.7, 0.06]} c="#e8f3ff" cast={false} /><Box s={[w * 0.86, 0.06, 0.1]} p={[0, -0.7, 0.06]} c="#e8f3ff" cast={false} /><Box s={[0.06, 1.4, 0.1]} p={[-w * 0.43, 0, 0.06]} c="#e8f3ff" cast={false} /><Box s={[0.06, 1.4, 0.1]} p={[w * 0.43, 0, 0.06]} c="#e8f3ff" cast={false} /><Cyl rt={0.5} h={0.07} r={[PI / 2, 0, 0]} sc={[1.7, 1, 1]} p={[0, 0, 0.07]} c="#e8f3ff" seg={20} cast={false} /><Cyl rt={0.4} h={0.08} r={[PI / 2, 0, 0]} sc={[1.7, 1, 1]} p={[0, 0, 0.075]} c="#1f6fd0" seg={20} cast={false} /></> : null}
        </G>) : null}
    </G>
  );
};

// ---------------------------------------------------------------- a mesa azul: linhas de visão e a planta
const GRID = Array.from({ length: 13 }, (_, i) => -48 + i * 8);
const Paper: React.FC<{ t: number }> = ({ t }) => (
  <G p={DEMO}>
    <Box s={[110, 0.4, 90]} p={[0, 0, 0]} c={gc("#1d62c8", t)} o={{ rough: 0.95 }} />
    {GRID.map((g) => <Box key={"x" + g} s={[0.18, 0.05, 90]} p={[g, 0.05, 0]} c="#5f9be8" cast={false} />)}
    {GRID.slice(0, 11).map((g) => <Box key={"z" + g} s={[110, 0.05, 0.18]} p={[0, 0.05, g * 0.9]} c="#5f9be8" cast={false} />)}
  </G>
);
const ROWS = 8;
const ROWD = (k: number) => 5 + 1.6 * k;
const EYE = (() => { const e = [1.8]; for (let k = 1; k < ROWS; k++) e.push(0.5 + (e[k - 1] + 0.4 - 0.5) * (ROWD(k) / ROWD(k - 1))); return e; })();
const SightLines: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.calc - 0.2 || t >= T.rect + 0.1) return null;
  const F: V3 = [0, 0.6, 0];
  return (
    <G p={DEMO}>
      <Box s={[26, 0.4, 14]} p={[-13, 0.2, 0]} c="#3fae3a" cast={false} /><Box s={[0.3, 0.06, 14]} p={[-0.2, 0.43, 0]} c="#ffffff" cast={false} />
      <Sph rad={0.55} p={F} c="#ffffff" ws={10} hs={8} />
      {Array.from({ length: ROWS }, (_, k) => {
        const a = T.calc + k * 0.17, h = EYE[k] - 1.35, kk = popK(t, a, 0.22);
        if (kk < 0.01) return null;
        return (
          <G key={k} p={[ROWD(k), 0, 0]} sc={[1, kk, 1]}>
            <Box s={[1.6, h + 0.3, 5]} p={[0, (h + 0.3) / 2 - 0.3, 0]} c={k % 2 ? "#d4cfc4" : "#e2553b"} />
            <Cyl rt={0.4} h={0.9} p={[0, h + 0.75, 0]} c={["#f2c230", "#e2553b", "#3a82d0", "#0a8a3c"][k % 4]} seg={8} /><Sph rad={0.4} p={[0, EYE[k] - 0.2, 0]} c="#e0aa82" ws={10} hs={8} />
          </G>
        );
      })}
      {Array.from({ length: ROWS }, (_, k) => {
        const a = T.calc + 0.12 + k * 0.17, kk = ease(t, a, a + 0.25); if (kk < 0.02) return null;
        const e: V3 = [ROWD(k), EYE[k] - 0.2, 0.05], tip: V3 = [lerp(e[0], F[0], kk), lerp(e[1], F[1], kk), 0.05];
        return <Pipe key={k} a={e} b={tip} rad={0.07} c="#ffe94a" o={{ emissive: "#ffd400", ei: 0.9 }} cast={false} seg={5} />;
      })}
    </G>
  );
};

/** superelipse (n alto = retângulo, n=2 = elipse) extrudada; anel entre f0 e f1 */
const SuperRing: React.FC<{ a: number; b: number; n: number; f0: number; f1: number; y0: number; h: number; c: string }> = ({ a, b, n, f0, f1, y0, h, c }) => {
  const nq = Math.round(n * 4) / 4;
  const geo = useMemo(() => {
    const pts = (f: number) => Array.from({ length: 72 }, (_, i) => { const th = (i / 72) * 2 * PI, cx = Math.cos(th), sz = Math.sin(th); return new THREE.Vector2(f * a * Math.sign(cx) * Math.abs(cx) ** (2 / nq), f * b * Math.sign(sz) * Math.abs(sz) ** (2 / nq)); });
    const sh = new THREE.Shape(pts(f1)); sh.holes.push(new THREE.Path(pts(f0).reverse()));
    const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, steps: 1 }); g.rotateX(-PI / 2); return g;
  }, [a, b, nq, f0, f1, h]);
  return <mesh position={[0, y0, 0]} geometry={geo} material={mat(c, { side: "double" })} castShadow receiveShadow />;
};
const PlanMorph: React.FC<{ t: number }> = ({ t }) => {
  const w1 = t >= C5 && t < T.calc - 0.1, w2 = t >= T.rect - 0.1 && t < T.asiento; if (!w1 && !w2) return null;
  const n = lerp(14, 2, ease(t, T.rect + 0.9, T.oval + 0.9)), A = 11.5, B = 9, k = popK(t, w1 ? C5 : T.rect - 0.1, 0.3);
  return (
    <G p={DEMO} sc={[k, 1, k]}>
      <Box s={[2 * A * 0.55, 0.5, 2 * B * 0.55]} p={[0, 0.25, 0]} c="#3fae3a" cast={false} />
      <SuperRing a={A} b={B} n={n} f0={0.62} f1={0.74} y0={0} h={0.9} c="#e2553b" />
      <SuperRing a={A} b={B} n={n} f0={0.74} f1={0.87} y0={0} h={1.6} c="#f2c230" />
      <SuperRing a={A} b={B} n={n} f0={0.87} f1={1.0} y0={0} h={2.3} c="#3a82d0" />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI + 0.2; return <Check key={i} t={t} a={T.gradas + 0.35 + i * 0.2} p={[A * 0.8 * Math.cos(a), 5.0, B * 0.8 * Math.sin(a)]} sc={2.3} flat b={T.asiento} />; })}
    </G>
  );
};

// ---------------------------------------------------------------- P3: a arquibancada plana, a coluna e a vista tapada
const FlatStand: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.pero3 - 0.2 || t >= T.como3) return null;
  const fans: { p: V3; yaw: number; pose: PoseName; ph: number }[] = [];
  for (let k = 0; k < 7; k++) for (let j = 0; j < 4; j++) fans.push({ p: [ROWD3(k), 0.5 * k, -5 + j * 3.4 + (k % 2) * 1.1], yaw: -PI / 2, pose: (["cheer", "idle", "present", "idle"] as PoseName[])[(k + j) % 4], ph: k * 0.37 + j });
  return (
    <G p={P3}>
      <Box s={[40, 0.4, 24]} p={[-22, 0.2, 0]} c="#3fae3a" cast={false} /><Box s={[0.3, 0.06, 24]} p={[-3, 0.45, 0]} c="#ffffff" cast={false} />
      {Array.from({ length: 7 }, (_, k) => <Box key={k} s={[2, 0.5 * k + 0.5, 22]} p={[ROWD3(k), (0.5 * k + 0.5) / 2, 0]} c={k % 2 ? "#cfc9bc" : "#9aa0a6"} />)}
      <Crowd t={t} list={fans.filter((f) => !(f.p[0] > 9 && f.p[0] < 17 && Math.abs(f.p[2] - 1.5) < 1.9))} c={FAN} scale={0.95} />
      <Sph rad={1.0} p={[-3.5, 1.5, 0]} c="#ffffff" ws={12} hs={9} />
      <Box s={[2.4, 11, 2.4]} p={[ROWD3(3), 5.5, 1.5]} c="#b9b4a8" />
    </G>
  );
};
const ROWD3 = (k: number) => 4 + 2 * k;
const FlatBlocked: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.pero3 - 0.2 || t >= T.como3) return null;
  const fx = ROWD3(6), fy = 0.5 * 6 + 0.5, kk = ease(t, T.partido, T.partido + 0.5), lean = 0.2 + 0.12 * Math.sin((t - T.partido) * 5);
  const eye: V3 = [fx - Math.sin(lean) * 2.2, fy + Math.cos(lean) * 2.2, 1.5], ball: V3 = [-3.5, 1.5, 0], endX = ROWD3(3) + 1.25, u = ((eye[0] - endX) / (eye[0] - ball[0])) * kk;
  return (
    <G p={P3}>
      <G p={[fx, fy, 1.5]} r={[0, 0, lean]}><Worker p={[0, 0, 0]} yaw={-PI / 2} pose={poseOf("point", t)} t={t} scale={0.95} c={{ ...FAN, scarf: "#e0262b" }} /></G>
      {kk > 0 ? <Pipe a={eye} b={[lerp(eye[0], ball[0], u), lerp(eye[1], ball[1], u), lerp(eye[2], ball[2], u)]} rad={0.12} c="#ffe94a" o={{ emissive: "#ffd400", ei: 0.9 }} cast={false} seg={5} /> : null}
      <G p={[endX + 0.6, 6.2, 1.5]} r={[0, 2.37, 0]}><XMark t={t} a={T.nada - 0.1} b={C5 - 0.04} p={[0, 0, 0]} sc={2.3} /></G>
    </G>
  );
};


// ---------------------------------------------------------------- corte lateral de UMA arquibancada (o voadiço do teto)
export const SEC: V3 = [-300, 0, 150];
const SR = 26.4, SXf = (s: number) => (s - 1.02) * SR, SECY = (s: number) => YF + ((s - S0) / (1 - S0)) * (HT - YF);
const Section: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.llego - 0.05 || t >= T.desde) return null;
  const dark = t >= C7, bg = dark ? "#0e2147" : "#bfe0ff", N = 12;
  const roofK = ease(t, T.llego + 0.2, T.volando + 0.4), xo = 0.55, xi = lerp(xo - 1.0, SXf(0.64), roofK), len = xo - xi;
  const rk = ease(t, T.volando - 0.2, T.m50 + 0.3), rl = len * rk;
  const gk = popK(t, T.apoyo + 0.05, 0.3) * (1 - ease(t, T.dentro - 0.05, T.dentro + 0.2)), gx = xi + 1.4, gy0 = SECY(gx / SR + 1.02) + 0.6, gy1 = ROOFY - 0.3;
  const free = ease(t, T.dentro + 0.1, T.dentro + 0.4);
  return (
    <G p={SEC}>
      <Box s={[120, 70, 0.6]} p={[-4, 6, -7]} c={bg} cast={false} recv={false} />
      <Box s={[40, 14, 5]} p={[SXf(1.0) + 20.2, -7, 0]} c="#9a7448" o={{ rough: 0.95 }} />
      <Box s={[40, 0.4, 5.2]} p={[SXf(1.0) + 20.2, 0.1, 0]} c="#86c05a" />
      <Box s={[12, 1.4, 5]} p={[SXf(S0) - 6, YF + 0.7, 0]} c="#3fae3a" />
      <Box s={[0.4, 0.05, 5]} p={[SXf(S0) - 5.8, YF + 1.43, 0]} c="#ffffff" cast={false} />
      <Sph rad={0.7} p={[SXf(S0) - 9, YF + 2.1, 0]} c="#ffffff" ws={10} hs={8} />
      {Array.from({ length: N }, (_, i) => {
        const s0 = S0 + ((1 - S0) * i) / N, s1 = S0 + ((1 - S0) * (i + 1)) / N, x0 = SXf(s0), x1 = SXf(s1), top = SECY(s1), c = i % 2 === 0 ? TIERC[Math.floor(i / 4)] : "#d4cfc4";
        const hop = 0.14 * Math.abs(Math.sin(t * 6 + i * 1.7)), px = (x0 + x1) / 2;
        return (
          <G key={i}>
            <Box s={[x1 - x0 + 0.02, top - (YF - 1.5), 4]} p={[(x0 + x1) / 2, (top + YF - 1.5) / 2, 0]} c={c} o={{ rough: 0.9 }} />
            {[-1.0, 1.0].map((zz, j) => <G key={j} p={[px, top + hop, zz]}>
              <Cyl rt={0.34} h={1.1} p={[0, 0.55, 0]} c={["#e2553b", "#f2c230", "#ffffff", "#0a8a3c", "#3a82d0"][(i + 2 * j) % 5]} seg={8} />
              <Sph rad={0.3} p={[0, 1.4, 0]} c="#e0aa82" ws={8} hs={6} />
            </G>)}
          </G>
        );
      })}
      <Beam a={[SXf(FR.colB), 0]} b={[0, FR.colY]} th={1.1} w={1.7} c={FRC} z={2.9} />
      <Beam a={[SXf(FR.rakeB), FR.rakeBY]} b={[SXf(FR.colB) * (1 - FR.rakeY / FR.colY), FR.rakeY]} th={0.9} w={1.5} c={FRC} z={2.9} />
      <Beam a={[0.55, FR.cantY]} b={[SXf(FR.cantI), FR.cantY]} th={0.9} w={1.7} c={FRC} z={2.9} />
      <Box s={[len, 0.56, 6.4]} p={[(xo + xi) / 2, ROOFY, 0]} c="#f6f2ea" o={{ rough: 0.6 }} />
      <Box s={[0.7, 0.95, 6.4]} p={[xi + 0.35, ROOFY - 0.1, 0]} c="#d3202c" />
      {rk > 0.02 ? <G p={[0, ROOFY + 2.4, 0]}>
        <Box s={[rl, 0.4, 0.5]} p={[xo - rl / 2, 0, 0]} c="#ffd400" o={{ emissive: "#ffb000", ei: 0.6 }} cast={false} />
        <Box s={[0.5, 2.0, 0.6]} p={[xo, 0, 0]} c="#ff3b30" o={{ emissive: "#ff3b30", ei: 0.6 }} cast={false} />
        <Box s={[0.5, 2.0, 0.6]} p={[xo - rl, 0, 0]} c="#ff3b30" o={{ emissive: "#ff3b30", ei: 0.6 }} cast={false} />
      </G> : null}
      {gk > 0.02 ? <Box s={[1.3, gy1 - gy0, 1.3]} p={[gx, (gy0 + gy1) / 2, 0]} sc={[1, gk, 1]} c="#ff8a7a" o={{ opacity: 0.6, emissive: "#ff5a4a", ei: 0.7, depthWrite: false }} cast={false} /> : null}
      <XMark t={t} a={T.apoyo + 0.45} b={T.dentro - 0.05} p={[gx, (gy0 + gy1) / 2 + 1, 4]} sc={3.6} />
      {free > 0.02 ? <G p={[xi + len / 2, 10.5, 4]} sc={free}><Check t={t} a={T.dentro + 0.1} p={[0, 0, 0]} sc={4.6} /></G> : null}
    </G>
  );
};

// ---------------------------------------------------------------- a taça, os fogos, as cúpulas
const Cup: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.desde - 0.1 || t >= T.m2026) return null;
  const k = popK(t, T.desde, 0.4), spin = (t - T.desde) * 1.6, o = { metal: 0.8, rough: 0.28, emissive: "#c9961a", ei: 0.35 };
  return (
    <G p={CUP} sc={k}>
      <Cyl rt={3.4} rb={3.8} h={1.6} p={[0, 0.8, 0]} c="#b9b4a8" seg={16} /><Cyl rt={2.6} rb={3.0} h={0.8} p={[0, 2.0, 0]} c="#cfc9bc" seg={16} />
      <G p={[0, 2.4, 0]} r={[0, spin, 0]}>
        <Cyl rt={1.0} rb={0.6} h={0.8} p={[0, 0.4, 0]} c="#f2c230" o={o} seg={14} /><Cyl rt={0.45} rb={0.7} h={2.4} p={[0, 2.0, 0]} c="#f6cf47" o={o} seg={14} />
        <Cyl rt={1.7} rb={0.55} h={2.2} p={[0, 4.4, 0]} c="#f8d553" o={o} seg={16} /><Sph rad={0.5} p={[1.75, 4.9, 0]} c="#f2c230" o={o} sc={[0.6, 1.3, 0.6]} /><Sph rad={0.5} p={[-1.75, 4.9, 0]} c="#f2c230" o={o} sc={[0.6, 1.3, 0.6]} />
      </G>
    </G>
  );
};
const BURSTS: [number, V3, string][] = [[0.15, [-18, 38, 6], "#ff4d6d"], [0.55, [16, 44, -4], "#ffd400"], [0.95, [0, 50, 10], "#4fdcff"], [1.35, [-26, 34, -10], "#5cff7a"], [1.7, [24, 38, 12], "#ff9a3c"], [2.05, [4, 46, -12], "#d38aff"]];
const Fireworks: React.FC<{ t: number }> = ({ t }) => (
  <G>{BURSTS.map(([dt, c, col], b) => {
    const u = t - (T.m2026 + dt); if (u < 0 || u > 2.6) return null;
    return <G key={b} p={c}>{Array.from({ length: 30 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 30, r = Math.sqrt(1 - y * y), ph = i * 2.399, R = 11 * Math.sqrt(prog(u, 0, 1.0)), s = 0.7 * (1 - prog(u, 1.2, 2.6));
      return s < 0.03 ? null : <Sph key={i} rad={1} sc={s} p={[Math.cos(ph) * r * R, y * R - 3.2 * u * u, Math.sin(ph) * r * R]} c={col} o={{ emissive: col, ei: 1.6 }} ws={6} hs={4} cast={false} />;
    })}</G>;
  })}</G>
);
const Dome: React.FC<{ t: number }> = ({ t }) => (DARK(t) ? <mesh><sphereGeometry args={[330, 24, 14]} /><meshBasicMaterial color={NIGHT(t) ? NAVY : "#6a94e0"} side={THREE.BackSide} fog={false} /></mesh> : null);
const Stars: React.FC<{ t: number }> = ({ t }) => (NIGHT(t) ? <G>{Array.from({ length: 70 }, (_, i) => <Sph key={i} rad={0.7} p={[(rnd(i) - 0.5) * 420, 40 + rnd(i + 3) * 140, (rnd(i + 8) - 0.5) * 420]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1.2 }} ws={4} hs={3} cast={false} />)}</G> : null);

const PPN = 520;
const PeopleDots: React.FC<{ t: number }> = ({ t }) => {
  const m = useMemo(() => {
    const inst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.35, 0.45, 1.5, 6), new THREE.MeshStandardMaterial({ color: "#ffffff" }), PPN), d = new THREE.Object3D();
    const cols = ["#e2553b", "#f2c230", "#ffffff", "#0a8a3c", "#3a82d0", "#ff9aa0", "#d3202c"];
    for (let i = 0; i < PPN; i++) { const a = rnd(i * 4 + 1) * 2 * PI, s = Math.sqrt(rnd(i * 4 + 2)) * 0.97, [x, z] = EL(s, a); d.position.set(x, 0.8, z); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); inst.setColorAt(i, new THREE.Color(cols[i % 7])); }
    return inst;
  }, []);
  m.count = Math.round(PPN * ease(t, T.cien, T.cien + 0.9));
  return t >= T.cien && t < T.pero1 + 0.2 && m.count > 0 ? <primitive object={m} /> : null;
};
const BowlChecks: React.FC<{ t: number }> = ({ t }) => (t >= T.asiento && t < T.asi3 + 0.2 ? (
  <G>{Array.from({ length: 16 }, (_, i) => { const a = 0.15 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.39, [x, z] = EL(0.78, a), y = YF + ((0.78 - S0) / (1 - S0)) * (HT - YF) + 3.2; return <G key={i} p={[x, y, z]} r={[0, Math.atan2(-x, -z), 0]}><Check t={t} a={T.asiento + 0.04 + i * 0.1} p={[0, 0, 0]} sc={3.2} b={T.asi3 - 0.1} /></G>; })}</G>
) : null);

export const World: React.FC<{ t: number }> = ({ t }) => {
  return (
    <>
      <Sky />{DARK(t) ? null : <Clouds t={t} />}
      <Dome t={t} /><Stars t={t} />
      <Terrain t={t} /><Xitle t={t} /><BlastRock t={t} />
      <Stadium t={t} /><Wall t={t} /><Trucks t={t} />
      {WORKERS(t)}<PitCrew t={t} /><Blueprint t={t} /><Water t={t} />
      <Blast t={t} p={[BH[0] + 0.5, 3.2, BH[2] + 6.4]} t0={T.dinam0 + 0.1} sz={1.0} seed={4} dirX={1} />
      {HOLES.map(([z, y], i) => <Blast key={i} t={t} p={[WALLX + 4.6, y + 0.5, z]} t0={T.sale + 0.04 + i * 0.15} sz={1.0} seed={20 + i * 7} dirX={1} />)}
      <XMark t={t} a={T.invade} b={T.como1 - 0.1} p={[WALLX + 6.5, WALLH + 2, 0]} sc={3.2} />
      <Paper t={t} /><SightLines t={t} /><PlanMorph t={t} />
      <FlatStand t={t} /><FlatBlocked t={t} /><Section t={t} />
      {t >= T.envez && t < T.marcos + 0.1 ? <DigArrows t={t} /> : null}
      <Cup t={t} /><Fireworks t={t} /><PeopleDots t={t} /><BowlChecks t={t} />
    </>
  );
};
const DigArrows: React.FC<{ t: number }> = ({ t }) => {
  const down = t < T.sube, k = down ? popK(t, T.envez + 0.1, 0.3) : popK(t, T.sube, 0.35);
  return down
    ? <G p={[0, 6, 0]} sc={k}><Arrow p={[0, 12, 0]} len={9} dir={-1} c="#ff3b30" w={1.6} /><XMark t={t} a={T.envez + 0.45} b={T.sube} p={[0, 5, 6]} sc={3.4} /></G>
    : <G p={[0, 14, 0]} sc={k}><Arrow p={[0, -6, 0]} len={11} dir={1} c="#3df06a" w={1.8} /></G>;
};
export { C1, popK };
