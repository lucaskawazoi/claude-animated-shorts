// O trânsito da cidade e as vagas, por hora do dia. Um lugar só, que se desliga com `sem={["transito"]}`.
import React from "react";
import type { LugarDef, PV } from "../lugar";
import type { Obra } from "../obra";
const fixo = (_o: Obra) => {};
const Vivo: React.FC<PV> = () => null;
export const LUGAR: LugarDef = { nome: "transito", centro: [0, 0, 0], raio: 700, fixo, Vivo, quem: {} };
