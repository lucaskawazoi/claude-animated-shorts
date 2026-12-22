// Cena 8 «Doze anos», segunda metade: 8.5 a 8.12.
import React from "react";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, ring, sm, win } from "./num";
import { B, F, M, World, anda, seq, solve } from "./cena-util";
import { GEO, INK, Seg, TM } from "./malha";
import { Estalo, Folhinha, Impacto, Poeira, Riscos, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { MAO, MaoGigante, mixMao, qMao } from "./mao-gigante";
import { EscadaL, Flor, GIL8, OlhoGigante, Pano100, Pena, Pombo, RelogioGil, espalha, naEscada, naMao, noPeito, tique } from "./coisas-l1";
import { FURO, FURO_R, PEDRA_Y, REL, pontaMin } from "./lugar-escola";
import { AT, Gil, P0, S, W, both, dia } from "./l1-util";
import { G30, K30, PX, PZ, RY, Reflexo, Rua, amplo, pegada, solG } from "./cena08";

/** risquinhos em volta de um relógio, no compasso do tique (`u` 0..1 = força) */
export const Tiques: React.FC<{ p: V3; r: number; u: number; n?: number; c?: string; ry?: number }> = ({ p, r, u, n = 7, c = INK, ry = 0 }) => (u <= 0.03 ? null : <group position={p} rotation={[0, ry, 0]}>{espalha(n, (i) => { const a = (i / n) * PI * 2 + 0.3, r0 = r * (1.2 + 0.14 * (1 - u)), r1 = r0 + r * 0.36 * u; return <Seg key={i} a={[Math.cos(a) * r0, Math.sin(a) * r0, 0]} b={[Math.cos(a) * r1, Math.sin(a) * r1, 0]} r={r * 0.045} c={c} noOl />; })}</group>);
/** anel de som que abre e some */
export const Onda: React.FC<{ p: V3; t: number; r: number; c?: string; ry?: number }> = ({ p, t, r, c = INK, ry = 0 }) => { if (t < 0 || t > 0.34) return null; const u = t / 0.34, R = r * (0.12 + 0.88 * ease("out", u)), w = r * 0.09 * (1 - u) + 0.0004; return <mesh position={p} rotation={[0, ry, 0]} renderOrder={4}><ringGeometry args={[Math.max(0.0005, R - w), R, 56]} /><meshBasicMaterial color={c} transparent opacity={1 - u * u} depthWrite={false} /></mesh>; };
/** a flor de 8.7 em diante, na lapela esquerda dele */
export const lapela = (a: ReturnType<AT>, murcha: number) => { const b = noPeito(solve(GIL8, a.p, a.w), [-0.2, -0.3, 0.36]); return <Flor p={b.p} q={b.q} s={0.12} murcha={murcha} />; };
/** pombos no topete do gigante (espaço da cabeça). `n` já pousados; `t` anima */
export const Poleiro: React.FC<{ t: number; n: number; cab?: V3; bravo?: number }> = ({ t, n, cab = [0, 0, 0], bravo = 0 }) => (<>{([[0.03, 0.74, 0.06, 0.25], [-0.31, 0.5, 0.1, -0.5], [0.33, 0.48, 0.12, 0.6]] as number[][]).slice(0, n).map(([x, y, z, ry], i) => <Pombo key={i} t={t + i * 0.7} seed={i + 1} s={0.19} p={[x, y, z]} ry={ry} cab={cab} incha={bravo} palp={bravo ? 0.05 : 0.25} />)}</>);
/** enquadramento «pedra»: Gil na pedra à esquerda, a torre ao fundo (8.5 = 8.6 = 8.7 = 17.14) */
export const camPedra = (): Cam => ({ p: [PX + 1.5, 1.05, PZ + 3.6], l: [PX + 1.35, 1.5, PZ], fov: 34 });
const luzPedra = () => dia([PX, 1, PZ], 4, { far: 90 }), oPedra: Partial<Saida> = { faixa: 3, boke: 0.9, ao: 0.4 };
/** o gigante que nasce atrás do telhado nesse enquadramento; `y` −17 escondido, −6,9 inteiro */
const Atras = ({ c, y, p, pombos = 0, cab }: { c: Ctx; y: (u: number) => number; p: (u: number) => ReturnType<typeof P0>; pombos?: number; cab?: V3 }) => <G30 c={c} at={(u) => ({ w: W(8.5, -25, -0.3, K30, y(u)), p: p(u) })} cam={camPedra().p} seed={1} cabeca={<Poleiro t={c.t} n={pombos} cab={cab} />} />;

// ---------------- 8.5 a 8.7 ----------------
/** tênis de olhar: bolso, torre, bolso, torre; ouve; os dois tiquetaqueiam juntos; os tufos descem */
const p85 = (c: Ctx): Saida => { const { tt } = c, v = [0.3, 0.55, 0.8], ouve = 1.05, cai1 = 1.38, cai2 = 1.72, nasce = 1.5, pousa = 2.12, fecha = 2.4, cam = camPedra();
  const T0: V3 = [PX + 0.2, 1.06, PZ + 0.34], T1: V3 = [PX - 0.17, 1.46, PZ + 0.44];
  const at = (u: number) => ({ w: { ...W(PX, PZ, RY - 0.25, undefined, PEDRA_Y), w0: [mix3(T0, T1, ease("io", cl((u - ouve + 0.1) / 0.16)) * (1 - ease("io", cl((u - fecha + 0.12) / 0.14)))), 1] } as World, p: seq(u, [
    [0, [F.desconfia, { np: 0.3, ny: -0.1, gx: -0.1, gy: -0.8, m1: M.quadril, h1: "punho", h0: "aberta", cp: 0.05 }]],
    [v[0], [F.sagaz, { np: -0.22, ny: 0.42, gx: 0.7, gy: 0.5, b0: 0.6 }], 0.11],
    [v[1], [F.desconfia, { np: 0.3, ny: -0.1, gx: -0.1, gy: -0.8, o0: 0.5, o1: 0.5 }], 0.11],
    [v[2], [F.espanto, { np: -0.26, ny: 0.45, gx: 0.75, gy: 0.5, mo: 0.14 }], 0.11],
    [ouve - 0.03, [F.nervoso, { np: 0.04, nr: -0.24, ny: 0.05, gx: -0.8, gy: 0, sh: 0.4, puff: 0.6, m1: [0.5, -0.2, 0.4], h1: "aberta" }], 0.15],
    [cai1, [F.esperanca, { nr: -0.2, ny: 0.2, gx: 0.6, gy: 0.4, sh: 0.1, puff: 0 }], 0.16],
    [cai2, [F.fofo, { nr: -0.1, ny: 0.3, np: -0.12, gx: 0.6, gy: 0.45, sh: -0.3, tears: 0.6, m1: M.peito, h1: "aberta" }], 0.2],
    [fecha - 0.1, [F.alegre, { nr: 0, np: -0.02, m1: M.quadril, h1: "punho" }], 0.16],
  ]) });
  const a = at(tt), m = naMao(solve(GIL8, a.p, a.w), 0, 0.1), tq = tt > ouve + 0.08 && tt < fecha ? Math.max(0, 1 - ((tt - ouve - 0.1) % 0.3) / 0.16) : 0;
  const tf = (x: number) => kf(tt, [[0, 0.75], [v[0], 0.95], [ouve, 1], [x, 1], [x + 0.2, -0.1, "in"], [x + 0.3, 0.12]]);
  return S(cam, <><Rua c={c} h={7} m={0} /><Atras c={c} y={(u) => kf(u, [[nasce, -17], [nasce + 0.62, -6.6, "back"]])} p={(u) => seq(u, [[0, [F.fofo, { gx: -0.8, gy: -0.8, np: 0.12, ny: -0.25 }]], [pousa + 0.05, [F.vesgo, { cv: 0.4, gy: 0.9, gx: 0, np: 0.02 }], 0.1], [pousa + 0.24, [F.fofo, { gx: -0.8, gy: -0.8, ny: -0.25, np: 0.12, mo: 0.1 }], 0.12]])} pombos={1} />
    {tt > pousa - 0.4 ? <Pombo t={c.t} seed={2} s={2.6} p={mix3([20, 28, -20], [5.2, 21, -23.8], ease("out", cl((tt - pousa + 0.4) / 0.4)))} ry={-0.6} voa={tt < pousa ? 1 : 0} /> : null}
    <Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [tf(cai1), tf(cai2)], sobe: kf(tt, [[cai2, 0], [cai2 + 0.2, 0.35], [fecha, 0.35]]) }} />
    <RelogioGil t={tt} p={add3(m, [0.02, 0.06, 0.05])} r={[-0.12, 0.34, 0]} s={0.062} h={7} m={0} tampa={kf(tt, [[fecha, 1], [fecha + 0.07, 0, "in"]])} corrente={[2.6, -5.5, -2]} elos={11} />
    <Tiques p={add3(m, [0.02, 0.06, 0.07])} r={0.075} u={tq} ry={0.34} /><Tiques p={[REL[0], REL[1], REL[2] + 0.4]} r={1.45} u={tq} n={9} /></>, { ...oPedra, luz: luzPedra() }); };

/** «Doze anos.» o tapinha no bolso, a pedra gasta, um riso que ele puxa para baixo pelo bigode e engole */
const p86 = (c: Ctx): Saida => { const { tt } = c, tapa = 0.12, pedra = 0.35, riso = 0.5, puxa = 0.74, sai = 0.92, cam = camPedra();
  const at = (u: number) => { const d = 0.42 * ease("io", cl((u - sai) / 0.3)); return { w: W(PX + d * Math.sin(RY), PZ + d * Math.cos(RY), RY - 0.25 + 0.25 * sm(sai, sai + 0.1, u), undefined, PEDRA_Y * (1 - sm(sai + 0.05, sai + 0.18, u))), p: seq(u, [
    [0, [F.alegre, { m1: M.quadril, h1: "punho", m0: M.barriga, h0: "aberta", gy: -0.1 }]],
    [tapa, [{ m0: [-0.24, -0.66, 0.42], np: 0.06, ny: 0.1 }], 0.08],
    [tapa + 0.1, [{ m0: [-0.2, -0.56, 0.52] }], 0.08],
    [pedra, [F.triste, { np: 0.42, ny: 0.05, gx: 0, gy: -0.95, mc: 0.05, mo: 0, sh: -0.25, m1: M.baixo, h1: "solta" }], 0.18],
    [riso, [F.alegre, { np: 0.2, gy: -0.8, mo: 0.24, cp: -0.05, sh: 0.25 }], 0.12],
    [puxa, [F.triste, { np: 0.16, gy: -0.2, gx: 0.4, mo: 0, mc: -0.15, m0: [-0.3, 0.32, 0.66], h0: "pinca", sh: -0.15, cp: 0.06 }], 0.12],
    [sai, [{ ...anda(d * 9, 0.8), gy: 0.1, np: 0.06, m0: M.baixo, h0: "solta" }], 0.16],
  ]) }; };
  const quic = 0.5 * Math.abs(Math.sin((tt - riso) * 22)) * win(tt, riso, puxa - 0.04, 0.05), a = at(tt);
  return S(cam, <><Rua c={c} h={7} m={0} /><Atras c={c} y={(u) => kf(u, [[0, -6.6], [0.7, -6.6], [1.05, -9.2, "io"]])} p={(u) => seq(u, [[0, [F.prosa, { gx: -0.8, gy: -0.7, ny: -0.25, np: 0.08, puff: 0.3 }]], [pedra + 0.1, [F.fofo, { gx: -0.8, gy: -0.8, ny: -0.25, np: 0.1, puff: 0 }], 0.14], [0.68, [F.murcha, { gx: -0.7, gy: -0.7, ny: -0.2, np: 0.2, nr: 0.1 }], 0.18]])} pombos={2} />
    <Gil c={c} at={(u) => { const b = at(u); return { w: b.w, p: { ...b.p, sh: b.p.sh + 0.35 * 0.5 * Math.abs(Math.sin((u - riso) * 22)) * win(u, riso, puxa - 0.04, 0.05) } }; }} cam={cam.p} q={1024} seed={5} diz={[274.21, 275.14]} cab={{ tufos: [0.05, 0.05], sobe: kf(tt, [[riso - 0.02, 0], [riso + 0.1, 0.9, "back"], [puxa, 0.8], [puxa + 0.09, -0.35, "in"], [puxa + 0.24, -0.1]]) + 0.2 * quic, abre: kf(tt, [[riso, 0], [riso + 0.1, 0.5], [puxa, 0.4], [puxa + 0.1, -0.2]]) }} />
    <RelogioGil t={tt} p={noPeito(solve(GIL8, a.p, a.w), [0.12, -0.72, 0.36]).p} r={[0, RY - 0.4, 0]} s={0.04} h={7} m={0} tampa={0} corrente={[4, 3.4, -0.6]} elos={9} /></>, { ...oPedra, luz: luzPedra() }); };

/** o dia seguinte: a pedra vazia, ele chega assobiando de flor na lapela e abre o relógio sem pressa */
const p87a = (c: Ctx): Saida => { const { tt } = c, chega = 0.66, tira = 0.78, abre = 0.96, cam = camPedra(), d = (u: number) => kf(u, [[0, 1.5], [chega - 0.06, 0.16, "lin"], [chega + 0.04, 0, "out"]]);
  const T0: V3 = [PX + 0.2, 1.08, PZ + 0.34];
  const at: AT = (u) => { const D = d(u); return { w: { ...W(PX - D * Math.sin(RY), PZ - D * Math.cos(RY), RY - 0.25 * sm(chega, chega + 0.1, u), undefined, PEDRA_Y * sm(chega - 0.1, chega, u)), w0: [T0, sm(tira - 0.06, tira + 0.08, u)] }, p: seq(u, [
    [0, [anda(D * 7.4, 1), F.alegre, { mr: 1, mw: 0.34, mo: 0.13, te: 0, np: -0.14, nr: 0.1 * Math.sin(u * 13), cp: -0.12, gx: 0.3 }]],
    [chega, [F.alegre, { ...both(M.baixo, "solta"), f0: [0.02, 0, 0], f1: [0.02, 0, 0], bob: 0, mr: 1, mw: 0.34, mo: 0.13, te: 0, np: -0.1, nr: -0.1, cp: -0.1 }], 0.12],
    [tira, [F.prosa, { h0: "aberta", np: -0.02, gx: -0.1, gy: -0.3 }], 0.14],
    [abre + 0.02, [F.alegre, { h0: "aberta", np: 0.14, gx: -0.1, gy: -0.75 }], 0.1],
  ]) }; };
  const a = at(tt), m = naMao(solve(GIL8, a.p, a.w), 0, 0.1);
  return S(cam, <><Rua c={c} h={7} m={0} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} />{lapela(a, 0)}
    {tt > tira ? <RelogioGil t={tt} p={add3(m, [0.02, 0.06, 0.05])} r={[-0.12, 0.34, 0]} s={0.062 * sm(tira, tira + 0.1, tt)} h={7} m={0} tampa={kf(tt, [[abre - 0.06, 0], [abre + 0.02, 1.12, "in"], [abre + 0.1, 1]])} corrente={[2.6, -5.5, -2]} elos={11} /> : null}</>, { ...oPedra, luz: luzPedra() }); };
/** o ponteiro grande volta quatro risquinhos sozinho; o pombo vai de carona sem se mexer */
const p87b = (c: Ctx): Saida => { const { tt } = c, tuc = [0.12, 0.28, 0.44, 0.6], m = 60 - tique(tt, tuc, 1, 0.05), pt = pontaMin(m, 0.9, 0.16), cam: Cam = { p: [0.7, 6.7, 6.3 - 0.15 * tt], l: [0, 7.72, 0.66], fov: 33 };
  return S(cam, <><Rua c={c} h={m >= 60 ? 7 : 6} m={m % 60} /><Pombo t={0.1} seed={1} s={1.35} p={[pt[0], pt[1] + 0.05, pt[2]]} ry={0.55} rz={-0.25 * (60 - m) * 0.1} palp={tt > 0.72 ? 0.95 : 0.3} cab={[-0.2, 0.02 * ring(tt - 0.66, 30, 8), 0]} /></>, { ...amplo, faixa: 10, boke: 0.8, luz: solG([0, 7.6, 1], { r: 7 }), tremor: tremor(tt, tuc.map((x) => [x + 0.04, 0.014])) }); };
/** a flor murcha, o sorriso não sai da cara, só um olho treme; a escada entra no quadro */
const p87c = (c: Ctx): Saida => { const { tt } = c, murcha = 0.12, petala = 0.38, escada = 0.56, bate = 0.76, cam: Cam = { p: [PX + 0.95, 1.36, PZ + 1.95], l: [PX + 0.27, 1.42, PZ], fov: 34 };
  const treme = win(tt, 0.2, 0.95, 0.05) * Math.abs(Math.sin(tt * 47)) * 0.5;
  const at: AT = (u) => ({ w: { ...W(PX, PZ, RY - 0.45, undefined, PEDRA_Y), w0: [[PX + 0.14, 1.0, PZ + 0.36], 1] }, p: seq(u, [[0, [F.alegre, { h0: "aberta", m1: M.baixo, np: -0.08, ny: 0.3, gx: 0.6, gy: 0.35, mo: 0.22, te: 1, o0: 1.05, o1: 1.05, b0: 0.3, b1: 0.3, a0: 0.1, a1: 0.1 }]], [bate + 0.02, [{ gx: 0.95, gy: 0.1 }], 0.06]]) });
  const at2: AT = (u) => { const a = at(u); return { w: a.w, p: { ...a.p, o0: a.p.o0 - win(u, 0.2, 0.95, 0.05) * Math.abs(Math.sin(u * 47)) * 0.5 } }; };
  const a = at2(tt), m = naMao(solve(GIL8, a.p, a.w), 0, 0.1), mu = ease("io", cl((tt - murcha) / 0.3)), fl = noPeito(solve(GIL8, a.p, a.w), [-0.2, -0.3, 0.42]).p, q = tt - petala;
  const gir = kf(tt, [[escada, 1.0], [bate, 0.1, "in"], [bate + 0.08, 0.16, "out"], [bate + 0.15, 0.1, "in"]]);
  return S(cam, <><Rua c={c} h={6} m={56} /><Gil c={c} at={at2} cam={cam.p} q={1024} seed={5} vida={0.3} cab={{ tufos: [0.05 + 0.3 * treme, 0.05], vib: 0.02 * treme }} />{lapela(a, mu)}
    <RelogioGil t={tt} p={add3(m, [0.02, 0.06, 0.05])} r={[-0.12, 0.34, 0]} s={0.062} h={7} m={0} corrente={[2.6, -5.5, -2]} elos={11} />
    {q > 0 ? <Folhinha p={[fl[0] + 0.05 * Math.sin(q * 11), fl[1] - 1.0 * q * q - 0.2 * q, fl[2] + 0.06 + 0.05 * q]} t={q} s={0.05} c="#ff5a7a" /> : null}
    <group position={[PX + 1.35, 0, PZ - 0.55]} rotation={[0, 0, -gir]}><EscadaL a={[0, 0, 0]} b={[0, 3.4, 0]} /></group></>, { faixa: 1.4, boke: 1.3, ao: 0.25, luz: dia([PX, 1.2, PZ], 2.4, { far: 90 }), tremor: tremor(tt, [[bate, 0.02]]) }); };

// ---------------- 8.8 ----------------
export const EA: V3 = [-0.35, 0, 2.3], EB: V3 = [-0.35, 5.15, 0.74];
/** Gil na escada: `y` = altura dos pés, `ry` = para onde olha; pés nos degraus e mãos nas travessas, alternando */
const naEsc = (y: number, ry: number, maos = 1): World => { const n = y / 0.3, k = Math.floor(n), f = ease("io", cl((n - k) * 1.25)), pe = (i: 0 | 1): V3 => { const h = ((k + i) % 2 === 0 ? k : k - 1 + 2 * f) * 0.3 + 0.075, q = naEscada(EA, EB, h, i ? 0.11 : -0.11); return [q[0], q[1], q[2] + 0.05]; }, mao = (i: 0 | 1): V3 => { const h = ((k + i) % 2 === 1 ? k : k - 1 + 2 * f) * 0.3 + 1.2, q = naEscada(EA, EB, h, i ? 0.25 : -0.25); return [q[0], q[1], q[2] + 0.07]; };
  const q = naEscada(EA, EB, y, 0), vira = Math.cos(ry) < 0; return { pos: [q[0], y + 0.05, q[2] + 0.3], ry, wf0: [pe(vira ? 1 : 0), 1], wf1: [pe(vira ? 0 : 1), 1], w0: [mao(vira ? 1 : 0), maos], w1: [mao(vira ? 0 : 1), maos] }; };
const topo = 4.35;
/** sobe com a câmera junto; no alto encosta a orelha na parede e bate como médico: toc, toc, toc */
const p88a = (c: Ctx): Saida => { const { tt } = c, chega = 0.86, tocs = [1.16, 1.42, 1.68], bat = (u: number) => Math.max(...tocs.map((x) => win(u, x - 0.1, x - 0.03, 0.06)));
  const y = (u: number) => kf(u, [[0, 2.35], [chega, topo, "lin"]]);
  const at: AT = (u) => { const v = ease("io", cl((u - chega) / 0.2)), ry = mix(PI + 0.8, 2 * PI - 1.15, v), w = naEsc(y(u), ry, 1 - v), e = bat(u); return { w: { ...w, pos: add3(w.pos, [0.02 * v, 0, -0.16 * v]), wf0: v > 0.02 ? [[-0.5, topo + 0.07, w.pos[2] - 0.24], 1] : w.wf0, wf1: v > 0.02 ? [[-0.24, topo + 0.07, w.pos[2] - 0.2], 1] : w.wf1, w0: v > 0.4 ? [[-0.72, 5.42, 0.66], v] : w.w0, w1: v > 0.4 ? [[0.16, 6.02, 0.78 + 0.16 * (1 - e)], v] : w.w1 }, p: seq(u, [
    [0, [F.determinado, { np: -0.3, gy: 0.6, h0: "punho", h1: "punho" }]],
    [chega + 0.02, [F.desconfia, { np: 0, nr: 0.16, ny: 0, h1: "punho", h0: "aberta", gx: 0.2, gy: 0 }], 0.16],
    [tocs[0], [F.shh, { gx: -0.6, gy: 0.3, o0: 0.6, o1: 0.95 }], 0.1], [tocs[1], [{ gx: 0.5, gy: 0.2, b1: 0.9 }], 0.1], [tocs[2], [F.sagaz, { gx: -0.5, gy: -0.1 }], 0.1],
  ]) }; };
  const cy = kf(tt, [[0, 3.0], [chega + 0.1, 5.05, "io"]]), cam: Cam = { p: [-1.5, cy, 5.6 - 0.35 * sm(chega, 1.9, tt)], l: [-0.28, cy + 0.55, 0.6], fov: 36 }, a = at(tt);
  return S(cam, <><Rua c={c} h={6} m={56} /><EscadaL a={EA} b={EB} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [0.1, 0.1] }} />{lapela(a, 1)}
    {tocs.map((x, i) => <React.Fragment key={i}><Onda p={[0.16, 6.05, 0.56]} t={tt - x} r={0.34} c="#ffffff" /></React.Fragment>)}
    <Pombo t={c.t} seed={1} s={0.9} p={kf3(tt, [[0.6, [2.6, 7.4, 2.4]], [1.05, [0.5, 6.27, 0.8], "out"]])} ry={-0.8} voa={tt < 1.05 ? 1 : 0} cab={[-0.4, 0.5 * sm(1.2, 1.35, tt), 0.3]} /></>, { faixa: 3, boke: 0.8, ao: 0.3, luz: dia([0, 5.6, 0.8], 3.6, { far: 60 }), tremor: tremor(tt, tocs.map((x) => [x, 0.008])) }); };
/** pose da orelha na parede, usada em 8.8b (17.6 rima com ela: orelha no relógio) */
const orelha = (u: number, o: any = {}): ReturnType<AT> => ({ w: { ...naEsc(topo, 2 * PI - 1.15, 0), pos: [-0.33, topo + 0.05, 0.98], wf0: [[-0.5, topo + 0.07, 1.04], 1], wf1: [[-0.24, topo + 0.07, 1.08], 1], w0: [[-0.78, 5.42, 0.66], 1] }, p: P0(F.neutro, { nr: 0.16, h0: "aberta", ...o }) });
/** o médico fica sério: tac… tac… tac-tac. O pombo encosta a cabeça também */
const p88b = (c: Ctx): Saida => { const { tt } = c, tacs = [0.25, 0.6, 0.98, 1.12], grave = 1.12, cam: Cam = { p: [-1.05, 5.98, 2.75 - 0.12 * tt], l: [-0.16, 5.98, 0.6], fov: 32 };
  const at: AT = (u) => { const o = orelha(u); return { w: o.w, p: seq(u, [
    [0, [F.shh, { nr: 0.16, gx: 0.2, gy: 0.3, h0: "aberta", h1: "aberta", m1: [0.12, 0.56, 0.36], e1: 0.3 }]],
    [tacs[0], [{ gx: 0.75, gy: 0.35, b1: 0.8 }], 0.08], [tacs[1], [F.desconfia, { nr: 0.2, gx: -0.4, gy: -0.3 }], 0.12],
    [grave, [F.triste, { nr: 0.08, np: 0.06, gx: 0.1, gy: -0.1, o0: 0.8, o1: 0.8, mc: -0.5, b0: -0.2, b1: -0.2, m1: M.baixo, h1: "solta" }], 0.16],
  ]) }; };
  const enc = kf(tt, [[0, 0.25], [0.2, 0.9, "back"], [grave, 0.9], [grave + 0.12, 0.2]]);
  return S(cam, <><Rua c={c} h={6} m={56} semAlas /><EscadaL a={EA} b={EB} /><Gil c={c} at={at} cam={cam.p} q={1536} seed={5} cab={{ tufos: [0.1, 0.1] }} />{lapela(at(tt), 1)}
    <Pombo t={c.t} seed={1} s={0.8} p={[0.42, 6.27, 0.8]} ry={-0.5} cab={[-0.5 * enc, 0.9 * enc, 0.7 * enc]} palp={0.35 + 0.4 * sm(grave, grave + 0.1, tt)} />
    {tacs.map((x, i) => <React.Fragment key={i}><Onda p={[FURO[0], FURO[1], FURO[2] + 0.02]} t={tt - x} r={0.3} /><Onda p={[FURO[0], FURO[1], FURO[2] + 0.02]} t={tt - x - 0.06} r={0.18} /></React.Fragment>)}</>, { faixa: 1.2, boke: 1, ao: 0.2, luz: dia([-0.2, 5.8, 0.8], 2, { far: 60 }) }); };

// ---------------- 8.9 ----------------
/** o furinho: o mindinho não cabe; o lápis entra até a ponta */
const p89a = (c: Ctx): Saida => { const { tt } = c, bate = 0.1, sai = 0.24, entra = 0.4, amassa = win(tt, bate, sai, 0.03), cam: Cam = { p: [0.06, 5.9, 0.87], l: [0.006, 5.862, FURO[2]], fov: 30 };
  const zD = kf(tt, [[0, 0.16], [bate, 0.012, "in"], [sai, 0.012], [sai + 0.12, 0.2, "in"]]), zL = kf(tt, [[sai + 0.02, 0.18], [entra, -0.012, "in"]]);
  return S(cam, <><Rua c={c} h={6} m={56} semAlas praca={{ lod: 2, pedra: false }} />
    {tt < sai + 0.13 ? <MaoGigante pose={MAO.mindinho} s={0.12} tipo="paleto" manga="#3f8f57" punho="#f7f5ff" ancora={{ dedo: 2, em: [FURO[0] - 0.003 - 0.35 * Math.max(0, zD - 0.02), FURO[1] - 0.25 * Math.max(0, zD - 0.02), FURO[2] + zD * (1 - 0.25 * amassa)] }} q={qMao([0.42, 0.3, -1], [-0.1, 1, 0.3])} /> : null}
    {tt > sai ? <group position={[FURO[0] + 0.55 * Math.max(0, zL), FURO[1] - 0.45 * Math.max(0, zL), FURO[2] + zL]} quaternion={qMao([-0.42, 0.4, -1], [0, 1, 0.3])}><TM geo={GEO.cone} c="#2c2540" p={[0, -0.006, 0]} s={[0.005, 0.012, 0.005]} noOl /><TM geo={GEO.cone} c="#f1cd96" p={[0, -0.024, 0]} s={[0.022, 0.04, 0.022]} ol={0.2} /><TM geo={GEO.cyl} c="#ffc42e" p={[0, -0.144, 0]} s={[0.022, 0.2, 0.022]} ol={0.2} /></group> : null}
    <Onda p={[FURO[0], FURO[1], FURO[2] + 0.004]} t={tt - entra} r={0.045} /></>, { faixa: 0.12, boke: 1.6, ao: 0.02, luz: dia(FURO, 0.25, { far: 60 }), near: 0.002, tremor: tremor(tt, [[bate, 0.003], [entra, 0.002]]) } as any); };
/** «O problema está dentro.» ele diz para o ar, vira e dá com um olho do tamanho da porta */
const p89b = (c: Ctx): Saida => { const { tt } = c, percebe = 0.5, vira = 0.58, pulo = 0.68, cam: Cam = { p: [-2.15, 5.98, 1.62], l: [0.4, 5.98, 1.56], fov: 36 };
  const at: AT = (u) => { const o = orelha(u), rec = sm(pulo, pulo + 0.1, u); return { w: { ...o.w, pos: [-0.33 - 0.12 * rec, topo + 0.05, 1.05], ry: -1.3, w0: [[-0.62, 5.36, 0.68], 1] }, p: seq(u, [
    [0, [F.triste, { np: 0.02, nr: 0.05, ny: 0.05, gx: -0.1, gy: 0, mc: -0.3, b0: 0.1, b1: -0.25, h0: "aberta", m1: [0.42, -0.1, 0.6], h1: "aponta" }]],
    [percebe, [{ gx: 0.95, gy: 0.05 }], 0.05],
    [vira, [F.desconfia, { ny: 0.85, gx: 0.95, gy: 0.1, m1: M.peito, h1: "aberta" }], 0.1],
    [pulo, [F.susto, { ny: 0.62, np: -0.16, gx: 0.95, sh: 0.8, nr: -0.1, m1: [0.45, 0.2, 0.4], h1: "aberta" }], 0.08, "out"],
  ]) }; };
  const tf = kf(tt, [[vira, 0.1], [pulo, 0.1], [pulo + 0.08, 1.2, "out"], [pulo + 0.16, 1]]), f = P0(F.fofo, { gx: kf(tt, [[0, -0.2], [0.2, -0.75], [pulo, -0.75], [pulo + 0.1, -0.6]]), gy: 0, b0: 0.6, o0: 1.05 + 0.2 * sm(pulo, pulo + 0.06, tt) });
  const C: V3 = [8.6, 5.9, 6.45], dir = nrm3([-0.8, 0.02, -0.6]);
  return S(cam, <><Rua c={c} h={6} m={56} /><EscadaL a={EA} b={EB} /><OlhoGigante f={f} t={c.t + 0.9} p={add3(C, dir, 6.1)} r={[0, Math.atan2(dir[0], dir[2]), 0]} s={12.2} ciliosL={0.7}><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0, -0.5]} s={0.997} /></OlhoGigante>
    <Gil c={c} at={at} cam={cam.p} q={1536} seed={5} diz={[281.91, 283.22]} cab={{ tufos: [tf, tf], abre: 0.6 * sm(pulo, pulo + 0.08, tt), children: <TM geo={GEO.torF} c="#ff8f86" mk="skin" p={[-0.36, 0.02, 0.33]} r={[0, -0.85, 0]} s={[0.15, 0.15, 0.03]} noOl /> }} />{lapela(at(tt), 1)}</>, { faixa: 6, boke: 0.8, ao: 0.3, luz: dia([0, 5.8, 1], 3.5, { far: 60, dir: [-0.8, 0.7, 0.75] }), tremor: tremor(tt, [[pulo, 0.04]]) }); };

// ---------------- 8.10 e 8.11 ----------------
const PY = 5.35, PZP = 0.95, PK = 0.86, Z2 = 2.72 * PK, UM = -2.6 * PK;
const Pano = ({ c, cai = 1, vento = 0, onda }: { c: Ctx; cai?: number; vento?: number; onda?: number }) => <group position={[0, PY, PZP]} scale={PK}><Pano100 p={[0, 0, 0]} t={c.t} cai={cai} vento={vento} onda={onda} /></group>;
/** língua de sogra: tubo listrado que desenrola `u` 0..1 a partir da origem, para +x, com a ponta enrolada */
const Lingua: React.FC<{ p: V3; r?: V3; u: number; L?: number }> = ({ p, r, u, L = 1.1 }) => { const l = 0.08 + L * u, n = 9; return <group position={p} rotation={r}>{espalha(n, (i) => ((i + 1) / n) * L <= l + 0.02 ? <TM key={i} geo={GEO.cyl} c={i % 2 ? "#ffd23c" : "#ff4f7a"} r={[0, 0, PI / 2]} p={[((i + 0.5) / n) * L, 0, 0]} s={[0.12, L / n, 0.12]} ol={0.5} /> : null)}<TM geo={GEO.tor} c="#ff4f7a" p={[l, 0.07 * (1.6 - u), 0]} s={[0.2 * (1.4 - 0.8 * u), 0.2 * (1.4 - 0.8 * u), 0.6]} ol={0.5} /></group>; };
const Chapeuzinho: React.FC<{ p: V3; s: number }> = ({ p, s }) => <group position={p} rotation={[0, 0, -0.2]} scale={s}><TM geo={GEO.cone} c="#5b46d8" p={[0, 0.5, 0]} s={[0.7, 1, 0.7]} /><TM geo={GEO.sphM} c="#ffd23c" p={[0, 1.02, 0]} s={0.26} /></group>;
/** o pano de festa desenrola e a cabeça dele entra num dos zeros; no outro, um olho */
const p810 = (c: Ctx): Saida => { const { tt } = c, abre = 0.42, cabeca = 0.56, conforma = 0.9, corneta = 1.16, olhaRel = 1.52, olho = 2.0, cam: Cam = { p: [0.1, 5.75, 8.5 - 0.22 * tt], l: [0.1, 5.7, 0], fov: 35 };
  const at: AT = (u) => ({ w: { ...W(-0.03, 0.72, 0.1, undefined, kf(u, [[cabeca - 0.12, 2.6], [cabeca + 0.06, 3.72, "back"]])), w0: [[-0.36, 4.62, 1.0], sm(cabeca, cabeca + 0.1, u)], w1: [[0.36, 4.62, 1.0], sm(cabeca, cabeca + 0.1, u)] }, p: seq(u, [
    [0, [F.tonto, { np: 0.1 }]], [cabeca + 0.02, [F.susto, { np: -0.1, gx: -0.3 }], 0.08],
    [conforma, [F.tedio, { np: 0.12, nr: 0.08, gx: 0, gy: -0.2, sh: -0.3 }], 0.18],
    [corneta + 0.14, [F.susto, { ny: 0.3, gx: -0.9, gy: 0.5, nr: 0.16 }], 0.07, "out"],
    [olhaRel, [F.triste, { np: -0.34, ny: 0.05, gx: 0.1, gy: 0.95, nr: 0 }], 0.16],
    [olho + 0.12, [F.desconfia, { np: 0, ny: 0.3, gx: 0.95, gy: 0 }], 0.12],
  ]) });
  const cor = kf(tt, [[corneta, 0], [corneta + 0.13, 1, "out"], [corneta + 0.32, 1], [corneta + 0.46, 0, "in"]]), PB: V3 = [-1.15, 6.96, 0.96], ox = kf(tt, [[olho, 3.6], [olho + 0.26, Z2, "out"]]);
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} cai={kf(tt, [[0.02, 0], [abre, 1.05, "in"], [abre + 0.09, 0.97], [abre + 0.18, 1]])} onda={0.03 + 0.09 * Math.max(0, 1 - tt / 0.9)} />
    <Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [kf(tt, [[cabeca, 0.1], [cabeca + 0.08, 0.9], [conforma, 0.1], [corneta + 0.12, 0.1], [corneta + 0.2, 1], [olhaRel, 0]]), 0.1] }} />
    <Pombo t={c.t} seed={1} s={1.2} p={kf3(tt, [[abre + 0.1, [-4, 8.6, 1.4]], [abre + 0.5, PB, "out"]])} ry={0.9} voa={tt < abre + 0.5 ? 1 : 0} incha={0.6 * win(tt, corneta - 0.14, corneta + 0.3, 0.06)} palp={0.2} cab={[0, 0.1, 0]} />{tt > abre + 0.5 ? <><Chapeuzinho p={[PB[0] + 0.12, PB[1] + 0.47, PB[2] + 0.06]} s={0.22} /><Lingua p={[PB[0] + 0.27, PB[1] + 0.3, PB[2] + 0.18]} r={[0.05, 0, -0.98]} u={cor} L={1.15} /></> : null}
    {tt > olho - 0.05 ? <OlhoGigante f={P0(F.fofo, { gx: -0.7 + 0.5 * sm(olho + 0.2, olho + 0.36, tt), gy: 0.05 })} t={c.t} p={[ox, 5.36, 0.62]} s={6.4} janela={0.42} ciliosL={0.5} /> : null}</>, { ...amplo, faixa: 8, boke: 0.8, ao: 0.35, luz: dia([0, 5.6, 0.6], 7, { far: 90 }), tremor: tremor(tt, [[abre, 0.03]]) }); };

const FuroG = () => <><mesh position={[FURO[0], FURO[1] + 0.02, FURO[2] + 0.012]}><circleGeometry args={[0.03, 32]} /><meshBasicMaterial color="#1a1530" /></mesh><mesh position={[FURO[0], FURO[1] + 0.02, FURO[2] + 0.011]}><ringGeometry args={[0.03, 0.042, 32]} /><meshBasicMaterial color="#c98a2a" /></mesh></>;
/** «…você pode ter 2 centímetros?»: a pinça mostra o vãozinho, passa em frente ao furinho: cabe. O olho segue */
const p811a = (c: Ctx): Saida => { const { tt } = c, mede = 0.14, passa = 0.84, cabe = 1.02, volta = 1.34, cam: Cam = { p: [1.2, 5.75, 5.9 - 0.2 * tt], l: [1.12, 5.42, 0.9], fov: 31 };
  const at: AT = (u) => ({ w: W(-0.08, 0.72, 0.28, undefined, 3.62), p: seq(u, [
    [0, [F.nervoso, { ny: 0.32, gx: 0.9, gy: 0.1, ...both(M.baixo) }]],
    [mede, [F.fofo, { ny: 0.28, gx: 0.6, gy: -0.2, np: 0.08, nr: 0.1, blush: 0.5, sh: 0.3 }], 0.16],
    [0.55, [{ gx: 0.95, gy: 0.05, ny: 0.4 }], 0.1],
    [passa, [F.esperanca, { np: -0.3, ny: 0.1, gx: 0.1, gy: 0.95, sh: 0 }], 0.16],
    [cabe + 0.04, [F.alegre, { np: -0.24, ny: 0.2, gx: 0.3, gy: 0.8 }], 0.12],
    [volta, [F.fofo, { ny: 0.36, np: 0.04, gx: 0.95, gy: 0.05, nr: 0.12 }], 0.14],
  ]) });
  const po = mixMao(MAO.pinca, MAO.aberta, 0.17 + 0.03 * Math.sin(tt * 14) * win(tt, 0, passa - 0.1)), alvo = kf3(tt, [[0, [0.5, 4.7, 1.2]], [mede + 0.02, [0.47, 5.16, 1.45], "back"], [passa - 0.04, [0.47, 5.18, 1.45]], [cabe, [0.09, 5.84, 1.02], "io"], [volta - 0.08, [0.09, 5.84, 1.02]], [volta + 0.1, [0.45, 5.2, 1.4], "io"]]);
  const olhar = kf3(tt, [[0, [-0.5, 0, 0]], [mede + 0.1, [-0.8, -0.2, 0]], [passa, [-0.8, -0.2, 0]], [cabe, [-0.95, 0.55, 0]], [volta, [-0.95, 0.5, 0]], [volta + 0.12, [-0.4, 0, 0]]]), pisca = 1 - 0.9 * win(tt, 0.5, 0.56, 0.05) - 0.9 * win(tt, 1.22, 1.27, 0.05);
  return S(cam, <><Rua c={c} h={6} m={56} /><FuroG /><Pano c={c} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} diz={[285.8, 288.39]} cab={{ tufos: [0.2, 0.2] }} />
    <MaoGigante pose={po} s={0.17} lado={1} tipo="paleto" manga="#3f8f57" punho="#f7f5ff" ancora={{ dedo: 0, em: alvo }} q={qMao([-0.14, 0.72, 0.62], [1, 0.12, 0.05])} />
    <OlhoGigante f={P0(F.fofo, { gx: olhar[0], gy: olhar[1], o0: 1.2 * pisca, b0: 0.5 })} t={c.t} p={[Z2, 5.36, 0.62]} s={6.4} janela={0.42} ciliosL={0.5} /></>, { faixa: 2.4, boke: 0.9, ao: 0.25, luz: dia([1, 5.4, 0.9], 3.4, { far: 60 }) }); };
/** ele aponta para si mesmo com um dedo de poste, tenta a pinça e fica vesgo; depois, honrado */
const p811b = (c: Ctx): Saida => { const { tt } = c, eu = 0.16, tenta = 0.52, honra = 0.98, pousa = 0.86, cam: Cam = { p: [-1.5, 4.5, 13.5 - 0.3 * tt], l: [1.75, 10.6, -3], fov: 45 };
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} /><Gil c={c} at={() => ({ w: W(-0.05, 0.72, 0.3, undefined, 3.7), p: P0(F.esperanca, { np: -0.5, ny: 0.3, gx: 0.6, gy: 0.9 }) })} cam={cam.p} seed={5} />
    <G30 c={c} cam={cam.p} seed={1} at={(u) => ({ w: W(2.8, -7, -0.12, K30, -9.4), p: seq(u, [
      [0, [F.espanto, { np: 0.14, gx: -0.3, gy: -0.7, ...both(M.baixo) }]],
      [eu, [F.susto, { np: 0.1, gx: -0.35, gy: -0.6, shk: 0, m1: [-0.24, 0.02, 0.62], h1: "aponta", sh: 0.3 }], 0.16],
      [tenta, [F.vesgo, { np: 0.12, m1: [-0.3, 0.36, 0.72], h1: "pinca", gx: 0.05, gy: -0.3, sh: 0.2, nr: 0.08 }], 0.17],
      [honra, [F.fofo, { np: 0.1, gx: -0.35, gy: -0.6, tears: 0.7, blush: 0.6, m1: M.peito, h1: "aberta", cp: -0.12, nr: -0.06 }], 0.18],
    ]) })} cabeca={<Poleiro t={c.t} n={2} />} />
    {tt > pousa - 0.4 ? <Pombo t={c.t} seed={3} s={2.4} p={mix3([15, 23, 2], [6.7, 18.4, -5.6], ease("out", cl((tt - pousa + 0.4) / 0.4)))} ry={-0.7} voa={tt < pousa ? 1 : 0} /> : null}</>, { ...amplo, luz: solG([1.5, 9, 0], { r: 17 }) }); };

// ---------------- 8.12 ----------------
/** o sim solene: a cabeça desce como guindaste e o vento da descida já chega */
const p812a = (c: Ctx): Saida => { const { tt } = c, sobe = 0.12, desce = 0.4, cam: Cam = { p: [-2.6, 1.2, 17.4], l: [0.5, kf(tt, [[0, 11.4], [sobe + 0.2, 11.9, "io"], [desce + 0.3, 10.4, "io"], [1.1, 11]]), -4], fov: 46 }, np = (u: number) => kf(u, [[0, 0.05], [sobe + 0.2, -0.28, "io"], [desce, -0.28], [desce + 0.3, 0.62, "io"], [desce + 0.42, 0.55], [1.12, 0.05, "io"]]);
  const vt = sm(desce + 0.1, desce + 0.34, tt), bravo = sm(desce + 0.12, desce + 0.24, tt);
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} vento={0.75 * vt} onda={0.03 + 0.1 * vt} /><Gil c={c} at={(u) => ({ w: W(-0.05, 0.72, 0.3, undefined, 3.7), p: seq(u, [[0, [F.esperanca, { np: -0.5, ny: 0.3, gx: 0.6, gy: 0.9 }]], [desce + 0.16, [F.susto, { np: -0.3 }], 0.08]]) })} cam={cam.p} seed={5} cab={{ vento: vt }} />
    <G30 c={c} cam={cam.p} seed={1} at={(u) => ({ w: W(3.0, -7, -0.12, K30, -6), p: { ...seq(u, [[0, [F.determinado, { o0: 0.9, o1: 0.9, la: 0.2, mc: 0.35, gy: -0.5, m1: M.peito, h1: "aberta", m0: M.baixo, cp: -0.12 }]], [desce - 0.04, [F.fofo, { o0: 0, o1: 0, fe: 1, tears: 0 }], 0.14]]), np: np(u) } })} cabeca={<Poleiro t={c.t} n={3} cab={[0, -0.7 * bravo, 0]} bravo={bravo} />} />
    {tt > desce + 0.1 ? espalha(6, (i) => { const q = tt - desce - 0.1 - i * 0.03; return q > 0 ? <Folhinha key={i} p={[-1 - i * 0.7 - 9 * q, 7.4 - i * 0.7 + 1.2 * Math.sin(i * 2 + q * 6), 4 + i * 1.3]} t={q + i} s={0.34} c={i % 2 ? "#7ccf5e" : "#ffd23c"} /> : null; }) : null}</>, { ...amplo, luz: solG([1.5, 9, 0], { r: 18 }), dom: <Riscos t={c.t} tipo="lado" dir={-1} op={0.7 * win(tt, desce + 0.16, 1.2, 0.08)} n={26} />, tremor: tremor(tt, [[desce + 0.3, 0.06]]) }); };
/** o vento leva tudo: Gil abraçado ao «1» como bandeira; os três pombos vão embora ofendidos; «ops» */
const p812b = (c: Ctx): Saida => { const { tt } = c, forte = 1 - sm(0.95, 1.25, tt), sobe = ease("io", cl((tt - 0.95) / 0.75)), cai = kf(tt, [[1.02, 0], [1.3, 1, "in"]]), cam: Cam = { p: mix3([-2.2, 5.0, 8.6], [-1.6, 9.2, 14.5], sobe), l: mix3([-1.9, 5.6, 0], [1.2, 14.2, -4], sobe), fov: mix(38, 46, sobe) };
  const at: AT = (u) => { const f = 1 - sm(0.95, 1.25, u), g = kf(u, [[1.02, 0], [1.3, 1, "in"]]); return { w: { ...W(UM - 0.96 * (1 - g) - 0.02, 1.2, 0, undefined, 4.78 - 0.55 * g), w0: [[UM + 0.05, 5.62, 1.08], 1], w1: [[UM + 0.05, 5.2, 1.08], 1] }, p: seq(u, [
    [0, [F.susto, { fz: PI / 2 + 0.1 * Math.sin(u * 24), f0: [0.12 + 0.2 * Math.sin(u * 31), 0, 0.2 * Math.sin(u * 27)], f1: [0.12 - 0.2 * Math.sin(u * 31), 0, -0.2 * Math.sin(u * 27)], nr: 0.1 * Math.sin(u * 40), h0: "aberta", h1: "aberta", mo: 0.8 }]],
    [0.4, [F.dor, {}], 0.1],
    [1.05, [F.tonto, { fz: 0, f0: [0.04, 0, 0], f1: [0.04, 0, 0], nr: 0.1 }], 0.24, "in"],
  ], { sh: 0.4 * f }) }; };
  const voa = (i: number): React.ReactNode => { const s = tt - 0.35 - i * 0.22, u = cl(s / 1.5), o: V3[] = [[3.2, 24, -6], [0.6, 21.2, -5.6], [6.8, 21, -5.6]], d: V3[] = [[-9, 10, 9], [-10, 5, 8], [-5, 12, 9]]; return <Pombo key={i} t={c.t + i * 0.4} seed={i + 1} s={3} p={add3(o[i], d[i], ease("in", u) * 0.9 + 0.1 * u)} ry={mix(0.4, -1.1, sm(0, 0.3, s))} rx={-0.12} voa={s > 0 ? 1 : 0} incha={0.9} bico={0.6 * Math.abs(Math.sin(tt * 13 + i))} palp={0.05} cab={[0.5 * win(s, 0.5, 0.9, 0.08), -0.4, 0]} galho={i === 1} />; };
  const pu = cl((tt - 1.35) / 0.7);
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} vento={forte} onda={0.04 + 0.14 * forte} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} vida={0} cab={{ vento: forte, tufos: [0.6 * forte, 0.7 * forte] }} />
    <G30 c={c} cam={cam.p} seed={1} at={(u) => ({ w: W(3.2, -7, -0.16, K30, -4.6), p: seq(u, [
      [0, [F.sorriso, { np: 0.1, gx: -0.4, gy: -0.6, m1: M.peito, h1: "aberta" }]],
      [1.1, [F.susto, { np: -0.12, gx: -0.4, gy: 0.7, shk: 0, mo: 0.2, m0: M.boca, h0: "aberta" }], 0.14],
      [1.6, [F.vergonha, { np: 0.12, gx: -0.7, gy: -0.6, sh: 0.8, nr: 0.12, ...both([0.4, -0.1, 0.45], "aberta") }], 0.18],
    ]) })} />{voa(0)}{voa(1)}{voa(2)}
    {tt < 0.9 ? <Flor p={add3([UM - 0.9, 5.7, 1.4], [-4.5, 1.6, 1.2], tt)} s={0.16} murcha={0.6} giro={tt * 14} /> : null}
    {tt < 0.9 ? espalha(9, (i) => <Folhinha key={i} p={[2.2 - ((tt * 7 + i * 0.9) % 6.5), 4.4 + ((i * 0.77) % 2.6) + 0.2 * Math.sin(tt * 9 + i), 1.6 + (i % 4) * 0.8]} t={tt * 2 + i} s={0.18} c={["#7ccf5e", "#ffd23c", "#ff8a5c"][i % 3]} />) : null}
    {tt > 1.35 ? <Pena p={add3(add3(cam.p, nrm3([cam.l[0] - cam.p[0], cam.l[1] - cam.p[1], cam.l[2] - cam.p[2]]), 2.6), [-0.35 + 0.22 * Math.sin(pu * 7), 0.95 - 1.15 * pu, 0])} r={[0.3, 0.4, 1.1 + 0.6 * Math.sin(pu * 7)]} s={0.34} /> : null}
    {tt < 0.28 ? <Impacto k="verde" at={cam.l} cam={cam.p} fov={cam.fov} t={tt} d={9} op={1 - sm(0.16, 0.28, tt)} /> : null}</>, { ...amplo, luz: solG([0, 8, 0], { r: 17 }), dom: <Riscos t={c.t} tipo="lado" dir={-1} op={0.85 * forte} n={40} />, tremor: [0.02 * forte * Math.sin(tt * 60), 0.02 * forte * Math.sin(tt * 47), 0] }); };

export const CENA8B: Plano[] = [
  { id: "8.5", t0: 271.68, f: p85 }, { id: "8.6", t0: 274.21, f: p86 }, { id: "8.7a", t0: 275.32, f: p87a }, { id: "8.7b", t0: 276.45, f: p87b }, { id: "8.7c", t0: 277.35, f: p87c },
  { id: "8.8a", t0: 278.3, f: p88a }, { id: "8.8b", t0: 280.27, f: p88b }, { id: "8.9a", t0: 281.91, f: p89a }, { id: "8.9b", t0: 282.49, f: p89b }, { id: "8.10", t0: 283.4, f: p810 },
  { id: "8.11a", t0: 285.8, f: p811a }, { id: "8.11b", t0: 287.41, f: p811b }, { id: "8.12a", t0: 288.78, f: p812a }, { id: "8.12b", t0: 289.91, f: p812b },
];
void [B, Estalo, Poeira, Cx, Reflexo, pegada, FURO_R];
