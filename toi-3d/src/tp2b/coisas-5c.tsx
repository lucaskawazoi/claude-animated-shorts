// TP2 · objetos da cena 5c (a casa): a pirâmide de carne em dado, o prato coberto da mãe, o novelo no bolso da avó, o garfo que ele entorta sem querer e os dois nós do tênis (o fio da mãe).
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, ease, mix, mix3, rnd, sm } from "../v4/num";
import { GEO, TM, Traco, desenho, useTubo } from "../v4/malha";
import { mat } from "../pecas/materia";
import { PedacoCarne, PratoJantar } from "../pecas/cozinha/prato";
import { Halo } from "./fios";

const v = (a: V3) => new THREE.Vector3(...a);
// ---------------- a carne ----------------
const CAMADAS = [4, 3, 2, 1], PASSO = 0.0445;
/** lugar do dado `i` na pirâmide 4×4, 3×3, 2×2, 1 (30 dados) */
export const dado = (i: number): V3 => { let k = i, h = 0; while (h < 3 && k >= CAMADAS[h] ** 2) { k -= CAMADAS[h] ** 2; h++; } const n = CAMADAS[h]; return [((k % n) - (n - 1) / 2) * PASSO, 0.006 + h * 0.036, (Math.floor(k / n) - (n - 1) / 2) * PASSO]; };
/** pirâmide com `n` dados (até 30; a parte quebrada é o dado que ainda está no ar, vindo de `de`) */
export const Piramide: React.FC<{ p: V3; n: number; de?: V3; giro?: number }> = ({ p, n, de = [-0.34, 0.03, 0.2], giro = 0.12 }) => { const N = Math.min(30, Math.floor(n)), f = n - N, a = N < 30 ? dado(N) : null, e = ease("sm", f), q = a ? mix3(de, a, e) : null; return (<group position={p} rotation={[0, giro, 0]}>{Array.from({ length: N }, (_, i) => <PedacoCarne key={i} p={dado(i)} r={[0, 0.12 * (rnd(i * 3) - 0.5) + (i % 4) * (PI / 2), 0]} s={1.42} i={i} />)}{q && f > 0.02 ? <PedacoCarne key="ar" p={[q[0], q[1] + 0.13 * Math.sin(PI * e), q[2]]} r={[4 * e, 1, 3 * e]} s={1.42} i={N} /> : null}</group>); };
/** batata em cubinho, a mesma mania */
export const Cubinhos: React.FC<{ p: V3; n: number }> = ({ p, n }) => (<group position={p}>{Array.from({ length: Math.floor(n) }, (_, i) => <mesh key={i} geometry={cubG()} material={mat("comida", ["#ffe08a", "#ffd86e", "#ffe9a8"][i % 3], { cf: 0.4 })} position={[(i % 5) * 0.034 - 0.068 + 0.006 * rnd(i), 0.013 + 0.024 * Math.floor(i / 15), (Math.floor(i / 5) % 3) * 0.034 - 0.034 + 0.006 * rnd(i * 3)]} rotation={[0, 0.5 * (rnd(i * 7) - 0.5), 0]} scale={0.027} castShadow receiveShadow />)}</group>);
let cub: THREE.BufferGeometry | null = null; const cubG = () => (cub ??= new THREE.BoxGeometry(1, 0.9, 1, 1, 1, 1));

// ---------------- o prato coberto ----------------
const xadrezT = () => desenho("5c-pano", 1, 1, 256, (g) => { g.fillStyle = "#fffaf0"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(77,74,148,0.42)"; for (let i = 0; i < 5; i++) { g.fillRect(-0.5 + i * 0.2, -0.5, 0.1, 1); g.fillRect(-0.5, -0.5 + i * 0.2, 1, 0.1); } g.fillStyle = "#ee8240"; g.fillRect(-0.5, -0.5, 1, 0.022); g.fillRect(-0.5, 0.478, 1, 0.022); g.fillRect(-0.5, -0.5, 0.022, 1); g.fillRect(0.478, -0.5, 0.022, 1); });
const panoG = () => { const g = new THREE.PlaneGeometry(1, 1, 44, 44); g.rotateX(-PI / 2); const P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i) * 0.4, z = P.getZ(i) * 0.4, r = Math.hypot(x, z), a = Math.atan2(z, x), cai = sm(0.125, 0.175, r); P.setXYZ(i, x * (1 - 0.06 * cai), mix(0.066 + 0.012 * Math.sin(x * 40) * Math.sin(z * 30) * 0.4 + 0.02 * Math.exp(-r * r * 160), 0.006 + 0.012 * Math.abs(Math.sin(a * 5)), cai), z * (1 - 0.06 * cai)); } g.computeVertexNormals(); return g; };
let pg: THREE.BufferGeometry | null = null;
/** o prato da mãe, guardado embaixo do pano xadrez */
export const PratoCoberto: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0.25 }) => (<group><PratoJantar p={p} vazio /><group position={p} rotation={[0, ry, 0]}><mesh geometry={(pg ??= panoG())} material={mat("algodao", "#ffffff", { map: xadrezT(), lado: THREE.DoubleSide })} castShadow receiveShadow /></group></group>);

// ---------------- o novelo ----------------
/** novelo de lã com a ponta solta. Diâmetro 1 → use `s` */
export const Novelo: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 0.12, c = "#ff8f4a" }) => (<group position={p} scale={s}><TM geo={GEO.sphM} c={c} mat={mat("moletom", c)} s={0.94} ol={0.6} />{Array.from({ length: 13 }, (_, i) => <mesh key={i} geometry={GEO.torF} material={mat("corda", i % 3 ? c : "#ffb27a")} rotation={[rnd(i * 3) * 3, rnd(i * 5) * 3, rnd(i * 7) * 3]} scale={[0.96 + 0.05 * rnd(i), 0.96 + 0.05 * rnd(i * 2), 1.15]} castShadow />)}</group>);

// ---------------- o garfo que entorta ----------------
/** garfo de mesa, cabo vermelho; `torto` 0 reto … 1 dobrado feito cabide. Origem = onde a mão segura; aponta para +y */
export const GarfoTorto: React.FC<{ p: V3; r?: V3; torto: number; s?: number }> = ({ p, r, torto, s = 1 }) => { const tb = useTubo(12, 10), A = 1.75 * torto, P = Array.from({ length: 12 }, (_, i) => { const u = i / 11, a = A * u; return new THREE.Vector3(A > 0.02 ? (0.13 * (1 - Math.cos(a))) / A : 0, A > 0.02 ? (0.13 * Math.sin(a)) / A : 0.13 * u, 0); }), e = P[11]; return (<group position={p} rotation={r} scale={s}><TM geo={GEO.capo} c="#e0463c" p={[0, -0.035, 0]} s={[0.017, 0.05, 0.013]} /><mesh geometry={tb.set(P, () => [0.0045, 0.0032], new THREE.Vector3(0, 0, 1))} material={mat("aluminio", "#dfe4ee")} castShadow /><group position={[e.x, e.y, e.z]} rotation={[0, 0, -A]}><mesh geometry={GEO.sphL} material={mat("aluminio", "#dfe4ee")} position={[0, 0.012, 0]} scale={[0.03, 0.034, 0.008]} castShadow />{[-0.0108, -0.0036, 0.0036, 0.0108].map((x) => <mesh key={x} geometry={GEO.capo} material={mat("aluminio", "#dfe4ee")} position={[x, 0.042, 0]} scale={[0.0048, 0.024, 0.0048]} castShadow />)}</group></group>); };

// ---------------- os dois nós ----------------
const CAD = "#ffb52e";
/** cadarço por uma lista de pontos, grosso como cordão de botina */
const Cadarco: React.FC<{ P: V3[]; r?: number }> = ({ P, r = 0.0062 }) => { const n = 34, tb = useTubo(n, 9), C = new THREE.CatmullRomCurve3(P.map(v), false, "centripetal"); return <TM geo={tb.set(C.getPoints(n - 1), () => [r * 1.18, r * 0.86], new THREE.Vector3(0, 1, 0))} c={CAD} mat={mat("corda", CAD)} ol={0.5} />; };
/** caminho da alça do laço: sai do nó, dá a volta e retorna; `k` = tamanho, `s` = lado */
const alca = (s: number, k: number, y: number): V3[] => [[0.004 * s, y, 0.002], [0.022 * s * k, y + 0.02 * k, 0.012 * k], [0.06 * s * k, y + 0.034 * k, 0.016 * k], [0.083 * s * k, y + 0.012 * k, 0.012 * k], [0.064 * s * k, y - 0.006 * k, 0.028 * k], [0.026 * s * k, y - 0.001, 0.014 * k], [0.004 * s, y, 0.006]];
const ponta = (s: number, k: number, y: number, t: number): V3[] => [[0, y, 0.004], [0.016 * s, y + 0.004, 0.03 * k], [0.034 * s, y - 0.016 * k, 0.062 * k], [0.052 * s + 0.004 * Math.sin(t * 5), y - 0.045 * k, 0.082 * k]];
/** o trajeto do brilho: entra por uma ponta, corre a alça e some no nó */
export const trajeto = (u: number): V3 => { const C = new THREE.CatmullRomCurve3([...ponta(1, 1, 0.012, 0).reverse(), ...alca(1, 1, 0.012), ...alca(-1, 1, 0.012)].map(v), false, "centripetal"), q = C.getPointAt(cl(u)); return [q.x, q.y, q.z]; };
/** o laço em cima do tênis. `um` = primeiro nó (cruza e aperta), `dois` = o laço de cima, `puxa` = o tranco final; `brilho` 0..1 = onde está a luz que corre pelo cadarço (fora disso, null) */
export const DoisNos: React.FC<{ p: V3; ry?: number; rx?: number; s?: number; um: number; dois: number; puxa?: number; t: number; brilho?: number | null; cam: V3 }> = ({ p, ry = 0, rx = 0.35, s = 1, um, dois, puxa = 0, t, brilho = null, cam }) => { const k1 = ease("back", cl(um)), k2 = ease("back", cl(dois)), kk = 1 - 0.12 * puxa, q = brilho === null ? null : trajeto(brilho), Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0, "YXZ")), w = q ? v(q).multiplyScalar(s).applyQuaternion(Q).add(v(p)) : null; return (<><group position={p} rotation={new THREE.Euler(rx, ry, 0, "YXZ")} scale={s}><Traco.Provider value={0.0028}>
  {/* as três voltas nos ilhoses */}{[0, 1, 2].map((i) => <Cadarco key={i} P={[[-0.036, -0.012 - 0.005 * i, 0.02 + 0.024 * i], [0, 0.002 - 0.004 * i, 0.026 + 0.024 * i], [0.036, -0.012 - 0.005 * i, 0.032 + 0.024 * i]]} r={0.0052} />)}
  {um > 0.02 ? <><Cadarco P={[[-0.03, -0.004, 0.004], [-0.012, 0.008 * k1, -0.002], [0.004, 0.012 * k1, 0.006], [0.018, 0.004, 0.002], [0.032, -0.006, 0.006]]} /><Cadarco P={[[0.03, -0.004, 0.0], [0.012, 0.007 * k1, 0.008], [-0.004, 0.013 * k1, 0.0], [-0.018, 0.004, 0.006], [-0.032, -0.006, 0.002]]} /><TM geo={GEO.sphL} c={CAD} mat={mat("corda", CAD)} p={[0, 0.007, 0.003]} s={[0.024 * k1, 0.017 * k1, 0.019 * k1]} ol={0.5} /></> : null}
  {um > 0.5 && dois < 0.3 ? [-1, 1].map((a) => <Cadarco key={a} P={ponta(a, 1.1, 0.01, t)} />) : null}
  {dois > 0.02 ? <>{[-1, 1].map((a) => <React.Fragment key={a}><Cadarco P={alca(a, Math.max(0.05, k2) * kk, 0.014)} /><Cadarco P={ponta(a, 0.9 + 0.15 * puxa, 0.012, t)} /></React.Fragment>)}<TM geo={GEO.sphL} c={CAD} mat={mat("corda", CAD)} p={[0, 0.017, 0.005]} r={[0, 0.3, 0.1]} s={[0.027 * k2, 0.022 * k2, 0.024 * k2]} ol={0.5} /></> : null}</Traco.Provider></group>
  {w ? <><Halo p={[w.x, w.y, w.z]} s={0.085 * s} cam={cam} c="#fff0b0" op={0.95} o={14} /><Halo p={[w.x, w.y, w.z]} s={0.2 * s} cam={cam} c="#ffcf3a" op={0.45} o={13} /></> : null}</>); };
