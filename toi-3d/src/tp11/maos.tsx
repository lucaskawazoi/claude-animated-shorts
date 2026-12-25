// As mãos do filme, de perto: a dela sozinha e as duas que se seguram. A mesma macro volta na 7 (o sorvete), na 15 (a torre) e na 18 (o degrau).
import React from "react";
import * as THREE from "three";
import { MAO, PoseMao, mixMao, qMao } from "../v4/mao-gigante";
import { V3, add3, cl, mix, nrm3, ns } from "../v4/num";
import { MaoFecha } from "./coisas-02";
import { P } from "../pecas/formas";
import { GEO } from "../v4/malha";
/** dedos dobrados em volta da outra mão, polegar por cima */
export const SEGURA: PoseMao = { d: [[0.62, 0.78, 0.5, -0.04], [0.66, 0.82, 0.5, 0], [0.7, 0.82, 0.5, 0.06]], a: [0.5, 0.72, -0.48], b: [0.02, 0.86, -0.5], concha: 0.35 };
const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
export type DuasP = { t: number; /** onde as palmas se encontram */ p?: V3; /** para onde o braço DELE aponta */ d?: V3; /** para onde olham as costas da mão DELE */ n?: V3; /** 0 aberta · 1 segurando · 1..2 apertando */ ele?: number; ela?: number; /** tamanho da mão dele; a dela é 1,22 vez */ s?: number; /** metros que a dela ainda está longe */ longe?: V3; treme?: number; /** o braço dela inteiro, até o ombro: sem isto a ponta cortada da manga aparece quando a mão vem de fora do quadro */ inteiro?: boolean; lados?: [1 | -1, 1 | -1] };
const pose = (k: number): { u: number; abre: PoseMao } => ({ u: 0.16 * cl(k - 1), abre: mixMao(MAO.aberta, SEGURA, cl(k)) });
/** a mão dele e a dela, palma com palma, cada uma com os dedos em volta da outra */
export const DuasMaos: React.FC<DuasP> = ({ t, p = [0, 0, 0], d = [0.55, -0.83, 0], n = [0.62, 0.35, 0.7], ele = 1, ela = 1, s = 0.112, longe = [0, 0, 0], treme = 0, inteiro, lados = [1, 1] }) => {
  const D = nrm3(d), sm = s * 1.22, n0 = new THREE.Vector3(...n).addScaledVector(new THREE.Vector3(...D), -new THREE.Vector3(...n).dot(new THREE.Vector3(...D))).normalize(), N: V3 = [n0.x, n0.y, n0.z], tr: V3 = [treme * ns(t * 17, 1), treme * ns(t * 19, 5), 0], q = add3(p, tr);
  const ap = 0.02 * cl(ele - 1) + 0.02 * cl(ela - 1), A = add3(add3(q, sc(D, -0.56 * s)), sc(N, mix(0.27, 0.22, ap / 0.04) * s)), B = add3(add3(add3(q, sc(D, 0.56 * sm)), sc(N, -0.2 * sm)), longe);
  return <><MaoFecha {...pose(ele)} semRisco p={A} q={qMao(D, N)} s={s} lado={lados[0]} /><MaoFecha {...pose(ela)} semRisco mae p={B} q={qMao(sc(D, -1), sc(N, -1))} s={sm} lado={lados[1]}>{inteiro ? <><P geo={GEO.cyl} m="brim" c="#f28b2c" p={[0, -6.2, 0]} s={[1.4, 5, 1.22]} /><P geo={GEO.sphM} m="brim" c="#f28b2c" p={[0, -8.7, 0]} s={[1.5, 1.5, 1.3]} /></> : null}</MaoFecha></>;
};
/** a mão dela na barra do ponteiro, palma para nós; `solta` 0 punho … 1 aberta, o mindinho primeiro */
export const MaoNaBarra: React.FC<{ p: V3; solta: number; s?: number; q?: THREE.Quaternion }> = ({ p, solta, s = 0.12, q }) => <MaoFecha mae semRisco u={1 - solta} abre={MAO.solta} p={add3(p, [0, -0.78 * s, -0.02])} q={q ?? qMao([0.02, 1, 0.12], [0, 0.1, -1])} s={s} lado={-1} />;
