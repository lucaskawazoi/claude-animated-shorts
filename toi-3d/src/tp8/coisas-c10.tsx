// CENAS 10, 16 e 17 · objetos simples de cena: o espelho que reflete de verdade, escova e espuma, o band-aid do pãozinho, o chinelo verde de bolinha, a lâmpada nova, a escada, a malinha da mariposa e a marca de quem sentou no morro.
import { MarcaArte } from "./campo-arte";
import React from "react";
import * as THREE from "three";
import { PI, V3, mix3, rnd } from "../v4/num";
import { GEO, Seg, TM, Traco } from "../v4/malha";
import { Def, solve } from "../v4/atuar";
import { Cx } from "../v4/mundo";
import { arte2 } from "../pecas/arte";
import { FundoEspelhado } from "../pecas/casa/banheiro";
import { MariposaPantufa } from "../pecas/casa/corredor";
import { Curativo } from "../pecas/casa/banheiro";
import { ChineloVerde2, EscadaAbre2, Escova2, Espuma2, LampadaNova2, Malinha2 } from "./miudos-arte2";
import { Chinelo, Corredor8 } from "./lugar-casa";
import { S, mao, naCara } from "./util8";

// ---------------- o espelho do banheiro: quem está em `children` (no lugar de verdade) aparece refletido no vidro ----------------
/** o vidro fica em x −1,24; o reflexo é a mesma gente do outro lado dele. Quem está lá é pintado primeiro; depois o vidro «carimba» a profundidade, e a parede não passa por cima */
const XV = -1.24, pintado = new WeakMap<THREE.Material, THREE.Material>();
/** o rosto é adesivo transparente: no reflexo ele precisa ser pintado junto com a cabeça, antes do carimbo */
const jaPinta = (m: THREE.Material) => { let q = pintado.get(m); if (!q) { q = m.clone(); q.transparent = false; q.blending = THREE.CustomBlending; q.blendSrc = THREE.SrcAlphaFactor; q.blendDst = THREE.OneMinusSrcAlphaFactor; q.depthWrite = false; pintado.set(m, q); } return q; };
const tras = (g: THREE.Group | null) => { g?.traverse((o) => { const e = o as THREE.Mesh; if (o.renderOrder > -50) o.renderOrder -= 100; const m = e.material as THREE.Material | undefined; if (m && !Array.isArray(m) && m.transparent) { e.material = jaPinta(m); o.renderOrder += 20; } }); };
let carimbo: THREE.MeshBasicMaterial | null = null;
export const Espelho: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => { carimbo ??= new THREE.MeshBasicMaterial({ colorWrite: false }); return <><group ref={tras} position={[2 * XV, 0, 0]} scale={[-1, 1, 1]}><Corredor8 t={t} vazio portaB={null as any} sem="lampada" />{arte2() ? <FundoEspelhado /> : <><Cx s={[0.04, 2.45, 2.5]} p={[1.02, 1.22, 9.07]} c="#6fd2e0" rd={0.005} noOl /><Cx s={[2.3, 2.45, 0.04]} p={[-0.05, 1.22, 10.32]} c="#7fdbe8" rd={0.005} noOl /><Cx s={[2.2, 0.02, 2.5]} p={[-0.05, -0.012, 9.07]} c="#ffd3e0" rd={0.005} noOl /><Cx s={[2.2, 0.02, 2.5]} p={[-0.05, 2.46, 9.07]} c="#e9f6ff" rd={0.005} noOl /></>}{children}</group>
  <mesh position={[XV, 1.42, 8.55]} rotation={[0, PI / 2, 0]} material={carimbo} renderOrder={-40}><planeGeometry args={[0.55, 0.7]} /></mesh></>; };

/** escova na mão 1; a ponta vai à boca (`k` 1) ou fica no ar (`k` 0) */
export const EscovaD: React.FC<{ d: Def; s: S; k?: number; u?: number }> = ({ d, s, k = 1, u = 0 }) => { const a = mao(d, s, 1, 0.03), b = naCara(d, s, [0.08 + 0.05 * Math.sin(u * 22) * k, -0.21, 0.5]), no: V3 = [a[0] + 0.01, a[1] + 0.13, a[2] - 0.02], f = mix3(no, b, k), n = new THREE.Vector3(f[0] - a[0], f[1] - a[1], f[2] - a[2]).normalize(); if (arte2()) return <Escova2 f={f} n={n} k={k} />; return <Traco.Provider value={0.004}><Seg a={[a[0] - n.x * 0.05, a[1] - n.y * 0.05, a[2] - n.z * 0.05]} b={f} r={0.0095} c="#ff7a5a" ol={0.8} /><TM geo={GEO.capo} c="#ffffff" p={[f[0] - n.x * 0.02, f[1] + 0.012, f[2] - n.z * 0.02]} s={[0.026, 0.022, 0.026]} ol={0.7} /></Traco.Provider>; };
/** bigode de espuma */
const ESP = [[-0.15, -0.25, 0.44, 0.07], [0.15, -0.25, 0.44, 0.07], [-0.1, -0.33, 0.42, 0.08], [0.09, -0.34, 0.42, 0.085], [0, -0.37, 0.41, 0.07]] as const;
export const Espuma: React.FC<{ d: Def; s: S; k?: number }> = ({ d, s, k = 1 }) => arte2() ? <Espuma2 ps={ESP.map(([x, y, z, r]) => ({ p: naCara(d, s, [x, y, z]), s: r * k * d.headK * 1.25 }))} /> : <Traco.Provider value={0.003}>{ESP.map(([x, y, z, r], i) => <TM key={i} geo={GEO.sphL} c="#ffffff" p={naCara(d, s, [x, y, z])} s={r * k * d.headK} ol={0.6} />)}</Traco.Provider>;
/** o band-aid que ele oferece */
export const BandAid: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => arte2() ? <Curativo p={p} r={r} s={1.4 * s} c="#ffc28f" /> : <Traco.Provider value={0.0035}><group position={p} rotation={r} scale={s}><TM geo={GEO.capo} c="#ffcf9e" r={[0, 0, PI / 2]} s={[0.05, 0.075, 0.014]} /><Cx s={[0.045, 0.04, 0.02]} c="#fff4e2" rd={0.006} ol={0.6} /></group></Traco.Provider>;

// ---------------- chinelo ----------------
export const VERDE = "#7ed23a";
const BOL: V3[] = [[-0.07, 0.115, 0.13], [0.06, 0.125, 0.125], [0.0, 0.07, 0.15], [-0.095, 0.06, 0.1], [0.095, 0.06, 0.1]];
/** as bolinhas brancas no peito do chinelo do pé `i` de alguém (a mesma conta de `NosPes`) */
export const Bolinhas: React.FC<{ d: Def; s: S; i?: 0 | 1 }> = ({ d, s, i = 1 }) => { const j = solve(d, s.p, s.w), k = (s.w.k ?? d.k) * (d.lR / 0.095), a = j.ank[i].clone().applyMatrix4(j.root); return <group position={[a.x, a.y - 0.085 * k, a.z]} rotation={[0, s.w.ry ?? 0, 0]}><group rotation={[i ? s.p.p1 : s.p.p0, 0, 0]}>{BOL.map(([x, y, z], n) => <TM key={n} geo={GEO.sphL} c="#ffffff" p={[x * k, y * k, z * k]} s={0.035 * k} noOl />)}</group></group>; };
/** o chinelo verde sozinho */
export const ChineloVerde: React.FC<{ p: V3; ry?: number; s?: number }> = ({ p, ry = 0, s = 1 }) => arte2() ? <ChineloVerde2 p={p} ry={ry} s={s} c={VERDE} /> : <group position={p} rotation={[0, ry, 0]} scale={s}><Chinelo p={[0, 0, 0]} c={VERDE} /><TM geo={GEO.sph} c={VERDE} p={[0, 0.045, 0.02]} s={[0.105, 0.085, 0.07]} ol={0.7} />{BOL.map(([x, y, z], n) => <TM key={n} geo={GEO.sphL} c="#ffffff" p={[x * 0.5, 0.02 + y * 0.55, z * 0.42 - 0.005]} s={0.017} noOl />)}</group>;

// ---------------- a lâmpada nova, a escada, a mariposa de mudança ----------------
const ACESA = new THREE.MeshBasicMaterial({ color: "#fff3b0", toneMapped: false });
export const LampadaNova: typeof LampadaNovaV = (p) => (arte2() ? <LampadaNova2 {...p} /> : <LampadaNovaV {...p} />);
const LampadaNovaV: React.FC<{ p: V3; r?: V3; s?: number; acesa?: boolean }> = ({ p, r, s = 1, acesa = true }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.sph} c="#fff3b0" mat={acesa ? ACESA : undefined} s={[0.15, 0.18, 0.15]} /><TM geo={GEO.cyl} c="#c9d3ea" p={[0, 0.1, 0]} s={[0.06, 0.06, 0.06]} ol={0.7} /></group>;
/** escada de abrir, vista de frente. `h` = altura do degrau de cima */
export const EscadaAbre: typeof EscadaAbreV = (p) => (arte2() ? <EscadaAbre2 {...p} /> : <EscadaAbreV {...p} />);
const EscadaAbreV: React.FC<{ p: V3; ry?: number; h?: number }> = ({ p, ry = 0, h = 0.62 }) => <Traco.Provider value={0.011}><group position={p} rotation={[0, ry, 0]}>{[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[k * 0.27, 0, 0.3]} b={[k * 0.2, h, 0.02]} r={0.024} c="#ff9f43" /><Seg a={[k * 0.27, 0, -0.32]} b={[k * 0.2, h, -0.06]} r={0.02} c="#d97d2a" /></React.Fragment>)}{[0.3, 0.62].map((u) => <Cx key={u} s={[0.46 - 0.06 * u, 0.03, 0.12]} p={[0, h * u, 0.3 - 0.28 * u]} c="#ffd98a" rd={0.01} />)}<Cx s={[0.44, 0.04, 0.26]} p={[0, h, -0.02]} c="#ffd98a" rd={0.012} /></group></Traco.Provider>;
export const Malinha: typeof MalinhaV = (p) => (arte2() ? <Malinha2 {...p} /> : <MalinhaV {...p} />);
const MalinhaV: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <Traco.Provider value={0.0035}><group position={p} rotation={r} scale={s}><Cx s={[0.11, 0.075, 0.035]} c="#e2574c" rd={0.012} ol={0.8} />{[-1, 1].map((k) => <Cx key={k} s={[0.012, 0.078, 0.038]} p={[k * 0.033, 0, 0]} c="#ffd98a" rd={0.003} noOl />)}<TM geo={GEO.torF} c="#8a4a20" p={[0, 0.042, 0]} s={[0.04, 0.035, 0.04]} ol={0.6} /></group></Traco.Provider>;
/** a mesma mariposa da lâmpada, solta: `asa` 0..1 = batendo; a malinha pendurada */
export const Mariposa: React.FC<{ p: V3; ry?: number; t: number; s?: number; mala?: boolean }> = ({ p, ry = 0, t, s = 1, mala = true }) => { const b = Math.sin(t * 34); if (arte2()) return <group position={p} rotation={[0.15, ry, 0.08 * Math.sin(t * 3)]} scale={s}><MariposaPantufa bate={0.7 * b} />{mala ? <Malinha p={[0.0, -0.135, 0.02]} s={0.8} r={[0, 0, 0.12 * Math.sin(t * 5)]} /> : null}</group>; return <Traco.Provider value={0.004}><group position={p} rotation={[0.15, ry, 0.08 * Math.sin(t * 3)]} scale={s}><TM geo={GEO.sph} c="#c9a27a" s={[0.055, 0.09, 0.055]} ol={0.6} />{[-1, 1].map((k) => <group key={k} rotation={[0, k * 0.7 * b, 0]}><TM geo={GEO.sph} c="#ead3a8" p={[k * 0.068, 0.02, -0.012]} r={[0, 0, k * 0.75]} s={[0.085, 0.13, 0.015]} ol={0.6} /></group>)}<TM geo={GEO.sphL} c="#f0ddb8" p={[0, 0.065, 0.01]} s={0.055} ol={0.6} />{[-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.sphL} c="#2b2348" p={[k * 0.013, 0.07, 0.035]} s={0.014} noOl /><Seg a={[k * 0.01, 0.09, 0.01]} b={[k * 0.03, 0.125, 0.02]} r={0.002} c="#8a6a48" noOl /><TM geo={GEO.sphL} c="#ff6fa8" p={[k * 0.018, -0.06, 0.012]} s={[0.026, 0.02, 0.04]} ol={0.5} /></React.Fragment>)}{mala ? <Malinha p={[0.0, -0.135, 0.02]} s={0.8} r={[0, 0, 0.12 * Math.sin(t * 5)]} /> : null}</group></Traco.Provider>; };

// ---------------- onde ficava a montanha ----------------
/** a marca redonda de quem sentou ali: grama amassada, a beirada fofa e mato novo no meio. `r` = raio em metros */
export const MarcaMorro: React.FC<{ p: V3; r?: number }> = ({ p, r = 20 }) => arte2() ? <MarcaArte p={p} r={r} /> : <group position={p}><Traco.Provider value={0.16}><TM geo={GEO.sph} c="#6f9a4a" p={[0, 0, 0]} s={[2.24 * r, 0.075 * r, 2.24 * r]} /><TM geo={GEO.cyl} c="#cdbb7a" p={[0, 0.04 * r, 0]} s={[1.86 * r, 0.012 * r, 1.86 * r]} noOl />
  {([[-0.34, 0.12], [0.34, 0.12]] as const).map(([z, x]) => <TM key={z} geo={GEO.sph} c="#b7a465" p={[x * r, 0.047 * r, z * r]} s={[0.9 * r, 0.014 * r, 0.62 * r]} noOl />)}{Array.from({ length: 74 }, (_, i) => { const a = i * 2.399, q = i < 40 ? 0.96 + 0.16 * rnd(i) : 0.86 * Math.sqrt(rnd(i * 3)), h = (i < 40 ? 0.12 : 0.085) * r * (0.7 + 0.7 * rnd(i * 7)); return <group key={i} position={[q * r * Math.cos(a), 0.045 * r, q * r * Math.sin(a)]}>{[-1, 0, 1].map((k) => <TM key={k} geo={GEO.mecha} c={["#8fd64a", "#6fc24a", "#b4e65a"][(i + k + 3) % 3]} p={[0, h * 0.4, k * 0.022 * r]} r={[k * 0.45, a, 0]} s={[0.035 * r, h, 0.035 * r]} ol={0.6} />)}</group>; })}</Traco.Provider></group>;
