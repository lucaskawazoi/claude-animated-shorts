// TP2 · «com as mãos pretas de graxa» (cenas 5c e 15): as mãos dela quando volta do turno. É a pista que o filme planta em 5c e na 11, e paga na 15.
import React from "react";
import type { Def } from "../v4/cena-util";
import type { Hand } from "../v4/atuar";
import { Mao } from "../v4/ator";
import { GEO, TM } from "../v4/malha";
import { PI } from "../v4/num";
import { MAE } from "./gente";
const MaoPreta: NonNullable<NonNullable<Def["pessoa"]>["Mao"]> = ({ h, s, k = 1, lod }) => (<><Mao h={h as Hand} s={s} c="#3f384e" k={k * 1.04} lod={lod} />{lod < 2 ? <><TM geo={GEO.sphL} c="#8b83a6" p={[-0.03 * s, 0.1, 0.078]} r={[0, 0, 0.5]} s={[0.055, 0.02, 0.014]} noOl /><TM geo={GEO.sphL} c="#6d6588" p={[0.035 * s, 0.05, 0.08]} s={[0.05, 0.04, 0.012]} noOl /><TM geo={GEO.tor} c="#ffb366" p={[0, -0.07, 0]} r={[PI / 2, 0, 0]} s={[0.215, 0.215, 0.5]} ol={0.8} /></> : null}</>);
export const MAE_PRETA: Def = { ...MAE, id: "mae-turno-graxa", pessoa: { ...MAE.pessoa!, Mao: MaoPreta } };
