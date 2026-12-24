// O TADEU · a cabeça da oitava série: nunca perdeu porque nunca entra sem saber o fim, e tem um caderno só com os erros dele. Buster Keaton (o olho enorme numa cara de pedra), Leonard Nimoy (uma sobrancelha só, e ela basta), João Gilberto (a boca que quase não abre, porque confere antes).
// Nenhum é ele. A cara inteira foi feita a compasso e a única coisa que se mexe é UM MILÍMETRO da sobrancelha da direita da tela. O que ele não sabe: tem um fio em pé no alto da tigela.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, rnd, sm } from "../../v4/num";
import { TM } from "../../v4/malha";
import { Fio } from "../../pecas/cabelo";
import { cabelo2 } from "../../pecas/cabelo";
import type { G } from "../../paint";
import { Pele, Tufo, cascoG, fioM, guarda, macia, misto, pele } from "../cabelo/topo";
import { tecido } from "../panos";
import { Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const CINZA = "#8d8075", CINZA_E = "#665b53", TINTA = "#1a1530";
const forma = cabeca({ l: 0.95, cima: 1, baixo: 1.05, z: 0.96, fino: 0.17, de: 0.06, quina: 0.46, cova: [0.01, -0.36], queixo: [0.008, -1.02, 0.3], abre: 0.03 });
export const ROSTO: Rosto = {
  cabe: 1.02,
  olho: { limpo: true, th: 0.315, y: 0.006, w: 0.1, h: 0.066, ci: -0.038, co: -0.038, pico: 0, cheio: 1.06, fundo: 2.35, fcheio: 0.98, irx: 0.074, iry: 0.108, iy: 0.004, cor: "#6c83a8", lc: 0.025, lb: 0.009, reta: 1, feliz: [1.7, 0] },
  sobr: { l: 0.17, g: [0.032, 0.036, 0.028], arco: 0.0, pico: 0.5, y: -0.16, x: 0.0, cai: 0, cor: "#4a3f3a", mov: 0.5, d: { y: -0.167 } },
  boca: { w: 0.86, lw: 0.024, afina: 0.1, arco: 0.005, canto: [0.015, 0], min: 0.036, dente: { h: 1.5, n: 6 } },
  linhas: [{ w: 0.0095, cor: "#8f7ab8", p: [[0.06, 0.082], [0.061, 0.106], [0.064, 0.13]] }], // o nariz, com esquadro
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.06, 0.25, c.mo), b1 = c.b1, a1 = c.a1;
    // a da esquerda não sai do lugar; a da direita faz tudo, e pouco
    c.b0 *= 0.1; c.a0 *= 0.1; c.b1 = 0.7 * b1; c.a1 = 0.45 * a1; c.la *= 0.3; c.shk *= 0.9; c.gx *= 0.75; c.vein *= 0.4;
    c.mw *= mix(1, 0.8, sm(0.1, 0.4, c.mo)); c.mo *= 0.6; c.mc *= 0.62; c.ms *= 0.4; c.mv *= 0.35; c.boch *= 0.5;
    // sorriso: um canto confere o outro. Um milímetro de sobrancelha: aprovado
    vai(c, "mc", 0.62, w.ri * (1 - w.gar)); vai(c, "ms", 0.22, w.ri * (1 - w.gar)); vai(c, "mw", 0.6, w.ri * (1 - w.gar)); c.b1 += 0.66 * w.ri; c.a1 -= 0.06 * w.ri;
    // gargalhada: três dentes, e um olho aberto conferindo se está rindo certo
    vai(c, "mw", 0.72, w.gar); vai(c, "mc", 0.8, w.gar); c.mo += 0.08 * w.gar; vai(c, "fe", 0.75, w.gar); c.b1 += 0.35 * w.gar;
    // susto: o olho vai até o fim e a boca pede licença; uma sobrancelha só chegou ao teto
    vai(c, "shk", 0.94, w.su * sm(0.3, 0.8, c.shk)); vai(c, "o0", 1.16, w.su); vai(c, "o1", 1.16, w.su); vai(c, "mo", 0.13, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.42, w.su); vai(c, "mc", 0, w.su); vai(c, "b1", 0.36, w.su); vai(c, "a1", -0.12, w.su);
    // raiva: a pálpebra desce reta, a boca encurta e uma sobrancelha aponta para o erro
    vai(c, "o0", 0.72, w.ra); vai(c, "o1", 0.72, w.ra); vai(c, "la", 0, w.ra); vai(c, "b0", -0.24, w.ra); vai(c, "a0", -0.1, w.ra); vai(c, "b1", -0.42, w.ra); vai(c, "a1", -0.72, w.ra); vai(c, "mw", 0.4, w.ra * cala); vai(c, "mc", -0.5, w.ra * cala); vai(c, "ms", 0, w.ra);
    // mentira: tudo certo, menos o olho, que foi conferir a porta, e a gota
    vai(c, "gx", -1, w.me); vai(c, "gy", 0, w.me); vai(c, "mc", 0.05, w.me); vai(c, "mw", 0.5, w.me); vai(c, "ms", 0, w.me); c.mx += 0.12 * w.me; vai(c, "b1", 0.3, w.me); vai(c, "a1", 0.75, w.me); vai(c, "o0", 1.03, w.me); vai(c, "o1", 1.03, w.me);
    // vergonha: olha para a frente, sem piscar, e a boca treme um quase nada
    vai(c, "gx", 0.12, w.ve); vai(c, "gy", -0.55, w.ve); vai(c, "o0", 1.0, w.ve); vai(c, "o1", 1.0, w.ve); vai(c, "mv", 0.22, w.ve); vai(c, "mw", 0.56, w.ve); vai(c, "mc", -0.1, w.ve); vai(c, "b1", 0.32, w.ve); vai(c, "a1", 1.0, w.ve);
    // tristeza: o caderno. Só a ponta de dentro da sobrancelha
    vai(c, "a1", 0.85, w.tr); vai(c, "mc", -0.45, w.tr);
    // tédio: a pálpebra para exatamente na metade
    vai(c, "o0", 0.52, w.te * p0); vai(c, "o1", 0.52, w.te * p1); vai(c, "mc", 0, w.te * (1 - w.ri));
    c.b1 = Math.min(c.b1, 0.44); c.o0 *= p0; c.o1 *= p1; }, // a sobrancelha nunca entra embaixo da tigela
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO);
/** no susto e na mentira, uma gota só, reta como um prumo */
const olhos: Proprio["olhos"] = (g, d, f, t, S) => { P0.olhos(g, d, f, t, S); const w = pesos(f), k = Math.max(sm(0.4, 0.85, f.shk), sm(0.3, 0.8, w.me)); if (k < 0.05) return;
  const y0 = d.ey - 0.13, y1 = y0 + 0.15 * k, q = S(-0.92, (y0 + y1) / 2), r = 0.021 * k; g.save(); g.translate(q.x, 0); g.scale(Math.max(0.5, q.c), 1); g.beginPath(); g.moveTo(0, y0); g.lineTo(r, y1 - r); g.arc(0, y1 - r, r, 0, Math.PI, false); g.lineTo(0, y0); g.closePath(); g.lineJoin = "round"; g.lineWidth = 0.014; g.strokeStyle = TINTA; g.stroke(); g.fillStyle = "#8fd6ff"; g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-r * 0.3, y1 - r * 1.1, r * 0.32, 0, Math.PI * 2); g.fill(); g.restore(); };

// ---------------- a tigela ----------------
/** o corte é um plano só: na testa, no meio da orelha e na nuca passa a mesma régua */
const corte = (z: number) => 0.014 + 0.46 * z;
const FIOS = 60, PI = Math.PI;
const tigelaG = (S: Pele, longe: boolean) => guarda<THREE.BufferGeometry>(`tigela|${longe}|${S.k}`, () => { const Q = longe ? 1 : 6, N = FIOS * Q, M = longe ? 10 : 26, P: number[] = [], U: number[] = [], I: number[] = [];
  const alto = (v: number) => 0.034 + 0.024 * sm(0, 0.6, v);
  for (let i = 0; i <= N; i++) { const az = PI + (i / N) * 2 * PI; let lo = -0.9, hi = 1.4; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2, p = S(az, m, 0.058); if (p.y > corte(p.z)) hi = m; else lo = m; } const e1 = hi;
    const rows: THREE.Vector3[] = []; for (let j = 0; j <= M; j++) { const w = 1 - (1 - j / M) ** 1.25; rows.push(S(az, PI / 2 + (e1 - PI / 2) * w, alto(w))); }
    const b = rows[M], dentro = S(az, e1, 0); for (const [q, dy] of [[0.06, -0.006], [0.16, -0.008], [0.6, -0.006], [1.3, 0]] as const) rows.push(new THREE.Vector3().lerpVectors(b, dentro, q).add(new THREE.Vector3(0, dy, 0)));
    const R = rows.length; rows.forEach((p, j) => { P.push(p.x, p.y, p.z); U.push(i / N, Math.min(0.995, 1 - (1 - Math.min(1, j / M)) ** 1.25)); if (i < N && j < R - 1) { const a = i * R + j, c = a + R; I.push(a, a + 1, c, c, a + 1, c + 1); } }); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const Z = g.attributes.normal, R = M + 5, a = new THREE.Vector3(), b = new THREE.Vector3(); for (let j = 0; j < R; j++) { a.fromBufferAttribute(Z, j).add(b.fromBufferAttribute(Z, N * R + j)).normalize(); Z.setXYZ(j, a.x, a.y, a.z); Z.setXYZ(N * R + j, a.x, a.y, a.z); } for (let i = 0; i <= N; i++) Z.setXYZ(i * R, 0, 1, 0); return g; });
/** fio fino, penteado do redemoinho até a régua; o risco entre as mechas só aparece perto do corte, e o brilho dá a volta na cabeça */
const tigelaM = (c: string) => { const e = misto(c, "#2b1a22", 0.55), l = misto(c, "#fff3e2", 0.5); const fios = (g: G, rel: boolean) => { g.lineCap = "round"; for (let i = 0; i < 620; i++) { const x = -2 + 4 * rnd(i * 3 + 1), y0 = 0.52 - 0.75 * rnd(i * 5 + 2), L = 0.35 + 0.65 * rnd(i * 7 + 3), k = rnd(i * 11), b = Math.round(70 + 170 * rnd(i * 13)); g.strokeStyle = rel ? `rgb(${b},${b},${b})` : k > 0.55 ? l : e; g.globalAlpha = rel ? 0.8 : k > 0.55 ? 0.3 : 0.14 + 0.2 * rnd(i * 17); g.lineWidth = 0.005 + 0.012 * rnd(i * 19); for (const o of [-4, 0, 4]) { g.beginPath(); g.moveTo(x + o, y0); g.lineTo(x + o + 0.012 * (rnd(i * 23) - 0.5), y0 - L); g.stroke(); } } g.globalAlpha = 1; };
  return cabelo2(tecido(`tadeu-tigela-${c}`, 4, 1, 560, (g) => { const gr = g.createLinearGradient(0, 0.5, 0, -0.5); gr.addColorStop(0, e); gr.addColorStop(0.2, misto(c, e, 0.25)); gr.addColorStop(0.5, c); gr.addColorStop(0.93, misto(c, l, 0.24)); gr.addColorStop(1, misto(c, e, 0.3)); g.fillStyle = gr; g.fillRect(-2, -0.5, 4, 1); fios(g, false);
    g.fillStyle = misto(c, "#fffaf0", 0.7); g.globalAlpha = 0.42; for (let i = 0; i < 150; i++) { const x = -2 + (4 * (i + 0.5 * rnd(i))) / 150, h = 0.03 + 0.1 * rnd(i * 7), y = 0.07 + 0.05 * Math.sin(i * 0.42) - 0.03 * rnd(i * 3); g.beginPath(); g.moveTo(x, y + h * 0.7); g.lineTo(x + 0.011, y); g.lineTo(x, y - h); g.lineTo(x - 0.011, y); g.closePath(); g.fill(); }
    g.fillStyle = misto(e, "#140a14", 0.35); g.globalAlpha = 0.62; for (let i = 0; i < 38; i++) { const x = -2 + (4 * (i + 0.7 * rnd(i * 9))) / 38, h = 0.14 + 0.34 * rnd(i * 5) ** 1.5; g.beginPath(); g.moveTo(x - 0.008, -0.51); g.lineTo(x + 0.004, -0.5 + h); g.lineTo(x + 0.01, -0.51); g.closePath(); g.fill(); } g.globalAlpha = 1; },
    (g) => { g.fillStyle = "#808080"; g.fillRect(-2, -0.5, 4, 1); fios(g, true); }, 0.6), c); };
/** embaixo da tigela, máquina: a nuca em esquadro (costeleta não tem: ele tirou com a régua) */
const RASPADO = (az: number) => macia(Math.abs(az), [[0, 0.76], [0.9, 0.5], [1.12, 0.3], [1.4, 0.24], [1.72, 0.12], [1.9, -0.3], [2.1, -0.64], [2.6, -0.7], [3.15, -0.7]]);
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod }) => { const c = React.useContext(Fio) || CINZA, S = pele(vestido), sus = cl(tu, 0, 1.2), curto = misto(c, "#e6e0de", 0.68), M = cascoG("tadeu", S, { polo: [PI, 1.0], linha: RASPADO, n: 40, alto: 0.02, relevo: 0.002, ponta: 0, sem: 2 });
  return (<><TM geo={M[0]} c={curto} mat={lod > 1 ? undefined : fioM(curto, "c")} noOl />
    {/* a tampa: balança e levanta inteira, sem um fio fora do lugar */}
    <group position={[sx * 0.03, 0.05 * sus, sz * 0.03]} rotation={[sz * 0.1, 0, -sx * 0.12]}><TM geo={tigelaG(S, lod > 1)} c={c} mat={lod > 1 ? undefined : tigelaM(c)} ol={1} pz={0.15} />
      {/* o fio em pé: ninguém tem coragem de contar para ele */}
      {lod > 1 ? null : <Tufo S={S} P={[[1.9, 1.02, 0.02], [1.9, 1.08, 0.1], [1.78, 1.02, 0.17]]} w={0.017} th={0.008} c={c} ol={0.42} lod={lod} bal={[sx * 0.2, 0.08 * tu, sz * 0.2]} />}</group></>); };

const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.3 * cl(p.mc)} fun={0.5 * w.ra} n={{ y: -0.1, p: [0.056, 0.2, 0.08], osso: [[0.1, 0.007, 0], [0.06, 0.013, 0.022], [0.02, 0.018, 0.045], [-0.016, 0.024, 0.068], [-0.036, 0.024, 0.062], [-0.05, 0.018, 0.03], [-0.05, 0.01, 0]], aresta: 0.9, ol: [0, 0.88], risco: [0.022, 0.0075] }} />
  <Orelhas lod={lod} o={{ x: 0.476, y: -0.062, s: [0.062, 0.17, 0.13], abano: 0.3 }} /></>); };
const vestido = { pessoa: { forma } } as unknown as Def;
export const vestir = (d: Def): Def => ({ ...d, hairC: CINZA, hairD: CINZA_E, pessoa: { ...d.pessoa!, forma, Extras, Cabelo }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, blush: 0, brow: "#4a3f3a", proprio: { cores: P0.cores, jeito, olhos, boca: P0.boca } } });
