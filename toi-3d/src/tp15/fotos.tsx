// Fotos de plano no estúdio, de cidade também: ALVO=src/tp15/fotos.tsx src/pecas/estudio/ver.sh 01a@0.8,02c@0.3 folha.jpg (até quatro por pedido). `s2.3` no lugar da fração = segundos do plano: 01a@s2.3
import React from "react";
import { fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
export type PlanoQ = { id: string; t0: number; f: (c: any) => any; cidade?: boolean };
export const fotosDe = (T: PlanoQ[], fim: number) => (ids: string[], o: { arte?: 1 | 2 } = {}) => ids.map((x) => { const [id, u = "0.5"] = x.split("@"), i = T.findIndex((p) => p.id === id), p = T[i]; if (!p) throw new Error("plano não existe: " + id); const d = (T[i + 1]?.t0 ?? fim) - p.t0, tt = u[0] === "s" ? Number(u.slice(1)) : Math.min(6, d) * Number(u); /* a fração conta 6 s no máximo, como no modo filme */ fonteVoz.v = [];
  if (!p.cidade) return { id: x, s: () => ({ ...p.f({ t: p.t0 + tt, tt, d, f: Math.round(tt * 25) }), arte: o.arte ?? 2 }) };
  return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={T as unknown as PlanoC[]} fim={fim} leve={leve} lista={[p.t0 + tt]} hora={9} /> }; }) as any;
