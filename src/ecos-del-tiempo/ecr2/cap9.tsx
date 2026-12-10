import "./medidas";
// Capítulo 9 do ECR2 «Alcatraz, 1962» («nadie escapó», 495,46 → 602,00 s; a voz acaba em 584,02 e de 584,3 a 602 é a tela
// final). Um lugar só, a mesa do arquivo (onde o cap. 8 termina, câmera em [0, 0]), e o delegado de hoje mexendo nos papéis
// que se contradizem: a página do Bureau of Prisons («nadie escapó»; 36 bonecos a giz no ar, sobram 5) → a gangorra do
// «RÉCORD PERFECTO» que só fica em pé apoiada numa palavra, PRESUNTAMENTE (as fotos que o mar devolveu de um lado, a carta do
// outro, e ela não cai) → a ficha do Arquivo Nacional (morto em 11/06/1962, com a foto de 1960) e a dos Marshals (procurado
// desde 1962, cabelo grisalho, com o retrato do FBI aos 88) lado a lado → a régua de idade a giz 1926 → 99 → 100 → a carta
// («we all made it») → um velho de costas, grisalho, no fundo do corredor (sem rosto) → a pergunta escrita na tela → a ficha
// nº 300 (Lustig) e a foto dele saem da caixa → a câmera mergulha nelas e para: a tela final, com a metade direita escura e
// livre para o YouTube. Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md (linha 9).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, CHALK, LABEL, YELLOW, clamp, outC } from "../kit";
import { PX, Wp, Pg, H, useNow, lin, SIGN, nitido } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// tempo, lugar, utilidades
// ---------------------------------------------------------------------------------------------------------------------
const A = 495.46, B = 602.0;
const HITS = { presuntamente: 510.25, muerto: 531.09, busca: 535.88, cien: 545.91, canas: 562.69 };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do filme, e o render de H roda antes
const DS = [40, 33.61, 11.86, 8.33, 6.0]; // 4º número de cada faixa em prof/cen-archivo-mesa-prof.json
const DD = 7.95; // papéis na mesa (à frente da fatia do mapa, 8,33; atrás do maço da frente, 6)
const DG = 7.4;  // giz solto no ar, à frente do delegado
const DM = 14;   // o delegado, de pé atrás da mesa (a borda de trás da mesa, fatia 11,86, esconde as pernas)

const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const kf = (t: number, ks: number[][], e: (p: number) => number = (p) => p): number[] => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const p = e((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
    return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * p);
  }
  return ks[ks.length - 1].slice(1);
};
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
// tamanho em px da pintura → mundo na profundidade d; deslocamento em px da pintura → mv da camada
const pw = (p: number, d: number) => (p * PX * d) / F;
const mvp = (x: number, y: number) => ({ dx: x * PX, dy: y * PX });
// camada HTML centrada num ponto da pintura (px, py) na profundidade d, com largura e altura em px da pintura
const papel = (render: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const c = Wp(px, py, d); return H(render, c[0], c[1], d, pw(wp, d), pw(hp, d), extra);
};
// pessoa com os pés no ponto (px, py) da pintura, altura hp em px da pintura
const pessoa = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const p = Wp(px, py, d); return Pg(src, p[0], p[1], d, pw(hp, d), { shadow: false, ...extra });
};
const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
const RED = "#c81e1e", INK = "#b3121b";
const NOTA: React.CSSProperties = { fontFamily: "Caveat", fontWeight: 700, color: INK };
const GIZ: React.CSSProperties = { ...CHALK, fontFamily: "Baloo", WebkitTextStroke: "6px rgba(0,0,0,.7)", paintOrder: "stroke fill" };
const RUBRO: React.CSSProperties = { color: "#ff5444", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" };
const VERDE: React.CSSProperties = { color: "#fff", background: "#2f8a3c", borderRadius: 999, padding: "0 26px", boxShadow: "0 4px 10px rgba(0,0,0,.4)", display: "inline-block" };
const SELLO: React.CSSProperties = { color: RED, border: `9px solid ${RED}`, borderRadius: 16, padding: "0 22px", transform: "rotate(-7deg)", background: "rgba(255,255,255,.86)", display: "inline-block" };

// ---------------------------------------------------------------------------------------------------------------------
// câmera: move, pousa e segura (chaves com o mesmo enquadramento, ou quase, no início e no fim de cada pouso)
// ---------------------------------------------------------------------------------------------------------------------
type Q = { c: V2; z: number };
// enquadra o ponto (px, py) da pintura na profundidade d com `larg` px dessa profundidade na largura do quadro
const cq = (px: number, py: number, d: number, larg: number): Q => ({ c: Wp(px, py, d), z: d - (PX * d * larg) / 1920 });
// põe o ponto (px, py, d) da pintura no ponto (sx, sy) da tela, com a câmera em z
const naTela = (px: number, py: number, d: number, sx: number, sy: number, z: number): Q => {
  const w = Wp(px, py, d), k = (d - z) / F; return { c: [w[0] - (sx - 960) * k, w[1] - (sy - 540) * k], z };
};
const dz = (q: Q, z: number, x = 0, y = 0): Q => ({ c: [q.c[0] + x, q.c[1] + y], z: q.z + z });
const KQ = (t: number, q: Q, e?: Key[5], r = 0): Key => K(t, q.c, q.z, r, e);
const pousa = (t0: number, t1: number, q: Q, e: Key[5] = "io", q2?: Q, r = 0): Key[] => [KQ(t0, q, e, r), KQ(t1, q2 ?? q, "l", r)];

// enquadramentos (pintura: mesa de 1536 × 1024; a borda de trás da mesa fica em y ≈ 545; o delegado tem a cabeça em y ≈ 165)
const Q_BOP_MEIO = cq(800, 450, DD, 1080), Q_BOP_LINHA = cq(693, 623, DD, 560), Q_36 = cq(790, 400, DD, 1060), Q_5 = cq(590, 280, DG, 640);
const Q_BOP_FIM = cq(720, 636, DD, 560), Q_PRESUMED = cq(682, 643, DD, 460);
const Q_GANG = cq(780, 470, DD, 1050), Q_GANG_IMP = cq(780, 450, DD, 1000), Q_GANG_PAP = cq(800, 470, DD, 1150), Q_GANG_LADO = cq(780, 455, DD, 960);
const Q_BULTO = cq(600, 560, DD, 760), Q_CONTRALUZ = cq(1000, 330, DM, 760), Q_NIVEL = cq(800, 470, DD, 1050);
const Q_CAIXA = cq(470, 430, DD, 1000), Q_NARA = cq(660, 520, DD, 700), Q_MUERTE = cq(620, 452, DD, 520), Q_TRANSF = cq(560, 598, DD, 460);
const Q_REMARKS = cq(600, 662, DD, 440);
const Q_DUAS = cq(900, 480, DD, 1150), Q_BUSCA = cq(980, 600, DD, 560), Q_DESDE = cq(960, 585, DD, 480), Q_PELO = cq(1190, 640, DD, 500);
const Q_SENALA = cq(1000, 420, DD, 1150), Q_REGUA = cq(740, 260, DG, 820), Q_DOB = cq(900, 455, DD, 1100), Q_CIEN = cq(930, 235, DG, 560), Q_AHI = cq(1110, 570, DD, 640);
const Q_ABIERTA = cq(1060, 400, DD, 1000), Q_DEMOSTRAR = cq(720, 400, DD, 1000);
const Q_CARTA = cq(880, 700, DD, 470), Q_CENTRAL = cq(905, 505, DD, 1000), Q_CENTRAL2 = cq(925, 500, DD, 960);
const Q_CANAS = cq(585, 330, 20, 1050), Q_PASILLO = cq(560, 360, 20, 1120);
const Q_LUPA = cq(1080, 480, 11, 1100), Q_OFRECE = naTela(1170, 330, DM, 1500, 420, 4.4), Q_OFRECE2 = naTela(1170, 330, DM, 1500, 400, 5.0);
const Q_LUSTIG = cq(420, 410, 8.6, 980), Q_TORRE = cq(590, 370, 8.6, 820), Q_DOS = cq(600, 300, 8.6, 960);
// tela final: a ficha de Lustig e a foto à esquerda, a metade direita para o YouTube
const Q_FIM = cq(540, 438, 8.6, 900);

const CAM: Key[] = [
  K(A, [0, 0], 0, 0),
  // «Oficialmente, nadie escapó jamás de Alcatraz.» o delegado entra com as pastas e larga a página do Bureau of Prisons
  ...pousa(496.3, 496.6, Q_BOP_MEIO, "io"),
  ...pousa(496.95, 498.3, Q_BOP_LINHA, "io", dz(Q_BOP_LINHA, 0.06)),
  // «Treinta y seis hombres lo intentaron. Cinco nunca aparecieron.» (giz no ar)
  ...pousa(498.75, 500.3, Q_36, "io", dz(Q_36, 0.08)),
  ...pousa(500.75, 502.15, Q_5, "io", dz(Q_5, 0.06)),
  // «En la lista oficial figuran como "desaparecidos, presuntamente ahogados".»
  ...pousa(502.7, 504.9, Q_BOP_FIM, "io", dz(Q_BOP_FIM, 0.06, 4)),
  ...pousa(505.25, 506.95, Q_PRESUMED, "io", dz(Q_PRESUMED, 0.06)),
  // «El récord perfecto de la cárcel depende de una palabra: presuntamente.»
  ...pousa(507.7, 510.1, Q_GANG, "io", dz(Q_GANG, 0.1)),
  ...pousa(HITS.presuntamente, 511.4, Q_GANG_IMP, "o", dz(Q_GANG_IMP, 0.06)),
  // «Y los papeles no alcanzan para quitarla. Ni para un lado, ni para el otro.»
  ...pousa(511.95, 513.85, Q_GANG_PAP, "io", dz(Q_GANG_PAP, 0.08)),
  ...pousa(514.25, 516.0, Q_GANG_LADO, "io", dz(Q_GANG_LADO, 0.06)),
  // «Si llegaron, ¿por qué el agua devolvió sus fotos?»
  ...pousa(516.65, 519.15, Q_BULTO, "io", dz(Q_BULTO, 0.1, -4)),
  // «Y si se ahogaron, ¿quién escribió la carta?»
  ...pousa(519.65, 520.95, Q_CONTRALUZ, "io", dz(Q_CONTRALUZ, 0.15)),
  ...pousa(521.3, 521.95, Q_NIVEL, "o"),
  // «Pero falta el último papel. En el Archivo Nacional, la ficha de Frank Morris dice:»
  ...pousa(523.2, 524.85, Q_CAIXA, "io", dz(Q_CAIXA, 0.1)),
  ...pousa(525.45, 527.0, Q_NARA, "io", dz(Q_NARA, 0.08)),
  // «fecha de muerte, once de junio de 1962. Presunto muerto.»
  ...pousa(527.45, 529.7, Q_MUERTE, "o", dz(Q_MUERTE, 0.06, 4)),
  ...pousa(530.25, 530.95, Q_TRANSF, "io"),
  ...pousa(HITS.muerto, 532.15, Q_REMARKS, "o", dz(Q_REMARKS, 0.05)),
  // «Y en otra oficina del mismo gobierno hay otra ficha. Dice: se busca. Desde 1962. Cabello: gris.»
  ...pousa(533.05, 535.5, Q_DUAS, "io", dz(Q_DUAS, 0.1)),
  ...pousa(HITS.busca, 536.4, Q_BUSCA, "o"),
  ...pousa(536.85, 538.3, Q_DESDE, "io", dz(Q_DESDE, 0.05)),
  ...pousa(538.75, 539.65, Q_PELO, "io"),
  // «Los Marshals buscan a un prófugo hasta que cumple noventa y nueve años. Según esa misma ficha, Frank Morris cumplió cien
  // en 2026. Y la ficha sigue ahí.»
  ...pousa(540.1, 540.8, Q_SENALA, "io"),
  ...pousa(541.15, 543.45, Q_REGUA, "io", dz(Q_REGUA, 0.08)),
  ...pousa(543.95, 545.6, Q_DOB, "io"),
  ...pousa(HITS.cien, 546.95, Q_CIEN, "o", dz(Q_CIEN, 0.05)),
  ...pousa(547.45, 548.45, Q_AHI, "io"),
  // «Una ficha abierta no prueba que esté vivo. Prueba que nadie ha podido demostrar que murió.»
  ...pousa(549.0, 550.95, Q_ABIERTA, "io", dz(Q_ABIERTA, 0.08)),
  ...pousa(551.5, 553.55, Q_DEMOSTRAR, "io", dz(Q_DEMOSTRAR, 0.08)),
  // «"Todos lo logramos esa noche", decía la carta.»
  ...pousa(554.15, 556.6, Q_CARTA, "io", dz(Q_CARTA, 0.1)),
  // «Para un archivo del gobierno, Frank Morris murió esa noche. Para otro, sigue prófugo.» o quadro central: as duas fichas
  ...pousa(557.35, 559.9, Q_CENTRAL, "io", dz(Q_CENTRAL, 0.08)),
  ...pousa(560.3, 562.2, Q_CENTRAL2, "io", dz(Q_CENTRAL2, 0.08)),
  // «Y ya tiene canas.» o velho de costas no fundo do corredor
  ...pousa(HITS.canas, 563.6, Q_CANAS, "o", dz(Q_CANAS, 0.1)),
  // «Y si alguien te dice que de Alcatraz nadie escapó,»
  ...pousa(564.2, 566.2, Q_PASILLO, "io", dz(Q_PASILLO, 0.1)),
  // «cuéntale que el gobierno todavía busca a un hombre de cien años.»
  ...pousa(566.85, 569.95, Q_LUPA, "io", dz(Q_LUPA, 0.15)),
  // «Y dime tú. Si esa carta te llegara a ti, ¿aceptarías el trato?»
  ...pousa(570.55, 572.55, Q_OFRECE, "io", dz(Q_OFRECE, 0.08)),
  ...pousa(572.95, 575.0, Q_OFRECE2, "o", dz(Q_OFRECE2, 0.06)),
  // «En esta misma cárcel estuvo preso el hombre que, dicen, vendió la Torre Eiffel. Dos veces. O tal vez ni una.»
  ...pousa(575.6, 577.25, Q_LUSTIG, "io", dz(Q_LUSTIG, 0.08)),
  ...pousa(577.65, 579.15, Q_TORRE, "io", dz(Q_TORRE, 0.06)),
  ...pousa(579.55, 582.3, Q_DOS, "io", dz(Q_DOS, 0.1)),
  // «Esa historia está aquí.» a câmera mergulha na ficha e para: a tela final começa parada e só respira
  K(583.0, dz(Q_FIM, -0.9, -60, -20).c, Q_FIM.z - 0.9, 0, "i"), KQ(584.3, Q_FIM, "o"),
  KQ(B, dz(Q_FIM, 0.22, 6, -2), "l"),
];

// ---------------------------------------------------------------------------------------------------------------------
// o delegado (H, de hoje): atrás da mesa, da cintura para cima (a borda de trás da mesa esconde as pernas)
// ---------------------------------------------------------------------------------------------------------------------
const HP_M = 640, PE_M = 805; // altura e pé, em px da pintura (a cintura cai na borda da mesa, y ≈ 545)
type Trecho = [number, number, string, number, number?, boolean?]; // de, até, pose, x (pintura), x final se anda, espelhado
const MARSHAL: Trecho[] = [
  [495.78, 496.55, "c9-marshal-archiva", 1660, 1010],
  [496.55, 498.35, "c9-marshal-pone", 1010],
  [498.35, 500.44, "c9-marshal-senala", 1010],
  [500.44, 513.9, "c9-marshal-duda", 1010],
  [513.9, 516.6, "c9-marshal-senala", 1010],
  [516.6, 519.33, "c9-marshal-duda", 1010],
  [519.33, 521.25, "c0-marshal-contraluz", 1010],
  [521.25, 521.95, "c9-marshal-duda", 1010],
  [521.95, 523.3, "c9-marshal-archiva", 1010, 600],
  [523.3, 525.6, "c9-marshal-pone", 600],
  [525.6, 526.7, "c9-marshal-archiva", 600, 1060, true],
  [526.7, 532.2, "c9-marshal-duda", 1060],
  [532.2, 533.0, "c9-marshal-archiva", 1060, 1720, true],
  [533.0, 533.75, "c9-marshal-archiva", 1720, 1040],
  [533.75, 539.67, "c9-marshal-pone", 1040],
  [539.67, 548.45, "c9-marshal-senala", 1040],
  [548.45, 556.8, "c9-marshal-duda", 1040],
  [556.8, 557.9, "c9-marshal-archiva", 1040, 1760, true],
  [563.4, 566.3, "c9-marshal-archiva", 1760, 1170],
  [566.3, 570.11, "c9-marshal-lupa", 1170],
  [570.11, 574.6, "c9-marshal-ofrece", 1170],
  [574.6, 575.6, "c9-marshal-archiva", 1170, 820],
  [575.6, 579.25, "c9-marshal-pone", 820],
  [579.25, 582.4, "c0-marshal-dois", 820],
  [582.4, 583.9, "c9-marshal-archiva", 820, 1750, true],
];
const marshal: Layer[] = MARSHAL.map(([t0, t1, src, x0, x1, flip]) => {
  const anda = x1 !== undefined && x1 !== x0;
  const L = pessoa(src, x0, PE_M, DM, HP_M, { flip: !!flip, from: t0, to: t1 - 0.001, life: anda ? 0 : 0.6 });
  if (!anda) return L;
  return { ...L, mv: (t: number): Mv => ({ ...mvp(((x1 as number) - x0) * io(lin(t, t0, t1)), -passo(t, t0, t1, 9)), rot: Math.sin(t * 9.5) * 2 }) };
});

// ---------------------------------------------------------------------------------------------------------------------
// folha de papel com uma prova real (recorte em public/edt/ecr2/arquivo/), aba de pasta, realces desenhados na palavra e
// fotos presas com clipe (tudo em px do recorte)
// ---------------------------------------------------------------------------------------------------------------------
type Marca = { t: number; dur?: number; tipo: "hl" | "sub" | "circ"; r: [number, number, number, number]; cor?: string };
type Clipe = { img: string; x: number; y: number; w: number; asp: number; rot: number; t: number; rotulo: string };
type FolhaP = { img: string; iw: number; ih: number; pad: [number, number, number, number]; aba?: string; marcas?: Marca[]; fotos?: Clipe[] };
const Folha: React.FC<FolhaP & { w: number; h: number }> = ({ w, h, img, iw, ih, pad, aba, marcas = [], fotos = [] }) => {
  const NOW = useNow();
  const [pl, pt, pr, pb] = pad, SW = iw + pl + pr, SH = ih + pt + pb, s = w / SW;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        {aba ? <div style={{ position: "absolute", left: pl, top: -SH * 0.09 - 30, height: SH * 0.09 + 60, padding: "10px 34px 0", background: "linear-gradient(#e2c28a, #cfa86a)",
          borderRadius: "16px 16px 0 0", fontFamily: "Baloo", fontSize: Math.max(34, SH * 0.06), lineHeight: 1.1, color: "#3a2a14", letterSpacing: 2, whiteSpace: "nowrap",
          boxShadow: "0 -3px 8px rgba(0,0,0,.3)" }}>{aba}</div> : null}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #fbf8f1, #eee7d7)", boxShadow: "0 12px 30px rgba(0,0,0,.55)", borderRadius: 8 }} />
        <Img src={staticFile(`${DIR}arquivo/${img}`)} maxRetries={10} style={{ position: "absolute", left: pl, top: pt, width: iw, height: ih, mixBlendMode: "multiply" }} />
        <svg width={SW} height={SH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {marcas.map((m, i) => {
            const p = clamp((NOW - m.t) / (m.dur ?? 0.45));
            if (p <= 0) return null;
            const [x0, y0, x1, y1] = m.r, X0 = pl + x0, X1 = pl + x1, Y0 = pt + y0, Y1 = pt + y1, cor = m.cor ?? RED;
            if (m.tipo === "hl") return <rect key={i} x={X0 - 6} y={Y0 - 3} width={(X1 - X0 + 12) * p} height={Y1 - Y0 + 6} rx={6} fill="rgba(255,204,30,.55)" style={{ mixBlendMode: "multiply" }} />;
            if (m.tipo === "sub") return <path key={i} d={`M ${X0} ${Y1 + 7} L ${X0 + (X1 - X0) * p} ${Y1 + 5}`} stroke={cor} strokeWidth={8} strokeLinecap="round" fill="none" />;
            const cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2;
            return <ellipse key={i} cx={cx} cy={cy} rx={(X1 - X0) / 2 + 30} ry={(Y1 - Y0) / 2 + 18} pathLength={1} strokeDasharray={`${p * 1.08} 2`}
              stroke={cor} strokeWidth={9} strokeLinecap="round" fill="none" transform={`rotate(-5 ${cx} ${cy})`} />;
          })}
        </svg>
        {fotos.map((f, i) => NOW < f.t ? null : (
          <div key={i} style={{ position: "absolute", left: pl + f.x, top: pt + f.y, width: f.w, transform: `rotate(${f.rot}deg) scale(${pop(NOW, f.t, 0.3)})`, transformOrigin: "50% 0" }}>
            <div style={{ background: "#f6f1e4", padding: f.w * 0.05, paddingBottom: f.w * 0.04, boxShadow: "0 8px 18px rgba(0,0,0,.45)" }}>
              <Img src={staticFile(`${DIR}arquivo/${f.img}`)} maxRetries={10} style={{ width: f.w * 0.9, height: (f.w * 0.9) / f.asp, display: "block", filter: "contrast(1.05) sepia(.12)" }} />
              <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: f.w * 0.075, lineHeight: 1.15, color: "#2a2018", marginTop: f.w * 0.03, textAlign: "center" }}>{f.rotulo}</div>
            </div>
            <svg viewBox="0 0 30 80" style={{ position: "absolute", left: f.w * 0.42, top: -f.w * 0.12, width: f.w * 0.1, height: f.w * 0.27, overflow: "visible" }}>
              <path d="M8 70 L8 14 A7 7 0 0 1 22 14 L22 62 A4 4 0 0 1 14 62 L14 20" fill="none" stroke="#8d969e" strokeWidth={3.4} strokeLinecap="round" />
            </svg>
          </div>))}
      </div>
    </div>
  );
};
// a folha como camada: centro (px, py) e largura wp em px da pintura; a altura sai do recorte e das margens
const folha = (f: FolhaP, px: number, py: number, wp: number, extra: Partial<Layer> = {}, d = DD): Layer => {
  const [pl, pt, pr, pb] = f.pad, hp = (wp * (f.ih + pt + pb)) / (f.iw + pl + pr);
  return papel((w, h) => <Folha {...f} w={w} h={h} />, px, py, d, wp, hp, extra);
};
// texto solto num ponto da pintura (T do kit, tamanho em px com a câmera em z = 0)
const texto = (txt: string, px: number, py: number, d: number, size: number, from: number, style: React.CSSProperties, write = 0, to?: number, extra: Partial<Layer> = {}): Layer => {
  const c = Wp(px, py, d); return { ...T(txt, c[0], c[1], d, size, from, style, write, to), ...extra };
};
// some de a a b: o texto sai de cena antes que a câmera, indo embora, o corte na borda (margem x 80–1840, y 60–840)
const SOME = (a: number, b: number) => (t: number): Mv => ({ o: 1 - lin(t, a, b) });

// ---------------------------------------------------------------------------------------------------------------------
// 1 · a página do Bureau of Prisons (495,46 → 507,7): «Officially, no one ever succeeded…» e os cinco «missing and presumed
// drowned»; os 36 bonecos a giz no ar, e sobram 5
// ---------------------------------------------------------------------------------------------------------------------
const BOP: FolhaP = { img: "bop-nadie-escapo.jpg", iw: 800, ih: 560, pad: [28, 34, 28, 26], aba: "BUREAU OF PRISONS · EE. UU.", marcas: [
  { t: 496.44, dur: 0.85, tipo: "hl", r: [18, 458, 662, 487] }, { t: 497.3, dur: 0.18, tipo: "hl", r: [18, 489, 134, 517] },
  { t: 498.82, dur: 0.3, tipo: "hl", r: [148, 45, 247, 74] },
  { t: 504.05, dur: 0.45, tipo: "sub", r: [538, 489, 767, 516] }, { t: 504.5, dur: 0.6, tipo: "sub", r: [18, 521, 497, 548] },
  { t: 505.15, dur: 0.4, tipo: "circ", r: [270, 521, 360, 548] },
] };
const bop: Layer = folha(BOP, 720, 530, 380, { from: 495.9, to: 507.75,
  mv: (t) => { const e = outC(lin(t, 495.95, 496.45)), s = io(lin(t, 507.3, 507.7)); return { ...mvp(700 * (1 - e) - 900 * s, -40 * (1 - e)), rot: 14 * (1 - e) - 2 - 10 * s }; } });
// os 36: bonecos a giz no ar, à esquerda do delegado, em grade 9 × 4; os cinco que nunca apareceram ficam amarelos
const IDX5 = [4, 11, 19, 24, 33];
const Gente36: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), apaga = lin(NOW, 500.44, 500.8), risca = lin(NOW, 500.5, 500.75), o = 1 - lin(NOW, 502.35, 502.7);
  return (
    <svg viewBox="0 0 420 150" style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      {Array.from({ length: 36 }, (_, i) => {
        const cx = 18 + (i % 9) * 33, cy = 22 + Math.floor(i / 9) * 35, t0 = 498.82 + i * 0.022, k = pop(NOW, t0, 0.2);
        if (NOW < t0) return null;
        const cinco = IDX5.includes(i), amarelo = cinco && NOW >= 500.44;
        const pulo = amarelo ? -6 * Math.abs(Math.sin((NOW - 500.44) * 7)) * (1 - lin(NOW, 501.3, 501.9)) : 0;
        const cor = amarelo ? "#ffd84a" : "rgba(250,248,240,.95)", op = cinco ? 1 : 1 - 0.78 * apaga;
        return (
          <g key={i} transform={`translate(${cx} ${cy + pulo}) scale(${k})`} opacity={op}>
            <g stroke="rgba(0,0,0,.55)" strokeWidth={5} fill="none" strokeLinecap="round"><circle cx={0} cy={-8} r={5.5} /><path d="M0 -2 L0 9 M-7 2 L7 2 M0 9 L-6 17 M0 9 L6 17" /></g>
            <g stroke={cor} strokeWidth={2.6} fill={amarelo ? cor : "none"} strokeLinecap="round"><circle cx={0} cy={-8} r={5.5} /><path d="M0 -2 L0 9 M-7 2 L7 2 M0 9 L-6 17 M0 9 L6 17" fill="none" /></g>
            {amarelo && NOW >= 501.4 ? <text x={0} y={-17} textAnchor="middle" fontFamily="Baloo" fontSize={15} fill="#ffd84a" stroke="#000" strokeWidth={4} paintOrder="stroke">?</text> : null}
          </g>
        );
      })}
      {NOW >= 498.85 ? <g transform={`translate(370 52) scale(${pop(NOW, 498.85)})`}>
        <text x={0} y={18} textAnchor="middle" fontFamily="Baloo" fontSize={58} fill="#fff" stroke="#000" strokeWidth={9} paintOrder="stroke">36</text>
        {risca > 0 ? <path d={`M -32 4 L ${-32 + 64 * risca} 0`} stroke={RED} strokeWidth={7} strokeLinecap="round" /> : null}
      </g> : null}
      {NOW >= 500.5 ? <g transform={`translate(370 118) scale(${pop(NOW, 500.5)})`}>
        <text x={0} y={22} textAnchor="middle" fontFamily="Baloo" fontSize={72} fill="#ffd84a" stroke="#000" strokeWidth={10} paintOrder="stroke">5</text>
      </g> : null}
    </svg>
  );
};
const gente36: Layer = papel((w, h) => <Gente36 w={w} h={h} />, 600, 260, DG, 420, 150, { from: 498.8, to: 502.7 });
const desaparecidos: Layer = texto("«DESAPARECIDOS, PRESUNTAMENTE AHOGADOS»", 720, 688, DD - 0.2, 15.5, 504.1, { ...LABEL, color: "#ffd84a" }, 0, 507.4, { mv: SOME(507.05, 507.2) });

// ---------------------------------------------------------------------------------------------------------------------
// 2 · a gangorra (507,4 → 522,4): «RÉCORD PERFECTO · 0 FUGAS» flutua bamba até a palavra PRESUNTAMENTE entrar por baixo
// (IMPACTO); papéis batem na palavra e caem; balança para um lado e para o outro; as fotos que o mar devolveu caem no lado
// «¿SE AHOGARON?», a carta no lado «¿LLEGARON?», e ela volta ao nível
// ---------------------------------------------------------------------------------------------------------------------
const SS: V2 = [760, 540], SS_L = 600, SS_T = 34, SS_D = 7.9;
const BLOCO: V2 = [760, SS[1] + SS_T / 2 + 31];
const SAI = (t: number) => 900 * io(lin(t, 521.98, 522.4)); // tudo escorrega para fora da mesa quando a câmera sai
const flutua = (t: number) => (t < HITS.presuntamente ? -46 + 9 * Math.sin(t * 2.4) : 7 * Math.exp(-(t - HITS.presuntamente) / 0.12) * Math.sin((t - HITS.presuntamente) * 30));
const theta = (t: number) => {
  let th = 0;
  if (t < HITS.presuntamente) th += 7 * Math.sin(t * 3.3) * lin(t, 507.4, 508.2) + 3 * Math.sin(t * 7.1) * lin(t, 508.8, 510.0);
  else th += 4 * Math.exp(-(t - HITS.presuntamente) / 0.3) * Math.sin((t - HITS.presuntamente) * 14);
  th += -7 * Math.sin(Math.PI * lin(t, 514.36, 514.95)) + 7 * Math.sin(Math.PI * lin(t, 515.02, 515.7));
  const caiBulto = outC(lin(t, 517.72, 518.05)), caiCarta = outC(lin(t, 521.32, 521.62));
  th += -9 * caiBulto * (1 - caiCarta) + (t > 517.72 && t < 518.5 ? 1.6 * Math.sin((t - 517.72) * 22) * (1 - lin(t, 517.72, 518.5)) : 0);
  th += t > 521.32 && t < 522.1 ? 1.4 * Math.sin((t - 521.32) * 20) * (1 - lin(t, 521.32, 522.1)) : 0;
  return th;
};
// ponto da prancha a r px do centro (r < 0 = esquerda), deslocado hh px para cima (perpendicular à prancha)
const naPrancha = (t: number, r: number, hh: number): [number, number] => {
  const a = (theta(t) * Math.PI) / 180, y0 = SS[1] + flutua(t);
  return [SS[0] + r * Math.cos(a) + hh * Math.sin(a), y0 + r * Math.sin(a) - hh * Math.cos(a)];
};
const Prancha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: h * 0.18, background: "linear-gradient(#c98c4a, #9a6128 55%, #6e4219)", boxShadow: `0 ${h * 0.2}px ${h * 0.35}px rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.62, color: "#fbe9c4", letterSpacing: h * 0.06, whiteSpace: "nowrap",
      textShadow: "0 2px 0 rgba(60,30,8,.8)" }}>RÉCORD PERFECTO · 0 FUGAS</div>
    {([["¿SE AHOGARON?", 0.12], ["¿LLEGARON?", 0.88]] as [string, number][]).map(([txt, fx], i) => (
      <Vivo key={i} f={(NOW) => NOW < 514.3 ? null : (
        <div style={{ position: "absolute", left: w * fx, top: h * 1.02, transform: `translate(-50%, 0) scale(${pop(NOW, 514.3 + i * 0.12)}) rotate(${i ? 4 : -4}deg)`, transformOrigin: "50% 0" }}>
          <div style={{ width: 2, height: h * 0.4, background: "#5a4630", margin: "0 auto" }} />
          <div style={{ background: "#e9d3a3", border: "3px solid #7a5a32", borderRadius: 8, padding: `0 ${h * 0.3}px`, fontFamily: "Baloo", fontSize: h * 0.8, color: "#3a2a14", whiteSpace: "nowrap" }}>{txt}</div>
        </div>)} />
    ))}
  </div>
);
const prancha: Layer = papel((w, h) => <Prancha w={w} h={h} />, SS[0], SS[1], SS_D, SS_L, SS_T, { from: 507.4, to: 522.4,
  mv: (t) => ({ ...mvp(0, flutua(t) + SAI(t)), rot: theta(t), s: pop(t, 507.45, 0.35) }) });
const Bloco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: h * 0.16, background: "linear-gradient(#ffe46a, #f5c21b 60%, #c99410)", border: `${h * 0.06}px solid #1a1208`,
    boxShadow: `0 ${h * 0.12}px ${h * 0.25}px rgba(0,0,0,.5)`, display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Baloo", fontSize: h * 0.58, color: "#1a1208", letterSpacing: h * 0.03, whiteSpace: "nowrap" }}>PRESUNTAMENTE</div>
);
const bloco: Layer = papel((w, h) => <Bloco w={w} h={h} />, BLOCO[0], BLOCO[1], SS_D + 0.02, 300, 60, { from: 510.0, to: 522.4,
  mv: (t) => ({ ...mvp(-900 * (1 - outC(lin(t, 510.02, HITS.presuntamente))), SAI(t)), rot: -3 * (1 - lin(t, 510.25, 510.5)) }) });
// os papéis que não alcançam: voam até a palavra, batem e caem
const Folhinha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#f8f4ea", boxShadow: "0 4px 10px rgba(0,0,0,.4)", padding: `${h * 0.12}px ${w * 0.12}px`, boxSizing: "border-box" }}>
    {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: h * 0.04, width: `${70 + r01(i, 3) * 30}%`, background: "#8a8478", marginBottom: h * 0.08 }} />)}
  </div>
);
const VOO: number[][][] = [ // t, dx, dy, giro (px da pintura, a partir da palavra)
  [[511.85, -760, -260, -30], [512.2, -175, -14, 8], [512.85, -420, 330, 150]],
  [[512.3, 760, -230, 30], [512.65, 175, -12, -10], [513.3, 400, 340, -160]],
  [[512.85, -760, 60, -20], [513.2, -175, 8, 14], [513.8, -360, 360, 120]],
];
const folhinhas: Layer[] = VOO.map((ks) => papel((w, h) => <Folhinha w={w} h={h} />, BLOCO[0], BLOCO[1], SS_D - 0.05, 86, 112, { from: ks[0][0], to: ks[2][0],
  mv: (t) => { const [x, y, g] = kf(t, ks, io); return { ...mvp(x, y), rot: g }; } }));
// as fotos que o mar devolveu (o pacote do cap. 6) caem no lado esquerdo; gotas pingando
const BULTO_H = (200 * 942) / 1190;
const bulto: Layer = O("c6-bulto", Wp(SS[0], SS[1], SS_D - 0.02)[0], Wp(SS[0], SS[1], SS_D - 0.02)[1], SS_D - 0.02, pw(BULTO_H, SS_D - 0.02), { from: 517.3, to: 522.4,
  mv: (t) => {
    const p = naPrancha(t, -205, SS_T / 2 + BULTO_H / 2 - 6), cai = 1 - outC(lin(t, 517.35, 517.72));
    return { ...mvp(p[0] - SS[0], p[1] - SS[1] - 520 * cai + SAI(t)), rot: theta(t) - 12 * cai };
  } });
const Gotas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 9 }, (_, i) => {
        const t0 = 517.8 + i * 0.19, u = NOW - t0; if (u < 0 || u > 0.55) return null;
        return <div key={i} style={{ position: "absolute", left: w * (0.15 + 0.7 * r01(i, 2)), top: h * 0.1 + h * 1.8 * u * u, width: w * 0.035, height: w * 0.05,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "linear-gradient(#cfe8fb, #5f9fd6)", opacity: 1 - u / 0.55 }} />;
      })}
    </div>
  );
};
const gotas: Layer = papel((w, h) => <Gotas w={w} h={h} />, SS[0] - 205, SS[1] + 30, SS_D - 0.03, 200, 200, { from: 517.8, to: 519.6 });
const interBulto: Layer = texto("?", SS[0] - 70, SS[1] - 110, SS_D - 0.1, 70, 518.33, YELLOW, 0, 521.9, { mv: (t) => ({ o: t < 520.5 ? 1 - lin(t, 519.3, 519.4) : lin(t, 521.2, 521.3) }) });
// a carta de 2013 (a mesma do cap. 0): papel pautado, letra de mão em inglês, a foto dos três presa com clipe
const LINHAS = ["My name is John Anglin.", "I escape from Alcatraz", "in June 1962...", "I'm 83 years old", "and in bad shape.", "I have cancer.", "Yes we all made it", "that night but barely!"];
const VS = [205, 335, 425, 565, 655, 745, 885, 975];
const Foto3: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const figs = [{ src: "clarence-olha", x: 0.02, h: 0.6 }, { src: "john-balsa", x: 0.33, h: 0.62 }, { src: "frank-remo", x: 0.66, h: 0.82 }];
  return (
    <div style={{ width: w, height: h, position: "relative", transform: "rotate(3deg)" }}>
      <div style={{ position: "absolute", inset: -w * 0.05, bottom: -w * 0.13, background: "#f6f1e4", boxShadow: "0 6px 14px rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0b1426" }}>
        <Img src={staticFile(`${DIR}cen-orilla-noche.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.3, top: -h * 0.41, width: w * 1.6, height: (w * 1.6) / 1.5 }} />
        {figs.map((f, i) => <Img key={i} src={staticFile(`${DIR}${f.src}.png`)} maxRetries={10} style={{ position: "absolute", left: f.x * w, top: 0.96 * h - f.h * h + Math.sin(NOW * 2.6 + i * 1.7) * h * 0.01, height: f.h * h }} />)}
      </div>
    </div>
  );
};
const Carta: React.FC<{ w: number; h: number; marca?: number }> = ({ w, h, marca }) => {
  const NOW = useNow(), s = w / 1000, p = marca ? clamp((NOW - marca) / 0.8) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 1300, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(175deg, #fbf9f1, #f1ecdd)", boxShadow: "0 6px 26px rgba(0,0,0,.45)" }} />
        <div style={{ position: "absolute", left: 255, top: 0, width: 3, height: 1300, background: "rgba(220,90,90,.5)" }} />
        {Array.from({ length: 13 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 120 + i * 90, height: 2, background: "rgba(120,150,200,.3)" }} />)}
        <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 26,
          letterSpacing: 2, color: "#5d5448" }}>TEXTO ORIGINAL DE LA CARTA · recibida en 2013</div>
        {p > 0 ? <>
          <div style={{ position: "absolute", left: 265, top: 845, width: 560 * clamp(p * 2), height: 58, background: "rgba(255,206,40,.6)", borderRadius: 8 }} />
          <div style={{ position: "absolute", left: 265, top: 935, width: 640 * clamp(p * 2 - 1), height: 58, background: "rgba(255,206,40,.6)", borderRadius: 8 }} />
        </> : null}
        {LINHAS.map((L, i) => <div key={i} style={{ position: "absolute", left: 275, top: VS[i] - 46, fontFamily: "Caveat", fontWeight: 700, fontSize: 54, lineHeight: 1,
          color: "#1d2a5c", whiteSpace: "nowrap", transform: `rotate(${-0.6 + (i % 3) * 0.4}deg)` }}>{L}</div>)}
        <div style={{ position: "absolute", left: 560, top: 1080, fontFamily: "Caveat", fontWeight: 700, fontSize: 84, color: "#1d2a5c" }}>John</div>
        <div style={{ position: "absolute", left: 22, top: 815, width: 230, height: 165 }}><Foto3 w={230} h={165} /></div>
      </div>
    </div>
  );
};
const cartaH = (w: number) => (w * 1300) / 1000;
// a carta no lado direito da gangorra (cai da mão do delegado, que a segurava contra a luz)
const CM_W = 120;
const cartaMini: Layer = papel((w, h) => <Carta w={w} h={h} />, SS[0], SS[1], SS_D - 0.03, CM_W, cartaH(CM_W), { from: 521.05, to: 522.4,
  mv: (t) => {
    const p = naPrancha(t, 205, SS_T / 2 + cartaH(CM_W) / 2 - 4), cai = 1 - outC(lin(t, 521.05, 521.32));
    return { ...mvp(p[0] - SS[0] + 160 * cai, p[1] - SS[1] - 460 * cai + SAI(t)), rot: theta(t) + 25 * cai };
  } });
const interCarta: Layer = texto("?", SS[0] + 330, SS[1] - 90, SS_D - 0.1, 70, 521.35, YELLOW, 0, 521.95);

// ---------------------------------------------------------------------------------------------------------------------
// 3 · as duas fichas (522 → 563): a do Arquivo Nacional sai da caixa («Death Date: 06/11/1962 … PRESUMED DEAD», com a foto de
// entrada de 1960) e a dos Marshals entra pela direita («Wanted Since 1962 … Hair Gray/Partially Gray», com o retrato do FBI
// aos 88); a régua de idade a giz por cima delas
// ---------------------------------------------------------------------------------------------------------------------
const NARA: FolhaP = { img: "c9-nara-1441.jpg", iw: 960, ih: 688, pad: [30, 64, 30, 26], aba: "ARCHIVO NACIONAL · EE. UU.", marcas: [
  { t: 525.66, dur: 0.6, tipo: "sub", r: [15, 47, 405, 79], cor: "#1d2a5c" },
  { t: 527.17, dur: 1.0, tipo: "hl", r: [15, 128, 325, 160] },
  { t: 529.45, dur: 0.45, tipo: "sub", r: [15, 490, 428, 522] }, { t: 529.95, dur: 0.4, tipo: "sub", r: [15, 530, 312, 562] },
  { t: HITS.muerto, dur: 0.32, tipo: "circ", r: [146, 651, 403, 683] },
], fotos: [{ img: "c9-morris-1441.jpg", x: 772, y: 276, w: 220, asp: 700 / 759, rot: 4, t: 525.7, rotulo: "FOTO REAL · 1960" }] };
// as duas fichas de Morris saem da mesa pela frente quando a de Lustig sobe da caixa (a mesa fica livre para a torre e para a tela final)
const LEVA = (t: number) => io(lin(t, 574.7, 575.5));
const nara: Layer = folha(NARA, 660, 520, 400, { from: 523.95, to: 575.55,
  mv: (t) => { const e = outC(lin(t, 523.95, 524.55)); return { ...mvp(-400 * (1 - e), -130 * (1 - e) + 650 * LEVA(t)), rot: -22 * (1 - e) + 1 - 6 * LEVA(t), s: 0.45 + 0.55 * e }; } });
const muerteNota: Layer = texto("= fecha de muerte: 11 de junio", 720, 449, DD - 0.15, 15, 528.3, NOTA, 0.55, 532.2, { mv: SOME(529.75, 529.95) });
const presuntoSello: Layer = texto("PRESUNTO MUERTO", 700, 632, DD - 0.15, 12, HITS.muerto, SELLO, 0, 563.4, { mv: SOME(535.35, 535.5) });
const USMS: FolhaP = { img: "usms-morris-se-busca.jpg", iw: 1600, ih: 525, pad: [44, 96, 44, 36], aba: "US MARSHALS · EN LÍNEA, 9 DIC 2026", marcas: [
  { t: HITS.busca, dur: 0.35, tipo: "hl", r: [36, 126, 244, 164] },
  { t: 536.55, dur: 0.35, tipo: "circ", r: [36, 172, 104, 202] },
  { t: 538.5, dur: 0.4, tipo: "circ", r: [816, 432, 1036, 510] },
  { t: 543.75, dur: 0.5, tipo: "sub", r: [36, 282, 276, 312] },
], fotos: [{ img: "c9-morris-88.jpg", x: 1240, y: 40, w: 300, asp: 480 / 549, rot: -4, t: 538.7, rotulo: "RETRATO DEL FBI · 2014" }] };
const usms: Layer = folha(USMS, 1110, 600, 480, { from: 533.9, to: 575.55,
  mv: (t) => { const e = outC(lin(t, 533.95, 534.45)); return { ...mvp(760 * (1 - e), -60 * (1 - e) + 650 * LEVA(t)), rot: 14 * (1 - e) - 1 + 6 * LEVA(t) }; } });
// o carimbo no meio vazio da ficha dos Marshals (entre a coluna de «Wanted Since» e a de «Wanted In»)
const seBusca: Layer = texto("SE BUSCA", 1040, 628, DD - 0.15, 30, HITS.busca, { ...SELLO, transform: "rotate(-5deg)" }, 0, 563.4, { mv: SOME(538.45, 538.65) });
const desdeNota: Layer = texto("= desde 1962", 985, 590, DD - 0.15, 13, 536.6, NOTA, 0.35, 540.0, { mv: SOME(538.42, 538.6) });
const peloNota: Layer = texto("= cabello: gris", 1080, 682, DD - 0.15, 13, 538.55, NOTA, 0.4, 563.4, { mv: SOME(539.65, 539.8) });
// a régua de idade a giz, no ar: 1920 … 1970 ≈ 2015 … 2030 (o corte guarda espaço para 99 e 100); a marca anda e a idade conta
const REGUA_C: V2 = [740, 250], REGUA_W = 650, REGUA_H = 56;
const fr = (y: number) => (y <= 1970 ? 0.04 + ((y - 1920) / 50) * 0.41 : y >= 2015 ? 0.52 + ((y - 2015) / 15) * 0.44 : 0.45 + ((y - 1970) / 45) * 0.07);
const anoAt = (t: number) => kf(t, [[541.2, 1926.67], [541.7, 1962.45], [541.85, 1962.45], [542.6, 2025.7], [544.95, 2025.7], [545.88, 2026.7]], io)[0];
const Regua: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), abre = outC(lin(NOW, 540.85, 541.25)), ano = anoAt(NOW), idade = Math.max(0, Math.floor(ano - 1926.67));
  const x = (y: number) => fr(y) * w, cem = NOW >= HITS.cien, lim = NOW >= 542.09, o = 1 - lin(NOW, 547.3, 547.6);
  const ticks: number[] = []; for (let y = 1920; y <= 1970; y += 5) ticks.push(y); for (let y = 2015; y <= 2030; y += 1) ticks.push(y);
  const fs = h * 0.4, giz = "rgba(250,248,240,.96)", sombra = "rgba(0,0,0,.6)";
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible", clipPath: `inset(-300% ${(1 - abre) * 100}% -300% -5%)` }}>
        {[sombra, giz].map((c, k) => (
          <g key={k} stroke={c} strokeWidth={k ? 3.5 : 8} strokeLinecap="round" fill="none">
            <path d={`M ${x(1920)} ${h * 0.3} L ${x(1970)} ${h * 0.3} M ${x(2015)} ${h * 0.3} L ${x(2030)} ${h * 0.3}`} />
            <path d={`M ${x(1970) + 6} ${h * 0.3} q 6 -10 12 0 t 12 0 t 12 0`} />
            {ticks.map((y) => { const big = y % 10 === 0 || y === 2025 || y === 2026; return <path key={y} d={`M ${x(y)} ${h * 0.3 - (big ? h * 0.22 : h * 0.12)} L ${x(y)} ${h * 0.3 + (big ? h * 0.22 : h * 0.12)}`} />; })}
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(-300% ${(1 - abre) * 100}% -300% -5%)` }}>
        {[1940, 2030].map((y) => <div key={y} style={{ position: "absolute", left: x(y), top: h * 0.62, transform: "translateX(-50%)", fontFamily: "Baloo", fontSize: fs * 0.85,
          color: giz, WebkitTextStroke: `4px ${sombra}`, paintOrder: "stroke fill" }}>{y}</div>)}
        {([[1926.67, "1926", 541.2], [1962.45, "1962 · FUGA", 541.7]] as [number, string, number][]).map(([y, txt, t0], i) => NOW >= t0 ? (
          <div key={i} style={{ position: "absolute", left: x(y), top: h * 0.55, transform: `translateX(-50%) scale(${pop(NOW, t0)})`, fontFamily: "Baloo", fontSize: fs * 1.05,
            color: "#ffd84a", WebkitTextStroke: `5px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{txt}</div>) : null)}
      </div>
      {/* o limite dos Marshals: 99 anos */}
      {lim ? <div style={{ position: "absolute", left: x(2025.67) - 3, top: -h * 0.2, width: 6, height: h * 1.0, background: "#ff4a3a", boxShadow: "0 0 0 2px #000", transform: `scaleY(${pop(NOW, 542.09)})` }} /> : null}
      {lim ? <div style={{ position: "absolute", left: x(2025.67), top: h * 0.86, transform: `translateX(-82%) scale(${pop(NOW, 542.09)})`, fontFamily: "Baloo", fontSize: fs * 1.05, color: "#fff",
        background: RED, padding: "0 10px", borderRadius: 8, whiteSpace: "nowrap", boxShadow: "0 3px 8px rgba(0,0,0,.5)" }}>LÍMITE · 99 AÑOS</div> : null}
      {/* a marca que anda: triângulo e a idade */}
      {NOW >= 541.15 ? <div style={{ position: "absolute", left: x(ano), top: h * 0.08, transform: "translate(-50%, -100%)" }}>
        <div style={{ transform: `scale(${cem ? 1 + 0.3 * outC(lin(NOW, HITS.cien, HITS.cien + 0.2)) : pop(NOW, 541.15)})`, transformOrigin: "50% 100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: "Baloo", fontSize: fs * 1.6, lineHeight: 1.05, padding: "2px 12px 0", borderRadius: 10, whiteSpace: "nowrap",
            background: cem ? "linear-gradient(135deg, #8a5a14, #f2cf6a 40%, #9c6a1a)" : "#1d2a5c", color: cem ? "#2a1804" : "#ffd84a", border: "3px solid #000" }}>
            {idade} {idade === 1 ? "AÑO" : "AÑOS"}</div>
          <div style={{ width: 0, height: 0, borderLeft: `${h * 0.16}px solid transparent`, borderRight: `${h * 0.16}px solid transparent`, borderTop: `${h * 0.22}px solid ${cem ? "#c99410" : "#ffd84a"}` }} />
        </div>
      </div> : null}
    </div>
  );
};
const regua: Layer = papel((w, h) => <Regua w={w} h={h} />, REGUA_C[0], REGUA_C[1], DG, REGUA_W, REGUA_H, { from: 540.8, to: 547.65 });
// «Una ficha abierta no prueba que esté vivo. Prueba que nadie ha podido demostrar que murió.»
const abierta: Layer = texto("● ABIERTA", 1060, 455, DD - 0.2, 30, 549.07, VERDE, 0, 553.6);
const vivo: Layer = texto("¿VIVO? NO LO PRUEBA", 990, 400, DG, 36, 550.64, GIZ, 0.4, 552.0);
const demostrado: Layer = texto("¿MUERTO? NADIE LO DEMOSTRÓ", 630, 285, DG, 40, 552.41, GIZ, 0.55, 553.75);
// a carta, entre as duas fichas (sai antes do quadro central)
const CARTA_W = 170;
const carta: Layer = papel((w, h) => <Carta w={w} h={h} marca={553.78} />, 880, 712, DD - 0.08, CARTA_W, cartaH(CARTA_W), { from: 553.3, to: 557.1,
  mv: (t) => { const e = outC(lin(t, 553.35, 553.75)), sai = io(lin(t, 556.65, 557.05)); return { ...mvp(-200 * (1 - e), 320 * (1 - e) + 420 * sai), rot: -18 * (1 - e) + 3 }; } });
const todosNota: Layer = texto("= «todos lo logramos esa noche»", 1025, 737, DD - 0.2, 12, 554.2, { ...NOTA, color: "#ffd84a", WebkitTextStroke: "3px #000", paintOrder: "stroke fill" }, 0.5, 556.75);
// o quadro central: «Para un archivo… murió esa noche. Para otro, sigue prófugo.»
const murio: Layer = texto("MURIÓ ESA NOCHE", 700, 315, DD - 0.3, 52, 558.96, RUBRO, 0, 563.4, { mv: SOME(562.05, 562.2) });
const profugo: Layer = texto("SIGUE PRÓFUGO", 1130, 440, DD - 0.3, 58, 560.91, YELLOW, 0, 563.4, { mv: SOME(562.05, 562.2) });

// ---------------------------------------------------------------------------------------------------------------------
// 4 · «Y ya tiene canas» (562 → 566): um velho de costas, grisalho, no fundo do corredor, contra a luz (sem rosto); some atrás
// da caixa do arquivo; no lugar dele, a giz: «NADIE ESCAPÓ» ?
// ---------------------------------------------------------------------------------------------------------------------
const SIL_D = 20, SIL_PE: V2 = [600, 470], SIL_HP = 300, SIL_W = (300 * 495) / 1170;
const Silueta: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <Img src={staticFile(`${DIR}c9-frank-viejo-silueta.png`)} maxRetries={10} style={{ width: w, height: h, filter: "brightness(.62) contrast(1.12) saturate(.45)" }} />
);
const silueta: Layer = papel((w, h) => <Silueta w={w} h={h} />, SIL_PE[0], SIL_PE[1] - SIL_HP / 2, SIL_D, SIL_W, SIL_HP, { from: 562.1, to: 565.9, sharp: false,
  mv: (t) => { const anda = lin(t, 563.45, 565.6); return { ...mvp(-150 * anda, -passo(t, 563.45, 565.6, 3) - 14 * anda), s: 1 - 0.1 * anda, o: lin(t, 562.1, 562.45) * (1 - lin(t, 565.3, 565.85)) }; } });
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", mixBlendMode: "screen",
  background: "radial-gradient(ellipse at 50% 50%, rgba(255,236,196,.75), rgba(255,220,160,.25) 40%, rgba(255,220,160,0) 70%)" }} />;
const luzSil: Layer = papel((w, h) => <Luz w={w} h={h} />, SIL_PE[0] - 20, SIL_PE[1] - 160, SIL_D + 0.5, 520, 460, { from: 561.9, to: 566.3, mv: (t) => ({ o: lin(t, 561.9, 562.5) * (1 - lin(t, 565.8, 566.3)) }) });
const nadieGiz: Layer = texto("«NADIE ESCAPÓ»", 560, 330, SIL_D - 0.5, 60, 565.24, { ...GIZ, WebkitTextStroke: "8px rgba(0,0,0,.6)" }, 0.5, 566.6);
const nadieInterr: Layer = texto("?", 760, 300, SIL_D - 0.5, 130, 566.0, YELLOW, 0, 566.7);
// «…busca a un hombre de cien años»
const cienGiz: Layer = texto("100 AÑOS", 905, 345, 10.5, 60, 568.75, YELLOW, 0, 570.2);

// ---------------------------------------------------------------------------------------------------------------------
// 5 · a pergunta (570,1 → 575,3): o delegado estende a carta para quem assiste; a pergunta escrita na tela, à esquerda dele
// ---------------------------------------------------------------------------------------------------------------------
const D_PERG = 7.2, T_PERG = 573.8;
const fsPerg = (s: number) => (s * (D_PERG - camAt(CAM, T_PERG)[3])) / D_PERG;
const perg = (txt: string, sx: number, sy: number, s: number, from: number, style: React.CSSProperties, write = 0): Layer => {
  const p = unproj(CAM, T_PERG, [sx, sy], D_PERG);
  return { ...T(txt, p[0], p[1], D_PERG, fsPerg(s), from, style, write, 575.3), mv: (t: number) => ({ o: 1 - lin(t, 575.0, 575.3) }) };
};
const pergunta: Layer[] = [
  perg("Si esa carta te llegara a ti…", 560, 300, 64, 571.37, { ...LABEL, color: "#fff" }, 1.1),
  perg("¿ACEPTARÍAS", 560, 450, 128, 572.87, YELLOW),
  perg("EL TRATO?", 560, 590, 128, 573.6, YELLOW),
  { ...perg("el trato: la cárcel, un año como máximo, y un médico", 600, 725, 40, 573.75, { ...GIZ, WebkitTextStroke: "5px rgba(0,0,0,.65)" }, 0.5), mv: SOME(574.85, 575.05) },
];

// ---------------------------------------------------------------------------------------------------------------------
// 6 · Lustig (574,6 → 602): a ficha nº 300 e a foto dele sobem da caixa do arquivo; a Torre Eiffel a ouro; «×2», riscado,
// «¿ni una?»; a câmera mergulha nelas e para: a tela final (584,3 em diante) com a metade direita escura e livre
// ---------------------------------------------------------------------------------------------------------------------
const LUS_D = 8.6, LUS_W = 340, LUS_H = (340 * 1747) / 1600;
const Pagina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = clamp((NOW - 576.0) / 0.35);
  return (
    <div style={{ width: w, height: h, position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,.55)" }}>
      <Img src={staticFile(`${DIR}arquivo/c9-lustig-300.jpg`)} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
      {/* «No. 300» no cabeçalho */}
      {p > 0 ? <svg viewBox="0 0 1600 1747" style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
        <ellipse cx={660} cy={98} rx={95} ry={46} pathLength={1} strokeDasharray={`${p * 1.08} 2`} stroke={RED} strokeWidth={10} fill="none" transform="rotate(-4 660 98)" />
      </svg> : null}
    </div>
  );
};
const pagina: Layer = papel((w, h) => <Pagina w={w} h={h} />, 275, 420, LUS_D, LUS_W, LUS_H, { from: 575.3,
  mv: (t) => { const e = outC(lin(t, 575.35, 576.05)); return { ...mvp(0, 330 * (1 - e)), rot: 4 * (1 - e) - 1.5 + 0.4 * Math.sin(t * 0.7) * lin(t, 584.3, 585) }; } });
// a foto com a placa «U.S. PENITENTIARY ALCATRAZ 300», em papel fotográfico, com a etiqueta de prova real
const PRINT_W = 205, PRINT_H = (205 * 678) / 598;
const Retrato300: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: -w * 0.06, top: -w * 0.06, right: -w * 0.06, bottom: -w * 0.3, background: "#f5f0e3", boxShadow: "0 12px 28px rgba(0,0,0,.6)", borderRadius: 4 }} />
    <Img src={staticFile(`${DIR}arquivo/c9-lustig-foto.jpg`)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "contrast(1.05) sepia(.15)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h + w * 0.035, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700,
      fontSize: w * 0.058, lineHeight: 1.2, whiteSpace: "nowrap", color: "#2a2018" }}>FOTO REAL · ALCATRAZ, 1936<br />PRESO 300: VICTOR LUSTIG</div>
  </div>
);
const retrato: Layer = papel((w, h) => <Retrato300 w={w} h={h} />, 420, 372, 8.2, PRINT_W, PRINT_H, { from: 576.2,
  mv: (t) => { const e = outC(lin(t, 576.25, 576.95)); return { ...mvp(30 * (1 - e), 420 * (1 - e)), rot: 9 * (1 - e) + 3.5 + 0.6 * Math.sin(t * 0.9) * lin(t, 584.3, 585) }; } });
// a Torre Eiffel a ouro, desenhada na palavra, e «×2» → riscado → «¿ni una?» (somem antes da tela final)
const Torre: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = clamp((NOW - 577.82) / 0.75), o = 1 - lin(NOW, 582.45, 582.9);
  const d = "M 8 198 Q 34 130 44 46 L 47 14 L 50 2 L 53 14 L 56 46 Q 66 130 92 198 M 26 150 L 74 150 M 35 104 L 65 104 M 43 62 L 57 62 M 30 198 Q 50 160 70 198 M 38 150 L 50 104 L 62 150";
  return (
    <svg viewBox="0 0 100 200" style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      <path d={d} pathLength={1} strokeDasharray={`${p} 1`} stroke="rgba(255,200,90,.35)" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} pathLength={1} strokeDasharray={`${p} 1`} stroke="#3a2208" strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} pathLength={1} strokeDasharray={`${p} 1`} stroke="#f5cf6e" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};
const torre: Layer = papel((w, h) => <Torre w={w} h={h} />, 610, 365, DD - 0.1, 110, 220, { from: 577.8, to: 582.95 });
const Vezes: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 579.4), x = clamp((NOW - 580.85) / 0.3), o = 1 - lin(NOW, 582.45, 582.9);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.5, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`,
        fontFamily: "Baloo", fontSize: h * 0.42, color: "#f5cf6e", WebkitTextStroke: `${h * 0.04}px #3a2208`, paintOrder: "stroke fill" }}>×2</div>
      {x > 0 ? <svg viewBox="0 0 100 50" style={{ position: "absolute", left: w * 0.15, top: 0, width: w * 0.7, height: h * 0.5, overflow: "visible" }}>
        <path d={`M 5 10 L ${5 + 90 * x} ${10 + 30 * x} M 5 40 L ${5 + 90 * x} ${40 - 30 * x}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
      </svg> : null}
      {NOW >= 581.64 ? <div style={{ position: "absolute", left: 0, top: h * 0.5, width: w, height: h * 0.5, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${pop(NOW, 581.64)})`, fontFamily: "Baloo", fontSize: h * 0.3, color: "#ffd84a", WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>¿NI UNA?</div> : null}
    </div>
  );
};
const vezes: Layer = papel((w, h) => <Vezes w={w} h={h} />, 530, 160, DD - 0.15, 200, 150, { from: 579.35, to: 582.95 });

// a tela final, presa à câmera: a metade direita escurece (fica livre para o YouTube); à esquerda «La historia de Lustig →» e
// «SUSCRÍBETE». Nada de texto na metade direita.
const hud = (d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(CAM, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const TelaFinal: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 583.7, 584.45), sx = 140, sy = 110; // (sx, sy) = canto (0, 0) do quadro
  const k1 = pop(NOW, 584.3, 0.35), k2 = pop(NOW, 585.0, 0.35), seta = 14 * Math.max(0, Math.sin((NOW - 584.3) * 4));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: sx, top: sy, width: 1920, height: 1080, opacity: o,
        background: "linear-gradient(90deg, rgba(12,7,4,0) 0%, rgba(12,7,4,0) 44%, rgba(12,7,4,.86) 54%, rgba(12,7,4,.94) 100%)" }} />
      {NOW >= 584.3 ? <div style={{ position: "absolute", left: sx + 470, top: sy + 860, transform: `translate(-50%, -50%) scale(${k1})`, whiteSpace: "nowrap" }}>
        <div style={{ ...SIGN, fontFamily: "Baloo", fontSize: 50, lineHeight: 1.25 }}>La historia de Lustig <span style={{ display: "inline-block", transform: `translateX(${seta}px)` }}>→</span></div>
      </div> : null}
      {NOW >= 585.0 ? <div style={{ position: "absolute", left: sx + 470, top: sy + 990, transform: `translate(-50%, -50%) scale(${k2})`, whiteSpace: "nowrap",
        fontFamily: "Baloo", fontSize: 58, lineHeight: 1.15, color: "#fff", background: "#d61f1f", borderRadius: 18, padding: "4px 40px 0", boxShadow: "0 8px 20px rgba(0,0,0,.5)",
        letterSpacing: 3 }}>SUSCRÍBETE</div> : null}
    </div>
  );
};
const telaFinal: Layer = hud(4.6, (w, h) => <TelaFinal w={w} h={h} />, { from: 583.7 });

// ---------------------------------------------------------------------------------------------------------------------
// planos: um mundo só e uma câmera só; o plano é cortado depois de cada impacto (o empurrão deixa 3% de zoom) e dissolve
// ---------------------------------------------------------------------------------------------------------------------
const FOCO: number[][] = [
  [A, 8.3], [496.1, 8.3], [496.5, 10.5], [497.1, 8.0], [498.6, 8.0], [498.9, 9.5], [500.5, 9.5], [500.8, DG], [502.4, DG], [502.7, 8.0],
  [507.4, 8.0], [507.9, 8.6], [519.35, 8.6], [519.7, DM], [520.95, DM], [521.25, 8.0],
  [522.0, 9.5], [523.5, 9.5], [524.6, 8.0], [532.3, 8.0], [532.9, 9.5], [535.0, 9.5], [535.8, 8.0], [539.8, 8.0], [540.1, 9.5], [540.9, DG],
  [543.6, DG], [543.9, 8.5], [545.7, 8.5], [545.9, DG], [547.1, DG], [547.4, 8.0], [548.6, 8.0], [549.0, 9.0], [553.6, 9.0],
  [554.0, 7.9], [556.8, 7.9], [557.3, 8.0], [562.3, 8.0], [562.6, SIL_D], [566.3, SIL_D], [566.8, 11.5], [570.2, 11.5], [570.6, DM], [575.0, DM],
  [575.6, 8.6], [B, 8.6],
];
const foco = (t: number) => kf(t, FOCO)[0];
const camadas: Layer[] = [FONTES, ...BGP("prof/cen-archivo-mesa", DS), ...marshal,
  bop, gente36, desaparecidos,
  prancha, bloco, ...folhinhas, bulto, gotas, interBulto, cartaMini, interCarta,
  nara, muerteNota, presuntoSello, usms, seBusca, desdeNota, peloNota, regua, abierta, vivo, demostrado, carta, todosNota, murio, profugo,
  luzSil, silueta, nadieGiz, nadieInterr, cienGiz, ...pergunta,
  pagina, retrato, torre, vezes, telaFinal];
const CORTES = [A, 496.3, 511.05, 531.85, 536.65, 546.7, 563.45, B];
const HIT_LIST = Object.values(HITS);
export const SHOTS: Shot[] = CORTES.slice(0, -1).map((a, i) => ({
  a, b: CORTES[i + 1], fade: i === 0 ? 0 : 0.4, cam: CAM, focus: foco,
  // o primeiro plano é a costura: a mesa nítida como o cap. 8 a deixa; o segundo dissolve para a profundidade de campo
  layers: i === 0 ? [FONTES, ...nitido(BGP("prof/cen-archivo-mesa", DS)), ...marshal, bop] : camadas,
  hits: HIT_LIST.filter((h) => h >= a && h < CORTES[i + 1]),
  atmos: i === 0 ? undefined : { poeira: 12, seed: 9 },
}));

// Provas reais em cartão (public/edt/ecr2/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md).
// As páginas do Bureau of Prisons, do Arquivo Nacional e dos Marshals, as fotos de Morris (1960 e o retrato do FBI aos 88) e a
// ficha e a foto de Lustig entram como papel na mesa, com a etiqueta de prova real; aqui fica só o cartaz dos Marshals.
export const CARDS: Card[] = [
  { src: "c9-cartel-marshals", a: 562.45, b: 566.45, w: 430, titulo: "DOCUMENTO REAL · 2014", sub: "Cartel de los US Marshals: Morris «a los 88 años», cabello gris", rot: -2 },
];
