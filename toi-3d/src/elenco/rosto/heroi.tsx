// O HERÓI SAGAZ · três caras para escolher (Lucas, 24/12 01h29: «uma cara menos de bobo… mais sagaz, desperto»). Mesma cabeça, mesmo corpo, azul-noite, curativo e raio.
// A esperto · B valente · C observador. O princípio (não o desenho): cabelo em massas grandes com direção, traço de cima do olho grosso que corta a íris, sobrancelha sempre em cena, boca de um lado só.
// Para a pose usar, cada um no seu lado (0 = esquerda da tela, 1 = direita): pálpebra `o0`/`o1`, sobrancelha `b0`/`b1`, canto da boca `ms`, raio `tu` (negativo baixa: pensa; positivo arma: entendeu). Prontas em `JEITOS`.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa, PoseP } from "../../v4/atuar";
import { FACE0, Proprio } from "../../v4/rosto";
import { V3, cl, mix, sm } from "../../v4/num";
import { TM, useTubo } from "../../v4/malha";
import { Fio } from "../../pecas/cabelo";
import { Raio } from "../../v4/ator";
import { arte2 } from "../../pecas/arte";
import { Couro, cascoG, dirc, fioM, linhaCurta, pele } from "../cabelo/topo";
import { Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, arregala, cara, pesos, proprio, vai } from "./traco";
import { HEROI_V, HeroiV } from "./heroi-chave";
import "./caretas";
import "./caretas/turma";
import { careta } from "../../v4/careta";

type V = "A" | "B" | "C";
const PRETO = "#262058", IRIS = "#1f9c8c";
export const JEITOS: Record<string, PoseP> = {
  /** olha para cima e calcula: uma pálpebra desce, a outra sobrancelha sobe, o raio baixa */
  pensa: { ...FACE0, o0: 0.78, o1: 0.95, b0: -0.25, b1: 0.55, gx: 0.45, gy: 0.6, ms: 0.3, mw: 0.45, tu: -0.35 } as PoseP,
  /** entendeu: olho abre, canto da boca sobe, o raio arma */
  entendeu: { ...FACE0, o0: 1.08, o1: 1.08, b0: 0.2, b1: 0.6, mc: 0.6, ms: 0.75, mw: 0.62, tu: 0.5 } as PoseP,
  /** deu certo: o riso de dentes, de um lado só (a cara-assinatura dele) */
  deuCerto: { ...FACE0, o0: 0.86, o1: 0.92, b0: 0.1, b1: 0.55, mc: 0.95, ms: 0.35, mo: 0.3, te: 0.7, mw: 0.78, lb: 0.2, tu: 0.3 } as PoseP,
  /** não acredita: meio olho e uma sobrancelha */
  duvida: { ...FACE0, o0: 0.55, o1: 0.8, b0: -0.35, b1: 0.6, gx: 0.6, ms: 0.35, mw: 0.42 } as PoseP,
};

// ---------------- o rosto ----------------
/** o que os três fazem igual: parado já tem opinião; o susto é cheio e volta para a cara esperta */
const jeitoDe = (o: { ms: number; mc: number; mw: number; o: number; sorri: number; dente?: number; b?: [number, number] }) => (c: Cara, w: ReturnType<typeof pesos>) => {
  const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * sm(0.2, 0.5, Math.max(c.o0, c.o1)) * (1 - sm(0.2, 0.6, c.mr)) * (1 - sm(0.15, 0.5, c.mv)), fala = sm(0.05, 0.3, c.mo), reto = calma * (1 - fala) * (1 - sm(0.1, 0.35, Math.abs(c.ms)));
  c.ms += o.ms * reto; c.mc += o.mc * reto; c.mw *= mix(1, o.mw, calma); if (c.o0 > 0.1) c.o0 *= mix(1, o.o, calma); if (c.o1 > 0.1) c.o1 *= mix(1, o.o, calma); if (o.b) { c.b0 += o.b[0] * calma; c.b1 += o.b[1] * calma; }
  if (o.dente) c.fg = Math.max(c.fg, o.dente * Math.max(calma, w.ri) * (1 - fala));
  // sorriso: sobe de um lado, e o olho aperta em vez de arredondar
  c.ms = mix(c.ms, Math.max(c.ms, o.sorri), w.ri * (1 - w.gar)); c.lb = Math.max(c.lb, 0.2 * w.ri * (1 - w.gar)); if (c.o0 > 0.3) c.o0 *= 1 - 0.1 * w.ri; if (c.o1 > 0.3) c.o1 *= 1 - 0.1 * w.ri; c.b1 += 0.25 * w.ri * (1 - w.gar);
  // susto: a boca cabe no queixo; vergonha e tristeza: a sobrancelha larga a cara de quem manda
  vai(c, "mo", 0.45, w.su * sm(0.5, 0.95, c.shk) * sm(0.45, 0.7, c.mo)); vai(c, "my", -0.2, w.su); const mole = Math.max(w.ve, w.tr); c.a0 += 0.4 * mole; c.a1 += 0.4 * mole; c.b0 += 0.2 * mole; c.b1 += 0.2 * mole;
  // mentira: olha para o lado e uma sobrancelha entrega
  vai(c, "gx", -0.8, w.me); vai(c, "ms", 0.8, w.me); vai(c, "mc", 0.45, w.me); vai(c, "b0", -0.2, w.me); vai(c, "b1", 0.7, w.me); vai(c, "o0", 0.72, w.me); vai(c, "o1", 0.85, w.me); };
const RUBOR: Rosto["rubor"] = [0.62, 0.17, 0.1, 0.058, 0.2];
export const ROSTOS: Record<V, Rosto> = {
  // olho de gato, uma sobrancelha acima da outra, meio sorriso
  A: { rubor: RUBOR, olho: { th: 0.315, y: 0.022, w: 0.106, h: 0.05, ci: -0.042, co: -0.08, pico: 0.1, cheio: 0.75, fundo: 3.05, fcheio: 0.85, irx: 0.08, iry: 0.12, iy: 0.016, cor: IRIS, lc: 0.036, lb: 0.012, reta: 1, limpo: true, feliz: [2.3, 0] },
    sobr: { l: 0.175, g: [0.046, 0.052, 0.022], arco: 0.018, pico: 0.6, y: -0.176, x: 0.012, cai: -0.07, mov: 0.45, cor: PRETO, d: { y: -0.206, arco: 0.036, cai: -0.05 } },
    boca: { w: 0.98, lw: 0.03, afina: 0.45, canto: [0.022, 0], dente: { h: 1, n: 5 } }, jeito: jeitoDe({ ms: 0.5, mc: 0.48, mw: 0.94, o: 0.92, sorri: 0.52 }) },
  // olho grande, traço reto, sobrancelha baixa, canino
  B: { rubor: RUBOR, olho: { th: 0.32, y: 0.024, w: 0.104, h: 0.045, ci: -0.07, co: -0.09, pico: 0.1, cheio: 0.9, fundo: 3.9, fcheio: 0.9, irx: 0.079, iry: 0.124, iy: 0.016, cor: IRIS, lc: 0.041, lb: 0.012, reta: 1, limpo: true, feliz: [2.6, 0] },
    sobr: { l: 0.18, g: [0.054, 0.062, 0.028], arco: 0.012, pico: 0.6, y: -0.18, x: 0.01, cai: -0.08, mov: 0.45, sobe: 0.42, cor: PRETO },
    boca: { w: 1.12, lw: 0.031, afina: 0.35, canto: [0.028, 0], presa: 0.72, dente: { h: 1.1, n: 5 } }, jeito: jeitoDe({ ms: 0.22, mc: 0.72, mw: 1.08, o: 0.97, sorri: 0.3, dente: 1 }) },
  // pálpebra pesada, íris grande, boca reta com um canto erguido
  C: { rubor: RUBOR, olho: { th: 0.31, y: 0.028, w: 0.106, h: 0.044, ci: -0.068, co: -0.07, pico: 0, cheio: 0.8, fundo: 3.6, fcheio: 0.88, irx: 0.086, iry: 0.124, iy: 0.024, cor: "#2f7fa3", lc: 0.034, lb: 0.011, reta: 1, limpo: true, feliz: [2.2, 0.2] },
    sobr: { l: 0.17, g: [0.036, 0.044, 0.018], arco: 0.016, pico: 0.55, y: -0.165, x: 0.012, cai: -0.03, mov: 0.45, cor: PRETO, e: { y: -0.196, arco: 0.032 } },
    boca: { w: 0.82, lw: 0.028, afina: 0.4, canto: [0.02, 0], dente: { h: 1, n: 5 } }, jeito: jeitoDe({ ms: 0.45, mc: 0.26, mw: 0.9, o: 0.87, sorri: 0.45 }) },
};
const DESENHO = Object.fromEntries((Object.keys(ROSTOS) as V[]).map((k) => { const R = ROSTOS[k], J = cara(R), ag = arregala(R); return [k, { jeito: J, olhos: (g, d, f, t, S) => proprio(ag(f as Cara)).olhos(g, d, f, t, S), boca: (g, d, f, t, S) => proprio(R).boca(g, d, f, t, S) } as Proprio]; })) as Record<V, Proprio>;

// ---------------- a cabeça: a mesma para os três, com um queixo leve ----------------
const formaN = cabeca({ fino: 0.1, de: 0.2, baixo: 1.0, queixo: [0.009, -1.02, 0.4], boch: [0.008, -0.42, 0.4], abre: 0.04 });

// ---------------- o cabelo: massas grandes, cada uma com ponta e direção ----------------
/** massa de cabelo por pontos no espaço da cabeça: larga na raiz, cheia no meio, ponta viva */
const Ponta: React.FC<{ P: V3[]; w: number; th?: number; n?: V3; c: string; lod: number; bal?: V3; cheia?: number; ol?: number }> = ({ P, w, th = 0.14, n, c, lod, bal = [0, 0, 0], cheia = 0.3, ol = 1 }) => { const N = lod > 1 ? 10 : 22, tb = useTubo(N, lod > 1 ? 8 : 16), B = new THREE.Vector3(...bal), pts = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p))).getPoints(N - 1).map((v, i) => v.addScaledVector(B, (i / (N - 1)) ** 1.7));
  tb.set(pts, (u) => { const f = u < cheia ? 0.74 + 0.26 * Math.sin((u / cheia) * (Math.PI / 2)) : ((1 - u) / (1 - cheia)) ** 0.82; return [Math.max(0.003, (w / 2) * f), Math.max(0.003, (th / 2) * f)]; }, n ? new THREE.Vector3(...n) : new THREE.Vector3(...P[0]).normalize()); return <TM geo={tb.g} c={c} mat={lod > 1 ? undefined : fioM(c)} ol={ol} pz={1.1} />; };
type M = [P: V3[], w: number, o?: { th?: number; n?: V3; cheia?: number; b?: number }];
/** mecha que sai da pele em [az, el] e aponta para [az2, el2] a `h` da cabeça */
const sai = (az: number, el: number, az2: number, el2: number, h: number, w: number, o: NonNullable<M[2]> = {}): M => { const a = dirc(az, el), b = dirc(az2, el2), m = a.clone().lerp(b, 0.38).normalize(), v = (q: THREE.Vector3, r: number): V3 => [q.x * r, q.y * r, q.z * r]; return [[v(a, 0.47), v(m, 0.53 + h * 0.42), v(b, 0.5 + h)], w, o]; };
const MASSAS: Record<V, M[]> = {
  // A: três pontas grandes varridas para a direita da tela, em leque; o raio nasce entre elas
  A: [[[[-0.3, 0.27, 0.27], [-0.2, 0.45, 0.35], [0.08, 0.56, 0.35], [0.38, 0.58, 0.26], [0.72, 0.7, 0.12]], 0.31, { th: 0.24, n: [-0.1, 0.5, 1], cheia: 0.2 }], [[[-0.16, 0.36, 0.1], [0.0, 0.56, 0.12], [0.29, 0.68, 0.06], [0.62, 0.84, -0.04]], 0.32, { th: 0.24, n: [-0.4, 0.6, 0.8], cheia: 0.3 }], [[[-0.22, 0.36, -0.06], [-0.2, 0.6, -0.04], [-0.05, 0.77, -0.08], [0.17, 0.94, -0.16]], 0.34, { th: 0.26, n: [-0.6, 0.2, 0.8], cheia: 0.3 }], [[[0.06, 0.42, -0.22], [0.3, 0.52, -0.28], [0.66, 0.55, -0.34]], 0.32, { th: 0.2, n: [0, 1, 0.3], cheia: 0.3 }],
    // o que cai na testa e o que sai do lado
    [[[-0.26, 0.36, 0.28], [-0.37, 0.3, 0.33], [-0.4, 0.11, 0.34]], 0.17, { th: 0.07 }], [[[-0.08, 0.42, 0.32], [-0.2, 0.33, 0.43], [-0.25, 0.14, 0.45]], 0.18, { th: 0.07 }],
    sai(2.3, 0.05, 2.45, -0.38, 0.07, 0.2, { th: 0.1 }), sai(-2.4, 0.05, -2.35, -0.38, 0.07, 0.2, { th: 0.1 }), sai(3.05, 0.1, 3.1, -0.42, 0.08, 0.22, { th: 0.1 })],
  // B: mechas grossas para cima e para trás, tortas para o mesmo vento; nuca espetada
  B: [sai(-0.66, 0.6, -0.98, 0.92, 0.2, 0.34, { th: 0.2 }), sai(-0.14, 0.66, -0.12, 1.16, 0.28, 0.36, { th: 0.22 }), sai(0.44, 0.62, 0.86, 1.02, 0.28, 0.34, { th: 0.2 }), sai(1.0, 0.52, 1.36, 0.66, 0.2, 0.28, { th: 0.17 }), sai(-1.3, 0.5, -1.5, 0.48, 0.16, 0.26, { th: 0.15 }),
    sai(-1.7, 1.0, -2.5, 1.05, 0.28, 0.36, { th: 0.2 }), sai(1.8, 1.0, 2.5, 0.9, 0.28, 0.36, { th: 0.2 }), sai(3.1, 1.1, 2.75, 1.15, 0.3, 0.36, { th: 0.2 }), sai(2.3, 0.5, 1.95, 0.2, 0.2, 0.3, { th: 0.15 }), sai(-2.4, 0.5, -1.95, 0.22, 0.2, 0.3, { th: 0.15 }), sai(-2.8, 0.75, -2.3, 0.72, 0.22, 0.32, { th: 0.16 }), sai(2.1, 0.0, 2.2, -0.24, 0.13, 0.22, { th: 0.11 }), sai(-2.1, 0.0, -2.2, -0.24, 0.13, 0.22, { th: 0.11 }), sai(3.0, 0.3, 3.25, -0.34, 0.15, 0.28, { th: 0.13 }), sai(-2.7, -0.1, -2.7, -0.42, 0.11, 0.2, { th: 0.1 }), sai(2.7, -0.1, 2.7, -0.42, 0.11, 0.2, { th: 0.1 }),
    // duas que escapam para a testa
    [[[-0.14, 0.38, 0.33], [-0.25, 0.33, 0.43], [-0.22, 0.17, 0.46]], 0.15, { th: 0.07 }], [[[0.02, 0.38, 0.34], [-0.02, 0.34, 0.48], [0.05, 0.2, 0.49]], 0.13, { th: 0.06 }]],
  // C: franja desfiada que cai sobre a sobrancelha da direita, topo solto para trás
  C: [[[[-0.1, 0.44, 0.18], [0.04, 0.5, 0.37], [0.25, 0.34, 0.46], [0.36, 0.08, 0.42]], 0.21, { th: 0.09, cheia: 0.4 }], [[[-0.12, 0.45, 0.16], [-0.04, 0.49, 0.4], [0.1, 0.33, 0.5], [0.2, 0.1, 0.49]], 0.2, { th: 0.09, cheia: 0.4 }], [[[-0.14, 0.45, 0.16], [-0.14, 0.46, 0.4], [-0.06, 0.33, 0.5], [0.04, 0.2, 0.51]], 0.18, { th: 0.08, cheia: 0.4 }], [[[0.0, 0.45, 0.14], [0.24, 0.46, 0.28], [0.42, 0.28, 0.32], [0.49, 0.04, 0.25]], 0.22, { th: 0.09, cheia: 0.4 }], [[[-0.16, 0.45, 0.14], [-0.28, 0.44, 0.32], [-0.36, 0.3, 0.36], [-0.36, 0.17, 0.38]], 0.18, { th: 0.08, cheia: 0.4 }], [[[-0.15, 0.45, 0.16], [-0.2, 0.46, 0.38], [-0.2, 0.33, 0.45], [-0.13, 0.22, 0.485]], 0.15, { th: 0.07, cheia: 0.4 }],
    sai(-0.5, 1.12, -1.1, 1.22, 0.16, 0.17, { th: 0.09 }), sai(0.35, 1.2, 0.9, 1.3, 0.15, 0.16, { th: 0.09 }), sai(-1.9, 1.2, -2.3, 0.95, 0.2, 0.28, { th: 0.14 }), sai(1.3, 0.8, 1.62, 0.56, 0.24, 0.26, { th: 0.13 }), sai(1.0, 1.2, 1.5, 1.05, 0.2, 0.24, { th: 0.13 }), sai(2.9, 1.1, 2.7, 0.72, 0.26, 0.3, { th: 0.15 }), sai(-2.3, 0.95, -2.3, 0.56, 0.2, 0.28, { th: 0.14 }), sai(2.2, 0.7, 2.25, 0.32, 0.17, 0.26, { th: 0.13 }), sai(2.8, 0.1, 2.85, -0.34, 0.08, 0.2, { th: 0.1 }), sai(-2.8, 0.1, -2.85, -0.34, 0.08, 0.2, { th: 0.1 })],
};
const COURO = { A: { polo: [-1.5, 0.9] as [number, number], linha: linhaCurta({ testa: 0.74, costeleta: -0.06, nuca: -0.5 }), n: 22, alto: 0.038, relevo: 0.018, ponta: 0.07, sem: 4 }, B: { polo: [PI2(), 1.1] as [number, number], linha: linhaCurta({ testa: 0.64, costeleta: -0.02, nuca: -0.5 }), n: 20, alto: 0.04, relevo: 0.022, ponta: 0.2, sem: 8 }, C: { polo: [2.6, 1.1] as [number, number], linha: linhaCurta({ testa: 0.7, costeleta: -0.04, nuca: -0.46 }), n: 26, alto: 0.036, relevo: 0.012, ponta: 0.1, sem: 6 } };
function PI2() { return Math.PI; }
/** onde o raio nasce em cada um: [lugar, giro, tamanho] */
const RAIO: Record<V, [V3, V3, number]> = { A: [[0.01, 0.52, 0.3], [-0.1, 0, -0.22], 1.5], B: [[0.06, 0.52, 0.24], [-0.05, 0, -0.06], 1.45], C: [[-0.05, 0.4, 0.05], [-0.22, 0, 0.12], 1.45] };
/** o topete reage à careta: cada ponta gira em volta da raiz, mais na ponta do que no pé */
const LEQUE = [-0.62, 0.12, -0.2, 0.62];
const penteia = (P: V3[], n: number, w: number, q: { pe?: number; murcha?: number; vento?: number }, k: number): V3[] => { const r = P[0], u = P[P.length - 1]; if (w < 0.3) return P; const a = Math.atan2(u[0] - r[0], u[1] - r[1]), pe = (q.pe ?? 0) * k, mu = (q.murcha ?? 0) * k, ve = (q.vento ?? 0) * k, g = ((LEQUE[n] ?? 0) - a) * pe + (1.95 - a) * mu + (1.2 - a) * 0.35 * ve, L = 1 - 0.16 * pe + 0.2 * ve - 0.1 * mu, L0 = Math.hypot(u[0] - r[0], u[1] - r[1]);
  return P.map((p, i) => { const f = i / (P.length - 1), h = g * (0.45 + 0.55 * f), c = Math.cos(h), s = Math.sin(h), x = (p[0] - r[0]) * L, y = (p[1] - r[1]) * L, dobra = 0.09 * pe * L0 * Math.sin(f * Math.PI) * (n % 2 ? 1 : -1); return [r[0] + x * c + y * s + dobra, r[1] - x * s + y * c + 0.05 * ve * Math.sin(f * 5), p[2] + 0.08 * mu * f] as V3; }); };
export const CabeloHeroi: React.FC<any> = ({ v, d, sx, sz, tu, lod, gira = 0, p: pose }: { v: V; d: Def; sx: number; sz: number; tu: number; lod: number; gira?: number; p?: { ct?: string; cf?: number } }) => { const q = pose && careta(pose)?.cabelo, kq = cl(pose?.cf ?? 0, 0, 1.15); const c = React.useContext(Fio) || d.hairC, sus = cl(tu, -0.5, 1.2), [p, r, s] = RAIO[v], L = lod > 1 ? MASSAS[v].filter((_, i) => i < 10) : MASSAS[v];
  return (<><Couro g={cascoG(`heroi${v}`, pele(d), COURO[v])} c={c} lod={lod} />{L.map(([P, w, o = {}], i) => { const b = (o.b ?? 0.5) * (w > 0.2 ? 1 : 0.5); return <Ponta key={i} P={q ? penteia(P, i, w, q, kq) : P} w={w * (1 - 0.14 * (q?.pe ?? 0) * kq)} th={o.th} n={o.n} cheia={o.cheia} c={c} lod={lod} bal={[sx * 0.3 * b, 0.12 * sus * b, sz * 0.22 * b]} />; })}
    <group rotation={[0, gira, 0]}><Raio p={p} r={[r[0] + sz * 0.6, r[1], r[2] - sx * 0.7]} s={s} c={c} b={0.25 + sx * 1.5 + tu} /></group></>); };

// ---------------- vestir ----------------
const ExtrasN: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => (<><Nariz lod={lod} az={az} z={0.468} ri={cl(p.mc)} n={{ y: -0.132, p: [0.06, 0.052, 0.075], sobe: 0.2, ol: [0, 0.8], risco: [0.022, 0.0065] }} /><Orelhas lod={lod} o={{ y: -0.05, s: [0.08, 0.2, 0.15], abano: 0.5, x: 0.5 }} /></>);
/** o herói que obedece à chave `HEROI_V`; com `fixo`, é sempre aquele (a folha dos três) */
export const vestirHeroi = (d: Def, fixo?: HeroiV): Def => { const A = d.pessoa!, qual = (): HeroiV => (arte2() ? fixo ?? HEROI_V.v : "hoje"), P = (): Proprio => DESENHO[qual() as V], fA = A.forma!, CA = A.Cabelo as React.FC<any>, EA = A.Extras as React.FC<any>;
  const pessoa: Pessoa = { ...A, /** manga arregaçada: postura de quem vai fazer */ mangaDe: () => (qual() === "hoje" ? undefined : 0.66), forma: (x, y, z, p, o) => (qual() === "hoje" ? fA : formaN)(x, y, z, p, o), Extras: (p: any) => (qual() === "hoje" ? <EA {...p} /> : <ExtrasN {...p} />), Cabelo: (p: any) => { const v = qual(); return v === "hoje" ? <CA {...p} /> : <CabeloHeroi {...p} v={v} d={novo} />; } };
  const novo: Def = { ...d, pessoa, face: { ...d.face, proprio: { vale: () => qual() !== "hoje", get rosto() { const v = qual(); return v === "hoje" ? undefined : ROSTOS[v]; }, marcas: (...a) => { const v = qual(); if (v !== "hoje") proprio(ROSTOS[v]).marcas!(...a); }, jeito: (f) => P().jeito(f), olhos: (...a) => P().olhos(...a), boca: (...a) => P().boca(...a) } } }; return novo; };
