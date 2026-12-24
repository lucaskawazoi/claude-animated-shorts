// O GUI · com fome e de bom humor. Ronaldo (os dois dentes que chegam antes do riso), Jô Soares (a bochecha que empurra o olho pequeno e aprontador), Renato Aragão (a cara limpa de quem não viu maldade).
// Nenhum é ele. O que sobrou é uma abóbora feliz: dois dentes de coelho que não cabem na boca nem quando ela fecha.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, sm } from "../../v4/num";
import { arte2 } from "../../pecas/arte";
import { dente2 } from "../../pecas/olho";
import { Coisa } from "../turma-corpo";
import { gau } from "../panos";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "./traco";

const base = cabeca({ l: 0.985, cima: 1.0, baixo: 0.975, z: 1, fino: -0.09, de: 0.0, quina: 0, boch: [0.078, -0.44, 0.58], papo: 0.05, abre: 0.05 });
/** abóbora (atrás, a bola de sempre: o cabelo mora ali); na mentira e no susto a bochecha enche como se tivesse um pão dentro */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); const tras = sm(0.05, -0.55, z); if (tras > 0) { o[0] = mix(o[0], x * 0.5, tras); o[1] = mix(o[1], y * 0.49, tras); o[2] = mix(o[2], z * 0.5, tras); } const cheia = Math.max(cl(p.me), 0.8 * sm(0.4, 0.9, p.shk)); if (cheia > 0.01) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), k = 1 + 0.1 * cheia * (gau(az - 0.85, 0.34) + gau(az + 0.85, 0.34)) * gau(el + 0.46, 0.2); o[0] *= k; o[2] *= k; } };
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.365, y: 0.0, w: 0.08, h: 0.086, ci: -0.018, co: -0.016, pico: 0, cheio: 0.88, fundo: 1.4, fcheio: 1, irx: 0.071, iry: 0.102, iy: 0.002, ix: -0.04, cor: "#5a3a26", lc: 0.026, lb: 0, feliz: [1.15, 0.1], d: { h: 0.09 } },
  sobr: { l: 0.095, g: [0.04, 0.042, 0.022], arco: 0.022, pico: 0.5, y: -0.198, x: 0.01, cai: 0.1, cor: "#2a1f1a", tipo: "lisa", mov: 0.8, d: { y: -0.21, cai: 0.16 } },
  boca: { w: 1.08, lw: 0.028, afina: 0.45, x: -0.02, y: 0.0, canto: [0.04, 0], dente: { h: 0.9, vao: 0.016, coelho: 0.3 } },
  rubor: [0.72, 0.19, 0.115, 0.075, 0.5],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)); // só é raiva se a boca não está sorrindo (o `determinado` e o `fogo` continuam os dele)
    const outro = Math.max(w.su, ra, w.me, w.ve, w.tr, w.te * 0.7), calma = (1 - w.ri) * (1 - outro);
    // parado: já está quase rindo
    c.mc += 0.5 * calma; c.ms += 0.16 * calma; c.lb = Math.max(c.lb, 0.16 * calma); /* o olho de quem apronta: um lado aperta, o outro vigia */ c.o0 *= 1 - 0.26 * calma; c.o1 *= 1 - 0.1 * calma; c.gx += 0.5 * calma; c.b0 -= 0.3 * calma; c.b1 += 0.4 * calma; c.a0 -= 0.6 * calma;
    // sorriso: o olho some e os dentes chegam primeiro
    const some = sm(0.6, 0.85, w.ri) * (1 - w.su) * (1 - w.ve); vai(c, "lb", 0.5, w.ri * sm(0.1, 0.55, c.o0)); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.7, some)); c.mw *= 1 + 0.3 * w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.34 * sm(0.55, 0.85, w.ri) * (1 - w.ve)); c.te = Math.max(c.te, 0.4 * w.ri); c.b0 += 0.25 * w.ri; c.b1 += 0.35 * w.ri;
    // susto: enche a bochecha e segura o ar
    c.shk *= 0.4; vai(c, "mo", 0.24, w.su); vai(c, "mr", 0.8, w.su); vai(c, "mw", 0.62, w.su); vai(c, "te", 0.4, w.su); vai(c, "es", 1.08, w.su); c.b0 -= 0.35 * w.su; c.b1 -= 0.2 * w.su; c.puff = Math.max(c.puff, 0.8 * w.su);
    // raiva: não consegue. A sobrancelha tenta, a boca entorta de fome
    vai(c, "mc", -0.45, ra); vai(c, "ms", 0.75, ra); vai(c, "mw", 0.6, ra); vai(c, "mx", -0.12, ra); vai(c, "la", 0.6, ra); vai(c, "o0", 0.72, ra); vai(c, "o1", 0.86, ra); vai(c, "b0", -0.75, ra); vai(c, "b1", -0.5, ra);
    // mentira: a boca cheia que jura que não comeu nada
    vai(c, "mc", -0.1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.34, w.me); c.aperta = 0.45 * w.me; c.puff = Math.max(c.puff, w.me); vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.35, w.me); vai(c, "o0", 1.08, w.me); vai(c, "o1", 1.08, w.me); vai(c, "b0", 0.55, w.me); vai(c, "b1", 0.75, w.me);
    // vergonha: ri de si mesmo, com um olho só
    vai(c, "o0", 0, w.ve); vai(c, "fe", 1, w.ve); vai(c, "o1", 0.86, w.ve); vai(c, "gx", 0.3, w.ve); vai(c, "gy", -0.3, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.8, w.ve); vai(c, "ms", -0.5, w.ve); vai(c, "mw", 0.72, w.ve); vai(c, "a0", 0.35, w.ve); vai(c, "a1", 0.75, w.ve); c.boch = Math.max(c.boch, w.ve); },
};
const P0 = proprio(ROSTO), VAO = 0.014;
/** os dois da frente saem por cima do lábio mesmo com a boca fechada */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, k = 1 - Math.max(sm(0.1, 0.3, f.aperta), 0); if (f.mo >= 0.07 || f.mostra >= 0.1 || k < 0.05) return; const b = ROSTO.boca, M = S(f.mx * 0.5 + (b.x ?? 0), d.my), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch, y0 = f.mc * 0.022 * (1 - Math.abs(f.ms) * 0.5);
  g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, my + y0); g.scale(M.c, 1); g.rotate(-f.ms * 0.12); for (const s of [-1, 1]) { const l = 0.046, H = (s < 0 ? 0.05 : 0.054) * k, a = (s * VAO) / 2, z = s * (VAO / 2 + l); g.beginPath(); g.moveTo(a, 0.004); g.lineTo(z, 0.004); g.lineTo(z - s * 0.003, H * 0.62); g.quadraticCurveTo(z - s * 0.006, H, (a + z) / 2, H); g.quadraticCurveTo(a + s * 0.002, H, a, H * 0.66); g.closePath(); g.fillStyle = arte2() ? dente2(g, 0, H) : "#ffffff"; g.fill(); g.lineWidth = 0.0125; g.strokeStyle = d.ink; g.stroke(); } g.restore(); };
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.4 * w.ra} z={0.512} n={{ y: -0.098, p: [0.1, 0.09, 0.088], sobe: 0.25, ol: [0.75, 0.85], risco: [0.03, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.05, s: [0.085, 0.18, 0.15], abano: 0.55 }} />
  {lod < 2 ? <Coisa id="gui" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, nose: undefined, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...P0, boca } } });
