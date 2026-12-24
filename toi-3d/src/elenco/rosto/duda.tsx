// A DUDA · vê o que dá errado antes de todo mundo e ri para dentro. Clarice Lispector (o olho que vê demais, a maçã alta), Nara Leão (a voz para dentro: a boca que quase não abre), Marisa Monte (o olho grande que fala no lugar da boca). Nenhuma é ela: é uma menina de 10 anos que canta escondida.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, sm } from "../../v4/num";
import { G, ell, rrect } from "../../paint";
import { GEO, TM, desenho as textura, toonM } from "../../v4/malha";
import { C_ORELHA, ContornoOrelha, DOBRA_ORELHA, gau } from "../panos";
import { CORPO_DUDA as CORPO } from "../duda-corpo";
import { Forma, Nariz } from "./volume";
import { Cara, LILAS, Olho, Rosto, cara, pesos, proprio, vai } from "./traco";

const antes = CORPO.forma as Forma;
export const ROSTO: Rosto = {
  // o âmbar de antes num olho de criança: redondo, aberto, traço fino, um cílio curto e o canto de fora só um fio mais alto
  olho: { limpo: true, th: 0.345, w: 0.092, h: 0.121, ci: 0.007, co: -0.008, pico: 0, cheio: 0.86, fundo: 1.0, fcheio: 0.95, irx: 0.108, iry: 0.13, cor: "#ffae38", lc: 0.026, lb: 0, cil: [[0.93, 0.03, 0.6]], feliz: [0.8, -0.1], e: { h: 0.118 } },
  sobr: { l: 0.152, g: [0.032, 0.045, 0.015], arco: 0.03, pico: 0.56, y: -0.19, x: 0.02, cor: "#8a5414", e: { y: -0.184 }, d: { arco: 0.036 } },
  boca: { w: 0.96, lw: 0.028, afina: 0.45, x: -0.12, min: 0.045, canto: [0.034, 0], labio: [0.052, 0.034, 0.009], dente: { h: 0.9 } },
  jeito: (c, w) => { const cru = c.mc, mo0 = c.mo, medo = w.su * sm(-0.25, -0.5, cru), su = w.su - medo, grande = su * sm(0.4, 0.9, c.shk), bravo = w.ra * (1 - sm(0, 0.22, cru)), beico = bravo * (1 - sm(0.05, 0.25, mo0)); // pânico não é susto; determinado não é bravo; quem fala com raiva mexe a boca
    const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - w.te) * sm(0.2, 0.5, Math.max(c.o0, c.o1)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - sm(0.15, 0.5, c.mv));
    // parada: segura uma gargalhada. A bochecha sobe e empurra o olho por baixo; a boca é curta, com um canto preso
    c.boch = Math.max(c.boch, 0.62 * calma); c.lb = Math.max(c.lb, 0.3 * calma); c.ms += 0.34 * calma; c.mc += 0.62 * calma; c.mw *= 1 - 0.42 * calma; c.puff = Math.max(c.puff, 0.45 * calma); if (Math.abs(c.gx) < 0.2) c.gx += 0.75 * calma; c.b0 += 0.14 * calma; c.b1 += 0.2 * calma; c.a0 += 0.16 * calma; c.a1 += 0.12 * calma;
    // sorriso pelo nariz: a boca não abre, ondula; quem ri é o olho. Só na gargalhada escapa um pouco
    const riso = w.gar * sm(0.3, 0.1, Math.min(c.o0, c.o1)); vai(c, "mo", 0.42 * sm(0.75, 1, riso), sm(0.1, 0.45, riso)); c.mv = Math.max(c.mv, 0.34 * w.ri * (1 - sm(0.75, 1, w.gar))); c.ms += 0.4 * w.ri * (1 - w.gar); c.mc *= 1 - 0.12 * w.ri; c.puff = Math.max(c.puff, 0.6 * sm(0.2, 0.6, riso) * (1 - sm(0.8, 1, riso))); c.mw *= 1 - 0.25 * riso; if (Math.min(c.o0, c.o1) > 0.1) { vai(c, "lb", 0.34, w.ri); c.o0 *= 1 - 0.1 * w.ri; c.o1 *= 1 - 0.1 * w.ri; } c.a0 += 0.25 * w.ri; c.a1 += 0.25 * w.ri;
    // tédio: a pálpebra cai para fora, não para dentro: ela está longe, não brava
    const te = w.te * (1 - w.me) * (1 - w.ve) * (1 - w.ri) * (1 - sm(0.1, 0.4, Math.abs(c.la))); vai(c, "la", -0.34, te); c.a0 += 0.3 * te; c.a1 += 0.3 * te; c.b0 += 0.12 * te; c.b1 += 0.12 * te;
    // susto: só o olho
    vai(c, "shk", 0.36 + 0.08 * medo, w.su); vai(c, "o0", 1.28, w.su); vai(c, "o1", 1.28, w.su); vai(c, "mo", 0.17, su); vai(c, "mr", 1, su); vai(c, "mw", 0.36, su); vai(c, "mc", 0, su); vai(c, "b0", 0.8, w.su); vai(c, "b1", 0.95, w.su);
    // raiva: não discute; olha de lado, por baixo da sobrancelha
    vai(c, "gx", 0.95, bravo); vai(c, "o0", 0.72, bravo); vai(c, "o1", 0.72, bravo); vai(c, "la", 0.6, bravo); vai(c, "b0", -0.75, bravo); vai(c, "b1", -0.75, bravo); vai(c, "a0", -0.6, bravo); vai(c, "a1", -0.6, bravo); vai(c, "mc", -0.4, beico); vai(c, "ms", -0.35, beico); vai(c, "mw", 0.5, beico);
    // mentira: dá de ombros com a boca
    c.beico = w.me; vai(c, "mc", -0.55, w.me); vai(c, "mw", 0.78, w.me); vai(c, "ms", 0.12, w.me); vai(c, "gx", 1, w.me); vai(c, "gy", 0.5, w.me); vai(c, "o0", 0.86, w.me); vai(c, "o1", 0.86, w.me); vai(c, "b0", 0.5, w.me); vai(c, "b1", 0.6, w.me); vai(c, "a0", 0, w.me); vai(c, "a1", 0, w.me);
    // vergonha: olho no chão e morde o lábio
    (c as any).morde = w.ve; vai(c, "mv", 0, w.ve); vai(c, "mc", 0.12, w.ve); vai(c, "ms", 0.3, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "gx", -0.35, w.ve); vai(c, "gy", -1, w.ve); vai(c, "o0", 0.74, w.ve); vai(c, "o1", 0.74, w.ve); vai(c, "la", -0.22, w.ve); vai(c, "b0", 0.1, w.ve); vai(c, "b1", 0.1, w.ve);
    // dente cerrado (pânico, dor, fúria): a boca não vira grade
    const cerra = sm(0.72, 0.9, c.te) * sm(0.2, 0.4, c.mo) * sm(0.1, -0.2, c.mc); vai(c, "mc", -0.16, cerra); c.mo *= 1 - 0.3 * cerra; c.mw *= 1 - 0.1 * cerra; },
};
const jeito = cara(ROSTO), B = ROSTO.boca, O = ROSTO.olho;
/** o traço de cima só engrossa quando a pálpebra desce; a covinha só vem com o canto que sobe; o beiço, com o dar de ombros */
const agora = (f: Cara): Rosto => { const cov = 0.034 * sm(0.1, 0.3, f.mc) * (1 - sm(0.4, 0.8, f.mv)); return { ...ROSTO, olho: { ...O, lc: mix(0.011, O.lc, Math.max(sm(0.9, 0.7, Math.min(f.o0, f.o1)), sm(0.1, 0.45, Math.abs(f.la)))) }, boca: { ...B, canto: cov > 0.004 ? [cov, 0] : undefined, labio: [mix(0.052, 0.08, f.beico), 0.034, 0.009] } }; };
const morro = (u: number, pico: number, cheio: number) => { const v = cl(u < pico ? (u + 1) / (pico + 1.0001) : (1 - u) / (1.0001 - pico)); return Math.pow(cl(1 - (1 - v) ** 2), mix(1.05, 0.42, cheio)); };
/** a íris de âmbar dela, com a pupila à mostra (o olho de todos é escuro inteiro) */
const ambar = (g: G, o: Olho, s: number, f: Cara, x: number, y: number, c: number, a: number) => { const w = o.w * f.es * (1 + 0.14 * f.shk), h = o.h * f.es * (1 + 0.75 * Math.max(0, a - 1)) * (1 + 0.16 * f.shk), A = Math.min(1, a), L = (u: number) => mix(o.ci, o.co, (u + 1) / 2), bot = (u: number) => L(u) + h * o.fundo * Math.pow(Math.max(0, 1 - u * u), mix(1, 0.5, o.fcheio ?? 0.5)) * (1 - 1.65 * f.lb) - h * 0.12 * f.lb * (1 - u * u), alto = (u: number) => L(u) - h * morro(u, o.pico, o.cheio), top = (u: number) => Math.min(bot(u), bot(u) + (alto(u) - bot(u)) * A - f.la * u * h * 0.5 * A);
  g.save(); g.translate(x, y); g.scale(c * s, 1); g.beginPath(); for (let i = 0; i <= 28; i++) { const u = -1 + i / 14; g.lineTo(u * w, Math.min(bot(u), top(u) + 0.006)); } for (let i = 28; i >= 0; i--) { const u = -1 + i / 14; g.lineTo(u * w, bot(u)); } g.closePath(); g.clip(); g.scale(s, 1);
  const k = mix(1, 0.42, f.shk / 0.5), rx = 0.086 * f.es, ry = 0.122 * f.es, hx = f.gx * rx * 0.36, hy = -f.gy * ry * 0.24 + 0.004, gr = g.createLinearGradient(0, hy - ry * 0.9 * k, 0, hy + ry * 0.98 * k); gr.addColorStop(0, "#0d0710"); gr.addColorStop(0.42, "#2a1210"); gr.addColorStop(0.7, "#b8640f"); gr.addColorStop(1, "#ffc650");
  g.fillStyle = "#fff"; g.fillRect(-0.3, -0.4, 0.6, 0.8); g.fillStyle = gr; g.beginPath(); ell(g, hx * mix(0.3, 1, cl(f.shk * 3)), hy, mix(0.112, rx, cl(f.shk * 3)) * mix(1, 0.8, f.shk), mix(0.15, ry, cl(f.shk * 3)) * mix(1, 0.8, f.shk)); g.fill();
  g.fillStyle = "#120a16"; g.beginPath(); ell(g, hx, hy + ry * 0.04, rx * 0.5 * k, ry * 0.56 * k); g.fill(); if (f.fire > 0.05) { g.globalAlpha = f.fire; g.fillStyle = "#ff6a1a"; g.beginPath(); ell(g, hx, hy + ry * 0.3, rx * 0.4, ry * 0.5); g.fill(); g.globalAlpha = 1; }
  g.fillStyle = "#ffffff"; g.beginPath(); ell(g, hx - rx * 0.27, hy - ry * 0.3, rx * 0.38, ry * 0.26, -0.35); g.fill(); g.beginPath(); ell(g, hx + rx * 0.36, hy + ry * 0.24, rx * 0.16, rx * 0.16); g.fill(); g.fillStyle = "rgba(255,240,190,0.5)"; g.beginPath(); ell(g, hx * 0.6, hy + ry * 0.74, rx * 0.46, ry * 0.1); g.fill();
  if (f.tears > 0.05) { g.fillStyle = `rgba(150,215,255,${0.75 * f.tears})`; g.beginPath(); ell(g, 0, bot(0), w * 1.1, h * 0.55); g.fill(); g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); ell(g, w * 0.2, bot(0) - h * 0.2, w * 0.2, w * 0.1); g.fill(); }
  g.restore(); };
const desenho: Proprio = { cores: [ROSTO.olho.cor, ROSTO.sobr.cor], jeito,
  olhos: (g, d, f0, t, S) => { const f = f0 as Cara, boch = f.boch, eyeY = d.ey - f.gy * 0.03, ox = f.gx * 0.05;
    g.save(); g.globalCompositeOperation = "destination-over"; for (const s of [-1, 1]) { const y = 0.19 - 0.025 * boch, q = S(s * 0.6, y), k = 0.38 * (1 + 0.35 * boch + 0.7 * f.blush) * (1 - 0.6 * f.gloom); g.save(); g.translate(q.x + ox * 0.4, y); g.scale(q.c * 0.125 * (1 + 0.12 * boch), 0.072); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, `rgba(255,118,142,${k})`); r.addColorStop(0.45, `rgba(255,128,150,${k * 0.72})`); r.addColorStop(1, "rgba(255,140,160,0)"); g.fillStyle = r; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill(); g.restore(); } g.restore();
    proprio(agora(f)).olhos(g, d, f, t, S);
    for (const s of [-1, 1]) { const o = { ...O, ...((s < 0 ? O.e : O.d) ?? {}) }, a = s < 0 ? f.o0 : f.o1, E = S(s * o.th, eyeY); if (a >= 0.1 && f.shk < 0.5) ambar(g, o, s, f, E.x + ox - s * f.cv * 0.052, eyeY, Math.max(0.25, E.c * (1 - 0.14 * f.gx * s)), a); }
    // a falha na sobrancelha: apaga um risco (a pele aparece por baixo)
    const b = { ...ROSTO.sobr, ...ROSTO.sobr.e }, by = eyeY + b.y - f.b0 * 0.13, q = S(-(O.th + (b.x ?? 0)), by); g.save(); g.translate(q.x + ox * 0.9, by); g.scale(-q.c, 1); g.rotate(f.a0 * 0.55); g.globalCompositeOperation = "destination-out"; g.lineCap = "butt"; g.lineWidth = 0.013; g.strokeStyle = "#000"; g.beginPath(); g.moveTo(0.026, 0.012); g.lineTo(0.036, -0.062); g.stroke(); g.restore(); },
  boca: (g, d, f0, t, S) => { const f = f0 as Cara; proprio(agora(f)).boca(g, d, f, t, S); const k = (f as any).morde ?? 0; if (k < 0.05) return; // os dois dentes de cima no lábio de baixo
    const M = S(f.mx * 0.5 + (B.x ?? 0), d.my), y = d.my + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + f.mc * 0.022; g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, y); g.scale(M.c, 1); for (const s of [0, 1]) { g.fillStyle = "#fff"; g.strokeStyle = d.ink; g.lineWidth = 0.01; g.beginPath(); rrect(g, -0.028 + s * 0.028, 0.004, 0.028, 0.034 * k, 0.007); g.fill(); g.stroke(); } g.restore(); } };
let ult: Pose | undefined, sai: Pose; const de = (p: Pose) => { if (p !== ult) { ult = p; sai = { ...p, ...jeito(p) } as Pose; } return sai; };
/** a cabeça de sempre, com a maçã alta desenhada e o queixo um pouco mais fino */
const forma: Forma = (x, y, z, p0, o) => { const p = de(p0); antes(x, y, z, p, o); const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl((p as unknown as Cara).boch), m = 0.016 * (0.7 + ri) * (gau(az - 0.92, 0.28) + gau(az + 0.92, 0.28)) * gau(el + 0.24 - 0.1 * ri, 0.18); o[0] *= 1 + 2 * m - 0.03 * sm(0.4, 0.95, t); o[2] *= 1 + 1.2 * m; };
const canudoT = textura("canudo-duda", 0.4, 1, 260, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.2, -0.5, 0.4, 1); g.strokeStyle = "#38b45a"; g.lineWidth = 0.07; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(-0.24, i * 0.16 - 0.5); g.lineTo(0.24, i * 0.16 - 0.34); g.stroke(); } });
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, sx, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} z={0.408} ri={c.boch} fun={0.6 * w.ra} n={{ y: -0.112, p: [0.094, 0.08, 0.165], sobe: 0.34, ol: [0, 0.85], risco: [0.03, 0.006], torto: 0.003 }} />
  <group position={[-0.512, -0.06, -0.01]} rotation={[0.05, -0.36, -0.12]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.07, 0.2, 0.145]} ol={0.85} />{lod < 2 ? <ContornoOrelha s={[0.07, 0.2, 0.145]} /> : null}{lod < 2 ? <mesh geometry={DOBRA_ORELHA} material={toonM(LILAS)} position={[-0.034, 0.008, 0.004]} rotation={C_ORELHA} scale={[0.075, 0.11, 0.12]} /> : null}</group>
  {lod < 2 ? <group position={[-0.545, 0.075, 0.0]} rotation={[1.18 + 0.1 * sx, 0.1, 0.02]}><TM geo={GEO.cyl} c="#ffffff" mat={toonM("#ffffff", "body", canudoT)} s={[0.036, 0.42, 0.036]} ol={0.55} /><group position={[0, 0.235, -0.006]} rotation={[0.5, 0, 0]}><TM geo={GEO.sphL} c="#e9f7ea" s={[0.058, 0.075, 0.016]} ol={0.5} />{[-0.012, 0.014].map((y) => <mesh key={y} geometry={GEO.capo} material={toonM("#7aa886")} position={[0, y, 0.007]} rotation={[0, 0, Math.PI / 2 + y * 9]} scale={[0.007, 0.022, 0.006]} />)}</group></group> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, amendoa: false, proprio: desenho } });
