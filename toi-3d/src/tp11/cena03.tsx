// 3 · A mãe de noite (poste, ponte, sino, relógio) e o minuto do degrau, às seis da manhã.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { B, F, M, seq, soma } from "../v4/cena-util";
import type { PoseP, World } from "../v4/cena-util";
import { MAO, qMao } from "../v4/mao-gigante";
import { Ease, PI, V3, cl, ease, kf, kf3, mix, rnd, sm } from "../v4/num";
import { P0, SENTA } from "../v4/util-l2";
import type { SaidaC } from "../cidade/cena";
import { NINGUEM } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { HEROI } from "../elenco/gente";
import { MAE } from "../elenco/adultos";
import { TURNO } from "../elenco/mae";
import { Mae } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA } from "../pecas/roupa/pijama";
import { PosteLago } from "../pecas/lojas/poste";
import { Caixa } from "../pecas/formas";
import { Escada } from "../pecas/parque/multidao";
import { Andaime } from "../pecas/torre/andaime";
import { RelogioGrande } from "../pecas/torre/relogio";
import { LuzTorre, Sino, Torre } from "../pecas/sino/torre";
import { CaixaFerramenta } from "../pecas/oficio/ferramenta";
import { ParedeFora, PortaFora, VAO_JANELA, VAO_PORTA } from "../pecas/fora/parede";
import { JanelaFora } from "../pecas/fora/janela";
import { TelhadoFora } from "../pecas/fora/telhado";
import { VasoFora } from "../pecas/fora/plantas";
import { LuzSalaDia, Sala } from "../pecas/casa/sala";
import { MaoFecha, fecha } from "./coisas-02";
import { Pombo, Voa } from "../pecas/bichos/pombos";
import { A, REL, RR, TORRE, W, Z, cena, comFala } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 }, KM = MAE.k ?? 0.58;
const via = (tt: number, L: [number, V3, V3, number, Ease?][]): Cam => ({ p: kf3(tt, L.map(([a, p, , , e]) => [a, p, e])), l: kf3(tt, L.map(([a, , l, , e]) => [a, l, e])), fov: kf(tt, L.map(([a, , , f, e]) => [a, f, e])) });

// ---------------- de noite: o mesmo gesto, o mesmo lugar no quadro; só o mundo atrás troca
/** ela com a chave inglesa; `u` = o tempo do gesto */
const Aperta: React.FC<{ t: number; u: number; cam: V3; p?: V3; ry?: number; q?: number; mais?: PoseP }> = ({ t, u, cam, p = [0, 0, 0], ry = 0, q = 1400, mais = {} }) => <Mae at={(x) => ({ p: soma(TURNO.mania.aperta(x - t + u), mais), w: { pos: p, ry, k: KM } })} t={t} t0={t} cam={cam} q={q} seed={2} vida={0.5} a={() => ({ chave: true, vida: 0.5 })} />;
const CASA_CAM: Cam = { p: [1.75, 1.28, 2.15], l: [0.24, 0.86, 0.1], fov: 32 };
/** luz de trabalho dela: a lanterna do cinto, quente, de perto */
const Trabalho: React.FC<{ p?: V3; i?: number }> = ({ p = [1.0, 1.7, 1.5], i = 9 }) => <pointLight position={p} color="#ffcf87" intensity={i} distance={7} decay={1.4} />;
const RUA_P: V3 = [-137, 0.14, 4.6], ALTO = 1.95;
/** a avenida às três, apagada; uma volta de chave e a rua aparece */
const a = (c: Ctx): SaidaC => { const on = W("3.1", "conserta") - c.t + c.tt + 0.1, k = c.tt < on ? 0 : c.tt < on + 0.07 ? 1 : c.tt < on + 0.13 ? 0.15 : 1, rua = c.tt < on + 0.13 ? 0.03 : sm(on + 0.1, on + 0.75, c.tt) * 0.95, cam = via(c.tt, [[0, [-131.6, 4.9, 9.8], [-137.3, 2.1, 3.9], 40], [on, [-131.4, 5.1, 10.1], [-137.3, 2.2, 3.7], 41, "io"], [2.35, [-130.3, 6.0, 11.7], [-138.1, 2.55, 2.4], 45, "io"]]);
  return { arte: 2, cam, exp: 1.3, acesa: rua, foco: [-137, 2.4, 4.6], faixa: 14, boke: 0.7, sombra: { p: [-137, 1, 4.6], r: 8 }, luz: <pointLight position={[RUA_P[0], RUA_P[1] + 3.15, RUA_P[2]]} color="#ffd08a" intensity={26 * k} distance={13} decay={1.35} />, nos: <><PosteLago p={RUA_P} aceso={k} luz sem={1} t={c.t} />{/* escada de abrir: ela em cima, de frente para a rua, com o poste do lado da chave */}<Escada p={[RUA_P[0] - 0.47, 0.14, RUA_P[2] + 0.36]} r={[-0.22, 0, 0]} s={1.25} /><Escada p={[RUA_P[0] - 0.47, 0.14, RUA_P[2] - 0.72]} r={[0.22, 0, 0]} s={1.25} /><Aperta t={c.t} u={1.35 + c.tt - on} cam={cam.p} p={[RUA_P[0] - 0.47, ALTO, RUA_P[2] - 0.02]} ry={0} /></> }; };
/** embaixo da ponte: a viga, o parafuso, a água lá embaixo */
const MP: V3 = [-14.5, 4.72, -1.75];
const corte = (c: Ctx, nos: React.ReactNode, o: Partial<SaidaC> & { u?: number } = {}): SaidaC => { const { u = 1.9 + c.tt * 1.4, ...r } = o; return { arte: 2, cam: CASA_CAM, foco: [0.3, 0.9, 0.3], faixa: 1.4, boke: 1.2, exp: 1.25, sombra: { p: [0, 0.9, 0], r: 3 }, luz: <Trabalho />, nos: <><Aperta t={c.t} u={u} cam={CASA_CAM.p} q={1800} />{nos}</>, ...r }; };
const b = (c: Ctx): SaidaC => corte(c, <><PosteLago p={[0.47, -2.25, 0.04]} aceso={1} luz sem={1} t={c.t} /></>, { acesa: 0.8, luz: <><Trabalho i={4} /><pointLight position={[0.5, 1.3, 0.5]} color="#ffd08a" intensity={5} distance={6} decay={1.3} /></> });
const cc = (c: Ctx): SaidaC => corte(c, <Andaime p={[0.45, 0, 0.05]} L={3.3} balanco={0.008 * Math.sin(c.t)} />, { acesa: 0.8 });
/** o sino: ela do lado de fora da saia dele, na altura do parafuso */
const d = (c: Ctx): Saida => ({ arte: 2, cam: CASA_CAM, foco: [0.3, 0.9, 0.3], faixa: 1.4, boke: 1, luz: <><LuzTorre k={0.85} /><Trabalho i={3} /></>, nos: <>{/* três da manhã lá fora */}<mesh scale={60}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#262c74" side={THREE.BackSide} toneMapped={false} fog={false} /></mesh>{Array.from({ length: 40 }, (_, i) => <mesh key={i} position={[-30 + 34 * rnd(i), -6 + 24 * rnd(i * 3 + 1), -34 - 6 * rnd(i * 7)]} scale={0.06 + 0.1 * rnd(i * 5)}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color={i % 5 ? "#fff3cf" : "#bcd0ff"} toneMapped={false} fog={false} /></mesh>)}<group position={[1.38, -0.55, 0.2]}><Torre t={c.t} h={3.05} /><Sino t={c.t} /></group><Aperta t={c.t} u={1.9 + c.tt * 1.4} cam={CASA_CAM.p} q={1800} /></> });
/** o relógio novo: no mesmo gesto; a câmera abre e a torre aparece, com uma luz só na cidade */
const PE = REL[1] - 0.755;
const e = (c: Ctx): SaidaC => { const o0: V3 = [-0.45, PE, 0.5], cam = via(c.tt, [[0, [CASA_CAM.p[0] + o0[0], CASA_CAM.p[1] + o0[1], CASA_CAM.p[2] + o0[2]], [CASA_CAM.l[0] + o0[0], CASA_CAM.l[1] + o0[1], CASA_CAM.l[2] + o0[2]], 32], [0.45, [1.45, 10.1, 3.4], [0, 9.3, 0.3], 36, "io"], [2.35, [7.6, 11.6, 17.5], [0.6, 7.7, 0], 44, "io"]]);
  return { arte: 2, cam, acesa: 0.55, foco: REL, faixa: 16, boke: 0.6, sombra: { p: [0, 8, 1], r: 6 }, luz: <><pointLight position={[1.7, PE + 1.9, 2.0]} color="#ffcf87" intensity={15} distance={8} decay={1.3} /><pointLight position={[-1.9, PE + 0.5, 2.2]} color="#ffb766" intensity={7} distance={6} decay={1.4} /></>, nos: <><RelogioGrande p={REL} r={RR} h={3.05} m={3} seg={(c.t * 1) % 60} /><Andaime p={[0, PE, 0.55]} L={3.3} balanco={0.008 * Math.sin(c.t)} /><CaixaFerramenta p={[-0.85, PE, 0.55]} r={[0, 0.3, 0]} abre={0.6} /><Aperta t={c.t} u={1.9 + c.tt} cam={cam.p} p={o0} q={c.tt < 0.7 ? 1800 : 800} /></> }; };

// ---------------- o degrau: a porta da casa, no lugar da casa da cidade. Zero no chão, no meio do vão; +z é a rua
export const CASA = ancora([-172 + VAO_PORTA[0], 0.056, -66], 0);
/** `vista` = a câmera está dentro da casa: some a caixa de luz que fica atrás da porta */
export const Frente: React.FC<{ t: number; porta?: number; vista?: number }> = ({ t, porta = 0.08, vista }) => (<group position={[-VAO_PORTA[0], 0, 0]} ref={(g) => { if (vista) g?.traverse((o) => { if (Math.abs(o.position.z + 0.69) < 1e-6) o.visible = false; }); }}><ParedeFora x0={-3.4} x1={3.0} h={2.8} vaos={[VAO_JANELA, VAO_PORTA]} lateral={4} /><JanelaFora p={[VAO_JANELA[0], VAO_JANELA[1], 0]} t={t} aberta={0.4} luz={0.35} /><group position={[VAO_PORTA[0], 0, 0]}><PortaFora porta={porta} dentro="#ffd58a" capacho={false} lugares={2} /></group><TelhadoFora atras /><VasoFora p={[1.36, 0, 0.42]} s={0.55} t={t} sem={2} /><VasoFora p={[2.95, 0, 0.42]} s={0.55} t={t} flor="#ffd23f" sem={3} /></group>);
/** o batido do degrau: ela em x −0,27, ele em +0,27 */
export const YD = 0.115, XM = -0.27, XE = 0.27;
export const SM: PoseP = { ...SENTA, f0: [0.06, 0.66, 0.66], f1: [0.06, 0.66, 0.66] }, SE: PoseP = { f0: [0.04, 0.5, 0.62], f1: [0.04, 0.5, 0.62] };
export const mundoM = (y = 0): World => ({ pos: [XM, YD - 0.6 * KM + y, 0.36], ry: 0.06, k: KM }), mundoE = (): World => ({ pos: [XE, YD - 0.2, 0.38], ry: -0.05 });
export const BOTA_P: V3 = [XM - 0.08, 0.4, 0.78];
/** ela puxando a bota: `s` = segundos do minuto (o puxão tem fôlego de 1,3 s); `riso` = o meio sorriso que ele não vê */
export const Puxa: React.FC<{ t: number; s: number; cam: V3; riso?: number; q?: number }> = ({ t, s, cam, riso = 0, q = 1800 }) => { const at = (x: number) => { const v = x - t + s, f = ((v % 1.35) + 1.35) % 1.35, k = sm(0, 0.35, f) * (1 - sm(0.95, 1.2, f)), bt: V3 = [BOTA_P[0], BOTA_P[1] + 0.03 * k, BOTA_P[2] + 0.05 * k];
  return { p: { ...seq(0, [[0, [F.tedio, seco, SM, { bags: 0.55, o0: mix(0.62, 0.4, k), o1: mix(0.62, 0.4, k), np: 0.2 - 0.16 * k, cp: 0.3 - 0.3 * k, gy: -0.5, gx: -0.1, la: 0.3 * k, mc: 0.9 * riso, nr: -0.05 + 0.1 * riso, sh: 0.3 * k, h0: "punho", h1: "punho", f0: [0.02, 0.98, 0.72] }]]]) }, w: { ...mundoM(), w0: [[bt[0] - 0.08, bt[1], bt[2]], 1] as [V3, number], w1: [[bt[0] + 0.09, bt[1] + 0.02, bt[2]], 1] as [V3, number] } }; };
  return <Mae at={at as any} t={t} t0={t} cam={cam} q={q} seed={2} vida={0.6} a={() => ({ vida: 0.6, solta: 0.5 })} />; };
export const EleSenta: React.FC<{ t: number; cam: V3; k?: any[]; enc?: number; q?: number; livre?: PoseP; w?: Partial<World>; t0?: number }> = ({ t, cam, k = [], enc = 0, q = 1800, livre = {}, w = {}, t0 = 0 }) => <Vivo d={HEROI_PIJAMA} at={(u) => ({ p: seq(u, [[-9, [F.sorriso, seco, SE, { m0: [-0.05, -0.55, 0.62], m1: [0.0, -0.55, 0.62], h0: "solta", h1: "solta", gx: -0.4, ny: -0.3, np: 0.05, cr: -0.14 * enc, nr: -0.24 * enc, bags: 0.15, ...livre }]], ...k]), w: { ...mundoE(), ...w } })} t={t} t0={t0} cam={cam} q={q} seed={1} />;
/** o amanhecer no degrau: sol baixo a leste, rasante na parede */
export const degrau = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { porta?: number; vista?: number; semBolsa?: boolean; bolsa?: V3; br?: V3 } = {}): SaidaC => { const { porta, vista, semBolsa, bolsa = [-0.98, 0, 0.95], br = [0, 0.35, 0], ...r } = o; return { arte: 2, cam, sol: [38, 7], acesa: 0.35, foco: [0, 0.5, 0.45], faixa: 1.6, boke: 1, sombra: { p: [0, 0.5, 0.4], r: 3.2 }, ...r, nos: <><Frente t={c.t} porta={porta} vista={vista} />{semBolsa ? null : <CaixaFerramenta p={bolsa} r={br} s={1.35} />}{nos}</> }; };
/** ele abre a porta; ela vem subindo, com a bolsa */
const f = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-1.75, 1.05, 3.1], [0.35, 0.78, 0.6], 40], [2.3, [-1.6, 1.0, 2.8], [0.25, 0.75, 0.5], 39, "io"]]), z = 4.6 - 1.25 * c.tt, ph = (4.6 - z) * TURNO.passo, bp: V3 = [0.85, 0.42 + 0.02 * Math.sin(ph * 2), z + 0.05], ab = ease("out", cl((c.tt - 0.1) / 0.5));
  return degrau(c, cam, <><Vivo d={HEROI_PIJAMA} at={(u) => ({ p: seq(u, [[-9, [F.dormindo, seco, { m0: [0.1, 0.55, 0.4], h0: "punho", np: 0.1 }]], [c.t - c.tt + 0.75, [F.alegre, seco, { m0: [0.2, -0.4, 0.4], h0: "aberta", np: -0.12 }], 0.22]]), w: { pos: [0.08, 0.115, 0.12], ry: 0.1, w1: [[0.38, 0.98, 0.02], 0.9] as [V3, number] } })} t={c.t} t0={0} cam={cam.p} q={1400} seed={1} />
    <Mae at={(x) => { const zz = 4.6 - 1.25 * (x - c.t + c.tt); return { p: { ...P0(F.tedio, TURNO.anda((4.6 - zz) * TURNO.passo)), m1: [0.22, -0.92, 0.1], h1: "punho", cr: 0.12 } as any, w: { pos: [0.5, 0, zz], ry: PI, k: KM } }; }} t={c.t} t0={0} cam={cam.p} q={1200} seed={2} a={() => ({ solta: 0.6 })} /></>, { porta: ab, bolsa: [bp[0] - 0.62, bp[1] - 0.3, bp[2]], br: [0.1 * Math.sin(ph), PI / 2, 0], hora: undefined, sol: [38, 3], foco: [0.2, 0.8, 0.8], faixa: 4 } as any); };
/** de tarde: ela apagou na poltrona, de bota no pé; ele para no meio do passo e volta na ponta dos pés */
const g = (c: Ctx): Saida => { const cam = via(c.tt, [[0, [-2.15, 1.05, -0.5], [0.35, 0.86, 0.05], 53], [2.8, [-2.0, 1.03, -0.5], [0.32, 0.86, -0.02], 52, "io"]]), T0 = c.t - c.tt, x = 1.15 - 0.42 * sm(0, 0.7, c.tt) + 0.3 * sm(1.25, 2.2, c.tt), z = 1.32 - 0.35 * sm(0, 0.7, c.tt) + 0.25 * sm(1.25, 2.2, c.tt), anda = sm(1.25, 1.35, c.tt) * (1 - sm(2.15, 2.25, c.tt)), fp = c.tt * 11;
  return { arte: 2, cam, vin: 0.25, ao: 0.25, foco: [0.1, 0.8, -0.8], faixa: 2.4, boke: 0.8, luz: <LuzSalaDia alvo={[0.3, 0.6, 0]} r={2.6} />, nos: <><Sala t={c.t} cam={cam.p} dia chuva={0} semCao hora={16.8} />
    <Mae at={(u) => ({ p: { ...soma(TURNO.espera(0.4 + ((u * 0.9) % 2.3)), {}), ...SENTA, f0: [0.12, 0.1, 0.72], f1: [0.12, 0.06, 0.85], m0: [0.42, -0.62, 0.4], m1: [0.42, -0.62, 0.4], nr: 0.34, np: -0.2, o0: 0, o1: 0, fe: -1, mo: 0.42 + 0.12 * Math.sin(u * 2.2), mw: 0.5 } as any, w: { pos: [0.12, 0.0, -1.06], ry: 0.12, k: KM } })} t={c.t} t0={0} cam={cam.p} q={1800} seed={2} vida={0} a={(u) => ({ vida: 0, solta: 1, bolha: 0.62 + 0.38 * Math.sin(u * 2.2) })} />
    <Vivo d={HEROI} at={(u) => ({ p: seq(u, [[-9, [F.alegre, seco, { m1: [0.4, 0.3, 0.4], h1: "aberta", ny: -0.4 }]], [T0 + 0.55, [F.susto, seco, { ny: -0.75, np: 0, m0: [0.4, -0.1, 0.4], m1: [0.4, -0.1, 0.4], h0: "aberta", h1: "aberta", f0: [0.02, 0.28, 0.35], sh: 0.7 }], 0.12], [T0 + 1.2, [F.shh, seco, { ny: -0.7, m0: [0.5, -0.2, 0.3], m1: [0.5, -0.2, 0.3], f0: [0.02, 0.22 * anda * Math.max(0, Math.sin(fp)), 0.1], f1: [0.02, 0.22 * anda * Math.max(0, -Math.sin(fp)), 0.1], p0: 0.8, p1: 0.8, ag: 0.2 }], 0.2]]), w: { pos: [x, 0, z], ry: PI + 0.35 } })} t={c.t} t0={0} cam={cam.p} q={1200} seed={1} /></> }; };
/** o minuto deles, de frente; no fim ele encosta o ombro */
const h = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.38, 1.0, 3.7], [0.02, 0.64, 0.35], 34], [2.9, [0.25, 0.96, 3.35], [0.02, 0.64, 0.35], 33, "io"]]); return degrau(c, cam, <><Puxa t={c.t} s={c.tt} cam={cam.p} /><EleSenta t={c.t} t0={0} cam={cam.p} enc={sm(1.0, 1.6, c.tt)} /></>); };
/** por trás, de dentro da casa: os dois recortados no sol que nasce */
const h2 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.0, 1.1, -0.95], [0, 0.72, 3], 44], [2.3, [0.0, 1.06, -0.8], [0, 0.72, 3], 44, "io"]]); return degrau(c, cam, <><Puxa t={c.t} s={c.tt + 2.6} cam={cam.p} /><EleSenta t={c.t} cam={cam.p} enc={1} /><Caixa m="madeiraPintada" c="#c78a4e" o={{ em: "#b0763f", ei: 0.45 }} p={[-1.02, 1.2, -0.17]} s={[1.0, 2.8, 0.05]} rd={0.01} /><pointLight position={[-0.5, 1.7, -0.9]} color="#ffcf8f" intensity={2.5} distance={3} decay={1.4} /></>, { sol: [82, 9], porta: 1, exp: 0.95, foco: [0, 0.6, 0.5], faixa: 3, vista: 1 }); };
/** a madeira: duas marcas lado a lado; a mão dele alisa a dele */
/** o degrau gasto, com lugar para dois: dois pombos descem e sentam cada um na sua marca, encostados */
const i1 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.2, 1.16, 2.45], [0.04, 0.16, 0.36], 27], [3.6, [0.06, 0.86, 1.95], [0.02, 0.2, 0.36], 26, "io"]]), T = c.t - c.tt, t2 = W("3.4", "espaço") - T - 0.35;
  const ave = (i: 0 | 1, t0: number, x: number, de: V3) => { const u = cl((c.tt - t0) / 0.7), k = ease("out", u), fim = i ? c.tt - t0 - 1 : c.tt - (t2 + 1), jun = 0.07 * sm(0, 0.5, fim), P: V3 = [x + (i ? -jun : jun), YD, 0.36]; return u <= 0 ? null : u < 1 ? <Voa i={i} p={[mix(de[0], P[0], k), mix(de[1], P[1], k), mix(de[2], P[2], k)]} ry={i ? -0.5 : 0.5} t={c.t} s={0.2} incl={0.5 * (1 - u)} plana={u > 0.8 ? 1 : 0} />
    : <Pombo i={i} p={P} ry={i ? -0.25 : 0.25} t={c.t} s={0.2} pula={c.tt - t0 < 1.05 ? 1 : 0} cab={[0.12 * Math.sin(c.t * 5 + i * 2), (i ? -1 : 1) * 0.55 * sm(0, 0.25, i ? c.tt - t0 - 0.8 : c.tt - t2 - 0.3), 0]} asas={[0.25 * Math.max(0, 1 - (c.tt - t0 - 0.7) * 3), 0]} />; };
  return degrau(c, cam, <>{ave(0, 0.15, XM, [-1.5, 1.2, 1.4])}{ave(1, t2, XE, [1.5, 1.2, 1.3])}</>, { sol: [58, 38], foco: [0, 0.2, 0.42], faixa: 0.6, boke: 1.4, sombra: { p: [0, 0.1, 0.4], r: 1.4 }, bolsa: [-1.6, 0, 0.9] }); };
/** a bolsa: ele calcula, agarra, sobe ele e ela não; ela levanta com dois dedos */
const BP: V3 = [0.05, 0, 1.5];
const j = (c: Ctx): SaidaC => { const T0 = c.t - c.tt, ag = W("3.5", "tenta") - T0 + c.t - c.t, go = W("3.5", "tenta") - 0.1, cam = via(c.tt, [[0, [-0.75, 0.7, 3.75], [0.0, 0.66, 1.4], 39], [2.7, [-0.62, 0.68, 3.55], [0.0, 0.68, 1.4], 38, "io"]]), u = c.t - go, sobe = sm(0.45, 1.0, u), treme = sobe * (1 - sm(1.9, 2.1, u)); void ag;
  return degrau(c, cam, <><Vivo d={HEROI_PIJAMA} at={(q) => ({ p: seq(q, [[-9, [F.desconfia, seco, { np: 0.35, gy: -0.6, m0: [0.3, -0.75, 0.2], m1: [-0.1, 0.12, 0.5], h1: "punho", h0: "punho" }]], [go, [F.forca, seco, { ag: 0.55, cp: 0.5, np: 0.1, h0: "punho", h1: "punho" }], 0.2], [go + 0.45, [F.forca, { ag: 0, cp: 0.62, np: 0.15, f0: [0.12, 0.28, -0.35], f1: [0.2, 0.2, -0.5], hs: 0.06 }], 0.45], [go + 1.75, [F.murcha, seco, { ag: 0.1, cp: 0.4, np: 0.3, tu: -0.6, f0: [0.02, 0, 0], f1: [0.02, 0, 0] }], 0.25]]), w: { pos: [BP[0], 0.26 * treme + 0.012 * treme * Math.sin(q * 60), BP[2] - 0.52], ry: 0, w0: [[BP[0] - 0.06, BP[1] + 0.335, BP[2]], sm(0.05, 0.22, u)], w1: [[BP[0] + 0.06, BP[1] + 0.335, BP[2]], sm(0.05, 0.22, u)] } })} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} /><Puxa t={c.t} s={c.tt} cam={cam.p} q={900} /></>, { bolsa: BP, br: [0, 0, 0], foco: [0, 0.5, 1.3], faixa: 1.5, sombra: { p: [0, 0.5, 1], r: 3.2 } }); };
/** «Ela nem se mexe»: a mãe engancha a alça em dois dedos e sai andando */
const j2 = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-0.95, 0.75, 3.5], [0.0, 0.62, 1.2], 38], [1.2, [-0.95, 0.75, 3.5], [0.0, 0.66, 1.2], 38]]), T0 = c.t - c.tt, up = ease("back", cl((c.tt - 0.42) / 0.3)), y = 0.4 * up; return degrau(c, cam, <><Vivo d={HEROI_PIJAMA} at={(q) => ({ p: seq(q, [[-9, [F.murcha, seco, { ag: 0.15, cp: 0.3, np: 0.15, tu: -0.6, m0: [0.1, -0.5, 0.55], m1: [0.1, -0.5, 0.55], h0: "aberta", h1: "aberta" }]], [T0 + 0.5, [F.espanto, seco, { cp: 0, np: -0.35, gx: 0.4, ny: 0.25, tu: 0 }], 0.16]]), w: { pos: [-0.35, 0, 1.0], ry: 0.15 } })} t={c.t} t0={0} cam={cam.p} q={1600} seed={1} /><Mae at={(q) => ({ p: seq(q, [[-9, [F.tedio, seco, { bags: 0.5, np: 0.12, gy: -0.4, ag: 0.25, cp: 0.3, h1: "pinca" }]], [T0 + 0.42, [F.tedio, { ag: 0.02, cp: 0, np: 0, gy: 0, gx: -0.5, ny: -0.3 }], 0.3]]), w: { pos: [0.62, 0, 1.25], ry: -0.15, k: KM, w0: [[0.3, 0.34 + y, 1.5], 1] as [V3, number] } })} t={c.t} t0={0} cam={cam.p} q={1600} seed={2} vida={0.6} a={() => ({ vida: 0.6, solta: 0.5 })} /></>, { bolsa: [0.28, y, 1.5], br: [0, 0, 0.06 * Math.sin(c.tt * 9) * up], foco: [0.1, 0.7, 1.2], faixa: 1.8, sombra: { p: [0, 0.6, 1.1], r: 3.2 } }); };
/** a mão fecha no colo dele, devagar */
const k1 = (c: Ctx): SaidaC => { const em = W("3.6", "repete") - (c.t - c.tt), u = fecha(c.tt, em), cam = via(c.tt, [[0, [0.62, 0.74, 1.35], [0.24, 0.34, 0.62], 24], [1.6, [0.56, 0.7, 1.25], [0.24, 0.35, 0.62], 23, "io"]]); return degrau(c, cam, <><EleSenta t={c.t} cam={cam.p} enc={1} livre={{ m0: [0.02, -0.7, -0.6] }} /><MaoFecha u={u.u} estala={u.est} p={[0.2, 0.36, 0.72]} q={qMao([0.25, 0.75, 0.55], [-0.2, -0.45, 0.85])} s={0.1} /></>, { sol: [62, 36], foco: [0.22, 0.38, 0.7], faixa: 0.35, boke: 1.8, sombra: { p: [0.2, 0.3, 0.6], r: 1.4 } }); };
/** o minuto volta: a luz desce, a bota volta para o pé; ela recomeça, com um meio sorriso que ele não vê (planta) */
const k2 = (c: Ctx): SaidaC => { const v = ease("io", cl(c.tt / 0.6)), cam = via(c.tt, [[0, [0.2, 0.86, 2.75], [0, 0.52, 0.35], 32], [0.6, [0.35, 0.92, 3.1], [0, 0.52, 0.35], 33, "io"], [1.9, [0.0, 0.84, 2.35], [-0.08, 0.56, 0.35], 30, "io"]]); return degrau(c, cam, <><Puxa t={c.t} s={c.tt < 0.6 ? 6 - 5.2 * v : 0.8 + (c.tt - 0.6)} cam={cam.p} riso={sm(1.05, 1.4, c.tt)} /><EleSenta t={c.t} cam={cam.p} enc={0.4 + 0.6 * sm(0.8, 1.3, c.tt)} /></>, { sol: [mix(46, 36, v), mix(10, 5, v)] }); };
/** «Boa sorte na escola»: o bocejo e a mão no topete */
const l = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.55, 1.0, 2.8], [0.0, 0.86, 0.4], 36], [2.3, [0.5, 0.98, 2.6], [0.0, 0.86, 0.4], 36, "io"]]), T0 = c.t - c.tt, m = sm(0.75, 1.0, c.tt), bag = 0.05 * Math.sin((c.tt - 1.0) * 17) * cl((c.tt - 1.0) * 5) * (1 - sm(1.8, 2.0, c.tt)); return degrau(c, cam, <><Mae at={comFala((q) => ({ p: seq(q, [[-9, [F.dormindo, seco, SM, { mo: 0.75, mw: 0.55, bags: 0.6, np: -0.22, m0: [0.0, -0.4, 0.6] }]], [T0 + 0.7, [F.sorriso, seco, { bags: 0.5, o0: 0.5, o1: 0.5, np: 0.08, ny: 0.45, gx: 0.5, gy: -0.1, mo: 0.02, h1: "aberta" }], 0.25]]), w: { ...mundoM(), w1: [[XE - 0.02 + bag, 0.93, 0.42], m] as [V3, number] } }), A("3.7") - 0.04, W("3.7", "ela") - 0.06)} t={c.t} t0={0} cam={cam.p} q={1800} seed={2} vida={0.6} a={() => ({ vida: 0.6, solta: 0.6 })} /><EleSenta t={c.t} cam={cam.p} enc={1} k={[[T0 + 0.98, [F.alegre, seco, { np: 0.22, hs: 0.1, nr: 0.1, o0: 0.05, o1: 0.05, tu: -0.5 }], 0.14]]} /></>); };
/** «Você vai precisar»: no portão, de mochila, olho apertado para a frente */
const m = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.5, 0.82, 6.0], [0, 0.92, 4.2], 34], [1.6, [0.4, 0.8, 5.7], [0, 0.95, 4.2], 30, "io"]]), T0 = c.t - c.tt; return degrau(c, cam, <Vivo d={HEROI} at={(q) => ({ p: seq(q, [[-9, [F.neutro, seco, { np: 0, m0: [-0.05, -0.18, 0.4], m1: [-0.05, -0.18, 0.4], h0: "punho", h1: "punho" }]], [T0 + 0.35, [F.determinado, seco, { o0: 0.45, o1: 0.45, np: 0.06, sh: 0.2 }], 0.2]]), w: { pos: [0, 0, 4.2], ry: 0.1 } })} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} />, { sol: [40, 14], porta: 0.6, foco: [0, 1, 4.3], faixa: 1, boke: 1.5, sombra: { p: [0, 0.8, 4.2], r: 3 }, bolsa: [-0.9, 0, 0.9] }); };

const LONGE3 = ["lago", "casa-dele", "transito", "mercado", "teatro", "praca", "soltos", "estacao-plataforma", "vida"];
/** noite: a avenida e a ponte ficam; manhã: só a rua da casa */
export const NOITE: any = { cidade: true, hora: 3, semGente: NINGUEM, sem: [...LONGE3, "casa", "escola", "passeio-leste"] }, MANHA: any = { cidade: true, hora: 6.3, lugar: CASA, sem: [...LONGE3, "avenida", "ponte", "escola", "passeio-leste"], semGente: ["casa"], some: ["mae"] };
export const CENA03 = cena([["3a", A("3.1"), a, NOITE], ["3b", W("3.1", "Poste") - 0.1, b, { ...NOITE, lugar: ancora([-135, 2.6, 5.2], 0) }], ["3c", W("3.1", "ponte") - 0.06, cc, { ...NOITE, lugar: ancora(MP, 0), some: ["mae"] }], ["3d", W("3.1", "sino") - 0.06, d as any], ["3e", W("3.1", "Agora") - 0.12, e, { ...NOITE, lugar: TORRE, sem: [...LONGE3, "casa", "ponte"] }], ["3f", A("3.2") - 0.12, f, { ...MANHA, hora: 6.0 }], ["3g", W("3.2", "Quando", 1) - 0.1, g as any], ["3h", A("3.3") - 0.12, h, MANHA], ["3h2", W("3.3", "no") - 0.12, h2, MANHA], ["3i", A("3.4") - 0.12, i1, MANHA], ["3j", A("3.5") - 0.12, j, MANHA], ["3j2", A("3.5") + 3.95, j2, MANHA], ["3k1", A("3.6") - 0.1, k1, MANHA], ["3k2", W("3.6", "minuto") + 0.12, k2, MANHA], ["3l", A("3.7") - 0.12, l, MANHA], ["3m", A("3.8") - 0.12, m, { ...MANHA, hora: 6.9, atraso: 1.5 }]]);
void B; void M; void Z; void RR;
