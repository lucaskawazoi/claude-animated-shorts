// O palco do TP3. Um plano devolve um `Quadro` da cidade suspensa (`cidade`) ou uma `Saida` da v4 (interior). O borrão sai sozinho: a câmera é avaliada meio obturador antes. A tela da cidade fica montada entre os cortes (montar a cidade custa segundos).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Olho, Quadro, TelaCidade } from "../cidade/ar";
import { hora as poe } from "../cidade/horas";
import { Alguem, At } from "../cidade/gente";
import { useFonts } from "../Beats";
import { Def, F, Pose, PoseP, World } from "../v4/atuar";
import { V3, cl, dist3, mix, mix3 as lerp3, sm } from "../v4/num";
import { Saida, Tela, Vivo, fonteVoz } from "../v4/palco";
import { Suspensa, SuspensaP } from "./suspensa";
import { FIM3 } from "./tempo";
import VOZ from "./voz.json";
import { poeArte } from "../pecas/arte";

export type C3 = { t: number; /** segundos desde o corte */ tt: number; /** duração */ d: number; /** 0..1 no plano */ u: number };
export type S3 = Partial<Omit<Quadro, "cam" | "nos" | "antes" | "t">> & { cam: Olho; nos: React.ReactNode; /** ajustes da cidade em volta; null = sem cidade */ cidade?: Partial<SuspensaP> | null };
export type Plano3 = { id: string; t0: number; f: (c: C3) => S3; v4?: undefined } | { id: string; t0: number; v4: (c: C3) => Saida; f?: undefined };
const ctx = (p: Plano3, t: number, t1: number): C3 => ({ t, tt: t - p.t0, d: t1 - p.t0, u: cl((t - p.t0) / (t1 - p.t0)) });
export const emCena = (ps: Plano3[], t: number, fim = FIM3): [Plano3, number] => { let i = ps.length - 1; while (i > 0 && t < ps[i].t0 - 1e-6) i--; return [ps[i], ps[i + 1]?.t0 ?? fim]; };
/** `lista` = segundos avulsos (fotos) */
export const Filme3: React.FC<{ planos: Plano3[]; de?: number; leve?: boolean; lista?: number[]; /** 2 = peças novas (src/pecas) */ arte?: 1 | 2 }> = ({ planos, de = 0, leve, lista, arte = 1 }) => {
  poeArte(arte); fonteVoz.v = VOZ as number[]; const fr = useCurrentFrame(), { fps, width: w, height: h } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : de + fr / fps, [p, t1] = emCena(planos, t), c = ctx(p, t, t1);
  if (!ok) return <AbsoluteFill />;
  if (p.v4) return <Tela s={{ arte, ...p.v4(c) }} chave={p.id} leve={leve} w={w} h={h} />;
  const s = p.f!(c), a = t - 0.018 >= p.t0 ? p.f!(ctx(p, t - 0.018, t1)).cam : undefined, H = s.hora ?? 7, { cidade, ...q } = s;
  return <TelaCidade w={w} h={h} leve={leve} chave={p.id} q={{ arte, foco: dist3(s.cam.p, s.cam.l), ...q, hora: H, t, antes: a, nos: <>{cidade === null ? null : <Suspensa cam={s.cam.p} t={t} hora={H} noite={poe(H).noite} {...cidade} />}<React.Fragment key={p.id}>{s.nos}</React.Fragment></> }} />;
};
/** câmera entre dois olhos, com curva suave; `u` 0..1 */
export const entre = (a: Olho, b: Olho, u: number): Olho => ({ ...a, p: lerp3(a.p, b.p, u), l: lerp3(a.l, b.l, u), fov: mix(a.fov, b.fov, u), roll: mix(a.roll ?? 0, b.roll ?? 0, u) });
/** rota com vários olhos no tempo: [segundo, olho][] → câmera suave (Catmull-Rom na posição e no alvo) */
export const rota = (ks: [number, Olho][], t: number): Olho => { let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++; const K = (j: number) => ks[Math.max(0, Math.min(ks.length - 1, j))][1], u = cl((t - ks[i][0]) / (ks[i + 1][0] - ks[i][0])), cr = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u), v = (f: (o: Olho) => V3): V3 => [0, 1, 2].map((q) => cr(f(K(i - 1))[q], f(K(i))[q], f(K(i + 1))[q], f(K(i + 2))[q])) as V3, n = (f: (o: Olho) => number) => mix(f(K(i)), f(K(i + 1)), u); return { p: v((o) => o.p), l: v((o) => o.l), fov: n((o) => o.fov), roll: n((o) => o.roll ?? 0) }; };
/** mão nervosa: tremor pequeno e contínuo da câmera, em metros */
/** careta `ct` a partir de `t0`: salta em 2 quadros, segura, volta em 4 (`arte-primeiro/heroi/CARETAS-QUANDO.md`). Soma na pose: `soma(p, faz(x, t0, 0.8, "zoeira"))` */
export const faz = (x: number, t0: number, d: number, ct: string): PoseP => { const u = x - t0; return u < 0 || u > d ? {} : { ct, cf: u < 0.2 ? 1.05 * sm(0, 0.2, u) : Math.min(1, (d - u) / 0.2) }; };
export const mao = (o: Olho, t: number, k = 0.012): Olho => { const n = (a: number) => Math.sin(t * 1.7 + a) + 0.6 * Math.sin(t * 2.9 + a * 2.3) + 0.3 * Math.sin(t * 5.3 + a * 3.1); return { ...o, p: [o.p[0] + k * n(0), o.p[1] + k * n(2), o.p[2] + k * n(4)], l: [o.l[0] + k * 0.7 * n(1), o.l[1] + k * 0.7 * n(3), o.l[2] + k * 0.7 * n(5)] }; };
/** pancada: tremor que nasce em `t0` e morre em `s` segundos */
export const bate = (o: Olho, t: number, t0: number, k = 0.06, s = 0.45): Olho => { const u = t - t0; if (u < 0 || u > s) return o; const a = k * (1 - u / s) ** 2; return { ...o, p: [o.p[0] + a * Math.sin(u * 71), o.p[1] + a * Math.cos(u * 83), o.p[2]], l: [o.l[0] + a * 0.6 * Math.sin(u * 67), o.l[1] + a * 0.8 * Math.cos(u * 79), o.l[2]] }; };
export type Quem = React.FC<any> | Def;
/** boca aberta parada mais de 1 s lê como foto (`boca.tsx`, 24/12): quem não está falando respira pela boca; a risada bate mais rápido (do TP9) */
const folego = (p: Pose, t: number, s: number): Pose => { const w = cl(((p.mo ?? 0) - 0.32) / 0.12) * (p.ct ? 1 - cl(p.cf ?? 1) : 1); if (!w) return p; const ri = (p.mc ?? 0) > 0.55, k = (ri ? 0.32 : 0.16) * (0.5 - 0.5 * Math.cos(2 * Math.PI * (ri ? 4.1 : 1.8) * t + s * 2.4)); return { ...p, mo: p.mo * (1 - w * k) }; };
/** boneco no mundo, criança (Def) ou adulto (componente do elenco) */
export const Bon: React.FC<{ d: Quem; at: At; t: number; cam: V3; t0?: number; seed?: number; q?: number; lod?: number; vida?: number; diz?: [number, number]; semMola?: boolean; [k: string]: unknown }> = ({ d, at: at0, t, cam, t0, seed = 0, ...r }) => { const at: At = (x) => { const q = at0(x); return r.diz && x >= r.diz[0] - 0.1 && x <= r.diz[1] + 0.1 ? q : { ...q, p: folego(q.p as Pose, x, seed) }; }; (globalThis as { BONS?: unknown[] }).BONS?.push({ d, at, t }); if (typeof d !== "function") return <Alguem d={d} at={at} t={t} cam={cam} t0={t0} seed={seed} {...r} />; const w = at(t).w.pos as V3, D = Math.hypot(w[0] - cam[0], w[1] + 0.8 - cam[1], w[2] - cam[2]), A = d; return D > 90 ? null : <A at={at} t={t} t0={t0 ?? Math.max(0, t - 0.7)} cam={cam} seed={seed} q={r.q ?? (D > 12 ? 420 : D > 5 ? 800 : 1200)} {...r} />; };
export type At3 = (t: number) => { p: Pose; w: World };
/** o herói disfarçando: boca curta de lado e uma sobrancelha só. A boca ondulada de `F.nervoso` lia como bobo (dois leitores, 24/12) */
export const NERVO: PoseP = { ...F.nervoso, mv: 0, mw: 0.4, ms: 0.45, mc: -0.12, b0: 0.38, b1: 0.02 };
export { Vivo, sm };
