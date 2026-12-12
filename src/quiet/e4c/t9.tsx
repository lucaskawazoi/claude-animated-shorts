// Trecho t9 do ep. 4 («What If You Were Born With Infinite IQ?»), 400,088 → 464,726 s da voz v2 (falas d09–d16): as pistas
// do bebê e a caixa, aos 16 anos. A virada emocional do episódio, seca (nada fofo): a mãe troca café por chá, dorme às 8,
// o pai pinta o quarto de «neutral»; no jantar «você» diz parabéns antes deles; à noite a caixa (pulseira, touca, o
// chocalho do dia 10), «I never really had a baby», o chocalho sem marca de dente, a lembrança da sacudida, «that's what
// you do with everything», e a mãe entrega o chocalho; a câmera mergulha na esfera dele e sai no corredor (17 anos).
//   A   400,09 → 403,95  cozinha de verão (foto inteira, sem fatias: a mesa rasgava entre p2 e p3): a mãe com a caneca,
//                        «COFFEE» → «TEA»
//   B   403,95 → 405,95  sala ao entardecer: a mãe dormindo no sofá, «8:00 PM»
//   C   405,95 → 409,60  o quarto vazio de dia (foto inteira): o pai pinta; anel na parede, «NEUTRAL ✗» (impacto 408,76)
//   D   409,60 → 413,88  cozinha à noite: os pais de mãos dadas (plano médio, recorte na frente do cenário desfocado)
//   E   413,88 → 416,30  corte seco com impacto: «você» com a mão erguida, parabéns (impacto 413,88)
//   F   416,30 → 419,30  de volta à mãe: «Of course you knew, you always know.»
//   G   419,30 → 427,45  o quarto à noite: a mãe ajoelhada com a caixa, «você» no chão; a câmera desce ao chão e pulseira,
//                        touca e chocalho saem da caixa (e4-caixa) e pousam em fila, cada um na sua palavra
//   H   427,45 → 437,05  a mãe com a touca na mão: três balões; a câmera fecha nela e abre no par
//   I   437,05 → 442,10  «você» em plano fechado; «0» no canto do olho em «rattle» (441,38)
//   J   442,10 → 447,45  o raio-X do chocalho (o enquadramento do Q2 da amostra): anéis procuram marcas pelo cabo;
//                        «TOOTH MARKS:» e o «0» com impacto em «brand» (446,60)
//   K   447,45 → 452,80  lembrança (filtro de memória): Q1 (a sacudida) e Q3 (largado no tapete) re-renderizados de t3
//   L   452,80 → 455,55  «você» de novo: «that's what you do with everything»
//   M   455,55 → 458,25  três lampejos em memória com «✓»: o riso adiantado, os presentes («DINO»), o Nick
//   N   458,25 → 464,73  a mãe ao vivo com «?»; ela entrega o chocalho; a câmera vai à esfera e mergulha no reflexo do
//                        corredor (contador DAY 5,844 → 6,209)
// Impactos: 408,76 · 413,88 · 446,60. Sem cartão REAL (o § 4 do plano não tem nenhum para t9).
import React from "react";
import { Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, ShotView } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMARELO, BG, CIANO, F, K, O, TOM, mergulho, outC } from "../kit";
import { H, PX, Wp, boneco, lin, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, balao, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { SHOTS as T3 } from "../e4/t3";

// ---------- ajudantes (os de t3.tsx) ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na profundidade d
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// câmera centrada no ponto (px, py) da foto, ampliação m da camada d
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
const ipr = (p: Pl, n: number, d = p.d) => (((n * p.Hs) / p.ih) * d) / F; // n px da imagem → mundo

// ---------- peças do trecho ----------
// filtros (PLANO § 3): noite da cozinha e do quarto, entardecer da sala, memória dos lampejos
const NOITE = "brightness(0.55) sepia(0.25) saturate(0.8)";
const ENTARDECER = "brightness(0.62) sepia(0.42) saturate(1.1) hue-rotate(-10deg)";
const MEMORIA = "saturate(0.35) brightness(1.08) contrast(0.95)";
const ABAJUR = { raios: { x: 0.9, ang: 24, cor: "rgba(255,190,120,.55)", forca: 0.2 } }; // a luz quente da direita, fraca

// cenário (foto inteira) com filtro só na foto: os bonecos já vêm na luz da noite (pedidos) e não escurecem junto.
// janelas = retângulos (px da foto) escurecidos: a foto é de dia e a vidraça clara dizia «dia» na cena da noite.
type Ret = [number, number, number, number];
const FotoF: React.FC<{ src: string; w: number; h: number; filtro: string; janelas: Ret[] }> = ({ src, w, h, filtro, janelas }) => {
  const k = h / 1024;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <Img src={staticFile(`quiet/${src}.jpg`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro }} />
      {janelas.map(([x, y, ww, hh], i) => (
        <div key={i} style={{ position: "absolute", left: x * k, top: y * k, width: ww * k, height: hh * k,
          background: "linear-gradient(170deg, rgba(14,20,40,.93), rgba(6,9,20,.9) 60%, rgba(18,24,44,.88))" }} />
      ))}
    </div>
  );
};
const BGF = (src: string, filtro: string, janelas: Ret[] = []): Layer =>
  ({ html: <FotoF src={src} w={2100} h={1400} filtro={filtro} janelas={janelas} />, w: 2100, h: 1400, x: 0, y: 0, d: 10, cover: 1536 / 1024 });
const JANELA_QUARTO: Ret[] = [[84, 0, 160, 388]];
const JANELA_COZINHA: Ret[] = [[36, 96, 152, 196]];

// o chocalho canônico com o miolo do anel vazado (o recorte tem o furo cinza opaco): máscara no furo (142, 785) de 296×886
const ChocalhoVazado: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 886, m = `radial-gradient(ellipse ${(63 * k).toFixed(1)}px ${(67 * k).toFixed(1)}px at ${(142 * k).toFixed(1)}px ${(785 * k).toFixed(1)}px, transparent 97%, #000 100%)`;
  return <Img src={staticFile("quiet/e4-chocalho.png")} maxRetries={10} style={{ width: w, height: h, display: "block", WebkitMaskImage: m, maskImage: m }} />;
};
// camada do chocalho: centro c (mundo), comprimento L (mundo) na profundidade d
const chocalhoL = (c: V2, d: number, L: number, extra: Partial<Layer> = {}): Layer => {
  const hp = (L * F) / d, wp = (296 / 886) * hp;
  return { html: <ChocalhoVazado w={wp} h={hp} />, w: wp, h: hp, x: (c[0] * F) / d, y: (c[1] * F) / d, d, ...extra };
};
// sombra mole de um objeto deitado no chão
const SombraMole: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse, rgba(20,12,6,.55), rgba(20,12,6,.22) 45%, rgba(20,12,6,0) 70%)" }} />
);
const sombraMole = (c: V2, d: number, ww: number, hh: number, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <SombraMole w={w} h={h} />, c[0], c[1], d, ww, hh, { sharp: false, ...extra });

// rótulo com um ✗ ou um ✓ desenhado (a Anton não tem os glifos), amarelo Anton
const RotM: React.FC<{ txt: string; tam: number; from: number; marca: "x" | "v" }> = ({ txt, tam, from, marca }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  const d = marca === "x" ? "M -7 -7 L 7 7 M 7 -7 L -7 7" : "M -8 0 L -2.5 6 L 8 -7";
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * outC(q)})`,
      display: "flex", alignItems: "center", gap: tam * 0.24, ...rotuloCss(tam) }}>
      {txt ? <span>{txt}</span> : null}
      <svg width={tam * 0.8} height={tam * 0.8} viewBox="-10 -10 20 20" style={{ overflow: "visible" }}>
        <path d={d} stroke="#000" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={d} stroke={AMARELO} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  );
};
const rotM = (txt: string, p: V2, d: number, tam: number, from: number, to: number | undefined, marca: "x" | "v"): Layer => {
  const ww = (txt.length * 0.46 + 1.7) * tam, hh = tam * 1.7;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><RotM txt={txt} tam={(tam * w) / ww} from={from} marca={marca} /></div>,
    p[0], p[1], d, ww, hh, { from, to });
};

// «TOOTH MARKS:» e, no impacto, o «0» que completa a frase (preso à esquerda: o texto não anda quando o número entra)
const Marcas: React.FC<{ tam: number; from: number; hit: number }> = ({ tam, from, hit }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  if (q <= 0) return null;
  const z = 1 + 0.55 * Math.exp(-Math.max(0, NOW - hit) / 0.12);
  return (
    <div style={{ position: "absolute", left: 0, top: "50%", transform: `translateY(-50%) scale(${0.86 + 0.14 * outC(q)})`, transformOrigin: "0 50%",
      display: "flex", alignItems: "center", ...rotuloCss(tam) }}>
      <span>TOOTH MARKS:</span>
      {NOW >= hit ? <span style={{ display: "inline-block", marginLeft: tam * 0.3, transform: `scale(${z})` }}>0</span> : null}
    </div>
  );
};

// a lembrança: um plano de t3 re-renderizado dos mesmos dados (camadas e chaves), com o relógio deslocado de dt quadros.
// Os componentes HTML de t3 (arcos da sacudida, sombras) leem o tempo por useCurrentFrame: a Sequence desloca esse relógio.
const Memoria: React.FC<{ S: Shot }> = ({ S }) => <ShotView S={S} t={useCurrentFrame() / FPS} />;
const memoria = (S: Shot, dtQuadros: number): Layer =>
  ({ html: <Sequence from={dtQuadros} layout="none"><Memoria S={S} /></Sequence>, w: 1920, h: 1080, x: 0, y: 0, d: 10, sharp: true });
const memShot = (a: number, S: Shot, dtQuadros: number, fade: number): Shot =>
  ({ a, b: a + 3, fade, tone: MEMORIA, focus: 10, cam: [K(a, [0, 0], 0, 0)], layers: [memoria(S, dtQuadros)] });

// o portal da saída: o corredor do hospital refletido dentro da esfera do chocalho. Começa como um círculo do tamanho da
// esfera (1/3 da largura da caixa), foto ampliada e clara com brilho de vidro, translúcida sobre as contas; no mergulho
// cresce até a elipse inscrita e, nos últimos 0,15 s, até cobrir os cantos: no fim é a foto exata, como o 1º quadro de t10.
const Esfera: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; t1: number; base: number }> = ({ bg, w, h, from, t0, t1, base }) => {
  const NOW = useNow(), a = lin(NOW, t0, t1 - 0.15), b = lin(NOW, t1 - 0.15, t1), ent = lin(NOW, from, from + 0.4), fim = b >= 1;
  const rx = 33.3 + 16.7 * outC(a) + 22 * b, ry = 50 + 22 * b, clip = `ellipse(${rx.toFixed(2)}% ${ry.toFixed(2)}% at 50% 50%)`;
  const zoom = 1 + 0.4 * (1 - outC(a)), vidro = 1 - outC(a);
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", clipPath: clip, WebkitClipPath: clip,
      opacity: fim ? 1 : ent * (base + (1 - base) * outC(a)) }}>
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, display: "block",
        transform: fim ? undefined : `scale(${zoom.toFixed(4)})`, filter: fim ? undefined : `brightness(${(1 + 0.45 * vidro).toFixed(3)}) saturate(${(1 + 0.2 * vidro).toFixed(3)})` }} />
      {fim ? null : <div style={{ position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 9% 14% at 42% 30%, rgba(255,255,255,${(0.7 * vidro).toFixed(3)}), rgba(255,255,255,0)), radial-gradient(ellipse 33% 50% at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,20,30,${(0.45 * vidro).toFixed(3)}) 100%)` }} />}
    </div>
  );
};

// objeto que sai da caixa: voa de `de` até o lugar (mundo), num arco, e pousa em t1 (a palavra)
const salto = (t0: number, t1: number, d: number, de: V2, ate: V2, altura: number, rot0 = 0, rot1 = 0) => (t: number) => {
  const u = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  const x = de[0] + (ate[0] - de[0]) * u, y = de[1] + (ate[1] - de[1]) * u - altura * 4 * u * (1 - u);
  return { dx: ((x - ate[0]) * F) / d, dy: ((y - ate[1]) * F) / d, rot: rot0 + (rot1 - rot0) * outC(u) };
};

// ---------- tempos (palavras.json da voz v2) ----------
const T0 = 400.088, FIM = 464.726;
const COFFEE = 402.52, TEA = 403.04, EIGHT = 404.9, COLOR = 407.72, NEUTRAL = 408.76, HANDS = 411.42, CONGRATS = 413.88;
const OFCOURSE = 416.38, KNEW_END = 418.9, BRACELET = 424.12, HAT = 425.32, RATTLE = 426.3;
const SECRET = 427.6, NEVER = 430.7, EVERY = 432.74, OUT = 436.32, LOOK_RATTLE = 441.38, TOOTH = 444.5, BRAND = 446.6;
const GIVE = 459.54, SOMEBODY = 461.54;
// cortes
const CB = 403.95, CC = 405.95, CD = 409.6, CF = 416.3, CG = 419.3, CH = 427.45, CI = 437.05, CJ = 442.1, CK1 = 447.45;
const CK2 = 450.567, CL = 452.8, CM1 = 455.55, CM2 = 456.13, CM3 = 457.08, CN = 458.25;

const DN = 3.5; // planos fechados: o recorte fica na frente do cenário (que vira fundo desfocado)
const D_FOTO = 10, dP = D_FOTO - 0.05; // quem pisa na foto inteira fica um pouco mais perto que ela

// ===== A · 400,09 → 403,95 · «The summer you're 16, your mom switches from coffee to tea.» =====
// cozinha de verão (a do dia 11): a mãe ao lado da bancada da pia, a caneca do dia 11 colada na mão curva
const COZ = "e4-cen-cozinha";
const LUZ_K: Luz = { ang: 30, comp: 0.3, forca: 0.34 }; // janela à esquerda: sombra para a direita
const [MX, MY] = Wp(350, 660, dP), MH = alt(520, dP);
// a mãe só entra depois que o DAY 5,844 saiu (401,15): antes ela deslizava por baixo do número com a câmera chegando nela
// (regra dos números do Lucas, 11/12; crítico da v4)
const ENTRA_M = 401.2, dK = dP - 0.01;
const CANECA = Wp(318.6, 316.9, dK); // a alça na mão (punho em 302, 315 da foto), o corpo da caneca na frente do cardigã
const sA: Shot = { a: T0, b: CB, fade: 0, tone: TOM, focus: dP,
  layers: [BG(COZ, D_FOTO),
    ...boneco("e4-mae", MX, MY, dP, MH, { from: ENTRA_M, mv: seca(ENTRA_M, dP, -alt(200, dP)), luz: LUZ_K }),
    O("e4-caneca", CANECA[0], CANECA[1], dK, alt(44, dK), { flip: true, from: ENTRA_M, mv: seca(ENTRA_M, dK, -alt(200, dP)) }),
    anel(CANECA, dK - 0.01, alt(36, dK), COFFEE - 0.25, undefined, CB + 0.2),
    rotulo("COFFEE", Wp(458, 300, dK - 0.02), dK - 0.02, COFFEE, TEA, alt(24, dK)),
    rotulo("TEA", Wp(445, 300, dK - 0.02), dK - 0.02, TEA, CB + 0.2, alt(30, dK))],
  // abre na foto inteira (o portal do celular de t8), ninguém 0,3 s; a câmera chega na mãe e segura com a caneca
  cam: [K(T0, [0, 0], 0, 0), K(ENTRA_M, [0, 0], 0, 0), kf(402.2, 385, 300, dP, 2.0, "io"), kf(403.35, 392, 302, dP, 2.1, "l"),
    kf(404.15, 640, 330, dP, 1.7, "io")] };

// ===== B · 403,95 → 405,95 · «She's asleep on the couch by eight,» =====
const SALA = "e4-cen-sala";
const [DX, DY] = Wp(1319, 433, dP), DH = alt(255, dP); // deitada no assento (440 px de comprimento), a cabeça no braço do sofá
const sB: Shot = { a: CB, b: CC, fade: 0.36, tone: TOM, focus: dP,
  layers: [BGF(SALA, ENTARDECER), ...boneco("e4-mae-dorme", DX, DY, dP, DH, { luz: null }),
    rotulo("8:00 PM", Wp(960, 215, dP - 0.02), dP - 0.02, EIGHT, CC + 0.2, alt(30, dP))],
  cam: [kf(403.75, 800, 370, dP, 1.3), kf(404.55, 1012, 340, dP, 1.35, "io"), kf(405.4, 1016, 342, dP, 1.38, "l"),
    kf(406.15, 880, 260, dP, 1.75, "i")] };

// ===== C · 405,95 → 409,60 · «and your dad is painting the spare room a color he keeps calling neutral.» =====
// o antigo quarto do bebê, vazio e meio pintado (foto inteira: as fatias partiram a parede da frente em três faixas)
const QP = "e4-cen-quarto-pintura";
const LUZ_D: Luz = { ang: 34, comp: 0.3, forca: 0.34 }; // manhã pela janela da esquerda
const [PX_, PY_] = Wp(735, 655, dP), PH = alt(480, dP);
const PAREDE = Wp(1180, 300, dP - 0.02);
const sC: Shot = { a: CC, b: CD, fade: 0.4, tone: TOM, focus: dP, hits: [NEUTRAL],
  layers: [BG(QP, D_FOTO), ...boneco("e4-pai-pinta", PX_, PY_, dP, PH, { luz: LUZ_D }),
    anel(PAREDE, dP - 0.02, alt(150, dP), COLOR, undefined, CD + 0.3),
    rotM("NEUTRAL", PAREDE, dP - 0.03, alt(40, dP), NEUTRAL, CD + 0.3, "x")],
  cam: [kf(405.75, 680, 330, dP, 1.6), kf(406.55, 790, 400, dP, 1.45, "o"), kf(407.6, 800, 400, dP, 1.47, "l"),
    kf(408.55, 965, 370, dP, 1.55, "io"), kf(409.85, 975, 370, dP, 1.58, "l")] };

// ===== D · 409,60 → 413,88 · «So at dinner, when they hold hands and say they have some news,» =====
// os pais de mãos dadas (MISTO com as cadeiras de foto): plano médio na frente da cozinha à noite, a borda de baixo do recorte
// (pernas das cadeiras cortadas) sempre fora do quadro
const NOITE_COZ = BGF(COZ, NOITE, JANELA_COZINHA);
const PM = pl("e4-pais-maos", 1144, 985, DN, 1200, [570, 480], [0, 20]);
const sD: Shot = { a: CD, b: CONGRATS, fade: 0.4, tone: TOM, focus: DN, atmos: ABAJUR,
  layers: [NOITE_COZ, plL(PM, { sharp: true }),
    anel(ip(PM, 545, 672, DN - 0.02), DN - 0.02, ipr(PM, 80, DN - 0.02), HANDS, undefined, CONGRATS + 0.1)],
  cam: [kam(409.35, ip(PM, 570, 390), DN, 1.06), kam(413.95, ip(PM, 560, 380), DN, 1.15, [0, 0], 0, "l")] };

// ===== E · 413,88 → 416,30 · «you say congratulations before they can.» (corte seco no impacto) =====
const SP = pl("e4-v16-parabens", 637, 1272, DN, 2000, [308, 153], [120, -230]);
const sE: Shot = { a: CONGRATS, b: CF, fade: 0, tone: TOM, focus: DN, atmos: ABAJUR, hits: [CONGRATS],
  layers: [NOITE_COZ, plL(SP, { sharp: true })],
  cam: [kam(CONGRATS, ip(SP, 308, 153), DN, 1.0, [120, -230]), kam(416.5, ip(SP, 308, 153), DN, 1.05, [120, -230], 0, "l")] };

// ===== F · 416,30 → 419,30 · «Of course you knew. You always know.» =====
const sF: Shot = { a: CF, b: CG, fade: 0.25, tone: TOM, focus: DN, atmos: ABAJUR,
  layers: [NOITE_COZ, plL(PM, { sharp: true }),
    balao("Of course you knew, you always know.", ip(PM, 215, 150, DN), DN, OFCOURSE - 0.05, KNEW_END, "e", { tam: 10.5, larg: 19 })],
  cam: [kam(416.15, ip(PM, 470, 400), DN, 1.2), kam(416.95, ip(PM, 420, 290), DN, 1.35, [0, 0], 0, "io"),
    kam(419.6, ip(PM, 415, 288), DN, 1.4, [0, 0], 0, "l")] };

// ===== G · 419,30 → 427,45 · «That night, she brings a box down from the closet, for the baby: a hospital bracelet, a tiny
// hat, and the rattle from day 10.» =====
const NOITE_Q = BGF(QP, NOITE, JANELA_QUARTO);
const LUZ_N: Luz = { ang: -30, comp: 0.25, forca: 0.3 }; // o abajur à direita: sombra para a esquerda
const [VX, VY] = Wp(430, 830, dP), VH = alt(430, dP); // «você» sentado no chão, joelhos para cima, olhando para ela
const [AX, AY] = Wp(1000, 830, dP), AH = alt(520, dP); // a mãe ajoelhada
const dO = dP - 0.04; // objetos no chão, um pouco à frente de quem está sentado
const voce16 = boneco("e4-v16-chao", VX, VY, dP, VH, { luz: LUZ_N });
// a caixa canônica (e4-caixa) no chão junto aos joelhos dela: aparece quando a câmera desce (a pose e4-mae-caixa tem a caixa
// do dia 10 na mão; as duas nunca estão no quadro ao mesmo tempo)
const CAIXA_T = 423.45, [CXX, CXY] = Wp(835, 880, dO - 0.01), CXH = alt(91, dO);
const caixa = (from?: number) => boneco("e4-caixa", CXX, CXY, dO - 0.01, CXH, { luz: { ang: -30, comp: 0.12, forca: 0.22 }, from });
const BOCA = Wp(835, 795, dO); // de onde os objetos saem
const P_PUL = Wp(735, 840, dO), P_TOU = Wp(652, 828, dO), P_CHO = Wp(570, 846, dO);
const PUL_H = alt(33, dO), TOU_H = alt(57, dO), CHO_L = alt(78, dO);
const pulseira = (extra: Partial<Layer> = {}) => O("e4-pulseira", P_PUL[0], P_PUL[1], dO, PUL_H, extra);
const touca = (extra: Partial<Layer> = {}) => O("e4-touca", P_TOU[0], P_TOU[1], dO, TOU_H, extra);
const chocalhoChao = (extra: Partial<Layer> = {}) => chocalhoL(P_CHO, dO, CHO_L, { mv: () => ({ rot: -78 }), ...extra });
const sombras = (from?: number): Layer[] => [
  sombraMole(Wp(737, 857, dO + 0.004), dO + 0.004, alt(66, dO), alt(14, dO), { from: from ?? BRACELET }),
  sombraMole(Wp(654, 857, dO + 0.004), dO + 0.004, alt(74, dO), alt(16, dO), { from: from ?? HAT }),
  sombraMole(Wp(572, 860, dO + 0.004), dO + 0.004, alt(92, dO), alt(16, dO), { from: from ?? RATTLE })];
const voa = (t1: number, ate: V2, rot0 = 0, rot1 = 0) => ({ from: t1 - 0.32, mv: salto(t1 - 0.32, t1, dO, BOCA, ate, alt(70, dO), rot0, rot1) });
const sG: Shot = { a: CG, b: CH, fade: 0.4, tone: TOM, focus: dP, atmos: ABAJUR,
  layers: [NOITE_Q, ...voce16, ...boneco("e4-mae-caixa", AX, AY, dP, AH, { luz: LUZ_N }), ...caixa(CAIXA_T), ...sombras(),
    pulseira(voa(BRACELET, P_PUL)), touca(voa(HAT, P_TOU)), chocalhoL(P_CHO, dO, CHO_L, voa(RATTLE, P_CHO, -20, -78)),
    // um rótulo por vez, em cima de cada objeto
    rotulo("DAY 1", Wp(737, 790, dO - 0.01), dO - 0.01, BRACELET + 0.08, HAT - 0.02, alt(22, dO)),
    rotulo("DAY 1", Wp(654, 778, dO - 0.01), dO - 0.01, HAT + 0.08, RATTLE - 0.02, alt(22, dO)),
    rotulo("DAY 10", Wp(572, 795, dO - 0.01), dO - 0.01, RATTLE + 0.08, CH + 0.2, alt(22, dO))],
  cam: [kf(419.1, 760, 585, dP, 1.18), kf(422.6, 770, 590, dP, 1.24, "l"), kf(423.75, 690, 815, dP, 2.6, "io"),
    kf(427.6, 695, 812, dP, 2.72, "l")] };

// ===== H · 427,45 → 437,05 · «Can I tell you a secret? I'm nervous. I never really had a baby. Every time I tried to show
// you something, you'd already figured it out.» =====
// a mãe sem a caixa, a touca (a mesma do chão) na mão erguida; a câmera sobe do chão até ela, fecha no rosto e abre no par
const SEG_W = (AH * 724) / 1287, SEG_X0 = AX - SEG_W / 2, SEG_Y0 = AY - AH; // caixa da pose e4-mae-segredo (mundo)
const segP = (fx: number, fy: number): V2 => [SEG_X0 + fx * SEG_W, SEG_Y0 + fy * AH];
const PUNHO = segP(100 / 724, 540 / 1287);
const TOUCA_MAO: V2 = [PUNHO[0] - alt(5, dP), PUNHO[1] - alt(22, dP)];
const sH: Shot = { a: CH, b: CI, fade: 0.35, tone: TOM, focus: dP, atmos: ABAJUR,
  layers: [NOITE_Q, ...voce16, ...boneco("e4-mae-segredo", AX, AY, dP, AH, { luz: LUZ_N }), ...caixa(), ...sombras(-1e9).filter((_, i) => i !== 1),
    pulseira(), chocalhoChao(),
    O("e4-touca", TOUCA_MAO[0], TOUCA_MAO[1], dP - 0.012, alt(57, dP)),
    balao("Can I tell you a secret? I'm nervous.", Wp(925, 392, dP), dP, SECRET - 0.05, 430.15, "e", { tam: alt(14, dP), larg: 24 }),
    balao("I never really had a baby.", Wp(928, 396, dP), dP, NEVER - 0.05, 432.5, "e", { tam: alt(11, dP), larg: 26 }),
    balao("Every time I tried to show you something, you'd already figured it out.", Wp(925, 430, dP), dP, EVERY - 0.05, OUT + 0.15, "e",
      { tam: alt(17, dP), larg: 26 })],
  cam: [kf(427.25, 700, 760, dP, 2.4), kf(428.1, 880, 470, dP, 2.1, "io"), kf(430.45, 890, 468, dP, 2.2, "l"),
    kf(431.1, 930, 440, dP, 2.8, "io"), kf(432.45, 935, 440, dP, 2.85, "l"), kf(433.3, 720, 530, dP, 1.42, "io"),
    kf(437.25, 726, 528, dP, 1.46, "l")] };

// ===== I · 437,05 → 442,10 · «She's laughing a little when she says it, and you wish she wasn't. You look at the rattle.» =====
const RO = pl("e4-v16-rosto", 746, 913, DN, 1300, [349, 245], [-140, -60]);
const CAB_RO = ip(RO, 349, 245), OLHO_RO = ip(RO, 495, 282);
const rosto = (sharp = true) => plL(RO, { sharp });
const sI: Shot = { a: CI, b: CJ, fade: 0.3, tone: TOM, focus: DN, atmos: ABAJUR,
  layers: [NOITE_Q, rosto(), olho(OLHO_RO, DN, "0", LOOK_RATTLE, CJ + 0.2, { tam: 19 })],
  cam: [kam(436.85, CAB_RO, DN, 1.0, [-140, -60]), kam(440.7, CAB_RO, DN, 1.12, [-150, -70], 0, "l"), kam(442.3, CAB_RO, DN, 1.13, [-150, -70], 0, "l")] };

// ===== J · 442,10 → 447,45 · «Every toy a baby loves is covered in tooth marks, and this one looks brand new.» =====
// o raio-X do chocalho com o enquadramento do Q2 da amostra (mesmo recorte, mesma escala, mesmo começo de câmera); a câmera
// desce pelo cabo procurando marcas e recua até o chocalho inteiro para o «0»
const CHO = pl("e4-chocalho", 296, 886, DN, 1500, [148, 150], [-80, 10]);
const dX = DN - 0.02, ESF = ip(CHO, 148, 150), kx = (1500 / 886) * DN / F; // px da imagem → mundo
const xw = (ix: number, iy: number): V2 => ip(CHO, ix, iy, dX);
const busca = (iy: number, from: number) => anel(xw(150, iy), dX, 74 * kx, from, undefined, from + 0.55, { esp: 2.4 * kx * 1.4 });
// o rótulo à direita do cabo, preso pela esquerda (px da tela com z = 0): cabe no quadro na descida (1,25×) e no recuo (0,7×)
const M_TAM = 70, M_W = 600, M_ESQ = CHO.c[0] + 230, M_Y = 800, dMk = dX - 0.01;
const MARCAS_P: V2 = mundo([M_ESQ + M_W / 2, M_Y], dMk);
const sJ: Shot = { a: CJ, b: CK1, fade: 0.25, tone: TOM + " brightness(0.92)", focus: DN, hits: [BRAND], atmos: { poeira: 6 },
  layers: [NOITE_Q, chocalhoL(mundo(CHO.c, DN), DN, (1500 * DN) / F, { sharp: true }),
    busca(330, 442.75), busca(500, 443.3), busca(640, 443.85), busca(785, 444.35),
    H((w, h) => <div style={{ position: "relative", width: w, height: h }}><Marcas tam={M_TAM} from={TOOTH + 0.05} hit={BRAND} /></div>,
      MARCAS_P[0], MARCAS_P[1], dMk, (M_W * dMk) / F, (M_TAM * 1.8 * dMk) / F, { from: TOOTH + 0.05 })],
  cam: [kam(CJ - 0.1, ESF, DN, 1.3, [20, 10], -3), kam(442.6, ESF, DN, 1.32, [20, 20], -2.5, "l"), kam(444.4, ip(CHO, 148, 640), DN, 1.25, [-300, 0], -1, "io"),
    kam(445.15, ip(CHO, 148, 650), DN, 1.27, [-300, 0], -0.8, "l"), kam(446.45, ip(CHO, 148, 443), DN, 0.7, [-170, 0], 0, "io"),
    kam(447.65, ip(CHO, 148, 443), DN, 0.72, [-170, 0], 0, "l")] };

// ===== K · 447,45 → 452,80 · «You shook it once. You understood it completely, and you never touched it again,» =====
// a lembrança: Q1 (a sacudida de 59,10 cai em 448,00, logo depois de «shook») e Q3 (o chocalho largado no tapete)
const Q1 = T3.find((s) => s.a === 55.6)!, Q3 = T3.find((s) => s.a === 60.9)!;
const sK1 = memShot(CK1, Q1, Math.round((448.0 - 59.1) * FPS), 0.3);
const sK2 = memShot(CK2, Q3, Math.round((CK2 - 60.9) * FPS), 0.3);

// ===== L · 452,80 → 455,55 · «and you realize that's what you do with everything.» =====
const sL: Shot = { a: CL, b: CM1, fade: 0.3, tone: TOM, focus: DN, atmos: ABAJUR,
  layers: [NOITE_Q, rosto()],
  cam: [kam(452.6, CAB_RO, DN, 1.18, [-70, -40]), kam(455.7, CAB_RO, DN, 1.27, [-70, -45], 0, "l")] };

// ===== M · 455,55 → 458,25 · «Jokes, presents, Nick,» : três lampejos em memória, cada um com o seu «✓» =====
const FADE_M = 0.1;
// o riso adiantado (t8): «você» aos 13 rindo sozinho na sala da festa
const RI = pl("e4-v13-ri", 378, 1252, DN, 1800, [193, 148], [-180, -200]);
const sM1: Shot = { a: CM1, b: CM2, fade: FADE_M, tone: TOM + " " + MEMORIA, focus: DN,
  layers: [BG("e4-cen-sala-festa", D_FOTO), plL(RI, { sharp: true }), rotM("", mundo([80, -300], DN - 0.01), DN - 0.01, (80 * DN) / F, CM1 + 0.06, CM2 + 0.1, "v")],
  cam: [K(CM1 - 0.05, [0, 0], 0, 0), K(CM2 + 0.1, [0, 0], 0.12, 0, "l")] };
// os presentes (t5): «DINO» na caixa azul da mesa do aniversário
const PRES = Wp(904, 372, dP);
const sM2: Shot = { a: CM2, b: CM3, fade: FADE_M, tone: TOM + " " + MEMORIA, focus: dP,
  layers: [BG("e4-cen-aniversario", D_FOTO), anel(PRES, dP - 0.01, alt(62, dP), CM2 + 0.02, undefined, CM3 + 0.1),
    rotM("DINO", Wp(904, 262, dP - 0.02), dP - 0.02, alt(34, dP), CM2 + 0.12, CM3 + 0.1, "v")],
  cam: [kf(CM2 - 0.05, 900, 380, dP, 2.2), kf(CM3 + 0.1, 904, 376, dP, 2.32, "l")] };
// o Nick no refeitório (t8), olhando o celular
const NI = pl("e4-nick-celular", 491, 1389, DN, 1700, [204, 157], [120, -220]);
const MAO_NI = isc(NI, 79, 423), CEL: V2 = [MAO_NI[0] - 6, MAO_NI[1] - 70];
const sM3: Shot = { a: CM3, b: CN, fade: FADE_M, tone: TOM + " " + MEMORIA, focus: DN,
  layers: [BG("e4-cen-refeitorio", D_FOTO), plL(NI, { sharp: true }),
    O("e4-celular", ...mundo(CEL, DN - 0.01), DN - 0.01, (205 * (DN - 0.01)) / F, { sharp: true }),
    rotM("", mundo([400, -300], DN - 0.01), DN - 0.01, (80 * DN) / F, CM3 + 0.06, CN + 0.1, "v")],
  cam: [K(CM3 - 0.05, [0, 0], 0, 0), K(CN + 0.1, [0, 0], 0.12, 0, "l")] };

// ===== N · 458,25 → 464,726 · «and maybe even your mom.» «Give it to the baby. Somebody in this family should actually play
// with it.» → o mergulho na esfera do chocalho =====
// a mãe de perto (plano fechado na frente do quarto à noite). As duas poses no mesmo lugar (cabeças alinhadas, mesma escala):
// e4-mae-segredo com a touca (o «?») e, em «Give», e4-mae-entrega com o chocalho canônico na mão aberta.
const HN = 1800, kN = HN / 1287, CAB_N: V2 = [230, -260];
const SEG = pl("e4-mae-segredo", 724, 1287, DN, HN, [334, 269], CAB_N);
const ENT = pl("e4-mae-entrega", 784, 1312, DN, 1312 * kN, [414, 274], CAB_N);
const PUNHO_N = isc(SEG, 100, 540), TOUCA_N: V2 = [PUNHO_N[0] - 7, PUNHO_N[1] - 72];
// o chocalho deitado na palma, a esfera para a esquerda (para «você»): o anel do cabo na palma (85, 612 da imagem)
const ROT_N = -72, LR = 0.23 * HN, kr = LR / 886, th = (ROT_N * Math.PI) / 180;
const gira = ([x, y]: V2): V2 => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
const PALMA = isc(ENT, 85, 612), ANEL_OFF = gira([0, (785 - 443) * kr]), ESF_OFF = gira([0, (150 - 443) * kr]);
const CHO_N: V2 = [PALMA[0] - ANEL_OFF[0], PALMA[1] - ANEL_OFF[1]], ESF_N: V2 = [CHO_N[0] + ESF_OFF[0], CHO_N[1] + ESF_OFF[1]];
const D_CH = DN - 0.01, D_P = DN - 0.02, HP_N = 0.92 * 276 * kr; // portal um pouco menor que a esfera; HP·D/1400 ≈ 0,3
const P_N = mundo(ESF_N, D_P);
const T_MG = 463.3, T_CHEIO = 464.62;
const kN1 = kam(463.3, mundo(ESF_N, D_CH), D_CH, 1.9, [0, 0], 0, "io");
const mgN = mergulho(T_MG, T_CHEIO, [kN1[1], kN1[2]], kN1[3] + 0.01, P_N, D_P, HP_N);
const camN: Key[] = [kam(CN - 0.05, mundo([30, -50], DN), DN, 1.0), kam(459.45, mundo([30, -50], DN), DN, 1.02, [0, 0], 0, "l"),
  kam(462.45, mundo([0, -40], DN), DN, 1.08, [0, 0], 0, "l"), kN1, ...mgN.slice(1), [FIM + 0.01, ...mgN[mgN.length - 1].slice(1)] as Key];
const sN: Shot = { a: CN, b: FIM, fade: FADE_M, tone: TOM, focus: DN, atmos: ABAJUR,
  layers: [NOITE_Q, plL(SEG, { sharp: true, to: GIVE - 1e-4 }), plL(ENT, { sharp: true, from: GIVE }),
    O("e4-touca", ...mundo(TOUCA_N, D_CH), D_CH, (190 * D_CH) / F, { sharp: true, to: GIVE - 1e-4 }),
    rotulo("?", mundo([700, -400], D_CH), D_CH, 458.3, GIVE - 0.05, (120 * D_CH) / F),
    chocalhoL(mundo(CHO_N, D_CH), D_CH, (LR * D_CH) / F, { sharp: true, from: GIVE, mv: () => ({ rot: ROT_N }) }),
    balao("Give it to the baby.", mundo([-90, -300], DN), DN, GIVE - 0.05, 461.35, "e", { tam: (40 * DN) / F, larg: 24 }),
    balao("Somebody in this family should actually play with it.", mundo([-90, -300], DN), DN, SOMEBODY - 0.05, T_MG, "e", { tam: (37 * DN) / F, larg: 30 }),
    { html: <Esfera bg="e4-cen-corredor" w={HP_N * 1.5} h={HP_N} from={462.3} t0={T_MG} t1={T_CHEIO} base={0.42} />, w: HP_N * 1.5, h: HP_N,
      x: ESF_N[0], y: ESF_N[1], d: D_P, sharp: true, from: 462.3 }],
  cam: camN };

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE, sF, sG, sH, sI, sJ, sK1, sK2, sL, sM1, sM2, sM3, sN];
export const CARTOES: CartaoReal[] = [];
// DAY 5,844 (16 anos) segue do mergulho de t8 até 402,0; na saída gira até DAY 6,209 com o mergulho na esfera.
// b passa 0,08 s do fim para o último quadro do trecho não apagar (o Dias some em 0,08 s antes de b).
export const DIAS: Dia[] = [
  { a: 399.9, b: 401.15, de: 5844, ate: 5844, t0: 399.0, t1: 399.5 }, // sai antes de a mãe entrar (ENTRA_M)
  { a: T_MG, b: FIM + 0.08, de: 5844, ate: 6209, t0: T_MG + 0.05, t1: T_CHEIO },
];
// para quem costura: o ponto da esfera no fim (t10 abre em e4-cen-corredor inteiro, câmera [0, 0], z 0)
export const SAIDA_T9 = { portal: "e4-cen-corredor", cheio: T_CHEIO, fim: FIM };
// cor do olhar (mantida aqui para quem ler o trecho isolado)
export const OLHAR = CIANO;
