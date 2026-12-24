// BRENO, o talento · tudo sai bonito de primeira, e ele finge que nem ensaiou. Rodrigo Santoro (o olho amendoado de pálpebra mole), Cazuza (a boca larga e o riso alto, de lado), Evandro Mesquita (a franja de quem acabou de sair do mar).
// Nenhum é ele: de cada um, um traço só. O rosto escorre inteiro para o mesmo lado: franja, sobrancelha, boca. O queixo vai para o outro, para não cair. Quase um bigode, penteado: seis fios claros.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, sm } from "../../v4/num";
import { Fio } from "../../pecas/cabelo";
import { Couro, Fio as Mexa, Tufo, cascoG, linhaCurta, pele } from "../cabelo/topo";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "./traco";

const forma: Forma = cabeca({ l: 0.935, cima: 1.03, baixo: 1.12, z: 0.985, fino: 0.13, de: 0.1, quina: 0.42, maca: [0.01, -0.16], queixo: [0.016, -0.98, 0.42], abre: 0.055, torto: 0.028 });
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.315, y: 0.01, w: 0.096, h: 0.1, ci: 0.004, co: 0.002, pico: -0.05, cheio: 0.94, fundo: 0.88, fcheio: 0.92, irx: 0.071, iry: 0.096, ix: 0, iy: 0.002, cor: "#1f8fa6", lc: 0.037, lb: 0.006, feliz: [0.85, 0.16] },
  sobr: { l: 0.19, g: [0.044, 0.05, 0.02], arco: 0.02, pico: 0.58, y: -0.16, x: 0.012, cai: 0.03, cor: "#74401c", mov: 0.6, d: { y: -0.184, arco: 0.03, cai: -0.04 } },
  boca: { w: 1.02, lw: 0.027, afina: 0.45, x: 0.024, y: 0.05, labio: [0.046, 0.05, 0.0095], dente: { h: 1.6, n: 6 } },
  rubor: [0.66, 0.2, 0.09, 0.052, 0.16],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te), cala = 1 - sm(0.08, 0.3, c.mo);
    // parado: posando para uma foto que ninguém está tirando
    c.mc += 0.34 * calma; c.ms += 0.5 * calma; c.mw *= 1 - 0.04 * calma; if (c.o0 > 0.1) c.o0 *= 1 - 0.12 * calma; if (c.o1 > 0.1) c.o1 *= 1 - 0.05 * calma; c.b1 += 0.3 * calma; c.b0 -= 0.1 * calma;
    // sorriso: «até que enfim». Abre alto e de lado, um olho aperta antes do outro
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.34 * abre); vai(c, "te", 0.6, abre); vai(c, "mw", 0.86, abre); vai(c, "ms", 0.55, abre); vai(c, "lb", 0.25, w.ri * sm(0.1, 0.4, c.o0)); if (c.o0 > 0.1) c.o0 *= 1 - 0.2 * abre; c.b1 += 0.4 * w.ri; c.ms += 0.3 * w.gar; c.mo *= 1 - 0.1 * w.gar;
    // susto: a pose desmonta. A boca cai para um lado, uma sobrancelha vai embora sozinha
    vai(c, "mo", 0.5, w.su); vai(c, "mr", 0.35, w.su); vai(c, "ms", -0.7, w.su); vai(c, "mw", 0.6, w.su); vai(c, "mc", -0.3, w.su); vai(c, "b0", 0.5, w.su); vai(c, "b1", 1.15, w.su); vai(c, "a0", 0.6, w.su); vai(c, "a1", 0.1, w.su);
    // raiva: bico de lado, e a sobrancelha comprida vira flecha
    vai(c, "o0", 0.72, ra); vai(c, "o1", 0.78, ra); vai(c, "la", 0.7, ra); vai(c, "a0", -0.8, ra); vai(c, "a1", -0.95, ra); vai(c, "b0", -0.35, ra); vai(c, "b1", -0.5, ra); vai(c, "mw", 0.5, ra * cala); vai(c, "mc", -0.62, ra * cala); vai(c, "ms", -0.6, ra * cala); c.mx += 0.1 * ra; c.beico = Math.max(c.beico, 0.9 * ra);
    // mentira («nem ensaiei»): assobia olhando a paisagem, e o bigode levanta sozinho
    vai(c, "gx", 0.85, w.me); vai(c, "gy", 0.45, w.me); vai(c, "o0", 0.9, w.me); vai(c, "o1", 0.95, w.me); vai(c, "b0", 0.35, w.me); vai(c, "b1", 0.95, w.me); vai(c, "mo", 0.12, w.me * cala); vai(c, "mr", 1, w.me * cala); vai(c, "mw", 0.42, w.me * cala); vai(c, "ms", 0, w.me); vai(c, "mc", 0, w.me * cala); c.mx += 0.14 * w.me;
    // vergonha: sem pose nenhuma, com treze anos
    vai(c, "gx", -0.75, w.ve); vai(c, "gy", -0.5, w.ve); vai(c, "o0", 0.86, w.ve); vai(c, "o1", 0.86, w.ve); vai(c, "mv", 0, w.ve); c.mostra = 0.85 * w.ve; vai(c, "mc", 0.15, w.ve); vai(c, "ms", -0.3, w.ve); vai(c, "mw", 0.62, w.ve); vai(c, "a0", 0.9, w.ve); vai(c, "a1", 0.9, w.ve); },
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO);
/** os mesmos fios durante a careta, em repouso */
const fiosCareta: Proprio["marcas"] = (g, d, f, t, S) => { P0.marcas!(g, d, f, t, S); g.lineCap = "round"; g.strokeStyle = "#c08a48"; g.lineWidth = 0.0082; const y = d.my + ROSTO.boca.y! - 0.088; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 0.044 + 0.021 * i; g.beginPath(); g.moveTo(s * x, y); g.quadraticCurveTo(s * (x + 0.011), y + 0.004, s * (x + 0.021), y + 0.019 - 0.003 * i); g.stroke(); } };
/** quase um bigode: três fios claros em cada canto, penteados para fora. No susto e na mentira eles levantam. O meio, embaixo do nariz, fica limpo */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, w = pesos(f0), b = ROSTO.boca, M = S(f.mx * 0.5 + (b.x ?? 0), d.my), h = 0.31 * f.mo * (1 + 0.12 * f.mr), W = Math.max(0.05, 0.2 * f.mw * b.w * (1 - 0.45 * f.mr)), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + h * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo), arma = Math.max(w.su, w.me);
  const meio = f.mo < 0.07 ? 0.022 * f.mc - 0.03 * f.mostra : -h * (0.5 - 0.42 * f.mc); g.save(); g.translate(M.x + f.gx * 0.0425, my); g.scale(M.c, 1); g.lineCap = "round"; g.strokeStyle = "#c08a48"; g.lineWidth = 0.0082;
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 0.044 + 0.021 * i, u = Math.min(1, x / W) ** 1.7, canto = -0.055 * f.mc + (s < 0 ? 0.045 : -0.06) * f.ms - 0.12 * h * f.mc, y0 = meio * (1 - u) + canto * u, y = y0 + (Math.min(y0, meio * 1.1) - y0) * arma * sm(0.05, 0.2, f.mo) - 0.042, l = 0.03 - 0.002 * i, an = 0.75 - 1.45 * arma - 0.14 * i + cl((canto * 1.3) / W, -1, 0.3); g.beginPath(); g.moveTo(s * x, y); g.quadraticCurveTo(s * (x + Math.cos(an) * l * 0.55), y + Math.sin(an) * l * 0.3, s * (x + Math.cos(an) * l), y + Math.sin(an) * l); g.stroke(); }
  g.restore(); };

// ---------------- o cabelo: uma onda só, que nasce num lado e cai do outro ----------------
/** a risca sobe um pouco do lado curto, para a beirada ficar embaixo da mecha */
const R0 = linhaCurta({ testa: 0.84, costeleta: -0.04, nuca: -0.5 }), linha = (az: number) => R0(az) + 0.12 * Math.exp(-(((az - 0.66) / 0.24) ** 2));
const COURO = { polo: [0.66, 1.14] as [number, number], linha, n: 26, alto: 0.034, relevo: 0.014, ponta: 0.08, sem: 5, onda: 0.04, cheio: (a: number, e: number) => 0.025 * Math.max(0, -Math.sin(a)) * sm(0.1, 0.7, e) };
const MECHAS: Mexa[] = [
  // a franja: uma onda que sai da risca, passa por cima da testa e quebra fora da cabeça, sempre para o mesmo lado
  [[[0.66, 1.02, -0.015], [0.3, 1.08, 0.12], [-0.38, 0.98, 0.18], [-0.88, 0.68, 0.165], [-1.12, 0.38, 0.125], [-1.2, 0.14, 0.14]], 0.27, { th: 0.09, ponta: "cheia", b: 0.7 }],
  [[[0.66, 0.92, -0.015], [0.32, 0.96, 0.105], [-0.2, 0.8, 0.145], [-0.64, 0.5, 0.115], [-0.88, 0.2, 0.075], [-0.9, -0.04, 0.09]], 0.2, { th: 0.07, ponta: "cheia", b: 0.8 }],
  [[[0.66, 0.84, -0.015], [0.4, 0.88, 0.08], [0.06, 0.72, 0.11], [-0.28, 0.52, 0.085], [-0.5, 0.33, 0.06]], 0.16, { th: 0.055, ponta: "cheia", b: 0.8 }],
  // a que ele sopra
  [[[0.58, 0.88, 0.02], [0.38, 0.86, 0.1], [0.14, 0.66, 0.125], [0.0, 0.42, 0.09], [0.06, 0.22, 0.085]], 0.058, { th: 0.024, b: 1.8, ol: 0.75 }],
  // o alto: a onda continua para trás
  [[[0.62, 1.14, -0.015], [0.0, 1.38, 0.1], [-1.3, 1.22, 0.14], [-1.75, 0.84, 0.11], [-1.86, 0.5, 0.075]], 0.29, { th: 0.085, ponta: "cheia", b: 0.4 }],
  [[[0.7, 1.2, -0.015], [2.2, 1.44, 0.08], [-2.6, 1.14, 0.09], [-2.5, 0.72, 0.05]], 0.28, { th: 0.075, ponta: "cheia", b: 0.4 }],
  // o outro lado: curto, passado com a mão para trás
  [[[0.72, 0.94, -0.012], [0.88, 0.82, 0.04], [1.04, 0.58, 0.036], [1.14, 0.34, 0.018]], 0.14, { th: 0.04, ponta: "cheia", b: 0.25 }],
  [[[0.7, 1.02, -0.015], [0.98, 0.95, 0.055], [1.28, 0.7, 0.05], [1.54, 0.44, 0.03]], 0.19, { th: 0.055, ponta: "cheia", b: 0.3 }],
  [[[0.74, 1.12, -0.015], [1.32, 1.1, 0.06], [1.78, 0.8, 0.055], [2.06, 0.46, 0.03]], 0.21, { th: 0.06, ponta: "cheia", b: 0.3 }],
  // o rabinho da nuca, que ele jura que foi sem querer
  [[[3.06, -0.18, -0.005], [3.04, -0.42, 0.036], [2.86, -0.62, 0.07]], 0.13, { th: 0.045, ponta: "cheia", b: 0.6 }], [[[-2.72, -0.16, -0.005], [-2.78, -0.4, 0.034], [-2.98, -0.58, 0.06]], 0.12, { th: 0.045, ponta: "cheia", b: 0.6 }],
];
export const CabeloBreno: React.FC<any> = ({ sx, sz, tu, lod }: { sx: number; sz: number; tu: number; lod: number }) => { const c = React.useContext(Fio) || "#a8662c", S = pele({ pessoa: { forma } } as unknown as Def), sus = cl(tu, -0.3, 1.2);
  return (<><Couro g={cascoG("breno", S, COURO)} c={c} lod={lod} />{(lod > 1 ? MECHAS.filter((_, i) => i !== 3 && i < 9) : MECHAS).map(([P, w, o = {}], i) => { const b = o.b ?? 0.5; return <Tufo key={i} S={S} P={P} w={w} th={o.th} ponta={o.ponta} ol={o.ol} c={c} lod={lod} bal={[sx * 0.3 * b, 0.13 * sus * b, sz * 0.22 * b]} />; })}</>); };

// ---------------- vestir ----------------
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.5 * c.boch} fun={0.8 * w.ra} z={0.478} n={{ y: -0.112, p: [0.07, 0.3, 0.1], osso: [[0.14, 0.011, 0], [0.09, 0.017, 0.02], [0.045, 0.023, 0.04], [0.01, 0.03, 0.064], [-0.016, 0.034, 0.075], [-0.04, 0.032, 0.071], [-0.058, 0.022, 0.042], [-0.06, 0.01, 0]], aresta: 1, ol: [0.7, 0.9], risco: [0.026, 0.0068] }} />
  <Orelhas lod={lod} o={{ x: 0.48, y: -0.06, s: [0.075, 0.2, 0.15], abano: 0.35 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras, Cabelo: (p: any) => <CabeloBreno {...p} /> }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: undefined, stache: undefined, blush: 0, proprio: { ...P0, boca, marcas: fiosCareta } } });
