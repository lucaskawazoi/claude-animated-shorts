// ECA1 · capítulo B (T_B 55,9 → FIM 126,94) · linhas 8–13 do roteiro: a regra (matar não vale, vivo vale), o códice, a
// mecha. Montador B, 19/12/2026. Pedido: E/MONTADOR.md; entrega: E/MONTAGEM-b.md. Nenhuma letra na tela: só os contadores
// «0» (cinza = morto) e «1»/«4» (dourado = vivo) e a prova real (Códice Mendoza 64r) como papel dentro da cena.
// Posições em px da pintura (1536×1024) de cada cenário; a câmera passa por `lim`, que a mantém onde nenhuma beirada de
// fatia aparece (mesma conta do confere.ts). Cenário com Hs 1600 = pintura ampliada (mais folga de câmera); só em plano que
// entra por corte seco ou por um portal meu que enche até 1600.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FRAME } from "../../ponzi/motor";
import { BG, BGP, F, clamp, outC } from "../kit";
import { H, Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { CINZA, FIM, OURO, T_B, U } from "./tempos";

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };

// ---------- cenários ----------
const DS: Record<string, number[]> = {
  "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0], "campo-orilla": [40, 40, 12.45, 9.99, 6.0], escuela: [40, 31.57, 20.95, 11.77, 6.0],
  taller: [40, 33.75, 19.87, 8.47, 6.0], "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
};
const BD = BORDAS as Record<string, number[]>;
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
// câmera dentro do que as fatias cobrem (bordas.json: [cima, direita, baixo, esquerda]); pl = cenário inteiro em d = 10
const lim = (c: Cena, x: number, y: number, z: number, pl = false): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  (pl ? [10] : DS[c.n]).forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = pl || i === 0 ? [1, 1, 1, 1] : BD[`cen-${c.n}-p${i}`];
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
// ponto (fx, fy da imagem) de quem está em f, em mundo; s = escala aplicada pelo mv (pé fixo)
const em = (c: Cena, f: Fg, fx: number, fy: number, s = 1): V2 => {
  const h = f.hp * s, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number): Fg => ({ ...f, px });
// passo: anda dpx (px da pintura) entre t0 e t1, com o pulo e o balanço da caminhada
const passo = (c: Cena, t: number, t0: number, t1: number, x0: number, x1: number, amp = 7) => {
  const mov = t > t0 && t < t1;
  return { dx: (x0 + (x1 - x0) * lin(t, t0, t1)) * kp(c), dy: mov ? -Math.abs(Math.sin(t * 7.5)) * amp * kp(c) : 0, rot: mov ? 1.8 * Math.sin(t * 7.5) : 0 };
};
type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (cut: number, k: number) => (t: number): Mv => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };

// ---------- peças em HTML (tamanho em px de tela com a câmera C) ----------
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
// papel com a prova real (arquivo/<s>.jpg): papel creme, sem selo
const Papel: React.FC<{ w: number; h: number; s: string; a: number }> = ({ w, h, s, a }) => {
  const NOW = useNow(), e = outC((NOW - a) / 0.3);
  return (
    <div style={{ width: w, height: h, padding: h * 0.03, boxSizing: "border-box", background: "#efe2c2", borderRadius: h * 0.012,
      boxShadow: "0 14px 40px rgba(20,10,0,.5)", opacity: clamp((NOW - a) / 0.12), transform: `scale(${0.9 + 0.1 * e})` }}>
      <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
};
// portal: a pintura do cenário seguinte (com quem já estará nele) numa poça/num pote; a borda abre até cobrir tudo em t1
const Portal: React.FC<{ w: number; h: number; c: Cena; figs: Fg[]; t0: number; t1: number; rx: number; ry: number; borda: string }> =
  ({ w, h, c, figs, t0, t1, rx, ry, borda }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`${FRAME.dir}cen-${c.n}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
            {figs.map((f, i) => {
              // posições e alturas já estão em px da pintura nativa (Hs só muda o tamanho dela na tela)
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
          <div style={{ position: "absolute", inset: 0, opacity: 0.55 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.45), rgba(255,255,255,0) 45%, rgba(120,90,60,.35))" }} />
        </div>
      </div>
    );
  };
const portalP = (c: Cena, px: number, py: number, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, px, py, d);
  return { html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};
const S: Shot[] = [];

// =====================================================================================================================
// B1 · T_B → 60,08 · «En Tlatelolco, en mi tiempo, nadie subía por matar.» Costura: o mercado vazio, câmera em [0,0,0];
// ninguém entra antes de T_B + 0,3. Um capitão com o estandarte entra pela esquerda e para; um guerreiro com a corda passa.
// =====================================================================================================================
const C1: Cena = { n: "mercado-tlatelolco", Hs: 1400 };
const CAP1: Fg = { src: "capitan-1", px: 470, py: 805, d: 8.4, hp: 410 };
const CUE1: Fg = { src: "guerrero-cuerda", px: 0, py: 838, d: 8.4, hp: 450 };
{
  const capX = (t: number) => -120 + 590 * lin(t, 56.3, 58.1);
  S.push({ a: T_B, b: 60.08, fade: 0, focus: 8.4, atmos: { poeira: 10, seed: 5 },
    cam: [kc(C1, T_B - U, [0, 0], 0), kc(C1, 57.4, Wp(C1, 800, 470, 8.57), 0.9, "io"), kc(C1, 58.9, em(C1, CAP1, 0.5, 0.33), 2.4, "io"),
      kc(C1, 60.08, em(C1, CAP1, 0.5, 0.33), 2.6, "l")],
    layers: [
      ...cen(C1, true),
      fig(C1, at(CAP1, 0), { life: 0, mv: (t) => ({ ...passo(C1, t, 56.3, 58.1, capX(56.3), capX(58.1), 6), ...(t >= 58.1 ? { dx: capX(58.1) * kp(C1), rot: 1.1 * Math.sin(t * 2.6) } : {}) }) }),
      fig(C1, CUE1, { life: 0, from: 56.2, mv: (t) => passo(C1, t, 56.2, 60.1, 1720, 820, 8) }),
    ] });
}

// =====================================================================================================================
// B2 · 60,08 → 66,95 · corte seco em «matar.» (impacto): um guerreiro derruba outro, «0» cinza sobre o morto; «Un borracho
// mata.» o bêbado entra cambaleando; «…traer al enemigo vivo.» outro chega puxando um cativo pelo cabelo, «1» dourado
// EXATO em «vivo.» (impacto). Pintura em 1600 (entra por corte seco).
// =====================================================================================================================
const C2: Cena = { n: "campo-orilla", Hs: 1600 };
const GOL2: Fg = { src: "guerrero-golpe", px: 600, py: 806, d: 9.8, hp: 420 };
const ENE2: Fg = { src: "cativo", px: 800, py: 806, d: 9.8, hp: 400, flip: true };
const CAI2: Fg = { src: "cativo-caido", px: 800, py: 812, d: 9.8, hp: 140, flip: true };
const BOR2: Fg = { src: "borracho", px: 0, py: 808, d: 9.8, hp: 410 };
// coordenador (Lucas, Ilha ECA1 10h37: «melhorar os movimentos… quando está segurando algo ou se mexendo»): duas poses alternadas
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
const LLE2: Fg = { src: "guerrero-lleva", px: 0, py: 806, d: 9.8, hp: 430 };
const LLE2fim = 1250;
// a câmera no fim do B2 (de onde parte o mergulho na poça do B2b) e onde os números ficam
const K2a = kc(C2, 61.6, Wp(C2, 830, 640, 9.8), 1.9, "io");
const K2z = kc(C2, 66.95, Wp(C2, 1040, 600, 9.8), 1.45, "l");
const T3 = 67.55; // o taller
const C3: Cena = { n: "taller", Hs: 1400 };
const TLA3: Fg = { src: "tlacuilo-2", px: 560, py: 772, d: 8.3, hp: 250 }; // códice DEITADO na esteira (em pé, «flutuava»: crítico de movimento, 19/12)
const POCA2 = { px: 760, py: 838, d: 5.7, hp: 150 };
const L2 = (): Layer[] => [
  FONTE,
  ...cen(C2),
  fig(C2, GOL2, { life: 0, mv: (t) => ({ rot: -7 * lin(t, 60.08, 60.26) * (1 - lin(t, 60.26, 60.34)) + 12 * Math.exp(-Math.pow((t - 60.36) / 0.1, 2)) + 1.1 * Math.sin(t * 2.6) * lin(t, 60.7, 61.4),
    dx: 18 * kp(C2) * outC(lin(t, 60.26, 60.4)) }) }),
  fig(C2, ENE2, { life: 0, to: 60.5, mv: (t) => ({ rot: 3 * Math.sin(t * 9) * (1 - lin(t, 60.3, 60.34)) + 72 * Math.pow(lin(t, 60.32, 60.5), 2), dx: 26 * kp(C2) * lin(t, 60.3, 60.5) }) }),
  fig(C2, CAI2, { life: 0, shadow: false, from: 60.5, mv: (t) => ({ dy: -16 * kp(C2) * Math.sin(Math.PI * lin(t, 60.5, 60.66)) }) }),
  num("0", CINZA, 60.62, 1018, 470, 220, cam3(K2a), 6.5, { to: 62.75, mv: (t) => ({ o: 1 - lin(t, 62.45, 62.72) }) }),
  num("0", CINZA, 64.7, 690, 560, 200, cam3(K2z), 6.5, { from: 65.7, mv: (t) => ({ o: lin(t, 65.7, 66.0) * (1 - lin(t, 66.95, 67.12)) }) }),
  fig(C2, BOR2, { life: 0, from: 61.9, to: 65.6, mv: (t) => {
    const x = t < 63.9 ? 60 + 280 * outC(lin(t, 62.0, 63.0)) : 340 - 340 * lin(t, 63.9, 65.5);
    return { dx: (x + 14 * Math.sin(t * 4.1)) * kp(C2), rot: 7 * Math.sin(t * 3.3) + 3 * Math.sin(t * 7.7), dy: -Math.abs(Math.sin(t * 5)) * 5 * kp(C2) };
  } }),
  fig(C2, LLE2, { life: 0, from: 64.0, semPop: true, swap: alterna(64.1, 65.9, 0.3, "guerrero-lleva.png", "guerrero-lleva-2.png"), mv: (t) => ({ ...passo(C2, t, 64.1, 65.9, 1660, LLE2fim, 7), ...(t >= 65.9 ? { rot: 0.8 * Math.sin(t * 2.6) } : {}) }) }),
  num("1", OURO, 66.5, 1590, 225, 200, cam3(K2z), 6.5, { mv: (t) => ({ o: 1 - lin(t, 66.95, 67.12) }) }),
  portalP(C2, POCA2.px, POCA2.py, POCA2.d, POCA2.hp, (w, h) => <Portal w={w} h={h} c={C3} figs={[TLA3]} t0={66.7} t1={T3 - U} rx={44} ry={26}
    borda="radial-gradient(ellipse, rgba(40,28,16,0) 55%, rgba(48,34,20,.85) 70%, rgba(48,34,20,0) 100%)" />, { from: 66.7 }),
];
S.push({ a: 60.08, b: 66.95, fade: 0, focus: 9.8, hits: [60.08, 66.5], layers: L2(),
  cam: [kc(C2, 60.08, Wp(C2, 720, 600, 9.8), 1.1), kc(C2, 60.55, Wp(C2, 740, 610, 9.8), 1.3, "o"), K2a, kc(C2, 62.25, Wp(C2, 830, 640, 9.8), 1.95, "l"),
    kc(C2, 62.95, Wp(C2, 360, 560, 9.8), 1.7, "io"), kc(C2, 63.8, Wp(C2, 380, 560, 9.8), 1.75, "l"), kc(C2, 65.2, Wp(C2, 1000, 600, 9.8), 1.25, "io"),
    kc(C2, 66.3, Wp(C2, 1040, 600, 9.8), 1.4, "l"), K2z] });
// B2b · 66,95 → 67,55 · o mesmo campo sem o resto do impacto (o motor deixa a imagem 3 % maior depois dele): mergulho na
// poça da frente, que mostra a oficina do pintor. A 1ª chave sobe 0,3 em z para compensar os 3 %.
{
  const de: Cam = [K2z[1], K2z[2], K2z[3] + 0.3];
  S.push({ a: 66.95, b: T3, fade: 0, focus: 9.8, layers: L2(),
    cam: [[66.95, de[0], de[1], de[2], 0, "l"], ...merg(67.0, T3 - U, de, Wp(C2, POCA2.px, POCA2.py, POCA2.d), POCA2.d, POCA2.hp, C3.Hs)] });
}

// =====================================================================================================================
// B3 · 67,55 → 80,35 · «Nuestros pintores lo dejaron dibujado…» o tlacuilo pinta; em «dibujado,» a folha vira a página real
// do Códice Mendoza (64r), legível até «existe.»; «Con el primer cautivo…» o rapaz entra e troca de roupa NO LUGAR: manta em
// «flores.» (recorte real ao lado), «4» dourado EXATO em «cuatro,» (impacto), jaguar em «jaguar.» (recorte real). Mergulho no
// pote de tinta preta → a escola.
// =====================================================================================================================
const BOY3: Fg = { src: "rapaz-tunica", px: 900, py: 792, d: 8.3, hp: 420 };
const T4 = 80.35;
const C4: Cena = { n: "escuela", Hs: 1400 };
const NIN4: Fg = { src: "nino-10", px: 440, py: 806, d: 11.5, hp: 320 };
const TOC4: Fg = { src: "tochtli-18", px: 840, py: 808, d: 11.5, hp: 430 };
const CMC4: Fg = { src: "corte-mechon", px: 1290, py: 808, d: 11.5, hp: 410, flip: true };
{
  const KP = kc(C3, 70.1, Wp(C3, 990, 540, 5.6), 1.2, "io");
  const KB = kc(C3, 76.4, em(C3, BOY3, 0.5, 0.45), 1.75, "io");
  const KJ = kc(C3, 78.95, em(C3, BOY3, 0.3, 0.42), 1.95, "io");
  const KJz = kc(C3, 79.75, em(C3, BOY3, 0.3, 0.42), 2.0, "l");
  const boyX = (t: number) => passo(C3, t, 72.6, 73.5, 750, 0, 7);
  // a folha do jaguar (recorte real) vira janela: o portal fica dentro dela, um pouco à frente
  const FOLHA = doQuadro(1470, 595, 5.5, cam3(KB));
  S.push({ a: T3, b: T4, fade: 0, focus: 8.3, hits: [76.82], atmos: { poeira: 8, seed: 11, raios: { x: 0.1, ang: 16, forca: 0.3 } },
    cam: [kc(C3, T3 - U, [0, 0], 0), kc(C3, 68.5, em(C3, TLA3, 0.45, 0.4), 2.4, "io"), kc(C3, 69.25, em(C3, TLA3, 0.5, 0.42), 2.5, "l"), KP,
      [72.75, KP[1] + 6, KP[2], KP[3] + 0.05, 0, "l"], kc(C3, 73.7, em(C3, BOY3, 0.5, 0.45), 1.6, "io"), kc(C3, 75.6, em(C3, BOY3, 0.45, 0.45), 1.7, "l"),
      KB, [77.9, KB[1], KB[2], KB[3], 0, "l"], KJ, KJz,
      ...merg(79.8, T4 - U, cam3(KJz), FOLHA, 5.5, 165, C4.Hs)],
    layers: [
      FONTE,
      ...cen(C3, true),
      // pintar em dois tempos (pincel no papel / pincel erguido olhando); sem giro nem deslize: a esteira e o códice estão no chão
      fig(C3, TLA3, { life: 0, shadow: false, swap: [[68.9, "tlacuilo-3.png"], [70.2, "tlacuilo-2.png"], [71.4, "tlacuilo-3.png"], [72.6, "tlacuilo-2.png"]], mv: vida(T3, 1) }),
      htmlS((w, h) => <Papel w={w} h={h} s="codex-mendoza-64r" a={69.3} />, 960, 545, 5.6, 600, 860, cam3(KP),
        { from: 69.3, to: 73.3, mv: (t) => ({ dy: 260 * (1 - outC(lin(t, 69.3, 69.75))), dx: -900 * Math.pow(lin(t, 72.9, 73.3), 2), rot: -1.5 + 0.5 * Math.sin(t * 1.3) }) }),
      fig(C3, BOY3, { life: 0.35, from: 72.55, swap: [[75.78, "rapaz-manta.png"], [78.74, "rapaz-jaguar.png"]], mv: boyX }),
      htmlS((w, h) => <Papel w={w} h={h} s="codice-64r-manta" a={75.85} />, 1470, 600, 5.6, 440, 345, cam3(KB), { from: 75.85, to: 78.8 }),
      htmlS((w, h) => <Papel w={w} h={h} s="codice-64r-jaguar" a={78.8} />, 1470, 590, 5.6, 420, 410, cam3(KB), { from: 78.8 }),
      num("4", OURO, 76.82, 560, 245, 190, cam3(KB), 5.6, { to: 78.75 }),
      { html: <Portal w={165 * 1.5} h={165} c={C4} figs={[NIN4, TOC4, CMC4]} t0={79.6} t1={T4 - U} rx={29} ry={42}
        borda="radial-gradient(ellipse, rgba(239,226,194,0) 58%, rgba(239,226,194,.95) 70%, rgba(239,226,194,0) 100%)" />,
        w: 165 * 1.5, h: 165, x: (FOLHA[0] * F) / 5.5, y: (FOLHA[1] * F) / 5.5, d: 5.5, sharp: true, from: 79.6 },
    ] });
}

// =====================================================================================================================
// B4 · 80,35 → 106,0 · a escola dos rapazes ao pôr do sol. «…estaba el pelo.» pousa na mecha comprida (Tochtli, 18);
// «A los diez años…» o menino de 10 e a mechinha na nuca; «se lo cortaba.» o veterano corta a mecha (impacto + lâmina);
// «A los quince…vergüenza.» Tochtli menor (15) encolhido, os do corte olhando; «dieciocho» ele cresce, a mecha até o meio
// das costas; «0» cinza EXATO em «Cero» (impacto).
// =====================================================================================================================
{
  const sT = (t: number) => (t < 89.0 ? 1 : t < 101.94 ? 1 - 0.12 * lin(t, 89.0, 89.3) : 0.88 + 0.12 * outC(lin(t, 101.94, 102.45)));
  const K0 = kc(C4, 104.7, Wp(C4, 795, 520, 11.5), 6.8, "io");
  S.push({ a: T4, b: 106.0, fade: 0, focus: 11.5, hits: [92.84, 104.86], atmos: { poeira: 10, seed: 21 },
    cam: [kc(C4, T4 - U, [0, 0], 0), kc(C4, 81.9, Wp(C4, 700, 570, 11.5), 1.1, "io"), kc(C4, 83.5, em(C4, TOC4, 0.4, 0.3), 2.6, "io"),
      kc(C4, 85.0, em(C4, TOC4, 0.3, 0.32), 7.5, "io"), kc(C4, 85.9, em(C4, TOC4, 0.3, 0.34), 7.6, "l"),
      kc(C4, 86.9, em(C4, NIN4, 0.5, 0.35), 3.6, "io"), kc(C4, 88.2, em(C4, NIN4, 0.5, 0.3), 3.8, "l"),
      kc(C4, 89.5, em(C4, NIN4, 0.47, 0.19), 8.0, "io"), kc(C4, 90.3, em(C4, NIN4, 0.47, 0.2), 8.1, "l"),
      kc(C4, 91.7, em(C4, CMC4, 0.5, 0.35), 3.4, "io"), kc(C4, 92.84, Wp(C4, 1065, 560, 11.5), 4.5, "o"), kc(C4, 93.6, Wp(C4, 1065, 560, 11.5), 4.6, "l"),
      kc(C4, 95.0, Wp(C4, 960, 600, 11.5), 2.6, "io"), kc(C4, 96.3, Wp(C4, 950, 600, 11.5), 2.7, "l"),
      kc(C4, 97.3, Wp(C4, 795, 545, 11.5), 6.8, "io"), kc(C4, 98.4, Wp(C4, 795, 550, 11.5), 6.85, "l"),
      kc(C4, 99.6, Wp(C4, 780, 570, 11.5), 7.0, "io"), kc(C4, 101.5, Wp(C4, 800, 565, 11.5), 7.05, "l"),
      kc(C4, 102.4, Wp(C4, 795, 520, 11.5), 6.8, "io"), kc(C4, 103.5, Wp(C4, 780, 522, 11.5), 7.3, "io"), K0, kc(C4, 106.0, Wp(C4, 795, 520, 11.5), 6.9, "l")],
    layers: [
      FONTE,
      ...cen(C4, true),
      // vida em cena (2º crítico de movimento, 19/12): o menino mostra a mechinha em «aquí» e na vergüenza do outro; o rapaz
      // toca a mecha no «pelo» e no «yo a los quince», olha para trás no «ya daba vergüenza» e no «media espalda»
      fig(C4, NIN4, { life: 0, swap: [[88.4, "nino-10-2.png"], [91.7, "nino-10.png"], [97.4, "nino-10-2.png"], [101.6, "nino-10.png"]], mv: vida(T4, 2) }),
      fig(C4, TOC4, { life: 0, swap: [[84.5, "tochtli-18-3.png"], [86.9, "tochtli-18.png"], [95.2, "tochtli-18-2.png"], [97.4, "tochtli-18.png"],
        [99.2, "tochtli-18-3.png"], [101.6, "tochtli-18.png"], [102.7, "tochtli-18-2.png"], [104.6, "tochtli-18.png"]], mv: soma(vida(T4, 3), (t) => ({ s: sT(t), rot: t > 93.9 && t < 98.2 ? -2.5 * lin(t, 93.9, 94.4) : 0 })) }),
      // o veterano ergue a lâmina → corta → ergue a mecha como troféu
      fig(C4, CMC4, { life: 0, swap: [[90.9, "corte-mechon-0.png"], [92.7, "corte-mechon.png"], [93.15, "corte-mechon-2.png"]], mv: soma(vida(T4, 4), (t) => ({ rot: -2.5 * Math.exp(-Math.pow((t - 92.9) / 0.12, 2)) })) }),
      num("0", CINZA, 104.86, 470, 290, 250, cam3(K0), 9.0),
    ] });
}

// =====================================================================================================================
// B5 · 106,0 → 107,45 · corte seco curto (o velho falando com o frei): «padre,» em 1561. Cenário inteiro, figuras na frente.
// =====================================================================================================================
const C5: Cena = { n: "colegio-1561", Hs: 1400 };
const VIE5: Fg = { src: "viejo-habla", px: 560, py: 880, d: 9.8, hp: 370 };
const SAH5: Fg = { src: "sahagun-escribe-2", px: 960, py: 880, d: 9.8, hp: 380 }; // olhando o velho (Lucas: «expressão fixa»)
S.push({ a: 106.0, b: 107.45, fade: 0, focus: 9.8,
  cam: [kc(C5, 106.0, Wp(C5, 730, 690, 9.8), 2.6, undefined, true), kc(C5, 107.45, Wp(C5, 710, 680, 9.8), 3.0, "l", true)],
  layers: [
    BG("cen-colegio-1561", 10, C5.Hs),
    fig(C5, VIE5, { life: 0, mv: (t) => ({ rot: 1.2 * Math.sin(t * 2.6) + 3 * Math.exp(-Math.pow((t - 106.2) / 0.12, 2)) }) }),
    fig(C5, SAH5, { life: 0.6 }),
  ] });

// =====================================================================================================================
// B6 · 107,45 → 117,62 · de volta, no mercado: Tochtli carregando, a ponta da mecha enroscada nas flechas («flechas.» ele
// puxa a cabeça); sai pela direita; «Los chamacos de trece me lo jalaban…» os meninos puxam a mecha; «¡Conejo, Conejo!»;
// mergulho na água do canal → a margem do lago. Pintura em 1600 (entra por corte seco).
// =====================================================================================================================
const C6: Cena = { n: "mercado-tlatelolco", Hs: 1600 };
const CAR6: Fg = { src: "tochtli-carga", px: 0, py: 840, d: 8.4, hp: 430 };
const carX6 = (t: number) => 600 + 270 * (t - 107.45);
const KID6: Fg = { src: "ninos-jalan", px: 560, py: 842, d: 8.4, hp: 380 };
const T8 = 117.62;
const C8: Cena = { n: "campo-orilla", Hs: 1600 };
const AGUA6 = { px: 1365, py: 880, d: 5.7, hp: 150 }; // coordenador: na água do canal, não no chão
const CUX8: Fg = { src: "capitan-2", px: 520, py: 806, d: 9.8, hp: 450 }; // coordenador: o traje vermelho liso destoava (crítico de fora)
const CAP8: Fg = { src: "capitan-1", px: 300, py: 806, d: 9.8, hp: 440 };
{
  const K6z = kc(C6, 116.95, Wp(C6, 1080, 760, 8.4), 2.2, "io");
  const kidX = (t: number) => 380 + 180 * outC(lin(t, 110.9, 111.7));
  S.push({ a: 107.45, b: T8, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 31 },
    cam: [kc(C6, 107.45, em(C6, at(CAR6, carX6(107.45)), 0.45, 0.2), 4.8), kc(C6, 108.6, em(C6, at(CAR6, carX6(108.6)), 0.4, 0.18), 5.2, "l"),
      kc(C6, 109.5, em(C6, at(CAR6, carX6(109.5)), 0.45, 0.2), 4.9, "l"), kc(C6, 110.9, Wp(C6, 620, 620, 8.4), 1.6, "io"),
      kc(C6, 112.1, em(C6, KID6, 0.45, 0.45), 2.4, "io"), kc(C6, 113.5, em(C6, KID6, 0.5, 0.45), 2.5, "l"),
      kc(C6, 114.3, em(C6, KID6, 0.3, 0.3), 3.3, "io"), kc(C6, 115.5, em(C6, KID6, 0.35, 0.3), 3.4, "l"),
      kc(C6, 116.25, em(C6, KID6, 0.86, 0.25), 3.0, "io"), K6z,
      ...merg(117.0, T8 - U, cam3(K6z), Wp(C6, AGUA6.px, AGUA6.py, AGUA6.d), AGUA6.d, AGUA6.hp, C8.Hs)],
    layers: [
      ...cen(C6),
      fig(C6, CAR6, { life: 0, to: 111.4, semPop: true, swap: alterna(107.45, 111.4, 0.32, "tochtli-carga.png", "tochtli-carga-2.png"), mv: (t) => {
        const m = passo(C6, t, 107.3, 111.4, carX6(107.3), carX6(111.4), 6);
        return { ...m, rot: (m.rot ?? 0) - 7 * Math.exp(-Math.pow((t - 108.95) / 0.1, 2)) + 4 * Math.exp(-Math.pow((t - 109.2) / 0.1, 2)) };
      } }),
      fig(C6, at(KID6, 0), { life: 0, from: 110.8, semPop: true, swap: alterna(112.0, 116.3, 0.45, "ninos-jalan.png", "ninos-jalan-2.png"), mv: (t) => ({ dx: kidX(t) * kp(C6), dy: -Math.abs(Math.sin(t * 9)) * (t > 114.1 && t < 115.1 ? 10 : 3) * kp(C6),
        rot: 1.5 * Math.sin(t * 4.3) }) }),
      portalP(C6, AGUA6.px, AGUA6.py, AGUA6.d, AGUA6.hp, (w, h) => <Portal w={w} h={h} c={C8} figs={[CAP8, CUX8]} t0={116.45} t1={T8 - U} rx={42} ry={24}
        borda="radial-gradient(ellipse, rgba(30,60,70,0) 55%, rgba(30,60,70,.7) 72%, rgba(30,60,70,0) 100%)" />, { from: 116.45 }),
    ] });
}

// =====================================================================================================================
// B7 · 117,62 → FIM · «Y yo iba a la guerra…» a margem do lago: os guerreiros marcham para a direita, Tochtli atrás
// carregando (mantas, flechas, cântaro); «vacías» volta de mãos vazias; a câmera pousa na mecha e segura até o FIM.
// =====================================================================================================================
const CAR8: Fg = { src: "tochtli-carga", px: 0, py: 808, d: 9.8, hp: 410 };
{
  const carX8 = (t: number) => (t < 119.65 ? -120 + 349 * lin(t, 118.2, 119.65) : t < 123.9 ? 229 + 371 * lin(t, 119.65, 123.9) : 600 - 70 * lin(t, 123.9, FIM));
  const C = (t: number) => at(CAR8, carX8(t));
  const VUE = (t: number) => at({ ...CAR8, src: "tochtli-vuelve" }, carX8(t));
  S.push({ a: T8, b: FIM + 0.5, fade: 0, focus: 9.8, atmos: { poeira: 6, seed: 41 },
    cam: [kc(C8, T8 - U, [0, 0], 0), kc(C8, 118.7, Wp(C8, 700, 600, 9.8), 1.0, "io"), kc(C8, 119.65, em(C8, C(119.65), 0.25, 0.32), 3.6, "io"),
      kc(C8, 120.4, em(C8, C(120.4), 0.15, 0.12), 3.9, "io"), kc(C8, 121.05, em(C8, C(121.05), 0.15, 0.52), 3.8, "io"),
      kc(C8, 121.9, Wp(C8, 866, 560, 9.8), 1.3, "io"), kc(C8, 123.2, em(C8, C(123.2), 0.5, 0.4), 2.3, "io"), kc(C8, 123.95, em(C8, C(123.95), 0.55, 0.38), 2.6, "l"),
      kc(C8, 125.0, em(C8, VUE(125.0), 0.68, 0.3), 4.6, "io"), kc(C8, FIM, em(C8, VUE(FIM), 0.68, 0.32), 4.8, "l")],
    layers: [
      ...cen(C8, true),
      fig(C8, at(CUX8, 0), { life: 0, mv: (t) => passo(C8, t, T8, 123.0, 520, 1500, 7) }),
      fig(C8, at(CAP8, 0), { life: 0, mv: (t) => passo(C8, t, T8, 123.0, 300, 1280, 7) }),
      fig(C8, CAR8, { life: 0, from: 118.2, semPop: true, swap: [...alterna(118.2, 123.9, 0.34, "tochtli-carga.png", "tochtli-carga-2.png"), ...alterna(123.9, 126.2, 0.36, "tochtli-vuelve.png", "tochtli-vuelve-2.png")], mv: (t) => ({ ...passo(C8, t, 118.2, 123.9, 0, 0, 6), dx: carX8(t) * kp(C8),
        ...(t >= 123.9 ? passo(C8, t, 123.9, FIM, carX8(123.9), carX8(FIM), 4) : {}) }) }),
    ] });
}

export const SHOTS_B: Shot[] = S;
