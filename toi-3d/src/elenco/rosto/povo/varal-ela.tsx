// A DO VARAL · 33; conversa por cima do varal, gosta do vizinho e não diz. Débora Bloch (a boca), Zélia Duncan (o maxilar), Cláudia Ohana (a sobrancelha).
// Nenhuma é ela. Misturadas, viram quem fala do tempo: a sobrancelha é firme e o olho foge. A covinha é só de um lado, e aparece antes do sorriso.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.33, w: 0.092, h: 0.116, ci: 0.012, co: 0.002, pico: 0.02, cheio: 0.96, fundo: 0.76, fcheio: 0.9, irx: 0.068, iry: 0.098, ix: 0, cor: "#e8a62c", lc: 0.024, lb: 0, rabo: [0.012, -0.006], cil: [[0.86, 0.036, 0.75]], feliz: [0.95, -0.05] },
  sobr: { l: 0.19, g: [0.046, 0.054, 0.018], arco: 0.022, pico: 0.55, y: -0.178, x: -0.008, cai: 0.03, cor: "#3b1d0d", tipo: "fios", mov: 0.8, d: { y: -0.186 } },
  boca: { w: 0.94, lw: 0.02, afina: 0.45, arco: 0.015, x: 0.02, y: 0.0, batom: ["#ee8d92", 0.014, 0.026], dente: { h: 1.5, n: 7 } },
  linhas: [{ w: 0.0125, cor: "#7d68a8", p: [[0.52, 0.205], [0.575, 0.235], [0.555, 0.28]], q: (f, w) => 0.75 + 0.25 * w.ri - w.su - w.ra }], // a covinha
  rubor: [0.72, 0.18, 0.115, 0.062, 0.38],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: o olho já foi ver se ele está na janela, a boca não conta
    const solto = calma * (1 - sm(0.05, 0.3, Math.abs(c.gx))); c.gx += 0.62 * solto; c.mc += 0.3 * calma; c.ms += 0.34 * calma; c.boch = feliz;
    // sorri com o lado da covinha, e olha para a roupa
    c.ms += 0.3 * feliz * (1 - w.gar); c.mw *= 1 + 0.14 * feliz; c.mo = Math.max(c.mo, 0.2 * feliz); c.te = Math.max(c.te, 0.8 * feliz * (1 - w.gar) * 0.9); vai(c, "lb", 0.3, feliz * sm(0.1, 0.4, c.o0)); c.a0 += 0.15 * feliz; c.a1 += 0.15 * feliz; if (c.o0 > 0.1) vai(c, "gx", 0.55, feliz * (1 - sm(0.05, 0.3, Math.abs(c.gx))));
    // susto: ele olhou
    vai(c, "shk", 0.26, w.su); vai(c, "gx", 0, w.su); vai(c, "o0", 1.24, w.su); vai(c, "o1", 1.24, w.su); vai(c, "mo", 0.24, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.5, w.su); vai(c, "b0", 0.95, w.su); vai(c, "b1", 0.95, w.su); c.blush = Math.max(c.blush, 0.35 * w.su);
    // raiva: agora o olho não foge
    vai(c, "gx", 0, w.ra); vai(c, "mw", 0.44, w.ra * cala); vai(c, "mc", -0.7, w.ra * cala); vai(c, "ms", 0, w.ra); vai(c, "la", 0.6, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra); vai(c, "a0", -0.7, w.ra); vai(c, "a1", -0.7, w.ra); vai(c, "b0", -0.95, w.ra); vai(c, "b1", -0.95, w.ra); c.beico = 0.5 * w.ra;
    // mentira («nem reparei»): assobia para o outro lado
    vai(c, "gx", -0.85, w.me); vai(c, "gy", 0.75, w.me); vai(c, "o0", 0.98, w.me); vai(c, "o1", 0.98, w.me); vai(c, "mo", 0.13, w.me); vai(c, "mr", 1, w.me); vai(c, "mw", 0.36, w.me); vai(c, "mc", 0, w.me); vai(c, "ms", 0, w.me); c.mx += 0.3 * w.me; vai(c, "b0", 0.85, w.me); vai(c, "b1", 0.85, w.me); vai(c, "a0", 0.4, w.me); vai(c, "a1", 0.4, w.me);
    // vergonha: olha para baixo, sorrindo para o pregador
    vai(c, "gx", 0.75, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.66, w.ve); vai(c, "o1", 0.66, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.95, w.ve); vai(c, "ms", 0.25, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.9, w.ve); vai(c, "a1", 0.9, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
/** boca aberta estica o lábio */
const boca: Proprio["boca"] = (g, d, f, t, S) => { const k = sm(0.05, 0.3, f.mo), [cor, a, b] = ROSTO.boca.batom!; (k > 0 ? proprio({ ...ROSTO, boca: { ...ROSTO.boca, batom: [cor, mix(a, 0.008, k), mix(b, 0.012, k)] } }) : base).boca(g, d, f, t, S); };
const casca = cabeca({ l: 0.975, cima: 1, baixo: 1.03, z: 0.98, fino: 0.12, de: 0.3, quina: 0.5, maca: [0.012, -0.2], queixo: [0.018, -0.95, 0.26], abre: 0.055 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.055 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.102, p: [0.08, 0.34, 0.09], osso: [[0.145, 0.01, 0], [0.105, 0.018, 0.026], [0.062, 0.025, 0.058], [0.02, 0.03, 0.072], [-0.016, 0.036, 0.084], [-0.04, 0.033, 0.076], [-0.055, 0.02, 0.04], [-0.047, 0.01, 0]], aresta: 0.72, asa: [0.032, 0.032, -0.026], ol: [0.3, 0.85], risco: [0.031, 0.006] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.07, s: [0.072, 0.2, 0.15], abano: 0.36 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...base, boca } } });
