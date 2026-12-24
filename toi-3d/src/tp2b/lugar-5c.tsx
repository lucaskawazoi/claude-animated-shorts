// TP2 · o hall da casa deles, de frente, feito uma casinha de relógio: à esquerda a porta da rua (verde), à direita a do quarto (azul), no meio a janela por onde a noite passa.
// Um entra quando o outro sai. Chão em y 0, parede em z 0, a gente anda de z 0,4 a 1,3. Portas em x ±XP; `rua` e `quarto` = quanto cada folha abre (rad, para longe da câmera); `dia` 0 noite … 1 manhã.
import React from "react";
import * as THREE from "three";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { Caixa, Copias } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { ParedePorta2, Porta } from "../pecas/casa/porta";
import { Interruptor, Lampada2, QuadroFamilia } from "../pecas/casa/corredor";
import { JanelaCozinha } from "../pecas/cozinha/janela";
import { RelogioCozinha } from "../pecas/cozinha/sala";

export const XP = 1.62;
const PI2 = Math.PI / 2;
const cor = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), cl(k)).getHexString()}`;
/** botina de trabalho da mãe: a biqueira gasta e a lama do turno */
const Botina: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}><Caixa s={[0.105, 0.03, 0.25]} p={[0, 0.015, 0]} m="borracha" c="#3b3560" rd={0.012} /><Caixa s={[0.1, 0.085, 0.13]} p={[0, 0.07, 0.055]} m="couro" c="#c9843f" rd={0.04} o={{ gasto: 1 }} /><Caixa s={[0.098, 0.2, 0.12]} p={[0, 0.13, -0.055]} m="couro" c="#b8722f" rd={0.035} o={{ gasto: 0.7 }} /><Caixa s={[0.1, 0.022, 0.124]} p={[0, 0.218, -0.055]} m="couro" c="#7d4a1f" rd={0.01} /></group>);
const Chinelo: React.FC<{ p: V3; ry?: number; c: string; s?: number }> = ({ p, ry = 0, c, s = 1 }) => (<group position={p} rotation={[0, ry, 0]} scale={s}><Caixa s={[0.085, 0.018, 0.21]} p={[0, 0.009, 0]} m="borracha" c={c} rd={0.008} /><Caixa s={[0.09, 0.036, 0.055]} p={[0, 0.03, 0.03]} m="toalha" c={c} rd={0.018} /></group>);
/** o céu pintado que passa atrás do vidro: a lua desce, as janelas da rua apagam, o sol sobe por trás dos telhados */
const degrade = (a: string, b: string) => { const g = new THREE.PlaneGeometry(1.74, 1.1, 1, 6), P = g.attributes.position, A = new THREE.Color(a), B = new THREE.Color(b), K: number[] = []; for (let i = 0; i < P.count; i++) { const q = B.clone().lerp(A, cl(P.getY(i) / 1.1 + 0.5)); K.push(q.r, q.g, q.b); } g.setAttribute("color", new THREE.Float32BufferAttribute(K, 3)); return g; };
let ceuN: THREE.BufferGeometry | null = null, ceuD: THREE.BufferGeometry | null = null;
const CASAS: [number, number, number][] = [[-0.74, 0.3, 0.3], [-0.44, 0.34, 0.2], [-0.1, 0.36, 0.34], [0.26, 0.3, 0.22], [0.6, 0.42, 0.3]];
const Ceu: React.FC<{ dia: number; hora: number; t: number }> = ({ dia, t }) => { ceuN ??= degrade("#141a56", "#4a47a8"); ceuD ??= degrade("#63bdf7", "#ffe2a4"); const B = (c: string, op = 1) => <meshBasicMaterial color={c} transparent={op < 1} opacity={op} toneMapped={false} depthWrite={false} />; return (<group position={[0, 1.66, 0.0635]}>
  <mesh geometry={ceuN}><meshBasicMaterial vertexColors toneMapped={false} /></mesh><mesh geometry={ceuD} position={[0, 0, 0.001]}><meshBasicMaterial vertexColors transparent opacity={dia} toneMapped={false} depthWrite={false} /></mesh>
  {dia < 0.98 ? Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[1.6 * rnd(i * 3.7) - 0.8, 0.44 - 0.55 * rnd(i * 5.3), 0.002]} renderOrder={1}><circleGeometry args={[0.006 + 0.005 * rnd(i), 8]} />{B("#fff6d0", (1 - dia) * (0.6 + 0.35 * Math.sin(t * 3 + i * 2)))}</mesh>) : null}
  {dia < 0.98 ? <mesh position={[mix(-0.5, 0.62, dia), mix(0.26, -0.1, dia * dia), 0.003]} renderOrder={1}><circleGeometry args={[0.1, 40]} />{B("#fff3c4", Math.min(0.99, 1.3 * (1 - dia)))}</mesh> : null}
  <mesh position={[-0.42, mix(-0.5, 0.1, sm(0.35, 1, dia)), 0.004]} renderOrder={1}><circleGeometry args={[0.13, 40]} />{B("#fff0a0", 0.98 * sm(0.3, 0.6, dia))}</mesh>
  {CASAS.map(([x, w, h], i) => { const y0 = -0.55, cN = ["#23276b", "#2a2c78", "#1f2464"][i % 3], cD = ["#e98f6a", "#f2b071", "#7cc0a6"][i % 3]; return <group key={i} position={[x, y0, 0.006 + 0.0006 * i]}><mesh position={[0, h / 2, 0]} renderOrder={2}><planeGeometry args={[w, h]} />{B(cor(cN, cD, dia))}</mesh><mesh position={[0, h + w * 0.16, 0]} scale={[w * 0.66, w * 0.32, 1]} renderOrder={2}><circleGeometry args={[1, 3, PI2]} />{B(cor("#171a52", "#b5564c", dia))}</mesh><mesh position={[w * 0.12, h * 0.62, 0.0003]} renderOrder={3}><planeGeometry args={[0.07, 0.08]} />{B(cor(i % 2 ? "#ffd36b" : "#39408f", "#dff3ff", dia))}</mesh></group>; })}
</group>); };
export const Hall: React.FC<{ t: number; dia: number; rua: number; quarto: number; lamp: number; hora: number; min: number; semBotina?: boolean }> = ({ t, dia, rua, quarto, lamp, hora, min, semBotina }) => { const ceu = cor("#27306f", "#ffd9a0", dia), dentro = cor("#2c2a63", "#ffd48c", dia); return (<>
  {[-1, 1].map((s) => <group key={s}><ParedePorta2 zp={0} x={s * XP} tipo="quarto" /><Porta zp={0} x={s * XP} a={s < 0 ? rua : quarto} tipo={s < 0 ? "frente" : "quarto"} /></group>)}
  {/* o pedaço de lambri entre as duas portas */}{Array.from({ length: 13 }, (_, i) => <Caixa key={i} s={[0.103, 0.8, 0.012]} p={[-0.624 + 0.104 * i, 0.5, 0.0842]} rd={0.0034} m="madeiraPintada" c={["#fdeecd", "#fbe9c8", "#fff2d6"][i % 3]} o={{ gasto: 0.55, lasca: 0.05, eixo: 1, sem: rnd(i * 3) }} />)}<Caixa s={[1.37, 0.068, 0.036]} p={[0, 0.91, 0.09]} rd={0.008} m="madeiraPintada" c="#fff1d8" o={{ gasto: 0.9 }} /><Caixa s={[1.37, 0.128, 0.026]} p={[0, 0.064, 0.09]} rd={0.006} m="madeiraPintada" c="#fff3d8" o={{ poeira: 0.5 }} />
  <JanelaCozinha t={t} dia={dia} p={[0, 1.66, 0.062]} /><Ceu dia={dia} hora={hora + min / 60} t={t} />
  {/* o que se vê quando a porta abre: a rua e o quarto */}<mesh position={[-XP, 1, -1.3]}><planeGeometry args={[2.4, 2.4]} /><meshBasicMaterial color={ceu} toneMapped={false} /></mesh><mesh position={[XP, 1, -1.3]}><planeGeometry args={[2.4, 2.4]} /><meshBasicMaterial color={dentro} toneMapped={false} /></mesh>
  {[-XP, XP].map((x) => <mesh key={x} position={[x, -0.004, -0.7]} rotation={[-Math.PI / 2, 0, 0]} material={mat("concreto", x < 0 ? cor("#5a5a8c", "#e8c9a0", dia) : cor("#5b4a78", "#d79a5c", dia))}><planeGeometry args={[2.0, 1.3]} /></mesh>)}
  <pointLight position={[-XP, 1.1, -0.65]} color={cor("#7f9dff", "#ffd08a", dia)} intensity={cl(rua) * mix(1.2, 3.2, dia)} distance={3} decay={1.4} /><pointLight position={[XP, 1.1, -0.65]} color={cor("#b48cff", "#ffd9a0", dia)} intensity={cl(quarto) * mix(0.9, 2, dia)} distance={2.6} decay={1.4} />
  {/* chão de tábua, tapete, e o degrau de luz */}{Array.from({ length: 14 }, (_, i) => <Caixa key={i} s={[5.6, 0.04, 0.198]} p={[0.1 * ((i * 7) % 5) - 0.2, -0.02, 0.16 + 0.2 * i]} rd={0.004} m="madeira" c={["#b8763c", "#c4824a", "#ad6c36", "#bd7c42"][i % 4]} o={{ gasto: 0.5, sem: rnd(i * 7) }} />)}
  <group position={[0, 0.006, 0.98]}>{[1, 0.86, 0.68, 0.5, 0.32].map((k, i) => <mesh key={i} position={[0, 0.002 * i, 0]} scale={[1.9 * k + 0.2 * (1 - k), 0.012, 0.86 * k]} geometry={GEO.cyl} material={mat("toalha", ["#c33a4c", "#ffe2b0", "#1fa694", "#ffe2b0", "#ee8240"][i])} receiveShadow />)}</group>
  {/* embaixo da janela: o banco dos sapatos */}<Caixa s={[1.02, 0.035, 0.27]} p={[0, 0.36, 0.25]} rd={0.01} m="madeira" c="#d6924a" o={{ gasto: 0.9 }} /><Caixa s={[0.96, 0.025, 0.24]} p={[0, 0.13, 0.25]} rd={0.008} m="madeira" c="#c4823f" />{[-0.48, 0.48].map((x) => <Caixa key={x} s={[0.035, 0.36, 0.25]} p={[x, 0.18, 0.25]} rd={0.008} m="madeira" c="#b0712f" />)}
  {semBotina ? null : <><Botina p={[-0.32, 0.143, 0.25]} ry={0.08} /><Botina p={[-0.19, 0.143, 0.26]} ry={-0.12} /></>}<Chinelo p={[0.06, 0.143, 0.25]} c="#c33a4c" /><Chinelo p={[0.17, 0.143, 0.26]} ry={0.2} c="#c33a4c" /><Chinelo p={[0.32, 0.143, 0.25]} ry={-0.1} c="#ff8fb4" s={0.7} /><Chinelo p={[0.4, 0.143, 0.27]} ry={0.5} c="#ff8fb4" s={0.7} />
  {/* três pedras da Lia, em fila no banco */}<Copias geo={GEO.sphM} m="pedra" ms={[[[-0.3, 0.41, 0.24], [0.2, 0.3, 0], [0.12, 0.075, 0.09], "#b9bdd8"], [[-0.17, 0.4, 0.26], [0, 1, 0.1], [0.09, 0.06, 0.08], "#a3a8c9"], [[-0.07, 0.395, 0.24], [0.1, 2, 0], [0.06, 0.045, 0.055], "#cfd3e8"]]} />
  <RelogioCozinha p={[-XP + 0.02, 2.3, 0.066]} s={0.92} h={hora} m={min} t={0} /><Interruptor p={[-0.98, 1.2, 0.066]} noite={dia < 0.5} aceso={lamp > 0.5} /><QuadroFamilia n={1} p={[2.36, 1.55, 0.066]} rz={-0.03} /><QuadroFamilia n={2} p={[-2.36, 1.5, 0.066]} rz={0.02} />
  <mesh position={[0, 1.2, -0.02]} material={mat("parede", "#7fd6c2")} receiveShadow><planeGeometry args={[1.4, 2.6]} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 2.55, 1.25, 1.4]} rotation={[0, (-s * Math.PI) / 2, 0]} material={mat("parede", "#6fc9b4")} receiveShadow><planeGeometry args={[3, 2.6]} /></mesh>)}
  <Lampada2 t={t} acesa={lamp} p={[0.0, 2.06, 1.05]} mariposa={false} /></>); };
void TM;
