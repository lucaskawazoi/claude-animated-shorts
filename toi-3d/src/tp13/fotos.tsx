// Fotos de plano no estúdio, de cidade também: ALVO=src/tp13/fotos.tsx src/pecas/estudio/ver.sh 01a@0.8,02c@0.3 folha.jpg (até quatro por pedido). `s2.3` no lugar da fração = segundos do plano: 01a@s2.3
import React from "react";
import { fonteVoz, type Plano } from "../v4/palco";
import { FilmeCidade, PlanoC, poeLentes } from "../cidade/cena";
import { FIM13, TODOS13 } from "./Ep";
import type { Plano13 } from "./util";
import { PLANOS as CAPA } from "./capa-praca";
export const fotosDe = (T: Plano13[]) => (ids: string[], o: { arte?: 1 | 2 } = {}) => ids.map((x) => { /* capa0 com o rótulo, capa1 sem */ if (x.startsWith("capa")) return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={CAPA} fim={8} leve={leve} lista={[x.includes("@") ? 5.5 : 4.5 + Number(x.slice(4))]} hora={9.4} /> }; const [id, u = "0.5"] = x.split("@"), i = T.findIndex((p) => p.id === id), p = T[i]; if (!p) throw new Error("plano não existe: " + id); const d = (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0, tt = u[0] === "s" ? Number(u.slice(1)) : Math.min(6, d) * Number(u); /* a fração conta 6 s no máximo, como no modo filme */ fonteVoz.v = [];
  if (!p.cidade) return { id: x, s: () => (poeLentes(p, d, p.t0 + tt), { ...p.f({ t: p.t0 + tt, tt, d, f: Math.round(tt * 25) }), arte: o.arte ?? 2 }) };
  return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={T as unknown as PlanoC[]} fim={FIM13} leve={leve} lista={[p.t0 + tt]} hora={9} /> }; }) as any;
(globalThis as any).__planos = TODOS13.map((p) => [p.id, p.t0]); // o modo filme pergunta à página
export const estudio = fotosDe(TODOS13);
void (0 as unknown as Plano);
