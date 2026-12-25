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
/** planos de câmera parada em que a tela morria por 1 s (medido no filme pronto, `tela-viva.py` < 35%): a câmera dá a volta na mira (rad/s, + = para a direita de quem filma) e chega perto (fração da distância por segundo) */
const ANDA: Record<string, [number, number]> = { "q3.2b": [0.05, 0.05], "q3.5a": [0.05, 0.04], "q3.9": [-0.05, 0.05], "q2.1d": [0.06, 0.05], "q5.10a": [0.07, 0.05], "q5.12": [0.05, 0.05], "q5.26b": [0.05, 0.05], "q5.27": [0.05, 0.05], "q10.3": [0.05, 0.05], "q12.2e": [-0.05, 0.05], "q12.3b": [0.05, 0.05], "q12.9a": [0.12, 0.06], "q12.13": [0.05, 0.04], "q14.6a": [0.05, 0.05], "q14.6b": [0.05, 0.04], "q14.12c": [0.06, 0.04], "q14.14b": [0.06, 0.05], "q14.20b": [0.07, 0.05], "q14.21": [-0.06, 0.06], "q16.6": [0.06, 0.05] };
export const anda = (s: Saida14, [g, z]: [number, number], u: number): Saida14 => { const { p, l } = s.cam, x = p[0] - l[0], h = p[2] - l[2], a = g * u, k = 1 - z * u; return { ...s, cam: { ...s.cam, p: [l[0] + k * (x * Math.cos(a) + h * Math.sin(a)), l[1] + k * (p[1] - l[1]), l[2] + k * (h * Math.cos(a) - x * Math.sin(a))] } }; };
export const TODOS14: Plano14[] = [...CENAS14].sort((a, b) => a.t0 - b.t0).map((p) => ANDA[p.id] ? { ...p, f: (c: Ctx) => anda(p.f(c), ANDA[p.id], c.tt) } : p);
for (const id in ANDA) if (!TODOS14.some((p) => p.id === id)) throw new Error("câmera para plano que não existe: " + id);
{ const ids = new Set<string>(); for (const p of TODOS14) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Quadro14: React.FC<{ t: number; leve?: boolean; fixa?: boolean; w: number; h: number }> = ({ t, leve, fixa, w, h }) => { fonteVoz.v = VOZ as number[]; poeArte(2);
  const [p, c] = planoEm(TODOS14 as Plano[], t, FIM14); c.f = Math.round(t * 25); const s: Saida14 = { ...p.f(c), arte: 2 }; if (!s.rua) return <Tela s={s} chave={p.id} leve={leve} fixa={fixa} w={w} h={h} />;
  const d = 0.5 / 25, a = s.semBorrao || c.tt < d ? undefined : (p.f({ ...c, t: c.t - d, tt: c.tt - d }) as Saida14).cam, tr = s.tremor ?? [0, 0, 0], D = Math.hypot(...([0, 1, 2].map((i) => s.cam.l[i] - s.cam.p[i]))) * Math.tan((s.cam.fov * Math.PI) / 360), treme = (q: Saida["cam"]) => ({ ...q, p: [q.p[0] + tr[0] * D, q.p[1] + tr[1] * D, q.p[2]] as [number, number, number], l: [q.l[0] + tr[0] * D, q.l[1] + tr[1] * D, q.l[2]] as [number, number, number], roll: (q.roll ?? 0) + tr[2] * 0.25 });
  return <TelaCidade w={w} h={h} leve={leve} chave={fixa ? "fixa" : p.id} q={{ arte: 2, foco: typeof s.foco === "number" ? s.foco : s.foco ? Math.hypot(...([0, 1, 2].map((i) => (s.foco as number[])[i] - s.cam.p[i]))) : undefined, faixa: s.faixa, boke: s.boke, ao: s.ao, dom: s.dom, ...s.rua, cam: treme(s.cam), antes: a ? treme(a) : undefined, t, nos: s.nos }} />; };
export const Ep14: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; return ok ? <Quadro14 t={t} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
