// Folha do lugar, no estúdio: ALVO=src/pecas/lojas/prova-beira.tsx COLS=2 src/pecas/estudio/ver.sh noite,agua,apagando,estrelas,manha,alto <saida.jpg>
import React from "react";
import { dePlanos } from "../estudio/planos";
import type { Plano, Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { BeiraLago, BeiraP, LuzBeira, neblina } from "./beira";
type Q = { n: string; p: V3; l: V3; fov: number; foco?: V3; faixa?: number; b: Omit<BeiraP, "t">; luz: "dia" | "tarde" | "noite" | "estrelas" | "manha"; t?: number };
const Qs: Q[] = [
  { n: "noite", p: [1.1, 1.62, 5.4], l: [-0.15, 1.25, -6], fov: 40, foco: [0, 0.8, 1.6], b: { hora: "noite", acesas: 1 }, luz: "noite" },
  { n: "agua", p: [2.2, 1.35, -3.9], l: [-0.4, 1.15, 2.2], fov: 40, foco: [0, 0.8, 1.6], b: { hora: "tarde" }, luz: "tarde" },
  { n: "apagando", p: [0.6, 1.9, 4.2], l: [2, 4.6, -40], fov: 46, foco: [2, 4, -46], faixa: 60, b: { hora: "noite", acesas: 0.45, poste: 0 }, luz: "noite" },
  { n: "estrelas", p: [0.2, 1.75, 6.2], l: [0, 4.2, -30], fov: 50, foco: [0, 1, 1.6], faixa: 14, b: { hora: "noite", acesas: 0, poste: 0 }, luz: "estrelas" },
  { n: "manha", p: [-2.6, 1.15, 4.3], l: [1.4, 0.75, -4], fov: 36, foco: [0, 0.8, 1.6], b: { hora: "manha" }, luz: "manha" },
  { n: "alto", p: [-9, 7.5, 13], l: [1.5, 0, -12], fov: 44, foco: [0, 0.5, 0], faixa: 40, b: { hora: "dia" }, luz: "dia" } ];
const plano = (q: Q): Saida => { return { arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.05, far: 260 } as Saida["cam"], foco: q.foco, faixa: q.faixa ?? 9, boke: 0.8, ao: 0.4, nevoa: neblina(q.luz), luz: <LuzBeira hora={q.luz} poste={q.b.poste ?? (q.luz === "noite" ? 1 : 0)} />, nos: <BeiraLago t={(q.t ?? 4)} {...q.b} luz={false} /> }; };
const PLANOS: Plano[] = Qs.map((q, i) => ({ id: q.n, t0: i, f: () => plano(q) }));
export const estudio = dePlanos(PLANOS);
