// O MUNDO DA CALHA DA LOUSA. Mesmos nomes, medidas e pontos de encaixe do desenho velho; com a arte 2 ligada, as peças novas.
import React from "react";
import { arte2 } from "../arte";
import { ApagadorNovo } from "./apagador";
import { CalhaNova } from "./calha";
import { EstrelaNova } from "./estrela";
import { GangorraNova } from "./gangorra";
import { GizNovo } from "./giz";
import * as V from "./velho";
export { GX, GY, GZ, ponta } from "./velho";
type De<T> = T extends React.FC<infer X> ? X : never;

export const Calha: React.FC<De<typeof CalhaNova>> = (q) => (arte2() ? <CalhaNova {...q} /> : <V.Calha {...q} />);
export const GizGrande: React.FC<De<typeof GizNovo>> = (q) => (arte2() ? <GizNovo {...q} /> : <V.GizGrande {...q} />);
export const Apagador: React.FC<De<typeof V.Apagador>> = (q) => (arte2() ? <ApagadorNovo {...q} /> : <V.Apagador {...q} />);
export const Gangorra: React.FC<De<typeof V.Gangorra>> = (q) => (arte2() ? <GangorraNova {...q} /> : <V.Gangorra {...q} />);
export const Estrela: React.FC<De<typeof EstrelaNova>> = (q) => (arte2() ? <EstrelaNova {...q} /> : <V.Estrela {...q} />);
