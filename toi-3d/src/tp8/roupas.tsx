// TP8 · guarda-roupa: de noite (você: moletom, calça de pijama e meia; a Lia: pijama de patinho) e de piscina (camisa de lycra, bermuda e pé descalço).
// Só troca as peças de `pessoa`: esqueleto, rosto e cabelo continuam os do elenco.
import { CurativoArte } from "./miudos-arte3";
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../v4/atuar";
import { GEO, TM } from "../v4/malha";
import { PI, rnd } from "../v4/num";
import { tecido } from "../elenco/panos";
import { HEROI, LIA } from "../elenco/gente";
import { arte2 } from "../pecas/arte";
import { PIJAMAS } from "../pecas/roupa/pijamas";
import { peDeMeia } from "../pecas/roupa/pijama";
import { PeNuFora } from "../pecas/fora/pe";
import { bermuda2, praia2 } from "./praia-arte";

type G = CanvasRenderingContext2D;
// no desenho do pano: y = +0,5 é o começo do tubo (quadril, ombro) e −0,5 o fim (pescoço, pulso, tornozelo)
const lona = (g: G) => { g.fillStyle = "#606060"; g.fillRect(-1, -0.5, 2, 1); for (let i = 0; i < 1500; i++) { g.fillStyle = rnd(i) > 0.5 ? "#8a8a8a" : "#484848"; g.fillRect(-1 + 2 * rnd(i * 3 + 1), -0.5 + rnd(i * 7 + 2), 0.022, 0.006); } };
const pato = (g: G, x: number, y: number, s: number, v: number) => { g.save(); g.translate(x, y); g.scale(v * s, s); g.fillStyle = "#ffd23f"; g.beginPath(); g.ellipse(0, 0.012, 0.05, 0.032, 0, 0, PI * 2); g.fill(); g.beginPath(); g.arc(0.032, -0.028, 0.026, 0, PI * 2); g.fill(); g.fillStyle = "#ff8a2a"; g.beginPath(); g.ellipse(0.064, -0.024, 0.014, 0.008, 0, 0, PI * 2); g.fill(); g.fillStyle = "#2a1b3d"; g.beginPath(); g.arc(0.036, -0.034, 0.005, 0, PI * 2); g.fill(); g.restore(); };
const patinhos = (w: number, s: number, dy: number) => (g: G) => { g.fillStyle = "#ffa9cf"; g.fillRect(-w / 2, -0.5, w, 1); g.fillStyle = "rgba(255,255,255,0.22)"; for (let x = -w / 2; x < w / 2; x += 0.1) g.fillRect(x, -0.5, 0.05, 1); let i = 0; for (let y = -0.44; y < 0.5; y += dy) { const o = i++ % 2 ? dy / 2 : 0; for (let x = -w / 2 + o; x < w / 2; x += dy) pato(g, x + 0.02, y, s, i % 2 ? 1 : -1); } };
const listras = (a: string, b: string, n = 12) => (g: G) => { g.fillStyle = a; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = b; for (let i = 0; i < n; i++) g.fillRect(-0.5 + i / n, -0.5, 0.42 / n, 1); g.fillStyle = "rgba(255,255,255,0.75)"; for (let i = 0; i < n; i++) g.fillRect(-0.5 + (i + 0.68) / n, -0.5, 0.06 / n, 1); g.fillStyle = "#ff9f43"; g.fillRect(-0.5, -0.5, 1, 0.09); };
const liso = (c: string, w = 1, faixa?: [string, number, number]) => (g: G) => { g.fillStyle = c; g.fillRect(-w / 2, -0.5, w, 1); if (faixa) { g.fillStyle = faixa[0]; g.fillRect(-w / 2, faixa[1], w, faixa[2]); g.fillStyle = "#ffffff"; g.fillRect(-w / 2, faixa[1] - 0.02, w, 0.02); g.fillRect(-w / 2, faixa[1] + faixa[2], w, 0.02); } };
/** bermuda até o joelho, perna de fora: a barra com duas ondas brancas */
const bermuda = (c: string, pele = "#ffffff") => (g: G) => { g.fillStyle = pele; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = c; g.fillRect(-0.5, -0.16, 1, 0.66); g.strokeStyle = "#ffffff"; g.lineWidth = 0.022; for (const y of [-0.08, -0.03]) { g.beginPath(); for (let x = -0.5; x <= 0.5; x += 0.02) g.lineTo(x, y + 0.014 * Math.sin(x * PI * 12)); g.stroke(); } g.fillStyle = "rgba(20,20,60,0.35)"; g.fillRect(-0.5, -0.182, 1, 0.024); };
const m = (k: string, w: number, cor: (g: G) => void, f = 0.5) => () => tecido(`tp8-${k}`, w, 1, 700, cor, lona, f);

const PeMeia = (c: string, faixa: string): NonNullable<Pessoa["Pe"]> => ({ d }) => { const k = d.lR / 0.092; return <group scale={k}><TM geo={GEO.sph} c={c} p={[0, -0.03, 0.05]} s={[0.17, 0.13, 0.29]} /><TM geo={GEO.sphM} c={faixa} p={[0, -0.034, 0.158]} s={[0.146, 0.108, 0.1]} ol={0.5} /><TM geo={GEO.tor} c={c} p={[0, 0.045, 0]} r={[PI / 2, 0, 0]} s={[0.17, 0.17, 0.34]} ol={0.7} /><TM geo={GEO.tor} c={faixa} p={[0, 0.075, 0]} r={[PI / 2, 0, 0]} s={[0.172, 0.172, 0.14]} noOl /></group>; };
const PeNu: NonNullable<Pessoa["Pe"]> = (p) => (arte2() ? <PeNuFora d={p.d} i={p.i} c={p.d.skin} /> : <PeNuV {...p} />);
const PeNuV: NonNullable<Pessoa["Pe"]> = ({ d }) => { const k = d.lR / 0.092; return <group scale={k}><TM geo={GEO.sph} c={d.skin} mk="skin" p={[0, -0.034, 0.05]} s={[0.16, 0.12, 0.28]} />{[-0.05, -0.018, 0.014, 0.046].map((x, i) => <TM key={i} geo={GEO.sphL} c={d.skin} mk="skin" p={[x, -0.048, 0.175 - 0.012 * Math.abs(i - 1)]} s={[0.04, 0.045, 0.05]} ol={0.5} />)}</group>; };
const gola = (c: string, c2: string): NonNullable<Pessoa["Gola"]> => () => <><TM geo={GEO.tor} c={c2} r={[PI / 2 - 0.12, 0, 0]} s={[0.27, 0.25, 0.5]} /><TM geo={GEO.tor} c={c} p={[0, -0.032, 0.004]} r={[PI / 2 - 0.12, 0, 0]} s={[0.285, 0.265, 0.55]} noOl /></>;

/** arte 2: a meia de tricô do catálogo no lugar da de bolinha */
const meia = (k: string, cs: [string, string, string], Velha: NonNullable<Pessoa["Pe"]>): NonNullable<Pessoa["Pe"]> => { const Nova = peDeMeia(k, [cs, cs]); return (p) => (arte2() ? <Nova {...p} /> : <Velha {...p} />); };
const calcaP = m("calca-pj", 1, listras("#9fd2ff", "#6fb2f0"));
/** arte 2: moletom de sempre com a calça de flanela azul */
const CALCA2 = { ...HEROI.pessoa!.roupa2, dePerna: calcaP, perna: PIJAMAS.azul.perna };
/** você, de noite: o moletom de sempre, calça de pijama listrada (a barra laranja) e meia */
export const EU_CASA: Def = { ...HEROI, id: "heroi-casa", legs: "#9fd2ff", shoe: "#fffaf4", shoeD: "#ff9f43", nos: false, pessoa: { ...HEROI.pessoa!, perna: calcaP, roupa2: CALCA2, Pe: meia("tp8-eu", ["#fffaf4", "#fffaf4", "#ff9f43"], PeMeia("#fffaf4", "#ff9f43")) } };
/** você, na rua às três da manhã: saiu correndo, de tênis e calça de pijama */
export const EU_RUA: Def = { ...HEROI, id: "heroi-rua", legs: "#9fd2ff", pessoa: { ...HEROI.pessoa!, perna: calcaP, roupa2: CALCA2 } };
/** a Lia de pijama rosa de patinho e meia branca (o chinelo é objeto: `NosPes`) */
const PATO_B = m("pj-lia", 2, patinhos(2, 1, 0.24)), PATO_C = m("pj-lia-c", 1, patinhos(1, 1.15, 0.3));
export const LIA_PJ: Def = { ...LIA, id: "lia-pj8", top: "#ffa9cf", topD: "#ff6fae", legs: "#ffa9cf", shoe: "#fffaf4", shoeD: "#ffd23f", pessoa: { ...LIA.pessoa!, blusa: PATO_B, manga: m("pj-lia-m", 1, patinhos(1, 1.15, 0.3)), punho: m("pj-lia-p", 1, liso("#ff6fae")), perna: PATO_C, roupa2: { ...PIJAMAS.pato, deBlusa: PATO_B, dePerna: PATO_C }, Peito: undefined, Gola: gola("#ffa9cf", "#ff6fae"), Pe: meia("tp8-lia", ["#fffaf4", "#fffaf4", "#ffd23f"], PeMeia("#fffaf4", "#ffd23f")) } };

/** roupa de piscina para qualquer pessoa do elenco: camisa de lycra de manga curta, bermuda, pé descalço */
export const praia = (d: Def, o: { cam: string; faixa: string; short: string; k?: string }): Def => { const k = o.k ?? d.id, blusa = m(`lycra-${k}`, 2, liso(o.cam, 2, [o.faixa, -0.08, 0.16])), perna = m(`berm-${k}`, 1, bermuda(o.short, d.skin)); return { ...d, id: `praia-${k}`, manga: 0.42, kind: "sweater", hood: false, cord: undefined, segredos: false, nos: false, paint: undefined, top: o.cam, topD: o.faixa, legs: o.short, shoe: d.skin, shoeD: d.skin, /* na arte 2 o calção é pano de verdade por cima da perna de fora */ get shorts() { return !arte2(); },
  pessoa: { ...d.pessoa!, blusa, manga: m(`lycram-${k}`, 1, liso(o.cam)), punho: m(`lycrap-${k}`, 1, liso(o.faixa)), perna, roupa2: praia2(k, o.cam, o.faixa, o.short, blusa, perna), Barra: undefined, Peito: undefined, Gola: gola(o.cam, o.faixa), Pe: PeNu, folga: undefined } }; };
/** bermuda por baixo de outra roupa (cena 9) */
export const deBermuda = (d: Def, short: string, k: string): Def => { const perna = m(`berm-${k}`, 1, bermuda(short, d.skin)); return { ...d, id: `berm-${k}`, legs: short, get shorts() { return !arte2(); }, pessoa: { ...d.pessoa!, perna, roupa2: bermuda2(short, d.pessoa!.roupa2, perna) } }; };
export const EU_PISCINA = praia(HEROI, { cam: "#1fb59c", faixa: "#ff9f43", short: "#ff6f5e", k: "eu" });
export const LIA_PISCINA = praia(LIA, { cam: "#ff8fc0", faixa: "#ffffff", short: "#8f82e0", k: "lia" });

// ---------------- o curativo na ponta do tênis (a Lia põe na cena 4; dali em diante ele nunca mais sai, e o gigante também tem)
/** faixa curva colada na biqueira: elipsoide do bico (centro 0, −0,036, 0,186) um pouco maior, com espessura */
const faixaG = (() => { const N = 20, M = 6, R = [0.106, 0.061, 0.092], pt = (u: number, v: number, f: number): [number, number, number] => { const a = u * 1.02, b = 0.62 + 0.42 * u * 0.55 + v * (0.3 - 0.07 * Math.max(0, Math.abs(u) - 0.8) * 5), c = Math.cos(b); return [Math.sin(a) * c * R[0] * f, Math.sin(b) * R[1] * f, Math.cos(a) * c * R[2] * f]; }, P: number[] = [], UV: number[] = [], I: number[] = [];
  for (const f of [1.05, 0.99]) for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { P.push(...pt((i / N) * 2 - 1, (j / M) * 2 - 1, f)); UV.push(i / N, j / M); } const W = M + 1, S = (N + 1) * W, q = (a: number, b: number, c: number, d: number) => I.push(a, b, c, a, c, d);
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * W + j; q(a, a + W, a + W + 1, a + 1); q(S + a, S + a + 1, S + a + W + 1, S + a + W); } for (let i = 0; i < N; i++) { const a = i * W, b = a + M; q(S + a, S + a + W, a + W, a); q(b, b + W, S + b + W, S + b); } for (let j = 0; j < M; j++) { const b = N * W + j; q(S + j, j, j + 1, S + j + 1); q(b, S + b, S + b + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals(); return g; })();
/** curativo cor de creme com um coração torto de giz de cera: foi ela que desenhou */
const faixaT = () => tecido("tp8-faixa", 2, 1, 512, (g) => { g.fillStyle = "#ffd79a"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#ffe9c4"; g.fillRect(-0.36, -0.5, 0.72, 1); g.fillStyle = "#c98a4a"; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(s * (0.48 + i * 0.12), -0.32 + j * 0.16, 0.024, 0, PI * 2); g.fill(); } g.strokeStyle = "#ff4f6d"; g.lineCap = "round"; for (let k = 0; k < 3; k++) { g.lineWidth = 0.05; g.beginPath(); for (let a = 0; a <= 1.02; a += 0.03) { const t = a * PI * 2, x = 0.017 * (13 * Math.sin(t) - 0) * Math.abs(Math.sin(t)) ** 1.2 * (1 - 0.18 * k) + 0.02, y = -0.0185 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * (1 - 0.16 * k); g.lineTo(x + 0.008 * Math.sin(a * 40 + k), y); } g.stroke(); } }, lona, 0.4);
/** o curativo no espaço do pé (multiplique por `d.lR / 0,095`) */
export const CurativoTenis: React.FC<{ s?: number }> = ({ s = 1 }) => arte2() ? <CurativoArte /> : <group position={[0, -0.036, 0.186]} scale={s}><TM geo={faixaG} c="#ffffff" mat={faixaT()} ol={0.45} /></group>;
/** o pé que tem o curativo: 0 = o direito dele (−x) */
export const PE_CUR = 0;
/** a mesma pessoa, com o curativo na ponta do tênis direito */
export const comCurativo = (d: Def): Def => { const Pe0 = d.pessoa!.Pe!; return { ...d, get shorts() { return d.shorts; }, id: `${d.id}-cur`, pessoa: { ...d.pessoa!, Pe: (q) => <><Pe0 {...q} />{q.i === PE_CUR ? <group scale={[-q.d.lR / 0.095, q.d.lR / 0.095, q.d.lR / 0.095]}><CurativoTenis /></group> : null}</> } }; };
/** você de dia, da cena 4 em diante; e na rua de madrugada (cenas 1, 11 a 15) */
export const EU_CUR = comCurativo(HEROI), EU_RUA_CUR = comCurativo(EU_RUA);
