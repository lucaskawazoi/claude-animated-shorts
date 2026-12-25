// TP2 · a tela do filme: interior usa o palco da v4; plano de rua usa a tela da cidade (`rua: {…}` na Saida, ou `naRua(cam, nos, {hora})`). Mesmo jeito do TP14.
import React from "react";
import { Cam, Ctx, Plano, Saida, Tela, fonteVoz } from "../v4/palco";
import { Quadro, TelaCidade } from "../cidade/ar";
import { LENTES, LenteT } from "../cidade/gente";
import { poeArte } from "../pecas/arte";
import { PELE, PELE_K } from "../pecas/materia";
PELE_K.value = 0.7; // rosto branco em qualquer hora: o sol das 16h30 deixava laranja, a noite roxo (medido em 24/12)
import VOZB from "./voz.json";
/** depois da `LuzQuarto` de noite, na `luz` da cena: o rosto dela sai cinza com a pele guardando o branco */
export const Claro: React.FC<{ x?: number }> = ({ x = 0.72 }) => { PELE.value.x = x; return null; };
export type Rua = Omit<Quadro, "t" | "nos" | "cam">;
export type SaidaR = Saida & { /** existe = desenha na tela da cidade (céu, sol, névoa), à hora dita */ rua?: Rua; semBorrao?: boolean };
export type PlanoR = { id: string; t0: number; f: (c: Ctx) => SaidaR };
export const naRua = (cam: Cam, nos: React.ReactNode, o: Omit<Partial<SaidaR>, "rua"> & { hora?: number; rua?: Partial<Rua> } = {}): SaidaR => { const { hora = 9.5, rua, ...r } = o; return { cam, nos, ...r, rua: { hora, ...rua } }; };
/** as 5 câmeras do plano, para a multidão saber quem aparece grande (`LENTES`) */
const LP = new Map<string, LenteT[]>(), poeLentes = (p: PlanoR, d: number) => { let L = LP.get(p.id); if (!L) { L = [0, 0.25, 0.5, 0.75, 0.99].map((x) => { const tt = x * d, t = p.t0 + tt; return { ...p.f({ t, tt, d, f: Math.round(t * 25) }).cam, t }; }); LP.set(p.id, L); } LENTES.v = L; };
const D3 = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const TelaR: React.FC<{ p: PlanoR; c: Ctx; leve?: boolean; fixa?: boolean; w: number; h: number; chave?: string; arte?: 1 | 2 }> = ({ p, c, leve, fixa, w, h, chave = p.id, arte = 2 }) => {
  fonteVoz.v = VOZB as number[]; poeArte(arte); poeLentes(p, c.d); const s: SaidaR = { ...p.f(c), arte }; if (!s.rua) return <Tela s={s} chave={chave} leve={leve} fixa={fixa} w={w} h={h} />;
  const d = 0.5 / 25, a = s.semBorrao || c.tt < d ? undefined : p.f({ ...c, t: c.t - d, tt: c.tt - d }).cam, tr = s.tremor ?? [0, 0, 0], k = D3(s.cam.l, s.cam.p) * Math.tan((s.cam.fov * Math.PI) / 360);
  const treme = (q: Cam) => ({ ...q, p: [q.p[0] + tr[0] * k, q.p[1] + tr[1] * k, q.p[2]] as [number, number, number], l: [q.l[0] + tr[0] * k, q.l[1] + tr[1] * k, q.l[2]] as [number, number, number], roll: (q.roll ?? 0) + tr[2] * 0.25 });
  return <TelaCidade w={w} h={h} leve={leve} chave={fixa ? "fixa" : chave} q={{ arte, foco: typeof s.foco === "number" ? s.foco : s.foco ? D3(s.foco, s.cam.p) : undefined, faixa: s.faixa, boke: s.boke, ao: s.ao, dom: s.dom, ...s.rua, cam: treme(s.cam), antes: a ? treme(a) : undefined, t: c.t, nos: s.nos }} />;
};
/** fotos no estúdio: `estudio(["b5.1@0.4", …])`, @ = fração do plano */
export const estudioDe = (T: PlanoR[]) => { T = [...T].sort((a, b) => a.t0 - b.t0); (globalThis as any).__planos = T.map((p) => [p.id, p.t0]); /* o modo filme pergunta à página */ return (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = T.findIndex((p) => p.id === id); if (i < 0) throw new Error("plano não existe: " + id); const p = T[i], d = (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0, tt = Math.min(6, d) * Number(u ?? 0.5), c = { t: p.t0 + tt, tt, d, f: Math.round((p.t0 + tt) * 25) };
  /* só plano de rua traz tela própria: interior usa a tela fixa do estúdio, que não reabre a cada foto */ const faz = (): SaidaR => { fonteVoz.v = VOZB as number[]; poeArte(2); poeLentes(p, c.d); return { ...p.f(c), arte: 2 }; };
  return [{ id: x, s: faz, ...(faz().rua ? { tela: (w: number, h: number, leve: boolean) => <TelaR p={p} c={c} leve={leve} fixa w={w} h={h} /> } : {}) }]; }); };
void ({} as Plano);
