// Peças do rosto dos bichos: olho com pálpebra, sobrancelha, nariz, boca. Tudo encosta na pele pela `Cabeca.sup`.
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../../v4/num";
import { G, ell } from "../../../paint";
import { GEO, INK, TM, desenho, inkM, toonM } from "../../../v4/malha";
import { Cabeca } from "./cabeca";

/** a cara de um bicho num instante */
export type Cara = { /** 0 aberto .. 1 fechado */ palp?: number; /** pálpebra de baixo (sorriso) */ baixo?: number; /** −1..1: para onde olha */ gx?: number; gy?: number; /** tamanho da íris */ iris?: number; /** olho arregalado */ arreg?: number; /** sobrancelha: altura e inclinação (+ bravo, − preocupado) */ sb?: number; si?: number; /** boca: −1 triste .. 1 sorriso */ sorri?: number; /** 0..1 aberta */ abre?: number; /** bico de assobio */ bico?: number; suor?: number };
const discoG = (() => { const g = new THREE.SphereGeometry(0.5, 40, 28), p = g.attributes.position, u = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + 0.5, p.getY(i) + 0.5); return g; })();
const irisT = (c: string, c2: string) => desenho(`iris-${c}-${c2}`, 1, 1, 320, (g: G) => { g.fillStyle = INK; g.fillRect(-0.5, -0.5, 1, 1); const gr = g.createLinearGradient(0, -0.1, 0, 0.42); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.45, c); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); ell(g, 0, 0.0, 0.39, 0.42); g.fill(); g.fillStyle = INK; g.beginPath(); ell(g, 0, -0.07, 0.25, 0.27); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); ell(g, -0.13, -0.17, 0.135, 0.15, -0.3); g.fill(); g.beginPath(); ell(g, 0.15, 0.13, 0.06, 0.065); g.fill(); });
const IM = new Map<string, THREE.Material>(); const irisM = (c: string, c2: string) => { const k = c + c2; let m = IM.get(k); if (!m) { m = new THREE.MeshBasicMaterial({ map: irisT(c, c2), toneMapped: false }); IM.set(k, m); } return m; };
const BRANCO = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });

export type OlhoDef = { az: number; el: number; w: number; h: number; pele: string; iris?: [string, string]; fora?: number; /** diâmetro da íris em relação à largura */ kIris?: number; /** 0 = segue a pele, 1 = olha reto para a frente */ frente?: number };
/** a linha do olho fechado: meia-lua de tinta */
const RISCO = (() => { const g = new THREE.TorusGeometry(0.5, 0.05, 10, 40, Math.PI * 0.9); g.rotateZ(Math.PI * 1.05); return g; })();
const DE_FRENTE = new THREE.Quaternion();
/** um olho; `k` −1 esquerdo da tela, +1 direito */
export const Olho: React.FC<{ c: Cabeca; o: OlhoDef; k: 1 | -1; f: Cara; ol?: number }> = ({ c, o, k, f, ol = 0.8 }) => {
  const u = c.sup(k * o.az, o.el, o.fora ?? 0), p = u.p, q = u.q.clone().slerp(DE_FRENTE, o.frente ?? 0.45), w = o.w, h = o.h * (1 + 0.22 * (f.arreg ?? 0)), d = w * 0.62, palp = f.palp ?? 0, r = w * (o.kIris ?? 0.74) * 0.94 * (f.iris ?? 1) * (1 - 0.22 * (f.arreg ?? 0));
  const gx = ((f.gx ?? 0) - k * 0.3 * (1 - Math.abs(f.gx ?? 0))) * w * 0.17, gy = (f.gy ?? 0) * h * 0.15, z = (d / 2) * Math.sqrt(Math.max(0.05, 1 - (gx / (w / 2)) ** 2 - (gy / (h / 2)) ** 2)), [i0, i1] = o.iris ?? ["#a35a14", "#ffb347"];
  return (<group position={p} quaternion={q}>
    <TM geo={GEO.sphM} c="#ffffff" mat={BRANCO} s={[w, h, d]} ol={ol} sh={false} />
    <group position={[gx, gy, z - d * 0.12]} rotation={[-gy / h * 1.4, gx / w * 1.6, 0]}><mesh geometry={discoG} material={irisM(i0, i1)} scale={[r, r * 1.12, d * 0.36]} /></group>
    <group scale={[w * 1.1, h * 1.08, d * 1.34]}>{palp > 0.03 ? <TM geo={GEO.hemi} c={o.pele} r={[mix(-1.05, 1.25, palp), 0, 0]} ol={ol} sh={false} /> : null}{(f.baixo ?? 0) > 0.02 ? <TM geo={GEO.hemi} c={o.pele} r={[Math.PI - mix(-1.15, 0.9, f.baixo ?? 0), 0, 0]} ol={ol} sh={false} /> : null}</group>
    {palp > 0.86 ? <mesh geometry={RISCO} material={toonM(INK)} position={[0, -h * 0.12 * (f.sorri ?? 0.3), d * 0.62]} rotation={[-0.1, 0, (f.sorri ?? 0.3) >= 0 ? 0 : Math.PI]} scale={[w * 0.98, h * 0.42, d * 0.5]} /> : null}
  </group>);
};
/** tufo de sobrancelha: `sb` sobe, `si` inclina para dentro (bravo) ou para fora (aflito) */
export const Sobrancelha: React.FC<{ c: Cabeca; k: 1 | -1; az: number; el: number; w: number; e?: number; cor: string; f: Cara; fora?: number }> = ({ c, k, az, el, w, e = 0.3, cor, f, fora = 0.02 }) => { const { p, q } = c.sup(k * az, el + 0.12 * (f.sb ?? 0), fora); return <group position={p} quaternion={q}><group rotation={[0, 0, k * 0.42 * (f.si ?? 0)]}><TM geo={GEO.sphM} c={cor} s={[w, w * e, w * 0.34]} ol={0.75} sh={false} /></group></group>; };
export const Focinho: React.FC<{ c: Cabeca; el: number; s: V3; cor: string; ol?: number }> = ({ c, el, s, cor, ol = 0.75 }) => { const { p, q } = c.sup(0, el, s[2] * 0.12); return <group position={p} quaternion={q}><TM geo={GEO.esf} c={cor} s={s} ol={ol} sh={false} /><mesh geometry={GEO.sphM} material={BRANCO} position={[-s[0] * 0.16, s[1] * 0.27, s[2] * 0.36]} rotation={[0, 0, 0.35]} scale={[s[0] * 0.27, s[1] * 0.16, s[2] * 0.12]} /></group>; };
/** traço de tinta por cima da pele, por pontos [az, el] */
export const LinhaPele: React.FC<{ c: Cabeca; pts: [number, number][]; r?: number; cor?: string; fora?: number; n?: number }> = ({ c, pts, r = 0.009, cor = INK, fora = 0.001, n = 28 }) => { const k = pts.map((x) => x.map((y) => y.toFixed(3)).join()).join(";"); const g = React.useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([a, e]) => new THREE.Vector3(...c.sup(a, e, fora).p)), false, "centripetal"), n, r, 8, false), [c, k, r]); return <mesh geometry={g} material={toonM(cor)} />; };
/** boca de bicho: fechada = o «w» do focinho; aberta = um fundo escuro com língua; `bico` = assobio */
export const Boca: React.FC<{ c: Cabeca; el: number; w: number; nariz: number; f: Cara; r?: number; dentes?: boolean }> = ({ c, el, w, nariz, f, r = 0.009, dentes }) => {
  const s = f.sorri ?? 0.3, a = f.abre ?? 0, b = f.bico ?? 0;
  if (b > 0.3) { const { p, q } = c.sup(0.02, el + 0.07, 0.004); return <group position={p} quaternion={q}><TM geo={GEO.sphM} c="#5a1734" s={[0.085 * b, 0.1 * b, 0.06]} ol={1} sh={false} /></group>; }
  if (a > 0.06) { const { p, q } = c.sup(0, el - 0.1 * a, -0.004), W = w * 0.36 * (0.75 + 0.35 * a), H = W * mix(0.25, 1.05, a); return (<><LinhaPele c={c} pts={[[0, nariz], [0, el + 0.03]]} r={r} n={6} /><group position={p} quaternion={q}><TM geo={GEO.sphM} c="#6a1836" s={[W, H, 0.07]} ol={1} sh={false} /><mesh geometry={GEO.sphM} material={toonM("#ff7f93", "skin")} position={[0, -H * 0.22, 0.014]} scale={[W * 0.62, H * 0.5, 0.06]} />{dentes ? <mesh geometry={GEO.sphM} material={BRANCO} position={[0, H * 0.33, 0.012]} scale={[W * 0.5, H * 0.26, 0.06]} /> : null}</group></>); }
  return (<><LinhaPele c={c} pts={[[0, nariz], [0, el]]} r={r} n={6} />{[-1, 1].map((k) => <LinhaPele key={k} c={c} r={r} pts={[[0, el], [k * w * 0.3, el - 0.1 - 0.05 * s], [k * w * 0.72, el - 0.03 + 0.06 * s], [k * w, el + 0.03 + 0.22 * s]]} />)}</>);
};
export const Gota: React.FC<{ p: V3; s?: number; r?: number }> = ({ p, s = 0.1, r = 0 }) => <group position={p} rotation={[0, 0, r]}><TM geo={GEO.mecha} c="#8fd8ff" s={[s * 0.62, s, s * 0.5]} ol={0.8} sh={false} /><mesh geometry={GEO.sphL} material={BRANCO} position={[-s * 0.1, -s * 0.2, s * 0.2]} scale={[s * 0.14, s * 0.22, s * 0.08]} /></group>;
void inkM;
