// A BICICLETA DO VIGIA no filme: a peça de verdade (`pecas/dobro/bicicleta`) com o corpo do avô e o seu no lugar certo dela. Anda para onde `ry` aponta (0 = +z); medidas da peça, em metros, sem escala.
import React from "react";
import { BICI, Bicicleta } from "../pecas/dobro/bicicleta";
import { altoMargem } from "../pecas/lojas/margem";
import { VELHO } from "../tp7/velho-corpo";
import { HEROI } from "../elenco/gente";
import type { V3 } from "../v4/num";
import { Seg } from "./pecas10";
export const RODA = 0.335;
/** andando: `s` = metros andados */
export const BiciVo: React.FC<{ p: V3; ry: number; s?: number; rola?: number; dirige?: number; acesa?: number }> = ({ p, ry, s = 0, rola = 0, dirige = 0, acesa = 0 }) => <group position={p} rotation={[0, ry, 0]}><Bicicleta r={[0, 0, rola]} giro={s / RODA} dirige={dirige} acesa={acesa} /></group>;
/** parada na margem do lago, no descanso, seguindo a caída do chão */
export const BiciParada: React.FC<{ x: number; z: number; ry: number; acesa?: number; dirige?: number; semLanterna?: boolean }> = ({ x, z, ry, acesa = 0, dirige = 0.35, semLanterna }) => { const f = altoMargem(x + 0.5 * Math.sin(ry), z + 0.5 * Math.cos(ry)), a = altoMargem(x - 0.5 * Math.sin(ry), z - 0.5 * Math.cos(ry)); return <group position={[x, (f + a) / 2, z]} rotation={[0, ry, 0]}><group rotation={[-Math.atan(f - a), 0, 0]}><Bicicleta r={[0, 0, -0.09]} dirige={dirige} acesa={acesa} semLanterna={semLanterna} /><Seg a={[0.06, 0.27, -0.12]} b={[0.24, 0, -0.17]} r={0.011} c="#c9ced8" m="inox" /></group></group>; };
/** pontos do corpo na bicicleta parada em (0, 0, 0) virada para +z; `leva` põe no mundo. Índice 0 = −x */
type Leva = (x: number, y: number, z: number) => V3;
const em = (l: Leva, v: V3, dy = 0) => l(v[0], v[1] + dy, v[2]), um = (v: V3): [V3, number] => [v, 1];
export const corpoVo = (l: Leva, s: number, ry: number, d = VELHO) => ({ pos: l(0, BICI.selim[1] + 0.03 - (d.foot + d.leg * 0.98) * d.k, BICI.selim[2] + 0.06), ry, k: d.k, w0: um(em(l, BICI.punho(-1), 0.02)), w1: um(em(l, BICI.punho(1), 0.02)), wf0: um(em(l, BICI.pedal(-1, s / RODA), 0.05)), wf1: um(em(l, BICI.pedal(1, s / RODA), 0.05)) });
export const corpoEu = (l: Leva, s: number, ry: number) => { const b = 0.03 * Math.sin(s * 3.2), d = HEROI; return { pos: l(0, BICI.garupa[1] + 0.02 - (d.foot + d.leg * 0.98) * d.k, BICI.garupa[2] - 0.12), ry, k: d.k, w0: um(l(-0.25, 1.0 + b, -0.2)), w1: um(l(0.25, 1.0 + b, -0.2)), wf0: um(em(l, BICI.estribo(-1), 0.05)), wf1: um(em(l, BICI.estribo(1), 0.05)) }; };
export const lampada = (l: Leva): V3 => em(l, BICI.lente());
