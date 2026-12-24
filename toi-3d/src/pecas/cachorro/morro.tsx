// O CACHORRO QUE PASSA POR MORRO (enrolado, dormindo) e o CANUDO do comprimento de uma rua. Do TP13; servem a qualquer cachorro da ficha.
import React from "react";
import * as THREE from "three";
import { PI, V3, mix } from "../../v4/num";
import { GEO, useTubo } from "../../v4/malha";
import { Gente } from "../arte";
import { Forma, cabeca } from "./velho/cabeca";
import type { Cara } from "./velho/rosto-bicho";
import { ColeiraNova } from "../oficio/coleira";
import { CabecaCao, Membro, PataQ, QUASE, Raca, corpoT, pernaT, raboT } from "./quase";
import { Escala, Pelo } from "./pelo";
const LOMBO: Forma = { id: "q2-lombo", s: [2.5, 1.62, 2.05], b: [[0.9, 0.5, 0.1, 0.6], [-1.6, 0.35, 0.14, 0.55], [2.6, 0.2, 0.08, 0.7], [0, 1.4, -0.05, 0.6]] };
/** `acorda` 0 = é um morro (cara escondida, olho fechado) · 0.5 = abriu um olho · 1 = cabeça erguida. `children` fica no alto do lombo (a árvore, a toalha), em metros */
export const CaoMorro: React.FC<{ p?: V3; ry?: number; s?: number; t: number; raca?: Raca; acorda?: number; f?: Cara; /** abanada 0..1 */ rabo?: number; seed?: number; children?: React.ReactNode }> = ({ p = [0, 0, 0], ry = 0, s = 7, t, raca: R = QUASE, acorda = 0, f = {}, rabo = 0, seed = 0, children }) => {
  const L = cabeca(LOMBO), resp = 0.014 * Math.sin(t * 0.9 + seed), er = Math.max(0, acorda * 2 - 1), ab = Math.min(1, acorda * 2), aba = Math.sin(t * 11) * rabo;
  return (<Gente.Provider value={false}><Escala.Provider value={s}><group position={p} rotation={[0, ry, 0]} scale={s}>
    <Pelo geo={L.g} map={corpoT({ ...R, masc: 0 }, "lombo", -3)} p={[0, 0.12, 0]} s={[1, 1 + resp, 1]} L={0.12 * R.pelo} tufo={R.tufo ?? 8} junta={R.junta ?? 0.6} cai={[0, -0.9, 0]} foge={[[0, 0.85, 0], 0.5]} />
    <Pelo geo={GEO.esf} map={corpoT({ ...R, masc: 0 }, "coxa", -3)} p={[-0.82, 0.3, 0.5]} r={[0, 0.5, 0.15]} s={[0.92, 0.82, 0.8]} L={0.1 * R.pelo} tufo={8} junta={0.6} cai={[-0.2, -0.9, 0.2]} />
    <PataQ p={[-0.62, 0.1, 1.0]} s={0.3} c={R.neve} r={[0.1, 0.5, 0]} />
    <Membro a={[-1.0, 0.24, 0.2]} b={[-0.25 + 0.25 * aba, 0.16 + 0.3 * Math.abs(aba), 1.22]} polo={[-0.75, 0.05, 0.35]} raio={(u) => 0.13 * (1 - 0.55 * u * u)} map={raboT(R)} L={0.15 * R.pelo} tufo={8} junta={0.6} cai={[0, 0.9, 0.2]} />
    {([-1, 1] as const).map((k) => <PataQ key={k} p={[0.62 + 0.17 * k, 0.1, 1.24]} s={0.29} c={R.neve} r={[0.12, 0.1 * k, 0]} />)}
    <group position={[0.62, mix(0.36, 1.05, er) + resp, 0.92]} rotation={[mix(0.12, -0.05, er), mix(0.12, 0, er), mix(0.05, 0, er)]}><CabecaCao R={R} t={t} f={{ palp: 1 - ab, sorri: 0.4, ...f }} ore={[0, 0]} topete={-0.6 + 1.2 * er} /></group>
    {er > 0.05 ? <Pelo geo={GEO.esf} map={corpoT(R, "pescoco", 0)} p={[0.6, 0.55, 0.62]} r={[0.3, 0, 0]} s={[0.66, 0.9, 0.66]} L={0.09 * R.pelo} tufo={8} junta={0.6} cai={[0, -1, 0.1]} /> : null}
  </group></Escala.Provider><group position={p} rotation={[0, ry, 0]}><group position={[-0.1 * s, (0.93 + resp) * s, -0.1 * s]}>{children}</group></group></Gente.Provider>); };

/** o cachorro comprido: `espinha` = por onde o corpo passa, da cabeça ao rabo (metros, no chão). A cabeça chega primeiro; o rabo ainda está vindo */
export const Comprido: React.FC<{ espinha: V3[]; t: number; s?: number; raca: Raca; f?: Cara; passo?: number; rabo?: number; /** para onde a cabeça vira */ olha?: number }> = ({ espinha, t, s = 1, raca: R, f = {}, passo = 0, rabo = 0, olha = 0 }) => {
  const tu = useTubo(72, 26), cv = React.useMemo(() => new THREE.CatmullRomCurve3(espinha.map((q) => new THREE.Vector3(q[0] / s, q[1] / s, q[2] / s)), false, "centripetal"), [espinha, s]), W = cv.getLength(), alto = 0.52 * mix(0.8, 1, R.perna);
  const pts = Array.from({ length: 72 }, (_, i) => { const u = i / 71, q = cv.getPointAt(u), barriga = Math.sin(u * PI) ** 0.5; q.y += alto - 0.1 * barriga * Math.min(1, W / 6) + 0.05 * Math.sin(u * W * 1.6 - t * 9 * passo) * passo; return q; });
  tu.set(pts, (u) => { const x = 0.335 + 0.035 * Math.sin(u * PI * 2) - 0.05 * Math.sin(u * PI); return [x, x]; }, new THREE.Vector3(0, 1, 0));
  const ponta = (u: number, fr: boolean) => { const q = cv.getPointAt(u), d = cv.getTangentAt(u); return { p: [q.x, q.y, q.z] as V3, ry: Math.atan2(-d.x, -d.z) + (fr ? 0 : 0) }; }, A = ponta(0, true), B = ponta(1, false), perna = (k: number, tr: boolean) => { const fa = t * 12 * (passo ? 1 : 0) + (k > 0 ? PI : 0) + (tr ? 1.7 : 0), sw = Math.sin(fa) * 0.22 * passo, up = Math.max(0, Math.cos(fa)) * 0.16 * passo, b: V3 = [k * 0.21, 0.09 + up, (tr ? 0.02 : -0.05) + sw]; return <React.Fragment key={`${k}${tr}`}><Membro a={[k * 0.2, alto - 0.06, 0]} b={b} polo={[k * 0.03, 0, tr ? -0.06 : 0.04]} raio={(u) => mix(0.15, 0.09, u)} map={pernaT(R)} L={0.035 * R.pelo} n={14} cai={[0, -0.9, 0]} /><PataQ p={[b[0], b[1], b[2] + 0.05]} s={0.27} c={R.neve} r={[0.15, 0, 0]} /></React.Fragment>; };
  return (<Gente.Provider value={false}><Escala.Provider value={s}><group scale={s}>
    <Pelo geo={tu.g} c={R.mel} tubo={[0.33, W]} L={0.05 * R.pelo} tufo={10} junta={0.5} cai={[0, 0, 0.4]} raiz={R.raiz} />
    <group position={A.p} rotation={[0, A.ry, 0]}>{[-1, 1].map((k) => perna(k, false))}<Pelo geo={GEO.esf} map={corpoT(R, "pescoco", 0)} p={[0, alto + 0.16, 0.1]} r={[0.55, 0, 0]} s={[0.6, 0.8, 0.62]} L={0.06 * R.pelo} tufo={9} junta={0.55} cai={[0, -1, 0.1]} />{R.coleira ? <ColeiraNova cor={R.coleira} p={[0, alto + 0.2, 0.2]} r={[0.62, 0, 0]} raio={0.365} larg={0.13} cai={0} fivela={2.7} /> : null}
      <group position={[0, alto + 0.56 + 0.03 * Math.sin(t * 12) * passo, 0.42]} rotation={[0, olha, 0]}><CabecaCao R={R} f={f} t={t} balanco={passo * 0.4 * Math.sin(t * 12)} /></group></group>
    <group position={B.p} rotation={[0, B.ry, 0]}>{[-1, 1].map((k) => perna(k, true))}<Pelo geo={GEO.sphM} c={R.mel} p={[0, alto + 0.02, -0.04]} s={[0.72, 0.66, 0.66]} L={0.05 * R.pelo} tufo={10} cai={[0, -0.5, -0.5]} /><group position={[0, alto + 0.12, -0.24]} rotation={[-0.75, 0, 0]}><group rotation={[0, 0, 0.8 * Math.sin(t * 15) * rabo]}><Membro a={[0, 0, 0]} b={[0, 0.8, 0.12]} polo={[0, 0, -0.14]} raio={(u) => 0.075 * (1 - 0.6 * u)} map={raboT(R)} L={0.05 * R.pelo} n={14} cai={[0, 0.9, 0.2]} /></group></group></group>
  </group></Escala.Provider></Gente.Provider>); };
