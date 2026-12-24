// O filme para a prévia sem fila (linha/tp2/previa): plano de rua ganha a cidade em volta. MOD=ferramentas/previa8 PAS=tp8 CID=1
import React from "react";
import type { Plano } from "../../v4/palco";
import { ondeE } from "../../cidade/cena";
import { Cidade } from "../../cidade/Cidade";
import { hora as horaDe } from "../../cidade/horas";
import { Plano8, TODOS8 } from "../Ep";
export const TODOS = (TODOS8 as Plano8[]).map((p) => (p.casa ? p : { ...p, f: (c: Parameters<Plano8["f"]>[0]) => { const s = p.f(c), A = ondeE(p.lugar), h = typeof p.hora === "function" ? p.hora(c.tt) : p.hora ?? 12;
  return { ...s, cam: { ...s.cam, p: A.em(s.cam.p), l: A.em(s.cam.l) }, nos: <><Cidade cam={A.em(s.cam.p)} t={c.t + 40} hora={h} noite={horaDe(h).noite} desde={() => -99} sem={p.sem?.filter((n) => n !== "transito")} semGente={[...(p.semGente ?? []), ...(p.sem ?? [])]} marcas={p.marcas} /><group position={A.p} rotation={[0, A.ry, 0]}>{s.nos}</group></> }; } })) as unknown as Plano[];
