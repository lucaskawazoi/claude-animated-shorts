// AS AVES: um construtor só (`Ave`), uma ficha por espécie.
import React from "react";
import * as THREE from "three";
import { PI, V3, mix } from "../../v4/num";
import { GEO, INK, Seg, TM, Traco } from "../../v4/malha";
import { cabeca, lathe, planisferio } from "./cabeca";
import { Cara, Gota, Olho } from "./rosto-bicho";
void THREE;

// ---------------- aves ----------------
export type AveDef = { id: string; c: string; d: string; barriga: string; asa: string; bico: [string, number, number]; iris: [string, string]; crista?: string; pescoco?: string; gordo?: number };
export const POMBO: AveDef = { id: "pombo", c: "#8f9fce", d: "#6a78ae", barriga: "#c3cdec", asa: "#7687bd", bico: ["#ffb52e", 0.16, 0.26], iris: ["#c2420e", "#ff9a3d"], crista: "#5fd0b0", pescoco: "#5fd0b0" };
export const PATO: AveDef = { id: "pato", c: "#ffffff", d: "#dfe3f5", barriga: "#ffffff", asa: "#eef0fb", bico: ["#ff9a1f", 0.3, 0.2], iris: ["#26408f", "#7fb0ff"], gordo: 1.15 };
export const PAPAGAIO: AveDef = { id: "papagaio", c: "#2fae54", d: "#1d7d3a", barriga: "#ffd23f", asa: "#e8453b", bico: ["#4a4470", 0.24, 0.2], iris: ["#a34a00", "#ffc04a"], crista: "#ffd23f" };
const bicoG = lathe([[0.001, 0.5], [0.1, 0.36], [0.24, 0.12], [0.36, -0.2], [0.42, -0.5], [0.001, -0.5]], 24), asaG = lathe([[0.001, 0.05], [0.2, 0.02], [0.33, -0.16], [0.36, -0.42], [0.27, -0.72], [0.12, -0.94], [0.001, -1.0]], 28, 30);
/** ave em pé, de frente para +z; cabeça e corpo num ovo só. `asas`: 0 fechada .. 1 aberta; `tapa` = a asa na frente do bico */
export const Ave: React.FC<{ e: AveDef; p?: V3; ry?: number; s?: number; t: number; f?: Cara; cab?: V3; asas?: [number, number]; tapa?: number; seed?: number; bate?: number }> = ({ e, p = [0, 0, 0], ry = 0, s = 1, t, f = {}, cab = [0, 0, 0], asas = [0, 0], tapa = 0, seed = 0, bate = 0 }) => {
  const g = e.gordo ?? 1, C = cabeca({ id: "ave", s: [0.86, 0.84, 0.82], b: [[0, -0.1, 0.03, 0.5]] }), B = cabeca({ id: `ave-c${g}`, s: [0.95 * g, 1.0, 0.95 * g], b: [[0, -0.5, 0.12, 0.8], [PI, 0.0, 0.16, 0.6], [0, 1.4, -0.16, 0.7]] }), r = 0.012 * Math.sin(t * 2.4 + seed);
  const tC = planisferio(`ave-${e.id}`, e.c, ({ mancha }) => { mancha(0, -0.7, 1.2, 0.35, e.d); mancha(0.72, -0.25, 0.17, 0.11, "rgba(255,120,140,0.4)"); mancha(-0.72, -0.25, 0.17, 0.11, "rgba(255,120,140,0.4)"); }), tB = planisferio(`avec-${e.id}`, e.c, ({ mancha, g: G2, em }) => { if (e.pescoco) { mancha(0, 1.0, 3.3, 0.3, e.pescoco); mancha(0, 0.84, 3.3, 0.14, "#b28ae0"); } mancha(0, -0.3, 0.75, 0.85, e.barriga); G2.strokeStyle = e.d; G2.lineWidth = 0.012; G2.lineCap = "round"; for (let i = 0; i < 9; i++) { const [x, y] = em(-0.42 + 0.42 * (i % 3) + (Math.floor(i / 3) % 2 ? 0.2 : 0), -0.1 - 0.28 * Math.floor(i / 3)); G2.beginPath(); G2.arc(x, y, 0.028, 0.2, PI - 0.2); G2.stroke(); } });
  const b = 1 + 0.0 * r, abre = f.abre ?? 0, [bc, bw, bl] = e.bico, B0 = C.sup(0, -0.08, -0.02);
  return (<Traco.Provider value={0.017 * s}><group position={p} rotation={[0, ry, 0]} scale={s}>
    {[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[k * 0.17, 0.26, 0.02]} b={[k * 0.18, 0.05, 0.06]} r={0.035} c="#ff8a5a" /><TM geo={GEO.sphM} c="#ff8a5a" p={[k * 0.19, 0.035, 0.13]} s={[0.24, 0.07, 0.28]} /></React.Fragment>)}
    <TM geo={B.g} c="#ffffff" map={tB} p={[0, 0.66, -0.04]} s={[1 + r, b, 1 + r]} /><TM geo={GEO.sphM} c={e.d} p={[0, 0.5, -0.62]} r={[0.5, 0, 0]} s={[0.4, 0.14, 0.5]} />
    {([-1, 1] as const).map((k) => { const a = asas[k > 0 ? 1 : 0], ta = k > 0 ? tapa : 0, w = 0.45 * Math.sin(t * 24 + (k > 0 ? 0 : 0.4)) * bate; return <group key={k} position={[k * mix(0.46 * g, 0.36, ta), mix(0.98, 0.86, ta), mix(0.02, 0.72, ta)]} rotation={[mix(0, -0.35, ta), 0, k * (0.1 + 2.0 * a + w) * (1 - ta) - ta * 2.55]}><TM geo={asaG} c={e.asa} s={[mix(0.3, 0.95, ta), mix(0.8, 0.82, ta), mix(0.95, 0.3, ta)]} />{[0, 1].map((i) => <Seg key={i} a={ta > 0.5 ? [-0.06 + 0.13 * i, -0.62, 0.1] : [k * 0.1, -0.5, -0.06 + 0.12 * i]} b={ta > 0.5 ? [-0.05 + 0.1 * i, -0.76, 0.07] : [k * 0.075, -0.68, -0.05 + 0.1 * i]} r={0.011} c={INK} noOl sh={false} />)}</group>; })}
    <group position={[0, 1.42 + r, 0.06]} rotation={cab}><TM geo={C.g} c="#ffffff" map={tC} />{e.crista ? [0, 1, 2].map((i) => <group key={i} position={[0.02 * i - 0.02, 0.38, -0.05 - 0.05 * i]} rotation={[-0.3 - 0.35 * i, 0, 0.25 - 0.25 * i]}><TM geo={GEO.mecha} c={e.crista!} p={[0, 0.1, 0]} s={[0.1, 0.3, 0.07]} ol={0.8} /></group>) : null}
      {([-1, 1] as const).map((k) => <Olho key={k} c={C} k={k} f={f} o={{ az: 0.42, el: 0.2, w: 0.27, h: 0.31, pele: e.d, iris: e.iris, kIris: 0.76 }} />)}
      <group position={B0.p} quaternion={B0.q}><group rotation={[PI / 2 - 0.12 * abre, 0, 0]} position={[0, 0.02, bl * 0.42]}><TM geo={bicoG} c={bc} s={[bw * 1.3, bl * 1.15, bw * 0.75]} /></group><group rotation={[PI / 2 + 0.15 + 0.6 * abre, 0, 0]} position={[0, -0.045 - 0.05 * abre, bl * 0.3]}><TM geo={bicoG} c={bc} s={[bw * 1.05, bl * 0.85, bw * 0.5]} /></group></group>
      {f.suor ? <Gota p={C.sup(0.95, 0.6 - 0.4 * ((t * 0.6) % 1), 0.04).p} s={0.13 * f.suor} /> : null}</group>
  </group></Traco.Provider>);
};
