// O LEO · goleiro até de brincadeira. Rogério Ceni (o olho que mede a barreira), Taffarel (a calma de quem já escolheu o canto), Marcos (a sobrancelha cansada em cima de um rosto bom).
// Nenhum é ele. Misturados, viram quem defende até bolinha de papel.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import { mix } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { GEO, toonM } from "../../v4/malha";
import { Forma, Nariz, Orelhas, cabeca, desvio } from "./volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "./traco";

export const ROSTO: Rosto = {
  olho: { th: 0.33, y: 0.018, w: 0.096, h: 0.09, ci: 0.014, co: 0.014, pico: 0, cheio: 1, fundo: 0.82, fcheio: 0.9, irx: 0.074, iry: 0.096, ix: -0.03, iy: -0.004, cor: "#7288ae", lc: 0.029, lb: 0, rabo: [0.006, 0.018], feliz: [0.85, 0.12] },
  sobr: { l: 0.22, g: [0.042, 0.05, 0.034], arco: 0.008, pico: 0.6, y: -0.092, x: -0.022, cai: 0.04, cor: "#2b2840", tipo: "lisa", mov: 0.7, e: { y: -0.088, cai: 0.09 }, d: { y: -0.096 } },
  boca: { w: 0.8, lw: 0.031, afina: 0.25, y: 0.0, x: -0.02, canto: [0.024, 0], labio: [0.04, 0.028, 0.008], dente: { h: 2.1, n: 6 } },
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - w.te);
    // parado: medindo a distância até você
    c.ms += 0.2 * calma; c.mc += 0.1 * calma; c.mw *= 1 - 0.14 * calma; c.o0 *= 1 - 0.07 * calma; c.b1 += 0.12 * calma;
    // sorriso: raro. Só os cantos sobem, e o dente lascado escapa
    const s = w.ri * (1 - w.gar); vai(c, "mc", 0.85, s); vai(c, "mw", 0.7, s); c.mo = Math.max(c.mo, 0.2 * s); c.te = Math.max(c.te, 0.6 * w.ri); c.b0 *= 1 - 0.7 * w.ri; c.b1 = mix(c.b1, 0.42, 0.8 * s); vai(c, "lb", 0.22, s * (c.o0 > 0.2 ? 1 : 0)); c.boch = 0.7 * w.ri; c.mo *= 1 - 0.25 * w.gar;
    // susto: só o olho abre; o resto fica onde estava
    vai(c, "shk", 0.4, w.su); vai(c, "o0", 1.42, w.su); vai(c, "o1", 1.42, w.su); vai(c, "mo", 0, w.su); vai(c, "mr", 0, w.su); vai(c, "mc", 0, w.su); vai(c, "ms", 0, w.su); vai(c, "mw", 0.42, w.su); vai(c, "b0", 0.55, w.su); vai(c, "b1", 0.55, w.su); vai(c, "a0", 0, w.su); vai(c, "a1", 0, w.su);
    // raiva: final de campeonato. Olho estreito e dente cerrado
    vai(c, "o0", 0.66, w.ra); vai(c, "o1", 0.66, w.ra); vai(c, "la", 0.55, w.ra); vai(c, "mo", 0.24, w.ra); vai(c, "te", 1, w.ra); vai(c, "mc", -0.25, w.ra); vai(c, "mw", 0.82, w.ra); vai(c, "a0", -0.6, w.ra); vai(c, "a1", -0.6, w.ra); vai(c, "b0", -0.12, w.ra); vai(c, "b1", -0.12, w.ra);
    // mentira: engole em seco e olha reto demais
    vai(c, "gx", 0, w.me); vai(c, "gy", 0, w.me); vai(c, "o0", 1.22, w.me); vai(c, "o1", 1.22, w.me); vai(c, "b0", 0.5, w.me); vai(c, "b1", 0.5, w.me); vai(c, "a0", 0.45, w.me); vai(c, "a1", 0.45, w.me); vai(c, "mc", -0.12, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.42, w.me); c.aperta = 0.85 * w.me;
    // vergonha: olha para o chão, a boca para dentro
    vai(c, "gx", -0.15, w.ve); vai(c, "gy", -1, w.ve); vai(c, "o0", 0.62, w.ve); vai(c, "o1", 0.62, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "mc", -0.15, w.ve); c.aperta = Math.max(c.aperta, 1 * w.ve); vai(c, "a0", 0.55, w.ve); vai(c, "a1", 0.55, w.ve); c.blush *= 1 - 0.25 * w.ve; },
};
const jeito = cara(ROSTO), base = proprio(ROSTO);
const molde = cabeca({ l: 1.005, cima: 0.995, baixo: 0.995, quina: 0.78, fino: 0.05, de: 0.5, testa: 0.018, boch: [0.022, -0.5, 0.5], queixo: [0.012, -0.95, 0.42], abre: 0.05 });
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } molde(x, y, z, viva, o); };
/** a falha da sobrancelha (corte de trave) e o fio que quase junta as duas; o dente da frente lascado */
const meu: typeof base = { ...base, olhos: (g, d, f0, t, S) => { base.olhos(g, d, f0, t, S); const f = f0 as Cara, ox = f.gx * 0.05, B0 = ROSTO.sobr, b = { ...B0, ...B0.d }, eyeY = d.ey - f.gy * 0.03, by = eyeY + b.y - f.b1 * (b.mov ?? 1) * 0.13, B = S(ROSTO.olho.th + (b.x ?? 0), by);
    g.save(); g.translate(B.x + ox * 0.9, by); g.scale(B.c, 1); g.rotate(f.a1 * 0.55 + (b.cai ?? 0)); g.globalCompositeOperation = "destination-out"; g.lineCap = "butt"; g.lineWidth = 0.017; g.beginPath(); g.moveTo(0.058, -0.034); g.lineTo(0.046, 0.027); g.stroke(); g.restore(); },
  boca: (g, d, f0, t, S) => { base.boca(g, d, f0, t, S); const f = f0 as Cara, b = ROSTO.boca; if (f.mo < 0.07 || f.mr > 0.6) return; const M = S(f.mx * 0.5 + (b.x ?? 0), d.my), cerra = f.te >= 0.75, h = 0.31 * f.mo * mix(1, 1.12, f.mr), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + h * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo), y0 = my - h * (0.5 - 0.42 * f.mc), H = cerra ? h * 0.5 : Math.min(0.075, h * 0.62), x = M.x + f.gx * 0.0425 + 0.004, l = 0.046;
    g.save(); g.beginPath(); g.moveTo(x, y0 - 0.004); g.lineTo(x + l, y0 - 0.004); g.lineTo(x + l * 0.97, y0 + H * 0.55); g.lineTo(x + l * 0.45, y0 + H * 0.62); g.lineTo(x + l * 0.36, y0 + H); g.lineTo(x + 0.002, y0 + H); g.closePath(); if (cerra) { g.beginPath(); g.moveTo(x + l, y0 + H * 0.5); g.lineTo(x + l * 0.42, y0 + H * 0.62); g.lineTo(x + l * 0.36, y0 + H * 1.05); g.lineTo(x + l, y0 + H * 1.05); g.closePath(); g.fillStyle = d.mouth; g.fill(); } else { g.fillStyle = "#fff"; g.fill(); g.lineWidth = 0.009; g.strokeStyle = d.ink; g.stroke(); } g.restore(); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.5 * c.boch} fun={w.ra} z={0.476} n={{ y: -0.125, p: [0.1, 0.1, 0.12], osso: [[0.072, 0.014, 0.0], [0.05, 0.03, 0.034], [0.024, 0.045, 0.06], [-0.002, 0.043, 0.066], [-0.024, 0.052, 0.082], [-0.044, 0.042, 0.066], [-0.051, 0.022, 0]], aresta: 0.9, ol: [0.5, 0.9], torto: 0.014, risco: undefined }} />
  <mesh geometry={GEO.sphL} material={toonM("#ffffff", "skin")} position={[0.012 + 0.09 * Math.sin(desvio(az) * 0.16), -0.062, 0.474]} scale={[0.115, 0.075, 0.1]} />
  <Orelhas lod={lod} o={{ x: 0.53, y: -0.08, s: [0.08, 0.2, 0.15], abano: 0.5 }} />
  {lod < 2 ? <Coisa id="leo" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, proprio: meu } });
