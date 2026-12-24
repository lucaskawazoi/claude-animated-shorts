// O que as cenas 11 a 14 dividem: a pose dele (que as cem Lias copiam no mesmo instante), as imagens dos espelhos e o plano padrão da sala.
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "./vivo5";
import { Def, Pose, World } from "../v4/atuar";
import { P0 } from "../v4/util-l2";
import { PI, V3, cl } from "../v4/num";
import { arte2 } from "../pecas/arte";
import { ComSala } from "../pecas/parque/espelho";
import { LIA } from "./gente5";
import { Imagens, Img, Vidro } from "./espelho";
import { LuzEspelhos, PAINEIS, Painel, SalaEspelhos } from "./lugar-espelhos";

export type AtT = (t: number) => { p: Pose; w: World };
export const AZ = [-0.75, 0, 0.75], camI = (a: number): V3 => [Math.sin(a) * 6, 0.9, Math.cos(a) * 6];
/** cinco bonecos viram cem: três ângulos de frente e um de costas. `pose(t)` é a dele */
export const imagens = (k: string, d: Def, pose: (t: number) => Pose, t: number, o: { q?: number; seed?: number; cabeca?: React.ReactNode; soFrente?: boolean; w?: (t: number) => Partial<World> } = {}): Img[] => { const at: AtT = (u) => ({ p: pose(u), w: { pos: [0, 0, 0], ry: 0, ...(o.w?.(u) ?? {}) } }), V = (a: number, q: number) => <Vivo d={d} at={at} t={t} t0={t - 1} cam={camI(a)} q={q} seed={o.seed ?? 2} vida={0} semMola={false} cabeca={o.cabeca} />;
  return [...(o.soFrente ? [0] : AZ).map((a) => ({ k: `${k}${o.soFrente ? 1 : AZ.indexOf(a)}`, az: a, no: V(a, o.q ?? 1000) })), ...(o.soFrente ? [] : [{ k: `${k}c`, az: PI + 0.3, no: V(PI + 0.3, 300) }])]; };
const lado = (a: number) => { const x = Math.atan2(Math.sin(a), Math.cos(a)); return x < -0.6 ? 0 : x > 0.6 ? 2 : 1; };
/** o vidro comum: a imagem `k` de frente para quem está no meio, com o fundo do túnel de reflexos */
export const vidro = (k: string | undefined, p: Painel, i: number, o: Vidro = {}): Vidro => ({ k: k && `${k}${lado(p.a)}`, kb: k && (i % 2 ? `${k}c` : `${k}1`), n: p.r > 5.4 ? 4 : 6, d0: 0.35, passo: 1.15, em: [0, 0.02], vira: true, ...o });
export type SalaO = { img?: Img[]; v: (p: Painel, i: number) => Vidro; pano?: (p: Painel, i: number) => number | null; cai?: (p: Painel, i: number) => number; menos?: (p: Painel, i: number) => boolean; nos?: React.ReactNode; quente?: number; feixes?: number; alvo?: V3; r?: number };
/** some com os painéis que ficariam na frente da lente: os que estão a menos de `d` da câmera ou entre ela e o alvo */
export const livre = (cam: Cam, d = 1.5, ate = 0.8) => (p: Painel) => { const x = Math.sin(p.a) * p.r, z = -Math.cos(p.a) * p.r, vx = cam.l[0] - cam.p[0], vz = cam.l[2] - cam.p[2], L = Math.hypot(vx, vz) || 1, u = cl(((x - cam.p[0]) * vx + (z - cam.p[2]) * vz) / (L * L), 0, ate), dx = x - cam.p[0] - vx * u, dz = z - cam.p[2] - vz * u; return Math.hypot(dx, dz) < (u > 0.001 && u < ate ? p.W * 0.62 + 0.25 : d) && (p.y < 0.1 || Math.hypot(x - cam.p[0], p.y + 0.7 - cam.p[1], z - cam.p[2]) < d); };
/** o corredor da entrada (a porta fica em +z): estes dois vãos nunca têm espelho */
export const corredor = (p: Painel) => !p.inc && Math.cos(p.a) < -0.955;
const Com: React.FC<{ children: React.ReactNode }> = ({ children }) => arte2() ? <ComSala paineis={PAINEIS}>{children}</ComSala> : <>{children}</>;
export const sala = (c: Ctx, cam: Cam, o: SalaO, s: Partial<Saida> = {}): Saida => ({ cam, luz: <LuzEspelhos quente={o.quente} alvo={o.alvo} r={o.r ?? 5} />, foco: 4.2, faixa: 6, boke: 0.9, ao: 0.18, sat: 0.12, contraste: 0.08, vin: 0.34, nevoa: ["#6a76c0", 8, 26],
  ...(arte2() ? { nevoa: ["#4c4478", 9, 30] as [string, number, number] } : {}),
  nos: (<Imagens l={o.img ?? []}><Com><SalaEspelhos limpo={cam.p[1] > 3.2} t={c.t} v={o.v} pano={o.pano} cai={o.cai} menos={(p, i) => corredor(p) || (o.menos ?? livre(cam))(p, i)} feixes={o.feixes} />{o.nos}</Com></Imagens>), ...s });
/** os dois cílios de quem abre os olhos: `a` e `b` = abertura de cada olho, 0 a 1 (vista de dentro) */
export const Palpebra: React.FC<{ a: number; b?: number; cor?: string }> = ({ a, b = a, cor = "#120c22" }) => { const olho = (x: number, u: number, k: number) => { const h = 760 * u; return `M ${x - 620} 540 Q ${x} ${540 - h * k} ${x + 620} 540 Q ${x} ${540 + h * k} ${x - 620} 540 Z`; };
  return a >= 0.999 && b >= 0.999 ? null : <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}><defs><filter id="mole"><feGaussianBlur stdDeviation={10} /></filter><mask id="olhos"><rect width={1920} height={1080} fill="#fff" /><g filter="url(#mole)">{a > 0.004 ? <path d={olho(560 + 400 * cl(a - 0.55), a, 1.35 + 2.2 * cl(a - 0.4))} fill="#000" /> : null}{b > 0.004 ? <path d={olho(1360 - 400 * cl(b - 0.55), b, 1.35 + 2.2 * cl(b - 0.4))} fill="#000" /> : null}</g></mask></defs><rect width={1920} height={1080} fill={cor} mask="url(#olhos)" /></svg>; };
export { LIA, P0, PAINEIS };
