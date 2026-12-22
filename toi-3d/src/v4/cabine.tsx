// A cabine: o boné do Teo por dentro, na escala de quem tem 2 cm. Frente = +z. Couro branco com raízes, fios castanhos grossos como troncos,
// domo de pano vermelho com costura, o ilhós por onde entra o sol, e a fresta da aba como para-brisa (o pátio lá fora anda com o Teo).
import React from "react";
import * as THREE from "three";
import { ell } from "../paint";
import { PI, V3, cl, mix, ns, rnd } from "./num";
import { GEO, TM, Traco, Tubo, desenho, inkM, toonM, useTubo } from "./malha";
import { Patio } from "./mundo";
import { Ciscos } from "./efeitos";
import { Glow } from "../sets";

const R = 16; // raio do couro cabeludo nesta escala
export const couroY = (x: number, z: number) => -R + Math.sqrt(R * R - x * x - z * z);
const panoT = () => desenho("pano-bone", 6, 2, 220, (g) => { g.fillStyle = "#d93a2b"; g.fillRect(-3, -1, 6, 2); g.strokeStyle = "rgba(120,14,12,0.28)"; g.lineWidth = 0.008; for (let i = -3; i < 3; i += 0.05) { g.beginPath(); g.moveTo(i, -1); g.lineTo(i, 1); g.stroke(); } for (let i = -1; i < 1; i += 0.05) { g.beginPath(); g.moveTo(-3, i); g.lineTo(3, i); g.stroke(); }
  for (let i = 0; i < 6; i++) { const x = -3 + i + 0.5; g.fillStyle = "#b3261c"; g.fillRect(x - 0.05, -1, 0.1, 2); g.strokeStyle = "#7d130f"; g.lineWidth = 0.014; g.beginPath(); g.moveTo(x, -1); g.lineTo(x, 1); g.stroke(); g.strokeStyle = "#ffb3a0"; g.lineWidth = 0.012; g.setLineDash([0.05, 0.035]); for (const d of [-0.036, 0.036]) { g.beginPath(); g.moveTo(x + d, -1); g.lineTo(x + d, 1); g.stroke(); } g.setLineDash([]); } });
/** um fio: nasce no couro, sobe em arco e chega à mão; `tenso` 0..1 estica; `cauda` = por onde a ponta cai depois da mão */
export const Fio: React.FC<{ a: V3; b: V3; tenso?: number; r?: number; cauda?: V3; t?: number; c?: string; r1?: number }> = ({ a, b, tenso = 0, r = 0.062, cauda, t = 0, c = "#6b3a1e", r1 }) => {
  const N = cauda ? 30 : 18, tb = useTubo(N, 10), A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), L = A.distanceTo(Bv), k = 1 - tenso, up = new THREE.Vector3(0, 1, 0), sw = 0.05 * k * Math.sin(t * 6), M1 = A.clone().lerp(Bv, 0.36).addScaledVector(up, L * 0.5 * k).add(new THREE.Vector3(sw, 0, 0)), M2 = A.clone().lerp(Bv, 0.74).addScaledVector(up, L * 0.34 * k).add(new THREE.Vector3(sw * 1.4, 0, 0));
  const pts = [A, M1, M2, Bv]; if (cauda) { const C = new THREE.Vector3(...cauda); pts.push(Bv.clone().lerp(C, 0.5).addScaledVector(up, 0.1), C); } const cv = new THREE.CatmullRomCurve3(pts, false, "centripetal").getSpacedPoints(N - 1), fim = cauda ? 0.62 : 1;
  return <TM geo={tb.set(cv, (u) => { const q = u <= fim ? mix(r, r1 ?? r * 0.8, u / fim) : (r1 ?? r * 0.8) * (1 - 0.93 * ((u - fim) / (1 - fim)) ** 1.4); return [q, q]; }, new THREE.Vector3(0, 0, 1))} c={c} />;
};
/** a mata de fios: 3 grupos que balançam fora de fase; clareira no meio e corredor até o para-brisa */
const Mata: React.FC<{ t: number; vento: number; semTeto?: boolean; livre?: number; vaga?: [number, number] }> = ({ t, vento, semTeto, livre = 1.25, vaga }) => {
  const gs = React.useMemo(() => [0, 1, 2].map((q) => { const out: { g: THREE.BufferGeometry; c: string; p: V3 }[] = []; for (let i = q; i < 171; i += 3) { const a = rnd(i * 3 + 1) * PI * 2, d = 1.0 + 6.2 * Math.sqrt(rnd(i * 7 + 2)), x = Math.cos(a) * d, z = Math.sin(a) * d * 0.95 - 0.7; if (Math.hypot(x, z) < livre + 0.25 * rnd(i) || (z > -0.2 && Math.abs(x) < 1.5 + 0.42 * z)) continue; if (vaga) { const an = Math.atan2(x, z); if (an > vaga[0] && an < vaga[1]) continue; }
      const H = (semTeto ? 2.7 : 2.15) + 1.1 * rnd(i * 5 + 3), lx = (rnd(i * 11) - 0.5) * 2.5 + x * 0.12, lz = (rnd(i * 13) - 0.5) * 1.8 - 0.45, tb = new Tubo(14, 9), pts: THREE.Vector3[] = []; for (let k = 0; k < 14; k++) { const u = k / 13; pts.push(new THREE.Vector3(lx * u * u * (1 + 0.6 * u), H * Math.sin(u * (semTeto ? 1.4 : 1.75)) / (semTeto ? 0.985 : 0.985), lz * u * u * 1.3)); }
      const r = 0.034 + 0.026 * rnd(i * 17), rr = (u: number) => r * (1.12 - 0.97 * u ** 2.6); out.push({ g: tb.set(pts, (u) => [rr(u), rr(u)], new THREE.Vector3(0, 0, 1)).clone(), c: ["#6b3a1e", "#7d4726", "#5a2f17"][i % 3], p: [x, couroY(x, z) - 0.03, z] }); } return out; }), [semTeto, livre, vaga?.[0], vaga?.[1]]);
  return (<>{gs.map((g, q) => g.map((f, i) => { const s = vento * 0.05 * (Math.sin(t * (2.1 + q * 0.4) + f.p[0] * 0.8 + q) + 0.4 * ns(t * 2 + i, q)); return <group key={`${q}-${i}`} position={f.p} rotation={[s * 0.6, 0, s]}><TM geo={f.g} c={f.c} /><mesh geometry={GEO.sphL} material={toonM("#c9b7e0", "skin")} position={[0, 0.02, 0]} scale={[0.22, 0.09, 0.22]} /></group>; }))}</>);
};
export type Fora = { x: number; z: number; yaw: number; roll?: number; pit?: number; y?: number };
/** `fora` = onde o Teo está no pátio (o mundo lá fora se mexe ao contrário); `tomba` inclina a cabine; `nos` = o que mais aparece no pátio (goleiro, bola) */
export const Cabine: React.FC<{ t: number; fora?: Fora; vento?: number; semTeto?: boolean; nos?: React.ReactNode; semFora?: boolean; livre?: number; /** faixa de ângulos (atan2(x,z)) sem fios: por onde a câmera anda */ vaga?: [number, number] }> = ({ t, fora = { x: 0, z: 0, yaw: PI / 2 }, vento = 0.4, semTeto, nos, semFora, livre, vaga }) => {
  const couro = React.useMemo(() => new THREE.SphereGeometry(R, 72, 40, 0, PI * 2, 0, 0.62), []), S = 11, pano = panoT();
  const [topo, lado, banda] = React.useMemo(() => { const w = 0.98; return [new THREE.SphereGeometry(1, 72, 24, 0, PI * 2, 0, 0.9), new THREE.SphereGeometry(1, 72, 16, PI * 0.5 + w, PI * 2 - 2 * w, 0.9, 0.86), new THREE.TorusGeometry(1, 0.035, 10, 80, PI * 2 - 2 * w)]; }, []);
  const mP = React.useMemo(() => { const m = toonM("#ffffff", "body", pano, { side: THREE.BackSide }); return m; }, [pano]);
  const yTop = -1.2 + 4.9 * Math.cos(0.9), rTop = 8.2 * Math.sin(0.9);
  return (<Traco.Provider value={0.014}>
    <TM geo={couro} c="#f6f0ff" mk="skin" p={[0, -R, 0]} rs noOl />
    {[...Array(26)].map((_, i) => { const a = rnd(i * 3) * PI * 2, d = 0.5 + rnd(i * 5) * 4.5, x = Math.cos(a) * d, z = Math.sin(a) * d; return <mesh key={i} geometry={GEO.sphL} material={toonM("#cbbbe4", "skin")} position={[x, couroY(x, z), z]} scale={[0.09, 0.04, 0.09]} />; })}
    <Mata t={t} vento={vento} semTeto={semTeto} livre={livre} vaga={vaga} />
    {semTeto ? null : <group position={[0, -1.2, 0]}>
      <mesh geometry={topo} material={mP} scale={[8.2, 4.9, 8.2]} /><mesh geometry={lado} material={mP} scale={[8.2, 4.9, 8.2]} />
      <mesh geometry={banda} material={toonM("#ffe9d6", "body", undefined, { side: THREE.DoubleSide })} position={[0, 4.9 * Math.cos(1.66), 0]} rotation={[PI / 2, 0, PI * 0.5 + 0.98]} scale={[8.1, 8.1, 22]} />
      <group position={[0, yTop + 1.2, 0]}>{/* borda da fresta e a aba por baixo */}
        <TM geo={GEO.sph} c="#a8231b" p={[0, 0.12, rTop + 2.2]} r={[0.06, 0, 0]} s={[13.2, 0.34, 8.6]} noOl />
        {[...Array(9)].map((_, i) => { const a = (i / 8 - 0.5) * 1.9; return <TM key={i} geo={GEO.capo} c="#ffe9d6" p={[Math.sin(a) * (rTop + 0.02), -0.06, Math.cos(a) * (rTop + 0.02)]} r={[0, a, PI / 2]} s={[0.2, 0.62, 0.2]} noOl />; })}</group>
      {[[-0.62, 0.52], [0.7, 0.62], [2.6, 0.5], [-2.5, 0.55]].map(([a, th], i) => { const p: V3 = [Math.sin(a) * Math.sin(th) * 8.1, Math.cos(th) * 4.84, Math.cos(a) * Math.sin(th) * 8.1]; return <group key={i} position={p}><mesh geometry={GEO.sphL} material={new THREE.MeshBasicMaterial({ color: "#eaf7ff" })} scale={0.42} /><TM geo={GEO.tor} c="#e9d7a0" r={[PI / 2, 0, 0]} s={[0.62, 0.62, 0.7]} noOl /></group>; })}
    </group>}
    {semTeto ? null : <><Facho a={[-2.35, 3.0, 3.1]} b={[0.05, 0, -0.1]} r={0.75} op={0.23} livre semPe /><Facho a={[2.45, 3.1, 2.6]} b={[1.5, 0, -1.6]} r={0.5} op={0.2} livre semPe /><Facho a={[1.7, 3.2, -2.4]} b={[-0.9, 0, -1.9]} r={0.42} op={0.2} livre semPe /><Ciscos p={[0, 1.5, 0]} s={[7, 3, 5]} t={t} n={70} k={0.06} op={0.7} /></>}
    {semFora ? null : <group rotation={[fora.pit ?? 0, 0, fora.roll ?? 0]}><group rotation={[0, -fora.yaw, 0]}><group position={[-fora.x * S, -(1.72 + (fora.y ?? 0)) * S, -fora.z * S]} scale={S}><Patio lod={1} t={t} semCeu={semTeto} />{nos}</group></group></group>}
  </Traco.Provider>);
};
/** facho de sol pelo ilhós */
const fachoT = desenho("facho", 1, 1, 256, (g) => { const gr = g.createLinearGradient(-0.5, 0, 0.5, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.8)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(-0.5, -0.5, 1, 1); g.globalCompositeOperation = "destination-in"; const g2 = g.createLinearGradient(0, -0.5, 0, 0.5); g2.addColorStop(0, "rgba(0,0,0,0.9)"); g2.addColorStop(0.7, "rgba(0,0,0,0.3)"); g2.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = g2; g.fillRect(-0.5, -0.5, 1, 1); });
export const Facho: React.FC<{ a: V3; b: V3; r: number; op?: number; c?: string; /** sem a poça de luz no pé */ semPe?: boolean; /** passa por cima de tudo: não recorta em quem cruza o facho */ livre?: boolean }> = ({ a, b, r, op = 0.34, c = "#fff2cf", semPe, livre }) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), D.clone().normalize()), m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: fachoT, transparent: true, opacity: op, color: c, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: !livre, side: THREE.DoubleSide }), [op, c, livre]), M = A.clone().addScaledVector(D, 0.5);
  return (<><group position={M} quaternion={q}>{[0, PI / 3, (2 * PI) / 3].map((y) => <mesh key={y} material={m} rotation={[0, y, 0]} renderOrder={9}><planeGeometry args={[r * 2, L]} /></mesh>)}</group>{semPe ? null : <Glow p={[b[0], b[1] + 0.03, b[2]]} s={r * 2.6} c="#ffe9b0" o={0.5} />}</>); };
void ell; void cl; void inkM;

// ---------------- joaninha (a montaria de quem tem 2 cm) ----------------
const pintasT = () => desenho("pintas", 4, 2, 200, (g) => { g.fillStyle = "#f0402f"; g.fillRect(-2, -1, 4, 2); g.fillStyle = "#1a1530"; for (const [x, y, r] of [[-1.35, -0.1, 0.17], [-0.65, -0.1, 0.17], [-1.0, -0.42, 0.13], [-1.6, 0.3, 0.13], [-0.4, 0.3, 0.13], [0.65, -0.1, 0.17], [1.35, -0.1, 0.17], [1.0, -0.42, 0.13], [0.4, 0.3, 0.13], [1.6, 0.3, 0.13]]) { g.beginPath(); ell(g, x, y, r, r * 0.8); g.fill(); } g.lineWidth = 0.05; g.strokeStyle = "#1a1530"; for (const x of [0, -2, 2]) { g.beginPath(); g.moveTo(x, -1); g.lineTo(x, 1); g.stroke(); } });
/** corpo com 1 m de comprimento em escala 1; `asa` 0 pousada, 1 voando; `anda` fase das patas; `olha` vira a cabeça */
export const Joaninha: React.FC<{ p: V3; ry?: number; s?: number; asa?: number; t: number; anda?: number; olha?: number; pit?: number; roll?: number; cam: V3; agacha?: number }> = ({ p, ry = 0, s = 1, asa = 0, t, anda = 0, olha = 0, pit = 0, roll = 0, agacha = 0 }) => {
  const tx = pintasT(), f = asa > 0.3 ? Math.sin(t * 160) : 0; return (<Traco.Provider value={0.022 * s}><group position={p} rotation={new THREE.Euler(pit, ry, roll, "YXZ")} scale={s}><group position={[0, 0.3 - 0.1 * agacha, 0]}>
    <TM geo={GEO.sph} c="#2a2140" p={[0, 0, -0.02]} s={[0.74, 0.34, 0.86]} />
    {[-1, 1].map((k) => <group key={k} position={[0, 0.06, 0.26]} rotation={[asa * 0.45, k * asa * 0.85, k * asa * 0.5]}><mesh geometry={HALF[k < 0 ? 1 : 0]} material={toonM("#ffffff", "body", tx)} position={[0, 0, -0.28]} scale={[0.86, 0.86, 1.02]} castShadow /><mesh geometry={HALF[k < 0 ? 1 : 0]} material={inkM(0.022 * s)} position={[0, 0, -0.28]} scale={[0.86, 0.86, 1.02]} /></group>)}
    {asa > 0.05 ? [-1, 1].map((k) => <mesh key={`w${k}`} geometry={GEO.sphL} material={toonM("#dff2ff", "skin", undefined, { op: 0.5 })} position={[k * 0.5 * asa, 0.24, -0.2]} rotation={[0, k * 0.5, k * (0.35 + 0.55 * f)]} scale={[1.0 * asa, 0.03, 0.42]} />) : null}
    <group position={[0, 0.06, 0.44]} rotation={[0, olha, 0]}><TM geo={GEO.sph} c="#2a2140" s={[0.52, 0.42, 0.36]} />{[-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[k * 0.13, 0.08, 0.13]} s={[0.19, 0.23, 0.14]} /><mesh geometry={GEO.sphL} material={toonM("#0c0a16")} position={[k * 0.125, 0.085, 0.2]} scale={[0.09, 0.125, 0.05]} /><TM geo={GEO.capo} c="#2a2140" p={[k * 0.13, 0.3, 0.1]} r={[0.3, 0, -k * 0.4]} s={[0.035, 0.14, 0.035]} /><TM geo={GEO.sphL} c="#ffd23f" p={[k * 0.2, 0.43, 0.14]} s={0.08} /></React.Fragment>)}</group>
    {[-1, 1].map((k) => [-0.25, 0.02, 0.28].map((z, i) => { const a = Math.sin(anda * 9 + i * 2 + (k > 0 ? PI : 0)) * (anda ? 0.35 : 0); return <TM key={`${k}${i}`} geo={GEO.capo} c="#2a2140" p={[k * 0.38, -0.16, z + a * 0.12]} r={[a, 0, k * (0.7 - 0.5 * asa)]} s={[0.07, 0.15, 0.07]} />; }))}
  </group></group></Traco.Provider>);
};
const HALF = [new THREE.SphereGeometry(0.5, 28, 18, PI / 2, PI, 0, PI * 0.55), new THREE.SphereGeometry(0.5, 28, 18, -PI / 2, PI, 0, PI * 0.55)];
