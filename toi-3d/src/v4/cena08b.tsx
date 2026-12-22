// Cena 8 «Doze anos», segunda metade: 8.5 a 8.12.
import React from "react";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, ring, rnd, sm, win } from "./num";
import * as THREE from "three";
import { F, M, World, anda, naCabeca, seq, solve } from "./cena-util";
import { GEO, INK, Seg, TM, desenho, toonM } from "./malha";
import { HEROI } from "./elenco";
import { Estalo, Folhinha, Impacto, Riscos, tremor } from "./efeitos";
import { MAO, MangaSolta, MaoGigante, mixMao, pulsoEm, qMao } from "./mao-gigante";
import { EscadaL, Flor, GIL8, OlhoGigante, Pano100, Pena, Pombo, RelogioGil, espalha, naEscada, naMao, noPeito, tique } from "./coisas-l1";
import { FURO, FURO_R, PEDRA_Y, REL, pontaMin } from "./lugar-escola";
import { AT, Gil, P0, S, V, W, both, dia } from "./l1-util";
import { Arvore, Casa } from "./mundo";
import { G30, K30, PX, PZ, RY, Rua, amplo, solG } from "./cena08";

/** risquinhos em volta de um relógio, no compasso do tique (`u` 0..1 = força) */
export const Tiques: React.FC<{ p: V3; r: number; u: number; n?: number; c?: string; ry?: number }> = ({ p, r, u, n = 7, c = INK, ry = 0 }) => (u <= 0.03 ? null : <group position={p} rotation={[0, ry, 0]}>{espalha(n, (i) => { const a = (i / n) * PI * 2 + 0.3, r0 = r * (1.2 + 0.14 * (1 - u)), r1 = r0 + r * 0.36 * u; return <Seg key={i} a={[Math.cos(a) * r0, Math.sin(a) * r0, 0]} b={[Math.cos(a) * r1, Math.sin(a) * r1, 0]} r={r * 0.045} c={c} noOl />; })}</group>);
/** anel de som que abre e some */
export const Onda: React.FC<{ p: V3; t: number; r: number; c?: string; ry?: number }> = ({ p, t, r, c = INK, ry = 0 }) => { if (t < 0 || t > 0.34) return null; const u = t / 0.34, R = r * (0.12 + 0.88 * ease("out", u)), w = r * 0.09 * (1 - u) + 0.0004; return <mesh position={p} rotation={[0, ry, 0]} renderOrder={4}><ringGeometry args={[Math.max(0.0005, R - w), R, 56]} /><meshBasicMaterial color={c} transparent opacity={1 - u * u} depthWrite={false} /></mesh>; };
/** a flor de 8.7 em diante, na lapela esquerda dele */
export const lapela = (a: ReturnType<AT>, murcha: number) => { const b = noPeito(solve(GIL8, a.p, a.w), [-0.2, -0.3, 0.36]); return <Flor p={b.p} q={b.q} s={0.12} murcha={murcha} />; };
const POUSOS: V3[] = [[0.15, 0.785, 0], [-0.268, 0.432, 0.087], [0.286, 0.415, 0.104]];
/** pombos no topete do gigante (espaço da cabeça). `n` já pousados; `t` anima */
export const Poleiro: React.FC<{ t: number; n: number; cab?: V3; bravo?: number }> = ({ t, n, cab = [0, 0, 0], bravo = 0 }) => (<>{POUSOS.slice(0, n).map((p, i) => <Pombo key={i} t={t + i * 0.7} seed={i + 1} s={0.19} p={p} ry={[0.25, -0.5, 0.6][i]} cab={cab} incha={bravo} palp={bravo ? 0.05 : 0.25} />)}</>);
/** lugar `i` do topete no mundo, para um pombo que chega ou sai voando (tamanho 2,32) */
const noTopete = (i: number, a: ReturnType<AT>): V3 => naCabeca(HEROI, solve(HEROI, a.p, a.w), POUSOS[i]);
/** enquadramento «pedra»: Gil na pedra à esquerda, a torre ao fundo (8.5 = 8.6 = 8.7 = 17.14) */
export const camPedra = (): Cam => ({ p: [PX + 1.33, 0.45, PZ + 3.4], l: [PX + 1.33, 1.105, PZ], fov: 39 });
const luzPedra = () => dia([PX, 1, PZ], 4, { far: 90 }), oPedra: Partial<Saida> = { faixa: 3, boke: 0.9, ao: 0.4 };
/** o gigante que nasce atrás do telhado nesse enquadramento; `y` −22 escondido, −8,8 com a cara toda de fora */
const wAtras = (y: number): World => W(10, -10, -0.3, K30, y);
const Atras = ({ c, y, p, pombos = 0, cab }: { c: Ctx; y: (u: number) => number; p: (u: number) => ReturnType<typeof P0>; pombos?: number; cab?: V3 }) => <G30 c={c} at={(u) => ({ w: wAtras(y(u)), p: p(u) })} cam={camPedra().p} seed={1} cabeca={<Poleiro t={c.t} n={pombos} cab={cab} />} />;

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
  const gy = (u: number) => kf(u, [[nasce, -22], [nasce + 0.62, -8.8, "back"]]), gp = (u: number) => seq(u, [[0, [F.fofo, { gx: -0.8, gy: -0.8, np: 0.12, ny: -0.25 }]], [pousa + 0.05, [F.vesgo, { cv: 0.4, gy: 0.9, gx: 0, np: 0.02 }], 0.1], [pousa + 0.24, [F.fofo, { gx: -0.8, gy: -0.8, ny: -0.25, np: 0.12, mo: 0.1 }], 0.12]]);
  return S(cam, <><Rua c={c} h={7} m={0} /><Atras c={c} y={gy} p={gp} pombos={tt < pousa ? 1 : 2} />
    {tt > pousa - 0.4 && tt < pousa ? <Pombo t={c.t} seed={2} s={2.32} p={mix3([24, 30, -14], noTopete(1, { p: gp(pousa), w: wAtras(gy(pousa)) }), ease("out", cl((tt - pousa + 0.4) / 0.4)))} ry={-0.6} voa={1} /> : null}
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
  return S(cam, <><Rua c={c} h={7} m={0} /><Atras c={c} y={(u) => kf(u, [[0, -8.8], [0.7, -8.8], [1.05, -9.7, "io"]])} p={(u) => seq(u, [[0, [F.prosa, { gx: -0.8, gy: -0.7, ny: -0.25, np: 0.08, puff: 0.3 }]], [pedra + 0.1, [F.fofo, { gx: -0.8, gy: -0.8, ny: -0.25, np: 0.1, puff: 0 }], 0.14], [0.68, [F.murcha, { gx: -0.7, gy: -0.7, ny: -0.2, np: 0.2, nr: 0.1 }], 0.18]])} pombos={2} />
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
const p87b = (c: Ctx): Saida => { const { tt } = c, tuc = [0.12, 0.28, 0.44, 0.6], m = 60 - tique(tt, tuc, 1, 0.05), pt = pontaMin(m, 0.9, 0.16), cam: Cam = { p: [0.7, 6.7, 6.9 - 0.15 * tt], l: [0, 7.95, 0.66], fov: 33 };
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
/** sobe com a câmera junto; no alto encosta a orelha na parede e bate como médico, dedo sobre dedo: toc, toc, toc */
const p88a = (c: Ctx): Saida => { const { tt } = c, chega = 0.86, tocs = [1.16, 1.42, 1.68], bat = (u: number) => Math.max(...tocs.map((x) => win(u, x - 0.1, x - 0.03, 0.06)));
  const y = (u: number) => kf(u, [[0, 2.35], [chega, topo, "lin"]]);
  const at: AT = (u) => { const v = ease("io", cl((u - chega) / 0.2)), ry = mix(PI + 0.8, 2 * PI - 1.15, v), w = naEsc(y(u), ry, 1 - v), e = bat(u); return { w: { ...w, pos: mix3(w.pos, [-0.33, topo + 0.05, 0.98], v), wf0: v > 0.02 ? [[-0.5, topo + 0.07, 1.04], 1] : w.wf0, wf1: v > 0.02 ? [[-0.24, topo + 0.07, 1.08], 1] : w.wf1, w0: v > 0.4 ? [[-0.82, 5.5, 0.64], v] : w.w0, w1: v > 0.4 ? [[-0.72, 5.6, 0.8 + 0.17 * (1 - e)], v] : w.w1 }, p: seq(u, [
    [0, [F.determinado, { np: -0.3, gy: 0.6, h0: "punho", h1: "punho" }]],
    [chega + 0.02, [F.desconfia, { np: 0, nr: 0.16, ny: 0.3, h1: "aponta", h0: "aberta", gx: 0.2, gy: 0 }], 0.16],
    [tocs[0], [F.shh, { gx: -0.6, gy: 0.3, o0: 0.6, o1: 0.95 }], 0.1], [tocs[1], [{ gx: 0.5, gy: 0.2, b1: 0.9 }], 0.1], [tocs[2], [F.sagaz, { gx: -0.5, gy: -0.1 }], 0.1],
  ]) }; };
  const cy = kf(tt, [[0, 3.0], [chega + 0.1, 5.05, "io"]]), cam: Cam = { p: [-1.35, cy, 5.4 - 1.2 * ease("io", cl((tt - chega + 0.1) / 0.7))], l: [-0.34, cy + 0.6, 0.6], fov: 36 }, a = at(tt);
  return S(cam, <><Rua c={c} h={6} m={56} /><EscadaL a={EA} b={EB} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [0.1, 0.1] }} />{lapela(a, 1)}
    {tocs.map((x, i) => <React.Fragment key={i}><Onda p={[-0.8, 5.66, 0.56]} t={tt - x} r={0.36} c="#ffffff" /><Onda p={[-0.8, 5.66, 0.565]} t={tt - x - 0.05} r={0.24} /></React.Fragment>)}
    <Pombo t={c.t} seed={1} s={0.9} p={kf3(tt, [[0.6, [2.6, 7.4, 2.4]], [1.05, [0.5, 6.27, 0.8], "out"]])} ry={-0.8} voa={tt < 1.05 ? 1 : 0} cab={[-0.4, 0.5 * sm(1.2, 1.35, tt), 0.3]} /></>, { faixa: 3, boke: 0.8, ao: 0.3, luz: dia([0, 5.6, 0.8], 3.6, { far: 60 }), tremor: tremor(tt, tocs.map((x) => [x, 0.008])) }); };
/** pose da orelha na parede, usada em 8.8b (17.6 rima com ela: orelha no relógio) */
const orelha = (u: number, o: any = {}): ReturnType<AT> => ({ w: { ...naEsc(topo, 2 * PI - 1.15, 0), pos: [-0.33, topo + 0.05, 0.98], wf0: [[-0.5, topo + 0.07, 1.04], 1], wf1: [[-0.24, topo + 0.07, 1.08], 1], w0: [[-0.82, 5.5, 0.64], 1] }, p: P0(F.neutro, { nr: 0.16, h0: "aberta", ...o }) });
/** o médico fica sério: tac… tac… tac-tac. O pombo encosta a cabeça também */
const p88b = (c: Ctx): Saida => { const { tt } = c, tacs = [0.25, 0.6, 0.98, 1.12], grave = 1.12, cam: Cam = { p: [-1.05, 5.98, 2.75 - 0.12 * tt], l: [-0.16, 5.98, 0.6], fov: 32 };
  const at: AT = (u) => { const o = orelha(u), p = seq(u, [
    [0, [F.shh, { nr: 0.16, gx: 0.2, gy: 0.3, h0: "aberta", h1: "aberta" }]],
    [tacs[0], [{ gx: 0.75, gy: 0.35, b1: 0.8 }], 0.08], [tacs[1], [F.desconfia, { nr: 0.2, gx: -0.4, gy: -0.3 }], 0.12],
    [grave, [F.triste, { nr: 0.08, np: 0.06, gx: 0.1, gy: -0.1, o0: 0.8, o1: 0.8, mc: -0.5, b0: -0.2, b1: -0.2, m1: M.baixo, h1: "solta" }], 0.16],
  ]); return { p, w: { ...o.w, w1: [naCabeca(GIL8, solve(GIL8, p, o.w), [0.6, -0.3, -0.02]), 1 - sm(grave, grave + 0.14, u)] } }; };
  const pul = Math.max(...tacs.map((x) => win(tt, x, x + 0.03, 0.08))), enc = kf(tt, [[0, 0.25], [0.2, 0.9, "back"], [grave, 0.9], [grave + 0.12, 0.2]]) + 0.35 * pul;
  return S(cam, <><Rua c={c} h={6} m={56} semAlas /><EscadaL a={EA} b={EB} /><Gil c={c} at={at} cam={cam.p} q={1536} seed={5} cab={{ tufos: [0.1 + 0.6 * pul, 0.1 + 0.6 * pul] }} />{lapela(at(tt), 1)}
    <Pombo t={c.t} seed={1} s={0.8} p={[0.42, 6.27, 0.8]} ry={-0.5} cab={[-0.5 * enc, 0.9 * enc, 0.7 * enc]} palp={0.35 + 0.4 * sm(grave, grave + 0.1, tt)} />
    {tacs.map((x, i) => <React.Fragment key={i}><Onda p={[FURO[0], FURO[1], FURO[2] + 0.02]} t={tt - x} r={1.05} /><Onda p={[FURO[0], FURO[1], FURO[2] + 0.02]} t={tt - x - 0.05} r={0.78} c="#ffffff" /></React.Fragment>)}</>, { faixa: 1.2, boke: 1, ao: 0.2, luz: dia([-0.2, 5.8, 0.8], 2, { far: 60 }), tremor: tremor(tt, tacs.map((x) => [x, 0.006])) }); };

// ---------------- 8.9 ----------------
let paredeFM: THREE.MeshBasicMaterial | undefined;
/** a parede do furinho de perto: pinceladas, dois parafusos de latão, riscos de tentativas e uma reguinha a lápis */
export const paredeT = () => desenho("parede-furinho", 0.56, 0.36, 3600, (g) => { g.fillStyle = "#ffd98a"; g.fillRect(-0.28, -0.18, 0.56, 0.36); g.lineCap = "round";
  for (let i = 0; i < 60; i++) { const x = -0.3 + ((i * 0.137) % 0.6), y = -0.18 + ((i * 0.0613) % 0.36); g.strokeStyle = i % 3 ? "rgba(255,240,190,0.55)" : "rgba(236,178,84,0.4)"; g.lineWidth = 0.004 + 0.003 * (i % 4); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 0.05, y - 0.006 + 0.004 * (i % 3), x + 0.09 + 0.02 * (i % 4), y + 0.002); g.stroke(); }
  for (const [x, a] of [[-0.098, 0.5], [0.098, -0.9]]) { g.save(); g.translate(x, 0); g.fillStyle = "rgba(160,96,30,0.45)"; g.beginPath(); g.arc(0.002, 0.003, 0.0135, 0, 7); g.fill(); g.fillStyle = "#f0b93a"; g.strokeStyle = INK; g.lineWidth = 0.0016; g.beginPath(); g.arc(0, 0, 0.012, 0, 7); g.fill(); g.stroke(); g.rotate(a); g.lineWidth = 0.003; g.beginPath(); g.moveTo(-0.008, 0); g.lineTo(0.008, 0); g.stroke(); g.restore(); }
  g.strokeStyle = "rgba(120,72,30,0.7)"; g.lineWidth = 0.0013; for (const [x, y, u, v] of [[-0.05, -0.034, -0.026, -0.021], [-0.056, -0.02, -0.036, -0.013], [0.03, -0.047, 0.018, -0.031], [0.046, 0.032, 0.03, 0.02]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + u) / 2 + 0.003, (y + v) / 2 - 0.003, u, v); g.stroke(); }
  g.strokeStyle = "rgba(70,66,110,0.85)"; g.lineWidth = 0.0014; g.beginPath(); g.moveTo(-0.03, 0.056); g.lineTo(0.05, 0.056); g.stroke(); for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(-0.03 + i * 0.01, 0.056); g.lineTo(-0.03 + i * 0.01, 0.056 - (i % 2 ? 0.006 : 0.011)); g.stroke(); }
});
const paredeF = () => (paredeFM ??= new THREE.MeshBasicMaterial({ map: paredeT(), toneMapped: false }));
/** o furinho: o mindinho não cabe; o lápis entra até a ponta */
/** chapa de latão do furinho, para a câmera a 4 cm: escovada em roda, sol gravado, quatro parafusos, riscos de quem tentou antes */
const latao = () => desenho("latao17", 0.072, 0.072, 28000, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, T2 = PI * 2, f = g.createConicGradient(-0.5, 0, 0), aro = (r: number, w: number) => { g.strokeStyle = "#96590f"; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, T2); g.stroke(); g.strokeStyle = "rgba(255,243,200,0.75)"; g.lineWidth = w * 0.5; g.beginPath(); g.arc(0, 0, r + w * 0.8, 0, T2); g.stroke(); };
  ([[0, "#dc9a2c"], [0.12, "#ffd878"], [0.25, "#dc9a2c"], [0.4, "#c98521"], [0.55, "#e9b044"], [0.64, "#ffe190"], [0.76, "#dfa033"], [1, "#dc9a2c"]] as [number, string][]).forEach(([u, c]) => f.addColorStop(u, c)); g.fillStyle = f; g.fillRect(-0.036, -0.036, 0.072, 0.072); g.lineCap = "round";
  for (let i = 0; i < 110; i++) { const r = 0.0085 + 0.027 * rnd(i), a = rnd(i * 3) * T2; g.strokeStyle = i % 2 ? "rgba(255,243,200,0.4)" : "rgba(140,80,10,0.24)"; g.lineWidth = 0.00008 + 0.00012 * rnd(i * 7); g.beginPath(); g.arc(0, 0, r, a, a + 0.15 + 0.6 * rnd(i * 5)); g.stroke(); }
  aro(0.0114, 0.0004); aro(0.0224, 0.0002); aro(0.0322, 0.0005);
  for (let i = 0; i < 24; i++) { g.save(); g.rotate((i / 24) * T2); g.fillStyle = "#a96716"; g.beginPath(); g.ellipse(0.0168, 0, i % 2 ? 0.0018 : 0.0036, i % 2 ? 0.0005 : 0.0008, 0, 0, T2); g.fill(); g.restore(); }
  for (let i = 0; i < 4; i++) { g.save(); g.rotate((i / 4) * T2 + 0.5); g.translate(0.0272, 0); g.fillStyle = "#fbd884"; g.strokeStyle = "#7c4a10"; g.lineWidth = 0.0004; g.beginPath(); g.arc(0, 0, 0.0024, 0, T2); g.fill(); g.stroke(); g.rotate(i * 1.3); g.lineWidth = 0.0006; g.beginPath(); g.moveTo(-0.0015, 0); g.lineTo(0.0015, 0); g.stroke(); g.restore(); }
  for (let i = 0; i < 16; i++) { const a = rnd(i * 13) * T2, r = 0.0088 + 0.002 * rnd(i * 17); g.strokeStyle = i % 3 ? "rgba(255,248,220,0.85)" : "rgba(110,60,8,0.6)"; g.lineWidth = 0.00016; g.beginPath(); g.moveTo(r * Math.cos(a), r * Math.sin(a)); g.lineTo((r + 0.0026) * Math.cos(a + 0.12), (r + 0.0026) * Math.sin(a + 0.12)); g.stroke(); } });
export const Latao = () => <mesh material={toonM("#ffffff", "soft", latao())} position={[FURO[0], FURO[1], FURO[2] + 0.0024]} receiveShadow><ringGeometry args={[FURO_R, 0.036, 64]} /></mesh>;
const p89a = (c: Ctx): Saida => { const { tt } = c, bate = 0.1, sai = 0.24, entra = 0.4, amassa = win(tt, bate, sai, 0.03), cam: Cam = { p: [0.06, 5.9, 0.87], l: [0.006, 5.862, FURO[2]], fov: 30, near: 0.01 };
  const zD = kf(tt, [[0, 0.16], [bate, 0.012, "in"], [sai, 0.012], [sai + 0.12, 0.2, "in"]]), zL = kf(tt, [[sai + 0.02, 0.18], [entra, -0.012, "in"]]);
  return S(cam, <><Rua c={c} h={6} m={56} semAlas praca={{ lod: 2, pedra: false }} /><mesh material={paredeF()} position={[FURO[0], FURO[1], FURO[2] - 0.0005]}><planeGeometry args={[0.56, 0.36]} /></mesh><Latao />
    {tt < sai + 0.13 ? <MaoGigante pose={MAO.mindinho} s={0.12} tipo="paleto" manga="#3f8f57" punho="#f7f5ff" ancora={{ dedo: 2, em: [FURO[0] - 0.003 - 0.35 * Math.max(0, zD - 0.02), FURO[1] - 0.25 * Math.max(0, zD - 0.02), FURO[2] + zD * (1 - 0.25 * amassa)] }} q={qMao([0.42, 0.3, -1], [-0.1, 1, 0.3])} /> : null}
    {tt > sai ? <group position={[FURO[0] + 0.55 * Math.max(0, zL), FURO[1] - 0.45 * Math.max(0, zL), FURO[2] + zL]} quaternion={qMao([-0.42, 0.4, -1], [0, 1, 0.3])}><TM geo={GEO.cone} c="#2c2540" p={[0, -0.006, 0]} s={[0.005, 0.012, 0.005]} noOl /><TM geo={GEO.cone} c="#f1cd96" p={[0, -0.024, 0]} s={[0.022, 0.04, 0.022]} ol={0.2} /><TM geo={GEO.cyl} c="#ffc42e" p={[0, -0.144, 0]} s={[0.022, 0.2, 0.022]} ol={0.2} /></group> : null}
    <Onda p={[FURO[0], FURO[1], FURO[2] + 0.004]} t={tt - entra} r={0.045} /></>, { faixa: 0.12, boke: 1.6, ao: 0.02, luz: dia(FURO, 0.25, { far: 60, dir: [-0.3, 0.35, 1] }), tremor: tremor(tt, [[bate, 0.003], [entra, 0.002]]) }); };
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
    {tt > olho - 0.05 ? <OlhoGigante f={P0(F.fofo, { gx: -0.7 + 0.5 * sm(olho + 0.2, olho + 0.36, tt), gy: 0.05 })} t={c.t} p={[ox, 5.36, 0.88]} s={6.4} janela={0.42} ciliosL={0.5} /> : null}</>, { ...amplo, faixa: 8, boke: 0.8, ao: 0.35, luz: dia([0, 5.6, 0.6], 7, { far: 90 }), tremor: tremor(tt, [[abre, 0.03]]) }); };

const FuroG = () => <><mesh position={[FURO[0], FURO[1] + 0.02, FURO[2] + 0.012]}><circleGeometry args={[0.03, 32]} /><meshBasicMaterial color="#1a1530" /></mesh><mesh position={[FURO[0], FURO[1] + 0.02, FURO[2] + 0.011]}><ringGeometry args={[0.03, 0.042, 32]} /><meshBasicMaterial color="#c98a2a" /></mesh></>;
/** «…você pode ter 2 centímetros?»: a pinça mostra o vãozinho, passa em frente ao furinho: cabe. O olho segue */
const p811a = (c: Ctx): Saida => { const { tt } = c, mede = 0.14, passa = 0.84, cabe = 1.02, volta = 1.34, cam: Cam = { p: [1.2, 5.75, 5.9 - 0.2 * tt], l: [1.12, 5.42, 0.9], fov: 31 };
  const at: AT = (u) => ({ w: { ...W(-0.08, 0.72, 0.28, undefined, 3.62), ...NA_BORDA, w1: [[0.3, 4.2, 0.5], 1] }, p: seq(u, [
    [0, [F.nervoso, { ny: 0.32, gx: 0.9, gy: 0.1, ...both(M.baixo) }]],
    [mede, [F.fofo, { ny: 0.28, gx: 0.6, gy: -0.2, np: 0.08, nr: 0.1, blush: 0.5, sh: 0.3 }], 0.16],
    [0.55, [{ gx: 0.95, gy: 0.05, ny: 0.4 }], 0.1],
    [passa, [F.esperanca, { np: -0.3, ny: 0.1, gx: 0.1, gy: 0.95, sh: 0 }], 0.16],
    [cabe + 0.04, [F.alegre, { np: -0.24, ny: 0.2, gx: 0.3, gy: 0.8 }], 0.12],
    [volta, [F.fofo, { ny: 0.36, np: 0.04, gx: 0.95, gy: 0.05, nr: 0.12 }], 0.14],
  ]) });
  const po = mixMao(MAO.pinca, MAO.aberta, 0.17 + 0.03 * Math.sin(tt * 14) * win(tt, 0, passa - 0.1)), ALTO: V3 = [1.12, 5.6, 3.9], CABE: V3 = [0.754, 5.79, 3.9];
  const alvo = kf3(tt, [[0, [1.0, 4.9, 3.6]], [mede + 0.04, ALTO, "back"], [passa - 0.04, add3(ALTO, [0, 0.015, 0])], [cabe, CABE, "io"], [volta - 0.08, CABE], [volta + 0.01, [1.22, 6.08, 3.9], "io"], [volta + 0.14, ALTO, "io"]]), vai = win(tt, passa, volta - 0.06, 0.09);
  const qm = qMao(mix3([0.42, 0.86, 0.1], [-0.62, 0.74, 0.1], vai), mix3([0.75, -0.3, 0.45], [0.72, 0.5, 0.45], vai)), pu = pulsoEm(po, 1, 0, alvo, qm, 0.2);
  const olhar = kf3(tt, [[0, [-0.5, 0, 0]], [mede + 0.1, [-0.8, -0.2, 0]], [passa, [-0.8, -0.2, 0]], [cabe, [-0.95, 0.55, 0]], [volta, [-0.95, 0.5, 0]], [volta + 0.12, [-0.4, 0, 0]]]), pisca = 1 - 0.9 * win(tt, 0.5, 0.56, 0.05) - 0.9 * win(tt, 1.22, 1.27, 0.05);
  return S(cam, <><Rua c={c} h={6} m={56} /><FuroG /><Pano c={c} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} diz={[285.8, 288.39]} cab={{ tufos: [0.2, 0.2] }} />
    <group ref={semSombra}><MaoGigante pose={po} s={0.2} p={pu} q={qm} semManga /><MangaSolta a={pu} b={[0.12, 4.74, 0.9]} s={0.2} cor="#3f8f57" punho="#f7f5ff" r2={0.36} anel /></group><Estalo p={[FURO[0], FURO[1], FURO[2] + 0.14]} t={tt - cabe - 0.02} s={0.42} cam={cam.p} dur={0.3} />
    <OlhoGigante f={P0(F.fofo, { gx: olhar[0], gy: olhar[1], o0: 1.2 * pisca, b0: 0.5 })} t={c.t} p={[Z2, 5.36, 0.88]} s={6.4} janela={0.42} ciliosL={0.5} /></>, { faixa: 9, boke: 0.7, ao: 0.2, luz: dia([1, 5.4, 0.9], 3.4, { far: 60 }) }); };
const semSombra = (g: THREE.Group | null) => { g?.traverse((o) => { o.castShadow = false; }); };
/** o gigante de 8.11b e 8.12: de pé atrás da escola, ao lado da torre, peito acima do telhado */
/** as mãos do Gil no pano: na borda do zero (como na 8.10); soltas, elas furavam o tecido */
const NA_BORDA: Partial<World> = { w0: [[-0.36, 4.62, 1.0], 1], w1: [[0.36, 4.62, 1.0], 1] };
const HX = 6.4, HY = -2.2, wPe = (y = HY): World => W(HX, -7, -0.12, K30, y);
/** a mão dele que se lê de longe: luva escondida, mão com dedos no mesmo pulso */
const SEM_LUVA = { ...HEROI, hand: 0.01 }, Q_EU = qMao([-1, -0.1, -0.3], [0.1, 0.4, 0.9]), Q_PINCA = qMao([0.42, 0.86, 0.1], [-0.7, 0.41, 0.45]), Q_PEITO = qMao([-0.97, 0.2, 0.05], [0, 0.12, 1]), PULSO_PEITO: V3 = [HX + 2.5, 9.9, -4.2];
/** ele aponta para si mesmo com um dedo de poste, mede a pinça ao lado do rosto com um olho só; depois, honrado */
const p811b = (c: Ctx): Saida => { const { tt } = c, eu = 0.16, tenta = 0.52, honra = 0.98, pousa = 0.86, cam: Cam = { p: [HX - 4.4, 3.4, 24 - 0.3 * tt], l: [HX - 2.2, 14.6 + 1.3 * ease("io", cl((tt - honra + 0.1) / 0.4)), -7], fov: 44 };
  const e1 = (u: number) => ease("io", cl((u - tenta) / 0.17)), e2 = (u: number) => ease("io", cl((u - honra) / 0.18)), pin = mixMao(MAO.pinca, MAO.aberta, 0.17 + 0.05 * Math.sin(tt * 16) * win(tt, tenta + 0.2, honra - 0.05));
  const EU = pulsoEm(MAO.aponta, -1, 1, [HX + 0.3, 10.1, -4.3], Q_EU, 2.44), PI2 = pulsoEm(MAO.pinca, -1, 0, [HX + 8.9, 18.9, -1], Q_PINCA, 2.44);
  const pul = (u: number): V3 => kf3(u, [[0, [HX + 6, 3.5, -4.5]], [eu - 0.02, add3(EU, [1.2, 0.3, 0.6])], [eu + 0.12, EU, "back"], [tenta, EU], [tenta + 0.18, PI2, "back"], [honra, PI2], [honra + 0.2, PULSO_PEITO, "back"]]);
  const at: AT = (u) => ({ w: { ...wPe(-3.4 + (HY + 3.4) * ease("back", cl((u - honra) / 0.3))), w1: [pul(u), 1] }, p: seq(u, [
    [0, [F.espanto, { np: 0.12, gx: -0.4, gy: -0.7, ...both(M.baixo) }]],
    [eu, [F.susto, { np: 0.06, gx: -0.35, gy: -0.6, shk: 0, sweat: 0, mo: 0.3, sh: 0.3 }], 0.16],
    [tenta, [F.desconfia, { np: 0.02, ny: 0.24, nr: 0.1, gx: 0.95, gy: -0.1, o0: 0.95, o1: 0.2, b0: 0.7, sh: 0.2 }], 0.17],
    [honra, [F.fofo, { np: 0.06, ny: -0.08, nr: -0.08, gx: -0.45, gy: -0.6, o0: 1, o1: 1, tears: 0.5, blush: 0.6, cp: -0.14, sh: 0 }], 0.18],
  ]) });
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} /><Gil c={c} at={() => ({ w: { ...W(-0.05, 0.72, 0.5, undefined, 3.7), ...NA_BORDA }, p: P0(F.esperanca, { np: -0.5, ny: 0.3, gx: 0.6, gy: 0.9 }) })} cam={cam.p} seed={5} />
    <V c={c} d={SEM_LUVA} q={2048} cam={cam.p} seed={1} vida={0.3} at={at} cabeca={<Poleiro t={c.t} n={tt < pousa ? 2 : 3} />} />
    <MaoGigante pose={mixMao(mixMao(MAO.aponta, pin, e1(tt)), MAO.aberta, e2(tt))} lado={-1} s={2.44} p={pul(tt)} q={Q_EU.clone().slerp(Q_PINCA, e1(tt)).slerp(Q_PEITO, e2(tt))} semManga semUnha />
    {tt > pousa - 0.4 && tt < pousa ? <Pombo t={c.t} seed={3} s={2.32} p={mix3([HX + 17, 28, 4], noTopete(2, at(pousa)), ease("out", cl((tt - pousa + 0.4) / 0.4)))} ry={-0.7} voa={1} /> : null}</>, { ...amplo, ao: 0.2, luz: solG([4.5, 12, -2], { r: 19 }) }); };

// ---------------- 8.12 ----------------
/** o sim solene: a cabeça desce como guindaste e o vento da descida já chega */
const p812a = (c: Ctx): Saida => { const { tt } = c, sobe = 0.12, desce = 0.4, cam: Cam = { p: [HX - 4.6, 3.0, 24], l: [HX - 2.3, kf(tt, [[0, 15.9], [sobe + 0.2, 17.8, "io"], [desce + 0.3, 19, "io"], [1.1, 18.6]]), -7], fov: kf(tt, [[0, 44], [sobe + 0.2, 46.5, "io"]]) }, np = (u: number) => kf(u, [[0, 0.05], [sobe + 0.2, -0.28, "io"], [desce, -0.28], [desce + 0.3, 0.62, "io"], [desce + 0.42, 0.55], [1.12, 0.05, "io"]]);
  const vt = sm(desce + 0.1, desce + 0.34, tt), bravo = sm(desce + 0.12, desce + 0.24, tt);
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} vento={0.75 * vt} onda={0.03 + 0.1 * vt} /><Gil c={c} at={(u) => ({ w: { ...W(-0.05, 0.72, 0.5, undefined, 3.7), ...NA_BORDA }, p: seq(u, [[0, [F.esperanca, { np: -0.5, ny: 0.3, gx: 0.6, gy: 0.9 }]], [desce + 0.16, [F.susto, { np: -0.3 }], 0.08]]) })} cam={cam.p} seed={5} cab={{ vento: vt }} />
    <MaoGigante pose={MAO.aberta} lado={-1} s={2.44} p={PULSO_PEITO} q={Q_PEITO} semManga semUnha /><V c={c} d={SEM_LUVA} q={2048} vida={0.3} cam={cam.p} seed={1} at={(u) => ({ w: { ...wPe(), w1: [PULSO_PEITO, 1] }, p: { ...seq(u, [[0, [F.determinado, { o0: 0.9, o1: 0.9, la: 0.2, mc: 0.35, gx: -0.3, gy: -0.5, m0: M.baixo, cp: -0.12 }]], [desce - 0.04, [F.fofo, { o0: 0, o1: 0, fe: 1, tears: 0 }], 0.14]]), np: np(u) } })} cabeca={<Poleiro t={c.t} n={3} cab={[0, -0.7 * bravo, 0]} bravo={bravo} />} />
    {tt > desce + 0.1 ? espalha(6, (i) => { const q = tt - desce - 0.1 - i * 0.03; return q > 0 ? <Folhinha key={i} p={[4.5 - i * 0.9 - 9 * q, 7.6 - i * 0.8 + 1.2 * Math.sin(i * 2 + q * 6), 8 + i * 1.5]} t={q + i} s={0.5} c={i % 2 ? "#7ccf5e" : "#ffd23c"} /> : null; }) : null}</>, { ...amplo, ao: 0.2, luz: solG([4.5, 12, -2], { r: 19 }), dom: <Riscos t={c.t} tipo="lado" dir={-1} op={0.7 * win(tt, desce + 0.16, 1.2, 0.08)} n={26} />, tremor: tremor(tt, [[desce + 0.3, 0.06]]) }); };
/** o vento da descida: Gil abraçado ao «1» como bandeira; a flor e as folhas vão embora */
const p812b = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-2.55, 5.2, 5.5 - 0.35 * tt], l: [-2.62, 5.42, 0], fov: 38 };
  const at: AT = (u) => ({ w: { ...W(UM - 0.98, 1.62, 0, undefined, 4.78), w0: [[UM + 0.05, 5.62, 1.38], 1], w1: [[UM + 0.05, 5.2, 1.4], 1] }, p: seq(u, [
    [0, [F.susto, { fz: PI / 2 + 0.1 * Math.sin(u * 24), f0: [0.12 + 0.2 * Math.sin(u * 31), 0, 0.2 * Math.sin(u * 27)], f1: [0.12 - 0.2 * Math.sin(u * 31), 0, -0.2 * Math.sin(u * 27)], nr: 0.1 * Math.sin(u * 40), h0: "aberta", h1: "aberta", mo: 0.8, sh: 0.4 }]],
    [0.4, [F.dor, {}], 0.1],
  ]) });
  return S(cam, <><Rua c={c} h={6} m={56} /><Pano c={c} vento={1} onda={0.09} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} vida={0} cab={{ vento: 1, tufos: [0.6, 0.7] }} />
    <Flor p={add3([UM - 1.0, 5.55, 1.95], [-3.2, 1.3, 1.6], tt)} s={0.17} murcha={0.6} giro={tt * 14} />
    {espalha(11, (i) => <Folhinha key={i} p={[1.4 - ((tt * 7 + i * 0.77) % 7), 4.2 + ((i * 0.77) % 2.6) + 0.2 * Math.sin(tt * 9 + i), 1.6 + (i % 4) * 0.7]} t={tt * 2 + i} s={0.15} c={["#7ccf5e", "#ffd23c", "#ff8a5c"][i % 3]} />)}
    {tt < 0.28 ? <Impacto k="verde" at={cam.l} cam={cam.p} fov={cam.fov} t={tt} d={9} op={1 - sm(0.16, 0.28, tt)} /> : null}</>, { ...amplo, ao: 0.35, luz: dia([-2.6, 5.4, 1], 4, { far: 90 }), dom: <Riscos t={c.t} tipo="lado" dir={-1} op={0.7} n={30} />, tremor: [0.02 * Math.sin(tt * 60), 0.02 * Math.sin(tt * 47), 0] }); };
/** o bairro visto do alto, atrás da escola: três ruas de casas e árvores */
const Bairro = () => <>{[[-34, 13, 0], [-54, 15, 5], [-80, 18, -3]].map(([z, d, x0], j) => espalha(8, (i) => <React.Fragment key={`${j}${i}`}><Casa p={[(i - 3.6) * d + x0, 0, z + 3 * rnd(i + j * 9)]} s={2.3} ry={0.3 * (rnd(i * 3 + j) - 0.5)} c={["#ffd9a0", "#ffb3a1", "#bfe3ff", "#ffe98f", "#c9f0c4", "#ffc7dc"][(i + j * 2) % 6]} tel={(i + j) % 3 ? "#e8694a" : "#c9553c"} /><Arvore p={[(i - 3.1) * d + x0, 0, z + 5]} s={1.9 + 0.5 * rnd(i + j)} n={i + j} c={i % 3 === 1 ? "#58b33f" : undefined} /></React.Fragment>))}</>;
/** «…e três pombos levantam voo»: saem do topete ofendidos, um com o graveto do ninho; ele abre os olhos: «ops»; cai uma pena */
const p812c = (c: Ctx): Saida => { const { tt } = c, sai = [0.1, 0.24, 0.38], abre = 0.36, ops = 0.72, pena = 0.42, cam: Cam = { p: [HX - 2.4, 22 + 0.4 * tt, 18.5], l: [HX - 0.6, 21.4 + 0.6 * tt, -7], fov: 46 };
  const at: AT = (u) => ({ w: wPe(), p: seq(u, [
    [0, [F.fofo, { o0: 0, o1: 0, fe: 1, tears: 0, np: 0.34, ...both(M.baixo) }]],
    [0.06, [{ np: -0.04 }], 0.2],
    [abre, [F.susto, { shk: 0, sweat: 0, np: -0.14, gy: 0.95, gx: 0, mo: 0.2, mw: 0.3 }], 0.1, "out"],
    [ops, [F.vergonha, { np: 0.08, gx: 0.2, gy: 0.6, sh: 0.8, nr: 0.12, ...both([0.75, 0.15, 0.4], "aberta") }], 0.18],
  ]) });
  const PERTO: V3[] = [[HX - 2.2, 25.9, 5.5], [HX - 8.4, 24.2, 7], [HX + 5.2, 23.7, 6.5]], FORA: V3[] = [[HX - 0.8, 33.2, 12], [HX - 16.8, 28.2, 13], [HX + 13.2, 26.7, 12]];
  const voa = (i: number): React.ReactNode => { const s = tt - sai[i], o = noTopete(i, at(Math.min(tt, sai[i]))), p = s <= 0 ? o : mix3(mix3(o, PERTO[i], ease("io", cl(s / 0.6))), FORA[i], ease("in", cl((s - 0.48) / 0.62)));
    return <Pombo key={i} t={c.t + i * 0.4} seed={i + 1} s={2.32 + 0.5 * cl(s / 0.4)} p={p} ry={mix([0.25, -0.5, 0.6][i], [0.45, -0.8, 0.85][i], sm(0, 0.2, s))} rx={-0.15 * sm(0, 0.2, s)} voa={s > 0 ? 1 : 0.5 * sm(-0.12, 0, s)} incha={0.9} bico={s > 0 ? 0.6 * Math.abs(Math.sin(tt * 13 + i)) : 0} palp={0.05} cab={[0.4 * win(s, 0.12, 0.4, 0.08), -0.3, 0]} galho={i === 1} />; };
  const pu = cl((tt - pena) / 0.95);
  return S(cam, <><Rua c={c} h={6} m={56} /><Bairro /><G30 c={c} cam={cam.p} seed={1} at={at} />{voa(0)}{voa(1)}{voa(2)}
    {tt > pena ? <Pena p={[HX - 4.7 + 0.5 * Math.sin(pu * 7), 26 - 6.4 * pu, 10]} r={[0.3, 0.4, 1.1 + 0.6 * Math.sin(pu * 7)]} s={1.1} /> : null}</>, { ...amplo, ao: 0.12, nevoa: ["#cfe8ff", 45, 230], luz: solG([HX - 0.8, 20, 0], { r: 15 }), tremor: tremor(tt, sai.map((x) => [x + 0.02, 0.03])) }); };

export const CENA8B: Plano[] = [
  { id: "8.5", t0: 271.68, f: p85 }, { id: "8.6", t0: 274.21, f: p86 }, { id: "8.7a", t0: 275.32, f: p87a }, { id: "8.7b", t0: 276.45, f: p87b }, { id: "8.7c", t0: 277.35, f: p87c },
  { id: "8.8a", t0: 278.3, f: p88a }, { id: "8.8b", t0: 280.27, f: p88b }, { id: "8.9a", t0: 281.91, f: p89a }, { id: "8.9b", t0: 282.49, f: p89b }, { id: "8.10", t0: 283.4, f: p810 },
  { id: "8.11a", t0: 285.8, f: p811a }, { id: "8.11b", t0: 287.41, f: p811b }, { id: "8.12a", t0: 288.78, f: p812a }, { id: "8.12b", t0: 289.91, f: p812b }, { id: "8.12c", t0: 290.65, f: p812c },
];
