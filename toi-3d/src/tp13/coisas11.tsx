// Coisas das cenas 11 a 14: o saco de biscoitos da Duda (maior que ela), o saco de ração do Gil, o sentar em cima do pelo, o ponto no corpo do Quase.
import React from "react";
import * as THREE from "three";
import { Biscoito } from "../pecas/miudos/miudos";
import { P, superficie } from "../pecas/formas";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { desenho } from "../v4/malha";
import type { PoseP } from "../v4/cena-util";
import { Cinturao } from "./cena07";

/** o cinturão do campeão na cintura do herói, em pé em `p` e virado para `ry` (o mesmo da cena 15) */
export const Cinto: React.FC<{ p: V3; ry: number; k?: number; r?: V3 }> = ({ p, ry, k = 1, r }) => <group position={p} rotation={r ?? [0, ry, 0]} scale={k}><Cinturao c={[0, 0.38, 0]} r={0.21} voltas={2} placa={0.85} /></group>;

/** ponto do mundo num bicho em `p`, virado para `ry`, de tamanho `s`; `o` em unidades dele (a cabeça tem raio 0,5) */
export const nele = (p: V3, ry: number, s: number, o: V3): V3 => { const c = Math.cos(ry), n = Math.sin(ry); return [p[0] + (o[0] * c + o[2] * n) * s, p[1] + o[1] * s, p[2] + (-o[0] * n + o[2] * c) * s]; };
/** sentado no pelo, perna para a frente. O quadril pousa em `y`: raiz em `y − ASSENTO * k` */
export const ASSENTO = 0.48, NO_PELO: PoseP = { f0: [0.05, 0.5, 0.62], f1: [0.05, 0.5, 0.62], p0: -0.3, p1: -0.3, cp: 0.04 };

const estopa = () => desenho("tp13-estopa", 1, 1, 512, (g) => { g.fillStyle = "#c99a5e"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 90; i++) for (const v of [0, 1]) { const x = -0.5 + (i + 0.5) / 90; g.strokeStyle = `rgba(${v ? "92,56,24" : "255,226,172"},${0.16 + 0.22 * rnd(i * 3 + v)})`; g.lineWidth = 0.0042; g.beginPath(); if (v) { g.moveTo(x, -0.5); g.lineTo(x + 0.004 * (rnd(i) - 0.5), 0.5); } else { g.moveTo(-0.5, x); g.lineTo(0.5, x + 0.004 * (rnd(i) - 0.5)); } g.stroke(); }
  // um osso pintado à mão, meio torto, e um remendo
  g.save(); g.translate(-0.24, 0.06); g.rotate(-0.25); g.fillStyle = "rgba(150,52,34,0.85)"; g.fillRect(-0.075, -0.022, 0.15, 0.044); for (const a of [-1, 1]) for (const b of [-1, 1]) { g.beginPath(); g.arc(a * 0.082, b * 0.026, 0.033, 0, 7); g.fill(); } g.restore();
  g.save(); g.translate(0.2, 0.2); g.rotate(0.12); g.fillStyle = "#5f86c9"; g.fillRect(-0.07, -0.06, 0.14, 0.12); g.strokeStyle = "#fff2d2"; g.lineWidth = 0.006; g.setLineDash([0.018, 0.012]); g.strokeRect(-0.06, -0.05, 0.12, 0.1); g.restore(); });
/** a casca do saco: 1 de altura cheio; `aberto` = a boca larga dobrada para fora; `cheio` barriga */
const sacoG = (aberto: boolean, cheio: number) => superficie(`saco13-${aberto}-${cheio}`, (u, v) => { const a = -u * PI * 2, pr = 1 + 0.035 * Math.sin(a * 3 + v * 5) * sm(0.05, 0.4, v) + 0.02 * Math.sin(a * 7 + v * 11), bar = cheio * (0.30 + 0.06 * Math.sin(v * 5.5 + 0.4)); let r = v < 0.09 ? bar * Math.sqrt(1 - (1 - v / 0.09) ** 2 * 0.98) : bar, y = v;
  if (aberto) { if (v > 0.84) { const w = (v - 0.84) / 0.16; r = bar * mix(1.0, 1.16, Math.sin(w * PI * 0.9)); y = 0.84 + 0.05 * Math.sin(w * PI) - 0.1 * sm(0.5, 1, w); } } else { const g = sm(0.70, 0.86, v); r = mix(r, 0.055, g); if (v > 0.86) r = mix(0.055, 0.17 + 0.035 * Math.sin(a * 6), sm(0.86, 1, v)); r *= 1 + 0.12 * g * Math.sin(a * 9) * (1 - sm(0.9, 1, v)); }
  const cai = 0.05 * Math.sin(v * 3 + 1); return [Math.sin(a) * r * pr + cai * 0.3, y, Math.cos(a) * r * pr]; }, 56, 44, 0.004);
const CORDA = new THREE.TorusGeometry(0.066, 0.014, 10, 40);
/** o saco: `p` = o fundo, em pé; `s` = altura. `aberto` mostra os biscoitos (a pilha de cima; os de baixo viraram pedra); `murcho` 0..1 = quanto já foi embora */
export const Saco: React.FC<{ p: V3; r?: V3; s?: number; aberto?: boolean; murcho?: number; /** quantos biscoitos ela já tirou de cima */ sem?: number }> = ({ p, r = [0, 0, 0], s = 1.5, aberto = false, murcho = 0, sem = 0 }) => <group position={p} rotation={r}><group scale={[s * (1 - 0.1 * murcho), s * (1 - 0.35 * murcho), s * (1 - 0.1 * murcho)]}><P geo={sacoG(aberto, 1)} m="algodao" o={{ map: estopa(), lado: THREE.DoubleSide, varia: 0.3 }} />
  {aberto ? Array.from({ length: 46 }, (_, i) => { if (i >= 46 - sem) return null; const w = i * 2.39996, q = Math.sqrt(((i % 23) + 0.5) / 23), top = i >= 23; return <Biscoito key={i} p={[Math.cos(w) * q * 0.185, 0.72 + (top ? 0.035 : 0) + 0.05 * (1 - q) + 0.02 * rnd(i), Math.sin(w) * q * 0.185]} r={[-PI / 2 + 0.9 * (rnd(i * 3) - 0.5), 0.9 * (rnd(i * 5) - 0.5), rnd(i) * 6]} s={0.13} mordido={i % 9 === 2} />; }) : <><mesh geometry={CORDA} position={[0, 0.855, 0]} rotation={[PI / 2, 0, 0]} castShadow><meshStandardMaterial color="#8c5a30" roughness={0.9} /></mesh><mesh geometry={CORDA} position={[0, 0.838, 0]} rotation={[PI / 2 + 0.06, 0, 0.4]} castShadow><meshStandardMaterial color="#a06a3a" roughness={0.9} /></mesh></>}</group></group>;

/** o saco de ração de papel, deitado no ombro: 0,8 de comprido no eixo x */
const papelT = () => desenho("tp13-racao", 2, 1, 420, (g) => { const G = g.createLinearGradient(-1, 0, 1, 0); g.fillStyle = "#e9d2a4"; g.fillRect(-1, -0.5, 2, 1); G.addColorStop(0, "#c8402c"); G.addColorStop(1, "#d9573a"); g.fillStyle = G; g.fillRect(-0.62, -0.5, 1.24, 1); g.fillStyle = "#ffe9bf"; g.fillRect(-0.66, -0.5, 0.05, 1); g.fillRect(0.61, -0.5, 0.05, 1);
  // a cara de um cachorro, no lugar do nome
  g.fillStyle = "#fff6e2"; g.beginPath(); g.ellipse(-0.25, 0, 0.23, 0.21, 0, 0, 7); g.fill(); g.fillStyle = "#7a4426"; for (const k of [-1, 1]) { g.save(); g.translate(-0.25 + k * 0.2, -0.02); g.rotate(-k * 0.3); g.beginPath(); g.ellipse(0, 0, 0.07, 0.17, 0, 0, 7); g.fill(); g.restore(); g.beginPath(); g.arc(-0.25 + k * 0.08, -0.03, 0.024, 0, 7); g.fill(); } g.beginPath(); g.ellipse(-0.25, 0.06, 0.045, 0.032, 0, 0, 7); g.fill(); });
const racaoG = () => superficie("racao13", (u, v) => { const a = u * PI * 2, w = Math.abs(v - 0.5) * 2, f = Math.pow(1 - w ** 5, 0.42), x = (v - 0.5) * 0.86; return [x, 0.115 * Math.sin(a) * f * (1 + 0.05 * Math.sin(x * 21 + a * 2)) - 0.05 * x * x * 4, 0.21 * Math.cos(a) * mix(1, f, 0.12) * (1 + 0.02 * Math.sin(x * 17))]; }, 40, 40, 0.004);
export const SacoRacao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><P geo={racaoG()} m="papel" o={{ map: papelT(), varia: 0.2 }} /></group>;
/** ração que cai: grãos de um ponto a outro, em arco; `u` 0..1 */
const GRAO = new THREE.SphereGeometry(0.5, 8, 6);
export const Racao: React.FC<{ a: V3; b: V3; u: number; n?: number }> = ({ a, b, u, n = 40 }) => { const I = React.useMemo(() => { const m = new THREE.InstancedMesh(GRAO, new THREE.MeshStandardMaterial({ color: "#a9622e", roughness: 0.8 }), n); m.frustumCulled = false; m.castShadow = true; return m; }, [n]), M = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < n; i++) { const v = cl(u * 1.7 - 0.7 * (i / n)), k = v > 0 ? 1 : 0; I.setMatrixAt(i, M.compose(new THREE.Vector3(mix(a[0], b[0], v) + 0.24 * v * (rnd(i) - 0.5), mix(a[1], b[1], v * v) + 0.03 * v * rnd(i * 3), mix(a[2], b[2], v) + 0.24 * v * (rnd(i * 5) - 0.5)), q.set(rnd(i), rnd(i * 2), rnd(i * 4), 1).normalize(), new THREE.Vector3(0.034 * k, 0.022 * k, 0.034 * k))); } I.instanceMatrix.needsUpdate = true; return <primitive object={I} dispose={null} />; };
/** o tricô da avó: duas agulhas cruzadas e o pedaço já feito, pendurado; `brilha` = o reflexo quando a luz apaga. Origem = entre as mãos, agulhas para cima */
const PEDACO = () => superficie("trico13", (u, v) => { const x = (u - 0.5) * 0.2; return [x, -0.17 * v - 0.012 * Math.sin(u * 9 + v * 3), 0.03 * Math.sin(v * 3.2 + u * 2) + 0.012 * Math.sin(u * 14)]; }, 26, 22, 0.012);
export const Trico: React.FC<{ p: V3; ry: number; brilha?: number; mexe?: number }> = ({ p, ry, brilha = 0, mexe = 0 }) => <group position={p} rotation={[0, ry, 0]}><P geo={PEDACO()} m="malha" c="#e2553f" />{[-1, 1].map((k) => <group key={k} rotation={[0.35, 0, k * (0.62 + 0.09 * mexe * k)]} position={[0, 0, 0.012 * k]}><mesh position={[0, 0.09, 0]} castShadow><cylinderGeometry args={[0.0062, 0.0062, 0.36, 10]} /><meshStandardMaterial color="#dfe6f5" metalness={0.6} roughness={0.25} emissive="#cfe0ff" emissiveIntensity={0.12 + 1.3 * brilha} /></mesh><mesh position={[0, -0.095, 0]}><sphereGeometry args={[0.016, 14, 10]} /><meshStandardMaterial color="#ffb42e" roughness={0.5} /></mesh></group>)}</group>;
