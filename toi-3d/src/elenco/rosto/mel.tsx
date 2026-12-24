// A MEL · tem sempre uma câmera ligada, mesmo quando não tem. Carmen Miranda (a boca que canta parada e o olho que conversa), Sandy (o rosto pequeno), Hebe Camargo (a graça de quem recebe em casa).
// Nenhuma é ela. Misturadas, viram quem agradece os aplausos do ônibus.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, cara, proprio, vai } from "./traco";

export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.33, w: 0.078, h: 0.158, ci: 0.044, co: 0.03, pico: 0.05, cheio: 0.95, fundo: 0.6, fcheio: 0.88, irx: 0.071, iry: 0.134, ix: -0.02, iy: -0.004, cor: "#e0982e", lc: 0.02, lb: 0, rabo: [0.003, 0.03], cil: [[0.6, 0.032, 1.0], [0.9, 0.036, 0.55]], feliz: [0.8, 0.05] },
  sobr: { l: 0.145, g: [0.022, 0.035, 0.018], arco: 0.038, pico: 0.52, y: -0.166, x: 0.03, cai: 0.07, cor: "#6d3616", tipo: "lisa", mov: 0.75, e: { y: -0.156, cai: 0.11 }, d: { y: -0.16 } },
  boca: { w: 0.6, lw: 0.023, afina: 0.4, arco: 0.0065, y: 0.004, canto: [0.026, 0], labio: [0.034, 0.02, 0.0085], dente: { h: 1.5, n: 7 } },
  rubor: [0.7, 0.2, 0.1, 0.07, 0.45],
  jeito: (c, w) => { const fch = 1 - sm(0.1, 0.3, c.mo), te = w.te * sm(-0.02, -0.1, c.mc) * (1 - sm(0.15, 0.4, (c.a0 + c.a1) / 2)), ra = w.ra * (1 - cl(1.5 * c.mc)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - te) * (1 - sm(0.02, 0.22, -c.mc)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - cl(-2 * c.fe));
    // parada não existe: é pose
    c.mc += 0.95 * calma; c.ms += 0.1 * calma; c.b1 += 0.95 * calma; c.b0 += 0.4 * calma; c.mo = Math.max(c.mo, 0.25 * calma); c.te = Math.max(c.te, 0.7 * calma); c.mw *= 1 + 0.62 * calma; c.o0 *= 1 - 0.3 * calma; c.o1 *= 1 - 0.24 * calma; c.gx += 0.2 * calma; c.boch = 0.4 * calma;
    // sorriso treinado: dente certinho e uma piscadela
    const ab = w.ri * (c.o1 > 0.2 ? 1 : 0); c.mo = Math.max(c.mo, 0.26 * w.ri); vai(c, "mc", 0.82, w.ri); c.mw *= mix(1, 1.45, w.ri * (1 - 0.7 * w.gar)); c.te = Math.max(c.te, 0.7 * w.ri); vai(c, "o1", 0.84, ab); vai(c, "lb", 0.3, ab); c.b1 -= 0.1 * ab; c.b0 += 0.5 * w.ri; c.boch = Math.max(c.boch, 0.85 * w.ri);
    // susto de novela: «ó»
    vai(c, "shk", 0.25, w.su); vai(c, "o0", 1.16, w.su); vai(c, "o1", 1.16, w.su); vai(c, "mo", 0.38, w.su); vai(c, "mr", 0.3, w.su); vai(c, "mw", 0.54, w.su); vai(c, "mc", 0, w.su); vai(c, "b0", 1.05, w.su); vai(c, "b1", 1.05, w.su); vai(c, "a0", 0.3, w.su); vai(c, "a1", 0.3, w.su);
    // raiva: biquinho, e o olho para cima (alguém viu isso?)
    vai(c, "mw", 0.56, ra); vai(c, "b0", -0.4, ra); vai(c, "b1", -0.4, ra); vai(c, "mc", -0.8, ra); c.beico = ra; vai(c, "gy", 0.5, ra); vai(c, "gx", 0.35, ra); vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra); vai(c, "la", 0.78, ra); vai(c, "a0", -1, ra); vai(c, "a1", -1, ra);
    // mentira: o sorriso perfeito demais
    c.mostra = 0.95 * w.me * fch; vai(c, "mc", 1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.98, w.me); vai(c, "gx", 0, w.me); vai(c, "o0", 1.12, w.me); vai(c, "o1", 1.12, w.me); vai(c, "b0", 0.9, w.me); vai(c, "b1", 0.9, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.1, w.me);
    // vergonha: a primeira vez sem pose
    vai(c, "mv", 0, w.ve); vai(c, "mc", 0.2, w.ve); vai(c, "ms", 1, w.ve); vai(c, "mw", 0.8, w.ve); c.mx += 0.08 * w.ve; vai(c, "gx", -0.6, w.ve); vai(c, "gy", -0.7, w.ve); vai(c, "a0", 1, w.ve); vai(c, "a1", 1, w.ve); vai(c, "b0", 0.1, w.ve); vai(c, "b1", 0.1, w.ve); vai(c, "o0", 0.78, w.ve); vai(c, "o1", 0.78, w.ve);
    // tédio: ninguém está olhando
    vai(c, "mc", -0.35, te); vai(c, "gx", 0.6, te); c.beico = Math.max(c.beico, 0.5 * te); },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
const molde = cabeca({ l: 1.0, cima: 0.995, baixo: 1.0, fino: 0.17, de: 0.5, boch: [0.034, -0.46, 0.5], queixo: [0.024, -1.1, 0.24], abre: 0.05 });
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } molde(x, y, z, viva, o); };
/** o brilho no dente: «tlim» */
const meu: typeof base = { ...base, boca: (g, d, f0, t, S) => { const f = f0 as Cara, ab = cl(sm(0.05, 0.14, f.mo) + f.mostra); (ab > 0.01 ? proprio({ ...ROSTO, boca: { ...ROSTO.boca, arco: mix(ROSTO.boca.arco!, 0, ab) /* com o arco, o dente saía em bico, de vampiro */ } }) : base).boca(g, d, f, t, S); const me = sm(0.6, 1, f.mostra); if (me < 0.05) return; const M = S(f.mx * 0.5, d.my), x = M.x + 0.142, y = d.my - 0.052, r = 0.06 * me * (0.86 + 0.14 * Math.sin(t * 9 + 1.5)); g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * 0.26 : r; i ? g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = "#fff"; g.strokeStyle = d.ink; g.lineWidth = 0.02; g.stroke(); g.fill(); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p); return (<>
  <Nariz lod={lod} az={az} ri={0.5 * c.boch} n={{ y: -0.108, p: [0.074, 0.06, 0.085], sobe: 0.5, ol: [0.5, 0.85], risco: [0.02, 0.0058] }} />
  <Orelhas lod={lod} o={{ x: 0.515, y: -0.07, s: [0.07, 0.175, 0.14], abano: 0.35 }} />
  {lod < 2 ? <Coisa id="mel" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, lashes: false, bags: 0, pesada: undefined, wr: false, proprio: meu } });
