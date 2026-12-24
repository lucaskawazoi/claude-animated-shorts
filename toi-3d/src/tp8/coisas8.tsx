// TP8 · objetos da Lia (o que ela segurava com você): a cabana de cobertor, os óculos de natação, a toalha. E a régua de altura na parede.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { edreT } from "../v4/quarto";
import { Halo } from "../v4/coisas";
import { Def } from "../v4/atuar";
import { Preso } from "../elenco/objetos-adultos";
import type { At } from "./util8";
import { arte2 } from "../pecas/arte";
import { Cabana2, Lanterna2, OculosNat2, ReguaAltura2, ToalhaDobrada2, Travesseiro2, toalha2M } from "./miudos-arte";

const grade = (f: (u: number, v: number) => V3, uv: (u: number, v: number) => [number, number], N: number, M: number) => { const P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { P.push(...f(i / N, j / M)); U.push(...uv(i / N, j / M)); if (i < N && j < M) { const q = j * (N + 1) + i; I.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
/** pano recalculado a cada quadro (poucos pontos): solta a malha velha sozinho */
const Pano: React.FC<{ f: (u: number, v: number) => V3; uv?: (u: number, v: number) => [number, number]; N?: number; M?: number; mat: THREE.Material; c?: string; ol?: number }> = ({ f, uv = (u, v) => [u, 1 - v], N = 28, M = 16, mat, c = "#ffffff", ol = 0.9 }) => { const g = grade(f, uv, N, M); React.useEffect(() => () => g.dispose()); return <TM geo={g} c={c} mat={mat} ol={ol} />; };

// ---------------- a cabana: um cobertor em cima de um varal, a boca virada para +z. 1,7 m de largura, 1,15 de altura, 1,3 de fundo
/** `luz` 0..1 = a lanterna lá dentro (o pano brilha); `vento` 0..1; `caida` 0..1 = o pano murcho (ninguém dentro) */
export const Cabana: typeof CabanaV = (p) => (arte2() ? <Cabana2 {...p} /> : <CabanaV {...p} />);
const CabanaV: React.FC<{ p: V3; ry?: number; t: number; luz?: number; cam: V3; vento?: number; s?: number; caida?: number; children?: React.ReactNode }> = ({ p, ry = 0, t, luz = 1, cam, vento = 0.2, s = 1, caida = 0, children }) => { const H = 1.15 - 0.25 * caida, W = 0.86, D = 1.3, m = toonM("#ffffff", "body", edreT(), { side: THREE.DoubleSide, em: "#ffb45a", ei: 0.38 * luz }), b = 0.02 * vento * Math.sin(t * 2.1);
  return <group position={p} rotation={[0, ry, 0]} scale={s}><Seg a={[0, H - 0.012, -D - 0.25]} b={[0, H - 0.012, 0.28]} r={0.02} c="#c98a4c" />{[-1, 1].map((k) => <Pano key={k} mat={m} N={20} M={18} f={(u, v) => { const z = 0.06 - u * D, x = k * (W * v ** 0.92 + 0.03 * Math.sin(u * 9 + v * 2) * v + b * v), saia = v > 0.9 ? (v - 0.9) * 2.2 : 0; return [x + k * saia * 0.4, Math.max(0.012, H * (1 - v ** 1.12) - 0.05 * Math.sin(PI * v) + 0.02 * Math.sin(u * 14) * v * (1 - v)), z]; }} uv={(u, v) => [0.5 + k * 0.5 * v, u * 0.9]} />)}
    <Pano mat={m} N={14} M={14} f={(u, v) => { const w = W * v ** 0.92; return [(u - 0.5) * 2 * w, Math.max(0.012, H * (1 - v ** 1.12)), 0.06 - D - 0.02 * Math.sin(u * 16) * v]; }} />
    <mesh position={[0, 0.012, -D / 2]} rotation={[-PI / 2, 0, 0]} material={toonM("#ff8fc0", "soft")} receiveShadow><planeGeometry args={[1.5, D]} /></mesh>{luz > 0.02 ? <><pointLight position={[0, 0.62, -0.35]} color="#ffc06a" intensity={2.6 * luz} distance={2.6} /><Halo p={[0, 0.45, -0.7]} s={1.6} c="#ffb45a" op={0.45 * luz} cam={[cam[0], cam[1], cam[2]]} /></> : null}{children}</group>; };
export const Lanterna8: typeof Lanterna8V = (p) => (arte2() ? <Lanterna2 {...p} /> : <Lanterna8V {...p} />);
const Lanterna8V: React.FC<{ p: V3; r?: V3; s?: number; on?: number }> = ({ p, r, s = 1, on = 1 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#e2352f" p={[0, 0.06, 0]} s={[0.055, 0.12, 0.055]} /><TM geo={GEO.cone} c="#ffd23f" p={[0, 0.145, 0]} r={[PI, 0, 0]} s={[0.1, 0.07, 0.1]} /><mesh position={[0, 0.181, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.044, 24]} /><meshBasicMaterial color={on > 0.3 ? "#fff6cf" : "#8d93b8"} toneMapped={false} /></mesh></group>;
export const Travesseiro8: typeof Travesseiro8V = (p) => (arte2() ? <Travesseiro2 {...p} /> : <Travesseiro8V {...p} />);
const Travesseiro8V: React.FC<{ p: V3; r?: V3; s?: number; c?: string; amassa?: number }> = ({ p, r, s = 1, c = "#fffaf2", amassa = 0 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.capo} c={c} r={[0, 0, PI / 2]} s={[0.17 * (1 - 0.3 * amassa), 0.27, 0.34]} /></group>;

// ---------------- óculos de natação e touca (no espaço da cabeça: passa em `cabeca` do Vivo)
/** `alto` 0 = nos olhos, 1 = na testa */
export const OculosNat: typeof OculosNatV = (p) => (arte2() ? <OculosNat2 {...p} /> : <OculosNatV {...p} />);
const OculosNatV: React.FC<{ alto?: number; c?: string }> = ({ alto = 0, c = "#38c0a8" }) => <group position={[0, 0.02 + 0.24 * alto, -0.06 * alto]} rotation={[-0.38 * alto, 0, 0]}>{[-1, 1].map((k) => <group key={k} position={[k * 0.19, 0.03, 0.47]} rotation={[0, k * 0.36, 0]}><TM geo={GEO.tor} c={c} s={[0.31, 0.27, 0.6]} /><mesh position={[0, 0, 0.012]}><circleGeometry args={[0.14, 28]} /><meshBasicMaterial color="#bff2ff" transparent opacity={0.34} depthWrite={false} /></mesh></group>)}<Seg a={[-0.06, 0.05, 0.53]} b={[0.06, 0.05, 0.53]} r={0.022} c={c} />{[-1, 1].map((k) => <Seg key={k} a={[k * 0.33, 0.04, 0.41]} b={[k * 0.515, 0.05, 0.0]} r={0.024} c={INK} noOl />)}</group>;

// ---------------- a toalha
const toalhaT = () => desenho("tp8-toalha", 1.3, 1.1, 300, (g: G) => { g.fillStyle = "#ff9f43"; g.fillRect(-0.65, -0.55, 1.3, 1.1); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#ffd98a" : "#ff8a5c"; g.fillRect(-0.65, -0.55 + i * 0.2 + 0.04, 1.3, 0.09); } for (let i = 0; i < 900; i++) { g.fillStyle = rnd(i) > 0.5 ? "rgba(255,255,255,0.22)" : "rgba(150,60,20,0.14)"; g.fillRect(-0.65 + 1.3 * rnd(i * 3), -0.55 + 1.1 * rnd(i * 7), 0.012, 0.008); } });
export const toalhaM = (): THREE.Material => arte2() ? toalha2M() : toonM("#ffffff", "body", toalhaT(), { side: THREE.DoubleSide });
/** aberta entre duas mãos: `a`/`b` = os cantos de cima, no mundo; cai `alt` metros; `barriga` = quanto o pano arqueia para a frente (`frente` = direção) */
export const ToalhaAberta: React.FC<{ a: V3; b: V3; alt?: number; t: number; sobra?: number; barriga?: number; frente?: V3 }> = ({ a, b, alt = 0.8, t, sobra = 0.12, barriga = 0.1, frente = [0, 0, -1] }) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return <Pano mat={toalhaM()} N={26} M={18} f={(u, v) => { const q = (u - 0.5) * (1 + (2 * sobra) / L) + 0.5, cai = 0.09 * Math.sin(PI * cl(q)), w = (barriga * Math.sin(PI * cl(q)) + 0.02 * Math.sin(u * 15 + t * 1.8) * v) * (0.3 + 0.7 * v); return [mix(a[0], b[0], q) + w * frente[0], mix(a[1], b[1], q) - cai * (1 - v) - alt * v - 0.03 * Math.abs(q - 0.5) * v, mix(a[2], b[2], q) + w * frente[2]]; }} />; };
/** enrolada em quem está de pé: do ombro `y1` ao joelho `y0`, aberta na frente por uma fresta. `aperta` 0..1 = ela esfrega */
export const ToalhaEnrolada: React.FC<{ p: V3; ry?: number; t: number; y0?: number; y1?: number; r?: number; aperta?: number }> = ({ p, ry = 0, t, y0 = 0.2, y1 = 0.78, r = 0.27, aperta = 0 }) => <group position={p} rotation={[0, ry, 0]}><Pano mat={toalhaM()} N={44} M={16} f={(u, v) => { const a = PI - u * 2 * PI, R = mix(r * 0.62, r, sm(0, 0.34, v)) * (1 + 0.1 * v) + 0.013 * Math.sin(a * 9 + 1) * v + 0.02 * aperta * Math.sin(t * 24 + a * 2); return [Math.sin(a) * R, mix(y1, y0, v) + 0.02 * Math.cos(a * 2), Math.cos(a) * R * 0.94]; }} uv={(u, v) => [u, 1 - v * 0.9]} /></group>;
/** dobrada, para segurar no peito */
export const ToalhaDobrada: typeof ToalhaDobradaV = (p) => (arte2() ? <ToalhaDobrada2 {...p} /> : <ToalhaDobradaV {...p} />);
const ToalhaDobradaV: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}>{[0, 1, 2].map((i) => <Cx key={i} s={[0.32 - 0.01 * i, 0.045, 0.22]} p={[0, 0.045 * i, 0]} c={["#ff9f43", "#ffd98a", "#ff8a5c"][i]} rd={0.02} ol={0.8} />)}</group>;

// ---------------- a régua da parede: riscos de altura com duas carinhas, sem número
export const ReguaAltura: typeof ReguaAlturaV = (p) => (arte2() ? <ReguaAltura2 {...p} /> : <ReguaAlturaV {...p} />);
const ReguaAlturaV: React.FC<{ p: V3; ry?: number; a: number; b: number }> = ({ p, ry = 0, a, b }) => <group position={p} rotation={[0, ry, 0]}><Cx s={[0.15, 1.5, 0.02]} p={[0, 0.78, 0]} c="#ffd98a" rd={0.01} ol={0.7} />{Array.from({ length: 14 }, (_, i) => <Cx key={i} s={[i % 5 ? 0.05 : 0.1, 0.008, 0.004]} p={[i % 5 ? -0.045 : -0.02, 0.12 + i * 0.1, 0.013]} c="#a8622c" rd={0.001} noOl />)}{([[a, "#ff9f43"], [b, "#ff8fc0"]] as const).map(([y, c], i) => <React.Fragment key={i}>{[0, 1, 2].map((n) => <Cx key={n} s={[0.13, 0.014, 0.004]} p={[0.0, y - n * (0.055 + 0.01 * n), 0.014]} c={c} rd={0.001} noOl />)}<TM geo={GEO.sph} c={c} p={[0.1, y, 0.012]} s={[0.05, 0.05, 0.015]} ol={0.6} /></React.Fragment>)}</group>;

/** acessório preso à cabeça de quem não aceita `cabeca` (mãe, avó): desenha no espaço da cabeça */
export const NaCabeca: React.FC<{ d: Def; at: At; t: number; seed?: number; vida?: number; children: React.ReactNode }> = ({ d, at, t, seed, vida, children }) => <Preso d={d} at={at} t={t} seed={seed} vida={vida}>{(j) => <group position={j.head} quaternion={j.qh} scale={d.headK}>{children}</group>}</Preso>;
/** risco de vapor de sono («zzz» sem letra): três bolhinhas subindo */
export const Sono: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => <>{[0, 1, 2].map((i) => { const u = (t * 0.32 + i / 3) % 1; return <mesh key={i} position={[p[0] + 0.12 * s * u + 0.03 * Math.sin(u * 9), p[1] + 0.4 * s * u, p[2]]} scale={s * (0.03 + 0.06 * u)}><sphereGeometry args={[0.5, 18, 14]} /><meshBasicMaterial color="#cfe0ff" transparent opacity={0.75 * (1 - u) * Math.min(1, u * 6)} depthWrite={false} /></mesh>; })}</>;
void Traco;
