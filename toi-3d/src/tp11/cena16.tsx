// 16 · A cidade para trás: uma tomada só, do ponteiro para fora, em espiral; o andaime sobe do canteiro; o cabo se emenda; duas mãos fechadas.
import React from "react";
import type { Ctx } from "../v4/palco";
import { MAO } from "../v4/mao-gigante";
import { PI, V3, add3, cl, ease, kf, mix, rnd, sm } from "../v4/num";
import type { SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { Repete } from "../cidade/malhas";
import { qMao } from "../v4/mao-gigante";
import { MaoFecha } from "./coisas-02";
import { DE_CIMA, Mostrador, Pendura, via } from "./cena01";
import { FIAPO, NoAndaime, NoPalco } from "./cena13";
import { Carro, LARGO, Noiva, Patos } from "./cena14";
import { S15 } from "./cena15";
import { PianoDeRua } from "./piano";
import { PalcoLargo, Queda } from "./torre";
import { A, W, Z, cena } from "./util";

const T0 = A("16.1") - 0.12, SOBE = W("16.3", "sobe") - 0.35, NOLUGAR = SOBE + 1.15;
/** segundos do relógio: o fim da 15 continua de ré até 10h14 */
const S16 = (t: number) => mix(S15(T0), -58, ease("io", cl((t - T0) / (A("16.4") + 0.5 - T0))));
/** a fumaça da padaria volta para dentro da chaminé */
const Fumaca: React.FC<{ p: V3; t: number }> = ({ p, t }) => <Repete nome="tp11-fumaca" n={9} sombra={false} f={(o) => o.esf([0, 0, 0], 1, "#fbf3ea", { ol: 0 })} onde={(i) => { const u = 1 - ((t * 0.5 + i / 9) % 1); return { p: [p[0] + 1.4 * u * u + 0.2 * Math.sin(i * 3), p[1] + 3.6 * u, p[2]], k: 0.25 + 0.9 * u }; }} />;
const a = (c: Ctx): SaidaC => { const u = c.tt, D = 4.35, k = ease("io", cl(u / D)), an = mix(0.12, -0.95, k), R = mix(3.2, 33, k ** 1.15), cam = u < 0 ? via(0, DE_CIMA) : { p: [Math.sin(an) * R + 0.4, mix(9.8, 25, k), Math.cos(an) * R + 5 * k] as V3, l: [mix(0.3, -2, k), mix(9.3, 3.5, k), mix(0.2, 9, k)] as V3, fov: mix(38, 52, k) }, re = 9 * u, q = c.t - SOBE, cai = q < 0 ? 9 : 1.6 * (1 - ease("io", cl(q / 1.1))) - (q > 1.1 ? 1 : 0);
  return { arte: 2, cam, ao: 0.2, vin: 0.12, rastro: 0.8, foco: [0, 5, 8], faixa: 40, boke: 0.2, sombra: { p: [-1, 3, 12], r: 18 }, nos: <>
    <Mostrador t={c.t} s={S16(c.t)} gira />{c.t < NOLUGAR ? <Pendura t={c.t} cam={cam.p} q={500} Sf={() => 30} calma /> : <NoAndaime t={c.t} cam={cam.p} q={500} />}<Queda u={cai} t={c.t} /><PalcoLargo t={c.t} />{c.t > NOLUGAR ? <NoPalco t={c.t} cam={cam.p} q={400} /> : null}
    <Carro x={-9 - re * 1.4} z={31.15} t={-c.t} cam={cam.p} gente={false} /><Noiva t={-c.t} cam={cam.p} p={[-16 - 1.8 * u, 0, 28.4]} ry={PI / 2} danca={0} /><Patos p={[9 - 1.1 * u, 0.03, 28.6]} ry={PI / 2} t={-c.t} anda={0.01} /><PianoDeRua p={[2 + 1.3 * u, 0, 27.4]} ry={-PI / 2 - 3 * u} t={-c.t} cam={cam.p} anda={1} />
    <Multidao n={210} t={-c.t} cam={cam.p} v={0.01} perto={0} semente={21} anda={(i) => { const v = 1 - ease("io", cl((u - 0.2 - 0.8 * rnd(i * 5)) / 2.6)), f = Math.floor(i / 14), cc = (i % 14) - 6.5, A0: V3 = [-3.2 + f * 1.0 + 0.4 * rnd(i), 0, 10.6 + cc * 1.1], a1 = rnd(i * 3) * 2 * PI, r1 = 6 + 13 * rnd(i * 7), B: V3 = [Math.sin(a1) * r1, 0, 15 + Math.cos(a1) * r1 * 0.75]; return { p: [mix(A0[0], B[0], v), 0.08 * Math.abs(Math.sin(c.t * 9 + i)) * (v > 0.02 && v < 0.98 ? 1 : 0), mix(A0[2], B[2], v)], ry: -PI / 2 + v * 2.2 * (rnd(i * 11) - 0.5), fase: -c.t * 12 + i, anda: v > 0.02 && v < 0.98 ? 1 : 0 }; }} />
    <Fumaca p={[-38, 11, 40]} t={c.t} /></> }; };
/** tá, tim, tim, tim, ao contrário: o fio volta a ser um só, com um fiapo */
const b = (c: Ctx): SaidaC => { const u = c.tt, v = kf(u, [[0, 1], [0.22, 0.9], [0.5, 0.66, "out"], [0.74, 0.42, "out"], [0.96, 0.22, "out"], [1.18, 0.02, "out"]] as any), cam = via(u, [[0, [FIAPO[0] + 0.14, FIAPO[1] + 0.02, FIAPO[2] + 0.42], [FIAPO[0], FIAPO[1] - 0.01, FIAPO[2]], 26], [1.6, [FIAPO[0] + 0.2, FIAPO[1] + 0.05, FIAPO[2] + 0.5], [FIAPO[0], FIAPO[1] - 0.01, FIAPO[2]], 26, "io"]]); return { arte: 2, cam, ao: 0.2, vin: 0.2, nos: <><Mostrador t={c.t} s={-40} /><group position={[0.004 * Math.sin(c.t * 70) * v, 0, 0]}><Queda u={-1} cabo={v} t={c.t} flores={false} balanco={0} /></group></>, foco: FIAPO, faixa: 0.12, boke: 1.6, sombra: { p: FIAPO, r: 1.2 } }; };
/** a torre no meio; de um lado a mão dele, do outro a dela, fechadas */
const duas = (c: Ctx): SaidaC => { const P: V3 = [0.4, 3.0, 19], cam = { p: [P[0], P[1], P[2] - 0.12 * c.tt] as V3, l: [0.2, 5.0, 0] as V3, fov: 40 }, e1 = ease("back", cl((c.t - A("16.5") + 0.1) / 0.3)), e2 = ease("back", cl((c.t - W("16.5", "dois") + 0.15) / 0.3)), bate = (e: number) => 0.02 * Math.sin(PI * e); void bate; return { arte: 2, cam, ao: 0.2, vin: 0.2, foco: add3(P, [0, 0, -1.6]), faixa: 0.8, boke: 1.1, sombra: { p: add3(P, [0, 0, -1.6]), r: 1.6 }, nos: <><Mostrador t={c.t} s={-30} /><Queda u={-1} t={c.t} /><PalcoLargo t={c.t} />
  <MaoFecha u={1} abre={MAO.aberta} semRisco p={add3(P, [-0.42, mix(-0.95, -0.36, e1), -1.6])} q={qMao([0.12, 1, 0.05], [0.15, 0.05, 1])} s={0.17} /><MaoFecha mae u={1} semRisco p={add3(P, [0.42, mix(-0.95, -0.36, e2), -1.6])} q={qMao([-0.12, 1, 0.05], [-0.15, 0.05, 1])} s={0.2} lado={-1} /></> }; };
void Z; void sm;
export const CENA16 = cena([["16a", T0, a, LARGO], ["16b", W("16.3", "cabo") - 0.15, b, LARGO], ["16c", A("16.5") - 0.12, duas, LARGO]]);
