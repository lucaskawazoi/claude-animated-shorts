// Cena 6, terça no pátio: quem nasce aqui (o zelador) e as peças (luva, boné, brinco, caderno, sino e corda, cartaz do que sumiu).
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, desenho } from "../v4/malha";
import { Bone } from "../v4/ator";
import type { G } from "../paint";
import { Caixa, Cano, Chapa, Copias, P, Torno, geo } from "../pecas/formas";
import { Caderno } from "../pecas/papel/caderno";
import { TEO, TURMA0 } from "../elenco/gente";
import { corpoTurma } from "../elenco/turma-corpo";
import { gau } from "../elenco/panos";
import { Nariz, Orelhas, cabeca } from "../elenco/rosto/volume";
import { Rosto, cara, pesos, proprio, vai } from "../elenco/rosto/traco";
import { polo } from "../elenco/rosto/povo/velho";

export { TADEU } from "../elenco/rivais";
/** Tadeu parado: reto, braço colado. Some às caras */
export const REGUA = { sh: 0.2, nk: 0.02, m0: [0.06, -0.98, 0.03] as V3, m1: [0.06, -0.98, 0.03] as V3 };

// ================================================================ ZELADOR ================================================================
// Paulinho da Viola (a pálpebra que não tem pressa), Adoniran Barbosa (a sobrancelha que conta a piada antes), Grande Otelo (a boca que, quando abre, ocupa a casa inteira). Nenhum é ele: varre o mesmo pátio há trinta anos e conhece cada um pelo barulho do tênis.
// Duas bocas: `ZELADOR_MURCHO` (sem a dentadura: os lábios foram morar lá dentro, e é doce) e `ZELADOR` (com ela: o maior sorriso da escola).
const baseZ = cabeca({ l: 1.0, cima: 0.98, baixo: 1.0, z: 0.99, fino: 0.1, de: 0.15, quina: 0.3, boch: [0.036, -0.6, 0.32], queixo: [0.014, -1.0, 0.3], papo: 0.014, abre: 0.05 });
const formaZ = polo(baseZ), formaM = polo((x, y, z, p, o) => { baseZ(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), e = Math.asin(cl(y, -1, 1)); o[2] += 0.036 * gau(az, 0.3) * gau(e + 0.94, 0.17) - 0.036 * gau(az, 0.36) * gau(e + 0.6, 0.13) * (1 - cl(2 * p.mo)); } });
const rostoZ = (com: boolean): Rosto => ({
  olho: { th: 0.318, y: 0.004, w: 0.094, h: 0.104, ci: 0, co: 0.012, pico: -0.05, cheio: 0.96, fundo: 0.95, fcheio: 0.95, irx: 0.072, iry: 0.1, ix: 0, cor: "#8a5426", lc: 0.026, lb: 0.006, capuz: 0.14, vinco: [0.015, 0.0085], saco: [0.022, 0.0085, 0.6], feliz: [1.0, 0.35] },
  sobr: { l: 0.2, g: [0.036, 0.05, 0.02], arco: 0.034, pico: 0.4, y: -0.158, x: 0.004, cai: 0.12, cor: "#8d8088", tipo: "fios", mov: 0.8 },
  boca: com ? { w: 1.42, lw: 0.028, afina: 0.35, y: 0.0, canto: [0.034, 0], labio: [0.052, 0.034, 0.008], dente: { h: 1.45, n: 9 } } : { w: 0.8, lw: 0.024, afina: 0.75, arco: -0.004, y: 0.014, canto: [0.034, 0], labio: [0.044, 0.07, 0.01], dente: { h: 0 } },
  linhas: [{ par: true, w: 0.0085, p: [[0.58, -0.01], [0.66, -0.03], [0.74, -0.06]], q: (f) => 0.5 + 0.5 * f.boch }, { par: true, w: 0.0085, p: [[0.59, 0.03], [0.69, 0.026], [0.77, 0.014]], q: (f) => 0.4 + 0.6 * f.boch }, { par: true, w: 0.009, p: [[0.26, 0.185], [0.38, 0.215], [0.43, 0.29], [0.39, 0.36]], q: (f) => 0.55 + 0.45 * f.boch }, { w: 0.008, p: [[-0.3, -0.275], [-0.12, -0.292], [0.06, -0.278], [0.3, -0.29]], q: (f) => 0.35 + 0.65 * cl(Math.max(f.b0, f.b1)) },
    // sem dente, os lábios franzem como boca de saquinho
    ...(com ? [] : ([[0.1, 0.245, 0.12, 0.215], [0.19, 0.26, 0.235, 0.235], [0.1, 0.355, 0.12, 0.385], [0.19, 0.34, 0.235, 0.36]] as const).map(([a, b, c, d]) => ({ par: true, w: 0.0075, p: [[a, b], [c, d]] as [number, number][], q: (f: any) => 0.8 * (1 - cl(2.5 * f.mo)) })))],
  rubor: [0.66, 0.18, 0.1, 0.06, 0.3],
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.ve) * (1 - w.tr); c.b0 += 0.15 * calma; c.b1 += 0.3 * calma; c.mc += 0.22 * calma; c.boch = Math.max(c.boch, 0.25 * calma, w.ri);
    if (com) { vai(c, "te", 1, sm(0.1, 0.35, c.mo)); c.mo = Math.max(c.mo, 0.34 * w.ri); vai(c, "te", 1, w.ri); vai(c, "mw", 1.02, w.ri); }
    else { c.te = 0; c.mw *= 0.86; c.aperta = Math.max(c.aperta, 0.55 * (1 - sm(0.05, 0.25, c.mo))); c.li = 1; } } });
const extrasZ = (forma: Pessoa["forma"], R: Rosto): NonNullable<Pessoa["Extras"]> => { const J = cara(R); void forma; return ({ p, lod, az }) => { const c = J(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.112, p: [0.128, 0.108, 0.135], asa: [0.058, 0.06, -0.012], sobe: 0.02, ol: [0.42, 0.85], risco: [0.042, 0.0064] }} />
  <Orelhas lod={lod} o={{ x: 0.512, y: -0.078, s: [0.092, 0.29, 0.2], abano: 0.6, lobo: 0.11 }} /></>); }; };
const PROF_Z = [0.36, 0.385, 0.41, 0.43, 0.44, 0.44, 0.432, 0.42, 0.4, 0.365, 0.305, 0.215, 0.12], RZ = rostoZ(true), RM = rostoZ(false);
const corpoZ = (R: Rosto, forma: NonNullable<Pessoa["forma"]>, id: string): Def => ({ ...TURMA0[9], id, paint: "liso", skin: "#ffffff", band: undefined, glasses: undefined, hood: false, cord: undefined, k: 0.58, leg: 0.92, foot: 0.12, torso: 0.98, sh: 0.33, hip: 0.14, arm: 0.98, aR: 0.086, lR: 0.1, girth: 0.96, depth: 0.88, neck: 0.04, headK: 0.94, hand: 1.08, prof: PROF_Z, kind: "shirt", top: "#58b27a", topD: "#3b8a5b", legs: "#4a69a8", shoe: "#7a5238", shoeD: "#d9c39a", hair: "bone", hairC: "#b9b0b6", hairD: "#8f858c", capC: "#4a69a8", capD: "#33508a", remendo: false,
  face: { ...TURMA0[9].face, rx: 0.07, ry: 0.1, th: 0.3, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, brow: "#8d8088", proprio: proprio(R) }, pessoa: { ...corpoTurma("zelador"), prof: PROF_Z, forma, Extras: extrasZ(forma, R) } });
/** o prefixo `p5` veste a jardineira azul (`pecas/roupa/oficios.tsx`) */
export const ZELADOR = corpoZ(RZ, formaZ, "p5-zelador"), ZELADOR_MURCHO = corpoZ(RM, formaM, "p5-zeladorsem");

// ================================================================ AS PEÇAS ================================================================
type Lugar = { p?: V3; r?: V3; s?: number };
/** cano reto entre dois pontos que mudam a cada quadro (corda, cabo): a geometria é sempre a mesma */
export const Reta: React.FC<{ a: V3; b: V3; d: number } & Omit<React.ComponentProps<typeof P>, "geo" | "p" | "q" | "s" | "r">> = ({ a, b, d, ...x }) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), L = D.length() || 1e-4; return <P geo={GEO.cyl} p={A.add(B).multiplyScalar(0.5).toArray() as V3} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.divideScalar(L))} s={[d, L, d]} {...x} />; };
/** luva de goleiro do Léo. Zero no punho, dedos para +y, palma para −z (espaço da mão do boneco). ≈ 0,62 de altura */
export const LuvaGoleiro: React.FC<Lugar & { c?: string; q?: THREE.Quaternion }> = ({ p, r, s = 1, c = "#ff7a2e", q }) => <group position={p} rotation={q ? undefined : r} quaternion={q} scale={s}>
  <Caixa s={[0.27, 0.13, 0.17]} p={[0, 0.0, 0]} rd={0.05} m="malha" c="#3a4bb0" /><Caixa s={[0.285, 0.045, 0.185]} p={[0, 0.03, 0]} rd={0.02} m="borracha" c="#ffd23f" />
  <Caixa s={[0.32, 0.27, 0.15]} p={[0, 0.2, 0]} rd={0.07} m="couro" c={c} o={{ gasto: 0.5 }} /><Caixa s={[0.26, 0.2, 0.03]} p={[0, 0.2, -0.068]} rd={0.014} m="borracha" c="#fff3df" /><Caixa s={[0.17, 0.1, 0.03]} p={[0, 0.2, 0.072]} rd={0.014} m="borracha" c="#ffd23f" />
  {([[-0.115, 0.13, 0.13, 0.19], [-0.039, 0.155, 0.045, 0.225], [0.039, 0.155, -0.04, 0.225], [0.115, 0.13, -0.13, 0.185]] as const).map(([x, y, g, h], i) => <group key={i} position={[x, 0.17 + y, 0]} rotation={[0, 0, g]}><P geo={GEO.capo} p={[0, h / 2 - 0.03, 0]} s={[0.082, h / 2, 0.1]} m="couro" c={c} o={{ gasto: 0.5 }} /><Caixa s={[0.05, h * 0.75, 0.02]} p={[0, h / 2 - 0.02, -0.042]} rd={0.009} m="borracha" c="#fff3df" /></group>)}
  <group position={[0.15, 0.13, -0.02]} rotation={[0, 0, -0.95]}><P geo={GEO.capo} p={[0, 0.07, 0]} s={[0.088, 0.1, 0.1]} m="couro" c={c} o={{ gasto: 0.5 }} /></group></group>;
/** o boné do Teo solto. Zero no centro da cabeça de quem veste (raio 0,5) */
export const BoneDoTeo: React.FC<Lugar & { inc?: number }> = ({ p, r, s = 1, inc = 0 }) => <group position={p} rotation={r} scale={s}><P geo={geo("bone6-forro", () => new THREE.SphereGeometry(0.53, 40, 14, 0, PI * 2, 0, PI * 0.42))} m="algodao" c="#7d1a14" o={{ lado: THREE.BackSide }} traco={false} sh={false} /><Bone d={TEO} inc={inc} /></group>;
const estrela = (r: number): [number, number][] => Array.from({ length: 10 }, (_, i): [number, number] => { const a = (i / 10) * PI * 2 + PI / 2, q = i % 2 ? r * 0.5 : r; return [q * Math.cos(a), q * Math.sin(a)]; });
/** o brinco da Duda: estrela amarela pendurada no gancho. Zero no alto do gancho, ≈ 0,1 de altura */
export const Brinco: React.FC<Lugar> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0.002, -0.012, -0.012], [0, 0.004, -0.006], [0, 0.0, 0.004], [0, -0.022, 0.004]]} d={0.005} m="latao" c="#f0c25a" /><P geo={GEO.sphM} p={[0, -0.027, 0.004]} s={0.013} m="plasticoBrilho" c="#4fd0ff" /><Chapa pts={estrela(0.04)} e={0.014} ch={0.005} rd={0.008} p={[0, -0.07, 0.004]} m="plasticoBrilho" c="#ffcf2e" o={{ em: "#ffb800", ei: 0.12 }} /><P geo={GEO.sphM} p={[0, -0.07, 0.013]} s={[0.014, 0.014, 0.006]} m="plasticoBrilho" c="#e8453b" /></group>;

// ---------------- o caderno do Tadeu, na página do culpado ----------------
/** à esquerda, o retrato do culpado (boné, sobrancelha, vassoura) já emoldurado; à direita, a coluna dos erros, vazia. `risca` 0..1 cruza o retrato, `erro` 0..1 faz a primeira marca */
const paginaT = (risca: number, erro: number) => desenho(`patio6-pag${risca.toFixed(1)}|${erro.toFixed(1)}`, 0.316, 0.2265, 2600, (g: G) => { const T = "#3b3752"; g.fillStyle = "#fdf8ea"; g.fillRect(-0.16, -0.115, 0.32, 0.23); g.strokeStyle = "rgba(90,140,200,.38)"; g.lineWidth = 0.0006; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(-0.158, -0.1 + i * 0.012); g.lineTo(0.158, -0.1 + i * 0.012); g.stroke(); }
  g.lineCap = g.lineJoin = "round"; g.strokeStyle = T; g.fillStyle = "#fdf8ea"; const L = (w: number, ...p: [number, number][]) => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, A = (x: number, y: number, r: number, a = 0, b = 7) => { g.beginPath(); g.arc(x, y, r, a, b); };
  g.lineWidth = 0.0022; g.fillRect(-0.142, -0.092, 0.124, 0.184); g.strokeRect(-0.142, -0.092, 0.124, 0.184);
  g.save(); g.translate(-0.088, -0.012); A(0, 0, 0.034); g.lineWidth = 0.0026; g.stroke(); A(-0.0345, 0.004, 0.0085, PI * 0.5, PI * 1.5); g.stroke(); A(0.0345, 0.004, 0.0085, -PI * 0.5, PI * 0.5); g.stroke(); // cabeça e orelhas
  g.fillStyle = "#5b7ab8"; g.beginPath(); g.arc(0, -0.008, 0.035, PI * 1.04, PI * 1.96); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0.004, -0.013, 0.044, 0.0065, 0.04, 0, 7); g.fill(); g.stroke(); // boné
  g.fillStyle = T; for (const k of [-1, 1]) { A(k * 0.0115, 0.0035, 0.0028); g.fill(); L(0.0036, [k * 0.0055, -0.0035], [k * 0.018, -0.0045 + (k < 0 ? -0.0015 : 0.002)]); } A(0.0, 0.0105, 0.0042, 0, PI); g.lineWidth = 0.0022; g.stroke(); L(0.002, [-0.006, 0.0215], [-0.002, 0.0195], [0.002, 0.0215], [0.006, 0.0195]); // boca franzida
  L(0.0026, [-0.022, 0.03], [-0.036, 0.074]); L(0.0026, [0.022, 0.03], [0.034, 0.074]); L(0.0022, [-0.012, 0.034], [-0.014, 0.074]); L(0.0022, [0.012, 0.034], [0.014, 0.074]); L(0.0022, [-0.014, 0.052], [0.014, 0.052]); g.restore();
  L(0.0032, [-0.034, -0.066], [-0.04, 0.048]); for (let i = 0; i < 6; i++) L(0.0016, [-0.04, 0.048], [-0.054 + i * 0.006, 0.078]); // vassoura
  // a coluna vazia, com a sobrancelha que cai desenhada em cima
  g.strokeStyle = T; g.lineWidth = 0.0022; A(0.05, -0.074, 0.015); g.stroke(); L(0.002, [0.0415, -0.0795], [0.047, -0.0795]); L(0.002, [0.0535, -0.0775], [0.059, -0.0765]); L(0.0018, [0.045, -0.0665], [0.055, -0.0665]); g.strokeRect(0.03, -0.05, 0.106, 0.14);
  g.strokeStyle = "#d8442f"; if (risca > 0) { const x0 = -0.136, y0 = 0.082, x1 = -0.024, y1 = -0.084; L(0.0052, [x0, y0], [mix(x0, x1, risca), mix(y0, y1, risca)]); } if (erro > 0) L(0.006, [0.05, -0.034], [0.05 + 0.002 * erro, -0.034 + 0.034 * erro]); });
const arred = (u: number) => Math.round(cl(u) * 10) / 10;
export const CadernoCulpado: React.FC<Lugar & { risca?: number; erro?: number }> = ({ p, r, s = 1, risca = 0, erro = 0 }) => <group position={p} rotation={r} scale={s}><Caderno aberto c="#5d6474" sem={2} map={paginaT(arred(risca), arred(erro))} /></group>;

// ---------------- o sino do recreio ----------------
/** sino de latão num braço de ferro preso no alto do arco. Zero no eixo; `gira` em radianos. A corda é de quem puxa (`Reta`) */
const SINO: [number, number][] = [[0, 0], [0.03, 0], [0.075, -0.012], [0.105, -0.05], [0.118, -0.12], [0.135, -0.19], [0.175, -0.245], [0.185, -0.262], [0.17, -0.262], [0.128, -0.2], [0.105, -0.12], [0.092, -0.06], [0.06, -0.024], [0, -0.018]];
export const SinoRecreio: React.FC<Lugar & { gira?: number }> = ({ p, r, s = 1, gira = 0 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.1, 0.34, 0.05]} p={[0, 0.06, -0.47]} rd={0.012} m="ferro" c="#4a4560" /><Cano pts={[[0, 0.08, -0.46], [0, 0.1, -0.2], [0, 0.07, 0.04], [0, 0.0, 0.05]]} d={0.05} m="ferro" c="#4a4560" /><Cano pts={[[0, -0.09, -0.46], [0, -0.02, -0.28], [0, 0.07, -0.12]]} d={0.034} m="ferro" c="#4a4560" />
  <group rotation={[gira, 0, 0]}><P geo={GEO.torF} p={[0, 0.0, 0]} s={[0.1, 0.1, 0.12]} r={[0, PI / 2, 0]} m="ferro" c="#4a4560" /><Torno pts={SINO} rd={0.01} p={[0, -0.03, 0]} m="latao" c="#f2b73a" o={{ lado: THREE.DoubleSide, gasto: 0.7 }} /><Torno pts={[[0.137, -0.196], [0.148, -0.2], [0.15, -0.212], [0.142, -0.218]]} p={[0, -0.03, 0]} m="latao" c="#d8942a" /><group rotation={[-gira * 1.7, 0, 0]}><Reta a={[0, -0.05, 0]} b={[0, -0.28, 0]} d={0.02} m="ferro" c="#4a4560" /><P geo={GEO.sphM} p={[0, -0.3, 0]} s={0.075} m="ferro" c="#4a4560" /></group></group></group>;
/** ponta da corda: nó e franja. Zero no nó, franja para baixo */
export const PontaCorda: React.FC<Lugar> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><P geo={GEO.sphM} s={[0.09, 0.08, 0.09]} m="corda" c="#e0b878" /><P geo={GEO.sphM} p={[0, -0.03, 0]} s={[0.075, 0.05, 0.075]} m="corda" c="#c99a5c" /><Copias geo={GEO.capo} m="corda" c="#e8c890" ms={Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * PI * 2, q = 0.02 + 0.012 * (i % 2); return [[q * Math.cos(a), -0.09, q * Math.sin(a)], [0.2 * Math.sin(a), 0, -0.2 * Math.cos(a)], [0.014, 0.05 + 0.012 * rnd(i), 0.014]] as [V3, V3, V3]; })} /></group>;

// ---------------- o que sumiu ----------------
/** as silhuetas dos cartazes: contorno tracejado, sem uma letra */
const SUMIU: ((g: G) => void)[] = [
  (g) => { g.moveTo(-0.05, 0.08); g.lineTo(-0.055, -0.01); g.lineTo(-0.075, -0.06); g.quadraticCurveTo(-0.06, -0.085, -0.045, -0.06); g.lineTo(-0.035, -0.03); for (const x of [-0.035, -0.005, 0.025]) { g.lineTo(x, -0.085); g.quadraticCurveTo(x + 0.013, -0.105, x + 0.026, -0.085); g.lineTo(x + 0.027, -0.03); } g.lineTo(0.062, 0.0); g.lineTo(0.05, 0.08); g.closePath(); },
  (g) => { g.moveTo(-0.07, 0.03); g.quadraticCurveTo(-0.07, -0.065, 0.0, -0.065); g.quadraticCurveTo(0.055, -0.065, 0.06, 0.0); g.quadraticCurveTo(0.1, 0.0, 0.1, 0.03); g.closePath(); },
  (g) => { estrela(0.08).forEach(([x, y], i) => (i ? g.lineTo(x, -y) : g.moveTo(x, -y))); g.closePath(); },
  (g) => { g.arc(-0.035, -0.04, 0.034, 0, 7); g.moveTo(-0.01, -0.016); g.lineTo(0.06, 0.055); g.lineTo(0.075, 0.04); g.moveTo(0.035, 0.03); g.lineTo(0.055, 0.012); },
  (g) => { g.ellipse(-0.032, 0.0, 0.028, 0.07, 0.08, 0, 7); g.moveTo(0.062, 0.0); g.ellipse(0.034, 0.0, 0.028, 0.07, -0.08, 0, 7); },
  (g) => { g.moveTo(-0.03, -0.08); g.lineTo(0.03, -0.08); g.lineTo(0.03, 0.01); g.quadraticCurveTo(0.08, 0.02, 0.07, 0.07); g.lineTo(-0.03, 0.07); g.closePath(); }];
const FUNDOS = ["#ffd98a", "#a8dcff", "#ffc4d4", "#c8f0c0", "#ffe9b8", "#d9ccff"];
const cartazT = (i: number) => desenho(`patio6-cartaz${i}`, 0.24, 0.3, 1400, (g: G) => { g.fillStyle = FUNDOS[i % 6]; g.fillRect(-0.13, -0.16, 0.26, 0.32); g.fillStyle = "rgba(255,255,255,.65)"; g.fillRect(-0.105, -0.135, 0.21, 0.27); g.lineCap = g.lineJoin = "round"; g.save(); g.translate(0, 0.005); g.setLineDash([0.013, 0.011]); g.lineWidth = 0.0065; g.strokeStyle = "#5a4a78"; g.beginPath(); SUMIU[i % 6](g); g.stroke(); g.restore(); });
/** cartaz do que sumiu: `i` 0 luva, 1 boné, 2 brinco, 3 chave, 4 chinelo, 5 meia. Virado para +z, com duas fitas */
export const Cartaz: React.FC<Lugar & { i: number }> = ({ p, r, s = 1, i }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.24, 0.3, 0.004]} rd={0.0015} m="papel" c={FUNDOS[i % 6]} /><mesh position={[0, 0, 0.0028]} receiveShadow><planeGeometry args={[0.236, 0.296]} /><meshStandardMaterial map={cartazT(i)} roughness={0.8} /></mesh>{[-1, 1].map((k) => <Caixa key={k} s={[0.07, 0.024, 0.002]} p={[k * 0.095, 0.142, 0.004]} r={[0, 0, k * -0.7]} rd={0.0008} m="vidroFosco" c="#fff3cf" sh={false} />)}</group>;
