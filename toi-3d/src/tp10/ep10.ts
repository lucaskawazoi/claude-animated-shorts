// O tipo de plano do TP10: o de sempre (`Plano` da v4) ou, com `cidade`, o da cidade (`PlanoC`: hora, lugar, sem, semGente, deixas).
import type { Ctx, Saida } from "../v4/palco";
import type { V3 } from "../v4/num";
import type { SaidaC } from "../cidade/cena";
export type Plano10 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; deixas?: Record<string, number>; marcas?: string[] };

/** o mesmo plano filmado na cidade: a luz vem da hora, não do plano (tire a `<Sala>` e ponha o lugar no plano) */
export const aoAr = (s: SaidaC, o: Partial<SaidaC> = {}): SaidaC => ({ acesa: 1, ...s, luz: undefined, nevoa: undefined, cam: { near: 0.04, p: s.cam.p, l: s.cam.l, fov: s.cam.fov, roll: s.cam.roll }, ...o });

/** outro olho para a mesma ação: anda o ponto olhado (`l`), gira em volta dele (`g`, radianos, + = câmera vai para a direita), chega (`k` < 1) ou afasta, sobe (`y`), troca a lente */
export type Olhar = { l?: V3; g?: number; k?: number; y?: number; fov?: number };
type Cam = Saida["cam"];
export const mira = (c: Cam, o: Olhar): Cam => { const { l = [0, 0, 0], g = 0, k = 1, y = 0, fov = c.fov } = o, L: V3 = [c.l[0] + l[0], c.l[1] + l[1], c.l[2] + l[2]], d = [c.p[0] - c.l[0], c.p[1] - c.l[1], c.p[2] - c.l[2]], s = Math.sin(g), q = Math.cos(g); return { ...c, l: L, p: [L[0] + k * (d[0] * q + d[2] * s), L[1] + k * d[1] + y, L[2] + k * (d[2] * q - d[0] * s)], fov }; };
/** corta o plano `p` (que acaba em `fim`) nos segundos do filme dados, SEM parar a ação: cada pedaço é a mesma cena vista por outro `Olhar`. O 1º pedaço (até o 1º corte) fica como estava, ou com o olhar `um` */
export const corta = (p: Plano10, fim: number, cortes: [number, Olhar | ((c: Cam, tt: number) => Cam)][], um?: Olhar | ((c: Cam, tt: number) => Cam)): Plano10[] => ([[p.t0, um ?? {}], ...cortes] as typeof cortes).map(([t0, o], i): Plano10 => ({ ...p, id: i ? `${p.id}'${i}` : p.id, t0, f: (c) => { const C = { ...c, tt: c.t - p.t0, d: fim - p.t0 }, s = p.f(C), cam = typeof o === "function" ? o(s.cam, c.tt) : mira(s.cam, o), D = (x: Cam) => Math.hypot(x.p[0] - x.l[0], x.p[1] - x.l[1], x.p[2] - x.l[2]); return { ...s, cam, foco: typeof s.foco === "number" ? Math.max(0.2, s.foco + D(cam) - D(s.cam)) : s.foco }; } }));
