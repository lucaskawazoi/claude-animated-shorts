// TP6 · cena 10, falas novas: a parede do monstro. Embaixo do retrato do topete, um risquinho para cada noite que ELE perdeu. Três mil. E o menino, que jurava que estava empatado.
import React from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { POSES } from "../elenco/rosto/caretas";
import { EU } from "./gente6";
import { F, seq, soma } from "../v4/cena-util";
import { V3, cl, ease, mix, ring, rnd, sm } from "../v4/num";
import type { Cam, Saida } from "../v4/palco";
import { At } from "../v4/util-l2";
import { Ciscos, Poeira } from "../v4/efeitos";
import { Cano, Copias, Torno, geo } from "../pecas/formas";
import { A, C6, PAL, Plano6, pl } from "./t6";
import { OutroLado, cenaA } from "./cena10";
import { Ele, leva } from "./u6";

const Z0 = -37.93, SEM = "travesseiro orelha monstro coberta", NA_MAO = { i: 1 as const };
// ---------------- os riscos ----------------
type Ms = [V3, V3, V3][];
/** cinco em cinco: quatro em pé e um atravessado, na letra torta de quem conta no escuro. Enche tudo o que a cama, a mesa e a janela deixam ver, e continua no rodapé */
const RISCOS: { ms: Ms; n: number } = (() => { const ms: Ms = []; let k = 0; const grupo = (x: number, y: number, z: number, h: number) => { const s = k++ * 7.3, inc = 0.1 * (rnd(s) - 0.5); for (let i = 0; i < 4; i++) ms.push([[x - 0.33 + 0.2 * i + 0.03 * (rnd(s + i) - 0.5), y + 0.07 * (rnd(s + i * 3) - 0.5), z], [0, 0, inc + 0.14 * (rnd(s + i * 5) - 0.5)], [0.062 + 0.02 * rnd(s + i * 9), h * (0.86 + 0.24 * rnd(s + i * 7)), 0.035]]); ms.push([[x - 0.03, y, z + 0.02], [0, 0, -1.02 + 0.12 * (rnd(s + 11) - 0.5)], [0.066, h * 1.24, 0.035]]); };
  for (let y = 24.2; y > 3; y -= 0.98) for (let x = -31; x < 7.6; x += 1.16) if (!(x < -9.7 && y < 14.8)) grupo(x + 0.16 * (rnd(x * 9 + y) - 0.5), y + 0.12 * (rnd(x + y * 7) - 0.5), Z0, 0.74);
  for (let y = 25.2; y < 43; y += 0.98) for (let x = 3.7; x < 7.6; x += 1.16) grupo(x, y, Z0, 0.74); for (let x = -9; x < 12; x += 1.1) grupo(x, 0.8, Z0 + 0.38, 0.86); return { ms, n: k }; })();
const tracoG = () => geo("t6-risco", () => new RoundedBoxGeometry(1, 1, 1, 2, 0.28));
/** a beirada queimada de cada risco: sem ela o giz amarelo some no papel amarelo */
const beira = (b: number): Ms => RISCOS.ms.map(([p, r, s]) => [[p[0] + 0.006, p[1] - 0.008, p[2] - 0.012], r, [s[0] + b, s[1] + b, 0.03]]), LONGE = beira(0.075), PERTO = beira(0.026);
const Riscos10: React.FC<{ perto?: boolean }> = ({ perto }) => <><Copias geo={tracoG()} ms={perto ? PERTO : LONGE} m="gesso" c="#8a4a1e" sh={false} /><Copias geo={tracoG()} ms={RISCOS.ms} m="gesso" c="#fffdf2" sh={false} /></>;
/** o giz do monstro, pendurado num barbante preso no retrato: do tamanho do menino. `bal` balança (rad) */
const GX = -10.6, Pendura: React.FC<{ y: number; bal?: number }> = ({ y, bal = 0 }) => (<group position={[GX, 25.4, Z0 + 0.5]} rotation={[0, 0, bal]}><Cano pts={[[0, 0, 0], [0.05, (y - 25.4) * 0.5, 0.05], [0, y - 25.4, 0]]} d={0.09} m="corda" c="#f3d9a0" /><Torno pts={[[0, -1.7], [0.2, -1.66], [0.3, -1.45], [0.34, 0.1], [0.3, 0.2], [0, 0.2]]} p={[0, y - 25.4, 0]} m="gesso" c="#fff6dc" /><Torno pts={[[0.36, -0.06], [0.38, -0.03], [0.38, 0.05], [0.36, 0.08], [0.33, 0.01], [0.36, -0.06]]} p={[0, y - 25.4, 0]} m="corda" c="#e0a25c" /></group>);

// ---------------- 10n1 · embaixo ----------------
/** do pé do retrato para baixo, risco depois de risco, cada vez mais depressa; o corte vem antes do chão */
const p10n1 = (c: C6): Saida => { const { tt, t, x } = c, D = x(PAL("10.9a", "um")) - 0.12, u = cl((tt - D) / (c.d - D + 0.12)), y = 26.2 - 1.0 * sm(0, D, tt) - 17.2 * u ** 1.75, cam: Cam = { p: [-6.1 + 0.6 * u, y - 0.4, -27.8], l: [-7.2, y, -38], fov: 42, roll: 0.03 - 0.05 * u };
  return cenaA(cam, (<><OutroLado t={t} sem={SEM + " tapete"} /><Riscos10 /><Pendura y={18.5} bal={0.09 * Math.sin(t * 1.7)} />{[0, 1, 2, 3].map((i) => <Poeira key={i} p={[-7.6 + 1.3 * i, y - 1 + 1.4 * rnd(i * 3), Z0 + 0.3]} t={(tt + 0.27 * i) % 0.9} s={0.16} n={6} dur={0.9} c="#fff3d6" dir={[0, -0.9, 0.2]} />)}<Ciscos p={[-7, y, -33]} s={[9, 7, 6]} t={t} n={50} k={0.05} c="#ffe2a0" op={0.8} /></>), { foco: [-7, y, -38], faixa: 8, boke: 0.8, alvo: [-7, y, -38], r: 8, far: 80, dir: [0.4, 0.5, 1], k: 1.06, nevoa: ["#e8a45a", 60, 420] }); };

// ---------------- 10n2 · para cada noite que ele perdeu para você ----------------
/** no rodapé, os riscos têm a altura dele. Encosta a mão num, conta os outros com o queixo; o sorriso vai entortando */
const K10: V3 = [-7.35, 0, -37.2];
const p10n2 = (c: C6): Saida => { const { tt, t, x } = c, PE = x(PAL("10.9a", "perdeu")), cam: Cam = leva(cl(tt / c.d), { p: [-5.0, 1.36, -33.8], l: [-6.8, 0.94, -37.6], fov: 33, roll: 0.02 }, { p: [-5.3, 1.26, -34.1], l: [-6.9, 0.92, -37.6], fov: 31, roll: -0.01 }), CO = 5.2;
  const at: At = (u) => { const q = Math.max(0, Math.sin(u * CO * 2)) * (1 - sm(PE - 0.1, PE + 0.1, u)); return { p: soma(seq(u, [[0, [F.sorriso, { bags: 0.7, o0: 0.75, o1: 0.75, ny: 0.45, gx: 0.8, gy: 0.2, m1: [0.3, -0.7, 0.2], h1: "punho", h0: "aberta" }]], [PE, [F.espanto, { bags: 0.7, ny: 0.85, gx: 0.8, np: -0.14, gy: 0.7, mo: 0.14, sh: 0.3 }], 0.18], [PE + 0.42, [F.nervoso, { bags: 0.7, ny: 0.1, gx: 0.0, gy: 0, np: 0.02, mo: 0 }], 0.16]]), { np: 0.1 * q, ny: 0.05 * u }), w: { pos: K10, ry: 0.42, w0: [[-7.66, 0.82, -37.46], 1 - sm(PE + 0.4, PE + 0.6, u)] } }; };
  return cenaA(cam, (<><OutroLado t={t} sem={SEM} fio={false} /><Riscos10 perto /><Ele at={at} c={c} cam={cam} q={1300} chin={NA_MAO} /><Poeira p={[-7.7, 0.84, -37.5]} t={(tt * CO * 2 / 6.283) % 1 * 0.6} s={0.05 * (1 - sm(PE - 0.1, PE, tt)) + 0.001} n={6} dur={0.6} c="#fff6dc" dir={[0, -0.2, 0.1]} /><Ciscos p={[-6.6, 1.3, -35.5]} s={[4, 2.6, 3]} t={t} n={40} k={0.028} c="#ffe2a0" op={0.8} /></>), { foco: [-7.3, 1.0, -37.1], faixa: 2.2, boke: 1.1, alvo: [-7.2, 0.9, -37.2], r: 3.2, dir: [0.45, 0.7, 0.9], k: 1.04 }); };

// ---------------- 10n3 · três mil ----------------
/** a parede inteira. No «mil» o abajur respira mais forte e aparecem os que estavam na sombra */
const p10n3 = (c: C6): Saida => { const { tt, t, x } = c, MI = x(PAL("10.9b", "mil")) - 0.06, k = mix(0.62, 1.12, ease("back", cl((tt - MI) / 0.3))), cam: Cam = leva(ease("io", cl(tt / c.d)), { p: [-5.7, 0.7, -30.6], l: [-5.2, 5.4, -38], fov: 74 }, { p: [-5.5, 0.55, -29.2], l: [-5.1, 7.0, -38], fov: 84 });
  const at: At = (u) => ({ p: seq(u, [[0, [F.espanto, { ny: -0.15, np: -0.3, gy: 0.8, m1: [0.3, -0.7, 0.2], h1: "punho" }]], [MI, [F.susto, { np: -0.5, gy: 0.9, cp: -0.2, m0: [0.75, 0.1, 0.2], m1: [0.7, 0, 0.2], h0: "aberta", h1: "punho", ny: -0.75 }], 0.12, "out"], [MI + 0.5, [{ f0: [0.06, 0, -0.3], ag: 0.12, ny: -0.95, np: -0.2 }], 0.3]]), w: { pos: [-4.3, 0, -35.0 + 0.3 * sm(MI + 0.5, MI + 0.8, u)], ry: 0.95 } });
  return cenaA(cam, (<><OutroLado t={t} sem={SEM} /><Riscos10 /><Pendura y={18.5} bal={0.09 * Math.sin(t * 1.7) + 0.12 * ring(tt - MI, 4, 1.2) * (tt > MI ? 1 : 0)} /><Ele at={at} c={c} cam={cam} q={700} chin={NA_MAO} /><Ciscos p={[-7, 10, -26]} s={[24, 18, 14]} t={t} n={70} k={0.1} c="#ffe2a0" op={0.8} /></>), { foco: 8, faixa: 40, boke: 0.3, alvo: [-7, 12, -34], r: 17, far: 110, dir: [0.35, 0.6, 0.95], ao: 0.7, k, nevoa: ["#e8a45a", 60, 420] }); };

// ---------------- 10n4 · você jurava que estava empatado ----------------
/** conta nos dedos, uma mão, a outra, olha os pés… e a conta não fecha */
const p10n4 = (c: C6): Saida => { const { tt, t, x } = c, JU = x(PAL("10.9c", "jurava")), EM = x(PAL("10.9c", "empatado")) + 0.42, cam: Cam = leva(cl(tt / c.d), { p: [-5.5, 1.24, -33.9], l: [-7.0, 1.0, -36.4], fov: 33 }, { p: [-5.85, 1.18, -34.35], l: [-7.0, 1.0, -36.4], fov: 32 }), de = sm(EM - 0.02, EM + 0.02, tt) * (1 - sm(EM + 0.95, EM + 1.05, tt));
  const at: At = (u) => { const n = Math.sin((u - 0.1) * 15) * (u > 0.1 && u < EM - 0.2 ? 1 : 0); return { p: soma(seq(u, [[0, [F.sagaz, { bags: 0.7, np: 0.2, gy: -0.7, m0: [0.0, -0.02, 0.62], h0: "aberta", m1: [-0.06, 0.02, 0.6], h1: "punho", mo: 0.1 }]], [JU + 0.2, [F.desconfia, { bags: 0.7, np: 0.16, gy: -0.6, nr: 0.12, h0: "punho", h1: "aberta", mo: 0.08 }], 0.14], [JU + 0.62, [F.desconfia, { bags: 0.7, np: 0.42, gy: -0.95, nr: -0.1, h0: "aberta", h1: "aberta", f1: [0.12, 0.2, 0.34], mo: 0.08 }], 0.14], [EM, [POSES.semGraca, { f1: [0.02, 0, 0], np: 0, ny: 0, nr: 0 }], 0.08], [EM + 0.72, [F.murcha, { ct: "", cf: 0, bags: 0.7, ny: 0.5, gx: 0.8, gy: 0.4, m0: [0.2, -0.7, 0.3], m1: [0.2, -0.7, 0.3], h0: "solta", h1: "solta" } as any], 0.16]]), { np: 0.05 * n, m1: [0, 0.03 * n, 0] }), w: { pos: [-7.0, 0, -36.2], ry: 0.6 } }; };
  return cenaA(cam, (<><OutroLado t={t} sem={SEM} fio={false} /><Riscos10 perto /><Ele at={at} c={c} cam={cam} q={1600} vida={1 - de} /><Ciscos p={[-6.6, 1.3, -35.6]} s={[3, 2, 2.4]} t={t} n={34} k={0.022} c="#ffe2a0" op={0.8} /></>), { foco: [-7.0, 1.02, -36.0], faixa: 1.1, boke: 1.4, alvo: [-7, 0.9, -36.2], r: 2.6, dir: [0.45, 0.75, 0.85], k: 1.04 }); };

export const C10N: Plano6[] = [pl("10n1", A("10.9a") - 0.12, p10n1), pl("10n2", PAL("10.9a", "cada") - 0.1, p10n2), pl("10n3", A("10.9b") - 0.12, p10n3), pl("10n4", A("10.9c") - 0.12, p10n4)];
export const NRISCOS = RISCOS.n;
