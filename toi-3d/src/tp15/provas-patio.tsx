// Provas do pátio: a torre em pé, tombando e segura por um braço só. ALVO=src/tp15/provas-patio.tsx
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { HEROI } from "../elenco/gente";
import { PI, sm } from "../v4/num";
import { FORCA, P0, SENTA, type Cam, type Ctx, type V3, Eu } from "./util";
import { PAT, PEGA, RAIZ_P, noPatio } from "./patio";
import { fotosDe } from "./fotos";
const Ele: React.FC<{ c: Ctx; cam: Cam }> = ({ c, cam }) => { const m = PEGA(1, 0.06); return <Eu d={HEROI} c={c} cam={cam} at={() => ({ p: P0(SENTA, { pit: 0.3 }, FORCA(c.tt), { h0: "aberta", h1: "solta" }), w: { pos: [-0.04, RAIZ_P, m[2] + 0.56], ry: PI - 0.3, w0: [[m[0], m[1] - 0.02, m[2] + 0.05], 1], pl0: [0, -1, 0.3], al0: 1.15 } as any })} />; };
const cam = (p: V3, l: V3, fov = 40): Cam => ({ p, l, fov });
const t1 = (c: Ctx): SaidaC => noPatio(c, cam([4.2, 1.5, 12], [-1.4, 4.6, -2], 50), null, { chao: 1, torre: { racha: 1 } });
const t2 = (c: Ctx): SaidaC => noPatio(c, cam([5.2, 1.3, 9.5], [-1.4, 4.0, 0.5], 62), null, { chao: 1, torre: { racha: 1, cai: sm(0, 2, c.tt) } });
const t3 = (c: Ctx): SaidaC => { const k = cam([2.9, 0.9, 2.6], [-0.1, 1.45, 0], 46); return noPatio(c, k, <Ele c={c} cam={k} />, { torre: { racha: 1, cai: 1, janela: 1 }, chao: 1, bancos: [[-0.04, 0, 0.62], [0.72, 0, 0.1]] }); };
const t4 = (c: Ctx): SaidaC => { const k = cam([1.75, 1.0, -0.15], [-0.1, 1.22, 0.35], 42); return noPatio(c, k, <Ele c={c} cam={k} />, { torre: { racha: 1, cai: 1, janela: 1 }, chao: 1, bancos: [[-0.04, 0, 0.62], [0.72, 0, 0.1]] }); };
export const estudio = fotosDe([{ id: "t1", t0: 0, f: t1, ...PAT }, { id: "t2", t0: 2, f: t2, ...PAT }, { id: "t3", t0: 4, f: t3, ...PAT }, { id: "t4", t0: 6, f: t4, ...PAT }] as any, 8);
