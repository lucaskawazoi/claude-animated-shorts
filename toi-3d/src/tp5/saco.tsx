// O saco de papel do TP5: geometria amassada em volta da cabeça (raio 0,5), boca em zigue-zague, topete por um furo, e a cara do dia
// desenhada a giz de cera. Entra em `cabeca` do Ator, com o cabelo do herói desligado (`SACO`). A cara é função pura de `Traço` + tempo.
import { arte2 } from "../pecas/arte";
import { Saco as SacoNovo } from "../pecas/parque/saco";
import React from "react";
import * as THREE from "three";
import type { G } from "../paint";
import { ell } from "../paint";
import type { Def } from "../v4/atuar";
import { Raio } from "../v4/ator";
import { TM, desenho, toonM } from "../v4/malha";
import { PI, cl, mix, ns, rnd } from "../v4/num";
import { HEROI } from "../tp2b/gente";

/** o herói sem cabelo próprio: quem põe o topete é o saco */
export const SACO: Def = { ...HEROI, id: "heroi-saco", hair: "nenhum" as any, pessoa: HEROI.pessoa ? { ...HEROI.pessoa, Cabelo: undefined, Extras: undefined } as any : undefined };

/** a cara de giz: tudo em −1..1. `o` abertura do anel do olho por lado; `sb`/`sa` altura e ângulo da sobrancelha (+ preocupada); `bc` curva da boca, `ba` abertura, `bt` torta, `bl` largura */
export type Cara = { o0: number; o1: number; sb: number; sa: number; bc: number; ba: number; bt: number; bl: number; rub: number; zig?: number; /** o que está ATRÁS dos furos: olhar e pálpebra (0 fechado) dele, e quanto o papel franze na testa */ gx?: number; gy?: number; pi?: number; franze?: number; /** dente que falta, óculos, orelha de sono: o que ele desenhou a mais */ falta?: boolean; oculos?: boolean; raios?: boolean; bochecha?: number; molhado?: number; /** ninguém dentro: só o escuro do fundo do saco */ vazio?: boolean };
export const C0: Cara = { o0: 1, o1: 1, sb: 0, sa: 0, bc: 0.6, ba: 0, bt: 0, bl: 0.6, rub: 0.6 };
export const CARAS = {
  torto: { ...C0, bc: 0.95, bt: 0.75, bl: 0.78, sb: 0.3, sa: 0.35, ba: 0.5 },
  estudou: { ...C0, oculos: true, sb: 0.9, sa: -0.3, bc: 0.25, bl: 0.4, bt: 0.3 },
  sabado: { ...C0, bc: 1.5, bl: 1.05, ba: 0.95, sb: 0.9, sa: 0.2, raios: true, rub: 1 },
  coragem: { ...C0, sb: -0.15, sa: -1.5, bc: 0.35, bl: 0.75, ba: 0.4, bt: 0.45 },
  comum: { ...C0, bc: 0.7, bl: 0.6, sb: 0.2, sa: 0.1 },
  banguela: { ...C0, bc: 1.1, bl: 0.85, ba: 0.75, sb: 0.4, sa: 0.3, falta: true, rub: 0.9 },
  dormiu: { ...C0, bc: 1.0, bl: 0.7, sb: 0.55, sa: 0.25, rub: 1.2, raios: true },
  medo: { ...C0, o0: 1.25, o1: 1.15, sb: 0.9, sa: 0.9, bc: -0.5, zig: 1, bl: 0.7 },
  foto: { ...C0, bc: 1.2, bl: 0.95, ba: 0.6, sb: 0.5, sa: 0.2 },
  branca: { ...C0, bl: 0, rub: 0, sb: -4 },
} satisfies Record<string, Cara>;
/** meia-largura, meia-profundidade, base e topo do saco (unidades da cabeça) */
const LX = 0.575, LZ = 0.535, Y0 = -0.6, Y1 = 0.62, N = 112, M = 26, PER = 4 * (LX + LZ);
/** risco de giz de cera: três passadas falhadas, com tremor que muda a cada 1/8 s */
const giz = (g: G, P: [number, number][], c: string, w: number, s: number) => { g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round";
  for (let k = 0; k < 3; k++) { g.globalAlpha = k ? 0.55 : 0.95; g.lineWidth = w * (k ? 0.55 : 0.9); g.beginPath(); P.forEach(([x, y], i) => { const dx = (rnd(i * 7.1 + s + k * 31) - 0.5) * w * (k ? 0.9 : 0.35), dy = (rnd(i * 9.7 + s * 1.3 + k * 17) - 0.5) * w * (k ? 0.9 : 0.35); i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy); }); g.stroke(); }
  g.globalAlpha = 1; };
const arco = (f: (u: number) => [number, number], n = 16): [number, number][] => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const papel = (g: G, W: number, H: number) => { g.fillStyle = "#cba271"; g.fillRect(-W / 2, -H / 2, W, H);
  for (let i = 0; i < 900; i++) { g.strokeStyle = rnd(i) > 0.5 ? "rgba(255,226,176,0.20)" : "rgba(120,78,40,0.16)"; g.lineWidth = 0.003 + 0.003 * rnd(i * 3); const x = (rnd(i * 5) - 0.5) * W, y = (rnd(i * 7) - 0.5) * H, L = 0.03 + 0.1 * rnd(i * 11); g.beginPath(); g.moveTo(x, y); g.lineTo(x + L * 0.3 * (rnd(i * 13) - 0.5), y + L); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = (rnd(i * 17) - 0.5) * W, y = (rnd(i * 19) - 0.5) * H, a = rnd(i * 23) * PI, L = 0.12 + 0.26 * rnd(i * 29), dx = Math.cos(a) * L, dy = Math.sin(a) * L; for (const [o, c] of [[0, "rgba(110,62,24,0.42)"], [0.012, "rgba(255,236,196,0.5)"]] as const) { g.strokeStyle = c; g.lineWidth = 0.008; g.beginPath(); g.moveTo(x, y + o); g.lineTo(x + dx * 0.5 + 0.03 * (rnd(i * 31) - 0.5), y + dy * 0.5 + o); g.lineTo(x + dx, y + dy + o); g.stroke(); } } };
/** o furo do saco e o olho dele lá dentro: branco, pupila que olha, pálpebra que fecha */
const olho = (g: G, x: number, y: number, c: Cara, q: number) => { const P = (r: number, k = 0): void => { g.beginPath(); for (let i = 0; i <= 26; i++) { const a = (i / 26) * 2 * PI, e = r * (1 + k * (rnd((i % 26) * 3.1 + q * 7) - 0.5)); i ? g.lineTo(x + Math.cos(a) * e, y + Math.sin(a) * e * 1.12) : g.moveTo(x + e, y); } g.closePath(); }, pi = c.pi ?? 1;
  g.fillStyle = "#3a2112"; P(0.094, 0.1); g.fill(); g.save(); P(0.083, 0.08); g.clip(); g.fillStyle = "#1a0f1c"; g.fillRect(x - 0.12, y - 0.12, 0.24, 0.24); if (c.vazio) { g.fillStyle = "#3b2413"; g.beginPath(); g.ellipse(x, y + 0.05, 0.08, 0.05, 0, 0, 7); g.fill(); } else if (pi > 0.04) { g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(x, y + 0.004, 0.078, 0.09 * pi, 0, 0, 7); g.fill(); g.save(); g.clip(); const gx = x + 0.032 * (c.gx ?? 0), gy = y - 0.03 * (c.gy ?? 0); g.fillStyle = "#150c12"; g.beginPath(); g.ellipse(gx, gy, 0.05, 0.057, 0, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(gx - 0.016, gy - 0.02, 0.016, 0.019, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(gx + 0.018, gy + 0.022, 0.008, 0.009, 0, 0, 7); g.fill();
      if (c.molhado) { g.fillStyle = `rgba(150,205,255,${0.75 * c.molhado})`; g.beginPath(); g.ellipse(x, y + 0.1 - 0.035 * c.molhado, 0.09, 0.05, 0, 0, 7); g.fill(); } g.restore(); }
    else { g.strokeStyle = "#f3e9ef"; g.lineWidth = 0.012; g.beginPath(); g.arc(x, y - 0.045, 0.075, 0.25 * PI, 0.75 * PI); g.stroke(); }
    g.fillStyle = "rgba(20,8,16,0.38)"; g.beginPath(); g.ellipse(x, y - 0.095, 0.1, 0.055, 0, 0, 7); g.fill(); g.restore(); g.strokeStyle = "rgba(255,232,190,0.85)"; g.lineWidth = 0.008; g.beginPath(); g.ellipse(x, y, 0.094, 0.105, 0, 0.12 * PI, 0.88 * PI); g.stroke(); };
/** a cara do dia, centrada em x = 0; y para baixo. `risco` = o traço preto da Lia, no lugar do dia */
export const desenhaCara = (g: G, c: Cara, s: number, risco?: [number, number][]) => { const ey = -0.03, ex = 0.2;
  for (const q of [-1, 1]) { const o = q < 0 ? c.o0 : c.o1, r = 0.13 * mix(0.85, 1.12, cl(o - 0.4));
    if (o > 0.05) { if (c.sb > -3) giz(g, arco((u) => { const a = u * 2 * PI * 1.06 + 0.4 * q; return [q * ex + Math.cos(a) * r, ey + Math.sin(a) * r * 1.12]; }, 22), "#2f6fe0", 0.03, s + q); } else giz(g, arco((u) => [q * ex + (u - 0.5) * 0.24, ey - 0.07 * Math.sin(u * PI)]), "#2f6fe0", 0.034, s + q);
    if (o > 0.05) olho(g, q * ex, ey, c, q);
    if (c.sb > -3) giz(g, arco((u) => [q * (ex + (u - 0.45) * 0.24), ey - 0.245 - 0.08 * c.sb - 0.035 * Math.sin(u * PI) + 0.1 * c.sa * (u - 0.5)]), "#3b2c8a", 0.044, s + 5 + q); }
  if (c.rub > 0.02) for (const q of [-1, 1]) giz(g, arco((u) => [q * 0.355 + 0.055 * Math.cos(u * 26) * (1 - 0.3 * u), 0.15 + 0.036 * Math.sin(u * 26) + 0.02 * (u - 0.5)], 40), "#ff6f7d", 0.016 * c.rub + 0.004, s + 9 + q);
  if (c.bl > 0.02) { const w = 0.3 * c.bl, y = 0.26, cima = arco((u) => { const x = (u - 0.5) * 2; return c.zig ? [x * w, y + 0.03 * (Math.round(u * 16) % 2 ? 1 : -1) * c.zig - 0.05 * c.bc * (1 - x * x) * -1] : [x * w, y - 0.085 * c.bc * (x * x) - 0.075 * c.bt * x + 0.03 * c.bc]; }, 16);
    if (c.ba > 0.05 && !c.zig) { const baixo = arco((u) => { const x = (0.5 - u) * 2; return [x * w, y - 0.085 * c.bc * (x * x) - 0.075 * c.bt * x + 0.03 * c.bc + 0.17 * c.ba * (1 - x * x) ** 0.7]; }, 16); g.fillStyle = "#fff3df"; g.globalAlpha = 0.95; g.beginPath(); [...cima, ...baixo].forEach(([x, q], i) => (i ? g.lineTo(x, q) : g.moveTo(x, q))); g.closePath(); g.fill(); g.globalAlpha = 1;
      for (const k of [-0.5, -0.17, 0.17, 0.5]) { const y0 = y - 0.085 * c.bc * k * k - 0.075 * c.bt * k + 0.03 * c.bc; giz(g, [[k * w, y0], [k * w * 1.02, y0 + 0.17 * c.ba * (1 - k * k) ** 0.7]], "#e2352f", 0.012, s + 20 + k); } giz(g, baixo, "#e2352f", 0.032, s + 12); }
    giz(g, cima, "#e2352f", 0.038, s + 11); }
  if (c.falta && c.ba > 0.05) { const w = 0.3 * c.bl, k = 0.0, y0 = 0.26 + 0.03 * c.bc; g.fillStyle = "#4a1f24"; g.fillRect(k * w - 0.034, y0 + 0.004, 0.072, 0.15 * c.ba); }
  if (c.oculos) for (const q of [-1, 1]) { giz(g, arco((u) => { const a = u * 2 * PI * 1.05; return [q * 0.2 + Math.cos(a) * 0.165, -0.03 + Math.sin(a) * 0.165]; }, 26), "#17121f", 0.026, s + 40 + q); if (q > 0) giz(g, [[-0.04, -0.05], [0, -0.075], [0.04, -0.05]], "#17121f", 0.026, s + 44); }
  if (c.raios) for (const q of [-1, 1]) for (let k = 0; k < 7; k++) { const a = (k / 7) * 2 * PI + 0.3; giz(g, [[q * 0.355 + Math.cos(a) * 0.075, 0.15 + Math.sin(a) * 0.06], [q * 0.355 + Math.cos(a) * 0.11, 0.15 + Math.sin(a) * 0.09]], "#ffb02e", 0.012, s + 50 + k); }
  if (c.franze) { g.globalAlpha = Math.min(1, c.franze); for (const [y, w] of [[-0.31, 0.2], [-0.27, 0.15], [-0.35, 0.13]]) for (const [o, cor] of [[0, "rgba(96,52,20,0.75)"], [0.012, "rgba(255,236,196,0.75)"]] as const) { g.strokeStyle = cor; g.lineWidth = 0.011; g.beginPath(); g.moveTo(-w, y + o - 0.012); g.quadraticCurveTo(-w * 0.3, y + o + 0.03 * c.franze, 0, y + o + 0.004); g.quadraticCurveTo(w * 0.3, y + o + 0.03 * c.franze, w, y + o - 0.012); g.stroke(); } g.globalAlpha = 1; }
  if (risco) giz(g, risco, "#17121f", 0.03, s * 0 + 3); };
let quem = 0;
class Pele { cv = document.createElement("canvas"); tex: THREE.CanvasTexture; mat: THREE.MeshToonMaterial; base: HTMLCanvasElement; k = ""; ppu: number;
  constructor(ppu: number) { this.ppu = ppu; const W = PER, H = Y1 - Y0 + 0.08; this.cv.width = Math.round(W * ppu); this.cv.height = Math.round(H * ppu); this.base = document.createElement("canvas"); this.base.width = this.cv.width; this.base.height = this.cv.height; const b = this.base.getContext("2d")!; b.setTransform(ppu, 0, 0, ppu, this.cv.width / 2, this.cv.height / 2); papel(b as any, W, H);
    b.strokeStyle = "rgba(110,62,24,0.5)"; b.lineWidth = 0.01; for (const x of [-LX, LX, -LX - 2 * LZ, LX + 2 * LZ, -LX - LZ, LX + LZ]) { b.beginPath(); b.moveTo(x, -H); b.lineTo(x, H); b.stroke(); }
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; const m = toonM("#ffffff", "body") as THREE.MeshToonMaterial; this.mat = m.clone(); this.mat.map = this.tex; this.mat.side = THREE.DoubleSide; quem++; }
  pinta(c: Cara, s: number, risco?: [number, number][]) { const k = JSON.stringify([c, s, risco]); if (k === this.k) return; this.k = k; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.base, 0, 0); g.setTransform(this.ppu, 0, 0, this.ppu, this.cv.width / 2, this.cv.height / 2); desenhaCara(g as any, c, s, risco); this.tex.needsUpdate = true; } }
/** superfície do saco em (ângulo a, altura v 0..1): caixa de cantos moles, amassada; `sopro` incha, `seed` muda a dobra */
const ponto = (a: number, v: number, seed: number, sopro: number, o: THREE.Vector3) => { const e = 0.32, c = Math.cos(a), s = Math.sin(a), q = (x: number, r: number) => Math.sign(x) * Math.abs(x) ** e * r, ab = 1 + 0.035 * (1 - v) + sopro * 0.06 * Math.sin(v * PI), am = 0.022 * (ns(a * 2.1 + seed, 1) + 0.7 * ns(v * 5 + a * 3 + seed, 2) * (0.4 + v)) - 0.03 * Math.exp(-(((v - 0.78) / 0.06) ** 2)) * (0.5 + 0.5 * ns(a * 1.7 + seed, 4));
  const y = mix(Y0, Y1, v) + (v < 0.01 ? 0.022 * (Math.round((a / (2 * PI)) * N) % 2 ? 1 : -1) : 0) + (v > 0.97 ? 0.02 * ns(a * 3 + seed, 7) : 0); return o.set(q(s, LX) * (ab + am), y, q(c, LZ) * (ab + am)); };
const corpo = (seed: number, sopro: number) => { const g = new THREE.BufferGeometry(), P = new Float32Array((N + 1) * (M + 1) * 3), U = new Float32Array((N + 1) * (M + 1) * 2), I: number[] = [], o = new THREE.Vector3(), ang = (i: number) => -PI + (i / N) * 2 * PI, per: number[] = [0], a0 = new THREE.Vector3(), b0 = new THREE.Vector3();
  for (let i = 1; i <= N; i++) per.push(per[i - 1] + ponto(ang(i), 0.5, 0, 0, a0).setY(0).distanceTo(ponto(ang(i - 1), 0.5, 0, 0, b0).setY(0))); const tot = per[N];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const k = j * (N + 1) + i; ponto(ang(i % N === 0 ? 0 : i), j / M, seed, sopro, o); if (i === N) ponto(ang(0), j / M, seed, sopro, o); P.set([o.x, o.y, o.z], k * 3); U.set([((per[i] / tot - 0.5) * tot) / PER + 0.5, (mix(Y0, Y1, j / M) - (Y0 + Y1) / 2) / (Y1 - Y0 + 0.08) + 0.5], k * 2); if (i < N && j < M) I.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1); }
  g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const tampa = (seed: number, sopro: number) => { const n = N, g = new THREE.BufferGeometry(), P: number[] = [0, Y1 + 0.012, 0], U: number[] = [0.5, 0.5], I: number[] = [], o = new THREE.Vector3(); for (let r = 1; r <= 4; r++) for (let i = 0; i < n; i++) { ponto(-PI + (i / n) * 2 * PI, 1, seed, sopro, o); const k = r / 4; P.push(o.x * k, mix(Y1 + 0.012, o.y, k ** 3), o.z * k); U.push(0.5 + o.x * k * 0.8, 0.5 + o.z * k * 0.8); }
  for (let i = 0; i < n; i++) I.push(0, 1 + i, 1 + ((i + 1) % n)); for (let r = 1; r < 4; r++) for (let i = 0; i < n; i++) { const a = 1 + (r - 1) * n + i, b = 1 + (r - 1) * n + ((i + 1) % n), c = a + n, d = b + n; I.push(a, c, b, b, c, d); } g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const tampaT = () => desenho("saco-tampa", 1, 1, 512, (g) => { papel(g, 1, 1); g.strokeStyle = "rgba(110,62,24,0.55)"; g.lineWidth = 0.009; for (const [a, b, c, d] of [[-0.46, -0.3, 0.46, -0.3], [-0.46, 0.3, 0.46, 0.3], [-0.46, -0.3, -0.2, 0], [-0.46, 0.3, -0.2, 0], [0.46, -0.3, 0.2, 0], [0.46, 0.3, 0.2, 0]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } g.fillStyle = "#3a2210"; g.beginPath(); ell(g, 0.02, 0.0, 0.09, 0.075); g.fill(); });
/** o saco. `sobe` levanta, `tomba` inclina (rad, [frente, lado]) como quem espia por baixo; `solto` = sem topete (saco voando) */
type PS = { cara: Cara; t: number; seed?: number; sopro?: number; sobe?: number; tomba?: [number, number]; sx?: number; sz?: number; tu?: number; solto?: boolean; risco?: [number, number][]; ppu?: number; ol?: number; raio?: number; modelo?: number; gola?: number };
export const Saco: React.FC<PS> = (o) => arte2() ? <SacoNovo {...o} /> : <SacoVelho {...o} />;
const SacoVelho: React.FC<PS> = ({ raio = 1.12, cara, t, seed = 1, sopro = 0, sobe = 0, tomba = [0, 0], sx = 0, sz = 0, tu = 0, solto, risco, ppu = 420, ol = 1 }) => {
  const pele = React.useMemo(() => new Pele(ppu), [ppu]), S = Math.round(sopro * 10) / 10, gc = React.useMemo(() => corpo(seed, S), [seed, S]), gt = React.useMemo(() => tampa(seed, S), [seed, S]); pele.pinta(cara, Math.floor(t * 8) % 4, risco);
  return (<><group position={[0, sobe, 0]} rotation={[tomba[0], 0, tomba[1]]}><TM geo={gc} c="#ffffff" mat={pele.mat} ol={ol} /><TM geo={gt} c="#ffffff" mat={toonM("#ffffff", "body", tampaT())} ol={ol} />
    {solto ? null : <Raio p={[0.02, Y1 - 0.02, 0]} r={[sz * 0.6, 0, -0.14 - sx * 0.7]} s={raio} c={HEROI.hairC} b={0.25 + sx * 1.5 + tu} />}</group></>); };
