// CENA 2, do lado de fora: o nome dele em quatro quadros, a esquina e o portão. O pombo está em todos; ninguém comenta.
import React from "react";
import { arte2 } from "../pecas/arte";
import { Frente } from "../cidade/lugares/casa-dele";
import { B, F, M, Pose, World, solve, soma, seq } from "../v4/atuar";
import { Vivo, Ctx, Cam } from "../v4/palco";
import { PI, V3, cl, kick, mix, sm } from "../v4/num";
import { GEO, Seg, TM, Traco } from "../v4/malha";
import { CasaDeles } from "../v4/lugar-rua";
import { ENCAIXE } from "../cidade/mapa";
import { Fumaca } from "../cidade/lugares/casa-coisas";
import { Banco, Mochila } from "../v4/mundo";
import { Poeira } from "../v4/efeitos";
import { mundo } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { VOCE } from "../elenco/heroi";
import { Alguem } from "../cidade/gente";
import { CORREDORA, PASSANTES, VELHINHO } from "../cidade/moradores";
import { anda as anda0, REST } from "../v4/atuar";
const anda = (f: number, a = 1): Pose => ({ ...REST, ...anda0(f, a) }), passo = (f: number): Pose => ({ ...REST, ...VOCE.anda(f, {}) });
import type { Plano4, Saida4 } from "./Ep";
import { LABRADOR, Quatro, S_REAL } from "./corre";
import { HOJE } from "./pombos";
import { Pena, Pombo, Voa } from "./pombos";
import { Quase } from "./quase";
import { T, Tf } from "./tempo";
import { CidadeQuieta, L, LuzCara, S, naRua, pl } from "./util4";

/** o que a rua de casa tem de vivo na frente (a cidade parada não traz) */
export const CasaFrente: React.FC<{ t: number; porta?: number }> = ({ t, porta }) => <><Traco.Provider value={0.014}><group position={ENCAIXE.rua.p}>{arte2() ? <Frente t={t} aberta={1} porta={porta} acesa={1} /> : <CasaDeles t={t} aberta={1} porta={porta} />}</group></Traco.Provider><Fumaca p={[ENCAIXE.rua.p[0] - 1.1, 5.0, ENCAIXE.rua.p[2] - 5.9]} t={t} s={1} /></>;
export const LE = PI / 2, Y = 0.14, QX = -169.8, QZ = -61.9, HORA = 16.7;
/** «portão»: da rua, na altura do cachorro (volta em 12 e 19) */
export const PORTAO: Cam = { p: [QX + 0.9, 0.72, -57.6], l: [QX + 0.1, 0.82, -62.3], fov: 33 };
export const rua = (cam: Cam, nos: React.ReactNode, c: Ctx, o: Partial<Saida4> & { alvo: V3; de?: V3; r?: number; k?: number; hora?: number }): Saida4 => { const { alvo, de, r = 6, k = 0.6, hora = HORA, ...x } = o; return naRua(cam, <><CidadeQuieta cam={cam.p} t={c.t} hora={hora} noite={0} /><CasaFrente t={c.t} /><LuzCara de={de ?? [cam.p[0], cam.p[1] + 1.6, cam.p[2]]} a={alvo} c="#ffe9cc" k={k} />{nos}</>, { hora, foco: alvo, faixa: 1.2, boke: 1.6, ...x, rua: { sombra: { p: alvo, r } } }); };

/** mochila arrastada pela alça: pendura na mão 1 e raspa no chão atrás (`ry` = para onde ele anda) */
const Arrasta: React.FC<{ s: S; t: number; chao?: number; k?: number }> = ({ s, t, chao = Y, k = 0.82 }) => { const h = mundo(solve(HEROI, s.p, s.w), 1, 0.03), ry = s.w.ry ?? 0, b: V3 = [h[0] - Math.sin(ry) * 0.36, chao + 0.02 + 0.025 * Math.abs(Math.sin(t * 13)), h[2] - Math.cos(ry) * 0.36]; return <><group position={b} rotation={[-0.72, ry, 0.12 * Math.sin(t * 6.5)]} scale={k}><Mochila p={[0, 0, 0]} c="#ff8a2a" /></group>{[-0.045, 0.045].map((x) => <Seg key={x} a={[b[0] + x * Math.cos(ry), b[1] + 0.3 * k, b[2] - x * Math.sin(ry) - Math.cos(ry) * 0.1]} b={h} r={0.014} c="#d9601a" />)}</>; };

// 2.1 · o mesmo rosto da avenida, agora de dia: língua de fora, e uma mosca pousa no focinho
const nome = (c: Ctx) => { const x = QX - 0.2, z = -61.2, pousa = 0.72, cam: Cam = { p: [x + 1.62 - 0.11 * c.tt, 0.6 + Y, z + 0.35], l: [x + 0.25, 0.53 + Y, z + 0.02], fov: 35 }, u = sm(0, pousa, c.tt), no = c.tt > pousa, vj = 1 - u, mosca: V3 = [x + 0.53 + 0.5 * vj + 0.07 * vj * Math.sin(c.tt * 31), 0.66 + Y + 0.0 + 0.3 * vj + 0.05 * vj * Math.cos(c.tt * 27), z + 0.09 + 0.28 * vj * Math.sin(c.tt * 11 + 1)], of = 0.5 + 0.5 * Math.sin(c.tt * 26);
  return rua(cam, <><Quase t={c.t} s={S_REAL.quase} pose="quatro" p={[x, Y, z]} ry={LE} rabo={1} ore={[0.06 * of * (no ? 0 : 1), 0]} cab={[no ? 0.1 : 0.02 * of, 0.2, no ? -0.06 : 0.1]} f={{ abre: no ? 0.12 : 0.4 + 0.18 * of, sorri: 0.8, sb: no ? 0.7 : 0.3, gx: no ? 0.12 : 0.05, gy: no ? -0.85 : 0.05, arreg: no ? 0.4 : 0 }} balanco={no ? 0 : 0.1 * Math.sin(c.t * 13)} />
    <group position={mosca} scale={0.02}><TM geo={GEO.sph} c="#2a2140" s={[1, 1, 1.4]} />{[-1, 1].map((k) => <TM key={k} geo={GEO.sph} c="#e8f4ff" p={[k * 0.6, 0.6, -0.4]} r={[0, 0, k * (0.5 + (no ? 0.1 : 0.9) * Math.sin(c.tt * 160))]} s={[1.1, 0.14, 0.7]} noOl />)}</group></>, c, { alvo: [x + 0.35, 0.7 + Y, z], de: [x + 3, 2.4, z + 2.4], faixa: 0.9, boke: 2.2 }); };

// 2.2 · três quadros iguais, três quases
/** a mesma ficha nos três quases, com a câmera chegando devagar sem parar nos cortes */
const ficha = (c: Ctx): Cam => { const k = c.t - T("2.2"); return { p: [QX - 5.4 + 0.12 * k, 1.0, -56.9 - 0.15 * k], l: [QX - 5.4 + 0.03 * k, 0.86, -62], fov: 31 }; }, FX = QX - 5.4, FZ = -61.0;
const quaseLab = (c: Ctx) => { const o = sm(0.38, 0.6, c.tt); return rua(ficha(c), <><Quatro e={LABRADOR} s={S_REAL.lab} p={[FX - 0.42, Y, FZ - 0.2]} ry={0.5} t={c.t} rabo={0.5} cab={[0.34 * o, 0.62 * o, 0.12 * o]} f={{ sorri: 0.6, gx: 0.5 * o, gy: -0.7 * o, sb: 0.6 * o }} /><Quase t={c.t} s={S_REAL.quase * 0.94} pose="quatro" p={[FX + 0.78, Y + 0.02 * Math.abs(Math.sin(c.tt * 9)), FZ + 0.25]} ry={-0.45} rabo={0.7} cab={[-0.3, 0.45 - 0.55 * o, 0.08]} f={{ sorri: 0.8, gx: -0.5 + 0.5 * o, gy: 0.5, sb: 0.3 }} /></>, c, { alvo: [FX, 0.8, FZ], de: [FX + 2, 3, -56], k: 0.5 }); };
const quaseGrande = (c: Ctx) => { const forca = sm(0, 0.3, c.tt), cai = sm(0.56, 0.72, c.tt), y = 0.05 * Math.abs(Math.sin(c.tt * 13)) * (1 - cai) - 0.12 * cai; return rua(ficha(c), <><Banco p={[FX - 0.35, Y, FZ - 0.05]} /><group position={[FX + 0.5, Y + 0.14 + y, FZ + 0.12]} rotation={[0, -LE + 0.42, 0]}><group rotation={[-0.62 + 0.18 * cai, 0, 0.05 * Math.sin(c.tt * 21)]}><Quase t={c.t} s={S_REAL.quase} pose="quatro" passo={[c.tt * 24, 0.75 * forca]} rabo={0.9} cab={[0.4 - 0.2 * cai, 0.55, 0.1]} f={{ sorri: 0.1, si: -0.6, sb: 0.7, gx: 0.6, gy: 0.2, suor: 0.8, arreg: 0.3 * cai }} balanco={0.2 * Math.sin(c.tt * 26)} ore={[0.2, 0.2]} /></group></group></>, c, { alvo: [FX, 0.8, FZ], de: [FX + 2, 3, -56], k: 0.5 }); };
const quaseOb = (c: Ctx) => { const d = c.tt > 0.42, sq = kick(c.tt - 0.42, 22, 9), at = (u: number): S => ({ p: seq(u, [[0, [F.determinado, { m0: [0.1, -0.2, 0.75], h0: "aberta", m1: M.quadril, h1: "punho", ny: 0.35, np: 0.18, gx: 0.6, gy: -0.4 }]], [0.1, [{ m0: [0.12, -0.62, 0.7], h0: "aberta" }], 0.16], [0.62, [F.tedio, { m0: M.baixo, h0: "solta", ny: -0.12, np: 0, gx: 0, gy: 0, sh: -0.1 }], 0.16]]), w: { pos: [FX - 0.75, Y, FZ - 0.1], ry: 0.62 } as World }); return rua(ficha(c), <><Vivo d={HEROI} at={L(c, at)} t={c.t} t0={c.t - c.tt} cam={ficha(c).p} q={1000} seed={3} />{d ? <Quase t={c.t} s={S_REAL.quase} pose="deita" p={[FX + 0.5, Y - 0.01, FZ + 0.2]} ry={-0.75} rabo={0.8} cab={[-0.12, 0.35, 0.16]} cabP={[0, -0.05 * sq, 0]} f={{ sorri: 0.9, gx: 0.1, gy: 0.1, sb: 0.4 }} /> : <Quase t={c.t} s={S_REAL.quase} pose="quatro" p={[FX + 0.5, Y, FZ + 0.1]} ry={-0.75} rabo={0.8} cab={[-0.25, -0.3, 0.1]} f={{ sorri: 0.5, gx: -0.5, gy: 0.5, sb: 0.3 }} />}{d ? <Poeira p={[FX + 0.5, Y + 0.02, FZ + 0.4]} t={c.tt - 0.42} s={0.16} n={7} dur={0.5} /> : null}</>, c, { alvo: [FX, 0.8, FZ], de: [FX + 2, 3, -56], k: 0.5 }); };

// 2.4 · você dobra a esquina dos patos arrastando a mochila; um pombo, em primeiro plano, te vê e decola
const EX = -121.7;
const caminho = (m: number): { p: V3; ry: number } => { const a = 2.6, R = 1.3, arco = (R * PI) / 2; if (m < a) return { p: [EX, Y, -49.0 - m], ry: PI }; if (m < a + arco) { const g = (m - a) / R; return { p: [EX - R + R * Math.cos(g), Y, -51.6 - R * Math.sin(g)], ry: PI + g }; } return { p: [EX - R - (m - a - arco), Y, -52.9], ry: PI * 1.5 }; };
const esquina = (c: Ctx) => { const v = 1.2, m0 = 2.05, voa = 0.9, cam: Cam = { p: [-126.5 - 0.1 * c.tt, 1.12, -54.7], l: [-122.6, 0.98, -52.0], fov: 37 }, at = (u: number): S => { const m = m0 + v * u, q = caminho(m), p = soma(passo(m * VOCE.passo), { ag: 0.1, cp: 0.12, m1: [0, 0, 0] }); return { p: { ...p, ...F.murcha, m1: [0.12, -0.72, -0.62], h1: "punho", np: 0.12, nr: 0.06 * Math.sin(m * 5), gy: -0.2 } as Pose, w: { pos: q.p, ry: q.ry } }; }, s = at(c.tt), u = c.tt - voa, PB: V3 = [-122.5, 1.0, -51.2];
  return rua(cam, <><Vivo d={HEROI} at={L(c, at)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={900} seed={1} /><Arrasta s={s} t={c.t} />
    {u < 0 ? <Pombo i={1} p={PB} ry={mix(-0.6, 1.5, sm(0.2, 0.36, c.tt))} t={c.t} s={0.27} cab={[-0.1, 0.3 * Math.sin(c.tt * 3), 0]} asas={[0.6 * sm(voa - 0.14, voa, c.tt), 0.6 * sm(voa - 0.14, voa, c.tt)]} f={{ arreg: 0.5 * sm(0.3, 0.45, c.tt) }} /> : <Voa i={1} p={[PB[0] - 2.6 * u - 1.4 * u * u, PB[1] + 0.2 + 0.9 * u, PB[2] - 1.4 * u]} ry={-LE - 0.35} t={c.t} s={0.27} incl={0.75} />}
    <Alguem d={CORREDORA} at={(T) => { const x = -112 + 2.6 * (T - (c.t - c.tt)); return { p: anda(x * 5, 1), w: { pos: [x, Y, -61.5], ry: LE } }; }} t={c.t} cam={cam.p} seed={7} /><Alguem d={PASSANTES[2]} at={(T) => { const z = -40 - 1.1 * (T - (c.t - c.tt)); return { p: anda(z * 6, 0.8), w: { pos: [-114.2, Y, z], ry: PI } }; }} t={c.t} cam={cam.p} seed={9} /></>, c, { alvo: [-122.2, 0.9, -51.8], de: [-128, 4, -56], r: 9, k: 0.7, foco: 4.9, faixa: 2.4, boke: 1.8, hora: 17.1 }); };
// «portão»: ele já está lá; o pombo sai da cabeça dele
const portao = (c: Ctx) => { const u = c.tt - 0.42, ch = sm(1.1, 1.7, c.tt), H: V3 = [QX, Y + 0.86, QZ + 0.05], cam: Cam = { ...PORTAO, p: [PORTAO.p[0] - 0.12 * c.tt, PORTAO.p[1], PORTAO.p[2] - 0.2 * c.tt] }; return rua(cam, <><Quase t={c.t} s={S_REAL.quase} p={[QX, Y, QZ]} ry={0.1} rabo={0.9} cab={[-0.06, 0.12 + 0.35 * ch, 0.04 * Math.sin(c.t * 2)]} cabP={[0, -0.03 * kick(u, 20, 8), 0]} f={{ sorri: 0.35 + 0.5 * ch, gx: 0.6 * ch, gy: 0.1 + 0.5 * win(c.tt, 0.42, 0.75), sb: 0.3 * ch }} />
    {u < 0 ? <Pombo i={1} p={H} ry={0.7} t={c.t} s={0.25} asas={[0.7 * sm(-0.16, 0, u), 0.7 * sm(-0.16, 0, u)]} cab={[0.3 * kick(c.tt - 0.1, 18, 10), 0, 0]} /> : u < 1.6 ? <Voa i={1} p={[H[0] - 1.6 * u, H[1] + 0.2 + 2.2 * u, H[2] - 0.6 * u]} ry={-1.9} t={c.t} s={0.25} incl={0.4} /> : null}
    <Alguem d={VELHINHO} at={(T) => { const x = -178 + 0.7 * (T - 40); return { p: anda(x * 7, 0.7), w: { pos: [x, Y, -60.4], ry: LE } }; }} t={c.t} cam={cam.p} seed={5} /></>, c, { alvo: [QX, 0.8, QZ], de: [QX + 3, 3, -56], k: 0.6, foco: [QX, 0.9, QZ], faixa: 1.6, hora: 17.1 }); };
const win = (x: number, a: number, b: number) => sm(a, a + 0.1, x) * (1 - sm(b, b + 0.1, x));
// 2.5 · você olha a rua inteira: ninguém. Olha para ele
const EUP: World = { pos: [QX + 0.55, Y, -60.2], ry: PI - 0.25 };
const procura = (c: Ctx) => { const cam: Cam = { p: [QX - 1.35 + 0.16 * c.tt, 1.12, -63.0 + 0.06 * c.tt], l: [QX + 0.22, 0.92, -60.4], fov: 37 }, at = (u: number): S => ({ p: seq(u, [[0, [F.murcha, { m1: [0.1, -0.8, -0.3], h1: "punho", m0: M.baixo, ny: 0, np: 0.12 }]], [0.12, [F.desconfia, { ny: -1.0, gx: -0.7, np: -0.02, cy: -0.25 }], 0.18], [0.62, [{ ny: 1.0, gx: 0.7, cy: 0.25 }], 0.22], [1.08, [F.desconfia, { ny: -0.15, gx: -0.2, gy: -0.7, np: 0.24, cy: 0, cp: 0.12, m0: M.quadril, h0: "punho" }], 0.18]]), w: EUP }), s = at(c.tt); return rua(cam, <><Vivo d={HEROI} at={L(c, at)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1200} seed={2} /><Arrasta s={s} t={0} /><Quase t={c.t} s={S_REAL.quase} p={[QX - 0.02, Y, QZ]} ry={0.35} rabo={0.8} cab={[-0.22, 0.1, 0]} f={{ sorri: 0.5 }} /></>, c, { alvo: [QX + 0.5, 1.0, -60.2], de: [QX - 1, 2.6, -64], k: 0.9, faixa: 1.0, hora: 17.1 }); };
// ele: cara de nada. E uma pena cai na cabeça dele
const nada = (c: Ctx) => { const cam: Cam = { p: [QX + 0.24, 0.98, -60.55 - 0.03 * c.tt], l: [QX, 0.8, QZ], fov: 31 }, u = (c.tt - 0.05) / 0.62, ol = sm(0.55, 0.68, c.tt) * (1 - sm(0.86, 0.96, c.tt)); return rua(cam, <><Quase t={c.t} s={S_REAL.quase} p={[QX, Y, QZ]} ry={0.12} rabo={0} cab={[-0.12, 0.08, 0]} ore={[0.1 * kick(c.tt - 0.68, 22, 8), 0]} f={{ sorri: 0.45, gx: 0.12, gy: mix(0.1, 1, ol), sb: 0.7 * ol }} /><Pena de={[QX + 0.22, 1.5, QZ + 0.2]} a={[QX + 0.01, Y + 0.93, QZ + 0.13]} u={u} s={0.075} c={HOJE.c} /></>, c, { alvo: [QX, 0.85, QZ], de: [QX + 1.4, 2.4, -58], k: 0.8, faixa: 0.8, boke: 2.2, hora: 17.1 }); };

export const C02F: Plano4[] = [pl("2.1", T("2.1") - 0.14, nome), pl("2.2", T("2.2") - 0.12, quaseLab), pl("2.2b", T("2.2", "quase", 1) - 0.1, quaseGrande), pl("2.2c", T("2.2", "quase", 2) - 0.1, quaseOb), pl("2.4", T("2.4") - 0.14, esquina), pl("2.4b", T("2.4", "ele") - 0.12, portao), pl("2.5", T("2.5") - 0.14, procura), pl("2.5b", T("2.5", "ele") - 0.14, nada)];
void B; void cl; void Tf;
