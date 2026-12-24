// TP5 · peças do bloco do recreio na subida (S8, S18d e S18e): o pano do lanche, os farelos, a parede da foto de turma e a escola vista de dentro do campinho.
import React from "react";
import * as THREE from "three";
import { TM } from "./prim5";
import { PI, V3, rnd } from "../v4/num";
import { GEO, toonM } from "../v4/malha";
import { Caixa, Torno, superficie } from "../pecas/formas";
import { xadrezT } from "../pecas/campo/arquibancada";
import { Cadeado, Chavinha, TelaArame } from "./coisas-subida-rua";

/** pano xadrez do lanche, 0,46 × 0,5 m: cai na frente do assento. Zero no meio do assento, em cima dele */
const PANO = () => superficie("tp5-pano-lanche", (u, v) => { const x = (u - 0.5) * 0.46, z = (v - 0.36) * 0.52, ov = Math.max(0, z - 0.17); return [x * (1 + 0.1 * ov), 0.006 + 0.004 * Math.sin(u * 17 + v * 6) - ov * 0.95, z - ov * 0.86 + 0.012 * Math.sin(u * 14) * Math.min(1, ov * 12)]; }, 40, 40);
export const PanoLanche: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => <mesh geometry={PANO()} position={p} rotation={[0, ry, 0]} material={toonM("#ffffff", "soft", xadrezT(), { side: THREE.DoubleSide })} castShadow receiveShadow />;

/** farelos que voam de `o` na direção `d`, `u` segundos depois de soltar */
export const Farelos: React.FC<{ o: V3; d: V3; u: number; n?: number; sem?: number; chao?: number }> = ({ o, d, u, n = 9, sem = 1, chao = 0 }) => (u <= 0 || u > 1.4 ? null : <>{Array.from({ length: n }, (_, i) => { const a = rnd(i * 7 + sem), b = rnd(i * 13 + sem), k = 0.6 + 0.8 * rnd(i * 3 + sem), y = o[1] + (d[1] * k + 0.5 * (b - 0.3)) * u - 2.6 * u * u; return <TM key={i} geo={GEO.sphL} c={i % 3 ? "#e8b765" : "#fff0cf"} m="pao" p={[o[0] + (d[0] * k + 0.7 * (a - 0.5)) * u, Math.max(chao, y), o[2] + (d[2] * k + 0.5 * (b - 0.5)) * u]} s={0.012 + 0.012 * rnd(i + sem)} ol={0.3} />; })}</>);
/** os farelos que ficam no rosto (unidades da cabeça) */
export const FarelosRosto: React.FC = () => <>{([[0.27, -0.2, 0.41, 0.03], [0.32, -0.14, 0.385, 0.022], [-0.25, -0.25, 0.405, 0.028], [-0.31, -0.17, 0.39, 0.02], [0.08, -0.39, 0.33, 0.024]] as number[][]).map(([x, y, z, s], i) => <TM key={i} geo={GEO.sphL} c={i % 2 ? "#fff0cf" : "#e0a850"} m="pao" p={[x, y, z]} s={s} ol={0.22} />)}</>;

/** a parede da foto de turma do S3a: tijolo, o gol pintado e a marca das boladas */
export const ParedeGol: React.FC = () => <><Caixa s={[9.4, 2.05, 0.16]} p={[0, 1.02, -1.12]} m="tijolo" c="#f39a68" o={{ gasto: 1 }} /><Caixa s={[9.5, 0.1, 0.26]} p={[0, 2.09, -1.12]} m="concreto" c="#ece0cc" /><Caixa s={[9.4, 0.14, 0.2]} p={[0, 0.07, -1.1]} m="concreto" c="#d9ccb8" />
  {([[[-1.3, 0.82, -1.035], [0.07, 1.6, 0.008]], [[1.3, 0.82, -1.035], [0.07, 1.6, 0.008]], [[0, 1.6, -1.035], [2.67, 0.07, 0.008]]] as [V3, V3][]).map(([p, s], i) => <Caixa key={i} s={s} p={p} rd={0.002} m="gesso" c="#fffaf0" />)}{[[-0.7, 1.35], [0.5, 1.2], [0.95, 1.42], [-0.15, 1.44]].map(([x, y], i) => <Torno key={i} pts={[[0, 0.002], [0.075, 0.002], [0.085, 0]]} p={[x, y, -1.038]} r={[PI / 2, 0, 0]} m="gesso" c="#d9764a" sh={false} />)}</>;

/** o campinho do S7a2, agora com o portão escancarado para fora. `ab` = quanto cada folha abriu (rad); câmera do lado de dentro, olhando para -z */
export const CampinhoAberto: React.FC<{ ab: [number, number] }> = ({ ab }) => <><Caixa s={[24, 0.1, 24]} p={[0, -0.05, -6]} m="moletom" c="#86bf62" /><Caixa s={[4.4, 0.012, 9]} p={[0, 0.0, -4.6]} m="concreto" c="#e6c596" /><Caixa s={[24, 0.012, 0.07]} p={[0, 0.002, 1.5]} m="gesso" c="#fffaf0" />
  <Caixa s={[26, 12, 0.2]} p={[0, 5, -13]} m="parede" c="#ffd9a0" /><Caixa s={[9, 3.4, 1]} p={[-2.6, 1.7, -8]} m="parede" c="#f39a7c" /><Caixa s={[9.3, 0.18, 1.3]} p={[-2.6, 3.45, -7.95]} m="concreto" c="#fff0d6" />{[-5.4, -3.6, -1.8, 0].map((x) => <React.Fragment key={x}><Caixa s={[1.14, 1.24, 0.16]} p={[x, 1.9, -7.44]} m="madeiraPintada" c="#fff6e6" /><Caixa s={[1.0, 1.1, 0.2]} p={[x, 1.9, -7.4]} m="vidro" c="#9fd8ee" /></React.Fragment>)}
  {[3.2, 5.2, -7.6].map((x, i) => <group key={x} position={[x, 0, -6.4 - i]}><Caixa s={[0.3, 2, 0.3]} p={[0, 1, 0]} m="madeira" c="#a86a3c" /><Caixa s={[2, 1.7, 1.8]} rd={0.8} p={[0, 2.5, 0]} m="moletom" c="#5fae58" /></group>)}
  {([-1, 1] as const).map((s, i) => <React.Fragment key={s}><group position={[s * 2.04, 0, 0]} rotation={[0, s * -ab[i], 0]}><TelaArame p={[-s * 1.0, 0, 0]} L={2} H={1.55} /></group><TelaArame p={[s * 3.12, 0, 0]} L={2} H={1.55} /></React.Fragment>)}</>;

/** o cadeado solto, com a chave ainda dentro. Zero no meio do corpo; de pé como no portão */
export const CadeadoComChave: React.FC<{ p: V3; r?: V3; s?: number; treme?: number }> = ({ p, r, s = 1.35, treme = 0 }) => <group position={p} rotation={r} scale={s}><group position={[0, 0.06, 0]}><Cadeado p={[0, 0, 0]} abre={1} /><Chavinha p={[0, -0.052, 0.086]} r={[PI / 2 + 0.12 * treme, 0, 0.1 * treme]} s={1.1} /></group></group>;
