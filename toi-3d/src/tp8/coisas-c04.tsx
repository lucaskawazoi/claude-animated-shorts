// CENA 4 · objetos: o tênis que abre na ponta (com o dedão dentro), a faixa na mão da Lia, a noite puxada feito cortina, os olhos no escuro, o caderno do Gil com um peixe na capa, a tela preta do Teo, a janela e a cidade.
import { FaixaArte, FuroArte } from "./miudos-arte3";
import { Estojo2 } from "./miudos-arte2";
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Def, solve } from "../v4/atuar";
import { Celular } from "../v4/coisas-l4b";
import { mundo } from "../v4/util-l2";
import { CadernoE } from "../elenco/objetos-adultos";
import { olha } from "../elenco/objetos";
import { Braco, LAS, Olho } from "./medos";
import { arte2 } from "../pecas/arte";
import { mat } from "../pecas/materia";
import { BarraSolta, BracoSolto } from "./medos-arte5";
import { Pano6, forroM, forroT } from "./coisas-c06";
import { HEROI, S } from "./util8";

// ---------------- o furo: a biqueira descola feito boca de jacaré e o dedão põe a cara. No espaço do pé (escala × d.lR/0,095)
/** `abre` 0..1 = quanto a ponta descolou; `t` = relógio do dedão */
export const FuroT = React.createContext<{ abre: number; t: number }>({ abre: 1, t: 0 });
const Furo: React.FC = () => { const { abre: a, t } = React.useContext(FuroT), w = 0.5 * Math.sin(t * 9), sobe = 0.028 * a; return arte2() ? <FuroArte a={a} t={t} pele={HEROI.skin} /> : a < 0.02 ? null : <group position={[0, -0.036, 0.186]}>
  <TM geo={GEO.sphM} c="#3a1030" p={[0, -0.006, 0.03]} s={[0.176, 0.03 + 0.062 * a, 0.142]} ol={0.6} />
  {/* a biqueira levantada: lábio de cima */}<group position={[0, 0.02, -0.03]} rotation={[-0.62 * a, 0, 0]}><TM geo={GEO.hemi} c="#fff3dc" mat={toonM("#fff3dc", "body", undefined, { side: THREE.DoubleSide })} p={[0, 0.002, 0.036]} s={[0.206, 0.1, 0.182]} ol={0.7} /></group>
  {/* a sola pendurada: lábio de baixo */}<group position={[0, -0.034, -0.02]} rotation={[0.34 * a, 0, 0]}><TM geo={GEO.sph} c="#ff9f43" p={[0, -0.006, 0.05]} s={[0.2, 0.026, 0.19]} ol={0.7} /></group>
  {/* fiapos de cola */}{[-0.07, -0.03, 0.04, 0.075].map((x, i) => <Seg key={i} a={[x, 0.02 + sobe * 0.6, 0.05]} b={[x * 1.05, -0.03, 0.07]} r={0.0024} c="#fff6df" ol={0.3} />)}
  {/* o dedão, com meia furada e tudo */}<group position={[0.012, -0.004 + 0.008 * w * a, 0.05 + 0.055 * a]} rotation={[-0.28 * a * (0.5 + w), 0.12 * Math.sin(t * 6.3), 0]}><TM geo={GEO.sph} c="#fffaf4" p={[0, 0, -0.03]} s={[0.1, 0.07, 0.07]} ol={0.5} /><TM geo={GEO.sph} c={HEROI.skin} mk="skin" p={[0, 0, 0.012]} s={[0.078, 0.064, 0.1]} ol={0.6} /><TM geo={GEO.sph} c="#ffe9dc" mk="skin" p={[0, 0.021, 0.034]} r={[0.35, 0, 0]} s={[0.046, 0.022, 0.044]} ol={0.35} /></group></group>; };
/** você, com o tênis direito aberto */
export const EU_FURO: Def = (() => { const Pe0 = HEROI.pessoa!.Pe!; return { ...HEROI, id: "heroi-furo", pessoa: { ...HEROI.pessoa!, Pe: (q: any) => <><Pe0 {...q} />{q.i === 0 ? <group scale={q.d.lR / 0.095}><Furo /></group> : null}</> } } as Def; })();
/** a ponta do tênis `i` no mundo */
export const pontaPe = (d: Def, s: S, i: 0 | 1 = 0, o: V3 = [0, -0.03, 0.27]): V3 => { const j = solve(d, s.p, s.w), k = (s.w.k ?? d.k) * (d.lR / 0.095), a = j.ank[i].clone().applyMatrix4(j.root), v = new THREE.Vector3(...o).multiplyScalar(k).applyEuler(new THREE.Euler(i ? s.p.p1 : s.p.p0, 0, 0)).applyAxisAngle(new THREE.Vector3(0, 1, 0), s.w.ry ?? 0).add(a); return [v.x, v.y, v.z]; };
/** o curativo esticado entre duas mãos, antes de colar */
export const FaixaNaMao: React.FC<{ a: V3; b: V3 }> = ({ a, b }) => { if (arte2()) return <FaixaArte a={a} b={b} />; const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.006, (a[2] + b[2]) / 2]; return <><Seg a={a} b={b} r={0.017} c="#ffd79a" ol={0.5} /><TM geo={GEO.capo} c="#ffe9c4" p={m} r={[0, 0, PI / 2]} s={[0.044, 0.026, 0.03]} ol={0.5} /></>; };

// ---------------- a noite puxada pela janela
/** pano de céu escuro de z = −4,5 até `z`, a barra levantada na mão. Cobre a parede das janelas e vai entrando na sala (`entra` 0..1) */
export const NoiteCortina: React.FC<{ z: number; t: number; mao: V3; entra?: number }> = ({ z, t, mao, entra = 0 }) => { const z0 = -4.9, f = (u: number, v: number): V3 => { const zz = mix(z0, z, u), dobra = Math.sin(u * 34 + 1.2 * Math.sin(v * 3)) * mix(0.1, 0.2, u) + 0.12 * Math.sin(u * 9 + t * 5 + v * 2) * u, puxa = Math.exp(-(((v - 0.36) / 0.22) ** 2)) * u ** 5, y = mix(3.5, 0.02, v); return [mix(-4.62, mix(-4.5, 1.8, entra), u ** 2) + dobra + 0.35 * puxa, y + 0.12 * puxa, zz + 0.55 * puxa + 0.16 * Math.sin(v * 7 + t * 6) * u]; }; void mao;
  if (arte2()) return <><Pano6 mat={mat("algodao", "#ffffff", { map: forroT(), lado: THREE.DoubleSide, gasto: 0, mancha: 0, em: "#2a1c86", ei: 0.3 })} f={f} N={90} M={24} ol={0} /><BarraSolta f={(v) => f(1, v)} /></>;
  return <><Pano6 mat={forroM()} f={f} N={90} M={24} ol={1.1} />{Array.from({ length: 22 }, (_, i) => { const a = f(1, i / 21); return <TM key={i} geo={GEO.sphM} c="#fff0d2" p={a} s={0.17 * (0.9 + 0.2 * rnd(i))} ol={0.7} />; })}</>; };
/** só o braço dele: a manga já tem um palmo de tricô */
export const BracoE: React.FC<{ a: V3; c: V3; h?: string; s?: number; lado?: 1 | -1; manga?: number; costas?: V3; abre?: number }> = ({ a, c, h = "punho", s = 1, lado = 1, manga = 1, costas = [0, 1, 0.3], abre = 0.1 }) => { if (arte2()) return <BracoSolto a={a} c={c} h={h} s={s} lado={lado} manga={manga} costas={costas} abre={abre} desce={-0.05} ate={0.62} passo={0.09} />; const A: V3 = [a[0] / s, a[1] / s, a[2] / s], C: V3 = [c[0] / s, c[1] / s, c[2] / s], q = { lado, abre, desce: -0.05 }; return <group scale={s}><Traco.Provider value={0.022}><Braco a={A} c={C} {...q} cor="#5a49bd" pele="#5a49bd" h={h} k={2.4} r={[0.115, 0.1]} costas={costas} /><Braco a={A} c={C} {...q} cor="#b92f58" r={[0.22, 0.2]} ate={0.62} semMao />{Array.from({ length: manga }, (_, i) => <Braco key={i} a={A} c={C} {...q} cor={LAS[i % LAS.length]} r={[0.21, 0.195]} ate={0.62 + 0.09 * (i + 1)} semMao />)}</Traco.Provider></group>; };

/** um par de olhos no preto */
export const Par: React.FC<{ p: V3; r: number; ab: number; g?: [number, number]; grande?: boolean; br?: number }> = ({ p, r, ab, g = [0, 0], grande, br = 0.3 }) => <group position={p} scale={ab > 0.02 ? 1 : 0.0001}>{[-1, 1].map((k) => <Olho key={k} p={[k * r * (grande ? 1.35 : 1.22), 0, 0]} r={r} g={g} ab={ab} br={br} lado={-k} pele="#120b3e" branco={grande ? "#fff6a8" : "#ffffff"} brilho />)}</group>;

// ---------------- o caderno do Gil: um peixe na capa (é ele que mostra que ficou de ponta-cabeça)
const peixeT = () => desenho("tp8-c04-peixe", 0.3, 0.22, 900, (g: G) => { g.fillStyle = "#ffe08a"; g.strokeStyle = INK; g.lineWidth = 0.007; g.lineJoin = "round"; g.beginPath(); g.ellipse(-0.015, 0, 0.085, 0.052, 0, 0, PI * 2); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0.062, 0); g.lineTo(0.12, -0.045); g.lineTo(0.12, 0.045); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ff8a5c"; g.beginPath(); g.moveTo(-0.04, -0.05); g.lineTo(0.0, -0.09); g.lineTo(0.03, -0.043); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-0.06, -0.012, 0.01, 0, 7); g.fill(); g.lineWidth = 0.005; g.beginPath(); g.arc(-0.085, 0.004, 0.016, 0.2, 1.4); g.stroke(); });
/** na mão 0 do Gil; `vira` = giro no plano da capa (π = de ponta-cabeça) */
export const CadernoGil: React.FC<{ d: Def; s: S; abre?: number; vira?: number }> = ({ d, s, abre = 1, vira = 0 }) => { const j = solve(d, s.p, s.w), m = mundo(j, 0, 0.06), h = j.head.clone().applyMatrix4(j.root), k = s.w.k ?? d.k, C: V3 = [m[0] + 0.085, m[1] + 0.05, m[2] + 0.02], q = olha([h.x, h.y, h.z], [C[0], C[1] + 0.12, C[2] + 0.1]).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), vira)); return <group position={C} quaternion={q} scale={k * 1.0}><CadernoE p={[0, 0, 0]} q={new THREE.Quaternion()} abre={abre} /><mesh position={[0.015, -0.07, 0.0145]} material={toonM("#ffffff", "skin", peixeT(), { op: 1 })}><planeGeometry args={[0.3, 0.22]} /></mesh></group>; };

// ---------------- o vídeo do Teo: preto, com dois pontinhos amarelos
const pretaT = () => desenho("tp8-c04-preta", 0.07, 0.14, 2600, (g: G) => { g.fillStyle = "#0c0830"; g.fillRect(-0.035, -0.07, 0.07, 0.14); g.fillStyle = "#fff2a0"; for (const x of [-0.011, 0.011]) { g.beginPath(); g.ellipse(x, -0.026, 0.0062, 0.0062, 0, 0, 7); g.fill(); } g.fillStyle = "#0c0830"; for (const x of [-0.0095, 0.0125]) { g.beginPath(); g.arc(x, -0.0245, 0.003, 0, 7); g.fill(); } g.fillStyle = "#ff4f5e"; g.beginPath(); g.arc(-0.026, 0.06, 0.0034, 0, 7); g.fill(); });
/** o celular na mão 1 do Teo, com a tela virada para `para` */
export const FonePreto: React.FC<{ d: Def; s: S; para: V3; tela?: THREE.Texture }> = ({ d, s, para, tela }) => { const m0 = mundo(solve(d, s.p, s.w), 1, 0.08), l = Math.hypot(para[0] - m0[0], para[1] - m0[1], para[2] - m0[2]) || 1, m = m0.map((x, i) => x + (0.075 * (para[i] - x)) / l + (i === 1 ? 0.045 : 0)) as V3, q = olha(m, para); return <><Celular p={m} q={q} s={1.5} tela={tela ?? pretaT()} /><group position={m} quaternion={q} scale={1.5}><TM geo={GEO.sph} c="#4fb4ff" p={[0, 0, -0.008]} s={[0.092, 0.168, 0.012]} ol={0.6} /></group></>; };

/** caixinha de lápis aberta na mesa */
export const Estojo: typeof EstojoV = (p) => (arte2() ? <Estojo2 {...p} /> : <EstojoV {...p} />);
const EstojoV: React.FC<{ p: V3; ry?: number; tampa: number }> = ({ p, ry = 0, tampa }) => <group position={p} rotation={[0, ry, 0]}><TM geo={GEO.capo} c="#ff6f5e" r={[0, 0, PI / 2]} s={[0.075, 0.12, 0.085]} p={[0, 0.03, 0]} ol={0.8} /><TM geo={GEO.capo} c="#3a1030" r={[0, 0, PI / 2]} s={[0.05, 0.1, 0.06]} p={[0, 0.047, 0.004]} noOl />{[["#ffc93c", 0.0], ["#5cc48a", 0.018], ["#6fa8ff", -0.018]].map(([c, z], i) => <TM key={i} geo={GEO.cyl} c={c as string} p={[-0.01 + 0.01 * i, 0.062, z as number]} r={[0, 0, PI / 2 - 0.05]} s={[0.016, 0.15, 0.016]} ol={0.5} />)}<group position={[0, 0.05, -0.036]} rotation={[-1.9 * (1 - tampa), 0, 0]}><TM geo={GEO.capo} c="#ff8a75" r={[0, 0, PI / 2]} s={[0.05, 0.12, 0.088]} p={[0, 0.012, 0.036]} ol={0.7} /></group></group>;

/** a janela da sala em primeiro plano: batente e parapeito borrados, em unidades de `NaLente` (x ±1,78, y ±1) */
export const Batente: React.FC = () => <>{([[-1.72, 0, 0.3, 2.6], [1.74, 0, 0.26, 2.6], [0, -1.02, 4, 0.34]] as const).map(([x, y, w, h], i) => <TM key={i} geo={caixaG} c="#fff3dc" mk="soft" p={[x, y, 0]} s={[w, h, 0.12]} ol={0.7} />)}</>;
const caixaG = new THREE.BoxGeometry(1, 1, 1);
void cl; void sm;
