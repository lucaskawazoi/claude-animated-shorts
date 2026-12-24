// O sábado da final (TP14, cena 7): o que é só deste jogo. Os gigantes do outro time, o gol e o alambrado com o furo, o banco que vira gangorra, a medalha do prefeito, o que gruda nas costas dele hoje.
// Medidas do campo em `pecas/campo/planta.ts`: ele ataca o gol da direita (x = 27). Atrás deste gol, nesta cena, não tem arquibancada: só alambrado, árvore e céu (é o que faz valer o «não tem ninguém»).
import React from "react";
import * as THREE from "three";
import { AlambradoNovo, BancoReserva } from "../pecas/campo/cabine";
import { GolNovo } from "../pecas/campo/gramado";
import { GOL, W as WC } from "../pecas/campo/planta";
import { em } from "../pecas/campo/uteis";
import { Caixa, Cano, Chapa, Copias, P, Torno, geo } from "../pecas/formas";
import { uniforme } from "../pecas/roupa/time";
import * as R from "../cidade/moradores";
import { naRoupa } from "../elenco/objetos-adultos";
import type { Ctx } from "../v4/palco";
import { Def, J, Pose, PoseP, World, solve } from "../v4/atuar";
import { GEO } from "../v4/malha";
import { NuvemFofa } from "../v4/mundo";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { ELES, Estadio, EstadioP, Grama, HEROI_JOGO, NOS, SemPeca } from "./estadio";
import { Laco } from "./lugar05";
import { BENTO } from "./salao";
import { TURMA } from "../elenco/gente";
import { MochilaBento } from "./lugar02";
import { Gente, NaNuca, NasCostas, S } from "./util14";

// ---------------- os gigantes: capricho e graça, nunca maldade ----------------
const gig = (d: Def, id: string, k: number, o: Partial<Def> = {}): Def => uniforme({ ...d, id: `gig-${id}`, k, headK: 0.86, neck: 0.05, ...o }, { ...ELES }, "g");
/** do menor ao maior. 0 fininho · 1 a menina do rabo de cavalo · 2 largo · 3 comprido · 4 o maior de todos */
export const GIGA: Def[] = [gig(R.PASSANTES[3], "a", 0.7), gig(R.CORREDORA, "b", 0.8, { girth: 0.9, sh: 0.34 }), gig(R.PASSANTES[5], "c", 0.86, { girth: 1.22, sh: 0.42, leg: 0.86 }), gig(R.PASSANTES[1], "d", 0.97, { leg: 1.02, girth: 0.98, sh: 0.37 }), gig(R.PASSANTES[2], "e", 1.08, { girth: 1.28, sh: 0.45, leg: 0.94, headK: 0.8 })];
/** o goleiro deles: amarelo, do tamanho do gol, e com um laço que a avó fez */
export const GOLEIRAO: Def = uniforme({ ...R.GOLEIRO, id: "gig-gol", k: 1.0, headK: 0.86, girth: 1.18, sh: 0.41, hand: 1.3, band: "#ffd23f" }, { c1: "#ffc42e", c2: ELES.c1 }, "g");
/** estrela de prender cabelo: some da cabeça do gigante 0 e reaparece nas costas dele */
export const Presilha: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number; c?: string }> = ({ p = [0, 0, 0], q, r = [0, 0, 0], s = 1, c = "#ffd23f" }) => <group position={p} {...(q ? { quaternion: q } : { rotation: r })} scale={s}><Chapa pts={Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI, k = i % 2 ? 0.026 : 0.055; return [Math.sin(a) * k, Math.cos(a) * k] as [number, number]; })} e={0.014} ch={0.004} rd={0.004} m="metalPintado" c={c} o={{ gasto: 0 }} /><Caixa s={[0.1, 0.012, 0.006]} rd={0.002} p={[0, 0, -0.012]} m="inox" c="#dfe6f2" /></group>;
const Flor: React.FC<{ p: V3; r?: V3; s?: number; c?: string }> = ({ p, r = [0, 0, 0], s = 1, c = "#ffffff" }) => <group position={p} rotation={r} scale={s}>{Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 2 * PI; return <P key={i} geo={GEO.sphL} p={[Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0]} r={[0, 0, a]} s={[0.11, 0.06, 0.03]} m="toalha" c={c} />; })}<P geo={GEO.sphL} s={[0.08, 0.08, 0.06]} m="toalha" c="#ffc42e" /></group>;
/** o enfeite de cada um (espaço da cabeça, raio 0,5) */
export const enfeite = (i: number, t = 0, semPresilha = false): React.ReactNode => [semPresilha ? null : <Presilha p={[0.36, 0.36, 0.3]} r={[-0.5, 0.75, 0.2]} s={2.3} />, <Laco p={[0, 0.42, -0.42]} r={[0.3, 0, 0]} s={3.0} t={t} />, <Flor p={[0.47, 0.22, 0.22]} r={[0, 1.1, 0]} s={1.35} />, <Flor p={[-0.45, 0.3, 0.2]} r={[0, -1.0, 0]} s={1.2} c="#ff9ac8" />, <Laco p={[0.3, 0.5, 0.05]} r={[0, 0.2, -0.45]} s={2.9} t={t} />, <Laco p={[-0.32, 0.5, 0.05]} r={[0, -0.2, 0.45]} s={2.9} t={t} />][i] ?? null;
/** gigante `i` (5 = o goleiro) */
export const Gigante: React.FC<{ i: number; c: Ctx; cam: V3; f: (u: number) => S; q?: number; seed?: number; semPresilha?: boolean; vida?: number; lod?: number }> = ({ i, c, cam, f, q = 1000, seed, semPresilha, vida, lod }) => <Gente c={c} cam={cam} d={i === 5 ? GOLEIRAO : GIGA[i]} f={f} seed={seed ?? 80 + i * 3.3} q={q} vida={vida} lod={lod} cabeca={enfeite(i, c.t, semPresilha)} />;

// ---------------- ele, o Bento e o que gruda ----------------
/** a moeda do cara ou coroa: disco dourado com uma bola gravada (nada escrito) */
const Moeda: React.FC<{ p: THREE.Vector3; q: THREE.Quaternion; g?: number }> = ({ p, q, g = 0 }) => <group position={p} quaternion={q}><group rotation={[PI / 2 + g, 0.3, 0]}><Torno pts={[[0, -0.008], [0.056, -0.008], [0.062, -0.004], [0.062, 0.008], [0.054, 0.011], [0.05, 0.006], [0, 0.006]]} rd={0.002} m="latao" c="#ffc83a" traco={0.6} /><P geo={GEO.sphL} p={[0, 0.006, 0]} s={[0.05, 0.012, 0.05]} m="latao" c="#ffe08a" /></group></group>;
/** nas costas dele no sábado: 1 = a moeda do juiz · 2 = e a presilha do gigante */
export const costas7 = (n: number) => (j: J, _p: Pose, t: number, treme: number) => { const a = naRoupa(HEROI_JOGO, j, 0.34, PI - 0.4, 0.05), b = naRoupa(HEROI_JOGO, j, 0.68, PI + 0.42, 0.055), g = treme * 0.18; return n < 1 ? null : <><Moeda p={a.p} q={a.q} g={g * Math.sin(t * 33)} />{n > 1 ? <group position={b.p} quaternion={b.q}><Presilha r={[0, 0, 0.35 + g * Math.sin(t * 29)]} s={1.7} /></group> : null}</>; };
/** ele de uniforme, com a digital, o parafuso, a portinha e o que grudou hoje */
export const Eu7: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; n?: number; treme?: number; vida?: number; abre?: number }> = ({ c, cam, f, q = 1500, n = 1, treme = 0.2, vida, abre = 0.08 }) => <><Gente c={c} cam={cam} d={HEROI_JOGO} f={f} seed={1} q={q} vida={vida} /><NasCostas c={c} f={f} d={HEROI_JOGO} n={0} treme={treme} vida={vida} filhos={(j, p) => costas7(n)(j, p, c.t, treme)} /><NaNuca c={c} f={f} d={HEROI_JOGO} abre={abre} luz={0.6} vida={vida} giro={c.t * 0.5} /></>;
/** os outros do nosso time */
export const NOSSOS: Def[] = [3, 6, 9, 5].map((i) => uniforme({ ...TURMA[i], id: `nosso-${i}` }, { ...NOS }, "jogo"));
/** o Bento de uniforme, dois números maior, e a mochila que não larga nem no banco */
export const BENTO_JOGO: Def = uniforme({ ...BENTO, id: "bento-j" }, { ...NOS }, "jogo");
export const Bento7: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number }> = ({ c, cam, f, q = 1200 }) => <Gente c={c} cam={cam} d={BENTO_JOGO} f={f} seed={71} q={q} costas={<MochilaBento bal={0.03 * Math.sin(c.t * 5)} />} />;

// ---------------- a medalha do prefeito ----------------
/** fita de `a` (pescoço) a `b` (a medalha); `estica` 1 = puxada, reta */
export const MedalhaPuxa: React.FC<{ a: V3; b: V3; t: number; estica?: number; vira?: number }> = ({ a, b, t, estica = 1, vira = 0 }) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), q = (u: number, l: number): V3 => { const v = A.clone().lerp(B, u); return [v.x + l * 0.05 * (1 - u), v.y - (0.05 + 0.1 * (1 - estica)) * Math.sin(u * PI) + 0.004 * estica * Math.sin(t * 47 + u * 8), v.z]; }; return <>{[-1, 1].map((l) => <Cano key={l} pts={[0, 0.25, 0.5, 0.75, 1].map((u) => q(u, l))} d={0.024} m="algodao" c={l < 0 ? "#2f7be0" : "#ffc42a"} />)}<group position={b} rotation={[0, vira, 0]}><group rotation={[PI / 2, 0, 0]}><Torno pts={[[0, -0.012], [0.088, -0.012], [0.098, -0.006], [0.098, 0.008], [0.088, 0.014], [0.08, 0.008], [0, 0.008]]} rd={0.003} m="latao" c="#ffc83a" traco={0.7} /></group><Presilha p={[0, 0, 0.018]} s={0.95} c="#ffe9a0" /></group></>; };

// ---------------- o furo ----------------
/** por onde a bola passou: altura e z do furo na rede e no alambrado; raio */
/* z longe do poste do alambrado, que fica em z = 0 */
export const FURO = { z: 0.36, yr: 0.84, yc: 0.82, r: 0.2 };
const XR = 0.42 + (GOL.fundo - 0.42) * (1 - FURO.yr / (GOL.h - 0.06));
/** o furo da rede no mundo */
export const FURO_REDE: V3 = [WC + XR, FURO.yr, FURO.z], FURO_CERCA: V3 = [WC + 2.2, FURO.yc, FURO.z];
type El = React.ReactElement<any>;
const mexe = (n: React.ReactNode, f: (e: El) => El | null | undefined): React.ReactNode => { if (Array.isArray(n)) return n.map((x, i) => { const r = mexe(x, f); return React.isValidElement(r) && r.key == null ? <React.Fragment key={i}>{r}</React.Fragment> : r; }); if (!React.isValidElement(n)) return n; const e = n as El, r = f(e); if (r !== undefined) return r; return e.props.children === undefined || typeof e.props.children === "function" ? e : React.cloneElement(e, {}, mexe(e.props.children, f)); };
const YY = new THREE.Vector3(0, 1, 0), MV = new THREE.Vector3(), ME = new THREE.Euler();
/** o gol da direita com a rede furada: os fios que cruzam o furo somem, e as pontas ficam para fora, puxadas pela bola */
export const GolFurado: React.FC<{ t: number; bate?: [number, number, number] | null; furo?: boolean; mo?: number }> = ({ t, bate = null, furo = true, mo = 0 }) => { const gol = GolNovo({ t, bate, molhado: mo } as any) as El; if (!furo) return <group position={[WC, 0, 0]}>{gol}</group>; const H = new THREE.Vector3(XR, FURO.yr, FURO.z), dentro = ([p, r, s]: [V3, V3?, any?]) => { MV.set(...p); if (r && Array.isArray(s)) MV.addScaledVector(new THREE.Vector3().copy(YY).applyEuler(ME.set(...r)), s[1] / 2); return Math.hypot(MV.y - H.y, MV.z - H.z) < FURO.r + 0.05 && Math.abs(MV.x - H.x) < 0.45; };
  const pontas = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 2 * PI + 0.2 * rnd(i), k = FURO.r + 0.035; return [[H.x - 0.33 * Math.sin(a) * k, H.y + Math.sin(a) * k, H.z + Math.cos(a) * k], [0.5 * Math.cos(a) + 0.12 * Math.sin(t * 5 + i), 0, -1.25 - 0.3 * Math.sin(a) + 0.12 * Math.sin(t * 6 + i * 2)], [1.25, 0.06 + 0.07 * rnd(i * 3), 1.25]] as [V3, V3, V3]; });
  return <group position={[WC, 0, 0]}>{mexe(gol, (e) => (e.type === Copias && e.props.m === "corda" && e.props.ms.length > 200 ? <Copias {...e.props} ms={e.props.ms.filter((m: any) => !dentro(m))} /> : undefined))}<Copias geo={geo("tp14-ponta", () => new THREE.CylinderGeometry(0.0055, 0.008, 1, 5).translate(0, 0.5, 0))} m="corda" c="#fffaf0" ms={pontas} /></group>; };
/** o alambrado, com arame de verdade perto do furo e um rombo redondo do tamanho da bola */
const corte = new Map<string, THREE.BufferGeometry>();
export const CercaFurada: React.FC<{ t: number; furo?: boolean; mo?: number }> = ({ t, furo = true, mo = 0 }) => { const cerca = AlambradoNovo({ t, molhado: mo, perto: [FURO_CERCA[0], FURO_CERCA[2]] } as any) as El; if (!furo) return cerca;
  return <>{mexe(cerca, (e) => { const l = e.props?.l as { m: THREE.Matrix4 }[] | undefined, g = e.props?.geo as THREE.BufferGeometry | undefined; if (!l || !g || l.length > 6 || !l.length || g.attributes.position.count < 2000) return undefined; return <React.Fragment>{l.map((x, i) => { const h = new THREE.Vector3(...FURO_CERCA).applyMatrix4(x.m.clone().invert()); let G = g; if (Math.abs(h.x) < 1.2 && Math.abs(h.z) < 0.6) { const k = `${i}`; const ja = corte.get(k); if (ja) G = ja; else { G = g.clone(); const p = g.attributes.position, I = g.index!, o: number[] = []; for (let a = 0; a < I.count; a += 3) { let fora = true; for (let b = 0; b < 3; b++) { const v = I.getX(a + b); if (Math.hypot(p.getX(v) - h.x, p.getY(v) - h.y) < FURO.r + 0.015) fora = false; } if (fora) o.push(I.getX(a), I.getX(a + 1), I.getX(a + 2)); } G.setIndex(o); G.userData.inteira = true; corte.set(k, G); } } return <mesh key={i} geometry={G} material={e.props.m} matrixAutoUpdate={false} matrix={x.m} />; })}</React.Fragment>; })}</>; };

// ---------------- o banco que vira gangorra ----------------
/** o banco gira no segundo pé: do lado do Caio a perna afunda na grama, do lado dele o banco sobe */
export const PIVO_B = -7.28, BZ = 17.42, BY = 0.45;
/** ponto do assento em `x`, com o banco inclinado `a` rad (o lado de −x sobe) */
export const noBanco = (x: number, a = 0): V3 => { const r = x - PIVO_B; return [PIVO_B + r * Math.cos(a) + BY * Math.sin(a), BY * Math.cos(a) - r * Math.sin(a), BZ]; };
/** sentado no banco, de frente para o campo */
export const sentaB = (d: Def, x: number, p: Pose, a = 0, o: { ry?: number; pe?: number; t?: number } = {}): World => { const q = noBanco(x, a), ry = o.ry ?? PI, j = solve(d, p, { pos: [0, 0, 0], ry: 0 }), f = 0.32 + 0.1 * (d.k > 0.6 ? 1.6 : 0), s = Math.sin(ry), c = Math.cos(ry), pe = (k: number): V3 => [q[0] + k * 0.11 * (d.k / 0.5) * c + f * s, Math.max(q[1] - (d.foot + d.leg) * d.k * 0.95 + 0.06, d.k * 0.08) + (o.pe ?? 0) * Math.sin((o.t ?? 0) * 4 + k), q[2] - k * 0.11 * (d.k / 0.5) * s + f * c]; return { pos: [q[0], q[1] + 0.1 - j.pel.y * d.k, q[2]], ry, wf0: [pe(-1), 1], wf1: [pe(1), 1] }; };
/** o balde fica no chão, não sobe com o banco; o engradado sai, porque é ali que o Caio põe o pé */
const noChao = (e: El) => e.type === "group" && Array.isArray(e.props.position) && Math.abs(e.props.position[0]) === 1.75;
export const BancoGira: React.FC<{ a: number; mo?: number }> = ({ a, mo = 0 }) => { const b = BancoReserva({ molhado: mo } as any) as El; return <><group position={[PIVO_B, 0, 0]} rotation={[0, 0, -a]}><group position={[-PIVO_B, 0, 0]}>{mexe(b, (e) => (noChao(e) ? null : undefined))}</group></group>{React.cloneElement(b, {}, React.Children.toArray(b.props.children).filter((e) => React.isValidElement(e) && noChao(e as El) && (e as El).props.position[0] > 0))}</>; };

// ---------------- o campo desta cena ----------------
const SEM: ("golD" | "banco" | "alambrado")[] = ["golD", "alambrado"], SEM_B: ("golD" | "banco" | "alambrado")[] = ["golD", "alambrado", "banco"];
/** o estádio com o gol furado (`furo`) e o banco inclinado (`banco` rad). Sem arquibancada atrás do gol da direita */
export const Campo7: React.FC<EstadioP & { furo?: boolean; banco?: number; grama?: [number, number] }> = ({ furo = false, banco, grama, lances = ["principal"], bate, ...o }) => <SemPeca.Provider value={banco === undefined ? SEM : SEM_B}><Grama.Provider value={grama ?? null}><Estadio {...o} lances={lances} /></Grama.Provider><GolFurado t={o.t} bate={bate} furo={furo} mo={o.mo} /><CercaFurada t={o.t} furo={furo} mo={o.mo} />{banco === undefined ? null : <BancoGira a={banco} mo={o.mo} />}</SemPeca.Provider>;

/** a primeira nuvem: do tamanho de um travesseiro, cinza por baixo */
export const Travesseiro: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 0.13 }) => <group position={p} rotation={[0, 0, 0.05 * Math.sin(t * 1.7)]}><NuvemFofa p={[0, 0, 0]} s={s} n={0} /><P geo={GEO.sph} p={[0, -0.52 * s, 0.05]} s={[4.4 * s, 0.9 * s, 1.5 * s]} m="algodao" c="#8f9bc0" sh={false} /></group>;
/** bola de verdade em voo: a posição entre dois pontos com um arco */
export const arco = (a: V3, b: V3, h: number, k: number): V3 => { const u = cl(k); return [mix(a[0], b[0], u), mix(a[1], b[1], u) + 4 * h * u * (1 - u), mix(a[2], b[2], u)]; };
export type { PoseP }; void em;
