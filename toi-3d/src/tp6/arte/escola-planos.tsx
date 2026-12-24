// TP6 · peças dos planos novos da escola (cenas 6, 8 e 16): o banco da sombra com o Caio e mais sete, o molho de chaves que gira na mão, a tangerina inteira, os buracos que ficam no chão, a gente que corre longe.
import React from "react";
import * as THREE from "three";
import { Def, F, Pose, PoseP, World, seq, soma } from "../../v4/cena-util";
import { PI, V3, mix, rnd } from "../../v4/num";
import { Cam, Vivo } from "../../v4/palco";
import { At, P0 } from "../../v4/util-l2";
import { GEO, TM } from "../../v4/malha";
import { Arvore, Patio } from "../../v4/mundo";
import { aluno } from "../../v4/lugar-sala";
import { NaMao } from "../../pecas/arte";
import { Caixa, P, geo } from "../../pecas/formas";
import { TURMA } from "../../elenco/gente";
import { VOCE } from "../../elenco/heroi";
import { CAIO } from "../../pecas/roupa/rivais";
import type { C6 } from "../t6";
import { pes, sentaEm } from "../cena06";
import { Ele } from "../u6";
import { BancoN, TelaN } from "./escola";
import { GizChaoN } from "./escola-coisas";

/** onde o banco nasceu (na sombra) e onde ele vai morar daqui para a frente: o lugar das cenas 6f, 8 e 16 */
export const SB: V3 = [0.9, 0, -7.4], FB: V3 = [7.6, 0, -7.2], YA = 0.515, YT = 1.075;
/** quem está no banco: `x` lugar, `x1` lugar depois que o Caio chega para o lado, `alto` = empoleirado no encosto */
export type Lug = { d: Def; x: number; x1: number; alto?: boolean; s: number };
export const LOT: Lug[] = [
  { d: CAIO, x: 0.1, x1: -0.2, s: 21 }, { d: TURMA[5], x: -1.12, x1: -1.26, s: 5 }, { d: TURMA[0], x: -0.6, x1: -0.82, s: 3 }, { d: TURMA[1], x: 0.86, x1: 0.44, s: 4 },
  { d: TURMA[4], x: -0.92, x1: -1.02, alto: true, s: 7 }, { d: TURMA[3], x: -0.33, x1: -0.44, alto: true, s: 9 }, { d: TURMA[6], x: 0.42, x1: 0.18, alto: true, s: 12 }, { d: TURMA[8], x: 0.98, x1: 0.76, alto: true, s: 14 }];
/** sentado, ou empoleirado abraçando as pernas */
export const NOLUGAR = (q: Lug): PoseP => (q.alto ? { ...pes(q.d, -0.02, 0.5, 0.1), k0: 0.35, k1: 0.35, m0: [-0.05, -0.42, 0.62], m1: [-0.05, -0.42, 0.62], h0: "aberta", h1: "aberta", cp: 0.2, sh: 0.4 } : { ...pes(q.d, YA, q.d === CAIO ? 0.62 : 0.72, q.d === CAIO ? 0.2 : 0.08), m0: [0.02, -0.62, 0.45], m1: [0.02, -0.62, 0.45], h0: "solta", h1: "solta" });
export const lugarNoBanco = (q: Lug, o: V3, u = 0, ry = 0): World => (q.alto ? sentaEm(q.d, o[0] + mix(q.x, q.x1, u), o[1] + YT, o[2] - 0.29, ry) : sentaEm(q.d, o[0] + mix(q.x, q.x1, u), o[1] + YA, o[2] + (q.d === CAIO ? 0.12 : 0.08), ry));
/** o banco com gente. `at(i, u)` = a pose de cada um por cima do jeito de sentar; `u1(i)` = quanto cada um já chegou para o lado; `n` = quantos */
export const Cheio: React.FC<{ c: C6; cam: Cam; o: V3; at: (i: number, u: number) => PoseP | PoseP[] | Pose; u1?: (i: number, u: number) => number; dy?: (i: number, u: number) => number; ry?: (i: number, u: number) => number; q?: number; qc?: number; so?: number[]; solto?: boolean; r?: V3; vida?: number; maoC?: React.ReactNode }> = ({ c, cam, o, at, u1 = () => 0, dy = () => 0, ry = () => 0, q = 480, qc = 900, so, solto, r, vida = 0.7 }) => (<><BancoN p={o} r={r} solto={solto} />{LOT.map((L, i) => { if (so && !so.includes(i)) return null; const f: At = (u) => { const a = at(i, u), p = Array.isArray(a) ? P0(NOLUGAR(L), ...a) : P0(NOLUGAR(L), a), w = lugarNoBanco(L, o, u1(i, u), ry(i, u)); return { p, w: { ...w, pos: [w.pos[0], w.pos[1] + dy(i, u), w.pos[2]] } }; }; return <Ele key={i} d={L.d} at={f} c={c} cam={cam} q={i ? q : qc} lod={i ? 1 : 0} seed={L.s} vida={vida} />; })}</>);

// ---------------- a sombra da árvore ----------------
const COPA = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
/** a copa que não se vê, entre o sol e o banco: só faz sombra. `dir` = de onde vem o sol */
export const Copa: React.FC<{ p?: V3; dir: V3; t: number }> = ({ p = SB, dir, t }) => { const n = Math.hypot(...dir), k = 6 / n; return <group position={[p[0] + dir[0] * k, p[1] + dir[1] * k, p[2] + dir[2] * k + 0.1]}>{[[0, 0, 0, 2.6], [1.25, 0.2, 0.1, 1.7], [-1.3, 0.1, 0.2, 1.8], [0.4, 0.3, 1.0, 1.7], [-0.6, 0.2, -1.0, 1.7], [1.9, 0, -0.5, 0.9], [-2.1, 0, -0.4, 0.9]].map(([x, y, z, s], i) => <mesh key={i} geometry={GEO.sphL} material={COPA} castShadow position={[x + 0.04 * Math.sin(t * 1.4 + i), y, z]} scale={[s, s * 0.6, s]} />)}</group>; };
/** o pátio do lado da sombra: a árvore, a tela, sem o banco de sempre */
/** o pátio com o giz sem número por cima da amarelinha (nada de número em cena) */
export const PatioG: typeof Patio = (p) => <><Patio {...p} /><GizChaoN /></>;
export const PatioS: React.FC<{ t: number; dir: V3; copa?: boolean }> = ({ t, dir, copa = true }) => <><Patio t={t} semBanco /><GizChaoN /><TelaN /><Arvore p={[SB[0] + 0.75, 0, SB[2] - 1.75]} s={1.75} n={4} t={t} />{copa ? <Copa dir={dir} t={t} /> : null}</>;
const GX = [[-5.6, -1.2, 0.8], [5.2, 0.6, 0.95], [-1.4, 2.8, 1.1], [10.2, -2.6, 0.9], [3.0, 5.0, 1.0]];
/** cinco que correm longe (ninguém que esteja no banco); `para` = segundo em que todos param e olham */
export const Longe: React.FC<{ c: C6; cam: Cam; n?: number; dz?: number; para?: number; olha?: V3 }> = ({ c, cam, n = 5, dz = 0, para = 99, olha = FB }) => <>{GX.slice(0, n).map(([x, z, w], q) => { const T = c.t - Math.max(0, c.tt - para), s = T * w + q * 2, X = x + 2.0 * Math.sin(s), dir = Math.cos(s) > 0 ? 1 : -1, pa = c.tt > para; return <Vivo key={q} d={aluno(10 + q)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={256} lod={2} seed={10 + q} semMola at={() => ({ p: pa ? P0(F.espanto, { mo: 0.5, m0: [0.4, -0.6, 0.2], m1: [0.4, -0.6, 0.2] }) : { ...P0(F.alegre), ...(VOCE.anda(T * 11 + q) as any), m0: [0.6, 0.3, 0.3], m1: [0.5, -0.4, 0.3] } as Pose, w: { pos: [X, 0, z + dz], ry: pa ? Math.atan2(olha[0] - X, olha[2] - z - dz) : (dir * PI) / 2 } })} />; })}</>;

// ---------------- miudezas ----------------
const CH: [number, string, "latao" | "aluminio" | "cobre", number][] = [[-0.5, "#ffcf3f", "latao", 0.085], [-0.18, "#cfd8e8", "aluminio", 0.07], [0.14, "#f08a4a", "cobre", 0.095], [0.46, "#ffe27a", "latao", 0.06]];
/** molho de chaves girando em volta do dedo: `p` = o dedo, `g` = giro (rad), no plano que olha para +z */
export const ChavesN: React.FC<{ p: V3; g: number; s?: number; ry?: number }> = ({ p, g, s = 1, ry = 0 }) => (<NaMao><group position={p} rotation={[0, ry, 0]}><group rotation={[0, 0, g]} scale={s}><group position={[0, -0.05, 0]}><P geo={GEO.torF} s={[0.1, 0.1, 0.16]} m="inox" c="#dfe6f2" o={{ m: 0.05 }} />{CH.map(([a, c, m, L], i) => <group key={i} position={[0.05 * Math.sin(a), -0.05 * Math.cos(a), 0.012 * (i - 1.5)]} rotation={[0, 0.25 * (i % 2 ? 1 : -1), a * 0.8]}><P geo={GEO.torF} p={[0, -0.026, 0]} s={[0.05, 0.05, 0.13]} m={m} c={c} o={{ m: 0.06 }} /><P geo={GEO.capo} p={[0, -0.05 - L / 2, 0]} s={[0.014, L / 2, 0.011]} m={m} c={c} o={{ m: 0.06 }} /><Caixa s={[0.022, 0.01, 0.008]} p={[0.013, -0.045 - L + 0.014, 0]} m={m} c={c} rd={0.002} /><Caixa s={[0.017, 0.01, 0.008]} p={[0.011, -0.045 - L + 0.032, 0]} m={m} c={c} rd={0.002} /></group>)}</group></group></group></NaMao>);
/** a tangerina inteira, com a folha. `s` = diâmetro */
export const TangN: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 0.13 }) => (<NaMao><group position={p} rotation={r} scale={s}><P geo={geo("t6n-tang", () => { const g = new THREE.SphereGeometry(0.5, 48, 32), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), an = Math.atan2(z, x), h = Math.hypot(x, z), q = 1 + 0.018 * Math.cos(an * 9) - 0.16 * Math.exp(-((h / 0.12) ** 2)) * Math.sign(y); a.setXYZ(i, x * 1.03, y * 0.86 * q, z * 1.03); } g.computeVertexNormals(); return g; })} m="casca" c="#ff8a1f" o={{ m: 0.35 }} /><P geo={GEO.cyl} p={[0, 0.4, 0]} r={[0, 0, 0.2]} s={[0.07, 0.16, 0.07]} m="madeiraCrua" c="#7a8a3a" /><P geo={GEO.sphM} p={[0.24, 0.5, 0.05]} r={[0.2, 0.3, 0.35]} s={[0.5, 0.05, 0.24]} m="folha" c="#4fb04a" /></group></NaMao>);
/** o buraco que sobra onde o pé do banco estava */
export const BuracoN: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (<group position={p} scale={s}><mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={[1, 2.1, 1]}><circleGeometry args={[0.12, 28]} /><meshBasicMaterial color="#5a2f22" /></mesh>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * PI + 0.2 * rnd(i); return <P key={i} geo={GEO.sphL} p={[0.15 * Math.cos(a) * (0.9 + 0.3 * rnd(i * 3)), 0.01, 0.29 * Math.sin(a) * (0.9 + 0.25 * rnd(i * 5))]} r={[0, a, 0]} s={[0.07 + 0.05 * rnd(i * 7), 0.045 + 0.03 * rnd(i * 9), 0.08]} m="terra" c={i % 3 ? "#b0704a" : "#8f5636"} />; })}</group>);
/** terra que cai dos torrões */
export const Torroes: React.FC<{ p: V3; t: number; y: number; n?: number }> = ({ p, t, y, n = 8 }) => <>{Array.from({ length: n }, (_, i) => { const u = (t * 1.3 + i * 0.137) % 1, h = y - 4.4 * u * u * 0.7; return h > 0.01 ? <P key={i} geo={GEO.sphL} p={[p[0] + (i % 2 ? 0.95 : -0.95) + 0.12 * (rnd(i * 3) - 0.5), h, p[2] + 0.36 * (rnd(i * 5) - 0.5)]} s={0.018 + 0.026 * rnd(i * 7)} m="terra" c="#a8683f" sh={false} /> : null; })}</>;
/** o topete dele, feito em casa. `jeito`: 0 gel · 1 papelão · 2 meia · 3 fita-crepe · 4 folha · 5 guardanapo. Vai em `cabeca` (sistema da cabeça, raio 0,5) */
export const pose1 = (...a: PoseP[]): Pose => seq(0, [[0, a]]);
export { soma, TM };
