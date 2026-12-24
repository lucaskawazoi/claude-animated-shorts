// TP2 · lugares das cenas 18 e 19: o rio no escuro com o ônibus afundado até o teto, e o ônibus por dentro, meio cheio d'água, com um lampião rosa.
// Medida: a do `Onibus` (origem no chão, no meio da frente; frente em z 0 olhando +z; x ±1,2; z até −8,1). A água de FORA fica em `WA` (o teto sai uns 14 cm); a de DENTRO em `WD` (bolsa de ar).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx } from "../v4/palco";
import { PI, V3, mix, rnd } from "../v4/num";
import { GEO } from "../v4/malha";
import { emis } from "../v4/coisas";
import { Sol } from "../v4/luz";
import { Cidade } from "../cidade/fundo";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import { JZ, Onibus } from "../pecas/parque/onibus";
import { NO_TETO, PlacaSaida, TampaGrande, TampaOnibus } from "./tampa-onibus";
import { Halo, ROSA } from "./fios";
import { SaidaR } from "./tela";

export const WA = 2.74, WD = 1.55, TETO_F = 2.888, EM_CIMA: V3 = [NO_TETO[0], TETO_F - 0.002, NO_TETO[2]];
export const VERM18 = { lata: "#e23b30", faixa: "#ffe9c4", fio: "#ffc21f", teto: "#ffe9c4", remendo: "#c8584a" };

// ---------------- a água que toca música ----------------
type Onda = [number, number, number, number]; // x, z, segundos desde a batida, força
const N_ON = 10, U = { uT: { value: 0 }, uOn: { value: Array.from({ length: N_ON }, () => new THREE.Vector4(0, 0, -1, 0)) }, uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uC: { value: new THREE.Vector3() }, uFio: { value: 0 }, uVib: { value: 0 }, uCx: { value: new THREE.Vector4(0, 0, 0, 0) }, uGl: { value: 0 }, uCid: { value: 0 }, uFu: { value: new THREE.Color() }, uRa: { value: new THREE.Color() }, uCe: { value: new THREE.Color() }, uRo: { value: new THREE.Color(ROSA) } };
let AM: THREE.MeshPhysicalMaterial | null = null;
const aguaM = () => { if (AM) return AM; const m = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.16, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.06, fog: false });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMu;").replace("#include <project_vertex>", "#include <project_vertex>\nvMu = (modelMatrix * vec4(transformed, 1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vMu; uniform float uT, uFio, uVib, uGl, uCid; uniform vec4 uOn[${N_ON}]; uniform vec4 uCx; uniform vec3 uA, uB, uC, uFu, uRa, uCe, uRo;
float hs(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float reta(vec3 o, vec3 d, vec3 a, vec3 b) { vec3 v = b - a, w = o - a; float B = dot(d, v), C = dot(v, v), D = dot(d, w), E = dot(v, w), q = max(C - B * B, 1e-4), t = clamp((E - B * D) / q, 0., 1.); vec3 p = a + v * t; float s = max(dot(p - o, d), 0.); return length(o + d * s - p); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
 vec2 q = vMu.xz; float longe = smoothstep(9., 70., length(vViewPosition)); vec2 ga = vec2(0.); float hh = 0.; vec2 w = q + vec2(1.4 * vn(q * .21 + 7.), 1.8 * vn(q * .17 - vec2(0., uT * .1)));
 for (int i = 0; i < 7; i++) { float k = float(i), a = 1.7 * k * k + .6, f = .55 * pow(1.78, k), A = .1 / pow(1.4, k); vec2 d = normalize(vec2(cos(a), .55 + .8 * abs(sin(a)))); float fa = dot(d, w) * f - uT * (.7 + .42 * k); ga += d * cos(fa) * A; hh += sin(fa) * A; }
 float crista = 0.; for (int i = 0; i < ${N_ON}; i++) { vec4 o = uOn[i]; if (o.z < 0. || o.w < .001) continue; vec2 e = q - o.xy; float r = length(e) + 1e-4, fr = 1.5 * o.z, en = exp(-pow((r - fr) / .34, 2.)) * exp(-o.z * .85) * o.w, fa = (r - fr) * 21.; ga += e / r * cos(fa) * en * .62; crista += en * smoothstep(.55, 1., sin(fa)); }
 /* a corda que vibra põe a água em pé: xadrez de cristas dos dois lados do fio */ vec3 V = uB - uA; vec2 vd = normalize(V.xz + 1e-4), vq = q - uA.xz; float ao_ = dot(vq, vd), ac = dot(vq, vec2(-vd.y, vd.x)), ev = exp(-abs(ac) * 1.5) * uVib; ga += (vd * cos(ao_ * 17.) * cos(ac * 17.) * sin(uT * 26.) + vec2(-vd.y, vd.x) * -sin(ao_ * 17.) * sin(ac * 17.) * sin(uT * 26.)) * ev * .5; crista += ev * smoothstep(.55, .95, abs(sin(ao_ * 17.) * cos(ac * 17.))) * .7;
 ga *= mix(1., .35, longe);
 vec2 ex = abs(q - uCx.xy) - uCx.zw; float sd = uCx.z > 0. ? length(max(ex, 0.)) + min(max(ex.x, ex.y), 0.) : 99.; float ru = vn(q * 3.1 + vec2(uT * .5, -uT * .9)) * .6 + vn(q * 8.1 - vec2(uT * .4, uT * 1.2)) * .4;
 float esp = smoothstep(.5, .6, ru + .5 * smoothstep(.34, .0, sd) - .2) * smoothstep(.42, .05, sd); esp = max(esp, .3 * (1. - longe) * smoothstep(.77, .82, ru + hh * .5));
 vec3 aguaC = mix(uFu, uRa, clamp(.35 + 1.5 * hh, 0., 1.)); vec3 nMu = normalize(vec3(-ga.x, 1., -ga.y)), vi = normalize(vMu - cameraPosition), re = reflect(vi, nMu); re.y = max(re.y, .02); re = normalize(re); float fre = .1 + .9 * pow(1. - max(dot(-vi, nMu), 0.), 3.);
 aguaC = mix(aguaC, uCe, fre * .7); aguaC = mix(aguaC, vec3(.008, .016, .085), longe * .8); float dl = length(vMu - cameraPosition), az = (abs(vi.z) > abs(vi.x) ? vi.x / vi.z : 5. + vi.z / vi.x) * 26.; vec3 cid = vec3(1., .6, .26) * uCid * pow(vn(vec2(az, 1.7)), 6.) * smoothstep(.42, .75, vn(vec2(az * 1.3 + ga.x * 3., dl * .8 - uT * .9))) * smoothstep(9., 30., dl);
 float d1 = min(reta(vMu, re, uA, uB), reta(vMu, re, uB, uC)); vec3 luzFio = uRo * uFio * (1.5 * exp(-d1 * d1 * 900.) + .34 * exp(-d1 * d1 * 30.)) * (.35 + .65 * fre);
 vec3 brilho = uRo * uGl * exp(-max(sd, 0.) * 1.25) * (.55 + .6 * vn(q * 1.7 + uT * .3)) * step(0., sd + .4) + uRo * crista * (.35 * uFio + .5 * uGl);
 diffuseColor.rgb = mix(aguaC, vec3(.78, .84, 1.) * .6, esp * .8);`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .85, esp);")
      .replace("#include <normal_fragment_maps>", "normal = normalize((viewMatrix * vec4(nMu, 0.)).xyz);")
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += (luzFio + brilho + cid) * (1. - .6 * esp) + uCe * .06 * fre;"); };
  m.customProgramCacheKey = () => "agua-18d"; AM = m; return m; };
export type AguaP = { t: number; y: number; x?: [number, number]; z?: [number, number]; ondas?: Onda[]; fio?: V3[]; brilho?: number; vib?: number; caixa?: boolean; glow?: number; dentro?: boolean };
/** água preta com reflexo do fio (`fio` = 2 ou 3 pontos dele), anéis (`ondas`), cristas em pé dos dois lados da corda (`vib`) e a luz rosa que vaza em volta do ônibus (`glow`) */
export const Agua18: React.FC<AguaP> = ({ t, y, x = [-30.8, 30.8], z = [-120, 62], ondas = [], fio, brilho = 1, vib = 0, caixa, glow = 0, dentro }) => { U.uT.value = t; for (let i = 0; i < N_ON; i++) { const o = ondas[i]; U.uOn.value[i].set(...(o ?? [0, 0, -1, 0])); } const F = fio && fio.length > 1 ? fio : null; if (F) { U.uA.value.set(...F[0]); U.uB.value.set(...F[1]); U.uC.value.set(...(F[2] ?? F[1])); if (F.length < 3) U.uC.value.y += 1e-3; } U.uFio.value = F ? brilho : 0; U.uVib.value = F ? vib : 0; U.uGl.value = glow; U.uCx.value.set(0, -4.05, caixa ? 1.05 : 0, 3.92);
  U.uCid.value = dentro ? 0 : 0.55; U.uFu.value.set(dentro ? "#2a1a4a" : "#0c1238"); U.uRa.value.set(dentro ? "#6b2f6a" : "#22346e"); U.uCe.value.set(dentro ? "#a04a86" : "#3b3f86");
  return <mesh rotation={[-PI / 2, 0, 0]} position={[(x[0] + x[1]) / 2, y, (z[0] + z[1]) / 2]} receiveShadow material={aguaM()}><planeGeometry args={[x[1] - x[0], z[1] - z[0], 40, 80]} /></mesh>; };

// ---------------- a luz ----------------
/** luar fraco e frio; o resto é o fio */
export const Lua: React.FC<{ alvo: V3; r?: number; k?: number; dir?: V3; amb?: number; cor?: string; ceu?: string; chao?: string }> = ({ alvo, r = 2.4, k = 0.5, dir = [-0.5, 0.8, 0.45], amb = 1.3, cor = "#dbe2ff", ceu = "#b9c4ff", chao = "#5a54a8" }) => <Sol alvo={alvo} r={r} far={60} dir={dir} cor={cor} i={1.6 * k} amb={amb * k} ceu={ceu} chao={chao} />;
export const Rosa: React.FC<{ p: V3; i?: number; d?: number; c?: string }> = ({ p, i = 1, d = 2.4, c = "#ff9cbf" }) => <pointLight position={p} color={c} intensity={i * 0.8} distance={d} decay={1.3} />;
/** saída comum das duas cenas: preto-azulado, borda fechada */
export const saida = (cam: Cam, luz: React.ReactNode, nos: React.ReactNode, o: Partial<SaidaR> = {}): SaidaR => ({ cam, luz, nos, ao: 0.2, sat: 0.12, contraste: 0.12, vin: 0.42, ...o });

// ---------------- fora ----------------
const EM: V3 = [0, 3 + WA - 0.16, 0], SEM = ["ponte", "transito"];
/** a janela que ficou acesa: a da casa dele (a mesma da cena 16 fica numa margem; aqui é um ponto quente, longe) */
export const JANELA: V3 = [-47, 13.4, -9];
export type ForaP = { agua?: Partial<AguaP>; onibus?: boolean; tampa?: { gira?: number; desce?: number; sem?: boolean; furo?: string } | null; semCidade?: boolean; k?: number; r?: number; alvo?: V3; dir?: V3; amb?: number; luz?: React.ReactNode; janela?: boolean };
/** o ônibus por fora, sem as duas tampas de ventilação do teto (a de z −2,95 cobre a saída de emergência) */
const RESPIRO = ["on-cx0.66,0.09,0.6|0.02", "on-cx0.74,0.04,0.68|0.018"];
/** some com as peças da lista: tira da vista pela camada, que a tela não religa (`visible` ela volta a ligar no quadro seguinte). Vai em linha no `ref`, para valer a cada desenho */
const some = (L: () => THREE.BufferGeometry[]) => (g: THREE.Group | null) => { if (!g) return; const S = new Set(L()); g.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry && S.has(m.geometry)) m.layers.mask = 0; }); };
const semRespiro = some(() => RESPIRO.map((k) => geo(k, () => new THREE.BufferGeometry()))), semBarra = some(() => SOME.map((k) => geo(k, vazia)));
export const Teto18: React.FC<{ t: number }> = ({ t }) => <group ref={(g) => semRespiro(g)}><Onibus t={t} cor={VERM18} luz={0} sem={["bola"]} /></group>;
export const fora = (c: Ctx, cam: Cam, nos: React.ReactNode, o: ForaP & Partial<SaidaR> = {}): SaidaR => { const { agua, onibus, tampa = {}, semCidade, k, r, alvo = cam.l, dir, amb, luz: L, janela = true, ...resto } = o;
  return saida(cam, <><Lua alvo={alvo} r={r} k={k} dir={dir} amb={amb} />{L}</>, <>{semCidade ? <mesh scale={90}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#141a48" side={THREE.BackSide} fog={false} /></mesh> : <Cidade t={c.t} cam={cam.p} luz={0} hora={21} em={EM} sem={SEM} />}{janela && !semCidade ? <><mesh position={JANELA} rotation={[0, PI / 2, 0]} material={emis("#ffd27a")}><planeGeometry args={[0.9, 1.1]} /></mesh><Halo p={JANELA} s={5} cam={cam.p} c="#ffb84a" op={0.5} o={3} /></> : null}
    <Agua18 t={c.t} y={WA} caixa={onibus} {...agua} />{onibus ? <><Teto18 t={c.t} />{tampa ? <TampaOnibus p={EM_CIMA} fora {...tampa} /> : null}</> : null}{nos}</>, resto); };

// ---------------- dentro ----------------
const vazia = () => new THREE.BufferGeometry(), SOME = ["on-tubos", "on-argola", "on-correia", "on-flange", "on-luva", "on-mao"];
const barra = (x: number, z0: number, z1: number) => <Cano key={`${x}${z0}`} pts={[[x, 2.6, z0], [x, 2.36, z0 - 0.09], [x, 2.34, z0 - 0.2], [x, 2.34, z1 + 0.2], [x, 2.36, z1 + 0.09], [x, 2.6, z1]]} d={0.032} m="metalPintado" c="#ffc21f" o={{ gasto: 0.9, sob: "#d8d2c4" }} />;
const Alcas: React.FC<{ t: number }> = ({ t }) => { const ms = [-4.9, -5.36, -5.8, -6.3, -6.75].map((z, i) => [[i % 2 ? 0.34 : -0.34, 2.34, z], [-0.05 * Math.sin(t * 1.6 + i * 1.7), 0, 0.06 * Math.sin(t * 1.2 + i * 2.3)]] as [V3, V3]); return <><Copias geo={geo("on-correia", vazia)} ms={ms} m="couro" c="#7a4630" o={{ gasto: 1 }} /><Copias geo={geo("on-argola", vazia)} ms={ms} m="plasticoBrilho" c="#fbf1dc" o={{ gasto: 0.8, sob: "#d2b48a" }} /></>; };
/** lampião rosa: armação de latão e vidro; pende de `p`, balança pouco, e respira com o canto (`k` 0..1) */
export const Lampiao18: React.FC<{ p: V3; t: number; k?: number; cam: V3; apagado?: number }> = ({ p, t, k = 0, cam, apagado = 0 }) => { const a = 0.07 * Math.sin(t * 1.3), b = 0.05 * Math.sin(t * 0.9 + 1), f = (0.8 + 0.3 * k + 0.05 * Math.sin(t * 17)) * (1 - apagado); return (<group position={p}><group rotation={[b, 0, a]}><Cano pts={[[0, 0, 0], [0, -0.1, 0]]} reto d={0.008} m="latao" c="#d9a63a" /><Torno pts={[[0.012, 0], [0.05, -0.012], [0.078, -0.045], [0.07, -0.052], [0.02, -0.03]]} p={[0, -0.09, 0]} m="latao" c="#e2b04a" o={{ gasto: 0.7 }} traco /><P geo={GEO.sphM} p={[0, -0.215, 0]} s={[0.15, 0.19, 0.15]} m="vidro" c="#ff9cc0" o={{ em: "#ff5a96", ei: apagado > 0.5 ? 0.15 : 1.1 }} traco /><mesh geometry={GEO.sphL} material={emis("#fff0f4")} position={[0, -0.225, 0]} scale={[0.045 * Math.max(0.05, f), 0.085 * Math.max(0.05, f), 0.045 * Math.max(0.05, f)]} /><Torno pts={[[0.06, 0], [0.074, -0.012], [0.074, -0.04], [0.045, -0.062], [0, -0.064]]} p={[0, -0.3, 0]} m="latao" c="#c98f34" o={{ gasto: 0.7 }} traco /><Halo p={[0, -0.22, 0]} s={1.15 * f} cam={[cam[0] - p[0], cam[1] - p[1], cam[2] - p[2]]} c="#ff6fa8" op={0.55} o={5} /></group></group>); };
/** o que boia: lancheira, partitura sem nota, garrafinha, boné, tênis */
const Boia: React.FC<{ t: number; n?: number }> = ({ t }) => { const q = (i: number, x: number, z: number): { p: V3; r: V3 } => ({ p: [x + 0.03 * Math.sin(t * 0.5 + i), WD + 0.012 * Math.sin(t * 1.7 + i * 2), z + 0.04 * Math.sin(t * 0.4 + i * 3)], r: [0.08 * Math.sin(t * 1.5 + i), i * 1.7 + 0.1 * Math.sin(t * 0.3 + i), 0.09 * Math.sin(t * 1.2 + i * 2)] }); const a = q(1, -0.12, -2.55), b = q(2, 0.2, -3.9), d = q(3, -0.18, -1.55), e = q(4, 0.12, -5.0);
  return (<><Caixa s={[0.24, 0.13, 0.17]} rd={0.03} {...a} m="plasticoBrilho" c="#ffd23f" traco /><Caixa s={[0.245, 0.02, 0.175]} rd={0.008} p={[a.p[0], a.p[1] + 0.02, a.p[2]]} r={a.r} m="plasticoBrilho" c="#ff8a3d" /><Caixa s={[0.24, 0.006, 0.3]} rd={0.002} {...b} m="papel" c="#fff4e2" /><group position={d.p} rotation={[PI / 2, d.r[1], 0.1]}><Torno pts={[[0, -0.1], [0.036, -0.098], [0.038, 0.04], [0.018, 0.075], [0.018, 0.1], [0, 0.1]]} m="vidro" c="#9fe8ff" traco /></group><Caixa s={[0.22, 0.006, 0.28]} rd={0.002} {...e} m="papel" c="#ffeecb" /></>); };
export const Vapor: React.FC<{ t: number; n?: number; cam: V3; c?: string }> = ({ t, n = 9, cam, c = "#ff9cc8" }) => <>{Array.from({ length: n }, (_, i) => { const u = (t * 0.07 + rnd(i * 3)) % 1; return <Halo key={i} p={[1.6 * (rnd(i) - 0.5) + 0.12 * Math.sin(t * 0.4 + i), mix(WD + 0.02, 2.5, u), -1.6 - 5 * rnd(i * 7)]} s={0.7 + 0.9 * rnd(i * 5)} cam={cam} c={c} op={0.13 * Math.sin(PI * u)} o={4} />; })}</>;
export type DentroP = { tampa?: { gira?: number; desce?: number; furo?: string } | null; lamp?: V3 | null; canto?: number; agua?: Partial<AguaP>; semTeto?: boolean; sem?: string[]; k?: number; r?: number; dir?: V3; amb?: number; alvo?: V3; luz?: React.ReactNode; escuro?: number; semOnibus?: boolean };
export const Dentro18: React.FC<{ t: number; cam: V3; q: DentroP }> = ({ t, cam, q }) => { const lamp: V3 | null = q.lamp === undefined ? [0.34, 2.33, -2.9] : q.lamp; return (<><mesh scale={40}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color="#10123a" side={THREE.BackSide} fog={false} /></mesh>{q.semOnibus ? null : <group ref={(g) => semBarra(g)}><Onibus t={t} cor={VERM18} luz={0.05} sem={["bola", "motorista", ...(q.sem ?? [])] as any} /></group>}
    {q.semOnibus ? null : <>{[-0.34, 0.34].map((x) => barra(x, -4.42, -7.75))}{([[0.34, JZ(2) - 0.46], [-0.34, JZ(3) - 0.46]] as const).map(([x, z]) => <Cano key={z} pts={[[x, 0.6, z], [x, 2.34, z]]} reto d={0.032} m="metalPintado" c="#ffc21f" o={{ gasto: 0.9, sob: "#d8d2c4" }} />)}<Alcas t={t} /></>}
    {q.tampa === null ? null : <TampaOnibus p={NO_TETO} furo="#1b2560" {...q.tampa} />}<PlacaSaida p={[NO_TETO[0] + 0.52, 2.58, NO_TETO[2] + 0.02]} r={[0.5, 0, 0]} />
    <Agua18 t={t} y={WD} dentro x={[-1.14, 1.14]} z={[-7.95, -0.2]} {...(lamp ? { fio: [[lamp[0], lamp[1] - 0.12, lamp[2]], [lamp[0], lamp[1] - 0.3, lamp[2]]] as V3[], brilho: 1.5 * (1 - (q.escuro ?? 0)) } : {})} {...q.agua} /><Boia t={t} />{lamp ? <><Lampiao18 p={lamp} t={t} k={q.canto} cam={cam} apagado={q.escuro} /><Rosa p={[lamp[0], lamp[1] - 0.25, lamp[2] + 0.1]} i={2.6 * (0.85 + 0.25 * (q.canto ?? 0)) * (1 - (q.escuro ?? 0))} d={4.2} c="#ff9db4" /></> : null}<Vapor t={t} cam={cam} /></>); };
export const dentro = (c: Ctx, cam: Cam, nos: React.ReactNode, o: DentroP & Partial<SaidaR> = {}): SaidaR => { const { tampa, lamp, canto, agua, semTeto, sem, k = 0.42, r = 2, dir = [0.3, 0.55, 0.8], amb = 1.5, alvo = cam.l, luz, escuro, semOnibus, ...resto } = o;
  return saida(cam, <><Sol alvo={alvo} r={r} far={12} dir={dir} cor="#ffe2d2" i={1.5 * k * (1 - 0.6 * (escuro ?? 0))} amb={amb * k * (1 - 0.5 * (escuro ?? 0))} ceu="#d9b6ff" chao="#5a4ab8" />{luz}</>, <><Dentro18 t={c.t} cam={cam.p} q={{ tampa, lamp, canto, agua, sem: [...(sem ?? []), ...(semTeto ? ["teto"] : [])], escuro, semOnibus }} />{nos}</>, resto); };

// ---------------- o corte de brinquedo: o teto fatiado bem na tampa ----------------
/** a laje do teto cortada em z = `z`: chapa de fora, chapa de dentro, vidro no meio com a borda acesa, e a rosca à mostra. `gira` nas duas */
export const Corte18: React.FC<{ z?: number; larg?: number; gira?: number; desce?: number; acende?: number }> = ({ z = NO_TETO[2] + 0.02, larg = 3.4, gira = 0, desce = 0, acende = 0 }) => { const x0 = NO_TETO[0], y0 = NO_TETO[1], R = 0.236, lados = [[-larg / 2, -R], [R, larg / 2]] as const; return (<>
  {lados.map(([a, b]) => { const w = b - a, m = x0 + (a + b) / 2; return <React.Fragment key={a}><Caixa s={[w, 0.03, 0.9]} rd={0.006} p={[m, TETO_F - 0.015, z - 0.45]} m="metalPintado" c="#ffe9c4" o={{ gasto: 0.6 }} /><Caixa s={[w, 0.026, 0.9]} rd={0.006} p={[m, y0 + 0.013, z - 0.45]} m="metalPintado" c="#ffe2b8" /><mesh position={[m, (TETO_F + y0) / 2, z - 0.45]} renderOrder={2}><boxGeometry args={[w, TETO_F - y0 - 0.056, 0.9]} /><meshPhysicalMaterial color="#5a4ac0" transparent opacity={0.42} roughness={0.2} emissive="#4a3ab8" emissiveIntensity={0.35} depthWrite={false} /></mesh>{[TETO_F - 0.032, y0 + 0.028].map((y) => <mesh key={y} position={[m, y, z + 0.003]} material={emis("#ffe6a8")}><boxGeometry args={[w, 0.005, 0.004]} /></mesh>)}</React.Fragment>; })}
  <TampaOnibus p={EM_CIMA} fora gira={gira} desce={desce} /><TampaOnibus p={NO_TETO} sem furo="#ff9cc4" /><group position={[x0, y0 - 0.03 - desce, NO_TETO[2]]} rotation={[PI, -gira, 0]}><TampaGrande /></group>
  <P geo={geo("c18-colar", () => new THREE.CylinderGeometry(0.222, 0.222, TETO_F - y0, 72, 1, true))} p={[x0, (TETO_F + y0) / 2, NO_TETO[2]]} m="vidro" c="#ffc9dd" o={{ em: "#ff6fa8", ei: Math.round(4 * acende) / 4 + 0.25 }} sh={false} /></>); };
/** poça-gota parada em cima da lata */
export const PocaD: React.FC<{ p: V3; s: number }> = ({ p, s }) => <P geo={GEO.sphL} p={p} s={[s, s * 0.3, s]} m="vidro" c="#dfe8ff" sh={false} />;
