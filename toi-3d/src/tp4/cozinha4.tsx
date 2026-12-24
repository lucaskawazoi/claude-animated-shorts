// A COZINHA do TP4: a velha (v4) na arte 1; na arte 2 a cozinha das peças (`src/pecas/cozinha`), com os parâmetros que as cenas 3, 7 e 13 já usam.
import React from "react";
import type { V3 } from "../v4/num";
import type { Cam } from "../v4/palco";
import * as V from "../v4/lugar-cozinha";
import { arte2 } from "../pecas/arte";
import { LuzCozinha as LuzN } from "../pecas/cozinha/luz";
import { CadeiraCozinha, MesaNua } from "../pecas/cozinha/mesa";
import { Cozinha as CozinhaN } from "../pecas/cozinha/sala";
export { JANELA, MESA } from "../v4/lugar-cozinha";
export type { Hora } from "../v4/lugar-cozinha";
/** do parapeito velho para o novo (a janela nova é centrada e mais alta) */
export const JX4 = (): V3 => (arte2() ? [-V.JANELA.x, 0.13, 0.1] : [0, 0, 0]);
/** câmera que olha a janela velha → a mesma, olhando a nova (`k` = quanto o olho anda junto) */
export const camJ = (c: Cam, k = 1): Cam => { const d = JX4(), m = (p: V3, q: number): V3 => [p[0] + d[0] * q, p[1] + d[1] * q, p[2] + d[2] * q]; return { ...c, p: m(c.p, k), l: m(c.l, 1) }; };
export const NaJanela: React.FC<React.PropsWithChildren> = ({ children }) => <group position={JX4()}>{children}</group>;
const dia = (h: V.Hora) => (h === "manha" ? 1 : h === "laranja" ? 0.8 : 0);
export const LuzCozinha: typeof V.LuzCozinha = (q) => arte2() ? <LuzN alvo={q.alvo} r={q.r} k={q.k} dia={dia(q.hora)} dir={q.dir as V3 | undefined} /> : <V.LuzCozinha {...q} />;
export const Cozinha: React.FC<V.CozP> = (q) => { if (!arte2()) return <V.Cozinha {...q} />; const { t, hora, mesa = "madeira", cadeiras = [], relogio = 7, lustre } = q, l = lustre || {}; return <><CozinhaN t={t} dia={dia(hora)} hora={Math.floor(relogio)} min={(relogio % 1) * 60} bal={l.bal ?? 0} luz={(l.acesa ?? hora === "noite") ? 1 : 0} aceso={hora === "manha" ? 0 : 1} semVapor={hora === "manha"} />{mesa ? <MesaNua /> : null}{cadeiras.length ? <CadeiraCozinha q="eu" /> : null}{q.children}</>; };
