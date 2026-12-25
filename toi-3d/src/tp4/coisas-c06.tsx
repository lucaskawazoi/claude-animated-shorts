// A FEIRA da cena 6: a mesma feira da cidade, com a banca de tomate da dona Nora, um corredor de barracas cujo toldo levanta como saia, a pirâmide que treme e a gente que pula.
// Tudo é função do tempo `t` e do instante do susto `u` (segundos desde que a vaca entrou; negativo = feira normal). Congelar a cena = passar `t` e `u` parados.
export { ChapeuFlor } from "../pecas/miudos/miudos";
import { ChapeuFlor } from "../pecas/miudos/miudos";
import React from "react";
import { Copias } from "../pecas/formas";
import { MargaridaNova } from "../pecas/noite/coisas";
import { bloco } from "../pecas/sino/torre";
import { arte2 } from "../pecas/arte";
import { BancaNova, Caixote } from "../pecas/feira/banca";
import { Abacaxi, Alface, Fruta, Melancia as MelanciaN, Pilha, Tomate as TomateN } from "../pecas/feira/fruta";
import * as THREE from "three";
import { Alguem } from "./util4";
import { Multidao, Passo } from "../cidade/gente";
import { Fumaca, Linha } from "../cidade/lugares/casa-coisas";
import { Baloes, Bandeiras, PanoVento } from "../pecas/festa/festa";
import { LUGAR as MERCADO } from "../cidade/lugares/mercado";
import { Tipo, barraca } from "../cidade/lugares/mercado-coisas";
import { Fixo, Repete } from "../cidade/malhas";
import { ancora } from "../cidade/mapa";
import { CARTEIRO, CORREDORA, MAE_BEBE, PASSANTES, PINTOR, PIPOQUEIRO, VELHINHO } from "../cidade/moradores";
import { M as MT, Obra } from "../cidade/obra";

import { F, M, Pose, PoseP, World, seq, soma } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { Poeira } from "../v4/efeitos";
import { GEO, INK, Seg, TM, Traco, desenho } from "../v4/malha";
import { PI, V3, cl, kick, mix, rnd, sm } from "../v4/num";
import { ell } from "../paint";
import { CidadeQuieta, S } from "./util4";

export const Y = 0.03, HORA6 = 10;
// ---------------------------------------------------------------- as barracas do corredor (toldo solto): x, z, para onde o balcão olha, fruta, cor
export type Bar = [number, number, number, Tipo, string];
export const COR_BAR: Bar[] = [
  [-124.8, 20.2, PI / 2, "melancia", "#3fae6a"], [-124.8, 24.8, PI / 2, "peixe", "#4fb4ff"], [-124.8, 29.4, PI / 2, "cenoura", "#ff8a3c"], [-123.6, 34.6, PI * 0.72, "morango", "#ff5f8f"],
  [-111.4, 20.0, -PI / 2, "flor", "#ff7fae"], [-110.6, 25.9, -PI / 2, "banana", "#ffc93a"], [-117.6, 38.4, PI, "abacaxi", "#8a5fd0"] ];
/** a banca da dona Nora: tomate */
export const NB = ancora([-112.6, 0.03, 32.2], PI + 0.62);
/** as que saem da feira parada: as do corredor (voltam com toldo solto) e as que tapavam a esquina */
const TIRA: [number, number][] = [[-107.4, 23.4], [-111.6, 20.6], [-117.6, 37.0], [-124.8, 20.2], [-124.8, 24.8], [-124.8, 29.4], [-123.6, 34.6]];
const fixoDe = (velha: boolean) => (o: Obra) => { const q = o as any, em = o.em.bind(o); q.em = (p: V3, ry: number, f: () => void) => (Math.abs(p[1] - 0.03) < 1e-6 && TIRA.some(([x, z]) => Math.hypot(p[0] - x, p[2] - z) < 0.05) ? o : em(p, ry, f)); MERCADO.fixo!(o); delete q.em;
  // as do corredor, sem o pano da frente
  const quad = o.quad.bind(o), barra = o.barra.bind(o), esf = o.esf.bind(o); q.quad = (...a: any[]) => (a[6]?.[3] === 2.3 && a[6]?.[2] === 3.4 ? o : (quad as any)(...a)); q.barra = (...a: any[]) => (a[2] === 0.045 && a[0][1] === 2.34 ? o : (barra as any)(...a)); q.esf = (...a: any[]) => (a[1]?.[1] === 0.36 && a[1]?.[2] === 0.05 ? o : (esf as any)(...a));
  if (velha) COR_BAR.forEach((b, i) => barraca(o, b[0], b[1], b[2], b[3], b[4], i)); delete q.quad; delete q.barra; delete q.esf;
  if (!velha) return;
  // dona Nora: balcão de madeira, fundo, tomate gigante de placa, caixotes
  o.em(NB.p, NB.ry, () => { o.solido([0, 1.3, 0], [3.2, 2.6, 1.4]); for (const a of [-1.6, 1.6]) { o.barra([a, 0, 0.75], [a, 2.3, 0.75], 0.05, "#fff1d8", { m: MT.madeira, ol: 0.016 }); o.barra([a, 0, -1.15], [a, 2.95, -1.15], 0.05, "#fff1d8", { m: MT.madeira, ol: 0.016 }); }
    o.cx([0, 0.42, 0.25], [3.1, 0.78, 0.8], "#8a5fd0", { m: MT.madeira, ol: 0.026 }); o.cx([0, 0.84, 0.25], [3.24, 0.07, 0.96], "#ffe0b0", { m: MT.madeira, ol: 0.02 }); o.quad([-1.6, 0.0, -1.17], [1.6, 0.0, -1.17], [1.6, 2.85, -1.17], [-1.6, 2.85, -1.17], "#7f4a9a", { m: MT.listra }, [0, 0, 1.6, 2]); o.quad([1.6, 0, -1.2], [-1.6, 0, -1.2], [-1.6, 2.9, -1.2], [1.6, 2.9, -1.2], "#ffe0c0", { m: MT.madeira }, [0, 0, 3, 2.9]);
    o.cx([0, 0.18, -0.55], [1.7, 0.36, 0.7], "#e0a24e", { m: MT.madeira, ol: 0.016 }); // o caixote onde ela sobe
    o.esf([0, 3.42, -0.35], [1.35, 1.12, 1.25], "#f0402f", { ol: 0.035 }, true); for (let i = 0; i < 5; i++) o.esf([0.2 * Math.cos(i * 1.26), 3.98, -0.35 + 0.2 * Math.sin(i * 1.26)], [0.5, 0.07, 0.16], "#4fae52", { r: [0, -i * 1.26, 0], ol: 0.014 }); o.barra([0, 3.96, -0.35], [0.05, 4.2, -0.35], 0.05, "#3a8a42", { ol: 0.016 });
    for (const [x, c] of [[1.02, "#5fbd55"], [-1.3, "#ffb52e"]] as const) { o.cx([x, 0.98, 0.28], [0.66, 0.2, 0.66], "#d99a58", { m: MT.madeira, r: [0.18, 0, 0], ol: 0.014 }); for (let n = 0; n < 9; n++) o.esf([x - 0.2 + 0.2 * (n % 3), 1.12 - 0.035 * Math.floor(n / 3) + 0.02 * rnd(n), 0.1 + 0.18 * Math.floor(n / 3)], [0.21, 0.19, 0.21], c, { ol: 0.01 }); }
    o.cx([-1.95, 0.22, 0.75], [0.5, 0.44, 0.5], "#e0a24e", { m: MT.madeira, r: [0, 0.3, 0], ol: 0.016 }); for (let n = 0; n < 5; n++) o.esf([-1.95 + 0.13 * Math.cos(n * 1.3), 0.48, 0.75 + 0.13 * Math.sin(n * 1.3)], 0.2, "#f0402f", { ol: 0.01 }); }); };

const fixo = fixoDe(true), fixoN = fixoDe(false);
// ---------------------------------------------------------------- arte 2: as mesmas barracas, feitas das peças
/** o balcão da barraca velha fica 0,27 à frente do zero dela; a lona fica onde estava */
const DZ = 0.27, lonaDe = (saia: number) => ({ frente: [2.34, 1.26 - DZ] as [number, number], fundo: [2.96, -1.1 - DZ] as [number, number], mastros: [0.72 - DZ, -1.0 - DZ] as [number, number], semPeso: true, saia });
const MERC: Partial<Record<Tipo, [Fruta, number, number?]>> = { cenoura: ["cenoura", 18], morango: ["manga", 14], flor: ["cebola", 14], banana: ["banana", 8], peixe: ["peixe", 12] };
const BarracaN: React.FC<{ b: Bar; i: number; t: number; k: number }> = ({ b: [x, z, ry, tipo, c], i, t, k }) => <group position={[x, Y, z]} rotation={[0, ry, 0]}><BancaNova p={[0, 0, DZ]} largura={2.7} c={c} saia={["#2fa39b", "#e0862c", "#7f5ac8", "#3f7fd6"][i % 4]} sem={i} t={t} toldo={lonaDe(k)} banco={false} balanca={i % 3 !== 1} noCaixote={<Pilha de="limao" n={14} base={[0.5, 0.34]} sem={i} />}>
  {tipo === "melancia" ? <>{([[-0.3, 0.12, 0], [0.4, -0.02, 1], [0.12, -0.24, 2]] as V3[]).map(([a, d, v]) => <MelanciaN key={v} p={[a, 0, d]} naMesa sem={v} r={[0.4 * v, 0.3 - 0.4 * v, 0]} />)}</> : tipo === "abacaxi" ? <>{[0, 1, 2, 3, 4].map((v) => <Abacaxi key={v} p={[-0.4 + 0.24 * v, 0, v % 2 ? -0.16 : 0.12]} naMesa sem={v} />)}</> : <Pilha de={MERC[tipo]?.[0] ?? "laranja"} n={MERC[tipo]?.[1] ?? 14} base={[1.0, 0.6]} sem={i} />}
</BancaNova></group>;
/** a banca da dona Nora: o tomate gigante em cima, o caixote onde ela sobe */
const NoraN: React.FC<{ t: number; k: number }> = ({ t, k }) => <group position={NB.p} rotation={[0, NB.ry, 0]}><BancaNova p={[0, 0, DZ - 0.02]} largura={3.1} c="#f0402f" saia="#8a5fd0" sem={0} t={t} toldo={lonaDe(k)} caixote={false} banco={false} papel={false} />
  <Caixote p={[0, 0, -0.62]} s={[1.5, 0.36, 0.62]} sem={5} /><TomateN p={[0, 3.36, -0.35]} s={6.6} sem={2} r={[0.12, 0.4, 0.05]} />
  <Caixote p={[1.08, 0.88, 0.3]} r={[0.14, 0, 0]} sem={2}><Alface p={[-0.13, 0.02, 0]} naMesa sem={0} s={0.9} /><Alface p={[0.15, 0.02, 0.03]} naMesa sem={2} s={0.9} /></Caixote><Caixote p={[-1.22, 0.88, 0.3]} r={[0.14, 0.05, 0]} sem={3}><Pilha de="laranja" n={14} base={[0.52, 0.36]} /></Caixote>
  <Caixote p={[-1.95, 0, 0.75]} r={[0, 0.3, 0]} sem={4}><Pilha de="tomate" n={14} base={[0.52, 0.36]} sem={4} /></Caixote></group>;

// ---------------------------------------------------------------- toldo que levanta como saia
const NX = 16, NV = 11, DL = 2.39 / (NV - 1), panoM = new Map<string, THREE.Material>();
const pano = (c: string) => { let m = panoM.get(c); if (!m) { const tx = desenho(`saia-${c}`, 3.4, 2.62, 220, (g) => { g.clearRect(-1.7, -1.31, 3.4, 2.62); for (let i = 0; i < 8; i++) { const x = -1.7 + (i * 3.4) / 8, w = 3.4 / 8; g.fillStyle = i % 2 ? "#fff8ea" : c; g.beginPath(); g.moveTo(x, -1.31); g.lineTo(x + w + 0.004, -1.31); g.lineTo(x + w + 0.004, 1.12); g.bezierCurveTo(x + w, 1.36, x, 1.36, x, 1.12); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.028; g.beginPath(); g.moveTo(x + w, 1.12); g.bezierCurveTo(x + w, 1.35, x, 1.35, x, 1.12); g.stroke(); } g.strokeStyle = "rgba(60,20,60,.22)"; g.lineWidth = 0.02; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(-1.7 + (i * 3.4) / 8, -1.31); g.lineTo(-1.7 + (i * 3.4) / 8, 1.1); g.stroke(); } g.strokeStyle = INK; g.lineWidth = 0.05; g.beginPath(); g.moveTo(-1.69, 1.12); g.lineTo(-1.69, -1.3); g.lineTo(1.69, -1.3); g.lineTo(1.69, 1.12); g.stroke(); void ell; }, 1024); m = new THREE.MeshToonMaterial({ map: tx, side: THREE.DoubleSide, alphaTest: 0.5 }); panoM.set(c, m); } return m; };
/** `k` 0 em repouso .. 1 virado para cima; `za` = onde o pano começa */
export const Saia: React.FC<{ p: V3; ry: number; c: string; t: number; k: number; za?: number; seed?: number }> = ({ p, ry, c, t, k, za = -0.85, seed = 0 }) => { const g = React.useMemo(() => { const q = new THREE.PlaneGeometry(1, 1, NX, NV), u = q.attributes.uv; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NX; i++) u.setY(j * (NX + 1) + i, j === NV ? 0 : 1 - (j / (NV - 1)) * 0.915); return q; }, []), P = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i <= NX; i++) { const x = i / NX - 0.5; let y = 3.0, z = za; for (let j = 0; j <= NV; j++) { const v = j / (NV - 1); P.setXYZ(j * (NX + 1) + i, x * 3.4 * (1 + 0.05 * k * v), y, z); const lev = k * sm(0.32, 0.72, v) * (1.72 + 0.2 * Math.sin(x * 5 + t * 21 + seed)) + k * 0.28 * Math.sin(t * 24 - v * 6 + x * 4 + seed) * sm(0.4, 1, v), vento = 0.07 * v * Math.sin(t * 2.3 + x * 3 + v * 2.6 + seed) + 0.03 * v * Math.sin(t * 6.1 + x * 9), a = -0.279 + lev + vento, fim = j === NV - 1, b = fim ? mix(-PI / 2 + 0.25 * Math.sin(t * 3.4 + x * 11 + seed), a - 0.7, k) : a, L = fim ? 0.21 : DL; y += Math.sin(b) * L; z += Math.cos(b) * L; } }
  P.needsUpdate = true; g.computeVertexNormals(); return <group position={p} rotation={[0, ry, 0]}><mesh geometry={g} material={pano(c)} castShadow receiveShadow frustumCulled={false} /></group>; };

// ---------------------------------------------------------------- a pirâmide de tomate
const RT = 0.092, CAM = [4, 3, 2, 1];
/** lugares da pirâmide no balcão (coordenadas da banca), de baixo para cima; o último é o do topo */
export const PIR: V3[] = CAM.flatMap((n, k) => Array.from({ length: n * n }, (_, i) => [0.2 + (i % n - (n - 1) / 2) * RT * 2, 0.88 + RT + k * RT * 1.42, 0.14 + (Math.floor(i / n) - (n - 1) / 2) * RT * 2] as V3));
export const TOPO: V3 = PIR[PIR.length - 1];
const tomate = (o: Obra) => { o.esf([0, 0, 0], [RT * 2.06, RT * 1.86, RT * 2.06], "#f0402f", { ol: 0.009 }, true); for (let i = 0; i < 5; i++) o.esf([0.035 * Math.cos(i * 1.26), RT * 0.9, 0.035 * Math.sin(i * 1.26)], [0.085, 0.014, 0.03], "#3f9a48", { r: [0, -i * 1.26, 0.12], ol: 0.004 }); o.barra([0, RT * 0.88, 0], [0.008, RT * 1.3, 0], 0.009, "#2f7a38", { ol: 0.003 }, 5); o.esf([-0.04, 0.045, 0.062], [0.034, 0.024, 0.014], "#ffd0c4", { ol: 0 }); };
type Onde6 = { p: V3; ry?: number; rx?: number; rz?: number; k?: number } | null;
const noLugar = (f: (i: number) => Onde6) => (i: number) => { const q = f(i); return q ? { p: q.p, r: [q.rx ?? 0, q.ry ?? 0, q.rz ?? 0] as V3, ...(q.k ? { s: q.k } : {}) } : null; };
/** `treme` 0..1; `u` = segundos desde o estouro da pilha (negativo = inteira); `semTopo` = o do topo está na mão dela */
export const Tomates: React.FC<{ t: number; treme?: number; u?: number; semTopo?: boolean; semSoltos?: boolean }> = ({ t, treme = 0, u = -1, semTopo, semSoltos }) => { const onde = (i: number): Onde6 => { if (i >= PIR.length) { if (semSoltos) return null; const j = i - PIR.length; return { p: NB.em([-0.62 + 0.21 * (j % 3) + 0.1 * (j > 2 ? 1 : 0), 0.88 + RT + (j > 2 ? 0.15 : 0), 0.2]), ry: j }; } if (semTopo && i === PIR.length - 1) return null; const b = PIR[i], alto = (b[1] - 0.88) / 0.55, f = 47 + 9 * rnd(i), q = treme * (0.35 + alto) * 0.018, v = u - 0.012 * (PIR.length - i) * 0.6; if (v < 0) return { p: NB.em([b[0] + q * Math.sin(t * f + i), b[1] + Math.abs(q * Math.sin(t * f * 0.7 + i * 2)), b[2] + q * Math.cos(t * f + i * 3)]), ry: i * 1.7, rz: 0.4 * treme * Math.sin(t * f + i) }; const a = rnd(i * 3) * 2 * PI, vh = 0.7 + 1.9 * rnd(i * 5), vy = 2.4 + 2.6 * alto + 1.3 * rnd(i * 7), y = b[1] + vy * v - 4.9 * v * v, ch = RT + 0.0; return { p: NB.em([b[0] + Math.cos(a) * vh * v, Math.max(ch, y), b[2] + (0.6 + Math.sin(a)) * vh * v]), rx: 7 * v * (rnd(i) - 0.3), rz: 6 * v * (rnd(i * 9) - 0.5), ry: i }; }; return arte2() ? <Pilha de="tomate" n={PIR.length + 5} base={[9, 9]} s={RT / 0.092} onde={noLugar(onde)} /> : <Repete nome="tomate-c6" f={tomate} n={PIR.length + 5} onde={onde} />; };

// ---------------------------------------------------------------- paralelepípedo que levanta
const pedra = (o: Obra) => o.cx([0, 0, 0], [0.36, 0.085, 0.3], "#ffefcd", { m: MT.pedra, ol: 0.011 });
/** pedras que saltam numa onda: `de` → `ate` em z a partir de x; `f(i)` = [altura, giro] */
const Pedras1: React.FC<{ n: number; onde: (i: number) => { p: V3; h: number; g: number } | null }> = ({ n, onde }) => <Repete nome="pedra-c6" f={pedra} n={n} onde={(i) => { const q = onde(i); if (!q || q.h < 0.004) return null; return { p: [q.p[0], q.p[1] - 0.07 + q.h, q.p[2]], ry: rnd(i * 3) * 0.6 - 0.3 + q.g * (rnd(i) - 0.5), rx: q.g * (rnd(i * 5) - 0.4) * 2.2, rz: q.g * (rnd(i * 7) - 0.5) * 2 }; }} />;
export const Pedras: React.FC<{ n: number; onde: (i: number) => { p: V3; h: number; g: number } | null }> = (p) => arte2() ? <Copias geo={bloco([0.36, 0.085, 0.3], 0.014)} m="pedra" o={{ m: 0.7, cf: 0.5, gasto: 0.8 }} ms={Array.from({ length: p.n }, (_, i) => p.onde(i)).flatMap((q, i) => !q || q.h < 0.004 ? [] : [[[q.p[0], q.p[1] - 0.07 + q.h, q.p[2]], [q.g * (rnd(i * 5) - 0.4) * 2.2, rnd(i * 3) * 0.6 - 0.3 + q.g * (rnd(i) - 0.5), q.g * (rnd(i * 7) - 0.5) * 2], 1, ["#e6d2ac", "#d8c098", "#f0dfbc"][i % 3]] as [V3, V3, number, string]])} /> : <Pedras1 {...p} />;

// ---------------------------------------------------------------- melancia no colo
const melG = (o: Obra) => { o.esf([0, 0, 0], [0.62, 0.44, 0.46], "#6fcf5a", { ol: 0.018 }, true); for (let i = 0; i < 7; i++) { const a = (i * 2 * PI) / 7; o.esf([0, 0.198 * Math.cos(a), 0.206 * Math.sin(a)], [0.55, 0.058, 0.058], "#1f6a35", { ol: 0 }); } o.barra([0.3, 0.02, 0], [0.38, 0.07, 0], 0.018, "#8a5a34", { ol: 0.006 }, 6); };
export const Melancia: React.FC<{ p: V3; ry?: number; rz?: number; rx?: number; k?: number }> = ({ p, ry = 0, rz = 0, rx = 0, k = 1 }) => arte2() ? <MelanciaN p={p} r={[rx, ry, rz]} s={k} sem={0} /> : <Repete nome="melancia-c6" f={melG} n={1} onde={() => ({ p, ry, rz, rx, k })} />;
/** chapéu de palha com margaridas: `n` = quantas flores sobraram. Origem no centro da cabeça (raio 0,5) */
const Flor1: React.FC<{ p: V3; ry?: number; r?: V3; s?: number; c?: string; cabo?: number }> = ({ p, ry = 0, r, s = 0.2, c = "#ffffff", cabo = 0 }) => <group position={p} rotation={r ?? [0, ry, 0]} scale={s}>{Array.from({ length: 8 }, (_, i) => { const a = (i * PI) / 4; return <TM key={i} geo={GEO.sphL} c={c} p={[0.3 * Math.cos(a), 0.3 * Math.sin(a), 0]} r={[0, 0, a]} s={[0.42, 0.24, 0.12]} ol={0.7} />; })}<TM geo={GEO.sphM} c="#ffb52e" s={[0.34, 0.34, 0.24]} ol={0.7} />{cabo ? <Seg a={[0, -0.1, -0.05]} b={[0.05, -cabo, -0.1]} r={0.04} c="#4fae52" /> : null}</group>;
export const Flor: React.FC<{ p: V3; ry?: number; r?: V3; s?: number; c?: string; cabo?: number }> = (p) => arte2() ? <MargaridaNova {...p} /> : <Flor1 {...p} />;

// ---------------------------------------------------------------- quem faz a feira
/** o assunto de cada um: `calma(t)` = o que faz quando nada acontece; `foge` = para onde pula */
type Papel = { id: string; d: Def; p: V3; ry: number; calma: (t: number) => PoseP; foge: V3; tem?: (t: number, u: number) => React.ReactNode; cabeca?: React.ReactNode; balcao?: boolean };
const atras = (i: number, dx = 0): [V3, number] => { const b = COR_BAR[i], a = ancora([b[0], Y, b[1]], b[2]); return [a.em([dx, 0, -0.42]), b[2]]; };
const [v0, r0] = atras(0), [v1, r1] = atras(1), [v2, r2] = atras(2), [v4, r4] = atras(4), [v5, r5] = atras(5);
export const PAPEIS: Papel[] = [
  { id: "melancia", d: PASSANTES[3], p: v0, ry: r0, balcao: true, foge: [0, 0, 0], calma: (t) => ({ ...F.prosa, np: 0.2, m1: [0.02, -0.06 + 0.14 * Math.abs(Math.sin(t * 5)), 0.75], h1: "punho", m0: M.quadril, h0: "punho", nr: 0.14 }) },
  { id: "peixe", d: PIPOQUEIRO, p: v1, ry: r1, balcao: true, foge: [0, 0, 0], calma: (t) => ({ ...F.grito, o0: 0, o1: 0, fe: 1, m0: [-0.1, 0.42, 0.6], m1: [0.7, 0.6 + 0.12 * Math.sin(t * 8), 0.2], h0: "aberta", h1: "aberta", cy: 0.3 * Math.sin(t * 1.3) }) },
  { id: "cenoura", d: PASSANTES[5], p: v2, ry: r2, balcao: true, foge: [0, 0, 0], calma: (t) => ({ ...F.sorriso, np: -0.3, gy: 0.6, m0: [0.1, 0.05 + 0.18 * Math.sin(t * 5.2), 0.6], m1: [0.1, 0.05 - 0.18 * Math.sin(t * 5.2), 0.6], h0: "aberta", h1: "aberta" }), tem: (t, u) => [0, 1, 2].map((n) => { const q = (((u > 0 ? t - u : t) * 0.83 + n / 3) % 1 + 1) % 1, h = 4 * q * (1 - q), a = ancora(v2, r2), v = Math.max(0, u); return <TM key={n} geo={GEO.capo} c="#ff8a3c" p={a.em([mix(-0.28, 0.28, q) + (n - 1) * v * 0.9, Math.max(0.1, 1.12 + 0.75 * h + 3.2 * v - 4.9 * v * v), 0.42 + 0.8 * v])} r={[t * 6 + n, 0, 1]} s={[0.09, 0.2, 0.09]} />; }) },
  { id: "flor", d: PASSANTES[4], p: v4, ry: r4, balcao: true, foge: [0, 0, 0], calma: (t) => ({ ...F.fofo, tears: 0, np: 0.16, nr: 0.2 * Math.sin(t * 1.6), m1: [-0.1, -0.05, 0.6], h1: "pinca", m0: [0.0, -0.25, 0.6], h0: "aberta" }) },
  { id: "banana", d: PASSANTES[1], p: v5, ry: r5, balcao: true, foge: [0, 0, 0], calma: (t) => ({ ...F.tedio, bags: 0, np: 0.12, nr: 0.22, m1: M.cara, h1: "punho", m0: [-0.2, -0.3, 0.6], h0: "punho", o0: 0.3 + 0.2 * Math.sin(t), o1: 0.3 }) },
  { id: "velhinho", d: VELHINHO, p: [-122.75, Y, 25.5], ry: -PI / 2 + 0.2, foge: [0.35, 1.0, 1.2], calma: (t) => ({ ...F.desconfia, np: 0.26, cp: 0.24, m1: [0.05, -0.1 + 0.05 * Math.sin(t * 6), 0.8], h1: "pinca", m0: M.tras, h0: "punho", ny: 0.15 * Math.sin(t * 1.1) }) },
  { id: "carteiro", d: CARTEIRO, p: [-121.0, Y, 31.8], ry: 0.5, foge: [-0.7, 1.25, 0.9], calma: (t) => ({ ...F.alegre, ny: 0.4, m1: [0.5, 0.25 + 0.2 * Math.sin(t * 7), 0.4], h1: "aberta", m0: [-0.2, -0.35, 0.55], h0: "punho", cp: -0.06 }) },
  { id: "mae", d: MAE_BEBE, p: [-119.6, Y, 33.0], ry: -2.4, foge: [0.4, 0.85, 1.1], calma: (t) => ({ ...F.gargalha, ny: -0.2, np: -0.08 + 0.05 * Math.sin(t * 11), m0: M.barriga, h0: "aberta", m1: [-0.1, 0.3, 0.6], h1: "aberta" }) },
  { id: "chapeu", d: PASSANTES[6], p: [-114.9, Y, 29.8], ry: 2.35, cabeca: <ChapeuFlor />, foge: [1.0, 1.1, -0.1], calma: (t) => ({ ...F.sorriso, np: 0.1, ny: 0.3 * Math.sin(t * 0.9), m1: [-0.15, 0.12, 0.62], h1: "aberta", m0: [-0.2, -0.4, 0.55], h0: "punho" }) },
  { id: "corredora", d: CORREDORA, p: [-113.5, Y, 20.3], ry: PI / 2 + 0.3, foge: [0.7, 1.5, -0.6], calma: (t) => ({ ...F.determinado, m1: [0.1, -0.15, 0.75], h1: "aberta", m0: [0.12, -0.4 + 0.1 * Math.sin(t * 9), 0.3], h0: "punho", bob: 0.03 * Math.sin(t * 9) }) },
  { id: "pintor", d: PINTOR, p: [-116.2, Y, 34.8], ry: 0.3, foge: [0.2, 1.1, 1.0], calma: (t) => ({ ...F.shh, np: -0.24, gy: 0.7, m0: M.tras, m1: M.tras, h0: "punho", h1: "punho", cr: 0.05 * Math.sin(t * 2) }) } ];
const PUXA: Record<string, PoseP> = { velhinho: { m0: [0.7, 0.75, 0.1], m1: [0.75, 0.6, 0.2], f0: [0.35, 0.25, -0.3], f1: [0.3, 0.1, 0.5] }, carteiro: { m0: [0.85, 0.4, 0.1], m1: [0.5, 0.9, 0.0], f0: [0.5, 0.35, 0.2], f1: [0.5, 0.15, -0.2] }, mae: { m0: M.cabeca, m1: [0.8, 0.5, 0.2], f0: [0.2, 0.45, 0.4], f1: [0.25, 0.1, -0.5] }, chapeu: { m0: M.cabeca, m1: [0.7, 0.7, 0.1], f0: [0.4, 0.3, 0.3], f1: [0.35, 0.1, -0.35] }, corredora: { m0: [0.5, 0.95, 0.2], m1: [0.9, 0.2, -0.3], f0: [0.1, 0.3, 0.9], f1: [0.1, 0.25, -0.95] }, pintor: { m0: [0.9, 0.3, 0.2], m1: [0.9, 0.3, 0.2], f0: [0.45, 0.4, 0.1], f1: [0.45, 0.4, 0.1] } };
/** atuação de um papel. `u` = segundos desde o susto dele; `modo`: normal → pula; "festa" = braços no ar; "olha" = parado, virado para `alvo` */
export const papel = (q: Papel, t0: number, u0: number, modo: "vive" | "festa" | "olha", alvo?: V3) => (tt: number): S => { const u = tt - t0 + u0, n = PAPEIS.indexOf(q), al = (p: V3, ry: number) => (alvo ? cl(Math.atan2(Math.sin(Math.atan2(alvo[0] - p[0], alvo[2] - p[2]) - ry), Math.cos(Math.atan2(alvo[0] - p[0], alvo[2] - p[2]) - ry)), -1.0, 1.0) : 0);
  if (modo === "festa") { const w = tt * (7.4 + 0.5 * (n % 3)) + n * 1.9, h = Math.abs(Math.sin(w)); return { p: soma(seq(1, [[0, [n % 3 === 1 ? F.gargalha : F.alegre, { m0: [0.55, 0.75, 0.12], m1: [0.55, 0.75, 0.12], h0: n % 2 ? "punho" : "aberta", h1: n % 2 ? "punho" : "aberta", cp: -0.12, np: -0.14 }]]]), { y: q.balcao ? 0 : 0.2 * h, m0: [0, 0.12 * h, 0], m1: [0, 0.12 * h, 0], nr: 0.08 * Math.sin(w) }), w: { pos: q.p, ry: q.ry } }; }
  if (modo === "olha") { const ry = alvo && !q.balcao ? Math.atan2(alvo[0] - q.p[0], alvo[2] - q.p[2]) : q.ry; return { p: soma(seq(1, [[0, [[F.sorriso, F.espanto, F.esperanca, F.prosa][n % 4], n % 3 === 0 ? { m0: M.segura, m1: M.segura, h0: "aberta", h1: "aberta" } : n % 3 === 1 ? { m0: M.quadril, m1: M.peito, h0: "punho", h1: "aberta" } : { m0: [0.16, -0.9, 0.1], m1: M.peito, h1: "aberta" }, { ny: al(q.p, ry) * 0.8 }]]]), { nr: 0.06 * Math.sin(tt * 1.7 + n), cr: 0.05 * Math.sin(tt * 1.3 + n * 2) }), w: { pos: q.p, ry } }; }
  const v = Math.max(0, u), base = q.calma(tt); if (q.balcao) { return { p: seq(u, [[-9, [base]], [0, [n % 2 ? F.grito : F.panico, { shk: n % 2 ? 0 : 1, ag: 0, cp: -0.12, np: -0.1, m0: M.cabeca, m1: M.cabeca, h0: "aberta", h1: "aberta", sh: 0.7, y: 0.12 }], 0.1, "out"]]), w: { pos: q.p, ry: q.ry } }; }
  const k = sm(0, 0.42, v), alt = Math.max(0, 3.0 * q.foge[1] * v - 5.2 * v * v), chao = alt <= 0 && v > 0.1; return { p: soma(seq(u, [[-9, [base]], [0, [n % 2 ? F.grito : F.panico, { shk: n % 2 ? 0 : 1, sweat: 0.5, h0: "aberta", h1: "aberta", cp: -0.16, np: -0.12, sh: 0.4, ...PUXA[q.id] }], 0.1, "out"]]), { ag: chao ? 0.4 : 0 }) as Pose, w: { pos: [q.p[0] + q.foge[0] * k * 0.8, q.p[1] + alt, q.p[2] + q.foge[2] * k * 0.8], ry: q.ry } }; };

const N = 26, povo: Passo = (i, t) => { const v = (0.7 + 0.6 * rnd(i * 3.1)) * (rnd(i * 7.7) > 0.5 ? 1 : -1), vai = (L: number) => ((rnd(i * 5.3) * L + v * t) % L + L) % L, f = (rnd(i * 9.1) - 0.5) * 1.2; let p: V3, ry: number; if (i < 12) { p = [-135 + vai(34), Y, 40.6 + f]; ry = v > 0 ? PI / 2 : -PI / 2; } else if (i < 18) { p = [-129.4 + f, Y, 17 + vai(22)]; ry = v > 0 ? 0 : PI; } else { p = [-137 + vai(34), Y, 13.6 + 0.8 * f]; ry = v > 0 ? PI / 2 : -PI / 2; } return { p, ry, fase: v * t * 6.4 + i, anda: 1 }; };
const LINHAS: Linha[] = [{ a: [-121.9, 3.9, 16.5], b: [-114.5, 3.9, 16.5], n: 14, barriga: 0.5 }, { a: [-125, 5.2, 16.8], b: [-120.6, 4.6, 27.6], n: 18, barriga: 0.8 }, { a: [-111.4, 5.2, 16.8], b: [-120.6, 4.6, 27.6], n: 18, barriga: 0.8 }, { a: [-120.6, 4.6, 27.6], b: [-105.4, 4.8, 34.4], n: 24, barriga: 0.9 }, { a: [-105.4, 4.8, 34.4], b: [-93.4, 5.6, 27.6], n: 22, barriga: 0.9 }, { a: [-120.6, 4.6, 27.6], b: [-129, 4.4, 36.6], n: 20, barriga: 0.8 }];
export type FeiraP = { /** relógio da feira (parado = foto) */ t: number; cam: V3; /** segundos desde que a vaca entrou */ u?: number; /** 0..1 de cada toldo do corredor; o 7º é o da Nora */ saia?: (i: number) => number; /** papéis fora de cena, ou só estes */ sem?: string[]; so?: string[]; modo?: "vive" | "festa" | "olha"; /** quando cada um se assusta */ susto?: (q: string, i: number) => number; alvo?: V3; treme?: number; pilha?: number; semTopo?: boolean; muda?: Record<string, { p?: V3; ry?: number }>; semTomate?: boolean; semPovo?: boolean; semSoltos?: boolean; children?: React.ReactNode };
export const Feira: React.FC<FeiraP> = ({ t, cam, u = -9, saia = () => 0, sem = [], so, modo = "vive", susto = () => 0, alvo, treme = 0, pilha = -1, semTopo, muda = {}, semTomate, semPovo, semSoltos, children }) => (<><CidadeQuieta cam={cam} t={t} hora={HORA6} noite={0} sem={["mercado"]} />{arte2() ? <Fixo nome="l-feira-c6n" f={fixoN} cam={cam} /> : <Fixo nome="l-feira-c6" f={fixo} cam={cam} />}
  <Traco.Provider value={0.012}>{arte2() ? <>{COR_BAR.map((b, i) => <BarracaN key={i} b={b} i={i} t={t} k={saia(i)} />)}<NoraN t={t} k={saia(7)} /></> : <>{COR_BAR.map((b, i) => <Saia key={i} p={[b[0], Y, b[1]]} ry={b[2]} c={b[4]} t={t} k={saia(i)} seed={i * 1.9} />)}<Saia p={NB.p} ry={NB.ry} c="#f0402f" t={t} k={saia(7)} za={-0.95} seed={9} /></>}
    {semTomate ? null : <Tomates t={t} treme={treme} u={pilha} semTopo={semTopo} semSoltos={semSoltos} />}
    {PAPEIS.filter((q) => !sem.includes(q.id) && (!so || so.includes(q.id))).map((q0, i) => { const q = { ...q0, ...(muda[q0.id] ?? {}) } as Papel; const x = u - susto(q.id, i), at = papelDe(q, q0, t, x, modo, alvo); return <React.Fragment key={q.id}><Alguem d={q.d} at={at} t={t} cam={cam} seed={i * 3 + 11} cabeca={q.cabeca} />{q.tem?.(t, x)}</React.Fragment>; })}</Traco.Provider>
  {semPovo ? null : <Multidao n={N} t={t} cam={cam} anda={povo} v={0.5} ate={70} perto={13} semente={5} />}<Bandeiras L={LINHAS} t={t} cam={cam} s={0.32} /><Baloes p={[-108.6, 0.03, 20.6]} t={t} s={0.95} /><Baloes p={[-103.0, 0.03, 34.6]} t={t + 2} s={1.05} n={13} /><Fumaca p={[-97.9, 2.2, 27.3]} t={t + 2} s={0.4} />
  <PanoVento a={[-121.7, 3.02, 16.5]} b={[-120.0, 3.0, 16.5]} h={1.7} t={t} est="xadrez" /><PanoVento a={[-116.5, 3.0, 16.5]} b={[-114.8, 3.02, 16.5]} h={1.5} t={t} est="bola" /><PanoVento a={[-119.6, 3.0, 16.5]} b={[-117.0, 3.0, 16.5]} h={0.9} t={t} est="flor" />{children}</>);
const papelDe = (q: Papel, q0: Papel, t: number, u: number, modo: "vive" | "festa" | "olha", alvo?: V3) => { const f = papel(q0, t, u, modo, alvo); return (tt: number): S => { const s = f(tt); return q === q0 ? s : { p: s.p, w: { ...s.w, pos: [s.w.pos[0] - q0.p[0] + q.p[0], s.w.pos[1] - q0.p[1] + q.p[1], s.w.pos[2] - q0.p[2] + q.p[2]] as V3, ry: modo === "olha" && alvo && !q.balcao ? Math.atan2(alvo[0] - q.p[0], alvo[2] - q.p[2]) : q.ry } as World }; }; };
/** tomates soltos no ar, em lugares ditos (a foto parada passa por dentro deles) */
export const Soltos: React.FC<{ nome?: string; ps: (V3 | null)[]; k?: number; gira?: number }> = ({ nome = "tomate-solto", ps, k = 1, gira = 0 }) => { const onde = (i: number): Onde6 => { const p = ps[i]; return p ? { p, k, ry: i * 1.3, rx: 0.7 * Math.sin(i * 5) + gira, rz: 0.8 * Math.cos(i * 3) } : null; }; return arte2() ? <Pilha de="tomate" n={ps.length} base={[9, 9]} s={1} onde={noLugar(onde)} /> : <Repete nome={nome} f={tomate} n={ps.length} onde={onde} />; };
/** anéis de som: a voz que sai de dentro da bolha. `u` = segundos desde o estouro */
export const Aneis: React.FC<{ p: V3; ry: number; u: number; cor: [string, string] }> = ({ p, ry, u, cor }) => (u < 0 ? null : <Traco.Provider value={0.006}>{[0, 1, 2].map((i) => { const v = u - 0.12 * i, r = 0.2 + 1.7 * v, g = 1 - cl(v / 0.42); return v < 0 || g <= 0.02 ? null : <group key={i} position={p} rotation={[0, ry, 0]}>{Array.from({ length: 12 }, (_, j) => { const a = (j * PI) / 6 + i * 0.26; return Math.sin(a) < -0.45 ? null : <TM key={j} geo={GEO.capo} c={cor[(i + j) % 2]} p={[r * Math.cos(a), r * Math.sin(a), 0.02 * i]} r={[0, 0, a - PI / 2]} s={[0.03 * g, 0.045 * g, 0.03 * g]} />; })}</group>; })}</Traco.Provider>);
void Poeira; void kick; void F;
