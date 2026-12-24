// A DONA DO GATO · 68; ninguém sabe quem ficou parecido com quem. Henriqueta Brieba (o rosto miúdo), Maria Clara Machado (o olho vivo), Elizeth Cardoso (a pose).
// Nenhuma é ela. Misturadas, viram quem finge que não ouviu chamar: as rugas da bochecha saem retas para o lado, como bigode de gato.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.318, y: 0.002, w: 0.098, h: 0.092, ci: 0.03, co: -0.026, pico: 0.26, cheio: 0.86, fundo: 0.6, fcheio: 0.8, irx: 0.06, iry: 0.088, ix: 0, cor: "#4fc860", lc: 0.025, lb: 0.006, rabo: [0.026, -0.026], sombra: ["#74c79b", 0.03], feliz: [0.85, -0.35] },
  sobr: { l: 0.14, g: [0.012, 0.025, 0.008], arco: 0.036, pico: 0.6, y: -0.2, x: 0.016, cai: -0.14, cor: "#b8607c", mov: 0.7, d: { y: -0.208 } },
  boca: { w: 0.78, lw: 0.023, afina: 0.45, arco: 0.03, y: -0.012, canto: [0.024, 0], labio: [0.046, 0.026, 0.0085], dente: { h: 0.8, n: 8 } },
  linhas: [
    ...([[[0.6, 0.132], [0.74, 0.118], [0.9, 0.09]], [[0.58, 0.162], [0.75, 0.16], [0.92, 0.146]], [[0.56, 0.192], [0.72, 0.202], [0.87, 0.206]]] as [number, number][][]).map((p) => ({ par: true, w: 0.0085, p, q: (f: Cara) => 0.8 + 0.3 * f.boch })), // o bigode
    { par: true, w: 0.008, p: [[0.24, 0.13], [0.3, 0.115], [0.4, 0.108]], q: (f) => 0.55 + 0.2 * f.boch }, // embaixo do olho
    { w: 0.008, p: [[-0.13, 0.36], [0, 0.374], [0.13, 0.36]] },
  ],
  rubor: [0.72, 0.17, 0.1, 0.05, 0.3],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: já comeu, está satisfeita, e olha de cima
    c.mc += 0.5 * calma; c.o0 *= 1 - 0.1 * calma; c.o1 *= 1 - 0.14 * calma; c.boch = Math.max(feliz, 0.2 * calma);
    // o sorriso é a piscada demorada de gato: o olho fecha inteiro, sem pressa
    const some = sm(0.62, 0.86, feliz) * (1 - w.su); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.8, some)); c.mw *= 1 + 0.18 * feliz; c.b0 += 0.25 * feliz; c.b1 += 0.25 * feliz; c.mo *= 1 - 0.35 * w.gar;
    // susto: a pupila enche o olho
    vai(c, "shk", 0.0, w.su); vai(c, "o0", 1.34, w.su); vai(c, "o1", 1.34, w.su); vai(c, "mo", 0.3, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.4, w.su); vai(c, "b0", 1.15, w.su); vai(c, "b1", 1.15, w.su); vai(c, "a0", 0.3, w.su); vai(c, "a1", 0.3, w.su);
    // raiva: bufa
    vai(c, "mo", 0.46, w.ra * cala); vai(c, "mr", 0.12, w.ra * cala); vai(c, "te", 0, w.ra * cala); vai(c, "mw", 0.78, w.ra * cala); vai(c, "mc", -0.35, w.ra); vai(c, "ms", 0, w.ra); vai(c, "la", 0.6, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra); vai(c, "a0", -0.75, w.ra); vai(c, "a1", -0.75, w.ra); vai(c, "b0", -0.75, w.ra); vai(c, "b1", -0.75, w.ra); (c as any).bufa = w.ra;
    // mentira: o vaso já estava no chão
    vai(c, "o0", 0.5, w.me); vai(c, "o1", 0.5, w.me); vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.3, w.me); vai(c, "mc", 0.85, w.me); vai(c, "mw", 0.42, w.me); vai(c, "b0", 0.95, w.me); vai(c, "b1", 0.95, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.1, w.me);
    // vergonha: a pontinha da língua ficou para fora
    vai(c, "gx", -0.5, w.ve); vai(c, "gy", -0.9, w.ve); vai(c, "o0", 0.72, w.ve); vai(c, "o1", 0.72, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.45, w.ve); vai(c, "ms", 0, w.ve); vai(c, "mw", 0.46, w.ve); vai(c, "a0", 0.7, w.ve); vai(c, "a1", 0.7, w.ve); vai(c, "b0", 0.4, w.ve); vai(c, "b1", 0.4, w.ve); (c as any).lingua = w.ve;
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO), B = ROSTO.boca;
/** dois caninos quando bufa; a ponta da língua quando tem vergonha */
const boca: Proprio["boca"] = (g, d, f, t, S) => { const bufa = ((f as any).bufa ?? 0) * sm(0.1, 0.3, f.mo), li = ((f as any).lingua ?? 0) * (1 - sm(0.05, 0.1, f.mo)), ab = sm(0.05, 0.14, f.mo); (ab > 0.01 ? proprio({ ...ROSTO, boca: { ...B, arco: mix(B.arco!, 0.008, ab) } }) : base).boca(g, d, f, t, S); if (bufa < 0.1 && li < 0.1) return;
  const M = S(f.mx * 0.5, d.my), w = Math.max(0.05, 0.2 * f.mw * B.w * mix(1, 0.55, f.mr)), h = 0.31 * f.mo * mix(1, 1.12, f.mr), x0 = M.x + f.gx * 0.05 * 0.85, y0 = d.my + B.y! + f.my * 0.08 - f.gy * 0.012 - 0.012 * (f as Cara).boch; g.save(); g.translate(x0, y0 + h * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo)); g.scale(M.c, 1); g.strokeStyle = d.ink; g.lineWidth = 0.0115;
  if (bufa >= 0.1) for (const s of [-1, 1]) { const x = s * w * 0.46, y = -h * (0.5 - 0.42 * f.mc) * 0.86; g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x - 0.021, y); g.quadraticCurveTo(x - 0.008, y + 0.04 * bufa, x + s * 0.002, y + 0.062 * bufa); g.quadraticCurveTo(x + 0.012, y + 0.04 * bufa, x + 0.021, y); g.closePath(); g.fill(); g.stroke(); }
  if (li >= 0.1) { const y = f.mc * 0.022 + B.arco! * 0.75, r = 0.024; g.fillStyle = "#ef7f98"; g.beginPath(); g.moveTo(-r, y); g.bezierCurveTo(-r * 1.1, y + 0.06 * li, r * 1.1, y + 0.06 * li, r, y); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = "#c95574"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(0, y + 0.004); g.lineTo(0, y + 0.024 * li); g.stroke(); }
  g.restore(); };
const casca = cabeca({ l: 1.01, cima: 0.97, baixo: 0.97, z: 0.97, fino: 0.4, de: 0.14, boch: [0.05, -0.2, 0.42], queixo: [0.02, -1.0, 0.2], abre: 0.045 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.045 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={w.ra} n={{ y: -0.102, p: [0.066, 0.05, 0.068], sobe: 0.2, ol: [0.6, 0.85], risco: [0.017, 0.0052] }} />
  <Orelhas lod={lod} o={{ x: 0.52, y: -0.02, s: [0.07, 0.21, 0.14], abano: 0.34 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...base, boca } } });
