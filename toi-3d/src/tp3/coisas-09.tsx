// Objetos da cena 9 nova (a subida do herói): o ônibus por dentro com gente sentada e em pé, a mochila nas costas, o boné do carteiro na mão.
import React from "react";
import * as THREE from "three";
import { Onibus, OnibusP } from "../pecas/parque/onibus";
import { PoseP, World, seq } from "../v4/atuar";
import { GEO, Traco } from "../v4/malha";
import { V3, cl, mix, sm } from "../v4/num";
import { Bon, Quem } from "./palco3";
import { defDe } from "./rua3";
import { Cx, Seg, TM } from "./t3";

/** escala do ônibus: piso, tampo do banco e centro do banco (`JZ`) já em metros do plano */
export const SB = 0.9, PISO9 = 0.6 * SB, ASSENTO = 1.09 * SB, fila9 = (k: number) => (-1.74 - 1.22 * k) * SB;
/** por onde o ônibus anda: `em(g)` = chão debaixo do meio da frente; `ry` = para onde a frente aponta */
export type Rota9 = { em: (g: number) => V3; ry: number };
/** ponto do ônibus (x: + lado do motorista, y do chão da roda, z: − para trás) → mundo */
export const noBus = (r: Rota9, g: number, v: V3): V3 => { const o = r.em(g), C = Math.cos(r.ry), N = Math.sin(r.ry); return [o[0] + v[0] * C + v[2] * N, o[1] + v[1], o[2] - v[0] * N + v[2] * C]; };
export type Fica = { p: PoseP | PoseP[]; pos: V3; ry: number; w0?: [V3, number]; w1?: [V3, number]; wf0?: [V3, number]; wf1?: [V3, number]; k?: number };
export type Pas = { n: string; d: Quem; f: (g: number) => Fica; s: number; k?: number; diz?: [number, number]; mochila?: [string, string]; /** 1 = mochila grande, na altura da cara de quem vem atrás */ alta?: number; q?: number; mais?: object };
/** balanço do ônibus: todo mundo vai junto */
export const balanco = (g: number) => Math.sin(g * 2.3) + 0.4 * Math.sin(g * 5.1);
export const lugarDe = (r: Rota9, f: (g: number) => Fica) => (g: number): { p: ReturnType<typeof seq>; w: World } => { const q = f(g), m = (a?: [V3, number]): [V3, number] | undefined => (a ? [noBus(r, g, a[0]), a[1]] : undefined), P = Array.isArray(q.p) ? q.p : [q.p], b = balanco(g), cr = P.reduce((a, x) => x.cr ?? a, 0); return { p: seq(1, [[0, [...P, { cr: cr + 0.045 * b }]]]), w: { pos: noBus(r, g, q.pos), ry: r.ry + q.ry, k: q.k, w0: m(q.w0), w1: m(q.w1), wf0: m(q.wf0), wf1: m(q.wf1) } }; };
/** em pé no corredor (pequenos): apertado, ombro no ombro */
export const emPe9 = (x: number, z: number, ry: number, k: number | undefined, p: (g: number) => PoseP | PoseP[]) => (g: number): Fica => { const q = p(g); return { p: [{ sh: 0.55, f0: [0.02, 0, 0], f1: [0.02, 0, 0.05], m0: [-0.06, -0.4, 0.42], m1: [-0.06, -0.4, 0.42], h0: "punho", h1: "punho", hx: 0.03 * balanco(g) }, ...(Array.isArray(q) ? q : [q])], pos: [x, PISO9, z], ry, k }; };
/** sentado no banco k (lado −1 porta, +1 motorista; `x` = distância do meio). `pe` = onde o pé 0 e o 1 ficam (sem isto, joelho no banco e pé solto no ar); `sobe(g)` 0..1 levanta para o corredor */
export const noBanco = (d: Quem, b: number, x: number, o: { ry?: number; k?: number; dz?: number; pe?: [V3, V3]; bal?: number; sobe?: (g: number) => number; para?: [number, number, number]; p: (g: number) => PoseP | PoseP[] }) => (g: number): Fica => { const f = defDe(d), k = o.k ?? f.k, L = k * f.leg, ry = o.ry ?? 0, z = fila9(b) + (o.dz ?? 0), u = o.sobe?.(g) ?? 0, q = o.p(g), H = ASSENTO + 0.1, bal = (i: number) => (o.bal ?? 0) * Math.sin(g * 6.2 + i * 2.4 + b), fr = (s: number, a: number, y: number): V3 => [x + Math.sin(ry) * a + Math.cos(ry) * s, y, z + Math.cos(ry) * a - Math.sin(ry) * s], y0 = Math.max(PISO9 + 0.04, H - L * 0.62), pe = o.pe ?? [fr(-0.07, L * 0.62 + 0.05 + 0.09 * bal(0), y0 + 0.03 * bal(0)), fr(0.07, L * 0.62 + 0.05 + 0.09 * bal(1), y0 + 0.03 * bal(1))], w = 1 - sm(0.05, 0.4, u), D = o.para ?? [x * 0.55, z + 0.1, ry];
  return { p: [{ k0: 0.25, k1: 0.25, m0: [0.1, -0.78, 0.3], m1: [0.1, -0.78, 0.3], h0: "solta", h1: "solta" }, ...(Array.isArray(q) ? q : [q])], k: o.k, pos: [mix(x, D[0], u), mix(H - k * (f.foot + f.leg * 0.949), PISO9, u), mix(z, D[1], u)], ry: mix(ry, D[2], u), wf0: w > 0.01 ? [pe[0], w] : undefined, wf1: w > 0.01 ? [pe[1], w] : undefined }; };
/** mochila de escola, origem no meio das costas dela; a frente (bolso) aponta para −z de quem veste */
export const Mochila9: React.FC<{ p: V3; ry?: number; r?: V3; c: string; c2: string; s?: number; aperta?: number }> = ({ p, ry = 0, r, c, c2, s = 1, aperta = 0 }) => <Traco.Provider value={0.009}><group position={p} rotation={r ?? [0, ry, 0]} scale={[s * (1 + 0.1 * aperta), s, s * (1 - 0.28 * aperta)]}><Cx s={[0.3, 0.36, 0.17]} c={c} rd={0.07} mk="body" /><Cx s={[0.23, 0.16, 0.06]} p={[0, -0.07, -0.1]} c={c2} rd={0.03} mk="body" /><Cx s={[0.31, 0.09, 0.19]} p={[0, 0.15, -0.005]} c={c2} rd={0.04} mk="body" /><Seg a={[-0.05, 0.2, 0]} b={[0.05, 0.2, 0]} r={0.014} c="#3a3560" />{[-1, 1].map((k) => <Seg key={k} a={[k * 0.1, 0.15, 0.08]} b={[k * 0.12, -0.13, 0.1]} r={0.02} c="#3a3560" />)}</group></Traco.Provider>;
/** o boné mole do carteiro, fora da cabeça; origem no meio da boca do boné, aba para +z */
export const Bone9: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <Traco.Provider value={0.009}><group position={p} rotation={r} scale={s}><TM geo={GEO.sphM} c="#2f7df0" p={[0, 0.045, -0.01]} s={[0.35, 0.2, 0.36]} mk="body" /><TM geo={GEO.cyl} c="#1c4fa8" p={[0, 0.012, 0]} s={[0.335, 0.05, 0.335]} mk="body" /><Cx s={[0.2, 0.016, 0.12]} p={[0, 0, 0.19]} r={[0.2, 0, 0]} c="#1c4fa8" rd={0.008} mk="body" /><TM geo={GEO.sphL} c="#ffc42e" p={[0, 0.05, 0.158]} s={0.034} mk="body" /></group></Traco.Provider>;
/** o `confere` (sem desenho) não espera textura: lá o ônibus sai e sobra a gente, que é o que ele mede */
const M4 = new THREE.Matrix4(), PM = new THREE.Vector3();
/** `semAlca`: some com as alças da frente do corredor (até o banco 3), que cairiam em cima dos rostos; as do fundo ficam · `semMarco`: some com o alumínio e as folhas de correr das janelas (abertas no calor), que passariam pelo rosto de quem está nela */
export const Bus9: React.FC<OnibusP & { semAlca?: boolean; semMarco?: boolean }> = ({ semAlca, semMarco, ...q }) => { const g = React.useRef<THREE.Group>(null);
  React.useLayoutEffect(() => { if (semMarco) g.current?.traverse((o) => { const b = (o as THREE.Mesh).geometry?.boundingBox; if (b && b.min.y > 1.425 && b.max.y < 2.295 && b.max.y - b.min.y > 0.7 && b.max.z - b.min.z > 5) o.visible = false; }); if (semAlca) g.current?.traverse((o) => { const I = o as THREE.InstancedMesh; if (!I.isInstancedMesh) return; let mudou = false; for (let i = 0; i < I.count; i++) { I.getMatrixAt(i, M4); PM.setFromMatrixPosition(M4); if (Math.abs(Math.abs(PM.x) - 0.34) < 0.02 && Math.abs(PM.y - 2.34) < 0.03 && PM.z < -2 && PM.z > -5.2) { M4.makeScale(0, 0, 0); I.setMatrixAt(i, M4); mudou = true; } } if (mudou) I.instanceMatrix.needsUpdate = true; }); });
  return (globalThis as { BONS?: unknown[] }).BONS ? null : <group ref={g}><Onibus {...q} /></group>; };
/** canos amarelos em pé no corredor [x, z]: nenhum rosto atrás deles */
export const CANOS9 = [[0.306, -1.98], [-0.306, -3.08], [0.306, -4.18], [-0.306, -5.27], [0.306, -6.37]];
/** o ônibus com gente dentro. `sem` tira partes que ficam na frente da câmera */
export const Dentro9: React.FC<{ t: number; t0: number; cam: V3; rota: Rota9; gente: Pas[]; sem?: ("frente" | "teto" | "tras" | "motorista" | "bola")[]; aberta?: number[]; semVidro?: boolean; freia?: number }> = ({ t, t0, cam, rota, gente, sem, aberta, semVidro, freia }) => <><Bus9 p={rota.em(t)} ry={rota.ry} s={SB} t={t} rodou={t * 0.6} luz={0.3} /* de dia; mais forte, amarelava o cabelo do Breno, que é alto */ sem={sem} aberta={aberta} semVidro={semVidro} semMarco={semVidro} semAlca freia={freia ?? 0.25 * balanco(t)} />
  {gente.map((q) => { const at = lugarDe(rota, q.f), w = at(t).w, f = defDe(q.d), k = w.k ?? f.k, C = Math.cos(w.ry!), N = Math.sin(w.ry!), a = -(0.13 + 0.12 * k), y = k * (f.foot + f.leg + f.torso * (0.52 + 0.5 * (q.alta ?? 0))); const D = Math.hypot(w.pos[0] - cam[0], w.pos[2] - cam[2]), lod = D > 2.1 ? 1 : undefined; return <React.Fragment key={q.n}><Bon d={q.d} at={at} t={t} cam={cam} t0={t0} seed={q.s} lod={lod} q={lod ? 700 : q.q ?? 1000} diz={q.diz} {...q.mais} />{q.mochila ? <Mochila9 p={[w.pos[0] + a * N, w.pos[1] + y, w.pos[2] + a * C]} ry={w.ry} c={q.mochila[0]} c2={q.mochila[1]} s={(1.55 + 0.75 * (q.alta ?? 0)) * k} aperta={cl(0.4 + 0.5 * balanco(t))} /> : null}</React.Fragment>; })}</>;
