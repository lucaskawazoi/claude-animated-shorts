// só para a prévia sem luz (ferramentas/previa): os mesmos planos com a cidade pendurada dentro da cena. MOD=ep-cidade CID=1
import React from "react";
import { hora as poe } from "../cidade/horas";
import { TODOS3 } from "./Ep3";
import { Suspensa } from "./suspensa";
export const COM_CIDADE = TODOS3.map((p) => ({ ...p, f: (c0: any) => { const c = { ...c0, u: c0.tt / c0.d }; if (!p.f) return p.v4!(c); const s = p.f(c), H = s.hora ?? 7; return { ...s, nos: <>{s.cidade === null ? null : <Suspensa cam={s.cam.p} t={c.t} hora={H} noite={poe(H).noite} {...s.cidade} />}{s.nos}</> }; } }));
