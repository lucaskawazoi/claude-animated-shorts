// O CAMPEÃO, BIGORNA (no jantar, VALDIR) · o homem mais forte do mundo, e faz quinze anos que ninguém segura a mão dele. Quer isso, e esconde atrás de um riso alto. Maguila (o maxilar de porta e o sorriso que pede licença), Lima Duarte (a sobrancelha que fala antes da boca), Paulo Goulart (o olho manso num homem enorme).
// Nenhum é ele: de cada um, um traço só. A cabeça é a bigorna do nome: estreita em cima, larga embaixo, furo no queixo. O bigode de guidão é o mesmo do TP13 e responde por ele: levanta do lado que sorri e treme quando falta força.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, mix, sm } from "../../../v4/num";
import { careta } from "../../../v4/careta";
import { gau } from "../../panos";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, arregala, cara, pesos, proprio, vai } from "../traco";
import { Pelos } from "./dorry";
import "../caretas/campeao"; // a careta `urso` entra junto com ele

const base = cabeca({ l: 0.95, cima: 0.965, baixo: 1.13, z: 1, fino: -0.17, de: 0.05, quina: 0.86, queixo: [0.03, -0.86, 0.46], furo: 0.02, temp: 0.012, abre: 0.07 });
/** o queixo sai para a frente em bloco, com o furo no meio */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += (0.03 + 0.02 * pesos(p).ra) * gau(az, 0.5) * gau(el + 0.9, 0.2); } };
/** dente fechado e gota: ele está no limite */
const forca = (p: { te: number; sweat: number }) => sm(0.6, 0.9, p.te) * sm(0.15, 0.4, p.sweat);
export const ROSTO: Rosto = {
  olho: { th: 0.35, y: 0.004, w: 0.1, h: 0.05, ci: -0.044, co: -0.05, pico: 0.05, cheio: 0.85, fundo: 3.15, fcheio: 0.9, irx: 0.08, iry: 0.118, iy: 0.014, cor: "#8f5626", lc: 0.036, lb: 0.008, reta: 1, limpo: true, feliz: [2.4, 0.12] },
  sobr: { l: 0.19, g: [0.05, 0.062, 0.02], arco: 0.022, pico: 0.45, y: -0.15, x: 0.004, cai: 0.08, cor: "#33201a", tipo: "lisa", sobe: 0.55 },
  boca: { w: 1.02, lw: 0.029, afina: 0.45, y: 0.125, canto: [0.03, 0], dente: { h: 0.9, n: 4 } },
  linhas: [
    { w: 0.018, p: [[-0.004, 0.428], [0.004, 0.45], [-0.002, 0.472]], q: (f) => 1 - cl(f.mo * 1.6) }, // o furo do queixo
    { par: true, w: 0.0085, p: [[0.62, -0.012], [0.69, -0.024], [0.76, -0.046]], q: (f) => 0.35 + 0.65 * f.boch }, { par: true, w: 0.0085, p: [[0.62, 0.03], [0.7, 0.03], [0.78, 0.018]], q: (f) => 0.3 + 0.7 * f.boch },
  ],
  rubor: [0.74, 0.16, 0.12, 0.075, 0.5],
  jeito: (c, w0) => { const w = { ...w0, ri: w0.ri * (1 - w0.ve) }, ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te) * (1 - forca(c));
    // força no limite: some o sorriso de cartaz, a sobrancelha pesa e a boca treme fechada
    { const e = forca(c); vai(c, "ms", 0, e); vai(c, "mc", Math.min(c.mc, -0.12), e); vai(c, "a0", -0.6, e); vai(c, "a1", -0.6, e); vai(c, "b0", -0.42, e); vai(c, "b1", -0.42, e); }
    // parado: sorriso de cartaz, de um lado só, e a sobrancelha de lá já pergunta se você vai ficar
    c.mc += 0.55 * calma; c.ms += 0.5 * calma; c.b1 += 0.42 * calma; c.a1 += 0.18 * calma; c.b0 -= 0.05 * calma; c.lb = Math.max(c.lb, 0.1 * calma);
    // riso: alto demais, para ninguém olhar para a mão
    const some = sm(0.5, 0.85, w.ri); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.2, 0.7, some)); c.mo = Math.max(c.mo, 0.42 * w.ri); c.te = Math.max(c.te, 0.5 * w.ri); c.mw *= 1 + 0.16 * w.ri; c.b0 += 0.3 * w.ri; c.b1 += 0.4 * w.ri;
    // susto: comovido, não apavorado
    vai(c, "o0", 1.17, w.su); vai(c, "o1", 1.17, w.su); vai(c, "a0", 0.62, w.su); vai(c, "a1", 0.62, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.46, w.su); vai(c, "mo", Math.min(c.mo, 0.3), w.su); vai(c, "li", 1, w.su); vai(c, "te", 0, w.su); vai(c, "mc", 0, w.su);
    // raiva: o maxilar vem na frente e a boca fecha feito porta
    vai(c, "mc", -0.5, ra); vai(c, "mw", 0.62, ra); vai(c, "ms", 0, ra); vai(c, "a0", -0.8, ra); vai(c, "a1", -0.8, ra); vai(c, "b0", -0.3, ra); vai(c, "b1", -0.3, ra); vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra);
    // mentira («eu nem ligo»): sorriso com todos os dentes, e o olho foge para a mão
    vai(c, "mc", 0.9, w.me); vai(c, "mw", 0.78, w.me); vai(c, "mo", 0.2, w.me); vai(c, "te", 0.7, w.me); vai(c, "ms", 0, w.me); vai(c, "gx", -0.9, w.me); vai(c, "gy", -0.45, w.me); vai(c, "b0", 0.75, w.me); vai(c, "b1", 0.35, w.me); vai(c, "a0", 0.6, w.me); vai(c, "a1", 0.6, w.me); vai(c, "o0", 1.04, w.me); vai(c, "o1", 1.04, w.me);
    // vergonha: um menino de dois metros
    vai(c, "mv", 0, w.ve); vai(c, "mc", 0.55, w.ve); vai(c, "mw", 0.4, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); vai(c, "b0", 0.25, w.ve); vai(c, "b1", 0.45, w.ve); c.boch = Math.max(c.boch, 0.6 * w.ve); },
};
const agora = arregala(ROSTO), jeito = cara(ROSTO), /* mais escuro e mais enrolado que o do padeiro: os dois aparecem no mesmo filme */ BR = ["#623419", "#472511"], P = proprio(ROSTO), desenho: typeof P = { ...P, olhos: (g, d, f, t, S) => proprio(agora(f as Cara)).olhos(g, d, f, t, S) };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx, t }) => { const c = jeito(p), w = pesos(p), ur = careta(p) && p.ct === "urso" ? cl(p.cf ?? 1) : 0, livre = 1 - ur;
  // no limite, a ponta do bigode treme antes do braço
  const lim = forca(p), treme = 0.035 * lim, geral = livre * (0.07 * w.ri - 0.05 * w.su - 0.26 * w.ra * (1 - cl(p.mc * 1.5)) - 0.05 * w.ve - 0.06 * lim);
  // o lado que sorri levanta; na careta do urso a bochecha cheia empurra a ponta até ela virar chifre
  const pontaDe = (s: number) => geral + livre * 0.15 * s * c.ms + (s > 0 ? 0.13 : -0.06) * ur + treme * Math.sin(t * 71 + s * 1.7), abre = (s: number) => 0.6 + (s > 0 ? 0.13 : 0) * ur;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.7 * w.ra} cor="#ffe9e6" n={{ y: -0.09, p: [0.15, 0.116, 0.142], asa: [0.058, 0.072, -0.012], sobe: 0.14, ol: [0.58, 0.88], torto: 0.012 }} />
    <Orelhas lod={lod} o={{ x: 0.5, y: -0.07, s: [0.085, 0.2, 0.165], abano: 0.5, lobo: 0.09 }} />
    {/* bigode de guidão: cinco mechas cheias no meio, torcidas numa ponta só. Na careta ele passa para a frente do desenho */}
    <group position={[0, 0, 0.06 * ur]}><Pelos forma={forma} p={p} az={az} lod={lod} cor={BR[0]} sx={sx} ol={0.55} fios={(s) => { const pt = pontaDe(s); return Array.from({ length: 5 }, (_, j) => { const u = j / 4, X = abre(s) - 0.04 * j, y0 = -0.4 - 0.034 * j + 0.055 * livre * w.su, T = -0.33 - 0.02 * j + pt; return { cor: BR[j % 2], w: 0.098 - 0.013 * u, th: 0.074, ini: 0.68, pico: 0.3, fim: 0.02, cam: (q) => { const v = sm(0, 1, q), volta = j ? 0 : sm(0.66, 1, q); return [0.024 + (X - 0.024) * (0.55 * q + 0.45 * Math.sin((q * Math.PI) / 2)) - 0.1 * volta, y0 + (T - y0) * v ** 2.2 - mix(0.115, 0.095, u) * Math.sin(Math.min(1, q * 1.02) * Math.PI) ** 0.9 + 0.075 * volta, 0.052 - 0.004 * j + 0.026 * Math.sin(q * Math.PI)] as V3; } }; }); }} /></group></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, gap: false, covinha: false, falha: undefined, blush: 0, proprio: desenho } });
