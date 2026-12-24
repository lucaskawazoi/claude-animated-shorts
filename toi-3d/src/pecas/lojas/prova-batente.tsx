// O batente na cozinha de verdade, nos quadros do TP10: ALVO=src/pecas/lojas/prova-batente.tsx COLS=2 src/pecas/estudio/ver.sh dois,sobe,rente,dia <saida.jpg>
import React from "react";
import { useThree } from "@react-three/fiber";
import { dePlanos } from "../estudio/planos";
import type { Plano, Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { Cozinha } from "../cozinha/sala";
import { BatenteCozinha, LuzBatente, RISCO } from "./batente";
const P: V3 = [0.33, 0, 4.2], X = P[0] + RISCO[0], Y = RISCO[1], Z = P[2] + RISCO[2];
/** a cozinha ainda não tem `semFrente`: some com o grupo da parede da frente (z = 4,2) */
const SemFrente: React.FC = () => { const { scene } = useThree(); React.useLayoutEffect(() => { scene.traverse((o) => { if (o.type === "Group" && o.position.z === 4.2 && Math.abs(o.rotation.y - Math.PI) < 1e-6) o.visible = false; }); }); return null; };
const Qs: { n: string; p: V3; l: V3; fov: number; faixa: number; novo?: number; dia?: boolean }[] = [
  { n: "dois", p: [X - 0.39, 1.08, Z + 2.9], l: [X - 0.29, 0.98, Z + 0.28], fov: 36, faixa: 1.2 },
  { n: "sobe", p: [X - 0.1, Y + 0.15, Z + 0.55], l: [X, Y + 0.11, Z], fov: 34, faixa: 0.4 },
  { n: "rente", p: [X - 0.22, Y + 0.09, Z + 0.37], l: [X + 0.01, Y - 0.01, Z], fov: 30, faixa: 0.25 },
  { n: "dia", p: [X - 0.36, 1.1, Z + 2.6], l: [X - 0.29, 1.0, Z + 0.28], fov: 36, faixa: 1.2, novo: 1, dia: true } ];
const PLANOS: Plano[] = Qs.map((q, i) => ({ id: q.n, t0: i, f: (): Saida => ({ arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.03, far: 60 } as Saida["cam"], foco: [X, Y, Z], faixa: q.faixa, boke: 1.4, ao: 0.2, vin: 0.2, luz: <LuzBatente p={P} hora={q.dia ? "dia" : "noite"} />, nos: <><Cozinha t={1.3} dia={q.dia ? 1 : 0} luz={0} /><SemFrente /><BatenteCozinha p={P} parede={[2.93, 2.27]} chao={3.4} novo={q.novo} /></> }) }));
export const estudio = dePlanos(PLANOS);
