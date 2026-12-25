// 13 · A descrição (552,46 a 637,14): a cena forte. O cachorro se monta com palavras, no silêncio. ESBOÇO
// Os dois de perfil: ele (cachorro) vem da esquerda, do rabo para o focinho; o menino sentado à direita, de frente para o lugar vazio.
import React from "react";
import { naCama } from "./cena05";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, sm } from "../v4/num";
import { P0, both, fala } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { Quase } from "../pecas/cachorro/quase";
import { TenisNovo } from "../pecas/oficio/tenis";
import { Parte, SO_RABO } from "./cena12";
import { AVESSO, CHAO_Y, NOCHAO, cena, noBranco, noQuarto } from "./util";

export const SQ = 0.72, CAO: V3 = [-0.25, 0, 0], ELE: V3 = [1.3, CHAO_Y, 0];
const nasce = (T: number, a: number, d = 1.3) => cl((T - a) / d);
/** quanto de cada parte já voltou no segundo T do filme. A foto errada (focinho marrom) é outra camada */
export const quanto = (T: number): Record<string, number> => { const cara = nasce(T, 591.3, 1.5) * (1 - 0.55 * sm(607.2, 609.6, T)) + 0.55 * sm(607.2, 609.6, T) * sm(626.6, 628.2, T); return { corpo: nasce(T, 565.7, 1.7), coleira: nasce(T, 566.9, 0.5), "pata-2": nasce(T, 569.9, 0.9), "pata-3": nasce(T, 570.6, 0.9), "pata-0": nasce(T, 571.2, 0.9), "pata-1": nasce(T, 571.35, 0.9), "orelha-0": nasce(T, 576.1, 0.9), "orelha-1": nasce(T, 577.6, 0.8), cabeca: cara, focinho: cara, "olho-0": T > 628.6 ? 1 : 0, "olho-1": T > 628.6 ? 1 : 0 }; };
type G = { rabo?: number; f?: any; cab?: V3; ore?: [number, number]; idade?: any };
const Cao: React.FC<{ T: number; g?: G; so?: Record<string, number> }> = ({ T, g, so }) => <Parte partes={{ ...SO_RABO, ...(so ?? quanto(T)) }} p={CAO} ry={PI / 2} s={SQ} t={T} q={{ rabo: 0.7, ...g }} />;
/** ele sentado, de frente para o lugar do cachorro; `caras` = seq; fala com a voz do filme entre `diz` */
const Ele: React.FC<{ c: Ctx; cam: Cam; caras: any[]; diz?: [number, number]; q?: number; sat?: number }> = ({ c, cam, caras, diz, q = 1024 }) => <Vivo d={AVESSO} {...fala((u) => ({ p: seq(u, caras.map((k, i) => (i ? k : [k[0], [...(Array.isArray(k[1]) ? k[1] : [k[1]]), NOCHAO, COLO]])) as any), w: { pos: ELE, ry: -PI / 2 } }), c, diz)} cam={cam.p} q={q} seed={1} />;
const COLO = { m0: [0.02, -0.72, 0.42] as V3, m1: [0.02, -0.72, 0.42] as V3, h0: "solta" as const, h1: "solta" as const };
const doisP: Cam = { p: [0.5, 0.78, 3.7], l: [0.5, 0.56, 0], fov: 34 };
const dois = (k: number, dz = 0): Cam => ({ p: [mix(0.5, 0.62, k), mix(0.78, 0.74, k), mix(3.7, 2.3, k) - dz], l: [mix(0.5, 0.6, k), mix(0.56, 0.66, k), 0], fov: 34 });
const deleP: Cam = { p: [0.12, 0.74, 0.62], l: [1.22, 0.76, -0.02], fov: 34 }, caoP: Cam = { p: [1.0, 0.98, 0.66], l: [0.3, 0.76, 0], fov: 36 };
const o = (cam: Cam, foco: V3, x: Partial<Saida> = {}) => ({ foco, faixa: 1.4, boke: 1.6, r: 2.6, alvo: [0.5, 0.4, 0] as V3, sat: 0.02, chao: { margem: -2.6 }, ...x });
const plano = (cam: (c: Ctx) => Cam, caras: any[], g: (c: Ctx) => G = () => ({}), x: { diz?: [number, number]; foco?: V3; o?: Partial<Saida>; so?: (T: number) => Record<string, number>; mais?: (c: Ctx) => React.ReactNode } = {}) => (c: Ctx): Saida => { const k = cam(c); return noBranco(k, <><Cao T={c.t} g={g(c)} so={x.so?.(c.t)} /><Ele c={c} cam={k} caras={caras} diz={x.diz} />{x.mais?.(c)}</>, o(k, x.foco ?? [0.7, 0.7, 0], x.o)); };

const p13a = plano((c) => dois(0, 0.05 * c.tt), [[0, [F.triste, { np: 0.2 }]], [2.8, [F.triste, { np: 0.42, gy: -0.8 }], 0.4]], (c) => ({ rabo: mix(0.7, 0.25, sm(0.5, 4, c.tt)) }));
const p13b = plano(() => deleP, [[0, [F.murcha, { np: 0.35 }]], [1.0, [F.determinado, { np: 0, cp: -0.08, sh: 0.2 }], 0.3], [2.4, [F.neutro, { np: -0.04 }], 0.2]], () => ({ rabo: 0.4 }), { diz: [560.5, 562], foco: [1.25, 0.75, 0] });
/** a mancha de giz: a cor errada nem gruda */
const p13c = plano(() => dois(0.1), [[0, F.neutro], [0.35, [F.vergonha, { nr: 0.12 }], 0.15]], () => ({ rabo: 0.3 }), { mais: (c) => { const u = c.tt, q = u * u * 0.9; return <mesh position={[-0.1, Math.max(0.02, 0.62 - q), 0.05]} rotation={[-PI / 2 * cl(q * 1.4), 0, 0.2]}><circleGeometry args={[0.3, 9]} /><meshBasicMaterial color="#ffd400" toneMapped={false} side={2} /></mesh>; } });
const p13d = plano((c) => dois(0.15 + 0.03 * c.tt), [[0, [F.neutro, { gx: 0, gy: 0.3, nr: 0.1 }]], [1.9, [F.espanto, { cp: -0.12, sh: 0.3 }], 0.2]], (c) => ({ rabo: 0.5 + 0.4 * sm(2, 3, c.tt) }), { diz: [563.66, 565.4], foco: [0.2, 0.6, 0] });
const p13e = plano(() => ({ p: [0.95, 0.42, 2.0], l: [0.05, 0.34, 0], fov: 36 }), [[0, [F.sorriso, { np: 0.2, gy: -0.5 }]], [3.2, [F.alegre, { np: 0.2 }], 0.2]], () => ({ rabo: 1 }), { diz: [567.5, 569.7], foco: [0, 0.35, 0.1] });
const p13f = plano(() => ({ p: [0.98, 0.98, 1.9], l: [0.35, 0.72, 0], fov: 34 }), [[0, [F.sorriso]], [4.2, [F.espanto, { np: -0.05 }], 0.2], [5.4, [F.fofo, { nr: -0.15 }], 0.2]], (c) => ({ rabo: 0.9, ore: [0.05, 0.9 * (1 - sm(5.6, 5.9, c.tt))] }), { diz: [572.6, 576], foco: [0.4, 0.8, 0] });
const p13g = plano(() => deleP, [[0, [F.sorriso]], [2.1, [F.neutro, { np: 0.05 }], 0.2], [2.55, [F.nervoso, { ny: 0.1 }], 0.15]], undefined, { diz: [578.4, 580], foco: [1.25, 0.75, 0] });
/** o focinho marrom da foto velha: encaixa um instante e escorrega */
const p13h = plano((c) => dois(0.55, 0.04 * c.tt), [[0, [F.bravo, { cp: 0.15 }]], [2.3, [F.triste, { np: 0.15, cp: 0.05 }], 0.4]], () => ({ rabo: 0.35 }), { diz: [581.2, 584.4], foco: [0.5, 0.75, 0], mais: (c) => { const u = cl((c.tt - 0.35) / 0.5), cai = ease("in", cl((c.tt - 2.2) / 0.9)); return u <= 0 ? null : <group position={[0, -0.9 * cai, 0]} rotation={[0, 0, -0.7 * cai]}><Parte partes={{ rabo: 0, corpo: 0, "pata-0": 0, "pata-1": 0, "pata-2": 0, "pata-3": 0, "orelha-0": 0, "orelha-1": 0, "olho-0": 0, "olho-1": 0, coleira: 0, cabeca: 0.62 * u, focinho: 0.62 * u }} p={CAO} ry={PI / 2} s={SQ} t={c.t} q={{ idade: 0 as any }} /></group>; } });
/** a lembrança: 8c, no portão, na luz do fim da tarde (o mesmo plano da cena 8) */
export const noPortao = (c: Ctx, x: Partial<Saida> = {}): Saida => { const cam: Cam = { p: [0.2, 0.62, 2.6], l: [0, 0.62, 0], fov: 34 }; return { cam, foco: [0, 0.75, 0.4], faixa: 1, boke: 2, ao: 0.3, nos: <Quase p={[0, 0, 0]} s={SQ} t={c.t} pose="quatro" rabo={1.2} f={{ sorri: 0.9, abre: 0.5 }} cab={[-0.1, 0.04, 0.05 * Math.sin(c.t * 6)]} passo={[c.t * 6, 0.25]} />, ...x }; };
export const NaBoca: React.FC<{ solto?: boolean }> = ({ solto }) => <group position={[0.02, 0.5, 0.98]} rotation={[0.3, PI / 2, 0.5]} scale={0.56}><TenisNovo d={HEROI} lod={0} pe={-1} solto={solto} /></group>;
const p13i = (c: Ctx) => { const s = noPortao(c); return { ...s, nos: <>{s.nos}<NaBoca /></>, dom: c.tt < 0.12 || c.tt > 2.6 ? <div style={{ position: "absolute", inset: 0, background: "#f4f0e4", opacity: c.tt < 0.12 ? 1 - c.tt / 0.12 : cl((c.tt - 2.6) / 0.6) }} /> : null }; };
const p13i2 = plano(() => ({ ...deleP, p: [0.28, 0.76, 0.5] }), [[0, [F.triste, { np: 0.1, tears: 0.3 }]]], () => ({ rabo: 0 }), { foco: [1.25, 0.75, 0] });
const p13j = plano((c) => ({ p: [1.05, 0.86, mix(1.5, 1.25, cl(c.tt / 2.6))], l: [0.42, 0.74, 0], fov: 34 }), [[0, [F.triste, { mo: 0.15 }]], [1.6, [F.espanto, { cp: -0.05, tears: 0.4 }], 0.3]], () => ({ rabo: 0.15 }), { diz: [590.3, 591.1], foco: [0.45, 0.74, 0] });
const p13k = plano(() => caoP, [[0, [F.triste, { m0: [-0.05, -0.12, 0.95], h0: "aberta", tears: 0.5 }]]], () => ({ rabo: 0.2 }), { foco: [0.4, 0.72, 0] });
const p13l = plano((c) => ({ ...caoP, p: [1.0 - 0.02 * c.tt, 0.98, 0.66 - 0.02 * c.tt] }), [[0, [F.neutro]], [1.3, [F.nervoso, { mo: 0.2 }], 0.2]], () => ({ rabo: 0.1 }), { diz: [595.7, 597.2], foco: [0.35, 0.78, 0] });
/** o que o Quase viu em sete anos: as costas dele */
const costas = (k: 0 | 1) => (c: Ctx): Saida => { const cam: Cam = k === 0 ? { p: [0.9, 0.36, 1.5], l: [0.4, 0.7, -0.6], fov: 40 } : { p: [0.4, 0.36, 1.0], l: [-2.0, 0.75, 0.78], fov: 38 }; const w = k === 0 ? { pos: [0.4, 0, -0.75] as V3, ry: PI } : { pos: [-2.05, 0, 0.78] as V3, ry: -PI / 2 };
  return noQuarto(c, cam, <Vivo d={AVESSO} at={() => ({ p: P0(F.neutro, k === 0 ? { m1: M.boca, h1: "punho" } : B.murcho), w })} t={c.tt} t0={0} cam={cam.p} q={512} seed={1} />, { hora: "manha", foco: w.pos, faixa: 1.4, boke: 2 }); };
/** no escuro: do tapete, a cama e ele dormindo */
const p13m3 = (c: Ctx): Saida => { const cam: Cam = { p: [-0.55 - 0.03 * c.tt, 0.62, 0.75], l: [-1.5, 0.62, -1.2], fov: 38 }; return noQuarto(c, cam, naCama(c, cam), { hora: "noite", dorme: true, foco: [-1.5, 0.6, -1.2], faixa: 1.4, boke: 2 }); };
const p13n = plano((c) => ({ ...deleP, p: [0.3, 0.76, 0.5 - 0.02 * c.tt] }), [[0, [F.nervoso]], [0.8, [F.triste, { np: 0.2, tears: 0.8 }], 0.5]], undefined, { foco: [1.25, 0.75, 0] });
const p13o = plano(() => caoP, [[0, F.panico], [0.8, [F.panico, { mo: 0.22 }], 0.2], [1.5, F.panico, 0.2]], () => ({ rabo: 0 }), { foco: [0.4, 0.72, 0] });
const p13p = plano(() => ({ ...deleP, p: [0.28, 0.76, 0.5] }), [[0, [F.triste, { tears: 1 }]], [0.7, [F.desconfia, { tears: 1, nr: 0.12 }], 0.2]], undefined, { foco: [1.25, 0.75, 0] });
const p13s = plano((c) => ({ ...deleP, p: [0.3 + 0.02 * c.tt, 0.76, 0.52 - 0.02 * c.tt] }), [[0, [F.triste, { tears: 0.6, np: 0, gy: 0.05 }]], [1.2, [F.esperanca, { tears: 0.6 }], 0.4]], undefined, { diz: [623.5, 628], foco: [1.25, 0.75, 0] });
const p13t = plano(() => dois(0.8), [[0, [F.esperanca, { tears: 0.5 }]]], () => ({ rabo: 0 }));
/** o maior plano do filme: o olho do risco verde abre */
const p13u = (c: Ctx): Saida => { const { t, tt } = c, a = sm(0.35, 0.8, tt), L = new Array(3), cam: Cam = { p: [0.36, 0.93, 0.98 - 0.02 * tt], l: [0.135, 0.85, 0.72], fov: 24, near: 0.01 }; void L; return noBranco(cam, <Quase p={[0, 0, 0]} s={SQ} t={t} pose="quatro" rabo={0} f={{ palp: 1 - a, sorri: 0.2 + 0.4 * sm(1.6, 2.4, tt), gx: 0.3 }} />, { foco: [0.14, 0.86, 0.72], faixa: 0.3, boke: 1.2, r: 1.4, alvo: [0.1, 0.8, 0.6], sat: 0.1 }); };
const p13v = plano((c) => dois(0.9 - 0.05 * c.tt), [[0, [F.esperanca, { tears: 0.7 }]], [0.8, [F.alegre, { tears: 0.7, cp: 0.35, m0: [0.0, -0.05, 0.95], m1: [0.0, -0.05, 0.95], h0: "aberta", h1: "aberta" }], 0.3]], (c) => ({ rabo: 1.6, f: { sorri: 1, abre: 0.4 }, cab: [0, 0, 0.06 * Math.sin(c.t * 9)], ore: [0.3, -0.5] }), { o: { sat: 0.14 } });
export const CENA13 = cena([["13a", 552.46, p13a], ["13b", 557.36, p13b], ["13c", 562.37, p13c], ["13d", 563.66, p13d], ["13e", 567.49, p13e], ["13f", 572.59, p13f], ["13g", 578.4, p13g], ["13h", 581.19, p13h], ["13i", 585.37, p13i, { cidade: true, lugar: "rua", hora: 17.3, semGente: ["casa", "transito", "passeio"] }], ["13i2", 588.61, p13i2], ["13j", 590.3, p13j], ["13k", 593.07, p13k], ["13l", 594.53, p13l], ["13m1", 599.13, costas(0)], ["13m2", 601.0, costas(1)], ["13m3", 602.75, p13m3], ["13n", 604.28, p13n], ["13o", 607.24, p13o], ["13p", 609.62, p13p], ["13s", 623.57, p13s], ["13t", 627.93, p13t], ["13u", 628.92, p13u], ["13v", 631.77, p13v]]);
void both; void doisP;
