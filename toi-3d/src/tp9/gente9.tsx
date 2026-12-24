// A GENTE DO TP9: todo mundo com o medidor no peito. Quem tem nome vem do elenco; aqui só entra o medidor, o cobrador (chapéu na mão da direção), o Breno, o Bento, a noiva, o noivo e quem espera na sala. ESBOÇO: a roupa e o rosto do cobrador e do Breno vêm da diretora de elenco com o mesmo nome.
import React from "react";
import type { Ctx, Cam } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { Def, F, Pose, PoseP, World, seq, soma } from "../v4/atuar";
import { V3, mix, sm } from "../v4/num";
import { NOIVA as NOIVA_V } from "../v4/gente-fila";
import { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, TEO, TURMA } from "../elenco/gente";
import { BRENO as BRENO_E } from "../elenco/rivais";
import { AvoE, GilE, Mae, NoraE } from "../elenco/objetos-adultos";
import { corpoTurma } from "../elenco/turma-corpo";
import { DONA_GATO, MAE_TEO, MAGICO, MOTORISTA, PADEIRO, PASSANTES, PREFEITO, VELHINHO } from "../cidade/moradores";
import { comMedidorNovo } from "../pecas/comida/vestir";
import { Chapeu, QualChapeu } from "../pecas/comida/chapeus";
import { BoloNaCabeca } from "../pecas/comida/bolo";
import { Traco } from "../v4/malha";
import { casacao } from "../pecas/roupa/casacos";
import { EM_PE, suave } from "./atua9";

const m = comMedidorNovo;
/** o elenco com o medidor. O dele fica quase no zero (não ri há quatro anos); o da Lia vive no fim */
export const EU = m(HEROI, { k: 0.08, dono: "ele" }), LIA9 = m(LIA, { k: 0.62, dono: "lia", adesivo: true }), TEO9 = m(TEO, { k: 0.3 }), DUDA9 = m(DUDA, { k: 0.34 }), BENTO: Def = m({ ...TURMA[6], id: "bento9", k: 0.4, top: "#ffc42e", topD: "#e08a1a" } as Def, { k: 0.2 });
const MAE_ = m(MAE, { k: 0.12, dono: "mae" }), AVO_ = m(AVO, { k: 0.3, dono: "vo" }), GIL_ = m(GIL, { k: 0.5 }), NORA_ = m(NORA, { k: 0.4 });
export const Mae9: React.FC<any> = (p) => <Mae {...p} d={MAE_} />, Avo9: React.FC<any> = (p) => <AvoE {...p} d={AVO_} />, Gil9: React.FC<any> = (p) => <GilE {...p} d={GIL_} />, Nora9: React.FC<any> = (p) => <NoraE {...p} d={NORA_} />;
/** depois da 14 ninguém usa medidor: `EU0`, `LIA0`… são os mesmos, de peito livre. `MAE_CASACO` = ela com o casaco de volta (15 e 16) */
const solto = (d: Def): Def => ({ ...d, id: `${d.id}-livre` });
export const EU0 = solto(HEROI), LIA0 = solto(LIA), TEO0 = solto(TEO), DUDA0 = solto(DUDA), AVO0 = solto(AVO), MAE0 = solto(MAE), GIL0 = solto(GIL), BRENO0 = solto(BRENO_E), TURMA0 = TURMA.map(solto), BENTO0: Def = solto({ ...TURMA[6], top: "#ffc42e", topD: "#e08a1a" } as Def);
export const MAE_CASACO: Def = { ...MAE, id: "mae-casaco9", hood: false, cord: undefined, segredos: false, nos: false, pessoa: { ...MAE.pessoa!, Peito: undefined, Barra: undefined, roupa2: casacao({ c: "#93508f", forro: "#e8b4e2", aberto: 0.4, por: MAE.pessoa!.roupa2 }) } as Def["pessoa"] };
/** o cobrador, dono da companhia: comprido, gravata, bigode bem penteado. Ponteiro no zero, teia de aranha, a chave no pescoço */
export const COB: Def = { ...MAGICO, id: "cobrador9", pessoa: corpoTurma("cobrador9"), k: 0.6, girth: 0.86, leg: 0.98, torso: 1, kind: "jacket", top: "#6a4a8c", topD: "#e2b04a", legs: "#4a3566", shoe: "#2a1c3a", hair: "topo", hairC: "#d8dbe8", hairD: "#a2a7bd", glasses: undefined, face: { ...MAGICO.face, stache: "#c6cadb" } as Def["face"] } as Def;
export const COB0: Def = { ...COB, id: "cobrador9-livre" };
export const COBRADOR = m(COB, { k: 0, teia: true, chave: 1 });
/** ele quarenta anos atrás, sem medidor */
export const COBRADOR_MOCO: Def = { ...COB, id: "cobrador-moco9", top: "#d8763a", legs: "#3b5a8c", hairC: "#4a2a1a", hairD: "#2f1a10", face: { ...COB.face, stache: "#4a2a1a" } as Def["face"] } as Def;
export const chapeu = (q: QualChapeu, o: { p?: V3; r?: V3 } = {}) => <Chapeu key={q} q={q} s={0.52} p={o.p ?? [0, 0.02, 0]} r={o.r} />;
/** o Breno, da oitava: comprido, inclinado, franja que ele sopra. Corpo, roupa e rosto do elenco; `POSTURA_RIVAL.breno` é o jeito de ficar em pé; caretas `breno-desmonta` e `breno-bigode` (`POSES_TURMA.breno`) */
export const BRENO: Def = m(BRENO_E, { k: 0.66 });
export const NOIVA9: Def = m(NOIVA_V, { k: 0.5 }), NOIVO9: Def = m({ ...PASSANTES[3], id: "noivo9", k: 0.6, kind: "jacket", top: "#2b2840", topD: "#ffffff", legs: "#2b2840", shoe: "#15121f", hood: false, cord: undefined } as Def, { k: 0.4 });
export const SOLUCO: Def = m({ ...DONA_GATO, id: "soluco9", top: "#c96a8a", topD: "#8f3f5c" } as Def, { k: 0.5 }), VIZINHO: Def = m({ ...MOTORISTA, id: "vizinho9" } as Def, { k: 0.4 }), PADEIRO9: Def = m(PADEIRO, { k: 0.4 }), PREFEITO9: Def = m(PREFEITO, { k: 0.3 });
export const TURMA9: Def[] = TURMA.map((d, i) => m(d, { k: 0.2 + 0.05 * i })), POVO: Def[] = [...PASSANTES, MAE_TEO, VELHINHO, MOTORISTA].map((d, i) => m(d, { k: 0.2 + 0.05 * (i % 9) }));
/** quem espera na companhia do ar: dez sentados (`ESPERA` da planta) e dois em pé */
export const SALA_POVO: Def[] = [SOLUCO, ...POVO.slice(0, 9)];
/** o bolo de casamento enfiado na cabeça (11 em diante). Traço fino: com o do rosto, a guirlanda e a flor sumiam debaixo de um pente preto. `treme` 0..1 */
export const BOLO = (treme = 0) => <Traco.Provider key="bolo" value={0.0045}><BoloNaCabeca R={0.5} p={[0, 0.42, 0]} treme={treme} /></Traco.Provider>;

// ---------------- pôr gente em cena ----------------
/** uma pessoa: `d` = ficha ou componente (`Mae9`…) · `p` onde · `ry` para onde · `at` pose no segundo do PLANO · `w` mãos e pés presos no mundo · `cab` na cabeça · `diz` [de, até] em segundos do FILME */
export type Alguem = { d: Def | React.FC<any>; p: V3 | ((u: number) => V3); ry?: number | ((u: number) => number); at?: (u: number) => Pose; w?: (u: number) => Partial<World>; cab?: React.ReactNode; m0?: React.ReactNode; m1?: React.ReactNode; costas?: React.ReactNode; diz?: [number, number]; a?: (u: number) => any; q?: number; s?: number; vida?: number; k?: number };
/** boca aberta nunca congela: gargalhada abre e fecha 4 vezes por segundo, grito treme de leve (conferência: `src/pecas/estudio/boca.tsx`) */
const folego = (p: Pose, t: number, s: number): Pose => { const w = Math.min(1, Math.max(0, ((p.mo ?? 0) - 0.38) / 0.2)) * (p.ct ? 1 - (p.cf ?? 1) : 1); if (!w) return p; const ri = (p.mc ?? 0) > 0.55, k = (ri ? 0.32 : 0.14) * (0.5 - 0.5 * Math.cos(6.283 * (ri ? 4.1 : 1.8) * t + s * 2.4)); return { ...p, mo: p.mo * (1 - w * k) }; };
export const Gente: React.FC<{ G: (Alguem | false | null | undefined)[]; c: Ctx; cam: Cam; q?: number }> = ({ G, c, cam, q = 900 }) => { const T = c.t - c.tt; return <>{G.map((g, i) => { if (!g) return null; const P = g.p, R = g.ry ?? 0, at = (t: number) => { const u = t - T; return { p: folego(suave(g.at ?? EM_PE)(u), t, g.s ?? i + 1), w: { pos: typeof P === "function" ? P(u) : P, ry: typeof R === "function" ? R(u) : R, ...(g.k ? { k: g.k } : {}), ...g.w?.(u) } as World }; }, id = typeof g.d === "function" ? `f${i}` : `${g.d.id}${i}`, base = { at, t: c.t, t0: T, cam: cam.p, q: g.q ?? q, seed: g.s ?? i + 1, ...(g.vida === undefined ? {} : { vida: g.vida }) }; if (typeof g.d === "function") { const C = g.d; return <C key={id} {...base} a={g.a ? (t: number) => g.a!(t - T) : undefined} />; } return <Vivo key={id} d={g.d} {...base} diz={g.diz} cabeca={g.cab} mao0={g.m0} mao1={g.m1} costas={g.costas} />; })}</>; };
/** senta alguém: `y` = altura do assento, `ry` = para onde olha. Devolve `p`, `ry`, `at` e `w` prontos para espalhar em `Alguem` */
export const senta = (d: Def, pos: V3, ry: number, at: (u: number) => Pose, o: { pe?: number; chao?: number; k?: number; w?: (u: number) => Partial<World> } = {}): Pick<Alguem, "p" | "ry" | "at" | "w"> => { const k = o.k ?? d.k, [x, y, z] = pos, q = (d.foot + d.leg * 0.985) * k, L = o.pe ?? 0.3, ch = o.chao ?? 0, f = (s: number): [V3, number] => { const a = s * d.hip * 1.1 * k; return [[x + a * Math.cos(ry) + L * Math.sin(ry), Math.max(ch + d.foot * k, y - 0.27), z - a * Math.sin(ry) + L * Math.cos(ry)], 1]; };
  return { p: [x, y + 0.085 - q, z], ry, at: (u) => { const p = at(u); return { ...p, f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], pp: p.pp - 0.06 }; }, w: (u) => ({ k, wf0: f(-1), wf1: f(1), ...o.w?.(u) }) }; };
export const fichaDe = (d: Def | React.FC<any>): Def => typeof d === "function" ? (d === Mae9 ? MAE_ : d === Avo9 ? AVO_ : d === Gil9 ? GIL_ : NORA_) : d;
export { F, seq, soma, mix, sm };
export type { PoseP };
