// ECA1 · capítulo D (T_D 207,5 → T_E 357,4) · falas 24–41 do roteiro: «medio cautivo». A guerra contra Huexotzinco, o
// huexotzinca que escorrega, «Era mío», os cinco por cima e Yáotl, «Yo lo agarré primero», o «0» e o «1» que se apaga, o corte
// da nuca e a mecha de lado, «Parecía guajolote», «¡Medio! ¡Medio!», Xóchitl e «Ya te falta menos», o pai, o huexotzinca
// levado olhando para ELE, a noite sem dormir e «¿y si el que espera en los carrizos soy yo?».
// Montador D, 19/12/2026. Pedido: E/MONTADOR-2.md; entrega: E/MONTAGEM-d.md. Nenhuma letra na tela: só os contadores «0»
// (cinza) e «1» (dourado, apagando) em «cero»/«uno». Modelo de código: filme-b.tsx (mesmos ajudantes, copiados).
// Costuras: abre em cen-batalha-lodo (câmera em [0,0,0], ninguém até T_D + 0,3); fecha mergulhando na porta da casa (os
// juncos ao luar) num portal com cen-campo-orilla vazio, que enche o quadro em T_E − U.
// Vida em cena (marca 9): cada pessoa troca de desenho a cada ≤ 4 s em quadro (lista por pessoa em MONTAGEM-d.md); andar,
// correr e puxar em 2 desenhos alternados (`ciclo`/`alterna` + semPop).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BG, BGP, F, clamp, outC } from "../kit";
import { H, Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { CINZA, OURO, T_D, T_E, U } from "./tempos";

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
type Seg = [number, number][];

// ---------- cenários (profundidades das fatias = 4º número de cada faixa em prof/<cen>-prof.json) ----------
const DS: Record<string, number[]> = {
  "batalha-lodo": [40, 37.44, 13.46, 9.05, 6.0], "casa-noite": [40, 32.23, 21.69, 10.78, 6.0],
  "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0], "campo-orilla": [40, 40, 12.45, 9.99, 6.0], "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
};
// bordas das duas fatias novas (fatias.py bordas, 19/12 18h4x), até a sessão regravar o bordas.json comum
const BD: Record<string, number[]> = { "cen-batalha-lodo-p1": [0.0, 0.385, 0.0, 0.316], "cen-batalha-lodo-p2": [0.0, 0.417, 0.0, 0.169], "cen-batalha-lodo-p3": [0.0, 0.244, 0.0, 0.352],
  "cen-batalha-lodo-p4": [0.0, 0.172, 1.0, 0.338], "cen-casa-noite-p1": [0.754, 0.485, 0.0, 0.328], "cen-casa-noite-p2": [1.0, 0.664, 0.0, 0.649],
  "cen-casa-noite-p3": [0.234, 0.852, 0.0, 0.236], "cen-casa-noite-p4": [0.0, 0.176, 1.0, 0.262], ...(BORDAS as Record<string, number[]>) };
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
// câmera dentro do que as fatias cobrem (bordas.json: [cima, direita, baixo, esquerda]); pl = cenário inteiro em d = 10.
// Fatia sem borda medida ainda (cenário recém-fatiado) conta como encostada nos quatro lados (o mais seguro).
const lim = (c: Cena, x: number, y: number, z: number, pl = false): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  (pl ? [10] : DS[c.n]).forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = pl || i === 0 ? [1, 1, 1, 1] : BD[`cen-${c.n}-p${i}`] ?? [1, 1, 1, 1];
    const sx = 0.075 * c.Hs * d, sy = 0.05 * c.Hs * d, mx = 96 * (d - z), my = 54 * (d - z);
    if (b[3] > 0.02) xl = Math.max(xl, mx - sx + 4);
    if (b[1] > 0.02) xh = Math.min(xh, sx - mx - 4);
    if (b[0] > 0.02) yl = Math.max(yl, my - sy + 4);
    if (b[2] > 0.02) yh = Math.min(yh, sy - my - 4);
  });
  return [Math.max(xl, Math.min(xh, x)), Math.max(yl, Math.min(yh, y))];
};
const kc = (c: Cena, t: number, p: V2, z: number, e?: Key[5], pl = false): Key => { const [x, y] = lim(c, p[0], p[1], z, pl); return [t, x, y, z, 0, e]; };
const cam3 = (k: Key): Cam => [k[1], k[2], k[3]];
// mergulho até o portal (altura hp em z = 0, profundidade d) encher o quadro na altura Hs do cenário seguinte
const merg = (t0: number, t1: number, de: Cam, alvo: V2, d: number, hp: number, Hs: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / Hs), d0 = d - de[2], d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};

// ---------- gente ----------
const fig = (c: Cena, f: Fg, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, f.px, f.py, f.d);
  return Pg(f.src, x, y, f.d, (f.hp * kp(c) * f.d) / F, { flip: f.flip, ...extra });
};
// ponto (fx, fy da imagem) de quem está em f, em mundo
const em = (c: Cena, f: Fg, fx: number, fy: number): V2 => {
  const h = f.hp, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number): Fg => ({ ...f, px });
// câmera no ponto (fx, fy) de f, com a caixa da peça medindo `alt` px de altura na tela
const zA = (c: Cena, f: Fg, alt: number) => f.d * (1 - (f.hp * kp(c)) / alt);
const pk = (c: Cena, t: number, f: Fg, fx: number, fy: number, alt: number, e?: Key[5], pl = false): Key => kc(c, t, em(c, f, fx, fy), zA(c, f, alt), e, pl);
const mid = (a: V2, b: V2, k = 0.5): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// caminho em px da pintura por trechos [[t, px], …]: posição, se está andando, o movimento (pulo e balanço só andando)
const pos = (s: Seg, t: number) => {
  if (t <= s[0][0]) return s[0][1];
  for (let i = 1; i < s.length; i++) if (t < s[i][0]) { const [t0, x0] = s[i - 1], [t1, x1] = s[i]; return x0 + ((x1 - x0) * (t - t0)) / (t1 - t0); }
  return s[s.length - 1][1];
};
const andando = (s: Seg, t: number) => s.some((p, i) => i > 0 && t > s[i - 1][0] && t < p[0] && p[1] !== s[i - 1][1]);
const anda = (c: Cena, s: Seg, amp = 7, k = 7.5) => (t: number): Mv => {
  const m = andando(s, t);
  return { dx: pos(s, t) * kp(c), dy: m ? -Math.abs(Math.sin(t * k)) * amp * kp(c) : 0, rot: m ? 1.8 * Math.sin(t * k) : 0 };
};
// os dois desenhos do passo alternados nos trechos em que anda; `parado` nos trechos parados
const ciclo = (s: Seg, per: number | ((v: number) => number), a: string, b: string, parado = b): [number, string][] => {
  const out: [number, string][] = [];
  for (let i = 1; i < s.length; i++) {
    const [t0, x0] = s[i - 1], [t1, x1] = s[i];
    if (x0 === x1) { out.push([t0, parado]); continue; }
    const p = typeof per === "number" ? per : per(Math.abs(x1 - x0) / (t1 - t0));
    for (let t = t0, j = 0; t < t1 - 1e-6; t += p, j++) out.push([+t.toFixed(3), j % 2 ? b : a]);
  }
  out.push([s[s.length - 1][0], parado]);
  return out;
};
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
const junta = (...ls: [number, string][][]) => ls.flat().sort((p, q) => p[0] - q[0]);
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (cut: number, k: number) => (t: number): Mv => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };
const pul = (t: number, a: number, w = 0.09) => Math.exp(-Math.pow((t - a) / w, 2));

// ---------- peças em HTML ----------
const doQuadro = (sx: number, sy: number, d: number, c: Cam): V2 => [c[0] + ((sx - 960) * (d - c[2])) / F, c[1] + ((sy - 540) * (d - c[2])) / F];
const htmlS = (r: (w: number, h: number) => React.ReactNode, sx: number, sy: number, d: number, Ws: number, Hs: number, c: Cam, extra: Partial<Layer> = {}) => {
  const [x, y] = doQuadro(sx, sy, d, c);
  return H(r, x, y, d, (Ws * (d - c[2])) / F, (Hs * (d - c[2])) / F, extra);
};
// número em código (cor é texto): disco escuro com aro e algarismo na mesma cor; entra com soco
const Num: React.FC<{ w: number; h: number; a: number; txt: string; cor: string }> = ({ w, h, a, txt, cor }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - a) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px ${cor === OURO ? "rgba(255,190,60,.85)" : "rgba(0,0,0,.6)"}`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
const FONTE: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const num = (txt: string, cor: string, a: number, sx: number, sy: number, S: number, c: Cam, d: number, extra: Partial<Layer> = {}) =>
  htmlS((w, h) => <Num w={w} h={h} a={a} txt={txt} cor={cor} />, sx, sy, d, S, S, c, { from: a, ...extra });
// portal: a pintura do cenário seguinte (com quem já estará nele) numa poça/no fogo/na porta; a borda abre até cobrir tudo em t1
const Portal: React.FC<{ w: number; h: number; c: Cena; figs: Fg[]; t0: number; t1: number; rx: number; ry: number; borda: string; tom?: boolean }> =
  ({ w, h, c, figs, t0, t1, rx, ry, borda, tom }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`${FRAME.dir}cen-${c.n}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
            {figs.map((f, i) => {
              const ph = f.hp, pw = ph * asp(f.src), X = f.px, Y = f.py;
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: X - ph * 0.21, top: Y - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                    background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                  <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: X - pw / 2, top: Y - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
          </div>
          {tom ? <div style={{ position: "absolute", inset: 0, background: "rgba(150,105,55,.42)", mixBlendMode: "color" }} /> : null}
          {tom ? <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(40,22,8,.6) 100%)", opacity: g }} /> : null}
          <div style={{ position: "absolute", inset: 0, opacity: 0.55 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.45), rgba(255,255,255,0) 45%, rgba(120,90,60,.35))" }} />
        </div>
      </div>
    );
  };
const portalP = (c: Cena, px: number, py: number, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, px, py, d);
  return { html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};
// camada presa à tela (segue a câmera): o tom de lembrança
const tela = (cam: Key[], d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: render(2400, 1350), w: 2400, h: 1350, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// lembrança: sépia quente e vinheta por cima do cenário e da gente; entra depois do corte e sai antes do mergulho de volta
const Lembranca: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), o = (NOW < a ? 0 : 1) * (1 - lin(NOW, b - 0.9, b - 0.2));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(150,105,55,.42)", mixBlendMode: "color" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(40,22,8,.6) 100%)" }} />
    </div>
  );
};
// pedra de funda passando zumbindo: risco escuro com rastro, atravessa a tela em ≈ 0,2 s
const Pedra: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.3, width: w * 0.82, height: h * 0.4, borderRadius: h, background: "linear-gradient(90deg, rgba(70,60,50,.0), rgba(70,60,50,.55))", filter: "blur(2px)" }} />
    <div style={{ position: "absolute", right: 0, top: 0, width: h, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #6d6258, #2a241f)" }} />
  </div>
);
// brasa: a luz do fogo da casa respirando (luz, não objeto)
const Brasa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), f = 0.75 + 0.15 * Math.sin(NOW * 7.3) + 0.1 * Math.sin(NOW * 13.1 + 1);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: f, mixBlendMode: "screen",
    background: "radial-gradient(ellipse at 50% 60%, rgba(255,170,70,.55), rgba(255,120,40,.18) 45%, rgba(255,120,40,0) 70%)" }} />;
};
const S: Shot[] = [];

// =====================================================================================================================
// CENAS E ELENCO
// =====================================================================================================================
const BL: Cena = { n: "batalha-lodo", Hs: 1400 };      // abre o capítulo (o portal do C enche em 1400)
const BL6: Cena = { n: "batalha-lodo", Hs: 1600 };     // depois dos cortes secos a 1561: mais folga de câmera
const MER: Cena = { n: "mercado-tlatelolco", Hs: 1400 };
const CN: Cena = { n: "casa-noite", Hs: 1400 };
const CO: Cena = { n: "campo-orilla", Hs: 1400 };
const COL: Cena = { n: "colegio-1561", Hs: 1400 };
const DF = DS["batalha-lodo"][3] - 0.2;                // gente no lodo, à frente da 3ª fatia
const DN = DS["casa-noite"][3] - 0.2;                  // gente no chão da casa

// 1561 (cortes secos curtos: o velho falando com o frei; cenário inteiro, figuras na frente, como em filme-b B5)
const VIE: Fg = { src: "viejo-habla", px: 560, py: 880, d: 9.8, hp: 370 };
const NUC: Fg = { src: "viejo-nuca", px: 545, py: 880, d: 9.8, hp: 465 };
const SAH: Fg = { src: "sahagun-escribe-2", px: 960, py: 880, d: 9.8, hp: 380 };
const ESC: Fg = { src: "escriba", px: 1250, py: 876, d: 9.85, hp: 360 };
const sala1561 = (a: number, b: number, vie: Layer[], sah: [number, string][], esc: [number, string][], cam: Key[]): Shot => ({
  a, b, fade: 0, focus: 9.8, cam, atmos: { poeira: 8, seed: Math.round(a) },
  layers: [BG("cen-colegio-1561", 10, COL.Hs), fig(COL, ESC, { life: 0, swap: esc, mv: vida(a, 5) }), fig(COL, SAH, { life: 0, swap: sah, mv: vida(a, 2) }), ...vie],
});

// =====================================================================================================================
// D1 · T_D → 241,45 · cen-batalha-lodo. «Fue contra los de Huexotzinco…» Tochtli de colete entra correndo pela esquerda
// (2 desenhos) depois de T_D + 0,3; um guerreiro arrasta um cativo pelo cabelo («traer gente viva»); «macana», «chaleco»,
// «pesa como una piedra» (passos pesados); «Sonaron los caracoles» (os caracóis na pedra); «Gritos» (o capitão grita, dois
// guerreiros correm ao fundo); «piedras… zumbando» (pedras passam rente à cabeça, ele se encolhe); «no soltar la macana»;
// «Vi a uno… resbalar en el lodo» (o huexotzinca escorrega e cai); ele se joga em cima: «lo agarré de los pelos» (impacto,
// puxões em 2 tempos, câmera pousada: plano para a animação pontual).
// =====================================================================================================================
const TOC: Fg = { src: "tochtli-guerra", px: 0, py: 840, d: DF, hp: 440 };
// correr (≈ 0,21 s por desenho), andar com a macana (0,32), passos pesados no «pesa como una piedra» (0,42); parado = macana no peito
const segT: Seg = [[T_D, -130], [207.8, -130], [210.4, 600], [213.6, 600], [218.6, 760], [222.0, 760], [223.2, 800], [226.0, 800], [226.9, 840],
  [230.6, 840], [231.5, 880], [234.2, 880], [234.8, 905], [236.9, 905], [238.4, 1010]];
const TOC_TROCA = ciclo(segT, (v) => (v > 150 ? 0.21 : v > 40 ? 0.32 : 0.42), "tochtli-guerra.png", "tochtli-guerra-2.png");
const LLE: Fg = { src: "guerrero-lleva", px: 0, py: 815, d: DF - 0.1, hp: 390 };
const segL: Seg = [[212.6, 1450], [215.6, 1000]];
const CAPG: Fg = { src: "capitan-guerra", px: 150, py: 838, d: DF, hp: 470 };
const RUN1: Fg = { src: "capitan-1", px: 0, py: 640, d: DS["batalha-lodo"][2] - 0.4, hp: 240 };
const RUN3: Fg = { src: "capitan-3", px: 0, py: 652, d: DS["batalha-lodo"][2] - 0.6, hp: 230 };
const HUE: Fg = { src: "huexo-resbala", px: 1110, py: 838, d: DF, hp: 330 };
const AGA: Fg = { src: "tochtli-agarra", px: 1070, py: 842, d: DF, hp: 300 };
const CONCH = Wp(BL, 184, 379, DS["batalha-lodo"][2]);   // os caracóis na pedra da esquerda (fatia p2)
{
  const T = (t: number) => at(TOC, pos(segT, t));
  const cam: Key[] = [
    kc(BL, T_D - U, [0, 0], 0),
    kc(BL, 208.9, Wp(BL, 560, 660, DF), 0.6, "io"),
    pk(BL, 210.5, T(210.5), 0.5, 0.35, 900, "io"), pk(BL, 211.6, T(211.6), 0.5, 0.36, 930, "l"),
    kc(BL, 212.7, Wp(BL, 1180, 700, DF), 1.3, "io"),
    pk(BL, 213.8, at(LLE, pos(segL, 213.8)), 0.4, 0.42, 950, "io"),
    pk(BL, 214.9, T(214.9), 0.5, 0.4, 1000, "io"),
    pk(BL, 216.1, T(216.1), 0.78, 0.22, 1650, "io"), pk(BL, 217.0, T(217.0), 0.78, 0.24, 1700, "l"),
    pk(BL, 218.0, T(218.0), 0.55, 0.34, 1450, "io"), pk(BL, 219.3, T(219.3), 0.55, 0.34, 1480, "l"),
    pk(BL, 220.4, T(220.4), 0.55, 0.3, 1300, "io"), pk(BL, 221.4, T(221.4), 0.55, 0.3, 1330, "l"),
    pk(BL, 222.4, T(222.4), 0.5, 0.4, 1050, "io"), pk(BL, 223.1, T(223.1), 0.5, 0.4, 1060, "l"),
    kc(BL, 224.2, CONCH, 2.6, "io"), kc(BL, 225.3, [CONCH[0] + 8, CONCH[1]], 2.7, "l"),
    pk(BL, 226.1, CAPG, 0.5, 0.3, 1100, "io"),
    pk(BL, 227.3, T(227.3), 0.55, 0.22, 2100, "io"), pk(BL, 229.7, T(229.7), 0.55, 0.23, 2150, "l"),
    pk(BL, 230.7, T(230.7), 0.5, 0.4, 800, "io"), pk(BL, 231.6, T(231.6), 0.5, 0.4, 850, "l"),
    kc(BL, 233.0, em(BL, T(233.0), 0.95, 0.3), zA(BL, TOC, 1500), "io"), kc(BL, 234.2, em(BL, T(234.2), 0.95, 0.3), zA(BL, TOC, 1530), "l"),
    kc(BL, 235.4, em(BL, HUE, 0.45, 0.45), zA(BL, HUE, 900), "io"), kc(BL, 236.7, em(BL, HUE, 0.45, 0.5), zA(BL, HUE, 940), "l"),
    pk(BL, 237.7, AGA, 0.5, 0.45, 1100, "io"),
    pk(BL, 238.6, AGA, 0.55, 0.45, 1150, "o"), pk(BL, 241.58, AGA, 0.55, 0.45, 1200, "l"),
  ];
  // pedras de funda: atravessam a tela da direita para a esquerda, rente à cabeça (à frente dele)
  const PED = [228.25, 228.85, 229.55];
  const cabeca = em(BL, T(228.5), 0.55, 0.2);
  const pedras = PED.map((a, i) => H((w, h) => <Pedra w={w} h={h} />, cabeca[0] + 40, cabeca[1] - 30 + i * 28, DF - 0.8, 45, 8,
    { from: a - 0.12, to: a + 0.12, mv: (t: number) => ({ dx: (1400 - 2800 * lin(t, a - 0.12, a + 0.12)) * F / (DF - 0.8) / 10 }) }));
  S.push({ a: T_D, b: 241.58, fade: 0, focus: DF, hits: [238.46], atmos: { poeira: 10, seed: 207 },
    cam, layers: [
      ...cen(BL, true),
      // dois guerreiros correm para a frente ao fundo nos gritos (2 desenhos cada)
      fig(BL, RUN1, { life: 0, sharp: true, from: 224.6, to: 229.6, semPop: true, swap: alterna(224.6, 229.6, 0.26, "capitan-1.png", "capitan-1-2.png"), mv: anda(BL, [[224.6, 150], [229.6, 1350]], 6, 11) }),
      fig(BL, RUN3, { life: 0, sharp: true, from: 224.9, to: 229.9, semPop: true, swap: alterna(224.9, 229.9, 0.28, "capitan-3.png", "capitan-3-2.png"), mv: anda(BL, [[224.9, 60], [229.9, 1240]], 6, 10) }),
      // o capitão no canto esquerdo, comandando: entra fora do quadro (222,6) e troca a cada ≈ 3 s
      fig(BL, CAPG, { life: 0, from: 222.6, swap: [[225.6, "capitan-guerra-2.png"], [228.6, "capitan-guerra.png"], [231.6, "capitan-guerra-2.png"], [234.6, "capitan-guerra.png"],
        [237.6, "capitan-guerra-2.png"], [240.6, "capitan-guerra.png"]], mv: soma(vida(222.6, 3), (t) => ({ rot: 4 * pul(t, 225.75, 0.15) })) }),
      fig(BL, at(LLE, 0), { life: 0, from: 212.6, to: 215.7, semPop: true, swap: alterna(212.6, 215.6, 0.3, "guerrero-lleva.png", "guerrero-lleva-2.png"), mv: anda(BL, segL, 7) }),
      fig(BL, HUE, { life: 0, from: 235.3, to: 238.46, swap: [[236.58, "huexo-resbala-2.png"]], mv: (t) => ({ dx: 140 * kp(BL) * (1 - outC(lin(t, 235.3, 236.5))),
        dy: -14 * kp(BL) * Math.sin(Math.PI * lin(t, 236.58, 236.75)), rot: t < 236.58 ? -6 * lin(t, 235.3, 236.5) : 0 }) }),
      fig(BL, TOC, { life: 0, from: 207.8, to: 238.46, semPop: true, swap: TOC_TROCA,
        mv: soma(anda(BL, segT, 8, 9), (t) => ({ dy: (t > 221.2 && t < 222.3 ? 6 * lin(t, 221.2, 221.6) : 0) * kp(BL), rot: -5 * (pul(t, 228.3) + pul(t, 228.9) + pul(t, 229.6)) })) }),
      fig(BL, AGA, { life: 0, from: 238.46, semPop: true, swap: alterna(238.46, 241.58, 0.45, "tochtli-agarra.png", "tochtli-agarra-2.png"),
        mv: (t) => ({ rot: -1.2 * Math.sin((t - 238.46) * 7), dy: 4 * kp(BL) * pul(t, 238.5, 0.12) }) }),
      ...pedras,
    ] });
}

// D2 · 241,45 → 242,95 · corte seco: «Lo tenía, padre,» o velho com as mãos que fecham; o frei olha, o escriba escreve
S.push(sala1561(241.58, 242.84, [fig(COL, { ...VIE, src: "viejo-manos" }, { life: 0, mv: (t) => ({ rot: 1.2 * Math.sin(t * 2.6), s: 1 + 0.02 * pul(t, 242.4, 0.15) }) })],
  [[241.58, "sahagun-escribe-2.png"]], [[241.58, "escriba-2.png"]],
  [pk(COL, 241.58, VIE, 0.5, 0.38, 1250, undefined, true), pk(COL, 242.84, VIE, 0.5, 0.36, 1350, "l", true)]));

// =====================================================================================================================
// D3 · 242,95 → 265,95 · de volta ao lodo (pintura em 1600). «Era mío.» (impacto) · «nos cayeron encima cinco de los nuestros»
// o monte cai em cima · «Uno de ellos era Yáotl» Yáotl de pé no alto · «Cuando nos levantamos…» chicote de câmera para o
// grupo de pé: o huexotzinca amarrado, Tochtli, Yáotl, o capitão · «Yo lo agarré primero» (impacto) · [lembrança cinza:
// «Yo tenía su pelo en la mano»] · «manta de flores» (Yáotl) · «mechón hasta media espalda» (Tochtli).
// =====================================================================================================================
const AGA6: Fg = { ...AGA };
const MON: Fg = { src: "monton", px: 1070, py: 846, d: DF, hp: 330 };
const CAU: Fg = { src: "cautivo-mira", px: 380, py: 842, d: DF, hp: 420 };
const TOG: Fg = { src: "tochtli-guerra-2", px: 0, py: 842, d: DF, hp: 440 };
const YAO: Fg = { src: "yaotl-guerra", px: 800, py: 840, d: DF, hp: 440 };
const CAP: Fg = { src: "capitan-guerra", px: 1020, py: 838, d: DF, hp: 470 };
// o rapaz no grupo: passos curtos e nervosos (2 desenhos) enquanto Yáotl mente; parado nos contadores (marca 3)
const segG: Seg = [[250.45, 530], [253.5, 530], [254.2, 580], [256.9, 580], [257.5, 610], [260.7, 610], [261.4, 660], [263.6, 660], [264.2, 620],
  [268.0, 620], [271.5, 620], [272.1, 590], [276.0, 590]];
const TOG_TROCA = ciclo(segG, 0.2, "tochtli-guerra.png", "tochtli-guerra-2.png");
const grupo = (c: Cena, a: number): Layer[] => [
  fig(c, CAU, { life: 0, from: a, swap: [[253.4, "cautivo-mira-2.png"], [256.9, "cautivo-mira.png"], [260.4, "cautivo-mira-2.png"], [263.8, "cautivo-mira.png"],
    [267.4, "cautivo-mira-2.png"], [270.0, "cautivo-mira.png"], [272.0, "cautivo-mira-2.png"]], mv: (t) => ({ rot: t > 272.6 ? 0 : 0.8 * Math.sin(t * 2.3) }) }),
  fig(c, TOG, { life: 0, from: a, semPop: true, swap: TOG_TROCA, mv: anda(c, segG, 6, 9) }),
  fig(c, YAO, { life: 0, from: a, swap: [[a, "yaotl-guerra-2.png"], [254.3, "yaotl-guerra.png"], [257.45, "yaotl-guerra-2.png"], [261.0, "yaotl-guerra.png"],
    [264.4, "yaotl-guerra-2.png"], [268.0, "yaotl-guerra.png"], [271.8, "yaotl-guerra-2.png"]], mv: (t) => ({ rot: t > 272.6 ? 0 : 1.0 * Math.sin(t * 2.6 + 1) + 3 * pul(t, 257.55, 0.12) }) }),
  fig(c, CAP, { life: 0, from: a, swap: [[253.9, "capitan-guerra-2.png"], [256.4, "capitan-guerra.png"], [259.8, "capitan-guerra-2.png"], [263.0, "capitan-guerra.png"],
    [269.45, "capitan-guerra-2.png"], [271.6, "capitan-guerra.png"]], mv: (t) => ({ rot: t > 272.6 ? 0 : 0.9 * Math.sin(t * 2.1 + 2) }) }),
];
{
  const G = (t: number) => at(TOG, pos(segG, t));
  const DOIS = mid(em(BL6, YAO, 0.55, 0.3), em(BL6, CAP, 0.5, 0.3));
  S.push({ a: 242.84, b: 265.8, fade: 0, focus: DF, hits: [243.0, 257.84], atmos: { poeira: 10, seed: 243 },
    cam: [
      pk(BL6, 242.84, AGA6, 0.55, 0.33, 1250), pk(BL6, 243.4, AGA6, 0.55, 0.33, 1320, "o"), pk(BL6, 244.6, AGA6, 0.55, 0.34, 1340, "l"),
      pk(BL6, 245.3, MON, 0.5, 0.45, 1050, "o"), pk(BL6, 247.0, MON, 0.5, 0.45, 1100, "l"),
      pk(BL6, 248.4, { ...MON, src: "monton-2" }, 0.49, 0.25, 1500, "io"), pk(BL6, 250.0, { ...MON, src: "monton-2" }, 0.49, 0.26, 1550, "l"),
      pk(BL6, 250.55, CAU, 0.5, 0.3, 1300, "io"), pk(BL6, 252.6, CAU, 0.5, 0.3, 1350, "l"),
      pk(BL6, 253.9, CAU, 0.95, 0.35, 1000, "io"),
      kc(BL6, 254.9, DOIS, zA(BL6, YAO, 1150), "io"), kc(BL6, 256.3, [DOIS[0] + 10, DOIS[1]], zA(BL6, YAO, 1180), "l"),
      pk(BL6, 257.0, YAO, 0.58, 0.2, 1900, "io"), pk(BL6, 258.95, YAO, 0.58, 0.21, 1950, "l"),
      pk(BL6, 261.5, YAO, 0.5, 0.36, 1250, "io"), pk(BL6, 262.6, YAO, 0.5, 0.36, 1280, "l"),
      pk(BL6, 263.8, G(263.8), 0.32, 0.3, 1350, "io"), pk(BL6, 265.8, G(265.8), 0.32, 0.3, 1400, "l"),
    ],
    layers: [
      ...cen(BL6, true),
      fig(BL6, AGA6, { life: 0, to: 245.0, swap: [[242.84, "tochtli-agarra-2.png"], [243.9, "tochtli-agarra.png"], [244.4, "tochtli-agarra-2.png"]], mv: (t) => ({ rot: 2 * pul(t, 243.05, 0.15) }) }),
      fig(BL6, MON, { life: 0, from: 245.0, to: 250.45, swap: [[248.45, "monton-2.png"]], mv: (t) => ({ dy: -160 * kp(BL6) * Math.pow(1 - outC(lin(t, 245.0, 245.25)), 2),
        rot: 1.5 * Math.sin(t * 9) * (1 - lin(t, 245.3, 246.4)) + 0.8 * Math.sin(t * 2.4) }) }),
      ...grupo(BL6, 250.45),
    ] });
}
// D3b · 258,95 → 260,6 · lembrança de 1,5 s, sem cor: «Yo tenía su pelo en la mano» (as mãos dele no cabelo, os puxões)
S.push({ a: 258.95, b: 260.85, fade: 0, focus: DF, tone: "grayscale(0.9) sepia(0.25) contrast(1.05)",
  cam: [pk(BL6, 258.95, AGA6, 0.68, 0.45, 1300), pk(BL6, 260.85, AGA6, 0.68, 0.45, 1420, "l")],
  layers: [...cen(BL6, true), fig(BL6, AGA6, { life: 0, semPop: true, swap: alterna(258.95, 260.85, 0.42, "tochtli-agarra.png", "tochtli-agarra-2.png") })] });
// retoma o grupo depois da lembrança (mesmo plano, tempo absoluto)
S.push({ ...S[S.length - 2], a: 260.85 });

// D4 · 265,95 → 268,0 · corte seco: «¿A quién le iba a creer el capitán?» o velho dá de ombros para o frei
S.push(sala1561(265.8, 268.3, [fig(COL, { ...VIE, src: "viejo-encoge" }, { life: 0, swap: [[267.5, "viejo-habla.png"]], mv: (t) => ({ rot: 1.1 * Math.sin(t * 2.6) }) })],
  [[265.8, "sahagun-escribe-3.png"], [266.9, "sahagun-escribe.png"]], [[265.8, "escriba-3.png"], [267.2, "escriba-4.png"]],
  [kc(COL, 265.8, mid(em(COL, VIE, 0.57, 0.25), em(COL, SAH, 0.4, 0.2)), zA(COL, VIE, 950), undefined, true),
    kc(COL, 268.3, mid(em(COL, VIE, 0.57, 0.22), em(COL, SAH, 0.4, 0.2), 0.35), zA(COL, VIE, 1100), "l", true)]));

// =====================================================================================================================
// D5 · 268,0 → 275,45 · «Así que fue un cautivo con ayuda» o capitão decide; «no es cero» «0» cinza; «tampoco es uno» «1»
// dourado que se apaga. Nos números todos param e ficam fora de cima deles (marca 3).
// =====================================================================================================================
{
  // plano aberto com os quatro inteiros; os números no alto, nos vãos entre as cabeças (nada os cobre)
  const KN = kc(BL6, 272.6, Wp(BL6, 700, 620, DF), 0.12, "io");
  const vao = (px: number) => 960 + ((((px - 768) * kp(BL6) * DF) / F - KN[1]) * F) / (DF - KN[3]);
  S.push({ a: 268.3, b: 275.55, fade: 0, focus: DF, atmos: { poeira: 8, seed: 268 },
    cam: [pk(BL6, 268.3, CAP, 0.5, 0.32, 1300), pk(BL6, 269.9, CAP, 0.5, 0.33, 1340, "l"), pk(BL6, 270.9, at(TOG, 590), 0.6, 0.4, 900, "io"), KN,
      [275.55, KN[1], KN[2], KN[3] + 0.08, 0, "l"]],
    layers: [
      FONTE,
      ...cen(BL6, true),
      ...grupo(BL6, 268.3),
      num("0", CINZA, 273.1, vao(485), 130, 160, cam3(KN), DF - 2.5),
      num("1", OURO, 274.44, vao(912), 130, 160, cam3(KN), DF - 2.5, { mv: (t) => ({ o: 1 - lin(t, 274.85, 275.4) }) }),
    ] });
}

// D6 · 275,45 → 279,0 · corte seco: «Le explico cómo se ve eso, porque se ve. ¿Te cortan el mechón de la nuca?» o velho aponta,
// fala, e põe a mão na nuca curta
S.push(sala1561(275.55, 279.0, [
  fig(COL, { ...VIE, src: "viejo-senala" }, { life: 0, to: 278.25, swap: [[277.0, "viejo-habla.png"]], mv: (t) => ({ rot: 1.1 * Math.sin(t * 2.6) }) }),
  fig(COL, NUC, { life: 0, from: 278.25, mv: (t) => ({ rot: 0.9 * Math.sin(t * 2.3) }) })],
  [[275.55, "sahagun-escribe-3.png"], [277.3, "sahagun-escribe-2.png"]], [[275.55, "escriba.png"], [276.8, "escriba-2.png"], [278.4, "escriba-3.png"]],
  [pk(COL, 275.55, VIE, 0.45, 0.32, 1100, undefined, true), pk(COL, 276.6, SAH, 0.3, 0.25, 1000, "io", true), pk(COL, 277.7, SAH, 0.3, 0.25, 1030, "l", true),
    pk(COL, 278.6, NUC, 0.45, 0.18, 1650, "io", true), pk(COL, 279.0, NUC, 0.45, 0.18, 1700, "l", true)]));

// =====================================================================================================================
// D7 · 279,0 → 289,4 · no lodo, depois da batalha (1600): o veterano corta a mecha da nuca (ergue a lâmina, corta, ergue a mecha);
// «Pero te dejan otro de lado, aquí, encima de la oreja» o rapaz com o tufo de lado (pessoa E) toca o tufo; [foto antiga];
// «Para que todos sepan…» de cabeça baixa, Yáotl ao fundo apontando. Mergulho numa poça → o mercado.
// =====================================================================================================================
const CMC: Fg = { src: "corte-mechon-0", px: 790, py: 842, d: DF, hp: 430 };
const TME: Fg = { src: "tochtli-medio", px: 790, py: 840, d: DF, hp: 420 };
const YAO7: Fg = { src: "yaotl-guerra-2", px: 1110, py: 826, d: DF, hp: 430 };
const T8 = 289.4; // o mercado
const MER_TM: Fg = { src: "tochtli-medio", px: 778, py: 838, d: 8.4, hp: 420 };
const PAD: Fg = { src: "padre-medio", px: 1090, py: 838, d: 8.4, hp: 445 };
const POCA = { px: 470, py: 935, d: DS["batalha-lodo"][4] - 0.3, hp: 150 };
{
  const KZ = pk(BL6, 288.2, TME, 0.5, 0.45, 950, "io");
  S.push({ a: 279.0, b: T8, fade: 0, focus: DF, hits: [], atmos: { poeira: 8, seed: 279 },
    cam: [pk(BL6, 279.0, CMC, 0.35, 0.28, 1500), pk(BL6, 279.9, CMC, 0.48, 0.25, 1700, "io"), pk(BL6, 280.7, CMC, 0.48, 0.25, 1750, "l"),
      pk(BL6, 281.5, TME, 0.33, 0.13, 2500, "io"), pk(BL6, 283.4, TME, 0.33, 0.13, 2550, "l"),
      pk(BL6, 286.6, TME, 0.5, 0.3, 1300, "io"), pk(BL6, 287.4, TME, 0.85, 0.35, 950, "io"), KZ,
      ...merg(288.35, T8 - U, cam3(KZ), Wp(BL6, POCA.px, POCA.py, POCA.d), POCA.d, POCA.hp, MER.Hs)],
    layers: [
      ...cen(BL6, true),
      fig(BL6, YAO7, { life: 0, from: 281.2, swap: [[284.5, "yaotl-guerra.png"], [287.0, "yaotl-guerra-2.png"]], mv: vida(281.2, 4) }),
      fig(BL6, CMC, { life: 0, to: 281.2, swap: [[279.95, "corte-mechon.png"], [280.74, "corte-mechon-2.png"]], mv: (t) => ({ rot: -2.5 * pul(t, 280.05, 0.12) }) }),
      fig(BL6, TME, { life: 0, from: 281.2, swap: [[284.6, "tochtli-medio-2.png"], [287.6, "tochtli-medio.png"]], mv: vida(281.2, 6) }),
      portalP(BL6, POCA.px, POCA.py, POCA.d, POCA.hp, (w, h) => <Portal w={w} h={h} c={MER} figs={[PAD, MER_TM]} t0={287.9} t1={T8 - U} rx={42} ry={24}
        borda="radial-gradient(ellipse, rgba(40,28,16,0) 55%, rgba(48,34,20,.85) 70%, rgba(48,34,20,0) 100%)" />, { from: 287.9 }),
    ] });
}

// =====================================================================================================================
// D8 · 289,4 → 329,5 · cen-mercado-tlatelolco. «Volví a Tlatelolco con otra cara. Parecía guajolote.» (o homem do peru passa
// atrás dele no impacto) · os meninos chegam correndo: «¡Medio! ¡Medio!» · Xóchitl chega; os meninos fogem · «Me tocó el
// mechón de lado… Ya te falta menos» (pouso) · o pai: «Medio hombre, media hija» · Yáotl desfila com a manta («la honra
// grande») · «A mí, la más chica» (o tufo) · o huexotzinca levado, olhando para ELE · «Él sí sabía…» · mergulho na água do
// canal → a casa à noite.
// =====================================================================================================================
const T9 = 329.5;
const TN: Fg = { src: "tochtli-noche", px: 800, py: 800, d: DN, hp: 270 };
const AGUA = { px: 1396, py: 655, d: 8.2, hp: 150 }; // na água do canal à direita dele, como se vê do enquadramento de 327,8
const HGJ: Fg = { src: "hombre-guajolote", px: 0, py: 828, d: 8.45, hp: 440 };
const segH: Seg = [[290.2, -60], [294.6, 1420]];
const NMD: Fg = { src: "ninos-medio", px: 420, py: 848, d: 8.35, hp: 340 };
const NHU: Fg = { src: "ninos-huyen", px: 0, py: 848, d: 8.35, hp: 330 };
const XCA: Fg = { src: "xochitl-cantaro", px: 0, py: 838, d: 8.38, hp: 405 };
const segX: Seg = [[300.3, 1290], [301.95, 925]];
const XTO: Fg = { src: "xochitl-toca", px: 857, py: 838, d: 8.4, hp: 415 };
const YDE: Fg = { src: "yaotl-desfila", px: 0, py: 820, d: 8.45, hp: 440 };
const segY: Seg = [[313.3, 230], [318.4, 560]];
const TM2: Fg = { src: "tochtli-medio", px: 1060, py: 846, d: 8.35, hp: 420 };
const CAU8: Fg = { src: "cautivo-mira", px: 0, py: 842, d: 8.5, hp: 420 };
const segC: Seg = [[320.7, 1060], [325.4, 600], [326.6, 480]];
{
  const C = (t: number) => at(CAU8, pos(segC, t));
  const KZ = kc(MER, 327.8, em(MER, TM2, 1.25, 0.3), zA(MER, TM2, 1300), "io"); // ele no terço esquerdo, o canal à direita: o mergulho passa ao lado dele
  const cam: Key[] = [
    kc(MER, T8 - U, [0, 0], 0),
    pk(MER, 290.6, MER_TM, 0.5, 0.32, 900, "io"), pk(MER, 291.6, MER_TM, 0.5, 0.22, 1300, "io"), pk(MER, 293.9, MER_TM, 0.52, 0.22, 1360, "l"),
    pk(MER, 294.7, NMD, 0.5, 0.35, 820, "io"), pk(MER, 295.6, NMD, 0.5, 0.35, 840, "l"),
    pk(MER, 296.4, MER_TM, 0.5, 0.3, 1250, "io"), kc(MER, 297.3, mid(em(MER, NMD, 0.6, 0.4), em(MER, MER_TM, 0.4, 0.35)), zA(MER, MER_TM, 820), "io"),
    kc(MER, 299.5, mid(em(MER, NMD, 0.6, 0.4), em(MER, MER_TM, 0.4, 0.35)), zA(MER, MER_TM, 840), "l"),
    kc(MER, 300.6, Wp(MER, 930, 640, 8.4), zA(MER, MER_TM, 760), "io"),
    pk(MER, 301.7, XTO, 0.5, 0.25, 1250, "io"), pk(MER, 302.9, XTO, 0.45, 0.2, 1650, "io"), pk(MER, 304.4, XTO, 0.45, 0.2, 1690, "l"),
    pk(MER, 305.3, XTO, 0.55, 0.22, 1800, "io"), pk(MER, 307.5, XTO, 0.55, 0.22, 1840, "l"),
    pk(MER, 308.3, PAD, 0.55, 0.2, 1500, "io"), pk(MER, 310.6, PAD, 0.55, 0.2, 1540, "l"),
    kc(MER, 311.6, mid(em(MER, XTO, 0.5, 0.3), em(MER, PAD, 0.5, 0.3)), zA(MER, XTO, 900), "io"),
    kc(MER, 312.8, mid(em(MER, XTO, 0.5, 0.3), em(MER, PAD, 0.5, 0.3)), zA(MER, XTO, 930), "l"),
    pk(MER, 313.9, at(YDE, pos(segY, 313.9)), 0.5, 0.3, 1000, "io"), pk(MER, 315.3, at(YDE, pos(segY, 315.3)), 0.5, 0.3, 1050, "l"),
    pk(MER, 316.6, at(YDE, pos(segY, 316.6)), 0.53, 0.36, 1250, "io"), pk(MER, 317.3, at(YDE, pos(segY, 317.3)), 0.53, 0.36, 1270, "l"),
    pk(MER, 318.3, TM2, 0.4, 0.15, 1700, "io"), pk(MER, 319.8, TM2, 0.4, 0.15, 1740, "l"),
    pk(MER, 320.5, TM2, 0.3, 0.3, 1200, "io"),
    pk(MER, 321.5, C(321.5), 0.5, 0.2, 2200, "io"), pk(MER, 323.2, C(323.2), 0.5, 0.2, 2250, "l"), pk(MER, 325.0, C(325.0), 0.5, 0.2, 2300, "l"),
    pk(MER, 326.0, TM2, 0.5, 0.2, 1900, "io"), KZ,
    ...merg(327.95, T9 - U, cam3(KZ), Wp(MER, AGUA.px, AGUA.py, AGUA.d), AGUA.d, AGUA.hp, CN.Hs),
  ];
  S.push({ a: T8, b: T9, fade: 0, focus: 8.4, hits: [293.06], atmos: { poeira: 8, seed: 289 },
    cam, layers: [
      ...cen(MER, true),
      // o homem do peru (2 passos) passa atrás do rapaz no «guajolote»
      fig(MER, at(HGJ, 0), { life: 0, from: 290.4, to: 294.8, semPop: true, swap: alterna(290.4, 294.8, 0.36, "hombre-guajolote.png", "hombre-guajolote-2.png"), mv: anda(MER, segH, 6) }),
      fig(MER, YDE, { life: 0, from: 313.3, to: 318.9, semPop: true, swap: ciclo(segY, 0.42, "yaotl-desfila.png", "yaotl-desfila-2.png", "yaotl-desfila-2.png"), mv: anda(MER, segY, 5, 6) }),
      fig(MER, MER_TM, { life: 0, to: 302.0, swap: [[292.3, "tochtli-medio-3.png"], [295.0, "tochtli-medio-2.png"], [298.5, "tochtli-medio.png"], [300.4, "tochtli-medio-2.png"]],
        mv: soma(vida(T8, 6), (t) => ({ rot: -3 * pul(t, 293.1, 0.14) })) }),
      // os meninos chegam correndo (2 desenhos), gritam e pulam no «¡Medio! ¡Medio!», e fogem para a esquerda quando ela chega
      fig(MER, at(NHU, 0), { life: 0, from: 293.4, to: 294.3, semPop: true, swap: alterna(293.4, 294.3, 0.2, "ninos-huyen.png", "ninos-huyen-2.png"), mv: anda(MER, [[293.4, -300], [294.3, 420]], 8, 12) }),
      fig(MER, NMD, { life: 0, from: 294.3, to: 300.9, swap: [[296.5, "ninos-medio-2.png"], [297.0, "ninos-medio.png"], ...alterna(297.98, 299.4, 0.37, "ninos-medio.png", "ninos-medio-2.png")],
        mv: (t) => ({ dy: -(t > 297.98 && t < 299.4 ? Math.abs(Math.sin((t - 297.98) * 8.5)) * 10 : 0) * kp(MER), rot: 1.2 * Math.sin(t * 4.1) }) }),
      fig(MER, { ...at(NHU, 0), flip: true }, { life: 0, from: 300.9, to: 302.4, semPop: true, swap: alterna(300.9, 302.4, 0.2, "ninos-huyen.png", "ninos-huyen-2.png"), mv: anda(MER, [[300.9, 420], [302.4, -420]], 8, 12) }),
      // Xóchitl chega com o cântaro (2 passos) e para ao lado dele; então a peça dos dois
      fig(MER, at(XCA, 0), { life: 0, from: 300.3, to: 302.0, semPop: true, swap: ciclo(segX, 0.38, "xochitl-cantaro-2.png", "xochitl-cantaro.png"), mv: anda(MER, segX, 5) }),
      fig(MER, XTO, { life: 0, from: 302.0, to: 313.8, swap: [[305.04, "xochitl-toca-2.png"], [308.8, "xochitl-toca.png"], [311.9, "xochitl-toca-2.png"]], mv: vida(302.0, 2) }),
      fig(MER, PAD, { life: 0, to: 313.8, swap: [[292.9, "padre-medio-2.png"], [296.3, "padre-medio.png"], [299.8, "padre-medio-2.png"], [302.6, "padre-medio.png"],
        [305.5, "padre-medio-2.png"], [308.0, "padre-medio.png"], [309.8, "padre-medio-2.png"], [312.3, "padre-medio.png"]],
        mv: soma(vida(T8, 3), (t) => ({ rot: 2.5 * pul(t, 309.9, 0.14) })) }),
      // depois que eles saem: o rapaz noutro canto, à direita (a câmera estava em Yáotl quando ele mudou de lugar)
      fig(MER, TM2, { life: 0, from: 313.8, swap: [[320.4, "tochtli-medio-2.png"], [323.2, "tochtli-medio.png"], [327.0, "tochtli-medio-2.png"]], mv: vida(313.8, 7) }),
      // o huexotzinca amarrado, levado para a esquerda, a cabeça virada para ele (câmera colada no rosto: as pernas fora do quadro)
      fig(MER, CAU8, { life: 0, from: 320.7, to: 326.6, swap: [[322.6, "cautivo-mira-2.png"], [324.94, "cautivo-mira.png"]], mv: anda(MER, segC, 3, 6) }),
      portalP(MER, AGUA.px, AGUA.py, AGUA.d, AGUA.hp, (w, h) => <Portal w={w} h={h} c={CN} figs={[{ ...TN, flip: true }]} t0={327.5} t1={T9 - U} rx={42} ry={24}
        borda="radial-gradient(ellipse, rgba(30,60,70,0) 55%, rgba(30,60,70,.7) 72%, rgba(30,60,70,0) 100%)" />, { from: 327.5 }),
    ] });
}

// =====================================================================================================================
// D9 · 329,5 → 336,0 · cen-casa-noite. «Esa noche no dormí. Me puse a pensar como piensa un cazador.» Sentado no chão, primeiro
// olhando o fogo, depois vira para a porta aberta (os juncos ao luar). Mergulho no fogo → a lembrança.
// =====================================================================================================================
const T10 = 336.0, T11 = 345.9;
const FOGO = { px: 300, py: 532, d: DS["casa-noite"][2] - 0.3, hp: 90 };
// a porta: portal na profundidade da fatia p2 (na da parede, p1, a câmera teria de olhar além da beirada direita da p2)
const PORTA = { px: 1322, py: 370, d: DS["casa-noite"][2] - 0.3, hp: 412 };
const brasa = (): Layer => { const [x, y] = Wp(CN, 300, 500, DS["casa-noite"][2] - 0.4); return H((w, h) => <Brasa w={w} h={h} />, x, y, DS["casa-noite"][2] - 0.4, 520, 360); };
const CO_LL: Fg = { src: "guerrero-lleva", px: 0, py: 806, d: 9.8, hp: 400 };              // um valente puxando o cativo (2 passos)
const CO_CAP: Fg = { src: "capitan-guerra", px: 1360, py: 800, d: 9.85, hp: 450 };           // o capitão parado à direita, de onde eles partem
const CO_TC: Fg = { src: "tochtli-carga", px: 0, py: 812, d: 9.8, hp: 410, flip: true };
{
  const KZ = pk(CN, 335.0, { ...TN }, 0.4, 0.3, 1250, "io");
  S.push({ a: T9, b: T10, fade: 0, focus: DN,
    cam: [kc(CN, T9 - U, [0, 0], 0), pk(CN, 330.8, TN, 0.5, 0.42, 780, "io"), pk(CN, 332.0, TN, 0.5, 0.42, 800, "l"),
      pk(CN, 333.1, TN, 0.45, 0.28, 1300, "io"), KZ,
      ...merg(335.1, T10 - U, cam3(KZ), Wp(CN, FOGO.px, FOGO.py, FOGO.d), FOGO.d, FOGO.hp, CO.Hs)],
    layers: [
      ...cen(CN, true),
      brasa(),
      fig(CN, { ...TN, flip: true }, { life: 0, to: 332.4, mv: vida(T9, 1) }),
      fig(CN, TN, { life: 0, from: 332.4, mv: vida(332.4, 2) }),
      portalP(CN, FOGO.px, FOGO.py, FOGO.d, FOGO.hp, (w, h) => <Portal w={w} h={h} c={CO} figs={[CO_CAP]} t0={334.6} t1={T10 - U} rx={40} ry={30} tom
        borda="radial-gradient(ellipse, rgba(255,150,60,0) 50%, rgba(255,140,50,.75) 68%, rgba(255,140,50,0) 100%)" />, { from: 334.6 }),
    ] });
}

// =====================================================================================================================
// D10 · 336,0 → 345,9 · lembrança (sépia) em cen-campo-orilla: «había cargado el agua de los valientes durante años» os guerreiros
// marcham e ele atrás carregando (2 desenhos cada) · «y había visto pelear a todos» dois inimigos e um guerreiro brigando ao fundo
// · «El que llega gritando se ve desde lejos» o guerreiro corre gritando pelo campo aberto, pequeno · mergulho numa poça → a casa.
// =====================================================================================================================
const segLL: Seg = [[336.2, 1250], [342.8, 330]], segTC: Seg = [[336.5, 1700], [341.4, 960], [345.9, 960]];
const FIG1: Fg = { src: "tlax-1", px: 250, py: 742, d: 12.1, hp: 250 };
const FIG2: Fg = { src: "tlax-2", px: 520, py: 742, d: 12.1, hp: 245, flip: true };
const FIGM: Fg = { src: "capitan-2", px: 385, py: 744, d: 12.1, hp: 260 };
const RUNR: Fg = { src: "tlax-huye", px: 0, py: 746, d: 12.1, hp: 250 };               // «el que llega gritando»: corre pelo campo aberto
const segR: Seg = [[343.6, -260], [345.7, 950]];
const POCA2 = { px: 1250, py: 900, d: 5.7, hp: 150 };
{
  const KZ = kc(CO, 345.0, Wp(CO, 900, 620, 9.8), 0.6, "io");
  const cam: Key[] = [kc(CO, T10 - U, [0, 0], 0), pk(CO, 337.4, at(CO_LL, pos(segLL, 337.4)), 0.4, 0.35, 1000, "io"),
    pk(CO, 339.0, at(CO_TC, pos(segTC, 339.0)), 0.5, 0.3, 1150, "io"), pk(CO, 340.6, at(CO_TC, pos(segTC, 340.6)), 0.5, 0.32, 1200, "l"),
    kc(CO, 341.6, Wp(CO, 450, 640, 12.1), 3.2, "io"), kc(CO, 343.4, Wp(CO, 470, 640, 12.1), 3.3, "l"), KZ,
    ...merg(345.05, T11 - U, cam3(KZ), Wp(CO, POCA2.px, POCA2.py, POCA2.d), POCA2.d, POCA2.hp, CN.Hs)];
  S.push({ a: T10, b: T11, fade: 0, focus: 9.8, atmos: { poeira: 6, seed: 336 },
    cam, layers: [
      ...cen(CO, true),
      fig(CO, FIG1, { life: 0, sharp: true, from: 340.3, swap: [[342.6, "tlax-2.png"], [344.6, "tlax-1.png"]], mv: (t) => ({ rot: 3 * Math.sin(t * 6.1), dx: 6 * Math.sin(t * 4.3) * kp(CO) }) }),
      fig(CO, FIG2, { life: 0, sharp: true, from: 340.3, swap: [[341.9, "tlax-1.png"], [344.0, "tlax-2.png"]], mv: (t) => ({ rot: 3 * Math.sin(t * 5.3 + 1), dx: 6 * Math.sin(t * 3.7) * kp(CO) }) }),
      fig(CO, FIGM, { life: 0, sharp: true, from: 340.3, semPop: true, swap: alterna(340.3, 345.9, 0.38, "capitan-2.png", "capitan-2-2.png"), mv: (t) => ({ rot: 4 * Math.sin(t * 7), dx: 8 * Math.sin(t * 3.1) * kp(CO) }) }),
      fig(CO, at(RUNR, 0), { life: 0, sharp: true, from: 343.6, semPop: true, swap: alterna(343.6, 345.9, 0.27, "tlax-huye.png", "tlax-huye-2.png"), mv: anda(CO, segR, 6, 11) }),
      fig(CO, CO_CAP, { life: 0, swap: [[339.0, "capitan-guerra-2.png"], [342.0, "capitan-guerra.png"], [345.0, "capitan-guerra-2.png"]], mv: vida(T10, 2) }),
      fig(CO, at(CO_LL, 0), { life: 0, from: 336.2, to: 342.8, semPop: true, swap: alterna(336.2, 342.8, 0.32, "guerrero-lleva.png", "guerrero-lleva-2.png"), mv: anda(CO, segLL, 7) }),
      fig(CO, CO_TC, { life: 0, from: 336.5, semPop: true, swap: junta(ciclo(segTC, 0.34, "tochtli-carga.png", "tochtli-carga-2.png").filter(([t]) => t < 341.4),
        alterna(341.4, 345.9, 0.75, "tochtli-carga.png", "tochtli-carga-2.png")), mv: anda(CO, segTC, 6) }),
      tela(cam, 4.2, (w, h) => <Lembranca w={w} h={h} a={T10} b={T11} />),
      portalP(CO, POCA2.px, POCA2.py, POCA2.d, POCA2.hp, (w, h) => <Portal w={w} h={h} c={CN} figs={[TN]} t0={344.6} t1={T11 - U} rx={42} ry={24}
        borda="radial-gradient(ellipse, rgba(30,40,60,0) 55%, rgba(30,40,60,.75) 72%, rgba(30,40,60,0) 100%)" />, { from: 344.6 }),
    ] });
}

// =====================================================================================================================
// D11 · 345,9 → T_E · de volta à casa, olhando a porta: «Al que espera quieto, entre los carrizos de la orilla, casi nadie lo
// ve» a câmera vai à porta (os juncos ao luar) e segura; «Y me pregunté» volta a ele; «¿y si el que espera en los carrizos
// soy yo?» a ideia (o dedo erguido, impacto em «carrizos»); mergulho na porta → cen-campo-orilla vazio (costura com o E).
// =====================================================================================================================
const CO_E: Cena = { n: "campo-orilla", Hs: 1400 };
const T12 = 356.0; // fim do impacto: divide o plano (o motor deixa a imagem 3 % maior até o fim do plano depois de um impacto)
{
  const PT = Wp(CN, PORTA.px, PORTA.py + 40, PORTA.d);
  const K12 = pk(CN, T12, TN, 0.5, 0.25, 1580, "l");
  const L = (): Layer[] => [
    ...cen(CN, true),
    brasa(),
    fig(CN, TN, { life: 0, to: 350.5, mv: vida(T11, 3) }),
    fig(CN, { ...TN, flip: true }, { life: 0, from: 350.5, to: 353.6, mv: vida(350.5, 4) }),
    fig(CN, TN, { life: 0, from: 353.6, to: 354.92, mv: vida(353.6, 5) }),
    fig(CN, { ...TN, src: "tochtli-noche-2" }, { life: 0, from: 354.92, mv: soma(vida(354.92, 6), (t) => ({ dy: -5 * kp(CN) * pul(t, 354.96, 0.12) })) }),
    portalP(CN, PORTA.px, PORTA.py, PORTA.d, PORTA.hp, (w, h) => <Portal w={w} h={h} c={CO_E} figs={[]} t0={356.0} t1={T_E - U} rx={19} ry={45}
      borda="radial-gradient(ellipse, rgba(20,30,60,0) 55%, rgba(20,30,60,.7) 72%, rgba(20,30,60,0) 100%)" />, { from: 356.0 }),
  ];
  // nele olhando a porta → a câmera vai à porta (ele sai do quadro) → volta: ele virou para o fogo. Sem z entre ≈ 2 e 5,7 olhando
  // para cima: ali abre o vão entre a fatia do chão (p3) e a da frente (p4), uma barra escura (vista na 2ª prancha, 347–349 s)
  S.push({ a: T11, b: T12, fade: 0, focus: DN, hits: [354.92],
    cam: [kc(CN, T11 - U, [0, 0], 0), pk(CN, 347.0, TN, 0.62, 0.32, 900, "io"), pk(CN, 348.2, TN, 0.66, 0.32, 930, "l"), kc(CN, 349.6, PT, 7.0, "io"), kc(CN, 351.4, PT, 7.2, "l"),
      pk(CN, 352.4, TN, 0.5, 0.3, 1300, "io"), pk(CN, 353.7, TN, 0.5, 0.25, 1550, "io"), K12],
    layers: L() });
  const de: Cam = [K12[1], K12[2], K12[3] + (DN - K12[3]) * 0.03];
  S.push({ a: T12, b: T_E + 0.5, fade: 0, focus: DN, layers: L(),
    cam: [[T12, de[0], de[1], de[2], 0, "l"], ...merg(356.05, T_E - U, de, Wp(CN, PORTA.px, PORTA.py, PORTA.d), PORTA.d, PORTA.hp, CO_E.Hs)] });
}

export const SHOTS_D: Shot[] = S.sort((x, y) => x.a - y.a);
