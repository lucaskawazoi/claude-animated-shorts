// O QUASE: quase labrador, quase grande, quase obediente. Mora na casa do TOPETE em todos os filmes; este arquivo é o desenho único dele.
// O que só quem revê acha: a ponta da orelha esquerda dele é chamuscada, a medalha tem o sinal de «quase igual» (≈), e ele tem um topete que quase para em pé.
import { arte2 } from "../pecas/arte";
import { Quase as QuaseNovo } from "../pecas/cachorro/quase";
import React from "react";
import * as THREE from "three";
import { PI, V3, mix } from "../v4/num";
import { ell } from "../paint";
import { GEO, INK, TM, Traco, Tubo, desenho, dobra } from "../v4/malha";
import { Forma, cabeca, planisferio } from "./cabeca";
import { Boca, Cara, Focinho, Gota, LinhaPele, Olho, Sobrancelha } from "./rosto-bicho";
import { Membro, Pata } from "./bichos";

export const MEL = "#eeb04e", MEL_E = "#c47f2c", ORE = "#a8622a", NEVE = "#fff4e0", COLEIRA = "#e2352f";
const CAB: Forma = { id: "quase", s: [1.02, 0.94, 0.94], b: [[0, -0.24, 0.52, 0.5], [0.3, -0.32, 0.26, 0.3], [-0.3, -0.32, 0.26, 0.3], [0.95, -0.42, 0.12, 0.45], [-0.95, -0.42, 0.12, 0.45], [0.36, 0.5, 0.07, 0.28], [-0.36, 0.5, 0.07, 0.28], [0, 0.24, -0.09, 0.2]] };
const SENTA: Forma = { id: "quase-senta", s: [0.92, 1.02, 0.84], b: [[0, -1.1, 0.2, 0.9], [PI, -0.8, 0.14, 0.8], [0, 1.35, -0.14, 0.7], [0, 0.1, 0.12, 0.55]] };
const DEITA: Forma = { id: "quase-corpo", s: [0.76, 0.72, 1.22], b: [[0, -0.1, 0.05, 0.7], [PI, -0.2, 0.06, 0.8], [0, -1.4, 0.06, 0.6]] };
/** `v` = idade: 0 filhote de dois anos (focinho só cor de mel claro), 1 meia-idade, 2 hoje (a máscara branca) */
const texC = (v = 2) => planisferio(v === 2 ? "quase" : `quase-j${v}`, MEL, ({ mancha, pelo, g, em }) => {
  if (v < 2) { pelo(900, "rgba(255,255,255,0.26)", 0.05, 0.0045); pelo(900, "rgba(150,78,16,0.2)", 0.05, 0.0045); mancha(0, -0.42, v ? 0.52 : 0.34, v ? 0.34 : 0.24, v ? NEVE : "#ffd99a"); if (v) mancha(0, 0.1, 0.07, 0.36, NEVE); mancha(0, -0.98, 1.0, 0.24, NEVE); mancha(0.86, -0.26, 0.2, 0.13, "rgba(255,120,110,0.32)"); mancha(-0.86, -0.26, 0.2, 0.13, "rgba(255,120,110,0.32)"); g.fillStyle = "#b3702a"; for (const k of [-1, 1]) for (const [a, e] of [[0.2, -0.3], [0.27, -0.38], [0.33, -0.28]]) { const [x, y] = em(k * a, e); g.beginPath(); ell(g, x, y, 0.0075, 0.0075); g.fill(); } return; }
  pelo(900, "rgba(255,255,255,0.3)", 0.05, 0.0045); pelo(900, "rgba(150,78,16,0.2)", 0.05, 0.0045);
  mancha(0, -0.3, 0.86, 0.5, NEVE); mancha(0, 0.18, 0.13, 0.46, NEVE); mancha(0.5, -0.02, 0.3, 0.24, "rgba(255,244,224,0.75)"); mancha(-0.5, -0.02, 0.3, 0.24, "rgba(255,244,224,0.75)"); // a máscara branca da idade
  mancha(0, -0.95, 1.2, 0.3, NEVE); pelo(420, "rgba(214,170,120,0.35)", 0.035, 0.004, [-1.2, 0.1]); mancha(0.86, -0.26, 0.2, 0.13, "rgba(255,120,110,0.28)"); mancha(-0.86, -0.26, 0.2, 0.13, "rgba(255,120,110,0.28)");
  g.fillStyle = "#c79a68"; for (const k of [-1, 1]) for (const [a, e] of [[0.2, -0.3], [0.27, -0.38], [0.33, -0.28]]) { const [x, y] = em(k * a, e); g.beginPath(); ell(g, x, y, 0.0075, 0.0075); g.fill(); } });
const texB = (id: string, peito: number) => planisferio(`quase-${id}`, MEL, ({ mancha, pelo }) => { mancha(0, peito, 0.6, 1.1, NEVE); pelo(1100, "rgba(255,255,255,0.28)", 0.045, 0.0045); pelo(1100, "rgba(150,78,16,0.2)", 0.045, 0.0045); });
const oreG = (() => { const p: [number, number][] = [[0.001, 0.05], [0.14, 0.05], [0.24, -0.03], [0.285, -0.2], [0.29, -0.4], [0.25, -0.58], [0.16, -0.71], [0.07, -0.76], [0.001, -0.765]], pts = new THREE.SplineCurve(p.reverse().map(([x, y]) => new THREE.Vector2(x, y))).getPoints(40).map((q) => q.setX(Math.max(0.001, q.x))); return new THREE.LatheGeometry(pts, 32); })();
const oreT = (queimada: boolean) => desenho(`ore-quase-${queimada}`, 1, 1, 420, (g) => { g.fillStyle = ORE; g.fillRect(-0.5, -0.5, 1, 1); let s = 7; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; g.lineCap = "round"; for (let i = 0; i < 260; i++) { const x = r() - 0.5, y = r() - 0.5; g.strokeStyle = r() > 0.5 ? "rgba(255,214,160,0.32)" : "rgba(80,30,10,0.28)"; g.lineWidth = 0.007; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.012 * (r() - 0.5), y + 0.07 + 0.05 * r()); g.stroke(); }
  if (queimada) { g.fillStyle = "#3a2436"; g.beginPath(); g.moveTo(-0.5, 0.5); g.lineTo(-0.5, 0.3); for (let i = 0; i <= 16; i++) g.lineTo(-0.5 + i / 16, 0.27 + (i % 2 ? 0.06 : 0)); g.lineTo(0.5, 0.5); g.fill(); } });
const tagT = desenho("tag-quase", 1, 1, 300, (g) => { g.fillStyle = "#ffcf3a"; g.fillRect(-0.5, -0.5, 1, 1); g.strokeStyle = "#8a5200"; g.lineWidth = 0.09; g.lineCap = "round"; for (const y of [-0.12, 0.12]) { g.beginPath(); g.moveTo(-0.24, y + 0.03); g.bezierCurveTo(-0.1, y - 0.16, 0.08, y + 0.18, 0.24, y - 0.03); g.stroke(); } g.lineWidth = 0.03; g.beginPath(); ell(g, 0, 0, 0.42, 0.42); g.stroke(); });
const tagG = (() => { const g = new THREE.SphereGeometry(0.5, 36, 24), p = g.attributes.position, u = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + 0.5, p.getY(i) + 0.5); return g; })();

export type QuaseP = { p?: V3; ry?: number; r?: V3; s?: number; t: number; f?: Cara; cab?: V3; /** −1 para trás .. 1 em pé; [esquerda da tela quando de frente, direita] */ ore?: [number, number]; pose?: "senta" | "quatro" | "deita"; /** fase do passo e amplitude */ passo?: [number, number]; rabo?: number; maos?: [V3 | null, V3 | null]; topete?: number; seed?: number; cabP?: V3; balanco?: number; /** 0 novo, 1 meia-idade, 2 hoje */ idade?: 0 | 1 | 2; /** a ponta da orelha só queimou há dois anos */ inteira?: boolean; /** sentado: rabo estendido no chão atrás; 0 = encostado, 1 = erguido para bater */ raboBate?: number };
const QuaseVelho: React.FC<QuaseP> = ({ p = [0, 0, 0], ry = 0, r, s = 1, t, f = {}, cab = [0, 0, 0], ore = [0, 0], pose = "senta", passo = [0, 0], rabo = 0, maos = [null, null], topete = 0, seed = 0, cabP = [0, 0, 0], balanco = 0, idade = 2, inteira, raboBate }) => {
  const C = cabeca(CAB), sen = pose === "senta", dei = pose === "deita", B = cabeca(sen ? SENTA : DEITA), resp = 0.012 * Math.sin(t * 1.7 + seed), g4 = Math.sin(passo[0]) * passo[1];
  const by = sen ? 0.5 : dei ? 0.33 : 0.66, hp: V3 = sen ? [cabP[0], 1.24 + resp + cabP[1], 0.13 + cabP[2]] : dei ? [cabP[0], 0.5 + resp + cabP[1], 0.8 + cabP[2]] : [cabP[0], 1.08 + resp + 0.03 * Math.abs(g4) + cabP[1], 0.66 + cabP[2]];
  const pes = (i: number, tr: boolean): V3 => { const k = i ? 1 : -1, fa = passo[0] + (i ? PI : 0) + (tr ? PI * 0.9 : 0), sw = Math.sin(fa) * passo[1], up = Math.max(0, Math.cos(fa)) * passo[1]; return dei ? [k * 0.24, 0.08, tr ? -0.32 : 0.86] : [k * 0.21, 0.09 + 0.26 * up, (tr ? -0.42 : 0.42) + 0.34 * sw]; };
  const orelha = (k: 1 | -1) => { const a = ore[k > 0 ? 1 : 0] + (k > 0 ? 0.08 : 0), { p: q } = C.sup(k * 1.12, 0.66, -0.05); return (<group position={q} rotation={[-0.12 + 0.25 * Math.max(0, -a) + balanco * 0.3, k * -0.35, k * (0.2 + 1.5 * Math.max(0, a) - 0.12 * Math.max(0, -a)) + balanco * 0.2]}><TM geo={oreG} c="#ffffff" map={oreT(k < 0 && !inteira)} s={[0.36, 0.98, 1.02]} />{/* dobra de cima */}</group>); };
  return (<Traco.Provider value={0.017 * s}><group position={p} rotation={r ?? [0, ry, 0]} scale={s}>
    <TM geo={B.g} c="#ffffff" map={texB(sen ? "senta" : "corpo", sen ? 0.1 : -0.9)} p={[0, by, sen ? -0.05 : 0]} s={[1 + resp, 1 + resp, 1]} />
    <group position={sen ? [0, 0.2, -0.42] : dei ? [0, 0.32, -0.6] : [0, 0.76, -0.56]} rotation={[raboBate !== undefined ? -1.72 + 0.95 * raboBate : sen ? -1.15 : dei ? -1.5 : -0.75, 0, 0]}><group rotation={[0, 0, 0.75 * Math.sin(t * 15) * rabo]}><Membro a={[0, 0, 0]} b={[0, 0.72, 0.1]} polo={[0, 0, -0.14]} r={0.105} r2={0.05} c={MEL} /><TM geo={GEO.mecha} c={NEVE} p={[0, 0.78, 0.115]} r={[0.16, 0, 0]} s={[0.17, 0.32, 0.17]} /></group></group>
    {sen ? [-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.sphM} c={MEL} p={[k * 0.33, 0.23, 0.06]} s={[0.38, 0.46, 0.56]} /><Pata p={[k * 0.37, 0.095, 0.4]} s={0.27} c={NEVE} r={[0.45, k * 0.2, 0]} /></React.Fragment>) : null}
    {([0, 1] as const).map((i) => { const k = i ? 1 : -1, m = maos[i], b: V3 = m ?? (sen ? [k * 0.17, 0.1, 0.42] : pes(i, false)), a: V3 = sen ? [k * 0.27, 0.72, 0.16] : [k * 0.2, dei ? 0.36 : 0.66, 0.4]; return <React.Fragment key={i}><Membro a={a} b={b} polo={m ? [k * 0.12, -0.12, 0.04] : [k * 0.02, 0, 0.04]} r={0.115} r2={0.095} c={i ? MEL : MEL} /><Pata p={b} s={0.28} c={NEVE} r={m ? [-0.2, 0, 0] : [0.55, 0, 0]} /></React.Fragment>; })}
    {!sen ? ([0, 1] as const).map((i) => { const k = i ? 1 : -1, b = pes(i, true); return <React.Fragment key={i}><TM geo={GEO.sphM} c={MEL} p={[k * 0.2, dei ? 0.24 : 0.56, -0.38]} s={[0.36, 0.5, 0.48]} />{dei ? null : <Membro a={[k * 0.21, 0.5, -0.4]} b={b} polo={[0, 0, -0.08]} r={0.12} r2={0.09} c={MEL} />}<Pata p={b} s={0.27} c={i ? NEVE : MEL_E} r={[0.55, 0, 0]} /></React.Fragment>; }) : null}
    <group position={[hp[0] * 0.6, hp[1] - 0.42, hp[2] - (sen ? 0.06 : 0.22)]} rotation={[sen ? 1.42 : 0.85, 0, 0]}><TM geo={GEO.tor} c={COLEIRA} s={[0.66, 0.62, 0.95]} /></group><group position={[hp[0] * 0.6, hp[1] - 0.52, hp[2] + (sen ? 0.27 : 0.17)]} rotation={[0.12, 0, 0.12 * Math.sin(t * 3 + seed)]}><TM geo={tagG} c="#ffffff" map={tagT} s={[0.2, 0.2, 0.05]} /></group>
    <group position={hp} rotation={cab}>
      <TM geo={C.g} c="#ffffff" map={texC(idade)} />{orelha(-1)}{orelha(1)}
      {([-1, 1] as const).map((k) => <React.Fragment key={k}><Olho c={C} k={k} f={f} o={{ az: 0.44, el: 0.17, w: 0.265, h: 0.32, pele: idade === 2 ? "#f0bd72" : "#f0b862", iris: ["#8a4312", "#ffa63d"], kIris: 0.8 }} /><Sobrancelha c={C} k={k} az={0.42} el={0.6} w={0.27} e={0.44} cor="#ffffff" f={f} /></React.Fragment>)}
      <Focinho c={C} el={-0.06} s={[0.25, 0.185, 0.15]} cor="#4a2338" />{(f.abre ?? 0) > 0.06 || f.bico ? null : <LinhaPele c={C} pts={[[-0.16, -0.72], [0, -0.75], [0.16, -0.72]]} r={0.006} />}
      <Boca c={C} el={-0.34} w={0.46} nariz={-0.13} f={f} r={0.0105} />
      <group position={C.sup(0, 1.25, -0.03).p} rotation={[-0.35 - 0.15 * topete, 0, 0]}>{([[-0.07, 0.42, 0.3], [0.06, -0.5, 0.26], [0.0, -0.05, 0.4]] as V3[]).map(([x, z, h], i) => <group key={i} position={[x, 0, 0.02 * i]} rotation={[0, 0, z + mix(-0.95, 0, topete * 0.5 + 0.5) * (i === 2 ? 1 : 0.4) + 0.05 * Math.sin(t * 2.3 + i)]}><TM geo={GEO.mecha} c={i === 2 && idade > 0 ? NEVE : MEL} p={[0, h * 0.42, 0]} s={[0.14, h, 0.12]} /></group>)}</group>
      {f.suor ? [0, 1].map((i) => { const v = (t * 0.6 + i * 0.5) % 1; return <Gota key={i} p={C.sup(i ? 0.78 : -0.86, 0.92 - 0.45 * v, 0.05).p} r={i ? -0.3 : 0.3} s={0.17 * f.suor! * Math.min(1, 5 * (1 - v))} />; }) : null}
    </group>
  </group></Traco.Provider>);
};
/** arte 2: o cachorro da peça (src/pecas/cachorro), mesmas poses e medidas */
export const Quase: React.FC<QuaseP> = (q) => ((globalThis as any).__semQuase ? null : arte2() ? <QuaseNovo {...q} /> : <QuaseVelho {...q} />);
/** topo da cabeça no mundo (pose «quatro» ou «senta»): onde o pombo pousa */
export const topoQ = (p: V3, ry: number, s: number, cabP: V3 = [0, 0, 0], pose: "quatro" | "senta" = "quatro"): V3 => { const y = (pose === "senta" ? 1.24 : 1.08) + cabP[1] + 0.4, z = (pose === "senta" ? 0.13 : 0.66) + cabP[2]; return [p[0] + Math.sin(ry) * z * s, p[1] + y * s, p[2] + Math.cos(ry) * z * s]; };
void INK; void Tubo; void dobra;
/** a íris do olho `k` no mundo e para onde ela aponta (pose «senta», cabeça sem giro) */
export const olhoQ = (p: V3, ry: number, s: number, k: 1 | -1 = 1, cabP: V3 = [0, 0, 0]): { p: V3; n: V3 } => { const u = cabeca(CAB).sup(k * 0.44, 0.17, 0), n = new THREE.Vector3(0, 0, 1).applyQuaternion(u.q.clone().slerp(new THREE.Quaternion(), 0.45)), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(cabP[0] + u.p[0], 1.24 + cabP[1] + u.p[1], 0.13 + cabP[2] + u.p[2]).addScaledVector(n, 0.084).multiplyScalar(s).applyAxisAngle(Y, ry); n.applyAxisAngle(Y, ry); return { p: [p[0] + v.x, p[1] + v.y, p[2] + v.z], n: [n.x, n.y, n.z] }; };
