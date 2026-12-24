// Fotos de planos do TP7 no estúdio sempre ligado: ALVO=src/tp7/estudio.tsx src/pecas/estudio/ver.sh 06j1@0.3,06j2 folha.jpg
// O estúdio não monta a cidade: o plano sai sem ela, com céu liso e um sol de estúdio; nos da estação entra a plataforma nova.
import React from "react";
import { dePlanos } from "../pecas/estudio/planos";
import { Sol } from "../v4/luz";
import type { V3 } from "../v4/num";
import type { Plano } from "../v4/palco";
import { Estacao7, TODOS7, naEstacao } from "./Ep";
export const estudio = dePlanos(TODOS7.map((p) => (p.cidade ? { ...p, cidade: undefined, f: (c: any) => { const s = p.f(c); const alvo = (Array.isArray(s.foco) ? s.foco : s.cam.l) as V3; return { ...s, luz: <><Sol alvo={alvo} r={9} amb={1.4} i={3.2} />{s.luz}</>, nos: naEstacao(p) ? <>{s.nos}<Estacao7 t={c.t} /></> : s.nos }; } } : p)) as unknown as Plano[]);
