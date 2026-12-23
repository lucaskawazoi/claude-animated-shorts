// O PASSEIO de domingo, trecho F: prefeitura, estação, quintais, rua de casa, bombeiros, o pé do muro. Gente com nome e história por cima do que os endereços já têm.
import React from "react";
import type { LugarDef, PV } from "../lugar";
import type { Obra } from "../obra";
const fixo = (_o: Obra) => {};
const Vivo: React.FC<PV> = () => null;
export const LUGAR: LugarDef = { nome: "passeio-oeste", centro: [0, 0, 0], raio: 600, fixo, Vivo, quem: {} };
