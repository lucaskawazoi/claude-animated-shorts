// O CAMPEÃO DO TP15 · «Bigorna» no pátio (com a luva), «Valdir» na cozinha (sem ela). É o mesmo homem do TP13 (`CAMPEAO` de lá): silhueta, cabelo e camiseta iguais; o rosto agora é dele, e a calça é roxa como a luva (de jeans ele lembrava de leve um encanador de videogame). O cinturão de ouro (`oficios.tsx`, `campeao`) vem só no Bigorna.
//   <Vivo d={CAMPEAO} at={(u) => ({ p: seq(u, [[0, [F.neutro, POSTURA_CAMPEAO]], [1, [POSES_CAMPEAO.deboche], 0.15]]), w })} … />
// Careta `urso`: 6 a 10 quadros de cara séria, salto em 2, segura até 20, volta em 4. Na Lia: `URSO_DA_LIA` (a mesma, maior).
import type { Def, PoseP } from "../v4/atuar";
import { FACE0 } from "../v4/rosto";
import { PADEIRO } from "../cidade/moradores";
import { corpoTurma } from "./turma-corpo";
import { morador } from "./rosto/povo";
import { maosDele } from "./campeao-luva";
import { dois } from "./jeito";
const corpo = corpoTurma("campeao");
const FICHA: Def = { ...PADEIRO, id: "m-campeao", pessoa: corpo, k: 0.76, leg: 0.8, torso: 1.05, girth: 1.62, depth: 0.92, sh: 0.5, arm: 1.12, aR: 0.15, lR: 0.15, neck: 0, headK: PADEIRO.headK * 0.86, hand: 1.25, top: "#d8344a", topD: "#8f2030", legs: "#43237a", shoe: "#ffffff", shoeD: "#f2b632", hair: "topo", hairC: "#3a2418", hairD: "#1f120a", band: undefined, paint: "liso", kind: "shirt", face: { ...PADEIRO.face, antes: undefined, proprio: undefined, stache: "#3a2418", blush: 0.2, brow: "#2c1a10" } };
const calcado = (luva: boolean): Def => { const d = { ...morador("campeao", FICHA), ...(luva ? {} : { id: "m-valdir" }) }; return { ...d, pessoa: { ...d.pessoa!, Mao: maosDele(luva) } }; };
/** Bigorna: luva de veludo na mão direita, a da queda de braço */
export const CAMPEAO: Def = calcado(true);
/** Valdir: o mesmo homem depois da sopa, sem a luva */
export const VALDIR: Def = calcado(false);
/** parado: peito de cartaz, punho longe do corpo, a direita um pouco à frente para ninguém esbarrar */
export const POSTURA_CAMPEAO: PoseP = { cp: -0.12, sh: 0.15, np: -0.03, m0: [0.36, -0.84, 0.24], m1: [0.36, -0.88, 0.08], h0: "punho", h1: "punho", e0: 0.2, e1: 0.2, f0: [0.14, 0, 0.02], f1: [0.14, 0, -0.02], t0: 0.3, t1: 0.3 };
const PEITO: PoseP = { m0: [0.3, -0.62, 0.14], m1: [0.3, -0.62, 0.14], h0: "punho", h1: "punho", e0: 0.5, e1: 0.5 };
/** as cinco caras do filme, já com o corpo. Vão dentro de `P0(…)` ou de `seq(…)` */
export const POSES_CAMPEAO: Record<"deboche" | "urso" | "esforco" | "espanto" | "valdir", PoseP> = {
  // «Contra quem?» «Contra a minha avó.»: ri alto, largo e bonito, a cabeça vai para trás
  deboche: { ...FACE0, o0: 0, o1: 0, fe: 1, mo: 0.5, mc: 1, mw: 0.8, te: 0.5, li: 1, b0: 0.45, b1: 0.6, ...PEITO, np: -0.3, nr: 0.05, cp: -0.24, sh: 0.3 },
  // a cara que já fez um urso pedir desculpa
  urso: { ...FACE0, ct: "urso", cf: 1, ...dois([0.42, -0.5, 0.42], "punho"), sh: 0.7, cp: 0.14, np: 0.06 },
  // vinte segundos: a força sobe do maxilar, e o bigode começa a tremer
  esforco: { ...FACE0, o0: 0.8, o1: 0.58, la: 0.2, lb: 0.3, mo: 0.32, te: 1, mc: -0.1, mw: 0.8, b0: -0.35, b1: -0.25, a0: -0.55, a1: -0.45, sweat: 0.45, blush: 0.35, ...dois([0.05, -0.35, 0.62], "punho"), sh: 0.75, cp: 0.14, np: 0.1, nr: -0.06 },
  // «Quinze anos sem perder»: olha a própria mão, aberta
  espanto: { ...FACE0, o0: 1.2, o1: 1.2, gx: -0.35, gy: -0.55, mo: 0.2, mr: 1, mw: 0.36, a0: 0.7, a1: 0.7, b0: 0.7, b1: 0.7, tears: 0.3, m0: [-0.12, -0.34, 0.66], h0: "aberta", m1: [0.12, -0.9, 0.12], h1: "solta", np: 0.16, ny: -0.14, cp: 0.08, sh: 0.1 },
  // «O nome.» «Valdir.»: o olho baixa; para o segundo tempo use `VALDIR_OLHA`
  valdir: { ...FACE0, o0: 1.05, o1: 1.05, gx: -0.3, gy: -0.6, mc: 0.6, ms: 0.95, mw: 0.42, a0: 0.75, a1: 0.7, b0: 0.2, b1: 0.45, blush: 0.95, lb: 0.12, ...dois([-0.2, -0.62, 0.42], "solta"), sh: 0.45, cp: 0.12, np: 0.18, nr: 0.1 },
};
/** `valdir`, segundo tempo: o olho sobe para quem perguntou */
export const VALDIR_OLHA: PoseP = { ...POSES_CAMPEAO.valdir, o0: 1.08, o1: 1.08, gx: 0, gy: 0.3, mc: 0.7, b0: 0.45, b1: 0.75, np: 0.08, nr: 0.13 };
/** a Lia, de boca cheia, faz a mesma cara, melhor */
export const URSO_DA_LIA: PoseP = { ...POSES_CAMPEAO.urso, cf: 1.25, ...dois([0.3, -0.12, 0.62], "punho"), sh: 0.8, cp: 0.1 };
