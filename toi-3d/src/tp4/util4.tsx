// O que toda cena do TP4 usa: atalhos de plano, a cidade sem trânsito (a noite da virada), luz de cara, boca de gente e a descida da manada.
import React from "react";
import * as THREE from "three";
import { Ctx, Cam } from "../v4/palco";
import { Def, Pose, World, solve } from "../v4/atuar";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import { Base } from "../cidade/Cidade";
import { Alguem as AlguemC } from "../cidade/gente";
import { Fixo } from "../cidade/malhas";
import { LuzDeRua } from "../cidade/noite";
import { LUGARES } from "../cidade/lugares/indice";
import { RUAS, pisoAv } from "../cidade/mapa";
import { desenho } from "../v4/malha";
import type { Plano4, Rua, Saida4 } from "./Ep";
import { correnteza } from "./manada";
import { Fogo, salva } from "./fogos";

export type S = { p: Pose; w: World };
export type At = (T: number) => S;
/** escreve a atuação em segundos desde o corte; devolve no relógio do filme (é o que `Alguem` e `Vivo` recebem) */
/** o olho chega 3 quadros antes da cabeça e a sobrancelha 1,5 (JEITO.md, regra 1): vale para todo mundo do filme */
export const L = (c: Ctx, f: (u: number) => S): At => (T) => { const u = T - (c.t - c.tt), s = f(u), o = f(u + 0.12).p, b = f(u + 0.06).p; return { ...s, p: { ...s.p, gx: o.gx, gy: o.gy, b0: b.b0, b1: b.b1 } }; };
/** câmera viva para plano que estava parado (medido no filme pronto, `tela-viva.py` < 35%): [volta na mira em rad/s, chega perto em fração por segundo, começo em segundos]. A mira longe conta como 10 m */
const ANDA: Record<string, [number, number, number?]> = {"5.5b": [0.045, 0.045], "6.13b": [-0.03, 0.012], "7.4g": [0.045, 0.045], "8.1": [0.045, 0.045], "8.4": [0.035, 0.02], "8.7": [0.045, 0.045], "8.11": [0.045, 0.045], "8.15": [0.045, 0.045], "8.18": [0.045, 0.03], "8.20": [0.045, 0.045], "9.3": [0.045, 0.045], "9.6b": [0.045, 0.045], "10.3": [0.045, 0.045], "10.6b": [0.045, 0.045], "10.18": [0.045, 0.045], "10.20b": [0.045, 0.045], "11.19": [0.045, 0.045], "12.9e": [0.045, 0.045], "14.23": [0.045, 0.045], "17.12": [0.045, 0.045], "17.13d": [0.045, 0.045], "17.15": [0.045, 0.03], "17.17": [0.045, 0.045], "17.22": [0.04, 0.02], "7.0m": [-0.045, 0.045], "7.1": [-0.045, 0.045], "7.2b": [-0.045, 0.045], "7.9": [-0.045, 0.045], "8.3": [-0.045, 0.045], "8.5": [-0.045, 0.045], "8.6": [-0.045, 0.045], "8.8": [-0.045, 0.045], "8.9": [-0.045, 0.045], "8.13": [-0.045, 0.045], "8.14": [-0.045, 0.045], "8.17": [-0.045, 0.045], "8.19": [-0.045, 0.045], "8.19b": [-0.045, 0.045], "8.20b": [-0.045, 0.045], "9.5b": [-0.045, 0.045], "10.1": [-0.045, 0.045], "10.6": [-0.045, 0.045], "10.7": [-0.045, 0.045], "10.18b": [-0.045, 0.045], "12.9": [-0.045, 0.045], "14.14b": [-0.045, 0.045], "17.13b": [-0.045, 0.045], "17.14": [-0.045, 0.045], "17.16": [-0.045, 0.045], "17.19": [-0.045, 0.02], "18.4": [-0.045, 0.045], "8.2": [0.035, 0.035], "12.4": [0.035, 0.035], "9.4": [-0.03, 0.045], "8.3b": [0.012, 0.012], "10.2c": [0.03, 0.05], "10.11": [0.012, 0.03], "10.12": [0.012, 0.03, 2.44], "10.10": [0.03, 0.03], "10.19": [0.03, 0.045], "10.20": [0.03, 0.045], "11.15": [0.04, 0.04, -3.2], "13.3": [0, 0.05], "14.24": [-0.03, 0.03], "17.8": [-0.035, 0.035]};
const anda = (s: Saida4, [g, z, u0 = 0]: [number, number, number?], tt: number): Saida4 => { const { p, l } = s.cam, u = tt + u0, D = [0, 1, 2].map((i) => l[i] - p[i]), r = Math.hypot(...D), m = Math.min(1, 10 / r), a = g * u, k = 1 - z * u, gira = (v: number[]): V3 => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], v[2] * Math.cos(a) - v[0] * Math.sin(a)], q = D.map((d, i) => p[i] + d * m), e = gira(D), n = [0, 1, 2].map((i) => q[i] - e[i] * m * k) as V3; return { ...s, cam: { ...s.cam, p: n, l: [n[0] + e[0], n[1] + e[1], n[2] + e[2]] } }; };
export const pl = (id: string, t0: number, f: Plano4["f"]): Plano4 => ({ id: `q${id}`, t0, f: ANDA[id] ? (c) => anda(f(c), ANDA[id], c.tt) : f });
/** plano na rua da cidade. `o.sombra`: onde está a ação e o raio nítido */
export const naRua = (cam: Cam, nos: React.ReactNode, o: Omit<Partial<Saida4>, "rua"> & { hora?: number; rua?: Partial<Rua> } = {}): Saida4 => { const { hora = VIRADA, rua, ...r } = o; return { cam, nos, ...r, rua: { hora, ...rua } }; };
export const VIRADA = 23.9;

/** a cidade parada: tudo o que é construído, sem carro andando nem passante. `vivos` = lugares cuja gente entra */
export const CidadeQuieta: React.FC<{ cam: V3; t: number; hora?: number; noite?: number; vivos?: string[]; sem?: string[] }> = ({ cam, t, hora = VIRADA, noite = 1, vivos = [], sem = [] }) => (<><Base cam={cam} /><LuzDeRua cam={cam} noite={noite} />
  {LUGARES.filter((l) => !sem.includes(l.nome)).map((l) => <React.Fragment key={l.nome}>{l.fixo ? <Fixo nome={`l-${l.nome}`} f={l.fixo} cam={cam} /> : null}{l.Vivo && vivos.includes(l.nome) && Math.hypot(cam[0] - l.centro[0], cam[1] - l.centro[1], cam[2] - l.centro[2]) < l.raio ? <l.Vivo cam={cam} t={t} hora={hora} noite={noite} desde={() => -99} marcas={["ep1"]} /> : null}</React.Fragment>)}</>);

/** luz de frente, sem sombra: tira o rosto do azul. `de` = de onde vem, `a` = para onde */
export const LuzCara: React.FC<{ de: V3; a: V3; c?: string; k?: number }> = ({ de, a, c = "#ffe2bd", k = 1 }) => { const l = React.useMemo(() => new THREE.DirectionalLight(), []); l.color.set(c); l.intensity = k; l.position.set(...de); l.target.position.set(...a); l.target.updateMatrixWorld(); return <><primitive object={l} /><primitive object={l.target} /></>; };

/** ponto preso à cabeça (espaço da cabeça: raio 0,5, frente +z) no mundo */
export const naCara = (d: Def, s: S, o: V3 = [0, -0.2, 0.62]): V3 => { const j = solve(d, s.p, s.w), v = new THREE.Vector3(...o).applyEuler(new THREE.Euler(s.p.np, s.p.ny, 0)).add(j.head).applyMatrix4(j.root); return [v.x, v.y, v.z]; };

/** onde o pé pisa na avenida: rampa, asfalto (0,02) e cruzamento (0,155, com rampa de 44 cm, medida na cidade nova) */
const CRUZA = RUAS.filter((r) => r.a[0] === r.b[0] && Math.min(r.a[1], r.b[1]) < 0 && Math.max(r.a[1], r.b[1]) > -6).map((r) => [r.a[0], r.w / 2 + 2.6]);
export const chaoAv = (x: number) => { let y = pisoAv(x) + 0.02; for (const [c, m] of CRUZA) y = Math.max(y, 0.155 * cl((m + 0.46 - Math.abs(x - c)) / 0.44)); return y; };

// ---------------- a noite da virada
export const ZA = -2.8, BALSA: V3 = [0, -2, -30];
/** a manada desce da ponte para o oeste; `x0` = onde está a frente em tt = 0, `v` = m/s. Use com `<Manada t={c.tt + 20} …/>` */
export const desce = (x0: number, v = 9, o: { larg?: number; comp?: number; n?: number; seed?: number; para?: (t: number) => number } = {}) => correnteza({ a: [45, 0, ZA], b: [-232, 0, ZA], larg: o.larg ?? 10.5, comp: o.comp ?? 110, n: o.n ?? 400, frente: (t) => 45 - x0 + v * (t - 20), alto: chaoAv, seed: o.seed, para: o.para });
/** céu da virada visto da avenida, para quem olha para a ponte: estouros acima do fim da rua */
export const ceu = (a: number, b: number, passo = 0.42, seed = 1, y = 52): Fogo[] => salva(a, b, passo, [-8, y, -4], [70, 30, 70], BALSA, seed, [13, 22]);

// ---------------- poça que treme
const POCA_F = /* glsl */ `varying vec2 v; uniform float t, k, luz; uniform vec3 cor; float h(vec2 p) { return fract(sin(dot(p, vec2(12.98, 78.2))) * 43758.5); }
void main() { float a = atan(v.y, v.x), R = length(v), borda = .86 + .07 * sin(a * 3. + 1.) + .045 * sin(a * 5. + 2.); if (R > borda) discard; float o = 0.; for (int i = 0; i < 3; i++) { vec2 c = vec2(sin(float(i) * 2.4), cos(float(i) * 3.1)) * .22 * float(i); o += sin(length(v - c) * (38. + 6. * float(i)) - t * 19.) * exp(-length(v - c) * 1.6); } o *= k;
  vec2 n = v + o * .035; float g = smoothstep(-.9, .9, n.y); vec3 c = mix(vec3(.05, .06, .20), vec3(.16, .17, .42), g); float L = exp(-pow(length((n - vec2(.18, .2)) * vec2(1., .75)) * 1.55, 2.)); float raio = .55 + .45 * cos(atan(n.y - .2, n.x - .18) * 14.); c += cor * luz * L * mix(1., raio, .55) * 1.5; c += vec3(.75, .8, 1.) * smoothstep(.55, .95, o) * .55; float q = smoothstep(borda - .05, borda - .02, R); c = mix(c, vec3(.62, .66, .95), q * .55); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;
/** poça de água: `k` 0 lisa .. 1 tremendo; `cor`/`luz` = o que o céu acende nela */
export const Poca: React.FC<{ p: V3; s?: number | [number, number]; ry?: number; t: number; k: number; cor?: THREE.Color; luz?: number }> = ({ p, s = 1, ry = 0, t, k, cor, luz = 0 }) => { const m = React.useMemo(() => new THREE.ShaderMaterial({ vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: POCA_F, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { t: { value: 0 }, k: { value: 0 }, luz: { value: 0 }, cor: { value: new THREE.Color("#fff") } } }), []); m.uniforms.t.value = t; m.uniforms.k.value = k; m.uniforms.luz.value = luz; if (cor) m.uniforms.cor.value.copy(cor); const [a, b] = typeof s === "number" ? [s, s] : s; return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} scale={[a, b, 1]} material={m}><circleGeometry args={[1, 72]} /></mesh>; };

/** papel picado caindo numa caixa que anda com a câmera */
export const Papel: React.FC<{ c: V3; s: V3; t: number; n?: number; k?: number; /** brasa: luz que cai devagar */ brasa?: boolean; /** câmera: o papel a menos de 2 m dela some, para não tapar rosto */ cam?: V3 }> = ({ c, s, t, n = 60, k = 0.055, brasa, cam }) => { const COR = brasa ? ["#ffd98a", "#ffb347", "#ff8a3d", "#fff2c8", "#ffc93c", "#ff6a3d"] : ["#ff4d6a", "#ffc93c", "#4dd6ff", "#7dff8a", "#ffffff", "#c77dff"], m = React.useMemo(() => { const q = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 0.62), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), 200), x = new THREE.Color(); for (let i = 0; i < 200; i++) q.setColorAt(i, x.set(COR[i % 6]).multiplyScalar(brasa ? 1.6 : 0.8)); q.frustumCulled = false; return q; }, []); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < n; i++) { const f = 0.5 + 0.7 * rnd(i * 3), y = ((rnd(i) * s[1] - t * f) % s[1] + s[1]) % s[1]; const P = new THREE.Vector3(c[0] - s[0] / 2 + s[0] * rnd(i * 7 + 1) + 0.25 * Math.sin(t * 1.7 + i), c[1] - s[1] / 2 + y, c[2] - s[2] / 2 + s[2] * rnd(i * 5 + 2) + 0.2 * Math.cos(t * 1.3 + i * 2)), g = cam && Math.hypot(P.x - cam[0], P.y - cam[1], P.z - cam[2]) < 2 ? 0 : k; M.compose(P, Q.setFromEuler(E.set(t * (2 + rnd(i)) + i, t * (3 + rnd(i * 2)), i)), new THREE.Vector3(g, g, g)); m.setMatrixAt(i, M); } m.count = n; m.instanceMatrix.needsUpdate = true; return <primitive object={m} dispose={null} />; };
/** boca aberta presa mais de 1 s lê como foto (`estudio/boca.tsx`): a de quem grita, ri ou se espanta respira, cada um no seu compasso; quem fala continua com a boca da fala */
export const bocaViva = (p: Pose, t: number, i = 0): Pose => ((p.mo ?? 0) > 0.4 ? { ...p, mo: p.mo * (0.83 + 0.17 * Math.sin(t * (6.5 + (i % 4) * 0.9) + i * 2.1)) } : p);
export const Alguem: typeof AlguemC = function AlguemV({ at, ...r }: React.ComponentProps<typeof AlguemC>) { return <AlguemC {...r} at={(t) => { const s = at(t); return { ...s, p: bocaViva(s.p, t, r.seed) }; }} />; };
void cl; void mix; void sm; void desenho;
