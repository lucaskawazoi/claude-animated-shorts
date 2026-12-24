// TP2 · lugares das cenas 21 a 23: a prainha de barro que a enchente deixou embaixo da ponte; a porta nova da escola, ainda com o laço de inauguração.
import React from "react";
import * as THREE from "three";
import { PI, V3, mix, rnd, sm } from "../v4/num";
import { GEO, useTubo } from "../v4/malha";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { poda } from "../cidade/lugares/escola-coisas";
import { ConeAmigo } from "./coisas-c03";
import { Bola1 } from "./bolas";
import { Entrada, MAC, Macaneta, PortaPesada, VAO } from "./lugar-entrada";

// ================= A PRAINHA (margem oeste, rio-abaixo da ponte) =================
/** o alto dela, onde se fica em pé, e a altura do barro em cada ponto (metros da cidade; a água é −3) */
export const PRAIA = { x: -28.6, z: 8, y: -1.86 };
export const yP = (x: number, z: number) => mix(PRAIA.y, -3.5, sm(-27.6, -21.2, x + 0.5 * Math.sin(z * 0.55))) + 0.035 * Math.sin(x * 1.9 + z * 1.3) * sm(-28, -26.5, x);
const praiaG = () => geo("c21-praia", () => { const NX = 90, NZ = 90, g = new THREE.PlaneGeometry(1, 1, NX, NZ), a = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < a.count; i++) { const u = a.getX(i) + 0.5, v = a.getY(i) + 0.5, x = mix(-31.2, -20, u), z = mix(22, -1.2, v), b = Math.min(sm(-1.2, 1.2, z), sm(22, 18, z)); a.setXYZ(i, x, mix(-3.6, yP(x, z), b) + 0.02 * Math.sin(x * 7 + z * 5) * Math.sin(z * 6.3 - x * 2), z); uv.setXY(i, x / 1.4, z / 1.4); } g.computeVertexNormals(); return g; });
type C4 = [V3, V3, V3 | number, string];
const SEIXO = (): C4[] => Array.from({ length: 150 }, (_, i) => { const x = mix(-30.6, -23.4, rnd(i * 3.1)), z = mix(0.6, 18.4, rnd(i * 5.7)), s = 0.05 + 0.13 * rnd(i * 7.3) ** 3; return [[x, yP(x, z) + s * 0.12, z], [rnd(i) * 3, rnd(i * 2) * 3, 0], [s, s * 0.62, s * 0.85], ["#b9b2d6", "#a59dd4", "#d6c8bf", "#8f88a8"][i % 4]]; });
const FOLHA = (): C4[] => Array.from({ length: 90 }, (_, i) => { const x = mix(-30.4, -24.4, rnd(i * 9.1)), z = mix(0.6, 18.4, rnd(i * 4.3)); return [[x, yP(x, z) + 0.022, z], [0.2 * (rnd(i * 3) - 0.5), rnd(i * 6) * 6, 0.2 * (rnd(i * 8) - 0.5)], [0.1, 0.012, 0.065], ["#7fae4a", "#c98a3a", "#a8c85a", "#b3672c"][i % 4]]; });
/** espuma mansa que vai e volta na beira */
const Beira: React.FC<{ t: number }> = ({ t }) => { const tu = useTubo(60, 6), y = -2.985, x0 = (z: number) => { let a = -28, b = -20; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (yP(m, z) > y) a = m; else b = m; } return a; }; const g = tu.set(Array.from({ length: 60 }, (_, i) => { const z = 0.8 + (17.4 * i) / 59; return new THREE.Vector3(x0(z) + 0.14 * Math.sin(t * 0.9 + z * 0.8), y + 0.01, z); }), () => [0.07, 0.022], new THREE.Vector3(0, 1, 0)); return <mesh geometry={g} material={mat("cera", "#f2f8ff", { gasto: 0 })} receiveShadow frustumCulled={false} />; };
export const Praia21: React.FC<{ t: number; bolas?: boolean; taboa?: boolean }> = ({ t, bolas = true, taboa = true }) => (<>
  <mesh geometry={praiaG()} material={mat("terra", "#b98a5e", { lado: THREE.DoubleSide })} receiveShadow />
  <Copias geo={GEO.sphM} ms={SEIXO()} m="pedra" /><Copias geo={GEO.sphL} ms={FOLHA()} m="folha" /><Beira t={t} />
  {/* o que o rio trouxe: três bolas, o cone, um galho */}{bolas ? <><Bola1 p={[-29.6, yP(-29.6, 5.2) + 0.13, 5.2]} k={0} s={0.27} /><Bola1 p={[-26.0, yP(-26, 10.9) + 0.1, 10.9]} k={3} s={0.25} /><Bola1 p={[-26.4, yP(-26.4, 4.6) + 0.12, 4.6]} k={5} s={0.26} /></> : null}
  <ConeAmigo p={[-30.1, yP(-30.1, 6.4) + 0.14, 6.4]} r={[0, 0.4, 1.35]} /><Cano pts={[[-30.2, -1.72, 9.6], [-29.7, -1.7, 9.2], [-29.4, -1.62, 8.6], [-29.05, -1.7, 8.3]]} d={0.07} m="casca" c="#8a5f42" />
  {/* taboa na beira da parede */}{!taboa ? null : Array.from({ length: 16 }, (_, i) => { const x = -30.7 + 0.5 * rnd(i), z = 1.4 + i * 1.05 + 0.4 * rnd(i * 3), h = 0.7 + 0.5 * rnd(i * 5), b = 0.05 * Math.sin(t * 1.3 + i); return <group key={i} position={[x, -1.86, z]} rotation={[0, 0, -b]}><Cano pts={[[0, 0, 0], [0.02, h * 0.6, 0], [0.05, h, 0.02]]} d={0.02} m="folha" c="#5f9a48" /><P geo={GEO.sphM} s={[0.06, 0.2, 0.06]} p={[0.055, h + 0.06, 0.02]} m="cortica" c="#8a5030" />{[-1, 1].map((k) => <Cano key={k} pts={[[0, 0, 0], [k * 0.08, h * 0.5, 0.03], [k * (0.2 + 0.08 * rnd(i)), h * 0.82, 0.05]]} d={0.024} m="folha" c="#79b757" />)}</group>; })}</>);

// ================= A PORTA NOVA =================
const TABUA = ["#ff7a52", "#ff8a5e", "#f96f48", "#ff8456", "#fb7750"];
const FITA = "#2f8df0", FITA_D = "#1f6fd0";
/** uma alça do laço, de pano */
const alcaG = () => geo("c21-alca", () => { const c = new THREE.CatmullRomCurve3(([[0, 0, 0], [0.1, 0.085, 0.045], [0.215, 0.09, 0.06], [0.235, 0.0, 0.05], [0.16, -0.055, 0.03], [0.04, -0.02, 0.005]] as V3[]).map((q) => new THREE.Vector3(...q))), g = new THREE.TubeGeometry(c, 48, 0.03, 8); g.scale(1, 1, 1); return g; });
/** o laço de inauguração. `solta` 0..1 = uma ponta balançando */
export const Laco21: React.FC<{ p?: V3; s?: number; t: number }> = ({ p = [0, 0, 0], s = 1, t }) => (<group position={p} scale={s}>{[-1, 1].map((k) => <React.Fragment key={k}><P geo={alcaG()} s={[k, 1, 1.5]} m={mat("algodao", FITA, { lado: THREE.DoubleSide, r: [0.35, 0.6] })} traco /><group rotation={[0, 0, 0.05 * Math.sin(t * 1.6 + k)]}><Cano pts={[[0, 0, 0.02], [k * 0.05, -0.12, 0.05], [k * 0.1, -0.27, 0.045]]} d={0.05} m="algodao" c={FITA_D} /></group></React.Fragment>)}<P geo={GEO.sphM} s={[0.1, 0.1, 0.09]} p={[0, 0, 0.05]} m="algodao" c="#57a8ff" traco /></group>);
/** a folha nova: mesmas medidas da velha, tinta sem um risco, dobradiça brilhando, janelinha redonda alta demais para quem é pequeno. `laco` = a fita ainda atravessada */
export const PortaNova: React.FC<{ abre?: number; treme?: number; laco?: boolean; t: number }> = ({ abre = 0, treme = 0, laco = true, t }) => { const O: V3 = [0.0, 1.12, 0.03], cr: V3 = [0.02, 0.86, 0.06]; return (<group position={[-VAO.w / 2 + treme, 0, -0.06]} rotation={[0, abre, 0]}><group position={[VAO.w / 2, 0, 0]}>
  {Array.from({ length: 5 }, (_, i) => <Caixa key={i} s={[VAO.w / 5 - 0.006, VAO.h - 0.02, VAO.e - 0.006 * (i % 2)]} p={[-VAO.w / 2 + 0.01 + ((i + 0.5) * (VAO.w - 0.02)) / 5, VAO.h / 2, -VAO.e / 2 + 0.02]} rd={0.012} m="madeiraPintada" c={TABUA[i]} o={{ eixo: 1, gasto: 0.05, sem: i * 5 }} />)}
  {[0.2, 1.3].map((y) => <React.Fragment key={y}><Caixa s={[VAO.w - 0.1, 0.09, 0.022]} p={[-0.02, y, 0.031]} rd={0.006} m="latao" c="#f0c050" /><P geo={GEO.cyl} m="latao" c="#f0c050" p={[-VAO.w / 2 + 0.01, y, 0.03]} s={[0.07, 0.16, 0.07]} />{[-0.44, -0.2, 0.04, 0.28, 0.5].map((x) => <P key={x} geo={GEO.sph} m="latao" c="#ffe08a" p={[x, y, 0.044]} s={[0.045, 0.045, 0.03]} />)}</React.Fragment>)}
  <P geo={GEO.torF} s={[0.34, 0.34, 0.3]} p={O} m="latao" c="#f0c050" /><mesh position={[O[0], O[1], O[2] + 0.004]}><circleGeometry args={[0.155, 32]} /><primitive object={mat("vidro", "#bfe8ff", { gasto: 0 })} attach="material" /></mesh>
  <Torno pts={[[0, 0], [0.085, 0], [0.085, 0.006], [0.074, 0.014], [0.034, 0.018], [0.032, 0.012], [0, 0.012]]} m="latao" c="#ffd060" p={[MAC[0] - VAO.w / 2, MAC[1], 0.042]} r={[PI / 2, 0, 0]} /><Macaneta p={[MAC[0] - VAO.w / 2, MAC[1], 0.045]} />
  {/* o lado de dentro: as mesmas cintas, a janelinha, a maçaneta */}{[0.2, 1.3].map((y) => <Caixa key={y} s={[VAO.w - 0.1, 0.09, 0.022]} p={[-0.02, y, -0.161]} rd={0.006} m="latao" c="#f0c050" />)}<P geo={GEO.torF} s={[0.34, 0.34, 0.3]} p={[O[0], O[1], -0.156]} m="latao" c="#f0c050" /><mesh position={[O[0], O[1], -0.162]} rotation={[0, PI, 0]}><circleGeometry args={[0.155, 32]} /><meshBasicMaterial color="#d8f1ff" toneMapped={false} /></mesh><group position={[MAC[0] - VAO.w / 2, MAC[1], -0.15]} rotation={[0, PI, 0]}><Torno pts={[[0, 0], [0.085, 0], [0.085, 0.006], [0.074, 0.014], [0.034, 0.018], [0, 0.018]]} m="latao" c="#ffd060" r={[PI / 2, 0, 0]} /><Macaneta p={[0, 0, 0.004]} /></group>
  {laco ? <>{/* a fita passa por cima da porta inteira */}<Caixa s={[0.11, VAO.h - 0.03, 0.01]} p={[cr[0], VAO.h / 2, 0.052]} rd={0.003} m="algodao" c={FITA} /><Caixa s={[VAO.w - 0.03, 0.11, 0.01]} p={[0, cr[1], 0.05]} rd={0.003} m="algodao" c={FITA} /><Laco21 p={cr} s={1.55} t={t} /></> : null}</group></group>); };
export const Entrada22: React.FC<{ t: number; abre?: number; treme?: number; laco?: boolean; /** visto do corredor: fecha o vão entre o armário e o batente */ dentro?: boolean }> = ({ t, dentro, ...x }) => <>{dentro ? <>{[-1, 1].map((k) => <React.Fragment key={k}><Caixa s={[0.62, 2.62, 0.04]} p={[k * 1.12, 1.31, -0.165]} rd={0.004} m="parede" c="#ffe0a0" /><Caixa s={[0.6, 0.12, 0.03]} p={[k * 1.12, 0.06, -0.195]} rd={0.006} m="madeiraPintada" c="#fff1dc" /><Caixa s={[0.04, 2.62, 0.9]} p={[k * 1.1, 1.31, -0.58]} rd={0.004} m="parede" c="#ffe0a0" /></React.Fragment>)}<Caixa s={[2.3, 1.15, 0.03]} p={[0, 2.12, -0.15]} rd={0.004} m="parede" c="#ffe0a0" /></> : null}{poda(Entrada({ t, abre: 0 } as any) as React.ReactNode, (e: any) => e.type === PortaPesada)}<PortaNova t={t} {...x} /></>;
/** a maçaneta de dentro, no mundo, com a porta fechada (o botão sai para −z) */
export const MAC_D: V3 = [MAC[0] - VAO.w / 2, MAC[1], -0.3];
/** a maçaneta de fora */
export const MAC_M: V3 = [MAC[0] - VAO.w / 2, MAC[1], 0.045];
