// 2 · Sala, a noite anterior ao dia um · e o corredor, a câmera que volta na última cena (`CAM_CORREDOR`). ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { PONTOS } from "../cidade/pontos";
import { DUDA, HEROI, LIA } from "../elenco/gente";
import { VOCE } from "../elenco/heroi";
import { IRMA } from "../elenco/lia";
import { FILA } from "../elenco/duda";
import { TURNO } from "../elenco/mae";
import { MochilaLia } from "../elenco/objetos";
import { Mae } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { Corredor, LuzCorredor } from "../pecas/casa/corredor";
import { Caixa, P, superficie } from "../pecas/formas";
import { CE } from "../pecas/quarto/medidas";
import { retalhosT } from "../pecas/quarto/cama-dele";
import { mat } from "../pecas/materia";
import * as THREE from "three";
import { Sofa } from "../v4/gente-fila";
import { Lancheira } from "../pecas/parque/serio";
import { Dir } from "../v4/luz";
import { Pele, Plano13, cena, entre, fala, naSala, noQuarto } from "./util";

/** o sofá da sala, no lugar da poltrona; ele com 8 anos */
export const SOFA: V3 = [-0.12, 0, -1.08], K = 0.5;
export const OSofa: React.FC = () => <Sofa p={SOFA} s={1.05} c="#e8785f" d="#b8503f" />;
/** deitado de costas, a cabeça para −x (esquerda da tela): `p` = onde fica o quadril, já na altura do colchão */
export const Deitado: React.FC<{ d?: any; p: V3; ry?: number; rz?: number; /** cabeça mais alta que o quadril */ inc?: number; at: (u: number) => any; t: number; cam: V3; k?: number; q?: number; seed?: number }> = ({ d = HP, p, ry = PI / 2, rz = 0, inc = 0, at, t, cam, k = K, q = 1024, seed = 1 }) => <group position={p} rotation={[0, 0, -inc]}><group rotation={[0, ry, rz]}><Vivo d={d} at={(u) => ({ p: at(u), w: { pos: [0, -0.5 * k, 0], ry: 0, k } })} t={t} t0={0} cam={cam} q={q} seed={seed} semMola vida={0.4} /></group></group>;
/** virado para nós: `ny` negativo traz o rosto para a câmera; `rz` rola o corpo para o lado dela */
const DEITA = { fx: -PI / 2, np: 0.12, ag: 0, tu: 2.1, m0: [0.24, -0.88, 0.12] as V3, m1: [0.12, -0.8, 0.16] as V3, h0: "solta" as const, h1: "solta" as const, f0: [0.08, 0, 0.05] as V3, f1: [0.08, 0, 0.05] as V3, p0: 0.6, p1: 0.6 };
const DOBRA = { f0: [0.08, 0.2, 0.34] as V3, f1: [0.08, 0.12, 0.42] as V3, p0: 0.3, p1: 0.3, m0: [0.02, -0.5, 0.42] as V3, m1: [-0.06, -0.42, 0.5] as V3 };
const FINGE = { ...F.dormindo, mo: 0, mc: 0.35, mw: 0.42, b0: -0.12, b1: -0.12 };
const C2 = fala("02c", 1) - 0.12, NO_SOFA: V3 = [SOFA[0] + 0.14, 0.62, SOFA[2] + 0.12], INC = 0.22;
/** a coberta que ele arrasta: faixa de pano no chão, com ondinha */
export const Arrasta: React.FC<{ p: V3; ry?: number; L?: number; c?: string }> = ({ p, ry = 0, L = 1.15, c = "#6f8fe0" }) => <group position={p} rotation={[0, ry, 0]}><P geo={superficie("tp13-arrasta", (u, v) => [(u - 0.5) * (0.34 + 0.42 * v), 0.42 * Math.pow(1 - v, 3) + 0.018 + 0.03 * Math.abs(Math.sin(v * 11 + u * 3)) + 0.012 * Math.sin(u * 17), -v * L], 26, 40, 0.012)} m="toalha" c={c} /></group>;

const p02a = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [mix(-0.75, -0.6, cl(tt / 4)), 1.12, 0.62], l: [-0.42, 0.7, -1.02], fov: 34 };
  return naSala(c, cam, <><OSofa /><Deitado p={NO_SOFA} inc={INC} rz={0.45} t={tt} cam={cam.p} q={1400} at={(u) => seq(u, [[0, [FINGE, DEITA, DOBRA, { ny: -0.6 }]], [1.1, [{ mc: 0.8, b0: 0.15, b1: 0.15 }], 0.3], [1.9, [{ mc: 0.35, b0: -0.12, b1: -0.12 }], 0.2]])} /></>, { foco: [-0.5, 0.75, -0.95], faixa: 0.9, boke: 1.6 }); };
/** de dia, na rua: a Lia de cinco anos leva as duas mochilas e assobia; ele leva a lancheira */
export const RUA_ESCOLA = { cam: { p: [-152.2, 1.25, -53.4], l: [-147.6, 0.72, -57.6], fov: 40 } as Cam, de: [-150.6, 0, -57.2] as V3 };
const LANCHE = 0;
const rua02 = (c: Ctx, cam: Cam, perto: boolean): SaidaC => { const v = 0.62, dt = perto ? 0 : 2.0, tt = c.tt + dt, x = (d: number) => RUA_ESCOLA.de[0] + d + v * tt, z = RUA_ESCOLA.de[2];
  const lia = (u: number) => ({ p: P0({ ...IRMA.anda(v * (u + dt) * IRMA.passo), mo: 0.14, mr: 1, mw: 0.3, np: -0.12, cp: 0.12 }), w: { pos: [x(1.35), 0, z] as V3, ry: PI / 2 - 0.45, k: 0.37 } }), ele = (u: number) => ({ p: P0({ ...VOCE.anda(v * (u + dt) * VOCE.passo), ...F.dor, o0: 0.35, o1: 0.35, mo: 0.25 + 0.1 * Math.sin(u * 7), cp: 0.36, np: 0.12, sweat: 0.8, line: 0, m0: [-0.05, -0.75, 0.42], m1: [-0.05, -0.75, 0.42], h0: "punho", h1: "punho" }), w: { pos: [x(0.35), 0, z + 0.1] as V3, ry: PI / 2 - 0.45, k: K } });
  return { arte: 2, cam, foco: [x(perto ? 0.35 : 0.9), 0.7, z], faixa: 3, nos: <>{perto ? null : <Vivo d={LIA} at={lia} t={c.tt} t0={0} cam={cam.p} q={900} seed={3} costas={<><MochilaLia pula={Math.abs(Math.sin(tt * 6))} /><group position={[0, 0.34, -0.2]} scale={1.15}><MochilaLia pedras={0} /></group></>} />}<Vivo d={HEROI} at={ele} t={c.tt} t0={0} cam={cam.p} q={1200} seed={1} /><Lancheira i={LANCHE} semEtiqueta p={[x(0.35) + 0.24, 0.3 + 0.012 * Math.abs(Math.sin(tt * 5)), z + 0.24]} r={[0, 0.7, 0]} s={0.85} />
    {perto ? null : <Vivo d={DUDA} at={(u) => ({ p: P0({ ...FILA.anda(0.9 * u * FILA.passo), ny: mix(0.85, 1.25, sm(1.2, 2.6, u)), gx: 0.35, mo: 0.03 /* passa olhando para ele: virada para a casa, o cabelo tapava o rosto todo */ }), w: { pos: [x(2.9) - 1.5 * u, 0, z - 0.9] as V3, ry: -PI / 2 + 0.35, k: 0.48 } })} t={c.tt} t0={0} cam={cam.p} q={768} seed={5} />}</> }; };
const p02b = (c: Ctx): SaidaC => { const x = RUA_ESCOLA.de[0] + 0.35 + 0.62 * c.tt; return rua02(c, { p: [x + 1.35, 0.85, -55.35], l: [x + 0.02, 0.68, -57.1], fov: 33 }, true); };
const p02b2 = (c: Ctx): SaidaC => { const x = RUA_ESCOLA.de[0] + 0.62 * (c.tt + 2), a = ease("io", cl(c.tt / 0.9)); return rua02(c, { p: [x + 2.1 + 0.3 * a, 0.88, -54.15], l: [x + mix(0.45, 0.95, a), 0.84, -57.2], fov: 34 }, false); };
/** a sala inteira, ele sozinho no sofá grande demais: ouve a chave, ajeita o corpo e ronca de mentira */
const p02c0 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [1.75 - 0.06 * tt, 1.62, 1.35], l: [-0.35, 0.62, -0.95], fov: 38 }, ronca = 0.5 + 0.5 * Math.sin((tt - 1.1) * 3.4);
  return naSala(c, cam, <><OSofa /><Deitado p={NO_SOFA} inc={INC} rz={0.45} t={tt} cam={cam.p} q={1100} at={(u) => ({ ...seq(u, [[0, [F.neutro, DEITA, DOBRA, { ny: -0.3, o0: 1, o1: 1, gx: 0.6 }]], [0.55, [F.espanto, { mo: 0.08, ny: 0.1, np: 0.35 }], 0.08], [0.85, [FINGE, DEITA, DOBRA, { ny: -0.6 }], 0.1, "back"]]), ...(u > 1.05 ? { mo: 0.05 + 0.4 * ronca, mr: 0.8, mw: 0.35, cp: 0.06 * ronca } : {}) })} /></>, { foco: [-0.4, 0.75, -0.9], faixa: 1.6 }); };
/** o olho abre um milímetro: a sombra dela veio */
const p02c = (c0: Ctx): Saida => { const c = { ...c0, tt: c0.tt + C2, d: c0.d + C2 }, { tt } = c, f = fala("02c", 1), cam: Cam = { p: [-0.5, 1.5, -0.05], l: [-0.56, 0.78, -0.98], fov: 33 }, sombra = sm(f + 0.35, f + 0.9, tt);
  return naSala(c, cam, <><OSofa /><Deitado p={NO_SOFA} inc={INC} rz={0.45} t={tt} cam={cam.p} q={1800} at={(u) => seq(u, [[0, [FINGE, DEITA, DOBRA, { ny: -0.55 }]], [f + 0.1, [{ o0: 0.42, fe: 0, gx: 0.7 }], 0.1], [f + 0.72, [{ o0: 0, fe: -1, mc: 0.7 }], 0.06]])} /><mesh position={[0.35 - 0.6 * sombra, 1.3, 0.35]} castShadow><sphereGeometry args={[0.24, 20, 14]} /><meshBasicMaterial colorWrite={false} depthWrite={false} /></mesh></>, { ab: 1 - 0.35 * sombra, foco: [-0.55, 0.75, -0.95], faixa: 0.5, boke: 2 }); };

/** O CORREDOR: a câmera de 02d, 02g e 20e. Ela vem da sala (z baixo não: do fundo) até nós */
export const CAM_CORREDOR: Cam = { p: [0.12, 0.92, 7.55], l: [0, 0.74, 3.2], fov: 33 };
/** o que se vê pela porta do fundo: a sala no escuro, a janela com lua e o sofá de onde ela o tirou */
const SalaLonge: React.FC = () => <group><Caixa p={[0, 1.35, -1.55]} s={[5, 2.7, 0.08]} m="parede" c="#5a6cb4" /><Caixa p={[0, -0.03, 0.7]} s={[5, 0.05, 4.4]} m="madeira" c="#7a5a52" />
  <group position={[0.16, 1.32, -1.5]}><mesh><planeGeometry args={[0.86, 0.98]} /><meshBasicMaterial color="#8fb4ff" /></mesh><mesh position={[0.16, 0.2, 0.004]}><circleGeometry args={[0.13, 32]} /><meshBasicMaterial color="#fff6d8" /></mesh>{[[0, 0.51, 0.98, 0.06], [0, -0.51, 0.98, 0.07], [-0.46, 0, 0.06, 1.0], [0.46, 0, 0.06, 1.0], [0, 0, 0.035, 0.96], [0, 0, 0.86, 0.035]].map(([x, y, w, h], i) => <Caixa key={i} p={[x, y, 0.03]} s={[w, h, 0.05]} m="madeiraPintada" c="#e9dfff" />)}</group>
  <Caixa p={[0, 0.24, -0.75]} s={[1.7, 0.4, 0.7]} rd={0.1} m="algodao" c="#e8785f" /><Caixa p={[0, 0.55, -1.08]} s={[1.7, 0.72, 0.22]} rd={0.1} m="algodao" c="#d8644e" /></group>;
export const noCorredor = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida> = {}): Saida => ({ arte: 2, vin: 0.35, ao: 0.25, cam, luz: <><Pele x={1.05} q={0.4} k={0.9} de={[0.4, 1.9, 9.4]} /><hemisphereLight args={["#8d9cf0", "#4c4090", 0.55]} /><Dir dir={[0.25, 0.9, 1]} alvo={cam.l} c="#ffdcb8" i={0.75} r={3} far={14} /><LuzCorredor noite fresta={0.2} /></>, nos: <><SalaLonge /><Corredor t={c.t} sem="fundo" />{nos}</>, ...o });
/** ela com ele no colo: um braço embaixo, outro atrás. `z` = onde ela está; ele atravessado, de olho fechado, sorrindo para nós */
export const NoColoDela: React.FC<{ z: number; t: number; cam: V3; fase: number; k?: number; d?: any; cara?: any; x?: number }> = ({ z, t, cam, fase, k = K, d = HP, cara = {}, x = 0 }) => { const by = 0.018 * Math.abs(Math.sin(fase));
  return <><Mae at={() => ({ p: P0({ ...TURNO.anda(fase), ...F.sorriso, np: 0.16, nr: 0.18, gy: -0.5, h0: "aberta", h1: "aberta", cp: -0.12 }), w: { pos: [x, 0, z], ry: 0, w0: [[x - 0.04, 0.78 + by, z + 0.72], 1], w1: [[x + 0.17, 0.69 + by, z + 0.67], 1] } })} t={t} t0={0} cam={cam} q={900} seed={2} />
    <Deitado d={d} p={[x + 0.13, 0.76 + by, z + 0.44]} inc={0.55} ry={PI / 2 - 0.4} rz={0.5} t={t} cam={cam} k={k} q={1200} at={() => ({ ...seq(0, [[0, [FINGE, DEITA, { ny: -0.7, mc: 0.9, m0: [0.02, -0.5, 0.42], m1: [-0.2, -0.4, 0.45] }]]]), f0: [0.08, 0.1, 0.42 + 0.05 * Math.sin(fase)], f1: [0.08, 0.1, 0.38 - 0.05 * Math.sin(fase)], ...cara })} /></>; };
/** quatro noites, a mesma câmera */
const p02d = (c: Ctx): Saida => { const n = Math.min(3, Math.floor(c.tt / (c.d / 4))), u = c.tt - (n * c.d) / 4, z = 3.3 + 0.85 * n * 0.35 + 0.62 * u; return noCorredor(c, CAM_CORREDOR, <NoColoDela key={n} z={z} t={c.tt} cam={CAM_CORREDOR.p} fase={z * 5.4 + n} x={0.03 * (n % 2 ? 1 : -1)} />, { foco: [0, 0.9, z + 0.4], faixa: 1.6 }); };
const JUNTO: V3 = [0.17, 0, -0.36];
/** um braço, outro braço; e as costas estalam. O olho dele abre antes do dela */
const p02e = (c: Ctx, k = 0): Saida => { const { tt } = c, f = c.d - 1.15, cam: Cam = [{ p: [-1.5, 1.12, 0.62], l: [-0.2, 0.94, -0.72], fov: 40 }, { p: [-1.02, 1.42, 0.12], l: [-0.3, 0.78, -0.96], fov: 36 }, { p: [-1.3, 1.06, 0.72], l: [-0.12, 1.0, -0.68], fov: 36 }][k] as Cam, est = sm(f, f + 0.08, tt), sobe = 0.12 * sm(f - 0.7, f - 0.05, tt) * (1 - 0.7 * est);
  return naSala(c, cam, <><OSofa /><Mae at={(u) => ({ p: seq(u, [[0, [F.sorriso, { ag: 0.32, pit: 0.42, np: 0.2, gy: -0.6, m0: [0.2, -0.5, 0.5], m1: [0.2, -0.5, 0.5], h0: "aberta", h1: "aberta" }]], [f - 0.75, [F.forca, { line: 0, ag: 0.26, pit: 0.36, np: 0.18, gy: -0.6 }], 0.3], [f + 0.02, [F.dor, { cp: -0.28, pit: 0.24, np: -0.25, tears: 0 }], 0.08]]), w: { pos: JUNTO, ry: PI + 1.1, w0: [[-0.26, 0.62 + sobe, -0.9], sm(0.5, 0.95, u)], w1: [[0.22, 0.6 + sobe, -0.92], sm(1.3, 1.75, u)] } })} t={tt} t0={0} cam={cam.p} q={1200} seed={2} />
    <Deitado p={[NO_SOFA[0], NO_SOFA[1] + sobe, NO_SOFA[2]]} inc={INC} t={tt} cam={cam.p} q={1200} at={(u) => seq(u, [[0, [FINGE, DEITA, { ny: -0.75 }]], [f - 0.02, [F.espanto, { mo: 0.1, gx: 0.4 }], 0.06]])} /></>, { foco: [-0.4, 0.85, -0.8], faixa: 1.4, tremor: tremor(tt, [[f, 0.02]]) }); };
const p02f = (c: Ctx): Saida => { const { tt } = c, f2 = fala("02f") + 1.35, cam: Cam = { p: [0.1, 0.92, 1.5], l: [0.02, 0.78, -0.4], fov: 42 };
  return naSala(c, cam, <><OSofa /><Mae at={(u) => ({ p: seq(u, [[0, [F.dor, { tears: 0, line: 0, ag: 0.62, cp: 0.2, m1: [0.3, -0.5, -0.45], h1: "aberta", m0: [0.2, -0.3, 0.6], h0: "aberta" }]], [0.35, [F.sorriso, { o0: 0.7, o1: 0.7, gy: 0, np: 0.05, bags: 0.4 }], 0.3], [f2, [F.sorriso, { o0: 0.6, o1: 0.6, a0: 0.5, a1: 0.5, nr: 0.14 }], 0.3]]), w: { pos: [0.46, 0, -0.3], ry: -0.85, w0: [[-0.12, 0.8, -0.18], 0.9 * sm(0.5, 0.9, u)] } })} t={tt} t0={0} cam={cam.p} q={1400} seed={2} />
    <Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.espanto, B.pe, { mo: 0, gx: 0.5, tu: 0.8 }]], [0.7, [F.neutro, { gx: 0.5, gy: 0.1 }], 0.2], [f2 + 0.25, [F.murcha, { mc: -0.3, gy: -0.7, np: 0.2, sh: -0.2 }], 0.35]]), w: { pos: [-0.32, 0, -0.22], ry: 0.75, k: K } })} t={tt} t0={0} cam={cam.p} q={1400} seed={1} /></>, { foco: [0, 0.9, -0.2], faixa: 1.4 }); };
/** ele vai sozinho pelo mesmo corredor, e o cobertor atrás, feito um rabo */
const p02g = (c: Ctx): Saida => { const z = 3.5 + 0.55 * c.tt, fase = z * VOCE.passo; return noCorredor(c, CAM_CORREDOR, <><Vivo d={HP} at={() => ({ p: P0({ ...VOCE.anda(fase), ...F.murcha, mc: -0.5, np: 0.28, gy: -0.6, sh: -0.3, tu: 1, m1: [0.1, -0.7, -0.35], h1: "punho" }), w: { pos: [0, 0, z], k: K } })} t={c.tt} t0={0} cam={CAM_CORREDOR.p} q={1200} seed={1} /><Arrasta p={[0.14, 0, z - 0.1]} /></>, { foco: [0, 0.8, z], faixa: 1.6 }); };
const CAMA: V3 = [CE.p[0] - 0.12, CE.y + 0.14, CE.p[2] + 0.08];
/** altura da coberta por cima dele: sobe no peito e nas pernas, assenta depois do pé */
const altoCob = (x: number) => 0.3 * sm(-0.42, -0.3, x) * (1 + 0.12 * sm(0, 0.15, x)) * (1 - 0.85 * sm(0.24, 0.46, x)) + 0.02;
const Coberta: React.FC = () => <P geo={superficie("tp13-cob2", (u, v) => { const x = -0.36 + 1.26 * v, a = (u - 0.5) * 2, corpo = Math.exp(-Math.pow(Math.abs(a) / 0.5, 3)) * altoCob(x); return [x, 0.03 + corpo + 0.012 * Math.sin(v * 19 + a * 5) * (0.4 + v) - 0.42 * Math.pow(Math.max(0, Math.abs(a) - 0.72) / 0.28, 1.4), a * 0.62]; }, 56, 72, 0.014)} p={[CE.p[0], CE.y, CE.p[2] + 0.04]} m={mat("algodao", "#ffffff", { map: retalhosT(), uv: [1.24, 1.26], varia: 0.08, gasto: 0.06, lado: THREE.DoubleSide })} />;
const Q = { cama: { semCob: true }, abreCort: 0.5, luar: 0.35 } as any, PORTA: V3 = [-2.28, 0, 0.72];
const Dele: React.FC<{ t: number; cam: V3; at: (u: number) => any; q?: number }> = (a) => <><Deitado p={CAMA} {...a} /><Coberta /></>;
const p02h = (c: Ctx, k = 0): Saida => { const { tt } = c, f = fala("02h", 1), cam: Cam = k ? { p: [0.55, 1.2, 1.2], l: [-1.75, 0.92, -0.2], fov: 38 } : { p: [-1.02, 1.2 - 0.02 * tt, 0.02], l: [-1.98, 0.95, -1.18], fov: 34 };
  return noQuarto(c, cam, <><Dele t={tt} cam={cam.p} at={(u) => seq(u, [[0, [F.neutro, DEITA, { ny: -0.7, np: 0.35, gx: -0.4, gy: 0.2, a0: 0.3, a1: 0.3 }]], ...fala8(u)])} /><Mae at={(u) => ({ p: seq(u, [[0, [F.neutro, { np: 0.1 }]], [0.5, [F.neutro, { ny: 0.5, gx: 0.5 }], 0.3], [f + 0.1, [F.neutro, { ny: 0.35, np: -0.2, gx: -0.3, gy: 0.5, o0: 0.75, o1: 0.75 }], 0.4]]), w: { pos: PORTA, ry: PI / 2 - 0.1 } })} t={tt} t0={0} cam={cam.p} q={1024} seed={2} /></>, { q: Q, foco: k ? [-1.9, 1, 0.1] : [-1.95, 0.95, -1.15], faixa: k ? 3 : 0.8 }); };
/** boca de quem fala baixinho, nas duas frases da pergunta */
const fala8 = (_u: number): any[] => [0.15, 0.38, 0.75, 1.0, 1.24, 1.5, 1.78, 2.0].flatMap((q, i) => [[q, [{ mo: 0.12 + 0.12 * (i % 3), mw: 0.35 }], 0.07], [q + 0.12, [{ mo: 0.04 }], 0.07]]).concat([[2.25, [{ mo: 0 }], 0.1]] as any);
/** só o rosto dela */
const p02i = (c: Ctx): Saida => { const { tt } = c, f = fala("02i") + 1.0, cam: Cam = { p: [-1.25, 1.36, 0.95 - 0.03 * tt], l: [-2.28, 1.36, 0.72], fov: 30 };
  return noQuarto(c, cam, <Mae at={(u) => ({ p: seq(u, [[0, [F.neutro, { np: -0.08, gx: -0.5, gy: 0.3, o0: 0.8, o1: 0.8 }]], [f, [F.neutro, { gx: 0.3, gy: -0.3, o0: 0.72, o1: 0.72, mc: 0.15, a0: 0.5, a1: 0.5, np: 0.06 }], 0.4]]), w: { pos: PORTA, ry: PI / 2 + 0.15 } })} t={tt} t0={0} cam={cam.p} q={2000} seed={2} />, { q: Q, foco: [-2.2, 1.36, 0.72], faixa: 0.6, boke: 2 }); };
/** a mão alisa a coberta uma vez a mais do que precisa */
const p02j = (c: Ctx, k = 1): Saida => { const { tt } = c, f = fala("02j", 1), cam: Cam = !k ? { p: [-0.5, 1.72, -1.56], l: [-1.83, 0.92, -0.82], fov: 40 } : { p: [-0.02, 1.86, -0.78], l: [-1.8, 0.92, -0.78], fov: 38 }, vai = kf(tt, [[0, 0], [0.7, 0], [1.3, 1], [1.7, 0], [2.4, 1], [f + 1.2, 1], [f + 1.7, 0], [f + 2.6, 1]]);
  return noQuarto(c, cam, <><Dele t={tt} cam={cam.p} q={1600} at={(u) => seq(u, [[0, [F.neutro, DEITA, { ny: -0.35, np: 0.75, gx: -0.4, gy: 0.2, o0: 0.75, o1: 0.75, m0: [0.16, -0.95, -0.08], m1: [0.16, -0.95, -0.08] }]], [f + 0.6, [{ o0: 1, o1: 1, gx: -0.5, gy: 0.5, a0: 0.4, a1: 0.4 }], 0.3]])} />
    <Mae at={(u) => ({ p: seq(u, [[0, [F.sorriso, { ag: 0.5, pit: 0.3, np: 0.25, gy: -0.6, o0: 0.6, o1: 0.6 }]], [f, [F.neutro, { mc: 0.2, a0: 0.55, a1: 0.55, o0: 0.65, o1: 0.65, gy: -0.7 }], 0.4]]), w: { pos: [-1.72, 0, -0.22], ry: PI - 0.95, w1: [[mix(-1.46, -1.14, vai), CE.y + 0.08 + altoCob(mix(0.02, 0.34, vai)), -0.98], 1] } })} t={tt} t0={0} cam={cam.p} q={1200} seed={2} /></>, { q: Q, foco: [-1.9, 0.9, -1.1], faixa: 1.4, boke: 1.4 }); };
const RUA02: Partial<Plano13> = { cidade: true, hora: 7.3, some: ["lia"], semGente: ["casa"] };
/** corte dentro do plano: a mesma ação, outra câmera, sem voltar no tempo */
const corta = (f: (c: Ctx, k?: number) => Saida, em: number, k = 1) => (c: Ctx): Saida => f({ ...c, tt: c.tt + em, d: c.d + em }, k);
const DE = entre("02e", "02f"), E1 = 1.25, E2 = E1 + 1.45, H2 = fala("02h", 1) - 0.5, J2 = fala("02j", 1) - 0.1;
/** o plano `02e` mede o estalo pelo fim: cada corte diz quanto falta para o fim da frase */
const inteiro = (f: (c: Ctx, k?: number) => Saida, ate: number, k: number) => (c: Ctx): Saida => f({ ...c, d: c.d + ate }, k);
export const CENA02: Plano13[] = cena([["02a", p02a], ["02b", p02b, RUA02], ["02b.2", p02b2, { ...RUA02, em: 2.0 }], ["02c", p02c0], ["02c.2", p02c, { em: C2 }], ["02d", p02d], ["02e", inteiro(p02e, DE - E1, 0)], ["02e.2", inteiro(corta(p02e, E1, 1), DE - E2, 1), { em: E1 }], ["02e.3", corta(p02e, E2, 2), { em: E2 }], ["02f", p02f], ["02g", p02g], ["02h", p02h], ["02h.2", corta(p02h, H2), { em: H2 }], ["02i", p02i], ["02j", (c) => p02j(c, 0)], ["02j.2", corta(p02j, J2), { em: J2 }]]);
void ease; void rnd; void M;
