// Fotos do campeão: ALVO=src/elenco/campeao-estudio.ts COLS=3 W=704 H=396 src/pecas/estudio/ver.sh "a0,a1,…" folha.jpg
// a0…a11 = de perto (seis caras, as cinco do filme, Valdir olhando) · b0…b3 com luva, b4…b7 sem luva (frente, três quartos, perfil, costas) · c0…c2 a careta do urso nele e na Lia · d0…d2 a escala, com o herói, a avó e a Lia · d3 três caras com o corpo · luva0…luva3 a mão de perto · tp13 = como ele era
import React from "react";
import type { Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { Def, F, PoseP } from "../v4/atuar";
import type { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { poeArte } from "../pecas/arte";
import { PADEIRO } from "../cidade/moradores";
import { HEROI, LIA } from "./gente";
import { AVO } from "./adultos";
import { CAIO } from "./rivais";
import { Cel, ROSADA, SEIS, folha, nu } from "./Rostos";
import { CAMPEAO, POSES_CAMPEAO as P, POSTURA_CAMPEAO, URSO_DA_LIA, VALDIR, VALDIR_OLHA } from "./campeao";
const h = React.createElement, FUNDO = "#2c3f8c", ASP = 16 / 9;
/** corpo inteiro, pé no chão, um ao lado do outro: [ficha, pose, giro, x, tamanho] */
type Um = [Def, PoseP, number, number, number?];
const inteiro = (L: Um[], alto: number, meio = alto / 2, fov = 10): Saida => { const D = alto / 2 / Math.tan((fov * Math.PI) / 360), cam = { p: [0, meio, D] as V3, l: [0, meio, 0] as V3, fov };
  return { arte: 2, cam, luz: h(Sol, { alvo: [0, meio, 0], r: alto, ...ROSADA } as any), faixa: 60, boke: 0, ao: 0.1, vin: 0, nos: h(React.Fragment, null, h("mesh", { position: [0, 0, -5] }, h("planeGeometry", { args: [80, 50] }), h("meshBasicMaterial", { color: FUNDO })), ...L.map(([d, p, ry, x, k], i) => h(Vivo, { key: i, d: { ...d, id: `${d.id}-${i}` }, at: () => ({ p: P0(p), w: { pos: [x, 0, 0] as V3, ry, ...(k ? { k } : {}) } }), t: 0.35, t0: 0, cam: cam.p, q: 900, seed: 1, vida: 0 } as any))) }; };
const par = (L: Cel[], passo = 1.42, alt = 1.5) => folha(L, L.length, FUNDO, passo, ASP, alt)({ t: 0, tt: 0, d: 1, f: 0 });
const ANTES: Def = { ...PADEIRO, id: "m-campeao", girth: 1.62, headK: PADEIRO.headK * 0.86, hair: "topo", hairC: "#3a2418", hairD: "#1f120a", band: undefined, top: "#d8344a", paint: "liso" };
const parada = (p: PoseP): PoseP => ({ ...F.neutro, ...POSTURA_CAMPEAO, ...p }), VOLTAS = [0, 0.65, 1.57, 3.14];
const D = CAMPEAO, cel = (p: PoseP, ry = 0, d = D): Cel => ({ d, p, ry });
export const FOTOS: Record<string, () => Saida> = {
  ...Object.fromEntries(SEIS.map(([, p], i) => [`a${i}`, () => par([cel(p), cel(p, 0.55)])])),
  ...Object.fromEntries([P.deboche, P.urso, P.esforco, P.espanto, P.valdir, VALDIR_OLHA].map((p, i) => [`a${i + 6}`, () => (p.ct ? par([cel(p)], 1.9, 1.75) : par([cel(p), cel(p, 0.45)]))])),
  ...Object.fromEntries([CAMPEAO, VALDIR].flatMap((d, j) => VOLTAS.map((ry, i) => [`b${i + 4 * j}`, () => inteiro([[d, parada(i === 1 ? { ...P.deboche, h0: "aberta", m0: [0.62, 0.05, 0.35] } : i === 0 && j ? { h0: "aberta", m0: [0.5, -0.1, 0.4] } : {}), ry, 0, 1]], 3.7, 1.72)]))),
  c0: () => folha([{ d: D, corpo: true, p: P.urso }, { d: LIA, corpo: true, p: URSO_DA_LIA }], 2, FUNDO, 2.9, ASP, 2.5)({ t: 0, tt: 0, d: 1, f: 0 }),
  c1: () => par([cel(P.urso), cel(URSO_DA_LIA, 0, LIA)], 3, 1.75), c2: () => par([cel({ ...F.neutro, ct: "urso", cf: 0.6 }), cel({ ...F.neutro, ct: "urso", cf: 0.6 }, 0, LIA)], 1.75, 1.75),
  d0: () => inteiro([[AVO, F.neutro, 0.15, -1.15], [CAMPEAO, parada({}), 0, 0], [HEROI, F.sorriso, -0.15, 1.15]], 2.75, 1.25), d1: () => inteiro([[AVO, F.sorriso, 0.5, -1.05], [VALDIR, P.valdir, -0.25, 0], [HEROI, F.neutro, -0.3, 1.15]], 2.75, 1.25), d2: () => inteiro([[LIA, URSO_DA_LIA, 0.3, -0.95], [CAMPEAO, P.esforco, -0.15, 0.1], [HEROI, F.neutro, -0.3, 1.2]], 2.75, 1.25),
  d3: () => inteiro([[CAMPEAO, P.deboche, 0.1, -2.1, 1], [VALDIR, P.espanto, 0, 0, 1], [CAMPEAO, P.esforco, -0.1, 2.1, 1]], 3.7, 1.72),
  ...Object.fromEntries((["punho", "aberta", "solta", "aberta"] as const).map((m, i) => [`luva${i}`, () => { const d = i === 3 ? VALDIR : CAMPEAO; return { ...inteiro([[d, { ...F.neutro, m0: [0.5, 0.25, 0.55], h0: m }, i === 1 ? Math.PI : i === 2 ? 0.5 : 0, i === 1 ? -1.05 : 1.05, 1]], 1.0, 2.2) }; }])),
  nus: () => par([{ d: nu(D) }, { d: nu(CAIO) }, { d: nu(PADEIRO) }], 1.3, 1.36), tp13: () => par([{ d: ANTES }, { d: D }]),
};
export const estudio = (ids: string[]) => ids.map((id) => ({ id, s: () => { poeArte(2); return FOTOS[id](); } }));
