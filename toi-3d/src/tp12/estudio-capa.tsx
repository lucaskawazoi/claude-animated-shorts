// Foto da capa: ALVO=./src/tp12/estudio-capa.tsx linha/tp12/maquina/apoio-fotos.sh capa-1 "c1@0.5"
import React from "react";
import { FilmeCidade } from "../cidade/cena";
import { CAPAS12, FIMC } from "./capa-cidade";
export const estudio = (ids: string[], _o: unknown) => ids.map((x) => { const [id, u] = x.split("@"), p = CAPAS12.find((q) => q.id === id)!; return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={CAPAS12} fim={FIMC} leve={leve} lista={[p.t0 + 4 * Number(u ?? 0.5)]} hora={19} /> }; }) as any;
