// TP14 · o filme na linha do tempo da voz. Plano de rua usa a tela da cidade (`rua: {…}` na Saida); interior usa o palco da v4. Arte 2 no filme inteiro.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Ctx, Plano, Saida, Tela, fonteVoz, planoEm } from "../v4/palco";
import { Quadro, TelaCidade } from "../cidade/ar";
import { poeArte } from "../pecas/arte";
import VOZ from "./voz.json";
import { FIM14 } from "./tempo";
import { CENAS14 } from "./cenas";
export type Rua = Omit<Quadro, "t" | "nos" | "cam">;
export type Saida14 = Saida & { /** existe = desenha na tela da cidade (céu, névoa, brilho), à hora dita */ rua?: Rua; /** câmera meio quadro antes sai sozinha, chamando o plano de novo */ semBorrao?: boolean };
export type Plano14 = { id: string; t0: number; f: (c: Ctx) => Saida14 };
export { FIM14 };
export const TODOS14: Plano14[] = [...CENAS14].sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS14) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Quadro14: React.FC<{ t: number; leve?: boolean; fixa?: boolean; w: number; h: number }> = ({ t, leve, fixa, w, h }) => { fonteVoz.v = VOZ as number[]; poeArte(2);
  const [p, c] = planoEm(TODOS14 as Plano[], t, FIM14); c.f = Math.round(t * 25); const s: Saida14 = { ...p.f(c), arte: 2 }; if (!s.rua) return <Tela s={s} chave={p.id} leve={leve} fixa={fixa} w={w} h={h} />;
  const d = 0.5 / 25, a = s.semBorrao || c.tt < d ? undefined : (p.f({ ...c, t: c.t - d, tt: c.tt - d }) as Saida14).cam, tr = s.tremor ?? [0, 0, 0], D = Math.hypot(...([0, 1, 2].map((i) => s.cam.l[i] - s.cam.p[i]))) * Math.tan((s.cam.fov * Math.PI) / 360), treme = (q: Saida["cam"]) => ({ ...q, p: [q.p[0] + tr[0] * D, q.p[1] + tr[1] * D, q.p[2]] as [number, number, number], l: [q.l[0] + tr[0] * D, q.l[1] + tr[1] * D, q.l[2]] as [number, number, number], roll: (q.roll ?? 0) + tr[2] * 0.25 });
  return <TelaCidade w={w} h={h} leve={leve} chave={fixa ? "fixa" : p.id} q={{ arte: 2, foco: typeof s.foco === "number" ? s.foco : s.foco ? Math.hypot(...([0, 1, 2].map((i) => (s.foco as number[])[i] - s.cam.p[i]))) : undefined, faixa: s.faixa, boke: s.boke, ao: s.ao, dom: s.dom, ...s.rua, cam: treme(s.cam), antes: a ? treme(a) : undefined, t, nos: s.nos }} />; };
export const Ep14: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; return ok ? <Quadro14 t={t} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
