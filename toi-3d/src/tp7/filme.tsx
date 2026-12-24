// O TP7 no «modo filme» do estúdio (arte-primeiro/ferramentas/filme/filme.sh, com ALVO=src/tp7/filme.tsx) e fotos com a cidade inteira em volta.
// Plano de rua sai pela mesma `FilmeCidade` do filme, com um segundo só na lista; interior, pelo palco.
import React from "react";
import { FilmeCidade, type PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { fonteVoz, type Plano } from "../v4/palco";
import { CAPA7 } from "./capa7";
import { TODOS7 } from "./Ep";
import { FIM7 } from "./tempo";
import VOZ7 from "./voz.json";
const T = [...TODOS7, CAPA7] as unknown as Plano[], voz = () => { fonteVoz.v = VOZ7 as number[]; }, base = dePlanos(T, voz);
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => base(ids, o).map((x) => { if (x.id.startsWith("capa7")) return { ...x, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={[CAPA7] as unknown as PlanoC[]} fim={2} leve={leve} lista={[0.01]} hora={8.6} /> };
  const [id, u] = x.id.replace(/-a\d$/, "").split("@"), i = TODOS7.findIndex((p) => p.id === id), p = TODOS7[i]; if (!p.cidade) return x;
  const d = Math.min(6, (TODOS7[i + 1]?.t0 ?? p.t0 + 2) - p.t0), t = p.t0 + Math.max(1e-4, d * Number(u ?? 0.5)); return { ...x, tela: (_w: number, _h: number, leve: boolean) => { voz(); return <FilmeCidade planos={TODOS7 as unknown as PlanoC[]} fim={FIM7} leve={leve} lista={[t]} hora={8.2} />; } }; });
