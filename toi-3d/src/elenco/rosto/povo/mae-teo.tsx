// A MÃE DO TEO · 40; fala alto ao telefone e o riso se ouve da esquina. Alcione (o riso largo), Elza Soares (a maçã do rosto), Zezé Polessa (o olho que comenta).
// Nenhuma é ela. Misturadas, viram a dona do queixo comprido que o Teo herdou, da sobrancelha de narrador e dos dentes na vergonha. Quando ela cala, aí é sério.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.338, w: 0.09, h: 0.124, ci: 0.012, co: 0.004, pico: 0.08, cheio: 0.97, fundo: 0.8, fcheio: 0.95, irx: 0.078, iry: 0.11, ix: -0.02, cor: "#b05a1e", lc: 0.027, lb: 0, cil: [[0.62, 0.034, 1.1], [0.92, 0.04, 0.65]], feliz: [1.05, 0.05], d: { h: 0.128 } },
  sobr: { l: 0.19, g: [0.026, 0.038, 0.01], arco: 0.062, pico: 0.6, y: -0.196, x: 0.01, cai: -0.02, cor: "#4a2611", d: { y: -0.214 } },
  boca: { w: 1.16, lw: 0.02, afina: 0.4, arco: 0.007, x: 0.02, batom: ["#fb7a35", 0.018, 0.028], dente: { h: 1.7, n: 7 }, gengiva: 0.4 },
  linhas: [
    { par: true, w: 0.0095, p: [[0.36, 0.165], [0.52, 0.2], [0.58, 0.27]], q: (f) => 1.15 * f.boch - 0.15 },
    { par: true, w: 0.0075, p: [[0.64, 0.02], [0.71, 0.01], [0.77, -0.012]], q: (f) => 0.9 * f.boch }, { par: true, w: 0.0075, p: [[0.64, 0.05], [0.72, 0.052], [0.78, 0.044]], q: (f) => 0.9 * f.boch },
    { w: 0.009, p: [[-0.09, 0.4], [0, 0.41], [0.09, 0.4]], q: () => 0.8 },
  ],
  rubor: [0.76, 0.16, 0.12, 0.068, 0.44],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - cl(-2 * c.fe)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - w.te);
    // parada: no meio da frase, esperando a outra desligar
    c.mo = Math.max(c.mo, 0.17 * calma); c.te = Math.max(c.te, 0.66 * calma); c.mc += 0.72 * calma; c.ms += 0.16 * calma; c.b1 += 0.25 * calma; c.boch = Math.max(feliz, 0.3 * calma);
    // o riso: tudo aberto, e a maçã empurra o olho
    c.mo = Math.max(c.mo, 0.6 * feliz + 0.3 * w.gar); c.te = Math.max(c.te, 0.6 * feliz); vai(c, "mc", 1, feliz); vai(c, "mw", 0.95, feliz); c.li = Math.max(c.li, 0.7 * feliz); vai(c, "lb", 0.42, feliz * sm(0.1, 0.4, c.o0)); c.b0 += 0.3 * feliz; c.b1 += 0.45 * feliz;
    // susto: «MENTIRA!»
    vai(c, "shk", 0.32, w.su); vai(c, "o0", 1.24, w.su); vai(c, "o1", 1.24, w.su); vai(c, "mo", 0.9, w.su); vai(c, "mr", 0.9, w.su); vai(c, "mw", 0.86, w.su); vai(c, "te", 0.3, w.su); vai(c, "b0", 0.85, w.su); vai(c, "b1", 1.05, w.su); vai(c, "a0", 0.1, w.su); vai(c, "a1", 0.1, w.su);
    // raiva: ela cala. A boca vai para um lado e o olho não sai de você
    vai(c, "mw", 0.4, w.ra * cala); vai(c, "mc", -0.55, w.ra); vai(c, "ms", 0.55, w.ra * cala); c.mx += 0.2 * w.ra * cala; vai(c, "la", 0.5, w.ra); vai(c, "o0", 0.84, w.ra); vai(c, "o1", 0.92, w.ra); vai(c, "a0", -0.95, w.ra); vai(c, "a1", -0.6, w.ra); vai(c, "b0", -0.95, w.ra); vai(c, "b1", -0.2, w.ra); c.puff = Math.max(c.puff, 0.25 * w.ra * cala);
    // mentira («já estou chegando»): dente demais, olho para o teto
    vai(c, "mo", 0.28, w.me); vai(c, "te", 0.8, w.me); vai(c, "mc", 0.7, w.me); vai(c, "mw", 0.78, w.me); vai(c, "ms", 0, w.me); vai(c, "gx", -0.75, w.me); vai(c, "gy", 0.9, w.me); vai(c, "o0", 1.08, w.me); vai(c, "o1", 1.08, w.me); vai(c, "b0", 0.9, w.me); vai(c, "b1", 0.9, w.me); vai(c, "a0", 0.45, w.me); vai(c, "a1", 0.45, w.me);
    // vergonha: a mesma do filho, dente cerrado e olho para o lado
    c.mostra = w.ve; vai(c, "mv", 0, w.ve); vai(c, "mc", 0.15, w.ve); vai(c, "ms", 0, w.ve); vai(c, "mw", 0.66, w.ve); vai(c, "gx", 0.95, w.ve); vai(c, "gy", 0, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
/** boca aberta: o batom afina até o canto, em vez de dar a volta por igual */
const seco = proprio({ ...ROSTO, boca: { ...ROSTO.boca, arco: 0.002, batom: undefined } }), B = ROSTO.boca;
const boca: Proprio["boca"] = (g, d, f0, t, S) => { const f = f0 as Cara; if (f.mo < 0.07 && f.mostra < 0.1) return base.boca(g, d, f, t, S);
  const M = S(f.mx * 0.5 + (B.x ?? 0), d.my), w = Math.max(0.05, 0.2 * f.mw * B.w * mix(1, 0.55, f.mr)) * (1 - 0.3 * f.aperta) + 0.008, h0 = 0.31 * f.mo * mix(1, 1.12, f.mr), h = Math.max(h0, 0.07 * f.mostra), my = d.my + (B.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + h0 * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo), e = sm(0.07, 0.2, Math.max(f.mo, f.mostra)), cE = -f.mc * 0.055 + f.ms * 0.045 - h0 * 0.12 * f.mc, cD = -f.mc * 0.055 - f.ms * 0.06 - h0 * 0.12 * f.mc, yu = -h * (0.5 - 0.42 * f.mc) - 0.024 * e, yd = h * (0.56 + 0.42 * f.mc) + 0.03 * e, k = mix(0.55, 0.95, f.mr);
  g.save(); g.translate(M.x + f.gx * 0.0425, my); g.scale(M.c, 1); g.fillStyle = B.batom![0]; g.beginPath(); g.moveTo(-w, cE); g.bezierCurveTo(-w * k, yu * 1.32, -w * 0.22, yu - 0.008, 0, yu + 0.003); g.bezierCurveTo(w * 0.22, yu - 0.008, w * k, yu * 1.32, w, cD); g.bezierCurveTo(w * (0.96 + 0.2 * f.mr), yd * 1.3, -w * (0.96 + 0.2 * f.mr), yd * 1.3, -w, cE); g.closePath(); g.fill(); g.restore(); seco.boca(g, d, f, t, S); };
const casca = cabeca({ l: 0.985, cima: 1, baixo: 1.12, z: 0.98, fino: 0.2, de: 0.3, quina: 0.16, maca: [0.026, -0.16], boch: [0.026, -0.36, 0.44], queixo: [0.036, -1.02, 0.34], abre: 0.09 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.09 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.1, p: [0.126, 0.098, 0.104], sobe: 0.2, ol: [0.45, 0.85], risco: [0.04, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.505, y: -0.06, s: [0.078, 0.21, 0.155], abano: 0.36 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...base, boca } } });
