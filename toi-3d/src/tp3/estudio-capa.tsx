// as ideias de capa no estúdio de fotos: ALVO=src/tp3/estudio-capa.tsx … 0,1 folha.jpg (id = número da ideia)
import React from "react";
import { CapaNova3 } from "./capa3";
export const estudio = (ids: string[]) => ids.map((id) => ({ id: `capa ${id}`, s: () => { throw new Error("tela própria"); }, tela: () => <CapaNova3 lista={[Number(id) + 0.5]} /> }));
