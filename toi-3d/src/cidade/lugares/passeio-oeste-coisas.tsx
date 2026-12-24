// Peças que os lugares do trecho oeste dividem: laço de quem age sem ser chamado, passeio por uma linha, poste de globo, ponteiros, pombo no chão, papel.
import React from "react";
import { Def, P, Pose, PoseP, anda, corre, seq } from "../../v4/atuar";
import { PomboB as Pombo } from "../../pecas/rua/bichos-mais";
import { PI, V3, cl, mix, sm } from "../../v4/num";
import { Alguem, At } from "../gente";
import { M, Obra, rnd } from "../obra";
import { LAMPADAS } from "../quarteirao";
import { Peca, disco } from "./rio-coisas";
import { globo2, mala2, papel2 } from "../../pecas/rua/oeste-soltos";
import { PomboVoaB as PomboVoa } from "../../pecas/rua/bichos-cidade";

/** segundos da deixa; quem não foi chamado (−99) repete a cena sozinho a cada `T` s, começando `ini` s antes do gesto */
export const laco = (u: number, t: number, T: number, ini = -1.2, fase = 0) => (u < -98.5 ? ((((t + fase) % T) + T) % T) + ini : u);
/** linha fechada de pontos: metros andados → lugar e rumo */
export const linha = (Q: V3[], fecha = true) => { const R = fecha ? [...Q, Q[0]] : Q, L = [0]; for (let i = 1; i < R.length; i++) L.push(L[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][2] - R[i - 1][2])); const T = L[L.length - 1], em = (m: number): V3 => { m = fecha ? ((m % T) + T) % T : cl(m, 0, T); let i = 1; while (i < L.length - 1 && m > L[i]) i++; const k = (m - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [0, 1, 2].map((c) => mix(R[i - 1][c], R[i][c], k)) as V3; }; return { T, em, ry: (m: number) => { const a = em(m - 0.35), b = em(m + 0.35); return Math.atan2(b[0] - a[0], b[2] - a[2]); } }; };
/** passada que não escorrega: `m` = metros andados */
export const passo = (d: Def, m: number, a = 1): PoseP => anda((m * 4.25) / d.k / a, a);
export const corrida = (d: Def, m: number, a = 1): PoseP => corre((m * 1.88) / d.k / a, a);
/** pose parada */
export const P0 = (...p: PoseP[]): Pose => seq(0, [[-1, [P(...p)]]]);
/** quem passeia numa linha fechada, na sua velocidade, com a cara e as mãos que tiver */
export const Passeia: React.FC<{ d: Def; q: V3[]; v: number; m0?: number; t: number; cam: V3; seed: number; jeito: (t: number) => PoseP } & Omit<Partial<React.ComponentProps<typeof Alguem>>, "q" | "d" | "at" | "t" | "cam" | "seed">> = ({ d, q, v, m0 = 0, t, cam, seed, jeito, ...r }) => { const L = React.useMemo(() => linha(q), [q]), at: At = (tt) => { const m = m0 + v * tt; return { p: P0(passo(d, m, 0.9), jeito(tt)), w: { pos: L.em(m), ry: L.ry(m) } }; }; return <Alguem d={d} at={at} t={t} cam={cam} seed={seed} {...r} />; };

/** poste de ferro com globos: acende com a rua */
export const globo = (o: Obra, x: number, z: number, cor = "#1f9e8f", y = 0) => o.em([x, y, z], 0, () => { LAMPADAS.push(o.mundo([0, 5.42, 0])) /* a poça de luz nasce 5,28 abaixo: acima do calçamento */; if (o.v2) return globo2(o, cor); const K = { m: M.metal }; o.cil([0, 0, 0], 0.34, 0.26, 0.5, cor, { ...K, ol: 0.026 }, 10); o.cil([0, 0.5, 0], 0.11, 0.08, 4.2, cor, { ...K, ol: 0.022 }, 10); o.cil([0, 1.5, 0], 0.17, 0.17, 0.12, "#ffd23f", { ...K, ol: 0.014 }, 10); o.barra([-0.62, 4.5, 0], [0.62, 4.5, 0], 0.055, cor, { ...K, ol: 0.016 }); for (const [a, b] of [[-0.62, 4.82], [0.62, 4.82], [0, 5.12]]) { o.cil([a, b - 0.34, 0], 0.1, 0.16, 0.14, cor, { ...K, ol: 0.014 }, 10); o.esf([a, b, 0], 0.46, "#fff3c8", { m: M.luz, k: [1, 1.45], semente: 0.03, ol: 0.022 }, true); } });
/** ponteiros de relógio de parede, com a hora do dia; `adianta` em minutos */
export const Ponteiros: React.FC<{ p: V3; ry?: number; r: number; hora: number; t: number; adianta?: number }> = ({ p, ry = 0, r, hora, t, adianta = 0 }) => { const h = hora + adianta / 60, mi = (h % 1) * 60, pulo = Math.floor(t) % 1 === 0 ? 0.02 * Math.exp(-(t % 1) * 9) * Math.sin((t % 1) * 60) : 0; return <group position={p} rotation={[0, ry, 0]}>{([["ponteiro-hora", 0.56, 0.17, (h / 12) * 2 * PI], ["ponteiro-min", 0.86, 0.11, (mi / 60) * 2 * PI + pulo]] as const).map(([n, c, w, a], i) => <Peca key={n} nome={n} f={(o) => { o.cx([0, c / 2 - 0.08, 0], [w * 0.8, c, 0.05], "#2a2150", { ol: 0.02 }); o.esf([0, c - 0.06, 0], [w * 1.7, w * 1.7, 0.06], "#2a2150", { ol: 0.016 }); }} p={[0, 0, 0.03 + i * 0.05]} r={[0, 0, -a]} s={r} />)}<Peca nome="ponteiro-pino" f={(o) => disco(o, [0, 0, 0], 0.11, 0.1, "#e8453b", "z", { ol: 0.016 })} p={[0, 0, 0.12]} s={r} /></group>; };
/** bando de pombos que cisca no chão e levanta quando `u` passa de 0 (volta aos poucos). `f` = de onde vem o susto */
export const Bando: React.FC<{ L: V3[]; t: number; u?: number; f?: V3; seed?: number; s?: number }> = ({ L, t, u = -9, f, seed = 0, s = 1 }) => (<>{L.map((p, i) => { const v = u - 0.06 * (i % 4) - 0.03, n = rnd(i * 7 + seed); if (v > 0 && v < 6.5) { const a = f ? Math.atan2(p[2] - f[2], p[0] - f[0]) + (n - 0.5) : n * 6.28, sobe = sm(0, 1.6, v) * (4 + 3 * n), des = sm(6.5, 4.4, v), k = sm(0, 1.8, v) * des, q: V3 = [p[0] + Math.cos(a + v * 0.5) * 5 * k, p[1] + sobe * des + 0.12, p[2] + Math.sin(a + v * 0.5) * 5 * k]; return <PomboVoa key={i} p={q} t={t + n} s={1.15 * s} ry={-a - v * 0.5} />; } const c = Math.floor(t * 0.7 + n * 9), bica = Math.max(0, Math.sin((t * 1.6 + n * 9) * PI)) ** 6; return <Pombo key={i} p={[p[0] + 0.25 * (rnd(c + i) - 0.5), p[1], p[2] + 0.25 * (rnd(c * 3 + i) - 0.5)]} ry={rnd(c * 5 + i) * 6.28} t={t} s={1.15 * s} cab={[0.9 * bica, 0, 0]} seed={i} c={i % 3 ? "#a9b4d0" : "#e6e2ee"} />; })}</>);
/** folha de papel solta (só risquinhos de menos, nenhuma letra) */
export const papelF = (o: Obra) => { if (o.v2) return papel2(o); o.cx([0, 0, 0], [0.3, 0.008, 0.4], "#fffaf0", { ol: 0.01 }); for (let k = 0; k < 4; k++) { o.cx([-0.07, 0.006, -0.12 + k * 0.08], [0.06, 0.004, 0.018], "#e8453b", { ol: 0 }); o.cx([0.04, 0.006, -0.12 + k * 0.08], [0.12, 0.004, 0.014], "#9a94b4", { ol: 0 }); } };
/** janelinha com luz e cortina, para casas de mentira e fundos de mala */
export const mala = (o: Obra, p: V3, s: V3, cor: string, ry = 0, tiras = "#ffd23f") => o.em(p, ry, () => { if (o.v2) return mala2(o, s, cor, tiras); o.cx([0, s[1] / 2, 0], s, cor, { ol: 0.022, m: M.madeira }); for (const k of [-0.3, 0.3]) o.cx([k * s[0], s[1] / 2, 0], [s[0] * 0.08, s[1] + 0.012, s[2] + 0.012], tiras, { ol: 0.008 }); o.barra([-0.12 * s[0], s[1], 0], [0.12 * s[0], s[1] + 0.05, 0], 0.02, "#5a3a22", { ol: 0.008 }, 6); for (const a of [-1, 1]) for (const b of [-1, 1]) o.esf([(a * s[0]) / 2, (b > 0 ? 1 : 0) * s[1], s[2] / 2], 0.07 * Math.min(1.4, s[1] * 2), "#ffe59a", { m: M.metal, ol: 0.008 }); });
/** sentado num assento a `y1` do chão `y0`: altura da raiz e pés */
export const sentado = (d: Def, y1: number, y0: number, abre = 0.05, frente = 0.5): { y: number; f: PoseP } => { const y = y1 + 0.09 - (d.foot + d.leg) * d.k, u = (y0 - y) / d.k; return { y, f: { f0: [abre, u, frente], f1: [abre, u, frente], ag: 0 } }; };
