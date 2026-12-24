// Rosto da v4: desenhado por quadro num canvas, com parâmetros CONTÍNUOS (pálpebra, olhar, sobrancelha, boca), para a cara mudar
// dentro do plano em vez de trocar de desenho. Mesmo desenho do V5 aprovado: olho alto preto brilhante, traço escuro, sobrancelha
// grossa. As pálpebras são RECORTE do olho (não tinta cor de pele): a sombra toon da cabeça aparece inteira por baixo.
// Unidades: raio da cabeça 0,5; canvas 1,3 × 1,3; y para BAIXO no canvas. Lado −1 = esquerda da tela.
import { arte2 } from "../pecas/arte";
import { careta } from "./careta";
import type { Rosto } from "../elenco/rosto/traco";
import { dente2, fios2, garganta2, iris2, lingua2 } from "../pecas/olho";
import * as THREE from "three";
import { G, ell, rrect } from "../paint";

export type Face = {
  /** abertura de cada olho: 0 fechado, 1 normal, 1,25 arregalado */ o0: number; o1: number;
  /** inclinação da pálpebra (+ canto de dentro desce = bravo; − = triste) */ la: number;
  /** pálpebra de baixo subindo (sorriso, desconfiança) */ lb: number;
  /** olhar −1..1; `cv` = vesgo (os dois olhos para dentro) */ gx: number; gy: number; cv: number;
  /** choque: 0 olho preto, 1 olho branco com pupila de ponto */ shk: number;
  /** olho fechado: +1 feliz (^), −1 dormindo (arco para baixo), 0 linha */ fe: number;
  /** olho fechado com força, de medo ou choro: linha caída para fora, com vincos no canto (0..1) */ ap: number;
  /** tamanho do olho */ es: number;
  /** altura das sobrancelhas (+ sobe) e ângulo (+ = preocupado, − = bravo), por lado; arco */ b0: number; b1: number; a0: number; a1: number; bc: number;
  /** boca: largura, abertura, curva (−1 triste … 1 feliz), torta (canto da direita sobe), redonda, posição */
  mw: number; mo: number; mc: number; ms: number; mr: number; mx: number; my: number;
  /** dentes 0..1 (≥ 0,75 = dentes cerrados com riscos), língua, onda, canino */ te: number; li: number; mv: number; fg: number;
  /** marcas 0..1 */ blush: number; gloom: number; bags: number; tears: number; vein: number; fire: number; sweat: number; puff: number; line: number;
  /** mentira 0..1: só muda quem tem rosto próprio (`FaceDef.proprio`) */ me: number;
  /** careta: o nome (`v4/careta.ts`) e a força 0..1 */ ct: string; cf: number;
};
export const FACE0: Face = { o0: 1, o1: 1, la: 0, lb: 0, gx: 0, gy: 0, cv: 0, shk: 0, fe: 0, ap: 0, es: 1, b0: 0, b1: 0, a0: 0, a1: 0, bc: 0, mw: 0.55, mo: 0, mc: 0, ms: 0, mr: 0, mx: 0, my: 0,
  te: 0, li: 0.6, mv: 0, fg: 0, blush: 0, gloom: 0, bags: 0, tears: 0, vein: 0, fire: 0, sweat: 0, puff: 0, line: 0, me: 0, ct: "", cf: 0 };

/** desenho do rosto de cada pessoa */
export type FaceDef = { rx: number; ry: number; th: number; ey: number; my: number; bw: number; bl: number; ink: string; mouth: string;
  /** onde pula a veia da raiva [ângulo, altura]; use quando franja ou aba tapa o lugar de sempre */ veia?: [number, number]; lashes?: boolean; bags?: number; gap?: boolean; freckles?: boolean; plaster?: boolean; wr?: boolean; nose?: number; stache?: string; brow?: string; iris?: string; blush?: number; /** olho em amêndoa: íris de cor, pálpebra pesada, um cílio só no canto */ amendoa?: boolean; /** pálpebra que nunca abre toda, salvo no susto (0,85) */ pesada?: number; /** falha na sobrancelha (lado −1 esquerda da tela, 1 direita) */ falha?: number; /** pinta: [ângulo, altura] */ pinta?: [number, number]; /** a boca mora fora do centro */ bx?: number; covinha?: boolean; /** o rosto só dela (`elenco/rosto/`): sem este campo, tudo continua o desenho de sempre */ /** o que era diferente antes do rosto próprio: vale quando a arte nova está desligada */ antes?: Partial<FaceDef>; proprio?: Proprio };
/** altura e ângulo do rosto → lugar na tela da textura */
export type NaEsfera = (th: number, y: number) => { x: number; c: number };
/** rosto próprio: `jeito` traduz a cara pedida (`F.sorriso`, `F.susto`…) para o jeito da pessoa; `olhos` e `boca` desenham no lugar do desenho comum. As marcas (rubor, lágrima, veia, curativo) seguem as de todos */
export type Proprio = { /** a ficha: as caretas desenham com ela (`rosto/caretas/dele.ts`) */ rosto?: Rosto; /** o que fica na pele durante a careta: bochecha, sardas, linhas da idade */ marcas?: (g: G, d: FaceDef, f: Face, t: number, S: NaEsfera) => void; /** cor da íris e da sobrancelha, para as caretas */ cores?: [string, string | undefined]; /** `false` = usa o desenho comum (o herói e a sua chave) */ vale?: () => boolean; jeito: (f: Face) => Face; olhos: (g: G, d: FaceDef, f: Face, t: number, S: NaEsfera) => void; boca: (g: G, d: FaceDef, f: Face, t: number, S: NaEsfera) => void };

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerpC = (a: number, b: number, u: number) => a + (b - a) * u;

export function drawFace(g: G, d: FaceDef, f: Face, t: number) {
  if (d.antes && !arte2()) d = { ...d, ...d.antes }; const CT = careta(f); if (CT?.limpa) { CT.pele(g, d, f.cf, t, f); return; } const ink = d.ink, R = d.proprio?.vale?.() === false ? undefined : d.proprio; if (R) f = R.jeito(f); g.lineCap = "round"; g.lineJoin = "round";
  // onde um traço no ângulo th (rad) e altura y cai na esfera vista de frente
  const S = (th: number, y: number) => ({ x: Math.sqrt(Math.max(0.01, 0.25 - y * y)) * 0.98 * Math.sin(th), c: Math.max(0.2, Math.cos(th)) });
  const eyeY = d.ey - f.gy * 0.03, ox = f.gx * 0.05;
  // desânimo: riscos no alto da testa e sombra lilás
  if (f.gloom > 0.03) { const gr = g.createLinearGradient(0, -0.5, 0, 0.02); gr.addColorStop(0, `rgba(72,44,150,${0.62 * f.gloom})`); gr.addColorStop(1, "rgba(72,44,150,0)");
    g.save(); g.beginPath(); ell(g, 0, 0, 0.5, 0.5); g.clip(); g.fillStyle = gr; g.fillRect(-0.65, -0.65, 1.3, 0.7); g.strokeStyle = `rgba(40,22,110,${0.8 * f.gloom})`; g.lineWidth = 0.011;
    for (const [x, l] of [[0.1, 0.22], [0.17, 0.3], [0.24, 0.24], [0.31, 0.33], [0.38, 0.22]]) { g.beginPath(); g.moveTo(x, -0.48); g.lineTo(x, -0.48 + l * f.gloom); g.stroke(); } g.restore(); }
  // rubor
  const bl = Math.max(f.blush, (d.blush ?? 0) * (1 - f.gloom));
  if (bl > 0.03) { for (const s of [-1, 1]) { const b = S(s * (d.th + 0.22), eyeY + 0.15); g.save(); g.translate(b.x + ox * 0.5, eyeY + 0.15); g.scale(b.c, 1); g.fillStyle = `rgba(255,120,150,${0.55 * bl})`; g.beginPath(); ell(g, 0, 0, 0.1, 0.055); g.fill();
      if (f.blush > 0.4) { g.strokeStyle = `rgba(224,69,110,${0.9 * f.blush})`; g.lineWidth = 0.011; for (const k of [-0.05, 0, 0.05]) { g.beginPath(); g.moveTo(k + 0.018, -0.03); g.lineTo(k - 0.014, 0.034); g.stroke(); } } g.restore(); } }
  if (d.freckles) { g.fillStyle = "rgba(196,110,70,0.75)"; for (const s of [-1, 1]) for (const [a, b] of [[0.2, 0.13], [0.34, 0.16], [0.27, 0.19]]) { const p = S(s * a * 1.5, eyeY + b); g.beginPath(); ell(g, p.x, eyeY + b, 0.012, 0.01); g.fill(); } }
  // curativo do herói (bochecha, esquerda da tela)
  if (d.plaster) { /* boca grande demais: o curativo sobe para a maçã do rosto; saindo de baixo da boca ele lia como cigarro */ const lg = f.ct && ["feliz", "babando", "nojo", "bocejo", "zoeira", "lia-mentira"].includes(f.ct) ? 1 : /* a gargalhada da Lia tem a boca mais larga que a do herói (só ele tem `vale`) */ d.proprio && !d.proprio.vale && !f.ct ? cl01((f.mw - 0.75) / 0.2) * cl01((f.mo - 0.35) / 0.3) : 0, by = d.ey + 0.17 - 0.07 * lg, b = S(-0.66 - 0.3 * lg, by); g.save(); g.translate(b.x, by); g.scale(b.c, 1); g.rotate(-0.55); const band = () => { g.beginPath(); rrect(g, -0.078, -0.027, 0.156, 0.054, 0.025); };
    band(); g.fillStyle = "#f4cf9a"; g.fill(); g.lineWidth = 0.013; g.strokeStyle = ink; g.stroke(); g.fillStyle = "#fbe5c2"; g.beginPath(); rrect(g, -0.027, -0.022, 0.054, 0.044, 0.008); g.fill(); g.lineWidth = 0.008; g.stroke();
    g.fillStyle = ink; for (const xx of [-0.055, 0.055]) { g.beginPath(); ell(g, xx, 0, 0.006, 0.006); g.fill(); } g.restore(); }
  if (d.pinta) { const q = S(d.pinta[0], d.pinta[1]); g.fillStyle = "#5a3018"; g.beginPath(); ell(g, q.x + ox * 0.4, d.pinta[1], 0.0105 * q.c + 0.002, 0.0115); g.fill(); }
  if (CT) { R?.marcas?.(g, d, f, t, S); CT.pele(g, d, f.cf, t, f); return; }
  // ---------------- olhos ----------------
  if (R) R.olhos(g, d, f, t, S); else for (const s of [-1, 1]) {
    const op0 = s < 0 ? f.o0 : f.o1, op = d.pesada && op0 > 0.1 ? op0 * lerpC(d.pesada, 1, cl01((op0 - 1.0) / 0.15)) : op0, E = S(s * d.th, eyeY), x = E.x + ox - s * f.cv * 0.052, c = Math.max(0.25, E.c * (1 - 0.14 * f.gx * s)), big = f.es * (op > 1 ? 1 + (op - 1) * 0.55 : 1);
    const rx = d.rx * big * lerpC(1, 1.32, f.shk), ry = d.ry * big * lerpC(1, 1.2, f.shk);
    g.save(); g.translate(x, eyeY); g.scale(c, 1); // +x = direita da tela; o canto de FORA é s*x > 0
    const bag = Math.max(f.bags, d.bags ?? 0);
    if (bag > 0.03) { g.strokeStyle = `rgba(106,82,196,${0.85 * bag})`; g.lineWidth = 0.012; for (const k of [1.08, 1.34]) { g.beginPath(); g.ellipse(0, ry * 0.28, rx * k, ry * 0.95 * k, 0, 0.24 * Math.PI, 0.76 * Math.PI); g.stroke(); }
      g.fillStyle = `rgba(150,120,220,${0.3 * bag})`; g.beginPath(); g.ellipse(0, ry * 0.32, rx * 1.16, ry * 1.08, 0, 0.1 * Math.PI, 0.9 * Math.PI); g.fill(); }
    if (op < 0.1) { // fechado: arco feliz, arco de sono ou linha
      const k = f.fe, w = rx * 1.18; g.strokeStyle = ink; g.lineWidth = 0.036; g.beginPath();
      if (f.ap > 0.05) { const a = f.ap, yf = 0.012 + 0.03 * a, yd = 0.012 - 0.02 * a; g.lineWidth = 0.036 + 0.006 * a; g.moveTo(-s * w, yd); g.quadraticCurveTo(0, 0.002 - 0.012 * a, s * w, yf); g.stroke();
        g.lineWidth = 0.014; g.beginPath(); for (const [dx, dy] of [[0.05, -0.034], [0.06, 0.004], [0.046, 0.04]]) { g.moveTo(s * (w + 0.026), yf + dy * 0.35); g.lineTo(s * (w + 0.026 + dx * a), yf + dy * a); } g.stroke(); g.globalAlpha = 0.65 * a; g.beginPath(); g.moveTo(-w * 0.55, 0.056); g.quadraticCurveTo(0, 0.074, w * 0.55, 0.06); g.stroke(); g.globalAlpha = 1; g.beginPath(); }
      else if (Math.abs(k) < 0.15) { g.moveTo(-w, 0.01 + s * f.la * 0.03); g.lineTo(w, 0.01 - s * f.la * 0.03); }
      else { g.moveTo(-w, k * ry * 0.34); g.quadraticCurveTo(0, -k * ry * 1.05, w, k * ry * 0.34); }
      g.stroke(); if (d.lashes && f.ap < 0.4) { g.lineWidth = 0.018; g.beginPath(); g.moveTo(s * w * 0.95, k * ry * 0.25); g.lineTo(s * (w + 0.045), k * ry * 0.25 - 0.03); g.stroke(); }
    } else if (d.amendoa && f.shk <= 0.5) {
      const W = rx * 1.08, ab = Math.min(1.2, op), dn = ry * (0.98 - 1.05 * f.lb), xi = -s * W, xo = s * W, yi = ry * (0.16 + 0.12 * Math.max(0, f.la)), yo = -ry * (0.2 + 0.3 * f.la), hi = -ry * (1.62 * ab - 0.2) * (1 - 1.15 * f.la), ho = -ry * (1.6 * ab - 0.14) * (1 + 0.05 * Math.max(0, f.la) + 0.75 * Math.min(0, f.la));
      const cima = () => { g.moveTo(xi, yi); g.bezierCurveTo(xi * 0.86, hi, xo * 0.5, ho * 1.04, xo, yo); }, olho = () => { g.beginPath(); cima(); g.bezierCurveTo(xo * 0.92, dn * 1.2, xi * 0.62, dn * 1.42, xi, yi); g.closePath(); };
      g.save(); olho(); g.clip(); const gr = g.createLinearGradient(0, -ry * 0.9, 0, ry * 0.98); gr.addColorStop(0, "#0d0710"); gr.addColorStop(0.46, "#2a1210"); gr.addColorStop(0.72, d.iris ?? "#a85a14"); gr.addColorStop(1, "#ffc04a"); g.fillStyle = gr; g.fillRect(-W * 2, -ry * 2, W * 4, ry * 4);
      const hx = f.gx * rx * 0.36, hy = -f.gy * ry * 0.24; g.fillStyle = "#120a16"; g.beginPath(); ell(g, hx, hy + ry * 0.04, rx * 0.5, ry * 0.56); g.fill(); if (f.fire > 0.05) { g.globalAlpha = f.fire; g.fillStyle = "#ff6a1a"; g.beginPath(); ell(g, hx, hy + ry * 0.3, rx * 0.4, ry * 0.5); g.fill(); g.globalAlpha = 1; }
      g.fillStyle = "#ffffff"; g.beginPath(); ell(g, hx - rx * 0.26, hy - ry * 0.3, rx * 0.36, ry * 0.25, -0.35); g.fill(); g.beginPath(); ell(g, hx + rx * 0.36, hy + ry * 0.24, rx * 0.15, rx * 0.15); g.fill();
      if (f.tears > 0.05) { g.fillStyle = `rgba(150,215,255,${0.75 * f.tears})`; g.beginPath(); ell(g, 0, ry * 0.8, W * 1.1, ry * 0.5); g.fill(); } g.restore();
      // a pálpebra pesa: o traço de cima engrossa para fora e acaba num cílio curto; o vinco só aparece quando ela desce
      g.strokeStyle = ink; g.lineWidth = 0.022 + 0.008 * Math.max(0, 1 - op); g.beginPath(); cima(); g.stroke(); g.lineWidth = 0.018; g.beginPath(); g.moveTo(xo * 0.96, yo - 0.002); g.quadraticCurveTo(xo + s * 0.018, yo - 0.012, xo + s * 0.034, yo - 0.034); g.stroke();
      const v = Math.min(1, Math.max(0, (1.02 - op) * 3.2)); if (v > 0.03) { g.lineWidth = 0.01; g.globalAlpha = 0.6 * v; g.beginPath(); g.moveTo(xi * 0.6, yi + (hi - yi) * 0.6 - 0.03); g.quadraticCurveTo(0, (hi + ho) * 0.4 - 0.05, xo * 0.8, yo + ho * 0.24 - 0.026); g.stroke(); g.globalAlpha = 1; }
      if (f.lb > 0.1) { g.lineWidth = 0.016; g.beginPath(); g.moveTo(xo, yo); g.bezierCurveTo(xo * 0.92, dn * 1.2, xi * 0.62, dn * 1.42, xi, yi); g.stroke(); }
    } else {
      const lt = (xx: number) => -ry * 1.04 + 2.08 * ry * (1 - Math.min(1, op)) + f.la * (-s * xx / rx) * ry * 0.55; // linha da pálpebra de cima
      const lbt = (xx: number) => ry * 1.04 - 1.1 * ry * f.lb + (f.lb > 0 ? -f.lb * 0.35 * ry * (1 - (xx / rx) ** 2) : 0);
      g.save(); // recorte entre as pálpebras
      g.beginPath(); for (let i = 0; i <= 12; i++) { const xx = -rx * 1.3 + (i / 12) * 2.6 * rx, yy = lt(xx) - (op >= 1 && f.la === 0 ? 0.05 : 0); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
      for (let i = 12; i >= 0; i--) { const xx = -rx * 1.3 + (i / 12) * 2.6 * rx; g.lineTo(xx, lbt(xx) + (f.lb > 0.01 ? 0 : 0.05)); } g.closePath(); g.clip();
      g.beginPath(); ell(g, 0, 0, rx, ry); g.save(); g.clip();
      if (f.shk > 0.5) { g.fillStyle = "#ffffff"; g.fillRect(-rx * 2, -ry * 2, rx * 4, ry * 4); g.fillStyle = ink; g.beginPath(); const pr = lerpC(0.045, 0.019, (f.shk - 0.5) * 2); ell(g, f.gx * rx * 0.4, -f.gy * ry * 0.3 + 0.006, pr, pr * 1.1); g.fill(); }
      else {
        const gr = g.createLinearGradient(0, -ry, 0, ry); gr.addColorStop(0, "#07060c"); gr.addColorStop(0.62, "#14101f"); gr.addColorStop(1, d.iris ?? "#2e2747");
        g.fillStyle = gr; g.fillRect(-rx * 2, -ry * 2, rx * 4, ry * 4);
        if (f.fire > 0.05) { const fl = (k: number, c1: string) => { g.fillStyle = c1; const hh = ry * 1.7 * k * (0.92 + 0.08 * Math.sin(t * 23 + s)), ww = rx * 0.85 * k, by = ry * 0.86; g.beginPath(); g.moveTo(0, by - hh); g.bezierCurveTo(ww * 0.3, by - hh * 0.55, ww, by - hh * 0.4, ww * 0.6, by); g.bezierCurveTo(ww * 0.4, by + 0.02, -ww * 0.4, by + 0.02, -ww * 0.6, by); g.bezierCurveTo(-ww, by - hh * 0.35, -ww * 0.35, by - hh * 0.6, 0, by - hh); g.fill(); };
          g.globalAlpha = f.fire; fl(1, "#ff5a14"); fl(0.55, "#ffd83a"); g.globalAlpha = 1; }
        const hx = f.gx * rx * 0.34, hy = -f.gy * ry * 0.22; if (arte2() && f.fire < 0.05) iris2(g, 0, 0, rx, ry, d.iris ?? "#41389a", 1, f.gx * 0.34, -f.gy * 0.22); else { g.fillStyle = "#ffffff"; // brilhos: luz sempre de cima-esquerda, andando com o olhar
        g.beginPath(); ell(g, -rx * 0.26 + hx, -ry * 0.38 + hy, rx * 0.46, ry * 0.3, -0.35); g.fill();
        g.beginPath(); ell(g, rx * 0.36 + hx, ry * 0.2 + hy, rx * 0.17, rx * 0.17); g.fill();
        g.fillStyle = `rgba(255,255,255,${0.34 * cl01((op - 0.55) / 0.4)})`; g.beginPath(); ell(g, hx * 0.6, ry * 0.66, rx * 0.56, ry * 0.15); g.fill(); }
        if (f.tears > 0.05) { g.fillStyle = `rgba(150,215,255,${0.75 * f.tears})`; g.beginPath(); ell(g, 0, ry * 0.95, rx * 1.1, ry * 0.5); g.fill(); g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); ell(g, rx * 0.2, ry * 0.62, rx * 0.2, rx * 0.12); g.fill(); }
      }
      g.restore();
      if (f.shk > 0.5) { g.beginPath(); ell(g, 0, 0, rx, ry); g.lineWidth = 0.026; g.strokeStyle = ink; g.stroke(); }
      g.restore();
      // linha da pálpebra (grossa, passa um pouco do olho) e vinco quando pesa
      if (op < 0.97 || Math.abs(f.la) > 0.05) { g.strokeStyle = ink; const w = Math.min(rx * 1.16, rx * (0.55 + Math.sqrt(Math.max(0, 1 - ((lt(0)) / ry) ** 2)) * 0.62));
        g.lineWidth = 0.031; g.beginPath(); g.moveTo(-w, lt(-w)); g.quadraticCurveTo(0, lt(0) - 0.012, w, lt(w)); g.stroke();
        if (op < 0.7) { g.lineWidth = 0.011; g.globalAlpha = 0.75; g.beginPath(); g.moveTo(-w * 0.72, lt(-w * 0.72) - 0.034); g.quadraticCurveTo(0, lt(0) - 0.05, w * 0.72, lt(w * 0.72) - 0.034); g.stroke(); g.globalAlpha = 1; } }
      if (f.lb > 0.12) { g.strokeStyle = ink; g.lineWidth = 0.017; g.beginPath(); g.moveTo(-rx * 0.9, lbt(-rx * 0.9)); g.quadraticCurveTo(0, lbt(0) - 0.004, rx * 0.9, lbt(rx * 0.9)); g.stroke(); }
      if (d.lashes) { g.strokeStyle = ink; g.lineWidth = 0.017; for (const [k, l] of [[0.55, 0.05], [0.86, 0.055]]) { const xx = s * rx * k, yy = Math.max(-Math.sqrt(1 - k * k) * ry, lt(xx)); g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + s * l * 0.8, yy - l * 0.75); g.stroke(); } }
    }
    // lágrima escorrendo
    if (f.tears > 0.55) { const u = (f.tears - 0.55) / 0.45, y0 = ry * 0.7, L = 0.34 * u; g.fillStyle = "#8fd0ff"; g.strokeStyle = ink; g.lineWidth = 0.011; g.beginPath(); g.moveTo(s * rx * 0.35 - 0.022, y0); g.lineTo(s * rx * 0.5 - 0.026, y0 + L); g.arc(s * rx * 0.5 + 0.002, y0 + L, 0.028, Math.PI, 0, true); g.lineTo(s * rx * 0.35 + 0.022, y0); g.closePath(); g.fill(); g.stroke(); }
    g.restore();
    // sobrancelha: grossa por dentro, afinando para fora
    const bh = s < 0 ? f.b0 : f.b1, ba = s < 0 ? f.a0 : f.a1, by = eyeY - d.ry * lerpC(1, 1.18, f.shk) * f.es - 0.072 - bh * 0.13, B = S(s * (d.th + 0.02), by);
    g.save(); g.translate(B.x + ox * 0.9, by); g.scale(s * B.c, 1); g.rotate(ba * 0.55); // local: +x = fora
    const L = d.bl, W = d.bw, arch = 0.03 + f.bc * 0.03; g.fillStyle = d.brow ?? ink; g.beginPath(); const n = 14, up: [number, number][] = [], dn: [number, number][] = [];
    for (let i = 0; i <= n; i++) { const u = i / n, xx = -L * 0.5 + L * u, yy = -arch * 4 * u * (1 - u), w = W * (1 - 0.55 * u) * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, u * 5 + 0.2) * 0.5)); up.push([xx, yy - w / 2]); dn.push([xx, yy + w / 2]); }
    const peda = (a: number, b: number) => { g.beginPath(); up.slice(a, b + 1).forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); dn.slice(a, b + 1).reverse().forEach((p) => g.lineTo(...p)); g.closePath(); g.fill(); g.lineWidth = 0.012; g.strokeStyle = d.brow ?? ink; g.stroke(); }; if (d.falha === s) { peda(0, 9); peda(11, n); } else peda(0, n); if (arte2()) fios2(g, up, dn, d.brow ?? ink, s > 0 ? 9 : 0); g.restore();
  }
  if (f.line > 0.05 && !R) { g.strokeStyle = ink; g.globalAlpha = f.line; g.lineWidth = 0.012; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.028 + ox, eyeY - 0.17); g.lineTo(s * 0.016 + ox, eyeY - 0.11); g.stroke(); } g.globalAlpha = 1; } // ruga entre as sobrancelhas
  if (d.wr) { g.strokeStyle = "rgba(70,50,130,0.55)"; g.lineWidth = 0.01; for (const s of [-1, 1]) { const p = S(s * 0.72, eyeY + 0.05); for (const k of [-0.03, 0.01, 0.05]) { g.beginPath(); g.moveTo(p.x, eyeY + 0.03 + k); g.lineTo(p.x + s * 0.045, eyeY + 0.02 + k * 1.6); g.stroke(); } const q = S(s * 0.36, eyeY + 0.2); g.beginPath(); g.moveTo(q.x, eyeY + 0.14); g.quadraticCurveTo(q.x + s * 0.03, eyeY + 0.22, q.x + s * 0.01, eyeY + 0.29); g.stroke(); } }
  if (d.nose) { g.strokeStyle = ink; g.lineWidth = 0.018; g.beginPath(); const nx = ox * 1.3; g.moveTo(nx - 0.012 * d.nose, eyeY + 0.05); g.quadraticCurveTo(nx + 0.06 * d.nose, eyeY + 0.13, nx - 0.018 * d.nose, eyeY + 0.13); g.stroke(); }
  // ---------------- boca ----------------
  if (d.amendoa) { g.strokeStyle = "rgba(96,64,150,0.75)"; g.lineWidth = 0.013; g.beginPath(); g.moveTo(ox * 1.2 - 0.024, eyeY + 0.098); g.quadraticCurveTo(ox * 1.2 + 0.002, eyeY + 0.118, ox * 1.2 + 0.03, eyeY + 0.094); g.stroke(); } // sombra embaixo do nariz
  const M = S(f.mx * 0.5 + (d.bx ?? 0), d.my), mx = M.x + ox * 0.85, my = d.my + f.my * 0.08 - f.gy * 0.012, w = 0.2 * f.mw * lerpC(1, 0.55, f.mr), h = 0.31 * f.mo * lerpC(1, 1.12, f.mr);
  if (R) R.boca(g, d, f, t, S); else {
  g.save(); g.translate(mx, my + h * (0.3 * Math.max(0, -f.mc) + 0.16 * f.mr * f.mo)); g.scale(M.c, 1);
  const yl = -f.mc * 0.055 - f.ms * -0.045 * 1 - h * 0.12 * f.mc, yr = -f.mc * 0.055 - f.ms * 0.06 - h * 0.12 * f.mc; // cantos
  if (f.mo < 0.07) {
    g.strokeStyle = ink; g.lineWidth = 0.031; g.beginPath(); g.moveTo(-w, yl);
    if (f.mv > 0.1) { const n = 5; for (let i = 0; i < n; i++) { const x0 = -w + (2 * w * i) / n, x1 = -w + (2 * w * (i + 1)) / n; g.quadraticCurveTo((x0 + x1) / 2, lerpC(yl, yr, (i + 0.5) / n) + (i % 2 ? 1 : -1) * 0.045 * f.mv + Math.sin(t * 38 + i) * 0.006 * f.mv, x1, lerpC(yl, yr, (i + 1) / n)); } }
    else g.quadraticCurveTo(0, f.mc * 0.075 + (yl + yr) * 0.2, w, yr);
    g.stroke();
    if (d.covinha && f.mc > 0.55 && f.mv < 0.1) { g.lineWidth = 0.014; g.beginPath(); g.arc(-w - 0.03, yl - 0.004, 0.026, Math.PI * 0.55, Math.PI * 1.4); g.stroke(); }
    if (Math.abs(f.ms) > 0.35) { g.lineWidth = 0.017; const s = Math.sign(f.ms), ye = s > 0 ? yr : yl; g.beginPath(); g.moveTo(s * (w - 0.012), ye - 0.026); g.quadraticCurveTo(s * (w + 0.022), ye - 0.004, s * (w + 0.006), ye + 0.026); g.stroke(); }
    if (f.fg > 0.3) { g.fillStyle = "#fff"; g.strokeStyle = ink; g.lineWidth = 0.013; const fx = w * 0.45, fy = lerpC(yl, yr, 0.72) + f.mc * 0.03; g.beginPath(); g.moveTo(fx - 0.022, fy - 0.004); g.lineTo(fx + 0.004, fy + 0.05); g.lineTo(fx + 0.026, fy - 0.012); g.closePath(); g.fill(); g.stroke(); }
  } else {
    const yu = -h * (0.5 - 0.42 * f.mc), yd = h * (0.56 + 0.42 * f.mc), k = lerpC(0.55, 0.95, f.mr);
    const path = () => { g.beginPath(); g.moveTo(-w, yl); g.bezierCurveTo(-w * k, yu * 1.32, w * k, yu * 1.32, w, yr); g.bezierCurveTo(w * (0.96 + 0.2 * f.mr), yd * 1.3, -w * (0.96 + 0.2 * f.mr), yd * 1.3, -w, yl); g.closePath(); };
    path(); g.fillStyle = d.mouth; g.fill(); g.save(); path(); g.clip(); const n2 = arte2(); if (n2) garganta2(g, w, yu, yd, d.mouth);
    if (f.te >= 0.75) { g.fillStyle = "#fff"; g.fillRect(-w * 1.2, -h * 1.6, w * 2.4, h * 3.4); g.strokeStyle = ink; g.lineWidth = 0.013; const ym = (yu + yd) * 0.5; g.beginPath(); g.moveTo(-w, (yl + ym) * 0.5); g.quadraticCurveTo(0, ym + f.mc * 0.03, w, (yr + ym) * 0.5); for (let i = -3; i <= 3; i++) { g.moveTo(i * w * 0.29, -h * 1.6); g.lineTo(i * w * 0.27, h * 1.8); } g.stroke(); }
    else {
      if (n2) lingua2(g, 0, yd * 1.0 + 0.004, w * 0.66, h * 0.3 * f.li + 0.004); else { g.fillStyle = "#ef7f98"; g.beginPath(); ell(g, 0, yd * 1.0 + 0.004, w * 0.66, h * 0.3 * f.li + 0.004); g.fill(); }
      if (f.te > 0.05) { const b = h * (0.12 + 0.24 * f.te); g.fillStyle = n2 ? dente2(g, yu, yu + b * 1.4) : "#fff"; g.beginPath(); g.moveTo(-w * 1.1, yl - h * 2); g.lineTo(-w * 1.1, yl + b * 0.3); g.lineTo(-w, yl + b * 0.4); g.bezierCurveTo(-w * k, yu * 1.32 + b, w * k, yu * 1.32 + b, w, yr + b * 0.4); g.lineTo(w * 1.1, yr + b * 0.3); g.lineTo(w * 1.1, yr - h * 2); g.closePath(); g.fill(); // faixa de dentes acompanha o lábio de cima (antes virava bico na boca triste)
        if (d.gap) { g.fillStyle = d.mouth; g.fillRect(-0.004, yu * 1.4, 0.034, h * 0.2 + b * 1.1); } }
    }
    g.restore(); path(); g.lineWidth = 0.028; g.strokeStyle = ink; g.stroke();
  }
  g.restore(); }
  if (d.stache) { g.fillStyle = d.stache; g.strokeStyle = ink; g.lineWidth = 0.016; const y0 = d.my - 0.055; g.beginPath(); g.moveTo(mx, y0 - 0.035); g.bezierCurveTo(mx + 0.09, y0 - 0.075, mx + 0.19, y0 - 0.02, mx + 0.2, y0 + 0.05); g.bezierCurveTo(mx + 0.12, y0 + 0.028, mx + 0.06, y0 + 0.05, mx, y0 + 0.018); g.bezierCurveTo(mx - 0.06, y0 + 0.05, mx - 0.12, y0 + 0.028, mx - 0.2, y0 + 0.05); g.bezierCurveTo(mx - 0.19, y0 - 0.02, mx - 0.09, y0 - 0.075, mx, y0 - 0.035); g.closePath(); g.fill(); g.stroke(); }
  if (f.puff > 0.05) { g.strokeStyle = ink; g.lineWidth = 0.014; g.globalAlpha = f.puff; for (const s of [-1, 1]) { const p = S(s * 0.62, d.my - 0.03); g.beginPath(); g.arc(p.x + ox, d.my - 0.02, 0.07, s > 0 ? -1.1 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 1.1); g.stroke(); } g.globalAlpha = 1; }
  if (f.vein > 0.05) { const [va, vy] = d.veia ?? [0.66, -0.25], v = S(va, vy); g.save(); g.translate(v.x, vy); g.scale(f.vein, f.vein); const dr = () => { for (let i = 0; i < 4; i++) { g.save(); g.rotate((i * Math.PI) / 2); g.beginPath(); g.moveTo(0.024, -0.082); g.quadraticCurveTo(0.026, -0.026, 0.082, -0.024); g.stroke(); g.restore(); } }; g.strokeStyle = "#7a1426"; g.lineWidth = 0.04; dr(); g.strokeStyle = "#f0384c"; g.lineWidth = 0.022; dr(); g.restore(); }
}

/** textura viva de um rosto: um canvas por boneco, redesenhado a cada quadro */
export class FaceTex {
  c: HTMLCanvasElement; g: G; tex: THREE.CanvasTexture; mat: THREE.MeshBasicMaterial; last = "";
  constructor(public q: number) {
    this.c = document.createElement("canvas"); this.c.width = this.c.height = q; this.g = this.c.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.tex.generateMipmaps = true;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, alphaTest: 0.01 });
  }
  draw(d: FaceDef, f: Face, t: number, tint: string) {
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.q, this.q);
    const s = this.q / 1.3; g.setTransform(s, 0, 0, s, this.q / 2, this.q / 2); drawFace(g, d, f, t); this.tex.needsUpdate = true; this.mat.color.set(tint);
  }
}
