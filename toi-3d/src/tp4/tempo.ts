// A partitura: em que segundo do filme cada frase e cada palavra caem (`tempos.json`, feito da voz por `tp4/voz/tempos.py`). Nenhuma cena escreve segundo à mão.
import J from "./tempos.json";
type Fr = { a: number; b: number; p: [string, number, number][]; txt: string };
const FR = J.frases as unknown as Record<string, Fr>, IDS = Object.keys(FR);
export const FIM4 = J.fim;
const lim = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const fr = (id: string) => { const f = FR[id]; if (!f) throw new Error("frase que não existe: " + id); return f; };
/** começo da frase, ou da palavra dela (`T("1.4", "costas")`; `n` = qual das repetidas, 0 a primeira) */
export const T = (id: string, pal?: string, n = 0): number => { const f = fr(id); if (!pal) return f.a; const ps = f.p.filter((p) => lim(p[0]).startsWith(lim(pal))); if (!ps[n]) throw new Error(`palavra «${pal}» não está em ${id}: ${f.txt}`); return ps[n][1]; };
/** fim da frase (ou da palavra) */
export const Tf = (id: string, pal?: string, n = 0): number => { const f = fr(id); if (!pal) return f.b; const ps = f.p.filter((p) => lim(p[0]).startsWith(lim(pal))); if (!ps[n]) throw new Error(`palavra «${pal}» não está em ${id}`); return ps[n][2]; };
/** começo da frase seguinte (o plano vai até aqui se nada mais for dito) */
export const Prox = (id: string): number => { const i = IDS.indexOf(id); return i < 0 || i + 1 >= IDS.length ? J.fim : FR[IDS[i + 1]].a; };
/** instantes de cada «blá» da frase (cada um vira uma bolha) */
export const blas = (id: string): number[] => fr(id).p.flatMap(([w, a, b]) => { const k = (lim(w).match(/bla/g) ?? []).length; return Array.from({ length: k }, (_, i) => a + ((b - a) * i) / Math.max(1, k)); });
/** [de, até] da frase, para `diz` */
export const fala = (id: string): [number, number] => [fr(id).a, fr(id).b];
export const inicioCena = (n: number) => (J.cenas as Record<string, number>)[String(n)];
/** começo de cada sílaba (vogal) da frase, para bico e boca de bicho */
export const silabas = (id: string): number[] => fr(id).p.flatMap(([w, a, b]) => { const k = Math.max(1, (lim(w).match(/[aeiou]+/g) ?? []).length); return Array.from({ length: k }, (_, i) => a + ((b - a) * i) / k); });
