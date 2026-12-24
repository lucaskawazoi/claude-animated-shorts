// As peças do TP14 «todo mundo sabe que você é um robô»: a portinha com as engrenagens, a colher que gruda e o fio da tomada.
import React from "react";
import * as THREE from "three";
import { GEO, INK, Seg, TM, toonM, useTubo } from "../v4/malha";
import { Parafuso, Roda } from "../v4/lugar-relogio";
import { ColherNova } from "../pecas/comida/talher";
import { V3, PI, rnd } from "../v4/num";

const casca = new THREE.SphereGeometry(1, 40, 20, 0, PI * 2, 0, PI * 0.34);
const COBRE = "#e8743a";
/** portinha redonda aberta, com o que tem dentro. Raio 1; +z para fora; dobradiça no lado −x. `c` = cor de fora (o cabelo), `abre` 0..1, `giro` = engrenagens */
export const Portinha: React.FC<{ s?: number; c?: string; abre?: number; giro?: number; luz?: number }> = ({ s = 1, c = "#2b2470", abre = 1, giro = 0, luz = 1 }) => (<group scale={s}>
  <TM geo={GEO.cyl} c="#1b1538" r={[PI / 2, 0, 0]} s={[2, 0.12, 2]} noOl />
  <mesh position={[0, 0, 0.07]}><circleGeometry args={[0.94, 48]} /><meshBasicMaterial color={luz ? "#5a2a86" : "#3a2f66"} toneMapped={false} /></mesh>
  <TM geo={GEO.torF} c="#c3cde6" p={[0, 0, 0.08]} s={[2.0, 2.0, 2.6]} />
  <Roda p={[-0.24, 0.2, 0.34]} s={0.7} n={11} furos={5} e={0.3} giro={giro} c="#ffd23f" cE={COBRE} />
  <Roda p={[0.4, -0.42, 0.5]} s={0.5} n={9} furos={0} e={0.34} giro={-giro * 1.22 + 0.2} c={COBRE} cE="#ffd23f" />
  <Roda p={[0.56, 0.5, 0.3]} s={0.38} n={8} furos={0} e={0.3} giro={giro * 1.4} c="#57d6c4" cE="#fff3c4" />
  <group position={[-0.98, 0, 0.1]} rotation={[0, -2.1 * abre, 0]}><group position={[0.98, 0, 0]}>
    <TM geo={casca} c={c} p={[0, 0, -0.52]} r={[PI / 2, 0, 0]} s={[1.17, 0.66, 1.17]} />
    <TM geo={GEO.cyl} c="#9aa6cc" p={[0, 0, 0.0]} r={[PI / 2, 0, 0]} s={[1.98, 0.08, 1.98]} />
    {[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.sphL} c="#e8eeff" p={[0.72 * Math.cos(i * PI / 2 + 0.78), 0.72 * Math.sin(i * PI / 2 + 0.78), -0.06]} s={0.18} ol={0.6} />)}
  </group></group></group>);

/** colher grudada: concha encostada em `p`, cabo saindo para `ang` (rad, no plano da câmera) */
export const Grudada: React.FC<{ p: V3; ang: number; s?: number; i?: number; vira?: number }> = ({ p, ang, s = 2, i = 0, vira = 0 }) => <group position={p} rotation={[0, vira, ang + PI]}><ColherNova r={[PI / 2, 0, 0]} s={s * 1.25} cor={["#ff6a8c", "#fff4e2", "#4fb2ff", "#ff8a2b", "#ffce26"][i % 5]} /></group>;

/** fio com a tomada na ponta, por pontos; o último trecho aponta o plugue */
export const Fio: React.FC<{ pts: V3[]; r?: number; c?: string }> = ({ pts, r = 0.022, c = "#ff8a1f" }) => { const n = 40, tb = useTubo(n, 10); tb.c0 = tb.c1 = 0.2;
  const cv = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, "centripetal"), g = tb.set(cv.getPoints(n - 1), () => [r, 1], new THREE.Vector3(0, 0, 1)), f = cv.getPoint(1), d = cv.getTangent(1), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  return (<><TM geo={g} c={c} /><group position={[f.x, f.y, f.z]} quaternion={q} scale={r / 0.022}><TM geo={GEO.capo} c="#fff6e2" p={[0, 0.05, 0]} s={[0.1, 0.055, 0.08]} />{[-1, 1].map((k) => <Seg key={k} a={[k * 0.026, 0.1, 0]} b={[k * 0.026, 0.19, 0]} r={0.011} c="#d5a93a" />)}</group></>); };
export { Parafuso, toonM, INK, rnd };
