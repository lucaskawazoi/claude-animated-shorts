import React from "react";
import { cena } from "./tempo";
import { C2, DueloPatio } from "./duelo-patio";
import { PAT, noPatio } from "./patio";
import { TEO, DUDA, TURMA } from "../elenco/gente";
import { PADEIRO, GOLEIRO } from "../cidade/moradores";
const t = (cai: number, z = 0, q: any = TEO) => (c: any) => { const cam = C2(z); return noPatio(c, cam, <DueloPatio c={c} cam={cam} cai={cai} dir={{ quem: q }} />, {}); };
const v = (p: any, l: any, fov = 50) => (c: any) => noPatio(c, { p, l, fov }, null, { chao: 1 });
export const CENA06 = cena([["06c", t(0), PAT], ["06d", t(1), PAT], ["06e", t(0, 0.35, DUDA), PAT], ["06f", t(0.6, 0, PADEIRO), PAT], ["06g", t(1, 0, GOLEIRO), PAT], ["06h", t(0, 0, TURMA[8]), PAT],
 ["06i", v([0, 40, 14], [0, 0, 4], 60), PAT], ["06j", v([0, 3, 2], [0, 1, 20], 60), PAT], ["06k", v([0, 3, 4], [20, 1, 8], 60), PAT], ["06l", v([0, 3, 4], [-20, 1, 8], 60), PAT], ["06m", v([3, 1.2, 16], [-1, 4.5, 0], 50), PAT], ["06n", v([0.6, 0.45, 5.2], [-0.8, 3.7, -1], 76), PAT]]);
