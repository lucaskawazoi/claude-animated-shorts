// CENA 4 do TP14 · objetos e lugares da mãe: o casaco vermelho (volta nas cenas 5, 8, 9, 12 e 15), a lanterna da testa, as mãos pretas de graxa, a janela do vizinho, a rua com neve.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import type { Def } from "../v4/atuar";
import { PI, V3, mix, rnd, sm } from "../v4/num";
import { GEO } from "../v4/malha";
import { Halo } from "../v4/coisas";
import { Arbusto, Arvore, Casa, Ceu, NuvemFofa } from "../v4/mundo";
import { Sol } from "../v4/luz";
import { solve } from "../v4/atuar";
import { MAE } from "../elenco/adultos";
import { Preso, palma } from "../elenco/objetos-adultos";
import { VARAL_ELE } from "../cidade/moradores";
import { Caixa, Cano, Copias, P, Torno, almofada, geo, superficie } from "../pecas/formas";
import { Ambiente } from "../pecas/luz";
import { Digital } from "../pecas/ferro/robo";
import { JanelaFora } from "../pecas/fora/janela";
import { ParedeFora, VAO_JANELA } from "../pecas/fora/parede";
import { CasaFora } from "../pecas/fora/casa";
import { Cidade } from "../cidade/Cidade";
import { Some } from "../cidade/gente";
import { LUGARES } from "../cidade/lugares/indice";
import { ancora, type Ancora } from "../cidade/mapa";
import type { Saida14 } from "./Ep";
import { L, S, naCara, naRua } from "./util14";

const DS = THREE.DoubleSide, TAU = PI * 2;

// ---------------- o casaco vermelho ----------------
export const VERMELHO = "#e2202e";
const VE = "#a3121f", LA = "#fff1d6", OL = { m: 0.12, lado: DS, gasto: 0.3, sob: "#ff7b6e" }, OLA = { m: 0.09, lado: DS };
/** meio corpo do casaco pendurado pelos ombros: `a` = volta (PI/2 = o meio da frente), `v` 0 gola, 1 barra */
const corpoV = (a: number, v: number, f = 0): V3 => { const om = Math.min(1, v / 0.14) ** 0.55, w = mix(0.085, 0.2, om) + 0.055 * v + f, d = mix(0.05, 0.085, om) + 0.03 * v + f, c = Math.cos(a), s = Math.sin(a), q = 1 / (Math.abs(c) ** 2.6 + Math.abs(s) ** 2.6) ** (1 / 2.6), dob = v * (0.014 * Math.sin(a * 7 + 0.6 + v) + 0.007 * Math.sin(a * 12 + 2)); return [c * q * w + c * dob, 0.02 - 0.56 * v - 0.035 * (1 - om) * Math.abs(c), s * q * d + s * dob]; };
/** a frente fica aberta `AB` rad de cada lado: por ali aparece o forro de carneiro */
const AB = 0.36, volta = (u: number) => PI / 2 + AB + u * (TAU - 2 * AB);
const beira = (k: 1 | -1, v: number, f = 0.004): V3 => corpoV(PI / 2 + k * AB, v, f);
const Alamar: React.FC<{ p: V3; k: 1 | -1 }> = ({ p, k }) => <group position={p}><Cano pts={[[0, 0, 0], [-k * 0.02, 0.004, 0.008], [-k * 0.045, 0, 0.004]]} d={0.008} m="corda" c="#ffe7b8" />{k > 0 ? <P geo={GEO.capo} p={[0.004, 0, 0.012]} r={[0, 0, PI / 2 + 0.1]} s={[0.02, 0.024, 0.02]} m="madeira" c="#d99a55" /> : null}</group>;
/** o casaco dele, aberto pelos ombros. Origem = o meio dos ombros; frente +z; 0,56 m de comprido. `digital` = a marca da mãe na gola */
export const CasacoVermelho: React.FC<{ p?: V3; r?: V3; s?: number; digital?: boolean; bal?: number }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, digital = true, bal = 0 }) => <group position={p} rotation={r} scale={s}>
  <P geo={superficie("cv-corpo", (u, v) => corpoV(volta(u), v), 120, 40)} m="toalha" c={VERMELHO} o={OL} /><P geo={superficie("cv-forro", (u, v) => { const q = corpoV(volta(u), 0.03 + 0.95 * v, -0.012); return q; }, 80, 24)} m="toalha" c={LA} o={OLA} />
  <P geo={superficie("cv-barra", (u, v) => corpoV(volta(u), 0.93 + 0.075 * v, 0.006), 120, 3)} m="veludo" c={VE} o={OL} />
  {([-1, 1] as const).map((k) => <React.Fragment key={k}>
    <Cano pts={Array.from({ length: 9 }, (_, i) => beira(k, 0.05 + 0.115 * i))} d={0.03} m="toalha" c={LA} o={{ m: 0.06 }} />
    {[0.2, 0.42, 0.64].map((v, i) => <Alamar key={i} k={k} p={beira(k, v, 0.02)} />)}
    {/* manga pendurada, punho de carneiro */}<group position={[k * 0.2, -0.035, 0]} rotation={[0, 0, k * (0.26 + bal)]}><P geo={superficie("cv-manga", (u, v) => { const a = u * TAU, rr = mix(0.07, 0.054, v) * (1 + 0.05 * Math.sin(v * 24 + Math.cos(a) * 2)) * Math.sqrt(Math.min(1, v / 0.1 + 0.02)); return [Math.cos(a) * rr, 0.03 - 0.32 * v, Math.sin(a) * rr * 0.9]; }, 30, 36)} m="toalha" c={VERMELHO} o={OL} /><P geo={superficie("cv-punho", (u, v) => { const a = u * TAU, rr = 0.058 + 0.016 * Math.sin(v * PI); return [Math.cos(a) * rr, -0.265 - 0.05 * v, Math.sin(a) * rr * 0.92]; }, 30, 8)} m="toalha" c={LA} o={OLA} />
      {/* as luvas no cordão */}<Cano pts={[[0, -0.29, 0], [k * 0.004, -0.33, 0.004], [0, -0.37, 0]]} d={0.007} m="corda" c="#ffd23f" /><P geo={almofada([0.07, 0.05, 0.095], 0.8, k)} p={[0, -0.41, 0]} r={[PI / 2, 0, 0]} m="malha" c="#ffd23f" o={{ m: 0.05 }} /><P geo={almofada([0.03, 0.03, 0.05], 0.8, 3)} p={[k * -0.036, -0.395, 0]} r={[PI / 2, k * 0.7, 0]} m="malha" c="#ffd23f" o={{ m: 0.05 }} /></group>
    <P geo={superficie(`cv-bolso${k}`, (u, v) => { const q = corpoV(PI / 2 + k * (AB + 0.16 + 0.5 * u), 0.62 + 0.2 * v, 0.006 + 0.014 * (Math.sin(u * PI) * Math.sin(Math.min(1, v * 1.1 + 0.1) * PI)) ** 0.4); return q; }, 14, 12)} m="toalha" c="#c81a27" o={OL} /></React.Fragment>)}
  {/* o capuz, caído para trás, com a beira de carneiro */}<P geo={superficie("cv-capuz", (u, v) => { const a = -0.15 + u * (PI + 0.3), b = v * 1.9; return [Math.cos(a) * 0.135 * Math.sin(b + 0.35), 0.03 - 0.17 * (1 - Math.cos(b)) * 0.5 + 0.02 * Math.sin(b * 2), -0.03 - Math.sin(a) * 0.115 * Math.sin(b + 0.35)]; }, 40, 22)} m="toalha" c={VERMELHO} o={OL} /><Cano pts={Array.from({ length: 13 }, (_, i): V3 => { const a = -0.25 + (i / 12) * (PI + 0.5); return [Math.cos(a) * 0.105, 0.028, -0.01 - Math.sin(a) * 0.075]; })} d={0.05} m="toalha" c={LA} o={{ m: 0.06 }} />
  {digital ? <Digital p={[0.135, -0.075, 0.098]} r={[-0.3, 0.45, 0.3]} s={1.1} /> : null}</group>;
/** o casaco dobrado: origem no braço, eixo x = o antebraço, cai para −y dos dois lados */
const perfilD = (s: number): [number, number] => { const a = Math.min(1, Math.abs(s) / 0.22), L = Math.max(0, Math.abs(s) - 0.22), k = Math.sign(s); return [0.062 * Math.cos((a * PI) / 2) - L * 0.44, k * (0.066 * Math.sin((a * PI) / 2) + 0.03 * L)]; };
const dobrado = (f: number) => (u: number, v: number): V3 => { const x = (u - 0.5) * 2, s = v * 2 - 1, [y, z] = perfilD(s), L = Math.max(0, Math.abs(s) - 0.22), k = Math.sign(s); return [x * (0.15 + 0.03 * L) + 0.008 * Math.sin(s * 9), y - 0.018 * Math.cos(x * 5 + s * 2) * L + (f ? f * Math.max(0, 1 - Math.abs(s) * 4) : 0), z + k * (f + 0.018 * Math.sin(x * 7 + s * 3) * L)]; };
export const CasacoDobrado: React.FC<{ p?: V3; q?: THREE.Quaternion; s?: number; bal?: number }> = ({ p = [0, 0, 0], q, s = 1, bal = 0 }) => <group position={p} quaternion={q} scale={s}><group rotation={[bal, 0, 0]}>
  <P geo={superficie("cd-fora", dobrado(0.012), 40, 60)} m="toalha" c={VERMELHO} o={OL} /><P geo={superficie("cd-dentro", dobrado(-0.004), 30, 40)} m="toalha" c={LA} o={OLA} />
  {([-1, 1] as const).map((k) => <Cano key={k} pts={Array.from({ length: 12 }, (_, i) => { const q2 = dobrado(0.006)(k < 0 ? 0.0 : 1, 0.02 + (i / 11) * 0.96); return q2; })} d={0.026} m="toalha" c={LA} o={{ m: 0.06 }} />)}
  {/* o capuz por cima e uma manga que escapou, com a luva no cordão */}<P geo={almofada([0.2, 0.075, 0.16], 0.75, 2)} p={[-0.02, 0.088, 0.0]} r={[0.1, 0.1, 0.05]} m="toalha" c={VERMELHO} o={OL} /><Cano pts={[[-0.1, 0.1, 0.06], [-0.02, 0.125, 0.085], [0.07, 0.105, 0.06]]} d={0.034} m="toalha" c={LA} o={{ m: 0.06 }} />
  <Cano pts={[[0.06, 0.06, 0.075], [0.085, -0.06, 0.115], [0.07, -0.2, 0.125], [0.075, -0.3, 0.118]]} d={0.082} m="toalha" c="#d61c2a" o={OL} /><Cano pts={[[0.074, -0.295, 0.118], [0.076, -0.335, 0.117]]} d={0.098} m="toalha" c={LA} o={{ m: 0.06 }} /><Cano pts={[[0.076, -0.33, 0.117], [0.082, -0.37, 0.12]]} d={0.007} m="corda" c="#ffd23f" /><P geo={almofada([0.07, 0.05, 0.095], 0.8, 1)} p={[0.084, -0.41, 0.12]} r={[PI / 2, 0, 0.1]} m="malha" c="#ffd23f" o={{ m: 0.05 }} />
  {[-0.05, -0.13].map((y, i) => <group key={i} position={[-0.06, y, 0.085 - 0.06 * y]}><Alamar k={1} p={[0, 0, 0]} /></group>)}</group></group>;
/** o casaco no antebraço `i` da mãe (0 = mão direita dela, 1 = esquerda). Mesmo `f` do `Adulto` */
export const CasacoNoBraco: React.FC<{ c: Ctx; f: (u: number) => S; i?: 0 | 1; seed?: number; vida?: number; d?: Def; s?: number }> = ({ c, f, i = 1, seed = 2, vida = 1, d = MAE, s = 1 }) => <Preso d={d} at={L(c, f)} t={c.t} seed={seed} vida={vida}>{(j) => { const a = j.elb[i], b = j.wri[i], X = b.clone().sub(a).normalize(), Y = new THREE.Vector3(0, 1, 0).addScaledVector(X, -X.y).normalize(), Z = X.clone().cross(Y), fl = Z.z < 0 ? -1 : 1, q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X.multiplyScalar(fl), Y, Z.multiplyScalar(fl))), m = a.clone().lerp(b, 0.5); return <CasacoDobrado p={[m.x, m.y + 0.02, m.z]} q={q} s={s / d.k} bal={0.05 * Math.sin(c.t * 2.3)} />; }}</Preso>;

// ---------------- a lanterna da testa ----------------
/** faixa e lâmpada na testa dela. `luz` 0..1. Mesmo `f` e `seed` do `Adulto` */
export const LanternaTesta: React.FC<{ c: Ctx; f: (u: number) => S; cam: V3; luz?: number; seed?: number; vida?: number; k?: number; halo?: number }> = ({ c, f, cam, luz = 1, seed = 2, vida = 1, k = 1, halo = 0.5 }) => { const o = naCara(MAE, f(c.tt), [0, 0.4, 0.62]); return <>
  <Preso d={MAE} at={L(c, f)} t={c.t} seed={seed} vida={vida}>{(j) => <group position={[j.head.x, j.head.y, j.head.z]} quaternion={j.qh} scale={MAE.headK}><group position={[0, 0.22, 0]} rotation={[-0.12, 0, 0]}><P geo={geo("tp14-faixa", () => new THREE.TorusGeometry(0.535, 0.03, 12, 72).rotateX(PI / 2).scale(1, 1.7, 1))} m="algodao" c="#ffcf2e" o={{ m: 0.1 }} />
    <group position={[0, 0, 0.555]} rotation={[PI / 2 + 0.2, 0, 0]}><Torno pts={[[0, -0.03], [0.09, -0.03], [0.1, 0], [0.1, 0.05], [0.125, 0.085], [0.12, 0.11], [0.1, 0.1], [0, 0.092]]} rd={0.01} m="metalPintado" c="#ff7a1f" traco={0.6} /><mesh position={[0, 0.103, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.1, 28]} /><meshBasicMaterial color={luz > 0.1 ? "#fffbe6" : "#a8a5b8"} toneMapped={false} /></mesh></group></group></group>}</Preso>
  {luz > 0.02 ? <><Halo p={o} s={halo} c="#ffe3a0" op={0.75 * luz} cam={cam} /><pointLight position={[o[0], o[1], o[2]]} color="#ffdfa0" intensity={2.4 * luz * k} distance={4} decay={1.4} /></> : null}</>; };

// ---------------- as mãos pretas ----------------
const PRETO = "#3f3957";
/** a mesma mão dela, com a pele tingida de graxa: a luva muda de cor, a unha e as dobras continuam */
const tinge = (e: any): any => { if (Array.isArray(e)) return e.map(tinge); if (!React.isValidElement(e)) return e; const p = e.props as any, x = p.mk === "skin" && p.c === "#ffffff" ? { c: PRETO, mk: "body" } : {}, f = p.children; return f === undefined ? React.cloneElement(e as any, x) : React.cloneElement(e as any, x, ...(Array.isArray(f) ? f.map(tinge) : [tinge(f)])); };
const MaoMae = MAE.pessoa!.Mao as any;
/** a mãe no fim do turno: mãos pretas de graxa. Use em `<Mae d={MAE_PRETA} …>` */
export const MAE_PRETA: Def = { ...MAE, id: MAE.id, pessoa: { ...MAE.pessoa!, Mao: ((x: any) => tinge(MaoMae(x))) as any } };

// ---------------- o vizinho ----------------
/** o vizinho que tem a chave de fenda (cenas 4 e 11): o moço do varal, com rosto próprio */
export const VIZINHO14: Def = { ...VARAL_ELE, id: VARAL_ELE.id };
/** planta de plástico no vaso, com a etiqueta (sem letra) que ele nunca tirou: brilho igual em tudo e a emenda do molde */
export const PlantaPlastico: React.FC<{ p?: V3; s?: number }> = ({ p = [0, 0, 0], s = 1 }) => <group position={p} scale={s}>
  <Torno pts={[[0, 0], [0.075, 0], [0.1, 0.13], [0.115, 0.135], [0.115, 0.165], [0.098, 0.165], [0.09, 0.14], [0, 0.14]]} rd={0.006} m="plasticoBrilho" c="#ff9ac0" />
  {Array.from({ length: 5 }, (_, i) => { const a = i * 1.257 + 0.3, r = i ? 0.075 : 0, h = 0.3 + 0.05 * rnd(i * 3), x = Math.cos(a) * r, z = Math.sin(a) * r; return <React.Fragment key={i}><Cano pts={[[x * 0.4, 0.13, z * 0.4], [x * 0.8, 0.13 + h * 0.5, z * 0.8], [x * 1.3, h, z * 1.3]]} d={0.014} m="plasticoBrilho" c="#19b35a" />
    <group position={[x * 1.3, h, z * 1.3]} rotation={[0.45 * Math.sin(a), 0, -0.45 * Math.cos(a) * (i ? 1 : 0)]}>{Array.from({ length: 6 }, (_, q) => <group key={q} rotation={[0, q * 1.047, 0]}><P geo={GEO.sphM} p={[0.04, 0.008, 0]} r={[0, 0, 0.35]} s={[0.058, 0.014, 0.04]} m="plasticoBrilho" c={["#ff4f7b", "#ffd23f", "#ff7f2a", "#b06bff", "#ff4f7b"][i]} /></group>)}<P geo={GEO.sphM} p={[0, 0.014, 0]} s={0.034} m="plasticoBrilho" c="#fff3b0" /></group>
    <P geo={GEO.sphM} p={[x * 1.6, 0.2 + 0.02 * i, z * 1.6]} r={[0.5 * Math.sin(a), -a, 0.5]} s={[0.1, 0.008, 0.045]} m="plasticoBrilho" c="#2cc870" /></React.Fragment>; })}
  <Cano pts={[[0.09, 0.15, 0.05], [0.12, 0.12, 0.08], [0.125, 0.08, 0.09]]} d={0.003} m="corda" c="#ffffff" /><Caixa s={[0.05, 0.032, 0.002]} p={[0.126, 0.062, 0.093]} r={[0, 0.5, 0.2]} rd={0.002} m="papel" c="#fff7d8" /><Caixa s={[0.03, 0.005, 0.003]} p={[0.127, 0.066, 0.0935]} r={[0, 0.5, 0.2]} rd={0.001} m="papel" c="#e8453b" /></group>;
export const VAO = VAO_JANELA;
/** a casa do vizinho, só o pedaço da janela. Parede em z 0, vão com meio em (0; 1,5), quem está fora é +z. `aberta` das venezianas, 0 a 1 */
export const JanelaVizinho: React.FC<{ t: number; aberta?: number; /** de dentro para fora: sem o quarto */ semFundo?: boolean }> = ({ t, aberta = 1, semFundo }) => <>
  <Ceu t={t} nuvens={false} /><NuvemFofa p={[-9 + 0.05 * t, 13, 26]} s={2.6} n={1} /><NuvemFofa p={[8, 12, -26]} s={2.6} n={2} />
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[70, 70, 16, 16]} /><meshLambertMaterial color="#8fcf74" /></mesh>
  <Copias geo={geo("tp14-laje", () => new THREE.CylinderGeometry(0.5, 0.52, 0.05, 32))} m="pedra" c="#ffffff" ms={Array.from({ length: 9 }, (_, i) => [[-3.4 + i * 0.86, 0.0, 1.15 + 0.12 * Math.sin(i * 2)], [0, i * 1.7, 0], [0.76, 1, 0.62], ["#e9dcc6", "#dccbb2", "#efe5d2"][i % 3]])} />
  <ParedeFora x0={-3.4} x1={3.2} h={2.85} vaos={[VAO_JANELA]} c="#8fd0c4" marcas={false} />
  <JanelaFora p={[VAO_JANELA[0], VAO_JANELA[1], 0]} t={t} aberta={aberta} vazada semFloreira />
  {[[-2.5, 0.55, 0.85], [-1.75, 0.5, 0.6], [2.65, 0.5, 0.9]].map(([x, z, s], i) => <Arbusto key={i} p={[x, -0.05, z]} s={s} flor={["#ff8fb4", "#ffffff", "#ffd23f"][i]} />)}
  {semFundo ? <>{[[-5, 8, 1.2], [4.6, 9, 1.35], [0.8, 13, 1.6], [-9, 12, 1.5], [9, 14, 1.6]].map(([x, z, k], i) => <Arvore key={i} p={[x, -0.05, z]} s={k} n={i + 2} t={t} />)}{Array.from({ length: 12 }, (_, i) => <Arbusto key={i} p={[-7 + i * 1.3, -0.05, 6.2 + 0.4 * rnd(i)]} s={0.9 + 0.3 * rnd(i * 3)} flor={["#ff8fb4", "#ffd23f", "#ffffff"][i % 3]} />)}</> : <group position={[0, 0, -2.1]}>
    <Caixa s={[4.4, 2.8, 0.05]} p={[0, 1.4, 0]} m="parede" c="#ffd9a0" sh={false} /><Caixa s={[4.4, 0.05, 2]} p={[0, 0.0, 1]} m="tabua" c="#c98a55" sh={false} />
    <Caixa s={[1.5, 0.05, 0.24]} p={[-0.62, 1.52, 0.16]} m="madeira" c="#b5713a" />{[0, 1, 2, 3].map((i) => <PlantaPlastico key={i} p={[-1.18 + i * 0.36, 1.545, 0.16]} s={0.72} />)}
    <Caixa s={[0.46, 0.56, 0.03]} p={[0.72, 1.72, 0.04]} m="madeira" c="#e0a040" /><Caixa s={[0.36, 0.46, 0.032]} p={[0.72, 1.72, 0.045]} m="papel" c="#9fd6f5" /><P geo={GEO.sphM} p={[0.72, 1.68, 0.06]} s={[0.2, 0.2, 0.02]} m="papel" c="#ffd23f" /></group>}</>;
export const LuzVizinho: React.FC<{ alvo: V3; r?: number }> = ({ alvo, r = 2.6 }) => <><Sol alvo={alvo} r={r} dir={[-0.55, 0.95, 0.85]} /><Ambiente a="manha" /><pointLight position={[0.2, 2.1, -1.1]} color="#ffd9a0" intensity={1.6} distance={3.4} decay={1.2} /></>;

// ---------------- a rua com neve ----------------
const NEVE = "#f4f8ff", CHAO = "#c9dbf8";
const chaoNeve = () => superficie("tp14-neve", (u, v) => { const x = (u - 0.5) * 30, z = -2 + v * 26, m = Math.exp(-((x - 2.2) ** 2) / 1.4) * sm(0.2, 1.4, z); return [x, 0.05 + 0.05 * Math.sin(x * 0.9 + 1) * Math.sin(z * 0.8) + 0.025 * Math.sin(x * 2.7 + z) - 0.045 * m, z]; }, 90, 80);
/** flocos caindo, em volta de `em`; some quem passa rente à lente */
export const Flocos: React.FC<{ t: number; em: V3; cam: V3; n?: number }> = ({ t, em, cam, n = 260 }) => { const ms = Array.from({ length: n }, (_, i): [V3, V3, number] => { const y = ((((rnd(i * 3) * 4 - t * (0.42 + 0.3 * rnd(i * 5))) % 4) + 4) % 4) - 0.2, p: V3 = [em[0] + (rnd(i) - 0.5) * 9 + 0.18 * Math.sin(t * 1.3 + i), y, em[2] + (rnd(i * 7) - 0.5) * 9 + 0.14 * Math.cos(t * 1.1 + i * 2)], perto = Math.hypot(p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]) < 0.7; return [p, [0, 0, 0], perto ? 0.0001 : 0.018 + 0.02 * rnd(i * 11)]; }); return <Copias geo={GEO.sphM} ms={ms} m="liso" c="#ffffff" o={{ em: "#ffffff", ei: 0.25 }} sh={false} />; };
/** almofadas de neve em cima das coisas da casa */
const Monte: React.FC<{ p: V3; s: V3; r?: V3; n?: number }> = ({ p, s, r, n = 1 }) => <P geo={almofada(s, 0.9, n)} p={p} r={r} m="gesso" c={NEVE} o={{ m: 0.5, mancha: 0, gasto: 0 }} />;
/** a casa deles, com neve. Porta em x 2,15; parede em z 0. `pegadas` = quantas dele, da porta para fora */
export const RuaNeve: React.FC<{ t: number; em: V3; cam: V3; pegadas?: [number, number][]; porta?: number }> = ({ t, em, cam, pegadas = [], porta = 1 }) => <>
  <Ceu t={t} nuvens={false} alto="#6fa6e8" baixo="#dcebfb" /><P geo={chaoNeve()} m="gesso" c={CHAO} o={{ m: 0.8, mancha: 0, gasto: 0, varia: 0.02 }} />
  <CasaFora t={t} porta={porta} semVasos semCorreio longe />
  <Caixa s={[7.36, 2.3, 0.13]} p={[-0.2, 3.56, -0.49]} r={[-0.78, 0, 0]} rd={0.06} m="gesso" c={NEVE} o={{ mancha: 0, gasto: 0 }} />
  <Monte p={[2.15, 2.19, 0.09]} s={[1.32, 0.12, 0.2]} /><Monte p={[0, 2.24, 0.06]} s={[1.5, 0.12, 0.16]} n={2} /><Monte p={[0, 0.98, 0.22]} s={[1.32, 0.14, 0.3]} n={3} /><Monte p={[-2.4, 0.2, 0.5]} s={[1.7, 0.6, 0.9]} n={4} /><Monte p={[0.7, 0.1, 0.42]} s={[1.5, 0.4, 0.7]} n={5} /><Monte p={[3.4, 0.12, 0.5]} s={[1.0, 0.5, 0.8]} n={6} />
  {[[-5.5, 0.6, 1.25], [6.2, -0.4, 1.4], [8.6, 3.4, 1.2], [-7.6, 4.4, 1.5], [10.5, -2.5, 1.8]].map(([x, z, k], i) => <Arvore key={i} p={[x, 0, z]} s={k} n={i + 3} t={t} c="#e6f0ff" />)}{[[4.5, 0.2, 1.1], [5.6, 0.7, 0.9], [-4.2, 0.4, 1.1], [7.2, 0.9, 1.2]].map(([x, z, k], i) => <React.Fragment key={i}><Arbusto p={[x, 0, z]} s={k} flor="#ffffff" /><Monte p={[x, 0.5 * k, z]} s={[0.95 * k, 0.4 * k, 0.8 * k]} n={i + 7} /></React.Fragment>)}
  {[[9, -9, 9, 3.4, "#aac3ee"], [-9, -10, 10, 3.0, "#b3caf0"], [18, -14, 12, 5.6, "#9ab6e8"], [1, -16, 14, 5, "#a3bdeb"]].map(([x, z, w, h, c], i) => <P key={i} geo={GEO.sphM} p={[x as number, -0.3, z as number]} s={[(w as number) * 2, (h as number) * 2, 8]} m="gesso" c={c as string} o={{ mancha: 0, gasto: 0 }} sh={false} />)}
  {Array.from({ length: 13 }, (_, i) => <React.Fragment key={i}><Caixa s={[0.1, 0.72, 0.04]} p={[4.1 + i * 0.3, 0.34, -0.3]} r={[0, 0, 0.05 * (rnd(i) - 0.5)]} m="madeiraPintada" c="#ff9a5c" /><Monte p={[4.1 + i * 0.3, 0.72, -0.3]} s={[0.15, 0.08, 0.1]} n={i % 4} /></React.Fragment>)}<Caixa s={[3.8, 0.07, 0.03]} p={[5.9, 0.46, -0.27]} m="madeiraPintada" c="#f0803f" />
  <Copias geo={GEO.sphM} m="gesso" c="#ffffff" o={{ mancha: 0, gasto: 0 }} ms={pegadas.map(([x, z], i) => [[x + (i % 2 ? 0.08 : -0.08), 0.045, z], [0, 0, 0], [0.11, 0.03, 0.2], "#a9c2ea"])} sh={false} /><Flocos t={t} em={em} cam={cam} /></>;
export const LuzNeve: React.FC<{ alvo: V3; r?: number }> = ({ alvo, r = 3 }) => <><Sol alvo={alvo} r={r} dir={[0.6, 0.9, 0.8]} cor="#fff0d8" i={1.75} amb={1.0} ceu="#cfe0ff" chao="#8ea8dc" /><Ambiente a="manha" i={0.3} /><pointLight position={[2.15, 1.5, -0.7]} color="#ffb866" intensity={2.6} distance={4} decay={1.2} /></>;
/** picolé: palito embaixo, origem na mão. `come` 0..1 = quanto já foi */
export const Picole: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number; come?: number }> = ({ p = [0, 0, 0], q, r, s = 1, come = 0.2 }) => <group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })} scale={s}><Caixa s={[0.022, 0.13, 0.008]} p={[0, 0.02, 0]} rd={0.004} m="madeiraCrua" c="#f0cf98" /><P geo={almofada([0.092, 0.036, 0.16], 0.55, 1)} p={[0, 0.155, 0]} r={[PI / 2, 0, 0]} m="cera" c="#ff5fa0" o={{ r: [0.15, 0.35], vz: [0.8, 0.12] }} /><P geo={almofada([0.094, 0.038, 0.05], 0.55, 2)} p={[0, 0.115, 0]} r={[PI / 2, 0, 0]} m="cera" c="#ffd23f" o={{ r: [0.15, 0.35] }} />{come > 0 ? <P geo={GEO.sphM} p={[0.034, 0.222, 0]} s={0.062} m="cera" c="#ffd9ea" /> : null}</group>;
/** mão que segura: onde está a palma no mundo e para onde o braço aponta */
export const naMao = (d: Def, s: S, i: 0 | 1, dy = 0): V3 => { const j = solve(d, s.p, s.w), v = palma(j, i, dy).applyMatrix4(j.root); return [v.x, v.y, v.z]; };

/** a rua em frente à escola, para a câmera que olha do pátio para fora (+z): casas, árvores e sebe do outro lado do asfalto. O pátio sozinho acaba num gramado vazio */
export const OutroLado: React.FC<{ t: number }> = ({ t }) => (<>
  {([[-11.2, 20.6, 1.5, "#ffc7dc", "#5a86c9"], [-6.2, 19.4, 1.65, "#ffe98f", "#e8694a"], [-1.3, 20.4, 1.55, "#bfe3ff", "#c9553c"], [3.6, 19.5, 1.7, "#ffd9a0", "#4a9a86"], [8.6, 20.7, 1.5, "#d9c8ff", "#e8694a"], [13.2, 19.6, 1.6, "#ffc7dc", "#c9553c"]] as [number, number, number, string, string][]).map(([x, z, k, c, tel], i) => <Casa key={i} p={[x, -0.15, z]} s={k} c={c} tel={tel} ry={PI + 0.07 * ((i % 3) - 1)} />)}
  {([[-8.6, 16.6, 1.35], [-3.7, 17.0, 1.15], [1.3, 16.8, 1.3], [6.1, 16.6, 1.2], [10.9, 17.1, 1.4]] as V3[]).map(([x, z, k], i) => <Arvore key={i} p={[x, -0.1, z]} s={k} n={i + 11} t={t} />)}
  {([[-10.2, 15.6, 1.1], [-6.6, 15.5, 1.0], [-5.2, 15.7, 0.8], [-1.9, 15.5, 1.05], [-0.4, 15.7, 0.8], [3.2, 15.5, 1.0], [4.6, 15.7, 0.85], [8.2, 15.5, 1.1]] as V3[]).map(([x, z, k], i) => <Arbusto key={i} p={[x, -0.12, z]} s={k} flor={["#ffd23f", "#ffffff", "#ff8a5c", "#ff8fb4"][i % 4]} />)}</>);

// ---------------- a cidade de verdade no lugar dos fundos antigos (gestora, 24/12 10h33) ----------------
type OC = Omit<Partial<Saida14>, "rua" | "cam" | "nos"> & { em?: V3; r?: number; hora?: number; noite?: number; sem?: string[] };
/** plano escrito em metros de um lugar da cidade (`A` = `ENCAIXE.escola`, `ENCAIXE.ponte`): a câmera e a gente vão junto. `em` = onde a sombra é nítida, no zero do lugar */
export const emCidade = (A: Ancora, c: Ctx, cam: Cam, nos: React.ReactNode, { em = cam.l, r = 5, hora = 8, noite = 0, sem = ["passeio", "transito", "vida"], ...o }: OC = {}): Saida14 => { const cm: Cam = { ...cam, p: A.em(cam.p), l: A.em(cam.l) };
  return naRua(cm, <><Some.Provider value={["heroi", "mae", "avo", "lia", "teo", "duda"]}><Cidade cam={cm.p} t={c.t + 40} hora={hora} noite={noite} sem={sem as any} semGente={LUGARES.map((l) => l.nome)} /></Some.Provider><group position={A.p} rotation={[0, A.ry, 0]}>{nos}</group></>, { hora, boke: 1.4, ao: 0.16, ...o, foco: Array.isArray(o.foco) ? A.em(o.foco as V3) : o.foco, rua: { sombra: { p: A.em(em), r } } }); };
/** a porta da escola, 5,5 cm acima do zero: é a altura do chão do pátio da cidade (`pes14.tsx`) */
export const ESCOLA14 = ancora([150, 0.055, -34]);
