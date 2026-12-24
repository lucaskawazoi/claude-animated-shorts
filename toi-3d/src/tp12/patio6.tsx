// Cena 6, terça no pátio: quem nasce aqui (Tadeu, zelador) e as peças (luva, boné, brinco, caderno, sino e corda, cartaz do que sumiu).
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../v4/atuar";
import type { Proprio } from "../v4/rosto";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, TM, desenho } from "../v4/malha";
import { Bone } from "../v4/ator";
import type { G } from "../paint";
import { Fio, cabelo2 } from "../pecas/cabelo";
import { Caixa, Cano, Chapa, Copias, P, Torno, geo } from "../pecas/formas";
import { Caderno } from "../pecas/papel/caderno";
import { casca } from "../pecas/roupa/costura";
import { tece } from "../pecas/roupa/ponto";
import type { Roupa2 } from "../pecas/roupa/Corpo";
import { TEO, TURMA0 } from "../elenco/gente";
import { corpoTurma } from "../elenco/turma-corpo";
import { Pele, Tufo, cascoG, fioM, guarda, macia, misto, pele } from "../elenco/cabelo/topo";
import { gau, tecido } from "../elenco/panos";
import { Nariz, Orelhas, cabeca } from "../elenco/rosto/volume";
import { Rosto, cara, pesos, proprio, vai } from "../elenco/rosto/traco";
import { polo } from "../elenco/rosto/povo/velho";

// ================================================================ TADEU ================================================================
// ponytail: cópia de `elenco/rosto/tadeu.tsx` e do essencial de `pecas/roupa/rivais.tsx` (ramo das peças, ainda fora daqui). Quando os rivais entrarem, apague este bloco e use `export { TADEU } from "../elenco/rivais"`
const CINZA = "#8d8075", CINZA_E = "#665b53", TINTA = "#1a1530";
const formaT = cabeca({ l: 0.95, cima: 1, baixo: 1.05, z: 0.96, fino: 0.17, de: 0.06, quina: 0.46, cova: [0.01, -0.36], queixo: [0.008, -1.02, 0.3], abre: 0.03 });
const ROSTO_T: Rosto = {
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
const PT = proprio(ROSTO_T), jeitoT = cara(ROSTO_T);
/** no susto e na mentira, uma gota só, reta como um prumo */
const olhosT: Proprio["olhos"] = (g, d, f, t, S) => { PT.olhos(g, d, f, t, S); const w = pesos(f), k = Math.max(sm(0.4, 0.85, f.shk), sm(0.3, 0.8, w.me)); if (k < 0.05) return;
  const y0 = d.ey - 0.13, y1 = y0 + 0.15 * k, q = S(-0.92, (y0 + y1) / 2), r = 0.021 * k; g.save(); g.translate(q.x, 0); g.scale(Math.max(0.5, q.c), 1); g.beginPath(); g.moveTo(0, y0); g.lineTo(r, y1 - r); g.arc(0, y1 - r, r, 0, Math.PI, false); g.lineTo(0, y0); g.closePath(); g.lineJoin = "round"; g.lineWidth = 0.014; g.strokeStyle = TINTA; g.stroke(); g.fillStyle = "#8fd6ff"; g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-r * 0.3, y1 - r * 1.1, r * 0.32, 0, Math.PI * 2); g.fill(); g.restore(); };

// ---------------- a tigela ----------------
/** o corte é um plano só: na testa, no meio da orelha e na nuca passa a mesma régua */
const corte = (z: number) => 0.014 + 0.46 * z;
const FIOS = 60;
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
const CabeloT: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod }) => { const c = React.useContext(Fio) || CINZA, S = pele(vestidoT), sus = cl(tu, 0, 1.2), curto = misto(c, "#e6e0de", 0.68), M = cascoG("tadeu", S, { polo: [PI, 1.0], linha: RASPADO, n: 40, alto: 0.02, relevo: 0.002, ponta: 0, sem: 2 });
  return (<><TM geo={M[0]} c={curto} mat={lod > 1 ? undefined : fioM(curto, "c")} noOl />
    {/* a tampa: balança e levanta inteira, sem um fio fora do lugar */}
    <group position={[sx * 0.03, 0.05 * sus, sz * 0.03]} rotation={[sz * 0.1, 0, -sx * 0.12]}><TM geo={tigelaG(S, lod > 1)} c={c} mat={lod > 1 ? undefined : tigelaM(c)} ol={1} pz={0.15} />
      {/* o fio em pé: ninguém tem coragem de contar para ele */}
      {lod > 1 ? null : <Tufo S={S} P={[[1.9, 1.02, 0.02], [1.9, 1.08, 0.1], [1.78, 1.02, 0.17]]} w={0.017} th={0.008} c={c} ol={0.42} lod={lod} bal={[sx * 0.2, 0.08 * tu, sz * 0.2]} />}</group></>); };

const ExtrasT: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.3 * cl(p.mc)} fun={0.5 * w.ra} n={{ y: -0.1, p: [0.056, 0.2, 0.08], osso: [[0.1, 0.007, 0], [0.06, 0.013, 0.022], [0.02, 0.018, 0.045], [-0.016, 0.024, 0.068], [-0.036, 0.024, 0.062], [-0.05, 0.018, 0.03], [-0.05, 0.01, 0]], aresta: 0.9, ol: [0, 0.88], risco: [0.022, 0.0075] }} />
  <Orelhas lod={lod} o={{ x: 0.476, y: -0.062, s: [0.062, 0.17, 0.13], abano: 0.3 }} /></>); };
const vestidoT = { pessoa: { forma: formaT } } as unknown as Def;
const PROF_T = [0.392, 0.394, 0.396, 0.397, 0.398, 0.4, 0.402, 0.402, 0.394, 0.365, 0.305, 0.215, 0.12], CHUMBO = "#5a6072", CHUMBO_C = "#6d7488", MOST = "#eeb127", CALCA_T = "#41465a";
const LA_T = { nome: "malha" as const, cf: 0.16, nf: 0.3, m: 0.1 }, tabuleiro = (c: number, l: number) => ((Math.floor(c / 4) + Math.floor(l / 4)) % 2 ? CHUMBO_C : CHUMBO);
const canaT = (k: string, nx: number, ny: number, uv: [number, number], rep?: number) => tece(`tp12-tadeu-${k}`, { w: Math.min(1400, nx * 28), h: ny * 26, nx, ny, ra: 0.9, cano: true, cor: () => CHUMBO, fundo: "#262938" }, { ...LA_T, forca: 0.05, uv, ...(rep ? { rep } : {}) });
/** gola alta sem uma ruga, com a beirada na altura do queixo */
const PG_T = new THREE.CatmullRomCurve3(([[0.275, -0.13], [0.3, -0.07], [0.318, -0.015], [0.33, 0.02], [0.345, 0.014], [0.352, 0.05], [0.352, 0.1], [0.35, 0.15], [0.342, 0.178], [0.326, 0.184], [0.312, 0.165], [0.305, 0.11], [0.3, 0.02]] as [number, number][]).map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getPoints(40);
const golaTG = casca(44 * 8, 40, (u, v) => { const a = (u - 0.5) * PI * 2, k = Math.round(v * 40), p = PG_T[k], fora = sm(5, 10, k) * (1 - sm(28, 33, k)), r = p.x + 0.0085 * (Math.abs(Math.cos(a * 22)) ** 0.8 - 0.45) * (0.4 + 0.6 * fora); return [Math.sin(a) * r, p.y - 0.012 * Math.cos(a) * (p.y > 0 ? 1 : 0), Math.cos(a) * r * 0.95]; });
const ROUPA_T: Roupa2 = { blusa: () => tece("tp12-tadeu-corpo", { w: 1664, h: 1280, nx: 64, ny: 56, ra: 0.92, cor: tabuleiro, fundo: "#2a2d3c" }, { ...LA_T, forca: 0.012, uv: [0.72, 0.56] }), manga: (i) => tece(`tp12-tadeu-manga${i}`, { w: 640, h: 1280, nx: 24, ny: 50, ra: 0.92, cor: tabuleiro, fundo: "#2a2d3c" }, { ...LA_T, forca: 0.022, uv: [0.27, 0.48], sem: i }), punho: () => canaT("punho", 18, 5, [0.26, 0.05]), barra: () => canaT("barra", 44, 5, [0.72, 0.05], 0.09), ribs: [44, 18], dobra: [0.35, 0.55, 0.3], g: 1.1, folga: [1.2, 1.1], semCordao: true, Gola: () => <TM geo={golaTG} c={CHUMBO} mat={canaT("gola", 44, 14, [1.1, 0.2])} rs pz={-1.4} /> };
/** ≈ 1,65 m (cabeça a 1,37). Quase não mexe o rosto: a sobrancelha que cai é `b1` (de 0,45 a −1,5) */
export const TADEU: Def = { ...TURMA0[5], id: "tadeu", paint: "liso", skin: "#ffffff", band: undefined, glasses: undefined, hood: false, cord: undefined, k: 0.54, leg: 0.98, foot: 0.1, torso: 0.98, sh: 0.272, hip: 0.12, arm: 0.94, aR: 0.063, lR: 0.08, girth: 0.68, depth: 0.78, neck: 0.03, headK: 0.94, hand: 0.98, prof: PROF_T, kind: "sweater", top: CHUMBO, topD: CHUMBO, legs: CALCA_T, shoe: "#4a4f62", shoeD: MOST, hair: "bob", hairC: CINZA, hairD: CINZA_E,
  face: { ...TURMA0[5].face, rx: 0.06, ry: 0.094, th: 0.29, bw: 0.04, bl: 0.17, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, blush: 0, brow: "#4a3f3a", proprio: { jeito: jeitoT, olhos: olhosT, boca: PT.boca } }, pessoa: { ...corpoTurma("beto"), prof: PROF_T, roupa2: ROUPA_T, forma: formaT, Extras: ExtrasT, Cabelo: CabeloT } };
/** reto, braço colado: a postura dele. Some às caras */
export const REGUA = { sh: 0.2, nk: 0.02, m0: [0.06, -0.98, 0.03] as V3, m1: [0.06, -0.98, 0.03] as V3 };

// ================================================================ ZELADOR ================================================================
// Paulinho da Viola (a pálpebra que não tem pressa), Adoniran Barbosa (a sobrancelha que conta a piada antes), Grande Otelo (a boca que, quando abre, ocupa a casa inteira). Nenhum é ele: varre o mesmo pátio há trinta anos e conhece cada um pelo barulho do tênis.
// Duas bocas: `ZELADOR_MURCHO` (sem a dentadura: os lábios foram morar lá dentro, e é doce) e `ZELADOR` (com ela: o maior sorriso da escola).
const baseZ = cabeca({ l: 1.0, cima: 0.98, baixo: 1.0, z: 0.99, fino: 0.1, de: 0.15, quina: 0.3, boch: [0.036, -0.6, 0.32], queixo: [0.014, -1.0, 0.3], papo: 0.014, abre: 0.05 });
const formaZ = polo(baseZ), formaM = polo((x, y, z, p, o) => { baseZ(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), e = Math.asin(cl(y, -1, 1)); o[2] += 0.036 * gau(az, 0.3) * gau(e + 0.94, 0.17) - 0.036 * gau(az, 0.36) * gau(e + 0.6, 0.13) * (1 - cl(2 * p.mo)); } });
const rostoZ = (com: boolean): Rosto => ({
  olho: { th: 0.318, y: 0.004, w: 0.094, h: 0.104, ci: 0, co: 0.012, pico: -0.05, cheio: 0.96, fundo: 0.95, fcheio: 0.95, irx: 0.072, iry: 0.1, ix: 0, cor: "#8a5426", lc: 0.026, lb: 0.006, capuz: 0.14, vinco: [0.015, 0.0085], saco: [0.022, 0.0085, 0.6], feliz: [1.0, 0.35] },
  sobr: { l: 0.2, g: [0.036, 0.05, 0.02], arco: 0.034, pico: 0.4, y: -0.158, x: 0.004, cai: 0.12, cor: "#8d8088", tipo: "fios", mov: 0.8 },
  boca: com ? { w: 1.26, lw: 0.028, afina: 0.35, y: 0.0, canto: [0.034, 0], labio: [0.052, 0.034, 0.008], dente: { h: 1.45, n: 9 } } : { w: 0.8, lw: 0.024, afina: 0.75, arco: -0.004, y: 0.014, canto: [0.034, 0], labio: [0.044, 0.07, 0.01], dente: { h: 0 } },
  linhas: [{ par: true, w: 0.0085, p: [[0.58, -0.01], [0.66, -0.03], [0.74, -0.06]], q: (f) => 0.5 + 0.5 * f.boch }, { par: true, w: 0.0085, p: [[0.59, 0.03], [0.69, 0.026], [0.77, 0.014]], q: (f) => 0.4 + 0.6 * f.boch }, { par: true, w: 0.009, p: [[0.26, 0.185], [0.38, 0.215], [0.43, 0.29], [0.39, 0.36]], q: (f) => 0.55 + 0.45 * f.boch }, { w: 0.008, p: [[-0.3, -0.275], [-0.12, -0.292], [0.06, -0.278], [0.3, -0.29]], q: (f) => 0.35 + 0.65 * cl(Math.max(f.b0, f.b1)) },
    // sem dente, os lábios franzem como boca de saquinho
    ...(com ? [] : ([[0.1, 0.245, 0.12, 0.215], [0.19, 0.26, 0.235, 0.235], [0.1, 0.355, 0.12, 0.385], [0.19, 0.34, 0.235, 0.36]] as const).map(([a, b, c, d]) => ({ par: true, w: 0.0075, p: [[a, b], [c, d]] as [number, number][], q: (f: any) => 0.8 * (1 - cl(2.5 * f.mo)) })))],
  rubor: [0.66, 0.18, 0.1, 0.06, 0.3],
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.ve) * (1 - w.tr); c.b0 += 0.15 * calma; c.b1 += 0.3 * calma; c.mc += 0.22 * calma; c.boch = Math.max(c.boch, 0.25 * calma, w.ri);
    if (com) { vai(c, "te", 1, sm(0.1, 0.35, c.mo)); c.mo = Math.max(c.mo, 0.34 * w.ri); vai(c, "te", 1, w.ri); vai(c, "mw", 1.02, w.ri); }
    else { c.te = 0; c.mw *= 0.86; c.aperta = Math.max(c.aperta, 0.55 * (1 - sm(0.05, 0.25, c.mo))); c.li = 1; } } });
const extrasZ = (forma: Pessoa["forma"], R: Rosto): NonNullable<Pessoa["Extras"]> => { const J = cara(R); void forma; return ({ p, lod, az }) => { const c = J(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.112, p: [0.128, 0.108, 0.135], asa: [0.058, 0.06, -0.012], sobe: 0.02, ol: [0.42, 0.85], risco: [0.042, 0.0064] }} />
  <Orelhas lod={lod} o={{ x: 0.512, y: -0.078, s: [0.092, 0.29, 0.2], abano: 0.6, lobo: 0.11 }} /></>); }; };
const PROF_Z = [0.36, 0.385, 0.41, 0.43, 0.44, 0.44, 0.432, 0.42, 0.4, 0.365, 0.305, 0.215, 0.12], RZ = rostoZ(true), RM = rostoZ(false);
const corpoZ = (R: Rosto, forma: NonNullable<Pessoa["forma"]>, id: string): Def => ({ ...TURMA0[9], id, paint: "liso", skin: "#ffffff", band: undefined, glasses: undefined, hood: false, cord: undefined, k: 0.58, leg: 0.92, foot: 0.12, torso: 0.98, sh: 0.33, hip: 0.14, arm: 0.98, aR: 0.086, lR: 0.1, girth: 0.96, depth: 0.88, neck: 0.04, headK: 0.94, hand: 1.08, prof: PROF_Z, kind: "shirt", top: "#58b27a", topD: "#3b8a5b", legs: "#4a69a8", shoe: "#7a5238", shoeD: "#d9c39a", hair: "bone", hairC: "#b9b0b6", hairD: "#8f858c", capC: "#4a69a8", capD: "#33508a", remendo: false,
  face: { ...TURMA0[9].face, rx: 0.07, ry: 0.1, th: 0.3, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, brow: "#8d8088", proprio: proprio(R) }, pessoa: { ...corpoTurma("zelador"), prof: PROF_Z, forma, Extras: extrasZ(forma, R) } });
/** o prefixo `p5` veste a jardineira azul (`pecas/roupa/oficios.tsx`) */
export const ZELADOR = corpoZ(RZ, formaZ, "p5-zelador"), ZELADOR_MURCHO = corpoZ(RM, formaM, "p5-zeladorsem");

// ================================================================ AS PEÇAS ================================================================
type Lugar = { p?: V3; r?: V3; s?: number };
/** cano reto entre dois pontos que mudam a cada quadro (corda, cabo): a geometria é sempre a mesma */
export const Reta: React.FC<{ a: V3; b: V3; d: number } & Omit<React.ComponentProps<typeof P>, "geo" | "p" | "q" | "s" | "r">> = ({ a, b, d, ...x }) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), L = D.length() || 1e-4; return <P geo={GEO.cyl} p={A.add(B).multiplyScalar(0.5).toArray() as V3} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.divideScalar(L))} s={[d, L, d]} {...x} />; };
/** luva de goleiro do Léo. Zero no punho, dedos para +y, palma para −z (espaço da mão do boneco). ≈ 0,62 de altura */
export const LuvaGoleiro: React.FC<Lugar & { c?: string; q?: THREE.Quaternion }> = ({ p, r, s = 1, c = "#ff7a2e", q }) => <group position={p} rotation={q ? undefined : r} quaternion={q} scale={s}>
  <Caixa s={[0.27, 0.13, 0.17]} p={[0, 0.0, 0]} rd={0.05} m="malha" c="#3a4bb0" /><Caixa s={[0.285, 0.045, 0.185]} p={[0, 0.03, 0]} rd={0.02} m="borracha" c="#ffd23f" />
  <Caixa s={[0.32, 0.27, 0.15]} p={[0, 0.2, 0]} rd={0.07} m="couro" c={c} o={{ gasto: 0.5 }} /><Caixa s={[0.26, 0.2, 0.03]} p={[0, 0.2, -0.068]} rd={0.014} m="borracha" c="#fff3df" /><Caixa s={[0.17, 0.1, 0.03]} p={[0, 0.2, 0.072]} rd={0.014} m="borracha" c="#ffd23f" />
  {([[-0.115, 0.13, 0.13, 0.19], [-0.039, 0.155, 0.045, 0.225], [0.039, 0.155, -0.04, 0.225], [0.115, 0.13, -0.13, 0.185]] as const).map(([x, y, g, h], i) => <group key={i} position={[x, 0.17 + y, 0]} rotation={[0, 0, g]}><P geo={GEO.capo} p={[0, h / 2 - 0.03, 0]} s={[0.082, h / 2, 0.1]} m="couro" c={c} o={{ gasto: 0.5 }} /><Caixa s={[0.05, h * 0.75, 0.02]} p={[0, h / 2 - 0.02, -0.042]} rd={0.009} m="borracha" c="#fff3df" /></group>)}
  <group position={[0.15, 0.13, -0.02]} rotation={[0, 0, -0.95]}><P geo={GEO.capo} p={[0, 0.07, 0]} s={[0.088, 0.1, 0.1]} m="couro" c={c} o={{ gasto: 0.5 }} /></group></group>;
/** o boné do Teo solto. Zero no centro da cabeça de quem veste (raio 0,5) */
export const BoneDoTeo: React.FC<Lugar & { inc?: number }> = ({ p, r, s = 1, inc = 0 }) => <group position={p} rotation={r} scale={s}><P geo={geo("bone6-forro", () => new THREE.SphereGeometry(0.53, 40, 14, 0, PI * 2, 0, PI * 0.42))} m="algodao" c="#7d1a14" o={{ lado: THREE.BackSide }} traco={false} sh={false} /><Bone d={TEO} inc={inc} /></group>;
const estrela = (r: number): [number, number][] => Array.from({ length: 10 }, (_, i): [number, number] => { const a = (i / 10) * PI * 2 + PI / 2, q = i % 2 ? r * 0.5 : r; return [q * Math.cos(a), q * Math.sin(a)]; });
/** o brinco da Duda: estrela amarela pendurada no gancho. Zero no alto do gancho, ≈ 0,1 de altura */
export const Brinco: React.FC<Lugar> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0.002, -0.012, -0.012], [0, 0.004, -0.006], [0, 0.0, 0.004], [0, -0.022, 0.004]]} d={0.005} m="latao" c="#f0c25a" /><P geo={GEO.sphM} p={[0, -0.027, 0.004]} s={0.013} m="plasticoBrilho" c="#4fd0ff" /><Chapa pts={estrela(0.04)} e={0.014} ch={0.005} rd={0.008} p={[0, -0.07, 0.004]} m="plasticoBrilho" c="#ffcf2e" o={{ em: "#ffb800", ei: 0.12 }} /><P geo={GEO.sphM} p={[0, -0.07, 0.013]} s={[0.014, 0.014, 0.006]} m="plasticoBrilho" c="#e8453b" /></group>;

// ---------------- o caderno do Tadeu, na página do culpado ----------------
/** à esquerda, o retrato do culpado (boné, sobrancelha, vassoura) já emoldurado; à direita, a coluna dos erros, vazia. `risca` 0..1 cruza o retrato, `erro` 0..1 faz a primeira marca */
const paginaT = (risca: number, erro: number) => desenho(`patio6-pag${risca.toFixed(1)}|${erro.toFixed(1)}`, 0.316, 0.2265, 2600, (g: G) => { const T = "#3b3752"; g.fillStyle = "#fdf8ea"; g.fillRect(-0.16, -0.115, 0.32, 0.23); g.strokeStyle = "rgba(90,140,200,.38)"; g.lineWidth = 0.0006; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(-0.158, -0.1 + i * 0.012); g.lineTo(0.158, -0.1 + i * 0.012); g.stroke(); }
  g.lineCap = g.lineJoin = "round"; g.strokeStyle = T; g.fillStyle = "#fdf8ea"; const L = (w: number, ...p: [number, number][]) => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, A = (x: number, y: number, r: number, a = 0, b = 7) => { g.beginPath(); g.arc(x, y, r, a, b); };
  g.lineWidth = 0.0022; g.fillRect(-0.142, -0.092, 0.124, 0.184); g.strokeRect(-0.142, -0.092, 0.124, 0.184);
  g.save(); g.translate(-0.088, -0.012); A(0, 0, 0.034); g.lineWidth = 0.0026; g.stroke(); A(-0.0345, 0.004, 0.0085, PI * 0.5, PI * 1.5); g.stroke(); A(0.0345, 0.004, 0.0085, -PI * 0.5, PI * 0.5); g.stroke(); // cabeça e orelhas
  g.fillStyle = "#5b7ab8"; g.beginPath(); g.arc(0, -0.008, 0.035, PI * 1.04, PI * 1.96); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0.004, -0.013, 0.044, 0.0065, 0.04, 0, 7); g.fill(); g.stroke(); // boné
  g.fillStyle = T; for (const k of [-1, 1]) { A(k * 0.0115, 0.0035, 0.0028); g.fill(); L(0.0036, [k * 0.0055, -0.0035], [k * 0.018, -0.0045 + (k < 0 ? -0.0015 : 0.002)]); } A(0.0, 0.0105, 0.0042, 0, PI); g.lineWidth = 0.0022; g.stroke(); L(0.002, [-0.006, 0.0215], [-0.002, 0.0195], [0.002, 0.0215], [0.006, 0.0195]); // boca franzida
  L(0.0026, [-0.022, 0.03], [-0.036, 0.074]); L(0.0026, [0.022, 0.03], [0.034, 0.074]); L(0.0022, [-0.012, 0.034], [-0.014, 0.074]); L(0.0022, [0.012, 0.034], [0.014, 0.074]); L(0.0022, [-0.014, 0.052], [0.014, 0.052]); g.restore();
  L(0.0032, [-0.034, -0.066], [-0.04, 0.048]); for (let i = 0; i < 6; i++) L(0.0016, [-0.04, 0.048], [-0.054 + i * 0.006, 0.078]); // vassoura
  // a coluna vazia, com a sobrancelha que cai desenhada em cima
  g.strokeStyle = T; g.lineWidth = 0.0022; A(0.05, -0.074, 0.015); g.stroke(); L(0.002, [0.0415, -0.0795], [0.047, -0.0795]); L(0.002, [0.0535, -0.0775], [0.059, -0.0765]); L(0.0018, [0.045, -0.0665], [0.055, -0.0665]); g.strokeRect(0.03, -0.05, 0.106, 0.14);
  g.strokeStyle = "#d8442f"; if (risca > 0) { const x0 = -0.136, y0 = 0.082, x1 = -0.024, y1 = -0.084; L(0.0052, [x0, y0], [mix(x0, x1, risca), mix(y0, y1, risca)]); } if (erro > 0) L(0.006, [0.05, -0.034], [0.05 + 0.002 * erro, -0.034 + 0.034 * erro]); });
const arred = (u: number) => Math.round(cl(u) * 10) / 10;
export const CadernoCulpado: React.FC<Lugar & { risca?: number; erro?: number }> = ({ p, r, s = 1, risca = 0, erro = 0 }) => <group position={p} rotation={r} scale={s}><Caderno aberto c="#5d6474" sem={2} map={paginaT(arred(risca), arred(erro))} /></group>;

// ---------------- o sino do recreio ----------------
/** sino de latão num braço de ferro preso no alto do arco. Zero no eixo; `gira` em radianos. A corda é de quem puxa (`Reta`) */
const SINO: [number, number][] = [[0, 0], [0.03, 0], [0.075, -0.012], [0.105, -0.05], [0.118, -0.12], [0.135, -0.19], [0.175, -0.245], [0.185, -0.262], [0.17, -0.262], [0.128, -0.2], [0.105, -0.12], [0.092, -0.06], [0.06, -0.024], [0, -0.018]];
export const SinoRecreio: React.FC<Lugar & { gira?: number }> = ({ p, r, s = 1, gira = 0 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.1, 0.34, 0.05]} p={[0, 0.06, -0.47]} rd={0.012} m="ferro" c="#4a4560" /><Cano pts={[[0, 0.08, -0.46], [0, 0.1, -0.2], [0, 0.07, 0.04], [0, 0.0, 0.05]]} d={0.05} m="ferro" c="#4a4560" /><Cano pts={[[0, -0.09, -0.46], [0, -0.02, -0.28], [0, 0.07, -0.12]]} d={0.034} m="ferro" c="#4a4560" />
  <group rotation={[gira, 0, 0]}><P geo={GEO.torF} p={[0, 0.0, 0]} s={[0.1, 0.1, 0.12]} r={[0, PI / 2, 0]} m="ferro" c="#4a4560" /><Torno pts={SINO} rd={0.01} p={[0, -0.03, 0]} m="latao" c="#f2b73a" o={{ lado: THREE.DoubleSide, gasto: 0.7 }} /><Torno pts={[[0.137, -0.196], [0.148, -0.2], [0.15, -0.212], [0.142, -0.218]]} p={[0, -0.03, 0]} m="latao" c="#d8942a" /><group rotation={[-gira * 1.7, 0, 0]}><Reta a={[0, -0.05, 0]} b={[0, -0.28, 0]} d={0.02} m="ferro" c="#4a4560" /><P geo={GEO.sphM} p={[0, -0.3, 0]} s={0.075} m="ferro" c="#4a4560" /></group></group></group>;
/** ponta da corda: nó e franja. Zero no nó, franja para baixo */
export const PontaCorda: React.FC<Lugar> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><P geo={GEO.sphM} s={[0.09, 0.08, 0.09]} m="corda" c="#e0b878" /><P geo={GEO.sphM} p={[0, -0.03, 0]} s={[0.075, 0.05, 0.075]} m="corda" c="#c99a5c" /><Copias geo={GEO.capo} m="corda" c="#e8c890" ms={Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * PI * 2, q = 0.02 + 0.012 * (i % 2); return [[q * Math.cos(a), -0.09, q * Math.sin(a)], [0.2 * Math.sin(a), 0, -0.2 * Math.cos(a)], [0.014, 0.05 + 0.012 * rnd(i), 0.014]] as [V3, V3, V3]; })} /></group>;

// ---------------- o que sumiu ----------------
/** as silhuetas dos cartazes: contorno tracejado, sem uma letra */
const SUMIU: ((g: G) => void)[] = [
  (g) => { g.moveTo(-0.05, 0.08); g.lineTo(-0.055, -0.01); g.lineTo(-0.075, -0.06); g.quadraticCurveTo(-0.06, -0.085, -0.045, -0.06); g.lineTo(-0.035, -0.03); for (const x of [-0.035, -0.005, 0.025]) { g.lineTo(x, -0.085); g.quadraticCurveTo(x + 0.013, -0.105, x + 0.026, -0.085); g.lineTo(x + 0.027, -0.03); } g.lineTo(0.062, 0.0); g.lineTo(0.05, 0.08); g.closePath(); },
  (g) => { g.moveTo(-0.07, 0.03); g.quadraticCurveTo(-0.07, -0.065, 0.0, -0.065); g.quadraticCurveTo(0.055, -0.065, 0.06, 0.0); g.quadraticCurveTo(0.1, 0.0, 0.1, 0.03); g.closePath(); },
  (g) => { estrela(0.08).forEach(([x, y], i) => (i ? g.lineTo(x, -y) : g.moveTo(x, -y))); g.closePath(); },
  (g) => { g.arc(-0.035, -0.04, 0.034, 0, 7); g.moveTo(-0.01, -0.016); g.lineTo(0.06, 0.055); g.lineTo(0.075, 0.04); g.moveTo(0.035, 0.03); g.lineTo(0.055, 0.012); },
  (g) => { g.ellipse(-0.032, 0.0, 0.028, 0.07, 0.08, 0, 7); g.moveTo(0.062, 0.0); g.ellipse(0.034, 0.0, 0.028, 0.07, -0.08, 0, 7); },
  (g) => { g.moveTo(-0.03, -0.08); g.lineTo(0.03, -0.08); g.lineTo(0.03, 0.01); g.quadraticCurveTo(0.08, 0.02, 0.07, 0.07); g.lineTo(-0.03, 0.07); g.closePath(); }];
const FUNDOS = ["#ffd98a", "#a8dcff", "#ffc4d4", "#c8f0c0", "#ffe9b8", "#d9ccff"];
const cartazT = (i: number) => desenho(`patio6-cartaz${i}`, 0.24, 0.3, 1400, (g: G) => { g.fillStyle = FUNDOS[i % 6]; g.fillRect(-0.13, -0.16, 0.26, 0.32); g.fillStyle = "rgba(255,255,255,.65)"; g.fillRect(-0.105, -0.135, 0.21, 0.27); g.lineCap = g.lineJoin = "round"; g.save(); g.translate(0, 0.005); g.setLineDash([0.013, 0.011]); g.lineWidth = 0.0065; g.strokeStyle = "#5a4a78"; g.beginPath(); SUMIU[i % 6](g); g.stroke(); g.restore(); });
/** cartaz do que sumiu: `i` 0 luva, 1 boné, 2 brinco, 3 chave, 4 chinelo, 5 meia. Virado para +z, com duas fitas */
export const Cartaz: React.FC<Lugar & { i: number }> = ({ p, r, s = 1, i }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.24, 0.3, 0.004]} rd={0.0015} m="papel" c={FUNDOS[i % 6]} /><mesh position={[0, 0, 0.0028]} receiveShadow><planeGeometry args={[0.236, 0.296]} /><meshStandardMaterial map={cartazT(i)} roughness={0.8} /></mesh>{[-1, 1].map((k) => <Caixa key={k} s={[0.07, 0.024, 0.002]} p={[k * 0.095, 0.142, 0.004]} r={[0, 0, k * -0.7]} rd={0.0008} m="vidroFosco" c="#fff3cf" sh={false} />)}</group>;
