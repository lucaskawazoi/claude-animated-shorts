// CENA 16 · o plano no vidro (547,16–580,62 s). Direção: ep1/v4/direcao-cenas-05-31.md. A noite: ele deitado na rua, só um olho cabe na janela.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { Def, F, M, P, Pose, PoseP, World, anda, naCabeca, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, ring, rnd, sm, sub3, win } from "./num";
import { GEO, INK, Seg, TM, Traco, toonM } from "./malha";
import { Poeira, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { Halo, emis } from "./coisas";
import { At, P0, both, fala, mundo, qY } from "./util-l2";
import { Avo, CabeloLia, Cao, Gente, LIAPC, Lapis } from "./coisas-l2";
import { Cone, KG } from "./coisas-l4";
import { BAT, Cozinha, JANELA, LuzCozinha } from "./lugar-cozinha";
import { Curativo } from "./cena22b";
import { LapisPreso } from "./cena22";
import { OlhoGigante } from "./coisas-l1";
import { Cobertor, Corpo } from "./cobertor";
import { MAO, MangaSolta, MaoGigante, pulsoEm, qMao } from "./mao-gigante";
import { Bairro, Ceu7, Chao7, CasaDeles, Luz7, Poste7 } from "./lugar-rua";
import { Face } from "./rosto";
import { Calendario, Giz, PlanoP, QuadP, SAB, VID, VidroPlano, mantaT, pontaGiz } from "./coisas-l4c";

const LIAN: Def = { ...LIAPC, arm: 1.12 }, K = 0.52, LY = 1.1212, LX = (u: number) => BAT.x - 0.155 + 0.143 * u;
const T16 = 547.16;
/** a Lia de pijama, com os curativos nas duas palmas */
const Lia: React.FC<{ at: At; t: number; tt: number; cam: V3; q?: number; b?: number | [number, number]; diz?: [number, number]; vida?: number; seed?: number }> = ({ at, t, tt, cam, q = 1024, b = 0, diz, vida }) => <Gente d={LIAN} {...fala(at, { t, tt } as Ctx, diz)} cam={cam} q={q} seed={6} vida={vida} cabeca={<CabeloLia b={b} />} mao0={<Curativo />} mao1={<Curativo />} />;
/** o olho dele do lado de fora: enche a janela. `s` é menor que o real (12,2) para o olho inteiro caber no vidro */
const OlhoJ: React.FC<{ f: PoseP; t: number; dx?: number; dy?: number; s?: number; dz?: number; lado?: 1 | -1; jan?: number; children?: React.ReactNode }> = ({ f, t, dx = 0, dy = 0, s = 4.9, dz = 0, lado = -1, jan = 0.86, children }) => <OlhoGigante f={{ ...P0(f), bags: 0 } as Face} t={t} lado={lado} p={[JANELA.x + dx, JANELA.y + dy, -2.42 - dz]} r={[0, 0.02, 0]} s={s} q={2048} janela={jan} ciliosL={0.75} cilios={jan < 0.6 ? 0 : 6}><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0, -0.5]} s={0.997} />{children}</OlhoGigante>;
const luzN = (alvo: V3, r = 2, k = 1) => (<><LuzCozinha hora="noite" alvo={alvo} r={r} k={k} /></>);
/** globo em cima do batente: aceso é a única luz forte da cena */
const LampAcesa: React.FC<{ on: number; cam: V3 }> = ({ on, cam }) => (on > 0 ? <><mesh geometry={GEO.esf} material={emis("#fff3b0")} position={[BAT.x, 2.2, -1.86]} scale={0.25} /><pointLight position={[BAT.x, 1.95, -1.5]} color="#ffdf9a" intensity={1.5 * on} distance={3.2} decay={1.3} /><Halo p={[BAT.x, 2.2, -1.7]} s={1.3} c="#ffe08a" op={0.5 * on} cam={cam} /></> : null);

// ---------------- 16.1 · deita na rua ----------------
const JX = 0; /* a janela da fachada fica em x 0, y 1,5 */
const deitado = (u: number, o: PoseP = {}): { p: Pose; w: World } => ({ p: { ...P0(o), fz: PI / 2, f0: [0.05, 0, 0.18], f1: [0.05, 0, 0.05], m0: [0.02, -0.62, -0.34], m1: [0.02, -0.62, -0.34], h0: "punho", h1: "punho", ag: 0.02 } as Pose, w: { pos: [14.6 + JX - 0.4 * sm(0, 0.6, u), -2.6, 8.6], ry: PI, k: KG } });
const CORPO: Corpo[] = [[0, 0.26, 0, 0.96, 0.36, 0.95], [0, 0.95, 0.02, 1.62, 0.24, 0.6], [0, 1.6, 0.02, 1.72, 0.22, 0.64]];
/** a manta: eixo da rua (x), 1 unidade = 10 m; `x0` = onde a barra chegou */
const MantaRua: React.FC<{ x0?: number; murcha?: number; z?: number }> = ({ x0 = 0.12, murcha = 0, z = 8.6 }) => { const m = React.useMemo(() => mantaT(), []); return (<Traco.Provider value={0.006}><group position={[4.4, 0, z]} rotation={[0, PI / 2, 0]} scale={10}><Cobertor p={[0, 0, 0]} cs={CORPO.map((c) => [c[0], c[1], c[2], c[3], c[4], c[5] * (1 - murcha)] as Corpo)} z0={x0} z1={1.62} W={0.72} Q={0.01} base={0.012} mapa={m} barra="#ffe6d6" /></group></Traco.Provider>); };
const RuaNoite: React.FC<{ t: number; cam: V3; poste: number; px: V3; janela?: number }> = ({ t, cam, poste, px, janela = 1 }) => (<Traco.Provider value={0.018}><Ceu7 hora="madruga" t={t} nuvens={false} /><Chao7 faixa={false} verde="#3f7f78" /><Bairro t={t} filas={3} nuvens={false} /><CasaDeles t={t} aberta={1} /><mesh position={[JX, 1.5, 0.02]}><planeGeometry args={[1.2, 1.3]} /><meshBasicMaterial color="#ffd977" /></mesh>{[0].map((x) => <Cx key={x} s={[0.05, 1.3, 0.05]} p={[JX + x, 1.5, 0.05]} c="#ffffff" rd={0.01} />)}<Cx s={[1.2, 0.05, 0.05]} p={[JX, 1.5, 0.05]} c="#ffffff" rd={0.01} /><Halo p={[JX, 1.5, 0.5]} s={6 * janela} c="#ffd27a" op={0.6} cam={cam} /><pointLight position={[JX, 1.6, 1.4]} color="#ffcf7a" intensity={9 * janela} distance={9} decay={1.2} /><Poste7 p={px} ry={0.6} aceso={poste} cam={cam} />{poste > 0.1 ? <pointLight position={add3(px, [0.4, 3.0, 0.3])} color="#ffdf9a" intensity={16 * poste} distance={16} decay={1.2} /> : null}</Traco.Provider>);
const PX: V3 = [-8.4, 0, 5.4];
const p161a = (c: Ctx): Saida => {
  const { t, tt } = c, cobre = 0.85, tec = 1.5, on = tt < tec ? 1 : 0, v = ease("io", tt / 2.14), cam: Cam = { p: mix3([10.5, 27.5, -13.5], [8.2, 24.5, -12.5], v), l: mix3([8.8, 1.2, 7.8], [7.4, 1.6, 7.4], v), fov: 45, far: 900 }, x0 = mix(1.35, 0.13, ease("io", (tt + 0.1) / cobre));
  const g: At = (u) => deitado(u, seq(u, [[0, [F.tedio, { o0: 0.5, o1: 0.5, ny: -0.1 }]], [1.0, { np: -0.1 }, 0.2], [tec + 0.1, [F.tedio, { o0: 0.4, o1: 0.4, mo: 0.1 }], 0.2]]));
  const av: At = (u) => { const a = anda(u * 13, 1.1), x = mix(4.4 + 13.4, 4.4 + 0.8, ease("io", (u + 0.1) / cobre)); return { p: { ...P0(F.determinado, { cp: 0.3, m0: [0.2, 0.3, -0.6], m1: [0.2, 0.3, -0.6], h0: "punho", h1: "punho" }), ...(u < cobre ? { f0: a.f0, f1: a.f1, p0: a.p0, p1: a.p1 } : {}) } as Pose, w: { pos: [x, 0.02, 2.2], ry: -PI / 2 - 0.5, k: 0.74 } }; }; /* a avó 40% maior: do alto ela sumia */
  const ponta: V3 = kf3(tt, [[0.95, [-6.5, 9.5, 8]], [1.32, add3(PX, [0.7, 3.62, -0.3]), "io"], [tec + 0.2, add3(PX, [0.7, 3.62, -0.3])], [2.05, [-5.5, 7.5, 8.5], "io"]]), q = qMao([-0.75, -0.62, -0.25], [-0.2, 0.7, -0.7]), pu = pulsoEm(MAO.pinca, -1, 0, ponta, q, 2.44);
  return { cam, luz: <Luz7 hora="madruga" alvo={[2, 2, 7]} r={20} k={1} />, foco: 24, faixa: 200, boke: 0, ao: 1.2, vin: 0.36,
    nos: (<><RuaNoite t={t} cam={cam.p} poste={on} px={PX} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1024} seed={1} semMola /><MantaRua x0={x0} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={256} seed={4} /><Cone p={[21.4, 0.1, 5.6]} s={2.6} />
      {tt > 0.95 ? <><MaoGigante pose={MAO.pinca} lado={-1} p={pu} q={q} s={2.44} semManga /><MangaSolta a={pu} b={[mix(pu[0], -1, 0.8), 11.2, 12.2]} c={[4.8, 7.0, 10.4]} s={2.44} /></> : null}{Array.from({ length: 22 }, (_, i) => <mesh key={i} geometry={GEO.sphL} material={emis("#ffffff")} position={[60 + 60 * rnd(i), 24 + 40 * rnd(i * 3), -70 + 150 * rnd(i * 7)]} scale={0.32 + 0.3 * rnd(i * 5)} />)}</>) };
};
/** a luz da cozinha refletida no olho */
const Reflexo: React.FC<{ on: number }> = ({ on }) => (on > 0.02 ? <group position={[-0.128, 0.012, 0.484]} rotation={[0, -0.24, PI / 2]} scale={on}>{[-1, 1].map((x) => [-1, 1].map((y) => <mesh key={`${x}${y}`} position={[x * 0.013, y * 0.013, 0.004]} renderOrder={9}><planeGeometry args={[0.022, 0.022]} /><meshBasicMaterial color="#ffd977" /></mesh>))}</group> : null);
const p161b = (c: Ctx): Saida => {
  const { t, tt } = c, chega = 0.72, abre = 0.86, v = ease("io", (tt - 0.1) / 1.2), cam: Cam = { p: mix3([5.6, 3.4, 1.5], [3.7, 2.15, 1.0], v), l: mix3([-0.6, 3.2, 4.6], [-0.9, 2.5, 3.2], v), fov: 58, far: 600 };
  const g: At = (u) => { const s = deitado(u, seq(u, [[0, [F.tedio, { o0: 0.36, o1: 0.36, ny: 0.16 }]], [abre, [F.esperanca, { o0: 1.12, o1: 1.12, ny: 0, gx: 0.2, gy: 0 }], 0.2], [1.22, { gx: -0.5 }, 0.12], [1.5, { gx: 0.35 }, 0.12]])); return { p: s.p, w: { ...s.w, pos: [13.9, -3.35 + 0.04 * Math.sin(u * 2.4), mix(11.2, 9.0, ease("io", u / chega))] } }; };
  const cx = kf(tt, [[0, 6.4], [0.9, 1.75, "lin"], [1.1, 1.45, "out"]]), dorme = sm(1.05, 1.35, tt);
  return { cam, luz: <Luz7 hora="madruga" alvo={[-1, 2, 4]} r={8} k={0.8} />, foco: 7, faixa: 12, boke: 0.5, vin: 0.4,
    nos: (<><RuaNoite t={t} cam={cam.p} poste={0} px={PX} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={2048} seed={1} semMola cabeca={<Reflexo on={sm(abre, abre + 0.14, tt)} />} /><MantaRua z={9} /><Cao p={[cx, 0.02 - 0.3 * dorme, 2.35]} ry={mix(-PI / 2, 0.9, dorme)} s={0.66} t={t} pose={dorme > 0.5 ? "sentado" : "quatro"} olho={mix(0.9, 0.05, dorme)} cab={[0.55 * dorme, 0, 0.1 * dorme]} rabo={0.5} /></>) };
};
// ---------------- 16.2 e 16.3 · ninguém jura nada ----------------
const camB = (): Cam => ({ p: [0.3, 1.02, 0.66], l: [0.3, 1.03, -2], fov: 38 });
const p162 = (c: Ctx): Saida => {
  const { t, tt } = c, perto = tt > 1.0, cam: Cam = perto ? { p: [0.92 + 0.02 * tt, 1.05, -0.4 - 0.05 * tt], l: [0.92 + 0.01 * tt, 0.99, -2], fov: 43 } : camB(), r = ease("io", cl((tt - 2.42) / 0.34)), desce = 3.14;
  const at: At = (u) => { const rr = ease("io", cl((u - 2.42) / 0.34)), p = seq(u, [[0, [F.neutro, { mw: 0.32, mc: -0.3, o0: 0.9, o1: 0.9, la: -0.4, b0: 0.25, b1: 0.25, a0: 0.8, a1: 0.8, gy: 0, ...both(M.baixo, "solta") }]], [0.3, { np: 0.05, sh: 0.05 }, 0.12], [0.44, { np: 0, sh: 0 }, 0.12], [1.2, { h0: "pinca", gx: -0.55, gy: 0.75 }, 0.12], [2.2, { np: 0.02 }, 0.1], [2.78, { ny: -0.42, gx: -0.6, gy: 0.35, mc: -0.3, mw: 0.26 }, 0.16], [desce + 0.16, { np: 0.08, gy: -0.3, o0: 0.72, o1: 0.72 }, 0.2]]), w: World = { pos: [1.15, 0, kf(u, [[0, -1.5], [0.34, -1.62, "io"]])], ry: 0, k: K }, j = solve(LIAN, p, w), g = add3([LX(rr), LY, -1.893], [0.085, 0.075, 0.075]); w.w0 = [mix3(naCabeca(LIAN, j, [-0.62, 0.05, 0.2]), g, sm(0.95, 1.4, u)), win(u, 0.8, desce, 0.16)]; return { p, w }; };
  const s = at(tt), j = solve(LIAN, s.p, s.w), h = mundo(j, 0), des = sm(1.3, 1.5, tt), tip = mix3(add3(h, [-0.07, -0.03, -0.02]), [LX(r), LY, -1.893], des), pisca = 1 - win(tt, 1.62, 1.72, 0.05);
  const eye = seq(tt, [[0, P(F.esperanca, { gx: 0.62, gy: -0.12, o0: 1.05 * pisca })], [1.0, { gy: 0.05, gx: 0.6 }, 0.2], [2.5, { b0: 0.5, es: 1.06, lb: 0.25 }, 0.16], [desce + 0.12, P(F.tedio, { gx: 0.62, gy: -0.1, o0: 0.62, b0: 0, es: 1 }), 0.4]]);
  return { cam, luz: <>{luzN([0.8, 0.8, -1.6])}</>, foco: [0.9, 0.95, -1.7], faixa: 1.6, boke: 1.0, vin: 0.36,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} mesa={false} novo={r} semQuintal relogio={9.2} /><OlhoJ f={eye} t={t} dx={0.03} dy={-0.03} s={4.7} /><LampAcesa on={1} cam={cam.p} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={900} vida={0.3} />{tt > 0.86 ? <Lapis p={tip} q={qY(sub3(h, tip))} s={1.35} c="#ff5f8f" /> : <LapisPreso a={[0.62, 1.62, -1.93]} ang={0.05 * Math.sin(tt * 4)} />}<Seg a={[1.36, 1.95, -1.93]} b={[1.36, 1.46, -1.93]} r={0.006} c="#fff6e4" /><TM geo={GEO.sph} c="#ffd23f" p={[1.36, 1.44, -1.93]} s={0.05} /></>) };
};
const p163 = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camB(), pend = 0.44, apaga = 0.98, on = tt < apaga ? 1 : 0;
  const at: At = (u) => { const an = u > 1.12, a = anda((u - 1.12) * 10.5, 0.9), x = kf(u, [[1.12, 1.15], [2.17, -0.95, "lin"]]), p = { ...seq(u, [[0, [F.neutro, { mw: 0.34, o0: 0.84, o1: 0.84, np: 0.06, gy: -0.1, ...both(M.baixo, "solta") }]], [0.16, { ny: -0.5, gx: -0.3, np: -0.05 }, 0.16], [pend + 0.1, { ny: 0.05, gx: 0, np: 0 }, 0.16], [apaga + 0.1, [F.neutro, { mw: 0.32, o0: 0.76, o1: 0.76, np: 0.06 }], 0.14]]), ...(an ? { f0: a.f0, f1: a.f1, p0: a.p0, p1: a.p1, bob: a.bob, m0: [0.16, -0.9, 0.2 * Math.sin((u - 1.12) * 10.5)] as V3, m1: [0.16, -0.9, -0.2 * Math.sin((u - 1.12) * 10.5)] as V3 } : {}) } as Pose; return { p, w: { pos: [x, 0, kf(u, [[0, -1.62], [1.0, -1.6], [1.4, -1.2, "io"]])], ry: an ? -PI / 2 + 0.36 : -0.1 * sm(0.1, 0.3, u), k: K, w0: [[0.64, 1.36, -1.84], win(u, 0.0, pend, 0.14)], w1: [[1.34, 1.42, -1.8], win(u, 0.74, apaga + 0.08, 0.14)] } }; };
  const eye = seq(tt, [[0, P(F.tedio, { gx: 0.62, gy: -0.1, o0: 0.72 })], [0.18, { gx: 0.78, gy: 0.0, o0: 0.95 }, 0.12], [0.62, { gx: 0.95, gy: -0.1, b0: 0.9, a0: 0.25, o0: 1.05, es: 1.04 }, 0.16], [1.2, { gx: 0.4, b0: 0.7 }, 0.3], [1.55, { gx: -0.3, gy: -0.2 }, 0.3], [1.82, P(F.saudade ?? F.tedio, { gx: 0.55, gy: -0.45, o0: 0.55, b0: 0.2, a0: 0.4, es: 1 }), 0.3]]), sw = 0.5 * ring(tt - pend, 9, 2.2);
  return { cam, luz: <>{luzN([0.8, 0.8, -1.6], 2, on ? 1 : 0.62)}</>, foco: [0.6, 1.0, -1.7], faixa: 1.8, boke: 0.9, vin: on ? 0.36 : 0.5,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} mesa={false} novo={1} semQuintal relogio={9.2} /><OlhoJ f={eye} t={t} dx={0.03} dy={-0.03} s={4.7} /><LampAcesa on={on} cam={cam.p} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={900} vida={0.3} /><LapisPreso a={[0.62, 1.62, -1.93]} ang={0.4 * sw + 0.03 * Math.sin(tt * 3)} /><Seg a={[1.36, 1.95, -1.93]} b={[1.36, 1.46 - 0.04 * win(tt, apaga - 0.08, apaga + 0.1, 0.05), -1.93]} r={0.006} c="#fff6e4" /><TM geo={GEO.sph} c="#ffd23f" p={[1.36, 1.44 - 0.04 * win(tt, apaga - 0.08, apaga + 0.1, 0.05), -1.93]} s={0.05} /></>) };
};
// ---------------- 16.4 e 16.5 · o sábado ----------------
const CAL: V3 = [-2.17, 1.27, -1.312], SW: V3 = add3(CAL, SAB);
/** o que já está desenhado no quadradinho em cada segundo do filme */
const quad = (t: number): QuadP => ({ anel: 3 * cl((t - 558.3) / 1.45), velas: 8 * cl((t - 560.2) / 1.68), quatro: cl((t - 562.12) / 0.42), par: cl((t - 577.6) / 1.62) });
const gizEm = (t: number, q: QuadP): V3 => add3(SW, pontaGiz(t < 560.1 ? { anel: q.anel } : t < 562.1 ? { velas: Math.max(0.001, q.velas ?? 0) } : t < 570 ? { quatro: Math.max(0.001, q.quatro ?? 0) } : { par: Math.max(0.001, q.par ?? 0) }));
const p164a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-1.32 - 0.04 * tt, 1.3, 0.85 - 0.12 * tt], l: [-1.62, 1.26, -1.7], fov: 36 }, aponta = 0.62, q = quad(t);
  const at: At = (u) => { const a = anda(u * 11, 0.8), an = u < 0.4; return { p: { ...seq(u, [[0, [F.neutro, { np: -0.2 }]], [aponta, { p0: 0.7, p1: 0.7, y: 0.07, np: -0.3 }, 0.16]]), ...(an ? { f0: a.f0, f1: a.f1, bob: a.bob } : {}) } as Pose, w: { pos: [-1.98, 0, kf(u, [[0, -0.35], [0.4, -0.82, "out"]])], ry: PI + 0.1, k: K, w1: [mix3([-1.84, 0.7, -0.9], add3(SW, [0.03, -0.02, 0.09]), ease("io", (u - 0.36) / 0.3)), 1] } }; };
  const eye = seq(tt, [[0, P(F.tedio, { gx: 0.1, gy: -0.3, o0: 0.6 })], [0.3, P(F.neutro, { gx: -0.75, gy: -0.1, o0: 0.95, b0: 0.3 }), 0.2], [aponta + 0.1, P(F.espanto, { gx: -0.85, gy: -0.05, o0: 1.1, b0: 0.7, es: 1.06 }), 0.16]]);
  const s = at(tt), h = mundo(solve(LIAN, s.p, s.w), 1);
  return { cam, luz: luzN([-1.8, 1.0, -1.3], 1.8), foco: [-2.0, 1.2, -1.2], faixa: 1.3, boke: 1.2, vin: 0.36,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} mesa={false} novo={1} semQuintal relogio={9.3} /><OlhoJ f={eye} t={t} /><Calendario p={CAL} {...q} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={256} /><Giz p={add3(h, [-0.03, 0.02, -0.075])} q={qY([0.25, 0.1, 1])} s={1.5} /></>) };
};
const p164b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-2.0, 1.02, -1.3], l: [-2.03, 0.91, -0.4], fov: 54 }, an = tt * PI * 2 * 2.05, C: V3 = [-2.36 + 0.055 * Math.cos(an), 0.83 + 0.055 * Math.sin(an), -0.8];
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, { np: 0.02, gy: 0.1, ny: 0.1, gx: -0.4, mw: 0.3 }]], [0.2, [F.determinado, { la: 0.12, b0: -0.1, b1: -0.1, np: 0.02, ny: 0.1, gy: 0.1 + 0.1 * Math.sin(u * 12.9), mo: 0.2, mw: 0.3, li: 1, ms: 0.5, gx: -0.4 + 0.12 * Math.cos(u * 12.9), nr: 0.08 }], 0.14]]), w: { pos: [-1.96, 0.02, -0.4], ry: PI, k: K, w0: [add3(C, [0.07, -0.08, 0.1]), 1] } }), h = mundo(solve(LIAN, at(tt).p, at(tt).w), 0);
  void h; return { cam, luz: <><LuzCozinha hora="noite" alvo={[-2, 0.9, -0.5]} r={1.2} dir={[0.3, 0.9, -0.9]} /></>, foco: [-1.96, 0.95, -0.6], faixa: 0.5, boke: 1.5, vin: 0.36,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} mesa="madeira" semQuintal relogio={9.3} cadeiras={[[-0.4, 0.75, PI, "#ff6f5e"]]} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={1152} /><Giz p={C} q={qY([0.35, -0.3, 0.9])} s={1.5} />{Array.from({ length: 26 }, (_, i) => { const a2 = an - i * 0.22; return a2 < 0 ? null : <TM key={i} geo={GEO.sphL} c="#ffc93c" p={[-2.36 + 0.055 * Math.cos(a2), 0.83 + 0.055 * Math.sin(a2), -0.84]} s={0.014 * (1 - i / 34)} noOl />; })}</>) };
};
/** a mão dela com o giz, no tamanho do quadradinho */
const MaoGiz: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 0.036 }) => { const d: V3 = [0.5, -0.6, 0.62], q = qMao([-0.78, 0.5, -0.38], [0.5, 0.72, 0.48]), g = 0.024, em: V3 = add3(p, [d[0] * g, d[1] * g + 0.0022, d[2] * g + 0.001]), tr = 0.0002 * Math.sin(t * 47), pu = pulsoEm(MAO.pinca, 1, 0, em, q, s); return (<><Giz p={add3(p, [tr, 0, 0])} q={qY(d)} s={0.46} tr={0.0006} /><MaoGigante pose={MAO.pinca} lado={1} p={add3(pu, [tr, 0, 0])} q={q} s={s} manga="#8fd3ff" punho="#5fb0ea" h={0.05} /></>); };
const macro = (id: string, dz: (tt: number) => number, off: V3 = [0, 0, 0]) => (c: Ctx): Saida => { void id;
  const { t, tt } = c, q = quad(t), z = dz(tt), cam: Cam = { p: add3(SW, [off[0], off[1], z]), l: add3(SW, [off[0] * 0.6, off[1] * 0.8, 0]), fov: 30, near: 0.004 }, em = gizEm(t, q), esc = t > 570;
  return { cam, luz: <>{luzN(SW, 0.2, esc ? 0.7 : 1)}</>, foco: add3(SW, [0, 0, 0.004]), faixa: 0.03, boke: 1.6, vin: esc ? 0.6 : 0.36,
    nos: (<><Cozinha t={t} hora={esc ? "lua" : "noite"} cam={[-2, 1.3, 0]} mesa={false} semQuintal traco={0.002} /><Calendario p={CAL} {...q} q={2048} tr={0.0012} /><MaoGiz p={em} t={t} /></>) };
};
const p165b2 = (c: Ctx): Saida => {
  const { t, tt } = c, crec = 0.24, cam: Cam = { p: [-0.62, 1.32, 0.42 - 0.1 * tt], l: [-0.74, 1.42, -2], fov: 34 }, tr = 0.012 * Math.max(0, kick(tt - crec, 30, 8));
  const eye = seq(tt, [[0, P(F.neutro, { gx: -0.8, gy: -0.1, o0: 0.9 })], [0.1, P(F.sorriso, { gx: -0.6, gy: 0, o0: 0.95, lb: 0.55, b0: 0.6, es: 1.06, blush: 1 }), 0.16, "back"], [0.4, { lb: 0.75, fe: 1 }, 0.12]]);
  return { cam, luz: luzN([-0.7, 1.2, -1.6], 1.8), foco: [-0.7, 1.4, -2.1], faixa: 1.4, boke: 1.0, vin: 0.36, tremor: tremor(tt, [[crec, 0.01]]),
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} mesa={false} novo={1} semQuintal treme={tr} relogio={9.4} /><OlhoJ f={eye} t={t} dy={0.05 * sm(0.1, 0.26, tt)} s={5.0} dz={-0.06 * sm(0.1, 0.26, tt)} />{[0, 1, 2].map((i) => <Poeira key={i} p={[-1.45 + 0.7 * i, 1.98, -1.93]} t={tt - crec} s={0.05} n={5} c="#fff3e0" dur={0.3} />)}</>) };
};
// ---------------- 16.6 e 16.7 · vista do lugar dele ----------------
/** cílios dele em cima do quadro: a gente está vendo de dentro do olho */
const Cilios: React.FC<{ p: V3; desce?: number }> = ({ p, desce = 0 }) => (<group position={p}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => { const a = i * 0.24; return <TM key={i} geo={GEO.mecha} c={INK} p={[i * 0.095 + 0.09 * Math.sin(a), 0.02 - 0.012 * i * i - 0.17 * desce, 0]} r={[0.5 + 0.8 * desce, 0, PI + a]} s={[0.017, 0.19 + 0.02 * Math.abs(i), 0.017]} noOl />; })}</group>);
const FORA: V3 = [-0.75, 1.42, -3.35];
const p166 = (c: Ctx): Saida => {
  const { t, tt } = c, sobe = 0.34, afasta = 1.02, mostra = 1.42, varre = 1.72, cam: Cam = { p: FORA, l: [-0.75, 1.44, -1.8], fov: 41, near: 0.03 }, d = ease("io", (tt - afasta) / 0.26), CP: V3 = kf3(tt, [[0, [-0.72, 0.95, -1.86]], [sobe, [-0.74, 1.4, -2.02], "out"], [afasta, [-0.74, 1.4, -2.02]], [afasta + 0.26, [-0.75, 1.36, -1.9], "io"], [mostra, [-0.75, 1.36, -1.9]], [mostra + 0.18, [-0.78, 1.21, -1.9], "io"]]);
  const at: At = (u) => ({ p: seq(u, [[0, [F.determinado, { la: 0.05, mc: 0, np: 0.1 }]], [sobe, [F.neutro, { np: 0.04 }], 0.12], [mostra, [F.neutro, { np: -0.06, ny: 0.14, gy: 0.2, o0: 1.05, o1: 1.05, mw: 0.3 }], 0.16], [1.6, { mv: 0.3, mc: 0.4, puff: 0.35, mw: 0.26, lb: 0.4 }, 0.12], [1.98, { mv: 0, mc: 0.1, puff: 0, lb: 0 }, 0.14]]), w: { pos: [-0.76, mix(0.36, 0.62, ease("out", u / sobe)), -1.5], ry: PI, k: K, w0: [add3(CP, [0.15, -0.1, 0.035]), 1], w1: u > varre && u < varre + 0.4 ? [[-1.02 + 0.12 * Math.sin((u - varre) * 24), 1.62, -1.98], 1] : [add3(CP, [-0.15, -0.1, 0.035]), 1] } });
  const pis = win(tt, afasta - 0.3, afasta - 0.16, 0.06) + win(tt, varre - 0.12, varre + 0.02, 0.06);
  return { cam, luz: <><LuzCozinha hora="noite" alvo={[-0.75, 1.2, -1.7]} r={1.6} dir={[0.2, 0.9, -0.7]} /><pointLight position={[-0.75, 2.1, -0.9]} color="#ffdf9a" intensity={2.4} distance={4} decay={1.2} /></>, foco: d < 0.5 ? [-0.75, 1.5, -1.3] : add3(CP, [0, 0, 0]), faixa: d < 0.5 ? 0.16 : 0.5, boke: mix(3.4, 1.0, d), vin: 0.5,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} fora fundoFora mesa={false} semQuintal relogio={9.4} /><Calendario p={CP} r={[0, PI, 0.04 * Math.sin(tt * 5) * (1 - d)]} {...quad(562.6)} semIma q={1024} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={1152} /><Cilios p={[-0.75, 1.42 + 0.215, -2.9]} desce={pis} /></>) };
};
const p167 = (c: Ctx): Saida => {
  const { t, tt } = c, mede = 0.3, fim = 1.72, cam: Cam = { p: [-0.98, 1.5, -3.5 + 0.06 * tt], l: [-0.7, 1.47, -1.8], fov: 38, near: 0.03 }, diz: [number, number] = [565.57, 567.2];
  const at: At = (u) => ({ p: seq(u, [[0, [F.determinado, { la: 0, mc: 0, np: -0.04, ny: 0.06 }]], [mede, [F.esperanca, { np: -0.06, gy: 0.2, p0: 0.7, p1: 0.7, y: 0.06, b0: 0.3, b1: 0.3, a0: 0.3, a1: 0.3 }], 0.16], [fim, [F.nervoso, { sweat: 0, mv: 0, te: 0.3, mw: 0.2, mo: 0.02, mc: -0.2, np: -0.02, gy: 0.25, b0: 0.4, b1: 0.4, a0: 0.5, a1: 0.5, y: 0.04, p0: 0.5, p1: 0.5, sh: 0.3 }], 0.16]]), w: { pos: [-0.72, 0.56, -1.6], ry: PI - 0.08, k: K } }), at2: At = (u) => { const s = at(u), j = solve(LIAN, s.p, s.w), up = ease("back", (u - mede + 0.06) / 0.2), topo = naCabeca(LIAN, j, [-0.1, 0.78 + 0.02 * Math.sin(u * 5), 0.12]); return { p: { ...s.p, h1: "aberta" }, w: { ...s.w, w1: [mix3([-1.05, 1.05, -1.75], topo, cl(up)), 1], w0: [[-0.42, 1.12, -1.84], 1] } }; };
  const bf = 0.9 * win(tt, 0.5, 2.6, 0.3);
  return { cam, luz: <><LuzCozinha hora="noite" alvo={[-0.75, 1.2, -1.7]} r={1.6} dir={[0.2, 0.9, -0.7]} /><pointLight position={[-0.75, 2.1, -0.9]} color="#ffdf9a" intensity={2.4} distance={4} decay={1.2} /></>, foco: [-0.72, 1.5, -1.7], faixa: 0.6, boke: 1.6, vin: 0.55,
    nos: (<><Cozinha t={t} hora="noite" veu={0.12} cam={cam.p} fora fundoFora mesa={false} semQuintal relogio={9.4} /><Calendario p={[-0.4, 1.12, -1.88]} r={[0, PI + 0.2, 0.12]} {...quad(562.6)} semIma q={1024} /><Lia at={at2} t={t} tt={tt} cam={cam.p} q={1280} diz={diz} /><VidroPlano embaca={0} bafo={[0.08, 0.0, 0.3, bf]} t={t} p={[-0.75, 1.45, -2.056]} />
      </>) };
};
// ---------------- 16.8 a 16.10 · o teatrinho no vidro ----------------
const camV = (k = 0): Cam => ({ p: [mix(-0.5, -0.46, k), mix(1.38, 1.44, k), mix(0.28, -0.32, k)], l: [mix(-0.58, -0.5, k), mix(1.42, 1.44, k), -2], fov: 33 });
/** a Lia de perfil, encostada no vidro do lado esquerdo; `alvo` = ponto do vidro que o dedo dela segue */
const liaV = (f: (u: number) => PoseP, alvo: (u: number) => [V3, number], nod: number[] = []): At => (u) => { const p = P0(f(u)), n = nod.reduce((s, a) => s + win(u, a, a + 0.14, 0.07), 0), a = alvo(u); return { p: { ...p, np: p.np + 0.2 * n, h1: "aponta" } as Pose, w: { pos: [-1.36, 0.6, -1.62], ry: PI / 2 + 0.32, k: K, w1: a[1] > 0 ? [a[0], a[1]] : undefined } }; };
const noV = (x: number, y: number): V3 => [JANELA.x + x, JANELA.y + y, -1.97];
const Vista: React.FC<{ t: number; tt: number; cam: V3; eye: PoseP; plano: Omit<PlanoP, "t">; lia: At; hora?: "noite" | "lua"; diz?: [number, number]; semLia?: boolean; dy?: number; os?: number; fora?: React.ReactNode }> = ({ t, tt, cam, eye, plano, lia, hora = "noite", semLia, dy = 0, os = 4.9, fora }) => (<><Cozinha t={t} hora={hora} veu={0.12} cam={cam} mesa={false} novo={1} semQuintal relogio={9.5} />{fora}{os > 0.3 ? <OlhoJ f={eye} t={t} dx={0.12} dy={dy} s={os} jan={hora === "lua" ? 0.34 : 0.86} /> : null}<VidroPlano {...plano} t={t} />{semLia ? null : <Lia at={lia} t={t} tt={tt} cam={cam} q={900} />}</>);
const p168 = (c: Ctx): Saida => {
  const { t, tt } = c, cam = { ...camV(0), p: [-0.5, 1.38, 0.34 - 0.06 * tt] as V3 }, emb = ease("out", (tt - 0.12) / 0.62), rel = 0.24 * cl((tt - 0.98) / 0.43), a = -PI / 2 + PI * 2 * rel, dx = VID.relogio[0] + Math.cos(a) * 0.185, dy = VID.relogio[1] - Math.sin(a) * 0.185;
  const eye = seq(tt, [[0, P(F.murcha, { gx: -0.5, gy: 0.05, o0: 0.75 })], [0.14, { o0: 0.5, puff: 1 }, 0.12], [0.8, P(F.determinado, { la: 0.35, o0: 0.72, gx: -0.3, gy: 0.3, b0: -0.2 }), 0.16]]);
  const li = liaV((u) => seq(u, [[0, [F.espanto, { mo: 0, mw: 0.26 }]], [0.3, { np: 0.02, hs: 0.04 }, 0.12], [0.9, [F.neutro, { o0: 1.1, o1: 1.1, gy: 0.35, gx: 0.3, mw: 0.26, np: -0.12 }], 0.16]]), () => [noV(-0.56, -0.12), 1]);
  return { cam, luz: luzN([-0.8, 1.2, -1.6], 1.8), foco: [-0.8, 1.4, -1.95], faixa: 0.8, boke: 1.0, vin: 0.4, nos: <Vista t={t} tt={tt} cam={cam.p} eye={eye} lia={li} plano={{ embaca: emb, relogio: rel, dedo: [dx, dy, sm(0.8, 0.96, tt)] }} /> };
};
const p169a = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camV(0), rel = mix(0.24, 1, ease("io", tt / 0.46)), pon = cl((tt - 0.52) / 0.24), min = cl((tt - 0.86) / 0.26), a = -PI / 2 + PI * 2 * rel, dp: [number, number] = tt < 0.5 ? [VID.relogio[0] + Math.cos(a) * 0.185, VID.relogio[1] - Math.sin(a) * 0.185] : tt < 0.84 ? [VID.relogio[0], VID.relogio[1] + 0.14 * pon] : [VID.relogio[0] + 0.02, VID.relogio[1] - 0.06 - 0.09 * min];
  const eye = seq(tt, [[0, P(F.determinado, { la: 0.35, o0: 0.75, gx: -0.35, gy: 0.4, b0: -0.2 })], [0.52, { gy: 0.55 }, 0.1], [0.86, { gy: 0.2, gx: -0.4 }, 0.12], [1.14, P(F.sorriso, { gx: -0.6, gy: 0.1, o0: 0.95, b0: 0.5 }), 0.12]]);
  const li = liaV((u) => seq(u, [[0, [F.neutro, { o0: 1.08, o1: 1.08, gy: 0.35, gx: 0.3, mw: 0.26, np: -0.14 }]], [1.0, { mc: 0.15, gy: 0.2 }, 0.12]]), (u) => [mix3(noV(-0.56, -0.12), noV(VID.relogio[0] - 0.17, VID.relogio[1] - 0.17), ease("io", (u - 0.82) / 0.2)), 1], [1.14]);
  return { cam, luz: luzN([-0.8, 1.2, -1.6], 1.8), foco: [-0.8, 1.4, -1.95], faixa: 0.8, boke: 1.0, vin: 0.4, nos: <Vista t={t} tt={tt} cam={cam.p} eye={eye} lia={li} plano={{ embaca: 1, relogio: rel, ponteiros: pon, mini: min, dedo: [dp[0], dp[1], 1 - sm(1.12, 1.24, tt)] }} /> };
};
const ronco = (tt: number) => 0.5 + 0.5 * Math.sin(tt * 5.2 - 1.2);
const p169b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.62, 1.55, -0.78], l: [-0.64, 1.58, -2], fov: 36 }, co = ease("io", tt / 0.56), bol = tt < 0.6 ? 0 : 0.3 + 0.7 * ronco(tt - 0.6);
  const eye = seq(tt, [[0, P(F.determinado, { la: 0.3, o0: 0.75, gx: 0.2, gy: 0.35, b0: -0.2 })], [0.62, P(F.sorriso, { gx: 0.1, gy: 0.3, o0: 0.9, b0: 0.4 }), 0.14]]);
  const li = liaV((u) => seq(u, [[0, [F.neutro, { o0: 1.05, o1: 1.05, gy: 0.2, gx: 0.4, mw: 0.26, np: -0.1, mc: 0.15 }]], [0.7, { mc: 0.3 }, 0.12]]), (u) => [mix3(noV(VID.relogio[0] - 0.17, VID.relogio[1] - 0.17), noV(VID.cochilo[0] - 0.12, VID.cochilo[1] - 0.2), ease("io", (u - 0.5) / 0.24)), 1], [0.98]);
  return { cam, luz: luzN([-0.8, 1.2, -1.6], 1.8), foco: [-0.7, 1.5, -1.98], faixa: 0.6, boke: 1.2, vin: 0.4, nos: <Vista t={t} tt={tt} cam={cam.p} eye={eye} lia={li} plano={{ embaca: 1, relogio: 1, ponteiros: 1, mini: 1, cochilo: co, bolha: bol, dedo: [VID.cochilo[0] - 0.1 + 0.27 * co, VID.cochilo[1] - 0.03, 1 - sm(0.56, 0.7, tt)] }} /> };
};
const p169c = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camV(0.35), estoura = 0.18, men = ease("io", (tt - 0.42) / 0.5), pop = 1.22, ac = tt < estoura + 0.05 ? 0 : 0.001 + 0.16 * ease("back", (tt - estoura - 0.05) / 0.16) + 0.84 * ease("back", (tt - pop) / 0.2);
  const eye = seq(tt, [[0, P(F.sorriso, { gx: 0.1, gy: 0.2, o0: 0.9 })], [estoura, P(F.espanto, { gx: 0.3, gy: -0.1, o0: 1.15 }), 0.08], [0.5, P(F.determinado, { la: 0.3, o0: 0.75, gx: 0.6, gy: -0.4 }), 0.14], [pop, P(F.esperanca, { gx: 0.4, gy: -0.35, o0: 1.12, b0: 0.7 }), 0.1]]);
  const li = liaV((u) => seq(u, [[0, [F.espanto, { mo: 0.05, mw: 0.24, np: -0.05, gx: 0.4 }]], [0.5, [F.neutro, { np: 0.08, gx: 0.5, gy: -0.2, mw: 0.26, mc: 0.2 }], 0.16], [pop + 0.06, [F.esperanca, { np: 0.05, gx: 0.5, gy: -0.2, mc: 0.5, mw: 0.36, blush: 0.4 }], 0.14]]), (u) => [mix3(noV(VID.cochilo[0] - 0.12, VID.cochilo[1] - 0.2), noV(VID.acorda[0] - 0.24, VID.acorda[1] + 0.1), ease("io", (u - 1.0) / 0.3)), 1], [1.56]);
  return { cam, luz: luzN([-0.8, 1.2, -1.6], 1.8), foco: [-0.7, 1.4, -1.96], faixa: 0.8, boke: 1.0, vin: 0.4,
    nos: <Vista t={t} tt={tt} cam={cam.p} eye={eye} lia={li} plano={{ embaca: 1, relogio: 1, ponteiros: 1, mini: 1, cochilo: 1, bolha: tt < estoura ? 0.85 + 0.15 * (tt / estoura) : 0, acorda: ac, menina: men, dedo: [VID.menina[0], VID.menina[1] + 0.3 - 0.25 * men, win(tt, 0.36, 1.0, 0.1)] }} /> };
};
const p1610 = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camV(0.35), bo = ease("io", (tt - 0.04) / 0.48), q4 = cl((tt - 0.58) / 0.2);
  const dA: V3 = tt < 0.54 ? noV(VID.bolo[0] - 0.14 + 0.28 * ((bo * 2.4) % 1), VID.bolo[1] + 0.02 + 0.22 * bo) : mix3(noV(VID.bolo[0] + 0.05, VID.bolo[1] + 0.26), noV(VID.relogio[0] + 0.08 * q4, VID.relogio[1] - 0.05 * q4), ease("io", (tt - 0.5) / 0.1));
  const eye = P0(F.esperanca, { gx: 0.5 * Math.sin(tt * 15), gy: 0.25 * Math.cos(tt * 11), o0: 1.12, b0: 0.7, lb: 0.3 });
  const li = liaV((u) => seq(u, [[0, [F.determinado, { la: 0, np: 0.14, gx: 0.4, gy: -0.5, mw: 0.28, mo: 0.06, li: 1 }]], [0.56, { np: -0.06, gy: 0.2 }, 0.1], [0.8, [F.sagaz, { np: -0.02, gx: 0.5, gy: 0.1, ms: 0.9, mc: 0.4, blush: 0.4 }], 0.12]]), () => [dA, 1]);
  return { cam, luz: luzN([-0.8, 1.2, -1.6], 1.8), foco: [-0.7, 1.4, -1.96], faixa: 0.8, boke: 1.0, vin: 0.4, nos: <Vista t={t} tt={tt} cam={cam.p} eye={eye} lia={li} plano={{ embaca: 1, relogio: 1, ponteiros: 1, mini: 1, cochilo: 1, acorda: 1, menina: 1, bolo: bo, quatro: q4 }} /> };
};
// ---------------- 16.11 · do meu tamanho ----------------
const p1611 = (c: Ctx): Saida => {
  const { t, tt } = c, toca = 0.34, abr = 0.62, fecha = 0.92, cam: Cam = { p: [0.1, 1.02, 3.5 - 0.12 * tt], l: [0.16, 0.92, 0], fov: 33 }, X = 0.02, tip: V3 = [mix(0.9, X + 0.06, ease("out", (tt + 0.1) / (toca + 0.1))), 0.4 + 0.006 * Math.sin(tt * 3), 0.14], qd = qMao([-1, 0.03, 0.06], [0.06, 0.96, 0.28]), sD = 1.7, pu = pulsoEm(MAO.mindinho, 1, 2, tip, qd, sD), ab = sm(abr - 0.14, abr + 0.06, tt), lum = ease("io", (tt - 0.5) / 0.8);
  const at: At = (u) => { const e = sm(abr - 0.14, abr + 0.06, u); return { p: seq(u, [[0, [F.esperanca, { ny: 0.5, gx: 0.5, gy: 0.3, np: -0.12, mw: 0.28, mc: 0.1 }]], [toca, { gy: -0.2, np: 0.06 }, 0.12], [fecha, [F.dormindo, { mo: 0, mw: 0.42, mc: 0.7, fe: 1, ny: 0.72, np: 0.12, nr: 0.16, blush: 0.6 }], 0.2]]), w: { pos: [mix(X - 0.42, X - 0.16, e), 0, 0], ry: mix(0.62, 0.9, e), k: K, w0: [add3(tip, [0.15, -0.04, 0.22]), e], w1: [add3(tip, [0.15, 0.2, 0.02]), e] } }; };
  const eye = seq(tt, [[0, P(F.esperanca, { gx: -0.55, gy: -0.35, o0: 1.05, b0: 0.5 })], [0.5, { b0: 0.7, gy: -0.45 }, 0.14], [fecha + 0.04, P(F.sorriso, { o0: 0.03, o1: 0.03, fe: 1, gx: -0.4, gy: -0.3, b0: 0.3, blush: 1 }), 0.26]]);
  return { cam, luz: <><hemisphereLight args={["#ffe9c4", "#8c5a9a", 1.15]} /><LuzCozinha hora="noite" alvo={[0.1, 0.8, 0]} r={1.8} amb={0.3} dir={[-0.55, 0.8, 0.9]} /></>, foco: [0, 0.9, 0.1], faixa: 1.2, boke: 0.8, vin: mix(0.4, 0.62, lum),
    nos: (<><mesh position={[0, 1, -7]}><planeGeometry args={[40, 26, 8, 6]} /><meshBasicMaterial color="#4a2f8c" fog={false} /></mesh><Halo p={[0.4, 1.2, -5]} s={9} c="#ffcf7a" op={0.75} cam={cam.p} /><OlhoGigante d={{ ...HEROI.face, plaster: false }} f={P0(eye) as Face} t={t} lado={-1} p={[1.2, 1.5, -1.5]} r={[0, -0.24, 0]} s={6.0} q={2048} janela={0.86} cilios={tt > fecha + 0.1 ? 0 : 6} ciliosL={0.7}><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0, -0.5]} s={0.997} /></OlhoGigante><Cx s={[3.4, 0.1, 0.9]} p={[0.2, -0.05, 0.1]} c="#ffffff" rd={0.03} /><Lia at={at} t={t} tt={tt} cam={cam.p} q={1280} vida={0.5} /><MaoGigante pose={MAO.mindinho} lado={1} p={pu} q={qd} s={sD} />{ab > 0.5 ? null : null}</>),
    dom: <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 46% 52%, rgba(20,8,52,0) ${mix(75, 34, lum)}%, rgba(20,8,52,${0.72 * lum}) ${mix(130, 82, lum)}%)` }} /> };
};
// ---------------- 16.12 · seca enquanto a gente olha ----------------
const p1612b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.5, 1.4, 0.2 - 0.05 * tt], l: [-0.58, 1.43, -2], fov: 33 }, seca = ease("io", (tt - 0.02) / 0.95), some = (a: number, b: number) => (tt < (a + b) / 2 ? 1 : 0), cai = ease("in", (tt - 0.6) / 0.44);
  const eye = seq(tt, [[0, P(F.tedio, { gx: -0.1, gy: -0.2, o0: 0.6, b0: 0.3 })], [0.2, { o0: 0.34 }, 0.2], [0.46, P(F.dormindo, { o0: 0.02, fe: -1, b0: 0.2 }), 0.2]]);
  const mm = mix(1, 0.05, ease("io", (tt - 0.72) / 0.56));
  return { cam, luz: <LuzCozinha hora="lua" alvo={[-0.7, 1.2, -1.6]} r={1.8} />, foco: [-0.7, 1.4, -2], faixa: 1.6, boke: 0.8, vin: 0.62,
    nos: <Vista t={t} tt={tt} cam={cam.p} hora="lua" eye={eye} lia={liaV(() => ({}), () => [[0, 0, 0], 0])} semLia dy={-0.55 * cai} os={4.9 * (1 - cai)} plano={{ embaca: 1, seca, relogio: some(0.5, 0.82), ponteiros: some(0.46, 0.7), mini: some(0.3, 0.5), cochilo: some(0.24, 0.42), acorda: 1, menina: 1, bolo: some(0.1, 0.28), quatro: some(0.44, 0.6) }}
      fora={<group position={[-0.7, 0.05, -7]} scale={[1, mm, 1]}><Traco.Provider value={0.03}><TM geo={GEO.sph} c="#e23b45" p={[0, 0, 0]} s={[11.5, 5.4, 4.4]} mat={toonM("#ffffff", "body", mantaT())} /><TM geo={GEO.sph} c="#e23b45" p={[3.6, -0.2, 0.3]} s={[6, 3.4, 4]} mat={toonM("#ffffff", "body", mantaT())} /></Traco.Provider></group>} /> };
};
export const CENA16: Plano[] = [
  { id: "16.1a", t0: T16, f: p161a }, { id: "16.1b", t0: 549.3, f: p161b }, { id: "16.2", t0: 551.06, f: p162 }, { id: "16.3", t0: 554.74, f: p163 },
  { id: "16.4a", t0: 556.91, f: p164a }, { id: "16.4b", t0: 558.28, f: p164b }, { id: "16.4c", t0: 559.02, f: macro("16.4c", (u) => 0.15 - 0.012 * u, [0.004, 0.0, 0]) }, { id: "16.5a", t0: 559.95, f: macro("16.5a", (u) => 0.118 - 0.006 * u, [0.002, 0.002, 0]) }, { id: "16.5b", t0: 562.12, f: macro("16.5b", (u) => 0.1 + 0.02 * ease("io", u / 0.5), [0.006, 0.006, 0]) }, { id: "16.5c", t0: 562.62, f: p165b2 },
  { id: "16.6", t0: 563.25, f: p166 }, { id: "16.7", t0: 565.57, f: p167 }, { id: "16.8", t0: 567.89, f: p168 }, { id: "16.9a", t0: 569.3, f: p169a }, { id: "16.9b", t0: 570.69, f: p169b }, { id: "16.9c", t0: 572.07, f: p169c }, { id: "16.10", t0: 574.17, f: p1610 },
  { id: "16.11", t0: 575.23, f: p1611 }, { id: "16.12a", t0: 576.73, f: macro("16.12a", (u) => 0.135 - 0.008 * u, [0, -0.003, 0]) }, { id: "16.12b", t0: 579.34, f: p1612b },
];
void Seg;
