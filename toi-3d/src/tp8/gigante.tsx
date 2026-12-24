import { GiganteArte } from "./gigante-arte";
import { arte2 } from "../pecas/arte";
// TP8 · a montanha: um menino sentado, abraçado aos joelhos, de costas para a cidade, com mato no moletom e árvore no ombro. Ela fica em pé, vai embora, e é você.
// Tamanho inteiro (`KGIG`) = 78 m em pé. Mora a oeste, no fim da avenida (`SENTADO_EM`), e anda para o norte, passando pelo lago.
import React from "react";
import * as THREE from "three";
import { Ctx, Vivo } from "../v4/palco";
import { Def, F, Pose, World, seq, solve } from "../v4/atuar";
import { PI, V3, cl, rnd, sm } from "../v4/num";
import { GEO, TM, Traco, toonM } from "../v4/malha";
import { copaG } from "../cidade/arvore";
import { HEROI } from "../elenco/gente";
import { comCurativo } from "./roupas";
import type { At, S } from "./util8";

export const ESC = 60, KGIG = HEROI.k * ESC;
/** as cores dele, puxadas para mato: de longe, colina de outono; de perto, o seu moletom */
export const GIG: Def = comCurativo({ ...HEROI, id: "gigante", top: "#2f9c82", topD: "#237a66", legs: "#4b6a5a", hairC: "#e08a2e", hairD: "#b8651c" });
export const SENTADO_EM: V3 = [-318, -2, -14];
/** de costas para a cidade (que fica a leste): ele olha para o oeste */
export const RY_COSTAS = -PI / 2;
/** sentado no chão, abraçado aos joelhos, a cabeça baixa: a silhueta do morro */
export const ENCOLHIDO = (o: Partial<Pose> = {}): Pose => seq(1, [[0, [F.triste, { ag: 1.12, cp: 0.62, np: 0.5, sh: 0.5, f0: [0.1, 0.0, 0.62], f1: [0.1, 0.0, 0.62], m0: [-0.38, -0.55, 0.78], m1: [-0.38, -0.55, 0.78], h0: "punho", h1: "punho", tu: 0.45, tears: 0, ...o }]]]);
/** o morro na cena: `cres` 0..1 (0,06 = uma unha no horizonte; 1 = inteiro, tapa a lua) */
export const morroW = (cres: number, em: V3 = SENTADO_EM): World => ({ pos: [em[0], em[1] - 3 * (1 - cres), em[2]], ry: RY_COSTAS, k: KGIG * cres });

const COPAS = ["#3f9f5a", "#57b45f", "#2f8a5a", "#e8983a", "#d9742c", "#7cc060"];
const N_ARV = 90;
/** as árvores presas no corpo; `cai` = segundos desde que ele começou a se levantar (< 0 = no lugar) */
const Mato: React.FC<{ d: Def; s: S; cai: number; quantas?: number }> = ({ d, s, cai, quantas = N_ARV }) => { const m = React.useMemo(() => { const q = new THREE.InstancedMesh(copaG(), toonM("#ffffff", "soft"), N_ARV), c = new THREE.Color(); for (let i = 0; i < N_ARV; i++) q.setColorAt(i, c.set(COPAS[i % COPAS.length])); q.frustumCulled = false; q.castShadow = true; return q; }, []);
  const j = solve(d, s.p, s.w), k = s.w.k ?? d.k, M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), eixo = j.neck.clone().sub(j.pel); let n = 0;
  for (let i = 0; i < quantas; i++) { const onde = i % 5; if (onde < 3) { const u = 0.12 + 0.86 * rnd(i * 3 + 1), a = PI + (rnd(i * 5 + 2) - 0.5) * 2.5, r = d.girth * (u < 0.55 ? 0.44 : 0.44 - 0.42 * (u - 0.55)) * 0.98; v.set(Math.sin(a) * r, 0, Math.cos(a) * r).applyQuaternion(j.qc).add(j.pel).addScaledVector(eixo, u); } else { const l = i % 2, u = rnd(i * 7 + 3); v.copy(j.sho[l]).lerp(j.elb[l], u).add(new THREE.Vector3((l ? 1 : -1) * d.aR * 0.7, d.aR * 0.85, -d.aR * 0.3).applyQuaternion(j.qc)); }
    v.applyMatrix4(j.root); const e = 0.02 * k * (0.55 + 0.7 * rnd(i * 11)), at = rnd(i * 13) * 1.6, c = cai - at; if (c > 0) { v.y -= 0.5 * 26 * c * c; v.x += (rnd(i * 17) - 0.5) * 6 * c; v.z += (rnd(i * 19) - 0.5) * 6 * c; if (v.y < s.w.pos[1] - 6 || c > 3.4) continue; } q.setFromAxisAngle(Y, i); if (c > 0) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0.3).normalize(), c * 1.4)); m.setMatrixAt(n, M.compose(v, q, new THREE.Vector3(e, e, e))); if (m.instanceColor) m.setColorAt(n, new THREE.Color(COPAS[i % COPAS.length])); n++; }
  m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; return <primitive object={m} dispose={null} />; };
/** casinhas com a luz acesa, na barra do moletom: dão o tamanho */
const Casinhas: React.FC<{ d: Def; s: S; n?: number }> = ({ d, s, n = 7 }) => { const j = solve(d, s.p, s.w), k = s.w.k ?? d.k, e = 0.055 * k; return <Traco.Provider value={0.0022 * k}>{Array.from({ length: n }, (_, i) => { const a = PI + (i / (n - 1) - 0.5) * 2.1, r = d.girth * 0.455, v = new THREE.Vector3(Math.sin(a) * r, 0.02 + 0.03 * rnd(i), Math.cos(a) * r).applyQuaternion(j.qp).add(j.pel).applyMatrix4(j.root); return <group key={i} position={[v.x, v.y, v.z]} rotation={[0, i * 1.3, 0]} scale={e}><TM geo={CASA} c={["#ffe2ad", "#ffc4a8", "#d8f0ff"][i % 3]} p={[0, 0.3, 0]} s={[0.7, 0.6, 0.6]} /><TM geo={GEO.cone} c="#e8694a" p={[0, 0.8, 0]} s={[1.1, 0.5, 1.0]} />{[-0.18, 0.18].map((x) => [1, -1].map((z) => <mesh key={`${x}${z}`} position={[x, 0.32, z * 0.305]} rotation={[0, z < 0 ? PI : 0, 0]}><planeGeometry args={[0.18, 0.22]} /><meshBasicMaterial color="#ffd86a" toneMapped={false} /></mesh>))}</group>; })}</Traco.Provider>; };
const CASA = new THREE.BoxGeometry(1, 1, 1);
/** o gigante. `at` = pose e lugar no relógio do filme; `cai` = segundos desde que se levantou (árvores caindo); `mato` 0 tira tudo */
export const Gigante: React.FC<{ c: Ctx; cam: V3; at: At; d?: Def; cai?: number; mato?: number; casas?: number; q?: number; lod?: 0 | 1 | 2; /** 0 = sem respirar nem piscar sozinho (há alguém preso nele) */ vida?: number; /** o morro do fundo (cenas 4 a 9) continua como era: de costas, sem revelar nada */ morro?: boolean }> = ({ c, cam, at, d = GIG, cai = -1, mato = 1, casas = 7, q = 1600, lod = 0, vida = 1, morro }) => { if (arte2() && !morro && !(globalThis as any).__gigVelho) return <GiganteArte {...{ c, cam, at, d, cai, mato, casas, q, lod, vida }} />; const s = at(c.t); return <><Vivo d={d} at={at} t={c.t} t0={c.t - c.tt} cam={cam} q={q} seed={9} lod={lod} semMola ol={0.6} vida={vida} />{mato > 0 ? <Mato d={d} s={s} cai={cai} quantas={Math.round(N_ARV * cl(mato))} /> : null}{casas > 0 && cai < 2.5 ? <Casinhas d={d} s={s} n={casas} /> : null}</>; };
/** o morro parado, para aparecer no fundo de qualquer plano da cidade */
export const Morro8: React.FC<{ c: Ctx; cam: V3; cres: number; em?: V3 }> = ({ c, cam, cres, em }) => <Gigante c={c} cam={cam} at={() => ({ p: ENCOLHIDO({ br: 0.05 * Math.sin(c.t * 0.8) }), w: morroW(cres, em) })} q={400} lod={1} morro casas={cres > 0.4 ? 7 : 0} mato={cres > 0.15 ? 1 : 0.4} />;
void sm;
