// Trecho 3 da abertura do ep. 4 («What If You Were Born With Infinite IQ?»), 43,30 → 63,97 s: a regra do episódio, o
// cartão do título e o primeiro mergulho de idade (do berçário para casa, dia 10).
//   S1  43,30 → 45,90  plano fechadíssimo do bebê com a mamadeira; «IQ ∞» no canto do olho + impacto em «infinite»
//   S2  45,90 → 52,76  o berçário: o olhar do QI põe anéis no relógio, na porta e na enfermeira, cada um ganha um «?»;
//                      em «nothing» os «?» pulsam + «0 FACTS» (impacto); em «It means…» os «?» viram achados um por vez;
//                      em «anything» a câmera dá um soco para dentro (sem impacto: o do título vem 1 s depois)
//   S4  52,76 → 55,00  corte seco no impacto do título: o bebê no berço, de cima; o quarto de casa aparece no olho dele e
//                      a câmera mergulha (contador DAY 1 → 10)
//   Q1  55,00 → 59,55  o quarto, de dia: o bebê na cadeirinha; em «rattle» troca seca para a pose com o chocalho; depois de
//                      «once,» UMA sacudida seca com arco ciano
//   Q2  59,55 → 60,90  raio-X do chocalho: 6 BEADS, HOLLOW, THAT'S IT. (impacto em «completely»)
//   Q3  60,90 → 62,60  o chocalho largado no tapete, o bebê atrás olhando para o outro lado
//   Q4  62,60 → 63,97  a mãe ajoelhada guarda o chocalho na caixa; a câmera fecha na caixa e a amostra acaba no empurrão
// Impactos: 44,48 · 49,58 · 52,76 · 60,22 (nunca dois a menos de 2 s; depois do do título, aposImpacto antes do mergulho).
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { CIANO, F, K, TOM, aposImpacto, mergulho, outC } from "../kit";
import { H, PX, Wp, boneco, face, lin, pt, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "./dia";
import { cen, fat } from "./comum";
import { Inf } from "./t1";

// ---------- ajudantes ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// câmera centrada no ponto (px, py) da foto, ampliação m da fatia d
const kf = (t: number, px: number, py: number, d: number, m: number, e?: Key[5], r = 0): Key => kam(t, Wp(px, py, d), d, m, [0, 0], r, e);
// recorte posto pela tela: altura Hs (px, câmera em z = 0), o ponto ipt da imagem no ponto s da tela (desvio do centro)
type Pl = { src: string; iw: number; ih: number; d: number; Hs: number; c: V2 };
const pl = (src: string, iw: number, ih: number, d: number, Hs: number, ipt: V2, s: V2): Pl => {
  const k = Hs / ih;
  return { src, iw, ih, d, Hs, c: [s[0] - (ipt[0] - iw / 2) * k, s[1] - (ipt[1] - ih / 2) * k] };
};
const plL = (p: Pl, extra: Partial<Layer> = {}): Layer => ({ src: p.src + ".png", x: p.c[0], y: p.c[1], h: p.Hs, d: p.d, ...extra });
const isc = (p: Pl, ix: number, iy: number): V2 => { const k = p.Hs / p.ih; return [p.c[0] + (ix - p.iw / 2) * k, p.c[1] + (iy - p.ih / 2) * k]; };
const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F]; // ponto da tela (z = 0) → mundo na profundidade d
const ip = (p: Pl, ix: number, iy: number, d = p.d): V2 => mundo(isc(p, ix, iy), d);

// rótulo do olhar (amarelo Anton) que entra seco e pulsa nos instantes `pulsos`
const Lbl: React.FC<{ txt: string; px: number; from: number; pulsos: number[] }> = ({ txt, px, from, pulsos }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  let s = 0.86 + 0.14 * outC(q);
  for (const p of pulsos) if (NOW >= p) s += 0.42 * Math.exp(-(NOW - p) / 0.13);
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${s})`, ...rotuloCss(px) }}>{txt}</div>;
};
const lbl = (txt: string, p: V2, d: number, tam: number, from: number, to?: number, pulsos: number[] = []): Layer =>
  H((w, h) => <div style={{ position: "relative", width: w, height: h }}><Lbl txt={txt} px={(tam * F) / d} from={from} pulsos={pulsos} /></div>,
    p[0], p[1], d, txt.length * 0.5 * tam + tam, tam * 1.6, { from, to });

// arcos de movimento da sacudida: dois pares de arcos ciano em volta da cabeça do chocalho, desenhados em 0,08 s e apagados
// em 0,45 s. s = lado da caixa (px autorados)
const Arcos: React.FC<{ s: number; from: number }> = ({ s, from }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.08)), o = 1 - lin(NOW, from + 0.25, from + 0.45);
  if (NOW < from || o <= 0) return null;
  const c = s / 2, esp = s * 0.024, rad = (a: number) => (a * Math.PI) / 180;
  const arc = (r: number, a0: number, a1: number) =>
    `M ${c + r * Math.cos(rad(a0))} ${c + r * Math.sin(rad(a0))} A ${r} ${r} 0 0 1 ${c + r * Math.cos(rad(a1))} ${c + r * Math.sin(rad(a1))}`;
  return (
    <svg width={s} height={s} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o,
      filter: `drop-shadow(0 0 ${(esp * 1.3).toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(esp * 4).toFixed(1)}px rgba(63,230,255,.4))` }}>
      {[0.62, 0.88].flatMap((k) => [arc(c * k, -48, 48), arc(c * k, 132, 228)]).map((d, i) => (
        <path key={i} d={d} stroke={CIANO} strokeWidth={esp} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      ))}
    </svg>
  );
};

// o chocalho com o miolo do anel vazado (no recorte ele ficou cinza opaco): máscara elíptica no furo (142, 785) da imagem 296×886
const ChocalhoVazado: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 886, m = `radial-gradient(ellipse ${(63 * k).toFixed(1)}px ${(67 * k).toFixed(1)}px at ${(142 * k).toFixed(1)}px ${(785 * k).toFixed(1)}px, transparent 97%, #000 100%)`;
  return <Img src={staticFile("quiet/e4-chocalho.png")} maxRetries={10} style={{ width: w, height: h, display: "block", WebkitMaskImage: m, maskImage: m }} />;
};
// O quarto de casa DENTRO do olho: a foto recortada numa elipse do tamanho do branco do olho (fx, fy = fração da caixa);
// durante o mergulho a elipse cresce até 72 % (cobre os cantos) exatamente em t1, quando o plano seguinte (a mesma foto com
// a câmera em [0, 0], z 0) assume. Substitui o `reflexo` de pecas.tsx aqui: a máscara em degradê dele saía como um
// retângulo duro em cima do olho (quadros 1612 e 1630 de 10/12).
const Janela: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; t1: number; fx: number; fy: number }> = ({ bg, w, h, from, t0, t1, fx, fy }) => {
  // a: a elipse cresce do branco do olho até a elipse inscrita na caixa (forma de olho, nunca retângulo); b: só nos últimos
  // 0,15 s, quando a caixa já passa do quadro, ela vai a 72 % e cobre os cantos
  const NOW = useNow(), a = lin(NOW, t0, t1 - 0.15), b = lin(NOW, t1 - 0.15, t1), ent = lin(NOW, from, from + 0.25);
  const rx = 50 * (fx + (1 - fx) * a) + 22 * b, ry = 50 * (fy + (1 - fy) * a) + 22 * b, clip = `ellipse(${rx.toFixed(2)}% ${ry.toFixed(2)}% at 50% 52%)`;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", clipPath: clip, WebkitClipPath: clip, opacity: Math.min(1, ent * (0.82 + 0.18 * a + b)) }}>
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10}
        style={{ width: w, height: h, display: "block", filter: b >= 1 ? undefined : `brightness(${(1 + 0.18 * (1 - a)).toFixed(3)}) saturate(${(1 + 0.2 * (1 - a)).toFixed(3)})` }} />
    </div>
  );
};
const janela = (bg: string, p: V2, d: number, hp: number, from: number, t0: number, t1: number, fx: number, fy: number): Layer =>
  ({ html: <Janela bg={bg} w={hp * 1.5} h={hp} from={from} t0={t0} t1={t1} fx={fx} fy={fy} />, w: hp * 1.5, h: hp,
    x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, from });
// sombra mole de um objeto deitado
const SombraMole: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse, rgba(24,14,6,.55), rgba(24,14,6,.22) 45%, rgba(24,14,6,0) 70%)" }} />
);

// ---------- cenários e quem está neles ----------
const BERC = "e4-cen-bercario", QUARTO = "e4-cen-quarto";
const DN = 3.5; // planos fechados: o recorte fica na frente de todas as fatias do cenário (que vira fundo desfocado)

// ===== S1 · 43,30 → 45,90 · «You were born with infinite IQ.» =====
const T0 = 43.3, HIT1 = 44.48, C1 = 45.9;
const MAM = pl("e4-bebe-mamadeira", 833, 917, DN, 1100, [300, 250], [0, 0]);
const OLHO1 = ip(MAM, 345, 203); // o olho da direita (a medida automática errou o 2º olho deste recorte)
const s1: Shot = { a: T0, b: C1, fade: 0, hits: [HIT1], tone: TOM, focus: DN,
  // o mesmo «IQ ∞» do reflexo no vidro (trecho 1), com o ∞ grande: brilho no olho + o número ao lado
  layers: [...cen(BERC), plL(MAM), olho(OLHO1, DN, "", HIT1, C1 + 0.3, { tam: 16 }),
    H((w, h) => <Inf w={w} h={h} from={HIT1} />, OLHO1[0] + 16 * 2.35, OLHO1[1] - 16 * 0.55, DN - 0.001, 16 * 3.2, 16 * 1.5, { from: HIT1, to: C1 + 0.3 })],
  cam: [kam(T0, ip(MAM, 300, 250), DN, 2.0), kam(44.4, ip(MAM, 318, 238), DN, 2.15, [0, 0], 0, "io"),
    kam(46.1, ip(MAM, 342, 226), DN, 2.42, [0, 0], 0, "l")] };

// ===== S2 · 45,90 → 52,76 · o olhar do QI tenta nomear o berçário =====
// Berçário fatiado (distâncias em ./comum: p0 parede do fundo, balcão, relógio, porta · p1 janela da esquerda, berços do
// fundo e o chão de py ≈ 395–635, onde a enfermeira pisa). Câmera: alvo e ampliação na fatia da enfermeira. A parede do
// fundo cresce menos que ela e o relógio (py 58) fica acima do quadro; subir a câmera até ele mostra o preenchimento
// borrado da p0. Por isso o 1º anel é a janela escura da esquerda (p1): «?» → «NIGHT» (janela preta + abajur aceso).
const dW = fat(BERC, 0) - 0.1, dEnf = fat(BERC, 1) - 0.05, dLbl = dEnf - 0.03;
const LUZ_B: Luz = { ang: 30, comp: 0.22, forca: 0.32 }; // luzes do teto à esquerda: sombra para a direita
const [EX, EY] = Wp(872, 393, dEnf), EH = alt(262, dEnf);
const EC = face("e4-enf-anda", EX, EH, EY); // cabeça da enfermeira
const JANELA = Wp(222, 165, dLbl), PORTA = Wp(1032, 232, dW);
const NOTHING = 49.58, MEANS = 50.68, CAN = 51.06, OUT = 51.44, ANY = 51.78, TIT = 52.759;
// O plano aberto é cortado em dois por um plano fechado de «você» em «you know nothing» (crítico de 10/12: 6 s do mesmo
// plano sem o protagonista era a parte mais parada da amostra). A câmera do aberto é a mesma nas duas metades.
const CUT_A = 48.9, CUT_B = 50.5;
const s2: Shot = { a: C1, b: TIT, tone: TOM, focus: dEnf,
  layers: [...cen(BERC),
    ...boneco("e4-enf-anda", EX, EY, dEnf, EH, { luz: LUZ_B }),
    // os anéis: janela («doesn't»), porta («know»), enfermeira («four»)
    anel(JANELA, dLbl, alt(78, dLbl), 46.26, undefined, TIT + 0.2),
    anel(PORTA, dW, alt(98, dW), 46.86, undefined, TIT + 0.2),
    anel(EC, dEnf - 0.02, alt(40, dEnf), 48.12, undefined, TIT + 0.2),
    // um «?» amarelo em cada
    lbl("?", Wp(330, 128, dLbl), dLbl, alt(46, dLbl), 46.51, MEANS),
    lbl("?", Wp(1162, 168, dW), dW, alt(46, dW), 47.11, CAN),
    lbl("?", [EC[0] - alt(66, dEnf), EC[1] - alt(12, dEnf)], dEnf - 0.02, alt(46, dEnf), 48.37, OUT),
    // os achados, um por vez, deduzidos do que se vê
    lbl("NIGHT", Wp(362, 165, dLbl), dLbl, alt(40, dLbl), MEANS, TIT + 0.2),
    lbl("EXIT", Wp(1180, 232, dW), dW, alt(44, dW), CAN, TIT + 0.2),
    lbl("FOOD", [EC[0] - alt(82, dEnf), EC[1] - alt(12, dEnf)], dEnf - 0.02, alt(40, dEnf), OUT, TIT + 0.2)],
  // a janela, a enfermeira e a porta ficam no quarto de cima da foto (py 130–230): a câmera mira py ≈ 340 para os três
  // anéis caberem inteiros (mais alto que py ≈ 325 mostra a borda de cima da foto; px < 611 a 1,12× mostra a da esquerda)
  cam: [kf(45.7, 615, 345, dEnf, 1.12), kf(46.9, 640, 340, dEnf, 1.17, "io"),
    kf(47.75, 665, 338, dEnf, 1.2, "l"), kf(48.9, 690, 336, dEnf, 1.25, "io"),
    kf(49.45, 660, 345, dEnf, 1.12, "o"), kf(50.5, 663, 342, dEnf, 1.15, "l"),
    kf(ANY - 0.06, 668, 340, dEnf, 1.18, "io"), kf(ANY + 0.12, 672, 338, dEnf, 1.25, "o"),
    kf(53.0, 675, 337, dEnf, 1.27, "l")] };
const s2a: Shot = { ...s2, b: CUT_A };
const s2b: Shot = { ...s2, a: CUT_B, fade: 0 };
// «You're four hours old, you know nothing.»: «você» sozinho no berço, olho meio fechado (o mesmo recorte do título); «0
// FACTS» entra com o impacto no canto de cima à direita, nunca sobre o rosto. Antes era o close com a mamadeira e o braço
// da enfermeira, mas no plano aberto em volta ela já está no balcão (crítico de 10/12 19h17: continuidade quebrada).
const ESC = pl("e4-bebe-escuta", 594, 938, DN, 2814, [228, 196], [0, 190]); // cabeça embaixo do título
const s2c: Shot = { a: CUT_A, b: CUT_B, fade: 0, hits: [NOTHING], tone: TOM, focus: DN,
  layers: [...cen(BERC), plL(ESC), lbl("0 FACTS", [(560 * (DN - 0.005)) / F, (-330 * (DN - 0.005)) / F], DN - 0.005, 38, NOTHING, CUT_B + 0.1)],
  cam: [K(CUT_A, [0, 0], 0, 0), K(CUT_B, [0, 0], 0.22, 0, "l")] };

// ===== S4 · 52,76 → 55,00 · o cartão do título e o mergulho no olho =====
const D_R = DN - 0.01, HP = 130; // reflexo: HP·D_R/1400 = 0,32
const OLHO4 = isc(ESC, 201, 196); // o olho da esquerda, na tela
const P_R = mundo(OLHO4, D_R);
// o portal só enche o quadro no fim do mergulho: ele completa em T_CHEIO e a câmera segura 3 quadros até o corte (sem faixa
// preta na borda nos últimos quadros, como no 1648 de 10/12)
const T_MG = 53.96, T_AB = 55.0, T_CHEIO = 54.9, CORTE4 = 53.3;
const k4 = kam(53.9, mundo(OLHO4, DN), DN, 1.15, OLHO4, 0, "io"); // aproxima com o olho parado no lugar (rosto fora do título)
const mg4 = mergulho(T_MG, T_CHEIO, [k4[1], k4[2]], k4[3] + 0.01, P_R, D_R, HP);
const cam4: Key[] = [K(TIT, [0, 0], 0, 0), k4, ...mg4.slice(1), [T_AB, ...mg4[mg4.length - 1].slice(1)] as Key];
const s4: Shot = { a: TIT, b: T_AB, fade: 0, hits: [TIT], tone: TOM, focus: DN,
  // branco do olho ≈ 42 × 28 px da imagem × 3 = 126 × 84 na tela; a caixa da janela é 195 × 130 → 0,6 dela
  layers: [...cen(BERC), plL(ESC), janela(QUARTO, P_R, D_R, HP, 53.5, T_MG, T_CHEIO, 0.6, 0.6)], cam: cam4 };
const s4a: Shot = { ...s4, b: CORTE4 };
const s4b: Shot = { ...s4, a: CORTE4, hits: undefined, cam: aposImpacto(cam4, CORTE4, TIT, DN, 53.8) };

// ===== o quarto de casa (dia 10) =====
const LUZ_Q: Luz = { ang: 32, comp: 0.22, forca: 0.32 }; // janela à esquerda: sombra para a direita
const ATM = { poeira: 7, raios: { x: 0.06, ang: -28, forca: 0.42 } };
const dB = fat(QUARTO, 3) - 0.05; // a cadeirinha pisa no tapete
const [BX, BY] = Wp(760, 820, dB), BH = alt(400, dB);
const RATTLE = 57.76, SHK = 59.1, CUT_X = 59.55;
// UMA sacudida seca: tranco curto (0,25 s), sem balanço
const tranco = (t: number) => { const u = (t - SHK) / 0.25; return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u) * (1 - u) * 1.9; };
const entraB = seca(55.3, dB, -260);
const mvB = (t: number) => { const s = entraB(t), p = tranco(t); return { dx: s.dx + 13 * p, dy: s.dy - 8 * p, rot: 2.2 * p }; };
const bebeQ1 = boneco([[-1e9, "e4-bebe-larga"], [RATTLE, "e4-bebe-chocalho"]], BX, BY, dB, BH, { from: 55.3, mv: mvB, luz: LUZ_Q });
const RH = pt("e4-bebe-chocalho", BX, 520 / 778, 125 / 830, BH, BY), RR = alt(22, dB); // cabeça do chocalho na mão
const arcos = H((w) => <div style={{ position: "relative", width: w, height: w }}><Arcos s={w} from={SHK} /></div>,
  RH[0], RH[1], dB - 0.01, RR * 5, RR * 5, { from: SHK, to: SHK + 0.5 });

// ===== Q1 · 55,00 → 59,55 · «At first, it's amazing. On day ten, they hand you a rattle. You shake it once,» =====
const camQ1: Key[] = [K(T_AB, [0, 0], 0, 0), kf(55.6, 765, 525, dB, 1.06, "i"), kf(56.3, 770, 600, dB, 1.45, "io"),
  kf(57.6, 785, 560, dB, 1.7, "l"), kf(58.1, 785, 515, dB, 2.2, "io"), kf(59.7, 795, 505, dB, 2.45, "l")];
// o primeiro plano depois do mergulho: fatias nítidas (iguais ao reflexo), ninguém nos primeiros 0,3 s; o 2º só acende a
// atmosfera (mesma câmera e mesmas camadas, dissolução de 0,4 s)
const q1a: Shot = { a: T_AB, b: 55.6, fade: 0, tone: TOM, focus: dB, layers: [...cen(QUARTO, true), ...bebeQ1], cam: camQ1 };
const q1b: Shot = { a: 55.6, b: CUT_X, fade: 0.4, tone: TOM, focus: dB, atmos: ATM, layers: [...cen(QUARTO), ...bebeQ1, arcos], cam: camQ1 };

// ===== Q2 · 59,55 → 60,90 · «you understand it completely,»: raio-X do chocalho =====
const HIT_C = 60.22;
const CHO = pl("e4-chocalho", 296, 886, DN, 1500, [148, 150], [-80, 10]); // a esfera um pouco à esquerda; o anel fora do quadro
const dX = DN - 0.02, ESF = ip(CHO, 148, 150), kx = (1500 / 886) * DN / F; // px da imagem → mundo
const xw = (ix: number, iy: number): V2 => ip(CHO, ix, iy, dX);
const q2: Shot = { a: CUT_X, b: 60.9, fade: 0, hits: [HIT_C], tone: TOM + " brightness(0.92)", focus: DN, atmos: { poeira: 6 },
  layers: [...cen(QUARTO), plL(CHO, { sharp: true }),
    anel(xw(150, 192), dX, 100 * kx, 59.68, "6 BEADS", 61.1, { tam: 0.42 * 100 * kx, esp: 2.2 * kx * 1.4 }),
    medida(xw(-22, 8), xw(-22, 292), dX, 59.95, undefined, 61.1, { esp: 2.6 * kx }),
    rotulo("HOLLOW", [xw(-22, 150)[0] - 46, xw(-22, 150)[1]], dX, 60.06, 61.1, 25),
    rotulo("THAT'S IT.", [ESF[0] + 118, ESF[1] + 74], dX, HIT_C, 61.1, 34)],
  // a esfera um pouco à direita do centro: «HOLLOW», à esquerda da régua, cabe inteiro no quadro
  cam: [kam(CUT_X, ESF, DN, 1.3, [20, 10], -3), kam(HIT_C, ESF, DN, 1.4, [30, 10], -1, "io"), kam(61.1, ESF, DN, 1.47, [40, 10], 1.5, "l")] };

// ===== Q3 · 60,90 → 62,60 · «and you never touch it again.» =====
const dR3 = fat(QUARTO, 4) - 0.05, CL = alt(320, dR3), [CX3, CY3] = Wp(545, 925, dR3);
const chocalhoChao: Layer = { html: <ChocalhoVazado w={(296 / 886) * (CL * F) / dR3} h={(CL * F) / dR3} />, w: (296 / 886) * (CL * F) / dR3, h: (CL * F) / dR3,
  x: (CX3 * F) / dR3, y: (CY3 * F) / dR3, d: dR3, mv: () => ({ rot: -78 }) };
const SC = Wp(562, 952, dR3 + 0.004);
const sombraChao = H((w, h) => <SombraMole w={w} h={h} />, SC[0], SC[1], dR3 + 0.004, alt(370, dR3), alt(58, dR3), { sharp: false });
const bebeQ3 = boneco("e4-bebe-larga", BX, BY, dB, BH, { luz: LUZ_Q });
const q3: Shot = { a: 60.9, b: 62.6, fade: 0.22, tone: TOM, focus: dR3, atmos: ATM, layers: [...cen(QUARTO), ...bebeQ3, sombraChao, chocalhoChao],
  cam: [kf(60.75, 640, 705, dB, 1.28), kf(62.8, 705, 698, dB, 1.38, "l")] };

// ===== Q4 · 62,60 → 63,97 · «Your mom keeps it anyway.» =====
// a mãe ajoelhada à direita da cadeirinha: os dois inteiros no começo (o bebê olhando para o outro lado), depois a câmera
// empurra devagar e acaba com os três no quadro: o bebê inteiro à esquerda, a caixa no meio, o rosto dela em cima à
// direita (nada de meia cabeça na borda no último quadro). Caixa ≈ (1090, 513) da foto, rosto ≈ (1150, 250).
const dM = fat(QUARTO, 2) - 0.05, [MX, MY] = Wp(1150, 725, dM), MH = alt(520, dM);
const q4: Shot = { a: 62.6, b: 63.971, fade: 0.2, tone: TOM, focus: dM, atmos: ATM,
  layers: [...cen(QUARTO), ...boneco("e4-bebe-larga", BX, BY, dB, BH, { luz: LUZ_Q }), ...boneco("e4-mae-caixa", MX, MY, dM, MH, { luz: LUZ_Q })],
  cam: [kf(62.45, 930, 466, dM, 1.3), kf(63.0, 960, 440, dM, 1.5, "io"), kf(64.05, 985, 400, dM, 1.9, "l")] };

export const SHOTS: Shot[] = [s1, s2a, s2c, s2b, s4a, s4b, q1a, q1b, q2, q3, q4];
export const CARTOES: CartaoReal[] = [];
// contador de dias: entra no fim do título, gira de 1 a 10 durante o mergulho, fica até depois de «rattle»
export const DIAS: Dia[] = [{ a: 53.9, b: 57.6, de: 1, ate: 10, t0: T_MG, t1: T_AB }];
export const TITULO: { txt: string; amarela?: string; from: number; to: number; y?: number; tam?: number } | null =
  { txt: "WHAT IF YOU WERE BORN WITH INFINITE IQ?", amarela: "INFINITE", from: TIT, to: T_MG + 0.75, y: 300, tam: 118 }; // 1,95 s na tela (1,55 s era pouco para 8 palavras)
