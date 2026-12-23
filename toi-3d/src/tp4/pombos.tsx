// OS TRÊS POMBOS: o Amanhã (azul-claro, crista para a frente, sempre saindo), o Hoje (cinza-azul, reto) e o Ontem (lilás, gordo, virado para trás, meio segundo atrasado em tudo).
import React from "react";
import { GEO, Seg, TM } from "../v4/malha";
import { V3, cl, mix, sm } from "../v4/num";
import { voz } from "../v4/palco";
import { Ave, AveDef, POMBO } from "./bichos";
import type { Cara } from "./rosto-bicho";
import { Tf, T, silabas } from "./tempo";

export const AMANHA: AveDef = { ...POMBO, id: "amanha", c: "#86c4f2", d: "#4f95cf", barriga: "#dff1ff", asa: "#5fa6e0", crista: "#ffb52e", pescoco: "#ffd76a", gordo: 0.9 };
export const HOJE: AveDef = { ...POMBO, id: "hoje" };
export const ONTEM: AveDef = { ...POMBO, id: "ontem", c: "#b3a0d2", d: "#8571ad", barriga: "#e6dcf5", asa: "#9a86c2", crista: "#e6dcf5", pescoco: "#e88fb8", gordo: 1.18, iris: ["#7a3a1a", "#e0a050"] };
export const POMBA: AveDef = { ...POMBO, id: "pomba", c: "#ffd3df", d: "#e79ab2", barriga: "#fff3f6", asa: "#f3b3c6", crista: "#ff7fa6", pescoco: "#fff3f6" };
export const TRES = [AMANHA, HOJE, ONTEM] as const;
/** 0..1: bico abrindo com as sílabas da frase (e com a força da voz, quando ela existe) */
export const bico = (t: number, ...ids: string[]): number => { let m = 0; for (const id of ids) { if (t < T(id) - 0.05 || t > Tf(id) + 0.1) continue; for (const s of silabas(id)) if (t >= s) m = Math.max(m, Math.exp(-(t - s) * 7) * sm(0, 0.05, t - s)); m = Math.max(m, 0.9 * voz(t)); } return Math.min(1, m * 1.1); };
export type PomboP = { /** 0 Amanhã, 1 Hoje, 2 Ontem */ i: 0 | 1 | 2; p: V3; ry?: number; s?: number; t: number; f?: Cara; /** cabeça: + baixa, + vira (dela), tomba */ cab?: V3; asas?: [number, number]; tapa?: number; bate?: number; /** inclina o corpo todo */ incl?: number; seed?: number; /** 0..1: anda aos pulinhos */ pula?: number };
/** um pombo com o jeito do nome dele */
export const Pombo: React.FC<PomboP> = ({ i, p, ry = 0, s = 0.24, t, f = {}, cab = [0, 0, 0], asas = [0, 0], incl = 0, pula = 0, ...r }) => { const J = [{ inc: 0.2, c: [0.0, 0, 0] as V3 }, { inc: 0, c: [0, 0, 0] as V3 }, { inc: -0.1, c: [0.02, 0.0, 0.06] as V3 }][i], h = 0.05 * s * Math.sin(t * 3.1 + i * 2), y = pula * s * 0.35 * Math.abs(Math.sin(t * 9)); return <group position={[p[0], p[1] + y, p[2]]} rotation={[0, ry, 0]}><group rotation={[J.inc + incl, 0, 0]}><Ave e={TRES[i]} s={s} t={t} f={{ sorri: 0.2, ...f }} cab={[cab[0] + J.c[0] - (J.inc + incl) * 0.8 + 0.03 * Math.sin(t * 1.9 + i), cab[1] + J.c[1], cab[2] + J.c[2]]} asas={asas} seed={i * 1.7} {...r} p={[0, h * 0.1, 0]} /></group></group>; };
/** voando: asas abertas batendo, pés para trás. `v` = direção (ry) */
export const Voa: React.FC<{ i?: 0 | 1 | 2; e?: AveDef; p: V3; ry?: number; s?: number; t: number; f?: Cara; incl?: number; cab?: V3; plana?: number }> = ({ i = 1, e, p, ry = 0, s = 0.24, t, f = {}, incl = 0.6, cab = [0, 0, 0], plana = 0 }) => <group position={[p[0], p[1] + 0.12 * s * Math.sin(t * 24) * (1 - plana), p[2]]} rotation={[0, ry, 0]}><group rotation={[incl, 0, 0]}><Ave e={e ?? TRES[i]} s={s} t={t} f={f} cab={[cab[0] - incl * 0.9, cab[1], cab[2]]} asas={[0.72, 0.72]} bate={(1 - plana) * 1.6} /></group></group>;
/** pena que cai balançando; `u` 0..1 da queda */
export const Pena: React.FC<{ de: V3; a: V3; u: number; s?: number; c?: string }> = ({ de, a, u, s = 0.1, c = "#8f9fce" }) => { const k = cl(u), b = Math.sin(k * 11) * (1 - k); return <group position={[mix(de[0], a[0], k) + 0.16 * b, mix(de[1], a[1], k), mix(de[2], a[2], k)]} rotation={[0.3, 0.4 * b, 1.35 + 0.9 * b]} scale={s}><TM geo={GEO.mecha} c={c} s={[0.42, 1.5, 0.1]} ol={0.8} /><Seg a={[0, -0.85, 0.03]} b={[0, 0.5, 0.05]} r={0.025} c="#ffffff" noOl /></group>; };
