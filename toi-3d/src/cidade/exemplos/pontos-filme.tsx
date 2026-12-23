// PONTOS · a prova em foto de `pontos.ts`, com gente em pé nas marcas. Cada ponto ocupa 4 segundos: aberta 12h, média 12h, aberta 23h, média 23h.
// O ponto de número i (a ordem do arquivo) sai em `foto.sh PONTOS <4i + 0.5>,<4i + 1.5>,… nome`.
import React from "react";
import { F, M, P, seq } from "../../v4/cena-util";
import { HEROI, LIA, TEO } from "../../elenco/gente";
import { FilmeCidade, PlanoC } from "../cena";
import { Alguem } from "../gente";
import { PONTOS } from "../pontos";
const QUEM = [HEROI, LIA, TEO], OI = [P(F.alegre, { m1: M.aceno, h1: "aberta" }), P(F.sorriso), P(F.prosa, { m0: M.quadril, h0: "punho" })];
export const PLANOS_PONTOS: PlanoC[] = Object.entries(PONTOS).flatMap(([n, q], i) => ([["aberta", 12], ["media", 12], ["aberta", 23], ["media", 23]] as const).map(([k, hora], j): PlanoC => ({ id: `${n}-${k}-${hora}`, t0: i * 4 + j, hora,
  f: ({ tt }) => ({ cam: q[k], faixa: 30, nos: <>{q.marcas.map((m, e) => <Alguem key={e} d={QUEM[e % 3]} at={() => ({ p: seq(0, [[0, OI[e % 3]]]), w: { pos: m.p, ry: m.ry } })} t={tt} cam={q[k].p} seed={e + 1} />)}</> }) })));
export const PONTOS_DUR = PLANOS_PONTOS.length;
export const PontosFilme: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <FilmeCidade planos={PLANOS_PONTOS} fim={PONTOS_DUR} {...p} />;
