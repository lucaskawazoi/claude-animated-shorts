// A LIA · tem certeza. O olho é o de sempre; o que é só dela mora na boca. Elis Regina (o sorriso que usa o rosto inteiro, com gengiva), Dercy Gonçalves (o queixo para cima de quem já decidiu), Regina Casé (a boca que não cabe). Nenhuma é ela: é uma menina de 8 anos com dois dentões e razão.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { ell } from "../../paint";
import type { Proprio } from "../../v4/rosto";
import { GEO, TM, toonM } from "../../v4/malha";
import { gau } from "../panos";
import { CORPO } from "../lia-corpo";
import { Forma, Nariz, peleDe } from "./volume";
import { Cara, arregala, Rosto, cara, pesos, proprio, vai } from "./traco";

const antes = CORPO.forma as Forma;
export const ROSTO: Rosto = {
  // olho enorme com a pálpebra reta de quem já resolveu (régua do herói, 24/12): age antes de pensar, e acerta
  olho: { th: 0.345, y: 0.004, w: 0.1, h: 0.05, ci: -0.062, co: -0.07, pico: 0, cheio: 0.9, fundo: 3.75, fcheio: 0.98, irx: 0.092, iry: 0.134, iy: 0.012, cor: "#8a4a22", lc: 0.026, lb: 0.006, reta: 1, limpo: true, feliz: [2.4, 0.15] },
  sobr: { l: 0.16, g: [0.044, 0.056, 0.018], arco: 0.024, pico: 0.45, y: -0.19, x: 0.014, mov: 0.7, cor: "#5c2a10", e: { y: -0.184 }, d: { y: -0.196, arco: 0.03 } },
  boca: { w: 1.12, lw: 0.03, afina: 0.3, x: 0.02, canto: [0.034, 0], labio: [0.05, 0.03, 0.009], dente: { h: 0.9, vao: 0.016, coelho: 0.2 }, gengiva: 0.7 },
  jeito: (c, w) => { const cru = c.mc, mo0 = c.mo, medo = w.su * sm(-0.25, -0.5, cru), su = w.su - medo, grande = su * sm(0.4, 0.9, c.shk), bravo = w.ra * (1 - sm(0, 0.22, cru)), beico = bravo * (1 - sm(0.05, 0.25, mo0)); // pânico não é susto; determinado não é bravo; quem fala com raiva mexe a boca
    const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - w.te) * sm(0.2, 0.5, Math.max(c.o0, c.o1)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - sm(0.15, 0.5, c.mv));
    // parada: já decidiu. Boca firme, cantos para cima
    c.mc += 0.46 * calma; c.ms += 0.18 * calma; c.a0 -= 0.24 * calma; c.a1 -= 0.14 * calma; c.b0 -= 0.12 * calma; c.b1 += 0.1 * calma; c.gy += 0.12 * calma; c.la += 0.02 * calma;
    // sorriso com o rosto inteiro: a bochecha fecha o olho e a boca abre com dente, vão e gengiva
    const tudo = sm(0.62, 0.86, w.ri) * (1 - sm(1.08, 1.2, c.o0)); vai(c, "o0", 0, tudo); vai(c, "o1", 0, tudo); vai(c, "fe", 1, sm(0.3, 0.8, tudo)); c.mo += 0.5 * tudo * Math.max(0, 1 - c.mo) ** 1.5; c.te = Math.max(c.te, 0.6 * tudo); c.mw *= 1 + 0.3 * tudo * (1 - 1.1 * w.gar); c.my += 0.2 * w.gar; c.b0 += 0.2 * tudo; c.b1 += 0.2 * tudo;
    // susto: a boca maior do mundo, e adorando
    vai(c, "shk", 0.3 + 0.12 * medo, w.su); vai(c, "o0", 1.22, w.su); vai(c, "o1", 1.22, w.su); vai(c, "mo", 0.82, grande); vai(c, "mr", 0.35, su); vai(c, "mc", 0.7, su); vai(c, "mw", 0.86, su); vai(c, "te", 0.35, su); vai(c, "my", 0.42, grande); vai(c, "b0", 0.6, w.su); vai(c, "b1", 0.6, w.su); vai(c, "a0", 0.1, su); vai(c, "a1", 0.1, su);
    // raiva: beiço para fora e bochecha cheia
    c.beico = beico; vai(c, "mc", -0.8, beico); vai(c, "mw", 0.46, beico); vai(c, "o0", 0.86, bravo); vai(c, "o1", 0.86, bravo); vai(c, "la", 0.75, bravo); c.puff = Math.max(c.puff, 0.8 * beico);
    // mentira, muito mal: não pisca, não desvia, aperta a boca e levanta o queixo
    vai(c, "o0", 1.2, w.me); vai(c, "o1", 1.2, w.me); vai(c, "gx", 0, w.me); vai(c, "gy", -0.35, w.me); vai(c, "b0", 0.4, w.me); vai(c, "b1", 0.5, w.me); c.puff = Math.max(c.puff, 0.55 * w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.1, w.me); vai(c, "mc", 0.1, w.me); vai(c, "mw", 0.3, w.me); vai(c, "mv", 0.3, w.me); vai(c, "my", -0.12, w.me);
    // vergonha: bochecha acesa, olho no chão, sorriso preso
    vai(c, "gx", -0.3, w.ve); vai(c, "gy", -1, w.ve); vai(c, "o0", 0.7, w.ve); vai(c, "o1", 0.7, w.ve); vai(c, "la", -0.4, w.ve); vai(c, "a0", 0.75, w.ve); vai(c, "a1", 0.75, w.ve); vai(c, "b0", 0.05, w.ve); vai(c, "b1", 0.05, w.ve); vai(c, "mv", 0.34, w.ve); vai(c, "mc", 0.5, w.ve); vai(c, "mw", 0.38, w.ve);
    // dente cerrado (pânico, dor, fúria): a boca não vira grade
    const cerra = sm(0.72, 0.9, c.te) * sm(0.2, 0.4, c.mo) * sm(0.1, -0.2, c.mc); vai(c, "mc", -0.16, cerra); c.mo *= 1 - 0.3 * cerra; c.mw *= 1 - 0.1 * cerra; },
};
const jeito = cara(ROSTO), B = ROSTO.boca, O = ROSTO.olho;
/** o que muda de número com a cara: o branco do olho aparece quando ela olha para um lado, a pálpebra só ganha traço quando desce, a covinha só vem com o riso, o beiço sai na raiva */
const agora = (f: Cara): Rosto => arregala(agora0(f))(f), agora0 = (f: Cara): Rosto => { const cov = 0.034 * sm(0.15, 0.4, f.mc) * (1 - sm(0.05, 0.25, f.mv)), olha = sm(0.3, 0.9, Math.hypot(f.gx, f.gy)); return { ...ROSTO, olho: { ...O, irx: O.irx * (1 - 0.22 * olha), iry: O.iry * (1 - 0.14 * olha), lc: O.lc }, boca: { ...B, canto: cov > 0.004 ? [cov, 0] : undefined, labio: [mix(0.05, 0.082, f.beico), mix(0.03, 0.036, f.beico), 0.009], dente: { ...B.dente, coelho: 0.2 * (1 - 0.65 * sm(0.55, 0.85, f.mo)) } } }; };
const desenho: Proprio = { cores: [ROSTO.olho.cor, ROSTO.sobr.cor], jeito, boca: (g, d, f, t, S) => proprio(agora(f as Cara)).boca(g, d, f, t, S), olhos: (g, d, f, t, S) => { const boch = (f as Cara).boch, R = agora(f as Cara), o = R.olho;
  g.save(); g.globalCompositeOperation = "destination-over"; // rosado macio, por trás do curativo
  for (const s of [-1, 1]) { const y = 0.212 - 0.03 * boch, q = S(s * 0.6, y), k = 0.5 * (1 + 0.35 * boch + 0.7 * f.blush) * (1 - 0.6 * f.gloom); g.save(); g.translate(q.x + f.gx * 0.02, y); g.scale(q.c * 0.13 * (1 + 0.12 * boch), 0.078); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, `rgba(255,118,142,${k})`); r.addColorStop(0.45, `rgba(255,128,150,${k * 0.72})`); r.addColorStop(1, "rgba(255,140,160,0)"); g.fillStyle = r; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill(); g.restore(); }
  g.restore(); proprio(R).olhos(g, d, f, t, S);
  // o brilho grande por cima da sombra da pálpebra: olho aberto de criança brilha inteiro
  if (f.shk < 0.4) for (const s of [-1, 1]) { const a = s < 0 ? f.o0 : f.o1, k = sm(0.86, 0.98, a) * (1 - sm(0.1, 0.3, Math.abs(f.la))), w = o.w * f.es, E = S(s * o.th, d.ey - f.gy * 0.03); if (k < 0.02) continue; const h = o.h * f.es * (1 + 0.75 * Math.max(0, a - 1)), rx = o.irx * f.es * mix(1, 0.34, f.shk), ry = o.iry * f.es * mix(1, 0.4, f.shk); g.save(); g.globalAlpha = k; g.translate(E.x + f.gx * 0.05 - s * f.cv * 0.052, d.ey - f.gy * 0.03); g.scale(Math.max(0.25, E.c * (1 - 0.14 * f.gx * s)), 1); g.fillStyle = "#ffffff"; g.beginPath(); ell(g, f.gx * Math.max(0.012, w - rx * 0.72) * 0.95 - rx * 0.3, -f.gy * h * 0.42 - ry * 0.36, rx * 0.4, ry * 0.28, -0.35); g.fill(); g.restore(); } } };
let ult: Pose | undefined, sai: Pose; const de = (p: Pose) => { if (p !== ult) { ult = p; sai = { ...p, ...jeito(p) } as Pose; } return sai; };
/** a cabeça de sempre; embaixo do olho, a maçã sobe mais quando ela ri e o queixo vem um dedo para a frente */
const forma: Forma = (x, y, z, p0, o) => { const p = de(p0); antes(x, y, z, p, o); const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl((p as unknown as Cara).boch), m = 0.02 * (0.4 + ri) * (gau(az - 0.86, 0.32) + gau(az + 0.86, 0.32)) * gau(el + 0.3 - 0.1 * ri, 0.2), q = 0.016 * gau(az, 0.26) * gau(el + 0.86, 0.17); o[0] *= 1 + 2 * m - 0.03 * sm(0.45, 0.95, t); o[2] *= 1 + 1.2 * m + 2 * q; };
const naPele = peleDe(antes), ORELHA = [-1, 1].map((s) => naPele(s * 1.5, -0.16, -0.012, { mc: 0, mo: 0 } as Pose));
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} z={0.43} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.138, p: [0.1, 0.08, 0.128], sobe: 0.3, ol: [0, 0.85], risco: [0.031, 0.0055], torto: 0.004 }} />
  {[-1, 1].map((s, i) => <group key={s} position={ORELHA[i]} rotation={[0.06, s * 0.42, s * -0.16]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[s * 0.035, 0, 0]} s={[0.17, 0.2, 0.085]} ol={0.85} />{lod < 2 ? <mesh geometry={GEO.sphL} material={toonM("#ffc4d4", "skin")} position={[s * 0.05, 0.004, 0.03]} rotation={[0, 0, s * 0.1]} scale={[0.09, 0.125, 0.036]} /> : null}</group>)}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: desenho } });
