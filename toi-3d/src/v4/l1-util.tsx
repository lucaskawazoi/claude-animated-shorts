// Ajudas curtas das cenas do lote 1.
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "./palco";
import { Sol } from "./luz";
import { P, Pose, PoseP, World, seq } from "./cena-util";
import { V3 } from "./num";
import { CabecaGil, GIL8 } from "./coisas-l1";
export const dia = (alvo: V3, r = 7, o: any = {}) => <Sol alvo={alvo} r={r} {...o} />;
export const S = (cam: Cam, nos: React.ReactNode, o: Partial<Saida> = {}): Saida => ({ cam, nos, luz: dia(cam.l), ...o });
export const W = (x: number, z: number, ry = 0, k?: number, y = 0): World => ({ pos: [x, y, z], ry, k });
export const both = (m: V3, h: any = "aberta"): PoseP => ({ m0: m, m1: m, h0: h, h1: h });
export const P0 = (...ps: PoseP[]): Pose => seq(1, [[0, P(...ps)]]);
export type AT = (tt: number) => { p: Pose; w: World };
type VP = { c: Ctx; at: AT } & Omit<React.ComponentProps<typeof Vivo>, "t" | "t0" | "at">;
/** boneco vivo: `at` em segundos desde o corte; a voz (`diz`) em tempo do filme */
export const V = ({ c, at, ...r }: VP) => { const t0 = c.t - c.tt; return <Vivo {...r} t={c.t} t0={t0} at={(x) => at(x - t0)} />; };
/** o Gil com bigode e tufos: `cab` = props do CabecaGil */
export const Gil = ({ cab, ...r }: Omit<VP, "d" | "cabeca"> & { cab?: Omit<React.ComponentProps<typeof CabecaGil>, "t"> }) => <V {...r} d={GIL8} cabeca={<CabecaGil t={r.c.t} {...cab} />} />;
