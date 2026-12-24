// A MÃE · vigia o rio de noite e dorme de dia; dois nós em tudo; ninguém sabe. Marta (o maxilar, a sobrancelha reta), Dira Paes (a maçã alta), Cássia Eller (a boca larga, o riso que vai para um lado), Zezé Motta (a bochecha do riso).
// Nenhuma é ela. Misturadas, viram quem está cansada e firme ao mesmo tempo: a pálpebra pesa, o queixo não. Quando sorri dos dois lados igualzinho, está mentindo.
import React from "react";
import * as THREE from "three";
import { G, ell, rrect } from "../../paint";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, sm } from "../../v4/num";
import { GEO, TM, desenho, toonM } from "../../v4/malha";
import { C_ORELHA, ContornoOrelha, DOBRA_ORELHA, gau } from "../panos";
import { Forma, Nariz, cabeca } from "./volume";
import { Cara, LILAS, Rosto, cara, pesos, proprio, vai } from "./traco";

const PI = Math.PI, casca = cabeca({ l: 0.975, cima: 1, baixo: 1.09, z: 0.985, fino: 0.25, de: 0, quina: 1, maca: [0.022, -0.12], cova: [0.016, -0.46], queixo: [0.03, -0.84, 0.36], abre: 0.09 });
/** o maxilar: reto da maçã até a quina, e a quina aparece */
const forma: Forma = (x, y, z, p, o) => { casca(x, y, z, p, o); const el = Math.asin(cl(y, -1, 1)); o[0] *= 1 - 0.022 * gau(el + 0.52, 0.17) + 0.032 * gau(el + 0.93, 0.13); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, p, u); o[1] = mix(o[1], u[1] + cl(p.mo) * 0.09 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } /* embaixo do queixo todas as voltas chegam na mesma altura: sem furo no polo */ };
/** a cara dela tem um número a mais: morder o lábio */
type CaraMae = Cara & { morde?: number };
export const ROSTO: Rosto = {
  olho: { th: 0.318, y: 0.002, w: 0.096, h: 0.104, ci: 0.02, co: -0.006, pico: 0.08, cheio: 0.74, fundo: 0.5, fcheio: 0.6, irx: 0.068, iry: 0.094, ix: 0, cor: "#5f78b0", lc: 0.03, lb: 0.006, rabo: [0.022, -0.012], capuz: 0.14, vinco: [0.016, 0.009], cil: [[0.9, 0.05, 0.5]], saco: [0.028, 0.0085, 0.55], feliz: [0.6, 0.12], d: { capuz: 0.2 } },
  sobr: { l: 0.172, g: [0.044, 0.047, 0.018], arco: 0.01, pico: 0.68, y: -0.144, x: 0.004, cai: -0.05, cor: "#2b2764", mov: 0.95, d: { y: -0.149, cai: -0.08 } },
  boca: { w: 1.12, lw: 0.027, afina: 0.4, arco: 0.002, labio: [0.044, 0.05, 0.0095], dente: { h: 0.95, n: 8 } },
  linhas: [
    { w: 0.009, p: [[0.4, 0.15], [0.46, 0.205], [0.45, 0.265]], q: (f, w) => 0.25 + w.ri }, // a prega do riso, do lado que sobe
    { par: true, w: 0.0085, p: [[0.86, 0.2], [0.8, 0.27], [0.7, 0.315]], q: (f, w) => 1.1 * w.ra + 0.7 * w.su }, // o maxilar que aperta
  ],
  rubor: [0.66, 0.17, 0.11, 0.055, 0.22],
  jeito: (c0, w) => { const c = c0 as CaraMae, feliz = w.ri * (1 - w.ve), viu = Math.max(w.su, w.me, sm(1.04, 1.12, Math.min(c.o0, c.o1))), pesa = (o: number) => (o < 0.1 ? o : o * mix(1, 0.84, sm(0.4, 0.95, o) * (1 - viu)));
    c.o0 = pesa(c.o0); c.o1 = pesa(c.o1); const calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: um canto já subiu um pouco, o outro ainda está de plantão
    c.ms += 0.34 * calma; c.mc += 0.22 * calma; c.b1 += 0.08 * calma;
    // sorri soprando pelo nariz: só um lado sobe e o olho quase fecha
    c.boch = feliz; c.ms = mix(c.ms, 0.85, feliz * (1 - 0.6 * w.gar)); c.mc *= 1 - 0.16 * feliz; c.mx += 0.14 * feliz * (1 - 0.6 * w.gar); c.mw *= 1 + 0.12 * feliz; vai(c, "lb", 0.78, feliz * sm(0.1, 0.4, c.o0)); c.o0 *= 1 - 0.3 * feliz; c.o1 *= 1 - 0.38 * feliz; c.a0 += 0.3 * feliz; c.a1 += 0.2 * feliz; c.b0 += 0.12 * feliz; c.b1 += 0.2 * feliz; c.mo *= 1 - 0.2 * w.gar;
    // susto: a boca não abre. O olho abre tudo e o maxilar trava
    vai(c, "shk", 0.48, w.su); vai(c, "o0", 1.36, w.su); vai(c, "o1", 1.36, w.su); vai(c, "mo", 0, w.su); vai(c, "mr", 0, w.su); vai(c, "mw", 0.5, w.su); vai(c, "mc", -0.12, w.su); vai(c, "es", 1.09, w.su); vai(c, "b0", 0.95, w.su); vai(c, "b1", 0.95, w.su); vai(c, "a0", 0.12, w.su); vai(c, "a1", 0.12, w.su); 
    // raiva calma: a sobrancelha desce inteira, a boca vira uma régua
    vai(c, "mo", 0, w.ra); vai(c, "te", 0, w.ra); vai(c, "mw", 0.74, w.ra); vai(c, "mc", -0.16, w.ra); vai(c, "ms", 0, w.ra); vai(c, "b0", -0.72, w.ra); vai(c, "b1", -0.72, w.ra); vai(c, "a0", -0.42, w.ra); vai(c, "a1", -0.42, w.ra); vai(c, "la", 0.5, w.ra); vai(c, "o0", 0.74, w.ra); vai(c, "o1", 0.74, w.ra); c.aperta = Math.max(c.aperta, 0.17 * w.ra); c.vein *= 1 - 0.7 * w.ra;
    // mentira («é parafuso, meu filho»): o sorriso sai certinho dos dois lados, e o olho vai embora
    vai(c, "mc", 1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.7, w.me); vai(c, "o0", 1.08, w.me); vai(c, "o1", 1.08, w.me); vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.2, w.me); vai(c, "b0", 0.6, w.me); vai(c, "b1", 0.6, w.me); vai(c, "a0", 0.25, w.me); vai(c, "a1", 0.25, w.me);
    // vergonha: olha para baixo e morde o lábio de um lado
    vai(c, "gx", -0.75, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.6, w.ve); vai(c, "o1", 0.6, w.ve); vai(c, "la", -0.8, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.1, w.ve); vai(c, "ms", 0.45, w.ve); vai(c, "mw", 0.6, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); c.morde = w.ve; c.blush *= 1 - 0.3 * w.ve; },
};
const base = proprio(ROSTO);
/** dois dentes prendendo o lábio de baixo, só de um lado */
const boca: Proprio["boca"] = (g, d, f, t, S) => { base.boca(g, d, f, t, S); const k = (f as CaraMae).morde ?? 0; if (k < 0.15 || f.mo > 0.07) return; const w = Math.max(0.05, 0.2 * f.mw * ROSTO.boca.w), M = S(f.mx * 0.5, d.my), y0 = d.my + f.my * 0.08 - f.gy * 0.012, y = (x: number) => y0 - (f.mc * 0.055 + f.ms * 0.06) * (x / w) ** 1.7 + f.mc * 0.022 * (1 - (x / w) ** 2);
  g.save(); g.translate(M.x + f.gx * 0.0425, 0); g.scale(M.c, 1); g.fillStyle = "#fff"; g.strokeStyle = d.ink; g.lineWidth = 0.0105; for (const i of [0, 1]) { const x = w * 0.16 + i * 0.031, h = 0.027 * cl(k * 1.4); g.beginPath(); g.moveTo(x, y(x)); g.lineTo(x + 0.002, y(x) + h * 0.8); g.quadraticCurveTo(x + 0.0155, y(x) + h * 1.3, x + 0.029, y(x + 0.031) + h * 0.8); g.lineTo(x + 0.031, y(x + 0.031)); g.closePath(); g.fill(); g.stroke(); }
  g.strokeStyle = d.ink; g.lineWidth = 0.014; g.beginPath(); g.moveTo(w * 0.02, y(w * 0.02) + 0.03 * k); g.quadraticCurveTo(w * 0.16 + 0.031, y(w * 0.4) + 0.066 * k, w * 0.16 + 0.085, y(w * 0.6) + 0.026 * k); g.stroke(); g.restore(); };

// ---------------- o que ela já trazia: a marca do capacete, a graxa na orelha, os dois brincos ----------------
const MW = 1.12, marcaG = new THREE.SphereGeometry(0.503, 60, 12, PI / 2 - MW, 2 * MW, PI / 2 - 0.66, 0.34);
const marcaT = desenho("mae-marca", 2.24, 0.34, 420, (g: G) => { const h = g.createLinearGradient(-1.12, 0, 1.12, 0); for (const [u, o] of [[0, 0], [0.16, 0.75], [0.5, 1], [0.84, 0.75], [1, 0]]) h.addColorStop(u, `rgba(240,150,176,${o})`);
  g.globalAlpha = 0.26; g.fillStyle = h; g.fillRect(-1.5, -0.028, 3, 0.056); g.globalAlpha = 0.62; g.strokeStyle = h; g.lineWidth = 0.008; for (const y of [-0.03, 0.03]) { g.beginPath(); g.moveTo(-1.5, y); g.lineTo(1.5, y); g.stroke(); } g.globalAlpha = 0.34; g.lineWidth = 0.006; for (let x = -1.4; x < 1.4; x += 0.045) { if (Math.abs(x) < 0.16) continue; g.beginPath(); g.moveTo(x, -0.02); g.lineTo(x + 0.006, 0.02); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = "rgba(246,176,196,0.42)"; g.beginPath(); rrect(g, -0.15, -0.066, 0.3, 0.132, 0.05); g.fill(); g.strokeStyle = "rgba(232,132,164,0.6)"; g.lineWidth = 0.008; g.stroke(); g.strokeStyle = "rgba(232,132,164,0.4)"; g.beginPath(); g.moveTo(-0.1, 0.034); g.quadraticCurveTo(0, 0.046, 0.1, 0.034); g.stroke(); });
const borraoG = new THREE.SphereGeometry(0.5085, 16, 12, PI / 2 + 0.98, 0.42, PI / 2, 0.34), porcaG = new THREE.TorusGeometry(0.04, 0.0185, 12, 6);
const borraoT = desenho("mae-borrao", 1, 1.2, 260, (g: G) => { g.lineCap = "round"; for (const [w, c] of [[0.17, "#b9b2d0"], [0.075, "#8d86a8"]] as const) { g.strokeStyle = c; for (const [x, y, L, q, k] of [[-0.2, -0.28, 0.38, 0.1, 0.8], [0.0, -0.4, 0.66, 0.07, 1], [0.2, -0.22, 0.34, -0.03, 0.75]]) { g.lineWidth = w * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + q, y + L * 0.5, x + q * 0.4, y + L * (w > 0.1 ? 1 : 0.6)); g.stroke(); } } g.fillStyle = "#b9b2d0"; for (const [x, y, a] of [[-0.3, 0.32, 0.035], [0.16, 0.42, 0.045]]) { g.beginPath(); ell(g, x, y, a, a * 1.3); g.fill(); } });
/** sem escrever profundidade: a sobrancelha que sobe passa por cima da marca */
const semFundo = (t: THREE.Texture) => { let m: THREE.MeshToonMaterial | null = null; return () => { if (!m) { m = toonM("#ffffff", "skin", t, { op: 0.999 }).clone(); m.depthWrite = false; } return m; }; }, marcaM = semFundo(marcaT), borraoM = semFundo(borraoT);

const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, sx, sz, az }) => { const c = jeito(p), w = pesos(p); return (<><mesh geometry={marcaG} scale={[0.984, 1, 0.99]} material={marcaM()} renderOrder={4} />{lod < 2 ? <mesh geometry={borraoG} material={borraoM()} renderOrder={4} /> : null}
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.9 * w.ra + 0.5 * w.su} z={0.482} n={{ y: -0.098, p: [0.09, 0.36, 0.096], osso: [[0.165, 0.012, 0], [0.12, 0.02, 0.024], [0.07, 0.026, 0.05], [0.02, 0.034, 0.07], [-0.014, 0.043, 0.086], [-0.042, 0.039, 0.081], [-0.055, 0.023, 0.044], [-0.046, 0.012, 0]], aresta: 0.78, asa: [0.041, 0.037, -0.022], ol: [0.28, 0.85], risco: [0.036, 0.0064] }} />
  {[-1, 1].map((s) => <group key={s} position={[s * 0.498, -0.05, -0.02]} rotation={[0.08, -s * 0.36, -s * 0.12]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.075, 0.205, 0.15]} ol={0.85} />{lod < 2 ? <><ContornoOrelha s={[0.075, 0.205, 0.15]} />
    <mesh geometry={DOBRA_ORELHA} material={toonM(s > 0 ? "#6a5f92" : LILAS)} position={[s * 0.036, 0.012, 0.004]} rotation={C_ORELHA} scale={[0.078, 0.118, 0.13]} />
    {s > 0 ? <mesh material={borraoM()} position={[0.0392, 0.012, 0.002]} rotation={[0, PI / 2, 0.3]} renderOrder={4}><planeGeometry args={[0.13, 0.17]} /></mesh> : null}
    {s < 0 ? <TM geo={GEO.sphL} c="#ffd23f" p={[-0.022, -0.118, 0.012]} s={0.066} ol={0.7} /> : <group position={[0.024, -0.135 + 0.004 * Math.abs(sx), 0.012]} rotation={[sz * 0.4, 1.0, sx * 0.6 + 0.2]}><TM geo={porcaG} c="#ffd23f" ol={0.6} /></group>}</> : null}</group>)}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...base, boca } } });
