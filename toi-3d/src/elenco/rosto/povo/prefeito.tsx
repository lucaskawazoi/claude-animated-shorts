// O PREFEITO · sorri para a foto mesmo quando não tem foto, e promete a ponte para sexta. Agildo Ribeiro (o olho esperto), Paulo Goulart (a cara larga e boa), Carlos Alberto de Nóbrega (a bochecha de banco de praça).
// Nenhum é ele, e nenhum político também não: é um pudim. Liso, lustroso, com dente demais, e uma sobrancelha acaju que ele jura que é da cor do cabelo.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, sm } from "../../../v4/num";
import { ell } from "../../../paint";
import { gau } from "../../panos";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";

const base = cabeca({ l: 1.045, cima: 0.985, baixo: 1.0, z: 1, fino: -0.03, de: 0.1, quina: 0.2, boch: [0.052, -0.4, 0.52], papo: 0.075, abre: 0.05 });
/** queixo pequeno pousado em cima do segundo */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += 0.032 * gau(az, 0.32) * gau(el + 0.82, 0.12) - 0.018 * gau(az, 0.7) * gau(el + 1.0, 0.07); } };
export const ROSTO: Rosto = {
  olho: { th: 0.345, y: 0.0, w: 0.092, h: 0.104, ci: 0.0, co: -0.008, pico: 0.1, cheio: 0.92, fundo: 0.95, fcheio: 0.92, irx: 0.078, iry: 0.106, ix: 0, cor: "#3f9a78", lc: 0.028, lb: 0.006, feliz: [1.05, 0.1], d: { h: 0.098 } },
  sobr: { l: 0.16, g: [0.03, 0.046, 0.012], arco: 0.05, pico: 0.5, y: -0.168, x: 0.012, cai: 0.06, cor: "#9c4630", tipo: "lisa", mov: 0.8, d: { y: -0.182, cai: 0.02 } },
  boca: { w: 1.16, lw: 0.027, afina: 0.3, y: -0.004, canto: [0.034, 0], dente: { h: 2, n: 8 } },
  linhas: [
    { w: 0.011, p: [[-0.17, 0.4], [0, 0.418], [0.17, 0.4]] }, { w: 0.0105, p: [[-0.46, 0.43], [0, 0.476], [0.46, 0.43]] }, // um queixo e o outro
    { par: true, w: 0.0085, p: [[0.46, 0.15], [0.6, 0.2], [0.64, 0.28]], q: (f) => 0.45 + 0.55 * f.boch },
  ],
  rubor: [0.76, 0.17, 0.12, 0.08, 0.5],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), outro = Math.max(w.su, ra, w.me, w.ve, w.tr, w.te), calma = (1 - w.ri) * (1 - outro), falando = sm(0.1, 0.3, c.mo);
    // parado: a cara é a da foto oficial
    const foto = calma * (1 - falando); c.mostra = 1.55 * foto; vai(c, "mc", 0.72, foto); vai(c, "mw", 0.84, foto); c.b0 += 0.12 * calma; c.b1 += 0.3 * calma; c.boch = Math.max(c.boch, 0.4 * calma); c.lb = Math.max(c.lb, 0.1 * calma);
    // sorriso: mais dente ainda, e brilha
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.34 * abre); c.te = Math.max(c.te, 0.95 * w.ri); vai(c, "mw", 1.02, abre); vai(c, "mc", 1, abre); vai(c, "lb", 0.4, w.ri * sm(0.1, 0.4, c.o0)); c.b0 += 0.4 * w.ri; c.b1 += 0.5 * w.ri; c.mo *= 1 - 0.35 * w.gar;
    // susto: a foto continua, o dono dela não
    vai(c, "shk", 0.45, w.su); vai(c, "o0", 1.32, w.su); vai(c, "o1", 1.32, w.su); vai(c, "mo", 0.4, w.su); vai(c, "te", 1, w.su); vai(c, "mr", 0, w.su); vai(c, "mw", 0.9, w.su); vai(c, "mc", -0.5, w.su);
    // raiva: em público não pode. Aperta o dente
    c.mo = Math.max(c.mo, 0.2 * ra); vai(c, "te", 1, ra); vai(c, "mc", -0.35, ra); vai(c, "mw", 0.86, ra); vai(c, "a0", -1.1, ra); vai(c, "a1", -1.1, ra); vai(c, "b0", -0.75, ra); vai(c, "b1", -0.75, ra); vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra);
    // mentira («sexta sem falta»): pisca um olho
    vai(c, "o1", 0, w.me); vai(c, "fe", 1, w.me); vai(c, "o0", 1.05, w.me); vai(c, "gx", 0.1, w.me); c.mostra = Math.max(c.mostra, 1.7 * w.me); vai(c, "mc", 0.95, w.me); vai(c, "ms", 0.8, w.me); vai(c, "mw", 0.8, w.me); vai(c, "b0", 1.05, w.me); vai(c, "b1", -0.2, w.me); vai(c, "a0", 0, w.me); vai(c, "a1", 0, w.me);
    // vergonha: o sorriso acaba, e sem ele ninguém reconhece o prefeito
    vai(c, "gx", -0.7, w.ve); vai(c, "gy", -0.7, w.ve); vai(c, "o0", 0.82, w.ve); vai(c, "o1", 0.82, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mw", 0.3, w.ve); vai(c, "mc", -0.35, w.ve); c.aperta = 0.5 * w.ve; vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); },
};
const P0 = proprio(ROSTO);
/** lustro: a bochecha e o queixo refletem o flash */
const olhos: Proprio["olhos"] = (g, d, f0, t, S) => { P0.olhos(g, d, f0, t, S); const f = f0 as Cara, ox = f.gx * 0.02; g.save(); g.fillStyle = "rgba(255,255,255,0.92)"; for (const s of [-1, 1]) { const y = 0.135 - 0.03 * f.boch, q = S(s * 0.72 - 0.05, y); g.save(); g.translate(q.x + ox, y); g.scale(q.c, 1); g.rotate(-0.35); g.beginPath(); ell(g, 0, 0, 0.036, 0.015); g.fill(); g.beginPath(); ell(g, 0.056, 0.012, 0.0085, 0.0075); g.fill(); g.restore(); } g.restore(); };
/** a estrelinha do dente, quando ele capricha */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, k = sm(0.55, 0.9, pesos(f0).ri) * (1 - sm(0.5, 0.8, f.mo)) * sm(0.5, 0.8, f.te); if (k < 0.2) return; const M = S(f.mx * 0.5, d.my), x = M.x + 0.12 + f.gx * 0.04, y = d.my - 0.012, r = 0.062 * k * (1 + 0.08 * Math.sin(t * 9)); g.save(); g.translate(x, y); g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.24 : r; i ? g.lineTo(Math.cos(a) * q, Math.sin(a) * q) : g.moveTo(q, 0); } g.closePath(); g.lineJoin = "round"; g.lineWidth = 0.02 * k; g.strokeStyle = d.ink; g.stroke(); g.fillStyle = "#fff6b8"; g.fill(); g.restore(); };
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.7 * w.ra} n={{ y: -0.09, p: [0.122, 0.116, 0.12], asa: [0.05, 0.056, -0.022], sobe: 0.24, ol: [0.55, 0.88], risco: [0.038, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.532, y: -0.06, s: [0.085, 0.2, 0.16], abano: 0.5, lobo: 0.1 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...P0, olhos, boca } } });
