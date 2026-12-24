// AS CARETAS BONITAS · Lucas, 24/12 04h02: «as expressões devem ser mais bonitinhas. Apenas o nojo deve ser feio, essa eh a graça». Quem congela o quadro quer de figurinha.
// Entram com os MESMOS nomes das de `nanquim.ts` (o filme não muda nada); de lá ficam só `nojo` e `semGraca`. Regra: rosto de sempre, olho grande com brilho desenhado, boca de forma limpa (uma cor, a língua, uma faixa de dente),
// sobrancelha que diz tudo, topete que reage (`cabelo`), um símbolo no ar. Sem veia, olheira, ruga, dente por dente, gengiva, baba ou narina.
import { CARETAS } from "../../../v4/careta";
import type { FaceDef } from "../../../v4/rosto";
import type { G } from "../../../paint";
import { P2, bola, brilho, cl, curva, dentro, forma, mix, passa, risco, sm } from "./pena";
import { irisDe, pelo } from "./nanquim";
import { mist } from "../../../pecas/olho";
import { arcoDele, denteDele, ele, naBoca, olhoDele, quem, sobrDele, traco } from "./dele";
const S = Math.sin, C = Math.cos, PI = Math.PI;

// ---------------- as peças ----------------
type Ob = { cor: string; /** lugar e tamanho da íris (parte do olho) */ px?: number; py?: number; ir?: number; /** corte da pálpebra de cima: no canto de dentro e no de fora, 0 = aberto, 1 = fechado */ ci?: number; co?: number; t: number; /** brilho que treme */ treme?: number; pupila?: "redonda" | "gato" | "estrela"; agua?: number };
/** a íris da pessoa, acesa (#rrggbb) */
const mist2 = (c: string) => "#" + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(c.slice(i, i + 2), 16) * 1.25 + 34)).toString(16).padStart(2, "0")).join("");
/** a íris de figurinha: degradê, janela de luz; gato e estrela servem em qualquer olho */
const irisB = (g: G, ix: number, iy: number, a: number, b: number, s: number, I: string, o: Ob) => { const k = o.ir ?? 0.74; bola(g, ix, iy, a, b, o.cor); const c = g.createLinearGradient(0, iy - b, 0, iy + b); c.addColorStop(0, "rgba(12,8,32,0.96)"); c.addColorStop(0.42, "rgba(12,8,32,0.62)"); c.addColorStop(0.78, "rgba(12,8,32,0.05)"); c.addColorStop(1, "rgba(255,255,255,0.3)"); bola(g, ix, iy, a, b, c, I, 0.014);
    if (o.pupila === "gato") { forma(g, [[ix, iy - b * 0.78], [ix + a * 0.2, iy], [ix, iy + b * 0.78], [ix - a * 0.2, iy]], "#0c0820"); bola(g, ix, iy + b * 0.62, a * 0.6, b * 0.2, "rgba(214,255,232,0.65)"); } else if (o.pupila === "estrela") estrela(g, ix, iy + b * 0.04, a * 0.8, "#ffd23f", I, 0.012, 0.08 * S(o.t * 5)); else if (k > 0.45) bola(g, ix, iy + b * 0.04, a * 0.42, b * 0.42, "rgba(8,5,24,0.85)");
    const v = (o.treme ?? 0) * S(o.t * 43 + s) * 0.12; if (k > 0.45) { bola(g, ix - a * (0.36 - v), iy - b * 0.4, a * 0.31, b * 0.27, "#ffffff", undefined, 0, -0.3); bola(g, ix + a * (0.42 + v), iy + b * 0.46, a * 0.13, b * 0.11, "#ffffff"); if (o.pupila !== "estrela") bola(g, ix - a * 0.1, iy + b * 0.68, a * 0.34, b * 0.1, "rgba(255,255,255,0.4)"); } else { bola(g, ix - a * (0.3 - v), iy - b * 0.36, a * 0.36, b * 0.32, "#ffffff"); bola(g, ix + a * 0.36, iy + b * 0.38, a * 0.15, b * 0.14, "#ffffff"); } };
/** olho de figurinha: branco com sombra da pálpebra, íris em degradê, janela de luz, traço de cima grosso que sai em ponta */
export const olhoB = (g: G, x: number, y: number, rx: number, ry: number, s: number, I: string, o: Ob) => { if (ele()) return olhoDele(g, x, y, rx, ry, s, I, o, (ix, iy, a, b) => irisB(g, ix, iy, a, b, s, I, o)); const ci = o.ci ?? 0, cо = o.co ?? 0, topo = (u: number) => { const v = (u + 1) / 2, arco = -ry * Math.pow(Math.max(0, 1 - Math.abs(u) ** 2.4), 0.5), corte = mix(mix(-ry, ry, ci), mix(-ry, ry, cо), v); return Math.max(arco, corte); };
  const T: P2[] = [], B: P2[] = []; for (let i = 0; i <= 22; i++) { const u = -1 + (2 * i) / 22; T.push([x + s * u * rx, y + topo(u)]); B.push([x + s * u * rx, y + ry * Math.pow(Math.max(0, 1 - Math.abs(u) ** 2.5), 0.5)]); } const Q = [...T, ...B.slice().reverse()];
  passa(g, Q); g.fillStyle = "#fffdfb"; g.fill(); const ix = x + (o.px ?? 0) * rx, iy = y + (o.py ?? 0) * ry, k = o.ir ?? 0.74, a = rx * k, b = Math.min(ry * k * 1.04, a * 1.42);
  dentro(g, Q, () => { irisB(g, ix, iy, a, b, s, I, o);
    if (o.agua) { const h = y + ry - 2 * ry * o.agua, L: P2[] = []; for (let i = 0; i <= 16; i++) L.push([x - rx * 1.1 + (2.2 * rx * i) / 16, h + 0.009 * S(i * 1.1 + o.t * 7)]); passa(g, [...L, [x + rx * 1.1, y + ry * 1.2], [x - rx * 1.1, y + ry * 1.2]]); g.fillStyle = "rgba(120,206,255,0.5)"; g.fill(); risco(g, L, 0.013, "#ffffff", 0.6, 0.6, false); }
    const so = g.createLinearGradient(0, y + topo(0), 0, y + topo(0) + ry * 0.55); so.addColorStop(0, "rgba(62,44,96,0.34)"); so.addColorStop(1, "rgba(62,44,96,0)"); g.fillStyle = so; g.fillRect(x - rx * 1.2, y - ry * 1.2, rx * 2.4, ry * 2.4); });
  // traço de cima: engorda para fora e sai em ponta; embaixo, só um risquinho no canto de fora
  const m = T.length, fim = T[m - 2]; risco(g, [T[1], ...T.slice(3, m - 2).filter((_, i) => i % 3 === 0), fim, [fim[0] + s * rx * 0.34, fim[1] - ry * 0.1]], 0.046, I, 0.35, 0.12); risco(g, [[x - s * rx * 0.99, y + ry * 0.12], [x - s * rx * 0.93, y + ry * 0.4]], 0.014, I, 0.6, 0.1); risco(g, [[x - s * rx * 0.42, y + ry * 0.955], [x + s * rx * 0.22, y + ry * 1.0], [x + s * rx * 0.74, y + ry * 0.77], [x + s * rx * 0.97, y + ry * 0.3]], 0.019, I, 0.05, 0.6); };
/** olho fechado de alegria: arco grosso com dois cílios no canto de fora */
export const arcoB = (g: G, x: number, y: number, r: number, h: number, s: number, I: string, w = 0.05) => { if (ele()) return arcoDele(g, x, y, r, h, s, I, w); risco(g, [[x - r, y + h * 0.5], [x - r * 0.62, y - h * 0.24], [x, y - h * 0.5], [x + r * 0.62, y - h * 0.24], [x + r, y + h * 0.5]], w, I, 0.35, 0.35); for (const [a, l] of [[0.98, 0.42], [0.72, 0.36]] as P2[]) risco(g, [[x + s * r * a, y + h * (a > 0.9 ? 0.42 : -0.1)], [x + s * r * (a + l), y + h * (a > 0.9 ? 0.12 : -0.42)]], 0.02, I, 0.9, 0.1); };
/** sobrancelha lisa: forma cheia com beirada de tinta; `a` = ponta de dentro ou de fora mais fina */
export const sobrB = (g: G, P: P2[], w: number, a: number, b: number, cor: string, I: string) => { if ((ele() && sobrDele(g, P, w, cor, I)) || !cor) return; /* sem cor = a sobrancelha já está em volume na cabeça */ risco(g, P, w + 0.026, I, a + 0.2, b + 0.2); risco(g, P, w, cor, a, b); };
/** boca limpa: uma cor, a língua, uma faixa de dente em cima */
export const bocaB = (g: G, Q0: P2[], I: string, o: { lingua?: P2[]; dente?: [E: P2[], h: number]; cor?: string } = {}) => { const Q = curva(Q0, true, 10); passa(g, Q); g.fillStyle = o.cor ?? "#8c2140"; g.fill(); dentro(g, Q, () => { if (o.lingua) { const L = curva(o.lingua, true, 8); passa(g, L); g.fillStyle = "#ff8093"; g.fill(); g.strokeStyle = "#d94f6c"; g.lineWidth = 0.011; g.stroke(); } if (o.dente) { const [E, h] = o.dente, K = curva(E, false, 8), D = K.map(([a, b], i) => [a, b + h * Math.pow(S(PI * cl(0.04 + (0.92 * i) / (K.length - 1))), 0.35)] as P2); passa(g, [...K.map(([a, b]) => [a, b - 0.05] as P2), ...D.slice().reverse()]); g.fillStyle = "#ffffff"; g.fill(); risco(g, D, 0.011, I, 0.5, 0.5, false); denteDele(g, K, h, I, o.cor ?? "#8c2140"); } }); const lab = (!o.cor || o.cor === "#ffffff") && ele()?.R.boca.batom; if (lab) { g.save(); g.globalCompositeOperation = "destination-over"; g.strokeStyle = lab[0]; g.lineWidth = 0.028 + 1.4 * (lab[1] + lab[2]); g.lineJoin = "round"; passa(g, Q); g.stroke(); g.restore(); } g.strokeStyle = I; g.lineWidth = 0.027; g.lineJoin = "round"; passa(g, Q); g.stroke(); };
/** bochecha corada: mancha macia e três risquinhos */
export const corado = (g: G, x: number, y: number, r: number, a = 1, riscos = true) => { g.save(); g.translate(x, y); g.scale(1, 0.68); const c = g.createRadialGradient(0, 0, 0, 0, 0, r); c.addColorStop(0, `rgba(255,112,122,${0.72 * a})`); c.addColorStop(0.55, `rgba(255,128,132,${0.46 * a})`); c.addColorStop(1, "rgba(255,140,140,0)"); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); if (riscos) for (const k of [-0.36, 0, 0.36]) risco(g, [[x + k * r + 0.013, y - r * 0.24], [x + k * r - 0.013, y + r * 0.24]], 0.012, `rgba(222,66,92,${a})`, 0.5, 0.5); };
export const faisca = (g: G, x: number, y: number, r: number, I: string, cor = "#ffe27a") => { brilho(g, x, y, r * 1.34, I); brilho(g, x, y, r, cor); };
export const estrela = (g: G, x: number, y: number, r: number, cor: string, I: string, w = 0.02, gira = 0) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = gira + (i / 10) * PI * 2, q = i % 2 ? r * 0.5 : r; g[i ? "lineTo" : "moveTo"](x + S(a) * q, y - C(a) * q); } g.closePath(); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = w * 2; g.stroke(); g.fillStyle = cor; g.fill(); g.strokeStyle = cor; g.lineWidth = r * 0.14; g.stroke(); };
export const gotaB = (g: G, x: number, y: number, r: number, I: string, gira = 0) => { g.save(); g.translate(x, y); g.rotate(gira); const Q = curva([[0, -r * 1.7], [r * 0.62, -r * 0.45], [r * 0.92, r * 0.35], [0, r], [-r * 0.92, r * 0.35], [-r * 0.62, -r * 0.45]], true, 8); passa(g, Q); g.fillStyle = "#8fdcff"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.02; g.stroke(); bola(g, -r * 0.32, r * 0.1, r * 0.18, r * 0.36, "#ffffff", undefined, 0, 0.35); g.restore(); };
/** nuvenzinha de vapor: três gomos e um rabicho */
export const vapor = (g: G, x: number, y: number, r: number, s: number, I: string) => { const N: P2[] = [[-0.55, 0.3], [0.1, -0.35], [0.95, -0.05], [0.45, 0.45]]; for (const t of [true, false]) for (const [a, b] of N) bola(g, x + s * a * r, y + b * r, r * 0.62 + (t ? 0.02 : 0), r * 0.55 + (t ? 0.02 : 0), t ? I : "#ffffff"); risco(g, [[x + s * r * 0.0, y + r * 0.1], [x + s * r * 0.4, y - r * 0.12], [x + s * r * 0.72, y + r * 0.12]], 0.013, "#c9d3e6", 0.2, 0.2); };
/** nota musical, com a haste e a bandeira */
export const nota = (g: G, x: number, y: number, r: number, gira: number, I: string, cor: string) => { g.save(); g.translate(x, y); g.rotate(gira); for (const [w, c] of [[0.036, I], [0, cor]] as const) { bola(g, -r * 0.3, r * 0.62, r * 0.44, r * 0.33, c, w ? I : undefined, w, -0.35); g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = r * 0.16 + w; g.beginPath(); g.moveTo(r * 0.06, r * 0.52); g.lineTo(r * 0.06, -r * 0.86); g.quadraticCurveTo(r * 0.2, -r * 0.42, r * 0.62, -r * 0.28); g.stroke(); } g.restore(); };
/** risco de impacto em volta da cabeça */
export const impacto = (g: G, L: number[][], I: string, y0 = -0.12) => { for (const [a, r0, r1, w] of L) risco(g, [[r0 * S(a), y0 - r0 * C(a)], [r1 * S(a), y0 - r1 * C(a)]], w, I, 0.15, 1, false); };
export const raioB = (g: G, x: number, y: number, r: number, gira: number, I: string) => { g.save(); g.translate(x, y); g.rotate(gira); const Q: P2[] = [[0.35, -1], [-0.5, 0.12], [-0.06, 0.12], [-0.34, 1], [0.55, -0.22], [0.1, -0.22]].map(([a, b]) => [a * r, b * r] as P2); passa(g, Q); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.044; g.stroke(); g.fillStyle = "#ffd23f"; g.fill(); g.restore(); };
/** fogo em cima do topete: três línguas que dançam, laranja, amarela e o miolo claro */
export const fogo = (g: G, x: number, y: number, w: number, h: number, t: number, I: string) => { const lin = (k: number, cor: string, tinta?: string) => { const b = (i: number) => 0.05 * h * S(t * (9 + i) + i * 2.1), W = w * k, H = h * k, P: P2[] = [[-W, 0], [-W * 1.06, -H * 0.3], [-W * 0.72 + b(1), -H * 0.72], [-W * 0.42, -H * 0.42], [-W * 0.12 + b(2), -H * 1.02], [W * 0.26, -H * 0.5], [W * 0.62 + b(3), -H * 0.82], [W * 0.78, -H * 0.4], [W * 1.05 + b(4), -H * 0.46], [W, 0], [W * 0.5, H * 0.1], [-W * 0.5, H * 0.1]]; g.beginPath(); P.forEach(([a, c], i) => { const n = P[(i + 1) % P.length], m: P2 = [(a + n[0]) / 2, (c + n[1]) / 2]; if (!i) g.moveTo(x + a, y + c); else if ([2, 4, 6, 8].includes(i)) g.lineTo(x + a, y + c); else g.quadraticCurveTo(x + a, y + c, x + (([1, 3, 5, 7].includes(i) ? n[0] : m[0])), y + ([1, 3, 5, 7].includes(i) ? n[1] : m[1])); }); g.closePath(); if (tinta) { g.strokeStyle = tinta; g.lineWidth = 0.042; g.lineJoin = "round"; g.stroke(); } g.fillStyle = cor; g.fill(); }; lin(1, "#ff6a1f", I); lin(0.72, "#ffab24"); lin(0.44, "#fff0a0"); };
export const cores = (d: FaceDef) => (quem(d), { I: d.ink, IR: irisDe(d), p: pelo(d) ?? "" });

// ---------------- SUSTO · o olho engole a íris, a boca vira um triângulo mole e o topete arma inteiro ----------------
// medidas de cada um: `a0`/`a1` = tamanho de cada olho, `mc` = largura da boca, `gx` < −0,5 = espelha
CARETAS.choque = { cabelo: { pe: 1 },
  grupo: (k, t) => ({ p: [0, 0.1 * k + 0.012 * k * S(t * 52), 0.06 * k], s: [1 - 0.03 * k, 1 + 0.07 * k, 1] }),
  pele: () => {},
  casca: (g, d, k, t, f) => { const { I, IR, p } = cores(d), e = 0.5 + 0.5 * cl(k), z = f.gx < -0.5 ? -1 : 1, T = [1 + 0.4 * (f.a0 - 0.2), 1 + 0.4 * (f.a1 - 0.2)], L = 1 + 0.2 * f.mc, j = 0.006 * S(t * 61);
    for (const s of [-1, 1]) { const q = T[s < 0 ? 0 : 1] * e; olhoB(g, s * 0.19, -0.065, 0.137 * q, 0.183 * q, s, I, { cor: IR, ir: 0.33, px: j * 6 + 0.05 * z, py: 0.0, t, treme: 1 }); }
    sobrB(g, [[-0.335, -0.225], [-0.225, -0.305], [-0.085, -0.35]], 0.046, 0.2, 0.8, p, I); sobrB(g, [[0.085, -0.35], [0.225, -0.305], [0.335, -0.225]], 0.046, 0.8, 0.2, p, I);
    const w = 0.1 * L * e, y = 0.17, h = 0.255 * e; naBoca(g, () => bocaB(g, [[-w * 0.5, y + 0.015], [0, y - 0.01], [w * 0.5, y + 0.015], [w * 0.92, y + h * 0.42], [w, y + h * 0.74], [w * 0.55, y + h * 0.97], [0, y + h * 1.02], [-w * 0.55, y + h * 0.97], [-w, y + h * 0.74], [-w * 0.92, y + h * 0.42]], I, { lingua: [[-0.08, y + h * 1.3], [-0.055, y + h * 0.72], [0, y + h * 0.64], [0.055, y + h * 0.72], [0.08, y + h * 1.3]] }));
    impacto(g, [[-1.12, 0.66, 0.86, 0.04], [-1.4, 0.68, 0.82, 0.032], [1.12, 0.66, 0.86, 0.04], [1.4, 0.68, 0.82, 0.032]], I); gotaB(g, z * 0.47, -0.26, 0.05, I, z * 0.2); } };

// ---------------- FELIZ DEMAIS ----------------
CARETAS.feliz = { cabelo: { pe: 0.45 },
  grupo: (k, t) => ({ p: [0, 0.05 * k + 0.05 * k * Math.abs(S(t * 8)), 0], r: [-0.05 * k, 0, 0.08 * k * S(t * 8)], s: [1 + 0.05 * k, 1 - 0.02 * k, 1] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.35, 0.09, 0.15, cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), L = 0.88 + 0.12 * S(t * 11); for (const s of [-1, 1]) { arcoB(g, s * 0.2, -0.06, 0.115, 0.13, s, I, 0.054); bola(g, s * 0.31, 0.055, 0.026, 0.014, "rgba(255,255,255,0.9)", undefined, 0, s * -0.4); }
    sobrB(g, [[-0.32, -0.215], [-0.2, -0.285], [-0.09, -0.255]], 0.042, 0.25, 0.8, p, I); sobrB(g, [[0.09, -0.255], [0.2, -0.285], [0.32, -0.215]], 0.042, 0.8, 0.25, p, I);
    naBoca(g, () => { bocaB(g, [[-0.27, 0.135], [-0.13, 0.168], [0, 0.176], [0.13, 0.168], [0.27, 0.135], [0.235, 0.275], [0.125, 0.385], [0, 0.413], [-0.125, 0.385], [-0.235, 0.275]], I, { lingua: [[-0.16, 0.45], [-0.13, 0.335], [-0.05, 0.302], [0, 0.318], [0.05, 0.302], [0.13, 0.335], [0.16, 0.45]], dente: [[[-0.27, 0.142], [-0.13, 0.172], [0, 0.18], [0.13, 0.172], [0.27, 0.142]], 0.062] }); for (const s of [-1, 1]) risco(g, [[s * 0.262, 0.103], [s * 0.292, 0.13], [s * 0.288, 0.168]], 0.022, I, 0.25, 0.25); });
    faisca(g, -0.76, -0.3, 0.115 * L, I); faisca(g, -0.62, -0.62, 0.066 / L, I, "#ffffff"); faisca(g, 0.68, -0.4, 0.075 * L, I); faisca(g, 0.6, 0.24, 0.045 / L, I, "#ffffff"); } };

// ---------------- CONVENCIDO · a mais estilosa: olha de cima, meio sorriso, vento só para ele ----------------
CARETAS.convencido = { cabelo: { vento: 1 },
  grupo: (k, t) => ({ p: [-0.02 * k, 0.03 * k, 0], r: [-0.17 * k, 0.1 * k, -0.09 * k + 0.01 * k * S(t * 2.4)] }),
  pele: (g, d, k) => { corado(g, 0.35, 0.12, 0.1, 0.8 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k), L = 0.85 + 0.15 * S(t * 9);
    olhoB(g, -0.185, -0.03, 0.128, 0.122, -1, I, { cor: IR, ir: 0.86, px: 0.16, py: -0.05, ci: 0.4, co: 0.36, t }); olhoB(g, 0.19, -0.045, 0.13, 0.13, 1, I, { cor: IR, ir: 0.84, px: 0.14, py: -0.04, ci: 0.36, co: 0.24, t });
    sobrB(g, [[-0.33, -0.125], [-0.2, -0.165], [-0.065, -0.135]], 0.054, 0.2, 0.85, p, I); sobrB(g, [[0.075, -0.2], [0.19, -0.3], [0.345, -0.255]], 0.056, 0.85, 0.15, p, I);
    // o sorriso sobe de um lado só e mostra o dente
    naBoca(g, () => { const Q: P2[] = [[-0.04, 0.262], [0.07, 0.25], [0.17, 0.195], [0.232, 0.125], [0.225, 0.2], [0.165, 0.278], [0.07, 0.305]]; const K = curva(Q, true, 8); passa(g, K); g.fillStyle = "#ffffff"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.026; g.lineJoin = "round"; g.stroke(); risco(g, [[-0.13, 0.243], [-0.08, 0.262], [-0.02, 0.263]], 0.027, I, 0.3, 0.9); brilho(g, 0.215, 0.168, 0.098 * L, "#e8a73a"); brilho(g, 0.215, 0.168, 0.086 * L, "#fffbe6"); });
    // vento: nasce na ponta do topete e some a um palmo dela, afinando. Solto por cima da cabeça, dois leitores leram defeito na parede (TP4, 24/12). Só no herói: nos outros não há ponta que o segure
    if (d.proprio?.vale) for (const [x, y, l, o, w] of [[0.8, -0.705, 0.42, 0.1, 0.04], [0.6, -0.465, 0.36, 0.6, 0.034]] as number[][]) { const u = (t * 1.1 + o) % 1, e = q * w * S(Math.PI * u), a = x, c = l * (0.5 + 0.5 * S(Math.PI * u)); if (e < 0.006) continue; const P: P2[] = [[a, y], [a + c * 0.35, y - 0.03], [a + c * 0.7, y - 0.012], [a + c, y - 0.035]]; risco(g, P, e + 0.024, I, 0.15, 0.1); risco(g, P, e, "#ffffff", 0.1, 0.05); } } };

// ---------------- RAIVA · o topete pega fogo ----------------
CARETAS.raiva = { cabelo: { pe: 0.35 },
  grupo: (k, t) => ({ p: [0.012 * k * S(t * 57), 0.01 * k, 0.1 * k], r: [0.1 * k, 0, 0.02 * k * S(t * 49)], s: [1 + 0.05 * k, 1 - 0.01 * k, 1] }),
  forma: (o, x, y, z, k) => { o[0] *= 1 + 0.07 * k * Math.exp(-(((y + 0.28) / 0.22) ** 2)); },
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.15, 0.19, 1.15 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k); /* a base some em arco, como o alto do cabelo: em faixa reta ela desbotava sobre o fundo */ const al = ele()?.R.alto ?? 0; fogo(g, 0.05, -0.5 - al, 0.33 * (0.6 + 0.4 * q), 0.6 * q, t, I); { const a = g.createRadialGradient(0.05, -0.2 - al, 0.34, 0.05, -0.2 - al, 0.41); a.addColorStop(0, "rgba(0,0,0,1)"); a.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = a; g.fillRect(-0.45, -0.66 - al, 1, 0.3); g.restore(); } for (const [x, y, f] of [[-0.42, -0.72, 0], [0.6, -0.78, 0.5]] as number[][]) { const u = (t * 1.2 + f) % 1; g.globalAlpha = q * (1 - u); bola(g, x + 0.03 * S(u * 9), y - 0.3 * u, 0.026 * (1 - 0.5 * u), 0.03 * (1 - 0.5 * u), "#ffab24", I, 0.014); g.globalAlpha = 1; }
    for (const s of [-1, 1]) olhoB(g, s * 0.19, -0.03, 0.128, 0.142, s, I, { cor: IR, ir: 0.72, px: -0.14 * s, py: 0.08, ci: 0.56, co: 0.12, t }); for (const s of [-1, 1]) sobrB(g, [[s * 0.045, -0.055], [s * 0.17, -0.15], [s * 0.35, -0.235]], 0.066, 0.85, 0.2, p, I);
    // boca trancada e torta, um canino para fora
    naBoca(g, () => { risco(g, [[-0.135, 0.3], [-0.085, 0.244], [-0.01, 0.228], [0.07, 0.236], [0.135, 0.285]], 0.034, I, 0.35, 0.35); { const Q: P2[] = [[0.022, 0.236], [0.086, 0.244], [0.05, 0.31]]; passa(g, Q); g.fillStyle = "#ffffff"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.019; g.lineJoin = "round"; g.stroke(); } risco(g, [[-0.04, 0.335], [0.0, 0.327], [0.045, 0.337]], 0.014, I, 0.1, 0.1); });
    for (const s of [-1, 1]) { const u = (t * 1.3 + (s > 0 ? 0.6 : 0.35)) % 1; g.globalAlpha = 1 - sm(0.75, 1, u); vapor(g, s * (0.62 + 0.14 * u), -0.02 - 0.12 * u, 0.08 + 0.055 * u, s, I); g.globalAlpha = 1; } } };

// ---------------- CHORO · olho-lagoa, beicinho e dois arcos de fonte limpa. Só por bobagem, nunca em tristeza de verdade ----------------
CARETAS.choro = { cabelo: { murcha: 0.75 },
  grupo: (k, t) => ({ p: [0, -0.02 * k, 0], r: [-0.06 * k, 0, 0.02 * k * S(t * 38)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.33, 0.15, 0.13, 0.9 * cl(k), false); corado(g, 0, 0.085, 0.07, 0.9 * cl(k), false); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k), j = 0.006 * S(t * 47);
    // a fonte sai do canto de fora, sobe um pouco e cai; o brilho corre pela água
    for (const s of [-1, 1]) { const o = 0.012 * S(t * 17 + s), A = curva([[s * 0.3, -0.01], [s * 0.4, -0.15], [s * 0.55, -0.2 + o], [s * 0.69, -0.1 + o], [s * 0.77, mix(0.0, 0.1, q)], [s * 0.8, mix(0.04, 0.33, q)]], false, 8), n = A.length - 1; // fonte de gotas: em fita grossa e contínua ela lia como mangueira
      { const L = A.slice(0, Math.round(n * 0.42)); risco(g, L, 0.088, I, 0.55, 0.05, false); risco(g, L, 0.048, "#8fdcff", 0.55, 0.05, false); } for (let i = 3; i >= 0; i--) { const u = 0.3 + 0.7 * ((i / 4 + t * 0.9) % 1), m = Math.min(n - 1, Math.floor(u * n)), [x, y] = A[m], [x1, y1] = A[m + 1]; gotaB(g, x, y, (0.022 + 0.036 * u) * q, I, Math.atan2(y1 - y, x1 - x) - PI / 2); }
      for (const [x, y, r, f] of [[0.72, 0.42, 0.026, 0.4], [0.92, 0.38, 0.03, 0.7]] as number[][]) { const u = (t * 1.6 + f) % 1; gotaB(g, s * (x + 0.03 * u), mix(0.1, y, q) + 0.14 * u * u, r * (1 - 0.3 * u), I, s * (0.2 + 0.3 * f)); } }
    for (const s of [-1, 1]) { olhoB(g, s * 0.185, -0.045, 0.146, 0.158, s, I, { cor: IR, ir: 0.9, px: 0, py: 0.03, ci: 0.0, co: 0.1, t, treme: 1, agua: 0.36 }); const w = s * 0.185; bola(g, w + 0.052, -0.09, 0.02, 0.022, "#ffffff"); bola(g, w - 0.075, 0.02 + j, 0.014, 0.014, "#ffffff"); }
    sobrB(g, [[-0.335, -0.19], [-0.22, -0.24], [-0.085, -0.3]], 0.046, 0.2, 0.75, p, I); sobrB(g, [[0.085, -0.3], [0.22, -0.24], [0.335, -0.19]], 0.046, 0.75, 0.2, p, I);
    // boca em onda, tremendo: o beicinho em «M» cheio lia como batom
    naBoca(g, () => { risco(g, [[-0.115, 0.292 + j], [-0.077, 0.258], [-0.038, 0.284 - j], [0, 0.254 + j], [0.038, 0.284 + j], [0.077, 0.258], [0.115, 0.29 - j]], 0.027, I, 0.5, 0.5); risco(g, [[-0.03, 0.33], [0, 0.337], [0.03, 0.33]], 0.014, I, 0.15, 0.15); }); } };

// ---------------- MENTIRA · olho no teto do vizinho, assobio e uma gota ----------------
CARETAS.mentindo = { cabelo: { pe: 0.1 },
  grupo: (k, t) => ({ p: [0.02 * k, 0.02 * k + 0.012 * k * S(t * 6), 0], r: [-0.06 * k, 0.12 * k, 0.1 * k + 0.012 * k * S(t * 6)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.12, 0.11, 0.85 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k); for (const s of [-1, 1]) olhoB(g, s * 0.19, -0.05, 0.126, 0.145, s, I, { cor: IR, ir: 0.6, px: -0.4, py: -0.3, ci: 0.06, co: 0.06, t });
    sobrB(g, [[-0.335, -0.245], [-0.21, -0.315], [-0.08, -0.29]], 0.046, 0.2, 0.75, p, I); sobrB(g, [[0.085, -0.235], [0.21, -0.27], [0.335, -0.215]], 0.046, 0.75, 0.2, p, I);
    // bico pequeno, para o lado contrário do olhar
    naBoca(g, () => { const x = 0.1, y = 0.24, r = 0.03 + 0.004 * S(t * 12); bola(g, x, y, r * 0.92, r * 1.12, "#8c2140", I, 0.027); risco(g, [[x - 0.1, y - 0.035], [x - 0.078, y + 0.006], [x - 0.092, y + 0.045]], 0.02, I, 0.2, 0.2); risco(g, [[x - 0.012, y + 0.078], [x + 0.028, y + 0.074]], 0.014, I, 0.2, 0.2); });
    for (let i = 0; i < 2; i++) { const u = (t * 0.7 + 0.28 + i * 0.5) % 1; g.globalAlpha = q * sm(0, 0.15, u) * (1 - sm(0.82, 1, u)); nota(g, mix(0.62, 0.92, u) + 0.03 * S(u * 9), mix(0.2, -0.66, u), 0.115 + 0.03 * i, 0.22 * S(u * 9 + i), I, i ? "#5fe0c4" : "#ffd23f"); g.globalAlpha = 1; } gotaB(g, -0.47, -0.2 + 0.05 * ((t * 0.8) % 1), 0.055, I, -0.15); } };

// ---------------- COMIDA · estrela no olho e guardanapo no pescoço ----------------
CARETAS.babando = { cabelo: { pe: 0.3 },
  grupo: (k, t) => ({ p: [0, 0.02 * k * Math.abs(S(t * 7)), 0.07 * k], r: [0.06 * k, 0, 0.05 * k * S(t * 3.5)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.345, 0.115, 0.15, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), L = 0.88 + 0.12 * S(t * 10); for (const s of [-1, 1]) olhoB(g, s * 0.192, -0.06, 0.138, 0.158, s, I, { cor: IR, ir: 0.9, px: 0, py: 0.02, t, pupila: "estrela" });
    sobrB(g, [[-0.33, -0.25], [-0.21, -0.32], [-0.09, -0.295]], 0.044, 0.2, 0.75, p, I); sobrB(g, [[0.09, -0.295], [0.21, -0.32], [0.33, -0.25]], 0.044, 0.75, 0.2, p, I);
    { const y = 0.52, N: P2[] = [[-0.29, y - 0.03], [-0.12, y + 0.015], [0.12, y + 0.015], [0.29, y - 0.03], [0.31, y + 0.12], [0.2, y + 0.27], [0, y + 0.37], [-0.2, y + 0.27], [-0.31, y + 0.12]], K = forma(g, N, "#ffffff", I, 0.026); dentro(g, K, () => { g.fillStyle = "rgba(240,86,78,0.62)"; for (const c of [-0.21, -0.07, 0.07, 0.21]) g.fillRect(c - 0.024, y - 0.1, 0.048, 0.6); for (const c of [0.02, 0.15, 0.28]) g.fillRect(-0.4, y + c, 0.8, 0.048); }); passa(g, K); g.strokeStyle = I; g.lineWidth = 0.026; g.stroke(); for (const s of [-1, 1]) forma(g, [[s * 0.26, y - 0.035], [s * 0.37, y - 0.13], [s * 0.43, y - 0.03], [s * 0.33, y + 0.03]], "#ffffff", I, 0.022); }
    naBoca(g, () => { bocaB(g, [[-0.19, 0.165], [-0.09, 0.19], [0, 0.196], [0.09, 0.19], [0.19, 0.165], [0.17, 0.28], [0.09, 0.365], [0, 0.386], [-0.09, 0.365], [-0.17, 0.28]], I, { lingua: [[-0.13, 0.42], [-0.1, 0.31], [-0.04, 0.285], [0, 0.297], [0.04, 0.285], [0.1, 0.31], [0.13, 0.42]], dente: [[[-0.19, 0.17], [-0.09, 0.193], [0, 0.199], [0.09, 0.193], [0.19, 0.17]], 0.046] });
    risco(g, [[0.178, 0.262], [0.187, 0.3], [0.184, 0.335 + 0.012 * S(t * 5)]], 0.036, I, 0.5, 0.8); risco(g, [[0.178, 0.262], [0.187, 0.3], [0.184, 0.332 + 0.012 * S(t * 5)]], 0.018, "#bfeeff", 0.5, 0.9); }); faisca(g, 0.6, -0.42, 0.08 * L, I); faisca(g, -0.66, -0.2, 0.06 / L, I, "#ffffff"); } };

// ---------------- TRAMANDO · a ideia chegou: metade do rosto na sombra e o olho de gato aceso. A mais usada dele ----------------
CARETAS.tramando = { cabelo: { pe: 0.15 },
  grupo: (k, t) => ({ p: [0, -0.02 * k, 0.09 * k], r: [0.15 * k, -0.06 * k, 0.07 * k + 0.008 * k * S(t * 3)] }),
  pele: (g, d, k) => { const q = cl(k); g.save(); passa(g, curva([[0.02, -0.7], [-0.03, -0.28], [0.03, -0.06], [-0.005, 0.1], [0.06, 0.3], [0.0, 0.7], [-0.7, 0.7], [-0.7, -0.7]], true, 8)); g.clip(); const c = g.createLinearGradient(-0.12, 0, 0.07, 0.05); c.addColorStop(0, `rgba(92,68,132,${0.55 * q})`); c.addColorStop(0.55, `rgba(92,68,132,${0.44 * q})`); c.addColorStop(1, "rgba(92,68,132,0)"); g.fillStyle = c; g.fillRect(-0.7, -0.7, 1.4, 1.4); g.restore(); corado(g, 0.35, 0.13, 0.1, 0.7 * q); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), L = 0.85 + 0.15 * S(t * 8); { const h = g.createRadialGradient(-0.19, -0.02, 0.05, -0.19, -0.02, 0.24); const luz = ele() ? mist(IR, "#ffffff", 0.35, 0.5) : "rgba(120,255,214,0.5)"; h.addColorStop(0, luz); h.addColorStop(1, luz.replace(/[\d.]+\)$/, "0)")); g.fillStyle = h; g.fillRect(-0.45, -0.28, 0.5, 0.52); }
    olhoB(g, -0.19, -0.025, 0.132, 0.12, -1, I, { cor: ele() ? mist2(IR) : "#2fe0b0", ir: 0.82, px: 0.2, py: 0.0, ci: 0.42, co: 0.08, t, pupila: "gato" }); olhoB(g, 0.19, -0.035, 0.132, 0.125, 1, I, { cor: IR, ir: 0.82, px: 0.06, py: 0.0, ci: 0.42, co: 0.1, t, pupila: "gato" });
    sobrB(g, [[-0.345, -0.215], [-0.19, -0.165], [-0.055, -0.095]], 0.058, 0.15, 0.85, p, I); sobrB(g, [[0.06, -0.12], [0.185, -0.225], [0.35, -0.265]], 0.058, 0.85, 0.15, p, I);
    // meio sorriso comprido, com o canino
    naBoca(g, () => { risco(g, [[-0.1, 0.235], [0.0, 0.268], [0.12, 0.25], [0.2, 0.19], [0.235, 0.14]], 0.034, I, 0.3, 0.35); { const Q: P2[] = [[0.108, 0.254], [0.168, 0.216], [0.16, 0.298]]; passa(g, Q); g.fillStyle = "#ffffff"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.018; g.lineJoin = "round"; g.stroke(); } risco(g, [[0.212, 0.115], [0.25, 0.128], [0.26, 0.168]], 0.019, I, 0.25, 0.25); risco(g, [[0.0, 0.33], [0.05, 0.337], [0.1, 0.325]], 0.014, I, 0.1, 0.1); });
    raioB(g, 0.7, -0.34, 0.15 * L, 0.2, I); raioB(g, -0.7, -0.3, 0.095 / L, -0.35, I); } };

// ---------------- ZOEIRA · pisca, ponta da língua, mãos nas orelhas ----------------
CARETAS.zoeira = { cabelo: { vento: 0.3 },
  grupo: (k, t) => ({ p: [0.03 * k * S(t * 9), 0.02 * k, 0.05 * k], r: [0, 0, 0.13 * k * S(t * 9 + 0.9)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.11, 0.13, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), L = 0.88 + 0.12 * S(t * 11);
    // o que pisca: pálpebra apertada em «maior que», e uma estrela que escapa
    traco(g, -1, [[-0.315, -0.125], [-0.2, -0.075], [-0.085, -0.045], [-0.19, -0.01], [-0.3, 0.03]], 0.05, I, 0.4, 0.4); olhoB(g, 0.19, -0.06, 0.137, 0.155, 1, I, { cor: IR, ir: 0.78, px: -0.08, py: 0, ci: 0, co: 0, t });
    sobrB(g, [[-0.34, -0.215], [-0.21, -0.205], [-0.08, -0.155]], 0.05, 0.2, 0.8, p, I); sobrB(g, [[0.085, -0.29], [0.21, -0.325], [0.335, -0.255]], 0.046, 0.75, 0.2, p, I); estrela(g, -0.6, -0.36, 0.1 * L, "#ffd23f", I, 0.024, 0.2 * S(t * 6)); estrela(g, -0.44, -0.54, 0.05 / L, "#ffd23f", I, 0.018, 0.4);
    // riso de canto a canto com a língua para fora de um lado
    naBoca(g, () => { risco(g, [[-0.215, 0.15], [-0.13, 0.225], [0, 0.255], [0.13, 0.23], [0.225, 0.15]], 0.036, I, 0.35, 0.35); for (const s of [-1, 1]) risco(g, [[s * 0.195, 0.125], [s * 0.232, 0.138], [s * 0.244, 0.172]], 0.02, I, 0.25, 0.25); const v = 0.008 * S(t * 18), Q = curva([[0.03, 0.262], [0.155, 0.222], [0.185, 0.29 + v], [0.15, 0.352 + v], [0.085, 0.36 + v], [0.04, 0.322]], true, 8); passa(g, Q); g.fillStyle = "#ff7f92"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.026; g.stroke(); risco(g, [[0.096, 0.25], [0.108, 0.285], [0.112, 0.312 + v]], 0.013, "#d94f6c", 0.4, 0.2); }); } };

// ---------------- ALMA SAINDO · olhinho caído e um fantasma pequeno, dele mesmo, que escapa pela boca ----------------
CARETAS.alma = { cabelo: { murcha: 1 },
  grupo: (k, t) => ({ p: [0, -0.04 * k, 0], r: [0.05 * k, 0, -0.1 * k + 0.02 * k * S(t * 2.6)] }),
  pele: (g, d, k) => { const q = cl(k); for (const s of [-1, 1]) corado(g, s * 0.33, 0.12, 0.1, 0.5 * q, false); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), q = cl(k); for (const s of [-1, 1]) { traco(g, s, [[s * 0.075, -0.035], [s * 0.13, 0.018], [s * 0.2, 0.034], [s * 0.27, 0.012], [s * 0.318, -0.04]], 0.046, I, 0.35, 0.35); traco(g, s, [[s * 0.3, -0.02], [s * 0.345, 0.0]], 0.02, I, 0.9, 0.1, true); }
    sobrB(g, [[-0.32, -0.12], [-0.21, -0.165], [-0.09, -0.21]], 0.042, 0.2, 0.75, p, I); sobrB(g, [[0.09, -0.21], [0.21, -0.165], [0.32, -0.12]], 0.042, 0.75, 0.2, p, I); naBoca(g, () => bocaB(g, [[-0.055, 0.21], [0.0, 0.195], [0.055, 0.21], [0.068, 0.265], [0.03, 0.305], [-0.03, 0.305], [-0.068, 0.265]], I));
    for (const [x, y, r, f] of [[0.17, 0.2, 0.026, 0], [0.31, 0.13, 0.036, 1], [0.45, 0.02, 0.048, 2]] as number[][]) { const v = 0.012 * S(t * 5 + f); g.globalAlpha = q; bola(g, x, y + v, r, r, "#e3f3ff", I, 0.015); bola(g, x - r * 0.3, y + v - r * 0.35, r * 0.26, r * 0.2, "#cfe9ff"); g.globalAlpha = 1; }
    const x = 0.68, y = -0.3 - 0.14 * q + 0.03 * S(t * 4), v = 0.022 * S(t * 6), A = curva([[x - 0.215, y + 0.06], [x - 0.215, y - 0.12], [x - 0.12, y - 0.225], [x - 0.03, y - 0.245], [x + 0.06, y - 0.38], [x + 0.1, y - 0.25], [x + 0.25, y - 0.29], [x + 0.19, y - 0.14], [x + 0.215, y + 0.0], [x + 0.3, y - 0.05 - v], [x + 0.35, y + 0.0 - v], [x + 0.28, y + 0.09], [x + 0.2, y + 0.13], [x + 0.13, y + 0.24], [x + 0.0, y + 0.3], [x - 0.11, y + 0.37 + v], [x - 0.225, y + 0.35 + v], [x - 0.17, y + 0.28], [x - 0.18, y + 0.19], [x - 0.27, y + 0.18 + v], [x - 0.335, y + 0.12 + v], [x - 0.3, y + 0.07 + v]], true, 8); g.save(); g.globalAlpha = q; passa(g, A); g.strokeStyle = I; g.lineWidth = 0.05; g.lineJoin = "round"; g.stroke(); const c = g.createLinearGradient(x - 0.1, y + 0.36, x, y - 0.2); c.addColorStop(0, "#c4e6ff"); c.addColorStop(0.5, "#f3fbff"); c.addColorStop(1, "#ffffff"); g.fillStyle = c; g.fill();
    for (const s of [-1, 1]) { bola(g, x + s * 0.082, y - 0.015, 0.024, 0.036, I); bola(g, x + s * 0.082 - 0.008, y - 0.028, 0.009, 0.011, "#ffffff"); corado(g, x + s * 0.14, y + 0.045, 0.045, 0.9, false); } g.save(); g.translate(x - 0.135, y + 0.13); g.rotate(-0.5); g.fillStyle = "#ffd9a0"; g.strokeStyle = I; g.lineWidth = 0.012; g.beginPath(); g.ellipse(0, 0, 0.05, 0.02, 0, 0, 7); g.fill(); g.stroke(); g.restore(); bocaB(g, [[x - 0.035, y + 0.045], [x, y + 0.055], [x + 0.035, y + 0.045], [x + 0.02, y + 0.09], [x - 0.02, y + 0.09]], I, { cor: "#ff7f92" }); g.restore(); } };

// ---------------- SEM GRAÇA · dois pontos, um traço e o vento. O desenho é o de `nanquim.ts`, com a cabeça menos achatada ----------------
CARETAS.semGraca = { ...CARETAS.semGraca, limpa: false, grupo: (k) => ({ p: [0, -0.09 * k, 0], s: [1 + 0.13 * k, 1 - 0.17 * k, 1] }) };
