// OS OBJETOS DO TP9, num lugar só. Tudo o que existe vem das peças prontas; o que leva «ESBOÇO» é um boneco de caixa no tamanho certo, à espera da peça (lista do que falta em `LEIA9.md`).
import React from "react";
import * as THREE from "three";
import { V3, cl, mix, rnd } from "../v4/num";
import { GEO, Seg, TM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Tenis } from "../v4/ator";
import { Moeda, Moedas, MonteMoeda } from "../pecas/comida/ar";
import { Sofa } from "../pecas/dobro/sofa";
import { Televisao } from "../pecas/casa/sala-moveis";
import { Porquinho } from "../v4/coisas";
import { HEROI } from "../elenco/gente";
import { Caderno } from "../pecas/papel/caderno";
import { BoloAniversario, BoloCasamento, NoivoAcucar } from "../pecas/comida/bolo";
import { CasacoNovo } from "../pecas/noite/noite";
import { Capacho, Porta } from "../pecas/casa/porta";
import { Bacia, FogaoVelho } from "../pecas/ferro/sucata";
import { Balao } from "../pecas/festa/festa";
import { Almofada } from "../pecas/miudos/velha";
import { Semaforo } from "../v4/coisas-l4b";
import { CarrinhoPipoca } from "../pecas/parque/roda";
import { VaralNovo } from "../pecas/cantina/teto";
import { CadeiraCozinha } from "../pecas/cozinha/mesa";
import { LUGAR, Quem } from "../pecas/cozinha/planta";
export { Almofada, Bacia, Balao, BoloAniversario, BoloCasamento, Caderno, Capacho, CarrinhoPipoca, CasacoNovo, FogaoVelho, Moeda, Moedas, MonteMoeda, NoivoAcucar, Porquinho, Semaforo, Sofa, Televisao, VaralNovo, CadeiraCozinha };
type L = { p?: V3; r?: V3; s?: number };
/** uma cadeira da cozinha em qualquer lugar (a dele é `eu`; a da avó, `avo`): `p` = chão embaixo do assento (0,3425 m), frente em +z */
export const Cadeira: React.FC<L & { q?: Quem }> = ({ p, r, s = 1, q = "eu" }) => { const a = LUGAR[q]; return <group position={p} rotation={r} scale={s}><group rotation={[0, -a.ry, 0]}><group position={[-a.x, 0, -a.z]}><CadeiraCozinha q={q} /></group></group></group>; };
/** o tênis velho dele, o cofre das risadas engolidas. `cheio` 0..1 = moedas até a boca. Origem na sola, bico para +z, 0,24 m */
export const TenisVelho: React.FC<L & { cheio?: number; furado?: boolean }> = ({ p, r, s = 1, cheio = 0, furado }) => <group position={p} rotation={r} scale={s}><group scale={0.62} position={[0, 0.07, 0]}><Tenis d={{ ...HEROI, shoe: "#d8763a", shoeD: "#8f4a22" }} lod={0} pe={1} /></group>{cheio > 0.02 ? <MonteMoeda p={[0, 0.05 + 0.055 * cheio, -0.05]} n={Math.round(8 + 20 * cheio)} R={0.045} H={0.05 * cheio} /> : null}{furado ? <TM geo={GEO.sph} c="#ffd9bf" mk="skin" p={[0.01, 0.045, 0.135]} s={[0.05, 0.045, 0.06]} /> : null}</group>;
/** moeda que sobe do medidor e cai de volta na mão ou no chão: `u` 0..1 de `a` até `b`, com arco `h` */
export const MoedaVoa: React.FC<{ a: V3; b: V3; u: number; h?: number; s?: number; k?: number }> = ({ a, b, u, h = 0.35, s = 1.6, k = 0 }) => u <= 0 || u >= 1 ? null : <Moeda p={[mix(a[0], b[0], u), mix(a[1], b[1], u) + 4 * h * u * (1 - u), mix(a[2], b[2], u)]} r={[u * 14 + k, k, u * 9]} s={s} liga={(k % 3) as 0} />;
/** chuva de moeda (10): `t` segundos desde que começou; cai de `alto` numa faixa `[w, d]` em volta de `p`, quica uma vez e deita */
export const ChuvaMoeda: React.FC<{ p?: V3; t: number; n?: number; w?: number; d?: number; alto?: number; dur?: number; s?: number }> = ({ p = [0, 0, 0], t, n = 90, w = 6, d = 3, alto = 5, dur = 3, s = 2 }) => <group position={p}>{Array.from({ length: n }, (_, i) => { const t0 = dur * rnd(i * 3 + 1), v = t - t0; if (v < 0) return null; const T = Math.sqrt((2 * alto) / 9.8), x = (rnd(i * 5 + 2) - 0.5) * w, z = (rnd(i * 7 + 3) - 0.5) * d, u = v - T, y = v < T ? alto - 4.9 * v * v : Math.max(0.012, 1.7 * u - 4.9 * u * u); return <Moeda key={i} p={[x + (u > 0 ? 0.5 * Math.min(u, 0.36) * (rnd(i) - 0.5) : 0), y, z]} r={y > 0.02 ? [v * 13 + i, i, v * 8] : [0, i, 0]} s={s} liga={(i % 3) as 0} />; })}</group>;
/** a porta da frente de casa, solta: origem no pé, no meio da folha, 2 m de altura, o lado da rua para +z */
export const PortaRua: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Porta zp={0} tipo="frente" pendurado={false} /></group>;
/** ESBOÇO: o carrinho do cobrador (plataforma de duas rodas, alça para +x atrás). Leva o que vier em `children` a 0,32 m do chão. Anda para −x… use `ry` */
export const CarrinhoCob: React.FC<L & { gira?: number; children?: React.ReactNode }> = ({ p, r, s = 1, gira = 0, children }) => <group position={p} rotation={r} scale={s}><Cx s={[2.3, 0.07, 0.95]} p={[0, 0.28, 0]} c="#b5793c" rd={0.02} />{[-0.7, 0.7].flatMap((x) => [-0.5, 0.5].map((z) => <group key={`${x}${z}`} position={[x, 0.17, z]} rotation={[0, 0, -gira]}><TM geo={GEO.cyl} c="#3b3560" r={[Math.PI / 2, 0, 0]} s={[0.34, 0.06, 0.34]} /><TM geo={GEO.cyl} c="#e2b04a" r={[Math.PI / 2, 0, 0]} s={[0.14, 0.07, 0.14]} /><Cx s={[0.3, 0.03, 0.065]} c="#e2b04a" rd={0.005} /></group>))}{[-0.32, 0.32].map((z) => <Seg key={z} a={[-1.12, 0.3, z]} b={[-1.42, 0.86, z]} r={0.024} c="#6a5a4a" />)}<Seg a={[-1.42, 0.86, -0.34]} b={[-1.42, 0.86, 0.34]} r={0.03} c="#d8453a" /><group position={[0, 0.315, 0]}>{children}</group></group>;
/** ESBOÇO: medida da alça do carrinho no lugar dele (as duas mãos de quem empurra), frente do carrinho = +x */
export const ALCA: [V3, V3] = [[-1.42, 0.86, 0.24], [-1.42, 0.86, -0.24]];
/** ESBOÇO: o cofrinho da Duda, com o topete dele desenhado */
export const CofreDuda: React.FC<{ p: V3; ry?: number; s?: number; t: number; racha?: number }> = ({ p, ry = 0, s = 1, t, racha = 0 }) => <><Porquinho p={p} ry={ry} s={s} t={t} racha={racha} />{racha ? null : <group position={p} rotation={[0, ry, 0]} scale={s}><TM geo={GEO.cone} c="#4a2a1a" p={[0.06, 0.262, 0]} r={[0, 0, -0.5]} s={[0.07, 0.1, 0.06]} /></group>}</>;
/** ESBOÇO: o violão do Breno, nas costas (`costas`) ou na mão */
export const Violao: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#c9793a" p={[0, -0.12, 0]} r={[Math.PI / 2, 0, 0]} s={[0.36, 0.1, 0.34]} /><TM geo={GEO.cyl} c="#d98a48" p={[0, 0.1, 0]} r={[Math.PI / 2, 0, 0]} s={[0.28, 0.1, 0.26]} /><TM geo={GEO.cyl} c="#3a2214" p={[0, 0.02, 0.052]} r={[Math.PI / 2, 0, 0]} s={[0.11, 0.004, 0.11]} /><Cx s={[0.05, 0.48, 0.035]} p={[0, 0.44, 0.03]} c="#5a3420" rd={0.01} /><Cx s={[0.09, 0.13, 0.03]} p={[0, 0.72, 0.025]} c="#3a2214" rd={0.01} /></group>;
/** o placar do Teo: caderno aberto, moeda desenhada e risquinho de lápis; `n` = quantos riscos (0 = só a moeda e a folha vazia). Nunca número */
const paginaT = (() => { const C = new Map<number, THREE.CanvasTexture>(); return (n: number) => { let t = C.get(n); if (t) return t; const c = document.createElement("canvas"); c.width = 680; c.height = 470; const g = c.getContext("2d")!; g.fillStyle = "#fff8e6"; g.fillRect(0, 0, 680, 470); g.strokeStyle = "#9fc4ea"; g.lineWidth = 2; for (let y = 60; y < 460; y += 34) { g.beginPath(); g.moveTo(14, y); g.lineTo(666, y); g.stroke(); } g.fillStyle = "#c9b48a"; g.fillRect(337, 0, 6, 470);
  g.strokeStyle = "#d99a1e"; g.fillStyle = "#ffd76a"; g.lineWidth = 9; g.beginPath(); g.arc(170, 200, 92, 0, 7); g.fill(); g.stroke(); g.lineWidth = 6; g.beginPath(); g.arc(170, 200, 66, 0, 7); g.stroke(); g.strokeStyle = "#3b3b52"; g.lineCap = "round"; g.lineWidth = n > 60 ? 4 : 7; const col = n > 60 ? 20 : 10; for (let i = 0; i < n; i++) { const q = Math.floor(i / 5), x = 368 + ((q % (col / 5)) * 5 + (i % 5)) * (290 / col), y = 60 + Math.floor(q / (col / 5)) * (n > 60 ? 38 : 74), h = n > 60 ? 28 : 54; g.beginPath(); if (i % 5 === 4) { g.moveTo(x - 4.6 * (290 / col), y + h * 0.8); g.lineTo(x - 0.4 * (290 / col), y + h * 0.2); } else { g.moveTo(x + 2 * Math.sin(i * 7), y); g.lineTo(x + 2 * Math.sin(i * 3), y + h); } g.stroke(); }
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; C.set(n, t); return t; }; })();
export const Placar: React.FC<L & { n: number }> = ({ p, r, s = 1, n }) => <group position={p} rotation={r} scale={s}><Cx s={[0.36, 0.25, 0.018]} p={[0, 0, -0.012]} c="#e8542e" rd={0.008} /><mesh position={[0, 0, 0.0015]}><planeGeometry args={[0.34, 0.235]} /><meshStandardMaterial map={paginaT(n)} roughness={0.95} /></mesh></group>;
/** ESBOÇO: mesa de festa com o bolo de três andares */
export const MesaBolo: React.FC<L & { semBolo?: boolean }> = ({ p, r, s = 1, semBolo }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.36, 0]} s={[0.9, 0.72, 0.9]} /><TM geo={GEO.cyl} c="#ffe2ea" p={[0, 0.725, 0]} s={[0.98, 0.02, 0.98]} />{semBolo ? null : <BoloCasamento p={[0, 0.735, 0]} />}</group>;
/** ESBOÇO: porta de igreja com arco de flores e tapete, de pé em qualquer rua */
export const ArcoIgreja: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Cx s={[4.4, 5.2, 0.4]} p={[0, 2.6, -0.4]} c="#fff1dc" rd={0.05} /><TM geo={GEO.cone} c="#c9603c" p={[0, 6.3, -0.4]} s={[3.4, 2.4, 0.6]} /><Cx s={[1.7, 2.5, 0.1]} p={[0, 1.25, -0.2]} c="#7a4326" rd={0.03} />{Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (i / 14); return <TM key={i} geo={GEO.sph} c={["#ff8fb0", "#ffffff", "#ffd35c"][i % 3]} p={[1.15 * Math.cos(a), i === 0 || i === 14 ? 1.4 : 1.7 + 1.3 * Math.sin(a), 0]} s={0.34} />; })}<Cx s={[1.5, 0.02, 5]} p={[0, 0.012, 2.4]} c="#d8453a" rd={0.005} /></group>;
/** a chegada: duas estacas de madeira e a fita. `rompe` 0..1 = quem chega já passou (a fita voa). Atravessa em x, 3,6 m, na altura do peito */
export const FitaChegada: React.FC<L & { t: number; l?: number; rompe?: number }> = ({ p, r, s = 1, t, l = 3.6, rompe = 0 }) => { const N = 46, g = React.useMemo(() => new THREE.PlaneGeometry(1, 1, N, 1), []), at = g.attributes.position as THREE.BufferAttribute; for (let j = 0; j < 2; j++) for (let i = 0; i <= N; i++) { const u = i / N, x = (u - 0.5) * l, pa = Math.sin(u * Math.PI), y = 0.86 - 0.1 * pa + (0.5 - j) * 0.11 + 0.02 * pa * Math.sin(t * 5 - u * 14), z = 0.09 * pa * Math.sin(t * 4.2 - u * 11) + rompe * 1.6 * pa; at.setXYZ(j * (N + 1) + i, x, y + rompe * 0.5 * pa, z); } at.needsUpdate = true; g.computeVertexNormals();
  return <group position={p} rotation={r} scale={s}>{[-1, 1].map((k) => <group key={k} position={[k * (l / 2 + 0.03), 0, 0]} rotation={[0, 0, -0.03 * k]}><TM geo={GEO.cyl} c="#c98a4a" p={[0, 0.62, 0]} s={[0.07, 1.24, 0.07]} /><TM geo={GEO.sph} c="#e2b04a" p={[0, 1.28, 0]} s={0.13} />{[0.3, 0.55].map((y) => <TM key={y} geo={GEO.cyl} c="#fff4dc" p={[0, y, 0]} s={[0.074, 0.1, 0.074]} />)}</group>)}<mesh geometry={g} castShadow><meshStandardMaterial color="#e8382f" side={THREE.DoubleSide} roughness={0.55} /></mesh></group>; };
/** ESBOÇO: degrau de arquibancada curta (3 fileiras), para a plateia da corrida. `y(i)` = altura do assento da fileira i */
export const Palanque: React.FC<L & { l?: number }> = ({ p, r, s = 1, l = 6 }) => <group position={p} rotation={r} scale={s}>{[0, 1, 2].map((i) => <Cx key={i} s={[l, 0.34 * (i + 1), 0.72]} p={[0, 0.17 * (i + 1), -0.72 * i]} c={["#e8a04c", "#d98f3e", "#c98034"][i]} rd={0.02} />)}</group>;
export const PALANQUE = (i: number, x: number): V3 => [x, 0.34 * (i + 1), -0.72 * i - 0.1];
export { cl };
