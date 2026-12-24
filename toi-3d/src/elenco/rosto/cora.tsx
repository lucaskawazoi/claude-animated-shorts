// A CORA · a notícia já está na boca. Fafá de Belém (a gargalhada que chega antes dela), Rita Lee (o olho de quem aprontou e quer contar), Cláudia Jimenez (a bochecha que empurra o olho).
// Nenhuma é ela. Misturadas, viram quem nunca guardou um segredo até o fim do corredor.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { ell } from "../../paint";
import { Coisa } from "../turma-corpo";
import { gau } from "../panos";
import { Forma, Nariz, cabeca } from "./volume";
import { Cara, Rosto, cara, proprio, sardas, vai } from "./traco";

export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.352, w: 0.103, h: 0.134, ci: 0.034, co: 0.028, pico: 0.02, cheio: 1, fundo: 0.68, fcheio: 0.95, irx: 0.09, iry: 0.119, ix: -0.05, iy: -0.004, cor: "#35b765", lc: 0.021, lb: 0, rabo: [0.003, 0.03], cil: [[0.74, 0.036, 0.8]], feliz: [1.15, 0.05], d: { h: 0.139 } },
  sobr: { l: 0.13, g: [0.036, 0.05, 0.03], arco: 0.026, pico: 0.5, y: -0.176, x: 0.0, cai: -0.05, cor: "#a8481a", tipo: "lisa", mov: 1.15, d: { y: -0.188, cai: 0.06 } },
  boca: { w: 1, lw: 0.023, afina: 0.5, y: -0.004, x: 0.02, canto: [0.032, 0], dente: { h: 1.5, vao: 0.034, falha: 0.056, n: 7 }, gengiva: 1 },
  rubor: [0.74, 0.2, 0.12, 0.078, 0.5],
  jeito: (c, w) => { const fch = 1 - sm(0.1, 0.3, c.mo), te = w.te * sm(-0.02, -0.1, c.mc) * (1 - sm(0.15, 0.4, (c.a0 + c.a1) / 2)), ra = w.ra * (1 - cl(1.5 * c.mc)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - te) * (1 - sm(0.02, 0.22, -c.mc)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - cl(-2 * c.fe));
    // parada: a boca já está aberta, só falta alguém olhar
    c.mo = Math.max(c.mo, 0.36 * calma); c.mr = Math.max(c.mr, 0.45 * calma); c.b0 += 0.6 * calma; c.b1 += 0.55 * calma; vai(c, "mc", 0.4, calma * 0.95); if (Math.abs(c.gx) < 0.2) c.gx -= 0.6 * calma; c.te = Math.max(c.te, 0.6 * calma); c.ms += 0.18 * calma; c.b1 += 0.22 * calma; c.o0 *= 1 + 0.12 * calma; c.o1 *= 1 + 0.1 * calma; c.mw *= 1 + 0.02 * calma;
    // sorriso dela é gargalhada: gengiva, bochecha empurrando o olho, e o olho um tico vesgo de animação
    const ab = w.ri * (c.o0 > 0.2 ? 1 : 0); c.mo = Math.max(c.mo, 0.5 * w.ri + 0.12 * w.gar); vai(c, "mc", 1, w.ri); c.mw *= mix(1, 1.38, w.ri * (1 - 0.72 * w.gar)); c.te = Math.max(c.te, 0.62 * w.ri); vai(c, "lb", 0.3, ab); c.cv += 0.3 * ab; c.b0 += 0.4 * w.ri; c.b1 += 0.55 * w.ri; c.boch = w.ri;
    // susto: adorou
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.2, w.su); vai(c, "o1", 1.2, w.su); vai(c, "mo", 0.62, w.su); vai(c, "mc", 0.85, w.su); vai(c, "mr", 0.25, w.su); vai(c, "mw", 0.8, w.su); vai(c, "b0", 0.7, w.su); vai(c, "b1", 0.8, w.su); vai(c, "te", 0.6, w.su); vai(c, "a0", 0.1, w.su); vai(c, "a1", 0.1, w.su); c.cv += 0.22 * w.su; c.boch = Math.max(c.boch, 0.7 * w.su);
    // raiva: guardou a palavra na bochecha e ela não cabe
    vai(c, "mo", 0, ra * fch); vai(c, "te", 0, ra * fch); vai(c, "mw", 0.24, ra * fch); vai(c, "mc", -0.55, ra); c.aperta = 0.35 * ra * fch; c.puff = Math.max(c.puff, 0.9 * ra * fch); c.blush = Math.max(c.blush, 0.38 * ra); vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra);
    // mentira: engole os lábios para não contar; o olho procura a saída dos dois lados
    vai(c, "mw", 0.66, w.me); vai(c, "mc", 0.12, w.me); vai(c, "ms", 0, w.me); c.aperta = Math.max(c.aperta, 1 * w.me); vai(c, "o0", 1.12, w.me); vai(c, "o1", 1.12, w.me); vai(c, "b0", 0.85, w.me); vai(c, "b1", 0.85, w.me); vai(c, "a0", 0.35, w.me); vai(c, "a1", 0.35, w.me);
    // vergonha: ri baixo, de olho fechado
    const f = sm(0.45, 0.75, w.ve); vai(c, "o0", 0, f); vai(c, "o1", 0, f); vai(c, "fe", 1, f); vai(c, "mv", 0.3, w.ve); vai(c, "mc", 0.75, w.ve); vai(c, "mw", 0.46, w.ve); vai(c, "a0", 0.75, w.ve); vai(c, "a1", 0.75, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve); c.boch = Math.max(c.boch, 0.7 * w.ve); c.blush *= 1 - 0.3 * w.ve;
    // tédio: ninguém perguntou nada; a boca vai para o lado e o olho para o teto
    c.mx += 0.16 * te; vai(c, "mc", -0.2, te); vai(c, "ms", 0.5, te); vai(c, "mw", 0.34, te); vai(c, "gy", 0.75, te); vai(c, "o0", 0.66, te); vai(c, "o1", 0.66, te); c.beico = 0.8 * te; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
/** a cabeça obedece à cara dela, não à pedida: maçã larga na bochecha, queixo curto; na raiva a bochecha enche */
const molde = cabeca({ l: 1.0, cima: 0.995, baixo: 0.975, quina: 0.26, boch: [0.038, -0.44, 0.5], queixo: [0.014, -1.05, 0.2], furo: 0.01, abre: 0.05 });
let ult: Pose | null = null, chave = 0, viva: Pose, infla = 0;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; infla = viva.puff; } molde(x, y, z, viva, o);
  if (infla > 0.01) { const az = Math.atan2(x, z), e = 1 + 0.075 * infla * gau(Math.asin(cl(y, -1, 1)) + 0.42, 0.3) * (gau(az - 0.9, 0.42) + gau(az + 0.9, 0.42)); o[0] *= e; o[2] *= mix(1, e, 0.7); } };
/** sarda própria e cílio de baixo; na mentira o olho corre para um lado e para o outro */
const SARDA: [number, number, number][] = [[-0.74, 0.128, 0.012], [-0.6, 0.158, 0.0105], [-0.86, 0.17, 0.0095], [-0.7, 0.196, 0.0115], [0.62, 0.15, 0.0115], [0.78, 0.132, 0.0105], [0.72, 0.182, 0.0125], [0.88, 0.166, 0.0095], [0.56, 0.19, 0.009], [-0.05, 0.075, 0.0085], [0.1, 0.09, 0.0075]];
const meu: typeof base = { ...base, marcas: (g, d, f, t, S) => { base.marcas!(g, d, f, t, S); sardas(g, SARDA, "rgba(196,104,60,0.85)", S); }, olhos: (g, d, f0, t, S) => { const me = cl(f0.me), f = { ...f0, gx: mix(f0.gx, 0.95 * Math.tanh(4 * Math.sin(t * 4.2 + 1.2)), me) } as Cara, ox = f.gx * 0.05; base.olhos(g, d, f, t, S);
  g.fillStyle = "rgba(196,104,60,0.85)"; for (const [a, y, r] of SARDA) { const q = S(a, y); g.beginPath(); ell(g, q.x + ox * 0.4, y - 0.02 * f.boch, r * q.c + 0.002, r * 0.86); g.fill(); }
  const O = ROSTO.olho; for (const s of [-1, 1]) { const a = s < 0 ? f.o0 : f.o1, v = sm(0.3, 0.7, a) * (1 - 0.8 * cl(f.lb * 2)) * (1 - f.shk); if (v < 0.05) continue; const E = S(s * O.th, d.ey), c = Math.max(0.25, E.c * (1 - 0.14 * f.gx * s)), w = O.w * f.es; g.save(); g.translate(E.x + ox - s * f.cv * 0.052, d.ey - f.gy * 0.03); g.scale(c * s, 1); g.globalAlpha = v; g.strokeStyle = d.ink; g.lineWidth = 0.0125; for (const [u, l, an] of [[0.72, 0.02, 0.8]]) { const y = mix(O.ci, O.co, (u + 1) / 2) + O.h * O.fundo * f.es * Math.pow(1 - u * u, 0.55); g.beginPath(); g.moveTo(u * w, y); g.lineTo(u * w + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke(); } g.restore(); } } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} n={{ y: -0.1, p: [0.1, 0.08, 0.105], sobe: 0.35, ol: [0.42, 0.85], risco: [0.026, 0.0055] }} />
  {lod < 2 ? <Coisa id="cora" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, freckles: false, lashes: false, bags: 0, pesada: undefined, wr: false, proprio: meu } });
