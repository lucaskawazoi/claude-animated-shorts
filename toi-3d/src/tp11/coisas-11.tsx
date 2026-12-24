// Coisas da cena 11 do TP11: a CASA DE NOITE (o corredor de sempre + o quarto DELA do outro lado da porta), ela na CAMA (deitada ou sentada, um número só), a SANDRA (a mosca da cena 4), os RISCOS no rodapé, a GOTA no balde e a mão que ABRE dedo por dedo.
// Tudo no zero do corredor (`pecas/casa/planta.ts`): a porta em z 2,2, o corredor para +z, o quarto dela para −z, a cama no eixo da porta, com os pés virados para ela.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { GEO, desenho } from "../v4/malha";
import { MAO, PoseMao, qMao } from "../v4/mao-gigante";
import { Dir } from "../v4/luz";
import { Ease, PI, V3, add3, cl, ease, kf, kf3, mix, mix3, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { MAE } from "../elenco/adultos";
import { Mae } from "../elenco/objetos-adultos";
import { Caixa, P } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { Corredor, QuadroFamilia } from "../pecas/casa/corredor";
import { PORTAS } from "../pecas/casa/porta";
import { CamaDele } from "../pecas/quarto/cama-dele";
import { Colcha, type Corpo } from "../pecas/quarto/colcha";
import { JanelaQ } from "../pecas/quarto/janela";
import { CE } from "../pecas/quarto/medidas";
import { Comoda } from "../pecas/parque/historia";
import { CaixaFerramenta } from "../pecas/oficio/ferramenta";
import { DespertadorNovo } from "../pecas/oficio/despertador";
import { BaldeNovo } from "../pecas/oficio/balde";
import { HEROI_PIJAMA } from "../pecas/roupa/pijama";
import { MaoFecha, dedos } from "./coisas-02";
import { Mosca } from "./coisas-04";
import { comFala } from "./util";

export const seco: PoseP = { sweat: 0, tears: 0, shk: 0 }, KM = MAE.k ?? 0.58;
export const via = (tt: number, L: [number, V3, V3, number, Ease?][]): Cam => ({ p: kf3(tt, L.map(([a, p, , , e]) => [a, p, e])), l: kf3(tt, L.map(([a, , l, , e]) => [a, l, e])), fov: kf(tt, L.map(([a, , , f, e]) => [a, f, e])) });

// ================= LUGARES =================
/** o relógio em cima da cômoda, do lado do travesseiro; ele olha para o quarto */
export const REL11: V3 = [0.8, 0.868, -1.4], RRY = 0.55;
/** ele no chão do corredor; o balde embaixo da mancha do teto (tábua 8) */
export const ELE: V3 = [-0.28, -0.26, 3.95], BALDE: V3 = [0.08, 0, 5.75], JOELHO: V3 = [-0.15, 0.188, 3.73], AGUA = 0.3;
/** onde as mãos dos dois se encontram */
export const M11: V3 = [-0.28, 0.5, 3.48];
const X0 = -1.85, X1 = 1.95, Z0 = -1.75, Z1 = 2.04, H = 2.6, BZ = -0.65;

// ================= O QUARTO DELA =================
/** papel de parede: listra larga e, no lugar da flor, uma porquinha de seis lados (ela quem escolheu) */
const papelT = (w: number) => desenho(`tp11-papel-mae-${w}`, w, H, 260, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D; g.fillStyle = "#c9808a"; g.fillRect(-w / 2, -H / 2, w, H); for (let i = 0; i * 0.3 < w; i++) { const x = -w / 2 + i * 0.3; g.fillStyle = "#d79298"; g.fillRect(x, -H / 2, 0.15, H); g.fillStyle = "#e6b2ae"; g.fillRect(x - 0.004, -H / 2, 0.008, H); g.fillRect(x + 0.146, -H / 2, 0.008, H); for (let j = 0; j < 11; j++) { const y = -H / 2 + 0.12 + j * 0.26 + (i % 2) * 0.13, cx = x + 0.075; g.save(); g.translate(cx, y); g.rotate(0.5 * rnd(i * 7 + j)); g.fillStyle = "#ffe0a8"; g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(0.026 * Math.cos(k * PI / 3), 0.026 * Math.sin(k * PI / 3)); g.closePath(); g.fill(); g.fillStyle = "#c9808a"; g.beginPath(); g.arc(0, 0, 0.011, 0, 7); g.fill(); g.restore(); } } });
/** paredes em quadradinhos: a luz de perto não mancha */
const PL = new THREE.PlaneGeometry(1, 1, 16, 10);
const Pared: React.FC<{ w: number; p: V3; ry: number }> = ({ w, p, ry }) => <group position={p} rotation={[0, ry, 0]}><mesh geometry={PL} scale={[w, H, 1]} position={[0, H / 2, 0]} material={mat("parede", "#ffffff", { map: papelT(w), gasto: 0, varia: 0.12 })} receiveShadow /><Caixa s={[w, 0.13, 0.025]} p={[0, 0.065, 0.012]} rd={0.006} m="madeiraPintada" c="#fff0da" o={{ poeira: 0.7 }} /></group>;
/** a colcha dela: quadrados de petróleo e mostarda, uma porca bordada em cada um */
const colchaT = () => desenho("tp11-colcha-mae", 1.36, 1.36, 700, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, C = ["#1f7f86", "#f0a832", "#2b9a94", "#e8764a"]; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = -0.68 + i * 0.17, y = -0.68 + j * 0.17, k = (i + j * 2) % 4; g.fillStyle = C[k]; g.fillRect(x, y, 0.171, 0.171); g.save(); g.translate(x + 0.085, y + 0.085); g.rotate(0.3 * (rnd(i * 5 + j) - 0.5)); g.strokeStyle = k % 2 ? "#1c5f6a" : "#ffe3a8"; g.lineWidth = 0.009; g.beginPath(); for (let q = 0; q < 6; q++) g.lineTo(0.044 * Math.cos(q * PI / 3), 0.044 * Math.sin(q * PI / 3)); g.closePath(); g.stroke(); g.beginPath(); g.arc(0, 0, 0.019, 0, 7); g.stroke(); g.restore(); g.strokeStyle = "rgba(255,246,220,.6)"; g.lineWidth = 0.0035; g.setLineDash([0.012, 0.009]); g.strokeRect(x + 0.011, y + 0.011, 0.148, 0.148); g.setLineDash([]); } });
/** a outra bota, caída onde ela conseguiu tirar */
const Bota: React.FC<{ p: V3; r: V3 }> = ({ p, r }) => <group position={p} rotation={r}><P geo={GEO.cyl} m="couro" c="#3b3560" p={[0, 0.17, -0.03]} s={[0.15, 0.2, 0.16]} traco={0.7} /><P geo={GEO.torF} m="couro" c="#5a5388" p={[0, 0.27, -0.03]} r={[PI / 2, 0, 0]} s={[0.155, 0.165, 0.16]} /><P geo={GEO.sphL} m="couro" c="#3b3560" p={[0, 0.075, 0.075]} s={[0.165, 0.13, 0.24]} traco={0.7} /><P geo={GEO.sphL} m="latao" c="#c9b9a0" p={[0, 0.065, 0.13]} s={[0.158, 0.1, 0.14]} /><Caixa s={[0.165, 0.035, 0.29]} p={[0, 0.018, 0.035]} rd={0.015} m="borracha" c="#f28b2c" />{[0, 1, 2].map((i) => <P key={i} geo={GEO.capo} m="corda" c="#ffd23f" p={[0, 0.14 + i * 0.045, 0.05 - i * 0.004]} r={[0, 0, PI / 2 + 0.2 * (i % 2 ? 1 : -1)]} s={[0.014, 0.11, 0.014]} />)}</group>;
export type QuartoMaeP = { t: number; /** colcha: 0 deitada até o peito … 1 sentada, dobrada no colo */ senta?: number; /** relógio */ m?: number; seg?: number; toca?: number; pula?: number; teto?: boolean; /** ela já levantou: a colcha jogada, sem ninguém embaixo */ vazia?: boolean };
export const QuartoMae: React.FC<QuartoMaeP> = ({ t, senta = 0, m = 59, seg = 50, toca = 0, pula = 0, teto = true, vazia }) => {
  const re = 0.014 * Math.sin(t * 2.2) * (1 - senta), cs: Corpo[] = vazia ? [[0.12, 0.42, 0.22, 0.5, 0.12, 0.07]] : [[mix(0.05, 0.14, senta), mix(-0.22, 0.25, senta), mix(0.12, 0.07, senta), 0.25, 0.17, mix(0.235, 0.16, senta) + re], [mix(0.08, 0.06, senta), 0.2, mix(0.13, 0.05, senta), 0.82, 0.13, mix(0.29, 0.21, senta)]];
  const pu = pula * Math.abs(Math.sin(t * 17)), ro = pula * 0.05 * Math.sin(t * 17);
  return <>
    {Array.from({ length: 19 }, (_, i) => <Caixa key={i} s={[0.197, 0.04, Z1 - Z0 + 0.06]} p={[X0 + 0.1 + i * 0.2, -0.021 + 0.001 * (i % 3), (Z0 + Z1) / 2 + 0.03]} rd={0.004} m="madeira" c={["#b5703a", "#a86431", "#bd7a44"][i % 3]} o={{ eixo: 2, sem: i * 0.37, gasto: 0.5 }} />)}
    <Pared w={X1 - X0} p={[(X0 + X1) / 2, 0, Z0]} ry={0} /><Pared w={Z1 - Z0} p={[X0, 0, (Z0 + Z1) / 2]} ry={PI / 2} /><Pared w={Z1 - Z0} p={[X1, 0, (Z0 + Z1) / 2]} ry={-PI / 2} />
    {/* a parede da porta, vista de dentro */}<Pared w={-0.48 - X0} p={[(X0 - 0.48) / 2, 0, Z1]} ry={PI} /><Pared w={X1 - 0.48} p={[(X1 + 0.48) / 2, 0, Z1]} ry={PI} /><mesh geometry={PL} rotation={[0, PI, 0]} position={[0, (2.04 + H) / 2, Z1]} scale={[0.98, H - 2.04, 1]} material={mat("parede", "#d08a90", { gasto: 0 })} />{[-0.5, 0.5].map((x) => <Caixa key={x} s={[0.1, 2.06, 0.05]} p={[x, 1.03, Z1 - 0.005]} rd={0.012} m="madeiraPintada" c="#fff0da" />)}<Caixa s={[1.14, 0.1, 0.055]} p={[0, 2.08, Z1 - 0.005]} rd={0.012} m="madeiraPintada" c="#fff0da" />
    {teto ? <mesh geometry={PL} rotation={[PI / 2, 0, 0]} position={[(X0 + X1) / 2, H, (Z0 + Z1) / 2]} scale={[X1 - X0, Z1 - Z0, 1]} material={mat("gesso", "#f2e6da", { gasto: 0 })} /> : null}
    <JanelaQ p={[-1.18, 1.52, Z0]} w={0.86} h={1.1} hora="noite" t={t} enfeite={false} />
    <QuadroFamilia n={1} p={[1.35, 1.62, Z0 + 0.006]} rz={0.03} /><QuadroFamilia n={3} p={[0.12, 1.78, Z0 + 0.006]} rz={-0.05} />
    <group position={[0, 0, BZ]} rotation={[0, -PI / 2, 0]}><group position={[-CE.p[0], 0, -CE.p[2]]}><CamaDele semCob /></group></group>
    <Colcha p={[-0.12, CE.y, BZ]} cs={cs} z0={mix(-0.14, 0.3, senta)} z1={0.97} W={0.37} Q={0.13} mapa={colchaT()} tam={[1.36, 1.36]} cel={0.17} forro="#ffe4b0" vies="#ffd9a0" lencol="#fff6e4" friso="#e8764a" sem={5} />
    <group position={[1.2, 0.045 * pu, -1.47]} rotation={[0, 0, ro]}><Comoda p={[0, 0, 0]} ab={pula * 0.05 * (1 + Math.sin(t * 23))} longe /><DespertadorNovo p={[REL11[0] - 1.2, REL11[1] + 0.05 * pula * Math.abs(Math.sin(t * 13)), REL11[2] + 1.47]} r={[0, RRY, pula * 0.16 * Math.sin(t * 26)]} s={1.4} h={8} m={m} t={seg} toca={toca} hora={9} /><P geo={GEO.cyl} m="vidro" c="#cfe6ff" p={[0.18, 0.92 + 0.03 * pu, 0.02]} r={[0, 0, -2 * ro]} s={[0.065, 0.1, 0.065]} /></group>
    <Bota p={[-0.98, 0.075, 0.42]} r={[0.05, 0.6, PI / 2 - 0.15]} /><CaixaFerramenta p={[-1.28, 0, 1.2]} r={[0, 0.5, 0]} s={1.25} />
  </>; };

// ================= A CASA =================
/** a luz que o corredor joga no quarto, com sombra: a tira âmbar no chão */
const Tira: React.FC<{ i: number }> = ({ i }) => { const L = React.useMemo(() => { const s = new THREE.SpotLight("#ffab52"); s.decay = 0; s.angle = 0.42; s.penumbra = 0.35; s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0008; s.shadow.normalBias = 0.015; s.shadow.camera.near = 0.3; s.shadow.camera.far = 9; s.shadow.radius = 3; s.position.set(0.1, 1.95, 5.05); s.target.position.set(0, 0.25, 0.2); s.target.updateMatrixWorld(); return s; }, []); L.intensity = i; return <><primitive object={L} /><primitive object={L.target} /></>; };
export type CasaP = { quarto?: Partial<QuartoMaeP> | false; corr?: Partial<React.ComponentProps<typeof Corredor>> | false; riscos?: number; balde?: boolean; /** luz: azul do quarto, âmbar do corredor, tira no chão, enchimento quente no rosto de quem está no corredor */ azul?: number; ambar?: number; tira?: number; cara?: number; alvo?: V3; r?: number; luz?: React.ReactNode; corte?: boolean };
export const casa = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida> & CasaP = {}): Saida => { const { quarto = {}, corr = {}, riscos = 0, balde = true, azul = 1, ambar = 1, tira = 1, cara = 1, alvo = [0, 0.8, -0.4], r = 2.6, luz, corte, ...s } = o;
  return { arte: 2, vin: 0.3, ao: 0.25, cam, foco: cam.l, faixa: 2.2, boke: 1, luz: <><hemisphereLight args={["#a6b0ff", "#7a5a86", 0.95 * azul]} />{quarto === false ? null : <Dir dir={[-0.55, 0.8, 0.62]} alvo={alvo} c="#a9bcff" i={1.15 * azul} r={r} far={14} sombra mole={0.35} />}<Tira i={3.4 * tira} /><pointLight position={[0.1, 1.78, 5.0]} color="#ffb25e" intensity={5.5 * ambar} distance={7} decay={1.3} /><pointLight position={[0.42, 1.15, 2.75]} color="#ffd2a6" intensity={1.7 * cara} distance={3.2} decay={1.4} />{luz}</>,
    nos: <>{corr === false ? null : <Corredor t={c.t} sem="cabide" porta={1.5} portaB={0.0} lamp={0.95} fresta={0} corte={corte} portas={PORTAS} {...corr} />}{quarto === false ? null : <QuartoMae t={c.t} {...quarto} />}{corr === false || !balde ? null : <><BaldeNovo p={BALDE} r={[0, 0.5, 0]} cheio="#9fd8ff" /><Gota t={c.t} /></>}{riscos ? <Riscos n={riscos} /> : null}{nos}</>, ...s }; };

// ================= A GOTA, OS RISCOS, A SANDRA =================
const FG = 1.02, QUEDA = 0.64;
/** a mesma gota, sempre: cai do coelho no teto e faz a coroa na água do balde; `em` = quando ela bate */
export const Gota: React.FC<{ t: number; em?: number }> = ({ t, em = 0.2 }) => { const u = (((t - em + QUEDA) % FG) + FG) % FG, y = 2.42 - 5.1 * u * u, b = u - QUEDA, ag = mat("vidro", "#d8f2ff", { gasto: 0, em: "#a8dcff", ei: 0.35 }); return <group position={[BALDE[0], 0, BALDE[2]]}>{b < 0 ? <mesh geometry={GEO.sphL} material={ag} position={[0, Math.max(AGUA, y), 0]} scale={[0.02, 0.034 + 0.02 * u, 0.02]} /> : null}
  {b >= 0 ? <>{[0, 0.09].map((d) => { const k = cl((b - d) / 0.4); return k > 0 && k < 1 ? <mesh key={d} geometry={GEO.torF} material={ag} position={[0, AGUA + 0.004, 0]} rotation={[PI / 2, 0, 0]} scale={[0.03 + 0.3 * k, 0.03 + 0.3 * k, 0.05 * (1 - k)]} /> : null; })}{Array.from({ length: 9 }, (_, i) => { const k = b / 0.3, a = i * 0.7, v = 0.05 + 0.05 * rnd(i); return k < 1 ? <mesh key={i} geometry={GEO.sphL} material={ag} position={[v * k * Math.cos(a), AGUA + 0.34 * (0.7 + 0.5 * rnd(i * 3)) * k * (1 - k), v * k * Math.sin(a)]} scale={0.013 * (1.1 - k)} /> : null; })}</> : null}</group>; };
/** um risco por minuto no pó do rodapé, de cinco em cinco: o quinto corta os quatro */
export const riscoP = (i: number): V3 => { const g = Math.floor(i / 5), q = i % 5; return [-0.925, 0.088, 5.0 - g * 0.115 - (q < 4 ? q * 0.019 : 0.0285)]; };
export const Riscos: React.FC<{ n: number }> = ({ n }) => <>{Array.from({ length: Math.min(60, Math.floor(n)) }, (_, i) => <mesh key={i} geometry={GEO.capo} position={riscoP(i)} rotation={[i % 5 === 4 ? 1.02 : 0.12 * (rnd(i * 3) - 0.5), 0, 0]} scale={[0.02, (i % 5 === 4 ? 0.05 : 0.034) * (0.9 + 0.2 * rnd(i)), 0.007]}><meshStandardMaterial color="#7a3c2a" roughness={0.95} /></mesh>)}</>;
/** a mosca da cena 4, parada, esfregando as patinhas; `r` vira o corpo, `cumpre` = a mesura quando ganha nome */
export const Sandra: React.FC<{ p: V3; t: number; ry?: number; s?: number; cumpre?: number }> = ({ p, t, ry = 0, s = 1, cumpre = 0 }) => <group position={p} rotation={[0.5 * cumpre, ry, 0]} scale={s}><group rotation={[0, -0.4, 0]}><Mosca c={[0, 0, 0]} t={t} pousa={[[0, 0.012, 0], 1]} /></group>{[-1, 1].map((k) => <P key={k} geo={GEO.capo} m="plasticoBrilho" c="#2b2a3f" p={[k * 0.004, 0.008, 0.036]} r={[1.1 + 0.35 * Math.sin(t * 21 + k), 0, k * 0.35]} s={[0.003, 0.022, 0.003]} />)}{[-1, 1].flatMap((k) => [0, 1].map((i) => <P key={`${k}${i}`} geo={GEO.capo} m="plasticoBrilho" c="#2b2a3f" p={[k * 0.014, 0.004, 0.006 - i * 0.014]} r={[0, 0, k * 0.8]} s={[0.003, 0.02, 0.003]} />))}</group>;

// ================= GENTE =================
/** ela na cama. `sen` 0 deitada … 1 sentada (gira no quadril; as pernas ficam no colchão). As chaves só mexem em cara, cabeça e braço */
export const NaCama: React.FC<{ t: number; cam: V3; sen?: number | ((t: number) => number); k?: any[]; q?: number; solta?: number; bolha?: (u: number) => number; diz?: [number, number]; ry?: number }> = ({ t, cam, sen = 0, k = [], q = 1800, solta = 0.8, bolha, diz = [0, 0], ry }) => { const S = typeof sen === "number" ? () => sen : sen;
  const at = comFala((u: number) => { const s = S(u), a = (s * PI) / 2, b: any = seq(u, [[-9, [F.dormindo, seco, { bags: 0.35 }]], ...k]), L = 0.97; return { p: { ...b, fx: -PI / 2 + a, f0: [0.04, L * (1 - Math.cos(a)), L * Math.sin(a)], f1: [mix(0.55, 0.22, s), 0.1 + L * (1 - Math.cos(a)) * 0.9, L * Math.sin(a)], p0: 0.7, p1: 0, cp: (b.cp ?? 0) + 0.28 * (1 - s), pp: 0.12 * (1 - s), np: (b.np ?? 0) + 0.3 * (1 - s) }, w: { pos: [0.02, 0.21, -0.46] as V3, ry: ry ?? mix(0.22, 0.05, s), k: KM } }; }, diz[0], diz[1]);
  return <Mae at={at as any} t={t} t0={0} cam={cam} q={q} seed={2} vida={0.5} a={(u) => ({ vida: 0.5, solta, bolha: bolha ? bolha(u) : 0 })} />; };
/** dormindo de boca aberta; `v` = para que lado a cabeça caiu (+ para a cômoda) */
export const dorme = (v = 0.3, mais: PoseP = {}): any => [F.dormindo, seco, { bags: 0.35, o0: 0, o1: 0, fe: -1, mo: 0.45, mw: 0.5, ny: 0.8 * v, nr: 0.12 * v, cy: 0.2 * v, m0: [0.5, 0.8, 0.12], m1: [0.9, -0.2, 0.06], h0: "aberta", h1: "solta", ...mais }];
/** ela de joelhos na frente dele, no corredor */
export const DeJoelhos: React.FC<{ t: number; cam: V3; k?: any[]; q?: number; diz?: [number, number]; w?: any; y?: number }> = ({ t, cam, k = [], q = 1800, diz = [0, 0], w = {}, y = 0 }) => <Mae at={comFala((u) => ({ p: { ...seq(u, [[-9, [F.neutro, seco, { bags: 0.2, np: 0.32, gy: -0.45, cp: 0.12, m0: [0.0, -0.5, 0.6], m1: [0.0, -0.5, 0.6], h0: "solta", h1: "solta" }]], ...k]), f0: [0.08, 0.49, -0.5], f1: [0.08, 0.49, -0.5], p0: 1.1, p1: 1.1 }, w: { pos: [ELE[0], -0.245 + y, 2.93] as V3, ry: 0.0, k: KM, ...w } }), diz[0], diz[1])} t={t} t0={0} cam={cam} q={q} seed={2} vida={0.6} a={() => ({ vida: 0.6, solta: 0.9 })} />;
export const NO_CHAO: PoseP = { f0: [0.12, 1.04, 0.62], f1: [0.12, 1.04, 0.62], p0: -0.25, p1: -0.25, k0: 0.25, k1: 0.25 };
/** ele sentado no chão do corredor, de frente para a porta. As mãos descansam nos joelhos */
export const NoChao: React.FC<{ t: number; cam: V3; k?: any[]; q?: number; diz?: [number, number]; w?: any; fim?: (u: number, p: any) => any }> = ({ t, cam, k = [], q = 1800, diz, w = {}, fim }) => <Vivo d={HEROI_PIJAMA} diz={diz} at={(u) => { const p = seq(u, [[-9, [F.neutro, seco, NO_CHAO, { m0: [-0.02, -0.62, 0.5], m1: [-0.02, -0.62, 0.5], h0: "solta", h1: "solta", cp: 0.12 }]], ...k]); return { p: fim ? fim(u, p) : p, w: { pos: ELE, ry: PI, ...w } }; }} t={t} t0={0} cam={cam} q={q} seed={1} />;

// ================= A MÃO QUE ABRE =================
const MEIO = [0.8, 0.85, 0.5], RELAX: PoseMao = { ...MAO.aberta, d: [[0.2, 0.26, 0.16, -0.05], [0.16, 0.22, 0.14, 0.01], [0.24, 0.28, 0.18, 0.08]] };
/** `k` = [indicador, médio, mindinho, polegar]: 0 fechado · 1 solto e curvo · 2 aberto. Nenhum dedo estica sozinho: quem já abriu espera curvo pelos outros */
export const abrePose = (k: [number, number, number, number]): PoseMao => { const A = MAO.punho; return { d: A.d.map((d, i) => d.map((v, j) => { const h = j < 3 ? MEIO[j] : RELAX.d[i][3], x = k[i]; return x <= 1 ? mix(v, h, cl(x)) : mix(h, RELAX.d[i][j], cl(x - 1)); })) as PoseMao["d"], a: mix3(A.a, RELAX.a, cl(k[3])), b: mix3(A.b, RELAX.b, cl(k[3])), concha: mix(A.concha, 0.12, cl(k[3])) }; };
/** a marca das unhas na palma: quatro meias-luas rosadas, onde os dedos apertaram uma hora */
export const Unhas: React.FC<{ k?: number }> = ({ k = 1 }) => <>{([[-0.2, 0.41, 0.24, -0.262], [-0.05, 0.45, 0.08, -0.248], [0.1, 0.44, -0.08, -0.232], [0.245, 0.385, -0.28, -0.212]] as [number, number, number, number][]).map(([x, y, r, z], i) => <mesh key={i} position={[x, y, z]} rotation={[0, 0, r]} scale={[1, 0.8, 0.9]}><torusGeometry args={[0.047, 0.018, 8, 22, PI]} /><meshStandardMaterial color="#d6485c" roughness={0.8} transparent opacity={k} /></mesh>)}</>;
/** a manga do pijama dele */
export const MANGA: [string, string] = ["#f0862c", "#1f8d86"];
/** a mão DIREITA dele, palma para cima, dedos para ela */
export const HP: V3 = [M11[0], M11[1], M11[2] + 0.055], HQ = qMao([0, 0.12, -1], [0, -1, -0.12]), HS = 0.1;
export const MaoDele: React.FC<{ pose: PoseMao; p?: V3; marca?: number }> = ({ pose, p = HP, marca = 1 }) => <MaoFecha u={0} abre={pose} semRisco p={p} q={HQ} s={HS} manga={MANGA}>{marca > 0 ? <Unhas k={marca} /> : null}</MaoFecha>;
const noMundo = (v: V3, q: THREE.Quaternion, s: number, p: V3): V3 => { const w = new THREE.Vector3(...v).multiplyScalar(s).applyQuaternion(q); return [p[0] + w.x, p[1] + w.y, p[2] + w.z]; };
/** a ponta do dedo `i` dele no mundo (0 indicador, 1 médio, 2 mindinho, 3 polegar) */
export const pontaDele = (pose: PoseMao, i: number): V3 => noMundo(dedos(pose, 1)[i].ponta, HQ, HS, HP);
/** a mão DELA que trabalha (a esquerda): vem de cima da tela, belisca a ponta do dedo dele com o polegar sujo e o indicador e puxa para ela; a palma dele fica livre. `alvo` = a ponta que ela segura */
const PEGA: PoseMao = { ...MAO.pinca, d: [MAO.pinca.d[0], [1.0, 1.25, 0.8, 0.02], [1.15, 1.35, 0.85, 0.06]] }, SD = 0.12;
export const MaoTrabalha: React.FC<{ alvo: V3; gira?: number }> = ({ alvo, gira = 0 }) => { const q = qMao([-0.8 + gira, -0.55, 0.16], [0.1, 0.12, 1]), D = dedos(PEGA, -1), tp = D[3], v = noMundo(mix3(tp.ponta, D[0].ponta, 0.45), q, SD, [0, 0, 0]), p: V3 = [alvo[0] - v[0], alvo[1] - v[1], alvo[2] - v[2]]; return <MaoFecha u={0} abre={PEGA} semRisco mae lado={-1} p={p} q={q} s={SD}>{/* graxa no polegar */}<mesh geometry={GEO.sphL} position={add3(tp.ponta, [0.05, -0.1, 0.05])} rotation={[0.2, 0, 0.3]} scale={[0.27, 0.3, 0.25]}><meshStandardMaterial color="#5b5470" roughness={0.65} /></mesh></MaoFecha>; };
/** as duas dela por baixo, em ninho: dedos retos por baixo do pulso dele, polegares subindo dos lados (`n` 1 = só a direita, que segura) */
const BERCO: PoseMao = { d: [[0.05, 0.08, 0.06, -0.06], [0.05, 0.08, 0.06, 0], [0.06, 0.1, 0.08, 0.1]], a: [0.72, 0.6, -0.42], b: [0.1, 0.86, -0.5], concha: 0.1 };
export const Ninho: React.FC<{ n?: 1 | 2; y?: number; aperta?: number }> = ({ n = 2, y = 0, aperta = 0 }) => <>{(n === 1 ? [-1] : [-1, 1]).map((k) => <MaoFecha key={k} u={0} abre={{ ...BERCO, b: mix3(BERCO.b, [-0.35, 0.8, -0.6], aperta) }} semRisco mae p={[HP[0] + (n === 1 ? -0.035 : k * 0.058), HP[1] - 0.066 + y, HP[2] - 0.2]} q={qMao([(n === 1 ? 0.12 : -k * 0.14), -0.13, 1], [0.0, -1, -0.13])} s={0.12} lado={k > 0 ? -1 : 1} />)}</>;
void P0; void ease; void sm;
