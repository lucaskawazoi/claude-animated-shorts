// CENA 14 do TP14 · o guindaste que quer cair no rio e o menino que não deixa: a conta do tombo no tempo, o para-choque de trás, os dois riscos do tênis no asfalto, a faísca, o pé afundado, o espelho, o voo do parafuso e a corrente das duas cidades.
// Tudo na ponte do `lugar12`. O guindaste para com a traseira em x ≈ −0,3; o sofá fica em x −3,4 (`SOFA15`); ele segura o para-choque de trás, do lado norte (−z), e puxa contra o rio (+z). A 15 acontece em x −9, olhando para cá.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World, solve } from "../v4/atuar";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
import { P0, both, olha } from "../v4/util-l2";
import { GEO, desenho } from "../v4/malha";
import { NaLente } from "../v4/efeitos";
import { Multidao } from "../cidade/gente";
import * as R from "../cidade/moradores";
import { naRoupa } from "../elenco/objetos-adultos";
import { PomboDorme } from "../pecas/bichos/aves";
import { ParafusoCostas } from "../pecas/ferro/robo";
import { BebeSentado, type CaraBebe } from "../pecas/servico/bebe-gente";
import { Caixa, Cano, Copias, Torno, geo, superficie, P } from "../pecas/formas";
import type { Saida14 } from "./Ep";
import { VIZINHO14 } from "./lugar04";
import { HEROI_JOGO as EU8 } from "./estadio"; // de domingo em diante o uniforme já secou
import { Est12, PISTA, Sofa12, ZM, doCarro, naPonteDia } from "./lugar12";
import { RODA15, SOFA15 } from "./lugar15";
import { Adulto, Gente, NaNuca, NasCostas, S, naCara } from "./util14";
import { T, Tf } from "./tempo";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];

// ================= O TOMBO NO TEMPO =================
/** a freada · o braço começa a ir para o rio · ele já segura · o tênis escorrega · o pé bate · o professor Gil encosta · a roda encosta (*toc*) */
export const FREIA = T("14.2", "freia") - 0.02, VIRA = T("14.3", "guindaste") - 0.1, SEG = T("14.5") - 0.12, RISCA = T("14.11") - 0.1, VOA = T("14.12", "voa") - 0.12, SOBE = T("14.14", "começa") - 0.12, POUSA = T("14.16", "chão") - 0.14, ENCOSTA = Tf("14.19") + 0.16, TOC = Tf("14.19") + 1.06;
const PARA = 3.7, FIMX = 4.2;
/** quanto o caminhão já escorregou para o rio (0..1): anda quando o tênis risca, volta quando as duas cidades puxam */
export const escorrega = (t: number) => kf(t, [[RISCA + 0.12, 0], [RISCA + 0.5, 0.36, "out"], [RISCA + 0.72, 0.4], [RISCA + 1.35, 1, "out"], [T("14.17", "duda"), 1], [TOC - 0.3, 0]]);
const segura = (t: number) => sm(SEG - 0.1, SEG + 0.1, t) * sm(ENCOSTA + 0.2, ENCOSTA, t);
/** o guindaste, da freada ao toc. Peso: tudo cede um pouco e volta */
export const est14 = (t: number): Est12 => {
  const k = escorrega(t), h = segura(t), u = t - FREIA, bo = kf(t, [[VIRA, 0], [VIRA + 1.7, 1.06], [VIRA + 2.3, 1], [T("14.18"), 1], [TOC - 0.1, 0]]);
  const px = u < 0 ? PARA - 0.42 + 1.5 * u : u < 0.56 ? PARA - 0.42 * (1 - u / 0.56) ** 2 : t < POUSA ? mix(PARA, PARA + 0.9, k) : mix(FIMX, PARA + 0.9, k);
  const to = kf(t, [[VIRA + 0.25, 0], [VIRA + 1.5, 0.185], [T("14.4"), 0.215], [SEG - 0.02, 0.235], [T("14.10"), 0.225], [RISCA + 0.1, 0.2], [RISCA + 1.3, 0.25], [SOBE, 0.24], [T("14.15"), 0.285], [POUSA - 0.02, 0.285], [POUSA + 0.1, 0.2, "out"], [T("14.17", "segura"), 0.2], [T("14.17", "segura") + 0.2, 0.18], [T("14.17", "segura", 1), 0.18], [T("14.17", "segura", 1) + 0.2, 0.16], [T("14.17", "segura", 2), 0.16], [T("14.17", "segura", 2) + 0.2, 0.14], [T("14.19"), 0.13], [ENCOSTA, 0.075], [TOC, 0, "in"]]);
  const quique = t > TOC && t < TOC + 0.26 ? 0.014 * Math.sin(((t - TOC) / 0.26) * PI) : 0;
  const f = u > 0 ? 0.3 * Math.exp(-u * 0.75) * Math.sin(u * 2.5) : 0.05 * Math.sin(t * 1.5), l = 0.035 * Math.cos(t * 1.15) * (u < 0 ? 1 : 0.5) + 0.2 * Math.exp(-Math.max(0, t - VIRA - 1) * 0.35) * (t > VIRA ? Math.sin(cl((t - VIRA) / 4) * PI * 4) * sm(VIRA, VIRA + 0.8, t) : 0) * sm(TOC + 0.5, TOC - 1, t);
  return { px, pz: ZM + 0.36 * k, tomba: Math.max(0, to + h * (0.011 * Math.sin(t * 2.3) + 0.006 * Math.sin(t * 5.3 + 1))) + quique, giro: PI + 1.08 * bo, bal: [f, l], treme: u < 0 ? 0.2 : 0.35 * h };
};
/** 0..1 · o pé que sobe sozinho; em `POUSA` ele bate e afunda no asfalto */
export const kPe = (t: number) => (t > POUSA ? 0 : sm(SOBE, SOBE + 1.5, t) * (0.95 + 0.05 * Math.sin(t * 5)) * (t > POUSA - 0.11 ? 1 - ((t - POUSA + 0.11) / 0.11) ** 2 : 1));
export const afunda = (t: number) => sm(POUSA - 0.02, POUSA + 0.05, t);

// ================= O PARA-CHOQUE DE TRÁS =================
const BX = -4.5, BY = 0.44;
/** o para-choque do guindaste, no espaço do caminhão: cano grosso listrado, dois pés, duas lanternas cor de âmbar */
export const ParaChoque14: React.FC<{ e: Est12; /** relógio do filme: com ele, o pombo dorme em cima do cano */ t?: number }> = ({ e, t }) => { const o = V(...doCarro(e, [0, 0, 0])), M = new THREE.Matrix4().makeBasis(V(...doCarro(e, [1, 0, 0])).sub(o), V(...doCarro(e, [0, 1, 0])).sub(o), V(...doCarro(e, [0, 0, 1])).sub(o)).setPosition(o);
  return <group matrixAutoUpdate={false} matrix={M} matrixWorldNeedsUpdate>
    <Torno pts={[[0, -1.3], [0.075, -1.3], [0.095, -1.27], ...[-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((z): [number, number] => [0.095, z]), [0.095, 1.27], [0.075, 1.3], [0, 1.3]]} rd={0.012} r={[PI / 2, 0, 0]} p={[BX, BY, 0]} m="metalPintado" c="#ffc82e" o={{ gasto: 0.8, sob: "#dfe5f0", lasca: 0.3 }} />
    {[-1.13, -0.98, -0.12, 0.12, 0.98, 1.13].map((z) => <Torno key={z} pts={[[0.094, -0.038], [0.0975, -0.034], [0.0975, 0.034], [0.094, 0.038]]} rd={0.002} r={[PI / 2, 0, 0]} p={[BX, BY, z]} m="metalPintado" c="#2f2a48" sh={false} />)}
    {[-0.86, 0.86].map((z) => <React.Fragment key={z}><Caixa s={[0.12, 0.52, 0.12]} rd={0.02} p={[BX + 0.12, 0.72, z]} m="ferro" c="#5a5478" o={{ gasto: 0.6 }} /><Cano reto pts={[[BX + 0.1, 0.5, z], [BX + 0.62, 1.0, z]]} d={0.07} m="ferro" c="#6b647f" /><Caixa s={[0.03, 0.17, 0.3]} rd={0.012} p={[BX + 0.05, 0.86, z * 1.18]} m="ferro" c="#4a4468" /><P geo={GEO.sphL} p={[BX + 0.035, 0.86, z * 1.18]} s={[0.07, 0.11, 0.22]} m="vidro" c="#ff9a2e" /></React.Fragment>)}
    {t === undefined ? null : <group position={[BX, BY + 0.095, 0.62]} rotation={[0, -PI / 2, 0]}><PomboDorme p={[0, 0, 0]} t={t} s={0.8} olho={Math.max(sm(POUSA + 0.1, POUSA + 0.16, t) * sm(POUSA + 0.9, POUSA + 0.6, t), sm(TOC + 0.06, TOC + 0.12, t) * sm(TOC + 0.9, TOC + 0.6, t))} /></group>}
  </group>; };
/** ponto de pegar no para-choque (z do caminhão) → mundo: em cima do cano, do lado de cá */
export const pega = (e: Est12, z: number): V3 => doCarro(e, [BX - 0.075, BY + 0.055, z]);

// ================= ELE SEGURANDO =================
export const Z1 = -0.56, Z0 = -0.37;
/** onde ele pisa e as duas mãos pregadas. O pé acompanha o caminhão: é por isso que risca */
export const pisa = (t: number): V3 => { const k = escorrega(t), x = t < POUSA ? mix(PARA, PARA + 0.9, k) : mix(FIMX, PARA + 0.9, k); return [x + BX - 0.24, PISTA, ZM + 0.36 * k + Z1 - 0.1]; };
export const RY14 = -0.22;
/** o corpo de quem segura vinte toneladas: joelho mole, calcanhar na frente, o peso todo para trás. `x` = cara e o que muda; `dp` anda com ele [x, z] */
export const ele14 = (t: number, x: PoseP = {}, o: { ry?: number; forca?: number; solta?: number; treme?: number; dp?: [number, number] } = {}): S => { const e = est14(t), { ry = RY14, forca = 1, solta = 0, treme = 1, dp = [0, 0] } = o, p = pisa(t), k = kPe(t), g = e.tomba ?? 0, risc = sm(RISCA, RISCA + 0.3, t) * sm(RISCA + 1.9, RISCA + 1.4, t);
  return { p: P0({ f0: [0.12, 0, 0.34 + 0.1 * risc], f1: [mix(0.1, 0.04, k), 0.8 * k - 0.17 * afunda(t) * sm(T("14.19"), T("14.17", "duda"), t), mix(-0.14, 0.3, k)], p0: -0.12 - 0.3 * risc, p1: 0.2 * (1 - k) - 0.2 * k, cy: 0.32, pit: -(0.1 + 0.45 * g + 0.1 * risc) * forca, ag: 0.1 + 0.05 * forca + 0.06 * risc - 0.04 * k, cp: 0.05, sh: 0.25 * forca, h0: "punho", h1: "punho", x: 0.006 * treme * Math.sin(t * 43), y: 0.004 * treme * Math.sin(t * 51), tu: 0.25 * forca + 0.12 * Math.sin(t * 9) * forca }, x),
    w: { pos: [p[0] + dp[0], p[1], p[2] + dp[1]], ry, w0: [pega(e, Z0), 1 - solta], w1: [pega(e, Z1), 1 - solta], al0: 1.18 } }; };
/** o tornozelo no mundo: onde nasce a faísca e onde o asfalto afunda */
export const pe14 = (t: number, i: 0 | 1): V3 => { const s = ele14(t), a = solve(EU8, s.p, s.w).ank[i].applyMatrix4(solve(EU8, s.p, s.w).root); return [a.x, PISTA, a.z]; };
/** ele de uniforme, com o parafuso que chacoalha (`sai` metros, `gira` rad). Depois do voo, use `EuFuro` do `lugar15` */
export const Eu14: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number; diz?: [number, number]; sai?: number; gira?: number; bate?: [number, number]; luz?: number }> = ({ c, cam, f, q = 1700, vida = 0.6, diz, sai = 0.004, gira = 0, bate = [0, 0], luz = 0 }) => <><Gente c={c} cam={cam} d={EU8} f={f} seed={1} q={q} vida={vida} diz={diz} />
  <NasCostas c={c} f={f} d={EU8} n={0} parafuso={false} vida={vida} filhos={(j) => { const g = naRoupa(EU8, j, 0.52, PI + 0.02, 0.006); return <group position={g.p} quaternion={g.q}><group rotation={[bate[0], bate[1], 0]}><ParafusoCostas s={1.5} sai={sai} gira={gira} /></group></group>; }} /><NaNuca c={c} f={f} d={EU8} abre={0} luz={luz} vida={vida} /></>;
/** o parafuso nas costas dele, no mundo: de onde ele sai voando */
export const costas14 = (t: number): V3 => { const s = ele14(t), j = solve(EU8, s.p, s.w); return v3(naRoupa(EU8, j, 0.52, PI + 0.02, 0.03).p.applyMatrix4(j.root)); };

// ================= OS RISCOS, A FAÍSCA, O PÉ NO ASFALTO =================
/** os dois riscos do tênis no asfalto da ponte, em coordenada da cidade: ficam para a 15. `k` 0..1 = quanto já riscou · `quente` = a ponta em brasa */
export const Riscos14: React.FC<{ k?: number; quente?: number }> = ({ k = 1, quente = 0 }) => { const A = pe14(RISCA, 0), B = pe14(RISCA + 1.4, 0), A1 = pe14(RISCA, 1), B1 = pe14(RISCA + 1.4, 1), N = 26, ms: [V3, V3, V3, string][] = [], br: [V3, V3, V3][] = [];
  [[A, B], [A1, B1]].forEach(([a, b], f) => { const ry = -Math.atan2(b[2] - a[2], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[2] - a[2]), nx = -(b[2] - a[2]) / L, nz = (b[0] - a[0]) / L; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N; if (u > k) break; const w = 0.005 * Math.sin(u * 5 + f), q: V3 = [mix(a[0], b[0], u) + nx * w, PISTA + 0.004, mix(a[2], b[2], u) + nz * w], l = (L / N) * 1.25;
    ms.push([q, [0, ry, 0], [l, 0.005, 0.072 + 0.012 * rnd(i * 7 + f)], rnd(i * 5 + f) < 0.25 ? "#2a2440" : "#1d1830"]); if (rnd(i * 11 + f) > 0.3) ms.push([[q[0] + nx * 0.052, PISTA + 0.003, q[2] + nz * 0.052], [0, ry, 0], [l, 0.004, 0.012], "#8f87a8"], [[q[0] - nx * 0.052, PISTA + 0.003, q[2] - nz * 0.052], [0, ry, 0], [l, 0.004, 0.009], "#9b93b4"]);
    const h = quente * sm(k - 0.34, k, u); if (h > 0.05) br.push([[q[0], PISTA + 0.008, q[2]], [0, ry, 0], [l, 0.004, 0.05 * h]]); } });
  return <><Copias geo={CUBO()} m="borracha" ms={ms} sh={false} />{br.length ? <Copias geo={CUBO()} m={BRASA()} ms={br} sh={false} rs={false} /> : null}</>; };
const CUBO = () => geo("c14-cubo", () => new THREE.BoxGeometry(1, 1, 1));
let br_: THREE.MeshBasicMaterial | undefined; const BRASA = () => (br_ ??= new THREE.MeshBasicMaterial({ color: "#ffb13d", toneMapped: false }));
/** faísca de tênis no asfalto, contínua enquanto `liga(t)` > 0. `p(t)` = onde o pé está; `dir` = para onde ela sai */
export const Faiscas14: React.FC<{ p: (t: number) => V3; t: number; dir: V3; liga: (t: number) => number; n?: number; s?: number; sem?: number }> = ({ p, t, dir, liga, n = 60, s = 1, sem = 0 }) => { const dt = 1 / n, L: [V3, V3, V3, string][] = []; for (let i = Math.ceil((t - 0.42) / dt); i * dt < t; i++) { const t0 = i * dt, k = liga(t0); if (rnd(i + sem) > k) continue; const a = t - t0, vi = 0.22 + 0.2 * rnd(i * 3 + sem); if (a > vi) continue; const o = p(t0), v = (1.5 + 2.4 * rnd(i * 5 + sem)) * s, ab = 0.9 * (rnd(i * 7 + sem) - 0.5), d: V3 = [dir[0] * Math.cos(ab) - dir[2] * Math.sin(ab), 0.25 + 0.75 * rnd(i * 11 + sem), dir[0] * Math.sin(ab) + dir[2] * Math.cos(ab)], q: V3 = [o[0] + d[0] * v * a, Math.max(PISTA + 0.01, o[1] + 0.02 + d[1] * v * a - 4.9 * a * a), o[2] + d[2] * v * a], vy = d[1] * v - 9.8 * a, hz = Math.hypot(d[0] * v, d[2] * v), f = 1 - a / vi; L.push([q, [0, -Math.atan2(d[2], d[0]), Math.atan2(vy, hz)], [0.085 * s * f + 0.012, 0.012 * s * f + 0.004, 0.012 * s * f + 0.004], f > 0.6 ? "#fff6cf" : f > 0.3 ? "#ffd04a" : "#ff8a2b"]); }
  return L.length ? <Copias geo={GEO.sphM} m={new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false })} ms={L} sh={false} rs={false} /> : null; };
/** o asfalto cedeu: placas levantadas em volta do tênis e rachas. `u` = segundos desde a pisada */
export const Afundado14: React.FC<{ p: V3; u: number; s?: number }> = ({ p, u, s = 1 }) => { if (u < 0) return null; const k = 1 - Math.exp(-u * 26); return <group position={[p[0], PISTA, p[2]]} scale={s}>
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.004, 0]} scale={[1, 1.25, 1]}><circleGeometry args={[0.17 * k + 0.01, 24]} /><meshBasicMaterial color="#1c1730" /></mesh>
  <Copias geo={CUBO()} m="pedra" ms={Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 2 * PI + 0.3 * (rnd(i) - 0.5), r = (0.2 + 0.05 * rnd(i * 3)) * (0.5 + 0.5 * k), h = 0.3 + 0.35 * rnd(i * 5); return [[Math.sin(a) * r, 0.02 * k + 0.012 * rnd(i), Math.cos(a) * r * 1.2], [h * k * Math.cos(a), a, -h * k * 0.2, ], [0.1 + 0.05 * rnd(i * 7), 0.035, 0.085 + 0.04 * rnd(i * 9)], ["#8d86a6", "#7d7698", "#a098b8"][i % 3]] as [V3, V3, V3, string]; })} />
  {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI + 0.5 * rnd(i * 2), L = (0.4 + 0.55 * rnd(i * 3)) * k; let x = Math.sin(a) * 0.2, z = Math.cos(a) * 0.24; const seg: [V3, V3, V3][] = []; for (let j = 0; j < 4; j++) { const b = a + 0.9 * (rnd(i * 7 + j) - 0.5), l = L / 4, x1 = x + Math.sin(b) * l, z1 = z + Math.cos(b) * l; seg.push([[(x + x1) / 2, 0.004, (z + z1) / 2], [0, b, 0], [0.02 * (1 - j / 4.6), 0.005, l * 1.1]]); x = x1; z = z1; } return <Copias key={i} geo={CUBO()} m={RACHA()} ms={seg} sh={false} />; })}</group>; };
let ra_: THREE.MeshBasicMaterial | undefined; const RACHA = () => (ra_ ??= new THREE.MeshBasicMaterial({ color: "#2a2342" }));
/** o pé que afundou, no lugar certo da ponte */
export const PeNoAsfalto: React.FC<{ t: number }> = ({ t }) => <Afundado14 p={pe14(POUSA, 1)} u={t - POUSA} />;

// ================= O PARAFUSO NO AR =================
/** sai das costas dele, brilha lá em cima, passa por cima da treliça e cai no rio do sul. `k` 0..1 */
export const RIO14: V3 = [-4.6, -3.0, 6.5];
export const vooPar = (k: number, a: V3 = costas14(VOA), b: V3 = RIO14, h = 5.2): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k * k) + h * 4 * k * (1 - k) * (1 - 0.35 * k), mix(a[2], b[2], k)];

// ================= O PLANO =================
type O14 = NonNullable<Parameters<typeof naPonteDia>[3]> & { sofa?: boolean; riscos?: number; quente?: number; carro?: false; t?: number };
/** a ponte de domingo de manhã, com o guindaste do instante, o para-choque, o sofá e o que já ficou no asfalto. O sol sobe um pouco durante a cena */
export const na14 = (c: Ctx, cam: Cam, nos: React.ReactNode, { sofa = true, riscos, quente = 0, carro, g, e: e0, ...o }: O14 = {}): Saida14 => { const e = e0 ?? est14(c.t), k = riscos ?? (c.t < RISCA ? 0 : escorrega(Math.min(c.t, RISCA + 1.4))); return naPonteDia(c, cam, <>{carro === false ? null : <ParaChoque14 e={e} t={c.t < SEG ? undefined : c.t} />}{sofa ? <Sofa12 p={SOFA15} r={[0, -PI / 2, 0]} t={0} /> : null}{k > 0.02 ? <Riscos14 k={k} quente={quente} /> : null}{c.t > POUSA ? <PeNoAsfalto t={c.t} /> : null}{nos}</>, { hora: mix(6.65, 7.15, sm(T("14.1"), T("14.24"), c.t)), e: carro === false ? null : e, treme: null, boke: 1.4, ...o, g: { ...g, /* as trinta geladeiras pesam: só entram no plano que as mostra */ ima: g?.ima ? { sem: ["ele", "pombo", "sofa"], ...g.ima } : false } }); };

// ================= A CIDADE =================
type Quem = { id: string; em: [number, number]; ry?: number };
const FICHA = new Map<string, { d: Def; de?: React.FC<any>; a?: any; seed: number }>([...RODA15.map((g) => [g.id, g] as const), ["velho", { d: R.VELHINHO, seed: 38 }], ["mbebe", { d: R.MAE_BEBE, seed: 44 }], ["corre", { d: R.CORREDORA, seed: 41 }], ["gato", { d: R.DONA_GATO, seed: 42 }]]);
/** a mão `lado` na aba do chapéu (ou no cabelo), com o cotovelo para fora: o braço não passa na frente do rosto */
export const naAba = (d: Def, s: S, lado: 0 | 1, k: number): S => { if (k < 0.01) return s; const a: [V3, number] = [naCara(d, s, [lado ? 0.5 : -0.5, 0.33, 0.1]), k], pl: V3 = [lado ? 1 : -1, 0.1, -0.5]; return { p: { ...s.p, ...(lado ? { h1: "aberta" as const } : { h0: "aberta" as const }) }, w: { ...s.w, ...(lado ? { w1: a, pl1: pl, al1: 1.15 } : { w0: a, pl0: pl, al0: 1.15 }) } }; };
/** gente da cidade em pé na ponte. `em` = [x, z] · `rosto(id, u, i, w)` = cara e braço de cada um · `alvo(u)` = para onde o corpo e o olho vão */
export const Gente14: React.FC<{ c: Ctx; cam: V3; quem: Quem[]; rosto: (id: string, u: number, i: number) => PoseP; alvo?: (u: number, id: string) => V3; q?: number; corpo?: V3; vida?: number; /** quem segura o chapéu: [mão, quanto] */ chapeu?: (id: string, u: number, i: number) => [0 | 1, number] }> = ({ c, cam, quem, rosto, alvo, q = 900, corpo, vida = 1, chapeu }) => <>{quem.map(({ id, em: [x, z], ry: r0 }, i) => { const g = FICHA.get(id)!, A = corpo ?? alvo?.(0, id) ?? [0, 0, ZM], ry = r0 ?? Math.atan2(A[0] - x, A[2] - z), f = (u: number): S => { const s: S = { p: P0({ h0: "solta", h1: "solta" }, rosto(id, u, i), { shk: 0, sweat: 0 }, alvo ? olha(x, z, ry, PISTA + g.d.k * 1.8, alvo(u, id), 1) : {}), w: { pos: [x, PISTA, z], ry } }, h = chapeu?.(id, u, i); return h ? naAba(g.d, s, h[0], h[1]) : s; }, r = { c, cam, f, seed: g.seed, q, vida }; return g.de ? <Adulto key={id} de={g.de} a={g.a} c={c} cam={cam} f={f} seed={g.seed} q={q} /> : <Gente key={id} d={g.d} {...r} />; })}</>;
/** o miolo da multidão, em cópia leve: de x0 para trás */
export const Fundo14: React.FC<{ c: Ctx; cam: V3; x0?: number; n?: number; ry?: number; semente?: number; dir?: 1 | -1; larg?: [number, number] }> = ({ c, cam, x0 = -8, n = 110, ry = PI / 2, semente = 14, dir = -1, larg = [-4.75, -0.8] }) => <Multidao n={n} t={c.t} cam={cam} v={0.01} perto={0} semente={semente} anda={(i) => { const lin = Math.floor(i / 6), col = i % 6; return { p: [x0 + dir * (lin * 0.78 + 0.4 * rnd(i)), PISTA, mix(larg[0], larg[1], col / 5) + 0.28 * (rnd(i * 3) - 0.5)], ry: ry + 0.24 * (rnd(i * 5) - 0.5), fase: 0, anda: 0 }; }} />;
/** a mãe do bebê com ele no colo, em pé */
export const ComBebe: React.FC<{ c: Ctx; cam: V3; em: [number, number]; ry: number; mae: (u: number) => PoseP; bebe: (u: number) => CaraBebe; maos?: (u: number, b: V3) => [V3, V3] | undefined; q?: number }> = ({ c, cam, em: [x, z], ry, mae, bebe, maos, q = 1000 }) => { const s = Math.sin(ry), k = Math.cos(ry), pt = (l: number, y: number, f: number): V3 => [x + l * k + f * s, PISTA + y, z - l * s + f * k], B = pt(0.2, 0.68, 0.3); return <><Gente c={c} cam={cam} d={R.MAE_BEBE} seed={44} q={q} vida={0.5} f={(u) => ({ p: P0(mae(u), { h0: "solta", h1: "solta" }), w: { pos: [x, PISTA, z], ry, w0: [pt(-0.02, 0.76, 0.38), 1], w1: [pt(0.3, 0.8, 0.34), 1] } })} /><BebeSentado p={B} ry={ry} cara={bebe(c.tt)} maos={maos?.(c.tt, B)} t={c.t} cam={cam} q={q} seed={9} s={0.74} /></>; };

// ================= A CORRENTE =================
/** de cima: uma pessoa atrás da outra, das duas pontas do guindaste até as duas margens. `u` = segundos desde que a ponta se junta; ela cresce de dentro para fora */
export const Corrente14: React.FC<{ t: number; cam: V3; cheia?: number; puxa?: number }> = ({ t, cam, cheia = 1, puxa = 1 }) => { const N = 156, vai = (i: number): [number, number, number, number] => { const oeste = i % 2 === 0, j = Math.floor(i / 2) % 78, d = j * 0.37 + 0.2 * (rnd(i * 3) - 0.5), x = oeste ? -5.1 - d : 9.3 + d * 0.78, lado = 0.35 * Math.sin(d * 0.45 + (oeste ? 0 : 2)) * sm(0, 3, d), z = mix(oeste ? -4.25 : -3.9, ZM, sm(0, 6, d)) + lado; return [x, z, oeste ? PI / 2 : -PI / 2, j / 78]; };
  return <><Multidao n={N} t={t} cam={cam} v={0.01} perto={0} semente={77} anda={(i) => { const [x, z, ry, k] = vai(i); if (k > cheia) return null; const s = 0.07 * puxa * Math.sin(t * 5.2 - k * 9); return { p: [x - Math.sin(ry) * s, PISTA, z], ry, fase: 1.2 + 0.4 * Math.sin(t * 5.2 - k * 9), anda: 0.75 * puxa }; }} /></>; };

// ================= O ESPELHO =================
/** a moldura do retrovisor por cima do quadro inteiro, com o brilho do vidro: o que se vê dentro é o que vem atrás */
export const Espelho14: React.FC<{ cam: Cam; t: number }> = ({ cam, t }) => <NaLente cam={cam} d={0.42}><P geo={superficie("c14-aro", (u, v) => { const a = u * 2 * PI, n = 5.5, c = Math.cos(a), s = Math.sin(a), r = (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n), k = v < 0.16 ? 0 : (v - 0.16) / 0.84, w = 1.46 + 1.0 * k, h = 0.79 + 0.62 * k; return [c * r * w, s * r * h, v < 0.16 ? 0.05 - 0.05 * (v / 0.16) : 0.05 * Math.sin(Math.min(1, k * 3) * PI * 0.5)]; }, 120, 14)} m="borracha" c="#2c2745" o={{ lado: THREE.DoubleSide }} />
  <mesh position={[0, 0, -0.01]} rotation={[0, 0, 0]}><planeGeometry args={[3, 1.66]} /><meshBasicMaterial map={vidroT()} transparent opacity={0.5 + 0.06 * Math.sin(t * 31)} depthWrite={false} /></mesh></NaLente>;
const vidroT = () => desenho("c14-vidro", 3, 1.66, 220, (g) => { g.globalCompositeOperation = "source-over"; for (const [x, w, o] of [[-0.95, 0.3, 0.32], [-0.52, 0.1, 0.25], [0.85, 0.2, 0.16]] as const) { g.fillStyle = `rgba(255,255,255,${o})`; g.beginPath(); g.moveTo(x, -0.83); g.lineTo(x + w, -0.83); g.lineTo(x + w - 0.62, 0.83); g.lineTo(x - 0.62, 0.83); g.closePath(); g.fill(); } });
void both; void F; void Tf; void VIZINHO14; void ({} as World);
