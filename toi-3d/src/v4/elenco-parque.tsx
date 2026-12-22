// Roupa de domingo no parque (cenas 10, 23, 24, 26, 27 e 28): o Gil de colete, calção e faixa na testa; o Teo com o galo. A avó é a `Avo` de coisas-l2.
import React from "react";
import * as THREE from "three";
import { Def, solve } from "./cena-util";
import { GIL, TEO } from "./elenco";
import { PI, V3 } from "./num";
import { GEO, Seg, TM } from "./malha";
import { Gente, GenteP } from "./coisas-l2";
import { At } from "./util-l2";

/** professor Gil de corrida: camisa branca, colete, gravata, perna de fora */
export const GILC: Def = { ...GIL, id: "gil-corrida", kind: "sweater", top: "#f7f5ff", topD: "#d9dcf0", legs: "#ffffff", shoe: "#ffffff", shoeD: "#ff5f4d", paint: "gilc" };
export const TEOP: Def = { ...TEO, id: "teo-parque" };
type J = ReturnType<typeof solve>;
/** o calção azul por cima da perna branca, e a meia puxada */
export const Calcao: React.FC<{ j: J; c?: string }> = ({ j, c = "#2f63d6" }) => (<><TM geo={GEO.sph} c={c} p={[j.pel.x, j.pel.y + 0.03, j.pel.z]} s={[0.66, 0.36, 0.54]} />{[0, 1].map((i) => { const h = j.hipJ[i], k = j.kne[i], a = j.ank[i], m = h.clone().lerp(k, 0.72), q = k.clone().lerp(a, 0.5), z = a.clone().lerp(k, 0.05); return <React.Fragment key={i}><Seg a={[h.x, h.y, h.z]} b={[m.x, m.y, m.z]} r={0.16} r2={0.185} c={c} /><Seg a={[z.x, z.y, z.z]} b={[q.x, q.y, q.z]} r={0.112} r2={0.116} c="#ffffff" />{[0.72, 0.86].map((u) => { const p = z.clone().lerp(q, u), d = z.clone().lerp(q, u + 0.07); return <Seg key={u} a={[p.x, p.y, p.z]} b={[d.x, d.y, d.z]} r={0.121} c={u < 0.8 ? "#ff5f4d" : "#2f63d6"} noOl />; })}</React.Fragment>; })}</>);
/** faixa na testa, com o nó atrás */
export const FaixaTesta: React.FC<{ c?: string }> = ({ c = "#ff5f4d" }) => (<><TM geo={GEO.cyl} c={c} p={[0, 0.235, 0]} r={[-0.12, 0, 0]} s={[0.955, 0.1, 0.955]} />{[-1, 1].map((k) => <TM key={k} geo={GEO.sphL} c={c} p={[k * 0.07, 0.2, -0.5]} r={[0.3, 0, k * 0.7]} s={[0.07, 0.2, 0.04]} />)}</>);
/** galo na testa do Teo, embaixo da aba (`k` = tamanho) */
export const Galo: React.FC<{ k?: number }> = ({ k = 1 }) => <><TM geo={GEO.sph} c="#ff9fb4" mk="skin" p={[0.17, 0.17, 0.42]} r={[0.5, 0.35, -0.25]} s={[0.15 * k, 0.2 * k, 0.17 * k]} /><TM geo={GEO.sphL} c="#ff6f8f" mk="skin" p={[0.19, 0.225, 0.485]} s={[0.07 * k, 0.07 * k, 0.03]} noOl /></>;
type DP = Omit<GenteP, "d" | "at" | "t0"> & { at: At; t0?: number; semFaixa?: boolean };
export const GilP: React.FC<DP> = ({ semFaixa = true, cabeca, t0 = 0, ...r }) => <Gente {...r} d={GILC} t0={t0} corpo={(j, p) => <>{r.corpo?.(j, p)}<Calcao j={j} /></>} cabeca={<>{semFaixa ? null : <FaixaTesta />}{cabeca}</>} />;
export const TeoP: React.FC<DP & { galo?: number }> = ({ galo = 1, cabeca, t0 = 0, ...r }) => <Gente {...r} d={TEOP} t0={t0} bone={r.bone ?? -0.22} cabeca={<>{galo > 0.02 ? <Galo k={galo} /> : null}{cabeca}</>} />;
void THREE; void PI; type _v = V3;
