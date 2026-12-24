// CABELO LISO (Bia, a mãe do bebê e quem mais usa «liso») e a OFICINA DE MECHAS que o bob e o coque também usam (`Monte`, `trilha`, `Peruca`).
// Uma cabeça inteira de mechas vira três malhas (escuro, cor, claro), montadas uma vez por pessoa; por quadro só anda a ponta. Raiz presa, ponta solta.
import React from "react";
import * as THREE from "three";
import type { CabP } from "../../v4/estilos";
import { V3, cl, mix, rnd, sm } from "../../v4/num";
import { GEO, INK, TM, Traco, fioLiso, inkM, toonM } from "../../v4/malha";
import { C_ORELHA, ContornoOrelha, DOBRA_ORELHA } from "../panos";

// ---------------- oficina ----------------
/** de quem é a cabeça (cópia da linha de `./index`, para a importação não dar volta) */
export const quemE = (id: string) => id.replace(/^m-/, "").split(/[~-](?=v?\d|antes|nu)/)[0];
/** número fixo tirado do nome: quem não está na tabela ganha o seu cabelo, sempre o mesmo */
export const semente = (id: string) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; };
export const dir = (az: number, el: number) => new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
export const chaves = (x: number, K: readonly (readonly [number, number])[]) => { if (x <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (x <= K[i][0]) return mix(K[i - 1][1], K[i][1], sm(K[i - 1][0], K[i][0], x)); return K[K.length - 1][1]; };
const R = 0.5;
/** ponto do caminho: [az, e, altura sobre a pele]. `e` ≥ 0 é ângulo acima da linha do olho; `e` < 0 é a queda reta, em altura (−0,6 = na barra) */
export type P3 = [number, number, number];
/** caminho pela cabeça, já amaciado e com passo igual. `esfera`: `e` < 0 também é ângulo (nuca presa) */
export const trilha = (P: P3[], esfera = false, n = 40, macio = 7): THREE.Vector3[] => { let q: THREE.Vector3[] = []; const K = 12;
  for (let k = 0; k < P.length - 1; k++) { const [a0, e0, o0] = P[k], [a1, e1, o1] = P[k + 1], ult = k === P.length - 2, A = dir(a0, e0), B = dir(a1, e1), an = Math.acos(cl(A.dot(B), -1, 1)) || 1e-4;
    for (let i = 0; i < K + (ult ? 1 : 0); i++) { const t = i / K, o = R + mix(o0, o1, t);
      if (esfera || (e0 >= 0 && e1 >= 0)) q.push(A.clone().multiplyScalar(Math.sin((1 - t) * an) / Math.sin(an)).addScaledVector(B, Math.sin(t * an) / Math.sin(an)).multiplyScalar(o));
      else { const y0 = e0 >= 0 ? (R + o0) * Math.sin(e0) : e0, y1 = e1 >= 0 ? (R + o1) * Math.sin(e1) : e1, y = mix(y0, y1, t), a = mix(a0, a1, t), h = y > 0 ? Math.sqrt(Math.max(0, o * o - y * y)) : o; q.push(new THREE.Vector3(Math.sin(a) * h, y, Math.cos(a) * h)); } } }
  return passoIgual(amacia(q, macio), n); };
export const amacia = (q: THREE.Vector3[], v: number) => { for (let s = 0; s < v; s++) q = q.map((p, i) => (i && i < q.length - 1 ? p.clone().multiplyScalar(2).add(q[i - 1]).add(q[i + 1]).multiplyScalar(0.25) : p)); return q; };
export const passoIgual = (q: THREE.Vector3[], n: number) => { const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + q[i].distanceTo(q[i - 1])); const T = L[L.length - 1] || 1, out: THREE.Vector3[] = []; let k = 1; for (let i = 0; i < n; i++) { const s = (i / (n - 1)) * T; while (k < q.length - 1 && L[k] < s) k++; out.push(q[k - 1].clone().lerp(q[k], cl((s - L[k - 1]) / (L[k] - L[k - 1] || 1)))); } return out; };
export type Op = { w: number; th?: number; /** 0 escuro · 1 cor · 2 claro · 3 fio solto: um risco de tinta que afina, sem contorno */ tom?: number; /** largura na raiz (0..1) e onde ela abre toda */ raiz?: number; abre?: number; /** 0 = corte reto de tesoura · 1 = ponta fina */ ponta?: number; /** onde começa a afinar */ de?: number; /** pontinhas desiguais no fim: fundo do dente (0..0,4) e quantos */ serra?: number; dentes?: number; /** corte enviesado */ vies?: number; /** sulcos ao comprido */ nerv?: number; /** uma beirada mais alta que a outra: telha sobre telha */ incl?: number; /** raio da curva de través */ curva?: number; peso?: number; s?: number; /** roliça: tão gorda atrás quanto na frente (tufo em pé) */ cheia?: boolean; /** onde a raiz começa: só vale o caminho em que isto é verdade (a linha da testa corta a mecha) */ dentro?: (p: THREE.Vector3) => boolean; /** altura na raiz (0..1) */ rente?: number; /** para fora: padrão = do centro da cabeça */ fora?: (p: THREE.Vector3) => THREE.Vector3 };
type Balde = { pos: number[]; uv: number[]; idx: number[]; peso: number[]; sobe: number[] };
export type Base = { tom: number; pos: Float32Array; peso: Float32Array; sobe: Float32Array; nor: THREE.BufferAttribute; uv: THREE.BufferAttribute; idx: THREE.BufferAttribute };
const deFora = (p: THREE.Vector3) => new THREE.Vector3(p.x, Math.max(0, p.y), p.z).normalize();
export class Monte {
  b: Balde[] = [0, 1, 2, 3].map(() => ({ pos: [], uv: [], idx: [], peso: [], sobe: [] }));
  /** `esc` estica a cabeleira inteira: cabeça mais larga ou mais funda que a redonda */
  constructor(public longe = false, private esc: V3 = [1, 1, 1]) {}
  /** `longa` = o balanço sai da altura (pano que cai junto); senão, do quanto falta para a ponta */
  private pesoDe(p: THREE.Vector3, u: number, longa: boolean) { return longa ? sm(0.22, -0.66, p.y) ** 1.2 : u * u; }
  private ponto(B: Balde, p: THREE.Vector3, ux: number, uy: number, w: number) { B.pos.push(p.x * this.esc[0], p.y * this.esc[1], p.z * this.esc[2]); B.uv.push(ux, uy); B.peso.push(w); const f = deFora(p); B.sobe.push((f.x * 0.09) * w, (0.05 + 0.07 * f.y) * w, (f.z * 0.09) * w); }
  /** uma mecha: lâmina gorda com sulcos, deitada no caminho */
  mecha(q: THREE.Vector3[], o: Op) { const { w, th = 0.04, tom = 1, raiz = 0.45, abre = 0.3, ponta = 0, de = 0.45, serra = 0.03, dentes = 3, vies = 0, nerv = 3, incl = 0, curva = 0.54, peso = 1, s = 1, fora = deFora, cheia = false, dentro, rente = 0.35 } = o, B = this.b[tom], fina = w < 0.05;
    const n = this.longe ? 9 : fina ? 12 : 17, m = this.longe ? 5 : fina ? 5 : 17, N = q.length, base = B.pos.length / 3, longa = q[N - 1].y < -0.3 && !o.fora, f0 = rnd(s * 3.1), u0 = rnd(s * 7.7), ar = [rnd(s), rnd(s + 1.3), rnd(s + 2.9), rnd(s + 4.1), rnd(s + 5.3), rnd(s + 6.1), rnd(s + 7.9)];
    let ant: THREE.Vector3 | null = null; // onde o fio vira para dentro ele fica de frente para o centro: aí a face continua a do ponto anterior
    const Q = q.map((p, i) => { const T = q[Math.min(N - 1, i + 1)].clone().sub(q[Math.max(0, i - 1)]).normalize(), F = fora(p), Nn = F.sub(T.clone().multiplyScalar(F.dot(T))); if (ant) { const l = sm(0.45, 0.8, Nn.length()), A = ant.clone().addScaledVector(T, -ant.dot(T)).normalize(); if (l < 1) Nn.normalize().multiplyScalar(l).addScaledVector(A, 1 - l); } if (Nn.lengthSq() < 1e-6) Nn.set(0, 0, 1); Nn.normalize(); ant = Nn; return { p, T, Nn, S: new THREE.Vector3().crossVectors(T, Nn) }; });
    const dente = (x: number) => { if (!serra) return 0; const k = (x * 0.5 + 0.5) * dentes + f0, i = Math.floor(k), f = k - i; return serra * (0.35 + 0.65 * ar[Math.abs(i) % 7]) * Math.abs(f * 2 - 1) ** 1.3 + serra * 0.5 * ar[(Math.abs(i) + 3) % 7]; };
    const U0 = Array.from({ length: m + 1 }, (_, j) => { if (!dentro) return 0; const lx = ((2 * j) / m - 1) * w * 0.5 * raiz; for (let k = 0; k < N * 0.6; k += 0.25) { const a = Math.min(N - 2, Math.floor(k)), p = Q[a].p.clone().lerp(Q[a + 1].p, k - a).addScaledVector(Q[a].S, lx); if (dentro(p)) return k / (N - 1); } return 0.6; });
    for (let i = 0; i < n; i++) for (let l = 0; l < 2; l++) for (let j = 0; j <= m; j++) { const x = (l ? 1 : -1) * (1 - (2 * j) / m), ui = U0[l ? m - j : j], u = ui + (i / (n - 1)) * (1 - dente(x) - vies * (0.5 + 0.5 * x) - ui), k = u * (N - 1), a = Math.min(N - 2, Math.floor(k)), t = k - a, A = Q[a], C = Q[a + 1];
        const W = mix(raiz, 1, sm(0, abre, u)) * mix(1, Math.max(0.03, Math.cos(cl((u - de) / (1 - de)) * 1.54) ** 0.85), ponta), H = mix(rente, 1, sm(ui, ui + abre, u)) * mix(1, mix(0.55, 0.3, ponta), sm(0.62, 1, u)), lx = x * w * 0.5 * W, sul = 1 - 0.34 * (0.5 + 0.5 * Math.cos(6.283 * (x * nerv * 0.5 + f0 + 0.12 * Math.sin(u * 5 + 9 * u0)))) ** 2.5;
        const corpo = th * H * Math.max(0, 1 - Math.abs(x) ** 2.4) ** 0.62 * (nerv ? sul : 1), h = (l ? (cheia ? -corpo : -(fina ? 0.3 * w * W : mix(0.036, 0.012, sm(0.6, 0.95, u)) * mix(1, W, ponta))) : corpo) - (lx * lx) / (2 * curva) - (fina || cheia ? 0 : 0.016 * x ** 4) + incl * x * th * H;
        const p = A.p.clone().lerp(C.p, t).addScaledVector(A.S.clone().lerp(C.S, t), lx).addScaledVector(A.Nn.clone().lerp(C.Nn, t), h);
        this.ponto(B, p, u0 + (lx + w) * 0.42, u, peso * this.pesoDe(p, u, longa)); }
    const V = 2 * (m + 1); for (let i = 0; i < n - 1; i++) for (let j = 0; j < V; j++) { const a = base + i * V + j, a1 = base + i * V + ((j + 1) % V), b = a + V, b1 = a1 + V; B.idx.push(a, a1, b, b, a1, b1); }
    for (const [i, v] of [[0, 0], [n - 1, 1]]) for (let j = 0; j < m; j++) { const a = base + i * V + j, a1 = a + 1, b = base + i * V + (V - 1 - j), b1 = b - 1; if (v) B.idx.push(a, a1, b, b, a1, b1); else B.idx.push(a, b, a1, a1, b, b1); }
    return this; }
  /** casca fechada (tem espessura): `f(u, v)` = fora, `g` = dentro; `volta` = fecha em u */
  casca(nu: number, nv: number, f: (u: number, v: number) => THREE.Vector3, g: (u: number, v: number) => THREE.Vector3, o: { tom?: number; volta?: boolean; peso?: number; longa?: boolean } = {}) { const { tom = 0, volta = false, peso = 1, longa = true } = o, B = this.b[tom]; if (this.longe) { nu = Math.round(nu / 2.5); nv = Math.max(4, Math.round(nv / 2)); }
    const base = B.pos.length / 3, W = nv + 1; for (const [l, F] of [[0, f], [1, g]] as const) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = F(i / nu, j / nv); this.ponto(B, p, (i / nu) * 1 + l * 0.3, j / nv, longa ? peso * this.pesoDe(p, j / nv, true) : 0); }
    const D = base + (nu + 1) * W, q = (a: number, b: number, c: number, d: number) => B.idx.push(a, b, c, c, b, d); // f: u para a esquerda de quem olha de fora, v para baixo
    for (let i = 0; i < nu; i++) { for (let j = 0; j < nv; j++) { const a = i * W + j, c = a + W; q(base + a, base + a + 1, base + c, base + c + 1); q(D + a, D + c, D + a + 1, D + c + 1); } const a = i * W + nv, c = a + W; q(base + a, D + a, base + c, D + c); const e = i * W, h = e + W; q(base + e, base + h, D + e, D + h); }
    if (!volta) for (let j = 0; j < nv; j++) { q(base + j, D + j, base + j + 1, D + j + 1); const e = nu * W + j; q(base + e, base + e + 1, D + e, D + e + 1); }
    return this; }
  fim(): Base[] { return this.b.flatMap((B, tom) => { if (!B.idx.length) return []; const g = new THREE.BufferGeometry(), pos = new Float32Array(B.pos); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(B.idx), 1)); g.computeVertexNormals(); return [{ tom, pos, peso: new Float32Array(B.peso), sobe: new Float32Array(B.sobe), nor: g.attributes.normal as THREE.BufferAttribute, uv: new THREE.BufferAttribute(new Float32Array(B.uv), 2), idx: g.index! }]; }); }
}
const PRONTO = new Map<string, Base[]>();
/** a cabeleira de cada pessoa é montada uma vez */
export const guarda = (k: string, f: () => Base[]) => { let b = PRONTO.get(k); if (!b) PRONTO.set(k, (b = f())); return b; };
const TONS = new Map<string, string[]>();
/** escuro (embaixo), a cor da pessoa, e a mecha que pegou luz */
export const tons = (c: string): string[] => { let t = TONS.get(c); if (!t) { const k = new THREE.Color(c), h = { h: 0, s: 0, l: 0 }; k.getHSL(h, THREE.SRGBColorSpace); const v = (dl: number, ds = 1) => `#${new THREE.Color().setHSL(h.h, cl(h.s * ds), cl(h.l + dl), THREE.SRGBColorSpace).getHexString()}`; TONS.set(c, (t = [v(-0.12 * (0.25 + h.l)), c, v(h.l < 0.25 ? 0.065 : h.l > 0.7 ? 0.05 : 0.055, h.l < 0.25 ? 0.72 : 1), `#${new THREE.Color(c).lerp(new THREE.Color(INK), h.l > 0.6 ? 0.5 : 0.62).getHexString()}`])); } return t; };
const ATRAS = new Map<THREE.Material, THREE.MeshBasicMaterial>();
/** o traço de tinta da silhueta, um pouco recuado: contorna a cabeleira por fora sem riscar a fresta entre duas mechas */
const tintaAtras = (w: number) => { const b = inkM(w); let m = ATRAS.get(b); if (!m) { m = b.clone(); m.onBeforeCompile = (s, r) => { b.onBeforeCompile(s, r); s.vertexShader = s.vertexShader.replace("if (olz > 0.0", "{ vec4 oB = projectionMatrix * vec4(mvPosition.xyz - vec3(0.0, 0.0, olw * 1.6), 1.0); gl_Position.z = oB.z / oB.w * gl_Position.w; }\n  if (olz > 0.0"); }; m.customProgramCacheKey = () => "ink-cabelo"; ATRAS.set(b, m); } return m; };
/** põe a cabeleira na cabeça: só a ponta anda (`sx`, `sz`) e sobe no susto (`tu`) */
export const Peruca: React.FC<{ b: Base[]; c: string; sx: number; sz: number; tu: number; bal?: number; ol?: number; pz?: number }> = ({ b, c, sx, sz, tu, bal = 0.3, ol = 0.8, pz = 1.1 }) => { const T = tons(c);
  const G = React.useMemo(() => b.map((x) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(x.pos.slice(), 3)); g.setAttribute("normal", x.nor); g.setAttribute("uv", x.uv); g.setIndex(x.idx); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.6); return g; }), [b]), X = sx * bal, Z = sz * bal * 0.8, U = cl(tu, -0.4, 1.3), ant = React.useRef<{ G: unknown; k: string }>({ G: null, k: "" });
  const k = `${X}|${Z}|${U}`; if (ant.current.k !== k || ant.current.G !== G) { ant.current = { G, k }; G.forEach((g, i) => { const { pos, peso, sobe } = b[i], a = g.attributes.position as THREE.BufferAttribute, v = a.array as Float32Array; for (let j = 0, q = 0; j < peso.length; j++, q += 3) { const w = peso[j]; v[q] = pos[q] + X * w + U * sobe[q]; v[q + 1] = pos[q + 1] + U * sobe[q + 1]; v[q + 2] = pos[q + 2] + Z * w + U * sobe[q + 2]; } a.needsUpdate = true; }); }
  // dois traços: o de tinta só na silhueta (fica atrás de tudo) e, entre uma mecha e outra, uma linha fina da cor do próprio cabelo escurecida
  const w = React.useContext(Traco) * ol; return <>{G.map((g, i) => { const t = b[i].tom; return <React.Fragment key={t}><mesh geometry={g} material={t === 3 ? toonM(T[3]) : fioLiso(T[t])} castShadow />{t === 3 ? null : <><mesh geometry={g} material={tintaAtras(w)} /><mesh geometry={g} material={inkM(w * 0.34, 1.1, T[3], pz * 3)} /></>}</React.Fragment>; })}</>; };
/** calota: couro do cabelo até a linha da raiz (`lin(az)` = ângulo, 0 = frente, pode ser diferente de cada lado) */
export const calota = (M: Monte, lin: (az: number) => number, o = 0.016, tom = 0, /** o quanto ela enche no meio, para forrar cabelo fofo */ cheio: (az: number, el: number) => number = () => 0) => { const V = (u: number, v: number, h: number) => { const az = -Math.PI + u * 2 * Math.PI, e = mix(Math.PI / 2 - 0.001, lin(az), v); return dir(az, e).multiplyScalar(R + h); }; return M.casca(72, 16, (u, v) => V(u, v, o * (v > 0.99 ? 0.55 : 1) + (v > 0.99 ? 0 : cheio(-Math.PI + u * 2 * Math.PI, mix(Math.PI / 2, lin(-Math.PI + u * 2 * Math.PI), v)))), (u, v) => V(u, v, -0.02), { tom, volta: true, longa: false }); };

// ---------------- quem é quem ----------------
type F = { /** onde o cabelo reparte (x, na tela) */ risca: number; /** barra atrás e na frente */ tras: number; frente: number; franja: "reta" | "lado" | "aberta"; /** 1 = mechas grossas, menos = finas */ cheio: number; /** lado preso atrás da orelha (−1, 1; 0 = nenhum) */ orelha: number; /** o quanto a barra vira para dentro */ vira: number; /** 0 = barra reta de tesoura · 1 = pontas soltas, cada uma na sua altura */ corte: number; fio?: number };
const QUEM: Record<string, F> = {
  bia: { risca: 0.17, tras: -0.64, frente: -0.575, franja: "reta", cheio: 1, orelha: 0, vira: 0.055, corte: 0 },
  "mae-bebe": { risca: -0.13, tras: -0.66, frente: -0.56, franja: "lado", cheio: 0.9, orelha: -1, vira: 0.06, corte: 0.6, fio: 1 },
};
const padrao = (id: string): F => { const s = semente(id), l = rnd(s) > 0.5 ? 1 : -1; return { risca: l * (0.05 + 0.14 * rnd(s + 1)), tras: -0.52 - 0.14 * rnd(s + 2), frente: -0.46 - 0.12 * rnd(s + 3), franja: (["reta", "lado", "aberta"] as const)[Math.floor(rnd(s + 4) * 2.99)], cheio: 0.85 + 0.2 * rnd(s + 5), orelha: rnd(s + 6) > 0.7 ? -l : 0, vira: 0.03 + 0.04 * rnd(s + 7), corte: rnd(s + 8) }; };
/** ponto da risca: `f` = ângulo no plano da risca (positivo = para a testa, negativo = para trás) */
export const naRisca = (x: number, f: number, o = 0.012): P3 => { const q = Math.sqrt(1 - x * x), y = q * Math.cos(f), z = q * Math.sin(f); return [Math.atan2(x, z), Math.asin(y), o]; };
const montaLiso = (id: string, longe: boolean): Base[] => { const q = QUEM[id] ?? padrao(id), M = new Monte(longe), sd = semente(id), x0 = q.risca, L = (P: P3[], o: Op) => M.mecha(trilha(P), o);
  const raizD = (az: number) => { const a = Math.abs(az), preso = q.orelha && Math.sign(az) === q.orelha; return chaves(a, preso ? [[0, 0.66], [0.5, 0.62], [0.95, 0.4], [1.25, 0.22], [1.7, 0.16], [1.95, -0.1], [2.3, -0.4], [3.15, -0.5]] : [[0, 0.62], [0.5, 0.56], [0.85, 0.34], [1.02, 0.18], [1.16, 0.04], [1.36, -0.2], [2, -0.4], [3.15, -0.5]]); };
  calota(M, raizD);
  // o pano de baixo: fecha por trás e pelos lados, sem buraco entre a mecha da frente e a nuca
  const a0 = q.orelha > 0 ? 1.9 : 1.22, a1 = q.orelha < 0 ? 1.9 : 1.22, barra = (a: number) => mix(q.frente, q.tras, sm(1.0, 2.2, Math.min(a, 2 * Math.PI - a))) + 0.03;
  const V = (u: number, v: number, h: number) => { const a = mix(a0, 2 * Math.PI - a1, u), y = mix(0.2, barra(a), v), r = R + h - q.vira * sm(-0.3, -0.62, y), c = y > 0 ? Math.sqrt(r * r - y * y) : r; return new THREE.Vector3(Math.sin(a) * c, y, Math.cos(a) * c); };
  M.casca(56, 14, (u, v) => V(u, v, 0.008), (u, v) => V(u, v, -0.022), { tom: 0 });
  // de lado e atrás: da risca até a barra, mecha sobre mecha
  const fundo = (a: number) => mix(q.frente, q.tras, sm(1.1, 2.2, a));
  const lado = (s: number) => { const preso = q.orelha === s, A = preso ? [1.98, 2.24, 2.52, 2.82] : [1.52, 1.84, 2.16, 2.48, 2.82], K = A.length;
    const desce = (a: number, i: number, t: number, w: number, h: number, tom: number, o: Partial<Op> = {}) => { const j = sd + i * 5 + (s > 0 ? 50 : 0), y = fundo(a) + (0.026 + 0.07 * q.corte) * (rnd(j) - 0.5), P: P3[] = [naRisca(x0 + s * 0.02, mix(0.4, -0.74, t), 0.02 + 0.3 * h), [s * a, 0.42, h * 0.9], [s * a, -0.1, h], [s * (a + 0.05 * (rnd(j + 2) - 0.5)), y, h - q.vira]]; 
      L(P, { w: w * q.cheio, th: 0.04, tom, raiz: mix(0.3, 0.27, t), abre: 0.42, serra: 0.006, dentes: 2, vies: 0.03 * (rnd(j + 4) - 0.5), nerv: 2 + (i % 3), incl: i % 2 ? 0.4 : -0.4, ponta: 0.8 * q.corte, de: 0.72, s: j, ...o }); };
    A.forEach((a, i) => desce(a, i, preso ? 0.3 + (0.7 * i) / (K - 1) : 0.2 + (0.8 * i) / (K - 1), 0.25, 0.022, 1));
    (preso ? [[2.1, 0.13], [2.4, 0.09], [2.66, 0.15], [2.98, 0.1]] : [[1.66, 0.15], [1.98, 0.1], [2.3, 0.16], [2.62, 0.09], [2.98, 0.14]]).forEach(([a, w], i) => desce(a, 10 + i, (preso ? 0.4 : 0.28) + 0.15 * i, w, 0.036, i % 2 ? 1 : 2, { nerv: 2 }));
    if (preso) [[0.72, 1.92, 0.2, 1, 0.024], [0.5, 2.02, 0.17, 2, 0.036], [0.28, 2.14, 0.2, 1, 0.03]].forEach(([f, a, w, tom, h], i) => L([naRisca(x0 + s * 0.02, f, 0.02), [s * (0.72 + 0.3 * i), 0.62 + 0.06 * i, h], [s * (1.3 + 0.16 * i), 0.3 + 0.1 * i, h], [s * (1.78 + 0.08 * i), 0.1 + 0.06 * i, h], [s * a, -0.14, h + 0.004], [s * (a + 0.03), fundo(a) + 0.02 * i, h - q.vira]], { w, th: 0.042, tom, raiz: 0.4, abre: 0.3, serra: 0.006, dentes: 2, nerv: 3, incl: 0.3, ponta: 0.8 * q.corte, de: 0.76, s: sd + 120 + i }));
    // a mecha que emoldura o rosto: desce por cima da têmpora e chega um pouco para a frente na ponta
    if (!preso) { const y = q.frente; L([naRisca(x0 + s * 0.02, 0.5, 0.02), [s * 1.12, 0.52, 0.026], [s * 1.36, 0.1, 0.034], [s * 1.36, -0.2, 0.036], [s * 1.26, y, 0.03]], { w: 0.2 * q.cheio, th: 0.045, raiz: 0.32, abre: 0.4, serra: 0.006, dentes: 2, vies: s * 0.03, nerv: 3, ponta: 0.8 * q.corte, de: 0.7, s: sd + 70 + s });
      L([naRisca(x0 + s * 0.02, 0.36, 0.024), [s * 1.3, 0.5, 0.034], [s * 1.5, 0.06, 0.044], [s * 1.48, -0.2, 0.046], [s * 1.42, y + 0.02, 0.036]], { w: 0.11, th: 0.034, tom: 2, raiz: 0.32, abre: 0.4, serra: 0.03, dentes: 2, nerv: 2, s: sd + 80 + s }); } };
  lado(-1); lado(1); L([naRisca(x0, -0.6, 0.012), [Math.PI, 0.62, 0.034], [Math.PI, -0.1, 0.038], [Math.PI, q.tras - 0.012, 0.036 - q.vira]], { w: 0.2 * q.cheio, th: 0.04, tom: 1, raiz: 0.3, abre: 0.4, serra: 0.006, dentes: 2, nerv: 3, s: sd + 91 });
  // franja
  const fr = (a0: number, az: number, el: number, w: number, o: Partial<Op> & { h?: number } = {}) => { const { h = 0.05, ...r } = o; L([[mix(a0, az, 0.2), 1.22, 0.016], [mix(a0, az, 0.8), 0.82, h + 0.008], [az, el, h - 0.008]], { w, th: 0.036, raiz: 0.5, abre: 0.5, serra: 0.035, dentes: 2, nerv: 2, peso: 0.3, s: sd + Math.round(az * 40) + 300, ...r }); };
  const ax = Math.asin(x0) * 1.6;
  if (q.franja === "reta") { // ela mesma cortou: quase reto, uma falha e um degrau
    fr(ax, -0.92, 0.38, 0.18, { h: 0.02 }); fr(ax, 0.95, 0.4, 0.18, { h: 0.026 }); fr(ax, -0.76, 0.43, 0.14, { h: 0.032, tom: 2 }); fr(ax, 0.68, 0.44, 0.15, { h: 0.044, tom: 2 }); fr(ax, 0.23, 0.74, 0.12, { h: 0.034, serra: 0.12 });
    fr(ax, -0.58, 0.42, 0.18, { h: 0.042 }); fr(ax, 0.45, 0.41, 0.15, { h: 0.052, vies: 0.05 }); fr(ax, -0.05, 0.43, 0.17, { h: 0.05 }); fr(ax, -0.31, 0.405, 0.19, { h: 0.058, vies: -0.03 }); fr(ax, -0.44, 0.44, 0.05, { h: 0.066, tom: 2, nerv: 0 }); fr(ax, 0.06, 0.46, 0.045, { h: 0.06, tom: 2, nerv: 0 }); }
  else { // aberta dos dois lados, ou jogada para um: cada mecha sai da risca, passa pela têmpora e se junta ao cabelo do lado
    const joga = (s: number, k: number) => ([[0.8, 0.62, 0.52, 0.98, 0.3, 1.2, -0.02, 0.17, 2, 0.05], [0.66, 0.7, 0.62, 1.12, 0.32, 1.32, -0.2, 0.2, 1, 0.044], [0.52, 0.62, 0.78, 1.16, 0.44, 1.4, -0.34, 0.17, 1, 0.05], [0.92, 0.42, 0.56, 0.72, 0.4, 0.95, 0.2, 0.12, 1, 0.04]] as const).slice(0, k).forEach(([f, a, e, a2, e2, a3, e3, w, tom, h], i) => L([naRisca(x0 + s * 0.015, f, 0.02), [s * a, e, h], [s * a2, e2, h], [s * a3, e3, h - 0.004]], { w, th: 0.044, tom, raiz: 0.42, abre: 0.36, ponta: 0.8, de: 0.55, serra: 0.03, dentes: 2, nerv: 3, incl: -0.3 * s, peso: 0.45, s: sd + 200 + i + 10 * s }));
    const g = x0 > 0 ? -1 : 1; joga(g, 4); if (q.orelha !== -g) joga(-g, q.franja === "lado" ? 2 : 4); }
  if (!longe) { // o que não obedece
    const fio = (P: P3[], w: number, k: number, o: Partial<Op> = {}) => L(P, { w, th: 0.01, ponta: 1, de: 0.1, raiz: 0.5, serra: 0, nerv: 0, tom: 3, s: sd + k, ...o }), s = q.orelha || -1;
    fio([[-s * 1.2, 0.1, 0.055], [-s * 1.1, -0.12, 0.05], [-s * 1.12, -0.3, 0.06], [-s * 0.98, -0.47, 0.05]], 0.017, 3); fio([[2.5, 0.4, 0.074], [2.42, -0.2, 0.082], [2.56, q.tras + 0.06, 0.05]], 0.014, 6);
    if (q.fio) M.mecha(trilha([[ax + 0.02, 0.94, 0.03], [ax + 0.2, 0.72, 0.018], [ax + 0.33, 0.46, 0.009], [ax + 0.27, 0.16, 0.009]], false, 40, 40), { w: 0.034, th: 0.006, ponta: 1, de: 0.3, raiz: 0.9, serra: 0, nerv: 0, tom: 3, s: sd + 9 }); /* colado na testa, numa curva só */ }
  return M.fim(); };
export const Liso: React.FC<CabP> = ({ d, sx, sz, tu, lod }) => { const id = quemE(d.id), longe = lod > 1, b = guarda(`liso|${id}|${longe}`, () => montaLiso(id, longe)), o = (QUEM[id] ?? padrao(id)).orelha; return (<><Peruca b={b} c={d.hairC} sx={sx} sz={sz} tu={tu} bal={0.42} />
  {/* do lado em que o cabelo vai para trás, a orelha aparece */}
  {o && !longe ? <group position={[o * 0.485, -0.065, -0.02]} rotation={[0.08, -o * 0.36, -o * 0.1]}><TM geo={GEO.sphM} c={d.skin} mk="skin" s={[0.075, 0.2, 0.145]} ol={0.85} /><ContornoOrelha s={[0.075, 0.2, 0.145]} /><mesh geometry={DOBRA_ORELHA} material={toonM("#b3a2d6")} position={[o * 0.036, 0.012, 0.004]} rotation={C_ORELHA} scale={[0.09, 0.1, 0.2]} /></group> : null}</>); };
