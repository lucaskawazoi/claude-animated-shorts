// TP2 · b1.2 «Com uma»: a mochila de pedra da Lia, na calçada da casa deles, dentro da cidade de verdade. Composição própria (TP2M, tela da cidade), emendada no lugar dos quadros 99 a 158 de TP2B.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Vivo } from "../v4/palco";
import { F, seq } from "../v4/atuar";
import { V3, cl, kick, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { tremor } from "../v4/efeitos";
import { GEO, TM, toonM } from "../v4/malha";
import { Gato, Passarinho } from "../v4/coisas";
import { AVO, CabecaAvo } from "../v4/coisas-l2";
import { TelaCidade } from "../cidade/ar";
import { Cidade } from "../cidade/Cidade";
import { hora } from "../cidade/horas";
import { CH, ElencoMochila, camMochila } from "./cena01";
export const QM = 60; // quadros
const O: V3 = [-170.35, 0.15, -63.55], H = 8.6, SAI = CH + 0.28; // O + [0, 0, 2.3] = os pés dele
const avo = (u: number) => ({ p: seq(u, [[0, [F.prosa, both([-0.16, 0.0, 0.6], "punho"), { ny: 0.35, gy: -0.3 }]], [CH - 0.1, [F.espanto, { ny: 0.25, gy: -0.3, gx: 0.3 }], 0.12], [SAI + 0.3, [F.alegre, both([0.3, 0.75, 0.35], "aberta"), { ny: 0.2, np: -0.08 }], 0.16]]), w: { pos: [-172.05, 0.48, -66.35] as V3, ry: 0.12 } });
const Borboleta: React.FC<{ t: number; p: V3; c: string; k: number }> = ({ t, p, c, k }) => { const f = 1.0 * Math.sin(t * 26 + k); return <group position={[p[0] + 0.34 * Math.sin(t * 1.9 + k), p[1] + 0.12 * Math.sin(t * 4.3 + k), p[2] + 0.2 * Math.cos(t * 1.5 + k)]} rotation={[0.3, t * 1.2 + k, 0]}>{[-1, 1].map((s) => <group key={s} rotation={[0, 0, s * (0.35 + f * 0.7)]}><TM geo={GEO.sphL} c={c} p={[s * 0.035, 0, 0]} s={[0.07, 0.008, 0.06]} ol={0.35} /></group>)}</group>; };
/** quem mora na frente: a avó na janela, o gato em cima da cerca, os passarinhos que fogem do susto, a borboleta que nem viu, e a pedra que caiu da mochila e rola até o meio-fio */
const Rua: React.FC<{ tt: number; t: number; cam: V3 }> = ({ tt, t, cam }) => { const v = cl((tt - SAI) / 0.9), pe = cl((tt - SAI - 0.12) / 0.32), ro = Math.max(0, tt - SAI - 0.44); return (<>
  <Vivo d={AVO} at={avo} t={tt} t0={0} cam={cam} q={700} seed={21} cabeca={<CabecaAvo />} />
  <Gato p={[-171.72, 0.86, -62.7]} ry={0.4 + 0.5 * sm(SAI, SAI + 0.1, tt)} s={1.0} t={t} sus={sm(SAI, SAI + 0.08, tt) * (1 - sm(SAI + 0.9, SAI + 1.3, tt))} />
  {([[-172.7, 0.0, "#4fb4ff"], [-172.45, 1.4, "#ff8a5f"], [-168.05, 0.7, "#ffd23f"]] as const).map(([x, k, c], i) => { const w = cl(v * 1.25 - 0.08 * i); return <Passarinho key={i} p={[x + (i < 2 ? -2.4 : 2.2) * w, 0.85 + 0.02 * Math.abs(Math.sin(t * 5 + k * 3)) * (w ? 0 : 1) + 2.6 * w * w + 0.5 * w, -62.7 + 0.8 * w]} ry={w ? (i < 2 ? -1.2 : 1.2) : 0.5 * Math.sin(Math.floor(t * 2 + k) * 2.1)} s={1.15} t={t + i} voa={w > 0 ? 1 : 0} c={c} />; })}
  <Borboleta t={t} p={[-167.6, 0.85, -62.3]} c="#ffffff" k={1} /><Borboleta t={t} p={[-172.9, 0.75, -62.1]} c="#ffb52e" k={3} />
  {pe > 0 ? <TM geo={GEO.sphM} c="#c9cbe0" p={[O[0] + 0.3 + 0.18 * pe + 0.5 * ro, O[1] + 0.06 + 1.62 * (1 - pe * pe) * (1 - pe) + 0.12 * kick(ro, 14, 6), O[2] + 2.62 + 0.08 * ro]} r={[0, 0, -6 * (pe + 2 * ro)]} s={[0.17, 0.13, 0.15]} ol={0.8} /> : null}
  {tt > SAI ? Array.from({ length: 16 }, (_, i) => { const u = cl((tt - SAI) / (0.4 + 0.03 * i)), a = i * 0.41 + 0.2 * (i % 3); return u >= 1 ? null : <mesh key={i} geometry={GEO.sphL} material={toonM("#f3e3cf")} position={[O[0] + (0.3 + (0.5 + 0.3 * (i % 3) / 2) * Math.sqrt(u)) * Math.cos(a), O[1] + 0.03 + (0.05 + 0.08 * (i % 4)) * u, O[2] + 2.4 + (0.16 + 0.35 * u) * Math.sin(a)]} scale={(0.05 + 0.025 * (i % 3)) * (1 - u * u)} />; }) : null}</>); };
export const Mochila: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const q = useCurrentFrame(), { width: w, height: h, fps } = useVideoConfig(), tt = (lista ? lista[Math.min(q, lista.length - 1)] : q / fps) + 0.01, t = 3.95 + tt, cam = camMochila(tt), k = tremor(tt, [[CH + 0.42, 0.06]]) as any, s: V3 = Array.isArray(k) ? [k[0] ?? 0, k[1] ?? 0, 0] : [0, 0, 0], mundo = (p: V3): V3 => [p[0] + O[0] + s[0], p[1] + O[1] + s[1], p[2] + O[2]], C = { p: mundo(cam.p), l: mundo(cam.l), fov: cam.fov, near: 0.1 } as any, d = Math.hypot(cam.p[0], cam.p[2] - 2.3);
  return <TelaCidade w={w} h={h} leve={leve} chave="TP2M" q={{ cam: C, antes: C, hora: H, t, sombra: { p: [O[0], 0.8, O[2] + 1.4], r: 9 }, molha: 0, borra: 0, foco: d, faixa: 2.6, boke: 1.5, ao: 0.6, sat: 0.14,
    nos: <><Cidade cam={C.p} t={t} hora={H} noite={hora(H).noite} desde={() => -99} /><group position={O}><ElencoMochila c={{ t, tt, d: 2.41, f: q } as any} cam={cam} /></group><Rua tt={tt} t={t} cam={C.p} /></> }} />; };
