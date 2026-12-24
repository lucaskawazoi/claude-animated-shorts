// O PASSEIO de domingo, trecho E: pátio na saída, campo, rio, roda-gigante. Gente com nome e história por cima do que os endereços já têm.
import React from "react";
import type { LugarDef, PV } from "../lugar";
import type { Obra } from "../obra";
const fixo = (_o: Obra) => {};
const Vivo: React.FC<PV> = () => null;
export const LUGAR: LugarDef = { nome: "passeio-leste", dorme: [23.5, 5], centro: [0, 0, 0], raio: 600, fixo, Vivo, quem: {} };
