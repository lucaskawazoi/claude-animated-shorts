// CENA 12 do TP14 (e casa da 13 e da 14) · o ímã cheio e a ponte ao amanhecer. Tudo nas medidas da cidade: rio em y −3, asfalto da ponte em y 6,96, vão de x −31 a 31, treliças em z −0,36 (sul, lado do sol) e −5,2; o meio da pista é z −2,78.
// O guindaste anda para leste (+x), para dentro do sol, com a lança para trás: o ímã vem pendurado 6,4 m atrás do eixo dele, por cima das treliças.
//   <PonteDia c={c} cam={cam.p} hora={6} e={est12(c.t)} treme={1} />            a cidade, o rio, a ponte, os parafusos dela e o guindaste com o ímã cheio
//   naPonteDia(c, cam, nos, { hora: 6.2, e: est12(c.t), em: [x, y, z], r: 8 })   o mesmo, já como Saida do plano
//   <ImaCheio c={c} cam={cam} />  sozinho, no zero do ímã (face de baixo em y 0). No nicho, de frente para +z: ele em ELE_IMA, a mãe em MAE_IMA (o lugar marcado), o sofá embaixo dos dois.
import React from "react";
import * as THREE from "three";
import { Cidade } from "../cidade/Cidade";
import * as R from "../cidade/moradores";
import { LUGARES } from "../cidade/lugares/indice";
import { Some } from "../cidade/gente";
import { ChaveNova, cabecaG } from "../pecas/ferro/chave";
import { EIXO, GuindasteNovo, LANCA, MOTORISTA as BANCO } from "../pecas/ferro/guindaste";
import { ImaNovo } from "../pecas/ferro/ima";
import { BicicletaTorta, SofaVelho, Sucata } from "../pecas/ferro/sucata";
import { Cano, Copias, P, Torno, geo } from "../pecas/formas";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World, solve, soma } from "../v4/atuar";
import { desenho } from "../v4/malha";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Mae, Preso } from "../elenco/objetos-adultos";
import type { Rua, Saida14 } from "./Ep";
import { CasacoVermelho, MAE_PRETA } from "./lugar04";
import { Ele10, parado } from "./lugar10";
import { EU8 } from "./lugar08";
import { palmaM } from "./lugar09";
import { PomboDorme } from "../pecas/bichos/aves";
import { Gente, L, LuzCara, S, naCara, naRua } from "./util14";
import { T } from "./tempo";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];

// ---------------- medidas ----------------
/** asfalto, meio da pista, treliça do sul (a do sol) e a do norte, viga de baixo, banzo de cima, ponta do vão */
export const PISTA = 6.96, ZM = -2.78, ZF = -0.36, ZT = -5.2, VIGA = 6.2, TOPO = 10.2, PONTA = 31;

// ================= O ÍMÃ CHEIO =================
/** onde ele está colado e o lugar marcado da mãe, no zero do ímã. Os dois rostos ficam na mesma altura; o nariz de um olha o do outro com `ry` ±1,2 */
export const ELE_IMA: V3 = [-0.31, -1.76, 0.5], MAE_IMA: V3 = [0.32, -2.19, 0.52], ALTO_IMA = -0.75;
/** a pose dele no ímã: a mesma em que ele parou, um pé no ar; os braços colados na porta de geladeira atrás dele */
export const COLADO: PoseP = { pit: -0.03, np: 0.04, m0: [0.42, -0.72, -0.22], m1: [0.42, -0.72, -0.22], h0: "aberta", h1: "aberta" };
export const eleNoIma = (x: PoseP = {}, w: Partial<World> = {}): ((u: number) => S) => parado({ ...COLADO, ...x }, { pos: ELE_IMA, ry: 0, ...w });
export type ImaCheioP = { c: Ctx; /** a câmera no zero do ímã (`paraIma`) */ cam: V3; p?: V3; r?: V3; /** o disco de aço e as correntes. Falso quando já está pendurado no guindaste */ disco?: boolean; /** 0..1 tudo oscila e as portas batem */ balanca?: number; /** o que não entra */ sem?: ("ele" | "pombo" | "sofa")[]; /** a atuação dele, no zero do ímã */ f?: (u: number) => S; q?: number; /** 0..1 o olho dele acende; portinha */ olho?: number; porta?: number; /** 0..1 o pombo abre o olho */ pomboOlho?: number; luz?: number; /** 0..1 abre a geladeira verde atrás dos dois */ meio?: number; treme?: number; liga?: number; children?: React.ReactNode };
/** o sofá de molas do ferro-velho, em amarelo: o original é vermelho, e neste filme só o casaco dela é. Origem no chão, assento a 0,42 m, frente +z. `mola` 0..1 = afunda */
const AMA = "#ffb52b", troca = (e: any): any => { if (Array.isArray(e)) return e.map(troca); if (!React.isValidElement(e)) return e; const p = e.props as any; if (typeof e.type === "function" && !["m", "geo", "pts", "s", "ms"].some((k) => k in p)) return <React.Fragment key={e.key ?? undefined}>{troca((e.type as any)(p))}</React.Fragment>; const x: any = {}; if (p.c === "#cf4560") x.c = AMA; if (p.o?.sob === "#ee9a9a") x.o = { ...p.o, sob: "#fff0b8" }; const f = p.children; return f === undefined ? React.cloneElement(e as any, x) : React.cloneElement(e as any, x, ...(Array.isArray(f) ? f.map(troca) : [troca(f)])); };
export const Sofa12: React.FC<{ p?: V3; r?: V3; s?: number; t?: number; treme?: number; mola?: number }> = ({ t = 0, ...r }) => <>{troca((SofaVelho as any)({ t, ...r }))}</>;
/** a sucata com a bicicleta azul (a dela é vermelha) */
const semVermelho = (e: any): any => { if (Array.isArray(e)) return e.map(semVermelho); if (!React.isValidElement(e)) return e; if (e.type === BicicletaTorta) return React.cloneElement(e as any, { c: "#3f8fe8" }); const f = (e.props as any).children; return f === undefined ? e : React.cloneElement(e as any, {}, ...(Array.isArray(f) ? f.map(semVermelho) : [semVermelho(f)])); };
const Sucata12: React.FC<React.ComponentProps<typeof Sucata>> = (p) => <>{semVermelho((Sucata as any)(p))}</>;
/** onde o sofá está pendurado, no zero do ímã (encosto grudado nas geladeiras de baixo, frente +z) */
export const SOFA_IMA: V3 = [0, -2.92, 0.92];
/** trinta geladeiras de cores diferentes, o sofá embaixo, ele colado com um pé no ar e o pombo chocando */
export const ImaCheio: React.FC<ImaCheioP> = ({ c, cam, p, r, disco = true, balanca = 0.7, sem = [], f = eleNoIma(), q = 1200, olho = 0, porta = 0.5, pomboOlho = 0, luz = 0, meio = 0, treme = 0.2, liga = 1, children }) => <group position={p} rotation={r}>{disco ? <ImaNovo t={c.t} liga={liga} treme={treme} /> : null}<Sucata12 t={c.t} balanca={balanca} luz={luz} meio={meio} sofa={false} />{sem.includes("sofa") ? null : <group position={[SOFA_IMA[0], SOFA_IMA[1] + 0.86, SOFA_IMA[2] - 0.35]} rotation={[0.05 + 0.03 * balanca * Math.sin(c.t * 1.2 + 1), 0.04, 0.05 + 0.03 * balanca * Math.sin(c.t * 1.4)]}><Sofa12 p={[0, -0.86, 0.35]} t={c.t} treme={balanca} /></group>}{sem.includes("ele") ? null : <Ele10 c={c} cam={cam} f={f} q={q} porta={porta} olho={olho} />}{sem.includes("pombo") || sem.includes("ele") ? null : <group position={naCara(EU8, f(c.tt), [-0.3, 0.6, 0.08])} rotation={[0, 0.3, 0.12]}><PomboDorme p={[0, -0.02, 0]} t={c.t} s={0.8} olho={pomboOlho} /></group>}{children}</group>;

// ================= O GUINDASTE NA PONTE =================
export const ANG12 = 1.06, CABO12 = 1.0;
export type Est12 = { /** x do eixo que gira; a frente fica 4,3 m à frente, o ímã 6,4 m atrás */ px: number; y?: number; pz?: number; ry?: number; /** tomba para o rio (rad, em volta das rodas do sul) */ tomba?: number; ang?: number; giro?: number; cabo?: number; /** balanço do cabo: [para a frente e para trás, para os lados], rad no mundo */ bal?: [number, number]; /** para onde o nicho olha, no mundo (padrão: para trás, −x, de onde ela vem) */ ima?: number; liga?: number; treme?: number };
/** o caminhão cruza a ponte devagar, a 2,6 m/s; entra quando a voz diz */
export const ENTRA = T("12.8"), VELO = 2.6;
export const est12 = (t: number, x0 = -33, t0 = ENTRA): Est12 => ({ px: x0 + VELO * (t - t0), bal: [0.045 * Math.sin(t * 1.5), 0.03 * Math.cos(t * 1.15)], treme: 0.2 });
const base = (e: Est12) => { const y = e.y ?? PISTA, z = e.pz ?? ZM, m = new THREE.Matrix4().makeTranslation(e.px, y, z); if (e.tomba) m.premultiply(new THREE.Matrix4().makeTranslation(0, y, z + 1.25).multiply(new THREE.Matrix4().makeRotationX(e.tomba)).multiply(new THREE.Matrix4().makeTranslation(0, -y, -z - 1.25))); return m.multiply(new THREE.Matrix4().makeRotationY(e.ry ?? 0)); };
const balLocal = (e: Est12): [number, number] => { const a = (e.giro ?? PI) + (e.ry ?? 0), [f, l] = e.bal ?? [0, 0]; return [f * Math.cos(a) - l * Math.sin(a), f * Math.sin(a) + l * Math.cos(a)]; };
const giraIma = (e: Est12) => (e.ima ?? -PI / 2) - (e.giro ?? PI) - (e.ry ?? 0);
/** zero do ímã no mundo, já com lança, cabo e balanço */
export const matIma = (e: Est12) => { const a = e.ang ?? ANG12, [bz, bx] = balLocal(e), q = new THREE.Matrix4(); return base(e).multiply(q.clone().makeRotationY(e.giro ?? PI)).multiply(q.clone().makeTranslation(EIXO[0] + LANCA * Math.cos(a) + 0.18, EIXO[1] + LANCA * Math.sin(a), 0)).multiply(q.clone().makeRotationFromEuler(new THREE.Euler(bx, 0, bz))).multiply(q.clone().makeTranslation(0, -(e.cabo ?? CABO12) - 3.74, 0)).multiply(q.clone().makeRotationY(giraIma(e))); };
/** ponto do ímã → mundo; e a câmera do mundo → no zero do ímã */
export const doIma = (e: Est12, p: V3): V3 => v3(V(...p).applyMatrix4(matIma(e))), paraIma = (e: Est12, p: V3): V3 => v3(V(...p).applyMatrix4(matIma(e).invert()));
/** ponto do caminhão (frente +x, chão 0) → mundo */
export const doCarro = (e: Est12, p: V3): V3 => v3(V(...p).applyMatrix4(base(e)));
/** fone de ouvido de espuma laranja, no espaço da cabeça */
export const FoneOuvido: React.FC = () => <>{[-1, 1].map((s) => <group key={s} position={[s * 0.53, -0.02, 0.02]} rotation={[0, 0, (s * PI) / 2]}><Torno pts={[[0, -0.12], [0.15, -0.12], [0.19, -0.06], [0.19, 0], [0.16, 0.05], [0, 0.06]]} rd={0.02} m="algodao" c="#ff8a2b" o={{ m: 0.12 }} traco={0.7} /><Torno pts={[[0, -0.19], [0.1, -0.19], [0.12, -0.12], [0, -0.11]]} rd={0.012} m="plasticoBrilho" c="#fff0d0" /></group>)}<Cano pts={Array.from({ length: 11 }, (_, i): V3 => { const a = (i / 10) * PI; return [0.6 * Math.cos(a), 0.02 + 0.62 * Math.sin(a), 0.02]; })} d={0.05} m="inox" c="#e8eef8" traco={0.6} /></>;
/** o motorista canta de olho fechado */
export const CANTA = (u: number): PoseP => { const la = Math.abs(Math.sin(u * 5.4)); return soma(P0(F.gargalha, { ag: 0.5, m0: [-0.05, -0.1, 0.8], m1: [-0.05, -0.1, 0.8], h0: "punho", h1: "punho", np: -0.12 }), { mo: -0.45 * la, cr: 0.09 * Math.sin(u * 2.7), nr: 0.12 * Math.sin(u * 2.7 + 0.4) }); };
export type Guindaste12P = { c: Ctx; cam: V3; e: Est12; /** o que o ímã leva (`false` = vazio) */ ima?: Partial<Omit<ImaCheioP, "c" | "cam" | "disco">> | false; /** gente e coisa no zero do ímã; recebe a câmera nesse zero */ noIma?: (cam: V3) => React.ReactNode; motorista?: ((u: number) => PoseP) | false; patina?: number; qMot?: number };
export const Guindaste12: React.FC<Guindaste12P> = ({ c, cam, e, ima, noIma, motorista = CANTA, patina = 0, qMot = 700 }) => { const M = base(e), cC = v3(V(...cam).applyMatrix4(M.clone().invert())), cI = paraIma(e, cam), b = balLocal(e);
  const mot = (u: number): S => { const p = P0(typeof motorista === "function" ? motorista(u) : {}), j = solve(R.MOTORISTA, p, { pos: [0, 0, 0], ry: PI / 2 }); return { p, w: { pos: [BANCO[0], BANCO[1] - j.pel.y * R.MOTORISTA.k, BANCO[2]], ry: PI / 2 } }; };
  return <group matrixAutoUpdate={false} matrix={M}><GuindasteNovo t={c.t} ang={e.ang ?? ANG12} giro={e.giro ?? PI} cabo={e.cabo ?? CABO12} balanca={b} roda={-e.px / 0.52 - patina} treme={e.treme ?? 0.2} liga={e.liga ?? 1} preso={<group rotation={[0, giraIma(e), 0]}>{ima === false ? null : <ImaCheio c={c} cam={cI} disco={false} {...ima} />}{noIma?.(cI)}</group>} />{motorista === false ? null : <><Gente c={c} cam={cC} d={R.MOTORISTA} f={mot} seed={77} q={qMot} /><Preso d={R.MOTORISTA} at={L(c, mot)} t={c.t} seed={77}>{(j) => <group position={j.head} quaternion={j.qh} scale={R.MOTORISTA.headK}><FoneOuvido /></group>}</Preso></>}</group>; };

// ================= OS PARAFUSOS DELA =================
type Fu = { p: V3; k: number };
/** a face de fora da viga do sul: duas filas na alma, uma na aba, oito em cada chapa de nó */
const furos = (() => { let F0: Fu[] | undefined; return () => (F0 ??= (() => { const L: Fu[] = [], f = 0.152; for (let i = 0; i < 238; i++) { const x = -30.8 + i * 0.26; L.push({ p: [x, VIGA + 0.135, f], k: 1.05 }, { p: [x + 0.13, VIGA + 0.335, f], k: 1.05 }); if (i % 2 === 0) L.push({ p: [x + 0.06, VIGA + 0.5, 0.252], k: 0.85 }); } for (let i = 0; i <= 20; i++) for (const [dx, dy] of [[-0.32, -0.12], [-0.11, -0.12], [0.11, -0.12], [0.32, -0.12], [-0.24, 0.06], [0.24, 0.06], [-0.1, 0.2], [0.1, 0.2]]) L.push({ p: [-30 + i * 3 + dx, VIGA + 0.8 + dy, 0.15], k: 1.15 }); return L; })()); })();
const digT = () => desenho("c12-digital", 1, 1, 150, (g) => { g.fillStyle = "rgba(24,20,36,0.93)"; g.beginPath(); g.ellipse(0, 0, 0.3, 0.42, 0.1, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.lineWidth = 0.024; for (let i = 0; i < 6; i++) { g.beginPath(); for (let k = 0; k <= 44; k++) { const a = -0.5 * PI + (k / 44) * PI * 1.9, r = 0.05 + 0.066 * i, x = Math.cos(a) * r * 0.76 + 0.012 * i, y = Math.sin(a) * r * 1.1 + 0.04; (k ? g.lineTo : g.moveTo).call(g, x, y); } g.stroke(); } g.globalCompositeOperation = "source-over"; });
let DIG: THREE.MeshStandardMaterial | undefined; const digM = () => (DIG ??= new THREE.MeshStandardMaterial({ map: digT(), transparent: true, depthWrite: false, roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
/** um tremor de parafuso: [gira, sai, sobe]. Cada um na sua hora; nenhum passa de 7 mm */
export const tremor12 = (t: number, i: number, k: number): V3 => [k * 0.16 * Math.sin(t * (58 + 24 * rnd(i)) + 6.28 * rnd(i * 3)), k * 0.007 * Math.abs(Math.sin(t * (47 + 20 * rnd(i * 5)) + i)), k * 0.003 * Math.sin(t * (71 + 19 * rnd(i * 7)) + i * 2)];
/** os parafusos da mãe por cima dos rebites da cidade, com a digital preta em cada cabeça. `treme` 0..1, ou uma função do x · `de`/`ate` = trecho em x */
export const ParafusosDela: React.FC<{ t: number; treme?: number | ((x: number) => number); de?: number; ate?: number; z?: number; lado?: 1 | -1; digital?: boolean }> = ({ t, treme = 1, de = -31, ate = 31, z = ZF, lado = 1, digital = true }) => { const Lt = furos().map((f, i) => ({ ...f, i })).filter((f) => f.p[0] >= de && f.p[0] <= ate), N = Lt.map(({ p, k, i }) => { const [g, s, u] = tremor12(t, i, typeof treme === "function" ? treme(p[0]) : treme); return { p: [p[0], p[1] + u, z + lado * (p[2] + s)] as V3, g: rnd(i * 7) * PI + g, k, i }; });
  return <><Copias geo={cabecaG()} m="metalPintado" c="#ffc65a" o={{ sob: "#d98a4a", gasto: 1, lasca: 0.3, m: 0.4 }} ms={N.map(({ p, g, k }) => [p, [(lado * PI) / 2, g, 0], k])} />{digital ? <Copias geo={geo("c12-dig", () => new THREE.PlaneGeometry(0.062, 0.062))} m={digM()} sh={false} ms={N.map(({ p, g, k, i }) => [[p[0], p[1], p[2] + lado * 0.0555 * k], [0, lado > 0 ? 0 : PI, g + 0.7 * (rnd(i * 11) - 0.5)], k])} /> : null}</>; };

// ================= A PONTE AO AMANHECER =================
const TODOS = LUGARES.map((l) => l.nome);
export type PonteDiaP = { c: Ctx; cam: V3; hora?: number; /** o guindaste (null = ainda não chegou) */ e?: Est12 | null; g?: Partial<Omit<Guindaste12P, "c" | "cam" | "e">>; /** parafusos: 0..1 ou função do x; `null` = sem eles */ treme?: number | ((x: number) => number) | null; trecho?: [number, number]; sem?: string[]; children?: React.ReactNode };
/** a cidade nas duas margens, o rio, a ponte, os parafusos dela e o guindaste em cima */
export const PonteDia: React.FC<PonteDiaP> = ({ c, cam, hora = 6, e, g, treme = 0, trecho, sem = [], children }) => <><Some.Provider value={["heroi", "mae", "avo", "lia", "teo", "duda"]}><Cidade cam={cam} t={c.t + 40} hora={hora} noite={hora < 6 ? 0.6 : 0.2} sem={["passeio", "transito", "vida", ...sem]} semGente={TODOS} /></Some.Provider>{treme === null ? null : <ParafusosDela t={c.t} treme={treme} de={trecho?.[0]} ate={trecho?.[1]} />}{e ? <Guindaste12 c={c} cam={cam} e={e} {...g} /> : null}{children}</>;
type OP = Omit<PonteDiaP, "c" | "cam" | "children"> & Omit<Partial<Saida14>, "rua" | "cam" | "nos"> & { em?: V3; r?: number; /** luz no rosto, do lado da câmera */ cara?: number; de?: V3; rua?: Partial<Rua> };
/** plano na ponte: `em` = onde está a ação (sombra nítida e luz de rosto), `r` = raio da sombra */
export const naPonteDia = (c: Ctx, cam: Cam, nos: React.ReactNode, o: OP = {}): Saida14 => { const { hora = 6, e, g, treme, trecho, sem, em = cam.l, r = 8, cara = 0.45, de, rua, ...x } = o; return naRua(cam, <><PonteDia c={c} cam={cam.p} hora={hora} e={e} g={g} treme={treme} trecho={trecho} sem={sem} /><LuzCara de={de ?? [cam.p[0], cam.p[1] + 1, cam.p[2]]} a={em} c="#ffe2c4" k={cara} />{nos}</>, { hora, boke: 1.2, ao: 0.16, ...x, rua: { sombra: { p: em, r }, ...rua } }); };

// ================= A MÃE, A CHAVE E O CASACO =================
/** a chave na mão `i`, com a boca apontada para `dir` (mundo) */
export const ChaveMao: React.FC<{ s: S; i?: 0 | 1; dir: V3; rola?: number; k?: number; d?: Def }> = ({ s, i = 0, dir, rola = 0, k = 1, d = MAE_PRETA }) => { const m = palmaM(d, s, i), D = V(...dir).normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), D).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rola)); return <ChaveNova p={v3(V(...m).addScaledVector(D, 0.17 * k))} q={q} s={k} />; };
/** o casaco preso pela gola na mão `i`, voando para trás. `para` = para onde a barra aponta (mundo) */
export const CasacoMao: React.FC<{ s: S; i?: 0 | 1; para: V3; t: number; bate?: number; k?: number; d?: Def }> = ({ s, i = 1, para, t, bate = 1, k = 1.05, d = MAE_PRETA }) => { const m = palmaM(d, s, i), D = V(...para).normalize().negate(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), D); return <group position={m} quaternion={q}><group rotation={[0.16 * bate * Math.sin(t * 17), 0.35 * bate * Math.sin(t * 9), 0.2 * bate * Math.sin(t * 13 + 1)]}><CasacoVermelho p={[0, -0.05, 0]} s={k} bal={0.35 * bate * Math.sin(t * 15)} /></group></group>; };
type Mae12P = { c: Ctx; cam: V3; f: (u: number) => S; q?: number; /** para onde a boca da chave aponta (sem isto, a chave fica no cordão) */ chave?: (u: number) => V3; i?: 0 | 1; /** para onde a barra do casaco voa */ casaco?: (u: number) => V3; bate?: number; vida?: number; solta?: number };
/** a mãe da corrida: mãos pretas, a chave numa mão, o casaco na outra */
export const Mae12: React.FC<Mae12P> = ({ c, cam, f, q = 1600, chave, i = 0, casaco, bate = 1, vida = 1, solta = 0.95 }) => { const s = f(c.tt); return <><Mae d={MAE_PRETA} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam} q={q} seed={2} vida={vida} a={() => { let n = 0; return { solta, /* `Mae` lê duas vezes: a 1ª tira a chave do cordão, a 2ª poria na mão a do poste da ponte */ get chave() { return !!chave && n++ % 2 === 0; } }; }} />{chave ? <ChaveMao s={s} i={i} dir={chave(c.tt)} /> : null}{casaco ? <CasacoMao s={s} i={i ? 0 : 1} para={casaco(c.tt)} t={c.t} bate={bate} /> : null}</>; };
/** ela no lugar marcado do ímã */
export const maeNoIma = (p: PoseP = {}, w: Partial<World> = {}): S => ({ p: P0(p), w: { pos: MAE_IMA, ry: 0, ...w } });
void P; void cl; void kf; void mix; void sm;
