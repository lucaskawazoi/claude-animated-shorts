// A festa da corrida (cena 10) na arte 2: a mesa da feira com a toalha que salta na batida e a padaria por dentro, com o forno aceso.
import React from "react";
import * as THREE from "three";
import { Caixa, Cano, Copias, P, Torno, geo, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { ToldoLoja } from "../pecas/parque/vitrine";
import { Lampadas } from "../pecas/parque/moldura";
import { Alface as Folhas, Laranja, Melancia, Tomate } from "../pecas/feira/fruta";
import { CestoPao, FornoLenha, PaoFrances } from "../pecas/lojas/padaria";
import { desenho } from "../v4/malha";
import { G } from "../paint";
import { PI, V3, add3, rnd } from "../v4/num";

const CORES = [["#e8453b", "#fff3dc"], ["#3f86e0", "#fff3dc"], ["#3f9a55", "#fff3dc"], ["#ffb52e", "#fff3dc"]] as const;
/** xadrez tecido: o cruzamento é mais escuro, e cada fio aparece */
const xadrez = (i: number) => desenho(`tp5-toalha-${i % 4}`, 1, 1, 512, (g: G) => { const [a, b] = CORES[i % 4], n = 6; g.fillStyle = b; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = a; g.globalAlpha = 0.62; for (let k = 0; k < n; k++) { g.fillRect(-0.5 + k / n, -0.5, 0.5 / n, 1); g.fillRect(-0.5, -0.5 + k / n, 1, 0.5 / n); } g.globalAlpha = 0.1; g.fillStyle = "#2a1c3a"; for (let k = 0; k < 170; k += 2) { g.fillRect(-0.5 + k / 170, -0.5, 1 / 340, 1); g.fillRect(-0.5, -0.5 + k / 170, 1, 1 / 340); } g.globalAlpha = 1; }, 1024);
/** a barra que cai da mesa, com pregas que abrem para baixo; `lado` curto ou comprido */
const barraG = (w: number, k: string) => superficie(`tp5-barra-${k}`, (u, v) => { const x = (u - 0.5) * w, pr = Math.sin(u * PI * 2 * (w * 4.2)) + 0.4 * Math.sin(u * PI * 2 * (w * 9.1) + 1); return [x * (1 + 0.02 * v), 0.012 * Math.sin(PI * Math.min(1, v * 6)) - 0.62 * v - 0.03 * v * Math.sin(u * 9), 0.012 + 0.05 * v ** 0.8 + 0.032 * v * pr]; }, 160, 18);

/** a mesa da feira: `bate` = tempo desde que o seu pé bateu nela (salta a toalha, voam as frutas) */
export const Mesona5: React.FC<{ i: number; x: number; t: number; bate: number }> = ({ i, x, t, bate: v }) => {
  const sobe = (k: number) => { const u = v - 0.03 * k; return u < 0 || u > 0.55 ? 0 : Math.sin((u / 0.55) * PI) * (0.55 + 0.25 * rnd(k + i)); }, lomba = v > -0.18 && v < 0.24 ? Math.cos(((v - 0.03) / 0.42) * PI) : 0;
  const pano = (uv: [number, number]) => ({ map: xadrez(i), uv, lado: THREE.DoubleSide, gasto: 0.5 }) as any, cor = CORES[i % 4];
  return (<group position={[x, 0, 0]}>
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Caixa key={`${a}${b}`} s={[0.07, 0.7, 0.07]} p={[a * 0.76, 0.35, b * 0.4]} r={[b * 0.03, 0, -a * 0.03]} m="madeira" c="#b9793f" o={{ gasto: 0.9 }} />))}
    <group position={[0, 0.72 + 0.1 * lomba, 0]}><Caixa s={[1.7, 0.03, 1.0]} rd={0.014} m="algodao" o={pano([1.8, 1.1])} />
      {[-1, 1].map((s) => <group key={s} rotation={[0, s > 0 ? 0 : PI, 0]}><group position={[0, 0.012, 0.495]} rotation={[-0.16 * lomba, 0, 0]}><P geo={barraG(1.7, "c")} m="algodao" o={pano([1.8, 0.7])} /></group></group>)}{[-1, 1].map((s) => <group key={`l${s}`} rotation={[0, s * PI / 2, 0]}><group position={[0, 0.012, 0.845]} rotation={[-0.12 * lomba, 0, 0]}><P geo={barraG(1.0, "l")} m="algodao" o={pano([1.1, 0.7])} /></group></group>)}</group>
    {Array.from({ length: 7 }, (_, k) => { const q: V3 = [-0.66 + 0.22 * k, 0.86 + sobe(k), 0.18 * Math.sin(k * 2.2)], g: V3 = [2.4 * sobe(k), k, 2 * sobe(k)]; return i % 3 === 0 ? <Melancia key={k} p={add3(q, [0, -0.12, 0])} r={g} s={0.62} sem={k + i} /> : i % 3 === 1 ? <Folhas key={k} p={add3(q, [0, -0.12, 0])} r={g} s={0.85} sem={k + i} /> : k % 2 ? <Laranja key={k} p={add3(q, [0, -0.1, 0])} r={g} s={1} sem={k + i} /> : <Tomate key={k} p={add3(q, [0, -0.1, 0])} r={g} s={1.05} sem={k + i} />; })}
    {[-0.84, 0.84].map((q) => <Cano key={q} pts={[[q, 0, 0.48], [q, 1.2, 0.485], [q * 0.99, 2.34, 0.48]]} d={0.05} m="madeiraPintada" c="#f4e6c8" />)}<Cano pts={[[-0.84, 1.98, 0.48], [0, 1.86, 0.49], [0.84, 1.98, 0.48]]} d={0.008} m="borracha" c="#3a3148" /><Lampadas pts={[[-0.6, 1.88, 0], [-0.2, 1.835, 0], [0.2, 1.835, 0], [0.6, 1.88, 0]]} z={0.49} d={0.06} t={t} seed={i * 7 + 3} />
    <group position={[0, 2.5, -0.5]}><ToldoLoja w={1.86} c={[cor[0], cor[1]]} aberto={0.95} t={t} longe /></group></group>); };

const ladrilho = () => geo("tp5-ladrilho", () => new THREE.BoxGeometry(0.534, 0.03, 0.534, 1, 1, 1));
const estante = (s: number, z0: number, n: number) => <group position={[s * 1.86, 0, z0]} rotation={[0, -s * PI / 2, 0]}>
  {[0.5, 1.02, 1.54, 2.06].map((y, r) => <group key={y}><Caixa s={[n * 0.5 + 0.2, 0.045, 0.46]} p={[0, y, 0]} m="tabua" c="#b06f38" o={{ gasto: 1, sem: r + n }} />{Array.from({ length: Math.ceil(n / 2) + 1 }, (_, i) => <P key={i} geo={geo("tp5-mao-francesa", () => { const h = new THREE.Shape(); h.moveTo(0, 0); h.lineTo(0.34, 0); h.quadraticCurveTo(0.08, -0.05, 0.03, -0.26); h.lineTo(0, -0.26); return new THREE.ExtrudeGeometry(h, { depth: 0.03, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 }); })} p={[-n * 0.25 + i * 1.0, y - 0.024, -0.23]} r={[0, -PI / 2, 0]} m="ferro" c="#4a4058" />)}
    {r % 2 ? Array.from({ length: Math.floor(n / 1.4) }, (_, i) => <CestoPao key={i} p={[-n * 0.25 + 0.36 + i * 0.68, y + 0.022, 0]} ry={0.3 * (rnd(i + r * 3) - 0.5)} sem={i + r * 5} />) : Array.from({ length: n }, (_, i) => <PaoFrances key={i} p={[-n * 0.25 + 0.25 + i * 0.5, y + 0.1, 0.03 * (i % 2)]} r={[0.08, PI / 2 + 0.5 * (rnd(i + r * 11) - 0.5), 0]} s={2.1} sem={i + r * 7} />)}</group>)}</group>;
/** a padaria do forno aceso: ladrilho, forno de tijolo à esquerda, estante dos dois lados, a porta dos fundos aberta para a noite */
export const Padoca5: React.FC<{ t: number }> = ({ t }) => (<>
  <Caixa s={[5, 0.1, 9]} p={[0, -0.062, -1]} m="concreto" c="#8a5f48" sh={false} /><Copias geo={ladrilho()} m="ceramica" o={{ gasto: 0.9, mancha: 0.4 }} ms={Array.from({ length: 8 * 13 }, (_, k): any => { const i = k % 8, j = Math.floor(k / 8); return [[-1.9 + 0.545 * i, -0.014 + 0.003 * rnd(k), -4.4 + 0.545 * j], [0.008 * (rnd(k * 3) - 0.5), Math.floor(rnd(k) * 4) * PI / 2, 0.008 * (rnd(k * 7) - 0.5)], 1, (i + j) % 2 ? "#fff0d2" : ["#d9683f", "#cf5c38", "#e07a4c"][k % 3]]; })} sh={false} />
  {[-1, 1].map((s) => <group key={s}><Caixa s={[0.14, 3, 8]} p={[s * 2.2, 1.5, -1]} m="parede" c="#ffcf8a" o={{ gasto: 0.8, uv: [2, 2] }} /><Caixa s={[0.06, 0.2, 8]} p={[s * 2.11, 0.1, -1]} m="madeira" c="#8f4f2c" o={{ gasto: 1 }} /></group>)}
  <Caixa s={[4.6, 0.1, 9]} p={[0, 3.06, -1]} m="gesso" c="#ffdfae" sh={false} />{[-3.4, -1.9, -0.4, 1.1].map((z, i) => <Caixa key={z} s={[4.4, 0.2, 0.16]} p={[0, 2.92, z]} m="madeiraCrua" c="#a8642c" o={{ gasto: 1, sem: i }} />)}
  {estante(1, -1.3, 11)}{estante(-1, -3.1, 4)}<FornoLenha p={[-1.98, 0, 0.35]} ry={PI / 2} abre={1} fogo={1} t={t} />
  {[[-1.45, 1.5, 1.5, 3], [1.45, 1.5, 1.5, 3], [0, 2.6, 1.4, 0.8]].map(([x, y, w, h], i) => <Caixa key={i} s={[w, h, 0.18]} p={[x, y, -4.2]} m="parede" c="#ff9f6a" o={{ gasto: 0.8, uv: [2, 2] }} />)}{[-0.72, 0.72].map((x) => <Caixa key={x} s={[0.12, 2.18, 0.24]} p={[x, 1.09, -4.18]} m="madeiraPintada" c="#fff6e6" o={{ lasca: 0.6, gasto: 1, sob: "#c08a54" }} />)}<Caixa s={[1.6, 0.14, 0.26]} p={[0, 2.22, -4.18]} m="madeiraPintada" c="#fff6e6" o={{ lasca: 0.6, gasto: 1, sob: "#c08a54" }} />
  <mesh position={[0, 1.4, -9]}><planeGeometry args={[9, 5]} /><meshBasicMaterial color="#2c3790" toneMapped={false} /></mesh><Lampadas pts={Array.from({ length: 9 }, (_, i): [number, number, number] => [-1.8 + 0.45 * i, 1.75 + 0.22 * Math.cos((i - 4) * 0.5), 0])} z={-6.4} d={0.09} t={t} seed={41} />
  <group position={[0, 2.98, -1.6]} rotation={[0, 0, 0.1 * Math.sin(t * 5)]}><Cano pts={[[0, 0, 0], [0.004, -0.2, 0], [0, -0.36, 0]]} d={0.014} m="borracha" c="#5a3a22" /><Torno pts={[[0.03, -0.34], [0.05, -0.37], [0.1, -0.42], [0.22, -0.5], [0.255, -0.53], [0.25, -0.535], [0.21, -0.505], [0.09, -0.43], [0.02, -0.39]]} m="esmalte" c="#e8453b" o={{ lado: THREE.DoubleSide, lasca: 0.5 }} /><mesh position={[0, -0.51, 0]} material={mat("vidroFosco", "#fff2c0", { em: "#ffcf6a", ei: 2.2 } as any)}><sphereGeometry args={[0.075, 20, 16]} /></mesh></group></>);
