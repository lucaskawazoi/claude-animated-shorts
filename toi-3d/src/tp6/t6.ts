// TP6 · o relógio do filme: todo plano nasce de uma frase da voz (`tempos.json`, feito por `voz/montar.py`). Regravou a voz, o filme inteiro se reajusta.
import type { Ctx, Plano, Saida } from "../v4/palco";
import type { PlanoC, SaidaC } from "../cidade/cena";
import TEMPOS from "./tempos.json";
type Fr = { a: number; b: number; p: [string, number, number][]; txt: string };
export const FR = TEMPOS.frases as unknown as Record<string, Fr>;
export const FIM6 = TEMPOS.fim;
const f = (id: string) => { const x = FR[id]; if (!x) throw new Error("frase que não existe: " + id); return x; };
/** começo e fim da frase «cena.n» no filme */
export const A = (id: string) => f(id).a;
export const Z = (id: string) => f(id).b;
const limpa = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
/** começo da palavra `w` na frase (a `n`-ésima vez que aparece) */
export const PAL = (id: string, w: string, n = 1) => { let k = 0; for (const [p, a] of f(id).p) if (limpa(p) === limpa(w) && ++k === n) return a; throw new Error(`palavra «${w}» não está em ${id}: ${f(id).txt}`); };
/** intervalo em que a frase é falada, para a boca (`diz`) */
export const DIZ = (id: string, ate = id): [number, number] => [A(id), Z(ate)];
/** plano que sabe os próprios instantes: `x(segundo do filme)` = segundo do plano */
export type C6 = Ctx & { x: (s: number) => number };
export type Plano6 = Plano & { cidade?: true };
export const pl = (id: string, t0: number, g: (c: C6) => Saida): Plano6 => ({ id, t0, f: (c) => ({ arte: 2, ...g({ ...c, x: (s) => s - t0 }) }) });
/** plano na cidade: `o` leva hora, lugar, sem, semGente, deixas (ver `cidade/USO.md`). Sem `Luz6`, sem céu */
export const pc = (id: string, t0: number, o: Omit<PlanoC, "id" | "t0" | "f">, g: (c: C6) => SaidaC): Plano6 => ({ id, t0, ...o, cidade: true, f: (c: Ctx) => ({ arte: 2, ...g({ ...c, x: (s: number) => s - t0 }) }) }) as Plano6;
/** o tempo que para: corre até `a`, fica preso `d` segundos, e continua. É o «nhec»: pano, poeira e cabelo leem este relógio */
export const para = (t: number, a: number, d: number) => (t < a ? t : t < a + d ? a : t - d);
