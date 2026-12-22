// Lote 2 · a festa (cenas 19 e 20): os convidados de fundo e a sala montada
import React from "react";
import { B, Def, F, M, P, PoseP } from "./cena-util";
import { TEO } from "./elenco";
import { PI, V3 } from "./num";
import { Cam, Ctx, Vivo } from "./palco";
import { Traco } from "./malha";
import { Cozinha, Hora, MESA, Perto, RetSol } from "./lugar-cozinha";
import { AVO, Avo } from "./coisas-l2";
import { SENTA, YS, both, parado } from "./util-l2";
import { AMIGOS, BROGY, CADF, ChapeuFesta, DORRY, Enfeites, LIAV, LiaV, MesaFesta, Velho } from "./festa-l2";

export type Muda = [number, PoseP | PoseP[], number?, string?][];
type Lugar = [number, number, number];
/** quem está na festa: lugar em volta da mesa (m) e lugar com o corredor até a porta livre (p) */
const QUEM: Record<string, { d: Def; m: Lugar; p: Lugar; b: PoseP[]; c?: [string, string] }> = {
  a: { d: AVO, m: [0.5, -0.78, 0], p: [1.05, -1.55, 1.0], b: [P(F.sorriso), both(M.barriga)] },
  d: { d: DORRY, m: [-0.02, -1.25, 0], p: [1.95, 0.8, -2.2], b: [P(F.sorriso), both(M.barriga)] }, b: { d: BROGY, m: [1.1, -1.2, -0.3], p: [1.42, -1.72, 0.5], b: [P(F.sorriso), both(M.quadril)] },
  "0": { d: AMIGOS[0], m: [-1.05, -0.62, 0.7], p: [-0.2, 0.95, PI], b: [P(F.alegre), both(M.peito)], c: ["#ff7f9f", "#ffd23f"] }, "1": { d: AMIGOS[1], m: [1.3, -0.5, -1.1], p: [1.5, 0.85, -2.2], b: [P(F.alegre), both(M.peito)], c: ["#35c4b0", "#ffd23f"] },
  "2": { d: AMIGOS[2], m: [-0.45, 0.95, PI], p: [0.3, 0.95, PI], b: [P(F.alegre), both(M.peito)], c: ["#5aa2ff", "#ffd23f"] }, "3": { d: AMIGOS[3], m: [0.75, 0.95, PI], p: [0.8, 0.95, PI], b: [P(F.alegre), both(M.peito)], c: ["#ff9a3c", "#ffffff"] },
  l: { d: LIAV, m: [-0.5, -0.82, 0], p: [-0.5, -0.82, 0], b: [P(F.tedio, { bags: 0, o0: 0.82, o1: 0.82, mc: -0.2, mw: 0.4 }), SENTA] }, t: { d: TEO, m: [0.06, 1.02, PI], p: [0.06, 1.02, PI], b: [P(F.sorriso), both(M.baixo)] } };
/** convidados: `so` = letras de quem aparece (a avó, d Dorry, b Brogy, 0–3 crianças, l Lia sentada, t Teo sem boné). `olhar(u)` = para onde olham; `muda` = poses no tempo por letra; `pos` troca o lugar */
export const Turma: React.FC<{ c: Ctx; cam: V3; so?: string; olhar?: (u: number) => V3; porta?: boolean; muda?: Record<string, Muda>; pos?: Record<string, Lugar>; q?: number; tint?: string; ol?: number }> = ({ c, cam, so = "adb0123", olhar = () => [0, 0.6, 0.1], porta, muda = {}, pos = {}, q = 320, tint, ol }) => (<>
  {so.split("").map((k, i) => { const w = QUEM[k], [x, z, ry] = pos[k] ?? (porta ? w.p : w.m), at = parado(w.d, x, z, ry, w.b, muda[k], olhar, k === "l" ? YS : 0), g = { at, t: c.tt, t0: 0, cam, q, seed: 3 + i * 2, tint, ol };
    return k === "a" ? <Avo key={k} {...g} /> : k === "d" || k === "b" ? <Velho key={k} quem={k === "d" ? "dorry" : "brogy"} {...g} /> : k === "l" ? <LiaV key={k} {...g} q={640} /> : k === "t" ? <Vivo key={k} d={w.d} {...g} semBone /> : <Vivo key={k} d={w.d} {...g} cabeca={<ChapeuFesta c={w.c![0]} c2={w.c![1]} />} />; })}</>);
/** a cozinha da festa montada: enfeites, mesa posta, porta aberta e o retângulo de sol. `macro` = câmera a 2 cm do pano */
export const Sala: React.FC<{ c: Ctx; cam: V3; hora?: Hora; sem?: string; cad?: typeof CADF; mesa?: boolean; macro?: boolean; mf?: Partial<React.ComponentProps<typeof MesaFesta>>; sol?: React.ComponentProps<typeof RetSol> | false; rel?: number; lustre?: { bal?: number; acesa?: boolean } | false; frente?: boolean; porta?: number }> = ({ c, cam, hora = "festa", sem, cad = CADF, mesa = true, macro, mf, sol, rel = 16, lustre, frente, porta = 1 }) => (<>
  <Cozinha t={c.t} hora={hora} cam={cam} mesa={mesa ? "toalha" : false} cadeiras={cad} festa porta={porta} novo={1} relogio={rel} traco={macro ? 0.0014 : undefined} semQuintal={macro} lustre={lustre} />{sol === false ? null : <RetSol {...(sol ?? {})} />}<Enfeites t={c.t} frente={frente} />{mesa ? <MesaFesta t={c.t} sem={sem} cam={cam} {...mf} /> : null}</>);
/** a mesma festa a 2 cm do pano: traço fino, sem quintal e com o pano detalhado perto da câmera */
export const Micro: React.FC<Omit<React.ComponentProps<typeof Sala>, "cam" | "macro"> & { cam: Cam; tr?: number; pano?: V3; children?: React.ReactNode }> = ({ cam, tr = 0.0012, pano, children, ...r }) => (<Traco.Provider value={tr}><Sala {...r} cam={cam.p} macro /><Perto k="toalha" p={[(pano ?? cam.l)[0], MESA, (pano ?? cam.l)[2]]} />{children}</Traco.Provider>);
