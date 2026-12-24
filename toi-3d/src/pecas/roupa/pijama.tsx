// O PIJAMA DO HERÓI (arte 2): era do pai, cortado. Flanela verde de lua e estrela já lavada até a lua descascar, debrum laranja, quatro botões (o terceiro é o amarelo da Lia, maior que a casa),
// bolso no peito com a ponta de um lenço, bainha que ele mesmo fez (torta, com alfinete esquecido) e o joelho remendado.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, cl, rnd, sm } from "../../v4/num";
import type { Def, Pessoa } from "../../v4/atuar";
import { GEO, TM, useTubo } from "../../v4/malha";
import { HEROI } from "../../elenco/gente";
import { mat } from "../materia";
import { veste } from "./tecidos";
import { Aba, Pano, gs } from "./pano";
import type { Roupa2, SobreP } from "./Corpo";
import { linha, mancha, par, pesponto } from "./moletom";

const VE = "#1f8d86", VE_E = "#0e6462", LAR = "#f0862c", CREME = "#fff0d2";
const PT = "#7fd0c2";
/** lua e estrela estampadas: a tinta falha onde o pano dobrou muito; cada uma falha num lugar */
const estampa = (g: G, W: number, H: number, rel: boolean, s = 0, kx = 1) => { const d = 0.15, ny = Math.round(H / d), nx = Math.round(W / (d * kx)); let i = 0; for (let r = 0; r < ny; r++) for (let c = 0; c < nx; c++, i++) { const x = -W / 2 + (c + (r % 2 ? 0.72 : 0.22) + 0.12 * (rnd(i + s) - 0.5)) * (W / nx), y = -H / 2 + (r + 0.5 + 0.2 * (rnd(i * 3 + s) - 0.5)) * (H / ny), a = 0.5 + rnd(i * 7 + s) * 1.1; g.save(); g.translate(x, y); g.scale(kx, 1); g.rotate(a); g.fillStyle = rel ? "#8c8c8c" : CREME; g.globalAlpha = rel ? 1 : 0.94; const R = 0.038; g.beginPath(); if (i % 2) { g.arc(0, 0, R, 0.6, 2 * PI - 0.6); g.arc(R * 0.52, 0, R * 0.74, 2 * PI - 0.95, 0.95, true); } else for (let k = 0; k < 10; k++) { const q = (k * PI) / 5, l = (k % 2 ? 0.42 : 1) * R * 0.72; k ? g.lineTo(l * Math.sin(q), -l * Math.cos(q)) : g.moveTo(0, -l); } g.closePath(); if (!rel && !(i % 2)) g.fillStyle = "#ffd77e"; g.fill();
    if (!rel) { g.globalAlpha = 1; g.clip(); g.strokeStyle = VE; for (let k = 0; k < 3; k++) { g.lineWidth = 0.0008 + 0.0018 * rnd(i * 11 + k); const yy = (rnd(i * 13 + k) - 0.5) * 2 * R; g.beginPath(); g.moveTo(-R, yy); g.lineTo(R * (rnd(i + k) - 0.2), yy + 0.02 * (rnd(k + i * 5) - 0.5)); g.stroke(); } } g.restore(); g.globalAlpha = 1; } };
const fundo = (g: G, W: number, H: number, rel: boolean) => { g.fillStyle = rel ? "#808080" : VE; g.fillRect(-W / 2, -H / 2, W, H); };
const CORPO = (rel: boolean) => (g: G) => { fundo(g, 2, 1, rel); if (!rel) { for (const [x, y, r, a] of [[-0.35, -0.2, 0.4, 0.2], [0.4, 0.05, 0.4, 0.16], [0.95, -0.1, 0.5, 0.2], [-0.95, -0.1, 0.5, 0.2]] as [number, number, number, number][]) mancha(g, x, y, r, "150,226,214", a); for (const s of [-1, 1]) mancha(g, s * 0.5, -0.1, 0.22, "6,70,70", 0.4); } estampa(g, 2, 1, rel);
  for (const s of [-1, 1]) { linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(5,56,58,0.7)", 0.008); pesponto(g, [[s * 0.482, -0.5], [s * 0.482, 0.5]], rel, 0.0045, PT); }
  const b = (x: number) => 0.452 + 0.008 * Math.sin(x * 9) + 0.004 * Math.sin(x * 31); pesponto(g, Array.from({ length: 80 }, (_, i) => [-1 + i / 39.5, b(-1 + i / 39.5)]), rel, 0.0055, "#ffffff"); };
const MANGA = (rel: boolean) => (g: G) => { fundo(g, 1, 1, rel); if (!rel) mancha(g, 0, 0, 0.28, "170,236,226", 0.4); estampa(g, 1, 1, rel, 40, 1.45); for (const s of [-1, 1]) linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(5,56,58,0.7)", 0.018);
  linha(g, [[-0.5, -0.4], [0.5, -0.4]], rel ? "#e0e0e0" : LAR, 0.026); pesponto(g, [[-0.5, -0.375], [0.5, -0.375]], rel, 0.01, PT); };
const PERNA = (i: number) => (rel: boolean) => (g: G) => { fundo(g, 1, 1, rel); if (!rel) for (const x of [-0.5, 0.5]) mancha(g, x, 0.02, 0.26, "170,236,226", 0.4); estampa(g, 1, 1, rel, 70 + i * 9, 1.4); for (const x of [-0.25, 0.25]) { linha(g, [[x, -0.5], [x, 0.5]], rel ? "#000000" : "rgba(5,56,58,0.7)", 0.012); pesponto(g, [[x + 0.026, -0.5], [x + 0.026, 0.5]], rel, 0.008, PT); }
  linha(g, [[-0.5, -0.42], [0.5, -0.42]], rel ? "#e0e0e0" : LAR, 0.022);
  // joelho remendado: um retalho xadrez, ponto a ponto, cada um de um tamanho
  if (i) for (const x of [-0.5, 0.5]) { g.save(); g.translate(x, 0.01); g.rotate(-0.09); g.fillStyle = rel ? "#c8c8c8" : "#df5147"; g.fillRect(-0.17, -0.1, 0.34, 0.22); if (!rel) { for (let k = 0; k < 7; k++) { g.fillStyle = "rgba(255,236,206,0.42)"; g.fillRect(-0.17 + k * 0.05, -0.1, 0.018, 0.22); g.fillStyle = "rgba(110,12,30,0.32)"; g.fillRect(-0.17, -0.1 + k * 0.034, 0.34, 0.012); } mancha(g, 0, 0, 0.13, "255,240,220", 0.35); } const V: [number, number][] = [[-0.17, -0.1], [0.17, -0.1], [0.17, 0.12], [-0.17, 0.12]]; V.forEach(([a, b], k) => { const [c, d] = V[(k + 1) % 4], n = Math.round(Math.hypot(c - a, d - b) / 0.034); for (let q = 0; q < n; q++) { const u = (q + 0.5) / n, X = a + (c - a) * u, Y = b + (d - b) * u, h = k % 2 ? [1, 0.1] : [0.1, 1], l = 0.014 + 0.012 * rnd(q * 3 + k); linha(g, [[X - h[0] * l, Y - h[1] * l], [X + h[0] * l, Y + h[1] * l]], rel ? "#ffffff" : CREME, 0.0085); } }); g.restore(); } };
export const O_PJ = { gasto: 0, m: 0.13, nf: 0.75, cf: 0.45 };
const corpo = () => veste("algodao", "#ffffff", { ...par("pj-corpo", 2, 1, 1024, CORPO), uv: [1.27, 0.5], ...O_PJ }), manga = (i: number) => veste("algodao", "#ffffff", { ...par("pj-manga", 1, 1, 640, MANGA), uv: [0.3, 0.43], sem: i + 1, ...O_PJ }), perna = (i: number) => veste("algodao", "#ffffff", { ...par(`pj-perna${i}`, 1, 1, 640, PERNA(i)), uv: [0.36, 0.3], sem: i + 5, ...O_PJ });
const liso = (c: string, s = 0) => veste("algodao", c, { uv: [0.2, 0.2], sem: 9 + s, ...O_PJ });

/** botão de quatro furos, costurado em X */
const BOTAO = (() => { const g = new THREE.LatheGeometry([[0.0001, -0.07], [0.44, -0.07], [0.5, -0.03], [0.5, 0.06], [0.43, 0.085], [0.36, 0.05], [0.3, 0.02], [0.0001, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 36); g.rotateX(PI / 2); return g; })();
const Botao: React.FC<{ d: number; c: string; linha?: string }> = ({ d, c, linha: l = LAR }) => <group scale={d}><TM geo={BOTAO} c={c} mat={mat("plasticoBrilho", c, { m: 0.1 })} ol={0.3} />{[-1, 1].map((s) => <mesh key={s} geometry={GEO.capo} material={liso(l, 3)} position={[0, 0, 0.055]} rotation={[0, 0, (s * PI) / 4]} scale={[0.07, 0.17, 0.05]} />)}{[[-1, -1], [1, 1], [-1, 1], [1, -1]].map(([a, b], i) => <mesh key={i} geometry={GEO.sphL} material={mat("borracha", "#241a33", { m: 0.1 })} position={[a * 0.11, b * 0.11, 0.022]} scale={[0.09, 0.09, 0.03]} />)}</group>;
const quat = (e: { lado: THREE.Vector3; cima: THREE.Vector3; fora: THREE.Vector3 }) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora));
/** debrum: cordinha que corre pela beirada, presa no pano */
const Debrum: React.FC<{ q: Pano; pts: [number, number][]; off: number; r?: number; c?: string }> = ({ q, pts, off, r = 0.008, c = LAR }) => { const n = pts.length, tb = useTubo(n, 8); tb.set(pts.map(([x, u]) => q.em(u, x, off).p), () => [r, r], q.em(pts[0][1], pts[0][0]).fora); return <mesh geometry={tb.g} material={liso(c, 1)} castShadow receiveShadow />; };
/** cores de um pijama: pano da vista e do bolso, debrum, botões, linha; `meu` = os segredos do pijama do herói (botão da Lia, alfinete, lenço) */
export type CorPj = { e: string; d: string; bt: string; l: string; meu?: boolean };
const HEROICO: CorPj = { e: VE_E, d: LAR, bt: "#fbeed6", l: LAR, meu: true };
export const sobrePj = (K: CorPj): React.FC<SobreP> => ({ tronco: q }) => { const carcela = React.useMemo(() => new Aba(8, 44), []), bolso = React.useMemo(() => new Aba(16, 16), []), lenco = React.useMemo(() => new Aba(8, 6), []);
  // a frente que fecha por cima, com a beirada solta entre um botão e outro
  carcela.set(q, (a, b) => [-0.018 + 0.036 * a, 0.012 + 0.93 * b], (a, b) => 0.007 + 0.008 * Math.sin(PI * a) + 0.016 * sm(0.5, 1, a) * Math.abs(Math.sin(b * PI * 4 + 0.35)));
  const PX = 0.108, PU = 0.6; bolso.set(q, (a, b) => [PX + (a - 0.5) * 0.074 * (1 + 0.04 * b), PU + (b - 0.5) * 0.17 - 0.012 * (1 - b) * Math.cos((a - 0.5) * PI)], (a, b) => 0.007 + 0.006 * Math.sin(PI * a) * Math.sin(PI * b) + 0.024 * sm(0.8, 1, b) * Math.sin(PI * a));
  lenco.set(q, (a, b) => [PX - 0.004 + (a - 0.5) * 0.05 * (1 - 0.6 * b), PU + 0.06 + b * (0.03 + 0.05 * Math.sin(PI * a) ** 0.7 + 0.006 * Math.sin(a * 6))], (a, b) => 0.012 + 0.008 * Math.sin(a * 7) * b);
  const us = [0.16, 0.385, 0.61, 0.83], fio = (n: number, f: (u: number) => [number, number]) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
  const al = q.em(0.05, -0.17, 0.008);
  return (<>{K.meu ? <TM geo={lenco.g} c="#ffffff" mat={liso("#f7f4ff", 6)} ol={0.3} pz={-1} /> : null}<TM geo={carcela.g} c={K.e} mat={liso(K.e, 2)} ol={0.35} pz={-1.2} /><Debrum c={K.d} q={q} off={0.012} pts={fio(40, (u) => [0.019, 0.012 + 0.93 * u])} />
    <TM geo={bolso.g} c={K.e} mat={liso(K.e, 4)} ol={0.45} pz={-1} /><Debrum c={K.d} q={q} off={0.026} pts={fio(14, (u) => [PX + (u - 0.5) * 0.074, PU + 0.083])} />
    {us.map((u, i) => { const dela = K.meu && i === 2, e = q.em(u, 0.0, 0.016 + (dela ? 0.006 : 0)); return <group key={i} position={e.p} quaternion={quat(e)}><group rotation={[dela ? -0.22 : 0.05, dela ? 0.15 : 0, rnd(i) * 1.4]}><Botao d={dela ? 0.066 : 0.05} c={dela ? "#ffcf33" : K.bt} linha={dela ? "#ff7fae" : K.l} /></group></group>; })}
    {/* o alfinete que ficou da bainha */}
    {K.meu ? <group position={al.p} quaternion={quat(al)}><group rotation={[0.1, 0, 1.25]}><mesh geometry={GEO.capo} material={mat("aluminio", "#dfe4ee", { m: 0.05 })} position={[0, 0, 0.004]} scale={[0.004, 0.05, 0.004]} castShadow /><TM geo={GEO.sphM} c="#ff7fae" mat={mat("plasticoBrilho", "#ff7fae")} p={[0, 0.054, 0.004]} s={0.016} ol={0.25} /></group></group> : null}</>); };
const Sobre = sobrePj(HEROICO);
/** gola aberta de duas abas, com espessura e debrum; a esquerda não assenta */
const aba = (s: number) => { const n = 26, m = 12, pos: number[] = [], uv: number[] = [], ix: number[] = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / m, a = 0.16 + u * 2.95, bico = gs(u - 0.02, 0.1), R = 0.2 + v * (0.092 + 0.07 * bico) + 0.006 * Math.sin(u * 17 + s), y = 0.05 + 0.03 * Math.sin(PI * Math.min(1, v * 2.2)) * (1 - v) - 0.135 * v * (0.75 + 0.6 * bico) + 0.012 * v * Math.sin(u * 9 + s * 2) + (s > 0 ? 0.03 * v * gs(u - 0.06, 0.09) : 0); pos.push(s * Math.sin(a - 0.12 * v * bico) * R, y + 0.03 * (1 - Math.cos(a)) * 0.5, Math.cos(a) * R * 0.96); uv.push(u, v); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; s > 0 ? ix.push(a, c, b, b, c, d) : ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const beira = Array.from({ length: n + 1 + m }, (_, i) => { const q = i < m ? i * (n + 1) : m * (n + 1) + i - m; return new THREE.Vector3(pos[q * 3], pos[q * 3 + 1], pos[q * 3 + 2]); }); return { g, d: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(beira), 60, 0.0078, 8) }; };
const GOLA = (() => { let g: ReturnType<typeof aba>[] | null = null; return () => (g ??= [aba(-1), aba(1)]); })();
export const golaPj = (K: Pick<CorPj, "e" | "d">): NonNullable<Pessoa["Gola"]> => ({ p }) => <group position={[0, -0.03 + 0.03 * cl(p.sh), 0.0]} scale={[1.02, 1, 1.02]}>{GOLA().map(({ g, d }, i) => <React.Fragment key={i}><TM geo={g} c={K.e} mat={veste("algodao", K.e, { uv: [0.5, 0.12], sem: 3 + i, lado: THREE.DoubleSide, ...O_PJ })} ol={0.5} pz={-1} /><mesh geometry={d} material={liso(K.d, 1)} castShadow /></React.Fragment>)}<TM geo={GEO.cyl} c="#ffffff" mk="skin" p={[0, -0.02, 0]} s={[0.36, 0.09, 0.34]} noOl /></group>;
const Gola = golaPj(HEROICO);

// ---------------- meia de par trocado: canelada, listrada, o dedão quase furando ----------------
const MEIA = (i: number) => (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : i ? "#fff3e0" : "#6a5bd8"; g.fillRect(-1, -0.5, 2, 1); if (!rel) { if (i) { g.fillStyle = "#e0a52a"; for (let k = 0; k < 9; k++) g.fillRect(-1, -0.46 + k * 0.115, 2, 0.05); } else for (let k = 0; k < 60; k++) { g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -0.95 + (k % 12) * 0.17 + (Math.floor(k / 12) % 2) * 0.08, -0.4 + Math.floor(k / 12) * 0.2, 0.03, 0.03); g.fill(); } mancha(g, 0, 0.4, 0.4, "110,90,90", 0.35); } };
const MEIA_L = (c: string, c2: string) => (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : c; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = rel ? "#a0a0a0" : c2; for (let k = 0; k < 6; k++) g.fillRect(-1, -0.46 + k * 0.17, 2, 0.055); if (!rel) mancha(g, 0, 0.42, 0.4, "110,90,90", 0.3); };
const PE = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; g = new THREE.SphereGeometry(0.5, 40, 30); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), pl = Math.max(-0.3, y); p.setXYZ(i, x * (1 + 0.18 * sm(-0.1, 0.4, z)) + 0.03 * Math.sin(z * 9) * (y > 0 ? 1 : 0), pl + 0.03 * Math.sin(z * 26 + x * 6) * sm(0, 0.3, y) * sm(0.3, -0.1, z), z); } g.computeVertexNormals(); return g; }; })();
/** pé de meia: `par2` = [cor, estampa, boca] de cada pé; sem isso, o par trocado do herói */
export const peDeMeia = (k: string, par2?: [string, string, string][]): NonNullable<Pessoa["Pe"]> => ({ d, i }) => { const e = d.lR / 0.095, boca = (j: number) => par2?.[j][2] ?? (j ? "#e0a52a" : "#4f42b5"), M = veste("malha", "#ffffff", { ...par(`pj-meia${k}${i}`, 2, 1, 300, par2 ? MEIA_L(par2[i][0], par2[i][1]) : MEIA(i)), uv: [0.3, 0.16], m: 0.07, gasto: 0, sem: i }); return <group scale={e}><TM geo={PE()} c="#ffffff" mat={M} p={[0, -0.01, 0.07]} s={[0.2, 0.21, 0.36]} pz={-0.8} /><TM geo={GEO.tor} c={boca(i)} mat={veste("malha", boca(i), { m: 0.06, gasto: 0 })} p={[0, 0.055, 0]} r={[PI / 2, 0, 0]} s={[0.19, 0.19, 0.42]} ol={0.6} /></group>; };
const Pe = peDeMeia("");

export const PIJAMA: Roupa2 = { blusa: corpo, manga, perna, ribs: [0, 0], dobra: [1.15, 1.25, 1.3], g: 0.7, folga: [1.28, 1.26], Sobre, semCordao: true, Gola };
export const HEROI_PIJAMA: Def = { ...HEROI, id: "heroi-pijama", top: VE, topD: VE_E, legs: VE, hood: false, cord: undefined, segredos: false, nos: false, kind: "pj", pessoa: { ...HEROI.pessoa!, Gola, Pe, Peito: undefined, Barra: undefined, roupa2: PIJAMA } };
