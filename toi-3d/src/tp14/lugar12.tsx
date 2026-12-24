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
import { Placa, desenho, toonM } from "../v4/malha";
import { bolhaT } from "../v4/ator";
import { Dir } from "../v4/luz";
import { Ceu, NuvemFofa } from "../v4/mundo";
import { Amb, Ambiente } from "../pecas/luz";
import { LANCES, porDegrau } from "../pecas/campo/planta";
import { naEscada } from "../pecas/campo/arquibancada";
import { Massa } from "../pecas/rua/fachada";
import { NomeLance, assento } from "./estadio";
import { Campo7 } from "./lugar07";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Mae, Preso } from "../elenco/objetos-adultos";
import type { Rua, Saida14 } from "./Ep";
import { CasacoVermelho, MAE_PRETA } from "./lugar04";
import { Ele10, HP, m, parado } from "./lugar10";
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
export const ImaCheio: React.FC<ImaCheioP> = ({ c, cam, p, r, disco = true, balanca = 0.7, sem = [], f = eleNoIma(), q = 1200, olho = 0, porta = 0.5, pomboOlho = 0, luz = 0, meio = 0, treme = 0.2, liga = 1, children }) => <group position={p} rotation={r}>{disco ? <ImaNovo t={c.t} liga={liga} treme={treme} /> : null}<Sucata12 t={c.t} balanca={balanca} luz={luz} meio={meio} sofa={false} />{sem.includes("sofa") ? null : <group position={[SOFA_IMA[0], SOFA_IMA[1] + 0.86, SOFA_IMA[2] - 0.35]} rotation={[0.05 + 0.03 * balanca * Math.sin(c.t * 1.2 + 1), 0.04, 0.05 + 0.03 * balanca * Math.sin(c.t * 1.4)]}><Sofa12 p={[0, -0.86, 0.35]} t={c.t} treme={balanca} /></group>}{sem.includes("ele") ? null : <Ele10 c={c} cam={cam} f={f} q={q} porta={porta} olho={olho} />}{sem.includes("pombo") || sem.includes("ele") ? null : <group position={naCara(EU8, f(c.tt), [-0.34, 0.58, 0.2])} rotation={[0.1, 0.3, 0.2]}><PomboDorme p={[0, -0.02, 0]} t={c.t} s={0.8} olho={pomboOlho} /></group>}{children}</group>;

// ================= O GUINDASTE NA PONTE =================
export const ANG12 = 1.06, CABO12 = 1.0;
export type Est12 = { /** x do eixo que gira; a frente fica 4,3 m à frente, o ímã 6,4 m atrás */ px: number; y?: number; pz?: number; ry?: number; /** tomba para o rio (rad, em volta das rodas do sul) */ tomba?: number; ang?: number; giro?: number; cabo?: number; /** balanço do cabo: [para a frente e para trás, para os lados], rad no mundo */ bal?: [number, number]; /** para onde o nicho olha, no mundo (padrão: para trás, −x, de onde ela vem) */ ima?: number; liga?: number; treme?: number };
/** o caminhão cruza a ponte devagar, a 2,6 m/s; entra quando a voz diz */
export const ENTRA = T("12.8"), VELO = 2.6;
export const est12 = (t: number, x0 = -33, t0 = ENTRA): Est12 => ({ px: x0 + VELO * (t - t0), bal: [0.045 * Math.sin(t * 1.5), 0.03 * Math.cos(t * 1.15)], treme: 0.2 });
const base = (e: Est12) => { const y = e.y ?? PISTA, z = e.pz ?? ZM, m = new THREE.Matrix4().makeTranslation(e.px, y, z); if (e.tomba) m.premultiply(new THREE.Matrix4().makeTranslation(0, y, z + 1.25).multiply(new THREE.Matrix4().makeRotationX(e.tomba)).multiply(new THREE.Matrix4().makeTranslation(0, -y, -z - 1.25))); return m.multiply(new THREE.Matrix4().makeRotationY(e.ry ?? 0)); };
/** o cabo pende sempre a prumo (mais o balanço), mesmo com o caminhão tombado: devolve o `balanca` do guindaste */
const balLocal = (e: Est12): [number, number] => { const [f, l] = e.bal ?? [0, 0], q = V(Math.sin(f), -1, Math.sin(l)).normalize().applyMatrix4(new THREE.Matrix4().extractRotation(base(e).multiply(new THREE.Matrix4().makeRotationY(e.giro ?? PI))).invert()); return [Math.asin(cl(q.x, -1, 1)), Math.atan2(-q.z, -q.y)]; };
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

// ================= O ESTÁDIO ÀS CINCO DA MANHÃ =================
const AMB_A: Amb = { ceu: "#8ea2f4", meio: "#8793e6", chao: "#5560ac", luzes: [[[0.9, 0.3, 0.3], [0.9, 0.35], "#d3e2ff", 5], [[-0.6, 0.6, -0.5], [0.9, 0.6], "#8ea0ff", 2]], i: 0.55 };
/** azul das cinco: claridade fria do nascente, sombra mole; nada quente, para o casaco ser a única cor quente */
export const luzAurora = (alvo: V3, r = 6, k = 1): React.ReactNode => <><hemisphereLight args={["#aec4ff", "#6670bd", 1.3 * k]} /><Dir dir={[0.55, 0.62, 0.62]} alvo={alvo} c="#cbdcff" i={1.35 * k} r={r} far={Math.max(50, r * 8)} sombra mole={0.35} /><Dir dir={[-0.4, 0.5, -0.9]} alvo={alvo} c="#8fa4ff" i={1.0} /><Ambiente a={AMB_A} /></>;
export type AuroraP = Omit<Partial<Saida14>, "cam" | "nos"> & { em?: V3; r?: number; lances?: NomeLance[]; cara?: number; de?: V3; k?: number; /** lances com a cidade dormindo neles */ povo?: NomeLance[]; /** segundos desde que todo mundo abriu o olho (negativo = dormem) */ acorda?: number; tira?: (d: Dorme) => boolean };
/** o campo às cinco da manhã, com a arquibancada cheia de gente dormindo sentada */
export const aurora = (c: Ctx, cam: Cam, nos: React.ReactNode, { em = HP, r = 4, lances = ["principal"], povo = lances, acorda = -1, tira, cara = 0.5, de, k = 1, ...o }: AuroraP = {}): Saida14 => ({ cam, luz: <>{luzAurora(em, r, k)}<LuzCara de={de ?? [cam.p[0], cam.p[1] + 1.2, cam.p[2]]} a={em} c="#e2e8ff" k={cara} /></>, boke: 1.8, ao: 0.16, vin: 0.3, sat: -0.06, nevoa: ["#93a6ee", 18, 170], ...o,
  nos: <><Campo7 t={c.t} mo={0.3} gente={false} placar={[3, 4]} lances={lances} furo grama={cam.p[1] > 2.4 ? undefined : [em[0], em[2]]} /><Ceu alto="#3d56bd" baixo="#b4c5f8" nuvens={false} />{[[-60, 30, -150, 9, 2], [35, 40, -160, 11, 4], [150, 34, -40, 9, 3]].map(([x, y, z, s, n]) => <NuvemFofa key={n} p={[x + ((0.3 * c.t) % 40), y, z]} s={s} n={n} />)}<Dormidos L={povo.flatMap((n) => noLance(n)).filter((d) => !tira?.(d))} t={c.t} acorda={acorda} />{nos}</> });
// ---------------- a cidade dormindo sentada ----------------
/** alguém dormindo: `p` = onde o quadril encosta, `ry` = para onde olha, `chao` = perna esticada na grama */
export type Dorme = { p: V3; ry: number; i: number; chao?: boolean };
const LADO = new Map<string, Dorme[]>();
/** os lugares de um lance da arquibancada, menos escada e uns vazios */
export const noLance = (nome: NomeLance): Dorme[] => { let Q = LADO.get(nome); if (!Q) { const l = LANCES.find((x) => x.nome === nome)!; Q = []; for (let i = 0; i < l.n; i++) for (let j = 0; j < porDegrau(l); j++) { const n = i * 131 + j * 7 + l.ry * 900; if (naEscada(l, j) || rnd(n) < 0.03) continue; const a = assento(nome, i, j); Q.push({ p: [a.p[0], a.p[1] + 0.02, a.p[2]], ry: a.ry + 0.3 * (rnd(n + 1) - 0.5), i: Math.round(n) }); } LADO.set(nome, Q); } return Q; };
/** a roda no gramado em volta dele: anéis de [raio, quantos]; `corta` = rad livres em volta da frente dele */
export const naRoda = (aneis: [number, number][], corta = 0): Dorme[] => aneis.flatMap(([r, n], k) => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5 * (k % 2) + 0.4 * (rnd(i * 7 + k * 31) - 0.5)) / n) * 2 * PI, R0 = r + 0.3 * (rnd(i * 3 + k * 17) - 0.5), p = m([Math.sin(a) * R0, 0.02, Math.cos(a) * R0]); return { a, d: { p, ry: Math.atan2(HP[0] - p[0], HP[2] - p[2]) + 0.5 * (rnd(i + k) - 0.5), i: 4000 + i * 13 + k * 97, chao: true } as Dorme }; })).filter(({ a }) => Math.min(a, 2 * PI - a) > corta).map((x) => x.d);
const PELE = "#fff6ee", caraD = (k: 0 | 1 | 2) => desenho(`c12-cara${k}`, 2, 1, 512, (g) => { g.fillStyle = PELE; g.fillRect(-1, -0.5, 2, 1); g.save(); g.translate(-0.5, 0); g.scale(1.06, 1.137); g.lineCap = "round"; const T = "#241a33", oval = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, risco = (w: number, c: string, f: () => void) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); f(); g.stroke(); };
  for (const s of [-1, 1]) { oval(s * 0.185, 0.075, 0.05, 0.032, "#ffb3bb"); if (k < 2) risco(0.024, T, () => { g.moveTo(s * 0.108 - 0.056, -0.012); g.quadraticCurveTo(s * 0.108, 0.05, s * 0.108 + 0.056, -0.012); }); else { oval(s * 0.108, -0.02, 0.078, 0.1, T); oval(s * 0.108, -0.02, 0.062, 0.084, "#ffffff"); oval(s * 0.108, -0.026, 0.044, 0.06, "#6a3a20"); oval(s * 0.108, -0.026, 0.026, 0.038, T); oval(s * 0.108 - 0.018, -0.052, 0.014, 0.018, "#ffffff"); }
    const y = k === 2 ? -0.185 : -0.115; risco(0.02, "#3b2a26", () => { g.moveTo(s * 0.055, y + 0.006); g.quadraticCurveTo(s * 0.108, y - 0.026, s * 0.16, y + 0.01); }); }
  risco(0.013, T, () => { g.moveTo(0.006, 0.03); g.quadraticCurveTo(0.032, 0.062, 0.004, 0.07); }); if (k === 1) oval(0, 0.15, 0.05, 0.056, "#7c1f33"); else if (k === 2) oval(0, 0.15, 0.03, 0.034, "#7c1f33"); else risco(0.016, T, () => { g.moveTo(-0.04, 0.138); g.quadraticCurveTo(0, 0.152, 0.04, 0.136); }); g.restore(); });
const gD = (k: string, f: (m: Massa) => void) => geo(`c12-d-${k}`, () => { const M = new Massa(); f(M); const g = M.geo(); g.userData.inteira = true; return g; }), esf = (M: Massa, p: V3, s: V3 | number, n = 10) => M.add(new THREE.SphereGeometry(0.5, n, Math.ceil(n * 0.7)), p, [0, 0, 0], s), tubo = (M: Massa, a: V3, b: V3, r: number) => { const A = V(...a), B = V(...b), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize())); return M.add(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 7, 1, true), v3(A.clone().add(B).multiplyScalar(0.5)), [q.x, q.y, q.z]); };
const PERNA: Record<string, (M: Massa) => void> = { cad: (M) => { for (const s of [-1, 1]) { tubo(M, [s * 0.1, 0.09, 0], [s * 0.12, 0.1, 0.27], 0.085); esf(M, [s * 0.12, 0.1, 0.27], 0.17, 7); tubo(M, [s * 0.12, 0.09, 0.27], [s * 0.12, -0.2, 0.31], 0.075); } }, chao: (M) => { for (const s of [-1, 1]) tubo(M, [s * 0.1, 0.09, 0], [s * 0.2, 0.07, 0.52], 0.082); } }, PE: typeof PERNA = { cad: (M) => { for (const s of [-1, 1]) esf(M, [s * 0.13, -0.25, 0.37], [0.17, 0.13, 0.28], 8); }, chao: (M) => { for (const s of [-1, 1]) esf(M, [s * 0.215, 0.12, 0.56], [0.16, 0.27, 0.14], 8); } };
const CORTE: ((M: Massa) => void)[] = [(M) => esf(M, [0, 0.055, -0.045], [0.66, 0.55, 0.6], 14), (M) => { esf(M, [0, 0.055, -0.045], [0.67, 0.55, 0.61], 14); esf(M, [0, 0.38, -0.08], 0.24, 9); }, (M) => { esf(M, [0, 0.05, -0.05], [0.68, 0.56, 0.62], 14); esf(M, [0, -0.13, -0.16], [0.6, 0.62, 0.34], 10); }, (M) => { esf(M, [0, 0.075, -0.03], [0.67, 0.53, 0.63], 14); M.add(new THREE.CylinderGeometry(0.3, 0.32, 0.03, 14), [0, 0.13, 0.2], [0.12, 0, 0]); }, (M) => { for (let i = 0; i < 13; i++) { const a = i * 2.4, h = i / 13; esf(M, [Math.sin(a) * 0.3 * Math.sqrt(1 - h * h * 0.9), 0.05 + 0.24 * h, -0.05 + Math.cos(a) * 0.27 * Math.sqrt(1 - h * h * 0.9)], 0.24, 7); } }];
const COR_R = ["#7fb0ff", "#8f7cf0", "#58b8d8", "#6fc7a8", "#c3b2ff", "#4f78d8", "#f2e6b0", "#9ad1ff", "#b6d98a", "#e7c4e8"], COR_C = ["#39458f", "#2f5a9a", "#5a4a8c", "#3c6f7f", "#7a78b8"], COR_H = ["#3a2c38", "#5a3826", "#8a5a36", "#2a2140", "#c9a05a", "#cfcbe0", "#6d3f2a"], pg = <X,>(a: X[], q: number) => a[Math.floor(q * a.length) % a.length];
/** cada um no seu jeito impossível: tomba para o vizinho, cabeça para trás de boca aberta, cabeça no joelho. No `acorda` zero, todos os olhos trocam no mesmo quadro; as cabeças se levantam depois */
export const Dormidos: React.FC<{ L: Dorme[]; t: number; acorda?: number }> = ({ L: Q, t, acorda = -1 }) => { const lote: Record<string, [V3, V3?, (V3 | number)?, string?][]> = {}, poe = (k: string, M: THREE.Matrix4, s: V3, c?: string) => { const p = V(0, 0, 0), q = new THREE.Quaternion(), z = V(1, 1, 1); M.decompose(p, q, z); const e = new THREE.Euler().setFromQuaternion(q); (lote[k] ??= []).push([[p.x, p.y, p.z], [e.x, e.y, e.z], [z.x * s[0], z.y * s[1], z.z * s[2]], c ?? "#ffffff"]); }, m4 = (p: V3, r: V3) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r, "YXZ")).setPosition(...p);
  for (const d of Q) { const r = (a: number) => rnd(d.i * 1.37 + a * 7.77), h = r(1) < 0.2 ? 0.76 + 0.1 * r(2) : 0.95 + 0.14 * r(2), g = 0.94 + 0.24 * r(3), jeito = r(4), lev = sm(0.04, 0.2 + 0.12 * r(5), acorda), resp = 0.012 * Math.sin(t * 1.7 + d.i), s = r(6) < 0.5 ? -1 : 1;
    // [tronco para a frente, tronco para o lado, cabeça para baixo, cabeça para o lado]
    const jt = jeito < 0.34 ? [0.05, s * 0.34, 0.12, s * 0.42] : jeito < 0.58 ? [-0.2, s * 0.06, -0.72, s * 0.16] : jeito < 0.78 ? [0.42, 0, 0.5, s * 0.14] : jeito < 0.9 ? [-0.05, s * 0.12, -0.1, s * 0.72] : [0.98, 0, 0.3, s * 0.3], [a, b, cp, cr] = jt.map((v) => v * (1 - 0.86 * lev)), B = m4(d.p, [0, d.ry, 0]).multiply(new THREE.Matrix4().makeScale(h, h, h)), kd = d.chao ? "chao" : "cad";
    poe(`perna-${kd}`, B, [1, 1, 1], pg(COR_C, r(7))); poe(`pe-${kd}`, B, [1, 1, 1], pg(["#ffffff", "#8fb4ff", "#d9d4f0"], r(8))); const Tr = B.clone().multiply(m4([0, 0.09, 0], [a + resp, 0, -b])); poe("tronco", Tr, [g, 1, g], pg(COR_R, r(9))); poe("braco", Tr, [g, 1, g], pg(COR_R, r(9))); poe("mao", Tr, [g, 1, g], PELE);
    const C = Tr.clone().multiply(m4([0, 0.76 + 0.05 * lev, 0.03], [cp - a * 0.4 + 1.6 * resp, 0, -cr])); poe(acorda >= 0 ? "cara2" : jeito >= 0.34 && jeito < 0.58 ? "cara1" : "cara0", C, [1, 1, 1]); const k = Math.floor(r(10) * 5); poe(`corte${k}`, C, [1, 1, 1], k === 3 ? pg(COR_R, r(11)) : pg(COR_H, r(11))); }
  const G: Record<string, () => THREE.BufferGeometry> = { "perna-cad": () => gD("pcad", PERNA.cad), "perna-chao": () => gD("pchao", PERNA.chao), "pe-cad": () => gD("ecad", PE.cad), "pe-chao": () => gD("echao", PE.chao), tronco: () => geo("c12-d-tronco", () => { const g = new THREE.LatheGeometry([[0.02, -0.08], [0.16, -0.06], [0.225, 0.03], [0.232, 0.15], [0.215, 0.28], [0.185, 0.4], [0.13, 0.49], [0.06, 0.54]].map(([a, b]) => new THREE.Vector2(a, b)), 12); g.scale(1, 1, 0.84); g.userData.inteira = true; return g; }), braco: () => gD("braco", (M) => { for (const s of [-1, 1]) { tubo(M, [s * 0.18, 0.42, 0.01], [s * 0.27, 0.2, 0.1], 0.078); esf(M, [s * 0.27, 0.2, 0.1], 0.155, 7); tubo(M, [s * 0.27, 0.2, 0.1], [s * 0.05, 0.15, 0.24], 0.07); esf(M, [s * 0.18, 0.42, 0.01], 0.17, 7); } }), mao: () => gD("mao", (M) => { for (const s of [-1, 1]) esf(M, [s * 0.05, 0.155, 0.25], 0.15, 7); }) };
  const liso = toonM("#ffffff", "body");
  return <>{Object.entries(lote).map(([k, ms]) => k.startsWith("cara") ? <Copias key={k} geo={geo("c12-d-cab", () => { const g = new THREE.SphereGeometry(0.5, 20, 14); g.scale(0.62, 0.57, 0.57); g.userData.inteira = true; return g; })} m={toonM("#ffffff", "skin", caraD(Number(k[4]) as 0 | 1 | 2))} ms={ms} /> : k.startsWith("corte") ? <Copias key={k} geo={gD(k, CORTE[Number(k[5])])} m={liso} ms={ms} /> : <Copias key={k} geo={G[k]()} m={liso} ms={ms} sh={k === "tronco" || k.startsWith("perna")} />)}</>; };
/** a bolha do sono na ponta do nariz: enche e esvazia com a respiração. `k` = quanto está cheia */
export const BolhaSono: React.FC<{ d: Def; s: S; t: number; cam: V3; seed?: number; r?: number; k?: number }> = ({ d, s, t, cam, seed = 0, r = 0.17, k }) => { const b = k ?? 0.5 - 0.5 * Math.cos(t * 2.1 + seed), R0 = r * (0.18 + 0.82 * b); return R0 < 0.02 ? null : <Placa t={bolhaT} p={naCara(d, s, [0.06 + 0.26 * b, -0.16 - 0.12 * b, 0.56 + 0.1 * b])} s={R0} cam={cam} o={20} />; };
/** o casaco nos ombros dele, como capa, aberto na frente. `alto` = metros acima dos ombros (enquanto a mãe segura); `u` = segundos do plano */
export const CasacoOmbros: React.FC<{ f: (u: number) => S; u: number; t: number; alto?: number; d?: Def }> = ({ f, u, t, alto = 0, d = EU8 }) => { const s = f(u), j = solve(d, s.p, s.w), b = j.sho[0].clone().add(j.sho[1]).multiplyScalar(0.5).applyMatrix4(j.root), k = cl(alto / 0.3), ry = s.w.ry ?? 0; return <group position={[b.x - 0.1 * k * Math.sin(ry), b.y + 0.045 + alto, b.z - 0.1 * k * Math.cos(ry)]} rotation={[0, ry, 0]}><group rotation={[0.04 - 0.25 * k, 0, 0.02]} scale={[1.22, 1.08, 1.95]}><CasacoVermelho bal={0.03 * Math.sin(t * 1.6) + 0.12 * k * Math.sin(t * 7)} /></group></group>; };
void P; void cl; void kf; void mix;
