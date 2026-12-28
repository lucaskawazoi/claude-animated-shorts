// Atuação da v4: a pose é um registro só de números (corpo, mãos, pés, rosto); `seq` interpola entre poses com curvas de desenho
// animado e ATRASO por parte (olho e cabeça antes, tronco depois, mão por último); `solve` resolve joelho, cotovelo e coluna.
// Unidades do boneco: raio da cabeça 0,5. Raiz no CHÃO, y para cima, frente = +z. Lado 0 = esquerda da tela (−x), 1 = direita (+x).
import type React from "react";
import * as THREE from "three";
import { V3, Ease, cl, mix, ease, ns, PI, sm } from "./num";
import { Face, FACE0, FaceDef } from "./rosto";

export type Hand = "solta" | "aberta" | "punho" | "aponta" | "joia" | "pinca";
export type Pose = Face & {
  /** tudo sobe/anda (pulo, tranco) */ x: number; y: number; z: number;
  /** agacha 0..1; quadril sobe/desce sem tirar o pé do chão */ ag: number; bob: number; hx: number; hz: number;
  /** estica (+) ou achata (−) o corpo */ sq: number;
  /** inclina o corpo com o pé plantado: para a frente, para o lado (+ = direita da tela) */ pit: number; rol: number;
  /** gira tudo em volta do quadril: cambalhota (para a frente) e estrela (lado) */ fx: number; fz: number;
  /** giro do corpo no eixo vertical */ yaw: number;
  /** quadril e peito: pitch (+ frente), yaw, roll (+ direita da tela) */ pp: number; py: number; pr: number; cp: number; cy: number; cr: number;
  /** ombros sobem, pescoço estica, respiração */ sh: number; nk: number; br: number;
  /** cabeça (em relação ao mundo do corpo): + baixa, + vira para a direita da tela, + tomba para a direita da tela; achata */ np: number; ny: number; nr: number; hs: number;
  /** mão: [para fora, para cima, para a frente] a partir do ombro, em braços (1 = esticado); cotovelo; giro do punho */ m0: V3; m1: V3; e0: number; e1: number; w0: number; w1: number;
  h0: Hand; h1: Hand;
  /** pé: deslocamento [para fora, para cima, para a frente] em pernas (1 = perna); ponta para baixo; ponta para fora; joelho para fora */ f0: V3; f1: V3; p0: number; p1: number; t0: number; t1: number; k0: number; k1: number;
  /** topete/cabelo extra */ tu: number;
};
export type PoseP = Partial<Pose>;
export const REST: Pose = { ...FACE0, x: 0, y: 0, z: 0, ag: 0.05, bob: 0, hx: 0, hz: 0, sq: 0, pit: 0, rol: 0, fx: 0, fz: 0, yaw: 0, pp: 0, py: 0, pr: 0, cp: 0, cy: 0, cr: 0, sh: 0, nk: 0, br: 0,
  np: 0, ny: 0, nr: 0, hs: 0, m0: [0.16, -0.95, 0.08], m1: [0.16, -0.95, 0.08], e0: 0, e1: 0, w0: 0, w1: 0, h0: "solta", h1: "solta",
  f0: [0.02, 0, 0], f1: [0.02, 0, 0], p0: 0, p1: 0, t0: 0.18, t1: 0.18, k0: 0.1, k1: 0.1, tu: 0 };

// ---------------- mãos prontas (alvo por braço) ----------------
export const M: Record<string, V3> = {
  baixo: [0.16, -0.95, 0.08], quadril: [0.3, -0.62, 0.14], cruz: [-0.7, -0.4, 0.46], cruzB: [-0.6, -0.5, 0.56], alto: [0.32, 0.92, 0.06], altoV: [0.62, 0.74, 0.04], aviao: [0.98, 0.12, 0.06], queixo: [-0.26, 0.12, 0.55],
  peito: [-0.34, -0.3, 0.52], frente: [0.02, -0.05, 0.96], lado: [0.97, -0.02, 0.18], cabeca: [-0.2, 0.86, 0.3], nuca: [0.18, 0.72, -0.2], cara: [-0.32, 0.46, 0.58], aceno: [0.52, 0.72, 0.18], segura: [-0.34, -0.42, 0.62],
  ombros: [0.55, -0.4, 0.42], boca: [-0.36, 0.42, 0.62], barriga: [-0.3, -0.58, 0.5], tras: [0.05, -0.7, -0.5], redea: [0.3, 0.1, 0.62], olhos: [-0.3, 0.6, 0.5],
};
const both = (m: V3, h: Hand = "solta"): PoseP => ({ m0: m, m1: m, h0: h, h1: h });

// ---------------- caras prontas (só rosto; misturam com qualquer corpo) ----------------
export const F: Record<string, PoseP> = {
  neutro: { ...FACE0 },
  sorriso: { ...FACE0, mc: 0.9, mw: 0.62, b0: 0.12, b1: 0.12 },
  alegre: { ...FACE0, o0: 0, o1: 0, fe: 1, mo: 0.62, mc: 0.95, mw: 0.95, te: 0.55, b0: 0.45, b1: 0.45, a0: 0.1, a1: 0.1 },
  gargalha: { ...FACE0, o0: 0, o1: 0, fe: 1, mo: 1, mc: 1, mw: 1.05, te: 0.45, li: 0.9, b0: 0.6, b1: 0.6 },
  grito: { ...FACE0, o0: 1.15, o1: 1.15, mo: 1, mc: 0.5, mw: 0.95, te: 0.35, li: 1, b0: 0.8, b1: 0.8 },
  prosa: { ...FACE0, o0: 0.5, o1: 0.5, mc: 0.55, mw: 0.58, ms: 0.9, b0: -0.12, b1: 0.7, a1: -0.1, a0: -0.25, gx: 0.2, fg: 0 },
  sagaz: { ...FACE0, o0: 0.48, o1: 0.52, la: 0.22, mc: 0.6, mw: 0.62, ms: 0.9, fg: 1, b0: -0.25, b1: 0.6, a0: -0.4, a1: -0.15, lb: 0.15 },
  desconfia: { ...FACE0, o0: 0.42, o1: 0.78, lb: 0.35, mc: -0.25, mw: 0.4, ms: -0.5, b0: -0.5, b1: 0.45, a0: -0.35, a1: 0.05 },
  tedio: { ...FACE0, o0: 0.42, o1: 0.42, mc: -0.12, mw: 0.42, b0: -0.12, b1: -0.12, bags: 0.35 },
  murcha: { ...FACE0, o0: 0.62, o1: 0.62, la: -0.55, mc: -0.75, mw: 0.5, a0: 0.65, a1: 0.65, b0: 0.05, b1: 0.05, gy: -0.35 },
  triste: { ...FACE0, o0: 0.85, o1: 0.85, la: -0.4, mc: -0.9, mw: 0.45, a0: 0.8, a1: 0.8, b0: 0.2, b1: 0.2, tears: 0.45 },
  esperanca: { ...FACE0, o0: 1.18, o1: 1.18, es: 1.06, mc: 0.75, mw: 0.5, a0: 0.6, a1: 0.6, b0: 0.55, b1: 0.55 },
  // susto e pânico bonitos (Lucas, 24/12 4h02: «apenas o nojo deve ser feio»): olho grande com íris e boca pequena, nunca olho branco com pupila de ponto. Medida do TP2.
  susto: { ...FACE0, shk: 0.4, o0: 1.12, o1: 1.12, mo: 0.42, mr: 0.95, mc: -0.4, mw: 0.42, te: 0, b0: 1, b1: 1, a0: 0.45, a1: 0.45, sweat: 1 },
  espanto: { ...FACE0, o0: 1.28, o1: 1.28, es: 1.08, mo: 0.4, mr: 1, mw: 0.5, b0: 0.95, b1: 0.95, a0: 0.2, a1: 0.2 },
  panico: { ...FACE0, shk: 0.42, o0: 1.12, o1: 1.12, mo: 0.45, mc: -0.3, mw: 0.62, te: 0.3, b0: 0.9, b1: 0.9, a0: 0.75, a1: 0.75, sweat: 1 },
  nervoso: { ...FACE0, o0: 1.02, o1: 1.02, mv: 0.5, mw: 0.8, a0: 0.75, a1: 0.75, b0: 0.35, b1: 0.35, sweat: 0.8, gx: 0.3 },
  vergonha: { ...FACE0, o0: 0.95, o1: 0.95, gx: -0.7, gy: -0.4, mv: 0.7, mw: 0.35, a0: 0.6, a1: 0.6, b0: 0.2, b1: 0.2, blush: 1 },
  bravo: { ...FACE0, o0: 0.72, o1: 0.72, la: 0.9, mc: -0.6, mw: 0.55, a0: -0.95, a1: -0.95, b0: -0.55, b1: -0.55, line: 1 },
  furia: { ...FACE0, o0: 0.7, o1: 0.7, la: 1, mo: 0.55, te: 1, mc: -0.2, mw: 0.95, a0: -1.1, a1: -1.1, b0: -0.6, b1: -0.6, vein: 1, line: 1 },
  forca: { ...FACE0, o0: 0.55, o1: 0.55, la: 0.6, lb: 0.4, mo: 0.5, te: 1, mc: 0.15, mw: 0.95, a0: -0.8, a1: -0.8, b0: -0.45, b1: -0.45, line: 1 },
  forcaUm: { ...FACE0, o0: 0, o1: 0.7, fe: 0, la: 0.6, mo: 0.52, te: 1, mc: 0.1, ms: 0.4, mw: 0.92, a0: -0.9, a1: -0.7, b0: -0.7, b1: -0.3, line: 1 },
  determinado: { ...FACE0, o0: 0.82, o1: 0.82, la: 0.75, mc: 0.55, mw: 0.62, ms: 0.35, a0: -0.75, a1: -0.75, b0: -0.35, b1: -0.35 },
  fogo: { ...FACE0, o0: 0.86, o1: 0.86, la: 0.7, fire: 1, mo: 0.42, te: 1, mc: 0.75, mw: 0.85, a0: -0.8, a1: -0.8, b0: -0.35, b1: -0.35 },
  dormindo: { ...FACE0, o0: 0, o1: 0, fe: -1, mo: 0.16, mr: 0.8, mw: 0.4, b0: 0.05, b1: 0.05, a0: 0.15, a1: 0.15 },
  tonto: { ...FACE0, cv: 0.5, o0: 0.9, o1: 0.55, mv: 0.9, mw: 0.6, a0: 0.5, a1: 0.3, b0: 0.4, b1: -0.1, gx: -0.6, gy: 0.4 },
  dor: { ...FACE0, o0: 0, o1: 0, fe: 0, la: 0.9, mo: 0.6, te: 1, mc: -0.5, mw: 0.9, a0: 0.4, a1: 0.4, b0: -0.35, b1: -0.35, tears: 0, line: 1 },
  vesgo: { ...FACE0, cv: 1, o0: 1.1, o1: 1.1, mo: 0.18, mr: 0.7, mw: 0.42, a0: 0.4, a1: 0.4, b0: 0.6, b1: 0.6 },
  mentira: { ...FACE0, me: 1, mc: 0.6, mw: 0.6, gx: 0.45, b0: 0.45, b1: 0.45, a0: 0.15, a1: 0.15 },
  shh: { ...FACE0, o0: 0.55, o1: 0.62, la: 0.1, mo: 0.13, mr: 1, mw: 0.4, b0: 0.1, b1: 0.6 },
  fofo: { ...FACE0, o0: 1.25, o1: 1.25, es: 1.16, mc: 0.5, mw: 0.32, a0: 0.55, a1: 0.55, b0: 0.4, b1: 0.4, blush: 0.35, tears: 0.3 },
};
// ---------------- corpos prontos ----------------
export const B: Record<string, PoseP> = {
  pe: {}, quadril: { ...both(M.quadril, "punho"), cp: -0.06, e0: 0.5, e1: 0.5 }, cruz: { m0: M.cruz, m1: M.cruzB, h0: "punho", h1: "punho", cp: -0.03 },
  festa: { ...both(M.altoV, "punho"), cp: -0.12 }, festa1: { m0: M.alto, m1: M.quadril, h0: "punho", h1: "punho", cp: -0.08 }, aviao: { ...both(M.aviao, "aberta"), cp: -0.15 },
  aponta: { m1: M.frente, h1: "aponta" }, encolhe: { sh: 0.8, ag: 0.28, cp: 0.22, ...both(M.segura, "punho") }, ombros: { ...both(M.ombros, "aberta"), sh: 0.8, nr: 0.12 },
  murcho: { cp: 0.3, sh: -0.35, np: 0.35, ag: 0.12, ...both([0.05, -0.97, 0.14]) }, orgulho: { ...both(M.quadril, "punho"), cp: -0.2, np: -0.16, sh: 0.2 }, susto: { ...both([0.62, 0.1, 0.35], "aberta"), cp: -0.2, ag: 0, sh: 0.5 },
  maoCabeca: { ...both(M.cabeca, "aberta"), cp: 0.08, sh: 0.3 },
};

// ---------------- interpolação ----------------
const FACE_K = new Set(Object.keys(FACE0));
const HEAD_K = new Set(["np", "ny", "nr", "hs", "nk"]), ARM_K = new Set(["m0", "m1", "e0", "e1", "w0", "w1", "h0", "h1"]), CHEST_K = new Set(["cp", "cy", "cr", "sh"]);
/** atraso por parte (s): olho e cara primeiro, cabeça logo depois, quadril, peito, mãos por último */
const LAG = (k: string) => (FACE_K.has(k) ? 0 : HEAD_K.has(k) ? 0.02 : ARM_K.has(k) ? (k.endsWith("1") ? 0.075 : 0.06) : CHEST_K.has(k) ? 0.04 : 0.03);
export type Key = [number, PoseP | PoseP[], number?, Ease?];
export const P = (...ps: PoseP[]): PoseP => Object.assign({}, ...ps);
/** sequência de poses: [instante, pose, duração da passagem, curva]. Cada pose herda da anterior o que não disser. */
export const seq = (t: number, keys: Key[], base: PoseP = {}): Pose => {
  const full: Pose[] = []; let cur: Pose = { ...REST, ...base };
  for (const [, p] of keys) { cur = { ...cur, ...(Array.isArray(p) ? P(...p) : p) }; full.push(cur); }
  const out: any = { ...full[0] }, ks = Object.keys(REST) as (keyof Pose)[];
  for (const k of ks) {
    const tt = t - LAG(k as string); let i = 0; while (i + 1 < keys.length && tt >= keys[i + 1][0]) i++;
    if (i === 0) { out[k] = full[0][k]; continue; }
    // nenhuma cara muda seca: rosto em 3 quadros no mínimo; careta (`ct`, `cf`) em 5
    // (e, em passagem curta, sem o tranco do "back": ele dava 90% da mudança no 1º quadro; achado do TP7)
    const cara = k === "ct" || k === "cf", ritmo = (j: number) => { const [at, , d0 = 0.22, e0 = "back"] = keys[j], dur = cara && full[j].ct !== full[j - 1].ct ? Math.max(d0, 0.2) : FACE_K.has(k as string) ? Math.max(d0, 0.12) : d0; return { at, w: (x: number) => ease((cara || (FACE_K.has(k as string) && dur <= 0.16) ? "io" : e0) as Ease, (x - at) / dur) }; }, agora = ritmo(i), at = agora.at, w = agora.w(tt);
    const troca = cara && !!full[i].ct && !!full[i - 1].ct && full[i].ct !== full[i - 1].ct; // de uma careta para outra: fecha a 1ª e abre a 2ª
    if (k === "ct") { out[k] = troca ? (w < 0.5 ? full[i - 1].ct : full[i].ct) : w < 1 && !full[i].ct ? full[i - 1].ct : full[i].ct; continue; } // entra já no 1º quadro e só sai no último: quem anda é `cf`
    if (troca) { out[k] = Math.abs(1 - 2 * cl(w)); continue; }
    // de onde parte: o valor que a passagem anterior tinha neste instante (não pula se a pose foi interrompida)
    let from: any = full[i - 1][k];
    if (i >= 2) { const w2 = ritmo(i - 1).w(at); from = lerpK(full[i - 2][k], full[i - 1][k], w2); }
    out[k] = lerpK(from, full[i][k], w);
  }
  return out as Pose;
};
const lerpK = (a: any, b: any, w: number): any => (typeof a === "number" ? a + (b - a) * w : Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * w) : w > 0.5 ? b : a);
export const blend = (a: Pose, b: PoseP, w: number): Pose => { const o: any = { ...a }; for (const k of Object.keys(b)) o[k] = lerpK((a as any)[k], (b as any)[k], w); return o; };
/** soma pequenos deslocamentos numéricos (tranco, tremor) */
export const soma = (a: Pose, b: PoseP): Pose => { const o: any = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = typeof v === "number" ? (a as any)[k] + v : Array.isArray(v) ? (a as any)[k].map((x: number, i: number) => x + (v as number[])[i]) : v; return o; };

/** vida: respira, muda o peso, pisca, o olho pula de ponto em ponto. `a` = quanto (0 = estátua) */
export const viva = (p: Pose, t: number, seed = 0, a = 1): Pose => {
  if (a <= 0) return p;
  const o: Pose = { ...p }, s = seed * 3.7;
  o.br += 0.018 * a * Math.sin(t * 2.3 + s); o.cr += 0.018 * a * ns(t * 0.7, s); o.cy += 0.03 * a * ns(t * 0.6, s + 5); o.nr += 0.03 * a * ns(t * 0.8, s + 1); o.ny += 0.05 * a * ns(t * 0.55, s + 2); o.np += 0.022 * a * ns(t * 0.7, s + 3); o.hx += 0.02 * a * ns(t * 0.5, s + 4);
  o.m0 = [o.m0[0] + 0.02 * a * ns(t * 0.9, s + 6), o.m0[1] + 0.02 * a * Math.sin(t * 2.3 + s + 0.6), o.m0[2]]; o.m1 = [o.m1[0] + 0.02 * a * ns(t * 0.9, s + 7), o.m1[1] + 0.02 * a * Math.sin(t * 2.3 + s + 0.9), o.m1[2]];
  if (o.shk < 0.3 && (o.o0 > 0.2 || o.o1 > 0.2)) { // piscada de 3 quadros a cada 2,2–3,8 s; olhar com pulinhos
    const per = 2.2 + 1.6 * Math.abs(ns(seed * 9.1 + 0.5, 3)), ph = (t + s * 1.3) % per, b = ph < 0.13 ? 1 - Math.abs(ph / 0.13 - 0.5) * 2 : 0;
    if (b > 0) { const c = 1 - Math.min(1, b * 1.6); o.o0 *= c; o.o1 *= c; }
    const st = Math.floor(t * 1.4 + s); o.gx += 0.12 * a * (Math.abs(Math.sin(st * 12.9 + s)) - 0.5); o.gy += 0.08 * a * (Math.abs(Math.sin(st * 7.1 + s)) - 0.5);
  }
  /* grito e gargalhada parados mais de 1 s leem como foto (boca.tsx achou 70 planos no TP13): a boca bem aberta pulsa de leve, cada um no seu compasso */
  if (o.mo > 0.38) o.mo = Math.min(1, o.mo * (1 + a * sm(0.38, 0.5, o.mo) * (0.1 * Math.sin(t * 8.3 + s) + 0.07 * Math.sin(t * 13.1 + 2 * s))));
  return o;
};
/** fala: a boca abre pela energia da voz (0..1), por cima da cara */
export const fala = (p: Pose, v: number, forma = 0): Pose => { if (v < 0.04) return p; const m = cl(v * 1.15), ri = sm(0.2, 0.5, p.mc), abre = mix(1, sm(0.14, 0.32, v), ri); /* sorrindo e falando baixo, a fresta escura lia bigode (TP3): lábio fechado até a voz subir, e aí com dente */ return { ...p, mo: Math.max(p.mo * 0.4, (0.12 + (0.5 - 0.55 * Math.max(0, Math.sin(forma * 1.7)) * 0.35) * m) * abre), /* boca redonda E muito aberta batia no nariz num rosto grande (TP9, 25 s) */ mw: Math.max(p.mw, 0.42 + 0.3 * m) * (0.9 + 0.14 * Math.sin(forma)), mc: p.mc * (1 - 0.75 * m), /* boca estreita e triste falando virava fenda alta (TP4, TP6) */ mr: cl(p.mr + 0.35 * Math.max(0, Math.sin(forma * 1.7))), te: Math.max(p.te < 0.75 ? p.te : 0.3, 0.3 + 0.35 * ri), mv: 0, ms: p.ms * 0.5 }; };

// ---------------- locomoção ----------------
const TAU = PI * 2;
/** corrida: `ph` = fase (1 volta = 2 passos), `a` = amplitude. Joelho sobe, calcanhar volta, os dois pés saem do chão. */
export const corre = (ph: number, a = 1, o: { lean?: number; arm?: number; alto?: number } = {}): PoseP => {
  const L = (p: number): { f: V3; pt: number } => { const q = ((p % TAU) + TAU) % TAU, st = q < PI * 0.8;
    if (st) { const u = q / (PI * 0.8); return { f: [0, 0, a * mix(0.62, -0.72, u)], pt: mix(-0.28, 0.75, u * u) }; }
    const u = (q - PI * 0.8) / (TAU - PI * 0.8), k = Math.sin(u * PI); return { f: [0, a * (0.52 * k + 0.22 * Math.sin(u * PI * 0.9 + 0.2) * (1 - u)), a * mix(-0.72, 0.62, u * u * (3 - 2 * u)) + a * 0.16 * k], pt: mix(1.15, -0.3, u) }; };
  const A = L(ph), Bb = L(ph + PI), c = Math.cos(ph), up = Math.max(0, Math.sin(2 * ph + 0.35)), ar = o.arm ?? 1, al = o.alto ?? 1;
  return { f0: A.f, f1: Bb.f, p0: A.pt, p1: Bb.pt, t0: 0.04, t1: 0.04, k0: 0, k1: 0, y: 0.17 * a * al * up, bob: -0.09 * a * (1 - up), ag: 0.1, pit: o.lean ?? 0.2 * a, cp: 0.05, cy: 0.32 * a * c, py: -0.2 * a * c, cr: 0, np: 0,
    m0: [0.2, -0.42 + 0.16 * a * ar * -c, 0.12 - 0.62 * a * ar * c], m1: [0.2, -0.42 + 0.16 * a * ar * c, 0.12 + 0.62 * a * ar * c], h0: "punho", h1: "punho", sq: 0.05 * a * (up - 0.35), nr: 0.03 * a * Math.sin(ph) };
};
/** andar */
export const anda = (ph: number, a = 1): PoseP => {
  const L = (p: number): { f: V3; pt: number } => { const q = ((p % TAU) + TAU) % TAU; if (q < PI * 1.15) { const u = q / (PI * 1.15); return { f: [0, 0, a * mix(0.42, -0.42, u)], pt: mix(-0.22, 0.5, u ** 3) }; } const u = (q - PI * 1.15) / (TAU - PI * 1.15); return { f: [0, a * 0.2 * Math.sin(u * PI), a * mix(-0.42, 0.42, u * u * (3 - 2 * u))], pt: mix(0.6, -0.2, u) }; };
  const A = L(ph), Bb = L(ph + PI), c = Math.cos(ph);
  return { f0: A.f, f1: Bb.f, p0: A.pt, p1: Bb.pt, t0: 0.08, t1: 0.08, bob: 0.045 * a * Math.cos(2 * ph + PI), cy: 0.16 * a * c, py: -0.12 * a * c, pr: 0.05 * a * Math.sin(ph), m0: [0.16, -0.93, -0.32 * a * c], m1: [0.16, -0.93, 0.32 * a * c], nr: 0.03 * a * Math.sin(ph) };
};
/** pernas de desenho: redemoinho rápido no lugar (corrida de susto) */
export const redemoinho = (t: number, w = 34): PoseP => { const f = (p: number): V3 => [0, 0.28 + 0.28 * Math.sin(p), 0.5 * Math.cos(p)]; return { f0: f(t * w), f1: f(t * w + PI), p0: 0.4, p1: 0.4 }; };

// ---------------- esqueleto ----------------
/** peças que são só de uma pessoa: o esqueleto e a atuação continuam os de todos (`elenco/duda-corpo.tsx` é o modelo) */
export type Pessoa = { /** a roupa da arte 2 (pecas/roupa/Corpo.tsx) */ roupa2?: import("../pecas/roupa/Corpo").Roupa2; /** a blusa genérica da turma: quem ainda a usa veste o guarda-roupa da arte 2 */ comum?: Pessoa["blusa"]; /** ponto da pele para a direção (x, y, z), já deformado por sorriso e boca aberta */ forma?: (x: number, y: number, z: number, p: Pose, o: number[]) => void; /** de perfil, o rosto escorrega esse tanto (rad) para o lado da câmera, como no desenho à mão */ perfil?: number;
  Cabelo?: React.FC<{ sx: number; sz: number; tu: number; lod: number; p: Pose; /** quanto o topete gira para a câmera (rad) */ gira?: number; /** boné: tira, inclina, raio-x (0..1) */ semBone?: boolean; inc?: number; rx?: number }>; /** grossura da perna ao longo dela (u 0..1), multiplica */ perfilPerna?: (u: number) => number; /** roupa que sai do corpo (avental, saia, bolso cheio): quanto a mão para antes, por altura (0 quadril, 1 pescoço) */ folga?: (u: number) => number; Extras?: React.FC<{ d?: Def; p: Pose; lod: number; sx: number; sz: number; t: number; /** de que lado está a câmera (rad; 0 = de frente) */ az: number }>; Gola?: React.FC<{ p: Pose; lod: number; sx: number; sz: number }>; /** preso no peito; `r` = raio do corpo ali */ Peito?: React.FC<{ sx: number; sz: number; t: number; r: number; p?: Pose }>;
  /** comprimento da manga que muda com a chave do herói (vale mais que `Def.manga`) */ mangaDe?: () => number | undefined; Mao?: React.FC<{ h: Hand; s: number; k?: number; lod: number }>; Pe?: React.FC<{ d: Def; lod: number; i: number }>; Barra?: React.FC<{ r: number; /** 0 | 1: qual perna */ i?: number }>; blusa?: (d?: Def) => THREE.Material; manga?: (ponta?: boolean, d?: Def) => THREE.Material; punho?: (d?: Def) => THREE.Material; perna?: (i: number, d?: Def) => THREE.Material; prof?: number[]; ruga?: (u: number, dobra: number) => number };
export type Def = { pessoa?: Pessoa; id: string; k: number; ink: string; skin: string; leg: number; foot: number; torso: number; sh: number; hip: number; arm: number; aR: number; lR: number; girth: number; depth: number; prof?: number[]; neck: number; headK: number;
  /** o topete é desenhado por fora (preso na porta, esticado) */ semRaio?: boolean; top: string; topD: string; legs: string; shoe: string; shoeD: string; cord?: string; hood?: boolean; kind: "hoodie" | "sweater" | "jacket" | "shirt" | "dress" | "pj"; hair: string; hairC: string; hairD: string; capC?: string; capD?: string; band?: string; glasses?: "redondo" | "gatinho" | "escuro"; face: FaceDef; paint?: string; hand?: number; shorts?: boolean; /** comprimento da manga: 1 = no punho; 0,8 = cresceu e a manga ficou; 1,3 = só a ponta da mão aparece */ manga?: number; /** curativo no boné, onde ele bate nas portas */ remendo?: boolean; /** laço duplo no tênis */ nos?: boolean; /** chiquinhas em alturas e elásticos diferentes (fez sozinha) */ torta?: string; /** o fio verde solto no peito e o tubo de pasta no bolso */ segredos?: boolean; /** altura mínima da mão solta (unidades do boneco): braço comprido não arrasta a mão no chão */ maoMin?: number };
export type J = { pel: THREE.Vector3; neck: THREE.Vector3; head: THREE.Vector3; qp: THREE.Quaternion; qc: THREE.Quaternion; qh: THREE.Quaternion; sho: THREE.Vector3[]; elb: THREE.Vector3[]; wri: THREE.Vector3[]; hipJ: THREE.Vector3[]; kne: THREE.Vector3[]; ank: THREE.Vector3[]; root: THREE.Matrix4 };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const Q = (p: number, y: number, r: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(p, y, -r, "YXZ")); // roll + = tomba para a direita da tela
/** dois ossos até o alvo, com estica de borracha até 1,35 */
const ik2 = (S: THREE.Vector3, T: THREE.Vector3, a: number, b: number, pole: THREE.Vector3): [THREE.Vector3, THREE.Vector3] => {
  const d0 = T.clone().sub(S), L = d0.length() || 1e-4, max = (a + b) * 0.999; let A = a, Bb = b, end = T.clone();
  if (L > max) { const k = Math.min(1.35, L / max); A *= k; Bb *= k; if (L > max * 1.35) end = S.clone().add(d0.clone().multiplyScalar((max * 1.35) / L)); }
  const u = end.clone().sub(S), l = Math.max(Math.abs(A - Bb) + 1e-3, Math.min(u.length(), (A + Bb) * 0.9995)); u.normalize();
  const x = (A * A - Bb * Bb + l * l) / (2 * l), h = Math.sqrt(Math.max(0, A * A - x * x));
  const pn = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))); if (pn.lengthSq() < 1e-6) pn.set(0, 0, 1); pn.normalize();
  return [S.clone().add(u.clone().multiplyScalar(x)).add(pn.multiplyScalar(h)), end];
};
export type World = { pos: V3; ry?: number; k?: number; /** alvo da mão/pé no MUNDO (gruda em objeto), com peso */ w0?: [V3, number]; w1?: [V3, number]; wf0?: [V3, number]; wf1?: [V3, number]; /** polo do cotovelo no espaço do tronco e folga da mão para a frente: braço que cruza o corpo passa por cima dele, não por dentro (`scripts/mao-atravessa.tsx` acusa) */ pl0?: V3; pl1?: V3; mf0?: number; mf1?: number; /** comprimento do braço (1 = o do boneco): alvo perto demais dobra o braço para trás e o ombro vira uma bola solta */ al0?: number; al1?: number; /** 0..1 a palma vira para cima e encosta no que ele sustenta (viga, teto): dedos para fora, polegar na frente */ pa0?: number; pa1?: number };
export const solve = (d: Def, p: Pose, w: World): J => {
  const k = w.k ?? d.k, cH = d.foot + d.leg; // altura do quadril em pé
  const sy = 1 + p.sq, sx = 1 / Math.sqrt(Math.max(0.3, sy));
  const root = new THREE.Matrix4().makeTranslation(...w.pos).multiply(new THREE.Matrix4().makeRotationY((w.ry ?? 0) + p.yaw)).multiply(new THREE.Matrix4().makeScale(k, k, k))
    .multiply(new THREE.Matrix4().makeTranslation(p.x, p.y, p.z))
    .multiply(new THREE.Matrix4().makeTranslation(0, cH, 0)).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.fx, 0, -p.fz, "YXZ"))).multiply(new THREE.Matrix4().makeTranslation(0, -cH, 0))
    .multiply(new THREE.Matrix4().makeScale(sx, sy, sx));
  const tilt = Q(p.pit, 0, p.rol), qp = tilt.clone().multiply(Q(p.pp, p.py, p.pr)), qc = tilt.clone().multiply(Q(p.cp, p.cy, p.cr)), qh = Q(p.np, p.ny, p.nr);
  const pel = V(p.hx, d.foot + d.leg * (0.985 - 0.72 * p.ag) + p.bob * d.leg * 2, p.hz).applyQuaternion(tilt);
  const up = V(0, 1, 0), T = d.torso * (1 + p.br * 0.6), neck = pel.clone().add(up.clone().applyQuaternion(qp).multiplyScalar(T * 0.5)).add(up.clone().applyQuaternion(qc).multiplyScalar(T * 0.5));
  const head = neck.clone().add(up.clone().applyQuaternion(qc).multiplyScalar(0.02)).add(up.clone().applyQuaternion(qh).multiplyScalar(0.46 * d.headK + d.neck + p.nk));
  const inv = root.clone().invert(), sho: THREE.Vector3[] = [], elb: THREE.Vector3[] = [], wri: THREE.Vector3[] = [], hipJ: THREE.Vector3[] = [], kne: THREE.Vector3[] = [], ank: THREE.Vector3[] = [];
  for (const i of [0, 1]) {
    const s = i ? 1 : -1, m = i ? p.m1 : p.m0, e = i ? p.e1 : p.e0, wm = i ? w.w1 : w.w0;
    const S = neck.clone().add(V(s * d.sh, -0.175 * (d.torso / 0.78) + p.sh * 0.09, 0).applyQuaternion(qc));
    let H = S.clone().add(V(s * m[0], m[1], m[2]).multiplyScalar(d.arm).applyQuaternion(qc));
    if (d.maoMin && H.y < d.maoMin && Math.min(p.f0[1], p.f1[1]) < 0.2) H.y = d.maoMin;
    if (wm && wm[1] > 0) { const W = V(...wm[0]).applyMatrix4(inv); H = H.lerp(W, wm[1]); }
    const pl = i ? w.pl1 : w.pl0, mf = i ? w.mf1 : w.mf0, br = d.arm * 0.5 * ((i ? w.al1 : w.al0) ?? 1); if (mf) H.add(V(0, 0, mf).applyQuaternion(qc));
    // cotovelo: para baixo, para fora e um pouco para trás; `e` gira em volta (− encosta no corpo, + abre)
    // mão na frente da barriga ou do peito: o cotovelo abre para fora e um pouco para a frente, senão o braço some dentro da roupa («boneco sem braço»)
    const fr = pl ? 0 : cl((m[2] - 0.2) / 0.25) * cl((0.12 - m[0]) / 0.3) * cl((0.5 - m[1]) / 0.4), pole = (pl ? V(...pl) : V(s * (0.55 + e), -0.75 + 0.35 * e, -0.45).lerp(V(s * 0.95, -0.42, 0.3), fr)).applyQuaternion(qc); let [E, Wd] = ik2(S, H, br, br, pole); H = H.clone();
    // a mão nunca entra na cabeça nem no tronco: escorrega para fora da superfície (era o «boneco sem mão»)
    const solta = (b: number, po: THREE.Vector3) => { for (let it = 0; it < 4; it++) {
      const hk = d.hand ?? 1, palm = Wd.clone().addScaledVector(Wd.clone().sub(E).normalize(), 0.09 * hk), D = palm.clone().sub(head), R = 0.5 * d.headK + 0.085 * hk, L = D.length(); let ps = 0, dir = D;
      if (L < R - 2e-3) { dir = D.addScaledVector(V(0, 0, 1).applyQuaternion(qh), 0.3 * R).normalize(); ps = R - L; }
      else { const ax = neck.clone().sub(pel), u = Math.max(0, Math.min(1, palm.clone().sub(pel).dot(ax) / ax.lengthSq())), rr = d.girth * (u < 0.55 ? 0.425 : 0.425 - 0.42 * (u - 0.55)) * (1 + (d.pessoa?.folga?.(u) ?? 0)), Dt = palm.clone().sub(pel.clone().addScaledVector(ax, u)).applyQuaternion(qc.clone().invert()), e = Math.hypot(Dt.x / rr, Dt.z / (rr * d.depth)); if (Math.abs(Dt.y) < 0.12 && e < 1) { ps = (1 - e) * rr * (Math.abs(Dt.z) > Math.abs(Dt.x) ? d.depth : 1) + 0.01; dir = V(Dt.x, 0, Dt.z + (Dt.z >= -0.02 ? 0.12 : -0.12) * rr).normalize().applyQuaternion(qc); } }
      if (ps <= 0) break; H.addScaledVector(dir, ps); [E, Wd] = ik2(S, H, b, b, po);
    } };
    solta(br, pole);
    // o braço curto atravessava a cabeça grande e a manga saía pela bochecha ou pela testa: quanto mais fundo ele entra, mais comprido e aberto para o lado fica, e dá a volta na cabeça (26/12)
    if (!pl && !(i ? w.al1 : w.al0)) { const P = V(0, 0, 0); let e = 0; for (let q = 3; q < 16; q++) { if (q < 8) P.lerpVectors(S, E, q / 8); else P.lerpVectors(E, Wd, q / 8 - 1); e = Math.max(e, (0.5 * d.headK - P.distanceTo(head)) / d.aR); } const k = sm(0.2, 1.3, e); if (k > 0) { const b = br * (1 + 0.5 * k), po = pole.clone().lerp(V(s * 0.8, -0.59, -0.13).applyQuaternion(qc), k); [E, Wd] = ik2(S, H, b, b, po); solta(b, po); } }
    sho.push(S); elb.push(E); wri.push(Wd);
    const f = i ? p.f1 : p.f0, ko = i ? p.k1 : p.k0, wf = i ? w.wf1 : w.wf0, HJ = pel.clone().add(V(s * d.hip, 0.02, 0).applyQuaternion(qp));
    let A = V(s * (d.hip * 1.06 + f[0] * d.leg), d.foot + f[1] * d.leg, f[2] * d.leg); if (wf && wf[1] > 0) A = A.lerp(V(...wf[0]).applyMatrix4(inv), wf[1]);
    const [K, Ad] = ik2(HJ, A, d.leg * 0.51, d.leg * 0.51, V(s * ko, 0.12, 1).applyQuaternion(Q(0, p.py * 0.5, 0))); hipJ.push(HJ); kne.push(K); ank.push(Ad);
  }
  return { pel, neck, head, qp, qc, qh, sho, elb, wri, hipJ, kne, ank, root };
};
/** ponto do boneco no mundo */
export const W3 = (j: J, v: THREE.Vector3): V3 => { const q = v.clone().applyMatrix4(j.root); return [q.x, q.y, q.z]; };
/** ponto preso na cabeça (coordenadas da cabeça, raio 0,5) → mundo */
export const naCabeca = (d: Def, j: J, p: V3): V3 => W3(j, V(...p).multiplyScalar(d.headK).applyQuaternion(j.qh).add(j.head));

// ---------------- nenhuma cara muda seca (Lucas, 24/12 10h10: «a cara da pessoa muda do nada») ----------------
const TRACO = ["o0", "o1", "mo", "mc", "mw", "mr", "mv", "b0", "b1", "a0", "a1", "puff", "te", "fe"], Q25 = 1 / 25;
/** troca seca entre dois quadros: três traços do rosto (ou a careta) saltam de uma vez, parados antes e depois (régua do TP9) */
export const seca = (a2: any, a: any, b: any, c: any): boolean => ((a.ct ?? "") !== (b.ct ?? "") && Math.max(a.ct ? a.cf ?? 0 : 0, b.ct ? b.cf ?? 0 : 0) > 0.5) || TRACO.filter((k) => { const s = Math.abs((b[k] ?? 0) - (a[k] ?? 0)); return s > 0.35 && Math.abs((a[k] ?? 0) - (a2[k] ?? 0)) < 0.1 * s && Math.abs((c[k] ?? 0) - (b[k] ?? 0)) < 0.35 * s; }).length >= 3;
/** A pose que troca por condição de tempo (`u < q ? A : B`, fora do `seq`) entra em 5 quadros: o salto (antes − depois) se desfaz aos poucos por cima da pose viva, e quem está correndo não trava. O `Vivo` chama; o filme não precisa fazer nada. */
export const semSalto = (at: (t: number) => { p: Pose }, t: number, t0: number): Pose => { const em = (x: number) => at(Math.max(t0, x)).p as any, p = em(t); let c = em(t + Q25), b = p;
  for (let k = 1; k <= 5 && t - k * Q25 >= t0 - 1e-6; k++) { const a = em(t - k * Q25), a2 = em(t - (k + 1) * Q25);
    if (seca(a2, a, b, c)) { const w = sm(0, 1, k / 6), r: any = { ...p }, falta = (x: any, y: any, z: any): any => typeof z === "number" ? z + ((x ?? 0) - (y ?? 0)) * (1 - w) : Array.isArray(z) && Array.isArray(x) && Array.isArray(y) ? z.map((v, i) => falta(x[i], y[i], v)) : z;
      for (const q in p) if (q !== "ct" && q !== "cf") r[q] = falta(a[q], b[q], p[q]);
      if ((a.ct ?? "") !== (p.ct ?? "")) { r.ct = a.ct && p.ct ? (w < 0.5 ? a.ct : p.ct) : a.ct || p.ct; r.cf = a.ct && p.ct ? Math.abs(1 - 2 * w) : a.ct ? (a.cf ?? 0) * (1 - w) : (p.cf ?? 0) * w; }
      return r; } c = b; b = a; } return p; };
