// AS CARETAS DA TURMA E DOS RIVAIS · duas de cada um, e ninguém pega a do outro: cada careta nasce do defeito de quem faz. O momento de cada uma: `arte-primeiro/heroi/CARETAS-QUANDO.md` e `elenco/RIVAIS.md`.
// Mesma régua de `bonitas.ts`: bonita, limpa, um símbolo no ar. Na cena: `{ ct: "lia-motor", cf: 1 }`, salto de 2 quadros, segura 12 a 20, volta em 4. Prontas com o corpo em `POSES_TURMA`.
import { CARETAS } from "../../../v4/careta";
import { FACE0 } from "../../../v4/rosto";
import type { PoseP } from "../../../v4/atuar";
import type { G } from "../../../paint";
import { P2, bola, brilho, cl, curva, dentro, forma, mix, passa, pastel, risco, sm } from "./pena";
import { arcoB, bocaB, corado, cores, estrela, faisca, gotaB, impacto, olhoB, raioB, sobrB, vapor } from "./bonitas";
const S = Math.sin, C = Math.cos, PI = Math.PI, PELE = "#f3ece6", BRANCO = "#fbf6ee", CINZA = "#cdd3e4";

// ---------------- peças da turma ----------------
/** as duas sobrancelhas de uma vez: `P` = a da direita da tela, do centro para fora */
const par = (g: G, P: P2[], w: number, cor: string, I: string) => { for (const s of [-1, 1]) sobrB(g, P.map(([x, y]) => [s * x, y] as P2), w, 0.8, 0.2, cor, I); };
const orelhaB = (g: G, s: number, y: number, h: number, I: string, cor = PELE, x = 0.462) => { const P = ([[-0.02, -0.72], [0.5, -1], [0.88, -0.3], [0.64, 0.45], [0.24, 1], [-0.02, 0.72]] as P2[]).map(([a, b]) => [s * (x + a * h), y + b * h] as P2), Q = curva(P, false, 8); passa(g, Q); g.fillStyle = cor; g.fill(); risco(g, Q, 0.026, I, 0.5, 0.5, false); risco(g, [[s * (x + h * 0.22), y - h * 0.45], [s * (x + h * 0.56), y - h * 0.5], [s * (x + h * 0.5), y + h * 0.15]], 0.014, cor === PELE ? "#a58fc0" : "#c23a44", 0.2, 0.1); };
const narizB = (g: G, y: number, r: number, I: string) => { bola(g, 0, y, r, r * 0.86, "#fbe3d8"); risco(g, [[-r, y - r * 0.1], [-r * 0.7, y + r * 0.66], [0, y + r * 0.86], [r * 0.7, y + r * 0.66], [r, y - r * 0.1]], 0.022, I, 0.15, 0.15); bola(g, -r * 0.32, y - r * 0.28, r * 0.28, r * 0.18, "#ffffff", undefined, 0, -0.4); };
/** bigode liso: meia curva do centro para a ponta, espelhada, com três fios */
const bigodeB = (g: G, P: P2[], w: number, I: string, cor: string, lados = [-1, 1]) => { for (const s of lados) { const Q = P.map(([x, y]) => [s * x, y] as P2); risco(g, Q, w + 0.044, I, 0.62, 0.12); risco(g, Q, w, cor, 0.62, 0.05); const K = curva(Q, false, 8), n = K.length - 1; for (const o of [-0.2, 0.12]) risco(g, K.slice(Math.round(n * 0.12), Math.round(n * 0.72)).filter((_, i) => i % 3 === 0).map(([x, y]) => [x, y + o * w] as P2), 0.011, "#a9aec2", 0.2, 0.1); } };
/** óculos redondos do Gil e gatinho da Nora */
const redondos = (g: G, y: number, r: number, I: string) => { for (const [w, c] of [[0.062, I], [0.034, "#4a3c78"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(s * r * 1.17 + r, y); g.arc(s * r * 1.17, y, r, 0, 7); g.moveTo(s * r * 2.17, y - r * 0.1); g.lineTo(s * 0.52, y - r * 0.28); } g.moveTo(-r * 0.19, y - r * 0.1); g.quadraticCurveTo(0, y - r * 0.42, r * 0.19, y - r * 0.1); g.stroke(); } };
const gatinho = (g: G, y: number, I: string, k = 1, gira = 0) => { g.save(); g.translate(0, y); g.rotate(gira); g.scale(k, k); for (const [w, c] of [[0.058, I], [0.032, "#ea3f86"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = "round"; for (const s of [-1, 1]) { passa(g, curva([[s * 0.05, -0.05], [s * 0.17, -0.09], [s * 0.36, -0.15], [s * 0.35, -0.02], [s * 0.27, 0.08], [s * 0.13, 0.09], [s * 0.06, 0.04]], true, 6)); g.stroke(); g.beginPath(); g.moveTo(s * 0.35, -0.1); g.lineTo(s * 0.5, -0.12); g.stroke(); } g.beginPath(); g.moveTo(-0.055, -0.02); g.quadraticCurveTo(0, -0.06, 0.055, -0.02); g.stroke(); } g.restore(); };
/** chama pequena que cabe na íris */
const brasa = (g: G, x: number, y: number, r: number, t: number) => { const b = 0.12 * r * S(t * 29 + x * 9); for (const [k, c] of [[1, "#ff8a1c"], [0.55, "#ffe25a"]] as const) forma(g, [[x, y + r * 0.8], [x - r * 0.62 * k, y + r * 0.3], [x - r * 0.5 * k, y - r * 0.25 * k], [x - r * 0.16 * k, y - r * 0.05], [x + b, y - r * 1.05 * k], [x + r * 0.36 * k, y - r * 0.2 * k], [x + r * 0.62 * k, y + r * 0.3]], c); };
const coracao = (g: G, x: number, y: number, r: number, I: string, gira = 0) => { g.save(); g.translate(x, y); g.rotate(gira); forma(g, [[0, r], [-r * 0.9, r * 0.05], [-r * 0.85, -r * 0.7], [-r * 0.3, -r * 0.8], [0, -r * 0.35], [r * 0.3, -r * 0.8], [r * 0.85, -r * 0.7], [r * 0.9, r * 0.05]], "#ff5f86", I, 0.024); bola(g, -r * 0.45, -r * 0.35, r * 0.18, r * 0.13, "#ffffff", undefined, 0, -0.6); g.restore(); };
const linhaTreme = (g: G, x0: number, x1: number, y: number, a: number, n: number, w: number, I: string, f = 0) => { const L: P2[] = []; for (let i = 0; i <= n; i++) L.push([mix(x0, x1, i / n), y + (i % 2 ? a : -a) + f]); risco(g, L, w, I, 0.4, 0.4); };
const sombraDeCima = (g: G, q: number, y: number, a = 0.62) => { const c = g.createLinearGradient(0, y - 0.34, 0, y + 0.1); c.addColorStop(0, `rgba(96,52,84,${a * q})`); c.addColorStop(0.55, `rgba(110,62,88,${a * 0.72 * q})`); c.addColorStop(1, "rgba(128,76,96,0)"); g.fillStyle = c; g.fillRect(-0.7, -0.7, 1.4, y + 0.82); };

// ================ LIA ================
/** motor ligado: bochecha cheia de ar, brasa no olho, vapor. Depois o objeto quebra */
CARETAS["lia-motor"] = {
  grupo: (k, t) => ({ p: [0.014 * k * S(t * 74), 0.01 * k * S(t * 61), 0.1 * k], r: [0.1 * k, 0, 0.018 * k * S(t * 57)], s: [1 + 0.06 * k, 1, 1] }),
  forma: (o, x, y, z, k) => { o[0] *= 1 + 0.2 * k * Math.exp(-(((y + 0.24) / 0.26) ** 2)); },
  pele: (g, d, k) => { const q = cl(k), c = g.createLinearGradient(0, 0.55, 0, -0.12); c.addColorStop(0, `rgba(255,92,96,${0.66 * q})`); c.addColorStop(0.6, `rgba(255,120,112,${0.42 * q})`); c.addColorStop(1, "rgba(255,140,130,0)"); g.fillStyle = c; g.fillRect(-0.7, -0.2, 1.4, 0.9); },
  casca: (g, d, k, t) => { const { I, p } = cores(d); for (const s of [-1, 1]) { olhoB(g, s * 0.185, -0.055, 0.12, 0.125, s, I, { cor: "#c2481a", ir: 0.86, px: -0.1 * s, py: 0.06, ci: 0.5, co: 0.1, t }); brasa(g, s * 0.173, -0.035, 0.07, t); }
    par(g, [[0.045, -0.085], [0.17, -0.165], [0.33, -0.235]], 0.06, p, I);
    // bochecha: só a curva de fora e o brilho, a cor vem da pele
    for (const s of [-1, 1]) { risco(g, [[s * 0.15, 0.09], [s * 0.115, 0.155], [s * 0.13, 0.235], [s * 0.18, 0.285]], 0.022, I, 0.1, 0.1); bola(g, s * 0.32, 0.12, 0.06, 0.034, "rgba(255,255,255,0.8)", undefined, 0, s * 0.35); corado(g, s * 0.33, 0.2, 0.11, 0.8); } risco(g, [[-0.055, 0.18], [-0.02, 0.158 + 0.006 * S(t * 60)], [0.02, 0.166], [0.055, 0.152]], 0.034, I, 0.4, 0.4);
    for (const s of [-1, 1]) { const u = (t * 1.6 + (s > 0 ? 0.55 : 0.3)) % 1; g.globalAlpha = 1 - sm(0.75, 1, u); vapor(g, s * (0.68 + 0.12 * u), -0.16 - 0.14 * u, 0.07 + 0.05 * u, s, I); g.globalAlpha = 1; } impacto(g, [[-0.6, 0.72, 0.86, 0.03], [0.6, 0.72, 0.86, 0.03]], I); } };
/** mentira ruim: queixo no alto, olho que não pisca e vai enchendo de água, boca num traço reto comprido demais */
CARETAS["lia-mentira"] = {
  grupo: (k, t) => ({ p: [0, 0.05 * k, 0], r: [-0.16 * k, 0, 0.01 * k * S(t * 48)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.13, 0.13, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d); for (const s of [-1, 1]) { olhoB(g, s * 0.19, -0.065, 0.15, 0.165, s, I, { cor: IR, ir: 0.78, px: 0, py: 0, t, treme: 1, agua: 0.28 + 0.4 * ((t * 0.9) % 1) }); bola(g, s * 0.19 + 0.06, -0.11, 0.02, 0.022, "#ffffff"); } par(g, [[0.08, -0.31], [0.2, -0.29], [0.32, -0.225]], 0.05, p, I);
    linhaTreme(g, -0.45, 0.45, 0.235, 0.0035, 14, 0.036, I, 0.0015 * S(t * 50)); for (const s of [-1, 1]) risco(g, [[s * 0.44, 0.2], [s * 0.468, 0.235], [s * 0.44, 0.27]], 0.022, I, 0.3, 0.3); gotaB(g, 0.5, -0.2 + 0.06 * ((t * 0.8) % 1), 0.055, I, 0.15); gotaB(g, -0.52, -0.05, 0.036, I, -0.2); } };

// ================ DUDA ================
const PONTOS = (g: G, x: number, y: number, r: number, t: number, I: string) => { for (let i = 0; i < 3; i++) bola(g, x + i * r * 3.1, y - r * 0.9 * Math.max(0, S(t * 5 - i * 0.9)), r, r, "#ffffff", I, 0.022); };
/** já vi tudo: a pálpebra desce até sobrar um fio de olho e a boca vai inteira para um lado */
CARETAS["duda-vi"] = {
  grupo: (k, t) => ({ p: [0, -0.04 * k, 0], r: [0.05 * k, -0.05 * k, 0.09 * k + 0.01 * k * S(t * 1.6)] }),
  pele: (g, d, k) => { corado(g, 0.35, 0.12, 0.1, 0.6 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d); for (const s of [-1, 1]) olhoB(g, s * 0.185, -0.07, 0.13, 0.125, s, I, { cor: IR, ir: 0.8, px: 0.34, py: 0.16, ci: 0.56, co: 0.58, t });
    sobrB(g, [[-0.32, -0.155], [-0.19, -0.165], [-0.07, -0.15]], 0.046, 0.2, 0.8, p, I); sobrB(g, [[0.07, -0.21], [0.19, -0.3], [0.32, -0.26]], 0.046, 0.8, 0.2, p, I); risco(g, [[0.12, 0.262], [0.19, 0.236], [0.26, 0.238], [0.325, 0.2]], 0.036, I, 0.45, 0.25); risco(g, [[0.305, 0.155], [0.348, 0.18], [0.352, 0.23]], 0.02, I, 0.2, 0.2); PONTOS(g, 0.56, -0.34, 0.034, t, I); } };
/** riso preso: incha como balão, o olho vira arco com água no canto, e escapa um sopro só */
CARETAS["duda-riso"] = {
  grupo: (k, t) => ({ p: [0.01 * k * S(t * 66), 0.02 * k + 0.012 * k * S(t * 40), 0.05 * k], r: [-0.05 * k, 0, 0.03 * k * S(t * 33)] }),
  forma: (o, x, y, z, k, t) => { o[0] *= 1 + 0.19 * k * (1 + 0.06 * S(t * 30)) * Math.exp(-(((y + 0.2) / 0.36) ** 2)); },
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.33, 0.14, 0.24, 1.1 * cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d); for (const s of [-1, 1]) { arcoB(g, s * 0.2, -0.05, 0.12, 0.115, s, I, 0.052); gotaB(g, s * 0.355, -0.01, 0.034, I, s * -0.5); bola(g, s * 0.33, 0.1, 0.06, 0.032, "rgba(255,255,255,0.8)", undefined, 0, s * 0.35); } par(g, [[0.08, -0.225], [0.2, -0.265], [0.32, -0.195]], 0.044, p, I);
    { const b = 0.004 * S(t * 44); risco(g, [[-0.165, 0.185], [-0.115, 0.232 + b], [-0.07, 0.226], [-0.025, 0.254 - b], [0.025, 0.234 + b], [0.07, 0.25], [0.115, 0.228 - b], [0.165, 0.185]], 0.036, I, 0.4, 0.4); } for (const s of [-1, 1]) risco(g, [[s * 0.148, 0.155], [s * 0.19, 0.17], [s * 0.202, 0.212]], 0.022, I, 0.25, 0.25); const u = (t * 1.5 + 0.5) % 1; g.globalAlpha = 1 - sm(0.7, 1, u); vapor(g, 0.62 + 0.16 * u, 0.22 - 0.06 * u, 0.06 + 0.05 * u, 1, I); g.globalAlpha = 1; } };

// ================ TEO ================
/** narrador possuído: a boca do tamanho do celular e, na tela, o olho dele maior que a tela */
CARETAS["teo-narrador"] = {
  grupo: (k, t) => ({ p: [0, 0.02 * k + 0.02 * k * Math.abs(S(t * 21)), 0.1 * k], r: [-0.08 * k + 0.03 * k * S(t * 21), 0, -0.05 * k] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.36, 0.09, 0.13, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), a = 0.82 + 0.18 * S(t * 21), y1 = 0.27 + 0.17 * a; olhoB(g, -0.2, -0.075, 0.125, 0.14, -1, I, { cor: IR, ir: 0.86, px: 0.1, py: 0, t, treme: 1 }); sobrB(g, [[-0.33, -0.235], [-0.2, -0.275], [-0.08, -0.215]], 0.052, 0.2, 0.8, p, I);
    bocaB(g, [[-0.25, 0.135], [-0.12, 0.125], [0.02, 0.13], [0.16, 0.12], [0.275, 0.14], [0.29, 0.26], [0.2, y1 - 0.02], [0.01, y1 + 0.02], [-0.18, y1 - 0.02], [-0.27, 0.25]], I, { lingua: [[-0.17, y1 + 0.1], [-0.13, y1 - 0.09], [-0.05, y1 - 0.125], [0.01, y1 - 0.105], [0.07, y1 - 0.125], [0.15, y1 - 0.09], [0.19, y1 + 0.1]], dente: [[[-0.25, 0.14], [-0.12, 0.13], [0.02, 0.135], [0.16, 0.125], [0.275, 0.145]], 0.066] });
    g.save(); g.translate(0.255, -0.13); g.rotate(-0.09); const caixa = (w: number, h: number, r: number) => { g.beginPath(); g.moveTo(-w + r, -h); g.lineTo(w - r, -h); g.quadraticCurveTo(w, -h, w, -h + r); g.lineTo(w, h - r); g.quadraticCurveTo(w, h, w - r, h); g.lineTo(-w + r, h); g.quadraticCurveTo(-w, h, -w, h - r); g.lineTo(-w, -h + r); g.quadraticCurveTo(-w, -h, -w + r, -h); g.closePath(); }; caixa(0.27, 0.205, 0.05); g.fillStyle = "#ff5a3c"; g.fill(); g.strokeStyle = I; g.lineWidth = 0.03; g.stroke(); caixa(0.232, 0.168, 0.03); g.fillStyle = "#ffeade"; g.fill(); g.save(); caixa(0.232, 0.168, 0.03); g.clip(); olhoB(g, 0.0, 0.01, 0.17, 0.185, 1, I, { cor: IR, ir: 0.84, px: -0.05 + 0.03 * S(t * 23), py: 0, t, treme: 1 }); g.fillStyle = "rgba(150,226,255,0.14)"; g.fillRect(-0.4, -0.3, 0.8, 0.6); if (Math.floor(t * 4) % 2 === 0) bola(g, 0.185, -0.125, 0.022, 0.022, "#ff3b3b"); g.restore(); g.strokeStyle = I; g.lineWidth = 0.016; caixa(0.232, 0.168, 0.03); g.stroke(); g.restore();
    for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; g.globalAlpha = sm(0, 0.12, u) * (1 - sm(0.8, 1, u)); coracao(g, 0.74 + 0.07 * S(u * 8 + i), mix(0.2, -0.78, u), 0.055 + 0.02 * (i % 2), I, 0.2 * S(u * 9)); g.globalAlpha = 1; } } };
/** caiu a ficha: a ficha cai mesmo, na cabeça dele. O corpo já está indo embora */
CARETAS["teo-ficha"] = {
  grupo: (k, t) => ({ p: [0, -0.03 * k, 0], r: [-0.05 * k, 0, 0.01 * k * S(t * 40)], s: [1 + 0.05 * k, 1 - 0.05 * k, 1] }),
  pele: () => {},
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k); for (const s of [-1, 1]) olhoB(g, s * 0.19, -0.05, 0.13, 0.16, s, I, { cor: IR, ir: 0.34, px: 0.06, py: -0.5, t, treme: 1 }); par(g, [[0.08, -0.29], [0.2, -0.27], [0.32, -0.205]], 0.05, p, I);
    linhaTreme(g, -0.1, 0.11, 0.265, 0.016, 5, 0.034, I, 0.004 * S(t * 50)); gotaB(g, -0.5, -0.12, 0.05, I, -0.15);
    const y = mix(-1.15, -0.8, q) - 0.05 * Math.abs(S(t * 6)), a = 0.55 + 0.45 * Math.abs(C(t * 5)); g.save(); g.translate(0.1, y); g.rotate(0.12); for (const [r, c] of [[0.17, I], [0.146, "#ffc531"]] as const) { g.beginPath(); g.ellipse(0, 0, r * a + (r > 0.15 ? 0.0 : 0), r, 0, 0, 7); g.fillStyle = c; g.fill(); } g.strokeStyle = "#c8820c"; g.lineWidth = 0.014; g.beginPath(); g.ellipse(0, 0, 0.112 * a, 0.112, 0, 0, 7); g.stroke(); g.save(); g.scale(a, 1); estrela(g, 0, 0, 0.062, "#fff3b8", "#c8820c", 0.008); g.restore(); g.restore(); impacto(g, [[-0.42, 0.66, 0.84, 0.034], [0.62, 0.68, 0.86, 0.034], [-0.7, 0.72, 0.85, 0.028], [0.9, 0.74, 0.87, 0.028]], I); } };

// ================ MÃE ================
/** dormindo acordada: olho de canetinha na pálpebra, sorriso educado, bolha no nariz. Responde certo */
CARETAS["mae-dormindo"] = {
  grupo: (k, t) => ({ r: [0.05 * k + 0.05 * k * S(t * 1.8), 0, 0.12 * k + 0.03 * k * S(t * 1.8)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.12, 0.11, 0.8 * cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), T = "#3b6be0"; for (const s of [-1, 1]) { const x = s * 0.185, y = -0.065; for (let v = 0; v < 2; v++) { const P: P2[] = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * PI * 2.1 + v; P.push([x + (0.116 + 0.005 * S(i * 2.3 + v * 4)) * C(a), y + (0.116 + 0.005 * C(i * 1.9 + v * 3)) * S(a)]); } risco(g, P, 0.016, T, 0.4, 0.4, false); } bola(g, x + (s < 0 ? 0.035 : -0.03), y + (s < 0 ? -0.03 : 0.025), 0.05, 0.055, T); bola(g, x + (s < 0 ? 0.02 : -0.045), y + (s < 0 ? -0.05 : 0.005), 0.015, 0.016, PELE); for (let i = 0; i < 3; i++) { const a = -PI * (0.32 + 0.18 * i); risco(g, [[x + 0.13 * C(a), y + 0.13 * S(a)], [x + 0.17 * C(a), y + 0.17 * S(a)]], 0.015, T, 0.6, 0.3, false); } risco(g, [[x - 0.13, y + 0.085], [x - 0.05, y + 0.142], [x + 0.05, y + 0.142], [x + 0.13, y + 0.085]], 0.044, I, 0.35, 0.35); for (const l of [0.6, 1]) risco(g, [[x + s * 0.13 * l, y + 0.142 - 0.055 * l * l], [x + s * (0.13 * l + 0.035), y + 0.175 - 0.055 * l * l]], 0.018, I, 0.9, 0.1); }
    par(g, [[0.08, -0.255], [0.2, -0.29], [0.32, -0.235]], 0.04, p, I); risco(g, [[-0.13, 0.255], [-0.05, 0.29], [0.05, 0.29], [0.13, 0.25]], 0.032, I, 0.35, 0.35); { const u = 0.5 + 0.5 * S(t * 1.8), r = 0.05 + 0.07 * u; bola(g, 0.05 + r * 0.7, 0.1 + r * 0.8, r, r, "rgba(190,232,255,0.72)", I, 0.018); bola(g, 0.05 + r * 0.38, 0.1 + r * 0.42, r * 0.2, r * 0.28, "#ffffff", undefined, 0, 0.6); }
    { const x = 0.66, y = -0.5 + 0.03 * S(t * 1.8); g.save(); g.translate(x, y); g.rotate(-0.4); g.beginPath(); g.arc(0, 0, 0.13, PI * 0.35, PI * 1.65); g.quadraticCurveTo(-0.05, 0, 0.13 * C(PI * 0.35), 0.13 * S(PI * 0.35)); g.closePath(); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.05; g.stroke(); g.fillStyle = "#ffe27a"; g.fill(); g.restore(); estrela(g, 0.84, -0.64, 0.036, "#ffe27a", I, 0.016); } } };
/** quem mexeu na minha chave: sorriso doce, a sombra desce, e um olho só abre um risco de luz */
CARETAS["mae-chave"] = {
  grupo: (k, t) => ({ p: [0, -0.02 * k, 0.14 * k], r: [0.14 * k, 0, 0.06 * k], s: [1 + 0.05 * k + 0.004 * S(t * 9), 1 + 0.05 * k, 1] }),
  pele: (g, d, k) => { sombraDeCima(g, cl(k), 0.03); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), L = 0.88 + 0.12 * S(t * 7); for (const s of [-1, 1]) arcoB(g, s * 0.19, -0.045, 0.115, 0.1, s, I, 0.05); par(g, [[0.07, -0.19], [0.19, -0.245], [0.32, -0.195]], 0.042, p, I); faisca(g, 0.255, -0.075, 0.115 * L, I, "#fff4c4"); for (const s of [-1, 1]) corado(g, s * 0.33, 0.13, 0.11, 1);
    bocaB(g, [[-0.17, 0.2], [-0.08, 0.232], [0, 0.238], [0.08, 0.232], [0.17, 0.2], [0.12, 0.29], [0, 0.325], [-0.12, 0.29]], I, { cor: "#ffffff" }); risco(g, [[-0.145, 0.248], [0, 0.284], [0.145, 0.248]], 0.011, I, 0.3, 0.3); } };

// ================ AVÓ ================
/** inocente: encolhe a uma ervilha, dois pontos brilhantes e auréola de farinha. Foi ela */
CARETAS["avo-inocente"] = {
  grupo: (k, t) => ({ p: [0, -0.2 * k, 0.04 * k], r: [0.1 * k, 0, 0.05 * k * S(t * 3)], s: [1 - 0.38 * k, 1 - 0.38 * k, 1 - 0.38 * k] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.3, 0.14, 0.13, cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), L = 0.88 + 0.12 * S(t * 6), b = 0.014 * S(t * 4); for (const s of [-1, 1]) { bola(g, s * 0.165, -0.01, 0.078, 0.092, I); bola(g, s * 0.165 - 0.024, -0.042, 0.03, 0.034, "#ffffff"); bola(g, s * 0.165 + 0.026, 0.03, 0.014, 0.015, "#ffffff"); } par(g, [[0.1, -0.21], [0.175, -0.2], [0.25, -0.155]], 0.036, p, I); risco(g, [[-0.055, 0.22], [0, 0.245], [0.055, 0.22]], 0.03, I, 0.4, 0.4);
    g.save(); g.translate(0.02, -0.98 + b); g.rotate(-0.06); for (const [w, c] of [[0.135, I], [0.088, "#fff1c9"], [0.035, "#ffffff"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, 0.4, 0.1, 0, 0, 7); g.stroke(); } g.restore(); for (let i = 0; i < 9; i++) { const u = (t * 0.4 + i / 9) % 1, a = i * 2.4; g.globalAlpha = 1 - u; bola(g, 0.02 + 0.44 * C(a), -0.98 + 0.1 * S(a) + 0.36 * u, 0.022, 0.022, "#ffffff"); g.globalAlpha = 1; } faisca(g, 0.68, -0.56, 0.1 * L, I); faisca(g, -0.7, -0.36, 0.065 / L, I, "#ffffff"); } };
/** farejando: o nariz cresce, o olho fecha de prazer, e o cheiro vem em fita */
CARETAS["avo-fareja"] = { semNariz: true,
  grupo: (k, t) => ({ p: [0.02 * k * S(t * 4), 0, 0.16 * k], r: [-0.12 * k, 0.05 * k * S(t * 4), 0.05 * k] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.11, 0.14, cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), q = cl(k), f = 0.5 + 0.5 * S(t * 15), r = mix(0.075, 0.098 + 0.008 * f, q); for (const s of [-1, 1]) { const x = s * 0.225, y = -0.105; risco(g, [[x - 0.11, y - 0.02], [x - 0.05, y + 0.03], [x + 0.05, y + 0.03], [x + 0.11, y - 0.02]], 0.046, I, 0.35, 0.35); risco(g, [[x + s * 0.105, y - 0.01], [x + s * 0.15, y + 0.012]], 0.02, I, 0.9, 0.1); } par(g, [[0.1, -0.24], [0.225, -0.285], [0.345, -0.23]], 0.042, p, I);
    risco(g, [[-0.15, 0.255], [-0.06, 0.3], [0.06, 0.3], [0.15, 0.25]], 0.034, I, 0.35, 0.35); for (const s of [-1, 1]) for (const o of [0, 1]) risco(g, [[s * (r + 0.05 + 0.02 * f), 0.05 + 0.06 * o], [s * (r + 0.1 + 0.03 * f), 0.035 + 0.075 * o]], 0.02, I, 0.6, 0.2); const c = g.createRadialGradient(-r * 0.3, 0.08 - r * 0.35, r * 0.1, 0, 0.08, r * 1.1); c.addColorStop(0, "#fbf3ee"); c.addColorStop(0.62, "#f6ddd2"); c.addColorStop(1, "#eebaac"); bola(g, 0, 0.08, r * 1.12, r * 0.92, c, I, 0.027); bola(g, -r * 0.38, 0.08 - r * 0.4, r * 0.24, r * 0.15, "#ffffff", undefined, 0, -0.45);
    { const x = 0.86, y = 0.32 + 0.012 * S(t * 3); for (let i = 0; i < 2; i++) { const L: P2[] = []; for (let j = 0; j <= 12; j++) { const v = j / 12; L.push([mix(x - 0.08 + 0.12 * i, 0.5 + 0.05 * i, v), mix(y - 0.14, 0.02 - 0.09 * i, Math.pow(v, 0.7)) - 0.16 * S(PI * v) * (1 - 0.35 * i) + 0.026 * S(v * 9 - t * 9 + i * 2)]); } risco(g, L, 0.056, I, 0.5, 0.1); risco(g, L, 0.026, i ? "#ffffff" : "#ffe27a", 0.5, 0.1); } pastel(g, x, y, 0.17, I); } } };

// ================ AVÔ ================
/** siesta interrompida: um olho abriu, o outro continua dormindo, o bigode aponta para os dois lados */
CARETAS["vo-siesta"] = { semNariz: true, semExtras: true, limpa: true,
  grupo: (k, t) => ({ p: [0, 0.03 * k, 0], r: [-0.06 * k, 0, -0.1 * k + 0.006 * k * S(t * 50)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.13, 0.12, 0.9 * cl(k)); },
  casca: (g, d, k, t) => { const I = d.ink, IR = d.iris ?? "#1f9c8c", b = 0.012 * S(t * 60); for (const s of [-1, 1]) orelhaB(g, s, 0.03, 0.14, I); olhoB(g, 0.19, -0.075, 0.145, 0.17, 1, I, { cor: IR, ir: 0.42, px: 0, py: 0, t, treme: 1 }); { const x = -0.19, y = -0.05; risco(g, [[x - 0.12, y - 0.02], [x - 0.05, y + 0.035], [x + 0.05, y + 0.035], [x + 0.12, y - 0.02]], 0.05, I, 0.35, 0.35); }
    sobrB(g, [[-0.32, -0.155], [-0.2, -0.2], [-0.08, -0.17]], 0.07, 0.3, 0.6, BRANCO, I); sobrB(g, [[0.07, -0.31], [0.2, -0.385], [0.34, -0.315]], 0.07, 0.6, 0.3, BRANCO, I); bocaB(g, [[-0.055, 0.33], [0, 0.322], [0.055, 0.33], [0.05, 0.4], [0, 0.42], [-0.05, 0.4]], I); bigodeB(g, [[0.015, 0.215], [0.16, 0.235], [0.36, 0.2 + b], [0.56, 0.14 + b], [0.72, 0.1 - b]], 0.105, I, BRANCO); narizB(g, 0.115, 0.075, I); impacto(g, [[0.55, 0.72, 0.88, 0.034], [0.8, 0.72, 0.86, 0.03], [1.05, 0.72, 0.84, 0.026]], I); PONTOS(g, -0.8, -0.32, 0.03, t, I); } };
/** eu, no meu tempo: volta o menino de topete por 14 quadros, e a cara despenca de novo */
CARETAS["vo-menino"] = { semNariz: true, semExtras: true, limpa: true,
  grupo: (k, t) => ({ p: [0, 0.05 * k, 0.05 * k], r: [-0.12 * k, 0, -0.07 * k + 0.012 * S(t * 3)] }),
  pele: (g, d, k) => { corado(g, 0.35, 0.12, 0.11, cl(k)); },
  casca: (g, d, k, t) => { const I = d.ink, IR = d.iris ?? "#1f9c8c", q = cl(k), L = 0.88 + 0.12 * S(t * 7), COR = "#3d3577"; for (const s of [-1, 1]) orelhaB(g, s, 0.03, 0.12, I);
    // o topete de antes, o mesmo do neto: três pontas no vento
    const mecha = (P: P2[]) => { const Q = curva(P, true, 8); passa(g, Q); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.056; g.stroke(); const h = g.createLinearGradient(-0.4, -0.2, 0.5, -0.9); h.addColorStop(0, "#2b2561"); h.addColorStop(0.7, COR); h.addColorStop(1, "#6a60b4"); g.fillStyle = h; g.fill(); }, y = (v: number) => mix(-0.45, v, q); mecha([[0.1, -0.4], [0.36, y(-0.62)], [0.78, y(-0.66)], [0.5, -0.46], [0.42, -0.3], [0.2, -0.3]]); mecha([[-0.22, -0.42], [-0.06, y(-0.78)], [0.22, y(-0.98)], [0.18, y(-0.72)], [0.36, -0.5], [0.1, -0.34]]); mecha([[-0.49, 0.02], [-0.53, -0.22], [-0.4, -0.46], [-0.1, y(-0.66)], [0.3, y(-0.74)], [0.66, y(-0.86)], [0.5, -0.56], [0.4, -0.38], [0.12, -0.34], [-0.12, -0.31], [-0.2, -0.13], [-0.27, -0.26], [-0.36, -0.08]]); mecha([[0.4, -0.36], [0.5, -0.2], [0.5, 0.0], [0.44, -0.1], [0.36, -0.26]]); for (const [a, b] of [[-0.3, 0.05], [-0.12, 0.02], [0.08, 0]] as P2[]) risco(g, [[a - 0.06, -0.36 + b], [a + 0.08, -0.5 + b], [a + 0.3, y(-0.6) + b]], 0.016, "#8d84d6", 0.1, 0.1);
    olhoB(g, -0.18, -0.02, 0.12, 0.12, -1, I, { cor: IR, ir: 0.86, px: 0.12, py: 0, ci: 0.3, co: 0.2, t }); olhoB(g, 0.185, -0.03, 0.122, 0.127, 1, I, { cor: IR, ir: 0.84, px: 0.1, py: 0, ci: 0.26, co: 0.12, t }); sobrB(g, [[-0.31, -0.135], [-0.19, -0.175], [-0.065, -0.145]], 0.05, 0.2, 0.85, COR, I); sobrB(g, [[0.07, -0.2], [0.19, -0.285], [0.33, -0.235]], 0.052, 0.85, 0.15, COR, I);
    risco(g, [[-0.012, 0.095], [0.0, 0.106], [0.014, 0.098]], 0.016, I, 0.4, 0.4); risco(g, [[-0.11, 0.24], [-0.01, 0.265], [0.11, 0.24], [0.21, 0.165]], 0.034, I, 0.3, 0.35); risco(g, [[0.19, 0.125], [0.228, 0.145], [0.232, 0.188]], 0.02, I, 0.25, 0.25); faisca(g, 0.64, -0.2, 0.1 * L, I); faisca(g, -0.66, -0.34, 0.08 / L, I, "#ffffff"); faisca(g, -0.62, 0.12, 0.05 * L, I); } };

// ================ GIL ================
/** a coisa errada: os óculos viram dois faróis e o bigode treme de emoção, com o mundo caindo atrás */
CARETAS["gil-errada"] = { semNariz: true, semExtras: true,
  grupo: (k, t) => ({ p: [0, 0.02 * k, 0.26 * k], r: [0.08 * k, 0.05 * k * S(t * 2.4), 0.03 * k], s: [1 + 0.08 * k, 1 + 0.08 * k, 1] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.36, 0.16, 0.11, cl(k), false); },
  casca: (g, d, k, t) => { const I = d.ink, L = 0.9 + 0.1 * S(t * 18), b = 0.014 * S(t * 60); for (const s of [-1, 1]) { orelhaB(g, s, 0.06, 0.12, I); g.save(); g.globalAlpha = 0.55 * L; const x = s * 0.245, h = g.createLinearGradient(x, -0.06, s * 1.2, 0.4); h.addColorStop(0, "rgba(255,240,160,1)"); h.addColorStop(1, "rgba(255,232,140,0)"); g.fillStyle = h; g.beginPath(); g.moveTo(x, 0.13); g.lineTo(x + s * 0.14, -0.2); g.lineTo(s * 1.28, -0.1); g.lineTo(s * 1.0, 0.92); g.closePath(); g.fill(); g.restore(); }
    for (const s of [-1, 1]) { const x = s * 0.24, y = -0.06, c = g.createRadialGradient(x, y, 0.02, x, y, 0.2); c.addColorStop(0, "#fffef2"); c.addColorStop(0.6, "#fff3a6"); c.addColorStop(1, "#ffcf4a"); bola(g, x, y, 0.2, 0.2, c); bola(g, x - s * 0.015, y + 0.01, 0.092, 0.104, "#4fae7c", I, 0.018); bola(g, x - s * 0.015, y + 0.01, 0.046, 0.054, "#0c0820"); brilho(g, x - s * 0.015 - 0.035, y - 0.03, 0.05 * L, "#ffffff"); bola(g, x - s * 0.015 + 0.036, y + 0.05, 0.014, 0.015, "#ffffff"); faisca(g, x + 0.09, y - 0.1, 0.05 * L, I, "#ffffff"); } redondos(g, -0.06, 0.205, I);
    par(g, [[0.1, -0.33], [0.23, -0.375], [0.35, -0.31]], 0.06, "#a5adc7", I); bocaB(g, [[-0.07, 0.34], [0, 0.325], [0.07, 0.34], [0.078, 0.41], [0, 0.445], [-0.078, 0.41]], I, { lingua: [[-0.06, 0.48], [-0.04, 0.405], [0, 0.395], [0.04, 0.405], [0.06, 0.48]] }); bigodeB(g, [[0.015, 0.23], [0.13, 0.225], [0.26, 0.27 + b], [0.37, 0.25 - b], [0.43, 0.165 + b]], 0.1, I, CINZA); narizB(g, 0.125, 0.062, I); coracao(g, 0.72, -0.56 + 0.03 * S(t * 5), 0.09, I, 0.2); faisca(g, -0.72, -0.5, 0.09 * L, I); } };
/** conta que não fecha: cada olho gira para um lado, o bigode dá um nó e sai fumaça da orelha */
CARETAS["gil-conta"] = { semNariz: true, semExtras: true,
  grupo: (k, t) => ({ p: [0.02 * k * S(t * 5), 0, 0], r: [-0.04 * k, 0, 0.11 * k * S(t * 5)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.36, 0.16, 0.11, 0.8 * cl(k), false); },
  casca: (g, d, k, t) => { const I = d.ink; for (const s of [-1, 1]) { orelhaB(g, s, 0.06, 0.12, I); for (let i = 0; i < 2; i++) { const u = (t * 0.8 + i / 2 + 0.2) % 1; g.globalAlpha = 1 - sm(0.75, 1, u); vapor(g, s * (0.7 + 0.12 * u), -0.05 - 0.45 * u, 0.055 + 0.065 * u, s, I); g.globalAlpha = 1; } const x = s * 0.24, y = -0.06, r = 0.195; bola(g, x, y, r, r, "#ffffff"); const P: P2[] = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = s * (u * PI * 5 + t * 12); P.push([x + r * 0.95 * u * C(a), y + r * 0.95 * u * S(a)]); } risco(g, P, 0.032, "#4fae7c", 0.35, 1, false); } redondos(g, -0.06, 0.205, I);
    sobrB(g, [[-0.35, -0.27], [-0.23, -0.35], [-0.1, -0.345]], 0.06, 0.3, 0.7, "#a5adc7", I); sobrB(g, [[0.1, -0.31], [0.23, -0.27], [0.35, -0.33]], 0.06, 0.7, 0.3, "#a5adc7", I); linhaTreme(g, -0.12, 0.12, 0.385, 0.014, 6, 0.032, I); bigodeB(g, [[0.015, 0.23], [0.14, 0.215], [0.29, 0.25], [0.41, 0.2], [0.42, 0.11], [0.35, 0.09], [0.32, 0.15], [0.37, 0.18]], 0.08, I, CINZA); narizB(g, 0.125, 0.062, I); gotaB(g, 0.5, -0.32, 0.045, I, 0.2); } };

// ================ NORA ================
/** nota zero: a cara fecha num ponto, como quem mordeu limão, e os óculos descem devagar */
CARETAS["nora-zero"] = { semNariz: true, semExtras: true,
  grupo: (k, t) => ({ p: [0, -0.03 * k, 0], r: [-0.05 * k, 0, 0.018 * k * S(t * 30)], s: [1 - 0.03 * k, 1 - 0.05 * k, 1] }),
  forma: (o, x, y, z, k) => { o[0] *= 1 - 0.09 * k * Math.exp(-(((y - 0.02) / 0.24) ** 2)) + 0.05 * k * sm(-0.35, -0.7, y); },
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.29, 0.13, 0.15, cl(k)); },
  casca: (g, d, k, t) => { const { I } = cores(d), n = 0.5 + 0.5 * S(t * 1.3); for (const s of [-1, 1]) { orelhaB(g, s, 0.04, 0.11, I, PELE, 0.43); risco(g, [[s * 0.225, -0.115], [s * 0.14, -0.055], [s * 0.06, -0.03], [s * 0.14, -0.005], [s * 0.215, 0.035]], 0.044, I, 0.35, 0.35); } par(g, [[0.045, -0.115], [0.13, -0.175], [0.25, -0.195]], 0.044, "#574d85", I); narizB(g, 0.06, 0.045, I);
    linhaTreme(g, -0.07, 0.07, 0.17, 0.013, 4, 0.05, I, 0.003 * S(t * 40)); linhaTreme(g, -0.068, 0.068, 0.17, 0.013, 4, 0.024, "#e6453c", 0.003 * S(t * 40)); gatinho(g, 0.24 + 0.05 * n, I, 0.9, 0.06);
    g.save(); g.translate(0.7, -0.36); g.rotate(0.25 + 0.06 * S(t * 4)); forma(g, [[-0.19, 0], [-0.13, -0.1], [0, -0.135], [0.13, -0.1], [0.2, 0.0], [0.13, 0.1], [0, 0.135], [-0.13, 0.1]], "#ffe04a", I, 0.03); bola(g, -0.05, -0.06, 0.045, 0.024, "#ffffff", undefined, 0, -0.4); forma(g, [[0.19, 0], [0.24, -0.07], [0.33, -0.09], [0.29, -0.01], [0.22, 0.02]], "#45b86a", I, 0.022); g.restore(); } };
/** vendedora: meio segundo de anúncio, brilho e raios. Depois volta à cara de sempre, sem transição */
CARETAS["nora-vende"] = { semNariz: true, semExtras: true,
  grupo: (k, t) => ({ p: [0, 0.05 * k, 0.12 * k], r: [-0.04 * k, 0.05 * k, -0.08 * k], s: [1 + 0.06 * k, 1 + 0.06 * k + 0.006 * S(t * 12), 1] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.35, 0.12, 0.13, cl(k)); },
  casca: (g, d, k, t) => { const { I } = cores(d), L = 0.88 + 0.12 * S(t * 9); for (let i = 0; i < 11; i++) { const a = -1.75 + i * 0.35 + 0.05 * S(t * 12), b = 0.1, r0 = 0.88, r1 = 1.22 + 0.03 * S(t * 14 + i * 2); passa(g, [[r0 * S(a), -0.12 - r0 * C(a)], [r1 * S(a - b), -0.12 - r1 * C(a - b)], [r1 * S(a + b), -0.12 - r1 * C(a + b)]]); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.03; g.stroke(); g.fillStyle = i % 2 ? "#ffd23f" : "#ff7fb0"; g.fill(); }
    for (const s of [-1, 1]) { orelhaB(g, s, 0.03, 0.1, I); risco(g, [[s * 0.09, -0.175], [s * 0.19, -0.215], [s * 0.31, -0.15]], 0.07, "#6fb8f2", 0.4, 0.4); olhoB(g, s * 0.19, -0.075, 0.12, 0.13, s, I, { cor: d.iris ?? "#a5673a", ir: 0.88, px: 0, py: 0, t }); brilho(g, s * 0.19 + 0.045, -0.02, 0.05 * L, "#ffffff"); } par(g, [[0.08, -0.275], [0.2, -0.33], [0.32, -0.275]], 0.036, "#574d85", I); gatinho(g, -0.065, I, 1.02); narizB(g, 0.075, 0.045, I);
    const Q = curva([[-0.24, 0.155], [-0.12, 0.185], [0, 0.192], [0.12, 0.185], [0.24, 0.155], [0.2, 0.27], [0.1, 0.345], [0, 0.362], [-0.1, 0.345], [-0.2, 0.27]], true, 8); passa(g, Q); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.092; g.stroke(); g.strokeStyle = "#ee4a45"; g.lineWidth = 0.05; g.stroke(); g.fillStyle = "#ffffff"; g.fill(); risco(g, [[-0.215, 0.215], [-0.1, 0.268], [0, 0.278], [0.1, 0.268], [0.215, 0.215]], 0.012, I, 0.3, 0.3); faisca(g, 0.12, 0.22, 0.1 * L, I, "#ffffff"); } };

// ================ OS RIVAIS ================
/** Caio: a cara calma, e as orelhas já entregaram */
CARETAS["caio-orelhas"] = {
  grupo: (k, t) => ({ r: [0, 0, 0.008 * k * S(t * 40)] }), pele: () => {},
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k); for (const s of [-1, 1]) { orelhaB(g, s, 0.01, 0.2 * (0.8 + 0.2 * q) * (1 + 0.03 * S(t * 30)), I, "#ff9d92", 0.475); const u = (t * 1.1 + (s > 0 ? 0.5 : 0.15)) % 1; g.globalAlpha = 1 - sm(0.75, 1, u); vapor(g, s * 0.8, -0.24 - 0.26 * u, 0.06 + 0.05 * u, s, I); g.globalAlpha = 1; olhoB(g, s * 0.19, -0.05, 0.115, 0.13, s, I, { cor: IR, ir: 0.76, px: 0.32, py: -0.1, ci: 0.06, co: 0.06, t }); } par(g, [[0.09, -0.265], [0.2, -0.245], [0.31, -0.19]], 0.054, p, I); linhaTreme(g, -0.12, 0.12, 0.24, 0.016, 5, 0.034, I, 0.003 * S(t * 46)); gotaB(g, -0.36, -0.24, 0.04, I, -0.1); } };
/** Caio: sorriso que ninguém ensinou a ele, com medo de quebrar */
CARETAS["caio-sorriso"] = {
  grupo: (k, t) => ({ p: [0, 0, 0.05 * k], r: [-0.03 * k, 0, 0.008 * k * S(t * 44)] }), pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.36, 0.1, 0.12, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), j = 0.003 * S(t * 50); for (const s of [-1, 1]) olhoB(g, s * 0.19, -0.06, 0.12, 0.14, s, I, { cor: IR, ir: 0.6, px: 0, py: 0, t, treme: 1 }); par(g, [[0.08, -0.305], [0.2, -0.275], [0.32, -0.205]], 0.054, p, I); bocaB(g, [[-0.29, 0.15], [-0.14, 0.178], [0, 0.182], [0.14, 0.178], [0.29, 0.15], [0.275, 0.27 + j], [0.14, 0.305], [0, 0.31], [-0.14, 0.305], [-0.275, 0.27 - j]], I, { cor: "#ffffff" }); risco(g, [[-0.275, 0.21], [-0.14, 0.24], [0, 0.246], [0.14, 0.24], [0.275, 0.21]], 0.012, I, 0.3, 0.3); faisca(g, -0.2, 0.2, 0.055 * (0.8 + 0.2 * S(t * 12)), I, "#ffffff"); gotaB(g, 0.42, -0.24, 0.045, I, 0.15); } };
/** Breno: meia cara ainda na pose, a outra metade já sabe */
CARETAS["breno-desmonta"] = {
  grupo: (k, t) => ({ r: [-0.03 * k, 0, -0.05 * k + 0.008 * k * S(t * 44)] }), pele: (g, d, k) => { corado(g, -0.34, 0.12, 0.1, 0.8 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d); olhoB(g, -0.185, -0.03, 0.125, 0.12, -1, I, { cor: IR, ir: 0.86, px: 0.14, py: 0, ci: 0.42, co: 0.4, t }); sobrB(g, [[-0.32, -0.135], [-0.2, -0.205], [-0.07, -0.165]], 0.05, 0.2, 0.8, p, I); olhoB(g, 0.195, -0.07, 0.14, 0.175, 1, I, { cor: IR, ir: 0.36, px: -0.06, py: 0, t, treme: 1 }); sobrB(g, [[0.085, -0.345], [0.21, -0.32], [0.33, -0.245]], 0.05, 0.8, 0.2, p, I);
    risco(g, [[-0.2, 0.165], [-0.13, 0.24], [-0.02, 0.262]], 0.034, I, 0.3, 0.9); linhaTreme(g, -0.02, 0.19, 0.268, 0.016, 5, 0.034, I, 0.003 * S(t * 46)); risco(g, [[-0.215, 0.13], [-0.248, 0.15], [-0.25, 0.19]], 0.02, I, 0.25, 0.25); for (const [x, s] of [[-0.12, -1], [0.1, 1]] as P2[]) for (let i = 0; i < 3; i++) risco(g, [[x + s * 0.03 * i, 0.185], [x + s * (0.03 * i + 0.014), 0.155]], 0.013, "#c98a34", 0.5, 0.2); gotaB(g, 0.47, -0.2, 0.05, I, 0.2); gotaB(g, 0.5, 0.02, 0.034, I, 0.2); faisca(g, -0.62, -0.36, 0.08, I); } };
/** Breno: o bigode ralo levanta sozinho, e ele olha */
CARETAS["breno-bigode"] = {
  grupo: (k, t) => ({ r: [0.06 * k, 0, 0.02 * k * S(t * 6)] }), pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.35, 0.13, 0.1, cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k); for (const s of [-1, 1]) { olhoB(g, s * 0.18, -0.075, 0.13, 0.15, s, I, { cor: IR, ir: 0.6, px: -0.42 * s, py: 0.42, t }); for (let i = 0; i < 3; i++) { const a = s * (0.25 + 0.38 * i) + 0.12 * S(t * 26 + i), l = 0.12 + 0.02 * i, x = s * (0.045 + 0.034 * i); risco(g, [[x, 0.215], [x + l * 0.5 * S(a) * q, 0.215 - l * 0.55 * C(a)], [x + l * S(a) + 0.02 * s, 0.215 - l * C(a) * q]], 0.034, I, 0.7, 0.3); risco(g, [[x, 0.215], [x + l * 0.5 * S(a) * q, 0.215 - l * 0.55 * C(a)], [x + l * S(a) + 0.02 * s, 0.215 - l * C(a) * q]], 0.016, "#e0a548", 0.8, 0.3); } } par(g, [[0.08, -0.305], [0.2, -0.325], [0.31, -0.255]], 0.048, p, I); bola(g, 0, 0.29, 0.04, 0.046, "#8c2140", I, 0.027); for (const s of [-1, 1]) risco(g, [[s * 0.24, 0.12], [s * 0.275, 0.155], [s * 0.27, 0.2]], 0.017, I, 0.2, 0.2); } };
/** Tadeu: nada se mexe, só o olho abre um milímetro por segundo */
CARETAS["tadeu-olho"] = {
  pele: () => {}, casca: (g, d, k, t) => { const { I, IR, p } = cores(d), a = 1 + 0.12 * ((t * 0.5) % 1); for (const s of [-1, 1]) { olhoB(g, s * 0.2, -0.045, 0.155 * a, 0.165 * a, s, I, { cor: IR, ir: 0.44, px: 0, py: 0, t }); sobrB(g, [[s * 0.1, -0.285], [s * 0.2, -0.287], [s * 0.3, -0.285]], 0.04, 0.8, 0.8, p, I); } risco(g, [[-0.09, 0.235], [0, 0.235], [0.09, 0.235]], 0.038, I, 0.7, 0.7); } };
/** Tadeu: uma gota só, perfeitamente reta */
CARETAS["tadeu-gota"] = {
  pele: () => {}, casca: (g, d, k, t) => { const { I, IR, p } = cores(d), u = (t * 0.45 + 0.35) % 1, y = mix(-0.24, 0.42, u); for (const s of [-1, 1]) { olhoB(g, s * 0.185, -0.03, 0.115, 0.115, s, I, { cor: IR, ir: 0.84, px: 0, py: 0, ci: 0.2, co: 0.2, t }); sobrB(g, [[s * 0.08, -0.2], [s * 0.19, -0.202], [s * 0.3, -0.2]], 0.04, 0.8, 0.8, p, I); } risco(g, [[-0.09, 0.235], [0, 0.235], [0.09, 0.235]], 0.038, I, 0.7, 0.7); risco(g, [[0.4, -0.26], [0.4, (y - 0.26) / 2], [0.4, y - 0.05]], 0.02, "#8fdcff", 0.3, 0.9, false); gotaB(g, 0.4, y, 0.06, I); } };
/** Íris: dentes todos e fogo no olho, antes da largada */
CARETAS["iris-fogo"] = {
  grupo: (k, t) => ({ p: [0, 0, 0.1 * k], r: [0.12 * k, 0, 0.05 * k + 0.006 * k * S(t * 40)] }), pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.35, 0.12, 0.12, cl(k)); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), L = 0.88 + 0.12 * S(t * 10); for (const s of [-1, 1]) { olhoB(g, s * 0.19, -0.04, 0.128, 0.135, s, I, { cor: "#5c8f12", ir: 0.88, px: -0.06 * s, py: 0.04, ci: 0.44, co: 0.08, t }); brasa(g, s * 0.185, -0.02, 0.078, t); } par(g, [[0.05, -0.085], [0.18, -0.175], [0.34, -0.24]], 0.058, p, I); bocaB(g, [[-0.21, 0.165], [-0.1, 0.195], [0.02, 0.198], [0.14, 0.185], [0.25, 0.13], [0.225, 0.25], [0.13, 0.315], [0, 0.325], [-0.13, 0.29]], I, { cor: "#ffffff" }); risco(g, [[-0.18, 0.228], [-0.05, 0.257], [0.09, 0.252], [0.235, 0.195]], 0.012, I, 0.3, 0.3); raioB(g, 0.72, -0.3, 0.12 * L, 0.2, I); raioB(g, -0.72, -0.26, 0.09 / L, -0.3, I); } };
/** Íris: bufa, e as tranças levantam */
CARETAS["iris-bufa"] = {
  grupo: (k, t) => ({ p: [0, 0.03 * k + 0.012 * k * S(t * 50), 0.04 * k], r: [-0.08 * k, 0, 0] }), pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.14, 0.16, 1.1 * cl(k)); },
  forma: (o, x, y, z, k) => { o[0] *= 1 + 0.07 * k * Math.exp(-(((y + 0.28) / 0.22) ** 2)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d); for (const s of [-1, 1]) olhoB(g, s * 0.19, -0.05, 0.122, 0.12, s, I, { cor: IR, ir: 0.8, px: 0.1, py: -0.1, ci: 0.55, co: 0.2, t }); par(g, [[0.05, -0.1], [0.17, -0.17], [0.32, -0.215]], 0.058, p, I); risco(g, [[-0.1, 0.285], [-0.04, 0.245], [0.04, 0.245], [0.1, 0.285]], 0.036, I, 0.4, 0.4); for (const s of [-1, 1]) { const u = (t * 1.9 + 0.35) % 1; g.globalAlpha = 1 - sm(0.75, 1, u); vapor(g, s * (0.17 + 0.5 * u), 0.16 + 0.03 * u, 0.035 + 0.07 * u, s, I); g.globalAlpha = 1; } } };
void dentro;

const c = (ct: string, o: PoseP = {}): PoseP => ({ ...FACE0, ct, cf: 1, ...o }), dois = (m: [number, number, number], h: PoseP["h0"]): PoseP => ({ m0: m, m1: m, h0: h, h1: h });
/** quem → as duas dele, já com o corpo */
export const POSES_TURMA: Record<string, [PoseP, PoseP]> = {
  lia: [c("lia-motor", { ...dois([0.3, -0.12, 0.62], "punho"), sh: 0.9, cp: 0.1, tu: 1 }), c("lia-mentira", { ...dois([0.9, -0.25, 0.1], "aberta"), cp: -0.16, sh: 0.3 })],
  duda: [c("duda-vi", { m0: [0.42, -0.5, 0.05], m1: [0.3, -0.85, 0.15], h0: "punho", h1: "solta", sh: -0.2 }), c("duda-riso", { ...dois([-0.1, -0.55, 0.4], "punho"), sh: 0.6 })],
  teo: [c("teo-narrador", { m0: [0.75, 0.35, 0.25], m1: [0.2, 0.5, 0.75], h0: "aberta", h1: "punho", sh: 0.4, cp: 0.05 }), c("teo-ficha", { ...dois([0.55, -0.3, -0.5], "aberta"), cp: -0.12, sh: 0.5 })],
  mae: [c("mae-dormindo", { ...dois([0.1, -0.9, 0.2], "solta"), sh: -0.3, cp: 0.08 }), c("mae-chave", { ...dois([0.42, -0.5, 0.05], "punho"), cp: 0.08, sh: 0.2 })],
  avo: [c("avo-inocente", { ...dois([-0.2, -0.3, 0.6], "solta"), sh: 0.5, cp: 0.06 }), c("avo-fareja", { ...dois([0.2, -0.6, -0.2], "solta"), cp: 0.2 })],
  velho: [c("vo-siesta", { ...dois([0.4, -0.35, 0.5], "aberta"), sh: 0.8, cp: -0.1 }), c("vo-menino", { m0: [0.42, -0.5, 0.05], m1: [0.3, 0.3, 0.5], h0: "punho", h1: "punho", cp: -0.18, sh: 0.1 })],
  gil: [c("gil-errada", { ...dois([0.25, -0.3, 0.6], "aberta"), cp: 0.2, sh: 0.4 }), c("gil-conta", { ...dois([0.5, -0.4, 0.4], "aberta"), sh: 0.6 })],
  nora: [c("nora-zero", { ...dois([0.02, -0.5, 0.35], "punho"), sh: 0.5 }), c("nora-vende", { ...dois([0.85, -0.05, 0.3], "aberta"), cp: -0.08 })],
  caio: [c("caio-orelhas", { ...dois([0.1, -0.9, 0.1], "solta"), sh: 0.3 }), c("caio-sorriso", { ...dois([0.12, -0.85, 0.15], "punho"), sh: 0.6 })],
  breno: [c("breno-desmonta", { m0: [0.42, -0.5, 0.05], m1: [0.7, 0.0, 0.3], h0: "punho", h1: "aberta", sh: 0.3, cp: -0.08 }), c("breno-bigode", { ...dois([0.4, -0.4, 0.4], "aberta"), sh: 0.4 })],
  tadeu: [/* mãos à frente: com o braço colado, a gola alta virava um tubo */ c("tadeu-olho", { ...dois([-0.1, -0.5, 0.55], "solta") }), c("tadeu-gota", { ...dois([-0.1, -0.5, 0.55], "solta") })],
  iris: [c("iris-fogo", { ...dois([0.4, -0.2, 0.55], "punho"), cp: 0.2, sh: 0.4, tu: 0.6 }), c("iris-bufa", { ...dois([0.42, -0.5, 0.05], "punho"), cp: -0.06, sh: 0.6, tu: 1 })],
};
