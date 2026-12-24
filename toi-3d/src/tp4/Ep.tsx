// TP4 · o filme na linha do tempo da voz. Plano de rua usa a tela da cidade (`cidade: {…}` na Saida); interior usa o palco da v4.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Ctx, Plano, Saida, Tela, fonteVoz, planoEm } from "../v4/palco";
import { Quadro, TelaCidade } from "../cidade/ar";
import { poeArte } from "../pecas/arte";
import VOZ from "./voz.json";
import { FIM4 } from "./tempo";
import { CENAS4 } from "./cenas";
export type Rua = Omit<Quadro, "t" | "nos" | "cam">;
export type Saida4 = Saida & { /** existe = desenha na tela da cidade (céu, névoa, brilho), à hora dita */ rua?: Rua; /** câmera meio quadro antes sai sozinha, chamando o plano de novo */ semBorrao?: boolean };
export type Plano4 = { id: string; t0: number; f: (c: Ctx) => Saida4 };
export { FIM4 };
export const TODOS4: Plano4[] = [...CENAS4].sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS4) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** arte do filme inteiro: 1 = a do episódio 1; 2 = as peças novas (vira quando a gestora liberar) */
export const ARTE4: { v: 1 | 2 } = { v: 2 };
export const Quadro4: React.FC<{ t: number; leve?: boolean; fixa?: boolean; w: number; h: number; /** fora da linha do tempo: a capa */ plano?: Plano4 }> = ({ t, leve, fixa, w, h, plano }) => { fonteVoz.v = VOZ as number[]; poeArte(ARTE4.v);
  const [p, c] = plano ? [plano, { t, tt: 3, d: 6, f: 75 } as Ctx] as const : planoEm(TODOS4 as Plano[], t, FIM4); c.f = Math.round(t * 25); const s: Saida4 = { ...p.f(c), arte: ARTE4.v }; if (!s.rua) return <Tela s={s} chave={p.id} leve={leve} fixa={fixa} w={w} h={h} />;
  const d = 0.5 / 25, a = s.semBorrao || c.tt < d ? undefined : (p.f({ ...c, t: c.t - d, tt: c.tt - d }) as Saida4).cam, tr = s.tremor ?? [0, 0, 0], D = Math.hypot(...([0, 1, 2].map((i) => s.cam.l[i] - s.cam.p[i]))) * Math.tan((s.cam.fov * Math.PI) / 360), treme = (q: Saida["cam"]) => ({ ...q, p: [q.p[0] + tr[0] * D, q.p[1] + tr[1] * D, q.p[2]] as [number, number, number], l: [q.l[0] + tr[0] * D, q.l[1] + tr[1] * D, q.l[2]] as [number, number, number], roll: (q.roll ?? 0) + tr[2] * 0.25 });
  return <TelaCidade w={w} h={h} leve={leve} chave={fixa ? "fixa" : p.id} q={{ arte: ARTE4.v, foco: typeof s.foco === "number" ? s.foco : s.foco ? Math.hypot(...([0, 1, 2].map((i) => (s.foco as number[])[i] - s.cam.p[i]))) : undefined, faixa: s.faixa, boke: s.boke, ao: s.ao, dom: s.dom, ...s.rua, cam: treme(s.cam), antes: a ? treme(a) : undefined, t, nos: s.nos }} />; };
export const Ep4: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; return ok ? <Quadro4 t={t} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
