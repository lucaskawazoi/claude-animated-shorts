// O que as cenas 07 (avenida), 08 (quintal) e 09 (casamento) têm em comum: o pombo de risco branco, a senhora do ponto, a fila que vem na coleira, o morro e a festa em cima dele.
// Regra do filme: do dia 500 até a 10f, as patas de trás do Quase não aparecem. Aqui quem tapa é a poeira, a floreira, o carro ou a beirada do quadro.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Vivo } from "../v4/palco";
import { Def, F, M, PoseP, seq } from "../v4/cena-util";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { At, P0, both } from "../v4/util-l2";
import { GEO, Seg, TM, Traco, desenho, useTubo } from "../v4/malha";
import { CordaF } from "../v4/coisas-l6";
import { CASA, Dama, Tabuleiro } from "../v4/coisas-10";
import { Poeira } from "../v4/efeitos";
import { Cx } from "../v4/mundo";
import { NOIVA, VIZINHO, Veu, comum } from "../v4/gente-fila";
import { HEROI } from "../elenco/gente";
import { Preso } from "../elenco/objetos-adultos";
import { ancora } from "../cidade/mapa";
import { Multidao } from "../cidade/gente";
import { BROGY, DONA_GATO, DORRY, PADEIRO, PREFEITO } from "../cidade/moradores";
import { arbusto, arvore, vaso } from "../cidade/lugares/casa-coisas";
import { sentado } from "../cidade/lugares/passeio-oeste-coisas";
import { Peca, carro } from "../cidade/lugares/rio-coisas";
import { posteNovo } from "../pecas/rua/mobilia";
import { BancoLago } from "../pecas/lojas/banco";
import { PontoVelho } from "../pecas/avos/ponto";
import { Onibus10 } from "../pecas/parque/onibus";
import { AveDef, POMBO } from "../pecas/bichos/aves";
import { Voa } from "../pecas/bichos/pombos";
import { BoloCasamento } from "../pecas/comida/bolo";
import { CornetaNova, TamborNovo } from "../pecas/oficio/banda";
import { Bandeirolas } from "../pecas/festa/festa";
import { CaoMorro } from "../pecas/cachorro/morro";
import { Quase } from "../pecas/cachorro/quase";
import { seco } from "./capa";
import type { SaidaC } from "../cidade/cena";

// ---------------- lugares
/** a avenida, no trecho plano do oeste: x para o leste, z 0 no meio da pista (pista de −5 a 5; calçada a 0,14 m, de ±5,4 a ±8) */
export const AV = ancora([-150, 0, -2.8], 0);
/** o quintal da casa dele: zero no meio do morro, +z é a casa (a parede de trás fica em z 15,5) */
export const QL = ancora([-172, 0, -89], 0);
/** o tamanho do menino no dia: aos 8 anos, 0,86 do boneco; no dia mil, inteiro */
export const HK = (dia: number) => HEROI.k * mix(0.86, 1, dia / 1000);

// ---------------- gestos
/** boca de quem fala: abre e fecha entre `de` e `ate` */
export const boca = (u: number, de: number, ate: number, k = 1): PoseP => (u < de || u > ate ? {} : { mo: k * (0.16 + 0.34 * Math.abs(Math.sin(u * 11) * Math.sin(u * 4.3 + 1))), mr: 0.5 });
/** `seq` + o que é só do instante */
export const faz = (u: number, ks: any[], ...mais: PoseP[]) => P0(seq(u, ks as any) as any, ...mais);
/** `Vivo` que aceita `corpo(juntas)`: o que vai preso na roupa (gravata, faixa, cinturão) */
export const Veste: React.FC<Omit<React.ComponentProps<typeof Vivo>, "corpo"> & { corpo?: (j: any) => React.ReactNode }> = ({ corpo, ...o }) => <><Vivo {...o} />{corpo ? <Preso d={o.d} at={o.at} t={o.t} seed={o.seed ?? 0}>{(j) => corpo(j)}</Preso> : null}</>;
export const Gente13: React.FC<{ d: Def; at: At; c: Ctx; cam: V3; q?: number; seed?: number } & Record<string, any>> = ({ d, at, c, cam, q = 1000, seed = 1, ...o }) => <Veste d={d} at={at} t={c.tt} t0={0} cam={cam} q={q} seed={seed} {...o} />;
/** quem senta: assento a `y`, pé no piso `chao` */
export const naCadeira = (d: Def, p: V3, ry: number, chao: number, pose: PoseP, k?: number): { p: ReturnType<typeof P0>; w: any } => { const e = k ? { ...d, k } : d, s = sentado(e, p[1], chao, 0.05, 0.42); return { p: P0(pose, s.f), w: { pos: [p[0], s.y, p[2]] as V3, ry, k } }; };
/** um grupo que anda e tomba, com a câmera já no espaço dele */
export const Em: React.FC<{ p: V3; r?: V3; cam: V3; children: (cam: V3) => React.ReactNode }> = ({ p, r = [0, 0, 0], cam, children }) => { const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r, "YXZ")), new THREE.Vector3(1, 1, 1)).invert(), q = new THREE.Vector3(...cam).applyMatrix4(m); return <group position={p} rotation={[r[0], r[1], r[2], "YXZ"]}>{children([q.x, q.y, q.z])}</group>; };
/** ponto do cachorro (unidades dele) → plano */
export const noCao = (p: V3, ry: number, s: number, q: V3): V3 => [p[0] + s * (q[0] * Math.cos(ry) + q[2] * Math.sin(ry)), p[1] + s * q[1], p[2] + s * (-q[0] * Math.sin(ry) + q[2] * Math.cos(ry))];
/** onde a guia prende */
export const COLEIRA_Q: V3 = [0, 0.7, 0.86], COLEIRA_S: V3 = [0, 0.74, 0.5];

// ---------------- o cachorro em movimento
/** a galope: sobe, desce, mergulha. `v` = metros por segundo; o passo sai da estrada andada */
export const Galope: React.FC<{ p: V3; ry: number; s: number; tt: number; t: number; v?: number; amp?: number; /** só a garupa lisa: para a câmera a bordo, que não vê o cachorro */ vazio?: boolean; children?: React.ReactNode } & Partial<React.ComponentProps<typeof Quase>>> = ({ p, ry, s, tt, t, v = 15, amp = 1.2, vazio, children, ...o }) => { const w = Math.min(19, (v * PI) / (0.68 * amp * s)), a = tt * w, y = 0.09 * s * Math.abs(Math.sin(a)), pit = 0.09 * Math.sin(a * 2 + 0.6); return <group position={[p[0], p[1] + y, p[2]]} rotation={[0, ry, 0]}><group rotation={[pit, 0, 0]}>{vazio ? <TM geo={GEO.esf} c="#f0a52a" p={[0, 0.66 * s, -0.05 * s]} s={[0.74 * s, 0.7 * s, 1.24 * s]} noOl /> : <Quase s={s} t={t} pose="quatro" passo={[a, amp]} rabo={0.5} topete={0.5 + 0.4 * Math.sin(a * 2)} balanco={0.5 * Math.sin(a)} ore={[0.5 + 0.3 * Math.sin(a * 2), 0.5 + 0.3 * Math.sin(a * 2 + 0.6)]} cab={[-pit, 0, 0]} {...o} />}{children}</group></group>; };
/** rastro de poeira que fica para trás de quem corre para `dir` */
export const Rastro: React.FC<{ p: V3; tt: number; s?: number; n?: number; v: V3; c?: string; passo?: number }> = ({ p, tt, s = 0.8, n = 7, v, c = "#f0dcc4", passo = 0.09 }) => { const i0 = Math.floor(tt / passo); return <>{Array.from({ length: n }, (_, k) => { const i = i0 - k, u = tt - i * passo; return <Poeira key={i} p={[p[0] - v[0] * u + 0.6 * s * (rnd(i) - 0.5), p[1], p[2] - v[2] * u + 1.1 * s * (rnd(i * 3) - 0.5)]} t={u + 0.05} s={s * (0.7 + 0.5 * rnd(i * 7))} n={6} c={c} dur={n * passo} />; })}</>; };

// ---------------- o pombo, sempre o mesmo
/** cinza, com a ponta da asa branca: o risco que só ele tem */
export const FUJAO: AveDef = { ...POMBO, id: "fujao", barra: false, d: "#ffffff", asa: "#6f7fb4" };
export const PomboF: React.FC<{ p: V3; ry?: number; s?: number; t: number; plana?: number; incl?: number; cab?: V3; f?: any }> = ({ s = 0.4, ...o }) => <Voa e={FUJAO} s={s} {...o} />;

// ---------------- gente que volta
/** a senhora do ponto: casaco lilás, bolsa no colo, pergunta educada. Nunca chega à prefeitura (chega na 17e) */
export const SENHORA: Def = { ...DONA_GATO, id: "m-senhora-ponto", k: 0.54, top: "#b48be8", topD: "#8a5fc4", legs: "#5a4a7c", hair: "coque", hairC: "#e9e6f2", hairD: "#b9b4cc", glasses: "redondo", paint: "bolinhas" } as Def;
export const BolsaColo: React.FC<{ p: V3; ry?: number; s?: number }> = ({ p, ry = 0, s = 1 }) => <Traco.Provider value={0.008}><group position={p} rotation={[0, ry, 0]} scale={s}><Cx s={[0.3, 0.2, 0.13]} p={[0, 0.1, 0]} c="#c9484a" rd={0.05} mk="body" /><TM geo={GEO.torF} c="#8f2c35" p={[0, 0.21, 0]} s={[0.17, 0.2, 0.17]} /><TM geo={GEO.sphL} c="#ffd23f" p={[0, 0.16, 0.07]} s={0.05} /></group></Traco.Provider>;

// ---------------- o que vem na coleira
export const Barbante: React.FC<{ a: V3; b: V3; cai?: number; r?: number; meio?: V3[] }> = ({ a, b, cai = 0, r = 0.022, meio }) => <CordaF r={r} pts={meio ? [a, ...meio, b] : [a, [mix(a[0], b[0], 0.33), mix(a[1], b[1], 0.33) - cai * 0.8, mix(a[2], b[2], 0.33)], [mix(a[0], b[0], 0.67), mix(a[1], b[1], 0.67) - cai * 0.8, mix(a[2], b[2], 0.67)], b]} />;
/** o poste da rua com o torrão de calçada que veio junto */
export const PosteSolto: React.FC<{ p: V3; r?: V3; s?: number; torrao?: boolean }> = ({ p, r = [0, 0, 0], s = 0.72, torrao = true }) => <group position={p} rotation={r}><Peca nome="tp13-poste" f={(o) => posteNovo(o)} s={s} />{torrao ? <Traco.Provider value={0.012}>{[[0, -0.12, 0, 0.62], [0.24, -0.08, 0.1, 0.4], [-0.22, -0.1, -0.08, 0.44], [0.02, -0.2, 0.2, 0.36]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#8a6a54" : "#a8998f"} p={[x, y, z]} r={[i, i * 2, 0]} s={[k, k * 0.6, k]} />)}</Traco.Provider> : null}</group>;
/** o banco e os dois velhinhos, na mesma partida. `come` 0..3 = quantas peças o seu Brogy já comeu; `vento` joga os dois para trás sem que notem */
export const BancoDamas: React.FC<{ p: V3; r?: V3; cam: V3; t: number; tt: number; come?: number | ((u: number) => number); vento?: number }> = ({ p, r, cam, t, tt, come: come0 = 0, vento = 0 }) => <Em p={p} r={r} cam={cam}>{(cL) => { const comeEm = (u: number) => (typeof come0 === "function" ? come0(u) : come0), come = comeEm(tt), C: V3 = [0, 0.51, 0.02], k = 0.72, casa = (i: number, j: number): V3 => { const q = CASA([0, 0, 0], i, j); return [C[0] + q[0] * k, C[1] + 0.045 * k + 0.002, C[2] + q[2] * k]; }, rota: [number, number][] = [[6, 5], [4, 3], [2, 5], [0, 3]], vit: [number, number][] = [[5, 4], [3, 4], [1, 4]], i = Math.min(2, Math.floor(come)), f = cl(come - i), a = casa(...rota[i]), b = casa(...rota[i + 1]), peca: V3 = come >= 3 ? casa(...rota[3]) : [mix(a[0], b[0], f), a[1] + 0.2 * Math.sin(PI * f), mix(a[2], b[2], f)];
  const at = (d: Def, lado: 1 | -1): At => (u) => { const come = comeEm(u), br = lado > 0, q = naCadeira(d, [lado * 0.6, 0.46, 0.04], -lado * (PI / 2 - 0.42), 0, faz(u, [[0, [br ? F.sagaz : F.desconfia, { ...seco, np: 0.3, cp: 0.22, gy: -0.5, ny: -lado * 0.35, m0: M.barriga, m1: M.barriga }]]], { rol: -vento * 0.05 * lado, nr: 0.05 * Math.sin(u * 7) * vento, ...(br && come > 0 && come < 3 ? { mc: 0.9 } : {}), ...(!br && come > 0.4 ? { ...F.espanto, ...seco, np: 0.32, cp: 0.24, gy: -0.7, ny: 0.35 } : {}) }) as any); if (br && come > 0 && come < 3.2) return { ...q, w: { ...q.w, w0: [[peca[0] + 0.03, peca[1] + 0.08, peca[2]], 1] } }; if (!br) return { ...q, p: P0(q.p as any, { m1: [-0.2, 0.1, 0.62], h1: "punho" }) }; return q; };
  return <><BancoLago /><Tabuleiro p={C} />{/* o tabuleiro vem na escala dele: aqui só as peças encolhem */}{[[2, 1], [3, 6], [5, 2], [7, 4]].map(([x, z], n) => <Dama key={`d${n}`} p={casa(x, z)} cor={(n % 2) as 0 | 1} s={0.95} />)}{vit.map(([x, z], n) => { const u = cl((come - n - 0.55) / 0.6), q = casa(x, z); return u >= 1 ? null : <Dama key={`v${n}`} p={[q[0] - 1.6 * u, q[1] + 0.9 * u - 0.8 * u * u, q[2] + 0.5 * u]} r={[u * 9, 0, u * 7]} cor={0} s={0.95} />; })}<Dama p={peca} cor={1} s={0.95} />
    <Vivo d={DORRY} at={at(DORRY, -1)} t={tt} t0={0} cam={cL} q={900} seed={41} /><Vivo d={BROGY} at={at(BROGY, 1)} t={tt} t0={0} cam={cL} q={900} seed={42} /></>; }}</Em>;
/** o ponto com quatro pessoas dentro: a senhora sentada, um rapaz de fone, uma moça e o padeiro com o pão. `susto` 0..1 */
export const PontoCheio: React.FC<{ p: V3; r?: V3; cam: V3; t: number; tt: number; susto?: number | ((u: number) => number); pergunta?: [number, number]; q?: number }> = ({ p, r, cam, t, tt, susto: susto0 = 0, pergunta = [9e3, 9e3], q = 900 }) => <Em p={p} r={r} cam={cam}>{(cL) => { const sustoEm = (u: number) => (typeof susto0 === "function" ? susto0(u) : susto0), em = (k: number, u: number): PoseP => (sustoEm(u) > 0.3 ? { ...F[["espanto", "alegre", "nervoso"][k % 3]], ...seco, ...both(M.altoV, "aberta") } : { ...F[["tedio", "sorriso", "neutro"][k % 3]], ...seco });
  return <><PontoVelho t={t} /><Vivo d={SENHORA} at={(u) => naCadeira(SENHORA, [-0.42, 0.467, -0.02], 0.12, 0, faz(u, [[0, [F.sorriso, { ...seco, m0: [-0.2, -0.62, 0.42], m1: [-0.2, -0.62, 0.42], h0: "punho", h1: "punho", np: 0.02 }]]], { ny: 0.45 * sm(pergunta[0] - 0.4, pergunta[0], u), gx: 0.5 * sm(pergunta[0] - 0.4, pergunta[0], u), ...(u > pergunta[0] && u < pergunta[1] ? { ...F.prosa, ny: 0.45, gx: 0.6 } : {}), ...boca(u, pergunta[0], pergunta[1]) }) as any)} t={tt} t0={0} cam={cL} q={q + 200} seed={11} /><BolsaColo p={[-0.42, 0.56, 0.2]} />
    <Vivo d={comum(5)} at={(u) => naCadeira(comum(5), [0.32, 0.467, -0.02], -0.1, 0, { ...em(0, u), rol: 0.12 * sustoEm(u) })} t={tt} t0={0} cam={cL} q={q} seed={12} /><Vivo d={comum(9)} at={(u) => ({ p: P0(em(1, u), { rol: 0.2 * sustoEm(u) }), w: { pos: [0.92, 0, 0.36] as V3, ry: -0.3 } })} t={tt} t0={0} cam={cL} q={q} seed={13} /><Vivo d={PADEIRO} at={(u) => ({ p: P0(em(2, u), { rol: 0.16 * sustoEm(u) }), w: { pos: [1.5, 0, 0.1] as V3, ry: -0.2 } })} t={tt} t0={0} cam={cL} q={q} seed={14} /></>; }}</Em>;
/** o ônibus da cidade: frente para +x com `ry` 0 */
export const Busao: React.FC<{ p: V3; ry?: number; t: number; rodou?: number; incl?: number; susto?: number }> = ({ p, ry = 0, t, rodou = 0, incl = 0, susto = 0 }) => <Onibus10 p={p} ry={ry} incl={incl} t={t} rodou={rodou} farol={1} freia={susto} treme={0.4} linha={7} />;
/** floreira de calçada: é ela que tapa o que ninguém pode ver */
export const Floreira: React.FC<{ p: V3; ry?: number; s?: number; n?: number }> = ({ p, ry = 0, s = 1, n = 0 }) => <group position={p} rotation={[0, ry, 0]} scale={s}><Cx s={[2.0, 0.42, 0.6]} p={[0, 0.21, 0]} c={["#b5654a", "#7a6a9a", "#4f8f8a"][n % 3]} rd={0.05} mk="body" /><Peca nome={`tp13-moita${n % 3}`} f={(o) => { arbusto(o, -0.55, 0, 0.62, "#46a84e", ["#ff7ab8", "#ffd23f", "#ffffff"][n % 3]); arbusto(o, 0.1, 0.03, 0.72, "#4fae52", ["#ffd23f", "#ffffff", "#ff7ab8"][n % 3]); arbusto(o, 0.68, -0.02, 0.58, "#46a84e"); }} p={[0, 0.3, 0]} /></group>;
export const Carro13: React.FC<{ p: V3; ry?: number; i?: number; r?: V3 }> = ({ p, ry = 0, i = 0, r }) => <Peca nome={`tp13-carro${i}`} f={(o) => carro(o, i)} p={p} r={r ?? [0, ry, 0]} />;

// ---------------- multidão
/** a câmera do começo do plano: é por ela que se decide quem da multidão é boneco inteiro (`perto`). Pela câmera de agora, alguém trocava de desenho no meio do plano */
export const BASE: { v: V3 | null } = { v: null }, fixa = (f: (c: Ctx) => any) => (c: Ctx) => { BASE.v = null; const p = f({ ...c, tt: 0 }).cam?.p ?? null; BASE.v = p; const r = f(c); BASE.v = null; return r; };
/** quem assiste calado: hora séria não tem gente rindo atrás */
export const CALADOS = [F.neutro, F.espanto, F.neutro, F.tedio, F.desconfia, F.neutro];
/** bonecos repetidos em volta (baratos). `onde(i)` = pé e giro; `pula` = altura do pulinho */
/** quem ficou a menos de uma cabeça do vizinho dá um passo para o lado (até 0,35 m): cabeça não entra em cabeça */
const afasta = (n: number, onde: (i: number) => [V3, number] | null, D = 0.52): ([V3, number] | null)[] => { const A = Array.from({ length: n }, (_, i) => onde(i)), P = A.map((q) => (q ? [...q[0]] as V3 : null)); for (let v = 0; v < 6; v++) for (let i = 0; i < n; i++) { const a = P[i]; if (!a) continue; for (let j = i + 1; j < n; j++) { const b = P[j]; if (!b || Math.abs(a[1] - b[1]) > 0.5) continue; const dx = b[0] - a[0], dz = b[2] - a[2]; if (Math.abs(dx) > D || Math.abs(dz) > D) continue; const d = Math.hypot(dx, dz); if (d >= D) continue; const w = d < 1e-3 ? rnd(i * 7 + j) * 6.28 : Math.atan2(dz, dx), e = (D - d) / 2, x = Math.cos(w) * e, z = Math.sin(w) * e; a[0] -= x; a[2] -= z; b[0] += x; b[2] += z; } }
  return A.map((q, i) => { if (!q) return null; const p = P[i]!, dx = p[0] - q[0][0], dz = p[2] - q[0][2], k = Math.min(1, 0.35 / (Math.hypot(dx, dz) || 1)); return [[q[0][0] + dx * k, q[0][1], q[0][2] + dz * k], q[1]]; }); };
export const Turba: React.FC<{ n: number; t: number; cam: V3; onde: (i: number) => [V3, number] | null; pula?: number; semente?: number; perto?: number; caras?: any[] }> = ({ n, t, cam, onde: onde0, pula = 0, semente = 3, perto = 0, caras }) => { const L = afasta(n, onde0), onde = (i: number) => L[i]; return <Multidao caras={caras} n={n} t={t} cam={cam} v={0.01} ate={260} perto={perto} semente={semente} anda={(i, tt) => { const q = onde(i); return q ? { p: [q[0][0], q[0][1] + pula * Math.abs(Math.sin(tt * 8 + i * 1.7)), q[0][2]], ry: q[1], fase: 0, anda: 0 } : null; }} />; };
/** as duas calçadas da avenida cheias, todo mundo virado para `x` */
export const calcadas = (n: number, de: number, ate: number, x: number, z = 0) => (i: number): [V3, number] => { const lado = i % 2 ? 1 : -1, px = mix(de, ate, (i + 0.5 * rnd(i)) / n), pz = lado * (5.7 + 1.6 * rnd(i * 3.1)); return [[px, 0.14, pz], Math.atan2(x - px, z - pz)]; };

// ---------------- o morro
/** altura do lombo do `CaoMorro` de tamanho `s`, no espaço dele (zero no meio, no chão) */
export const lombo = (x: number, z: number, s: number) => s * (0.14 + 0.78 * Math.sqrt(Math.max(0, 1 - (x / (1.36 * s)) ** 2 - (z / (1.07 * s)) ** 2)));
export const noLombo = (x: number, z: number, s: number): V3 => [x, lombo(x, z, s), z];
/** a árvore dentro do vaso. `u` 0..1 brota do chão */
export const ArvoreVaso: React.FC<{ p: V3; r?: V3; s?: number; n?: number; vasoS?: number; semVaso?: boolean }> = ({ p, r = [0, 0, 0], s = 1, n = 1, vasoS = 1.7, semVaso }) => <group position={p} rotation={r} scale={s}>{semVaso ? null : <Peca nome="tp13-vaso" f={(o) => vaso(o, 0, 0, 0, vasoS, "#5fbf5a")} />}<Peca nome={`tp13-arv${n}`} f={(o) => arvore(o, 0, 0, 1, n)} p={[0, semVaso ? 0 : 0.5, 0]} /></group>;
/** moitas que o quintal ganhou na frente dele: tapam a pata deitada */
export const Moitas: React.FC<{ s: number; x?: number }> = ({ s, x = -0.66 }) => <Peca nome="tp13-moitas-q" f={(o) => { arbusto(o, -0.9, 0, 1.0, "#46a84e", "#ffffff"); arbusto(o, 0.1, 0.12, 1.15, "#4fae52", "#ff9ab8"); arbusto(o, 1.15, -0.05, 0.95, "#46a84e"); }} p={[x * s, 0, 1.2 * s]} s={s / 5} />;
/** o plano de quintal: hora, sombra e foco de sempre */
export const quintal = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ arte: 2, cam, faixa: 12, boke: 0.9, sombra: { p: [0, 1, 6], r: 10 }, ar: 0.6, nos, ...o });
export const rua7 = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ arte: 2, cam, faixa: 10, boke: 0.9, ar: 0.7, nos, ...o });

/** a língua do tamanho de um tapete: `pts` = por onde ela passa, da boca à ponta; `w` = meia largura; `alto` = para que lado fica a parte de cima */
export const Linguona: React.FC<{ pts: V3[]; w: number; alto?: V3; n?: number }> = ({ pts, w, alto = [0, 1, 0.2], n = 48 }) => { const a = useTubo(n, 22), b = useTubo(n, 8), up = new THREE.Vector3(...alto).normalize(), cv = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, "centripetal"), P = Array.from({ length: n }, (_, i) => cv.getPointAt(i / (n - 1))), larg = (u: number) => w * (0.86 + 0.22 * Math.sin(u * PI * 0.9)) * Math.sqrt(Math.max(0.02, 1 - Math.max(0, (u - 0.82) / 0.185) ** 2)); a.set(P, (u) => [larg(u), w * 0.17], up.clone());
  const N = up.clone(); b.set(P.map((q, i) => { const T = P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(); N.sub(T.clone().multiplyScalar(N.dot(T))).normalize(); return q.clone().addScaledVector(N, w * 0.15); }), (u) => [w * 0.07 * (u > 0.86 ? Math.max(0.05, 1 - (u - 0.86) / 0.1) : 1), w * 0.045], up.clone()); return <Traco.Provider value={0.014}><TM geo={a.g} c="#ff7f93" /><TM geo={b.g} c="#d9506e" noOl /></Traco.Provider>; };

// ---------------- o casamento
/** quanto o tablado sobe acima do zero do cachorro: deitado (morro) e em pé (galope), por unidade de tamanho */
export const YM = 0.95, YQ = 1.09, TW = 5.0, TD = 6.4;
const ripaT = () => desenho("tp13-tablado", TW, TD, 150, (g) => { for (let i = 0; i < 20; i++) { g.fillStyle = ["#e8b06a", "#dda259", "#f0bd7a", "#d79a52"][Math.floor(rnd(i * 3) * 4)]; g.fillRect(-TW / 2 + i * 0.25, -TD / 2, 0.25, TD); g.fillStyle = "rgba(92,46,18,0.55)"; g.fillRect(-TW / 2 + i * 0.25, -TD / 2, 0.016, TD); for (let k = 0; k < 5; k++) { g.fillStyle = "rgba(110,60,24,0.5)"; g.fillRect(-TW / 2 + i * 0.25 + 0.1, -TD / 2 + 1.6 * k + 0.5 * rnd(i + k), 0.03, 0.03); } } g.fillStyle = "#d8344a"; g.fillRect(-0.55, -TD / 2, 1.1, TD); g.fillStyle = "#ffd23f"; g.fillRect(-0.55, -TD / 2, 0.05, TD); g.fillRect(0.5, -TD / 2, 0.05, TD); });
export const Tablado: React.FC = () => { const tx = ripaT(), m = React.useMemo(() => new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7 }), [tx]); return <><Cx s={[TW, 0.2, TD]} p={[0, -0.11, 0]} c="#b5763a" rd={0.05} mk="body" /><mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.002, 0]} material={m} receiveShadow><planeGeometry args={[TW, TD]} /></mesh></>; };
/** mesa redonda de festa com toalha até o chão */
export const MesaFesta: React.FC<{ p: V3; r?: V3; s?: number; c?: string; children?: React.ReactNode }> = ({ p, r, s = 1, c = "#fff6ea", children }) => <group position={p} rotation={r} scale={s}><Traco.Provider value={0.01}><TM geo={GEO.cyl} c={c} p={[0, 0.3, 0]} s={[0.94, 0.6, 0.94]} /><TM geo={GEO.cyl} c="#ff9ab8" p={[0, 0.605, 0]} s={[0.98, 0.03, 0.98]} />{Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * PI * 2; return <TM key={i} geo={GEO.sphL} c={c} p={[Math.cos(a) * 0.47, 0.04, Math.sin(a) * 0.47]} s={[0.2, 0.16, 0.2]} noOl />; })}</Traco.Provider>{children}</group>;
export const Cadeira13: React.FC<{ p: V3; ry?: number; r?: V3 }> = ({ p, ry = 0, r }) => <group position={p} rotation={r ?? [0, ry, 0]}><Traco.Provider value={0.008}><Cx s={[0.36, 0.05, 0.36]} p={[0, 0.34, 0]} c="#fff6ea" rd={0.02} mk="body" /><Cx s={[0.34, 0.34, 0.04]} p={[0, 0.58, -0.16]} c="#fff6ea" rd={0.05} mk="body" />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <Seg key={i} a={[x * 0.15, 0.33, z * 0.15]} b={[x * 0.17, 0, z * 0.17]} r={0.018} c="#ffd23f" />)}</Traco.Provider></group>;
export const ArcoFlor: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Traco.Provider value={0.012}>{Array.from({ length: 27 }, (_, i) => { const a = PI * (i / 26), R = 1.12; return <TM key={i} geo={GEO.sphL} c={["#4fae52", "#ff7ab8", "#ffffff", "#5fbf5a", "#ffd23f"][i % 5]} p={[Math.cos(a) * R, 0.95 + Math.sin(a) * 1.15, 0.06 * Math.sin(i * 5)]} s={0.26 + 0.07 * rnd(i)} />; })}{[-1, 1].map((k) => Array.from({ length: 5 }, (_, i) => <TM key={`${k}${i}`} geo={GEO.sphL} c={["#4fae52", "#ff9ab8", "#5fbf5a", "#ffffff", "#4fae52"][i]} p={[k * 1.12, 0.08 + 0.19 * i, 0.05 * Math.sin(i * 3)]} s={0.25} />))}</Traco.Provider></group>;
/** laço vermelho no pescoço dele, por cima do moletom */
export const gravata = (c = "#d8344a") => (j: any) => { const v = j.neck.clone().add(new THREE.Vector3(0, -0.13, 0.36).applyQuaternion(j.qc)); return <group position={[v.x, v.y, v.z]}>{[-1, 1].map((k) => <TM key={k} geo={GEO.cone} c={c} p={[k * 0.12, 0, 0]} r={[0, 0, k * PI / 2]} s={[0.2, 0.2, 0.09]} />)}<TM geo={GEO.sphL} c={c} p={[0, 0, 0.02]} s={0.09} /></group>; };
/** a banda não perde uma nota: tambor, corneta e tambor. `d` = por onde o compasso anda */
export const Banda: React.FC<{ p: V3; ry?: number; cam: V3; t: number; tt: number; q?: number }> = ({ p, ry = 0, cam, t, tt, q = 640 }) => <Em p={p} r={[0, ry, 0]} cam={cam}>{(cL) => <>{[-0.72, 0, 0.72].map((x, i) => { const d = { ...comum(i * 4 + 2), id: `banda${i}`, k: 0.52, top: "#d8344a", topD: "#8f2030", paint: "liso", legs: "#fff6ea" } as Def, b = Math.sin(t * 13 + i * 2.1), corneta = i === 1; return <React.Fragment key={i}>
  <Vivo d={d} at={() => ({ p: P0(corneta ? { ...F.determinado, ...seco, mo: 0.12, mr: 1, blush: 0.6, np: -0.12 + 0.04 * b } : { ...F.alegre, ...seco, nr: 0.08 * b }, { bob: 0.04 * Math.abs(b) }), w: corneta ? { pos: [x, 0, 0] as V3, w0: [[x - 0.09, 0.86, 0.42], 1], w1: [[x + 0.09, 0.84, 0.36], 1] } : { pos: [x, 0, 0] as V3, w0: [[x - 0.11, 0.56 + 0.12 * Math.max(0, b), 0.36], 1], w1: [[x + 0.11, 0.56 + 0.12 * Math.max(0, -b), 0.36], 1] } })} t={tt} t0={0} cam={cL} q={q} seed={i + 21} />
  {corneta ? <CornetaNova p={[x, 0.69, 0.5]} r={[0, PI / 2, 0]} s={1.15} aperta={[b > 0 ? 1 : 0, b < 0 ? 1 : 0, 0]} /> : <TamborNovo p={[x, 0.28, 0.42]} s={1.7} bate={Math.max(0, Math.abs(b) - 0.6)} />}</React.Fragment>; })}</>}</Em>;
export type FestaP = { cam: V3; t: number; tt: number; /** quanto tudo escorrega para um lado (m) */ escorre?: number; /** vento e galope 0..1 */ corre?: number; menino?: At | null; casal?: At[] | null; pref?: At | null; bolo?: V3 | null; boloR?: V3; senhora?: At | null; plateia?: (i: number, u: number) => PoseP; semCadeira?: boolean; q?: number; semBanda?: boolean; mais?: (cam: V3) => React.ReactNode };
export const NOIVO: Def = { ...VIZINHO, id: "noivo13", hairC: "#4a2f22", hairD: "#2c1a12", top: "#2b2b55", topD: "#17173a", legs: "#2b2b55", paint: "liso", face: { ...VIZINHO.face, stache: undefined, wr: false, brow: "#3a241a" } } as Def;
/** lugares da festa, no espaço do tablado (+z = para a cabeça do cachorro e para a câmera; todos olham para o arco, em −z) */
export const FESTA = { arco: [0, 0, -2.55] as V3, noiva: [0.42, 0, -1.55] as V3, noivo: [-0.42, 0, -1.55] as V3, pref: [0, 0, -2.2] as V3, bolo: [1.75, 0, -1.5] as V3, menino: [-1.95, 0, 1.75] as V3, senhora: [1.15, 0.36, 1.35] as V3 };
const FILAS: V3[] = [[-1.15, 0, -0.3], [1.15, 0, -0.3], [-1.75, 0, -0.25], [1.8, 0, -0.25], [-1.1, 0, 0.55], [1.1, 0, 0.55], [1.8, 0, 0.55], [-1.75, 0, 0.6], [-1.05, 0, 1.4], [1.85, 0, 1.4], [1.15, 0, 2.2], [1.85, 0, 2.2]];
export const casalAt = (cara: PoseP = F.sorriso): At[] => [(u) => ({ p: P0(cara, seco, { ny: -0.5, gx: -0.4, m0: [-0.2, -0.35, 0.62], m1: [-0.2, -0.35, 0.62], h0: "punho", h1: "punho", nr: 0.04 * Math.sin(u * 2) }), w: { pos: FESTA.noiva, ry: PI - 0.5 } }), (u) => ({ p: P0(F.sorriso, seco, { ny: 0.5, gx: 0.4, nr: 0.04 * Math.sin(u * 2.3) }), w: { pos: FESTA.noivo, ry: PI + 0.5 } })];
/** a festa inteira, com o zero no meio do tablado */
export const Festa: React.FC<FestaP> = ({ cam, t, tt, escorre = 0, corre = 0, menino, casal, pref, bolo, boloR, senhora, plateia, semCadeira, q = 700, semBanda, mais }) => { const e = (k: number) => escorre * (0.75 + 0.5 * rnd(k)), cs = casal === undefined ? casalAt() : casal, D = { ...PREFEITO };
  return <><Tablado /><ArcoFlor p={FESTA.arco} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <Seg key={i} a={[x * 2.4, 0, z * 3.1]} b={[x * 2.4, 2.35, z * 3.1]} r={0.045} c="#fff6ea" />)}
    <Bandeirolas a={[-2.4, 2.3, -3.1]} b={[-2.4, 2.3, 3.1]} n={12} t={t * (1 + corre)} s={0.24} /><Bandeirolas a={[2.4, 2.3, -3.1]} b={[2.4, 2.3, 3.1]} n={12} t={t * (1 + corre) + 2} s={0.24} /><Bandeirolas a={[-2.4, 2.3, -3.1]} b={[2.4, 2.3, -3.1]} n={10} t={t * (1 + corre) + 4} s={0.24} />
    {pref === null ? null : <Veste d={D} at={pref ?? (() => ({ p: P0(F.sorriso, seco, { m0: [-0.1, -0.3, 0.7], m1: [-0.1, -0.3, 0.7] }), w: { pos: FESTA.pref } }))} t={tt} t0={0} cam={cam} q={q + 200} seed={7} />}
    {cs ? <><Vivo d={NOIVA} at={cs[0]} t={tt} t0={0} cam={cam} q={q + 300} seed={3} cabeca={<Veu bal={-0.5 * corre + 0.06 * Math.sin(t * 9) * corre} />} /><Veste d={NOIVO} at={cs[1]} t={tt} t0={0} cam={cam} q={q + 300} seed={4} corpo={gravata("#ffd23f") as any} /></> : null}
    {bolo === null ? null : <MesaFesta p={[(bolo ?? FESTA.bolo)[0] + escorre, (bolo ?? FESTA.bolo)[1], (bolo ?? FESTA.bolo)[2]]} s={0.86}><BoloCasamento p={[0, 0.62, 0]} r={boloR ?? [0, 0, 0.05 * Math.sin(t * 9) * corre]} s={2.1} /></MesaFesta>}
    {FILAS.map((p, i) => { const d = comum(i * 3 + 1), x = p[0] + e(i); if (senhora !== null && i === 5) return null; return <React.Fragment key={i}>{semCadeira ? null : <Cadeira13 p={[x, 0, p[2]]} ry={PI} />}<Vivo d={d} at={(u) => naCadeira(d, [x, 0.36, p[2]], PI, 0, { ...(plateia?.(i, u) ?? { ...F.sorriso, ...seco }), nr: 0.05 * Math.sin(u * 1.7 + i) }, 0.5)} t={tt} t0={0} cam={cam} q={q * 0.7} lod={1} seed={i + 50} /></React.Fragment>; })}
    {senhora === null ? null : <><Cadeira13 p={[1.1 + 0.6 * escorre, 0, 0.55]} ry={PI} /><Vivo d={SENHORA} at={senhora ?? (() => naCadeira(SENHORA, [1.1 + 0.6 * escorre, 0.36, 0.55], PI, 0, { ...F.sorriso, ...seco, m0: [-0.2, -0.62, 0.42], m1: [-0.2, -0.62, 0.42] }))} t={tt} t0={0} cam={cam} q={q} seed={11} /></>}
    {semBanda ? null : <Banda p={[-1.75, 0, -2.35]} ry={0.55} cam={cam} t={t} tt={tt} q={q * 0.8} />}
    {menino === null ? null : <Veste d={HEROI} at={menino ?? (() => ({ p: P0(F.nervoso, seco, both(M.segura, "punho")), w: { pos: FESTA.menino, ry: 0.4 } }))} t={tt} t0={0} cam={cam} q={q + 500} seed={1} corpo={gravata() as any} />}{mais?.(cam)}</>; };
/** o morro com a festa em cima. `ergue` 0..1 levanta */
export const MorroFesta: React.FC<Omit<FestaP, "cam"> & { s: number; cam: V3; acorda?: number; rabo?: number; f?: any; ergue?: number; rz?: number; gente?: number; semFesta?: boolean; /** quem está a menos de 9 m deste ponto é boneco inteiro, o plano todo (a câmera anda, a escolha não) */ inteiros?: V3 }> = ({ inteiros, s, cam, acorda = 0, rabo = 0, f, ergue = 0, rz = 0, gente = 90, semFesta, ...o }) => { const y = ergue * 0.34 * s; return <><group position={[0, y, 0]} rotation={[0, 0, rz]}><CaoMorro s={s} t={o.t} acorda={acorda} rabo={rabo} f={f} /></group>
  {semFesta ? null : <Em p={[-0.05 * s, y + YM * s, -0.06 * s]} r={[0, 0, rz]} cam={cam}>{(cL) => <Festa cam={cL} {...o} />}</Em>}
  <Em p={[0, y, 0]} r={[0, 0, rz]} cam={cam}>{(cL) => <Turba n={gente} t={o.t} cam={inteiros ?? cL} perto={inteiros ? 10 : 0} pula={0} onde={(i) => { const a = rnd(i * 7.7) * PI * 2, r = mix(0.56, 0.95, Math.sqrt(rnd(i * 3.3))), x = Math.cos(a) * r * 1.22 * s, z = Math.sin(a) * r * 0.94 * s; if (Math.abs(x + 0.05 * s) < 2.9 && Math.abs(z + 0.06 * s) < 3.6) return null; if (z > 0.62 * s && x > 0.1 * s) return null; return [noLombo(x, z, s), Math.atan2(-x, -z)]; }} />}</Em></>; };

