// ECA1 · capítulo C do filme inteiro (T_C 126,94 → T_D 207,5) · falas 14–23: a escola, a casa do canto, Yáotl, a queda,
// Xóchitl e o cântaro («El agua lo cura todo, Conejo», o motivo do filme), o pai, a mãe à noite, «no fue mío».
// Montador C, 19/12/2026. Pedido: E/MONTADOR-2.md (+ E/MONTADOR.md); entrega: E/MONTAGEM-c.md. Nenhuma letra na tela.
// Linguagem e ajudantes copiados de filme-b.tsx: posições em px da pintura (1536×1024) de cada cenário; a câmera passa por
// `lim`, que a mantém onde nenhuma beirada de fatia aparece. Hs 1600 = pintura ampliada, só em plano que entra por corte seco.
// Costuras: B → C corte seco (C abre na escola, câmera [0,0,0], ninguém por 0,3 s); C → D mergulho na poça de lama do campo
// (portal com cen-batalha-lodo vazio que enche o quadro em T_D − U; D abre lá com Hs 1400 e câmera [0,0,0]).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FRAME } from "../../ponzi/motor";
import { BG, BGP, F, outC } from "../kit";
import { Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { T_C, T_D, U, q } from "./tempos";

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };

// ---------- cenários ----------
// profundidade das fatias (4º número de cada faixa em prof/<cen>-prof.json)
const DS: Record<string, number[]> = {
  "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0], "campo-orilla": [40, 40, 12.45, 9.99, 6.0], escuela: [40, 31.57, 20.95, 11.77, 6.0],
  "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
  "casa-canto": [40, 40, 18.61, 11.29, 6.0], "casa-noite": [40, 32.23, 21.69, 10.78, 6.0],
};
// bordas das fatias novas do bloco 1 (vertical/fatias.py bordas), até entrarem no bordas.json comum
const BD_C: Record<string, number[]> = {
  "cen-casa-canto-p0": [1, 1, 1, 1], "cen-casa-canto-p1": [0.969, 0.627, 0, 0], "cen-casa-canto-p2": [0.048, 0.463, 0, 0.394], "cen-casa-canto-p3": [0.081, 0.321, 0, 0.547],
  "cen-casa-canto-p4": [0, 0.19, 1, 0.28], "cen-casa-noite-p0": [1, 1, 1, 1], "cen-casa-noite-p1": [0.754, 0.485, 0, 0.328], "cen-casa-noite-p2": [1, 0.664, 0, 0.649],
  "cen-casa-noite-p3": [0.234, 0.852, 0, 0.236], "cen-casa-noite-p4": [0, 0.176, 1, 0.262],
};
const BD = { ...(BORDAS as Record<string, number[]>), ...BD_C };
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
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
const kc = (c: Cena, t: number, p: V2, z: number, e?: Key[5], pl = false, r = 0): Key => { const [x, y] = lim(c, p[0], p[1], z, pl); return [t, x, y, z, r, e]; };
const cam3 = (k: Key): Cam => [k[1], k[2], k[3]];
// z da câmera para ampliar k vezes quem está na profundidade d
const zz = (d: number, k: number) => d * (1 - 1 / k);
// portal mais perto (dp) que o objeto (profundidade d1, centro X em mundo, altura h1 na tela com z = 0), alinhado com ele na pose
// `cam` da câmera: mergulhar num objeto fundo e fora do centro fazia a câmera varrer de lado e as fatias da frente taparem tudo
const alinha = (cam: Cam, X: V2, d1: number, h1: number, dp: number) => {
  const f = (dp - cam[2]) / (d1 - cam[2]);
  return { X: [cam[0] + (X[0] - cam[0]) * f, cam[1] + (X[1] - cam[1]) * f] as V2, h: h1 * (d1 / (d1 - cam[2])) * ((dp - cam[2]) / dp), d: dp };
};
const portalA = (a: { X: V2; h: number; d: number }, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(a.h * 1.5, a.h), w: a.h * 1.5, h: a.h, x: (a.X[0] * F) / a.d, y: (a.X[1] * F) / a.d, d: a.d, sharp: true, ...extra });
// depois de um impacto o motor deixa a imagem 3 % maior até o fim do plano: o plano seguinte (sem o impacto) parte desta z
const sem3 = (k: Key, d: number): Cam => [k[1], k[2], d - (d - k[3]) / 1.03];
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
const em = (c: Cena, f: Fg, fx: number, fy: number, s = 1): V2 => {
  const h = f.hp * s, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number): Fg => ({ ...f, px });
const passo = (c: Cena, t: number, t0: number, t1: number, x0: number, x1: number, amp = 7, freq = 7.5) => {
  const mov = t > t0 && t < t1;
  return { dx: (x0 + (x1 - x0) * lin(t, t0, t1)) * kp(c), dy: mov ? -Math.abs(Math.sin(t * freq)) * amp * kp(c) : 0, rot: mov ? 1.8 * Math.sin(t * freq) : 0 };
};
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (cut: number, k: number) => (t: number): Mv => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
const png = (s: string) => s + ".png";

// ---------- portal: a pintura do cenário seguinte (com quem já estará nele) dentro de um objeto; abre até cobrir tudo em t1.
// porta = recorte retangular (uma porta que se abre); senão elíptico (poça, pele de tambor, fogo).
const Portal: React.FC<{ w: number; h: number; c: Cena; figs: Fg[]; t0: number; t1: number; rx: number; ry: number; borda?: string; porta?: boolean }> =
  ({ w, h, c, figs, t0, t1, rx, ry, borda, porta }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    const ix = (50 - rx) * (1 - g), iy = (50 - ry) * (1 - g);
    const clip = porta ? `inset(${iy}% ${ix}% ${iy}% ${ix}%)` : `ellipse(${RX}% ${RY}% at 50% 50%)`;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        {borda ? <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} /> : null}
        <div style={{ position: "absolute", inset: 0, clipPath: clip, overflow: "hidden" }}>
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
          <div style={{ position: "absolute", inset: 0, opacity: 0.45 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.4), rgba(255,255,255,0) 45%, rgba(120,90,60,.3))" }} />
        </div>
      </div>
    );
  };
const portalP = (c: Cena, px: number, py: number, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, px, py, d);
  return { html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};
// brilho do fogo que pulsa (blend screen) sobre a pintura, na profundidade do fogo
const Brilho: React.FC<{ w: number; h: number; cor: string; k: number }> = ({ w, h, cor, k }) => {
  const NOW = useNow(), f = 0.72 + 0.16 * Math.sin(NOW * 9.3 + k) + 0.12 * Math.sin(NOW * 23.1 + 2 * k);
  return <div style={{ width: w, height: h, borderRadius: "50%", mixBlendMode: "screen", opacity: f, background: `radial-gradient(ellipse, ${cor}, rgba(0,0,0,0) 68%)` }} />;
};
const brilhoP = (c: Cena, px: number, py: number, d: number, wp: number, hp: number, cor: string, k: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, px, py, d), w = wp * kp(c), h = hp * kp(c);
  return { html: <Brilho w={w} h={h} cor={cor} k={k} />, w, h, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};
const S: Shot[] = [];

// tempos (quadro exato) das trocas de plano
const T2 = q(3981);  // 132,70 · porta da escola → casa do canto («casa del canto» 132,74)
const T3 = q(4209);  // 140,30 · pele do tambor → mercado («El peor de todos era Yáotl»)
const T4 = q(4578);  // 152,60 · corte seco a 1561 («¿Que si lo odiaba?» 152,67)
const T5 = q(4678);  // 155,93 · corte seco de volta, na pausa entre «envidiaba,» (fim 155,90) e «que es peor» (155,97, medido no áudio)
const T6 = q(4926);  // 164,20 · corte seco no impacto «caí» (medido no áudio: «Me» 163,96, «caí» 164,20)
const T6b = q(5532); // 184,40 · corte seco curto a 1561, na pausa depois de «a nadie» (o velho sorri do «me sentí capitán»)
const T7 = q(5573);  // 185,77 · corte seco no impacto «capitán» (medido no áudio: 185,78)
const T8 = q(5845);  // 194,83 · casa à noite (a câmera entrou no cabelo da mecha; «Esa noche» 194,82)
const T8b = q(6053); // 201,77 · fim do impacto «gana» (201,13, medido no áudio): o mesmo plano sem os 3 % do impacto, para o mergulho no fogo
const T9 = q(6072);  // 202,40 · fogo → margem do lago («Y la primera vez…» 202,47)

// =====================================================================================================================
// C1 · T_C → T2 · «En la escuela de los muchachos barríamos y cargábamos leña, y al caer la tarde nos mandaban a la casa del
// canto». Corte seco do fim do B: a escola ao pôr do sol, vazia por 0,3 s; Tochtli entra pela direita carregando (dois passos
// alternados) e anda para a porta; a câmera pousa nele, abre para a luz da tarde e mergulha na porta, que se abre na casa do
// canto. Pintura em 1600 (entra por corte seco).
// =====================================================================================================================
const C1: Cena = { n: "escuela", Hs: 1600 };
const CAR1: Fg = { src: "tochtli-carga", px: 0, py: 806, d: 11.5, hp: 435, flip: true };
const carX1 = (t: number) => 1600 - 175 * (t - 127.24);
const PORTA1 = { px: 436, py: 442, d: 31.57, hp: 306 };
// casa do canto (C2) já aqui, porque o portal mostra quem estará nela
const C2: Cena = { n: "casa-canto", Hs: 1400 };
const DC2 = DS["casa-canto"];
// o chão da casa do canto é a fatia p3 até y ≈ 820 (a fatia da frente, p4, começa em 822): todos de pé em p3, acima dela
const MES2: Fg = { src: "mestre-tambor", px: 380, py: 808, d: DC2[3] - 0.15, hp: 440 };
const ROD2: Fg = { src: "roda-danza", px: 1300, py: 732, d: DC2[3] - 0.09, hp: 245 };
const TOC2: Fg = { src: "tochtli-baila", px: 650, py: 810, d: DC2[3] - 0.15, hp: 445 };
const RAP2: Fg = { src: "rapaz-canto", px: 935, py: 806, d: DC2[3] - 0.15, hp: 432 };
{
  const C = (t: number) => at(CAR1, carX1(t));
  const K1 = kc(C1, 131.05, Wp(C1, 560, 470, 31.57), 3.0, "io");
  const P1 = alinha(cam3(K1), Wp(C1, PORTA1.px, PORTA1.py, PORTA1.d), PORTA1.d, PORTA1.hp * kp(C1), 10.6);
  S.push({ a: T_C, b: T2, fade: 0, focus: 11.5, atmos: { poeira: 10, seed: 51, raios: { x: 0.82, ang: -18, forca: 0.32 } },
    cam: [kc(C1, T_C, [0, 0], 0), kc(C1, 127.75, Wp(C1, 1010, 560, 11.77), zz(11.5, 1.15), "io"), kc(C1, 128.7, em(C1, C(128.7), 0.5, 0.5), zz(11.5, 1.4), "io"),
      kc(C1, 129.75, em(C1, C(129.75), 0.5, 0.5), zz(11.5, 1.43), "l"), kc(C1, 130.55, Wp(C1, 860, 450, 20.95), 2.4, "io"), K1, [131.45, K1[1], K1[2], K1[3], 0, "l"],
      ...merg(131.5, T2 - U, cam3(K1), P1.X, P1.d, P1.h, C2.Hs)],
    layers: [
      ...cen(C1),
      fig(C1, CAR1, { life: 0, from: 127.24, semPop: true, swap: alterna(127.24, T2, 0.34, "tochtli-carga.png", "tochtli-carga-2.png"),
        mv: (t) => passo(C1, t, 127.24, T2 + 1, carX1(127.24), carX1(T2 + 1), 6) }),
      portalA(P1, (w, h) => <Portal w={w} h={h} c={C2} figs={[MES2, ROD2, TOC2, RAP2]} t0={131.1} t1={T2 - U} rx={14.2} ry={50} porta />, { from: 131.1 }),
    ] });
}

// =====================================================================================================================
// C2 · T2 → T3 · «…a cantar y a bailar. Yo bailaba peor de lo que peleaba. Que ya es decir.» A casa do canto ao entardecer: o
// mestre bate o tambor (mãos no alto / batendo, no ritmo), a roda dança em uníssono, Tochtli dança errado (dois passos tortos,
// fora do ritmo), o rapaz da direita aponta e cai na risada. A câmera passa pelo mestre em «cantar», pela roda em «bailar»,
// pousa em Tochtli em «Yo bailaba peor» e SEGURA (135,7–138,8: janela da animação pontual). «Que ya es decir»: o rapaz
// dobrado de rir. Mergulho na pele do tambor do mestre → o mercado (com Yáotl e Tochtli lá).
// =====================================================================================================================
const C3: Cena = { n: "mercado-tlatelolco", Hs: 1400 };
const YAO3: Fg = { src: "yaotl-desfila", px: 0, py: 830, d: 8.4, hp: 440 };
const yaoX = (t: number) => 880 - 29.2 * Math.max(0, t - 140.9);
const TOC3: Fg = { src: "tochtli-envidia", px: 1230, py: 834, d: 8.3, hp: 452 };
{
  const pele = em(C2, MES2, 0.76, 0.425); // a pele do tambor (mundo)
  const KS = kc(C2, 135.7, Wp(C2, 680, 600, TOC2.d), zz(TOC2.d, 1.55), "io");
  S.push({ a: T2, b: T3, fade: 0, focus: TOC2.d, atmos: { poeira: 8, seed: 61 },
    cam: [kc(C2, T2 - U, [0, 0], 0), kc(C2, 133.75, em(C2, MES2, 0.55, 0.4), zz(MES2.d, 1.8), "io"), kc(C2, 134.4, em(C2, MES2, 0.57, 0.4), zz(MES2.d, 1.83), "l"),
      kc(C2, 135.0, em(C2, ROD2, 0.5, 0.45), zz(ROD2.d, 1.7), "io"), KS, [138.85, KS[1], KS[2], KS[3], 0, "l"],
      ...merg(139.3, T3 - U, cam3(KS), pele, MES2.d - 0.05, 62, C3.Hs)],
    layers: [
      ...cen(C2, true),
      brilhoP(C2, 415, 528, DC2[2] - 0.1, 170, 140, "rgba(255,170,70,.55)", 1),
      brilhoP(C2, 768, 518, DC2[1] - 0.1, 150, 120, "rgba(255,170,70,.5)", 2),
      // o mestre: mãos no alto → batendo, no ritmo do tambor (o som bate em 0,36 s); para de mãos no alto no mergulho
      fig(C2, MES2, { life: 0, semPop: true, swap: [...alterna(133.0, 139.25, 0.36, "mestre-tambor.png", "mestre-tambor-2.png")], mv: vida(T2, 1) }),
      // a roda, em uníssono (as duas poses mudam pouco: alterna a cada meio segundo)
      fig(C2, ROD2, { life: 0, semPop: true, swap: alterna(133.2, T3, 0.5, "roda-danza.png", "roda-danza-2.png"), mv: (t) => ({ dy: -Math.abs(Math.sin(t * 6.28)) * 4 * kp(C2) }) }),
      // Tochtli: dois passos errados, fora do ritmo, tropeçando (pisa no próprio pé em 136,7)
      fig(C2, TOC2, { life: 0, semPop: true, swap: [[133.4, "tochtli-baila-2.png"], [134.1, "tochtli-baila.png"], [134.55, "tochtli-baila-2.png"], [135.4, "tochtli-baila.png"],
        [135.8, "tochtli-baila-2.png"], [136.35, "tochtli-baila.png"], [136.7, "tochtli-baila-2.png"], [137.45, "tochtli-baila.png"], [137.8, "tochtli-baila-2.png"],
        [138.5, "tochtli-baila.png"], [138.85, "tochtli-baila-2.png"], [139.5, "tochtli-baila.png"]],
        mv: (t) => ({ rot: 3.5 * Math.sin(t * 4.1) - 6 * Math.exp(-Math.pow((t - 136.8) / 0.12, 2)), dx: 10 * Math.sin(t * 2.3) * kp(C2), dy: -Math.abs(Math.sin(t * 5.3)) * 5 * kp(C2) }) }),
      // o rapaz da direita: aponta → ri da dança → aponta em «peleaba» → dobrado de rir em «Que ya es decir»
      fig(C2, RAP2, { life: 0, swap: [[135.6, "rapaz-canto-2.png"], [137.1, "rapaz-canto.png"], [138.25, "rapaz-canto-2.png"]],
        mv: soma(vida(T2, 3), (t) => ({ dy: t > 138.25 ? -Math.abs(Math.sin(t * 11)) * 5 * kp(C2) : 0 })) }),
      portalP(C2, 0, 0, MES2.d - 0.05, 62, (w, h) => <Portal w={w} h={h} c={C3} figs={[at(YAO3, yaoX(T3)), TOC3]} t0={139.05} t1={T3 - U} rx={34} ry={13}
        borda="radial-gradient(ellipse, rgba(230,205,160,0) 55%, rgba(230,205,160,.9) 70%, rgba(230,205,160,0) 100%)" />,
        { x: (pele[0] * F) / (MES2.d - 0.05), y: (pele[1] * F) / (MES2.d - 0.05), from: 139.05 }),
    ] });
}

// =====================================================================================================================
// C3 · T3 → T4 · «El peor de todos era Yáotl. Hijo de un vecino del barrio, dos años más chico que yo. A los dieciséis ya andaba
// por el mercado con su manta de flores, despacito, para que lo vieran.» Yáotl desfila devagar (dois passos alternados) mostrando
// a manta; Tochtli de longe, à direita, olha para ele (braços cruzados → toca a mecha → olha a própria túnica simples).
// =====================================================================================================================
const Y3 = (t: number) => at(YAO3, yaoX(t));
const yaoL = (): Layer => fig(C3, YAO3, { life: 0, semPop: true, swap: alterna(140.7, 162.0, 0.55, "yaotl-desfila.png", "yaotl-desfila-2.png"),
  mv: (t) => ({ dx: yaoX(t) * kp(C3), dy: t > 140.9 ? -Math.abs(Math.sin(t * 5.7)) * 3.5 * kp(C3) : 0, rot: t > 140.9 ? 1.4 * Math.sin(t * 5.7) : 0 }) });
// Tochtli no mercado olha para a esquerda (Yáotl); tochtli-18-3 é de perfil à DIREITA, então essa pose entra virada, numa camada própria
const tocL = (f: Fg, cut: number, k: number, trocas: [number, string][], vira: [number, number] | null, extra: Partial<Layer> = {}): Layer[] => {
  const mv = vida(cut, k);
  if (!vira) return [fig(C3, f, { life: 0, swap: trocas, mv, ...extra })];
  return [fig(C3, f, { life: 0, to: vira[0], mv, ...extra }), fig(C3, { ...f, src: "tochtli-18-3", flip: true }, { life: 0, from: vira[0], to: vira[1], mv }),
    fig(C3, f, { life: 0, from: vira[1], swap: trocas, mv, ...extra })];
};
{
  S.push({ a: T3, b: T4, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 71 },
    cam: [kc(C3, T3 - U, [0, 0], 0), kc(C3, 141.1, em(C3, Y3(141.1), 0.5, 0.45), zz(8.4, 1.35), "io"), kc(C3, 142.6, em(C3, Y3(142.6), 0.47, 0.37), zz(8.4, 1.95), "io"),
      kc(C3, 143.6, em(C3, Y3(143.6), 0.47, 0.37), zz(8.4, 1.98), "l"), kc(C3, 144.65, Wp(C3, 1010, 610, 8.4), zz(8.4, 1.3), "io"), kc(C3, 146.0, Wp(C3, 1000, 610, 8.4), zz(8.4, 1.32), "l"),
      kc(C3, 147.1, Wp(C3, 600, 610, 8.57), zz(8.4, 1.35), "io"), kc(C3, 148.1, Wp(C3, 585, 610, 8.57), zz(8.4, 1.37), "l"),
      kc(C3, 149.45, em(C3, Y3(149.45), 0.5, 0.46), zz(8.4, 1.85), "io"), kc(C3, 150.5, em(C3, Y3(150.5), 0.5, 0.55), zz(8.4, 1.5), "io"),
      kc(C3, 151.85, em(C3, Y3(151.85), 0.45, 0.36), zz(8.4, 1.95), "io"), kc(C3, T4, em(C3, Y3(T4), 0.45, 0.36), zz(8.4, 1.98), "l")],
    layers: [
      ...cen(C3, true),
      yaoL(),
      ...tocL(TOC3, T3, 2, [[150.6, "tochtli-envidia-2.png"]], [144.1, 147.2]),
    ] });
}

// =====================================================================================================================
// C4 · T4 → T5 · corte seco curto a 1561: «¿Que si lo odiaba? No. Lo envidiaba,» o velho encolhe os ombros no «No.» e se
// inclina, confidente, no «Lo envidiaba»; o frei ergue os olhos e fica sério; o escriba levanta a cabeça.
// =====================================================================================================================
const C4: Cena = { n: "colegio-1561", Hs: 1400 };
const VIE4: Fg = { src: "viejo-habla", px: 545, py: 880, d: 9.8, hp: 372 };
const SAH4: Fg = { src: "sahagun-escribe-3", px: 950, py: 880, d: 9.8, hp: 380 };
const ESC4: Fg = { src: "escriba-3", px: 1250, py: 874, d: 9.85, hp: 350 };
{
  const escreve = (amp: number, ate: number) => (t: number): Mv => (t < ate ? { rot: amp * Math.sin(t * 15), dy: -amp * Math.abs(Math.sin(t * 11)) } : {});
  S.push({ a: T4, b: T5, fade: 0, focus: 9.8,
    cam: [kc(C4, T4, Wp(C4, 755, 700, 9.8), zz(9.8, 1.7), undefined, true), kc(C4, 154.2, Wp(C4, 735, 700, 9.8), zz(9.8, 1.78), "l", true),
      kc(C4, 155.1, em(C4, VIE4, 0.6, 0.36), zz(9.8, 2.4), "io", true), kc(C4, T5, em(C4, VIE4, 0.6, 0.36), zz(9.8, 2.45), "l", true)],
    layers: [
      BG("cen-colegio-1561", 10, C4.Hs),
      fig(C4, ESC4, { life: 0.4, swap: [[154.2, "escriba-2.png"]], mv: escreve(1.0, 154.15) }),
      fig(C4, SAH4, { life: 0.4, swap: [[153.4, "sahagun-escribe-2.png"], [155.3, "sahagun-escribe-4.png"]], mv: escreve(1.3, 153.35) }),
      // «¿Que si lo odiaba?» 152,86 · «No.» 154,12 (encolhe os ombros) · «Lo envidiaba,» 155,09 (inclina-se, confidente)
      fig(C4, VIE4, { life: 0, swap: [[154.1, "viejo-encoge.png"], [155.05, "viejo-inclina.png"]],
        mv: (t) => ({ rot: 1.2 * Math.sin(t * 2.6), dy: -10 * kp(C4) * Math.exp(-Math.pow((t - 154.22) / 0.12, 2)) }) }),
    ] });
}

// =====================================================================================================================
// C5 · T5 → T6 · de volta ao mercado: «…que es peor, porque eso no se le puede decir a nadie.» Tochtli perto, braços cruzados →
// olha a própria túnica. «Un día, corriendo detrás de los chamacos que me jalaban el pelo…» a câmera vira para a esquerda e
// corre atrás dos meninos que fogem para a direita (a câmera é ele correndo). Corte seco no impacto «caí».
// =====================================================================================================================
const KID5: Fg = { src: "ninos-huyen", px: 0, py: 832, d: 8.4, hp: 330 };
const kidX5 = (t: number) => 230 + 225 * (t - 159.55);
{
  const K = (t: number) => at(KID5, kidX5(t));
  const sac = (t: number, k: number) => 7 * Math.sin(t * 13 + k); // a câmera que corre treme
  const ck = (t: number, fx: number, z: number, e: Key[5]) => { const p = em(C3, K(t), fx, 0.45); return kc(C3, t, [p[0] + sac(t, 1), p[1] + sac(t, 2) - 8], z, e); };
  S.push({ a: T5, b: T6, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 81 },
    cam: [kc(C3, T5, em(C3, TOC3, 0.42, 0.28), zz(8.3, 2.6)), kc(C3, 157.2, em(C3, TOC3, 0.43, 0.29), zz(8.3, 2.65), "l"), kc(C3, 159.0, em(C3, TOC3, 0.45, 0.3), zz(8.3, 2.45), "io"),
      kc(C3, 159.75, Wp(C3, 420, 640, 8.57), 1.5, "io"), ck(160.35, 0.45, 1.9, "io"), ck(160.9, 0.5, 2.0, "l"), ck(161.45, 0.5, 2.05, "l"),
      ck(162.0, 0.52, 2.1, "l"), ck(162.55, 0.5, 2.15, "l"), ck(163.1, 0.52, 2.2, "l"), ck(163.6, 0.55, 2.3, "l"), ck(T6, 0.62, 2.45, "l")],
    layers: [
      ...cen(C3, true),
      ...tocL(TOC3, T5, 4, [[156.9, "tochtli-envidia-2.png"]], null, { to: 159.66 }),
      fig(C3, KID5, { life: 0, from: 159.4, semPop: true, swap: alterna(159.4, T6, 0.16, "ninos-huyen.png", "ninos-huyen-2.png"),
        mv: (t) => passo(C3, t, 159.4, T6 + 0.2, kidX5(159.4), kidX5(T6 + 0.2), 11, 19.6) }),
    ] });
}

// =====================================================================================================================
// C6 · T6 → T7 · «…me caí sobre las piedras del mercado. Me abrí toda la rodilla.» Corte seco no impacto: Tochtli no chão, as
// mãos no joelho (a câmera chega torta e assenta); olha para cima. «Una muchacha que vendía flores…» a câmera vai às flores das
// bancas da esquerda e volta: Xóchitl ajoelhada derramando a água do cântaro no joelho dele (despeja / ergue os olhos e sorri, alternando).
// «El agua lo cura todo, Conejo»: a câmera POUSA no par e segura 3 s. Ele, encantado; «ese día me sentí…» a câmera sobe ao
// céu do mercado. Pintura em 1600 (entra por corte seco). [foto antiga sugerida: 171,1–173,4, «me lavó la herida… cántaro»]
// =====================================================================================================================
const C6: Cena = { n: "mercado-tlatelolco", Hs: 1600 };
const CAI6: Fg = { src: "tochtli-caido", px: 900, py: 838, d: 8.4, hp: 292 };
const LAV6: Fg = { src: "lava-rodilla", px: 967, py: 838, d: 8.4, hp: 292 };
const KID6: Fg = { src: "ninos-huyen-2", px: 0, py: 832, d: 8.4, hp: 330 };
{
  S.push({ a: T6, b: T6b, fade: 0, focus: 8.4, hits: [T6], atmos: { poeira: 8, seed: 91 },
    cam: [kc(C6, T6, em(C6, CAI6, 0.42, 0.42), zz(8.4, 1.7), undefined, false, 7), kc(C6, 164.45, em(C6, CAI6, 0.42, 0.45), zz(8.4, 1.56), "o"),
      kc(C6, 165.5, Wp(C6, 880, 640, 8.57), zz(8.4, 1.25), "io"), kc(C6, 166.55, em(C6, CAI6, 0.46, 0.48), zz(8.4, 1.85), "io"), kc(C6, 167.2, em(C6, CAI6, 0.46, 0.48), zz(8.4, 1.88), "l"),
      kc(C6, 167.75, em(C6, CAI6, 0.32, 0.32), zz(8.4, 1.9), "io"), kc(C6, 168.95, Wp(C6, 250, 560, 8.57), zz(8.4, 1.9), "io"), kc(C6, 169.75, Wp(C6, 240, 565, 8.57), zz(8.4, 1.93), "l"),
      kc(C6, 170.5, em(C6, LAV6, 0.45, 0.45), zz(8.4, 1.6), "io"), kc(C6, 172.3, em(C6, LAV6, 0.46, 0.47), zz(8.4, 1.66), "l"),
      kc(C6, 173.8, em(C6, LAV6, 0.72, 0.3), zz(8.4, 2.2), "io"), kc(C6, 175.6, em(C6, LAV6, 0.71, 0.31), zz(8.4, 2.25), "l"),
      kc(C6, 176.45, em(C6, LAV6, 0.48, 0.55), zz(8.4, 1.85), "io"), kc(C6, 177.4, em(C6, LAV6, 0.5, 0.42), zz(8.4, 1.65), "io"),
      kc(C6, 180.45, em(C6, LAV6, 0.5, 0.42), zz(8.4, 1.65), "l"), kc(C6, 183.3, em(C6, LAV6, 0.26, 0.3), zz(8.4, 2.3), "io"),
      kc(C6, T6b, em(C6, LAV6, 0.25, 0.29), zz(8.4, 2.45), "l")],
    layers: [
      ...cen(C6),
      fig(C6, KID6, { life: 0, to: 164.9, semPop: true, swap: alterna(T6, 164.9, 0.16, "ninos-huyen-2.png", "ninos-huyen.png"),
        mv: (t) => passo(C6, t, T6 - 0.1, 164.9, 1180, 1620, 11, 19.6) }),
      fig(C6, CAI6, { life: 0, to: 169.0, swap: [[167.3, "tochtli-caido-2.png"]],
        mv: soma(vida(T6 + 0.4, 5), (t) => ({ dy: -14 * kp(C6) * Math.sin(Math.PI * lin(t, T6, T6 + 0.18)), rot: 2 * Math.exp(-Math.pow((t - 166.3) / 0.25, 2)) })) }),
      // despeja (base) / ergue os olhos e sorri (-2), alternando; -3 em «Conejo»: ele encantado, ela pousou o cântaro
      fig(C6, LAV6, { life: 0, from: 169.0, swap: [[172.9, "lava-rodilla-2.png"], [175.5, "lava-rodilla.png"], [177.6, "lava-rodilla-2.png"], [180.45, "lava-rodilla-3.png"]],
        mv: vida(169.0, 6) }),
    ] });
}

// =====================================================================================================================
// C6b · T6b → T7 · corte seco curto a 1561 no «ese día me sentí…»: o velho sorri da lembrança (ri de si em «sentí»), o frei
// escuta de olhos erguidos. Volta por corte seco no impacto «capitán».
// =====================================================================================================================
{
  S.push({ a: T6b, b: T7, fade: 0, focus: 9.8,
    cam: [kc(C4, T6b, Wp(C4, 700, 650, 9.8), zz(9.8, 2.05), undefined, true), kc(C4, T7, Wp(C4, 690, 648, 9.8), zz(9.8, 2.15), "l", true)],
    layers: [
      BG("cen-colegio-1561", 10, C4.Hs),
      fig(C4, { ...SAH4, src: "sahagun-escribe-2" }, { life: 0.4 }),
      fig(C4, VIE4, { life: 0, swap: [[185.0, "viejo-rie.png"]], mv: (t) => ({ rot: 1.2 * Math.sin(t * 2.6), dy: -8 * kp(C4) * Math.exp(-Math.pow((t - 185.1) / 0.12, 2)) }) }),
    ] });
}

// =====================================================================================================================
// C7 · T7 → T8 · corte seco no impacto «capitán»: Tochtli de punho erguido contra a pirâmide. «Su padre no pensaba igual» o pai
// (manto ocre) aponta para ele, Xóchitl de cabeça baixa com o cântaro; Tochtli, de braços cruzados, escuta «sin bajar la voz»;
// «Mi hija no se casa con un mechón» (impacto): Tochtli leva a mão à mecha; o pai puxa a filha pelo pulso. A câmera se joga no
// cabelo da mecha e corta seco para a casa à noite (escuro com escuro, como a nuca do velho no fim do A).
// =====================================================================================================================
const TOC7: Fg = { src: "tochtli-capitan-2", px: 1080, py: 834, d: 8.4, hp: 450 };
const PAD7: Fg = { src: "padre-hija", px: 430, py: 800, d: 8.4, hp: 418 };
{
  const T18: Fg = { ...TOC7, src: "tochtli-18-3", flip: true };
  const mv7 = soma(vida(T7, 8), (t) => ({ dy: -16 * kp(C6) * Math.sin(Math.PI * lin(t, T7, T7 + 0.22)) }));
  S.push({ a: T7, b: T8, fade: 0, focus: 8.4, hits: [T7, 193.4], atmos: { poeira: 8, seed: 101 },
    cam: [kc(C6, T7, em(C6, TOC7, 0.5, 0.52), zz(8.4, 1.35)), kc(C6, 186.4, em(C6, TOC7, 0.5, 0.48), zz(8.4, 1.42), "o"), kc(C6, 187.1, em(C6, TOC7, 0.5, 0.47), zz(8.4, 1.44), "l"),
      kc(C6, 188.05, em(C6, PAD7, 0.4, 0.4), zz(8.4, 1.5), "io"), kc(C6, 189.4, em(C6, PAD7, 0.42, 0.4), zz(8.4, 1.52), "l"),
      kc(C6, 190.05, em(C6, TOC7, 0.48, 0.3), zz(8.4, 1.9), "io"), kc(C6, 191.05, em(C6, TOC7, 0.48, 0.31), zz(8.4, 1.93), "l"),
      kc(C6, 191.95, Wp(C6, 715, 640, 8.57), zz(8.4, 1.05), "io"), kc(C6, 193.95, Wp(C6, 710, 640, 8.57), zz(8.4, 1.07), "l"),
      kc(C6, 194.4, em(C6, T18, 0.42, 0.17), 5.6, "i"), kc(C6, T8, em(C6, T18, 0.42, 0.17), 8.15, "i")],
    layers: [
      ...cen(C6),
      fig(C6, PAD7, { life: 0, swap: [[193.8, "padre-hija-2.png"]],
        mv: soma(vida(T7, 7), (t) => ({ dx: -22 * kp(C6) * outC(lin(t, 193.8, 194.6)), rot: 2.5 * Math.exp(-Math.pow((t - 192.0) / 0.15, 2)) })) }),
      fig(C6, TOC7, { life: 0, to: 193.45, swap: [[187.6, "tochtli-capitan.png"], [189.7, "tochtli-envidia.png"]], mv: mv7 }),
      fig(C6, T18, { life: 0, from: 193.45, mv: mv7 }),
    ] });
}
// =====================================================================================================================
// C8 · T8 → T9 · «Esa noche le pedí a mi madre que me lo cortara. No quiso. Me dijo que el mechón no se corta. Se gana.» A casa
// de adobe à noite, o fogo baixo; Tochtli ajoelhado pede de mãos abertas, a mãe de braços cruzados; «No quiso» ela nega com a
// mão; «el mechón no se corta» ela se inclina e pega a mecha dele, terna e firme; «Se gana» (impacto). Depois do impacto, o mesmo
// plano sem os 3 %: a câmera mergulha no fogo, que se abre na margem do lago de manhã. Pintura em 1400.
// =====================================================================================================================
const C8: Cena = { n: "casa-noite", Hs: 1400 };
const DC8 = DS["casa-noite"];
const MH8: Fg = { src: "madre-hijo-3", px: 545, py: 808, d: DC8[3] - 0.15, hp: 460 };
const FOGO8 = { px: 208, py: 522, d: DC8[2] - 0.1, hp: 92 };
const C9: Cena = { n: "campo-orilla", Hs: 1400 };
const TG9: Fg = { src: "tochtli-guerra-2", px: 610, py: 800, d: 9.8, hp: 432 };
const CP19: Fg = { src: "capitan-1", px: 930, py: 712, d: 12.3, hp: 225 };
const CP39: Fg = { src: "capitan-3", px: 1105, py: 716, d: 12.3, hp: 222, flip: true };
{
  const L8 = (): Layer[] => [
    ...cen(C8),
    brilhoP(C8, 208, 520, FOGO8.d, 330, 260, "rgba(255,150,60,.6)", 3),
    fig(C8, MH8, { life: 0, swap: [[197.55, "madre-hijo.png"], [199.35, "madre-hijo-2.png"]],
      mv: soma(vida(T8, 9), (t) => ({ rot: 1.5 * Math.exp(-Math.pow((t - 197.75) / 0.15, 2)) })) }),
  ];
  const K8 = kc(C8, T8b, em(C8, MH8, 0.36, 0.32), zz(MH8.d, 2.0), "l");
  S.push({ a: T8, b: T8b, fade: 0, focus: MH8.d, hits: [201.13], atmos: { poeira: 5, seed: 111 }, layers: L8(),
    cam: [kc(C8, T8, Wp(C8, 300, 560, DC8[2]), zz(DC8[2], 1.15)), kc(C8, 195.4, Wp(C8, 330, 580, DC8[2]), zz(DC8[2], 1.17), "l"),
      kc(C8, 196.25, em(C8, MH8, 0.64, 0.45), zz(MH8.d, 1.7), "io"), kc(C8, 197.3, em(C8, MH8, 0.64, 0.45), zz(MH8.d, 1.72), "l"),
      kc(C8, 197.85, em(C8, MH8, 0.24, 0.3), zz(MH8.d, 1.9), "io"), kc(C8, 198.95, em(C8, MH8, 0.25, 0.3), zz(MH8.d, 1.92), "l"),
      kc(C8, 199.75, em(C8, MH8, 0.45, 0.3), zz(MH8.d, 2.1), "io"), K8] });
  const de = sem3(K8, MH8.d);
  const P8 = alinha(de, Wp(C8, FOGO8.px, FOGO8.py, FOGO8.d), FOGO8.d, FOGO8.hp * kp(C8), 10.5);
  S.push({ a: T8b, b: T9, fade: 0, focus: MH8.d, atmos: { poeira: 5, seed: 111 },
    layers: [...L8(), portalA(P8, (w, h) => <Portal w={w} h={h} c={C9} figs={[TG9, CP19, CP39]} t0={201.6} t1={T9 - U} rx={30} ry={38}
      borda="radial-gradient(ellipse, rgba(255,160,60,0) 50%, rgba(255,150,50,.9) 68%, rgba(255,120,40,0) 100%)" />, { from: 201.6 })],
    cam: [[T8b, de[0], de[1], de[2], 0, "l"], ...merg(T8b + 0.05, T9 - U, de, P8.X, P8.d, P8.h, C9.Hs)] });
}

// =====================================================================================================================
// C9 · T9 → T_D · «Y la primera vez que agarré a un hombre en la guerra, no fue mío.» A margem do lago de manhã: Tochtli de colete
// de algodão e macana, firme e com medo; ao fundo dois capitães gritam ordens. Em «guerra» ele arranca para a direita; no silêncio
// depois de «mío» a câmera desce à poça de lama da frente e mergulha nela → o campo de lama de Huexotzinco (capítulo D).
// =====================================================================================================================
const POCA9 = { px: 1192, py: 852, d: 5.8, hp: 112 };
{
  const tgX = (t: number) => (t < 204.55 ? 0 : t < 206.15 ? 45 * outC(lin(t, 204.55, 204.95)) : 45 + 700 * Math.pow(lin(t, 206.15, 207.0), 1.6));
  const KZ = kc(C9, 206.6, Wp(C9, 1120, 770, 6.0), 1.9, "io");
  S.push({ a: T9, b: T_D, fade: 0, focus: 9.8, atmos: { poeira: 6, seed: 121 },
    cam: [kc(C9, T9 - U, [0, 0], 0), kc(C9, 203.3, em(C9, TG9, 0.5, 0.42), zz(9.8, 1.6), "io"), kc(C9, 204.2, em(C9, TG9, 0.5, 0.42), zz(9.8, 1.63), "l"),
      kc(C9, 204.95, em(C9, at(TG9, TG9.px + 45), 0.55, 0.33), zz(9.8, 2.1), "io"), kc(C9, 205.95, em(C9, at(TG9, TG9.px + 45), 0.55, 0.34), zz(9.8, 2.13), "l"), KZ,
      ...merg(206.65, T_D - U, cam3(KZ), Wp(C9, POCA9.px, POCA9.py, POCA9.d), POCA9.d, POCA9.hp, 1400)],
    layers: [
      ...cen(C9, true),
      fig(C9, CP19, { life: 0, swap: [[203.25, "capitan-1-2.png"], [204.9, "capitan-1.png"], [206.3, "capitan-1-2.png"]], mv: vida(T9, 10) }),
      fig(C9, CP39, { life: 0, swap: [[203.9, "capitan-3-2.png"], [205.6, "capitan-3.png"]], mv: vida(T9, 11) }),
      // firme (macana no peito) → arranca em «guerra» (corrida) e, no silêncio, sai correndo (as duas poses alternam)
      fig(C9, TG9, { life: 0, to: 207.2, semPop: true, swap: [[204.55, "tochtli-guerra.png"], ...alterna(206.15, 207.2, 0.14, "tochtli-guerra-2.png", "tochtli-guerra.png")],
        mv: soma(vida(T9, 12), (t) => ({ dx: tgX(t) * kp(C9), dy: t > 206.15 ? -Math.abs(Math.sin(t * 22)) * 8 * kp(C9) : 0 })) }),
      portalP(C9, POCA9.px, POCA9.py, POCA9.d, POCA9.hp, (w, h) => <Portal w={w} h={h} c={{ n: "batalha-lodo", Hs: 1400 }} figs={[]} t0={206.5} t1={T_D - U} rx={33} ry={22}
        borda="radial-gradient(ellipse, rgba(50,38,26,0) 55%, rgba(58,42,28,.85) 70%, rgba(58,42,28,0) 100%)" />, { from: 206.5 }),
    ] });
}

export const SHOTS_C: Shot[] = S;
