// Fotos de planos do TP7 no estúdio sempre ligado: ALVO=src/tp7/estudio.tsx src/pecas/estudio/ver.sh 06j1@0.3,06j2 folha.jpg
// O estúdio não monta a cidade: o plano sai sem ela, com o céu e o sol da hora dele; nos da estação entra a plataforma nova.
import React from "react";
import { dePlanos } from "../pecas/estudio/planos";
import { CeuCidade, LuzCidade } from "../cidade/ar";
import { poeHora } from "../cidade/materia";
import type { V3 } from "../v4/num";
import type { Plano } from "../v4/palco";
import { Estacao7, TODOS7, naEstacao } from "./Ep";
export const estudio = dePlanos(TODOS7.map((p) => (p.cidade ? { ...p, cidade: undefined, f: (c: any) => { const s = p.f(c); const alvo = (Array.isArray(s.foco) ? s.foco : s.cam.l) as V3; const H = poeHora(typeof p.hora === "function" ? p.hora(c.tt) : p.hora ?? 8.2, c.t + 40, { nevoa: 0.6 }); return { ...s, luz: <><CeuCidade /><LuzCidade H={H} alvo={alvo} r={9} />{s.luz}</>, nos: naEstacao(p) ? <>{s.nos}<Estacao7 t={c.t} /></> : s.nos }; } } : p)) as unknown as Plano[]);
