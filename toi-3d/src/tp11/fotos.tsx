// Fotos de plano no estúdio, de cidade também. Cada cena tem a sua porta (foto01.ts…), para o erro de uma não parar a outra: ALVO=src/tp11/foto01.ts src/pecas/estudio/ver.sh 1a@0.8,2c@s0.3 folha.jpg (até quatro por pedido). `s2.3` no lugar da fração = segundos do plano
import React from "react";
import { fonteVoz } from "../v4/palco";
import { poeArte } from "../pecas/arte";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM11, Plano11 } from "./util";
import VOZ11 from "./voz.json";
(globalThis as any).__filme ??= 1; // sem isto a página remonta a cidade inteira a cada foto (4 min por foto em vez de 20 s)
export const fotosDe = (T: Plano11[], fim = FIM11) => ((ids: string[], o: { arte?: 1 | 2 } = {}) => ids.map((x) => { const [id, u = "0.5"] = x.split("@"), i = T.findIndex((p) => p.id === id), p = T[i]; if (!p) throw new Error("plano não existe: " + id); const d = (T[i + 1]?.t0 ?? Math.min(fim, p.t0 + 2.5)) - p.t0, tt = u[0] === "s" ? Number(u.slice(1)) : ((globalThis as any).__filme ? Math.min(6, (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0) : d) * Number(u); /* o modo filme conta a fração em até 6 s */ fonteVoz.v = VOZ11; if (!p.cidade) poeArte(o.arte ?? 2);
  if (!p.cidade) return { id: x, s: () => ({ ...p.f({ t: p.t0 + tt, tt, d, f: Math.round(tt * 25) }), arte: o.arte ?? 2 }) };
  return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={T as unknown as PlanoC[]} fim={FIM11} leve={leve} lista={[p.t0 + tt]} hora={10.25} base={40 + (p.atraso ?? 0)} /> }; })) as any;
