// PROVAS · uma foto por segundo inteiro de cada coisa que os filmes pedem à cidade (`foto.sh PROVAS 0.5,1.5,… nome`). Pediu coisa nova? Uma linha aqui.
import React from "react";
import { FilmeCidade, NINGUEM, PlanoC } from "../cena";
import { Plateia } from "../lugares/transito-plateia";
import { CasaSolta, TerrenoDaCasa } from "../lugares/casa-dele";
import { PONTOS } from "../pontos";
import { V3, ease, mix, mix3, sm } from "../../v4/num";
const cam = (p: V3, l: V3, fov = 46) => ({ p, l, fov });
/** a câmera de costas do ep. 2 (`tp2b/recuo.tsx`): da janela da cantina ao alto, com a cidade atrás da escola */
const recuo = (u: number) => { const J: V3 = [160.65, 2.2, -36.5], e = 0.012 * u + 0.988 * ease("io", u) ** 1.7, q = mix3([J[0], 2.3, J[2] + 1.7], [252, 60, 34], e); return cam([q[0], q[1] + 9 * Math.sin(Math.PI * Math.min(1, e * 1.4)) * (1 - e), q[2] + 16 * Math.sin(Math.PI * e)], mix3([J[0], 2.2, J[2]], [50, 2, -22], sm(0.05, 0.95, e)), mix(46, 40, u)); };
const L: [string, number, (tt: number) => { cam: { p: V3; l: V3; fov: number }; nos?: React.ReactNode }, Partial<PlanoC>?][] = [
  ["casa", 16, () => ({ cam: cam([-163.5, 3.2, -52], [-171.5, 1.6, -68]) })],
  ["casa-atras", 12, () => ({ cam: cam([-162, 4.5, -84], [-172, 1.6, -70], 50) })],
  ["sem-casa", 16, () => ({ cam: cam([-163.5, 3.2, -52], [-171.5, 1.0, -68]), nos: <TerrenoDaCasa /> }), { sem: ["casa-dele"] }],
  ["sem-casa-perto", 9, () => ({ cam: cam([-168.0, 1.9, -61.6], [-170.8, 0.5, -67.4], 48), nos: <TerrenoDaCasa /> }), { sem: ["casa-dele"] }],
  ["casa-solta", 16, (tt) => ({ cam: cam([-22, 9.2, -3], [-36, 15.5, -3], 58), nos: <CasaSolta t={tt} p={[-38, 13.5, -1]} r={[0.12, 1.3, -0.16]} /> }), { sem: ["casa-dele"] }],
  ["casa-ninguem", 12, () => ({ cam: cam([-163.5, 3.2, -52], [-171.5, 1.6, -68]) }), { semGente: NINGUEM }],
  ["casa-noite", 21, () => ({ cam: cam([-163.5, 3.2, -52], [-171.5, 1.6, -68]) })],
  ["casa-madrugada", 2, () => ({ cam: cam([-163.5, 3.2, -52], [-171.5, 1.6, -68]) })],
  ["feira-ninguem", 12, () => ({ cam: PONTOS.mercado.aberta }), { semGente: NINGUEM }],
  ["teatro-ninguem", 12, () => ({ cam: PONTOS.teatro.aberta }), { semGente: NINGUEM }],
  ["roda-ninguem", 12, () => ({ cam: PONTOS.roda.aberta }), { semGente: NINGUEM }],
  ["lago-ninguem", 12, () => ({ cam: PONTOS.lago.aberta }), { semGente: NINGUEM }],
  ["multidao-esquina", 12, () => ({ cam: PONTOS.avenida.media })],
  ["multidao-estacao", 12, () => ({ cam: PONTOS.estacao.media })],
  ["multidao-patio", 10, () => ({ cam: PONTOS.patio.media })],
  ["multidao-roda", 17, () => ({ cam: PONTOS.roda.media })],
  ["plateia", 17, (tt) => ({ cam: cam([-104, 1.7, -2.6], [-118, 1.5, 4.5], 48), nos: <Plateia t={40 + tt} cam={[-104, 1.7, -2.6]} rua="Avenida" de={95} ate={230} passa={(t) => 100 + 6 * (t - 40)} /> })],
  ...[0.02, 0.35, 0.6, 1].map((u): (typeof L)[number] => [`recuo-${u}`, 12, () => ({ cam: recuo(u) })]),
];
export const PROVAS_NOMES = L.map((x) => x[0]);
export const PROVAS_DUR = L.length;
const PL: PlanoC[] = L.map(([id, hora, f, mais], i) => ({ id, t0: i, hora, ...mais, f: ({ tt }) => ({ nos: null, ...f(tt) }) }));
export const Provas: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <FilmeCidade planos={PL} fim={PROVAS_DUR} {...p} />;
