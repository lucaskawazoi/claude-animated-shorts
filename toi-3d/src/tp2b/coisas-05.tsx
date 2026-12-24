// TP2 · objetos da cena 5: o que voa na festa, o cheiro de doze anos, o fundo do pote (azeitonas, aliança e a aranha de férias), a concha, a caixinha com o canudo mordido e a porta vaivém que dá no corredor.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, ease, kf, mix, rnd, sm } from "../v4/num";
import { GEO, Seg, TM, Traco, desenho } from "../v4/malha";
import { CadeiraPraia, Cx } from "../v4/mundo";
import { Colher } from "../v4/coisas-l2";
import { Copias } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { Tufo } from "../pecas/estacao/vapor";
import { Aranha4 } from "./coisas-c04";
import { Halo } from "./fios";

// ---------------- o que voa ----------------
type Voo = { k: "bandeja" | "colher" | "bandeira" | "gelatina" | "guarda"; p: V3; v: V3; g: V3; c: string; s: number };
const CORES = ["#ff6f5e", "#3fa9f0", "#ffbe22", "#8763dc", "#35c46a", "#ff8fb4"];
const bandG = () => { const s = new THREE.Shape(); s.moveTo(-0.5, 0.4); s.lineTo(0.5, 0.4); s.lineTo(0, -0.6); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); };
let bg: THREE.BufferGeometry | null = null;
/** `n` coisas jogadas para o alto dentro de uma caixa de meia largura `r` em volta de `c`; mesma semente = mesmo voo */
export const voos = (n: number, sem: number, c: V3, r: V3, alto = 3.4): Voo[] => Array.from({ length: n }, (_, i) => { const a = (k: number) => rnd(sem + i * 7.3 + k * 13.1), K = (["colher", "bandeira", "bandeja", "bandeira", "gelatina", "colher", "bandeira", "guarda"] as const)[i % 8]; return { k: K, p: [c[0] + (a(1) - 0.5) * 2 * r[0], c[1] + (a(2) - 0.5) * 2 * r[1], c[2] + (a(3) - 0.5) * 2 * r[2]], v: [(a(4) - 0.5) * 1.3, alto * (0.75 + 0.45 * a(5)), (a(6) - 0.5) * 0.9], g: [(a(7) - 0.5) * 9, (a(8) - 0.5) * 6, (a(9) - 0.5) * 11], c: CORES[Math.floor(a(10) * 5.99)], s: 0.85 + 0.4 * a(11) }; });
/** bandejas, colheres, gelatinas, guardanapos e bandeirinhas no ar, `u` segundos depois do grito. Papel cai devagar, metal cai depressa */
export const Voam: React.FC<{ L: Voo[]; u: number; chao?: number }> = ({ L, u, chao = 0.03 }) => (<>{L.map((q, i) => { const leve = q.k === "bandeira" || q.k === "guarda", G = leve ? 1.5 : 7.4, vy = leve ? q.v[1] * 0.42 : q.v[1], y = Math.max(chao, q.p[1] + vy * u - 0.5 * G * u * u), on = y > chao + 0.001 ? 1 : 0, p: V3 = [q.p[0] + q.v[0] * u + (leve ? 0.1 * Math.sin(u * 5 + i) : 0), y, q.p[2] + q.v[2] * u], r: V3 = [q.g[0] * u * on, q.g[1] * u, q.g[2] * u * on];
  if (q.k === "colher") return <Colher key={i} p={p} r={r} s={1.55 * q.s} />;
  return <group key={i} position={p} rotation={r} scale={q.s}>{q.k === "bandeja" ? <><Cx s={[0.38, 0.016, 0.26]} c={q.c} rd={0.007} /><Cx s={[0.38, 0.026, 0.014]} p={[0, 0.012, 0.125]} c={q.c} rd={0.006} /><Cx s={[0.38, 0.026, 0.014]} p={[0, 0.012, -0.125]} c={q.c} rd={0.006} /><Cx s={[0.014, 0.026, 0.25]} p={[0.184, 0.012, 0]} c={q.c} rd={0.006} /><Cx s={[0.014, 0.026, 0.25]} p={[-0.184, 0.012, 0]} c={q.c} rd={0.006} /></> : q.k === "bandeira" ? <mesh geometry={(bg ??= bandG())} material={mat("papel", q.c, { lado: THREE.DoubleSide })} scale={[0.12, 0.15, 0.1]} castShadow /> : q.k === "guarda" ? <Cx s={[0.13, 0.004, 0.13]} c="#fff6e6" rd={0.001} /> : <Cx s={[0.085, 0.075, 0.085]} c={q.c} rd={0.02} mk="skin" />}</group>; })}</>);

// ---------------- o cheiro ----------------
/** o cheiro de doze anos: tufos verdes que saem da boca do pote e seguem um caminho. Sai em golfada, engrossa, e a ponta anda na frente. `u` = segundos desde que saiu */
export const Cheiro: React.FC<{ id: string; P: V3[]; u: number; n?: number; s?: number; dur?: number; op?: number; passo?: number }> = ({ id, P, u, n = 26, s = 0.3, dur = 1.25, op = 0.92, passo = 0.045 }) => { const C = React.useMemo(() => new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p)), false, "centripetal"), [P.flat().join()]);
  return (<>{Array.from({ length: n }, (_, i) => { const a = u - i * passo; if (a <= 0) return null; const e = cl(a / dur), q = C.getPointAt(ease("out", e) * 0.98 + 0.01), w = 0.09 * e * s * 3.4, m = (i * 5) % 6, puf = 0.78 + 0.3 * rnd(i * 3.1); return <Tufo key={i} id={`${id}${i}`} k={m} vira={i % 2 === 0} rot={rnd(i * 9) * 6 + 0.9 * a * (rnd(i * 2) - 0.5)} s={s * puf * mix(0.4, 1.25, ease("out", e))} op={op * sm(0, 0.08, a) * mix(1, 0.75, e)} c={["#a9dc57", "#c2e86e", "#93c94c", "#b3df5c"][i % 4]} p={[q.x + w * Math.sin(i * 2.4 + a * 2), q.y + w * Math.cos(i * 1.7 + a * 1.6), q.z + w * 0.7 * Math.sin(i * 3.9)]} />; })}</>); };

// ---------------- a aliança e a azeitona velha ----------------
/** aliança lisa: um risco de luz e um amassadinho de doze anos. `s` = diâmetro */
export const Alianca: React.FC<{ p: V3; r?: V3; q?: THREE.Quaternion; s?: number; brilho?: number; cam?: V3 }> = ({ p, r, q, s = 0.05, brilho = 0, cam }) => (<><group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })}><mesh geometry={aroG()} material={mat("ouro", "#ffc93a", { r: [0.12, 0.3] })} scale={s} castShadow /></group>{brilho > 0.02 && cam ? <Halo p={p} s={s * 4.6 * brilho} cam={cam} c="#ffe9a0" op={0.75 * brilho} o={12} /> : null}</>);
let aro: THREE.BufferGeometry | null = null;
const aroG = () => { if (!aro) { aro = new THREE.LatheGeometry([[0.43, -0.13], [0.475, -0.145], [0.51, -0.11], [0.52, 0], [0.51, 0.11], [0.475, 0.145], [0.43, 0.13], [0.42, 0], [0.43, -0.13]].map(([x, y]) => new THREE.Vector2(x, y)), 72); } return aro; };
const azs = new Map<number, THREE.BufferGeometry>();
/** azeitona de doze anos: murchou em gomos, com um furo na ponta */
const azG = (k: number) => { let g = azs.get(k); if (!g) { g = new THREE.SphereGeometry(0.5, 72, 48); const P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), v = Math.asin(Math.max(-1, Math.min(1, y * 2))) / (PI / 2), f = 1 - v * v, r = 1 - 0.07 * f * Math.abs(Math.sin(a * 4.5 + k + 1.4 * Math.sin(v * 4 + k))) - 0.035 * f * Math.sin(a * 11 + v * 9 + k * 2) - 0.02 * Math.sin(v * 15 + a * 3), top = 1 - 0.2 * Math.max(0, (v - 0.82) / 0.18) ** 2; P.setXYZ(i, x * r, y * top * 1.18, z * r); } g.computeVertexNormals(); azs.set(k, g); } return g; };
const VELHA = ["#8d9a35", "#7a862c", "#a09a3c", "#6d7a2a", "#94872f"];
const Velha: React.FC<{ p: V3; r?: V3; s?: number; k: number }> = ({ p, r, s = 0.62, k }) => (<group position={p} rotation={r} scale={s}><mesh geometry={azG(k % 5)} material={mat("comida", VELHA[k % 5], { cf: 0.7, r: [0.22, 0.5], varia: 0.35, mancha: 0.5 })} castShadow receiveShadow /><TM geo={GEO.sphL} c="#b0452f" p={[0, 0.535, 0]} s={[0.2, 0.1, 0.2]} noOl /></group>);

// ---------------- o fundo do pote, visto de cima (1 unidade = o raio do pote: 14 cm viram 1,5) ----------------
const vidroT = () => desenho("fundo-vidro", 9.4, 4.4, 110, (g) => { const w = 9.4, h = 4.4, x = g as any, L = x.createLinearGradient(0, -h / 2, 0, h / 2); L.addColorStop(0, "#e4f5a6"); L.addColorStop(0.35, "#a9cc55"); L.addColorStop(0.75, "#69892f"); L.addColorStop(1, "#3f5a24"); x.fillStyle = L; x.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 26; i++) { const a = -w / 2 + w * rnd(i * 3.7), b = 0.03 + 0.16 * rnd(i * 5.1); x.fillStyle = `rgba(255,255,220,${0.05 + 0.16 * rnd(i)})`; x.fillRect(a, -h / 2, b, h); } /* marca d'água: até onde a água já foi */ for (let k = 0; k < 6; k++) { x.strokeStyle = `rgba(250,255,214,${0.6 - 0.08 * k})`; x.lineWidth = 0.03 - 0.003 * k; x.beginPath(); for (let i = 0; i <= 90; i++) { const u = -w / 2 + (w * i) / 90, y = 0.15 + 0.22 * k + 0.035 * Math.sin(u * 3 + k) + 0.02 * Math.sin(u * 11); i ? x.lineTo(u, y) : x.moveTo(u, y); } x.stroke(); } });
let vM: THREE.Material | null = null;
/** 11 azeitonas: [x, y, z, giro, tomba] */
const ONZE: [number, number, number, number, number][] = [[0.1, 0.36, 0.3, 0.2, 0.1], [0.78, 0.26, 0.55, 1.2, 1.25], [0.95, 0.27, -0.12, 0.4, 1.4], [0.55, 0.27, -0.72, 2.2, 1.3], [-0.08, 0.27, -0.95, 0.9, 1.5], [-0.72, 0.27, -0.82, 2.9, 1.2], [0.28, 0.26, 1.02, 0.1, 1.45], [0.32, 0.72, -0.42, 1.7, 1.1], [-0.36, 0.3, -0.36, 0.5, 0.5], [0.82, 0.68, 0.18, 2.6, 1.2], [-0.42, 0.26, 1.02, 2.0, 1.4]];
/** a aranha de férias: cadeira de praia, óculos escuros que ela baixa quando a luz entra. `u` = segundos do plano */
const Ferias: React.FC<{ u: number }> = ({ u }) => { const poe = ease("back", cl((u - 1.42) / 0.16)), pula = win01(u, 0.55, 0.8), tapa = sm(0.62, 0.8, u) * (1 - sm(1.3, 1.44, u)); return (<group position={[-0.86, 0.06, 0.3]} rotation={[-0.2, 0.42, 0]}><group scale={0.86}><CadeiraPraia p={[0, 0, 0]} /></group>
  <group position={[0, 0.5 + 0.06 * pula, -0.06]} rotation={[-0.62, 0, 0]}><Traco.Provider value={0.008}><Aranha4 p={[0, 0, 0]} s={21} olho={mix(1.15, 0.62, tapa)} gy={mix(0.5, 0.9, sm(0.5, 0.7, u))} />
    <group position={[0, mix(0.42, 0.055, poe), mix(0.16, 0.2, poe)]} rotation={[0.1, 0, mix(0.5, 0, poe)]} scale={cl(poe * 4)}>{[-1, 1].map((k) => <TM key={k} geo={GEO.cyl} c="#1a1530" p={[k * 0.088, 0, 0]} r={[PI / 2, 0, 0]} s={[0.15, 0.03, 0.12]} noOl />)}{[-1, 1].map((k) => <TM key={k + 5} geo={GEO.sphL} c="#ffffff" p={[k * 0.088 - 0.03, 0.02, 0.018]} s={[0.035, 0.02, 0.01]} noOl />)}<Seg a={[-0.04, 0.02, 0]} b={[0.04, 0.02, 0]} r={0.012} c="#1a1530" noOl /></group></Traco.Provider></group>
  {/* o copinho dela: um dedal com canudo */}<group position={[0.46, 0, 0.3]}><TM geo={GEO.cyl} c="#ff8fb4" p={[0, 0.1, 0]} s={[0.15, 0.2, 0.15]} /><Seg a={[0.02, 0.1, 0]} b={[0.09, 0.36, 0.02]} r={0.014} c="#ffffff" /></group></group>); };
const win01 = (u: number, a: number, b: number) => (u < a || u > b ? 0 : Math.sin((PI * (u - a)) / (b - a)));
export const FundoPote: React.FC<{ u: number; cam: V3 }> = ({ u, cam }) => { vM ??= new THREE.MeshBasicMaterial({ map: vidroT(), side: THREE.BackSide, toneMapped: false }); const lam = kf(u, [[0, 0], [0.5, 0], [0.95, 1, "out"], [1.5, 0.35], [2.0, 0.9, "sm"], [2.7, 0.5]]); return (<Traco.Provider value={0.012}>
  <mesh position={[0, 2.2, 0]} material={vM}><cylinderGeometry args={[1.56, 1.5, 4.4, 72, 1, true]} /></mesh>
  <mesh position={[0, 0.005, 0]} rotation={[-PI / 2, 0, 0]} material={mat("vidroFosco", "#7d9440", { cf: 0.6 })} receiveShadow><circleGeometry args={[1.52, 64]} /></mesh>
  {/* a boca, com os três fios da rosca */}{[4.42, 4.0, 3.75].map((y, i) => <TM key={y} geo={GEO.torF} c={i ? "#d6ee94" : "#f1fbc8"} p={[0, y, 0]} r={[PI / 2, 0, 0]} s={[3.12, 3.12, i ? 1.2 : 2.6]} mat={mat("vidroFosco", i ? "#d6ee94" : "#f1fbc8")} noOl sh={false} />)}
  {/* a pedra e o chão da cantina, em volta da boca */}<mesh position={[0, 3.6, 0]} rotation={[-PI / 2, 0, 0]} material={mat("pedra", "#a79ad0")}><ringGeometry args={[1.62, 4.2, 48]} /></mesh>
  {ONZE.map(([x, y, z, g, b], i) => <Velha key={i} p={[x, y, z]} r={[b, g, 0.2 * (i % 3) - 0.2]} k={i} s={i ? 0.6 : 0.66} />)}
  <Alianca p={[0.1, 0.4, 0.3]} r={[0.32, 0, 0.22]} s={0.84} cam={cam} brilho={0.55 * lam} />
  {/* caroço, folhinha de louro e um sal grosso que sobrou */}<Copias geo={GEO.sphL} m="comida" ms={[[[-0.1, 0.05, 0.72], [0, 0.4, 1.3], [0.12, 0.2, 0.12], "#7a4a26"], [[1.2, 0.05, 0.36], [0.3, 1, 1.2], [0.1, 0.17, 0.1], "#8a5a30"], ...Array.from({ length: 34 }, (_, i): [V3, V3, V3, string] => { const a = rnd(i * 3.3) * 2 * PI, d = 1.42 * Math.sqrt(rnd(i * 7.7)); return [[d * Math.cos(a), 0.02, d * Math.sin(a)], [i, i * 2, i * 3], [0.035, 0.035, 0.035], "#f6ffd8"]; })]} />
  <Ferias u={u} /><mesh><sphereGeometry args={[14, 24, 16]} /><meshBasicMaterial color="#5a8f1c" side={THREE.BackSide} toneMapped={false} /></mesh></Traco.Provider>); };

// ---------------- a concha da dona Nora ----------------
export const ConchaN: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><mesh geometry={GEO.hemi} material={mat("aluminio", "#d5dbe8", { lado: THREE.DoubleSide })} rotation={[PI, 0, 0]} scale={[0.15, 0.13, 0.15]} castShadow /><TM geo={GEO.capo} c="#c9cfdd" mat={mat("aluminio", "#c9cfdd")} p={[0.075, 0.17, 0]} s={[0.018, 0.17, 0.018]} noOl /><TM geo={GEO.capo} c="#e8453b" p={[0.075, 0.36, 0]} s={[0.034, 0.06, 0.034]} /></group>);
/** feijão que espirra da concha: gotas grandes, com sombra */
export const Pingos: React.FC<{ p: V3; u: number; c: string; n?: number }> = ({ p, u, c, n = 7 }) => (u < 0 || u > 0.8 ? null : <Copias geo={GEO.sphL} m="comida" c={c} ms={Array.from({ length: n }, (_, i): [V3, V3, V3] => { const a = i * 2.4, v = 0.5 + 0.5 * rnd(i * 3), k = 0.02 * (0.6 + rnd(i)) * (1 - sm(0.55, 0.8, u)); return [[p[0] + Math.cos(a) * v * 0.5 * u, p[1] + v * 1.7 * u - 3.4 * u * u, p[2] + Math.sin(a) * v * 0.4 * u], [0, 0, 0], [k, k * 1.3, k]]; })} />);
