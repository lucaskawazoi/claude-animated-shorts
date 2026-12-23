// Junta trechos de voo escritos cada um no SEU relógio: esticar uma espiada num trecho empurra os seguintes. Serve ao VOO 1 (quatro trechos) e ao VOO 2 (dois).
import { V3, add3 } from "../../v4/num";
import type { Deixa, Parada } from "../direcao";
export type Trecho = { ROTA: Parada[]; DEIXAS: Deixa[]; LEVA?: (a: number, b: number) => V3 };
const m = (x: number) => Math.round(x * 1000) / 1000;
/** `vao[i]` = segundos entre a última parada do trecho i-1 e a primeira do i. `atraso[i]` = quanto o relógio do trecho i anda atrás do filme */
export const emenda = (T: Trecho[], vao: number[]) => {
  const atraso = T.reduce<number[]>((s, q, i) => { if (!i) return [0]; const p = T[i - 1].ROTA; return [...s, p[p.length - 1].t + s[i - 1] + vao[i] - q.ROTA[0].t]; }, []), R = T[T.length - 1].ROTA;
  return { atraso, fim: m(R[R.length - 1].t + atraso[T.length - 1]), rota: T.flatMap((q, i) => q.ROTA.map((k) => ({ ...k, t: m(k.t + atraso[i]) }))),
    deixas: T.flatMap((q, i) => q.DEIXAS.map((k) => ({ ...k, quando: { ...k.quando, ...(k.quando.t !== undefined ? { t: k.quando.t + atraso[i] } : {}), de: (k.quando.de ?? q.ROTA[0].t - 1) + atraso[i] } }))),
    leva: (x: number, y: number) => T.reduce<V3>((s, q, i) => { const v = q.LEVA?.(x - atraso[i], y - atraso[i]); return v ? add3(s, v) : s; }, [0, 0, 0]) }; };
