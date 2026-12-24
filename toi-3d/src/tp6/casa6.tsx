// TP6 · o monstro com a casa na cabeça: o chapéu das cenas 11 a 15. Tudo em metros do mundo; a casa cresce 1,7× para caber «até as orelhas».
import React from "react";
import { arte2 } from "../pecas/arte";
import { troca } from "./arte/troca";
import { CasaPassa, NuvemN } from "./arte/cozinha6";
import * as THREE from "three";
import { V3, cl, ease, mix, rnd } from "../v4/num";
import { GEO, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { CasaSolta } from "../cidade/lugares/casa-dele";
import { Bicho, BichoP } from "./bicho";
import { Noitinha } from "./coisas6";
import { JN, S6 } from "./quarto6";

export const SC = 1.7, K30 = 30;
export type Onde6 = { p: V3; ry?: number; k?: number; incl?: V3; /** a casa escorrega e salta em relação à cabeça: [x, y, z] em metros e giro */ solta?: V3; giro?: V3 };
/** ponto da casa (metros da casa; 0 = meio da frente, no chão; +z para fora) no mundo, com ele em `o` */
export const naCasa = (o: Onde6, q: V3): V3 => { const k = o.k ?? K30, v = new THREE.Vector3(...q).multiplyScalar(SC).applyEuler(new THREE.Euler(...(o.giro ?? [0, 0, 0]))).add(new THREE.Vector3((o.solta ?? [0, 0, 0])[0], 0.875 * k + (o.solta ?? [0, 0, 0])[1], 0.2 * k + (o.solta ?? [0, 0, 0])[2])).applyEuler(new THREE.Euler(...(o.incl ?? [0, 0, 0]))).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.ry ?? 0); return [v.x + o.p[0], v.y + o.p[1], v.z + o.p[2]]; };
/** ponto do corpo dele (em alturas do corpo) no mundo */
export const noBicho = (o: Onde6, q: V3): V3 => { const v = new THREE.Vector3(...q).multiplyScalar(o.k ?? K30).applyEuler(new THREE.Euler(...(o.incl ?? [0, 0, 0]))).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.ry ?? 0); return [v.x + o.p[0], v.y + o.p[1], v.z + o.p[2]]; };
type MC = Onde6 & Omit<BichoP, "p" | "ry" | "k" | "incl"> & { t: number; porta?: number; aberta?: number; acesa?: number; /** luz própria da casa na contraluz */ luz?: number; semCasa?: boolean; children?: React.ReactNode };
/** ele com a casa de chapéu. As orelhas saem por baixo da laje, dobradas para fora */
export const MonstroCasa: React.FC<MC> = ({ p, ry = 0, k = K30, incl = [0, 0, 0], solta = [0, 0, 0], giro = [0, 0, 0], t, porta, aberta, acesa = 0.6, luz, semCasa, children, orelha = [-0.12, -0.12], ...b }) => (<><Bicho {...b} p={p} ry={ry} k={k} incl={incl} t={t} orelha={orelha} />{semCasa ? null : <group position={p} rotation={[0, ry, 0]}><group rotation={incl}><CasaSolta t={t} p={[solta[0], 0.875 * k + solta[1], 0.2 * k + solta[2]]} r={giro} s={SC} porta={porta} aberta={aberta} acesa={acesa} luz={luz} semCapacho />{children}</group></group>}</>);
/** correndo: `ph` em passos (1 = um pé), `a` = tamanho da passada. Sobe e desce, tomba para o lado do pé que pisa */
export const corre6 = (ph: number, a = 1): { pe0: V3; pe1: V3; incl: V3; y: number } => { const w = ph * Math.PI; return { pe0: [-0.17, 0.05 + 0.15 * a * Math.max(0, Math.sin(w)), 0.1 - 0.3 * a * Math.cos(w)], pe1: [0.17, 0.05 + 0.15 * a * Math.max(0, -Math.sin(w)), 0.1 + 0.3 * a * Math.cos(w)], incl: [0.1 + 0.04 * Math.cos(2 * w), 0, 0.07 * a * Math.cos(w)], y: 1.3 * a * Math.abs(Math.sin(w)) }; };


/** uma nuvem de bolinhas */
const Nuvem6V: React.FC<{ p: V3; s?: number; seed?: number; c?: string }> = ({ p, s = 1, seed = 0, c = "#eceaff" }) => (<group position={p} scale={s}><Traco.Provider value={0.03}>{[[0, 0, 0, 1], [-0.62, -0.1, 0.1, 0.7], [0.64, -0.08, -0.05, 0.74], [0.24, 0.26, 0.05, 0.66], [-0.28, 0.2, -0.05, 0.6], [1.06, -0.18, 0, 0.42], [-1.02, -0.2, 0, 0.4]].map(([x, y, z, r], i) => <TM key={i} geo={GEO.sph} c={c} mk="soft" p={[x + 0.08 * rnd(seed + i), y, z]} s={[r, r * 0.82, r * 0.8]} noOl={i > 4} />)}</Traco.Provider></group>);
export const Nuvem6 = troca(Nuvem6V, NuvemN);

/** o que passa do lado de fora da janela do quarto enquanto ele corre: céu, nuvem e telhado lá embaixo. `v` = m/s, `hora` do céu */
export const ForaVoo: React.FC<{ t: number; v?: number; hora?: "noite" | "madruga" | "manha"; baixo?: number }> = ({ t, v = 9, hora = "madruga", baixo = 0 }) => { const X = (i: number, L: number, k: number) => ((((i * 7.31 - t * v * k) % L) + L) % L) - L / 2; return (<><Noitinha hora={hora} />
  {Array.from({ length: 6 }, (_, i) => <Nuvem6 key={`n${i}`} seed={i} p={[JN.x + X(i, 26, 0.5), 2.2 + 1.8 * rnd(i * 3) - baixo * 0.3, S6.z - 9 - 6 * rnd(i * 5)]} s={1.1 + rnd(i)} c={hora === "noite" ? "#8f8fe0" : hora === "madruga" ? "#ffd9e6" : "#ffffff"} />)}
  {Array.from({ length: 9 }, (_, i) => { const x = JN.x + X(i * 1.7, 40, 1), h = 3 + 3 * rnd(i * 7), y = -3.2 - baixo + h / 2 + 1.2 * rnd(i); if (arte2()) return <CasaPassa key={`p${i}`} i={i} h={h} p={[x, y, S6.z - 8 - 5 * rnd(i * 9)]} />; return <group key={`p${i}`} position={[x, y, S6.z - 8 - 5 * rnd(i * 9)]}><Cx c={["#6a62c8", "#8a5fc0", "#5a78c8"][i % 3]} s={[2.8, h, 2.4]} /><Cx c="#4b3f9a" p={[0, h / 2 + 0.06, 0]} s={[3.0, 0.14, 2.6]} />{[-0.8, 0, 0.8].map((q, n) => rnd(i * 3 + n) > 0.55 ? <mesh key={n} position={[q, h * 0.22, 1.21]}><planeGeometry args={[0.4, 0.5]} /><meshBasicMaterial color="#ffd98a" /></mesh> : null)}</group>; })}</>); };
export const passo6 = (u: number, a: V3, b: V3): V3 => { const e = ease("io", cl(u)); return [mix(a[0], b[0], e), mix(a[1], b[1], e), mix(a[2], b[2], e)]; };
