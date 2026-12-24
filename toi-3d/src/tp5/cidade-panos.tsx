// Os quatro lugares do «todo espelho está coberto» (cena 2) e o quintal da chuva, na arte 2. Mesmas medidas dos velhos: a mão de quem está em cena continua no lugar.
import React from "react";
import * as THREE from "three";
import { Caixa, Cano, Copias, P, Torno, geo, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { PanoVitrine, ToldoLoja, VIT, Vitrine } from "../pecas/parque/vitrine";
import { Onibus } from "../pecas/parque/onibus";
import { Caixote } from "../pecas/feira/banca";
import { Pilha } from "../pecas/feira/fruta";
import { PaoFrances } from "../pecas/comida/pao";
import { Chafariz } from "../pecas/praca/chafariz";
import { NaMao } from "../pecas/arte";
import { VasoFora } from "../pecas/fora/plantas";
import { desenho } from "../v4/malha";
import { G } from "../paint";
import { PI, V3, mix, rnd, sm } from "../v4/num";
import { LacoPano } from "./coisas-a";
import { Calcada5 } from "./rua-noite";

const Muro: React.FC<{ z: number; c: string; barra: string }> = ({ z, c, barra }) => <><Caixa s={[10, 3.8, 0.1]} p={[0, 1.88, z - 0.05]} m="parede" c={c} o={{ mancha: 1.1 }} /><Caixa s={[10, 0.36, 0.05]} p={[0, 0.18, z + 0.01]} m="granilite" c={barra} rd={0.012} /><Caixa s={[10, 0.03, 0.07]} p={[0, 0.375, z + 0.015]} m="pedra" c="#fff0d8" rd={0.01} /></>;
/** g1 · a sapataria com a toalha xadrez por cima do vidro */
export const LojaPano: React.FC<{ t: number }> = ({ t }) => (<><Muro z={-0.12} c="#ffa58c" barra="#c9604a" /><Calcada5 z0={-0.1} fundo={3.4} sem={4} /><Vitrine p={[0.42, 0, -0.12]} W={3.7} tipo="chapelaria" t={t} longe reflexo={0.6} />
  <PanoVitrine p={[-0.1, VIT.pano, -0.12 + VIT.panoZ + 0.05]} W={2.5} H={VIT.panoH} t={t} tecido="xadrez" vento={0.3} /><PanoVitrine p={[1.85, 1.02, 0.0]} W={0.6} H={0.84} t={t} est={1} seed={5} vento={0.35} longe /><LacoPano p={[0.72, 1.42, 0.2]} s={0.13} c="#e2352f" />
  <VasoFora p={[-1.95, 0, 0.35]} s={0.8} t={t} flor="#ffd23f" sem={3} /><Caixote p={[-1.15, 0, 0.42]} s={[0.56, 0.3, 0.4]} sem={3}><Pilha de="laranja" n={12} base={[0.48, 0.32]} p={[0, 0.16, 0]} /></Caixote></>);

/** g2 · a cabine do ônibus vista pelo para-brisa. O motorista está em [-0.3, 0.42, -0.2] */
export const CabinePano: React.FC<{ t: number; j: number }> = ({ t, j }) => (<><Onibus p={[-0.8, -0.18, 0.82]} t={t} rodou={t * 5} luz={0.7} semVidro semFrente sem={["motorista"]} />
  <group position={[-0.3, 1.02, 0.2]} rotation={[-0.95, 0, 0.35 * Math.sin(t * 1.3)]}><P geo={geo("tp5-volante", () => { const g = new THREE.TorusGeometry(0.26, 0.019, 14, 60); return g; })} m="borracha" c="#2a2546" />{[0.5, PI / 2 + 0.9, PI + 1.3, -0.9].slice(0, 3).map((a) => <Cano key={a} pts={[[0, 0, -0.03], [0.13 * Math.cos(a), 0.13 * Math.sin(a), -0.02], [0.25 * Math.cos(a), 0.25 * Math.sin(a), 0]]} d={0.022} m="aluminio" c="#d5d9e6" />)}<Torno pts={[[0, 0.02], [0.05, 0.016], [0.06, 0], [0.058, -0.03], [0, -0.03]]} r={[PI / 2, 0, 0]} m="plastico" c="#e0483a" /></group>
  {/* o retrovisor de fora, calçado com uma meia de lã */}<Cano pts={[[0.42, 1.98, 0.28], [0.55, 2.02, 0.28], [0.62, 1.96, 0.24], [0.62, 1.8, 0.2]]} d={0.026} m="metalPintado" c="#3a4a80" o={{ gasto: 1 }} /><NaMao><group position={[0.62, 1.66, 0.2]} rotation={[0.1 * j, -0.2 + 0.12 * j, 0.06 * j]} scale={0.8}><P geo={meiaG()} m="malha" o={{ map: meiaT(), lado: THREE.DoubleSide }} traco />{[-1, 1].map((k) => <P key={k} geo={new THREE.SphereGeometry(0.5, 12, 8)} m="malha" c="#ff8fb4" p={[-0.36 + 0.02 * k, -0.2 + 0.05 * k, 0.1]} s={0.07} />)}</group></NaMao></>);
const meiaG = () => superficie("tp5-meia-espelho", (u, v) => { const a = u * 2 * PI, x = mix(-0.42, 0.46, v), dentro = sm(0.02, 0.12, v), pe = sm(0.72, 0.94, v), r = Math.sqrt(Math.max(0, 1 - Math.max(0, (v - 0.86) / 0.14) ** 2)) * (0.16 + 0.012 * Math.sin(v * 40) * (v < 0.16 ? 1 : 0.25)) * mix(0.86, 1, dentro); return [x + 0.02 * Math.sin(a * 2), r * Math.cos(a) * 1.12 - 0.1 * pe * v + 0.008 * Math.sin(a * 3 + v * 9), r * Math.sin(a) * 0.72]; }, 48, 60);
const meiaT = () => desenho("tp5-meia", 1, 1, 512, (g: G) => { const C = ["#ff5d6c", "#fff3df"]; for (let i = 0; i < 12; i++) { g.fillStyle = i < 2 ? "#4fc4b4" : i > 9 ? "#ffd23f" : C[i % 2]; g.fillRect(-0.5, 0.5 - (i + 1) / 12, 1, 1 / 12 + 0.002); } });

const xadG = (cor: string) => desenho(`tp5-pano-${cor}`, 1, 1, 512, (g: G) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = cor; for (let i = 0; i < 10; i++) { g.globalAlpha = 0.42; g.fillRect(-0.5 + i * 0.1, -0.5, 0.05, 1); g.fillRect(-0.5, -0.5 + i * 0.1, 1, 0.05); } g.globalAlpha = 1; });
/** pano que embrulha a concha: volume com prega que nasce no nó */
const trouxaG = () => superficie("tp5-trouxa", (u, v) => { const a = u * 2 * PI, y = mix(0.56, -0.5, v), b = Math.sin(Math.min(1, v * 1.04 + 0.05) * PI * 0.62 + 0.1), pr = (0.05 * Math.exp(-v * 4.5) + 0.012) * Math.sin(a * 11 + 3 * Math.sin(v * 3)) + 0.03 * sm(0.86, 1, v) * Math.sin(a * 7), r = 0.06 * (1 - v) + 0.42 * b * (1 - 0.16 * sm(0.75, 1, v)); return [Math.cos(a) * (r + pr), y + 0.02 * sm(0.9, 1, v) * Math.sin(a * 5), Math.sin(a) * (r + pr) * 0.46]; }, 110, 40);
/** g3 · a padaria e a colher gigante embrulhada em pano de prato */
export const PadariaPano: React.FC<{ t: number; bal: number }> = ({ t, bal }) => (<><Muro z={-0.5} c="#ffd873" barra="#d98a4a" /><Calcada5 z0={-0.46} fundo={3.6} sem={9} />
  {[[1.35, 0.42, 1.5, 0.1], [1.35, 1.56, 1.5, 0.1]].map(([x, y, w, h], i) => <Caixa key={i} s={[w, h, 0.2]} p={[x, y, -0.42]} m="madeiraPintada" c="#8f4f2c" o={{ gasto: 1, lasca: 0.4 }} />)}{[0.65, 2.05].map((x) => <Caixa key={x} s={[0.1, 1.2, 0.2]} p={[x, 0.98, -0.42]} m="madeiraPintada" c="#8f4f2c" o={{ gasto: 1, lasca: 0.4 }} />)}
  <Caixa s={[1.34, 1.08, 0.02]} p={[1.35, 0.98, -0.47]} m="madeira" c="#c98a4e" />{[0.52, 0.94, 1.3].map((y, j) => <React.Fragment key={y}><Caixa s={[1.32, 0.028, 0.2]} p={[1.35, y, -0.37]} m="madeiraCrua" c="#d9a263" />{Array.from({ length: 5 }, (_, i) => <PaoFrances key={i} p={[0.86 + 0.245 * i, y + 0.055, -0.34]} r={[0.1, 0.35 * (rnd(i + j * 7) - 0.5) + (j === 1 ? PI / 2 : 0.2), 0]} s={1.15} sem={i + j * 5} />)}</React.Fragment>)}<Caixa s={[1.3, 1.06, 0.008]} p={[1.35, 0.98, -0.3]} m="vidro" c="#eaf6ff" o={{ op: 0.16 }} sh={false} />
  <group position={[1.35, 1.72 - VIT.toldo, -0.4]}><ToldoLoja w={1.7} c={["#ff8a3c", "#fff3df"]} aberto={0.9} t={t} longe /></group>
  <Cano pts={[[0.1, 2.72, -0.46], [0.1, 2.7, -0.1], [0.1, 2.6, 0.1]]} d={0.05} m="ferro" c="#4a4470" /><Cano pts={[[0.1, 2.42, -0.46], [0.1, 2.46, -0.2], [0.1, 2.66, -0.05]]} d={0.03} m="ferro" c="#4a4470" />
  <NaMao><group position={[0.1, 2.52, 0.1]} rotation={[0, 0, 0.12 + bal]}><P geo={geo("tp5-argola", () => new THREE.TorusGeometry(0.075, 0.013, 12, 40))} p={[0, 0.02, 0]} m="latao" c="#ffd23f" /><P geo={caboG()} m="inox" c="#e3e9f6" o={{ gasto: 0.7 }} traco /><group position={[0, -1.72, 0]}><P geo={conchaG()} m="inox" c="#e3e9f6" o={{ gasto: 0.6, lado: THREE.DoubleSide }} traco /></group>
    <group position={[0, -1.52, 0]}><P geo={trouxaG()} m="algodao" o={{ map: xadG("#2f7fe0"), lado: THREE.DoubleSide, uv: [2.4, 2.4] }} traco /></group><Cano pts={Array.from({ length: 14 }, (_, i): V3 => [0.1 * Math.cos(i * 0.97), -0.98 + 0.012 * Math.sin(i * 2), 0.065 * Math.sin(i * 0.97)])} d={0.022} m="corda" c="#e0483a" /><LacoPano p={[0, -0.98, 0.1]} s={0.2} c="#e2352f" /></group></NaMao>
  <Caixote p={[-0.64, 0, 0.3]} s={[0.52, 0.3, 0.42]} sem={8} semMarca /><VasoFora p={[-1.6, 0, 0.2]} s={0.85} t={t} flor="#ff8fb4" sem={5} /></>);
const caboG = () => superficie("tp5-colherona-cabo", (u, v) => { const a = u * 2 * PI, w = mix(0.13, 0.055, sm(0, 0.35, v)) + 0.03 * sm(0.86, 1, v), topo = Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - v / 0.08) ** 2)); return [Math.cos(a) * w * topo, -0.05 - 1.2 * v, Math.sin(a) * 0.035 * topo + 0.05 * Math.sin(v * PI)]; }, 28, 50);
const conchaG = () => superficie("tp5-colherona-concha", (u, v) => { const a = u * 2 * PI; return [0.34 * v * Math.cos(a), 0.49 * v * Math.sin(a), 0.16 * (v * v - 1) + 0.05]; }, 60, 20);

/** g4 · o chafariz da praça com a lona azul por cima, amarrada e segura com pedra; a água ainda empurra o pano no meio */
const lonaG = () => superficie("tp5-lona-chafariz", (u, v) => { const a = u * 2 * PI, r = v * 1.02, cai = 0.62 * (1 - v ** 2.6) + 0.34, pr = Math.sin(a * 13 + 2 * Math.sin(a * 3)); return [Math.cos(a) * r * (1 + 0.03 * v * pr), cai - 0.02 * v * pr * 2 + 0.02 * Math.sin(a * 5) * v - 0.12 * sm(0.93, 1, v), Math.sin(a) * r * (1 + 0.03 * v * pr)]; }, 160, 36);
export const ChafarizPano: React.FC<{ t: number }> = ({ t }) => { const s = Math.sin(t * 4); return (<><group scale={0.62}><Chafariz t={t} senta={[]} /></group><group scale={[1, 1 + 0.045 * s, 1]}><P geo={lonaG()} m="algodao" c="#ffffff" o={{ map: xadG("#1f6fd0"), uv: [3, 3], lado: THREE.DoubleSide, r: [0.35, 0.6] }} /></group><Cano pts={Array.from({ length: 41 }, (_, i): V3 => { const a = (i / 40) * 2 * PI; return [0.9 * Math.cos(a), 0.5 + 0.012 * Math.sin(a * 9), 0.9 * Math.sin(a)]; })} d={0.018} m="corda" c="#ffd23f" />
  <Copias geo={geo("tp5-pedra", () => { const g = new THREE.IcosahedronGeometry(0.5, 3), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(q, i); v.multiplyScalar(1 + 0.12 * Math.sin(v.x * 7) * Math.cos(v.z * 6) + 0.08 * Math.sin(v.y * 9)); q.setXYZ(i, v.x, v.y * 0.72, v.z); } g.computeVertexNormals(); return g; })} m="pedra" ms={Array.from({ length: 11 }, (_, i): any => { const a = (i / 11) * PI * 2 + 0.2 * rnd(i); return [[1.03 * Math.cos(a), 0.1, 1.03 * Math.sin(a)], [rnd(i), 6 * rnd(i * 3), 0], 0.2 + 0.09 * rnd(i * 5), ["#b8abc4", "#a598b8", "#cbbfd0"][i % 3]]; })} /></>); };

/** o quintal onde o peixe é enterrado, na garoa: cerca de ripa com prego e musgo, grama molhada, o vaso */
export const CercaMolhada: React.FC = () => { const N = 24, cor = ["#c99468", "#b9835a", "#d3a176", "#ad7a54"]; return (<>{Array.from({ length: N }, (_, i) => { const h = 1.12 + 0.1 * rnd(i); return <group key={i} position={[-4.2 + i * 0.36, 0, -2.15]} rotation={[0, 0, 0.03 * (rnd(i * 3) - 0.5)]}><Caixa s={[0.3, h, 0.034]} p={[0, h / 2, 0.01 * (rnd(i * 5) - 0.5)]} rd={0.012} m="tabua" c={cor[i % 4]} o={{ gasto: 1, mancha: 1.6, sem: i }} />{[0.4, 0.88].flatMap((y) => [-0.08, 0.08].map((x) => <P key={`${y}${x}`} geo={pregoG()} p={[x, y, 0.024]} r={[PI / 2, 0, 0]} m="ferrugem" c="#7a5a4a" sh={false} />))}</group>; })}
  {[0.4, 0.88].map((y) => <Caixa key={y} s={[9, 0.09, 0.05]} p={[0, y, -2.2]} m="madeira" c="#a8764e" />)}</>); };
const pregoG = () => geo("tp5-prego", () => new THREE.CylinderGeometry(0.009, 0.009, 0.006, 10));
export const chaoMolhado = () => mat("grama", "#5fae58", { mancha: 1.4, r: [0.4, 0.8] });
