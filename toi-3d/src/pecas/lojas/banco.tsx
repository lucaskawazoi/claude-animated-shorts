// O BANCO DO LAGO: zero no chão, no meio; quem senta olha para +z. Tampo a 0,46 m, topo do encosto a 0,97 m, 1,87 m de ponta a ponta, braço a 0,69 m.
// Duas laterais de ferro fundido (seção de viga: aba, sulco, nervura; volutas de verdade), oito réguas que atravessam o ferro e aparecem do lado de fora.
// Quem usou: o avô senta sempre em x = 0,42 (`AVO_X`; tinta gasta, madeira polida, mais fundo) e o neto ao lado, em x = -0,04 (`NETO_X`). A caneca marcou o braço do lado do avô.
import React from "react";
import * as THREE from "three";
import { V3, cl, mix, rnd, sm } from "../../v4/num";
import { Cano, Copias, P, Parafuso, geo, superficie } from "../formas";
import { mat } from "../materia";

type V2 = [number, number];
/** onde cada um senta (x, em metros; com `lado={-1}` troca o sinal) */
export const AVO_X = 0.42, NETO_X = -0.04;
const FX = 0.905, SOLO = 0.045, FERRO = "#1f6054", PI = Math.PI;

// ---------------- ruído puro (tabela sorteada uma vez) ----------------
let tab: Float32Array | null = null;
const TB = () => { if (!tab) { tab = new Float32Array(65536); for (let i = 0; i < 65536; i++) tab[i] = rnd(i * 1.37 + 5); } return tab; };
const ru = (x: number, y: number) => { const H = TB(), a = Math.floor(x), b = Math.floor(y), f = x - a, g = y - b, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), k = (p: number, q: number) => H[(p * 1619 + q * 31337) & 65535], c = k(a, b), d = k(a, b + 1); return c + (k(a + 1, b) - c) * u + (d + (k(a + 1, b + 1) - d) * u - c - (k(a + 1, b) - c) * u) * v; };
const gau = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2));
const rgb = (h: string): V3 => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as V3;
const mx = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

// ---------------- pintura por UV: cor + (tinta 1 · madeira ou ferro nu 0..0,5) + relevo da casca de tinta ----------------
type Ponto = { c: V3; /** 0 = tinta inteira · 0,5 = nu e áspero · 1 = nu e polido pelo uso */ nu: number; /** altura 0..1 */ h: number };
const pintado = new Map<string, [THREE.DataTexture, THREE.DataTexture]>();
const pinta = (k: string, W: number, H: number, f: (u: number, v: number) => Ponto) => { const ja = pintado.get(k); if (ja) return ja; const a = new Uint8Array(W * H * 4), b = new Uint8Array(W * H * 4);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const o = (j * W + i) * 4, q = f((i + 0.5) / W, (j + 0.5) / H); a[o] = cl(q.c[0], 0, 255); a[o + 1] = cl(q.c[1], 0, 255); a[o + 2] = cl(q.c[2], 0, 255); a[o + 3] = 255 * (1 - cl(q.nu)); b[o] = b[o + 1] = b[o + 2] = 255 * cl(q.h); b[o + 3] = 255; }
  const t = [a, b].map((d, i) => { const x = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); x.colorSpace = i ? THREE.NoColorSpace : THREE.SRGBColorSpace; x.wrapS = THREE.ClampToEdgeWrapping; x.wrapT = THREE.RepeatWrapping; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.magFilter = THREE.LinearFilter; x.anisotropy = 8; x.needsUpdate = true; return x; }) as [THREE.DataTexture, THREE.DataTexture]; pintado.set(k, t); return t; };
/** a matéria da casa com a pintura por cima: onde está nu, o fio da madeira aparece inteiro e o polido brilha (ou o ferro vira metal) */
const comPintura = (tipo: "pau" | "ferro", t: [THREE.DataTexture, THREE.DataTexture], sem: number) => { const pau = tipo === "pau", M = pau ? mat("madeiraPintada", "#ffffff", { map: t[0], bump: t[1], sem, eixo: 0, gasto: 0.5, lasca: 0, sob: "#cf9c66" }) : mat("metalPintado", "#ffffff", { map: t[0], bump: t[1], sem, eixo: 2, gasto: 0.5, lasca: 0, nf: 0.5, varia: 0.14, sob: "#8a5031" });
  if (!M.userData.banco) { M.userData.banco = true; M.bumpScale = pau ? 0.75 : 0.5; const antes = M.onBeforeCompile, k0 = M.customProgramCacheKey.bind(M);
    M.onBeforeCompile = (s, r) => { antes.call(M, s, r); s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n float nuB = 1. - texture2D(map, vMapUv).a;").replace("vec3(2.2 * cF)", pau ? "vec3(2.2 * mix(cF, .8, smoothstep(.15, .45, nuB)))" : "vec3(2.2 * cF)")
      .replace("float roughnessFactor = gR_;", `float roughnessFactor = mix(mix(gR_, .8, smoothstep(.15, .45, nuB)), ${pau ? ".36" : ".3"}, smoothstep(.55, .95, nuB));`).replace("float metalnessFactor = gMe_;", pau ? "float metalnessFactor = gMe_;" : "float metalnessFactor = mix(gMe_, .3, smoothstep(.55, .95, nuB));"); };
    M.customProgramCacheKey = () => `banco|${tipo}|${k0()}`; }
  return M; };

// ---------------- ferro fundido ----------------
/** a seção da peça fundida [x, s]: x em meias espessuras, s em meias larguras. Coroa boleada, aba, sulco e um filete no meio */
const Q4: V2[] = [[0, 1.05], [0.5, 1.0], [0.85, 0.84], [1, 0.6], [0.92, 0.42], [0.74, 0.26], [0.84, 0]];
const SEC: V2[] = (() => { const d = [...Q4, ...Q4.slice(0, 6).reverse().map(([x, s]) => [x, -s] as V2)]; return [...d, ...d.slice(1, 12).reverse().map(([x, s]) => [-x, s] as V2)]; })();
/** o ponto da seção em v 0..1 (a pintura e a malha usam a mesma conta) */
const secEm = (v: number): V2 => { const q = (((v % 1) + 1) % 1) * SEC.length, i = Math.floor(q) % SEC.length, f = q - Math.floor(q), a = SEC[i], b = SEC[(i + 1) % SEC.length]; return [mix(a[0], b[0], f), mix(a[1], b[1], f)]; };
const curvaDe = (pts: V2[]) => { const c = new THREE.CatmullRomCurve3(pts.map(([z, y]) => new THREE.Vector3(0, y, z)), false, "centripetal"); c.arcLengthDivisions = 500; return c; };
/** barra fundida: a seção corre por uma curva do plano z-y e engrossa e afina: `w` = largura na curva, `e` = espessura em x */
const barra = (k: string, pts: V2[], n: number, w: (u: number) => number, e: (u: number) => number, sem = 0) => geo(`bl${k}|${sem}`, () => { const Q = curvaDe(pts).getSpacedPoints(n), M = SEC.length, pos: number[] = [], uv: number[] = [], ix: number[] = [];
  for (let i = 0; i <= n; i++) { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n, i + 1)], l = Math.hypot(b.z - a.z, b.y - a.y) || 1, tz = (b.z - a.z) / l, ty = (b.y - a.y) / l, u = i / n, W = w(u) / 2, E = e(u) / 2;
    for (let j = 0; j <= M; j++) { const [x, s] = SEC[j % M], z0 = Q[i].z - ty * s * W, y0 = Q[i].y + tz * s * W, g = 1 + 0.02 * Math.sin(z0 * 170 + sem * 9 + x) * Math.sin(y0 * 150 + sem * 5) + 0.012 * Math.sin((z0 + y0) * 410 + x * 3); pos.push(x * E * g, Q[i].y + (y0 - Q[i].y) * g, Q[i].z + (z0 - Q[i].z) * g); uv.push(u, j / M); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, c = a + M + 1; ix.push(a, c, a + 1, a + 1, c, c + 1); }
  for (const i of [0, n]) { const c = pos.length / 3; pos.push(0, Q[i].y, Q[i].z); uv.push(i / n, 0); for (let j = 0; j < M; j++) { const a = i * (M + 1) + j; i ? ix.push(c, a + 1, a) : ix.push(c, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (M + 1), b = a + M, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g; });
/** voluta: espiral que fecha no olho. `a0` em graus, `g` = voltas (sinal = lado) */
const voluta = (c: V2, r0: number, r1: number, a0: number, g: number): V2[] => { const n = Math.ceil(Math.abs(g) * 14); return Array.from({ length: n + 1 }, (_, i) => { const u = i / n, r = r0 * (r1 / r0) ** u, a = (a0 * PI) / 180 + g * 2 * PI * u; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; }); };
const cv = (ks: V2[]) => (u: number) => { let i = 1; while (i < ks.length - 1 && u > ks[i][0]) i++; const [a, x] = ks[i - 1], [b, y] = ks[i]; return mix(x, y, sm(a, b, u)); };

const OLHO_B: V2 = [0.156, 0.557], OLHO_T: V2 = [-0.125, 0.533], OLHO_E: V2 = [-0.36, 0.925];
const POSTE: V2[] = [[-0.319, 0.034], [-0.287, 0.12], [-0.245, 0.24], [-0.225, 0.36], [-0.222, 0.45], [-0.234, 0.54], [-0.261, 0.66], [-0.291, 0.79], [-0.312, 0.875], ...voluta(OLHO_E, 0.042, 0.011, 0, 1.45)];
const BRACO: V2[] = [[-0.272, 0.716], [-0.2, 0.69], [-0.11, 0.676], [0, 0.672], [0.1, 0.679], [0.18, 0.679], [0.243, 0.652], [0.274, 0.6], [0.262, 0.54], [0.217, 0.5], ...voluta(OLHO_B, 0.069, 0.013, -90, -1.6)];
const ROLO: V2[] = [[-0.035, 0.67], [-0.1, 0.654], [-0.157, 0.617], [-0.184, 0.56], [-0.17, 0.507], ...voluta(OLHO_T, 0.05, 0.011, -90, 1.5)];
const TRILHO: V2[] = [[-0.222, 0.455], [-0.15, 0.449], [-0.04, 0.444], [0.07, 0.448], [0.15, 0.452], [0.215, 0.446], [0.256, 0.428]];
const PERNA: V2[] = [[0.25, 0.43], [0.226, 0.36], [0.213, 0.27], [0.223, 0.17], [0.254, 0.095], [0.281, 0.062], [0.289, 0.03]];
const ARCO: V2[] = [[0.214, 0.235], [0.186, 0.32], [0.12, 0.383], [0.02, 0.411], [-0.08, 0.406], [-0.166, 0.36], [-0.226, 0.28]];
const wBraco = cv([[0, 0.034], [0.12, 0.028], [0.3, 0.031], [0.5, 0.036], [0.62, 0.028], [0.85, 0.02], [1, 0.015]]), eBraco = cv([[0, 0.044], [0.14, 0.05], [0.3, 0.078], [0.42, 0.074], [0.55, 0.05], [0.8, 0.04], [1, 0.034]]);

/** o braço, por UV: verde da casa, ferro polido onde a mão descansa e a roda da caneca do avô */
const pintaBraco = (avo: boolean, sem: number) => { const L = curvaDe(BRACO).getLength(), uC = 0.355 / L, V = rgb(FERRO), OX = rgb("#9c5430"), NU = rgb("#b3a792"), PO = rgb("#c4b086");
  return pinta(`braco${avo}|${sem}`, 1536, 512, (u, v) => { const [x, s] = secEm(v), d = (u - uC) * L, X = (x * eBraco(u)) / 2, topo = sm(0.62, 0.95, s), n1 = ru(d * 90 + sem * 31, x * 7 + s * 5), n2 = ru(d * 340 + sem * 17, x * 26 + s * 19), n = n1 * 0.6 + n2 * 0.4; let c = mx(V, rgb("#2f7c69"), 0.5 * ru(d * 26 + 9, x * 2 + sem)), nu = 0, h = 0.8;
    c = mx(c, rgb("#133f3c"), 0.45 * sm(0.5, 0.15, Math.abs(s)));
    const mao = topo * ((avo ? 0.86 : 0.45) * gau(d, 0.088, 0.05) * (0.75 + 0.5 * ru(d * 38 + 3, x * 3 + sem)) + (avo ? 0.4 : 0.26) * gau(d, -0.09, 0.08)) + 0.16 * sm(0.8, 1, Math.abs(s)) + 0.1, t = mao + (n - 0.5) * 0.9;
    if (t > 0.6) { const k = sm(0.6, 0.66, t), p = sm(0.68, 1.05, t) * sm(0.55, 0.8, mao); c = mx(c, mx(mx(OX, rgb("#5d4a3c"), 0.5 * n1), mx(NU, rgb("#7d7263"), 0.6 * ru(d * 16, x * 40)), p), k); nu = k * mix(0.45, 0.86, p); h = 0.8 - 0.35 * k; }
    if (avo && s > 0.4) { const r = Math.hypot(d * 1.0, X - 0.002), an = Math.atan2(X, d), falha = sm(0.24, 0.55, ru(an * 2.2 + 11, 3.3)), a1 = sm(0.0034, 0.0016, Math.abs(r - 0.0275)) * falha, a2 = 0.6 * sm(0.0024, 0.001, Math.abs(Math.hypot(d - 0.011, X + 0.005) - 0.0275)) * sm(0.45, 0.7, ru(an * 1.7 + 4, 8.1)), k = Math.max(a1, a2) * (0.72 + 0.28 * n2); c = mx(c, PO, k); nu = mix(nu, 0.35, k); c = mx(c, rgb("#7d5a34"), 0.35 * sm(0.0275, 0.02, r) * sm(0.35, 0.8, n1)); }
    return { c, nu, h }; }); };

const Lateral: React.FC<{ x: number; avo: boolean; sem: number }> = ({ x, avo, sem }) => { const o = { gasto: 0.52, lasca: 0.2, sob: "#8a5031", poeira: 0.5, nf: 0.55, varia: 0.16, sem: sem * 0.37 }, f = { m: "metalPintado" as const, c: FERRO, o };
  const disco = geo("bl-disco", () => { const L = ([[0.0001, 0.031], [0.006, 0.0305], [0.011, 0.027], [0.0135, 0.0225], [0.0185, 0.0215], [0.022, 0.0235], [0.0255, 0.0285], [0.03, 0.03], [0.0345, 0.0275], [0.037, 0.021], [0.0375, 0]] as V2[]), p = [...L, ...L.slice(0, 10).reverse().map(([a, b]) => [a, -b] as V2)].reverse(); const g = new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 40); g.rotateZ(-PI / 2); return g; });
  const olho = (r: number, e: number) => geo(`bl-olho${r}|${e}`, () => { const g = new THREE.SphereGeometry(1, 24, 16); g.scale(e, r, r); return g; });
  const pe = geo("bl-pe", () => { const s = new THREE.Shape(); s.absellipse(0, 0, 0.056, 0.036, 0, 2 * PI); const g = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelOffset: -0.004, bevelSegments: 3, curveSegments: 28 }); g.rotateX(-PI / 2); g.translate(0, 0.002, 0); return g; });
  const anel = (k: string, c: V2, d: V2, w: number, e: number) => barra(`anel${k}`, [[c[0] - d[0] * 0.009, c[1] - d[1] * 0.009], [c[0], c[1]], [c[0] + d[0] * 0.009, c[1] + d[1] * 0.009]], 6, (u) => w * (0.8 + 0.2 * Math.sin(PI * u)), (u) => e * (0.8 + 0.2 * Math.sin(PI * u)));
  return <group position={[x, 0, 0]}>
    <P geo={barra("poste", POSTE, 112, cv([[0, 0.04], [0.12, 0.031], [0.34, 0.046], [0.62, 0.044], [0.78, 0.034], [1, 0.015]]), cv([[0, 0.046], [0.12, 0.042], [0.34, 0.052], [0.8, 0.05], [1, 0.036]]), sem)} {...f} />
    <P geo={barra("braco", BRACO, 118, wBraco, eBraco, sem)} m={comPintura("ferro", pintaBraco(avo, sem), sem * 0.21)} />
    <P geo={barra("rolo", ROLO, 72, cv([[0, 0.014], [0.25, 0.023], [0.55, 0.022], [1, 0.013]]), cv([[0, 0.04], [0.5, 0.042], [1, 0.032]]), sem)} {...f} />
    <P geo={barra("trilho", TRILHO, 30, () => 0.057, () => 0.05, sem)} {...f} />
    <P geo={barra("perna", PERNA, 40, cv([[0, 0.058], [0.35, 0.044], [0.75, 0.029], [1, 0.04]]), cv([[0, 0.05], [0.75, 0.041], [1, 0.046]]), sem)} {...f} />
    <P geo={barra("arco", ARCO, 36, cv([[0, 0.014], [0.3, 0.022], [0.7, 0.022], [1, 0.014]]), () => 0.034, sem)} {...f} />
    <P geo={anel("a", [0.2225, 0.172], [0.22, -0.97], 0.042, 0.054)} {...f} /><P geo={anel("b", [-0.2655, 0.178], [0.36, 0.93], 0.044, 0.055)} {...f} /><P geo={anel("c", [-0.213, 0.694], [0.94, -0.33], 0.041, 0.057)} {...f} />
    <P geo={disco} p={[0, 0.429, 0.257]} {...f} />
    <P geo={olho(0.0165, 0.024)} p={[0, OLHO_B[1], OLHO_B[0]]} {...f} /><P geo={olho(0.0135, 0.0215)} p={[0, OLHO_T[1], OLHO_T[0]]} {...f} /><P geo={olho(0.0135, 0.0235)} p={[0, OLHO_E[1], OLHO_E[0]]} {...f} />
    <P geo={pe} p={[0, SOLO - 0.001, 0.29]} {...f} /><P geo={pe} p={[0, SOLO - 0.001, -0.317]} {...f} />
  </group>; };

// ---------------- as réguas ----------------
type Regua = { z: number; y: number; /** ângulo da régua em volta de x */ a: number; w: number; e: number; cor: string; enc?: boolean; arco?: number; nova?: boolean; torce?: number };
const naCurva = (pts: V2[], q: number, w: number, e: number, cor: string, x: Partial<Regua> = {}): Regua => { const c = curvaDe(pts); let u = 0.5, a = 0, b = 1; for (let i = 0; i < 24; i++) { u = (a + b) / 2; const p = c.getPointAt(u); (x.enc ? p.y > q : p.z < q) ? (a = u) : (b = u); } const p = c.getPointAt(u), t = c.getTangentAt(u); return { z: p.z, y: p.y, a: -Math.atan2(t.y, t.z), w, e, cor, ...x }; };
let RG: Regua[] | null = null;
/** 0..4 = assento, de trás para a frente · 5..7 = encosto, de cima para baixo */
const reguas = (): Regua[] => (RG ??= [
  ...[-0.166, -0.074, 0.018, 0.11].map((z, i) => naCurva(TRILHO, z, [0.079, 0.081, 0.078, 0.08][i], 0.032, ["#d9482b", "#e2532f", "#d5452b", "#e0502c"][i], { torce: [0.004, -0.003, 0.005, -0.004][i] })), naCurva(TRILHO, 0.2, 0.08, 0.034, "#e4562f", { torce: 0.003 }),
  ...[0.883, 0.738, 0.594].map((y, i) => naCurva(POSTE.slice(4, 10).reverse(), y, [0.122, 0.112, 0.124][i], [0.027, 0.024, 0.027][i], ["#df4f2d", "#dfb06c", "#d6472b"][i], { enc: true, arco: i ? 0 : 0.022, nova: i === 1, torce: [0.002, -0.007, 0.003][i] }))]);
const LR = 1.853, seno = Math.sin;
/** quanto o corpo de cada um pesa ali (x já do lado do avô) */
const corpo = (X: number, r: Regua, a: number) => { const z = r.z + a * Math.cos(r.a); return r.enc ? { avo: 0.8 * gau(X, AVO_X, 0.17) * (r.y > 0.8 ? 0.75 : 1), neto: 0.45 * gau(X, NETO_X, 0.1) * (r.y > 0.8 ? 0.2 : 1) } : { avo: gau(X, AVO_X, 0.185) * mix(0.72, 1, sm(-0.22, -0.02, z)), neto: gau(X, NETO_X, 0.115) * sm(-0.16, 0.05, z) }; };
const geoRegua = (i: number, lado: number) => geo(`bl-regua${i}|${lado}`, () => { const r = reguas()[i], { w, e } = r, q = r.nova ? 0.0035 : 0.0075, nx = 88, hw = w / 2, he = e / 2, P0 = 2 * (w + e), sec: [number, number, number][] = []; // [a, n, s]
  const canto = (ca: number, cn: number, a0: number, s0: number) => { for (let k = 0; k <= 4; k++) { const t = a0 + (k / 4) * (PI / 2); sec.push([ca + q * Math.cos(t), cn + q * seno(t), s0 - q + (2 * q * k) / 4]); } };
  sec.push([0, -he, 0]); canto(hw - q, -he + q, -PI / 2, hw); sec.push([hw, 0, hw + he]); canto(hw - q, he - q, 0, hw + e); for (let k = 1; k < 8; k++) { const a = mix(hw - q, -hw + q, k / 8); sec.push([a, he, hw + e + (hw - a)]); } canto(-hw + q, he - q, PI / 2, w + hw + e); sec.push([-hw, 0, w + hw + e + he]); canto(-hw + q, -he + q, PI, w + hw + 2 * e); sec.push([0, -he, P0]);
  const M = sec.length, pos: number[] = [], uv: number[] = [], ix: number[] = [], L = r.nova ? LR - 0.012 : LR;
  for (let k = 0; k <= nx; k++) { const u = k / nx, x = (u - 0.5) * L, X = x * lado; for (const [a0, n0, s] of sec) { let a = a0, n = n0; const c = corpo(X, r, a), top = sm(-he * 0.4, he * 0.8, n), qt = sm(hw - q * 2.2, hw, Math.abs(a)) * top, j = ru(x * 24 + i * 13, Math.sign(a) * 3 + i), j2 = ru(x * 70 + i * 5, Math.sign(a) * 7 + i);
      if (r.arco && a < 0) a -= r.arco * (1 - (x / 0.94) ** 2) * (-a / hw); // topo do encosto em arco
      n += top * (0.0012 * (1 - (a0 / hw) ** 2) - (r.enc ? 0.004 : 0.0135) * c.avo - (r.enc ? 0.001 : 0.0045) * c.neto) - (r.enc ? 0 : 0.007 * gau(X, AVO_X, 0.28)); // coroa, fundo gasto, régua que cedeu
      n -= qt * (0.0035 * sm(0.55, 0.9, j) + 0.0015 * sm(0.6, 0.9, j2)); a -= Math.sign(a) * qt * (0.004 * sm(0.55, 0.9, j) + (i === 4 && a > 0 ? 0.004 * (0.4 + c.avo) : 0)); // quina comida
      n += 0.0012 * seno(x * 3.1 + i * 2) + a * 0.02 * seno(x * 1.7 + i * 1.3); a += 0.0014 * seno(x * 2.3 + i * 4);
      pos.push(x, n, a); uv.push(u, s / P0); } }
  for (let k = 0; k < nx; k++) for (let j = 0; j < M - 1; j++) { const a = k * M + j, c = a + M; ix.push(a, c, a + 1, a + 1, c, c + 1); }
  for (const k of [0, nx]) { const b = pos.length / 3; pos.push(pos[k * M * 3], 0, 0); uv.push(k ? 0.999 : 0.001, 0.1); for (let j = 0; j < M; j++) { const o = (k * M + j) * 3; pos.push(pos[o], pos[o + 1], pos[o + 2]); uv.push(k ? 0.999 : 0.001, 0.1 + (0.02 * j) / M); } for (let j = 0; j < M - 1; j++) k ? ix.push(b, b + 2 + j, b + 1 + j) : ix.push(b, b + 1 + j, b + 2 + j); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; });

/** a madeira de uma régua: tinta tomate desbotada, resto da pintura antiga (creme) na borda da casca, madeira nua que o corpo poliu, ferrugem escorrida do parafuso */
const pintaRegua = (i: number, lado: number) => { const r = reguas()[i], { w, e } = r, hw = w / 2, P0 = 2 * (w + e), L = LR, T = rgb(r.cor), TS = mx(T, [255, 158, 112], 0.42), CR = rgb("#f0d8aa"), M1 = rgb("#d09a5f"), M2 = rgb("#a98a68"), M3 = rgb("#c4824a"), FG = rgb("#6e3420"), par = r.enc ? [-0.032, 0.032] : [0];
  return pinta(`regua${i}|${lado}`, 2048, r.enc ? 256 : 192, (u, v) => { const x = (u - 0.5) * L, X = x * lado, s = v * P0; let a: number, face: number; // face 0 baixo · 1 beira +a · 2 cima · 3 beira -a
    if (s < hw) { a = s; face = 0; } else if (s < hw + e) { a = hw; face = 1; } else if (s < hw + e + w) { a = hw - (s - hw - e); face = 2; } else if (s < hw + 2 * e + w) { a = -hw; face = 3; } else { a = s - P0; face = 0; }
    const up = face === 2 ? 1 : face ? sm(0, e, face === 1 ? s - hw : hw + e + w + e - s) : 0, A = i * 7.3 + (face ? s : a), veio = ru(x * 2.4 + i * 9, A * 330), v2 = ru(x * 7 + i * 3, A * 760), n = ru(x * 8 + i * 11, A * 85) * 0.5 + ru(x * 27 + i * 5, A * 240) * 0.3 + ru(x * 2.6 + i, A * 20) * 0.2, lar = ru(x * 3.1 + i * 17, A * 9);
    if (r.nova) { let c = mx(T, rgb("#cf9550"), 0.55 * sm(0.45, 0.85, veio) + 0.25 * v2 * sm(0.3, 0.8, lar)), h = 0.6 - 0.15 * sm(0.5, 0.9, veio); c = mx(c, rgb("#a89679"), 0.4 * sm(0.45, 0.85, ru(x * 2.2 + 4, A * 14)) * (0.4 + 0.6 * up)); for (const [nx, na, nr] of [[-0.52, 0.017, 0.011], [0.13, -0.022, 0.008], [0.66, 0.026, 0.0095]]) { const d = Math.hypot((x - nx) * 0.62, a - na) / nr; if (face === 2 || face === 0) { c = mx(c, rgb("#8a5226"), sm(1.05, 0.55, d)); c = mx(c, rgb("#b97a3c"), 0.6 * sm(2.6, 1, d) * sm(0.35, 0.7, 0.5 + 0.5 * seno(d * 11))); h -= 0.2 * sm(1.1, 0.9, d) * sm(0.7, 0.9, d); } } return { c, nu: 0.42, h }; }
    const tras = r.enc && face === 0, c0 = corpo(X, r, a), bF = i === 4 ? sm(0.016, 0.038, a) * (face === 1 ? mix(0.35, 1, up) : 1) : 0, bG = face === 2 ? sm(hw - 0.012, hw, Math.abs(a)) : 0, W = up * (0.92 * c0.avo + 0.55 * c0.neto) + bF * (0.3 + 0.32 * sm(0.35, 0.7, ru(x * 5 + 3, 1.5)) + 0.3 * (c0.avo + c0.neto)) + (tras ? 0.05 + 0.3 * sm(0.5, 0.78, lar) + 0.2 * sm(hw - 0.02, hw, Math.abs(a)) : 0) + (i === 5 ? (face === 3 ? 0.34 : up && a < 0 ? 0.26 * sm(hw - 0.016, hw, -a) : 0) * (0.5 + sm(0.3, 0.7, ru(x * 4 + 8, 2.5))) : 0) + 0.17 * bG + 0.1 * (up ? sm(0.55, 0.8, lar) : 0) + 0.2, t = W + (n - 0.5) * 0.95;
    const cl0 = tras ? 0.85 : up; let c = mx(T, TS, cl0 * (0.25 + 0.6 * lar) * (0.7 + 0.3 * v2)), nu = 0, h = 0.95 - 0.06 * veio; c = mx(c, mx(T, [70, 14, 20], 0.5), 0.42 * (1 - cl0) + 0.25 * sm(0.75, 0.95, veio) * cl0);
    if (t > 0.6) { const k = sm(0.6, 0.612, t), k2 = sm(0.618, 0.634 + 0.02 * v2, t), pol = sm(0.62, 1.0, W) * up; let m = mx(M1, M2, 0.55 * sm(0.35, 0.75, lar) * (1 - pol)); m = mx(m, M3, 0.75 * pol); m = mx(m, [92, 56, 34], 0.42 * sm(0.55, 0.9, veio) + 0.12 * v2); const cre = sm(0.42, 0.62, ru(x * 11 + i * 4, A * 45)); c = mx(c, mx(mx(mx(T, [96, 50, 34], 0.6), CR, cre), m, k2), k); nu = k2 * mix(0.45, 1, pol); h = mix(h, mix(0.78, 0.5 - 0.28 * sm(0.5, 0.9, veio) * (1 - 0.7 * pol), k2), k); }
    if (face === 2) for (const ex of [-0.845, 0, 0.845]) for (const pa of ex ? par : [0]) { const dx = Math.abs(x - ex), da = a - pa; if (dx < 0.03) { const k = 0.75 * sm(0.0175, 0.012, Math.hypot(dx, da)) + 0.5 * gau(dx, 0, 0.0055 + 0.02 * Math.max(0, da)) * sm(-0.004, 0.004, da) * sm(0.05, 0.008, da) * (0.5 + 0.5 * v2); c = mx(c, FG, cl(k) * 0.8); } }
    const pon = sm(0.9, 0.908, Math.abs(x)); if (pon > 0) { c = mx(c, r.nova ? T : [172 - 50 * v2, 122 - 40 * v2, 78 - 26 * v2], 0.92 * pon); nu = mix(nu, 0.4, pon); } return { c, nu, h }; }); };

const CABECA = () => geo("bl-cabeca", () => new THREE.LatheGeometry(([[0.0001, -0.002], [0.0125, -0.002], [0.0125, 0.0008], [0.0118, 0.0014], [0.0089, 0.0015], [0.0088, 0.003], [0.0074, 0.0053], [0.0042, 0.0068], [0.0001, 0.0072]] as V2[]).map(([a, b]) => new THREE.Vector2(a, b)), 20));
const SEXT = () => geo("bl-sext", () => { const g = new THREE.CylinderGeometry(0.0105, 0.0118, 0.009, 6); g.translate(0, 0.0045, 0); return g.toNonIndexed(); });

// ---------------- sapata, musgo, folha ----------------
const sapata = (k: number) => geo(`bl-sapata${k}`, () => { const s: V3 = [0.2, 0.1, 0.745], g = new THREE.BoxGeometry(s[0], s[1], s[2], 14, 8, 46), idx = g.index!, a = g.attributes.position, r = 0.012, mapa = new Map<string, number>(), novo: number[] = [], de: number[] = [];
  for (let i = 0; i < a.count; i++) { const kk = [a.getX(i), a.getY(i), a.getZ(i)].map((v) => v.toFixed(4)).join(); let j = mapa.get(kk); if (j === undefined) { j = novo.length / 3; mapa.set(kk, j); novo.push(a.getX(i), a.getY(i), a.getZ(i)); } de.push(j); }
  for (let i = 0; i < novo.length; i += 3) { const p = [novo[i], novo[i + 1], novo[i + 2]], q = p.map((v, j) => cl(v, -s[j] / 2 + r, s[j] / 2 - r)), d = p.map((v, j) => v - q[j]), l = Math.hypot(d[0], d[1], d[2]); if (l > 0) p.forEach((_, j) => (p[j] = q[j] + (d[j] / l) * r)); const w = 0.003 * (ru(p[2] * 22 + k * 9, p[0] * 22 + p[1] * 40) - 0.5), lx = p[0] - (k ? 0.1 : -0.1), lz = p[2] - (k ? 0.3725 : -0.3725), q3 = Math.hypot(lx, lz, p[1] - 0.05), corte = 0.021 * sm(0.055, 0.015, q3); // canto quebrado
    novo[i] = p[0] + w - Math.sign(p[0]) * corte; novo[i + 1] = p[1] + (p[1] > 0 ? w * 0.7 - corte * 0.8 : 0); novo[i + 2] = p[2] + w - Math.sign(p[2]) * corte; }
  const h = new THREE.BufferGeometry(); h.setAttribute("position", new THREE.Float32BufferAttribute(novo, 3)); h.setIndex(Array.from(idx.array, (i) => de[i])); h.computeVertexNormals(); return h; });
const tufo = () => geo("bl-tufo", () => { const g = new THREE.SphereGeometry(1, 14, 7, 0, 2 * PI, 0, PI * 0.56), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 1 + 0.2 * seno(x * 5.1 + 1) * seno(z * 4.7) + 0.12 * seno(x * 11 + z * 9 + 2) * seno(y * 8 + x * 6); a.setXYZ(i, x * k, y * k * 0.62, z * k); } g.computeVertexNormals(); return g; });
const Folha: React.FC<{ p: V3; r: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}>
  <P geo={superficie("bl-folha", (u, v) => { const q = v * 2 - 1, L = (u - 0.45) * 0.085, m = 0.027 * Math.pow(seno(PI * Math.min(0.999, u ** 0.8)), 0.85) * (1 + 0.09 * seno(u * 46) * Math.abs(q)); return [L, 0.004 + 0.012 * (u - 0.45) ** 2 * 5 + 0.34 * m * q * q + 0.003 * seno(u * 9 + q * 3) - 0.0016 * Math.exp(-((q / 0.09) ** 2)), q * m]; }, 26, 14, 0.0007)} m="folha" c="#f2a02c" o={{ lado: THREE.DoubleSide, varia: 0.5 }} />
  <Cano pts={[[-0.037, 0.0055, 0], [-0.052, 0.008, 0.003], [-0.066, 0.0075, 0.009]]} d={0.002} m="folha" c="#b86a24" /></group>;

/** O banco. `lado` = em que ponta o avô senta (1 = +x; -1 espelha as marcas) · `folha` = a folha caída no canto vazio do assento */
export const BancoLago: React.FC<{ p?: V3; ry?: number; lado?: 1 | -1; folha?: boolean }> = ({ p = [0, 0, 0], ry = 0, lado = 1, folha = true }) => { const R = reguas();
  const noPau = (i: number, x: number, a: number, n: number): V3 => { const r = R[i], q = r.e / 2 + n + 0.0006; return [x, r.y + q * Math.cos(r.a) - a * seno(r.a), r.z + q * seno(r.a) + a * Math.cos(r.a)]; };
  const cabecas: [V3, V3?, (V3 | number)?, string?][] = R.flatMap((r, i) => (r.nova ? [] : [-0.845, 0, 0.845].flatMap((x, k) => (r.enc && x ? [-0.032, 0.032] : [0]).map((a, j) => { const f = rnd(i * 31 + k * 7 + j * 3); return [noPau(i, x + 0.002 * (f - 0.5), a, 0.0004), [r.a, 0, 0] as V3, 0.94 + 0.12 * f, f > 0.72 ? "#c98a62" : f > 0.4 ? "#ffffff" : "#d8e6e2"] as [V3, V3, number, string]; }))));
  /** ponto [z, y] atrás da régua do encosto, a `d` do miolo dela */
  const tras = (i: number, a: number, d: number): V2 => { const [, y, z] = noPau(i, 0, a, -d - 0.0006 - R[i].e / 2); return [z, y]; };
  const n1 = R[6], musgo: [V3, V3?, (V3 | number)?, string?][] = Array.from({ length: 190 }, (_, i) => { const f = (k: number) => rnd(i * 17 + k * 5 + 3), l = i % 2 ? 1 : -1, m = Math.floor(f(9) * 5), topo = m < 2, C = rnd(m * 13 + (l > 0 ? 1 : 0) * 29 + 2), e = (k: number) => (f(k) + f(k + 20) - 1), s = 0.0032 + 0.0066 * f(1) ** 2 * (1.2 - Math.abs(e(3))), cx = topo ? (m ? 1 : -1) * 0.078 : -0.08 + 0.16 * C, x = l * FX + cl(cx + e(3) * (topo ? 0.024 : 0.034), -0.097, 0.097), z = topo ? 0.352 - (m ? 0.004 : 0.012) - Math.abs(e(4)) * (0.03 + 0.04 * C) : 0.3575, y = topo ? SOLO - 0.0015 : cl(0.002 + 0.043 * Math.abs(e(5)), 0, 0.043); return [[x, y, z], [topo ? 0 : PI / 2 - 0.3, f(6) * 6, 0], [s * 1.25, s * 0.95, s * 1.1], ["#ffffff", "#dfe8b0", "#b9cf92", "#f0f3c8", "#cfc88a"][i % 5]]; });
  return <group position={p} rotation={[0, ry, 0]}>
    <Lateral x={FX} avo={lado > 0} sem={1} /><Lateral x={-FX} avo={lado < 0} sem={2} />
    {R.map((r, i) => <P key={i} geo={geoRegua(i, lado)} p={[0, r.y, r.z]} r={[r.a, 0, r.torce ?? 0]} m={comPintura("pau", pintaRegua(i, lado), i * 0.137 + 0.05)} />)}
    <Copias geo={CABECA()} ms={cabecas} m="metalPintado" c="#3f5a5c" o={{ gasto: 0.7, lasca: 0.2, sob: "#a5643c" }} />
    {/* a régua trocada: cada parafuso de um jeito */}
    <Parafuso p={noPau(6, -0.838, -0.026, 0)} r={[n1.a - PI / 2, 0, 0]} d={0.0165} giro={0.3} /><Parafuso p={noPau(6, -0.851, 0.03, 0)} r={[n1.a - PI / 2, 0, 0]} d={0.0145} giro={1.9} m="aluminio" c="#dfe4ea" />
    <Parafuso p={noPau(6, 0.846, -0.021, 0)} r={[n1.a - PI / 2 + 0.12, 0.1, 0]} d={0.019} giro={2.5} m="latao" c="#e3b23c" /><P geo={SEXT()} p={noPau(6, 0.839, 0.029, 0)} r={[n1.a, 0.4, 0]} m="aluminio" c="#c2c8d0" />
    <Parafuso p={noPau(6, 0.004, 0.006, 0)} r={[n1.a - PI / 2, 0, 0]} d={0.015} giro={1.1} m="latao" c="#d9a441" />
    <Copias geo={SEXT()} ms={[5, 6, 7].map((i) => [noPau(i, 0.001, 0, -0.0199 - R[i].e / 2), [R[i].a + PI, 0.5 * i, 0], 0.85] as [V3, V3, number])} m="ferro" c="#77706a" o={{ sob: "#a5643c" }} />
    {/* cinta do meio (por baixo e por trás das réguas) e tirante com porca */}
    <P geo={superficie("bl-cinta", (() => { const c = new THREE.CatmullRomCurve3(([[0.21, 0.4268], [0.16, 0.4322], [0.07, 0.4295], [-0.04, 0.4255], [-0.15, 0.43], [-0.212, 0.4365], [-0.243, 0.468], ...([[7, 0.05], [7, -0.05], [6, 0.03], [6, -0.03], [5, 0.05], [5, -0.032]] as V2[]).map(([i, a]) => tras(i, a, 0.0188))] as V2[]).map(([z, y]) => new THREE.Vector3(0, y, z)), false, "centripetal"); c.arcLengthDivisions = 300; return (u: number, v: number): V3 => { const q = c.getPointAt(u); return [(v - 0.5) * 0.034, q.y, q.z]; }; })(), 60, 3, 0.004)} m="metalPintado" c={FERRO} o={{ gasto: 0.5, lasca: 0.35, sob: "#9a5a36", lado: THREE.DoubleSide }} />
    <Cano pts={[[-0.935, 0.409, 0.02], [0.935, 0.409, 0.02]]} reto d={0.013} m="ferro" c="#4a5a5e" />
    {[1, -1].map((l) => <React.Fragment key={l}><P geo={SEXT()} p={[l * 0.9215, 0.409, 0.02]} r={[0.3 * l, 0, (-l * PI) / 2]} m="ferro" c="#6d6a66" o={{ sob: "#a5643c" }} />
      <P geo={sapata(l > 0 ? 1 : 0)} p={[l * FX, SOLO - 0.05, -0.013]} m="concreto" c="#d3c39d" o={{ poeira: 0.35, varia: 0.3 }} /></React.Fragment>)}
    <Copias geo={SEXT()} ms={[1, -1].flatMap((l) => [0.29, -0.317].flatMap((z, j) => [1, -1].map((d, k) => [[l * FX + d * 0.041, SOLO + 0.0085, z], [0, rnd(j * 3 + k + l * 7) * 3, 0], 0.72 + 0.1 * rnd(j + k * 5 + l)] as [V3, V3, number])))} m="ferro" c="#7a6a5c" o={{ sob: "#b0693c" }} />
    <Copias geo={tufo()} ms={musgo} m="toalha" c="#66873a" o={{ varia: 0.4 }} />
    {folha ? <Folha p={[-0.63 * lado, 0.4665, 0.06]} r={[0.04, 0.7, 0.03]} /> : null}
  </group>; };
