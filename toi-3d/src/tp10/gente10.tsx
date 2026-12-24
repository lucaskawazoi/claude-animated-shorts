// Gente do TP10 que não é do elenco comum, e como se senta alguém em qualquer lugar. ESBOÇO: a cara boa do médico vem da diretora com o mesmo nome (é o mesmo homem que fez o parto do menino no TP5).
import React from "react";
import type { Ctx, Cam } from "../v4/palco";
import { MaletaMedico, MesinhaMedico, PlantaVizinha } from "../pecas/lojas/medico";
import { Chapeu } from "../pecas/comida/chapeus";
import { Sala } from "../pecas/casa/sala";
import { Vivo, voz } from "../v4/palco";
import { Def, F, Pose, PoseP, World, fala as falaMotor, solve } from "../v4/atuar";
import { V3, mix, sm } from "../v4/num";
import { PADEIRO } from "../cidade/moradores";
import { GIL } from "../v4/elenco";
import { corpoTurma } from "../elenco/turma-corpo";
import { AVO } from "../elenco/adultos";
import { HEROI } from "../elenco/gente";
import { Sofa } from "../pecas/dobro/sofa";

export type A10 = { p: Pose; w: World };
/** o homem da maleta: terno amassado de um ano, careca com tufo, óculos redondo, bigode que guarda migalha */
export const MEDICO: Def = { ...PADEIRO, id: "medico10", pessoa: corpoTurma("medico10"), k: 0.6, girth: 1.02, leg: 0.86, torso: 0.96, kind: "jacket", top: "#8d9bb8", topD: "#e8eefc", legs: "#6b7694", shoe: "#5a3a2a", hood: false, cord: undefined, hair: "topo", hairC: "#cfd4e6", hairD: "#9aa1bd", band: undefined, glasses: "redondo", paint: "gil", face: { ...GIL.face, stache: "#b9bfd4", blush: 0.4, bags: 0 } as Def["face"] } as Def;

/** senta quem quiser onde quiser: `y` = altura do assento, `ry` = para onde olha (0 = câmera). Pé: no chão se alcança; senão balança */
export const senta10 = (d: Def, pos: V3, ry: number, pose: Pose, o: { pe?: number; t?: number; w?: Partial<World>; chao?: number; k?: number } = {}): A10 => { const k = o.k ?? d.k, [x, y, z] = pos, q = (d.foot + d.leg * 0.985) * k, L = o.pe ?? 0.3, ch = o.chao ?? 0, t = o.t ?? 0, f = (s: number, i: number): [V3, number] => { const a = s * d.hip * 1.1 * k, b = 0.03 * Math.sin(t * 2.1 + i * 2.2), yy = Math.max(ch + d.foot * k, y - 0.27); return [[x + a * Math.cos(ry) + (L + b * (yy > ch + d.foot * k ? 1 : 0)) * Math.sin(ry), yy, z - a * Math.sin(ry) + (L + b) * Math.cos(ry)], 1]; };
  return { p: { ...pose, f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], pp: pose.pp - 0.06 }, w: { pos: [x, y + 0.085 - q, z], ry, k, wf0: f(-1, 0), wf1: f(1, 1), ...(o.w ?? {}) } }; };
/** quem fala (`t` e `diz` no relógio do filme): a boca do motor abre alta e estreita, sobe até o nariz e grita numa fala mansa. Aqui a voz abre até a metade, a boca fica mais larga e o canto cai menos. O `Vivo` não recebe `diz` */
export const largo = (s: A10, t: number, diz?: [number, number]): A10 => { if (!diz || t < diz[0] || t > diz[1]) return s; const p = s.p, k = sm(0, 0.12, t - diz[0]) * sm(0, 0.12, diz[1] - t), v = voz(t), triste = p.mc < -0.12, a = k * Math.min(1, v * 5); /* elipse de contorno grosso lia como batom preto: aberta, a boca é um «D» (canto para cima) ou, na cara triste, um arco; fechada, volta ao que a cara diz */ return { ...s, p: falaMotor({ ...p, mw: mix(p.mw, triste ? 0.5 : Math.max(p.mw, 0.75), k), mc: mix(p.mc, triste ? Math.min(p.mc, -0.5) : Math.max(p.mc, 0.5), a), mr: mix(p.mr, Math.min(p.mr, 0) - 0.2, k) }, v < 0.04 ? 0 : 0.05 + (triste ? 0.42 : 0.48) * Math.min(1, v), t * 21) }; };
/** Nenhuma cara muda seca (Lucas, 24/12, no TP3): pose trocada por condição de tempo, fora do `seq`, pula de um quadro para o outro. Aqui o pulo vira 3 quadros; o resto passa igual. */
const SECO10: Partial<Record<keyof Pose, number>> = { o0: 0.5, o1: 0.5, mo: 0.4, mc: 0.7, mw: 0.35, b0: 0.45, b1: 0.45, a0: 0.45, a1: 0.45, ny: 0.35, np: 0.3, nr: 0.3, es: 0.7, bags: 0.6, blush: 0.6, tears: 0.6, sh: 0.6, cp: 0.25, y: 0.12 };
/** boca aberta nunca fica parada: grito e gargalhada presos leem como foto (boca.tsx) */
export const respira = (p: any, u: number): Pose => ((p.mo ?? 0) > 0.35 ? { ...p, mo: p.mo * (1 + 0.12 * Math.sin(u * 8.6 + 23 * (p.ny ?? 0) + 7 * (p.gx ?? 0))) } : p);
export const macio = (f: (u: number) => Pose) => (u: number): Pose => { const b: any = f(u), a: any = f(Math.max(0, u - 0.045)), c: any = f(u + 0.045); let o = b; for (const k in SECO10) { const L = (SECO10 as any)[k], x = a[k] ?? 0, y = b[k] ?? 0, z = c[k] ?? 0; if (Math.abs(y - x) > L || Math.abs(z - y) > L) { if (o === b) o = { ...b }; o[k] = (x + y + z) / 3; } } return respira(o, u); };
export const macioA = (at: (t: number) => A10) => (t: number): A10 => ({ ...at(t), p: macio((x) => at(x).p)(t) });
/** mais curto: mesma assinatura do `Vivo`, com o relógio do plano */
export const Ator: React.FC<{ d: Def; at: (u: number) => A10; c: Ctx; cam: Cam; q?: number; seed?: number; diz?: [number, number]; cabeca?: React.ReactNode }> = ({ d, at, c, cam, q = 1200, seed = 1, diz, cabeca }) => { const T = c.t - c.tt; return <Vivo d={d} at={(t) => { const s = at(t - T); return largo({ ...s, p: macio((u) => at(u).p)(t - T) }, t, diz); }} t={c.t} t0={T} cam={cam.p} q={q} seed={seed} cabeca={cabeca} />; };
export { AVO, F, HEROI };
export type { PoseP };

// ---------------- a sala (esboço): sofá com o molde dele, planta vizinha, abajur, rádio, porta para a cozinha ----------------
export const Maleta10: React.FC<{ p: V3; ry?: number; abre?: number }> = ({ p, ry = 0, abre = 0 }) => <MaletaMedico p={p} ry={ry} abre={abre} />;
/** a sala da casa (a mesma do TP5), com o sofá dele no lugar da poltrona: sofá em (0, −0.95); quem senta nele usa `ASSENTO_SOFA`. Sem a parede da rua e sem teto: a câmera filma dali */
export const ASSENTO_SOFA: V3 = [0, 0.42, -0.78];
export const Sala10: React.FC<{ t: number; cam?: V3; semSofa?: boolean; children?: React.ReactNode }> = ({ t, cam = [0, 1.1, 2.4], semSofa, children }) => (<><group position={[0, 0, -0.2]}><Sala t={t} cam={[cam[0], cam[1], cam[2] + 0.2]} sem="ST" semPolt semCesta semCao semMesinha /></group>
  {semSofa ? null : <><Sofa p={[0, 0, -0.95]} s={1.12} /><PlantaVizinha p={[1.24, 0, -0.98]} t={t} altura={1.3} /><MesinhaMedico p={[-1.55, 0, -0.95]} t={t} /></>}{children}</>);
export { sm };
// ---------------- gente em roda, para cena de rua ----------------
/** [quem, onde, giro, pose no segundo u, resto do World] · quem = ficha (`Def`) ou pessoa pronta (`AvoE`, `NoraE`, `GilE`) */
export type Quem10 = [Def | React.FC<any>, [number, number, number], number, (u: number) => Pose, ((u: number) => Partial<World>)?, React.ReactNode?];
export const Gente10: React.FC<{ G: Quem10[]; c: Ctx; cam: Cam; q?: number }> = ({ G, c, cam, q = 900 }) => { const T = c.t - c.tt; return <>{G.map(([d, pos, ry, pose, w, cabeca], i) => { const m = macio(pose), at = (t: number) => ({ p: m(t - T), w: { pos, ry, ...w?.(t - T) } }); if (typeof d === "function") { const C = d; return <C key={i} at={at} t={c.t} t0={T} cam={cam.p} q={q} seed={i} />; } return <Vivo key={d.id + i} d={d} at={at} t={c.t} t0={T} cam={cam.p} q={q} seed={i} cabeca={cabeca} />; })}</>; };
/** o sineiro da torre: boné de lã, luneta, um olho sempre no alto */
export const SINEIRO: Def = { ...PADEIRO, id: "sineiro10", pessoa: corpoTurma("sineiro10"), girth: 0.8, leg: 1.0, top: "#3f6fb0", topD: "#294b7c", legs: "#3b3560", band: undefined } as Def;
/** o guarda da avenida: azul com botão dourado; `QUEPE` vai na cabeça (6º campo de `Quem10`) */
export const GUARDA: Def = { ...PADEIRO, id: "guarda10", pessoa: corpoTurma("guarda10"), girth: 0.96, leg: 1.0, kind: "jacket", top: "#2f55b0", topD: "#ffd23f", legs: "#24346e", shoe: "#1f1a30", band: undefined } as Def;
export const QUEPE = <Chapeu key="quepe" q="cobrador" p={[0, 0.2, 0]} r={[-0.1, 0, 0]} s={0.46} />;
