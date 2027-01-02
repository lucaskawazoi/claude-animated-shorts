// O TEMPO DA CENA 1 DO TP15 (v12): todo começo de plano e toda deixa vêm da voz (`tempos.json`, gerado por linha/recomeco-0201/tp15-cena1/tempos.py). Nenhum número de tempo escrito à mão.
import type { Ctx } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import type { V3 } from "../v4/num";
import { PELE_K } from "../pecas/materia";
import TEMPOS from "./tempos.json";
const T0 = TEMPOS.t0 as Record<string, number>, FR = TEMPOS.f as unknown as Record<string, [number, number, string][]>;
/** depois da última palavra, a xícara na mão dele e a luz do lustre descendo */
export const FIM15 = TEMPOS.fim;
/** segundos do filme em que um som da mistura toca */
export const SOM = TEMPOS.som as Record<string, number>;
/** plano do filme: o de sempre ou, com `cidade`, o da cidade (hora, lugar, sem, semGente, some, deixas: `src/cidade/USO.md`) */
export type Plano15 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; some?: string[]; deixas?: Record<string, number>; marcas?: string[]; atraso?: number; quieta?: boolean; fr: [number, number][] };
/** câmera parada nunca fica parada: quem não escreveu movimento ganha uma aproximação lenta com um passo de lado (`tela-viva`: 34 dos 118 s estavam abaixo de 35%). Começa um pouco mais aberta e termina um pouco mais perto; `quieta` desliga */
const respira = (id: string, f: (c: Ctx) => SaidaC, quieta?: boolean) => { let anda: number | undefined; const lado = [...id].reduce((a, q) => a * 31 + q.charCodeAt(0), 7) % 2 ? 1 : -1;
  return (c: Ctx): SaidaC => { PELE_K.value = 0; const s = f(c); if (quieta || !(c.d > 0)) return s;
    if (anda === undefined) { const k = (x: number) => f({ ...c, tt: x, t: c.t - c.tt + x }).cam, m = (x: number) => { const a = k(x), b = k(x + 0.04), D = Math.hypot(...a.p.map((v, i) => v - a.l[i])); return ((Math.hypot(...a.p.map((v, i) => v - b.p[i])) + Math.hypot(...a.l.map((v, i) => v - b.l[i]))) / D + Math.abs(a.fov - b.fov) / a.fov) / 0.04; }; anda = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 0.95].map((q) => m(q * c.d)).sort((a, b) => a - b)[3]; } // a do meio: corte de câmera dentro do plano não conta como movimento
    const falta = 1 - Math.min(1, anda / 0.04); if (falta <= 0) return s; const { p, l } = s.cam, v = l.map((q, i) => q - p[i]), h = Math.hypot(v[0], v[2]) || 1, u = Math.min(c.tt, 5) - 0.25 * Math.min(c.d, 5), z = 0.036 * falta * u, x = 0.018 * falta * lado * u;
    return { ...s, cam: { ...s.cam, p: [p[0] + v[0] * z - v[2] * x * (Math.hypot(...v) / h), p[1] + v[1] * z, p[2] + v[2] * z + v[0] * x * (Math.hypot(...v) / h)] as V3 } }; }; };
/** `[id, f, opções]`: o começo do plano vem da voz (`tempos.json`, gerado por linha/tp15/tempos-planos.py). Um id com ponto (`06d.2`) é um corte a mais dentro do plano: diga `em` = segundos depois do começo dele */
export const cena = (L: [string, (c: Ctx) => SaidaC, (Partial<Plano15> & { em?: number })?][]): Plano15[] => L.map(([id, f, o = {}]) => { const { em = 0, ...r } = o, b = id.split(".")[0]; if (T0[b] === undefined) throw new Error("plano sem tempo: " + id); if (r.sem?.includes("passeio")) r.semGente = [...(r.semGente ?? []), "passeio-leste", "passeio-oeste"]; /* gente solta que a cidade ganhou depois: passava colada na câmera */ return { id, t0: T0[b] + em, f: respira(id, f, r.quieta), fr: frases(b), ...r }; });
/** as frases do plano, em segundos desde o começo dele: `frases("02i")[1][0]` = quando a segunda frase começa */
export const frases = (id: string): [number, number][] => (FR[id] ?? []).map(([a, b]) => [a - T0[id], b - T0[id]]);
/** começo da frase `i` do plano, em segundos do plano */
export const fala = (id: string, i = 0) => frases(id)[i][0];

/** segundos entre o começo de dois planos da voz */
export const entre = (a: string, b: string) => T0[b] - T0[a];
/** começo da palavra, em segundos do plano: `dito("03d", "pedra")`; a segunda vez que ela aparece, `dito("03d", "pedra", 1)` */
export const dito = (id: string, palavra: string, n = 0) => { const L = (TEMPOS.p as unknown as Record<string, [number, string][]>)[id].filter(([, w]) => w === palavra.toLowerCase()); if (!L[n]) throw new Error(`«${palavra}» não está em ${id}`); return L[n][0] - T0[id]; };

