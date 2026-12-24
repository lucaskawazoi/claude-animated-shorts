// O DAVI · ri antes de a piada acabar, porque já gostou de você. Lázaro Ramos (o olho que ri antes da boca), Seu Jorge (o maxilar), Gilberto Gil (o sorriso que ocupa o rosto todo).
// Nenhum é ele. A boca dele nunca está fechada de verdade: está segurando a risada.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { Nariz, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const forma = cabeca({ l: 0.97, cima: 1.02, baixo: 1.06, z: 0.98, fino: 0.02, de: 0.3, quina: 0.92, abre: 0.05 });
export const ROSTO: Rosto = {
  olho: { th: 0.365, w: 0.1, h: 0.124, ci: 0.014, co: 0.012, pico: 0.02, cheio: 1, fundo: 0.8, fcheio: 0.95, irx: 0.079, iry: 0.112, ix: -0.04, iy: 0.002, cor: "#a4562a", lc: 0.029, lb: 0, rabo: [0.012, 0.006], feliz: [1.05, 0.12] },
  sobr: { l: 0.15, g: [0.036, 0.05, 0.024], arco: 0.024, pico: 0.5, y: -0.202, x: 0.0, cai: 0.05, cor: "#1f1830", mov: 0.9, e: { y: -0.212 }, d: { y: -0.196, cai: 0.08 } },
  boca: { w: 1.12, lw: 0.029, afina: 0.45, y: 0.01, labio: [0.05, 0.034, 0.009], canto: [0.042, 0], dente: { h: 1.15, n: 6, vao: 0.026 }, gengiva: 0.7 },
  linhas: [{ w: 0.0095, p: [[0.0, 0.402], [0.006, 0.42], [0.0, 0.44]], q: (f) => 1 - cl(f.mo * 2) }], // o furo do queixo
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve), aberto = sm(0.1, 0.4, Math.min(c.o0, c.o1));
    // parado: segurando a risada, um canto já foi
    c.mc += 0.62 * calma; c.ms += 0.16 * calma; c.b0 += 0.12 * calma; vai(c, "lb", 0.14, calma * aberto);
    // sorriso: o maior da turma
    vai(c, "mo", 0.5, w.ri * (1 - w.gar)); vai(c, "te", 0.62, w.ri * (1 - w.gar)); vai(c, "mw", 0.98, w.ri); vai(c, "mc", 1, w.ri); c.b0 += 0.4 * w.ri * (1 - w.gar); c.b1 += 0.3 * w.ri * (1 - w.gar); vai(c, "lb", 0.42, w.ri * aberto); c.boch = w.ri;
    // susto: ri junto
    vai(c, "shk", 0.36, w.su); vai(c, "mo", 0.68, w.su); vai(c, "mr", 0.12, w.su); vai(c, "mc", 0.72, w.su); vai(c, "te", 0.5, w.su); vai(c, "mw", 0.72, w.su);
    // raiva: não combina com ele. Franze, a boca vira bico e o olho enche de água
    vai(c, "la", 0.34, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra); vai(c, "a0", -0.72, w.ra); vai(c, "a1", -0.72, w.ra); vai(c, "b0", -0.3, w.ra); vai(c, "b1", -0.3, w.ra); vai(c, "mw", 0.34, w.ra); vai(c, "mc", -0.95, w.ra); vai(c, "beico", 1, w.ra); c.tears = Math.max(c.tears, 0.32 * w.ra); c.vein *= 1 - w.ra; vai(c, "mo", 0, w.ra); vai(c, "te", 0, w.ra);
    // mentira: os dentes aparecem e ele olha para o outro lado para não rir
    c.mostra = 0.95 * w.me; vai(c, "mw", 0.82, w.me); vai(c, "mc", 0.9, w.me); vai(c, "ms", -0.35, w.me); vai(c, "gx", 1.1, w.me); vai(c, "gy", 0.35, w.me); vai(c, "b0", 0.9, w.me); vai(c, "b1", 0.35, w.me); vai(c, "a0", 0.45, w.me); vai(c, "a1", 0.45, w.me); vai(c, "lb", 0.3, w.me);
    // vergonha: dentes de baixo à mostra, sobrancelha em telhado
    vai(c, "mv", 0, w.ve); vai(c, "mo", 0.3, w.ve); vai(c, "mw", 0.72, w.ve); vai(c, "mc", -0.05, w.ve); vai(c, "te", 0, w.ve); vai(c, "li", 0, w.ve); vai(c, "a0", 0.9, w.ve); vai(c, "a1", 0.9, w.ve); vai(c, "b0", 0.35, w.ve); vai(c, "b1", 0.35, w.ve); },
};
const jeito = cara(ROSTO), P = proprio(ROSTO);
/** só na vergonha aparecem os dentes de baixo */
const boca: typeof P.boca = (g, d, f, t, S) => { const v = pesos(f).ve; return v < 0.02 ? P.boca(g, d, f, t, S) : proprio({ ...ROSTO, boca: { ...ROSTO.boca, labio: undefined, dente: { ...ROSTO.boca.dente, baixo: 1.35 * v, h: mix(1.15, 0, v) } } }).boca(g, d, f, t, S); };
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} cor={d?.skin ?? "#ffffff"} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.108, p: [0.118, 0.095, 0.1], sobe: 0.1, ol: [0.36, 0.88], risco: [0.038, 0.006] }} />
  {lod < 2 ? <Coisa id="davi" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, proprio: { ...P, boca } } });
