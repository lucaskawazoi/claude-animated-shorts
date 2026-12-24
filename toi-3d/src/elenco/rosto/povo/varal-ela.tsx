// A DO VARAL · 33; conversa por cima do varal, gosta do vizinho e não diz. Débora Bloch (a boca), Zélia Duncan (o maxilar), Cláudia Ohana (a sobrancelha).
// Nenhuma é ela. Misturadas, viram quem fala do tempo: a sobrancelha é firme e o olho foge. A covinha é só de um lado, e aparece antes do sorriso.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.334, w: 0.092, h: 0.124, ci: 0.012, co: 0.002, pico: 0.02, cheio: 0.97, fundo: 0.8, fcheio: 0.95, irx: 0.076, iry: 0.108, ix: 0, cor: "#e8a62c", lc: 0.024, lb: 0, rabo: [0.012, -0.006], cil: [[0.86, 0.036, 0.75]], feliz: [0.95, -0.05] },
  sobr: { l: 0.196, g: [0.05, 0.056, 0.02], arco: 0.02, pico: 0.58, y: -0.19, x: -0.008, cai: 0.03, cor: "#4a2410", mov: 0.8, d: { y: -0.198 } },
  boca: { w: 0.94, lw: 0.02, afina: 0.45, arco: 0.009, x: 0.02, y: 0.0, batom: ["#ee8d92", 0.016, 0.028], dente: { h: 1.5, n: 7 } },
  linhas: [{ w: 0.0125, cor: "#4a3a72", p: [[0.42, 0.185], [0.472, 0.212], [0.462, 0.252]], q: (f, w) => 0.75 + 0.25 * w.ri - w.su - w.ra }], // a covinha
  rubor: [0.72, 0.18, 0.115, 0.062, 0.38],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - cl(-2 * c.fe)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - sm(0.2, 0.6, c.mr));
    // parada: o olho já foi ver se ele está na janela, a boca não conta
    const solto = calma * (1 - sm(0.05, 0.3, Math.abs(c.gx))); c.gx += 0.62 * solto; c.mc += 0.3 * calma; c.ms += 0.34 * calma; c.boch = feliz;
    // sorri com o lado da covinha, e olha para a roupa
    const torta = sm(0.35, 0.8, Math.abs(c.ms)); c.ms += 0.3 * feliz * (1 - w.gar) * (1 - torta); c.mw *= 1 + 0.14 * feliz; c.mo = Math.max(c.mo, 0.2 * feliz * (1 - torta)); c.te = Math.max(c.te, 0.8 * feliz * (1 - w.gar) * 0.9); vai(c, "lb", 0.3, feliz * sm(0.1, 0.4, c.o0)); c.a0 += 0.15 * feliz; c.a1 += 0.15 * feliz; if (c.o0 > 0.1) vai(c, "gx", 0.55, feliz * (1 - sm(0.05, 0.3, Math.abs(c.gx))));
    // susto: ele olhou
    vai(c, "shk", 0.26, w.su); vai(c, "gx", 0, w.su); vai(c, "o0", 1.24, w.su); vai(c, "o1", 1.24, w.su); vai(c, "mo", 0.24, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.5, w.su); vai(c, "te", 0, w.su); vai(c, "b0", 0.95, w.su); vai(c, "b1", 0.95, w.su); c.blush = Math.max(c.blush, 0.35 * w.su);
    // raiva: agora o olho não foge
    vai(c, "gx", 0, w.ra); vai(c, "mw", 0.44, w.ra * cala); vai(c, "mc", -0.7, w.ra * cala); vai(c, "ms", 0, w.ra); vai(c, "la", 0.6, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra); vai(c, "a0", -0.7, w.ra); vai(c, "a1", -0.7, w.ra); vai(c, "b0", -0.95, w.ra); vai(c, "b1", -0.95, w.ra); c.beico = 0.5 * w.ra;
    // mentira («nem reparei»): assobia para o outro lado
    vai(c, "gx", -0.85, w.me); vai(c, "gy", 0.75, w.me); vai(c, "o0", 0.98, w.me); vai(c, "o1", 0.98, w.me); vai(c, "mo", 0.13, w.me); vai(c, "mr", 1, w.me); vai(c, "mw", 0.36, w.me); vai(c, "mc", 0, w.me); vai(c, "ms", 0, w.me); c.mx += 0.3 * w.me; vai(c, "b0", 0.85, w.me); vai(c, "b1", 0.85, w.me); vai(c, "a0", 0.4, w.me); vai(c, "a1", 0.4, w.me);
    // vergonha: olha para baixo, sorrindo para o pregador
    vai(c, "gx", 0.75, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.66, w.ve); vai(c, "o1", 0.66, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.95, w.ve); vai(c, "ms", 0.25, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.9, w.ve); vai(c, "a1", 0.9, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
/** boca aberta: o batom afina até o canto, em vez de dar a volta por igual */
const seco = proprio({ ...ROSTO, boca: { ...ROSTO.boca, arco: 0.002, batom: undefined } }), B = ROSTO.boca;
const boca: Proprio["boca"] = (g, d, f0, t, S) => { const f = f0 as Cara; if (f.mo < 0.07 && f.mostra < 0.1) return base.boca(g, d, f, t, S);
  const M = S(f.mx * 0.5 + (B.x ?? 0), d.my), w = Math.max(0.05, 0.2 * f.mw * B.w * mix(1, 0.55, f.mr)) * (1 - 0.3 * f.aperta) + 0.008, h0 = 0.31 * f.mo * mix(1, 1.12, f.mr), h = Math.max(h0, 0.07 * f.mostra), my = d.my + (B.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + h0 * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo), e = sm(0.07, 0.2, Math.max(f.mo, f.mostra)), cE = -f.mc * 0.055 + f.ms * 0.045 - h0 * 0.12 * f.mc, cD = -f.mc * 0.055 - f.ms * 0.06 - h0 * 0.12 * f.mc, yu = -h * (0.5 - 0.42 * f.mc) - 0.019 * e, yd = h * (0.56 + 0.42 * f.mc) + 0.026 * e, k = mix(0.55, 0.95, f.mr);
  g.save(); g.translate(M.x + f.gx * 0.0425, my); g.scale(M.c, 1); g.fillStyle = B.batom![0]; g.beginPath(); g.moveTo(-w, cE); g.bezierCurveTo(-w * k, yu * 1.32, -w * 0.22, yu - 0.008, 0, yu + 0.003); g.bezierCurveTo(w * 0.22, yu - 0.008, w * k, yu * 1.32, w, cD); g.bezierCurveTo(w * (0.96 + 0.2 * f.mr), yd * 1.3, -w * (0.96 + 0.2 * f.mr), yd * 1.3, -w, cE); g.closePath(); g.fill(); g.restore(); seco.boca(g, d, f, t, S); };
const casca = cabeca({ l: 0.97, cima: 1, baixo: 1.03, z: 0.98, fino: 0.1, de: 0.4, quina: 0.5, boch: [0.014, -0.4, 0.45], queixo: [0.014, -0.95, 0.26], abre: 0.055 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.055 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.108, p: [0.07, 0.2, 0.08], osso: [[0.076, 0.006, 0], [0.046, 0.014, 0.014], [0.016, 0.024, 0.038], [-0.008, 0.033, 0.066], [-0.03, 0.035, 0.068], [-0.047, 0.025, 0.036], [-0.046, 0.012, 0]], aresta: 1, ol: [0.55, 0.88], risco: [0.025, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.07, s: [0.072, 0.2, 0.15], abano: 0.36 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...base, boca } } });
