// Personalidade é movimento. Cada pessoa tem o próprio andar, a própria espera, o próprio riso; nunca use `anda()` puro num personagem com nome.
// `u` = segundos desde o começo do gesto. `ph` = fase do passo (posição em metros × `passo`), para o pé não escorregar.
import { Def, Pose, PoseP } from "../v4/atuar";
import { V3 } from "../v4/num";
export type Gesto = (u: number) => Pose;
export type Jeito = { d: Def; /** fase por metro andado */ passo: number; anda: (ph: number, o?: any) => PoseP; espera: Gesto; ouve: Gesto; ri: Gesto; mente: Gesto; vergonha: Gesto; orgulho: Gesto; mania: Record<string, Gesto> };
export const dois = (m: V3, h: any = "aberta"): PoseP => ({ m0: m, m1: m, h0: h, h1: h });
/** repete um gesto a cada `T` segundos */
export const volta = (u: number, T: number) => ((u % T) + T) % T;
/** pulso 0..1..0 com centro em `c` e meia largura `w` */
export const pulso = (u: number, c: number, w: number) => { const x = Math.abs(u - c) / w; return x >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * x); };
/** a cara de mentira só dele (`rosto/<nome>.tsx`), por baixo do gesto que ele já faz; só aparece na arte 2 */
export const mentindo = (g: Gesto): Gesto => (u) => ({ ...g(u), me: 0.8 * Math.min(1, Math.max(0, u / 0.25)) });
