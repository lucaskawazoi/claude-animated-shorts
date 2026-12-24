// Objetos da CENA 4 (a regra): a prova de bolinhas, a estrela dourada, o avião de papel, a calha da lousa (o lugar da explicação), a gangorra de régua, o corredor e A BOLHA DO GIL.
import { arte2 } from "../pecas/arte";
import { SalaNova } from "../pecas/aula/sala";
import { Sala as SalaVelha, SalaP as SalaV } from "../v4/lugar-sala";
import React from "react";
import { Caixa } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { AviaoNovo } from "../pecas/noite/coisas";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { G, ell } from "../paint";
import { GEO, INK, Seg, TM, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { useTela } from "../v4/coisas-l1";
import { GIZ, giz } from "../v4/lugar-sala";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { Bolhas, COR, UmaBolha } from "./bolha";

type P2 = [number, number];
const circ = (x: number, y: number, r: number, a0 = 0, a1 = 2 * PI, n = 26, ry = r): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = mix(a0, a1, i / n); return [x + r * Math.cos(a), y + ry * Math.sin(a)]; });

// ================= A BOLHA DO GIL (volta em 5.9, 6.8, 7.3, 9.1, 13.1, 14.7 e estoura em 17.18) =================
/** raio dela, em metros */
export const R_GIL = 0.165;
/** a quinta bolha do Gil: verde e laranja, a única que não estoura. `p` = centro, `t` = tempo do filme. Fica pairando na altura do seu ombro */
export const bolhaGil = (p: V3, t: number, r = R_GIL): UmaBolha => ({ p: [p[0] + 0.012 * Math.sin(t * 0.9), p[1] + 0.022 * Math.sin(t * 1.35), p[2]], r, c1: COR.gil[0], c2: COR.gil[1], seed: 4.13, sx: 1 + 0.035 * Math.sin(t * 2.1), cheia: 1 });
/** ela pronta para a cena: duas películas (cheia, não some no fundo claro) e, dentro, cinco luzinhas em roda: a frase inteira guardada */
export const BolhaGil: React.FC<{ p: V3; t: number; r?: number; luz?: number; /** 0..1: quanto as luzes já acenderam */ frase?: number; sx?: number }> = ({ p, t, r = R_GIL, luz = 1, frase = 1, sx }) => { const b = { ...bolhaGil(p, t, r), ...(sx ? { sx } : {}) }, q = b.p; return (<>
  <Bolhas t={t} luz={0.9 * luz} lista={[{ ...b, r: r * 0.965, seed: 5.9 }]} />
  {[0, 1, 2, 3, 4].map((i) => { const a = t * 0.9 + (i / 5) * 2 * PI, k = cl(frase * 5 - i), z = Math.sin(a); return k <= 0 ? null : <mesh key={i} renderOrder={31} position={[q[0] + r * 0.52 * Math.cos(a), q[1] + r * 0.2 * Math.sin(a * 2 + i), q[2] + r * 0.45 * z]} geometry={GEO.sphL} scale={r * (0.13 + 0.03 * z) * k * (1 + 0.18 * Math.sin(t * 5 + i * 2))}><meshBasicMaterial color={i % 2 ? "#fff3b0" : "#ffffff"} depthWrite={false} transparent /></mesh>; })}
  <Bolhas t={t} luz={luz} lista={[b]} /></>); };

// ================= A PROVA =================
export const PW = 0.34, PH = 0.42;
const SOMA: P2[] = [[1, 2], [2, 2], [3, 1], [2, 3], [4, 2], [1, 5], [4, 3], [3, 3], [5, 2], [4, 4]], CT = ["#ff7d6e", "#ffb52e", "#5cc48a", "#4aa3df", "#8f6fe0"];
const yl = (i: number) => -0.124 + i * 0.0335;
/** centro da resposta da sete no papel (x para a direita, y para baixo) */
export const SETE: P2 = [0.075, yl(6)];
const pinta = (g: G, apaga: number, certa: number) => { g.fillStyle = "#fffdf4"; g.fillRect(-PW / 2, -PH / 2, PW, PH); g.lineCap = "round"; g.strokeStyle = "#cfe0f6"; g.lineWidth = 0.0012; for (let i = 0; i < 11; i++) { g.beginPath(); g.moveTo(-0.16, yl(i) - 0.01675); g.lineTo(0.16, yl(i) - 0.01675); g.stroke(); }
  g.strokeStyle = "#ffb4ac"; g.beginPath(); g.moveTo(-0.122, -0.145); g.lineTo(-0.122, 0.2); g.stroke();
  const bola = (x: number, y: number, c: string, r = 0.0052) => { g.fillStyle = c; g.beginPath(); ell(g, x, y, r, r); g.fill(); }, C = g as unknown as CanvasRenderingContext2D;
  SOMA.forEach(([a, b], i) => { const y = yl(i); g.fillStyle = CT[i % 5]; g.beginPath(); ell(g, -0.143, y, 0.0125, 0.0125); g.fill();
    let x = -0.106; const azul = "#4b5796"; for (let k = 0; k < a; k++) { bola(x, y, azul); x += 0.0125; } g.strokeStyle = azul; g.lineWidth = 0.0028; g.beginPath(); g.moveTo(x - 0.001, y); g.lineTo(x + 0.009, y); g.moveTo(x + 0.004, y - 0.005); g.lineTo(x + 0.004, y + 0.005); g.stroke(); x += 0.0185; for (let k = 0; k < b; k++) { bola(x, y, azul); x += 0.0125; }
    g.beginPath(); g.moveTo(0.012, y - 0.003); g.lineTo(0.023, y - 0.003); g.moveTo(0.012, y + 0.003); g.lineTo(0.023, y + 0.003); g.stroke();
    const n = i === 6 ? 9 : a + b, lapis = (k: number) => { const xx = 0.036 + k * 0.0135; C.strokeStyle = "#3b3550"; C.lineWidth = 0.0026; C.beginPath(); C.arc(xx, y + 0.0012 * Math.sin(k * 5 + i), 0.0044, 0.4 + k, 0.2 + k + 2 * PI); C.stroke(); C.beginPath(); C.arc(xx, y, 0.0022, 0, 7); C.stroke(); };
    if (i !== 6) for (let k = 0; k < n; k++) lapis(k); else { C.save(); C.beginPath(); C.rect(0.03, y - 0.0165, 0.135 * (1 - apaga), 0.033); C.clip(); for (let k = 0; k < n; k++) lapis(k); C.restore(); if (apaga > 0.02) { C.save(); C.globalAlpha = 0.3; C.strokeStyle = "#b9aebf"; C.lineWidth = 0.006; for (let k = 0; k < 7; k++) { const xx = 0.16 - 0.128 * apaga * (k / 6); C.beginPath(); C.moveTo(xx, y - 0.01); C.lineTo(xx - 0.012, y + 0.01); C.stroke(); } C.restore(); } for (let k = 0; k < 7 * certa; k++) lapis(k); } }); };
/** a prova deitada (topo para −z). `apaga` 0..1 = a resposta da sete some; `certa` 0..1 = a nova; `estrelas` = quantas já caíram (fração = a que está caindo) */
export const Prova4: React.FC<{ p: V3; ry?: number; r?: V3; apaga?: number; certa?: number; estrelas?: number; s?: number }> = ({ p, ry = 0, r, apaga = 0, certa = 0, estrelas = 0, s = 1 }) => { const tx = useTela(1020, 1260, (g) => { g.setTransform(3000, 0, 0, 3000, 510, 630); pinta(g, apaga, certa); }), n = arte2(), m = React.useMemo(() => (n ? mat("papel", "#ffffff", { map: tx, gasto: 0.2, lado: THREE.DoubleSide }) : toonM("#ffffff", "soft", tx)), [tx, n]); return (<group position={p} rotation={r ?? [0, ry, 0]} scale={s}>{n ? <Caixa s={[PW, 0.0016, PH]} rd={0.0006} p={[0, 0.0016, 0]} m="papel" c="#fffdf4" /> : <Cx s={[PW, 0.005, PH]} c="#fffdf4" rd={0.002} ol={0.7} />}<mesh position={[0, 0.0032, 0]} rotation={[-PI / 2, 0, 0]} material={m} receiveShadow><planeGeometry args={[PW, PH]} /></mesh>
  {Array.from({ length: 10 }, (_, i) => { const k = estrelas - i; return k <= 0 ? null : <Estrela key={i} p={[-0.146 + i * 0.0325, 0.0075 + 0.05 * (1 - cl(k * 1.6)) + 0.0004 * i, -0.177 + 0.004 * Math.sin(i * 1.9)]} r={[-PI / 2, 0, 0.16 * Math.sin(i * 2.3)]} s={(i === 9 ? 0.0225 : 0.0185) * mix(1.9, 1, ease("back", cl(k * 1.6)))} />; })}</group>); };

// ================= ESTRELA =================
const estG = (r: number, h: number) => { const s = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const a = PI / 2 + (i / 10) * 2 * PI, R = i % 2 ? r * 0.52 : r; s[i ? "lineTo" : "moveTo"](R * Math.cos(a), R * Math.sin(a)); } const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 3 }); return g; }, E1 = estG(0.86, 0.12), E2 = estG(1.02, 0.06), E3 = estG(0.46, 0.02), TINTA = new THREE.MeshBasicMaterial({ color: INK });
/** estrela dourada de colar, de frente para +z, raio ≈ 1 */
export const Estrela: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 0.02 }) => <group position={p} rotation={r} scale={s}><mesh geometry={E2} material={TINTA} /><mesh geometry={E1} material={toonM("#ffc22e")} position={[0, 0, 0.1]} castShadow /><mesh geometry={E3} material={toonM("#ffe88c", "skin")} position={[-0.04, 0.05, 0.24]} /></group>;

// ================= AVIÃO DE PAPEL =================
const avG = (() => { const g = new THREE.BufferGeometry(), N = [0, 0, 0.17], A = [-0.1, 0.018, -0.11], B = [0.1, 0.018, -0.11], C = [-0.012, 0, -0.11], D = [0.012, 0, -0.11], Q = [0, -0.05, -0.1]; g.setAttribute("position", new THREE.Float32BufferAttribute([...N, ...A, ...C, ...N, ...D, ...B, ...N, ...C, ...Q, ...N, ...Q, ...D], 3)); g.computeVertexNormals(); return g; })();
const Aviao1: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><mesh geometry={avG} material={toonM("#ffffff", "soft", undefined, { side: THREE.DoubleSide })} castShadow />{([[[0, 0, 0.17], [-0.1, 0.018, -0.11]], [[0, 0, 0.17], [0.1, 0.018, -0.11]], [[-0.1, 0.018, -0.11], [-0.012, 0, -0.11]], [[0.1, 0.018, -0.11], [0.012, 0, -0.11]], [[0, 0, 0.17], [0, -0.05, -0.1]]] as [V3, V3][]).map(([a, b], i) => <Seg key={i} a={a} b={b} r={0.0035} c={INK} noOl sh={false} />)}</group>;
export const Aviao: React.FC<{ p: V3; r?: V3; s?: number }> = (p) => arte2() ? <AviaoNovo {...p} /> : <Aviao1 {...p} />;

// ================= A CALHA DA LOUSA: o lugar da explicação (você, do tamanho de um giz) =================
const LX = 9.2, LY = 5, LZ = -1.55;
const lousaT = () => desenho("calha-lousa", LX, LY, 220, (g) => { g.fillStyle = "#2c7a63"; g.fillRect(-LX / 2, -LY / 2, LX, LY); const x = g as unknown as CanvasRenderingContext2D; for (let i = 0; i < 70; i++) { x.save(); x.translate(LX * (rnd(i) - 0.5), LY * (rnd(i + 90) - 0.5)); x.rotate(-0.5 + rnd(i + 7)); x.fillStyle = i % 3 ? "rgba(255,255,255,0.030)" : "rgba(10,50,45,0.07)"; x.beginPath(); x.ellipse(0, 0, 0.5 + 1.0 * rnd(i + 3), 0.14 + 0.24 * rnd(i + 5), 0, 0, 7); x.fill(); x.restore(); } for (let i = 0; i < 1400; i++) { x.fillStyle = "rgba(255,255,255,0.10)"; x.fillRect(LX * (rnd(i * 3) - 0.5), LY * (rnd(i * 5 + 1) - 0.5), 0.012, 0.012); } }, 2048);
const tabuaT = () => desenho("calha-madeira", LX, 5, 200, (g) => { const x = g as unknown as CanvasRenderingContext2D; x.fillStyle = "#e2a458"; x.fillRect(-LX / 2, -2.5, LX, 5); for (let i = 0; i < 46; i++) { x.strokeStyle = i % 3 ? "#d3934a" : "#eeb873"; x.lineWidth = 0.02 + 0.03 * rnd(i); x.beginPath(); const y = -2.5 + 5 * rnd(i * 7); x.moveTo(-LX / 2, y); for (let k = 0; k <= 20; k++) x.lineTo(-LX / 2 + (LX * k) / 20, y + 0.05 * Math.sin(k * 0.7 + i)); x.stroke(); } for (let i = 0; i < 26; i++) { x.fillStyle = "rgba(255,255,255,0.42)"; x.beginPath(); x.ellipse(LX * (rnd(i + 40) - 0.5), -2.35 + 0.5 * rnd(i + 60), 0.22 + 0.3 * rnd(i), 0.07 + 0.06 * rnd(i + 2), 0, 0, 7); x.fill(); } }, 2048);
/** giz de gente: do tamanho de um banco. Deitado em x */
export const GizGrande: React.FC<{ p: V3; ry?: number; c?: string; L?: number; r?: number }> = ({ p, ry = 0, c = "#ffffff", L = 1.0, r = 0.13 }) => <group position={[p[0], p[1] + r, p[2]]} rotation={[0, ry, 0]}><TM geo={GEO.cyl} c={c} r={[0, 0, PI / 2]} s={[2 * r, L, 2 * r]} mk="body" /><TM geo={GEO.cyl} c={c} p={[L / 2 + 0.012, 0.01, 0]} r={[0, 0.1, PI / 2]} s={[1.5 * r, 0.05, 1.5 * r]} ol={0.6} /></group>;
/** o apagador, visto por quem é pequeno */
export const Apagador: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Cx s={[1.25, 0.3, 0.62]} p={[0, 0.36, 0]} c="#e2574c" rd={0.08} /><Cx s={[1.25, 0.24, 0.62]} p={[0, 0.12, 0]} c="#5b5f7a" rd={0.04} />{[-0.45, -0.15, 0.15, 0.45].map((x) => <Cx key={x} s={[0.012, 0.2, 0.63]} p={[x, 0.11, 0]} c="#464a63" rd={0.004} noOl />)}</group>;
/** `pinta` desenha com giz na lousa do fundo: unidades em metros do mundo, x para a direita, y para CIMA a partir do chão (já convertido) */
export const Calha: React.FC<{ t: number; pinta?: (g: G, Y: (y: number) => number) => void; children?: React.ReactNode }> = ({ t, pinta: f, children }) => { const tx = useTela(2024, 1100, (g) => { g.setTransform(220, 0, 0, 220, 1012, 550); f?.(g, (y) => LY / 2 - 0.35 - y); }), m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), [tx]); void t; return (<>
  <mesh position={[0, LY / 2 - 0.35, LZ]} material={toonM("#ffffff", "soft", lousaT())} receiveShadow><planeGeometry args={[LX, LY, 6, 4]} /></mesh>{f ? <mesh position={[0, LY / 2 - 0.35, LZ + 0.004]} material={m} renderOrder={1}><planeGeometry args={[LX, LY]} /></mesh> : null}
  <mesh position={[0, 0, LZ + 2.5]} rotation={[-PI / 2, 0, 0]} material={toonM("#ffffff", "soft", tabuaT())} receiveShadow><planeGeometry args={[LX, 5, 9, 5]} /></mesh><Cx s={[LX, 0.12, 0.12]} p={[0, 0.03, LZ + 0.04]} c="#b9793a" rd={0.03} />
  {/* a lousa e a calha continuam para fora do desenho: câmera de lado nunca vê o fim */}<mesh position={[0, 4, LZ - 0.03]} material={toonM("#2c7a63", "soft")} receiveShadow><planeGeometry args={[30, 13]} /></mesh><mesh position={[0, -0.012, LZ + 5]} rotation={[-PI / 2, 0, 0]} material={toonM("#e2a458", "soft")} receiveShadow><planeGeometry args={[30, 10]} /></mesh><GizGrande p={[-3.35, 0, -0.75]} ry={0.25} c="#ffffff" L={1.15} /><GizGrande p={[-3.0, 0, 0.15]} ry={-0.5} c="#ffe06a" L={0.8} /><GizGrande p={[-3.2, 0.25, -0.62]} ry={-0.1} c="#ff9fc4" L={0.7} r={0.11} /><Apagador p={[3.35, 0, -0.75]} ry={-0.22} /><GizGrande p={[3.0, 0, 0.35]} ry={0.45} c="#8fd6ff" L={0.75} /><GizGrande p={[3.3, 0.51, -0.75]} ry={0.35} c="#a5e68c" L={0.62} r={0.1} />{children}</>); };

// ---------------- os pares de giz: um bicho, uma pessoa
const rosto = (g: G, x: number, y: number, r: number, c: string, u: number) => giz(g, c, 0.03, circ(x, y, r, -PI / 2, 1.5 * PI), u);
const pt = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); ell(g, x, y, r, r); g.fill(); };
/** 0 gato, 1 vaca, 2 formiga, 3 capivara; `u` = quanto já foi desenhado */
export const bichoGiz = (g: G, i: number, x: number, y: number, r: number, u: number) => { if (u <= 0) return; const c = [GIZ.azul, GIZ.branco, GIZ.laranja, GIZ.amarelo][i], v = cl(u * 2 - 1);
  if (i === 3) giz(g, c, 0.03, [[x - r * 0.8, y + r], [x - r, y - r * 0.2], [x - r * 0.7, y - r * 0.8], [x + r * 0.7, y - r * 0.8], [x + r, y - r * 0.2], [x + r * 0.8, y + r], [x - r * 0.8, y + r]], cl(u * 2)); else rosto(g, x, y, i === 2 ? r * 0.8 : r, c, cl(u * 2)); if (v <= 0) return;
  pt(g, x - r * 0.36, y - r * 0.12, r * 0.13, c); pt(g, x + r * 0.36, y - r * 0.12, r * 0.13, c);
  if (i === 0) { for (const s of [-1, 1]) { giz(g, c, 0.03, [[x + s * r * 0.92, y - r * 0.4], [x + s * r * 0.85, y - r * 1.4], [x + s * r * 0.3, y - r * 0.95]], v); giz(g, c, 0.018, [[x + s * r * 0.4, y + r * 0.35], [x + s * r * 1.35, y + r * 0.25]], v); } pt(g, x, y + r * 0.25, r * 0.12, GIZ.rosa); }
  if (i === 1) { for (const s of [-1, 1]) giz(g, GIZ.amarelo, 0.035, [[x + s * r * 0.45, y - r * 0.9], [x + s * r * 0.95, y - r * 1.15], [x + s * r * 0.9, y - r * 1.5]], v); giz(g, GIZ.rosa, 0.03, circ(x, y + r * 0.5, r * 0.55, 0, 2 * PI, 20, r * 0.34), v); pt(g, x - r * 0.2, y + r * 0.5, r * 0.08, GIZ.rosa); pt(g, x + r * 0.2, y + r * 0.5, r * 0.08, GIZ.rosa); }
  if (i === 2) { for (const s of [-1, 1]) giz(g, c, 0.022, [[x + s * r * 0.3, y - r * 0.7], [x + s * r * 0.5, y - r * 1.4], [x + s * r * 0.95, y - r * 1.5]], v); giz(g, c, 0.02, circ(x, y + r * 0.2, r * 0.3, 0.3, PI - 0.3), v); }
  if (i === 3) { giz(g, GIZ.laranja, 0.03, circ(x, y - r * 1.15, r * 0.36), v); giz(g, c, 0.022, [[x - r * 0.25, y + r * 0.45], [x + r * 0.25, y + r * 0.45]], v); } };
/** quatro pessoas de cabelo diferente; `b` 0..1 = virou bolha */
export const genteGiz = (g: G, i: number, x: number, y: number, r: number, u: number, b: number, t: number) => { if (u <= 0) return; const c = [GIZ.rosa, GIZ.verde, GIZ.azul, GIZ.laranja][i], k = 1 - sm(0, 0.45, b); if (k > 0.02) { const R = r * (0.9 + 0.1 * k); rosto(g, x, y, R, c, cl(u * 2)); const v = cl(u * 2 - 1) * (b > 0 ? 0 : 1); if (v > 0) { pt(g, x - r * 0.34, y - r * 0.05, r * 0.11, c); pt(g, x + r * 0.34, y - r * 0.05, r * 0.11, c); giz(g, c, 0.024, circ(x, y + r * 0.1, r * 0.42, 0.35, PI - 0.35), v); }
    const h = cl(u * 2 - 1) * k; if (h > 0) { if (i === 0) giz(g, c, 0.035, circ(x, y - r * 1.25, r * 0.36), h); if (i === 1) giz(g, c, 0.035, [[x - r * 1.05, y - r * 0.55], [x - r * 0.6, y - r * 1.25], [x + r * 0.6, y - r * 1.25], [x + r * 1.0, y - r * 0.6], [x + r * 1.6, y - r * 0.5]], h); if (i === 2) for (let q = 0; q < 5; q++) giz(g, c, 0.028, circ(x + r * (q - 2) * 0.44, y - r * (1.02 - 0.1 * Math.abs(q - 2)), r * 0.24, 0, 2 * PI, 12), h); if (i === 3) giz(g, c, 0.035, [[x - r * 0.8, y - r * 0.7], [x - r * 0.7, y - r * 1.5], [x + r * 0.7, y - r * 1.5], [x + r * 0.8, y - r * 0.7]], h); } }
  if (b > 0) { const e = ease("back", cl(b * 1.4)), [a, d] = [COR.dona, COR.nora, COR.motorista, COR.lia][i]; g.fillStyle = a; g.globalAlpha = 0.75; g.beginPath(); ell(g, x, y, r * 1.12 * e, r * 1.12 * e); g.fill(); g.globalAlpha = 1; giz(g, d, 0.07, Array.from({ length: 30 }, (_, q) => { const A = t * 1.6 + q * 0.33, R = r * e * (0.08 + (0.9 * q) / 30); return [x + R * Math.cos(A), y + R * Math.sin(A)] as P2; })); giz(g, "#ffffff", 0.028, circ(x, y, r * 1.12 * e)); } };

// ================= A GANGORRA: carteira, borracha e régua =================
export const GX = 1.42, GY = 0.815, GZ = 0.46;
/** ponta da régua (k = −1 esquerda, 1 direita) com a inclinação `a` (+ = direita sobe) */
export const ponta = (k: number, a: number): V3 => [k * GX * Math.cos(a), GY + k * GX * Math.sin(a) + 0.05, GZ];
const reguaT = () => desenho("regua-grande", 3.3, 0.3, 500, (g) => { g.fillStyle = "#ffd25e"; g.fillRect(-1.65, -0.15, 3.3, 0.3); g.strokeStyle = INK; for (let i = 0; i <= 66; i++) { g.lineWidth = i % 5 ? 0.007 : 0.012; g.beginPath(); g.moveTo(-1.65 + i * 0.05, 0.15); g.lineTo(-1.65 + i * 0.05, i % 5 ? 0.08 : 0.02); g.stroke(); } });
const regG = new RoundedBoxGeometry(3.3, 0.05, 0.3, 2, 0.015);
export const Gangorra: React.FC<{ a: number }> = ({ a }) => (<><Cx s={[0.3, 0.115, 0.4]} p={[0, 0.735, GZ]} c="#ff8fb4" rd={0.03} /><Cx s={[0.12, 0.12, 0.41]} p={[-0.1, 0.735, GZ]} c="#4d8df0" rd={0.02} noOl />
  <group position={[0, GY, GZ]} rotation={[0, 0, a]}><TM geo={regG} c="#ffd25e" /><mesh position={[0, 0.0265, 0]} rotation={[-PI / 2, 0, 0]} material={toonM("#ffffff", "soft", reguaT())} receiveShadow><planeGeometry args={[3.28, 0.29]} /></mesh>{[-1, 1].map((k) => <group key={k} position={[k * GX, 0.04, 0]}><TM geo={GEO.cyl} c={k < 0 ? "#8fd6ff" : "#ffb072"} s={[0.86, 0.045, 0.7]} /><TM geo={GEO.cyl} c={k < 0 ? "#c9ecff" : "#ffd3ad"} p={[0, 0.013, 0]} s={[0.72, 0.03, 0.58]} noOl /></group>)}</group></>);
/** ondinhas de som de quem se entende (só existem neste lugar): três arcos que saem da boca. `lado` = para onde (rad, 0 = direita) */
export const Ondas: React.FC<{ p: V3; t: number; k: number; lado?: number; s?: number; c?: string }> = ({ p, t, k, lado = 0, s = 0.2, c = "#fff7c8" }) => k < 0.03 ? null : <group position={p} rotation={[0, 0, lado]}>{[0, 1, 2].map((i) => { const u = ((t * 2.1 + i / 3) % 1), r = s * (0.5 + 1.5 * u); return <mesh key={i} renderOrder={20}><ringGeometry args={[r, r + 0.028 * k * (1 - 0.6 * u), 20, 1, -0.55, 1.1]} /><meshBasicMaterial color={c} transparent opacity={k * Math.sin(PI * cl(u * 1.05))} depthWrite={false} side={THREE.DoubleSide} /></mesh>; })}</group>;

// ================= O CORREDOR (a sala vista de fora pela porta) =================
const parT = () => desenho("corredor-parede", 9, 3.4, 190, (g) => { const x = g as unknown as CanvasRenderingContext2D; x.fillStyle = "#bfe3f2"; x.fillRect(-4.5, -1.7, 9, 3.4); x.fillStyle = "#d6eff9"; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(-4.5 + 9 * rnd(i), -1.6 + 2.2 * rnd(i + 50), 0.03, 0, 7); x.fill(); } x.fillStyle = "#ff9f6e"; x.fillRect(-4.5, 0.62, 9, 0.09); x.fillStyle = "#8f7fd6"; x.fillRect(-4.5, 0.71, 9, 1); x.strokeStyle = "#7c6cc4"; x.lineWidth = 0.014; for (let i = 0; i < 34; i++) { x.beginPath(); x.moveTo(-4.5 + i * 0.27, 0.74); x.lineTo(-4.5 + i * 0.27, 1.7); x.stroke(); } });
const pisoT = () => desenho("corredor-piso", 6, 9, 150, (g) => { for (let i = 0; i < 12; i++) for (let j = 0; j < 18; j++) { g.fillStyle = (i + j) % 2 ? "#f6e7cf" : "#ecd3ae"; g.fillRect(-3 + i * 0.5, -4.5 + j * 0.5, 0.5, 0.5); } }, 2048);
const Armario: React.FC<{ z: number; c: string; i: number }> = ({ z, c, i }) => <group position={[5.36, 0, z]}><Cx s={[0.44, 1.72, 0.5]} p={[0, 0.88, 0]} c={c} rd={0.03} />{[0, 1, 2].map((k) => <Cx key={k} s={[0.02, 0.025, 0.26]} p={[0.225, 1.5 - 0.07 * k, 0]} c={INK} rd={0.004} noOl />)}<Cx s={[0.03, 0.1, 0.03]} p={[0.235, 0.95, 0.16]} c="#ffd76a" rd={0.01} ol={0.6} />{i % 2 ? <TM geo={GEO.sphL} c={["#ffd23c", "#ff7fae", "#5cc48a"][i % 3]} p={[0.225, 1.12, -0.06]} s={[0.02, 0.1, 0.1]} ol={0.6} /> : null}</group>;
/** `fecha` 0..1 = a porta de mola voltando. O batente fica em x 5, z 2,7 (o mesmo da sala; use `Sala semDir`) */
export const Corredor4: React.FC<{ fecha?: number }> = ({ fecha = 0 }) => { const Z = 2.7, m = toonM("#ffffff", "soft", parT()), pl = (z0: number, z1: number, y0: number, y1: number, k: string) => { const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0), u = g.attributes.uv; for (let i = 0; i < u.count; i++) { const a = u.getX(i) ? z0 : z1, b = u.getY(i) ? y1 : y0; u.setXY(i, 0.5 - (a - Z) / 9, b / 3.4); } return <mesh key={k} geometry={g} material={m} position={[5.12, (y0 + y1) / 2, (z0 + z1) / 2]} rotation={[0, PI / 2, 0]} receiveShadow />; }; return (<>
  <mesh rotation={[-PI / 2, 0, 0]} position={[8, 0.001, Z]} material={toonM("#ffffff", "soft", pisoT())} receiveShadow><planeGeometry args={[6, 9]} /></mesh>{React.useMemo(() => [pl(Z - 4.5, Z - 0.6, 0, 3.4, "a"), pl(Z + 0.6, Z + 4.5, 0, 3.4, "b"), pl(Z - 0.6, Z + 0.6, 2.2, 3.4, "c")], [])}
  {[-1, 1].map((s) => <Cx key={s} s={[0.3, 2.28, 0.13]} p={[5.04, 1.14, Z + s * 0.63]} c="#ff9f6e" rd={0.03} />)}<Cx s={[0.3, 0.14, 1.4]} p={[5.04, 2.27, Z]} c="#ff9f6e" rd={0.03} />
  <group position={[5.1, 0, Z + 0.57]} rotation={[0, 1.9 * (1 - fecha), 0]}><Cx s={[0.06, 2.18, 1.12]} p={[0, 1.1, -0.56]} c="#4aa3df" rd={0.02} /><Cx s={[0.07, 0.5, 0.5]} p={[0, 1.6, -0.56]} c="#d8f1ff" rd={0.02} ol={0.7} /><TM geo={GEO.sph} c="#ffd76a" p={[0.06, 1.0, -1.0]} s={0.09} /></group>
  {[0.45, 0.97, 1.49, 4.05, 4.57, 5.09].map((z, i) => <Armario key={z} z={z} i={i} c={["#ff7d6e", "#ffc93c", "#38b089", "#ff7d6e", "#4d8df0", "#ffc93c"][i]} />)}</>); };
void sm;
/** arte 2: a sala de aula das peças, mesmos parâmetros */
export const Sala: React.FC<SalaV> = (q) => (arte2() ? <SalaNova {...q} /> : <SalaVelha {...q} />);
