// Fotos do TP5 no estúdio: os planos do filme e, com nome `sala-…`, câmeras de prova da sala sem gente.
import React from "react";
import { Cam, Plano, Saida, fonteVoz } from "../v4/palco";
import { LuzSalaDia } from "../pecas/casa/sala";
import { V3 } from "../v4/num";
import { dePlanos } from "../pecas/estudio/planos";
import { Caixa } from "../pecas/formas";
import { Sol } from "./luz5";
import { Alface5, BancaFeira5, PeixeCara5 } from "./feira5";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import VOZ from "./voz.json";
import { TODOS5 as FILME5 } from "./Ep";
import { CAPAS5N } from "./capa2";
const TODOS5 = [...FILME5, ...CAPAS5N];
import { Luz5, MESTRE, Sala5, Sala5P } from "./lugar-sala5";
const q = (id: string, cam: Cam, alvo: V3, s: Partial<Sala5P> = {}, dia = false, mais: Partial<Saida> = {}) => ({ id: `sala-${id}`, t0: 1e5, f: (c: { t: number }) => ({ cam, faixa: 2.4, boke: 1.1, ao: 0.2, luz: dia ? <LuzSalaDia alvo={alvo} /> : <Luz5 alvo={alvo} />, nos: <Sala5 t={c.t} cam={cam.p} {...((dia ? { dia } : {}) as any)} {...s} />, ...mais }) });
const f = (id: string, cam: Cam, no: (t: number) => React.ReactNode) => ({ id: `f-${id}`, t0: 1e5, f: (c: { t: number }) => ({ cam, faixa: 2, boke: 0.8, ao: 0.2, luz: <Sol alvo={[0, 0.7, 0]} r={3} />, nos: <><Caixa s={[30, 0.1, 30]} p={[0, -0.05, 0]} m="concreto" c="#d8c3a0" /><Caixa s={[30, 14, 0.1]} p={[0, 6, cam.p[2] > 0 ? -5 : 5]} m="parede" c="#9fd0ea" />{no(c.t)}</> }) });
const PROVA = [
  q("mestre", MESTRE, [0, 0.6, -1.2], { sem: "S" }), q("dia", MESTRE, [0, 0.6, -1.2], { sem: "S" }, true), q("dia-sul", { p: [0.9, 1.25, -1.5], l: [-0.6, 0.85, 1.7], fov: 46 }, [0, 0.6, 1.0], { sem: "N", semPolt: true, semAbajur: true, semMesinha: true, cort: false }, true),
  q("oeste", { p: [1.9, 1.15, 0.2], l: [-2.4, 0.85, -0.15], fov: 40 }, [-1.6, 0.6, 0], { sem: "L" }), q("leste", { p: [-1.9, 1.2, 0.35], l: [2.4, 0.9, -0.1], fov: 38 }, [1.6, 0.6, 0], { sem: "O", tv: true } as any), q("sul", { p: [0, 1.15, -2.6], l: [-0.1, 1.0, 1.7], fov: 38 }, [0, 0.6, 1.1], { sem: "N", semPolt: true, semAbajur: true, semMesinha: true, cort: false }),
  q("marca", { p: [-1.35, 0.95, -0.55], l: [-1.42, 0.9, -1.7], fov: 42 }, [-1.4, 0.6, -1.5]), q("batente", { p: [-1.35, 0.85, 0.1], l: [-2.4, 0.78, -0.02], fov: 40 }, [-2.0, 0.6, 0.1]), q("mesa", { p: [-0.55, 0.85, -0.45], l: [-0.68, 0.46, -1.32], fov: 34 }, [-0.7, 0.4, -1.2]), q("espelho", { p: [0.9, 1.2, 0.5], l: [2.4, 0.95, -0.1], fov: 44 }, [2.0, 0.6, 0], { sem: "O" }), q("vao", { p: [1.45, 1.1, 0.0], l: [1.45, 1.05, -2.2], fov: 44 }, [1.45, 0.6, -1.7], { cort: { abre: 1 } }), q("polt", { p: [0.75, 0.95, 0.35], l: [0.2, 0.55, -1.1], fov: 34 }, [0.2, 0.5, -1]), q("chao", { p: [0.5, 1.7, 2.0], l: [-0.2, 0, -0.2], fov: 44 }, [0, 0, 0], { sem: "S" }),
  f("banca", { p: [-1.2, 1.5, -2.9], l: [0, 1.05, 0], fov: 44 }, (t) => <BancaFeira5 p={[0, 0, 0]} t={t} />), f("banca2", { p: [1.6, 1.35, -1.5], l: [0.5, 0.95, 0], fov: 40 }, (t) => <BancaFeira5 p={[0, 0, 0]} t={t} />), f("tras", { p: [0.55, 1.42, 1.35], l: [0.06, 0.66, -0.6], fov: 38 }, (t) => <BancaFeira5 p={[0, 0, 0]} t={t} />),
  f("alface", { p: [0, 1, 1.5], l: [0, 1, 0], fov: 34 }, (t) => <Alface5 p={[0, 1, 0]} t={t} lagarta s={1.2} />), f("peixe", { p: [0.25, 1.05, 1.5], l: [0, 1, 0], fov: 34 }, (t) => <PeixeCara5 p={[0, 1, 0]} t={t} />), f("peixe2", { p: [0.25, 1.05, 1.5], l: [0, 1, 0], fov: 34 }, (t) => <PeixeCara5 p={[0, 1, 0]} t={t} despreza={1} />),
] as unknown as Plano[];
const parado = dePlanos([...(TODOS5 as any), ...PROVA], () => { fonteVoz.v = VOZ as number[]; });
/** plano de cidade sai pela tela da cidade, com a cidade inteira em volta */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = TODOS5.findIndex((p) => p.id === id), p = TODOS5[i]; if (!p?.cidade) return parado([x], o); const d = Math.min(6, (TODOS5[i + 1]?.t0 ?? p.t0 + 2) - p.t0), t = p.t0 + d * Number(u ?? 0.5);
  return (o.hoje ? [1, 2] : [o.arte ?? 2]).map((a) => ({ id: `${x}-a${a}`, s: () => { throw new Error("plano de cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => { fonteVoz.v = VOZ as number[]; return <FilmeCidade planos={TODOS5.map((q) => ({ ...q, f: (c: any) => ({ ...q.f(c), arte: a }) })) as unknown as PlanoC[]} fim={t + 60} leve={leve} lista={[t]} hora={8.2} base={40 + (p.atraso ?? 0)} />; } })); });
