// Lote 6 · ferramentas dos planos das cenas 23 e 24: quem está em cena (com a roupa certa), mundo do parque e cabeça de quem está deitado.
import React from "react";
import * as THREE from "three";
import { F, Pose, PoseP, World, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { V3 } from "./num";
import { Cam, Saida, Vivo } from "./palco";
import { At, P0 } from "./util-l2";
import { Gente } from "./coisas-l2";
import { BolsoLia, Curativo, KHE, KL, LIAD } from "./cena22b";
import { MARGEM } from "./lugar-parque";

export const GY = 0.12, LY = MARGEM;
/** saída de fora: sol de propaganda */
export const S = (cam: Cam, luz: React.ReactNode, nos: React.ReactNode, o: Partial<Saida> = {}): Saida => ({ cam, luz, nos, ao: 0.07, boke: 1.5, faixa: 1.4, vin: 0.26, contraste: 0.04, sat: 0.12, ...o });
/** luz de frente, da câmera até quem está em `alvo`: devolve o branco aos rostos na sombra da nuvem e o fundo continua escuro */
export const Frente: React.FC<{ cam: Cam; alvo: V3; k?: number }> = ({ cam, alvo, k = 0.8 }) => <pointLight position={cam.p} color="#fff1dc" intensity={k} distance={2.2 * Math.hypot(cam.p[0] - alvo[0], cam.p[1] - alvo[1], cam.p[2] - alvo[2])} decay={0} />;
export const G = (x: number, y: number, z: number, ry: number, o: Partial<World> = {}): World => ({ pos: [x, y, z], ry, ...o });
type Q = { at: At; t: number; t0?: number; cam: V3; q?: number; vida?: number; diz?: [number, number]; cabeca?: React.ReactNode; mao0?: React.ReactNode; mao1?: React.ReactNode };
/** a Lia de fora: suéter rosa, dois laços, bolso com anéis e curativos */
export const LiaD: React.FC<Q & { aneis?: number }> = ({ at, aneis = 1, vida = 0.5, q = 896, t0 = 0, mao0, mao1, ...r }) => <Gente {...r} d={LIAD} t0={t0} q={q} vida={vida} seed={6} at={(u) => { const s = at(u); return { p: s.p, w: { k: KL, ...s.w } }; }} mao0={<><Curativo />{mao0}</>} mao1={<><Curativo />{mao1}</>} corpo={(j) => <BolsoLia j={j} aneis={aneis} />} />;
export const He: React.FC<Q> = ({ at, vida = 1, q = 896, t0 = 0, ...r }) => <Vivo {...r} d={HEROI} t0={t0} q={q} vida={vida} seed={1} at={(u) => { const s = at(u); return { p: s.p, w: { k: KHE, ...s.w } }; }} />;
/** np/ny/nr para a cabeça olhar para `dir` (mundo) com o alto em `up`, quando o corpo foi girado por `ry` e tombado por `fx` */
export const cabe = (ry: number, fx: number, dir: V3, up: V3 = [0, 1, 0]): PoseP => { const z = new THREE.Vector3(...dir).normalize(), y = new THREE.Vector3(...up); y.addScaledVector(z, -y.dot(z)).normalize(); const x = new THREE.Vector3().crossVectors(y, z), R = new THREE.Matrix4().makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationX(fx)).invert().multiply(new THREE.Matrix4().makeBasis(x, y, z)), e = new THREE.Euler().setFromRotationMatrix(R, "YXZ"); return { np: e.x, ny: e.y, nr: -e.z }; };
/** mãos dos dois lados de um objeto em `C`, para quem está virado para `ry` */
export const dois = (C: V3, ry: number, ab = 0.17, dy = -0.03, peso = 1): Partial<World> => ({ w0: [[C[0] - ab * Math.cos(ry), C[1] + dy, C[2] + ab * Math.sin(ry)], peso], w1: [[C[0] + ab * Math.cos(ry), C[1] + dy, C[2] - ab * Math.sin(ry)], peso] });
/** de barriga no chão em cima da margem: quadril em `pos`, cabeça para onde aponta `ry`, rosto para `dir` */
export const deitada = (o: PoseP[], pos: V3, ry: number, dir: V3, w: Partial<World> = {}): { p: Pose; w: World } => { const fx = 1.4; return { p: { ...P0(...o, cabe(ry, fx, dir)), fx, y: -0.2, p0: 1.1, p1: 1.1 } as Pose, w: { pos, ry, k: KL, ...w } }; };
export const cabecaDe = (k: number, s: { p: Pose; w: World }, d = LIAD): V3 => { const j = solve(d, s.p, { k, ...s.w }), h = j.head.clone().applyMatrix4(j.root); return [h.x, h.y, h.z]; };
void F;
