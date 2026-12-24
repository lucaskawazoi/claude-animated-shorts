// Folha do lugar, no estúdio: ALVO=src/pecas/lojas/prova-sorveteria.tsx COLS=2 src/pecas/estudio/ver.sh fila,balcao,porta,chao <saida.jpg>   (mais: sai, mesa, atende, batedeira)
import React from "react";
import { useThree } from "@react-three/fiber";
import { estudio as pecas } from "../Bancada";
import { dePlanos } from "../estudio/planos";
import type { Plano, Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { BolaCaida, Casquinha, LUGARES_SORVETERIA as L, LuzSorveteria, Sorveteria } from "./sorveteria";
type Q = { n: string; p: V3; l: V3; fov: number; foco?: V3; faixa?: number; mais?: React.ReactNode };
const Qs: Q[] = [
  { n: "fila", p: [4.7, 1.55, -0.35], l: [-0.35, 1.02, -1.75], fov: 40, foco: [0.4, 1, -1.6], faixa: 9 },
  { n: "balcao", p: [0.62, 1.62, -1.42], l: [-0.12, 1.03, -3.0], fov: 46, foco: [0, 1, -2.7], faixa: 4 },
  { n: "porta", p: [2.3, 1.6, 6.4], l: [-0.05, 1.95, -0.4], fov: 46, foco: [0, 1.4, 0], faixa: 10 },
  { n: "chao", p: [0.12, 0.44, 2.3], l: [-0.42, 0.1, 1.3], fov: 42, foco: L.bola, faixa: 2.2, mais: <><BolaCaida p={L.bola} u={0.35} r={[0, 0.5, 0]} /><Casquinha p={[-0.02, 0.24, 1.5]} r={[0.05, 0, -0.12]} sabores={["morango"]} semBola /></> },
  { n: "sai", p: [0.9, 1.5, -2.1], l: [-0.35, 1.05, 2.2], fov: 48, foco: [0, 1, 0.4], faixa: 9 },
  { n: "mesa", p: [-0.72, 1.28, -0.5], l: [-1.92, 0.68, -1.12], fov: 44, foco: [-1.88, 0.74, -1.03], faixa: 2.6 },
  { n: "atende", p: [-1.0, 1.72, -4.05], l: [0.45, 0.95, -1.2], fov: 52, foco: [0.2, 1.1, -2.8], faixa: 7 },
  { n: "batedeira", p: [0.62, 1.32, -3.4], l: [1.12, 1.16, -4.12], fov: 42, foco: [1.12, 1.1, -4.1], faixa: 1.6 } ];
const Conta: React.FC<{ n: string }> = ({ n }) => { const { scene } = useThree(); React.useEffect(() => { let t = 0, m = 0; scene.traverse((o: any) => { if (!o.isMesh || !o.visible) return; const g = o.geometry; t += ((g.index ? g.index.count : g.attributes.position.count) / 3) * (o.isInstancedMesh ? o.count : 1); m++; }); console.log(`>> tri sorveteria ${n}: ${Math.round(t)} em ${m} malhas`); }); return null; };
const plano = (q: Q): Saida => ({ arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.03, far: 120 } as Saida["cam"], foco: q.foco, faixa: q.faixa ?? 8, boke: 0.8, ao: 0.35, luz: <LuzSorveteria />, nos: <><Sorveteria t={1.3} luz={false} />{q.mais}<Conta n={q.n} /></> });
const PLANOS: Plano[] = Qs.map((q, i) => ({ id: q.n, t0: i, f: () => plano(q) }));
const lugar = dePlanos(PLANOS);
/** aceita também as peças da bancada, para uma leva só: fila,balcao,casquinha@2 */
export const estudio: typeof lugar = (ids, o) => ids.flatMap((x) => (PLANOS.some((p) => p.id === x.split("@")[0]) ? lugar([x], o) : pecas([x], o)));
