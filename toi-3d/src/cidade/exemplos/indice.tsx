// Composições feitas com `FilmeCidade`. Cena nova: uma linha aqui e ela já roda em `voo.sh 0 6 nome CIDEX` e em `foto.sh`.
import type React from "react";
import { CIDEX, CIDEX_DUR } from "./ex-mercado";
import { PROVAS_DUR, Provas } from "./provas";
import { PONTOS_DUR, PontosFilme } from "./pontos-filme";
export const EXEMPLOS: { id: string; dur: number; c: React.FC<{ leve?: boolean; lista?: number[] }> }[] = [
  { id: "CIDEX", dur: CIDEX_DUR, c: CIDEX },
  { id: "PROVAS", dur: PROVAS_DUR, c: Provas },
  { id: "PONTOS", dur: PONTOS_DUR, c: PontosFilme },
];
