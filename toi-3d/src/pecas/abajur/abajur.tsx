// ABAJUR DE PAREDE do quarto (arte 2): braço de latão, cúpula de linho com estrelas, pompons na barra e a cordinha que você puxa. É a luz das noites do TP4.
// Origem = centro da cúpula (boca de baixo em y −0,05, de cima em +0,21); a parede fica em z = −`parede`.
import React from "react";
import * as THREE from "three";
import { PI, V3, rnd } from "../../v4/num";
import { GEO, desenho } from "../../v4/malha";
import type { G } from "../../paint";
import { Cano, Copias, P, Parafuso, Torno, geo } from "../formas";

const R0 = 0.27, R1 = 0.13, H = 0.26, raio = (v: number) => R0 + (R1 - R0) * (v ** 0.86);
const cupG = () => geo("abj-cup", () => { const g = new THREE.LatheGeometry(Array.from({ length: 15 }, (_, i) => new THREE.Vector2(raio(i / 14), (H * i) / 14)), 72), p = g.attributes.position; /* a costura de trás puxa o pano; doze gomos leves entre as varetas */ for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z), v = p.getY(i) / H, k = 1 - 0.018 * Math.abs(Math.sin(a * 6)) * Math.sin(PI * v); p.setXYZ(i, x * k, p.getY(i), z * k); } g.computeVertexNormals(); return g; });
const estrela = (g: G, x: number, y: number, r: number, gira = 0) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + (k / 10) * PI * 2 + gira, q = k % 2 ? r * 0.46 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a) * 1.15); } g.closePath(); };
const ES = Array.from({ length: 13 }, (_, i) => ({ x: -0.92 + i * 0.153, y: [0.2, -0.16, 0.05][i % 3] + 0.05 * (rnd(i * 3) - 0.5), r: 0.045 + 0.022 * rnd(i * 7), g: 0.5 * (rnd(i * 5) - 0.5) })), REM = 8;
const linho = (g: G, a: string, b: string, n: number) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; const x = -1 + 2 * rnd(i * 3 + 1), y = -0.5 + rnd(i * 7 + 2); if (i % 3) g.fillRect(x, y, 0.05 + 0.12 * rnd(i), 0.0016); else g.fillRect(x, y, 0.0016, 0.04 + 0.08 * rnd(i)); } };
/** o pano: linho cru, bainha, estrela aplicada com pesponto; uma é remendo vermelho da avó; perto da lâmpada o pano queimou de leve */
const cupT = desenho("abajur2-pano", 2, 1, 800, (g) => { g.fillStyle = "#f3dfb6"; g.fillRect(-1, -0.5, 2, 1); linho(g, "rgba(150,110,60,0.20)", "rgba(255,250,230,0.4)", 2600);
  const q = g.createLinearGradient(0, -0.5, 0, 0.5); q.addColorStop(0, "rgba(150,82,30,0.42)"); q.addColorStop(0.2, "rgba(170,100,40,0.08)"); q.addColorStop(0.85, "rgba(170,100,40,0)"); q.addColorStop(1, "rgba(120,70,30,0.22)"); g.fillStyle = q; g.fillRect(-1, -0.5, 2, 1);
  ES.forEach((e, i) => { const rem = i === REM; g.fillStyle = rem ? "#d8412f" : ["#ffc93c", "#ffb52e", "#ffd766"][i % 3]; estrela(g, e.x, e.y, e.r, e.g); g.fill(); g.setLineDash(rem ? [0.012, 0.012] : [0.008, 0.006]); g.lineWidth = rem ? 0.007 : 0.0035; g.strokeStyle = rem ? "#fff2d8" : "#b9721e"; estrela(g, e.x, e.y, e.r * (rem ? 0.86 : 0.88), e.g); g.stroke(); g.setLineDash([]); });
  g.fillStyle = "rgba(120,72,30,0.35)"; g.fillRect(-1, 0.445, 2, 0.006); g.fillRect(-1, -0.45, 2, 0.006); });
/** a luz por trás do pano: forte no meio, a vareta faz sombra, a estrela (pano dobrado) fica mais escura e mais quente */
const luzT = desenho("abajur2-luz", 2, 1, 500, (g) => { const q = g.createLinearGradient(0, -0.5, 0, 0.5); q.addColorStop(0, "#d98a3c"); q.addColorStop(0.35, "#ffdf9c"); q.addColorStop(0.62, "#fff0c4"); q.addColorStop(1, "#e79a48"); g.fillStyle = q; g.fillRect(-1, -0.5, 2, 1); linho(g, "rgba(190,110,40,0.16)", "rgba(255,255,240,0.28)", 1400);
  for (let i = 0; i < 12; i++) { const x = -1 + (i * 2) / 12; g.fillStyle = "rgba(120,60,20,0.28)"; g.fillRect(x - 0.008, -0.5, 0.016, 1); } ES.forEach((e, i) => { g.fillStyle = i === REM ? "#c23a20" : "#ff9d2a"; estrela(g, e.x, e.y, e.r, e.g); g.fill(); }); });
let CM: THREE.MeshStandardMaterial | undefined; const cupM = () => (CM ??= new THREE.MeshStandardMaterial({ map: cupT, bumpMap: cupT, bumpScale: 0.6, emissive: "#ffffff", emissiveMap: luzT, emissiveIntensity: 0, roughness: 0.92, side: THREE.DoubleSide }));
const haloT = desenho("abajur2-halo", 2, 2, 128, (g) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, "rgba(255,210,140,0.6)"); q.addColorStop(0.35, "rgba(255,184,104,0.2)"); q.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); });
let HM: THREE.MeshBasicMaterial | undefined, LM: THREE.MeshStandardMaterial | undefined;
const POMPOM: [V3, V3?, (V3 | number)?, string?][] = Array.from({ length: 30 }, (_, i) => i).filter((i) => i !== 7 && i !== 21).map((i) => { const a = (i / 30) * PI * 2, r = R0 + 0.002; return [[r * Math.sin(a), -0.016 - 0.003 * rnd(i), r * Math.cos(a)], [rnd(i) * 3, rnd(i * 3) * 3, 0], 0.028 + 0.005 * rnd(i * 5), ["#e2574c", "#ffc93c", "#4fa7b8"][i % 3]]; });

/** `on` 0..1 aceso; `puxa` 0..1 a mão na cordinha; `parede` = distância da cúpula à parede */
export const AbajurNovo: React.FC<{ p?: V3; on: number; t: number; puxa?: number; parede?: number }> = ({ p, on, t, puxa = 0, parede = 0.24 }) => {
  const M = cupM(), w = 0.012 * Math.sin(t * 2), y0 = -0.05, ph = -0.33 - 0.05 * puxa; M.emissiveIntensity = 1.05 * on;
  HM ??= new THREE.MeshBasicMaterial({ map: haloT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); HM.opacity = 0.55 * on;
  LM ??= new THREE.MeshStandardMaterial({ color: "#fff4e0", emissive: "#ffd48a", roughness: 0.25 }); LM.emissiveIntensity = 2.2 * on;
  return (<group position={p}>
    {on > 0.01 ? <mesh position={[0, 0.05, -parede + 0.06]} renderOrder={3} material={HM}><planeGeometry args={[1.5, 1.5]} /></mesh> : null}
    {/* a flange na parede, com dois parafusos (um torto), e o braço */}
    <Torno pts={[[0.0001, 0.026], [0.018, 0.026], [0.024, 0.018], [0.05, 0.014], [0.062, 0.006], [0.066, 0]]} p={[0, -0.03, -parede]} r={[PI / 2, 0, 0]} m="latao" c="#c98f3a" o={{ poeira: 0.6 }} /><Parafuso p={[-0.043, -0.03, -parede + 0.014]} d={0.012} m="latao" c="#d8a850" giro={0.4} /><Parafuso p={[0.043, -0.03, -parede + 0.014]} d={0.012} giro={1.9} />
    <Cano pts={[[0, -0.03, -parede + 0.015], [0, -0.034, -parede + 0.07], [0, -0.1, -parede + 0.12], [0, -0.118, -0.05], [0, -0.09, -0.008], [0, -0.05, 0]]} d={0.015} m="latao" c="#c98f3a" /><P geo={GEO.sphM} p={[0, -0.112, -0.075]} s={[0.03, 0.03, 0.03]} m="latao" c="#d8a850" />
    <Torno pts={[[0.0001, -0.055], [0.014, -0.055], [0.02, -0.045], [0.02, 0.0], [0.024, 0.004], [0.024, 0.014], [0.016, 0.018]]} m="latao" c="#c98f3a" /><mesh geometry={GEO.sphL} material={LM} position={[0, 0.058, 0]} scale={[0.066, 0.085, 0.066]} />
    {/* a armação: aro de baixo, aro de cima, três varetas que seguram na boca da lâmpada */}
    {[0, 1, 2].map((i) => { const a = (i / 3) * PI * 2 + 0.5; return <Cano key={i} pts={[[0.018 * Math.sin(a), 0.01, 0.018 * Math.cos(a)], [0.08 * Math.sin(a), 0.12, 0.08 * Math.cos(a)], [R1 * Math.sin(a), y0 + H - 0.004, R1 * Math.cos(a)]]} d={0.004} m="ferro" c="#8a8f98" />; })}
    <group position={[0, y0, 0]} rotation={[0.02, 0.55, -0.025]}><mesh geometry={cupG()} material={M} castShadow={false} receiveShadow />
      <P geo={geo("abj-aro0", () => new THREE.TorusGeometry(R0, 0.007, 10, 90))} r={[PI / 2, 0, 0]} m="algodao" c="#d9543f" o={{ m: 0.08 }} /><P geo={geo("abj-aro1", () => new THREE.TorusGeometry(R1, 0.006, 10, 60))} p={[0, H, 0]} r={[PI / 2, 0, 0]} m="algodao" c="#d9543f" o={{ m: 0.08 }} />
      <Copias geo={GEO.sphM} ms={POMPOM} m="malha" c="#ffffff" o={{ m: 0.03, nf: 1.4, gasto: 0 }} />{/* o fiapo de onde caiu um pompom */}<Cano pts={[[R0 * Math.sin(1.466), -0.004, R0 * Math.cos(1.466)], [R0 * Math.sin(1.47) + 0.003, -0.02, R0 * Math.cos(1.47)], [R0 * Math.sin(1.48) - 0.002, -0.034, R0 * Math.cos(1.48) + 0.004]]} d={0.0018} m="algodao" c="#e2574c" /></group>
    {/* a cordinha: nó no meio (já arrebentou uma vez) e a conta de madeira mordida */}
    <Cano pts={[[0.03, -0.02, 0.05], [0.06, -0.06, 0.05], [0.06 + 0.4 * w, -0.2 - 0.02 * puxa, 0.05], [0.06 + w, ph + 0.02, 0.05]]} d={0.0042} m="corda" c="#f2e3c4" /><P geo={GEO.sphM} p={[0.06 + 0.45 * w, -0.2 - 0.025 * puxa, 0.05]} s={[0.011, 0.013, 0.011]} m="corda" c="#f2e3c4" />
    <group position={[0.06 + w, ph, 0.05]} rotation={[0, 0, 4 * w]}><P geo={geo("abj-conta", () => { const g = new THREE.SphereGeometry(0.5, 32, 22), a = g.attributes.position, d = [[0.7, 0.2, 0.68], [0.62, -0.25, 0.74], [-0.5, 0.1, 0.86]].map((v) => new THREE.Vector3(...v).normalize()); for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i), n = v.clone().normalize(); let k = 1; for (const q of d) k -= 0.16 * Math.exp(-(((1 - n.dot(q)) / 0.03) ** 2)); a.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; })} s={[0.036, 0.04, 0.036]} m="madeiraPintada" c="#e0402f" o={{ m: 0.12, gasto: 1.3, lasca: 0.5 }} /></group>
  </group>); };
