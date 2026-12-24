// ESTADO DA ROUPA (arte 2): a mesma peça molhada, pintada, desbotada ou suja, sem desenhar de novo.
//   roupa2: emEstado(MOLETOM, MOLHADO)   ·   emEstado(MOLETOM, tinta("#2f6fe0", 0.55))   ·   emEstado(MOLETOM, desbotado(0.6))
// Vale para toda peça que pinta com `par` e veste com `veste` (moletom, pijama, turma, moradores, rua). O desenho sai pronto e o estado passa por cima.
import React from "react";
import * as THREE from "three";
import type { G } from "../../paint";
import { ell } from "../../paint";
import { rnd } from "../../v4/num";
import { GEO } from "../../v4/malha";
import { mat } from "../materia";
import type { Roupa2, SobreP } from "./Corpo";

export type Estado = { /** nome único: entra na chave da textura */ k: string; /** pinta por cima da cor. `parte` = corpo, manga, bolso, perna ou gola */ cor?: (g: G, w: number, h: number, parte: string, chave: string) => void; /** peça sem desenho */ tom?: (c: string) => string; /** mexe no material */ mat?: (m: THREE.MeshPhysicalMaterial) => void; /** mexe no caimento */ cai?: (r: Roupa2) => Partial<Roupa2>; Mais?: React.FC<SobreP> };
let atual: Estado | null = null;
export const estado = () => atual;
export const sufixo = () => (atual ? `|${atual.k}` : "");
const dentro = <T,>(e: Estado, f: () => T): T => { const a = atual; atual = e; try { return f(); } finally { atual = a; } };
const feitas = new Map<string, Roupa2>(), nomes = new WeakMap<object, number>(); let n = 0;
const num = (o: object) => { let i = nomes.get(o); if (i === undefined) nomes.set(o, (i = n++)); return i; };
export const emEstado = (r: Roupa2, e: Estado): Roupa2 => { const k = `${num(r)}|${e.k}`; let q = feitas.get(k); if (q) return q; const f = <A extends unknown[], T>(x: ((...a: A) => T) | undefined) => x && ((...a: A) => acaba(e, dentro(e, () => x(...a)))), S = r.Sobre as ((p: SobreP) => React.ReactNode) | undefined, Go = r.Gola as ((p: any) => React.ReactNode) | undefined, M = e.Mais;
  q = { ...r, ...e.cai?.(r), blusa: f(r.blusa), manga: f(r.manga), perna: f(r.perna), punho: f(r.punho), barra: f(r.barra), Sobre: (p) => <>{S ? dentro(e, () => S(p)) : null}{M ? <M {...p} /> : null}</>, Gola: Go && ((p) => <>{dentro(e, () => Go(p))}</>) }; feitas.set(k, q); return q; };

/** dois ou mais estados na mesma roupa: `emEstado(MOLETOM, junta(tinta("#2f6fe0", 0.55), rasgado(1)))` */
export const junta = (...es: Estado[]): Estado => ({ k: es.map((e) => e.k).join("+"), cor: (...a) => es.forEach((e) => { a[0].save(); e.cor?.(...a); a[0].restore(); }), tom: (c) => es.reduce((x, e) => e.tom?.(x) ?? x, c), mat: (m) => es.forEach((e) => e.mat?.(m)), cai: (r) => es.reduce((x, e) => ({ ...x, ...e.cai?.({ ...r, ...x }) }), {} as Partial<Roupa2>), Mais: (p) => <>{es.map((e, i) => (e.Mais ? <e.Mais key={i} {...p} /> : null))}</> });

const mist = (c: string, d: string, k: number) => `#${new THREE.Color(c).lerp(new THREE.Color(d), k).getHexString()}`;
/** que parte do corpo é aquele desenho, pela chave dele */
export const parte = (k: string) => (/bolso|boca|bolsa/.test(k) ? "bolso" : /manga|camisam|-m[cz]?$/.test(k) ? "manga" : /calca|calcao|perna|jeans|-p\d$/.test(k) ? "perna" : /corpo|tronco|blusa|colete|paleto|bolero|saia|avental|camisa|zip|-b$/.test(k) ? "corpo" : "gola");
/** textura pintada sob um estado: o material dela é só dela e pode ganhar o acabamento (brilho de água, tinta) */
const DELE = new WeakSet<object>(), ACABADO = new WeakSet<object>();
/** pinta o desenho e, por cima, o estado da vez. Todo ateliê de textura (`par`, `dois`, `dupla`, `pano`) passa por aqui */
export const comEstado = (k: string, w: number, h: number, f: (g: G) => void, faz: (sufixo: string, f: (g: G) => void) => THREE.Texture): THREE.Texture => { const e = atual; if (!e) return faz("", f); const t = faz(`|${e.k}`, (g) => { f(g); if (e.cor) { g.setLineDash([]); e.cor(g, w, h, parte(k), k); } }); DELE.add(t); return t; };
/** `veste` já dá o acabamento sozinho: marca para não dar duas vezes */
export const acabado = (m: object) => { ACABADO.add(m); };
const acaba = <T,>(e: Estado, m: T): T => { const x = m as any; if (e.mat && x?.isMeshPhysicalMaterial && x.map && DELE.has(x.map) && !ACABADO.has(x)) { ACABADO.add(x); e.mat(x); } return m; };
/** beirada que escorre: de um lado ao outro do desenho, na altura `y` (cima = −h/2), com línguas compridas */
const escorre = (g: G, w: number, h: number, y: number, s: number, lingua = 0.2) => { g.beginPath(); g.moveTo(-w / 2, -h / 2); const n = Math.max(8, Math.round((w / h) * 11)); g.lineTo(-w / 2, y); for (let i = 0; i < n; i++) { const x0 = -w / 2 + (i / n) * w, x1 = x0 + w / n, m = (x0 + x1) / 2, L = lingua * h * rnd(i * 7 + s) ** 2.2; g.bezierCurveTo(x0 + 0.18 * (x1 - x0), y + L * 0.2, m - 0.3 * (x1 - x0), y + L, m, y + L); g.bezierCurveTo(m + 0.3 * (x1 - x0), y + L, x1 - 0.18 * (x1 - x0), y + L * 0.2, x1, y); } g.lineTo(w / 2, -h / 2); g.closePath(); };

/** manga e perna são desenhadas de cabeça para baixo (o ombro e o quadril ficam em +y); aqui «cima» é sempre o lado da cabeça */
const deCima = (g: G, p: string, chao: boolean) => { if ((p === "manga" || p === "perna") !== chao) g.scale(1, -1); };
/** pingo que se forma na barra, estica e cai (6 por volta do corpo) */
const Pinga: React.FC<SobreP & { c?: string }> = ({ tronco: q, t, lod, c = "#bfe4ff" }) => (lod > 1 ? null : <>{Array.from({ length: 6 }, (_, i) => { const T = 1.3 + rnd(i * 5), v = ((t + rnd(i) * 9) / T) % 1, e = q.em(0, -0.4 + 0.16 * i + 0.05 * rnd(i * 3), 0.012), cai = Math.max(0, v - 0.55) / 0.45; return <mesh key={i} geometry={GEO.mecha} material={mat("vidro", c, { m: 0.1 })} position={[e.p.x, e.p.y - 0.09 - 0.75 * cai * cai, e.p.z]} scale={[0.02 * Math.min(1, v * 2.4), 0.034 * Math.min(1, v * 2) * (1 + 0.5 * cai), 0.02 * Math.min(1, v * 2.4)]} />; })}</>);
/** encharcado: cor funda, pano pesado e colado, brilho de água, pingo na barra; o ombro já começou a secar */
export const MOLHADO: Estado = { k: "molhado", tom: (c) => mist(c, "#0c2038", 0.3), cor: (g, w, h, p) => { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "#a3bccb"; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = "rgba(120,150,176,0.5)"; escorre(g, w, h, h * 0.1, 3 + p.length, 0.3); g.save(); g.scale(1, -1); g.fill(); g.restore(); g.globalCompositeOperation = "source-over"; for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(214,240,255,0.34)"; g.beginPath(); const r = 0.003 + 0.006 * rnd(i); ell(g, (rnd(i * 7) - 0.5) * w, (rnd(i * 11) - 0.5) * h, r, r * 1.7); g.fill(); } g.restore(); },
  mat: (m) => { m.roughness *= 0.62; m.sheen = 0; m.clearcoat = 0.5; m.clearcoatRoughness = 0.32; }, cai: (r) => ({ g: (r.g ?? 1) * 0.72, folga: [(r.folga?.[0] ?? 1.1) * 0.94, (r.folga?.[1] ?? 1.1) * 0.93], dobra: (r.dobra ?? [1, 1, 1]).map((x) => x * 1.12) as [number, number, number] }), Mais: Pinga };
/** balde de tinta na cabeça: cobre de cima até `ate` do tronco (0 = barra, 1 = gola) e escorre; embaixo, respingo */
export const tinta = (c: string, ate = 0.5): Estado => ({ k: `tinta${c}${ate}`, cor: (g, w, h, p) => { const y = p === "corpo" ? h * (0.5 - ate) : p === "manga" ? h * (0.5 - ate * 1.15) : p === "bolso" ? h * (ate > 0.6 ? 0.4 : -0.42) : p === "perna" ? -h : h; const pinta = () => { g.fillStyle = c; g.fill(); }; g.save(); deCima(g, p, false); if (y > -h * 0.49) { escorre(g, w, h, Math.min(y, h * 0.5), 5 + p.length, 0.34); g.save(); g.shadowColor = "rgba(10,14,50,0.55)"; g.shadowBlur = 9; g.shadowOffsetY = 4; pinta(); g.restore(); g.save(); g.clip(); g.fillStyle = "rgba(255,255,255,0.2)"; for (let i = 0; i < 26; i++) { g.beginPath(); ell(g, (rnd(i * 3) - 0.5) * w, -h / 2 + rnd(i * 5) * (y + h / 2), 0.006 + 0.02 * rnd(i), 0.03 + 0.07 * rnd(i * 9)); g.fill(); } g.restore(); }
    g.restore(); g.fillStyle = c; for (let i = 0; i < 40; i++) { const r = 0.004 + 0.016 * rnd(i * 3) ** 3; g.beginPath(); ell(g, (rnd(i * 7 + 2) - 0.5) * w, (rnd(i * 11 + 1) - 0.5) * h, r, r * (1 + 0.5 * rnd(i))); g.fill(); } }, mat: (m) => { m.sheen *= 0.3; m.roughness *= 0.8; m.clearcoat = 0.22; m.clearcoatRoughness = 0.3; } });
/** a cor indo embora: 0 = de sempre, 1 = branco sujo. Anda em 8 degraus (cada um é uma textura) */
export const desbotado = (k: number): Estado => { const q = Math.round(Math.max(0, Math.min(1, k)) * 8) / 8; return { k: `desb${q}`, tom: (c) => mist(c, "#f1ede2", q * 0.88), cor: (g, w, h) => { if (!q) return; g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${q * 0.6})`; g.fillRect(-w / 2, -h / 2, w, h); g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(241,237,226,${q * 0.8})`; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); } }; };
/** barro: sobe da barra em mancha grossa que secou nas beiradas */
export const BARRO: Estado = { k: "barro", cor: (g, w, h, p) => { if (p === "gola") return; g.save(); deCima(g, p, true); const y0 = { corpo: -0.2, bolso: -0.05, manga: -0.36, perna: 0.12 }[p] ?? -0.4; for (const [y, c, s] of [[y0, "rgba(126,88,52,0.85)", 1], [y0 - 0.1, "rgba(96,64,36,0.9)", 9]] as [number, string, number][]) { g.fillStyle = c; escorre(g, w, h, y * h, s + p.length, 0.24); g.fill(); } g.restore(); for (let i = 0; i < 46; i++) { g.fillStyle = i % 3 ? "rgba(108,72,42,0.9)" : "rgba(150,108,66,0.9)"; const r = 0.004 + 0.02 * rnd(i * 3) ** 2; g.beginPath(); ell(g, (rnd(i * 7 + 2) - 0.5) * w, (rnd(i * 11 + 1) - 0.5) * h, r, r * 0.8); g.fill(); } }, mat: (m) => { m.sheen *= 0.4; } };
