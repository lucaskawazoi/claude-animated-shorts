// CENA 10, bloco H (24/12) · quarenta de quarenta. A praça te põe nos ombros; lá de cima cabe a cidade inteira. Só não cabe a Lia, batendo palma embaixo de você.
// O último plano fica dois segundos a mais do que o confortável: da altura de uma menina de oito anos só se vê perna, e o seu tênis.
import React from "react";
import { seq, solve } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { F } from "../v4/cena-util";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { LIA, TEO, TURMA } from "../elenco/gente";
import { BROGY, CARTEIRO, CORREDORA, DORRY, MAE_BEBE, MAE_TEO, PADEIRO, PIPOQUEIRO, PREFEITO, VELHINHO } from "../cidade/moradores";
import { NINGUEM, SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { Chafariz } from "../pecas/praca/chafariz";
import type { Cam, Ctx } from "../v4/palco";
import * as THREE from "three";
import type { Plano8 } from "./Ep";
import { Cad, FOLHA, banheiro } from "./c10";
import { Montanha9 } from "./c09";
import { BandAid } from "./coisas-c10";
import { Banho8 } from "./lugar-casa";
import { T, Tf } from "./tempo";
import { EuCasa, EuRua, Gente, S, mao, pc, pl } from "./util8";
import { EU_CASA } from "./roupas";

const em = (c: Ctx, id: string, pal?: string, n = 0) => T(id, pal, n) - (c.t - c.tt);
// a lista: o último não tem desenho, só rabisco; em vez de riscar, ele cola o band-aid do pãozinho
const a0 = (c: Ctx): SaidaC => { const u = c.tt, k = sm(0.1, 0.42, u), so = sm(0.75, 1.1, u), B: V3 = [FOLHA[0], FOLHA[1] + mix(0.12, 0.012, k), FOLHA[2]], M: V3 = [B[0] + 0.07 + 0.08 * so, B[1] + 0.05 + 0.1 * so, B[2] - 0.02 + 0.05 * so], cam: Cam = { p: [-0.72, 0.74 - 0.02 * u, 8.86], l: [-0.42, 0.25, 8.5], fov: 34 }, s = (): S => ({ p: { ...P0(F.sagaz, { cp: 0.5, np: 0.24 }), ag: 1.0, f0: [0.2, 0.02, 0.34], f1: [0.2, 0.02, 0.34], h0: so > 0.5 ? "aberta" : "pinca" }, w: { pos: [0.02, -0.02, 8.42], ry: -PI / 2, w0: [M, 1] } }); return banheiro(cam, <><Banho8 t={c.t} luz={1} cam={cam.p} /><Cad c={c} /><BandAid p={B} r={[-PI / 2, 0, 0.35]} s={1.5} /><EuCasa c={c} cam={cam} d={EU_CASA} q={900} f={s} /></>, { alvo: [-0.4, 0.3, 8.5], r: 1, foco: [-0.42, 0.27, 8.46], faixa: 0.45, boke: 2 }); };

// ================= a praça =================
const dia = { hora: 10.4, semGente: NINGUEM }, C0: V3 = [-58, 0.02, -19];
const roda = (p: V3, r: number): V3 => [C0[0] + p[0] * Math.cos(r) + p[2] * Math.sin(r), C0[1] + p[1], C0[2] - p[0] * Math.sin(r) + p[2] * Math.cos(r)];
const altOmbro = (d: Def, s: S) => { const j = solve(d, s.p, s.w); return j.neck.clone().applyMatrix4(j.root).y; };
/** papel de pão picado, caindo; função do tempo */
const Papel: React.FC<{ t: number; p: V3; r?: number; h?: number; n?: number; s?: number }> = ({ t, p, r = 3, h = 4, n = 110, s = 0.05 }) => { const m = React.useMemo(() => { const q = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 0.7), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.8 }), n), C = ["#d9a566", "#fff1d0", "#ff7a4d", "#ffd23f", "#5fb8e8", "#ff8fc0"]; for (let i = 0; i < n; i++) q.setColorAt(i, new THREE.Color(C[i % C.length])); q.frustumCulled = false; return q; }, [n]), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  for (let i = 0; i < n; i++) { const v = 0.16 + 0.1 * rnd(i * 3), y = h * (1 - ((rnd(i * 7) + t * v) % 1)), x = p[0] + (rnd(i * 5) - 0.5) * 2 * r + 0.16 * Math.sin(t * 2.4 + i), z = p[2] + (rnd(i * 11) - 0.5) * 2 * r + 0.14 * Math.cos(t * 2 + i * 2); Q.setFromEuler(E.set(t * (3 + 3 * rnd(i)) + i, i, t * (2 + 2 * rnd(i * 2)))); m.setMatrixAt(i, M.compose(new THREE.Vector3(x, p[1] + y, z), Q, new THREE.Vector3(s, s, s))); } m.instanceMatrix.needsUpdate = true; React.useEffect(() => () => { m.dispose(); }, [m]); return <primitive object={m} />; };
/** o pulo dos dois que carregam: o mesmo compasso do coro */
const pula = (t: number) => 0.045 * Math.abs(Math.sin(t * 6.2));
const LEVA: Def[] = [PADEIRO, CARTEIRO];
const levaS = (i: 0 | 1, t: number, r: number, h: number, mir = true): S => { const l = i ? 1 : -1, d = LEVA[i], pos = roda([l * 0.5, pula(t), 0], r), p = { ...P0(i ? F.gargalha : F.alegre), ny: -l * 0.25, np: -0.12, [i ? "m1" : "m0"]: [0.5 + 0.12 * Math.sin(t * 8), 0.8, 0.12] as V3, h0: "aberta" as const, h1: "aberta" as const, ag: 0.05 }; void d; return { p, w: { pos, ry: r, ...(mir ? { [i ? "w0" : "w1"]: [roda([l * 0.13, h + pula(t) - 0.1, 0.36], r), 1] } : {}) } }; };
/** você, sentado entre os dois; `sobe` 0..1 */
const Erguido: React.FC<{ c: Ctx; cam: Cam; r?: (t: number) => number; sobe?: (u: number) => number; pose: (u: number) => any; q?: number }> = ({ c, cam, r = () => 0, sobe = () => 1, pose, q = 1600 }) => { const t0 = c.t - c.tt, H = Math.min(altOmbro(PADEIRO, levaS(0, 0, 0, 1, false)), altOmbro(CARTEIRO, levaS(1, 0, 0, 1, false))) - 0.1, h = H * sobe(c.tt) - 0.02; return <>{([0, 1] as const).map((i) => <Gente key={i} d={LEVA[i]} c={c} cam={cam} seed={i + 6} q={1000} f={(u) => levaS(i, t0 + u, r(u), H * sobe(u))} />)}<EuRua c={c} cam={cam} q={q} f={(u) => { const k = sobe(u); return { p: { ...pose(u), ag: 0.88 * cl(k * 2), f0: [0.12, -0.36 + 0.05 * Math.sin((t0 + u) * 5), 0.42], f1: [0.12, -0.36 + 0.05 * Math.sin((t0 + u) * 5 + 2), 0.42] }, w: { pos: roda([0, H * k - 0.02 + pula(t0 + u) * 1.5, 0.06], r(u)), ry: r(u) } }; }} />{h < -9 ? <mesh geometry={GEO.sphL} /> : null}</>; };
/** a cidade em volta: braço para cima, cada um no seu pulo */
const FESTA: [Def, number, number][] = [[TURMA[1], -1.35, 1.0], [TEO, 1.4, 1.15], [MAE_BEBE, -2.05, 0.1], [DORRY, 2.1, 0.25], [CORREDORA, -1.5, -1.15], [PIPOQUEIRO, 1.6, -1.1], [TURMA[5], -2.5, 1.35], [TURMA[6], 2.45, 1.45], [VELHINHO, 3.0, -0.5], [MAE_TEO, -3.0, -0.8], [BROGY, -0.6, -1.9], [PREFEITO, 0.75, -2.0], [TURMA[0], -3.4, 0.7], [TURMA[2], 3.5, 0.8]];
const festeja = (i: number, t: number) => { const pu = Math.max(0, Math.sin(t * (5.4 + rnd(i)) + i * 1.9)), w = 8 + 2 * rnd(i * 3); return { ...P0(i % 3 ? F.gargalha : F.alegre), m0: [0.5 + 0.2 * Math.sin(t * w + i), 0.86, 0.12] as V3, m1: [0.5 - 0.2 * Math.sin(t * w + i * 2), 0.86, 0.12] as V3, h0: "aberta" as const, h1: "aberta" as const, np: -0.22, gy: 0.5, nr: 0.08 * Math.sin(t * 5 + i), y: 0.13 * pu, ag: 0.1 * (1 - pu) }; };
const Festa: React.FC<{ c: Ctx; cam: Cam; q?: number; longe?: number }> = ({ c, cam, q = 480, longe = 70 }) => <>{FESTA.map(([d, x, z], i) => { const p = roda([x, 0, z], 0); return <Gente key={i} d={d} c={c} cam={cam} seed={i + 9} q={q} lod={1} f={(u) => ({ p: festeja(i, u + 3), w: { pos: p, ry: Math.atan2(C0[0] - p[0], C0[2] - p[2]) } })} />; })}<Multidao n={longe} t={c.t} cam={cam.p} v={0} perto={0} semente={62} anda={(i) => { const a = i * 2.4, R = 3.9 + 5.2 * Math.sqrt(rnd(i * 3)), x = C0[0] + R * Math.sin(a), z = C0[2] + 0.72 * R * Math.cos(a); return { p: [x, C0[1] + 0.16 * Math.max(0, Math.sin(c.t * (5 + rnd(i)) + i)), z], ry: Math.atan2(C0[0] - x, C0[2] - z), fase: 0, anda: 0 }; }} /><Chafariz t={c.t} p={[C0[0] + 7.2, 0, C0[2] - 1.6]} /></>;
const praca = (cam: Cam, foco: V3, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ cam, foco, faixa: 3, boke: 1.2, sombra: { p: C0, r: 8 }, nos, ...o });
const a = (c: Ctx): SaidaC => { const u = c.tt, g = em(c, "10.4a", "ombros"), so = (v: number) => kf(v, [[0, 0], [g - 0.62, 0.02], [g - 0.12, 1.06, "back"], [g + 0.05, 1]]), k = sm(g - 0.6, g + 0.5, u), cam: Cam = { p: [C0[0] + 1.5 - 0.5 * k, mix(0.95, 1.12, k), C0[2] + 5.2 + 0.5 * k], l: [C0[0] - 0.05, mix(0.75, 1.16, k), C0[2]], fov: 44 }; return praca(cam, [C0[0], 1.1, C0[2]], <><Festa c={c} cam={cam} /><Papel t={c.t} p={C0} r={3.4} /><Erguido c={c} cam={cam} sobe={so} pose={(v) => seq(v, [[0, [F.sorriso, { m0: [0.3, -0.5, 0.3], m1: [0.3, -0.5, 0.3], h0: "aberta", h1: "aberta" }]], [g - 0.6, [F.espanto, { m0: [0.75, 0.2, 0.2], m1: [0.75, 0.2, 0.2], h0: "aberta", h1: "aberta", sh: 0.4 }], 0.12], [g + 0.05, [F.gargalha, { m0: [0.62, 0.7, 0.15], m1: [0.62, 0.7, 0.15], h0: "punho", h1: "punho", np: -0.12 }], 0.2]])} /></>, { faixa: 2.6 }); };
/** a volta: a cidade gira em torno dele, e o morro tapa o fim da avenida */
const b = (c: Ctx): SaidaC => { const u = c.tt, k = sm(-0.15, c.d + 0.1, u), A = mix(0.35, 1.5, k), r = (v: number) => mix(0.1, 0.95, sm(-0.15, c.d + 0.1, v)), y = 1.52, cam: Cam = { p: [C0[0] + 2.5 * Math.sin(A), y + 0.12, C0[2] + 2.5 * Math.cos(A)], l: [C0[0], y - 0.04, C0[2]], fov: 46 }; return praca(cam, [C0[0], 1.5, C0[2]], <><Montanha9 t={c.t} s={9} /><Festa c={c} cam={cam} q={384} /><Papel t={c.t} p={[C0[0], 0.6, C0[2]]} r={3} h={3.6} /><Erguido c={c} cam={cam} r={r} q={1900} pose={(v) => seq(v, [[0, [F.gargalha, { m0: [0.62, 0.7, 0.15], m1: [0.62, 0.7, 0.15], h0: "punho", h1: "punho" }]], [0.35, [F.esperanca, { ny: -0.35, gx: -0.7, gy: 0.1, mo: 0.2, m0: [0.9, 0.25, 0.1], m1: [0.9, 0.25, 0.1], h0: "aberta", h1: "aberta" }], 0.25], [1.1, [F.sagaz, { ny: 0.35, gx: 0.6, m0: [0.9, 0.2, 0.1], m1: [0.9, 0.2, 0.1], h0: "aberta", h1: "aberta" }], 0.4]])} /></>, { faixa: 1.8, boke: 1.1 }); };
/** da altura dela: um bosque de pernas; em cima, o tênis dele; ela pula para ver, e não vê */
const LP: V3 = [C0[0] + 0.12, 0.02, C0[2] + 1.35];
const d = (c: Ctx): SaidaC => { const u = c.tt, pulo = (v: number, a: number) => { const k = cl((v - a) / 0.4); return 4 * k * (1 - k); }, P = (v: number) => 0.2 * pulo(v, 0.45) + 0.24 * pulo(v, 0.95), f = 1.75, cam: Cam = { p: [C0[0] - 0.25, 0.5, C0[2] + 3.75 - 0.12 * sm(0, 3.2, u)], l: [C0[0] + 0.02, 0.62, C0[2]], fov: 40 }; return praca(cam, [LP[0], 0.55, LP[2]], <><Festa c={c} cam={cam} q={420} longe={40} /><Papel t={c.t} p={[C0[0], 0, C0[2] + 0.8]} r={2} h={2.2} n={50} />{([[PIPOQUEIRO, -0.98, 2.35, 0.2], [MAE_TEO, 0.98, 2.2, -0.15], [CORREDORA, -0.72, 0.95, 0.1], [DORRY, 0.95, 0.75, -0.1]] as [Def, number, number, number][]).map(([D, x, z, r], i) => <Gente key={i} d={{ ...D, id: `${D.id}-perna` }} c={c} cam={cam} seed={i + 21} q={420} lod={1} f={(v) => ({ p: festeja(i + 3, v), w: { pos: [C0[0] + x, 0.02, C0[2] + z], ry: PI + r } })} />)}<Erguido c={c} cam={cam} q={900} pose={() => P0(F.gargalha, { m0: [0.62, 0.7, 0.15], m1: [0.62, 0.7, 0.15], h0: "punho", h1: "punho" })} />
  <Gente d={LIA} c={c} cam={cam} seed={4} q={1700} f={(v) => { const y = P(v), k = v < f ? Math.abs(Math.sin(v * 11)) : Math.abs(Math.sin(f * 11 + (v - f) * 4.5)) * mix(1, 0.4, sm(f, f + 1, v)), no = y > 0.02; return { p: { ...seq(v, [[0, [F.gargalha, { np: -0.3, gy: 0.8, ny: 0.55 }]], [0.42, [F.alegre, { np: -0.4, gy: 1, ny: 0.5 }], 0.12], [1.42, [F.sorriso, { np: -0.3, gy: 0.9, ny: 0.45 }], 0.2], [f + 0.35, [F.sorriso, { np: -0.12, gy: 0.35, ny: 0.2, mc: 0.35, mw: 0.45, a0: 0.3, a1: 0.3 }], 0.5]]), m0: [0.02 + 0.26 * k, 0.12, 0.6] as V3, m1: [0.02 + 0.26 * k, 0.12, 0.6] as V3, h0: "aberta", h1: "aberta", ...(no ? { f0: [0.05, 0.14, -0.06] as V3, f1: [0.05, 0.12, 0.02] as V3 } : { ag: 0.12 * (1 - pulo(v, 0.45)) }) }, w: { pos: [LP[0], LP[1] + y, LP[2]], ry: 0.35 } }; }} /></>, { faixa: 0.9, boke: 1.7, sombra: { p: LP, r: 3.5 } }); };

export const C10E: Plano8[] = [pc("10.4A0", T("10.4a") - 0.16, a0), pl("10.4A", T("10.4a", "Na") - 0.2, a, dia), pl("10.4B", T("10.4b") - 0.16, b, dia), pl("10.4C", T("10.4c") - 0.14, d, dia)];
void Tf; void mao;
