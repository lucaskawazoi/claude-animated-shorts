// A partitura: em que segundo do filme cada frase e cada palavra caem (`tempos.json`, feito da voz por `scripts/tp14-tempos.py`). Nenhuma cena escreve segundo à mão.
import J from "./tempos.json";
type Fr = { a: number; b: number; x: string; w: [string, number][] };
const FR = J.frases as unknown as Record<string, Fr>, IDS = Object.keys(FR);
export const FIM14 = J.fim;
const lim = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const fr = (id: string) => { const f = FR[id]; if (!f) throw new Error("frase que não existe: " + id); return f; };
const acha = (id: string, pal: string, n: number) => { const f = fr(id), k = f.w.map((_, i) => i).filter((i) => lim(f.w[i][0]).startsWith(lim(pal)))[n]; if (k === undefined) throw new Error(`palavra «${pal}» não está em ${id}: ${f.x}`); return k; };
/** começo da frase, ou da palavra dela (`T("1.1", "costas")`; `n` = qual das repetidas) */
export const T = (id: string, pal?: string, n = 0): number => (pal ? fr(id).w[acha(id, pal, n)][1] : fr(id).a);
/** fim da frase (ou da palavra) */
export const Tf = (id: string, pal?: string, n = 0): number => { const f = fr(id); return pal ? f.w[acha(id, pal, n) + 1]?.[1] ?? f.b : f.b; };
/** começo da frase seguinte */
export const Prox = (id: string): number => { const i = IDS.indexOf(id); return i < 0 || i + 1 >= IDS.length ? J.fim : FR[IDS[i + 1]].a; };
/** [de, até] de uma palavra a outra (ou a frase toda), para `diz` */
export const fala = (id: string, de?: string, ate?: string): [number, number] => [T(id, de), ate ? Tf(id, ate) : Tf(id)];
