// A DO PEDALINHO · 38; aluga pedalinho no lago, puxa seis de uma vez, e ri do frio. Elke Maravilha (o olho aberto), Maria Alcina (a boca que não tem medo), Baby do Brasil (a energia).
// Nenhuma é ela. Misturadas, viram quem entra na água em julho: nariz queimado de sol, sarda até no nariz, e o sorriso de dente batendo com um vão no meio.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { ell } from "../../../paint";
import { cl, mix, sm } from "../../../v4/num";
import { TAPA } from "../../turma-corpo";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, sardas, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.35, y: -0.002, w: 0.102, h: 0.122, ci: 0.012, co: 0.012, pico: 0, cheio: 1, fundo: 0.86, fcheio: 1, irx: 0.076, iry: 0.095, ix: -0.04, cor: "#3fb4e0", lc: 0.021, lb: 0.008, feliz: [1.1, 0.1], d: { h: 0.126 } },
  sobr: { l: 0.142, g: [0.04, 0.056, 0.034], arco: 0.026, pico: 0.45, y: -0.196, x: 0.004, cai: 0.02, cor: "#b8521a", d: { y: -0.206 } },
  boca: { w: 1.22, lw: 0.026, afina: 0.35, y: 0.004, canto: [0.038, 0], dente: { h: 1.7, vao: 0.044, n: 6 }, gengiva: 0.5 },
  linhas: [
    { par: true, w: 0.0085, p: [[0.66, 0.0], [0.74, -0.018], [0.81, -0.046]], q: (f) => 0.3 + 0.6 * f.boch }, { par: true, w: 0.0085, p: [[0.67, 0.034], [0.76, 0.03], [0.83, 0.014]], q: (f) => 0.3 + 0.6 * f.boch }, { par: true, w: 0.0075, p: [[0.66, 0.066], [0.74, 0.076], [0.81, 0.076]], q: (f) => f.boch }, // sol na água
    { w: 0.009, p: [[-0.2, 0.392], [0, 0.41], [0.2, 0.392]] },
  ],
  rubor: [0.7, 0.18, 0.15, 0.085, 0.6],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - cl(-2 * c.fe)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - w.te);
    // parada: sorriso de dente cerrado, de quem acabou de sair da água
    const fala = sm(0.03, 0.14, c.mo); c.mostra = 0.9 * calma * (1 - fala); c.mc += 0.85 * calma * (1 - 0.6 * fala); c.b1 += 0.1 * calma; c.boch = Math.max(feliz, 0.45 * calma);
    // o riso joga a cabeça toda
    c.mo = Math.max(c.mo, 0.66 * feliz + 0.24 * w.gar); c.te = Math.max(c.te, 0.6 * feliz); vai(c, "mc", 1, feliz); vai(c, "mw", 0.88, feliz); c.li = Math.max(c.li, 0.8 * feliz); vai(c, "lb", 0.36, feliz * sm(0.1, 0.4, c.o0)); c.b0 += 0.35 * feliz; c.b1 += 0.35 * feliz;
    // susto: o olho já era aberto; agora pula
    vai(c, "shk", 0.4, w.su); vai(c, "o0", 1.32, w.su); vai(c, "o1", 1.32, w.su); vai(c, "mo", 0.6, w.su); vai(c, "mr", 0.95, w.su); vai(c, "mw", 0.72, w.su); vai(c, "te", 0.4, w.su); vai(c, "b0", 1.0, w.su); vai(c, "b1", 1.0, w.su);
    // raiva: enche o peito e a bochecha
    vai(c, "mw", 0.42, w.ra * cala); vai(c, "mc", -0.9, w.ra * cala); vai(c, "ms", 0, w.ra); c.puff = Math.max(c.puff, 0.7 * w.ra * cala); vai(c, "la", 0.6, w.ra); vai(c, "o0", 0.8, w.ra); vai(c, "o1", 0.8, w.ra); vai(c, "a0", -0.85, w.ra); vai(c, "a1", -0.85, w.ra); vai(c, "b0", -0.75, w.ra); vai(c, "b1", -0.75, w.ra); c.blush = Math.max(c.blush, 0.3 * w.ra);
    // mentira («a água está quentinha»): o sorriso bate o dente
    c.mostra = Math.max(c.mostra, w.me); vai(c, "mc", 0.55, w.me); vai(c, "mw", 0.9, w.me); vai(c, "ms", 0, w.me); vai(c, "gx", 0.9, w.me); vai(c, "gy", 0.25, w.me); vai(c, "o0", 1.12, w.me); vai(c, "o1", 1.12, w.me); vai(c, "b0", 0.75, w.me); vai(c, "b1", 0.75, w.me); vai(c, "a0", 0.75, w.me); vai(c, "a1", 0.75, w.me); (c as any).bate = w.me;
    // vergonha: fica da cor do nariz e olha para o céu
    c.mostra *= 1 - w.ve; vai(c, "gx", 0.5, w.ve); vai(c, "gy", 1, w.ve); vai(c, "o0", 0.92, w.ve); vai(c, "o1", 0.92, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.4, w.ve); vai(c, "ms", -0.5, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "a0", 0.7, w.ve); vai(c, "a1", 0.7, w.ve); vai(c, "b0", 0.4, w.ve); vai(c, "b1", 0.4, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
/** sarda de adulto: muita, miúda, atravessa o nariz; na mentira o queixo treme de frio */
const SARDA: [number, number, number][] = [[-0.5, 0.14, 0.0095], [-0.64, 0.122, 0.011], [-0.78, 0.146, 0.0095], [-0.9, 0.12, 0.0085], [-0.58, 0.178, 0.0115], [-0.72, 0.192, 0.0095], [-0.86, 0.186, 0.011], [-0.46, 0.2, 0.0085], [0.48, 0.15, 0.011], [0.62, 0.128, 0.0095], [0.75, 0.15, 0.0115], [0.9, 0.132, 0.0095], [0.56, 0.188, 0.0095], [0.7, 0.186, 0.0105], [0.84, 0.196, 0.0085], [0.44, 0.212, 0.0085], [-0.3, 0.125, 0.0085], [0.3, 0.13, 0.0085], [-0.12, -0.02, 0.0075], [0.1, -0.05, 0.007]];
const meu: Proprio = { ...base, marcas: (g, d, f, t, S) => { base.marcas!(g, d, f, t, S); sardas(g, SARDA, "rgba(190,96,50,0.85)", S); },
  olhos: (g, d, f, t, S) => { base.olhos(g, d, f, t, S); g.fillStyle = "rgba(190,96,50,0.85)"; for (const [a, y, r] of SARDA) { const q = S(a, y); g.beginPath(); ell(g, q.x + f.gx * 0.02, y - 0.02 * (f as Cara).boch, r * q.c + 0.002, r * 0.86); g.fill(); } },
  boca: (g, d, f, t, S) => { const b = (f as any).bate ?? 0; g.save(); g.translate(0.004 * b * Math.sin(t * 95), 0.005 * b * Math.sin(t * 61)); base.boca(g, d, f, t, S); g.restore(); } };
const casca = cabeca({ l: 1.035, cima: 0.98, baixo: 0.98, z: 1, boch: [0.044, -0.5, 0.56], queixo: [0.012, -1.0, 0.4], papo: 0.01, abre: 0.05 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.05 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={w.ra} cor="#ffb8ac" n={{ y: -0.1, p: [0.112, 0.092, 0.122], sobe: 0.5, furos: 0.8, ol: [0.5, 0.85] }} />
  {TAPA.has(d?.hair as string) ? null : <Orelhas lod={lod} o={{ x: 0.535, y: -0.06, s: [0.08, 0.2, 0.155], abano: 0.5 }} />}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: meu } });
