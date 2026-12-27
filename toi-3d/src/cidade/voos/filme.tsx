// Um voo na tela: a folha dirige, a cidade responde.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { V3, add3, sm } from "../../v4/num";
import { PELE_K } from "../../pecas/materia";
import { TelaCidade } from "../ar";
import { Cidade } from "../Cidade";
import { Folha, dirige, tabela } from "../direcao";
import { hora } from "../horas";
import { quemCom } from "../lugares/indice";
import { alto } from "../terreno";
import { VOO1 } from "./voo1";
import { Revoada } from "./abre";
import { VOO2, VOO3 } from "./voo2";
import { Ele } from "./corrida"; import { BASE } from "./passeio";
const FOLHAS: Record<string, Folha> = { VOO1, VOO2, VOO3 };
/** quem não mora num lugar e só existe naquele voo (`T` = segundo do mundo) */
const SO: Record<string, React.FC<{ T: number; cam: V3 }>> = { VOO1: Revoada, VOO2: ({ T, cam }) => <Ele t={T - BASE} cam={cam} />, VOO3: ({ T, cam }) => <Ele t={T - BASE} cam={cam} /> };
export const VOOS = Object.fromEntries(Object.entries(FOLHAS).map(([k, f]) => [k, dirige(f, quemCom(f.desloca, f.base))]));
export const VooFilme: React.FC<{ id?: string; leve?: boolean; lista?: number[] }> = ({ id = "VOO1", leve, lista }) => { const q = useCurrentFrame(), { width: w, height: h, fps } = useVideoConfig(), V = VOOS[id], t = lista ? lista[Math.min(q, lista.length - 1)] : q / fps, c = V.cam(t), a0 = V.cam(t - 0.5 / 25), L = V.f.leva?.(t - 0.5 / 25, t) ?? [0, 0, 0], a = { ...a0, p: add3(a0.p, L as V3), l: add3(a0.l, L as V3) }, hh = V.hora(t), y = c.p[1] - Math.max(0, alto(c.p[0], c.p[2])), perto = c.foco < 7, S = SO[id]; PELE_K.value = id === "VOO3" ? 0.75 * Math.min(1, Math.max(0, hora(hh).noite) * 1.6) : 0; // de noite a luz azul deixava a pele lilás
  return <TelaCidade w={w} h={h} leve={leve} chave={id} q={{ arte: 2, cam: { ...c, near: y > 14 ? 0.3 : 0.06 }, antes: a, hora: hh, t, sombra: V.sombra(t, (x, z) => Math.max(0, alto(x, z))), molha: V.f.molha, acesa: V.f.acesa && tabela(V.f.acesa)(t), nevoa: V.f.nevoa && tabela(V.f.nevoa)(t), sol: V.f.sol && t >= V.f.sol[0][0] && t < V.f.sol[V.f.sol.length - 1][0] ? [tabela(V.f.sol.map((x) => [x[0], x[1]]))(t), tabela(V.f.sol.map((x) => [x[0], x[2]]))(t)] : undefined, borra: 0.62 * (1 - 0.5 * V.perto(t)), exp0: V.f.exp ? tabela(V.f.exp)(t) : 1, foco: perto ? c.foco : undefined, faixa: Math.max(1.2, c.foco * 0.8), boke: 1.5 * sm(7, 4, c.foco), ao: Math.max(0.5, Math.min(2.4, c.foco * 0.12)), nos: <><Cidade cam={c.p} t={t + (V.f.base ?? 0)} desloca={V.f.desloca} sem={V.f.sem} hora={hh} noite={hora(hh).noite} desde={V.desde(t)} />{S && <S T={t + (V.f.base ?? 0)} cam={c.p} />}</> }} />; };
