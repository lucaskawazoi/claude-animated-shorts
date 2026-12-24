// Peças das falas novas das cenas 7 a 18: a turma do avesso, o tapete que se ergue, o que o Quase traz na boca, a rua com espessura, o arco que nasce no ar, a janela da Duda, o portão dos cachorros
import React from "react";
import * as THREE from "three";
import type { G } from "../paint";
import type { Def } from "../v4/atuar";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { seq } from "../v4/atuar";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { fala } from "../v4/util-l2";
import { GEO, useTubo } from "../v4/malha";
import { DUDA } from "../elenco/gente";
import { Caixa, P, geo } from "../pecas/formas";
import type { Roupa2, SobreP } from "../pecas/roupa/Corpo";
import { roupaComum } from "../pecas/roupa/guarda";
import { linha, mancha, par } from "../pecas/roupa/moletom";
import { Q } from "../pecas/roupa/costurados";
import type { Pano } from "../pecas/roupa/pano";
import { mescla, veste } from "../pecas/roupa/tecidos";
import { TapeteQ } from "../pecas/quarto/chao";
import { JanelaQ } from "../pecas/quarto/janela";
import { TAP } from "../pecas/quarto/medidas";
import { Quase, QuaseP } from "../pecas/cachorro/quase";
import { cabeca } from "../pecas/cachorro/velho/cabeca";

// ------------------------------------------------ gente em cena, sem repetir a mesma linha trinta vezes
type Ou<T> = T | ((u: number) => T);
const de = <T,>(x: Ou<T>, u: number): T => (typeof x === "function" ? (x as (u: number) => T)(u) : x);
export const Gente: React.FC<{ d: Def; c: Ctx; cam: Cam; L: Ou<any[]>; pos: Ou<V3>; ry?: Ou<number>; w?: Ou<any>; diz?: [number, number]; q?: number; seed?: number } & Omit<Partial<React.ComponentProps<typeof Vivo>>, "cam" | "at" | "t" | "t0" | "d">> = ({ d, c, cam, L, pos, ry = 0, w, diz, q = 640, seed = 1, ...r }) => <Vivo d={d} {...fala((u) => ({ p: seq(u, de(L, u) as any), w: { pos: de(pos, u), ry: de(ry, u), ...de(w, u) } }), c, diz)} cam={cam.p} q={q} seed={seed} {...r} />;

// ------------------------------------------------ a turma do avesso
const mist = (c: string, k: number) => `#${new THREE.Color(c).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#1a1030"), Math.abs(k)).getHexString()}`;
const rgb = (c: string) => { const q = new THREE.Color(c).getRGB({ r: 0, g: 0, b: 0 } as any, THREE.SRGBColorSpace); return `${Math.round(q.r * 255)},${Math.round(q.g * 255)},${Math.round(q.b * 255)}`; };
const CREME = "#fff3dc", OV = { gasto: 0, m: 0.16, nf: 1.6, cf: 0.7 };
/** cordão de overloque por cima da emenda: `f(k)` = [u, x] na superfície, zigue-zague grosso para ler de longe */
const Cordao: React.FC<{ q: Pano; f: (k: number) => [number, number]; n?: number; a?: number; c: string }> = ({ q, f, n = 72, a = 0.011, c }) => { const tb = useTubo(n, 6), m = f(0.5); tb.set(Array.from({ length: n }, (_, i) => { const [u, x] = f(i / (n - 1)), s = i % 2 ? 1 : -1; return q.em(u, x + s * a, 0.015 + 0.004 * Math.sin(i * 0.7)).p; }), () => [0.0075, 0.0075], q.em(m[0], m[1]).fora); return <mesh geometry={tb.g} material={veste("algodao", c, { m: 0.05 })} castShadow receiveShadow />; };
const PONTAS: [number, number, number, number][] = [[0.247, 0.1, 0.4, 0.075], [-0.252, 0.55, -0.5, 0.06], [0.13, 0.32, 0.9, 0.055], [-0.16, 0.6, -0.2, 0.08], [0.03, 0.06, 0.3, 0.06]];
const sobreAv = (fio: string, etq: string): React.FC<SobreP> => ({ tronco: q, mangas, sx, lod }) => { const e = q.em(0.88, 0.5, 0.02), k = q.em(0.1, 0.13, 0.02); return <>
  {lod < 2 ? <>{[-1, 1].map((s) => <React.Fragment key={s}><Cordao q={q} c={fio} f={(v) => [mix(0.03, 0.8, v), s * 0.25]} /><Cordao q={q} c={fio} n={46} f={(v) => [mix(0.97, 0.62, v), s * mix(0.085, 0.2, v)]} /></React.Fragment>)}{mangas.map((m, i) => <Cordao key={i} q={m} c={fio} a={0.026} f={(v) => [mix(0.1, 0.95, v), 0.02]} />)}</> : null}
  {[[e, 1.3, 0.16, 0.12], [k, 1.1, 0.3, -0.16]].map(([w, s, rx, rz], i) => { const b = w as ReturnType<Pano["em"]>; return <group key={i} position={b.p} quaternion={Q(b)} scale={s as number}><group rotation={[rx as number, 0, (rz as number) + sx * 0.4]}><Caixa s={[0.12, 0.095, 0.006]} p={[0, -0.05, 0.006]} rd={0.003} m="algodao" c="#fffaf0" traco={0.45} torta={0.7} /><Caixa s={[0.12, 0.02, 0.003]} p={[0, -0.034, 0.011]} rd={0.001} m="algodao" c={etq} traco={false} /></group></group>; })}
  {lod < 2 ? PONTAS.map(([x, u, r, l], i) => { const s = q.em(u, x, 0.012); return <group key={i} position={s.p} quaternion={Q(s)}><mesh geometry={GEO.capo} material={veste("algodao", fio, { m: 0.05 })} position={[0.3 * l * Math.sin(r + sx), -l * 0.5, 0.012]} rotation={[0.3, 0, r + sx * 0.8]} scale={[0.0075, l * 0.5, 0.0075]} /></group>; }) : null}</>; };
const feito = new Map<string, Def>();
/** qualquer pessoa com a blusa do avesso: o lado claro do pano, a costura grossa para fora, a etiqueta na nuca. `miolo` = paletó: o forro para fora e o colete no meio */
export const doAvesso = (d: Def, { c = mist(d.top, 0.34), fio = CREME, etq = "#f5892a", miolo }: { c?: string; fio?: string; etq?: string; miolo?: string } = {}): Def => { const ja = feito.get(d.id); if (ja) return ja;
  const r0: Roupa2 = d.pessoa?.roupa2 ?? roupaComum(d), ch = `av18-${d.id}`, cla = rgb(mist(c, 0.55)), esc = rgb(mist(c, -0.5));
  const pano = (g: G, rel: boolean, w: number, h: number, m: [number, number]) => { g.fillStyle = rel ? "#6a6a6a" : c; g.fillRect(-w / 2, -h / 2, w, h); const n = Math.round((miolo ? 1500 : 6500) * m[0] * m[1]), k = (0.02 / m[1]) * h; mescla(g, w, h, n, k, rel ? "255,255,255" : cla, rel ? "20,20,20" : esc, rel ? 0.5 : 0.34); if (miolo) for (let x = -w / 2; x < w / 2; x += 0.09) linha(g, [[x, -h / 2], [x + 0.16, h / 2]], rel ? "#7a7a7a" : `rgba(${cla},0.45)`, 0.02); };
  const zig = (g: G, x: number, rel: boolean, a: number, p: number) => { for (const [k, w] of [[rel ? "#202020" : `rgba(${esc},0.55)`, 0.03], [rel ? "#ffffff" : fio, 0.013]] as [string, number][]) linha(g, Array.from({ length: Math.ceil(1 / p) + 1 }, (_, i) => [x + (i % 2 ? a : -a), -0.5 + i * p] as [number, number]), k, w); };
  const corpo = (rel: boolean) => (g: G) => { pano(g, rel, 2, 1, [1.2, 0.48]); if (!rel) { mancha(g, 0, -0.45, 0.5, esc, 0.25); mancha(g, 0.1, 0.1, 0.35, cla, 0.3); } for (const s of [-1, 1]) { zig(g, s * 0.5, rel, 0.024, 0.02); linha(g, [[s * 0.17, -0.5], [s * 0.4, -0.12]], rel ? "#202020" : `rgba(${esc},0.5)`, 0.045); }
    if (miolo) { g.fillStyle = rel ? "#808080" : miolo; g.beginPath(); ([[-0.17, -0.5], [0.17, -0.5], [0.05, 0.1], [0.075, 0.5], [-0.075, 0.5], [-0.05, 0.1]] as [number, number][]).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); for (const s of [-1, 1]) linha(g, [[s * 0.17, -0.5], [s * 0.05, 0.1], [s * 0.075, 0.5]], rel ? "#ffffff" : fio, 0.018); if (!rel) for (const s of [-1, 1]) { g.fillStyle = `rgba(${esc},0.8)`; g.fillRect(s * 0.26 - 0.06, -0.1, 0.12, 0.022); g.fillStyle = "#fffaf0"; g.fillRect(s * 0.26 - 0.03, -0.075, 0.06, 0.05); } } };
  const manga = (rel: boolean) => (g: G) => { pano(g, rel, 1, 1, [0.3, 0.42]); for (const s of [-1, 1]) zig(g, s * 0.5, rel, 0.05, 0.02); };
  const nome = miolo ? "algodao" : d.kind === "sweater" ? "malha" : "moletom", r: Roupa2 = { ...r0, blusa: () => veste(nome, "#ffffff", { ...par(`${ch}-b`, 2, 1, 620, corpo), uv: [1.2, 0.48], ...OV }), manga: (i) => veste(nome, "#ffffff", { ...par(`${ch}-m`, 1, 1, 360, manga), uv: [0.3, 0.42], sem: 1 + i, ...OV }), Sobre: sobreAv(fio, etq), semCordao: true };
  const n: Def = { ...d, id: `${d.id}-av`, top: c, topD: mist(c, -0.25), pessoa: { ...d.pessoa!, Peito: undefined, roupa2: r } }; feito.set(d.id, n); return n; };

// ------------------------------------------------ o tapete erguido pela beira esquerda (x de TAP menos 0,93). `a` 0..1
const H0 = -0.12, CURVA = 0.34;
const ergue = (x: number, z: number, a: number): [number, number, number] => { const s = H0 - x, T = Math.max(1e-4, 0.95 * a); if (s <= 0) return [x, z, 0]; const R = CURVA / T, g = Math.min(1, s / CURVA) * T, r = Math.max(0, s - CURVA); return [H0 - R * Math.sin(g) - r * Math.cos(T) + z * Math.sin(g), R * (1 - Math.cos(g)) + r * Math.sin(T) + z * Math.cos(g), g]; };
/** onde a mão pega: a beira, no mundo */
export const beira = (a: number, dz = 0): V3 => { const [x, y] = ergue(-Math.sqrt(0.92 ** 2 - dz * dz), 0.012, a); return [TAP[0] + x, y, TAP[2] + dz]; };
export const TapeteErguido: React.FC<{ a: number }> = ({ a }) => { const g = React.useRef<THREE.Group>(null), de0 = React.useRef(new Map<THREE.Mesh, { p: Float32Array; n: Float32Array; g: THREE.BufferGeometry }>());
  React.useLayoutEffect(() => { g.current?.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || !m.geometry.attributes.position || m.geometry.attributes.position.count < 400) return; let d = de0.current.get(m); if (!d) { const h = m.geometry.clone(); d = { p: (m.geometry.attributes.position.array as Float32Array).slice(), n: (m.geometry.attributes.normal.array as Float32Array).slice(), g: h }; de0.current.set(m, d); } if (m.geometry !== d.g) m.geometry = d.g;
    const P1 = d.g.attributes.position, N1 = d.g.attributes.normal; for (let i = 0; i < P1.count; i++) { const [x, z, q] = ergue(d.p[i * 3], d.p[i * 3 + 2], a), s = Math.sin(q), c = Math.cos(q), nx = d.n[i * 3], nz = d.n[i * 3 + 2]; P1.setXYZ(i, x, d.p[i * 3 + 1], z); N1.setXYZ(i, nx * c + nz * s, d.n[i * 3 + 1], nz * c - nx * s); } P1.needsUpdate = N1.needsUpdate = true; d.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9); }); });
  return <group ref={g}><TapeteQ /></group>; };

// ------------------------------------------------ o Quase com alguma coisa na cabeça ou na boca
const CAB = cabeca({ id: "q2-cab-quase", s: [1.02, 0.94, 0.94], b: [[0, -0.24, 0.5, 0.46], [0.27, -0.33, 0.27, 0.28], [-0.27, -0.33, 0.27, 0.28], [0, -0.62, 0.16, 0.3], [0.95, -0.42, 0.13, 0.45], [-0.95, -0.42, 0.13, 0.45], [0.38, 0.52, 0.1, 0.26], [-0.38, 0.52, 0.1, 0.26], [0, 0.26, -0.1, 0.2]] });
/** filhos no espaço da cabeça (raio ≈ 0,5); `boca` = no espaço da boca, com +z para fora */
export const QuaseCom: React.FC<QuaseP & { boca?: React.ReactNode; naCabeca?: React.ReactNode }> = ({ boca, naCabeca, ...q }) => { const { p = [0, 0, 0], ry = 0, s = 1, t, pose = "senta", cab = [0, 0, 0], cabP = [0, 0, 0], passo = [0, 0], seed = 0 } = q, resp = 0.012 * Math.sin(t * 1.7 + seed), y = pose === "senta" ? 1.24 : 1.08 + 0.03 * Math.abs(Math.sin(passo[0]) * passo[1]), z = pose === "senta" ? 0.13 : 0.66, B = CAB.sup(0, -0.5, 0.01); return <><Quase {...q} /><group position={p} rotation={[0, ry, 0]} scale={s}><group position={[cabP[0], y + resp + cabP[1], z + cabP[2]]} rotation={cab}>{naCabeca}{boca ? <group position={B.p}>{boca}</group> : null}</group></group></>; };

// ------------------------------------------------ a rua com espessura (o buraco e o arco)
/** fita com seção de caixa que segue a altura `h(z)`; as quinas são vivas, o comprido é macio */
const fita = (k: string, h: (z: number) => number, z0: number, z1: number, x0: number, x1: number, topo: number, esp: number) => geo(`fita12-${k}|${z0}|${z1}|${x0}|${x1}|${topo}`, () => { const n = Math.max(2, Math.round((z1 - z0) * 4)), pos: number[] = [], ix: number[] = [], Z = (i: number) => mix(z0, z1, i / n), y = (i: number, b: boolean) => h(Z(i)) + topo - (b ? esp : 0);
  const lado = (a: [number, boolean], b: [number, boolean], vira: boolean) => { const o = pos.length / 3; for (let i = 0; i <= n; i++) pos.push(a[0], y(i, a[1]), Z(i), b[0], y(i, b[1]), Z(i)); for (let i = 0; i < n; i++) { const A = o + i * 2, B = A + 1, C = A + 2, D = A + 3; vira ? ix.push(A, B, C, B, D, C) : ix.push(A, C, B, B, C, D); } };
  lado([x0, false], [x1, false], false); lado([x0, true], [x1, true], true); lado([x1, false], [x1, true], false); lado([x0, false], [x0, true], true);
  for (const [i, vira] of [[0, true], [n, false]] as [number, boolean][]) { const o = pos.length / 3; pos.push(x0, y(i, false), Z(i), x1, y(i, false), Z(i), x0, y(i, true), Z(i), x1, y(i, true), Z(i)); vira ? ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) : ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); return g; });
const RETO = () => 0;
/** pedaço de rua de `z0` a `z1`: asfalto, calçada, faixa e a terra de baixo. O zero é o asfalto */
export const Via: React.FC<{ z0: number; z1: number; k?: string; h?: (z: number) => number }> = ({ z0, z1, k = "reto", h = RETO }) => <>
  <P geo={fita(`${k}-asf`, h, z0, z1, -2.1, 2.1, 0, 0.16)} m="asfalto" c="#6b6f8c" />{[-1, 1].map((s) => <P key={s} geo={fita(`${k}-cal`, h, z0, z1, s < 0 ? -3.3 : 2.1, s < 0 ? -2.1 : 3.3, 0.1, 0.26)} m="concreto" c="#d9d2c6" />)}
  <P geo={fita(`${k}-ter`, h, z0, z1, -3.22, 3.22, -0.16, 0.2)} m="terra" c="#b07a4e" /><P geo={fita(`${k}-ter2`, h, z0, z1, -3.1, 3.1, -0.36, 0.16)} m="terra" c="#8a5a3c" />
  {Array.from({ length: Math.floor((z1 - z0) / 2.7) }, (_, i) => z1 - 1.2 - i * 2.7).map((z) => <P key={z} geo={fita(`${k}-fx`, h, z - 1.2, z, -0.075, 0.075, 0.006, 0.01)} m="parede" c="#fff3cf" sh={false} />)}</>;
/** vão do ônibus: de 0 a −VAO */
export const VAO = 10.4;
/** a rua que nasce: sobe `ALTO` no meio do vão */
export const arco = (z: number) => 0.85 * (1 - Math.cos(2 * PI * cl(-z / VAO)));

// ------------------------------------------------ a janela da Duda, sozinha no ar (a mesma da cena 11)
export const JD: V3 = [1.9, 2.2, -1.6];
const paredeG = () => geo("jd12b-parede", () => { const s = new THREE.Shape(), Z = (i: number) => 0.09 * (rnd(i) - 0.5), pts: [number, number][] = [[-1.05, -1.0], [-1.15, 1.05], [0.2, 1.28], [1.1, 1.0], [1.0, -1.1], [-0.1, -0.95]]; let k = 0; pts.forEach(([x, y], i) => { const [a, b] = pts[(i + pts.length - 1) % pts.length]; if (!i) { s.moveTo(x, y); return; } for (let j = 1; j <= 9; j++) s.lineTo(mix(a, x, j / 9) + Z(k++), mix(b, y, j / 9) + Z(k + 70)); }); s.closePath(); s.holes.push(new THREE.Path([[-0.55, -0.6], [-0.55, 0.6], [0.55, 0.6], [0.55, -0.6]].map(([x, y]) => new THREE.Vector2(x, y)))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false }); g.translate(0, 0, -0.14); return g; });
export const JanelaDuda: React.FC<{ c: Ctx; cam: Cam; L: any[]; diz?: [number, number]; q?: number; w?: any; cabeca?: React.ReactNode }> = ({ c, cam, L, diz, q = 1024, w, cabeca: nc }) => <group position={JD} rotation={[0, -0.55, 0]}><P geo={paredeG()} m="tijolo" c="#e8906a" /><JanelaQ p={[0, 0, 0]} w={1.1} h={1.2} hora="manha" t={c.t} aberta={1} cortina={0} vazada enfeite={false} /><Gente d={DUDA} c={c} cam={cam} L={L} pos={[0.02, -1.05, -0.32]} w={w} diz={diz} q={q} seed={4} cabeca={nc} /></group>;

// ------------------------------------------------ o portãozinho de casa: dois postes caiados e a folha aberta para dentro
export const Portao: React.FC<{ p: V3; ry?: number; c?: string }> = ({ p, ry = 0, c = "#fff8ea" }) => <group position={p} rotation={[0, ry, 0]}>{[-1, 1].map((k) => <React.Fragment key={k}><Caixa s={[0.16, 1.15, 0.16]} p={[k * 0.72, 0.575, -0.45]} rd={0.02} m="madeiraPintada" c={c} /><P geo={GEO.sphM} p={[k * 0.72, 1.24, -0.45]} s={0.2} m="madeiraPintada" c={c} /></React.Fragment>)}
  <group position={[0.64, 0, -0.45]} rotation={[0, 1.15, 0]}>{[0, 1, 2, 3, 4].map((i) => <Caixa key={i} s={[0.11, 0.78 + 0.08 * Math.sin((i / 4) * PI), 0.03]} p={[-0.13 - i * 0.24, 0.5, 0]} rd={0.012} m="madeiraPintada" c={c} />)}{[0.3, 0.68].map((y) => <Caixa key={y} s={[1.2, 0.07, 0.035]} p={[-0.6, y, -0.03]} rd={0.01} m="madeiraPintada" c={c} />)}</group></group>;
/** brilho rápido do brinco: quatro pontas de luz, `k` 0..1 */
export const Brilho: React.FC<{ p: V3; k: number }> = ({ p, k }) => (k <= 0.01 ? null : <group position={p}>{[0, 1, 2].map((i) => <mesh key={i} geometry={GEO.mecha} rotation={[i === 2 ? PI / 2 : 0, 0, i === 1 ? PI / 2 : 0]} scale={[0.03 * k, 0.42 * k, 0.03 * k]}><meshBasicMaterial color="#fffbe0" toneMapped={false} /></mesh>)}</group>);
/** a Duda foi a primeira a vir de blusa do avesso, já na sexta de manhã (18d, 18x1, 18x2) */
export const DUDA_AV = doAvesso(DUDA, { c: "#ffb9a3", fio: "#fff6e2" });
