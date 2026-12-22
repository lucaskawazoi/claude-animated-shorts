// Mundo da v4: a escola (quadra pintada, alambrado, prédio com relógio, morro de casas), céu com nuvens de verdade, árvores com volume.
// Tudo toon com contorno e cor saturada: cabeça branca tem de saltar do fundo. Campo ao longo de x; o gol do lado +x.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { G, ell, rrect } from "../paint";
import { PI, V3, cl, mix, rnd } from "./num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";

const bc = new Map<string, THREE.BufferGeometry>();
const rbox = (s: V3, r: number) => { const k = `${s}|${r}`; let g = bc.get(k); if (!g) { g = new RoundedBoxGeometry(s[0], s[1], s[2], 3, Math.min(r, ...s.map((x) => x / 2 - 1e-4))); bc.set(k, g); } return g; };
/** caixa de cantos redondos, toon com contorno */
export const Cx: React.FC<{ s: V3; p?: V3; r?: V3; c: string; rd?: number; ol?: number; noOl?: boolean; map?: THREE.Texture; rs?: boolean; mk?: "body" | "soft" | "skin" }> = ({ s, p, r, c, rd = 0.04, ol, noOl, map, rs = true, mk = "soft" }) => <TM geo={rbox(s, rd)} c={c} p={p} r={r} ol={ol} noOl={noOl} mk={mk} map={map} rs={rs} />;
const mats = new Map<string, THREE.MeshStandardMaterial>();
/** chão e parede grande: cor chapada que recebe sombra nítida */
export const chaoM = (c: string, map?: THREE.Texture) => { const k = `${c}|${map?.uuid}`; let m = mats.get(k); if (!m) { m = new THREE.MeshStandardMaterial({ color: c, map: map ?? null, roughness: 1, metalness: 0 }); mats.set(k, m); } return m; };

// ---------------- céu ----------------
export const Ceu: React.FC<{ alto?: string; baixo?: string; nuvens?: boolean; t?: number; r?: number }> = ({ alto = "#2f86e6", baixo = "#bfe6ff", nuvens = true, t = 0, r = 420 }) => {
  const tex = desenho(`ceu-${alto}-${baixo}`, 1, 1, 512, (g) => { const gr = g.createLinearGradient(0, -0.5, 0, 0.5); gr.addColorStop(0, alto); gr.addColorStop(0.36, alto); gr.addColorStop(0.5, baixo); gr.addColorStop(1, baixo); g.fillStyle = gr; g.fillRect(-0.5, -0.5, 1, 1); });
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }), [tex]);
  return (<><mesh material={m} renderOrder={-20}><sphereGeometry args={[r, 40, 24]} /></mesh>{nuvens ? [[-120, 78, -260, 1.5], [70, 96, -300, 2.1], [190, 70, -210, 1.4], [-240, 100, -160, 1.9], [10, 130, -330, 1.3], [-60, 60, -340, 1.2], [260, 120, 40, 2], [-200, 84, 210, 1.8], [90, 100, 280, 2]].map(([x, y, z, s], i) => <Nuvem key={i} p={[x + t * 0.8, y, z]} s={s * 11} n={i} />) : null}</>);
};
const NUV = toonM("#ffffff", "soft", undefined, { em: "#dbe9ff", ei: 0.42 });
export const Nuvem: React.FC<{ p: V3; s: number; n?: number }> = ({ p, s, n = 0 }) => (<group position={p} scale={s}>{[[0, 0, 1.5], [1.15, -0.18, 1.1], [-1.2, -0.16, 1.15], [0.55, 0.42, 1.1], [-0.55, 0.36, 1.0], [2.0, -0.34, 0.75], [-2.05, -0.32, 0.75]].slice(0, 5 + (n % 3)).map(([x, y, k], i) => <mesh key={i} geometry={GEO.sphL} material={NUV} position={[x, y, 0.2 * (i % 2)]} scale={[k * 1.25, k * 0.95, k * 0.9]} />)}</group>);

// ---------------- verde ----------------
export const Arvore: React.FC<{ p: V3; s?: number; c?: string; n?: number; t?: number }> = ({ p, s = 1, c = "#3da84a", n = 0, t = 0 }) => (<group position={p} scale={s} rotation={[0, n * 1.7, 0.012 * Math.sin(t * 1.3 + n)]}>
  <TM geo={GEO.cyl} c="#8a5a34" p={[0, 0.95, 0]} s={[0.34, 1.9, 0.34]} />
  {[[0, 2.65, 0, 2.2], [0.85, 2.25, 0.25, 1.55], [-0.85, 2.3, -0.1, 1.6], [0.25, 3.35, -0.15, 1.6], [-0.35, 2.2, 0.75, 1.45]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={i % 2 ? c : "#4dbb58"} p={[x, y, z]} s={[k, k * 0.88, k]} />)}
</group>);
export const Arbusto: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#46b153" }) => (<group position={p} scale={s}>{[[0, 0.3, 0, 0.9], [0.5, 0.22, 0.1, 0.65], [-0.5, 0.24, 0.05, 0.7]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={c} p={[x, y, z]} s={[k, k * 0.8, k * 0.8]} />)}</group>);

// ---------------- casas e morro ao longe ----------------
export const Casa: React.FC<{ p: V3; s?: number; c?: string; tel?: string; ry?: number }> = ({ p, s = 1, c = "#ffe2ad", tel = "#e8694a", ry = 0 }) => (<group position={p} scale={s} rotation={[0, ry, 0]}>
  <mesh geometry={rbox([3, 2.4, 2.6], 0.05)} material={toonM(c, "soft")} position={[0, 1.2, 0]} castShadow receiveShadow /><mesh geometry={GEO.cone} material={toonM(tel, "soft")} position={[0, 3.0, 0]} rotation={[0, PI / 4, 0]} scale={[4.7, 1.3, 4.3]} castShadow />
  <mesh material={toonM("#7fc4ee", "soft")} position={[-0.75, 1.35, 1.31]}><planeGeometry args={[0.7, 0.8]} /></mesh><mesh material={toonM("#8a5636", "soft")} position={[0.7, 0.8, 1.31]}><planeGeometry args={[0.7, 1.6]} /></mesh></group>);
const COR = ["#ffd9a0", "#ffb3a1", "#bfe3ff", "#ffe98f", "#c9f0c4", "#e4ccff", "#ffc7dc"];
/** morro com casinhas coloridas (o bairro) */
export const Morro: React.FC<{ p: V3; s?: number; casas?: number; seed?: number; c?: string }> = ({ p, s = 1, casas = 16, seed = 1, c = "#62bf57" }) => (<group position={p} scale={s}><mesh geometry={GEO.sph} material={toonM(c, "soft")} scale={[90, 34, 50]} receiveShadow />
  {Array.from({ length: casas }, (_, i) => { const a = (rnd(i + seed * 13) - 0.5) * 1.9, h = 0.18 + 0.62 * rnd(i * 3 + seed), y = 17 * Math.sin((h * PI) / 2), r = Math.cos((h * PI) / 2); return <Casa key={i} p={[Math.sin(a) * 45 * r, y - 0.6, Math.cos(a) * 25 * r]} s={1.15} c={COR[i % 7]} tel={i % 3 ? "#e8694a" : "#c9553c"} ry={a * 0.7} />; })}</group>);

// ---------------- a quadra ----------------
export const GOL_X = 9, GOL_W = 3.2, GOL_H = 1.72;
const quadraT = () => desenho("quadra", 26, 15, 78, (g: G) => {
  g.fillStyle = "#ee6a45"; g.fillRect(-13, -7.5, 26, 15); g.fillStyle = "#f07a50"; for (let i = 0; i < 260; i++) { g.globalAlpha = 0.35 * rnd(i); g.beginPath(); ell(g, -13 + rnd(i * 2) * 26, -7.5 + rnd(i * 3) * 15, 0.15 + rnd(i * 5) * 0.7, 0.05 + rnd(i * 7) * 0.16); g.fill(); } g.globalAlpha = 1;
  for (const s of [-1, 1]) { g.fillStyle = "#2f63c9"; g.beginPath(); g.moveTo(s * 9.3, -3.4); g.quadraticCurveTo(s * 5.6, -3.2, s * 5.6, 0); g.quadraticCurveTo(s * 5.6, 3.2, s * 9.3, 3.4); g.closePath(); g.fill(); }
  g.fillStyle = "#2f63c9"; g.beginPath(); ell(g, 0, 0, 2, 2); g.fill(); g.strokeStyle = "#fffaf0"; g.lineWidth = 0.12; g.lineCap = "butt";
  g.strokeRect(-9.3, -5.6, 18.6, 11.2); g.beginPath(); g.moveTo(0, -5.6); g.lineTo(0, 5.6); g.stroke(); g.beginPath(); ell(g, 0, 0, 2, 2); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 9.3, -3.4); g.quadraticCurveTo(s * 5.6, -3.2, s * 5.6, 0); g.quadraticCurveTo(s * 5.6, 3.2, s * 9.3, 3.4); g.stroke(); g.fillStyle = "#fffaf0"; g.beginPath(); ell(g, s * 6.6, 0, 0.12, 0.12); g.fill(); }
  g.strokeStyle = "#ffd23f"; g.lineWidth = 0.07; g.strokeRect(-7.6, -4.4, 15.2, 8.8); // linha de outra quadra (vôlei), como em toda quadra de escola
  g.strokeStyle = "rgba(90,30,30,0.35)"; g.lineWidth = 0.02; for (const [x, y] of [[-6, -5], [2.6, 3.2], [5, -1.5], [-3, 1.8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.5, y + 0.25); g.lineTo(x + 0.75, y + 0.7); g.stroke(); }
});
const redeT = (f = false) => { const t = desenho(f ? "rede-fina" : "rede", 1, 1, f ? 512 : 256, (g) => { g.strokeStyle = "#ffffff"; g.lineWidth = f ? 0.015 : 0.034; for (let i = -0.5; i <= 0.501; i += 0.125) { g.beginPath(); g.moveTo(i, -0.5); g.lineTo(i, 0.5); g.moveTo(-0.5, i); g.lineTo(0.5, i); g.stroke(); } }); return t; };
/** gol com rede de pano: `bola` = [profundidade 0..1, y, z] empurra a rede; `treme` balança a trave */
export const Gol: React.FC<{ s?: 1 | -1; bola?: [number, number, number][]; treme?: number; t?: number; /** linha fina, para câmera colada na rede */ fina?: boolean }> = ({ s = 1, bola = [], treme = 0, t = 0, fina }) => {
  const N = 18, Mm = 12, geo = React.useMemo(() => new THREE.PlaneGeometry(1, 1, N, Mm), []), lat = React.useMemo(() => [new THREE.PlaneGeometry(1, 1, 6, Mm), new THREE.PlaneGeometry(1, 1, 6, Mm)], []);
  const mat = React.useMemo(() => { const tx = redeT(fina).clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(4, 2.4); tx.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, color: "#ffffff" }); }, [fina]);
  const matL = React.useMemo(() => { const m = mat.clone(), tx = redeT(fina).clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1.25, 2.4); tx.needsUpdate = true; m.map = tx; return m; }, [mat, fina]);
  const a = geo.attributes.position as THREE.BufferAttribute, D = 1.0;
  for (let i = 0; i <= Mm; i++) for (let j = 0; j <= N; j++) { const v = 1 - i / Mm, z = (j / N - 0.5) * GOL_W; const y = v * GOL_H, dep = D * (0.35 + 0.65 * Math.sin((1 - v) * PI * 0.5)); let x = dep + 0.03 * Math.sin(z * 5 + t * 2) * (1 - v * 0.6); for (const [k, by, bz] of bola) { const d = Math.hypot(y - by, z - bz); x += k * 1.15 * Math.exp(-d * d * 2.6); } a.setXYZ(i * (N + 1) + j, x, y, z); } a.needsUpdate = true; geo.computeBoundingSphere();
  lat.forEach((g, n) => { const b = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i <= Mm; i++) for (let j = 0; j <= 6; j++) { const v = 1 - i / Mm, dep = D * (0.35 + 0.65 * Math.sin((1 - v) * PI * 0.5)); b.setXYZ(i * 7 + j, dep * (j / 6), v * GOL_H, (n ? 0.5 : -0.5) * GOL_W); } b.needsUpdate = true; });
  const w = treme * 0.045 * Math.sin(t * 52); return (<group position={[s * GOL_X, 0, 0]} scale={[s, 1, 1]}><group rotation={[0, 0, w]}>
    {[-1, 1].map((k) => <TM key={k} geo={GEO.cyl} c="#ffffff" mk="skin" p={[0, GOL_H / 2, (k * GOL_W) / 2]} s={[0.13, GOL_H, 0.13]} />)}
    <TM geo={GEO.capo} c="#ffffff" mk="skin" p={[0, GOL_H, 0]} r={[PI / 2, 0, 0]} s={[0.13, (GOL_W + 0.13) / 2, 0.13]} /></group>
    <mesh geometry={geo} material={mat} castShadow /><mesh geometry={lat[0]} material={matL} /><mesh geometry={lat[1]} material={matL} /></group>);
};
const bolaT = () => desenho("bola", 2, 1, 320, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = INK; const hx = (x: number, y: number, r: number) => { const sx = 1 / Math.max(0.35, Math.cos(y * PI)); g.beginPath(); for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2 - PI / 2; g.lineTo(x + Math.cos(a) * r * 0.5 * sx, y + Math.sin(a) * r); } g.closePath(); g.fill(); }; for (let i = 0; i < 5; i++) { hx(-0.8 + i * 0.4, -0.15, 0.1); hx(-0.6 + i * 0.4, 0.15, 0.1); } g.fillRect(-1, -0.5, 2, 0.05); g.fillRect(-1, 0.45, 2, 0.05); g.strokeStyle = INK; g.lineWidth = 0.012; for (let i = 0; i < 5; i++) { const x = -0.8 + i * 0.4; g.beginPath(); g.moveTo(x, -0.07); g.lineTo(x + 0.2, 0.07); g.moveTo(x, -0.07); g.lineTo(x - 0.2, 0.07); g.moveTo(x, -0.24); g.lineTo(x, -0.46); g.moveTo(x + 0.2, 0.24); g.lineTo(x + 0.2, 0.46); g.stroke(); } });
/** bola: `sq` achata (+ estica) na direção `dir` */
export const Bola: React.FC<{ p: V3; r?: number; giro?: V3; sq?: number; dir?: V3 }> = ({ p, r = 0.125, giro = [0, 0, 0], sq = 0, dir = [1, 0, 0] }) => { const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...dir).normalize()); const tx = bolaT(); return (<group position={p} quaternion={q} scale={[r * 2 * (1 + sq), (r * 2) / Math.sqrt(1 + sq), (r * 2) / Math.sqrt(1 + sq)]}><group quaternion={q.clone().invert()}><TM geo={GEO.sph} c="#ffffff" mat={toonM("#ffffff", "skin", tx)} r={giro} /></group></group>); };
const telaT = () => desenho("tela", 1, 1, 256, (g) => { g.strokeStyle = "#cfd8ea"; g.lineWidth = 0.022; for (let i = -1; i <= 1.01; i += 0.125) { g.beginPath(); g.moveTo(i - 0.5, -0.5); g.lineTo(i + 0.5, 0.5); g.moveTo(i + 0.5, -0.5); g.lineTo(i - 0.5, 0.5); g.stroke(); } });
export const Alambrado: React.FC<{ a: V3; b: V3; h?: number }> = ({ a, b, h = 3 }) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), ry = Math.atan2(-(b[2] - a[2]), b[0] - a[0]), n = Math.max(1, Math.round(L / 3)); const m = React.useMemo(() => { const t = telaT().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(L * 1.1, h * 1.1); t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }); }, [L, h]);
  return (<group position={[(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2]} rotation={[0, ry, 0]}><mesh material={m} position={[0, h / 2, 0]}><planeGeometry args={[L, h]} /></mesh>{Array.from({ length: n + 1 }, (_, i) => <TM key={i} geo={GEO.cyl} c="#3f9d8f" p={[-L / 2 + (i / n) * L, h / 2, 0]} s={[0.09, h, 0.09]} />)}{[0.05, h].map((y) => <TM key={y} geo={GEO.cyl} c="#3f9d8f" p={[0, y, 0]} r={[0, 0, PI / 2]} s={[0.07, L, 0.07]} />)}</group>); };

// ---------------- a escola: dois andares, janelas de moldura, torre com o relógio (4 min atrasado) ----------------
const janelasT = (w: number, h: number, wall: string, faixa: string) => desenho(`jan-${w}-${h}-${wall}`, w, h, 64, (g) => { g.fillStyle = wall; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = faixa; g.fillRect(-w / 2, h / 2 - 1.1, w, 1.1); g.fillRect(-w / 2, -h / 2 + h / 2 - 0.22, w, 0.34);
  for (const y of [-h / 2 + 0.75, -h / 2 + h / 2 + 0.55]) for (let x = -w / 2 + 0.85; x < w / 2 - 1.2; x += 1.95) { g.lineWidth = 0.09; g.strokeStyle = "#23205a"; g.beginPath(); rrect(g, x, y, 1.3, 1.65, 0.08); g.fillStyle = "#74c3f2"; g.fill(); g.fillStyle = "#a9e0ff"; g.beginPath(); g.moveTo(x + 0.1, y + 1.5); g.lineTo(x + 0.75, y + 0.1); g.lineTo(x + 1.15, y + 0.1); g.lineTo(x + 0.5, y + 1.5); g.closePath(); g.fill(); g.beginPath(); rrect(g, x, y, 1.3, 1.65, 0.08); g.stroke(); g.lineWidth = 0.05; g.beginPath(); g.moveTo(x + 0.65, y); g.lineTo(x + 0.65, y + 1.65); g.moveTo(x, y + 0.8); g.lineTo(x + 1.3, y + 0.8); g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(x - 0.1, y + 1.66, 1.5, 0.13); } });
const relogioT = () => desenho("relogio-escola", 2, 2, 256, (g) => { g.fillStyle = "#fffdf2"; g.beginPath(); ell(g, 0, 0, 0.96, 0.96); g.fill(); g.fillStyle = INK; for (let i = 0; i < 12; i++) { g.save(); g.rotate((i * PI) / 6); g.fillRect(-0.028, -0.88, 0.056, i % 3 ? 0.13 : 0.22); g.restore(); } });
export const Relogio: React.FC<{ p: V3; r?: number; h?: number; m?: number }> = ({ p, r = 1.3, h = 9, m = 26 }) => { const a = -((h % 12) + m / 60) * (PI / 6), b = -m * (PI / 30); return (<group position={p} scale={r}><TM geo={GEO.cyl} c="#ffb52e" r={[PI / 2, 0, 0]} s={[2.24, 0.22, 2.24]} /><mesh material={new THREE.MeshBasicMaterial({ map: relogioT(), transparent: true })} position={[0, 0, 0.125]}><circleGeometry args={[0.97, 40]} /></mesh>
  {[[a, 0.5, 0.085], [b, 0.76, 0.055]].map(([g, L, w], i) => <group key={i} position={[0, 0, 0.14 + i * 0.012]} rotation={[0, 0, g]}><mesh material={toonM(INK)} position={[0, L / 2 - 0.08, 0]}><boxGeometry args={[w, L, 0.02]} /></mesh></group>)}<mesh geometry={GEO.sphL} material={toonM("#e63b2e")} position={[0, 0, 0.16]} scale={0.13} /></group>); };
export const Escola: React.FC<{ p?: V3; ry?: number }> = ({ p = [0, 0, -20], ry = 0 }) => { const f = janelasT(30, 7.2, "#fff0c9", "#ff9f43"); const mw = React.useMemo(() => [toonM("#ffe9b8", "soft"), toonM("#ffe9b8", "soft"), toonM("#fff0c9", "soft"), toonM("#fff0c9", "soft"), chaoM("#ffffff", f), toonM("#ffe9b8", "soft")], [f]);
  return (<group position={p} rotation={[0, ry, 0]}><mesh position={[0, 3.6, 0]} material={mw} castShadow receiveShadow><boxGeometry args={[30, 7.2, 7]} /></mesh>
    <Cx s={[31, 0.5, 8]} p={[0, 7.4, 0]} c="#ff7a4d" rd={0.12} /><Cx s={[5.2, 11.4, 5]} p={[0, 5.7, 1.4]} c="#ffd98a" rd={0.1} /><Cx s={[5.9, 0.5, 5.7]} p={[0, 11.5, 1.4]} c="#ff7a4d" rd={0.12} /><TM geo={GEO.cone} c="#3f5fd0" p={[0, 13.1, 1.4]} r={[0, PI / 4, 0]} s={[7.0, 2.8, 7.0]} noOl />
    <Relogio p={[0, 9.4, 4.0]} r={1.55} h={9} m={26} />
    <Cx s={[2.6, 3.1, 0.3]} p={[0, 1.55, 3.95]} c="#3f5fd0" rd={0.08} />{[-0.62, 0.62].map((x) => <Cx key={x} s={[1.02, 2.5, 0.12]} p={[x, 1.3, 4.12]} c="#7fc9f2" rd={0.04} />)}
    <TM geo={GEO.sph} c="#ffd23f" p={[0, 3.95, 4.02]} s={[0.9, 0.9, 0.2]} /></group>); };

/** mochilas, garrafas, banco: vida de recreio */
export const Mochila: React.FC<{ p: V3; c: string; ry?: number }> = ({ p, c, ry = 0 }) => (<group position={p} rotation={[-0.12, ry, 0]}><Cx s={[0.36, 0.44, 0.22]} p={[0, 0.22, 0]} c={c} rd={0.09} mk="body" /><Cx s={[0.26, 0.18, 0.08]} p={[0, 0.14, 0.13]} c={c} rd={0.04} mk="body" /><TM geo={GEO.tor} c={INK} p={[0, 0.45, 0]} s={[0.12, 0.12, 0.2]} noOl /></group>);
export const Banco: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}><Cx s={[2.3, 0.09, 0.5]} p={[0, 0.47, 0]} c="#e08a3c" rd={0.03} mk="body" /><Cx s={[2.3, 0.42, 0.08]} p={[0, 0.86, -0.25]} r={[-0.14, 0, 0]} c="#e08a3c" rd={0.03} mk="body" />{[-0.95, 0.95].map((x) => <Cx key={x} s={[0.1, 0.46, 0.46]} p={[x, 0.23, 0]} c="#3b4a8f" rd={0.02} mk="body" />)}</group>);
let dezC: THREE.Material | null = null; const dezM = () => (dezC ??= toonM("#ffffff", "skin", dezT(), { op: 1 }));
const dezT = () => desenho("balde-10", 1, 0.8, 200, (g) => { g.fillStyle = "#2f6fe0"; g.beginPath(); rrect(g, -0.42, -0.34, 0.84, 0.68, 0.12); g.fill(); g.lineWidth = 0.05; g.strokeStyle = "#1a1530"; g.stroke(); g.save(); g.scale(0.0058, 0.0058); g.font = "800 100px Baloo"; g.textAlign = "center"; g.fillStyle = "#ffffff"; g.fillText("10", 0, 36); g.restore(); });
export const Balde: React.FC<{ p: V3; s?: number; r?: V3 }> = ({ p, s = 1, r }) => { const g = React.useMemo(() => new THREE.CylinderGeometry(0.24, 0.17, 0.4, 28, 1), []); return (<group position={p} scale={s} rotation={r}><TM geo={g} c="#ffc42e" p={[0, 0.2, 0]} /><TM geo={GEO.tor} c="#ffdc73" p={[0, 0.4, 0]} r={[PI / 2, 0, 0]} s={[0.47, 0.47, 0.45]} /><mesh geometry={GEO.cyl} material={toonM("#b57a10")} position={[0, 0.395, 0]} scale={[0.4, 0.01, 0.4]} /><mesh material={dezM()} position={[0, 0.215, 0.217]} rotation={[-0.17, 0, 0]}><planeGeometry args={[0.24, 0.19]} /></mesh><TM geo={GEO.torF} c="#8f97ad" p={[0, 0.36, 0.16]} r={[0.9, 0, 0]} s={[0.5, 0.44, 0.5]} noOl /></group>); };
export const CadeiraPraia: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => { const t = desenho("praia", 1, 1, 128, (g) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#ff5f6d"; g.fillRect(-0.5 + i / 6, -0.5, 1 / 6 + 0.01, 1); } }); return (<group position={p} rotation={[0, ry, 0]}><TM geo={rbox([0.62, 0.05, 0.62], 0.02)} c="#fff" mat={toonM("#ffffff", "body", t)} p={[0, 0.3, 0.08]} r={[-0.16, 0, 0]} /><TM geo={rbox([0.62, 0.05, 0.86], 0.02)} c="#fff" mat={toonM("#ffffff", "body", t)} p={[0, 0.62, -0.42]} r={[1.02, 0, 0]} />{[-0.33, 0.33].map((x) => <React.Fragment key={x}><Seg a={[x, 0, 0.36]} b={[x, 0.98, -0.62]} r={0.022} c="#dfe6f5" /><Seg a={[x, 0, -0.42]} b={[x, 0.42, 0.34]} r={0.022} c="#dfe6f5" /></React.Fragment>)}</group>); };
export const GuardaSol: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (<group position={p} scale={s} rotation={[0.12, 0, 0.1]}><Seg a={[0, 0, 0]} b={[0, 1.9, 0]} r={0.03} c="#f4f0e6" />{Array.from({ length: 8 }, (_, i) => <mesh key={i} material={toonM(i % 2 ? "#ffffff" : "#ffb52e", "body", undefined, { side: THREE.DoubleSide })} position={[0, 1.55, 0]} castShadow><sphereGeometry args={[1.0, 6, 8, (i * PI) / 4, PI / 4, 0, 1.05]} /></mesh>)}<TM geo={GEO.sphL} c="#e63b2e" p={[0, 2.56, 0]} s={0.12} /></group>);

/** o pátio inteiro. `lod` 1 = versão leve (vista de dentro do boné, desfocada) */
export const Patio: React.FC<{ t?: number; gol?: React.ReactNode; lod?: number; semGol?: boolean; semCeu?: boolean; semBanco?: boolean }> = ({ t = 0, gol, lod = 0, semGol, semCeu, semBanco }) => {
  const q = quadraT(); return (<Traco.Provider value={0.022}>
    {semCeu ? null : <Ceu t={t} />}
    <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.02, 0]} material={chaoM("#5fc24f")} receiveShadow><planeGeometry args={[700, 700]} /></mesh>
    <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, 0]} material={chaoM("#ffffff", q)} receiveShadow><planeGeometry args={[26, 15]} /></mesh>
    <Escola p={[-3, 0, -21]} />
    {semGol ? null : gol ?? <Gol />}<Gol s={-1} />
    <Alambrado a={[13.6, 0, -8.4]} b={[13.6, 0, 8.4]} /><Alambrado a={[-13.6, 0, -8.4]} b={[-13.6, 0, 8.4]} /><Alambrado a={[-13.6, 0, -8.4]} b={[-6, 0, -8.4]} h={2.4} /><Alambrado a={[2.4, 0, -8.4]} b={[13.6, 0, -8.4]} h={2.4} />
    {[[-16, -12, 1.5], [15.8, -13, 1.6], [18.5, -5, 1.7], [18, 4, 1.5], [-17.5, 2, 1.6], [-18, -5, 1.4], [20.5, 11, 1.8], [-20, 11, 1.7], [23, -11, 1.9]].map(([x, z, s], i) => <Arvore key={i} p={[x, 0, z]} s={s} n={i} t={t} c={i % 3 === 1 ? "#58b33f" : undefined} />)}
    <Morro p={[-60, -6, -120]} s={1.1} seed={2} casas={lod ? 6 : 18} /><Morro p={[62, -8, -110]} s={1.2} seed={5} casas={lod ? 6 : 20} c="#55b566" /><Morro p={[150, -8, 10]} s={1.2} seed={7} casas={lod ? 4 : 12} /><Morro p={[-150, -8, 20]} s={1.2} seed={9} casas={lod ? 4 : 12} />
    {lod ? null : <>{[[-11.6, -7.3, "#e8453b"], [-10.9, -7.45, "#2f7df0"], [-10.1, -7.2, "#38c06a"], [4.2, -7.4, "#9a5bea"], [5.0, -7.3, "#ffb52e"]].map(([x, z, c], i) => <Mochila key={i} p={[x as number, 0, z as number]} c={c as string} ry={rnd(i) - 0.5} />)}{semBanco ? null : <Banco p={[7.6, 0, -7.2]} />}{[-8, 3.6, 11.5].map((x, i) => <Arbusto key={i} p={[x, 0, -9.4]} s={1.3} />)}{[-15.5, -12.4, 5.2, 9.6].map((x, i) => <Arbusto key={`b${i}`} p={[x, 0, -16.6]} s={1.7} c="#3fa24c" />)}</>}
  </Traco.Provider>);
};
void cl; void mix;
