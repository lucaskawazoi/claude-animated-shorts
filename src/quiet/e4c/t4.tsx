// Trecho t4 do ep. 4 («What If You Were Born With Infinite IQ?»), 66,70 → 129,338 s da voz v2 (falas b02–b10):
// «a bigger code», o botão «mamã» e o papá (dias 10 → 18). Plano: videos/quiet-armor-camadas/ep4/PLANO.md § 5 «t4».
//   A   66,70 → 69,6   continua o último plano da amostra (q4 de ../e4/t3: quarto, cadeirinha, a mãe com a caixa): o 1º
//                      quadro é o último da amostra. A câmera recua da caixa e pousa em «você»; a mãe sai pela direita junto
//                      com o recuo; «bigger code»: ondas de som chegam da casa (fora do quadro à direita) até a cabeça dele.
//   BC  69,40 → 85,45  «two giants»: a câmera desce ao tapete e sobe nos pais enormes (camada perto); TALL ONE (medida do pé à
//                      cabeça), SOFT ONE (contorno do cardigã), "MAMA" (ondas da boca do pai). Depois o pai sozinho: a cada
//                      «mama» a mãe entra seca (KITCHEN, GARDEN, SHOWER), 14/14 ⚡ 81,42, o botão MAMA → BUTTON ⚡ 83,66.
//                      Passagem: a câmera vai ao berço do quarto e entra nas grades (casa com as grades do berço da noite).
//   D   85,20 → 88,60  o berço à noite, «você» deitado atrás das grades (boca no «m»); 3:00 AM perto do monitor; conta 41.
//   E   88,45 → 90,85  plano fechado no rosto: «41» no canto do olho (o número do trecho); a cabeça preta enche o quadro.
//   F   90,60 → 109,30 a cozinha, dia 11 (a cabeça preta vira a cabeça na cadeirinha): BUSY, 3 FT, BUTTON afunda, Mama ⚡
//                      98,28, «Did you hear that?», a caneca bate no chão ⚡ 103,80, ×37, 4:00 PM e o mergulho pela porta.
//   L   109,30 → 111,65 a lavanderia: a mãe agachada atrás da lavadora, espiando (câmera travada).
//   K2  111,45 → 120,2 de volta à cozinha pela porta: DAY 365 → «354 DAYS EARLY» ⚡ 117,30; o pai ofendido.
//   N   119,95 → fim   noite, o pai debruçado no berço («Dada…»), a semana passa (DAY 11 → 18, três piscadas da luz),
//                      DADA ✓ · 10 MIN, e o mergulho na tela do monitor de bebê → e4-cen-sala (DAY 18 → DAY 244 · MONTH 8).
// Impactos: 81,42 · 83,66 · 98,28 · 103,80 · 117,30. Sem cartão REAL: a página de marcos do CDC não dá licença das fotos e a
// política do CDC diz que imagens de banco de imagens podem ser licenciadas a ele (relatório do montador, 11/12).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMARELO, BG, CIANO, F, K, O, TOM, aposImpacto, clamp, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, lin, pt, seca, useNow } from "../camadas";
import type { Luz, Pose, V2 } from "../camadas";
import { anel, balao, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { cen, fat } from "../e4/comum";

// ---------- ajudantes (os de ../e4/t3) ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// câmera centrada no ponto (px, py) da foto, ampliação m da fatia d
const kf = (t: number, px: number, py: number, d: number, m: number, e?: Key[5], r = 0): Key => kam(t, Wp(px, py, d), d, m, [0, 0], r, e);
const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F]; // ponto da tela (z = 0) → mundo na profundidade d
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
// svg em coordenadas de mundo, preso ao mundo na profundidade d
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });

// recorte com filtro de luz próprio (o boneco no escuro da noite), camada HTML com o pé em (xw, yF)
const Recorte: React.FC<{ src: string; w: number; h: number; filtro?: string; flip?: boolean }> = ({ src, w, h, filtro, flip }) => (
  <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
);
const fig = (src: string, xw: number, yF: number, d: number, hw: number, filtro: string, flip = false, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} filtro={filtro} flip={flip} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });

// ondas de som: três arcos ciano em volta de p, virados para ang (rad), que crescem de r0 a r1 em 0,75 s, de from a ate
const Ondas: React.FC<{ p: V2; r0: number; r1: number; ang: number; abre: number; from: number; ate: number; esp: number }> = ({ p, r0, r1, ang, abre, from, ate, esp }) => {
  const t = useNow();
  if (t < from || t >= ate) return null;
  const ent = clamp((t - from) / 0.12), sai = 1 - clamp((t - (ate - 0.12)) / 0.12);
  return <>{[0, 1, 2].map((i) => {
    const ph = ((((t - from) / 0.75 + i / 3) % 1) + 1) % 1, R = r0 + (r1 - r0) * ph, a0 = ang - abre, a1 = ang + abre;
    return <path key={i} d={`M ${p[0] + R * Math.cos(a0)} ${p[1] + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${p[0] + R * Math.cos(a1)} ${p[1] + R * Math.sin(a1)}`}
      stroke={CIANO} strokeWidth={esp * (1 - 0.4 * ph)} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.95 * ent * sai} />;
  })}</>;
};
const ondas = (p: V2, d: number, r0: number, r1: number, ang: number, from: number, ate: number, abre = 0.5): Layer => {
  const esp = r1 * 0.022;
  return svgMundo(bx([p], r1 * 1.05), d, esp, <Ondas p={p} r0={r0} r1={r1} ang={ang} abre={abre} from={from} ate={ate} esp={esp} />, from, ate);
};

// contorno macio: elipse ciano que se fecha em 0,35 s em volta de c (raios rx, ry), com um tracejado por dentro
const Elipse: React.FC<{ c: V2; rx: number; ry: number; esp: number; from: number }> = ({ c, rx, ry, esp, from }) => {
  const q = outC(lin(useNow(), from, from + 0.35));
  return (<>
    <path d={`M ${c[0]} ${c[1] - ry} A ${rx} ${ry} 0 1 1 ${c[0] - 0.01} ${c[1] - ry}`} stroke={CIANO} strokeWidth={esp} fill="none" strokeLinecap="round"
      pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} />
    {q > 0.97 ? <ellipse cx={c[0]} cy={c[1]} rx={rx * 0.9} ry={ry * 0.92} stroke={CIANO} strokeWidth={esp * 0.45} fill="none" strokeDasharray={`${rx * 0.1} ${rx * 0.1}`} opacity={0.6} /> : null}
  </>);
};
const elipse = (c: V2, rx: number, ry: number, d: number, from: number, to?: number): Layer => {
  const esp = Math.min(rx, ry) * 0.03;
  return svgMundo(bx([[c[0] - rx, c[1] - ry], [c[0] + rx, c[1] + ry]], esp * 6), d, esp, <Elipse c={c} rx={rx} ry={ry} esp={esp} from={from} />, from, to);
};

// o botão: a palavra (amarelo Anton) que ganha o aro ciano de uma tecla arredondada em `aro` e afunda em `aperta` (a tampa
// desce sobre a base); em `troca` a palavra vira txt2. O brilho é box-shadow (nada de drop-shadow dentro de recorte).
const Botao: React.FC<{ w: number; h: number; txt1: string; txt2: string; from: number; aro: number; aperta: number; troca: number }> = ({ w, h, txt1, txt2, from, aro, aperta, troca }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08), a = outC(lin(NOW, aro, aro + 0.3)), p = outC(lin(NOW, aperta, aperta + 0.07));
  if (q <= 0) return null;
  const bh = h * 0.62, bw = w * 0.9, alto = h * 0.13 * (1 - p), esp = h * 0.045, txt = NOW >= troca ? txt2 : txt1;
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `scale(${0.86 + 0.14 * outC(q)})` }}>
      <div style={{ position: "absolute", left: (w - bw) / 2, top: (h - bh) / 2 + h * 0.13, width: bw, height: bh, borderRadius: bh * 0.42, opacity: a,
        background: "rgba(10,40,50,.6)", border: `${esp}px solid ${CIANO}`, boxSizing: "border-box", boxShadow: `0 0 ${esp * 3}px rgba(63,230,255,.8)` }} />
      <div style={{ position: "absolute", left: (w - bw) / 2, top: (h - bh) / 2 + h * 0.13 - alto, width: bw, height: bh, borderRadius: bh * 0.42,
        border: a > 0 ? `${esp}px solid rgba(63,230,255,${a.toFixed(2)})` : undefined, boxSizing: "border-box",
        background: a > 0 ? `rgba(16,52,64,${(0.78 * a).toFixed(2)})` : undefined,
        boxShadow: a > 0 ? `0 0 ${(esp * 4 * a).toFixed(1)}px rgba(63,230,255,${(0.9 * a).toFixed(2)}), inset 0 0 ${(esp * 3).toFixed(1)}px rgba(63,230,255,${(0.5 * a).toFixed(2)})` : undefined,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={rotuloCss(Math.min(bh * 0.7, (bw * 0.82) / (txt.length * 0.5)))}>{txt}</div>
      </div>
    </div>
  );
};
const botao = (c: V2, d: number, ww: number, txt1: string, txt2: string, from: number, aro: number, aperta: number, troca: number, to?: number): Layer =>
  H((w, h) => <Botao w={w} h={h} txt1={txt1} txt2={txt2} from={from} aro={aro} aperta={aperta} troca={troca} />, c[0], c[1], d, ww, ww * 0.42, { from, to });

// rótulo com um ✓ desenhado (a Anton não tem o glifo): «DADA ✓ · 10 MIN»
const RotOk: React.FC<{ a: string; b: string; tam: number; from: number }> = ({ a, b, tam, from }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * outC(q)})`,
      display: "flex", alignItems: "center", gap: tam * 0.22, ...rotuloCss(tam) }}>
      <span>{a}</span>
      <svg width={tam * 0.8} height={tam * 0.8} viewBox="-10 -10 20 20" style={{ overflow: "visible" }}>
        <path d="M -7 0 L -2 6 L 8 -7" stroke="#000" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M -7 0 L -2 6 L 8 -7" stroke={AMARELO} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <span>{b}</span>
    </div>
  );
};
const rotOk = (a: string, b: string, p: V2, d: number, tam: number, from: number, to?: number): Layer => {
  const ww = ((a.length + b.length) * 0.46 + 2.2) * tam, hh = tam * 1.7;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><RotOk a={a} b={b} tam={(tam * w) / ww} from={from} /></div>, p[0], p[1], d, ww, hh, { from, to });
};

// número que conta de «de» até «ate» (amarelo Anton), com «antes»/«depois» colados; pancada ao pousar se `bate`
const Conta: React.FC<{ w: number; h: number; from: number; dur: number; de: number; ate: number; antes?: string; depois?: string; bate?: boolean }> =
  ({ w, h, from, dur, de, ate, antes = "", depois = "", bate }) => {
    const NOW = useNow(), v = Math.round(de + (ate - de) * outC(lin(NOW, from, from + dur))), fim = from + dur;
    const s = bate && NOW >= fim ? 1 + 0.35 * (1 - outC(lin(NOW, fim, fim + 0.12))) : 0.86 + 0.14 * outC(lin(NOW, from, from + 0.08));
    return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...rotuloCss(h * 0.72), transform: `scale(${s})` }}>{antes}{v}{depois}</div></div>;
  };
// «354» que conta de 0 e, no impacto, «DAYS EARLY» cai embaixo com pancada (um bloco de texto só)
const Adiantado: React.FC<{ w: number; h: number; from: number; dur: number; ate: number; tam: number }> = ({ w, h, from, dur, ate, tam }) => {
  const NOW = useNow(), v = Math.round(ate * outC(lin(NOW, from, from + dur))), fim = from + dur;
  if (NOW < from) return null;
  const s1 = 0.86 + 0.14 * outC(lin(NOW, from, from + 0.08)) + (NOW >= fim ? 0.15 * (1 - outC(lin(NOW, fim, fim + 0.12))) : 0);
  const s2 = 1 + 0.4 * (1 - outC(lin(NOW, fim, fim + 0.11)));
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: "50%", top: "30%", transform: `translate(-50%, -50%) scale(${s1})`, ...rotuloCss(tam) }}>{v}</div>
      {NOW >= fim ? <div style={{ position: "absolute", left: "50%", top: "80%", transform: `translate(-50%, -50%) scale(${s2})`, ...rotuloCss(tam * 0.6) }}>DAYS EARLY</div> : null}
    </div>
  );
};

// o portal num vão (porta ou tela): a foto do cenário seguinte na caixa hp × 1,5hp, recortada no começo ao vão r (frações
// [x0, y0, x1, y1] da caixa, cantos raio px), que abre até a caixa inteira em t1 − 0,12; no fim é a foto inteira, igual ao 1º
// quadro do plano seguinte (BG com a câmera em [0, 0], z 0). tela = o brilho frio de uma tela acesa por cima no começo.
const Porta: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; t1: number; r: [number, number, number, number]; raio: number; tela?: boolean }> =
  ({ bg, w, h, from, t0, t1, r, raio, tela }) => {
    const NOW = useNow(), a = outC(lin(NOW, t0, t1 - 0.12)), ent = lin(NOW, from, from + 0.25), fim = NOW >= t1 - 0.06;
    const [x0, y0, x1, y1] = r, k = 1 - a;
    const clip = fim ? undefined : `inset(${(y0 * k * 100).toFixed(3)}% ${((1 - x1) * k * 100).toFixed(3)}% ${((1 - y1) * k * 100).toFixed(3)}% ${(x0 * k * 100).toFixed(3)}% round ${(raio * k).toFixed(1)}px)`;
    return (
      <div style={{ width: w, height: h, position: "relative", overflow: "hidden", clipPath: clip, WebkitClipPath: clip, opacity: fim ? 1 : Math.min(1, ent) }}>
        <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10} style={{ width: w, height: h, display: "block",
          filter: fim || !tela ? undefined : `brightness(${(1 + 0.35 * k).toFixed(3)}) saturate(${(0.6 + 0.4 * a).toFixed(3)})` }} />
        {tela && !fim ? <div style={{ position: "absolute", inset: 0, background: "rgb(150,215,255)", opacity: 0.45 * k * k }} /> : null}
      </div>
    );
  };
const porta = (bg: string, p: V2, d: number, hp: number, from: number, t0: number, t1: number, r: [number, number, number, number], raio = 0, tela = false): Layer =>
  ({ html: <Porta bg={bg} w={hp * 1.5} h={hp} from={from} t0={t0} t1={t1} r={r} raio={raio} tela={tela} />, w: hp * 1.5, h: hp,
    x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, from });

// a parte da foto que fica NA FRENTE de quem está atrás dela (as grades do berço, a lavadora): retângulos da própria foto (px)
// numa camada colada à foto (com a câmera em z = 0 coincidem com ela; paralaxe desprezível)
const Frente: React.FC<{ src: string; rects: [number, number, number, number][] }> = ({ src, rects }) => {
  const k = 1400 / 1024;
  return (
    <div style={{ position: "relative", width: 2100, height: 1400 }}>
      {rects.map(([x0, y0, x1, y1], i) => (
        <div key={i} style={{ position: "absolute", left: x0 * k, top: y0 * k, width: (x1 - x0) * k, height: (y1 - y0) * k,
          backgroundImage: `url(${staticFile(`quiet/${src}.jpg`)})`, backgroundSize: `${1536 * k}px ${1024 * k}px`, backgroundPosition: `${-x0 * k}px ${-y0 * k}px` }} />
      ))}
    </div>
  );
};
const frente = (src: string, d: number, rects: [number, number, number, number][]): Layer =>
  ({ html: <Frente src={src} rects={rects} />, w: 2100, h: 1400, x: 0, y: 0, d, sharp: false });

const Mancha: React.FC<{ w: number; h: number; from: number; cor: string }> = ({ w, h, from, cor }) => {
  const q = outC(lin(useNow(), from, from + 0.12));
  return <div style={{ width: w, height: h, transform: `scale(${0.3 + 0.7 * q})`, opacity: q, borderRadius: "50%",
    background: `radial-gradient(ellipse, ${cor} 0, ${cor} 45%, rgba(60,30,10,0) 72%)` }} />;
};
const Luzinha: React.FC<{ w: number; h: number; cor: string }> = ({ w, h, cor }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", background: `radial-gradient(circle, ${cor} 0, rgba(120,190,255,0) 70%)` }} />
);

// ---------- tempos (palavras.json da voz v2) ----------
const DESL = 82 / 30;                 // o quadro 270 da amostra é o 352 do filme novo
const T0 = 66.7, FIM = 129.338;
const BIGGER = 68.24, HOUSE1 = 70.44, TALL = 71.3, SOFT = 72.2, SOUND = 73.5, MAMA1 = 74.64;
const SAYS = 76.6, APPEARS = 77.96, ANY = 78.96, HOUSE2 = 79.66, N14 = 80.54, OUT14 = 81.42;
const THATS = 81.68, BUTTON = 83.66, TRES = 85.34, AND41 = 87.22, TRIES = 88.5;
const DAY11 = 90.78, TALL2 = 92.82, SOFT2 = 94.6, AND_PRESS = 96.4, PRESS = 96.78, MAMA_B = 98.28;
const DID = 99.2, HE = 100.36, OLD = 103.36, DROPS = 103.8, COMES = 105.36, UNTIL = 108.08, PM4 = 108.62;
const HIDING = 110.12, FIRSTB = 114.56, YOURE = 115.86, EARLY = 117.3, DAD = 118.42;
const DOES = 122.92, WEEK = 124.5, DADA3 = 125.66;

// ============================== A · o quarto, continuação da amostra ==============================
const QUARTO = "e4-cen-quarto";
const LUZ_Q: Luz = { ang: 32, comp: 0.22, forca: 0.32 };
const ATM = { poeira: 7, raios: { x: 0.06, ang: -28, forca: 0.42 }, seed: 626 }; // seed = a do q4 (Math.round(62,6 × 10))
const dB = fat(QUARTO, 3) - 0.05, [BX, BY] = Wp(760, 820, dB), BH = alt(400, dB);
const dM = fat(QUARTO, 2) - 0.05, [MX, MY] = Wp(1150, 725, dM), MH = alt(520, dM);
// a câmera do q4 de t3 no tempo novo; o nosso 1º quadro é ela em 63,967 s da amostra (= 66,70)
const Q4CAM: Key[] = [kf(62.45 + DESL, 930, 466, dM, 1.3), kf(63.0 + DESL, 960, 440, dM, 1.5, "io"), kf(64.05 + DESL, 985, 400, dM, 1.9, "l")];
const k0 = camAt(Q4CAM, T0);
const camA: Key[] = [[T0, k0[1], k0[2], k0[3], k0[4] ?? 0, "l"],
  kf(67.45, 735, 600, dB, 1.8, "io"), kf(68.95, 740, 598, dB, 1.95, "l"), kf(69.6, 790, 790, dB, 2.0, "io")];
const bebeQ = boneco("e4-bebe-larga", BX, BY, dB, BH, { luz: LUZ_Q });
// A0: as camadas andam no relógio da amostra (t − DESL), para a poeira estar onde estava no último quadro dela. A mãe sai
// pela direita junto com o recuo, a partir de 67,0 (ninguém sai nos primeiros 0,3 s).
const SAI0 = 67.0 - DESL;
const saiMae = (t: number) => ({ dx: t > SAI0 ? (outC((t - SAI0) / 0.4) * alt(560, dM) * F) / dM : 0 });
const a0: Shot = { a: T0, b: 67.6, fade: 0, tone: TOM, focus: dM, atmos: ATM, clock: (t) => t - DESL, cam: camA,
  layers: [...cen(QUARTO), ...bebeQ, ...boneco("e4-mae-caixa", MX, MY, dM, MH, { luz: LUZ_Q, mv: saiMae })] };
// «you're cracking a bigger code»: ondas de som que chegam da casa (de fora do quadro, à direita) até a cabeça dele
const CAB_Q = pt("e4-bebe-larga", BX, 0.365, 0.18, BH, BY), FONTE_Q = Wp(1300, 470, dB);
const angQ = Math.atan2(CAB_Q[1] - FONTE_Q[1], CAB_Q[0] - FONTE_Q[0]);
const a1: Shot = { a: 67.6, b: 69.6, fade: 0.35, tone: TOM, focus: dB, atmos: ATM, cam: camA,
  layers: [...cen(QUARTO), ...bebeQ, ondas(FONTE_Q, dB - 0.02, alt(150, dB), alt(520, dB), angQ, BIGGER, 69.6, 0.42)] };

// ============================== BC · os dois gigantes e o botão ==============================
// Os pais numa camada perto (d 8), de pé no tapete: com a câmera em z 1 eles têm ≈ 930 e 860 px e os pés na base do quadro.
const DP = 8, CX = (880 - 768) * PX, CY = (560 - 512) * PX;
const PAI_X = 13, PAI_Y = 416, PAI_H = 651, MAE_X = 279, MAE_Y = 416, MAE_H = 602, CORRE_H = 640;
const CAB_PAI = pt("e4-pai", PAI_X, 0.534, 0.102, PAI_H, PAI_Y), BOCA_PAI: V2 = [CAB_PAI[0] + 22, CAB_PAI[1] + 30];
const MW = MAE_H * asp("e4-mae");
const camBC: Key[] = [K(69.25, [CX, (680 - 512) * PX], 1.4), K(HOUSE1, [CX, CY], 1.0, 0, "io"), K(73.1, [CX + 5, CY - 4], 1.08, 0, "l"),
  K(75.3, [CX - 5, CY + 2], 1.0, 0, "io"), K(84.35, [CX - 15, CY + 6], 1.12, 0, "l"),
  K(84.85, [-180, -60], 1.7, 0, "io"), K(85.45, [(580 - 768) * PX, (440 - 512) * PX], 6.4, 0, "i")];
// sai seca para a direita a partir de t0 (0,14 s)
const saiDir = (t0: number, d: number) => (t: number) => ({ dx: t > t0 ? (outC((t - t0) / 0.14) * 700 * F) / d : 0 });
// a mãe entra correndo, seca, pela direita (a cada «mama»), e sai seca antes da próxima
const corre = (from: number, to: number, sai: boolean) => boneco("e4-mae-corre", MAE_X + 10, MAE_Y, DP + 0.02, CORRE_H, { luz: LUZ_Q, from, to,
  mv: (t) => { const e = seca(from, DP + 0.02, 700, 0, 0.14)(t), s = sai ? saiDir(to - 0.14, DP + 0.02)(t) : { dx: 0 }; return { dx: e.dx + s.dx, dy: e.dy }; } });
const CAB_CORRE = pt("e4-mae-corre", MAE_X + 10, 0.419, 0.144, CORRE_H, MAE_Y);
const LUGAR: V2 = [CAB_CORRE[0] + 230, CAB_CORRE[1] - 40];
const lugar = (txt: string, from: number, to: number) => rotulo(txt, LUGAR, DP - 0.03, from, to, 34);
const ENTRA = [APPEARS, ANY, HOUSE2];
const PALAVRA: V2 = [LUGAR[0] + 20, LUGAR[1] + 15]; // onde mora a palavra «mama»: o mesmo canto dos rótulos (um texto por vez)
const SAEM = 84.42; // os pais saem secos antes da câmera ir ao berço
const bc: Shot = { a: 69.4, b: 85.45, fade: 0.35, tone: TOM, focus: DP, atmos: ATM, hits: [OUT14, BUTTON], cam: camBC,
  layers: [...cen(QUARTO),
    ...boneco("e4-pai", PAI_X, PAI_Y, DP, PAI_H, { luz: LUZ_Q, to: SAEM + 0.18, mv: saiDir(SAEM + 0.04, DP) }),
    ...boneco("e4-mae", MAE_X, MAE_Y, DP + 0.02, MAE_H, { luz: LUZ_Q, to: 75.45, mv: saiDir(75.3, DP + 0.02) }),
    // «A tall one»: a medida do pé à cabeça, rótulo à esquerda
    medida([PAI_X - 140, PAI_Y], [PAI_X - 140, PAI_Y - PAI_H], DP - 0.01, TALL, undefined, SOFT, { esp: 3.2 }),
    rotulo("TALL ONE", [PAI_X - 140 - 100, PAI_Y - PAI_H * 0.5], DP - 0.01, TALL + 0.2, SOFT, 38),
    // «a soft one»: contorno macio no cardigã
    elipse([MAE_X, MAE_Y - MAE_H * 0.61], MW * 0.56, MAE_H * 0.2, DP - 0.01, SOFT, SOUND),
    rotulo("SOFT ONE", [MAE_X + MW * 0.56 + 100, MAE_Y - MAE_H * 0.61], DP - 0.01, SOFT + 0.3, SOUND, 38),
    // «one sound, mama»: ondas da boca do pai e a palavra entre as cabeças
    ondas(BOCA_PAI, DP - 0.01, 30, 160, 0.15, SOUND + 0.15, 75.3),
    rotulo('"MAMA"', PALAVRA, DP - 0.02, MAMA1, 75.3, 46),
    // «Every time the tall one says it, the soft one appears»: ondas a cada «mama» e ela entra (um rótulo de lugar por vez)
    ondas(BOCA_PAI, DP - 0.01, 30, 160, 0.15, SAYS - 0.1, SAYS + 0.55),
    ...ENTRA.map((t) => ondas(BOCA_PAI, DP - 0.01, 30, 160, 0.15, t - 0.42, t + 0.05)),
    ...corre(APPEARS, 78.72, true), ...corre(ANY, 79.42, true), ...corre(HOUSE2, N14 - 0.1, false),
    // regra dos números (Lucas 11/12 03h35): enquanto o 14/14 conta ao lado dela, ela já chegou e está de pé, parada
    ...boneco("e4-mae", MAE_X, MAE_Y, DP + 0.02, MAE_H, { luz: LUZ_Q, from: N14 - 0.1, to: SAEM + 0.14, mv: saiDir(SAEM, DP + 0.02) }),
    lugar("KITCHEN", APPEARS + 0.05, 78.72), lugar("GARDEN", ANY + 0.05, 79.42), lugar("SHOWER", HOUSE2 + 0.05, N14 - 0.05),
    // «14 times out of 14» ⚡
    H((w, h) => <Conta w={w} h={h} from={N14} dur={OUT14 - N14} de={3} ate={14} depois="/14" bate />, LUGAR[0], LUGAR[1] + 10, DP - 0.03, 230, 80, { from: N14, to: THATS }),
    // «That's not a word, that's a button» ⚡: a palavra ganha o aro de tecla e afunda
    botao(PALAVRA, DP - 0.03, 230, "MAMA", "BUTTON", THATS, THATS + 0.25, BUTTON, BUTTON, SAEM)] };

// ============================== D · o berço à noite: 3 da manhã, 41 tentativas ==============================
const NOITE = "e4-cen-berco-noite";
// profundidades coladas na foto (paralaxe desprezível): foto 10, pai 9,996, bebê 9,993, grades 9,99, rótulos 9,985
const dPai = 9.996, dBb = 9.993, dGr = 9.99, dLb = 9.985;
// as grades da frente (retângulos da foto): o corrimão de cima, as 9 ripas da frente, tudo abaixo do topo do colchão e a
// cabeceira da direita. Ripas medidas na foto (centro ± 17 px).
const RIPAS = [60, 165, 266, 368, 470, 573, 677, 784, 889];
const GRADE: [number, number, number, number][] = [[0, 208, 1000, 280], ...RIPAS.map((c) => [c - 17, 276, c + 17, 545] as [number, number, number, number]),
  [0, 541, 1000, 1024], [990, 180, 1078, 1024]];
const ESCURO_N = "brightness(0.5) saturate(0.7) contrast(1.04)";
// «você» deitado de lado no colchão, cabeça à direita (espelhado), olhando para cima à direita; a ripa 677 passa entre os olhos
const BB_W = 390, BB_H = (BB_W * 485) / 1203, BB_X0 = 375, BB_PE = 550;
const [BBX, BBY] = Wp(BB_X0 + BB_W / 2, BB_PE, dBb), BBH = alt(BB_H, dBb);
const bebeN = () => fig("e4-bebe10-deitado", BBX, BBY, dBb, BBH, ESCURO_N, true);
// o monitor de bebê na cômoda: a tela vai de (1385, 242) a (1450, 291) na foto
const MON: V2 = [1417.5, 266];
const brilhoMon = (from?: number, to?: number) => H((w, h) => <Luzinha w={w} h={h} cor="rgba(170,220,255,.32)" />, ...Wp(MON[0], MON[1], dLb), dLb, alt(240, dLb), alt(240, dLb), { from, to, sharp: false });
const camD: Key[] = [kf(85.0, 560, 470, dBb, 1.7), kf(85.75, 768, 512, dBb, 1.02, "o"), kf(86.6, 762, 506, dBb, 1.06, "l"),
  kf(87.3, 640, 440, dBb, 1.9, "io"), kf(88.6, 676, 450, dBb, 2.6, "l")];
const sd: Shot = { a: 85.2, b: 88.6, fade: 0.45, tone: TOM, focus: dBb, cam: camD,
  layers: [BG(NOITE), brilhoMon(), bebeN(), frente(NOITE, dGr, GRADE),
    rotulo("3:00 AM", Wp(1290, 185, dLb), dLb, TRES, AND41 - 0.1, alt(34, dLb)),
    H((w, h) => <Conta w={w} h={h} from={AND41} dur={88.3 - AND41} de={1} ate={41} />, ...Wp(560, 330, dLb), dLb, alt(150, dLb), alt(64, dLb), { from: AND41 })] };

// ============================== E · o olho: «41» no canto do olho ==============================
// o recorte deitado (1203 × 485, espelhado) na profundidade 3,5, na frente do berço desfocado; a cabeça com ≈ 855 px
const DN = 3.5, KE = 1.9, EW = 1203, EH = 485;
const E_C: V2 = [40 - ((1 - 0.185) * EW - EW / 2) * KE, -70 - (0.282 * EH - EH / 2) * KE]; // centro da camada na tela (z 0): cabeça em (1000, 470)
const eTela = (fx: number, fy: number): V2 => [E_C[0] + ((1 - fx) * EW - EW / 2) * KE, E_C[1] + (fy * EH - EH / 2) * KE]; // fração da imagem original
const OLHO_E = mundo(eTela(0.161, 0.448), DN - 0.004), CAB_E = mundo([40, -70], DN);
const se: Shot = { a: 88.45, b: 90.85, fade: 0.3, tone: TOM, focus: DN,
  layers: [BG(NOITE), brilhoMon(),
    H((w, h) => <Recorte src="e4-bebe10-deitado" w={w} h={h} flip filtro="brightness(0.6) saturate(0.75) contrast(1.04)" />, ...mundo(E_C, DN), DN, (EW * KE * DN) / F, (EH * KE * DN) / F, { sharp: true }),
    olho(OLHO_E, DN - 0.004, "41", TRIES, 90.4, { tam: 24, lado: 1 })],
  cam: [K(88.45, [CAB_E[0] * 0.6, CAB_E[1] * 0.6], 0.25), kam(89.3, OLHO_E, DN, 1.45, [-40, -10], 0, "io"), kam(90.1, OLHO_E, DN, 1.5, [-40, -10], 0, "l"),
    K(90.85, CAB_E, 0.35, 0, "io")] };

// ============================== F · a cozinha, dia 11 ==============================
const COZ = "e4-cen-cozinha", dK = 9.95; // foto inteira (cen sem fatias): as fatias rasgam a mesa e as cadeiras
const LUZ_K: Luz = { ang: 28, comp: 0.25, forca: 0.3 };
const ATM_K = { poeira: 6, raios: { x: 0.07, ang: -26, forca: 0.3 } };
const kk = (t: number, px: number, py: number, m: number, e?: Key[5]) => kf(t, px, py, dK, m, e);
// quem está onde (px da foto): a mãe na bancada da esquerda (perto da porta da lavanderia), o pai no vão da direita (no
// celular), «você» na cadeirinha no chão, a ≈ 3 pés dela
const MK: V2 = [330, 615], MKH = 470, PK: V2 = [1250, 610], PKH = 485, BK: V2 = [520, 760], BKH = 270;
const [MKX, MKY] = Wp(MK[0], MK[1], dK), [PKX, PKY] = Wp(PK[0], PK[1], dK), [BKX, BKY] = Wp(BK[0], BK[1], dK);
const fotoPt = (src: string, base: V2, hpx: number, fx: number, fy: number): V2 => { const w = hpx * asp(src); return [base[0] - w / 2 + fx * w, base[1] - hpx + fy * hpx]; };
const CANECA_H = 40;
// a caneca (o recorte e4-caneca, um só): na mão curva da pose «e4-mae» (o punho segura a asa; o corpo à esquerda dele) e na
// mão aberta do susto; em «She» ela escapa, cai e bate no chão em «drops» (⚡), deitada, com a mancha de café
const PUNHO = fotoPt("e4-mae", MK, MKH, 0.214, 0.336), PALMA = fotoPt("e4-mae-choque", MK, MKH, 0.128, 0.224);
const CAN_A: V2 = [PUNHO[0] - 0.33 * CANECA_H, PUNHO[1] - 0.02 * CANECA_H], CAN_B: V2 = [PALMA[0] - 12, PALMA[1] + 16], CAN_C: V2 = [300, 640];
const QUEDA = 103.5, dCan = dK - 0.01;
const caneca = (p: V2, from: number, to: number, mv?: Layer["mv"]) => O("e4-caneca", ...Wp(p[0], p[1], dCan), dCan, alt(CANECA_H, dCan), { from, to, mv });
const cai = (t: number) => {
  const u = clamp((t - QUEDA) / (DROPS - QUEDA)), k = F / dCan, dx = alt(CAN_C[0] - CAN_B[0], dCan) * k, dy = alt(CAN_C[1] - CAN_B[1], dCan) * k;
  return { dx: dx * u, dy: dy * u * u, rot: 96 * u };
};
const mancha = (from: number) => H((w, h) => <Mancha w={w} h={h} from={from} cor="rgba(70,38,16,.85)" />, ...Wp(CAN_C[0] + 4, CAN_C[1] + 12, dK - 0.005), dK - 0.005, alt(92, dK), alt(20, dK), { from, sharp: false });
// a mãe: com a caneca até «Did», o susto até as corridas; as corridas (×37) em três lugares da cozinha
const maeK = (): Layer[] => boneco([[-1e9, "e4-mae"], [DID, "e4-mae-choque"]], MKX, MKY, dK, alt(MKH, dK), { luz: LUZ_K, to: 105.3 });
const corrK = (p: V2, hpx: number, from: number, to: number, dx: number) => boneco("e4-mae-corre", ...Wp(p[0], p[1], dK), dK, alt(hpx, dK),
  { luz: LUZ_K, from, to, mv: (t) => { const s = seca(from, dK, alt(dx, dK), 0, 0.14)(t); return { dx: s.dx + (t > to - 0.14 ? (outC((t - (to - 0.14)) / 0.14) * alt(dx, dK) * F) / dK : 0) }; } });
const CORRIDAS: [V2, number, number, number, number][] = [[[300, 620], 490, 105.4, 106.12, -520], [[960, 630], 490, 106.2, 106.88, 620], [[140, 665], 520, 106.95, 107.75, -520]];
const paiK = (ofendido: boolean): Layer[] => boneco(ofendido ? [[-1e9, "e4-pai"], [DAD, "e4-pai-ofendido"]] : "e4-pai", PKX, PKY, dK, alt(PKH, dK), { luz: LUZ_K });
// «você»: a boca no «ma» em Mama e a cada vez que ela chega correndo
const MAMAS: Pose[] = [[-1e9, "e4-bebe-larga"], [MAMA_B, "e4-bebe10-mama"], [99.15, "e4-bebe-larga"],
  ...CORRIDAS.flatMap(([, , a]) => [[a - 0.15, "e4-bebe10-mama"], [a + 0.25, "e4-bebe-larga"]] as Pose[])];
const bebeK = (poses: Pose[] | string): Layer[] => boneco(poses, BKX, BKY, dK, alt(BKH, dK), { luz: LUZ_K });
const CAB_BK = fotoPt("e4-bebe-larga", BK, BKH, 0.365, 0.18), CAB_MK = fotoPt("e4-mae-choque", MK, MKH, 0.515, 0.13);
const FONE = fotoPt("e4-pai", PK, PKH, 0.809, 0.241);
const dKl = dK - 0.03; // rótulos e balões na frente de todos
// a porta da lavanderia: o vão vai de (416, 137) a (506, 457) na foto; o portal (caixa 1,5:1 da altura do vão) abre do vão,
// recortado acima do encosto da cadeira (py 348)
const VAO: V2 = [461, 297], VAO_H = 320, dVao = 9.99, HP_VAO = VAO_H * PX;
const R_VAO: [number, number, number, number] = [0.5 - 45 / (VAO_H * 1.5), 0, 0.5 + 45 / (VAO_H * 1.5), 0.66];
const T_MG = 108.72, T_CHEIO = 109.22, T_L = 109.3;
const CORTE_F = 104.6;
const camF: Key[] = [kk(90.6, 486, 539, 6.0), kk(90.85, 488, 540, 5.6, "l"), kk(91.9, 720, 450, 1.08, "io"), kk(92.6, 722, 448, 1.1, "l"),
  kk(93.1, 1090, 330, 1.65, "io"), kk(94.25, 1092, 330, 1.7, "l"),        // «the tall one is on his phone»
  kk(94.8, 598, 425, 1.2, "io"), kk(96.2, 600, 428, 1.24, "l"),          // «the soft one is three feet away»
  kk(96.7, 540, 600, 2.0, "io"), kk(98.2, 540, 598, 2.05, "l"),          // «and you press the button» … Mama ⚡
  kk(99.0, 542, 596, 2.12, "l"),
  kk(99.6, 740, 445, 1.08, "io"), kk(103.4, 735, 445, 1.13, "l"),        // a mãe em pânico, o pai no celular
  kk(DROPS, 515, 405, 1.4, "io"), kk(CORTE_F, 517, 407, 1.42, "l"),      // a caneca bate no chão ⚡
  kk(105.3, 768, 470, 1.08, "io"), kk(107.6, 760, 468, 1.1, "l"),       // ela vem correndo (câmera parada)
  kk(108.45, 480, 330, 1.75, "io")];                                     // 4 P.M.: a porta da lavanderia
const fimF = camF[camF.length - 1];
const camF2: Key[] = [...aposImpacto(camF, CORTE_F, DROPS, dK, 105.6),
  ...mergulho(T_MG, T_CHEIO, [fimF[1], fimF[2]], fimF[3], Wp(VAO[0], VAO[1], dVao), dVao, HP_VAO)];
camF2.push([T_L, ...camF2[camF2.length - 1].slice(1)] as Key);
const fLayers = (): Layer[] => [...cen(COZ), ...paiK(false), ...bebeK(MAMAS), ...maeK(),
  caneca(CAN_A, -1e9, DID), caneca(CAN_B, DID, 1e9, cai), mancha(DROPS),
  // dia 11: o pai no celular, a mãe a 3 pés, o botão
  anel(Wp(FONE[0], FONE[1], dK - 0.02), dK - 0.02, alt(26, dK), TALL2 + 0.1, "BUSY", SOFT2),
  medida(Wp(448, 742, dK - 0.02), Wp(372, 624, dK - 0.02), dK - 0.02, SOFT2 + 0.94, undefined, AND_PRESS, { esp: alt(3.2, dK) }),
  rotulo("3 FT", Wp(470, 668, dKl), dKl, SOFT2 + 0.7, AND_PRESS, alt(30, dKl)), // na palavra «3» (95,32): 1,1 s para ler
  botao(Wp(CAB_BK[0] + 20, CAB_BK[1] - 92, dKl), dKl, alt(118, dKl), "BUTTON", "BUTTON", AND_PRESS + 0.05, AND_PRESS + 0.05, PRESS, PRESS, MAMA_B - 0.02),
  // Mama ⚡: o balão do bebê; o susto dela em dois balões
  balao("Mama.", Wp(CAB_BK[0] + 52, CAB_BK[1] - 40, dKl), dKl, MAMA_B, DID - 0.05, "d", { tam: alt(19, dKl), larg: 10 }),
  balao("Did you hear that?", Wp(CAB_MK[0] + 90, CAB_MK[1] + 20, dKl), dKl, DID, HE - 0.04, "d", { tam: alt(21, dKl), larg: 20 }),
  balao("He just said mama, and he's eleven days old!", Wp(CAB_MK[0] + 90, CAB_MK[1] + 20, dKl), dKl, HE, OLD + 0.1, "d", { tam: alt(21, dKl), larg: 22 }),
  // ela vem correndo toda vez: três lugares da cozinha, ×37
  ...CORRIDAS.flatMap(([p, h, a, b, dx]) => corrK(p, h, a, b, dx)),
  H((w, h) => <Conta w={w} h={h} from={COMES} dur={107.44 - COMES} de={1} ate={37} antes="×" />, ...Wp(560, 300, dKl), dKl, alt(170, dKl), alt(56, dKl), { from: COMES, to: UNTIL }),
  // 4 P.M. e o vão da lavanderia
  rotulo("4:00 PM", Wp(620, 190, dKl), dKl, PM4, T_MG + 0.25, alt(30, dKl)),
  porta("e4-cen-lavanderia", Wp(VAO[0], VAO[1], dVao), dVao, HP_VAO, 108.5, T_MG, T_CHEIO, R_VAO, 0)];
const f1: Shot = { a: 90.6, b: CORTE_F, fade: 0.45, tone: TOM, focus: dK, atmos: ATM_K, hits: [MAMA_B, DROPS], cam: camF, layers: fLayers() };
const f2: Shot = { a: CORTE_F, b: T_L, fade: 0, tone: TOM, focus: dK, atmos: ATM_K, cam: camF2, layers: fLayers() };

// ============================== L · a lavanderia, 4 da tarde ==============================
const LAV = "e4-cen-lavanderia", dL = 9.993;
const LUZ_L: Luz = { ang: -48, comp: 0.5, forca: 0.34 };
const ATM_L = { poeira: 6, raios: { x: 0.9, ang: 30, forca: 0.36, cor: "rgba(255,205,140,.6)" } };
// agachada no canto entre a parede e a lavadora, virada para a porta (espelhada), o ombro atrás da máquina
const [EX, EY] = Wp(470, 642, dL), EHH = alt(380, dL);
const LAVADORA: [number, number, number, number][] = [[556, 256, 860, 645]];
const sl: Shot = { a: T_L, b: 111.65, fade: 0, tone: TOM, focus: dL, atmos: ATM_L,
  layers: [BG(LAV, 10), ...boneco("e4-mae-esconde", EX, EY, dL, EHH, { flip: true, luz: LUZ_L, from: 109.62, mv: seca(109.62, dL, -alt(320, dL), 0, 0.16) }),
    frente(LAV, dL - 0.003, LAVADORA)],
  cam: [K(T_L, [0, 0], 0), kf(109.62, 760, 510, dL, 1.08, "io"), kf(HIDING, 520, 470, dL, 1.45, "io"), kf(111.25, 516, 472, dL, 1.5, "l"),
    kf(111.65, 372, 450, dL, 1.9, "i")] };

// ============================== K2 · de volta à cozinha: 354 dias adiantado, o pai ofendido ==============================
const k2: Shot = { a: 111.45, b: 120.2, fade: 0.35, tone: TOM, focus: dK, atmos: ATM_K, hits: [EARLY],
  layers: [...cen(COZ), ...paiK(true), ...bebeK("e4-bebe-larga"), caneca(CAN_C, -1e9, 1e9, () => ({ rot: 96 })), mancha(-1e9),
    rotulo("DAY 365", Wp(CAB_BK[0] + 150, CAB_BK[1] - 30, dKl), dKl, FIRSTB, YOURE - 0.06, alt(34, dKl)),
    H((w, h) => <Adiantado w={w} h={h} from={YOURE} dur={EARLY - YOURE} ate={354} tam={h * 0.5} />, ...Wp(CAB_BK[0] + 170, CAB_BK[1] - 20, dKl), dKl, alt(210, dKl), alt(105, dKl), { from: YOURE, to: 118.15 })],
  cam: [kk(111.45, 461, 300, 2.4), kk(112.3, 545, 625, 1.85, "o"), kk(115.8, 540, 615, 1.95, "l"), kk(118.05, 538, 612, 2.0, "l"),
    kk(118.65, 1150, 300, 2.1, "io"), kk(119.75, 1152, 300, 2.15, "l"), kk(120.2, 1160, 262, 2.5, "i")] };

// ============================== N · noite: «Dada», a semana, o monitor ==============================
// o pai atrás do berço, debruçado por cima da grade (espelhado: olha para a esquerda, para «você»); a cabeça acima do corrimão,
// os braços por dentro das ripas, o resto atrás da grade e do colchão
const PAI_N_H = 950, PAI_N_W = PAI_N_H * (677 / 1371), PAI_N_X0 = 713, PAI_N_TOPO = 21.5;
const [PNX, PNY] = Wp(PAI_N_X0 + PAI_N_W / 2, PAI_N_TOPO + PAI_N_H, dPai), PNH = alt(PAI_N_H, dPai);
const paiN = () => fig("e4-pai-berco", PNX, PNY, dPai, PNH, ESCURO_N, true);
const PISCA: [number, number][] = [[123.25, 123.42], [123.75, 123.92], [124.25, 124.42]]; // três noites: a luz apaga e volta
const HP_MON = 49 * PX, R_MON: [number, number, number, number] = [0.071, 0, 0.929, 1];
const T_MG2 = 128.45, T_CHEIO2 = 129.25;
const camN0: Key[] = [kf(119.95, 700, 258, dBb, 1.6), kf(120.8, 700, 312, dBb, 1.3, "o"), kf(125.0, 702, 314, dBb, 1.34, "l"), kf(126.9, 702, 316, dBb, 1.36, "l"),
  kf(127.55, 700, 420, dBb, 1.9, "io"), kf(128.05, 702, 420, dBb, 1.93, "l"), kf(T_MG2, 1060, 320, dBb, 1.5, "io")];
const fimN = camN0[camN0.length - 1];
const mgN = mergulho(T_MG2, T_CHEIO2, [fimN[1], fimN[2]], fimN[3], Wp(MON[0], MON[1], dGr), dGr, HP_MON);
const camN: Key[] = [...camN0, ...mgN.slice(1), [FIM + 0.05, ...mgN[mgN.length - 1].slice(1)] as Key];
const nLayers = (luz: boolean): Layer[] => [BG(NOITE), ...(luz ? [brilhoMon(undefined, T_MG2)] : []), paiN(), bebeN(), frente(NOITE, dGr, GRADE),
  balao("Dada. Come on, buddy, da-da.", Wp(700, 200, dLb), dLb, 120.2, 122.5, "e", { tam: alt(22, dLb), larg: 15 }),
  rotOk("DADA", "· 10 MIN", Wp(540, 220, dLb), dLb, alt(34, dLb), DADA3, 126.95),
  porta("e4-cen-sala", Wp(MON[0], MON[1], dGr), dGr, HP_MON, 127.9, T_MG2, T_CHEIO2, R_MON, 3, true)];
const cortesN = [119.95, ...PISCA.flat(), FIM];
const nShots: Shot[] = cortesN.slice(0, -1).map((a, i) => ({ a, b: cortesN[i + 1], fade: i === 0 ? 0.4 : 0, focus: dBb, cam: camN,
  tone: i % 2 === 1 ? TOM + " brightness(0.55)" : TOM, layers: nLayers(i % 2 === 0) }));

export const SHOTS: Shot[] = [a0, a1, bc, sd, se, f1, f2, sl, k2, ...nShots];
// sem cartão REAL neste trecho (licença das fotos do CDC não confirmada)
export const CARTOES: CartaoReal[] = [];
// DAY 11 parado no café da manhã; DAY 11 → 18 na semana do «Dada»; DAY 18 → 244 · MONTH 8 no mergulho do monitor
export const DIAS: Dia[] = [
  { a: DAY11, b: 93.0, de: 11, ate: 11, t0: 89, t1: 90 },
  { a: DOES, b: WEEK + 0.6, de: 11, ate: 18, t0: DOES + 0.05, t1: WEEK },
  { a: 128.7, b: FIM + 0.01, de: 18, ate: 244, t0: 128.75, t1: T_CHEIO2, depois: " · MONTH 8" },
];
// a costura de saída para t5: o portal da tela do monitor enche o quadro em T_CHEIO2 com e4-cen-sala inteira
export const T4 = { inicio: T0, fim: FIM, portal: { bg: "e4-cen-sala", tela: MON, d: dGr, hp: HP_MON, cheio: T_CHEIO2 } };
