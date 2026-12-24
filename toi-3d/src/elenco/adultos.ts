// Os quatro adultos do TOPETE. `X0` = como era até 23/12 (para comparar); `X` = com o corpo de `<x>-corpo.tsx`. Não importe `gente.ts` daqui.
import "./cabelo";
import { Def } from "../v4/atuar";
import { LIA, NORA as N8 } from "../v4/elenco";
import { AVO as A8 } from "../v4/coisas-l2";
import { GIL8 } from "../v4/coisas-l1";
import * as cM from "./mae-corpo";
import * as cA from "./avo-corpo";
import * as cG from "./gil-corpo";
import * as cN from "./nora-corpo";
import { comChave } from "./rosto/chave";
import * as rA from "./rosto/avo";
import * as rG from "./rosto/gil";
import * as rM from "./rosto/mae";
import * as rN from "./rosto/nora";
export const novo = (d: Def, c: { CORPO: Def["pessoa"]; NOVO: Partial<Def> }): Def => ({ ...d, ...(Object.keys(c.CORPO ?? {}).length ? { pessoa: c.CORPO } : {}), ...c.NOVO });
/** o rosto só dele, que aparece com a arte nova (`rosto/chave.tsx`) */
const veste = (d: Def, r: { vestir: (d: Def) => Def }): Def => comChave(d, r.vestir(d));
/** a mãe: macacão laranja de turno (faixa clara, zíper, cinto grafite), mãos pretas de graxa, cabelo do mesmo azul do dele (vem em `CabecaMae`) */
export const MAE0: Def = { ...N8, id: "mae0", k: 0.58, leg: 0.9, torso: 0.98, sh: 0.32, arm: 0.98, aR: 0.088, girth: 0.92, top: "#ff8a1f", topD: "#c75f0c", legs: "#f08219", shoe: "#3b3560", shoeD: "#241f40", hair: "nenhum" as any, hairC: "#2b2764", hairD: "#5d55c0", glasses: undefined, paint: "liso", face: { ...LIA.face, gap: false, blush: 0.15, bags: 0.45, brow: "#2b2764", rx: 0.07, ry: 0.112 } };
export const MAE_ANTES: Def = { ...novo(MAE0, cM), id: "mae-antes" };
export const MAE: Def = veste(novo({ ...MAE0, id: "mae-turno" }, cM), rM);
export const AVO0: Def = { ...A8, id: "avo0" };
/** `X_ANTES` = o corpo de 23/12 com o rosto comum (para comparar); `X` = com o rosto só dela (`rosto/<x>.tsx`) */
export const AVO_ANTES: Def = { ...novo(A8, cA), id: "avo-antes" };
export const AVO: Def = veste(novo(A8, cA), rA);
export const GIL0: Def = { ...GIL8, id: "gil0" };
export const GIL_ANTES: Def = { ...novo(GIL8, cG), id: "gil-antes" };
export const GIL: Def = veste(novo(GIL8, cG), rG);
export const NORA0: Def = { ...N8, id: "nora0" };
export const NORA_ANTES: Def = { ...novo(N8, cN), id: "nora-antes" };
export const NORA: Def = veste(novo(N8, cN), rN);
