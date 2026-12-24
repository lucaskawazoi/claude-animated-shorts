// O TEO · vê a vida pela tela e narra tudo como final de campeonato. Gustavo Kuerten (o sorriso torto e o rosto comprido), Mazzaropi (o riso sem maldade), Galvão Bueno (a sobrancelha que narra sozinha). Nenhum é ele: é o amigo alto, de 10 anos, com dentes grandes demais para a boca.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { PI, cl, mix, sm } from "../../v4/num";
import { ell } from "../../paint";
import { GEO, TM, toonM } from "../../v4/malha";
import { ContornoOrelha, Dobra, gau } from "../panos";
import { CORPO } from "../teo-corpo";
import { Forma, Nariz } from "./volume";
import { Cara, LILAS, Rosto, cara, pesos, proprio, vai } from "./traco";

const antes = CORPO.forma as Forma;
export const ROSTO: Rosto = {
  // o olho de antes: oval escuro, castanho no fundo; o da direita um fio maior
  olho: { th: 0.335, w: 0.078, h: 0.062, ci: -0.046, co: -0.04, pico: 0, cheio: 0.95, fundo: 2.55, fcheio: 1, irx: 0.078, iry: 0.12, iy: 0.004, cor: "#8a4a1a", lc: 0.028, lb: 0, limpo: true, feliz: [1.7, 0.18], d: { h: 0.066 } },
  // sobrancelha de narrador: grossa, e a da direita vive um andar acima
  sobr: { l: 0.162, g: [0.04, 0.062, 0.022], arco: 0.034, pico: 0.52, cai: 0.1, y: -0.17, x: 0.02, cor: "#4a2611", e: { arco: 0.026, y: -0.165 }, d: { y: -0.179, l: 0.168 } },
  boca: { w: 1.08, lw: 0.03, afina: 0.35, x: 0.03, canto: [0.034, 0], labio: [0.056, 0.04, 0.009], dente: { h: 1.0, n: 5, coelho: 0.24, vao: 0.004 } },
  jeito: (c, w) => { const cru = c.mc, mo0 = c.mo, medo = w.su * sm(-0.25, -0.5, cru), su = w.su - medo, grande = su * sm(0.4, 0.9, c.shk), bravo = w.ra * (1 - sm(0, 0.22, cru)), beico = bravo * (1 - sm(0.05, 0.25, mo0)); // pânico não é susto; determinado não é bravo; quem fala com raiva mexe a boca
    const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - w.te) * sm(0.2, 0.5, Math.max(c.o0, c.o1)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - sm(0.15, 0.5, c.mv));
    // parado: a boca fica aberta num canto, pronta para narrar
    const reto = calma * (1 - sm(0.1, 0.35, Math.abs(c.ms))); c.ms += 0.58 * reto; c.mc += 0.42 * reto; c.b1 += 0.06 * calma; c.a1 += 0.06 * calma; (c as any).fresta = reto * (1 - sm(0.02, 0.07, mo0));
    // quando fala, uma sobrancelha fala junto
    c.b1 += 0.35 * sm(0.1, 0.5, mo0) * (1 - w.su) * (1 - w.ra);
    // sorriso torto, com dente
    const solta = sm(0.5, 0.86, w.ri); c.ms = mix(c.ms, 0.72 - 0.25 * w.gar, solta); c.my += 0.25 * w.gar; c.mo += 0.42 * solta * Math.max(0, 1 - c.mo) ** 1.5; c.te = Math.max(c.te, 0.65 * solta); c.mw *= 1 + 0.22 * solta * (1 - 0.8 * w.gar); if (c.o1 > 0.1) { vai(c, "o1", 0.88, solta); vai(c, "lb", 0.26, solta); } c.b0 -= 0.12 * solta; c.b1 += 0.02 * solta; c.a0 += 0.1 * solta; c.a1 += 0.1 * solta;
    // susto: narra. Boca redonda enorme, sobrancelha no boné
    vai(c, "shk", 0.3 + 0.12 * medo, w.su); vai(c, "o0", 1.22, w.su); vai(c, "o1", 1.22, w.su); vai(c, "mo", 0.95, grande); vai(c, "mr", 1, su); vai(c, "mw", 0.98, su); vai(c, "mc", 0.1, su); vai(c, "ms", 0, su); vai(c, "te", 0, su); vai(c, "my", 0.25, grande); vai(c, "b0", 0.7, w.su); vai(c, "b1", 0.85, w.su); vai(c, "a0", 0.3, w.su); vai(c, "a1", 0.3, w.su);
    // raiva: não briga, se ofende. Beiço, e o olho vai embora
    c.beico = beico; vai(c, "mc", -0.75, beico); vai(c, "mw", 0.5, beico); vai(c, "ms", -0.25, beico); vai(c, "gx", -0.75, bravo); vai(c, "o0", 0.8, bravo); vai(c, "o1", 0.8, bravo); vai(c, "la", 0.6, bravo); c.b1 += 0.25 * bravo;
    // mentira: sorri de lado e confere a prancheta
    vai(c, "ms", 0.88, w.me); vai(c, "mc", 0.8, w.me); vai(c, "mw", 0.72, w.me); vai(c, "gx", -0.5, w.me); vai(c, "gy", -1, w.me); vai(c, "o0", 0.78, w.me); vai(c, "o1", 0.78, w.me); vai(c, "b0", -0.15, w.me); vai(c, "b1", 0.2, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.2, w.me);
    // vergonha: aperta os dentes e olha para o lado
    c.mostra = w.ve; vai(c, "mv", 0, w.ve); vai(c, "mc", 0.12, w.ve); vai(c, "ms", 0, w.ve); vai(c, "mw", 0.6, w.ve); vai(c, "gx", -0.95, w.ve); vai(c, "gy", 0, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); vai(c, "b0", 0.25, w.ve); vai(c, "b1", 0.25, w.ve);
    // dente cerrado (pânico, dor, fúria): a boca não vira grade
    const cerra = sm(0.72, 0.9, c.te) * sm(0.2, 0.4, c.mo) * sm(0.1, -0.2, c.mc); vai(c, "mc", -0.16, cerra); c.mo *= 1 - 0.3 * cerra; c.mw *= 1 - 0.1 * cerra; },
};
const jeito = cara(ROSTO), B = ROSTO.boca, O = ROSTO.olho;
/** o que muda de número com a cara: o branco do olho aparece quando ele olha para um lado, a pálpebra só ganha traço quando desce, a covinha vem com o riso, o beiço sai na raiva */
const agora = (f: Cara): Rosto => { const cov = 0.034 * sm(0.15, 0.4, f.mc) * (1 - sm(0.05, 0.25, f.mv)), olha = sm(0.3, 0.9, Math.hypot(f.gx, f.gy)); return { ...ROSTO, olho: { ...O, irx: O.irx * (1 - 0.22 * olha), iry: O.iry * (1 - 0.14 * olha), lc: mix(0.02, O.lc, Math.max(sm(0.97, 0.82, Math.min(f.o0, f.o1)), sm(0.05, 0.4, Math.abs(f.la)), 0.35 * olha)) }, boca: { ...B, canto: cov > 0.004 ? [cov, 0] : undefined, labio: ((f as any).fresta ?? 0) > 0.85 ? undefined : [mix(0.056, 0.084, f.beico), mix(0.034, 0.042, f.beico), 0.009 * (1 - ((f as any).fresta ?? 0))], dente: { ...B.dente, coelho: 0.24 * (1 - 0.6 * sm(0.55, 0.85, f.mo)) } } }; };
const desenho: Proprio = { cores: [ROSTO.olho.cor, ROSTO.sobr.cor], jeito,
  boca: (g, d, f0, t, S) => { const f = f0 as Cara, k = (f as any).fresta ?? 0; proprio(agora(f)).boca(g, d, f, t, S); if (k < 0.05 || f.mo >= 0.07 || f.mostra >= 0.1) return;
    // a boca parada dele abre só no canto que sobe: dois dentões à mostra
    const M = S(f.mx * 0.5 + (B.x ?? 0), d.my), w = 0.2 * f.mw * B.w, cE = -f.mc * 0.055 + f.ms * 0.045, cD = -f.mc * 0.055 - f.ms * 0.06, y = (u: number) => (u < 0 ? cE : cD) * Math.abs(u) ** 1.7 + f.mc * 0.022 * (1 - u * u) * (1 - Math.abs(f.ms) * 0.5), N = 16, U = (i: number) => mix(-0.8, 0.98, i / N), fundo = (i: number) => y(U(i)) + 0.052 * k * sm(0, 12, i) * Math.min(1, (N - i) / 4) ** 0.55;
    g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, d.my + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch); g.scale(M.c, 1); g.fillStyle = "#fff"; g.strokeStyle = d.ink; g.beginPath(); for (let i = 0; i <= N; i++) g.lineTo(U(i) * w, y(U(i))); for (let i = N; i >= 0; i--) g.lineTo(U(i) * w, fundo(i)); g.closePath(); g.fill(); g.lineWidth = 0.016; g.stroke(); g.lineWidth = 0.01; g.beginPath(); for (const [i, q] of [[7, 0.004], [10, -0.004], [13, 0.003]]) { g.moveTo(U(i) * w, y(U(i))); g.lineTo(U(i) * w + q, fundo(i)); } g.stroke(); g.lineWidth = B.lw * 0.9; g.beginPath(); for (let i = 0; i <= N; i++) g.lineTo(U(i) * w, y(U(i))); g.stroke(); g.restore(); },
  olhos: (g, d, f, t, S) => { const boch = (f as Cara).boch, R = agora(f as Cara), o = R.olho;
  g.save(); g.globalCompositeOperation = "destination-over"; // rosado macio, por trás das sardas
  for (const s of [-1, 1]) { const y = 0.185 - 0.025 * boch, q = S(s * 0.6, y), k = 0.36 * (1 + 0.35 * boch + 0.7 * f.blush) * (1 - 0.6 * f.gloom); g.save(); g.translate(q.x + f.gx * 0.02, y); g.scale(q.c * 0.13 * (1 + 0.12 * boch), 0.074); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, `rgba(255,118,142,${k})`); r.addColorStop(0.45, `rgba(255,128,150,${k * 0.72})`); r.addColorStop(1, "rgba(255,140,160,0)"); g.fillStyle = r; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill(); g.restore(); }
  g.restore(); proprio(R).olhos(g, d, f, t, S);
  // o brilho grande por cima da sombra da pálpebra: olho aberto de criança brilha inteiro
  if (f.shk < 0.4) for (const s of [-1, 1]) { const a = s < 0 ? f.o0 : f.o1, k = sm(0.86, 0.98, a) * (1 - sm(0.1, 0.3, Math.abs(f.la))), w = o.w * f.es, E = S(s * o.th, d.ey - f.gy * 0.03); if (k < 0.02) continue; const h = o.h * f.es * (1 + 0.75 * Math.max(0, a - 1)), rx = o.irx * f.es * mix(1, 0.34, f.shk), ry = o.iry * f.es * mix(1, 0.4, f.shk); g.save(); g.globalAlpha = k; g.translate(E.x + f.gx * 0.05 - s * f.cv * 0.052, d.ey - f.gy * 0.03); g.scale(Math.max(0.25, E.c * (1 - 0.14 * f.gx * s)), 1); g.fillStyle = "#ffffff"; g.beginPath(); ell(g, f.gx * Math.max(0.012, w - rx * 0.72) * 0.95 - rx * 0.3, -f.gy * h * 0.42 - ry * 0.36, rx * 0.4, ry * 0.28, -0.35); g.fill(); g.restore(); } } };
let ult: Pose | undefined, sai: Pose; const de = (p: Pose) => { if (p !== ult) { ult = p; sai = { ...p, ...jeito(p) } as Pose; } return sai; };
/** a pera de sempre, com o queixo de quem cresceu primeiro no comprimento */
const forma: Forma = (x, y, z, p0, o) => { const p = de(p0); antes(x, y, z, p, o); const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), q = 0.016 * gau(az, 0.3) * gau(el + 0.95, 0.2); o[0] = o[0] * (1 - 0.045 * sm(0.35, 0.95, t)) + 0.006 * sm(0.3, 0.9, t) * cl(z); o[1] *= 1 + 0.06 * sm(0.25, 1, t); o[2] *= 1 + 2 * q; };
const DOBRA = new THREE.TorusGeometry(0.5, 0.05, 8, 40, PI * 1.35);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p), ri = cl(p.mc * 0.8 + 0.3 * p.mo); return (<>
  <Nariz lod={lod} az={az} z={0.428} ri={c.boch} fun={0.7 * w.ra} n={{ y: -0.09, p: [0.146, 0.122, 0.17], sobe: 0.14, ol: [0, 0.85], risco: [0.054, 0.0085], torto: -0.004 }} />
  {[-1, 1].map((s) => <group key={s} position={[s * 0.53, -0.07, -0.05]} rotation={[0.08, -s * 0.52, -s * (0.16 + 0.04 * ri)]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.085, 0.25, 0.195]} ol={0.9} />{lod < 2 ? <><ContornoOrelha s={[0.085, 0.25, 0.195]} /><Dobra geometry={DOBRA} material={toonM(LILAS)} position={[s * 0.036, 0.012, 0.004]} rotation={[0, PI / 2, 0]} scale={[0.105, 0.143, 0.3]} /><mesh geometry={GEO.sphL} material={toonM("#ddd2ee")} position={[s * 0.028, -0.012, 0.012]} scale={[0.036, 0.1, 0.07]} /></> : null}</group>)}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: desenho } });
