// O trânsito da cidade e as vagas, por hora do dia. Um lugar só, que se desliga com `sem={["transito"]}`.
// A conta (quem anda, quem para, quem dá a vez) está em `transito-conta.tsx`; os carros e os donos em `transito-frota.tsx`; quem vai a pé para a escola em `transito-gente.tsx`.
import { freioL } from "../../pecas/rua/veiculo";
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, sm } from "../../v4/num";
import type { LugarDef, PV } from "../lugar";
import { Onde, Repete } from "../malhas";
import { M, Obra } from "../obra";
import { pisoAv } from "../mapa";
import { xBusA } from "./avenida";
import { AV, Lugar, Turno, ensaia, lugarDe, naAvenida, turno } from "./transito-conta";
import { MOLDES, aro0, frotaDe, roda0 } from "./transito-frota";
import { voa } from "../../pecas/rua/voa";
import { APE, CAMINHAM, GenteDaRua } from "./transito-gente";

// ------------------------------------------------------------------ quem está parado: a fila atrás do ônibus que espera os patos, e as vagas de rua por onde ninguém passa
type Parado = { nome: string; p: V3; ry: number; em: Turno[]; ligado?: boolean }; const N0 = PI / 2, S0 = -PI / 2, CHEIO: Turno[] = ["manha", "tarde"], CASA: Turno[] = ["noite", "madrugada"], LUZ: Turno[] = ["manha", "dia", "tarde"], SEMPRE: Turno[] = [...LUZ, ...CASA];
export const PARADOS: Parado[] = [
  { nome: "taxi", p: [-116.75, 0.02, -36.6], ry: N0, em: LUZ, ligado: true }, { nome: "kombi", p: [-116.8, 0.02, -32.5], ry: N0, em: LUZ, ligado: true }, { nome: "bolo", p: [-116.7, 0.02, -28.4], ry: N0, em: CHEIO, ligado: true }, { nome: "cachorro", p: [-116.8, 0.02, -24.4], ry: N0, em: CHEIO, ligado: true }, { nome: "bici", p: [-116.5, 0.02, -21.6], ry: N0, em: CHEIO, ligado: true },
  { nome: "palmeira", p: [-119.7, 0.02, -14.2], ry: S0, em: CASA }, { nome: "urso", p: [-119.7, 0.02, -23.4], ry: S0, em: SEMPRE },
  { nome: "malas", p: [114.35, 0.02, -88.2], ry: S0, em: SEMPRE }, { nome: "cabelo", p: [117.65, 0.02, -87.6], ry: N0, em: CASA }, { nome: "escolar", p: [114.4, 0.02, -67.55], ry: S0, em: ["dia", "noite", "madrugada"] }, { nome: "pata", p: [117.65, 0.02, -69.6], ry: N0, em: CASA },
  // Rua de casa, para lá da casa do herói: a rua é de brincar (cavalete na esquina dos patos), então ali só dorme carro de morador
  { nome: "cachorro", p: [-193, 0.02, -58.95], ry: PI, em: SEMPRE }, { nome: "kombi", p: [-204.5, 0.02, -56.25], ry: 0, em: ["dia", "noite", "madrugada"] }, { nome: "cama", p: [-216, 0.02, -58.95], ry: PI, em: CASA }, { nome: "bolo", p: [-224.5, 0.02, -56.25], ry: 0, em: SEMPRE } ];

const salas = new Map<Turno, { E: ReturnType<typeof ensaia>; nomes: string[] }>();
const sala = (T: Turno) => { let s = salas.get(T); if (!s) { const D = frotaDe(T), E = ensaia(T, D.map((d) => d.f), CAMINHAM(T)); s = { E, nomes: E.carros.map((c) => D.find((d) => d.f === c.f)!.nome) }; salas.set(T, s); } return s; };
const NOMES = Object.keys(MOLDES), LONGE = 330;

/** luz do farol no asfalto (acima do ressalto da esquina, 0,16 m, senão ela some lá) e o clarão na lanterna: só de noite, uma malha só */
let FEIXE: THREE.ShaderMaterial | undefined; const feixeM = () => (FEIXE ??= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uN: { value: 0 } }, vertexShader: "varying vec2 v; void main() { v = vec2(position.x, position.z); gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }", fragmentShader: "varying vec2 v; uniform float uN; void main() { float x = v.x, a = 0.; for (int i = -1; i <= 1; i += 2) { float z = v.y - .42 * float(i), w = .16 + .24 * x; a += exp(-z * z / (w * w)) * smoothstep(-.05, .5, x) * pow(max(0., 1. - x / 7.), 1.7); } gl_FragColor = vec4(vec3(1., .86, .58) * a * .52 * uN, 1.); }" }));
/** onde sai o facho: ponto no chão, giro e subida da rampa */
type Facho = { p: V3; ry: number; rz: number } | null;
const AV_N = 70, daAvenida = (cam: V3, t: number): Facho[] => naAvenida(cam[0], t, 150).filter(([x, z, m]) => m !== 1 && !(z === AV.E && Math.abs(x - xBusA(t)) < 6.4 && Math.abs(x) < 44)).slice(0, AV_N).map(([x, z, m]) => { const d = z === AV.E || z === AV.BA ? 1 : -1, a = sm(33, 43, Math.abs(x)), X = x + d * (m - 0.25), Z = mix(d > 0 ? -1.55 : -4, z, a); return { p: [X, pisoAv(X) + (Math.abs(x) > 93 ? 0.185 : 0.09), Z], ry: d > 0 ? 0 : PI, rz: Math.atan(pisoAv(X + d) - pisoAv(X)) }; });
const Farois: React.FC<{ Q: Facho[]; n: number; noite: number }> = ({ Q, n, noite }) => { const G = React.useMemo(() => { const g = new THREE.PlaneGeometry(7.2, 4.4, 1, 1); g.rotateX(-PI / 2); g.translate(3.5, 0, 0); const m = new THREE.InstancedMesh(g, feixeM(), n); m.frustumCulled = false; m.renderOrder = 5; return m; }, [n]); if (noite < 0.05) return null; feixeM().uniforms.uN.value = noite; const M4 = new THREE.Matrix4(), R = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < n; i++) { const c = Q[i]; if (!c) M4.makeScale(0, 0, 0); else M4.compose(new THREE.Vector3(...c.p), R.setFromEuler(E.set(0, c.ry, c.rz)), new THREE.Vector3(1, 1, 1)); G.setMatrixAt(i, M4); } G.instanceMatrix.needsUpdate = true; return <primitive object={G} dispose={null} />; };

/** só os faróis dos carros da avenida, para a cena que desliga o `transito` à noite: `<FaroisDaAvenida t={t} cam={cam.p} noite={1} />` */
export const FaroisDaAvenida: React.FC<{ t: number; cam: V3; noite: number }> = ({ t, cam, noite }) => <Farois n={AV_N} noite={cl(noite * 1.3)} Q={noite < 0.05 ? [] : daAvenida(cam, t)} />;
const Vivo: React.FC<PV> = ({ t, cam, hora, noite }) => { const T = turno(hora), { E, nomes } = sala(T), fixos = PARADOS.filter((q) => q.em.includes(T));
  // cada carro uma vez por quadro: lugar, e o que o corpo dele faz (treme parado, balança andando, empina e mergulha)
  type C = { nome: string; q: Lugar; i: number; longe: boolean }; const L: C[] = nomes.map((nome, i) => { const q = lugarDe(E, i, t); return { nome, q, i, longe: Math.hypot(q.x - cam[0], q.y - cam[1], q.z - cam[2]) > LONGE }; }); fixos.forEach((f, j) => L.push({ nome: f.nome, i: 500 + j, longe: Math.hypot(f.p[0] - cam[0], f.p[2] - cam[2]) > LONGE, q: { x: f.p[0], y: f.p[1], z: f.p[2], ry: f.ry, rz: 0, rx: 0, v: f.ligado ? 0 : -1, S: 0.3 * j, freia: f.ligado ? 1 : 0, seta: 0, esterco: 0 } }));
  const por = (nome: string) => L.filter((c) => c.nome === nome), em = (q: Lugar, a: number, y: number, b: number): V3 => { const c = Math.cos(q.ry), s = Math.sin(q.ry); return [q.x + a * c + b * s, q.y + y + a * Math.sin(q.rz), q.z - a * s + b * c]; };
  const corpo = (c: C): Onde => { if (c.longe) return null; const { q, i } = c, ligado = q.v >= 0 && q.v < 0.3; return { p: [q.x, q.y + (ligado ? 0.007 * Math.sin(t * 41 + i * 2) : 0.016 * Math.abs(Math.sin(q.S * 1.9 + i))), q.z], ry: q.ry, rz: q.rz, rx: q.rx + (q.v > 0.3 ? 0.008 * Math.sin(q.S * 1.3 + i) : 0) }; };
  const rodas = (tipo: "carro" | "aro") => L.flatMap((c) => { const m = MOLDES[c.nome]; if ((m.rodas ?? "carro") !== tipo) return []; return (m.z ? [[m.x[0], 1], [m.x[0], -1], ...(m.x[0] === m.x[1] ? [] : [[m.x[1], 1], [m.x[1], -1]])] : [[m.x[0], 0], [m.x[1], 0]]).map(([x, s]) => ({ c, m, x, s })); }), RC = rodas("carro"), RA = rodas("aro");
  const roda = ({ c, m, x, s }: (typeof RC)[number]): Onde => (c.longe ? null : { p: em(c.q, x, m.r, s * m.z), ry: c.q.ry + (x > 0 ? c.q.esterco : 0), rz: -c.q.S / m.r, k: m.r / 0.3 });
  const carros = L.filter((c) => MOLDES[c.nome].z && c.nome !== "sorvete"), pisca = Math.floor(t * 2.7) % 2 === 0;
  return <>
    {NOMES.map((nome) => { const m = MOLDES[nome], A = por(nome); if (!A.length) return null; if (!m.poses) return <Repete key={nome} nome={`tr-${nome}`} f={m.desenha} n={A.length} onde={(i) => corpo(A[i])} />; return Array.from({ length: m.poses }, (_, p) => <Repete key={`${nome}${p}`} nome={`tr-${nome}-${p}`} f={(o) => m.pose!(o, p)} n={A.length} onde={(i) => (((Math.floor(A[i].q.S * (nome === "sorvete" ? 3.6 : 3.2)) % 4) + 4) % 4 === p ? corpo(A[i]) : null)} />); })}
    <Repete nome="tr-roda" f={roda0} n={Math.max(1, RC.length)} onde={(i) => (RC[i] ? roda(RC[i]) : null)} /><Repete nome="tr-aro" f={aro0} n={Math.max(1, RA.length)} onde={(i) => (RA[i] ? roda(RA[i]) : null)} />
    <Repete nome="tr-freio" sombra={false} f={(o: Obra) => { if (o.v2) return void freioL(o); for (const s of [-1, 1]) o.esf([0, 0, s * 0.46], [0.13, 0.22, 0.24], "#ff3a2a", { m: M.luz, k: [0, 1.25], ol: 0 }); }} n={Math.max(1, carros.length)} onde={(i) => { const c = carros[i]; return !c || c.longe || !c.q.freia || c.q.v < 0 ? null : { p: em(c.q, -MOLDES[c.nome].f.L / 2 - 0.0, MOLDES[c.nome].f.L > 3.6 ? 0.72 : 0.64, 0), ry: c.q.ry }; }} />
    <Repete nome="tr-seta" sombra={false} f={voa("tr-seta", (o: Obra) => o.esf([0, 0, 0], [0.17, 0.16, 0.16], "#ffa21f", { m: M.luz, k: [0, 1.5], ol: 0.012 }))} n={Math.max(1, carros.length * 2)} onde={(i) => { const c = carros[i >> 1]; if (!c || c.longe || !c.q.seta || (pisca ? c.i % 2 : 1 - (c.i % 2))) return null; return { p: em(c.q, (i % 2 ? 1 : -1) * (MOLDES[c.nome].f.L / 2 - 0.1), 0.66, c.q.seta * 0.6), ry: c.q.ry }; }} />
    <Farois n={L.length + AV_N} noite={cl(noite * 1.3)} Q={[...L.map((c): Facho => { const x = MOLDES[c.nome].farol; return c.longe || c.q.v < 0 || x < 0 ? null : { p: [c.q.x + x * Math.cos(c.q.ry), 0.185, c.q.z - x * Math.sin(c.q.ry)], ry: c.q.ry, rz: 0 }; }), ...(noite < 0.05 ? [] : daAvenida(cam, t))]} />
    <GenteDaRua t={t} cam={cam} T={T} /></>; };
export const LUGAR: LugarDef = { nome: "transito", centro: [0, 0, 0], raio: 700, Vivo, quem: { ...APE,
  // o primeiro carro de cada modelo em cada turno: «noiva-tarde», «pata-manha», «sorvete-dia»…
  ...Object.fromEntries((["madrugada", "manha", "dia", "tarde", "noite"] as Turno[]).flatMap((T) => [...new Set(frotaDe(T).map((d) => d.nome))].map((nome) => [`${nome}-${T}`, (t: number): V3 => { const { E, nomes } = sala(T), q = lugarDe(E, nomes.indexOf(nome), t); return [q.x, q.y + 1.3, q.z]; }] as const))) } };
