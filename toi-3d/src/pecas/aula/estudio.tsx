// Fotos da sala por DENTRO, com a luz e a lente do filme (a bancada olha de longe, com `near` de 4 mm, e nas peças de mais de 5 m a profundidade falha).
//   ALVO=src/pecas/aula/estudio.tsx src/pecas/estudio/ver.sh dentro-lousa,dentro-fundo x.jpg     (HOJE=1 junta a sala de hoje; nome de peça da bancada também vale, com o `near` certo)
import React from "react";
import type { Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { luzSala } from "../../v4/cena09";
import { MAPA, Sala, SalaP } from "../../v4/lugar-sala";
import { estudio as daBancada } from "../Bancada";
import { Ambiente } from "../luz";
import { Fora } from "./bancada";
import { SalaNova } from "./sala";

const DENTRO: Record<string, { p: V3; l: V3; fov: number; de: "frente" | "turma"; faixa?: number; o?: Partial<SalaP> }> = {
  "dentro-lousa": { p: [-1.4, 1.5, 3.3], l: [0.5, 1.45, -4.4], fov: 42, de: "turma", faixa: 9 },
  "dentro-gil": { p: [0.4, 1.35, -0.4], l: [2.0, 0.95, -3], fov: 40, de: "turma", faixa: 3 },
  "dentro-fundo": { p: [1.2, 1.6, -3.4], l: [0.2, 1.35, 4.5], fov: 44, de: "frente", faixa: 9 },
  "dentro-janela": { p: [0.6, 1.4, 1.6], l: [-5, 1.55, -0.6], fov: 42, de: "turma", faixa: 6 },
  "dentro-porta": { p: [-0.4, 1.35, -1.0], l: [5, 1.2, 1.3], fov: 44, de: "turma", faixa: 6 },
  "dentro-porta-fechada": { p: [0.8, 1.35, 0.6], l: [5, 1.15, 2.6], fov: 40, de: "turma", faixa: 5, o: { porta: 0.02 } },
};
const dentro = (id: string, v: 1 | 2): Saida => { const q = DENTRO[id], S = v === 2 ? SalaNova : Sala; return { arte: v, cam: { p: q.p, l: q.l, fov: q.fov }, foco: q.l, faixa: q.faixa, boke: 0.8, ao: 0.4, luz: <>{luzSala([0, 1, 0], 7, q.de)}{v === 2 ? <Ambiente a="manha" /> : null}</>, nos: <S t={0.4} e={MAPA} fora={<Fora />} {...q.o} /> }; };
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => DENTRO[x] ? (o.hoje ? [1, 2] : [2]).map((v) => ({ id: `${x}-${v === 1 ? "hoje" : "nova"}`, s: () => dentro(x, v as 1 | 2) })) : daBancada([x], o).map((q) => ({ id: q.id, s: (): Saida => { const z = q.s(); return { ...z, cam: { ...z.cam, near: undefined } }; } })));
