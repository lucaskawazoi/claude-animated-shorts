// O QUINTAL da mangueira (cenas 1, 5 e 19). Coordenada do mundo; pé da árvore em MANG. A casa da cidade fica ao fundo, a sudoeste: porta dos fundos e janela da cozinha são as dela.
import { arte2 } from "../pecas/arte";
import React from "react";
import * as THREE from "three";
import { PI, V3, add3, rnd } from "../v4/num";
import { GEO, Seg, TM, desenho, toonM } from "../v4/malha";
import { G } from "../paint";
import { Cx } from "../v4/mundo";
import { Gato } from "./bichos7";
import { Borboleta } from "../v4/lugar-parque";
import { ENCAIXE } from "../cidade/mapa";
import { Dentro } from "../pecas/rua/dentro";
import { cozinhaAvo, luzAvo } from "../pecas/rua/cozinha-avo";
import { MANG } from "./lugares7";
import { Mangueira7, Manga } from "./coisas7";
import { Copias, P, geo, superficie } from "../pecas/formas";
import { RoupaFora, VaralFora } from "../pecas/fora/varal";
import { CarrinhoDeMao } from "../pecas/dobro/carrinho";
import { LU, MA, PEB, TU, Tufo } from "../pecas/fora/flores";
import { RegadorNovo } from "../pecas/oficio/balde";
import { Caixote } from "../pecas/feira/banca";
import { rochaG } from "../pecas/cantina/pedra";
import { Borboleta as BorboletaNova } from "../pecas/bichos/corre";
const A = ENCAIXE.rua.p;
/** degrau da porta dos fundos (senta-se em y 0,2, de frente para o norte) · vão da janela da cozinha (parede leste: quem está dentro olha para +x) */
export const DEGRAU7: V3 = [A[0] - 0.9, 0.2, A[2] - 7.9], JANELA7: V3 = [A[0] + 3.0, 0, A[2] - 5.5];
export const q = (x: number, y: number, z: number): V3 => add3(MANG, [x, y, z]);
const panoT = (i: number) => desenho(`varal7-${i}`, 1, 1, 300, (g: G) => { const C = [["#ffffff", "#ff8fb0"], ["#8fd0ff", "#ffffff"], ["#ffd9a8", "#e8812c"], ["#c9f0d8", "#17a38f"]][i % 4]; g.fillStyle = C[0]; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = C[1]; for (let k = 0; k < 8; k++) i % 2 ? g.fillRect(-0.5, -0.5 + k * 0.13, 1, 0.045) : g.fillRect(-0.5 + k * 0.13, -0.5, 0.045, 1); });
/** o varal: lençol listrado, meias sem par, o moletom de ontem ao lado do cardigã igual em grande */
const Varal7Hoje: React.FC<{ a: V3; b: V3; t: number }> = ({ a, b, t }) => { const at = (u: number, y = 0): V3 => [a[0] + (b[0] - a[0]) * u, a[1] - 0.35 * Math.sin(u * PI) + y, a[2] + (b[2] - a[2]) * u], ry = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  return (<>{[a, b].map((p, i) => <group key={i} position={[p[0], 0, p[2]]}><Seg a={[0, 0, 0]} b={[0, p[1] + 0.1, 0]} r={0.05} c="#8a5a3a" /><Seg a={[-0.3, p[1] - 0.05, 0]} b={[0.3, p[1] + 0.05, 0]} r={0.035} c="#a87048" /></group>)}{Array.from({ length: 10 }, (_, i) => <Seg key={i} a={at(i / 10)} b={at((i + 1) / 10)} r={0.01} c="#fff6df" noOl />)}
    {([[0.14, 0.9, 1.1, 0], [0.36, 0.42, 0.5, 2], [0.52, 0.56, 0.66, 3], [0.74, 0.85, 1.05, 1]] as const).map(([u, w, h, k], i) => { const p = at(u); return <group key={i} position={p} rotation={[0.16 * Math.sin(t * 1.7 + i * 1.3), ry, 0]}><Cx s={[w, h, 0.03]} p={[0, -h / 2, 0]} c="#ffffff" rd={0.02} />{[-1, 1].map((s) => <mesh key={s} position={[0, -h / 2, s * 0.017]} rotation={[0, s < 0 ? PI : 0, 0]} material={toonM("#ffffff", "soft", panoT(k))}><planeGeometry args={[w * 0.97, h * 0.97]} /></mesh>)}{[-0.4, 0.4].map((x) => <Cx key={x} s={[0.035, 0.1, 0.05]} p={[x * w, 0.01, 0]} c="#e0a24e" rd={0.01} ol={0.5} />)}</group>; })}
    {[0.25, 0.9, 0.95].map((u, i) => <group key={u} position={at(u)} rotation={[0.3 * Math.sin(t * 2.3 + i), ry, 0]}><TM geo={GEO.capo} c={["#ff8a3c", "#8d6bff", "#4fd0ff"][i]} p={[0, -0.16, 0]} s={[0.09, 0.16, 0.06]} ol={0.7} /><TM geo={GEO.sphL} c={["#ff8a3c", "#8d6bff", "#4fd0ff"][i]} p={[0.05, -0.3, 0]} s={[0.17, 0.09, 0.07]} ol={0.7} /></group>)}</>); };
const FlorHoje: React.FC<{ p: V3; i: number; t: number; amassa?: number }> = ({ p, i, t, amassa = 0 }) => { const h = (0.34 + 0.16 * rnd(i * 3)) * (1 - 0.8 * amassa), v = 0.05 * Math.sin(t * 1.9 + i); return (<group position={p} rotation={[1.0 * amassa, i, v]}><Seg a={[0, 0, 0]} b={[0, h, 0]} r={0.014} c="#4aa04a" ol={0.5} /><TM geo={GEO.sphL} c="#5cbf5a" p={[0.06, h * 0.4, 0]} r={[0, 0, 0.6]} s={[0.13, 0.04, 0.06]} ol={0.5} /><group position={[0, h, 0]} rotation={[0.5, 0, 0]}>{[0, 1, 2, 3, 4].map((k) => <TM key={k} geo={GEO.sphL} c={["#ff7fae", "#ffffff", "#ff6f5e", "#b48cff"][i % 4]} p={[0.055 * Math.cos(k * 1.257), 0.055 * Math.sin(k * 1.257), 0]} s={[0.075, 0.075, 0.03]} ol={0.45} />)}<TM geo={GEO.sphL} c="#ff9f2e" p={[0, 0, 0.015]} s={0.05} noOl /></group></group>); };
/** o canteiro da avó: `pisado` 0..1 = o colchão passou por cima do meio dele */
export const CANTEIRO: V3 = q(-3.4, 0, 4.2);
const Canteiro7Hoje: React.FC<{ t: number; pisado?: (i: number) => number }> = ({ t, pisado = () => 0 }) => (<group position={CANTEIRO}><TM geo={GEO.sph} c="#7a4a32" s={[3.9, 0.16, 1.0]} rs />{Array.from({ length: 13 }, (_, i) => <TM key={`p${i}`} geo={GEO.sphL} c={i % 2 ? "#e9e2f6" : "#cfc5e6"} p={[1.95 * Math.cos((i / 13) * 2 * PI), 0.05, 0.52 * Math.sin((i / 13) * 2 * PI)]} s={[0.2, 0.14, 0.17]} ol={0.6} />)}{Array.from({ length: 16 }, (_, i) => <FlorHoje key={i} i={i} t={t} amassa={pisado(i)} p={[-1.6 + 0.213 * i, 0.06, 0.26 * Math.sin(i * 2.1)]} />)}</group>);

// ---------------- arte 2: as peças de verdade no lugar das de hoje ----------------
/** o moletom verde do menino ao lado do mesmo, laranja, em grande · meias sem par · os dois lençóis */
const ROUPA7: RoupaFora[] = [{ z: 0.95, k: "lencol", c: "#fdfbff" }, { z: 1.95, k: "meia", c: "#ff8a3c", s: 1.15 }, { z: 2.55, k: "pijama", c: "#1fb8a2", s: 0.74 }, { z: 3.4, k: "pijama", c: "#ff6f0a", s: 1.2 }, { z: 4.25, k: "meia", c: "#8d6bff", s: 1.15 }, { z: 5.2, k: "lencol", c: "#8fd0ff" }, { z: 6.2, k: "toalha", c: "#ff8fb4" }, { z: 6.85, k: "meia", c: "#4fd0ff", s: 1.15 }];
/** poste de varal, no lugar do desenho: `h` = altura, `d` = grossura */
export const Poste7: React.FC<{ p: V3; ry?: number; h?: number; d?: number }> = ({ p, ry = 0, h = 2.32, d = 0.05 }) => <group position={p} rotation={[0, ry, 0]}><P geo={geo(`varal7-poste${h}`, () => new THREE.CylinderGeometry(d * 0.9, d * 1.1, h, 20))} p={[0, h / 2, 0]} m="madeiraCrua" c="#a86f42" /></group>;
const Varal7: React.FC<{ a: V3; b: V3; t: number }> = (x) => { if (!arte2()) return <Varal7Hoje {...x} />; const { a, b, t } = x, ry = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  return (<>{[a, b].map((p, i) => <group key={i} position={[p[0], 0, p[2]]} rotation={[0, ry, 0]}><Poste7 p={[0, 0, 0]} /><P geo={geo("varal7-trave", () => new THREE.BoxGeometry(0.07, 0.06, 0.62))} p={[i ? -0.05 : 0.05, 2.14, 0]} m="madeiraCrua" c="#b9804e" /></group>)}<VaralFora a={a} b={b} pecas={ROUPA7} t={t} /></>); };
const LEIRA = () => superficie("canteiro7-terra", (u, v) => { const a = u * 2 * PI, k = v * (1 + 0.04 * Math.sin(a * 5) + 0.03 * Math.sin(a * 11 + 1)), x = 1.93 * k * Math.sin(a), z = 0.5 * k * Math.cos(a); return [x, Math.max(0.001, 0.085 * (1 - v ** 4) + 0.012 * Math.sin(x * 23 + z * 9) * (1 - v) + 0.008 * Math.sin(x * 61 + z * 47) * (1 - v * v)), z]; }, 120, 26);
const PEDRAS7 = [3, 7, 11].map((sem, k) => ({ sem, ms: Array.from({ length: 22 }, (_, i) => i).filter((i) => i % 3 === k).map((i) => { const a = (i / 22) * 2 * PI, e = 0.24 + 0.09 * rnd(i * 5); return [[1.99 * Math.cos(a), -0.015, 0.56 * Math.sin(a)], [0, i * 1.7, 0], [e * 1.15, e * 0.8, e], ["#e9e2f6", "#cfc5e6", "#dcd3ee"][i % 3]] as [V3, V3, V3, string]; }) }));
/** arte 2: oito moitas; cada uma guarda o amasso das duas flores que ocupam o lugar dela hoje. Deitam para onde o colchão vai (+x) */
export const Canteiro7: React.FC<{ t: number; pisado?: (i: number) => number }> = (x) => { if (!arte2()) return <Canteiro7Hoje {...x} />; const { t, pisado = () => 0 } = x;
  return (<group position={CANTEIRO}><P geo={LEIRA()} m="terra" c="#a8774c" o={{ m: 0.5, lado: THREE.DoubleSide }} />{PEDRAS7.map(({ sem, ms }) => <Copias key={sem} geo={rochaG(sem, 22)} m="pedra" ms={ms} o={{ m: 0.4, gasto: 0.8, sob: "#f4effc", lado: THREE.DoubleSide }} />)}
    {Array.from({ length: 8 }, (_, j) => { const k = Math.max(pisado(2 * j), pisado(2 * j + 1)); return <group key={j} position={[-1.5 + 0.428 * j, 0.06 - 0.03 * k, 0.17 * Math.sin(j * 2.3)]} rotation={[0, 0, -1.2 * k]} scale={[1, 1 - 0.35 * k, 1]}><group rotation={[0, j * 1.9, 0]} scale={1.12 + 0.18 * rnd(j * 3)}><Tufo L={[MA, TU, LU][j % 3]} C={PEB} t={t} /></group></group>; })}</group>); };
/** arte 2: um pé de capim no lugar de cada três riscos de hoje (mesmos pontos), numa chamada só */
const CAPIM7 = Array.from({ length: 34 }, (_, i) => ({ e: "capim" as const, x: -7 + 14 * rnd(i * 3 + 1), z: -4 + 11 * rnd(i * 7 + 2), h: 0.2 + 0.1 * rnd(i * 5), g: i, v: i % 3, l: 0.32 })).filter(({ x, z }) => Math.hypot(x - 2.1, z - 0.75) >= 1.7);
const MANGAS7: V3[] = [[-0.26, 0.3, -0.13], [0, 0.29, -0.14], [0.26, 0.3, -0.12], [-0.25, 0.3, 0.13], [0.02, 0.3, 0.14], [0.26, 0.29, 0.13], [-0.13, 0.42, 0.02], [0.27, 0.43, -0.02], [-0.3, 0.42, 0.1]];
const Voa7: React.FC<{ p: V3; ry: number; t: number; c: string }> = ({ p, ry, t, c }) => arte2() ? <BorboletaNova p={p} ry={ry} s={0.12} t={t} c={c} d="#fff1c9" /> : <Borboleta p={p} s={0.13} ry={ry} t={t} c={c} />;
/** o quintal inteiro. `semMeio` tira o que atrapalha a corrida do colchão · `gato` = susto 0..1 */
/** a cozinha da avó por dentro, para quem espia da janela (a da cidade some quando a cena tira a gente da casa) */
const LUZ_COZ7 = luzAvo();
export const Atras7: React.FC = () => arte2() ? <group position={A}><Dentro nome="cozinha-avo" f={cozinhaAvo} k={LUZ_COZ7} /></group> : null;
export const Quintal7: React.FC<{ t: number; quebra?: number; treme?: number; semGalho?: boolean; gato?: number; pisado?: (i: number) => number; semMangueira?: boolean; inteira?: boolean }> = ({ t, quebra = 0, treme = 0, semGalho, gato = 0, pisado, semMangueira, inteira }) => (<>
  {semMangueira ? null : <><Mangueira7 p={MANG} t={t} quebra={arte2() && semGalho && !inteira ? 1 : quebra} treme={treme} semGalho={semGalho && (!arte2() || !!inteira)} />{/* na arte 2 o galho fica pendurado pela lasca, como na cena 5 */}{semGalho && !inteira && !arte2() ? <group position={q(3.9, 0.12, -1.35)} rotation={[0, 0.5, 0.05]}><Seg a={[-1.1, 0.02, 0]} b={[0.7, 0.05, 0.1]} r={0.1} r2={0.05} c="#8a5a3a" /><TM geo={GEO.cone} c="#f4d6a4" p={[-1.18, 0.02, 0]} r={[0, 0, 1.6]} s={[0.17, 0.2, 0.17]} ol={0.7} />{[[0.6, 0.12, 0.1, 0.62], [0.95, 0.2, -0.15, 0.5], [0.5, 0.16, -0.3, 0.44]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={["#4da84d", "#6fbf5a", "#3f9a45"][i]} p={[x, y, z]} s={[k, k * 0.62, k * 0.9]} />)}</group> : null}{arte2() ? null : [0.55, 1.05, 1.9].map((y, i) => <Cx key={y} s={[0.46, 0.09, 0.09]} p={q(0.02 - 0.08 * i, y, 0.42)} r={[0, 0, 0.12 - 0.12 * i]} c="#e0a24e" rd={0.02} ol={0.7} />)}</>}
  <Canteiro7 t={t} pisado={pisado} /><Varal7 a={q(-6.2, 2.15, 6.6)} b={q(1.2, 2.15, 8.0)} t={t} />
  {/* caixote de mangas com o gato em cima, regador, carrinho de mão com almofada */}
  {arte2() ? <Caixote p={q(-1.7, 0, 1.5)} ry={0.4} s={[0.8, 0.44, 0.56]} semMarca>{MANGAS7.map(([x, y, z], i) => <Manga key={i} p={[x, y, z]} r={[1.3 + 0.4 * rnd(i), i * 1.9, 0.5 * rnd(i * 3)]} s={0.95} />)}</Caixote> : <group position={q(-1.7, 0, 1.5)} rotation={[0, 0.4, 0]}><Cx s={[0.8, 0.5, 0.56]} p={[0, 0.25, 0]} c="#d79a55" rd={0.03} mk="body" />{[0.12, 0.38].map((y) => <Cx key={y} s={[0.83, 0.1, 0.59]} p={[0, y, 0]} c="#b9753a" rd={0.02} ol={0.6} />)}{[[-0.24, 0], [0.02, 0.12], [0.25, -0.05], [0.05, -0.16]].map(([x, z], i) => <TM key={i} geo={GEO.sphL} c={i % 2 ? "#ffb52e" : "#ff9a3c"} p={[x, 0.54, z]} r={[0.4, i, 0.9]} s={[0.17, 0.24, 0.16]} ol={0.7} />)}</group>}<Gato p={q(-1.62, arte2() ? 0.41 : 0.62, 1.5)} ry={0.8} s={0.62} t={t} sus={gato} />
  {arte2() ? <RegadorNovo p={q(4.6, 0, 3.6)} r={[0, -0.6, 0]} s={1.1} /> : <group position={q(4.6, 0, 3.6)} rotation={[0, -0.6, 0]}><TM geo={GEO.cyl} c="#4fb4c8" p={[0, 0.2, 0]} s={[0.34, 0.38, 0.34]} /><Seg a={[0.14, 0.14, 0]} b={[0.5, 0.44, 0]} r={0.035} c="#4fb4c8" /><TM geo={GEO.cone} c="#3a93a8" p={[0.54, 0.47, 0]} r={[0, 0, -2.2]} s={[0.16, 0.1, 0.16]} /><TM geo={GEO.torF} c="#3a93a8" p={[-0.08, 0.4, 0]} s={[0.3, 0.3, 0.6]} ol={0.7} /></group>}
  {arte2() ? <CarrinhoDeMao p={q(-4.8, 0, 1.0)} r={[0, 2.3, 0]} /> : <group position={q(-4.8, 0, 1.0)} rotation={[0, 2.3, 0]}><Cx s={[0.9, 0.32, 0.6]} p={[0, 0.5, 0]} r={[0, 0, 0.1]} c="#e8623c" rd={0.08} mk="body" /><TM geo={GEO.tor} c="#3a2f63" p={[0.52, 0.2, 0]} s={[0.4, 0.4, 0.8]} />{[-0.22, 0.22].map((z) => <React.Fragment key={z}><Seg a={[0.5, 0.24, z * 0.5]} b={[-1.0, 0.66, z]} r={0.03} c="#b9753a" /><Seg a={[-0.32, 0.4, z]} b={[-0.36, 0, z]} r={0.03} c="#b9753a" /></React.Fragment>)}{[0, 1, 2, 3, 4].map((i) => <TM key={i} geo={GEO.sph} c={["#6fbf5a", "#8fd35e", "#4da84d"][i % 3]} p={[-0.25 + 0.14 * i, 0.7, 0.1 * Math.sin(i * 2)]} s={[0.36, 0.22, 0.34]} ol={0.6} />)}</group>}
  {arte2() ? <group position={MANG}><Tufo L={[]} C={CAPIM7} t={t} /></group> : Array.from({ length: 34 }, (_, i) => { const x = -7 + 14 * rnd(i * 3 + 1), z = -4 + 11 * rnd(i * 7 + 2); return Math.hypot(x - 2.1, z - 0.75) < 1.7 ? null : <group key={i} position={q(x, 0, z)} rotation={[0, i, 0]}>{[-1, 0, 1].map((k) => <Seg key={k} a={[0.05 * k, 0, 0]} b={[0.13 * k + 0.03 * Math.sin(t * 2.2 + i), 0.2 + 0.08 * rnd(i + k), 0]} r={0.02} r2={0.003} c={i % 3 ? "#58b04e" : "#86cf5c"} ol={0.4} />)}</group>; })}
  {[0, 1, 2].map((i) => <Voa7 key={i} p={q(-2.5 + 2.6 * i + 0.8 * Math.sin(t * 0.9 + i * 2), 0.9 + 0.3 * Math.sin(t * 1.6 + i), 3.4 + 0.6 * Math.cos(t * 0.7 + i))} ry={t + i} t={t} c={["#ff8fc0", "#8fd0ff", "#ffffff"][i]} />)}
</>);
