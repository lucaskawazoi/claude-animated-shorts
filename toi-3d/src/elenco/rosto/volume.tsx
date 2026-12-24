// O ROSTO DE CADA UM · volume: a cabeça sem pele nem cabelo já diz quem é. Forma da cabeça, nariz e orelha por números.
// Regra da casa: centro e tamanho da cabeça não mudam (±5%), nem a altura do olho; do olho para cima, a mesma casca de antes (o cabelo pronto continua servindo).
import React from "react";
import * as THREE from "three";
import { V3, cl, mix, sm } from "../../v4/num";
import type { Pessoa, Pose } from "../../v4/atuar";
import { GEO, TM, toonM } from "../../v4/malha";
import { C_ORELHA, DOBRA_ORELHA, gau } from "../panos";
import { LILAS } from "./traco";

export type Forma = NonNullable<Pessoa["forma"]>;
export type Cabeca = { /** largura, altura de cima e de baixo, fundura (1 = bola) */ l?: number; cima?: number; baixo?: number; z?: number; /** quanto o lado afina até o queixo (0 reto … 0,45 fino) e de que altura (0 olho … 1 queixo) */ fino?: number; de?: number;
  /** quina do queixo: 0 redondo … 1 quadrado */ quina?: number; /** bochecha cheia: quanto, altura (rad), largura */ boch?: [number, number, number]; /** osso da maçã, e o fundo embaixo dele */ maca?: [number, number]; cova?: [number, number]; /** ponta do queixo: quanto, altura, largura; furo */ queixo?: [number, number, number]; furo?: number;
  /** papada */ papo?: number; /** testa para a frente; têmpora para dentro */ testa?: number; temp?: number; /** alto da cabeça chato (−) ou em ovo (+) */ ovo?: number; /** a boca aberta desce o queixo */ abre?: number; /** lado torto: o queixo escorrega para a direita da tela */ torto?: number };
export const cabeca = (c: Cabeca): Forma => { const L = c.l ?? 1, C = c.cima ?? 1, B = c.baixo ?? 1, Z = c.z ?? 1, F = c.fino ?? 0, De = c.de ?? 0.1, Qn = c.quina ?? 0;
  return (x, y, z, p, o) => { const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl(p.mc * 0.8 + 0.3 * p.mo), dois = (a: number, s: number) => gau(az - a, s) + gau(az + a, s); let r = 1;
    if (c.boch) r += 2 * c.boch[0] * (1 + 0.35 * ri) * dois(0.95, c.boch[2]) * gau(el - c.boch[1] - 0.12 * ri, 0.3); if (c.maca) r += 2 * c.maca[0] * (1 + 0.5 * ri) * dois(0.92, 0.3) * gau(el - c.maca[1] - 0.1 * ri, 0.17); if (c.cova) r -= 2 * c.cova[0] * (1 - 0.6 * ri) * dois(0.98, 0.34) * gau(el - c.cova[1], 0.2);
    if (c.queixo) r += 2 * c.queixo[0] * gau(az, c.queixo[2]) * gau(el - c.queixo[1], 0.19); if (c.furo) r -= 2 * c.furo * gau(az, 0.07) * gau(el + 0.78, 0.13); if (c.papo) r += 2 * c.papo * gau(az, 1.0) * gau(el + 1.1, 0.24); if (c.testa) r += 2 * c.testa * gau(az, 0.7) * gau(el - 0.42, 0.24); if (c.temp) r -= 2 * c.temp * dois(1.25, 0.3) * gau(el - 0.2, 0.24);
    const rho = Math.sqrt(Math.max(0.02, 1 - t * t)), reto = Math.max(0, 1 - t ** 3.4) ** 0.42 / rho, e = (1 - F * sm(De, 0.98, t)) * mix(1, reto, Qn), topo = c.ovo && y > 0 ? 1 + c.ovo * (y * y) * (1 - 0.5 * y) : 1;
    o[0] = x * 0.5 * r * L * e * (y > 0 && c.ovo ? 1 - 0.35 * c.ovo * y * y : 1) + (c.torto ?? 0) * sm(0.2, 0.9, t) * cl(z); o[1] = y * 0.5 * r * (y > 0 ? C * topo : mix(1, B, sm(0, 0.8, t))) - cl(p.mo) * (c.abre ?? 0.055) * sm(0.1, 0.75, t) * cl(z + 0.4); o[2] = z * 0.5 * r * Z * (z > 0 ? mix(1, e, 0.45) : 1); }; };

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
export const dirc = (az: number, el: number) => V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
/** ponto da pele na direção (az, el), `f` para fora */
export const peleDe = (forma: Forma) => (az: number, el: number, f: number, p: Pose) => { const o = [0, 0, 0], d = dirc(az, el); forma(d.x, d.y, d.z, p, o); return V(o[0], o[1], o[2]).addScaledVector(d, f); };
/** quanto o rosto escorrega para a câmera (o mesmo de `Cabeca.set` no ator) */
export const desvio = (az: number, perfil = 0.42) => Math.sign(az) * perfil * sm(0.55, 1.35, Math.abs(az));

export type NarizP = { /** altura do pé do nariz (− = abaixo do centro da cabeça) */ y: number; /** ponta: largura, altura, quanto sai */ p: V3; /** ponta para cima (+) ou caída (−) */ sobe?: number; /** asas: largura de cada, para fora, altura */ asa?: [number, number, number]; /** cana: comprimento, largura, saliência, calo no meio */ cana?: [number, number, number, number]; /** furos à mostra 0..1 */ furos?: number; /** traço de tinta: de frente e de perfil */ ol?: [number, number]; /** risco embaixo da ponta [largura, grossura]: o nariz que se lê de frente mesmo branco no branco */ risco?: [number, number]; torto?: number };
const RISCO = new Map<string, THREE.BufferGeometry>();
const riscoG = (w: number, e: number) => { const k = `${w}|${e}`; let g = RISCO.get(k); if (!g) { g = new THREE.TorusGeometry(w, e, 8, 28, Math.PI * 0.72); RISCO.set(k, g); } return g; };
/** cana do nariz: tubo chato que nasce entre os olhos e desce até a ponta, com calo */
const CANA = new Map<string, THREE.BufferGeometry>();
const canaG = (L: number, w: number, h: number, calo: number, pw: number, ph: number) => { const k = [L, w, h, calo, pw, ph].join("|"); let g = CANA.get(k); if (!g) { const nu = 20, nv = 22, P: number[] = [], I: number[] = []; for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const v = i / nv, a = (j / nu - 0.5) * Math.PI, hw = mix(pw, w, sm(0, 0.65, v)) * (1 + 0.25 * gau(v - 0.55, 0.14) * (calo > 0 ? 1 : 0)), hz = mix(ph, h * 0.2, v ** 0.85) + calo * gau(v - 0.56, 0.15); P.push(hw * Math.sin(a), L * v, -0.05 + (hz + 0.05) * Math.max(0, Math.cos(a)) ** 0.7); if (i && j < nu) { const b = i * (nu + 1) + j, c = b - nu - 1; I.push(c, c + 1, b, b, c + 1, b + 1); } } g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); CANA.set(k, g); } return g; };
/** o nariz de cada um: cana + ponta + asas. `ri` = quanto ela sorri (o nariz abre e sobe), `fun` = narina que abre de raiva */
export const Nariz: React.FC<{ n: NarizP; az: number; ri?: number; fun?: number; lod: number; z?: number; cor?: string }> = ({ n, az, ri = 0, fun = 0, lod, z = 0.488, cor = "#ffffff" }) => { const aa = Math.abs(az), ds = desvio(az) * 0.16, per = sm(0.5, 1.1, aa), ol = n.ol ? mix(n.ol[0], n.ol[1], per) : 0.8 * per, [pw, ph, pz] = n.p, k = 1 + 0.1 * ri + 0.1 * fun, sobe = (n.sobe ?? 0);
  return (<group rotation={[0, ds, 0]}><group position={[n.torto ?? 0, n.y + 0.012 * ri, z]} rotation={[0, 0, (n.torto ?? 0) * 2]}>
    {n.cana ? <TM geo={canaG(n.cana[0], n.cana[1], n.cana[2], n.cana[3], pw * 0.42, pz * 0.6)} c={cor} mk="skin" p={[0, 0, 0.004]} ol={ol} noOl={ol < 0.05} /> : null}
    <TM geo={GEO.sphM} c={cor} mk="skin" p={[0, 0, pz * 0.38]} r={[-sobe, 0, 0]} s={[pw * k, ph, pz * 1.12]} ol={ol} noOl={ol < 0.05} />
    {n.asa ? [-1, 1].map((s) => <TM key={s} geo={GEO.sphL} c={cor} mk="skin" p={[s * n.asa![1] * k, n.asa![2], pz * 0.12]} s={[n.asa![0] * k, n.asa![0] * 0.95, n.asa![0] * 1.35]} ol={ol} noOl={ol < 0.05} />) : null}
    {/* tampa: apaga o traço por cima, onde o nariz nasce da testa */}<mesh geometry={GEO.sphL} material={toonM(cor, "skin")} position={[0, ph * 0.42, pz * 0.1]} scale={[pw * 0.86, ph * 0.95, pz * 1.02]} />
    {lod < 2 && n.furos ? [-1, 1].map((s) => <mesh key={s} geometry={GEO.sphL} material={toonM("#5a4a86")} position={[s * pw * 0.26, -ph * 0.36, pz * (0.62 + 0.1 * sobe)]} rotation={[0.5, 0, s * 0.4]} scale={[pw * 0.2 * k, ph * 0.16 * n.furos! * (1 + 0.6 * fun), 0.02]} />) : null}
    {lod < 2 && n.risco ? <mesh geometry={riscoG(n.risco[0], n.risco[1])} material={toonM(LILAS)} position={[0, -ph * 0.12 + 0.004, pz * 0.86]} rotation={[0.5, 0, Math.PI + Math.PI * 0.14]} scale={[1 + 0.14 * ri, 0.9, 1]} /> : null}
  </group></group>); };

export type OrelhaP = { y?: number; /** largura, altura, fundura */ s: V3; abano?: number; lobo?: number; x?: number };
export const Orelhas: React.FC<{ o: OrelhaP; lod: number; cor?: string }> = ({ o, lod, cor = "#ffffff" }) => (<>{[-1, 1].map((s) => <group key={s} position={[s * (o.x ?? 0.505), o.y ?? -0.06, -0.025]} rotation={[0.08, -s * (o.abano ?? 0.35), -s * 0.1]}><TM geo={GEO.sphM} c={cor} mk="skin" s={o.s} ol={0.85} />{o.lobo ? <TM geo={GEO.sphM} c={cor} mk="skin" p={[0, -o.s[1] * 0.42, 0.022]} s={[o.s[0] * 0.84, o.lobo, o.lobo * 0.95]} ol={0.8} /> : null}{o.lobo ? <mesh geometry={GEO.sphM} material={toonM(cor, "skin")} position={[s * 0.003, -o.s[1] * 0.3, 0.012]} scale={[o.s[0] * 0.95, o.s[1] * 0.5, o.s[2] * 0.6]} /> : null}
  {lod < 2 ? <mesh geometry={DOBRA_ORELHA} material={toonM(LILAS)} position={[s * o.s[0] * 0.48, 0.012, 0.004]} rotation={C_ORELHA} scale={[o.s[2] * 0.62, o.s[1] * 0.5, 0.2]} /> : null}</group>)}</>);
