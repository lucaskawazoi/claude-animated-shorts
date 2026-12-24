// O gigante como LUGAR: onde ele fica em pé na avenida, e como prender gente na cara, no cabelo e na roupa dele (cenas 12 a 14). 1 unidade da cabeça = 33,6 m.
import { MergulhoArte } from "./campo-arte";
import { arte2 } from "../pecas/arte";
import React from "react";
import * as THREE from "three";
import { naRoupa } from "../elenco/objetos-adultos";
import { F, Pose, REST, World, solve } from "../v4/atuar";
import { GEO, TM, Traco } from "../v4/malha";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import type { Cam, Ctx } from "../v4/palco";
import { O } from "./c01";
import { GIG, Gigante, KGIG } from "./gigante";
import { FILA, NaFila, Um } from "./medos2";
import { L, S, naCara } from "./util8";

/** em pé no fim da avenida, um pé na frente do outro para não pisar em casa: o da FRENTE (0, o direito) é o do curativo */
export const G0: V3 = [-214, 0, -2.8], TRAS: V3 = [-205, 3.4, -3.3], FRENTE: V3 = [-223, 3.4, -2.3];
export const DOR: Partial<Pose> = { ...F.triste, tears: 0, gy: 0.12 };
const soma3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** a pose dele parado, respirando devagar (nada de `vida`: há gente agarrada nele). `d` = quanto o lugar inteiro anda; `p0`/`p1` = tornozelos no mundo */
export const emPe = (t: number, o: Partial<Pose> = {}, w: { d?: V3; ry?: number; p0?: V3; p1?: V3; y?: number } & Partial<World> = {}): S => { const { d = [0, 0, 0], ry = O, p0 = FRENTE, p1 = TRAS, y = 0, ...r } = w, b = Math.sin(t * 1.5); return { p: { ...REST, ...DOR, ag: 0.16, np: 0.1 + 0.012 * Math.sin(t * 0.8), nr: 0.014 * Math.sin(t * 0.9), cp: 0.06, sh: -0.12, br: 0.02 * b, tu: 0.25 + 0.06 * Math.sin(t * 1.25), m0: [0.16, -0.93, 0.05 + 0.05 * Math.sin(t * 0.9)], m1: [0.16, -0.93, 0.05 - 0.05 * Math.sin(t * 0.9)], h0: "solta", h1: "solta", ...o }, w: { pos: soma3([G0[0], y + 0.22 * b, G0[2]], d), ry, k: KGIG, wf0: [soma3(p0, d), 1], wf1: [soma3(p1, d), 1], ...r } }; };
/** o gigante no plano: `f(u)` em segundos desde o corte */
export const Gg: React.FC<{ c: Ctx; cam: Cam; f: (u: number) => S; q?: number; casas?: number; mato?: number }> = ({ c, cam, f, q = 2048, casas = 7, mato = 0.3 }) => <Gigante c={c} cam={cam.p} at={L(c, f)} q={q} casas={casas} mato={mato} vida={0} />;
/** ponto da cabeça dele (raio 0,5; +z = frente do rosto, +x = esquerda dele) no mundo */
export const noRosto = (s: S, o: V3): V3 => naCara(GIG, s, o);
/** ponto da roupa: `u` 0 (barra) a 1 (gola), `ang` 0 = barriga, π = costas, +π/2 = esquerda dele; `ry` = para fora */
export const noPano = (s: S, u: number, ang: number, f = 0.004): { p: V3; ry: number } => { const j = solve(GIG, s.p, s.w), q = naRoupa(GIG, j, u, ang, f), v = q.p.applyMatrix4(j.root), n = new THREE.Vector3(0, 0, 1).applyQuaternion(q.q).transformDirection(j.root); return { p: [v.x, v.y, v.z], ry: Math.atan2(n.x, n.z) }; };
/** ponta do topete e base dele, no espaço da cabeça (com a dobra `tu` da pose) */
export const topete = (tu: number, y = 0.36): V3 => { const b = 0.25 + tu, u = y / 0.36, th = b * u * u, x0 = mix(0.01, 0.07, cl(u)), x = x0 * Math.cos(th) + b * 0.13 * u * u, h = y * (1 - 0.12 * b * b * u) - x0 * Math.sin(th), c = Math.cos(0.14), s = Math.sin(0.14); return [0.02 + x * c + h * s, 0.485 - x * s + h * c, -0.01]; };
/** a cabeça dele no mundo */
export const CAB = (s: S): V3 => noRosto(s, [0, 0, 0]);
/** os quarenta, agarrados no moletom: pontos de cor. `k` = tamanho (maior que o real para se ler de longe) */
export const NoMoletom: React.FC<{ s: S; t: number; k?: number; n?: number; fora?: (i: number) => boolean }> = ({ s, t, k = 2.6, n = 40, fora = () => false }) => <>{Array.from({ length: n }, (_, i) => { if (fora(i)) return null; const f: NaFila = FILA[i % FILA.length], ang = PI + (rnd(i * 3 + 1) - 0.5) * 3.6, u = 0.06 + 0.86 * ((i * 0.618) % 1), q = noPano(s, u, ang, 0.006), e = f.s * k; return <Um key={i} f={f} p={[q.p[0], q.p[1] - 0.6 * e + 0.12 * k * Math.sin(t * (3 + 2 * rnd(i)) + i), q.p[2]]} ry={q.ry} s={k} t={t + i * 0.37} m0={[-0.5, 1.1, -0.1]} m1={[0.5, 1.1, -0.1]} ol={[0.6 * Math.sin(t + i), 0.2]} bo={0.3 + 0.4 * rnd(i)} br={0.3} />; })}</>;
/** o ponto do ouvido esquerdo dele (a orelha do boneco nasce quando a câmera está de lado) */
export const OUVIDO: V3 = [0.545, -0.05, 0.0];
/** a água que sobe quando o pé cai: coroa de gotas e espuma. `r` = raio do buraco, em metros; `u` = segundos desde a batida */
export const Mergulho: React.FC<{ p: V3; u: number; r?: number; h?: number }> = ({ p, u, r = 9, h = 13 }) => arte2() ? <MergulhoArte p={p} u={u} r={r} h={h} /> : u < 0 || u > 2.6 ? null : <Traco.Provider value={0.05}><group position={p}>{Array.from({ length: 64 }, (_, i) => { const k = i % 2, a = (i / 64) * 2 * PI + 0.1 * rnd(i), v = (k ? 0.62 : 1) * (0.75 + 0.5 * rnd(i * 3)), T = 2.2 * Math.sqrt(v), w = (u - 0.05 * rnd(i * 5)) / T; if (w < 0 || w > 1) return null; const y = h * v * 4 * w * (1 - w), R = r * (0.95 + (k ? 0.5 : 0.85) * w), e = (0.9 + 1.1 * rnd(i * 7)) * Math.sin((Math.min(1, w * 6 + 0.2) * PI) / 2) * (1 - 0.5 * w), dy = 4 * h * v * (1 - 2 * w); return <TM key={i} geo={GEO.sphL} c={i % 3 ? "#bfeaff" : "#ffffff"} mk="skin" p={[Math.cos(a) * R, y, Math.sin(a) * R]} r={[0, -a, -0.2 * Math.sign(dy)]} s={[e, e * (1 + 0.05 * Math.abs(dy)), e]} ol={0.8} />; })}
  {[0, 0.22, 0.5].map((d, i) => { const w = cl((u - d) / 1.6); return w <= 0 || w >= 1 ? null : <TM key={i} geo={GEO.tor} c="#eafaff" mk="skin" p={[0, 0.15, 0]} r={[PI / 2, 0, 0]} s={[r * (1.9 + 3.4 * w), r * (1.9 + 3.4 * w), 5 * (1 - w)]} ol={0.6} />; })}</group></Traco.Provider>;
export { GIG };
