// Fotos de plano no estúdio, de cidade também: ALVO=src/tp11/fotos.tsx src/pecas/estudio/ver.sh 1a@0.8,2c@s0.3 folha.jpg (até quatro por pedido). `s2.3` no lugar da fração = segundos do plano
import React from "react";
import { fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM11, TODOS11 } from "./Ep";
import VOZ11 from "./voz.json";
export const estudio = ((ids: string[], o: { arte?: 1 | 2 } = {}) => ids.map((x) => { const T = TODOS11, [id, u = "0.5"] = x.split("@"), i = T.findIndex((p) => p.id === id), p = T[i]; if (!p) throw new Error("plano não existe: " + id); const d = (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0, tt = u[0] === "s" ? Number(u.slice(1)) : d * Number(u); fonteVoz.v = VOZ11;
  if (!p.cidade) return { id: x, s: () => ({ ...p.f({ t: p.t0 + tt, tt, d, f: Math.round(tt * 25) }), arte: o.arte ?? 2 }) };
  return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={T as unknown as PlanoC[]} fim={FIM11} leve={leve} lista={[p.t0 + tt]} hora={10.25} /> }; })) as any;
