// A rua de casa de noite, para as cenas 7, 9 e 10 (e para quem voa por cima): o rio de lampiões, a janela laranja da Lia, a cadeira, a luz de lampião na cara das pessoas, as janelas que gritam.
// `RUA5`: zero no meio da pista, em frente à janela dela; x = leste, +z = sul. Casa deles: parede em z −8,4, janela em x 0, porta em x 2,15. Calçada norte z −4,4 a −2,4; calçada sul 2,3 a 4,5 (a cadeira). Plano de voo: sem `lugar`, coordenada do mundo.
import { Seg, TM, Cx } from "./prim5";
import { arte2 } from "../pecas/arte";
import { FilaDeLampioes } from "../pecas/parque/lampiao";
import { CadeiraEm } from "./cozinha5";
import { Caixa } from "../pecas/formas";
import { ParedeFora, VAO_JANELA } from "../pecas/fora/parede";
import { JanelaFora } from "../pecas/fora/janela";
import React from "react";
import * as THREE from "three";
import { GEO, desenho, toonM } from "../v4/malha";

import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { F, Pose, PoseP, World, seq } from "../v4/cena-util";
import { Cam, Ctx } from "../v4/palco";
import { Vivo } from "./vivo5";
import { ParedeVao } from "../v4/quarto";
import { ancora } from "../cidade/mapa";
import { Multidao, Passo } from "../cidade/gente";
import { LIA } from "./gente5";
import type { Def5 } from "./gente5";

export const RUA5 = ancora([-172, 0, -57.6], 0), CAL5 = 0.14; // a calçada nova
/** altura do chão na rua de casa (zero da RUA5): cruzamento 0,15, asfalto 0,02, calçada 0,14, terra 0 (medido por ferramentas/pes.tsx) */
export const piso5 = (x: number, z: number) => (Math.abs(z) > 5.1 ? (z > 0 && x > -1.7 && x < 0.7 ? 0.14 : 0.01) : Math.abs(z) > 2.3 ? 0.15 : mix(0.15, 0.02, cl((x - 1.1) / 0.45)));
type At = (t: number) => { p: Pose; w: World };

// ---------------------------------------------------------------- lampiões aos centos
const haloT = () => desenho("lume5", 1, 1, 128, (g) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); r.addColorStop(0, "rgba(255,226,150,1)"); r.addColorStop(0.16, "rgba(255,186,88,0.62)"); r.addColorStop(0.5, "rgba(255,140,50,0.17)"); r.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); });
/** `pts` = onde está cada lampião agora (null = apagado); `halo` em metros. Um desenho só para todos: serve para mil */
type PLu = { pts: (V3 | null)[]; s?: number; halo?: number; op?: number; /** perto da câmera: lampião de verdade (arte 2) */ cam?: V3; t?: number };
/** na arte 2 os que passam a menos de 14 m da câmera viram lampião de verdade; o resto continua luz */
export const Lumes: React.FC<PLu> = ({ pts, cam, t = 0, ...o }) => { if (!arte2() || !cam) return <LumesVelho pts={pts} {...o} />; const perto = pts.map((p) => !!p && Math.hypot(p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]) < 14); return <><LumesVelho pts={pts.map((p, i) => (perto[i] ? null : p))} {...o} /><FilaDeLampioes q={pts.flatMap((p, i) => (p && perto[i] ? [[p, i, 0, (o.s ?? 1) * 1.05] as [V3, number, number, number]] : []))} t={t} cam={cam} halo={0.9} /></>; };
const LumesVelho: React.FC<PLu> = ({ pts, s = 1, halo = 1.7, op = 1 }) => { const n = pts.length;
  const G = React.useMemo(() => { const g = new THREE.Group(), papel = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.075, 0.075, 0.17, 10), new THREE.MeshBasicMaterial({ color: "#ffe39a", toneMapped: false }), n), tampa = new THREE.InstancedMesh(new THREE.ConeGeometry(0.1, 0.08, 10), new THREE.MeshBasicMaterial({ color: "#8a2f2a" }), n), b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const m = new THREE.PointsMaterial({ map: haloT(), size: 1, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false, fog: false }), P = new THREE.Points(b, m); P.frustumCulled = papel.frustumCulled = tampa.frustumCulled = false; g.add(papel, tampa, P); return { g, papel, tampa, b, m }; }, [n]);
  const M = new THREE.Matrix4(), Z = new THREE.Matrix4().makeScale(0, 0, 0), A = G.b.attributes.position as THREE.BufferAttribute; G.m.size = halo; G.m.opacity = op;
  pts.forEach((p, i) => { if (!p) { G.papel.setMatrixAt(i, Z); G.tampa.setMatrixAt(i, Z); A.setXYZ(i, 0, -500, 0); return; } M.makeScale(s, s, s).setPosition(p[0], p[1], p[2]); G.papel.setMatrixAt(i, M); M.makeScale(s, s, s).setPosition(p[0], p[1] + 0.12 * s, p[2]); G.tampa.setMatrixAt(i, M); A.setXYZ(i, p[0], p[1], p[2]); });
  G.papel.instanceMatrix.needsUpdate = G.tampa.instanceMatrix.needsUpdate = A.needsUpdate = true; return <primitive object={G.g} dispose={null} />; };
/** gente com lampião na mão: `anda` é o da `Multidao`; `lume(i)` = quem leva um (padrão: dois em cada três) */
export const Lampioes: React.FC<{ n: number; t: number; cam: V3; anda: Passo; semente?: number; halo?: number; op?: number; ate?: number; v?: number; lume?: (i: number) => boolean }> = ({ n, t, cam, anda, semente = 0, halo, op, ate, v = 0.01, lume = (i) => i % 3 !== 2 }) => { const pts = Array.from({ length: n }, (_, i): V3 | null => { if (!lume(i)) return null; const a = anda(i, t); return a ? [a.p[0] + 0.34 * Math.sin(a.ry) + 0.24 * Math.cos(a.ry), a.p[1] + 0.86 + 0.05 * Math.sin(t * 2.3 + i) + 0.06 * a.anda * Math.abs(Math.sin(a.fase)), a.p[2] + 0.34 * Math.cos(a.ry) - 0.24 * Math.sin(a.ry)] : null; }); return <><Multidao n={n} t={t} cam={cam} anda={anda} v={v} semente={semente} ate={ate} /><Lumes pts={pts} halo={halo} op={op} cam={cam} t={t} /></>; };
/** caminho de rua por pontos [x, z]: devolve posição e rumo a `s` metros do começo */
export const caminho5 = (P: [number, number][]) => { const c = new THREE.CatmullRomCurve3(P.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal"); c.arcLengthDivisions = 400; const L = c.getLength(); return { L, em: (s: number, lado = 0): { p: V3; ry: number } => { const u = cl(s / L), p = c.getPointAt(u), d = c.getTangentAt(u), k = s < 0 ? s : s > L ? s - L : 0; return { p: [p.x + d.x * k - d.z * lado, 0, p.z + d.z * k + d.x * lado], ry: Math.atan2(d.x, d.z) }; } }; };
/** luz de lampião por perto: `p` = onde; quente, curta */
export const LuzLume: React.FC<{ p: V3[]; k?: number; d?: number; t?: number }> = ({ p, k = 1, d = 5, t = 0 }) => <>{p.map((q, i) => <pointLight key={i} position={q} color="#ffb258" intensity={k * (1 + 0.06 * Math.sin(t * 11 + i * 2))} distance={d} decay={1.2} />)}</>;

// ---------------------------------------------------------------- a janela da Lia
/** encaixe na fachada da casa deles (coordenadas de `RUA5`): luz laranja, a parede da sala e ela de costas, de testa na marca, contando. `bate` = dedos na parede. `semLia` = só a luz */
export const JanelaLia: React.FC<{ t: number; cam: V3; semLia?: boolean; k?: number; vento?: number; porta?: number; q?: number }> = ({ t, cam, semLia, k = 1, vento = 0, porta = 0, q = 420 }) => { const at: At = (u) => ({ p: seq(0, [[0, [F.neutro, { o0: 0, o1: 0, fe: -1, np: 0.12 + 0.03 * Math.sin(u * 5.2), nr: 0.05 * Math.sin(u * 2.6), m0: [0.06, 0.34, 0.42], m1: [0.06, 0.34, 0.42], h0: "aberta", h1: "aberta", tu: vento * (0.3 + 0.3 * Math.sin(u * 15)) }]]]), w: { pos: [0.02, 0.32, -8.72], ry: PI } }); return (<>
  <mesh position={[0, 1.5, -8.86]}><planeGeometry args={[1.5, 1.6]} /><meshBasicMaterial color={new THREE.Color("#ff9a3c").multiplyScalar(1.15 * k)} toneMapped={false} /></mesh><mesh position={[0, 1.95, -8.85]}><circleGeometry args={[0.5, 32]} /><meshBasicMaterial color={new THREE.Color("#ffd98a").multiplyScalar(1.2 * k)} transparent opacity={0.55} toneMapped={false} /></mesh>
  {semLia ? null : <Vivo d={LIA} at={at} t={t} t0={t - 2} cam={cam} q={q} seed={2} lod={1} />}
  <group position={[2.15, 0, -8.4]}><mesh position={[0, 0.975, 0.075]}><planeGeometry args={[0.92 * porta, 1.95]} /><meshBasicMaterial color="#ffd58a" toneMapped={false} /></mesh></group>
  <pointLight position={[0, 1.6, -7.6]} color="#ff9a3c" intensity={5 * k} distance={9} decay={1.3} /></>); };
/** o clarão da janela no chão da rua */
export const PocaDeLuz: React.FC<{ p: V3; s?: [number, number]; op?: number }> = ({ p, s = [3, 4], op = 0.5 }) => <mesh position={p} rotation={[-PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={s} /><meshBasicMaterial map={haloT()} transparent opacity={op} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>;

// ---------------------------------------------------------------- a cadeira de cozinha
/** assento em y 0,46; olha para +z. `tomba` 0..1 = cai para trás */
type Cad5 = { p: V3; ry?: number; tomba?: number };
/** arte 2: é a cadeira dele, da cozinha da casa (a de fórmica), a mesma peça */
const CadeiraNova5: React.FC<Cad5> = ({ p, ry = 0, tomba = 0 }) => <group position={p} rotation={[0, ry, 0]}><group position={[0, 0, -0.2]} rotation={[-tomba * (PI / 2), 0, 0]}><group position={[0, 0, 0.2]} scale={[1.2, 0.46 / 0.3425, 1.2]}><CadeiraEm p={[0, 0, 0]} /></group></group></group>;
export const Cadeira5: React.FC<Cad5> = (p) => (arte2() ? <CadeiraNova5 {...p} /> : <CadeiraVelha5 {...p} />);
const CadeiraVelha5: React.FC<Cad5> = ({ p, ry = 0, tomba = 0 }) => <group position={p} rotation={[0, ry, 0]}><group position={[0, 0, -0.2]} rotation={[-tomba * (PI / 2), 0, 0]}><group position={[0, 0, 0.2]}><Cx s={[0.46, 0.05, 0.44]} p={[0, 0.46, 0]} c="#ffd23f" rd={0.03} />{[[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].map(([x, z], i) => <Seg key={i} a={[x, 0.45, z]} b={[x * 1.08, 0, z * 1.1]} r={0.022} c="#e8785a" />)}{[-0.19, 0.19].map((x) => <Seg key={x} a={[x, 0.45, -0.19]} b={[x, 1.0, -0.25]} r={0.022} c="#e8785a" />)}{[0.66, 0.8, 0.95].map((y) => <Cx key={y} s={[0.4, 0.07, 0.03]} p={[0, y, -0.2 - 0.05 * ((y - 0.45) / 0.55)]} c="#ffd23f" rd={0.012} />)}</group></group></group>;

// ---------------------------------------------------------------- as janelas que gritam
const GRITA = (u: number, i: number): PoseP => ({ ...F.grito, mo: 0.55 + 0.25 * Math.sin(u * 9 + i), m0: [-0.1 + 0.08 * Math.sin(u * 7 + i), 0.12, 0.72], m1: [-0.1 + 0.08 * Math.sin(u * 6 + i * 2), 0.16, 0.72], h0: "aberta", h1: "aberta", ag: 0.1, pit: 0.55, np: -0.08, sweat: 0 });
/** janela pregada numa parede de prédio (olha para +z do grupo): folhas abrem num estouro aos `t0`; dentro, luz e alguém de braços esticados. `u` = segundos do plano */
export const JanelaGrita: React.FC<{ p: V3; ry: number; u: number; t: number; t0?: number; d: Def5; i?: number; cam: V3; s?: number; cor?: string; lod?: number }> = ({ p, ry, u, t, t0 = 0, d, i = 0, cam, s = 1.35, cor = "#38a0a8", lod = 1 }) => { const v = u - t0, ab = v <= 0 ? 0 : ease("back", cl(v / 0.16)), co = Math.cos(ry), si = Math.sin(ry), D: V3 = [cam[0] - p[0], cam[1] - p[1], cam[2] - p[2]], L: V3 = [(D[0] * co - D[2] * si) / s, D[1] / s, (D[0] * si + D[2] * co) / s]; const at: At = (q) => ({ p: seq(q - t + v, [[-1, [F.neutro, { ag: 0 }]], [0.02, [GRITA(q, i)], 0.16, "back"]]), w: { pos: [0, -1.06, mix(-0.6, -0.2, sm(0, 0.18, v))], ry: cl(Math.atan2(L[0], Math.max(0.4, L[2])), -0.7, 0.7) } });
  return <group position={p} rotation={[0, ry, 0]} scale={s}>{v > 0 ? <><mesh position={[0, 0, 0.03]}><planeGeometry args={[1.14, 1.24]} /><meshBasicMaterial color="#ffb552" toneMapped={false} /></mesh><Vivo d={d} at={at} t={t} t0={t - u} cam={L} q={260} seed={i + 3} lod={lod as any} semMola /></> : null}{[-1, 1].map((k) => <Cx key={k} s={[0.1, 1.4, 0.14]} p={[k * 0.62, 0, 0.06]} c="#fff6e6" rd={0.02} />)}{[-1, 1].map((k) => <Cx key={`h${k}`} s={[1.36, 0.1, k < 0 ? 0.3 : 0.14]} p={[0, k * 0.68, k < 0 ? 0.14 : 0.06]} c="#fff6e6" rd={0.02} />)}{[-1, 1].map((k) => <group key={`f${k}`} position={[k * 0.6, 0, 0.13]} rotation={[0, -k * (3.1 - 3.0 * ab), 0]}><Cx s={[0.58, 1.26, 0.05]} p={[k * 0.29, 0, 0]} c={cor} rd={0.02} />{[-0.4, -0.13, 0.13, 0.4].map((y) => <Cx key={y} s={[0.46, 0.09, 0.07]} p={[k * 0.29, y, 0]} c="#ffffff" rd={0.01} noOl />)}</group>)}</group>; };
/** a mesma janela em cheio, sem cidade: parede de ripa de noite. Usa `Filme`: devolve luz e nós */
type JanelaoP = { u: number; t: number; d: Def5; cam: V3; cor: string; folha: string; at: At; i?: number; cabeca?: React.ReactNode; mais?: React.ReactNode; q?: number };
/** arte 2: a janela da peça (TP3), a parede de tábua na cor da casa, um quarto aceso atrás */
const JanelaoNovo: React.FC<JanelaoP> = ({ u, t, d, cam, cor, at, i = 0, cabeca, mais, q = 1100 }) => { const ab = ease("back", cl(u / 0.12)); return <><ParedeFora x0={-5} x1={5} h={5} vaos={[VAO_JANELA]} c={cor} marcas={false} /><Caixa s={[4.4, 3, 0.05]} p={[0, 1.6, -1.6]} m="parede" c={["#ffb06a", "#ff9f7a", "#ffc46a"][i % 3]} /><group position={[[-0.42, 0.44, 0][i % 3], 1.72, -1.56]}><Caixa s={[0.4, 0.5, 0.03]} m="madeira" c="#8f5530" /><Caixa s={[0.31, 0.41, 0.032]} p={[0, 0, 0.003]} m="papel" c={["#7fc8e8", "#ffe08a", "#a8dca0"][i % 3]} /></group><JanelaFora t={t} aberta={ab} luz={1} vazada />
  <Vivo d={d} at={at} t={t} t0={t - u - 1} cam={cam} q={q} seed={i + 3} cabeca={cabeca} />{mais}</>; };
export const Janelao: React.FC<JanelaoP> = (p) => (arte2() ? <JanelaoNovo {...p} /> : <JanelaoVelho {...p} />);
const JanelaoVelho: React.FC<JanelaoP> = ({ u, t, d, cam, cor, folha, at, i = 0, cabeca, mais, q = 1100 }) => { const ab = ease("back", cl(u / 0.12)); return <><ParedeVao x0={-5} x1={5} h={5} z={0} vao={[0, 1.5, 1.4, 1.35]} tipo="ripa" c={cor} /><mesh position={[0, 1.5, -1.2]}><planeGeometry args={[4, 3]} /><meshBasicMaterial color="#ffab4a" toneMapped={false} /></mesh><mesh position={[0.5, 2.0, -1.18]}><circleGeometry args={[0.5, 32]} /><meshBasicMaterial color="#ffe2a0" toneMapped={false} /></mesh>
  <Vivo d={d} at={at} t={t} t0={t - u - 1} cam={cam} q={q} seed={i + 3} cabeca={cabeca} />{mais}
  {[-1, 1].map((k) => <Cx key={k} s={[0.12, 1.55, 0.18]} p={[k * 0.75, 1.5, 0.02]} c="#fff6e6" rd={0.02} />)}{[-1, 1].map((k) => <Cx key={`h${k}`} s={[1.7, 0.12, k < 0 ? 0.4 : 0.18]} p={[0, 1.5 + k * 0.74, k < 0 ? 0.12 : 0.02]} c="#fff6e6" rd={0.02} />)}
  {[-1, 1].map((k) => <group key={`f${k}`} position={[k * 0.74, 1.5, 0.12]} rotation={[0, -k * (3.1 - 3.02 * ab), 0]}><Cx s={[0.7, 1.38, 0.06]} p={[k * 0.35, 0, 0]} c={folha} rd={0.02} />{[-0.45, -0.15, 0.15, 0.45].map((y) => <Cx key={y} s={[0.54, 0.1, 0.085]} p={[k * 0.35, y, 0]} c="#ffffff" rd={0.01} noOl />)}</group>)}</>; };
export const LuzJanelao: React.FC<{ k?: number }> = ({ k = 1 }) => <><hemisphereLight args={["#a9b0ff", "#5a48b0", 1.05 * k]} /><directionalLight position={[2.5, 4, 5]} intensity={0.75 * k} color="#b9c4ff" /><pointLight position={[0, 1.9, -0.5]} color="#ffb352" intensity={3.2} distance={5} decay={1.2} /><pointLight position={[0.5, 0.2, 1.6]} color="#ffb45c" intensity={2.6} distance={4.5} decay={1.2} /></>;
void mix; void rnd; void TM; void GEO; void toonM; void (null as unknown as Cam & Ctx);
