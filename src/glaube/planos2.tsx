// Metade 2 da amostra do Küster Konrad (17,45 → 40 s): planos 4, 5 e 6 do PLANO (videos/glaube-de-camadas-amostra/PLANO.md).
// p4 `brot` (17,45 → 21,30): sai da gravura na sala à noite; quatro JÜNGER no chão da frente ouvem a luz que vem da esquerda
//   (Jesus fora de quadro: claridade, raios e a sombra dele no chão); «harte Rede» a lamparina treme; «murren» viram uns para os
//   outros; «Dann heißt es» a janela amanhece (a estrada) e a câmera sobe em arco e mergulha por ela.
// p5 `weg` (21,30 → 28,30): os JÜNGER de costas sobem o caminho e encolhem; marco «JOHANNES 6,66»; «Kein» (25,09) a cancela «AMT»
//   fantasma é derrubada (impacto 4); «Keine Gebühr» a etiqueta «30 €» cai e é riscada; «Sie gingen einfach» o último some atrás
//   do morro; a câmera sobe ao sol e a luz toma a lente.
// p6 `studio` (28,30 → 40,00): a luz encolhe no refletor; a câmera desce ao palco; «Streit» (28,89) acende «AUSTRETEN?» (impacto 5);
//   chicote ao CHRIST («GEMEINSCHAFT!», aponta em «im Stich»), Konrad vira a cabeça; chicote ao SKEPTIKER («OHNE VEREIN!», moeda em
//   «zahlen?»); «Aber damit…» apaga tudo, foco âmbar no Konrad de dedo erguido, chaves brilhando; fim seco em 40,0.
import React from "react";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { camAt } from "../ponzi/motor";
import { AMBAR, BG, BGP, Cena, DS, F, FACE, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "./kit";
import type { V2 } from "./kit";
import { andar, boneco, pose, pulo, rosto } from "./boneco";
import type { Caminho, Chave } from "./boneco";

const px = (tela: number, d: number) => (tela * d) / 10;   // tamanho de mundo que aparece com `tela` px na câmera em z = 0
// cenário fatiado quando o -prof.json chegou; senão o jpg inteiro em d = 41 (atrás de tudo: o jpg em d = 10 esconderia o que tem d > 10)
const cena = (nome: string): Layer[] => (DS[nome] ? BGP(nome) : [BG(nome, 41)]);
const DB = DS.brot ?? [40.0, 38.01, 31.9, 14.88, 6.0];
const DW = DS.weg ?? [40.0, 21.28, 11.67, 8.57, 6.0];
const DT = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];

// ---------- câmera → tela (para camadas presas à lente) ----------
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => {
  const c = camAt(cam, t), k = F / Math.max(0.3, d - c[3]);
  return [540 + (x - c[1]) * k, 960 + (y - c[2]) * k];
};
// camada que segue a câmera (sempre no meio do quadro) na profundidade d, LW × LH px; `at` devolve, por instante, o ponto de TELA
// (sx, sy) que vira o centro do efeito; o componente recebe esse ponto já em % do próprio elemento.
const LW = 1300, LH = 2200;
type Lente = React.FC<{ t: number; fx: number; fy: number }>;
const naLente = (cam: Key[], d: number, Comp: Lente, at: (t: number) => V2): Layer => {
  const Inner: React.FC = () => {
    const t = useNow(), c = camAt(cam, t), s = d / Math.max(0.3, d - c[3]), [sx, sy] = at(t);
    return <Comp t={t} fx={50 + ((sx - 540) / (LW * s)) * 100} fy={50 + ((sy - 960) / (LH * s)) * 100} />;
  };
  return { html: <Inner />, w: LW, h: LH, x: 0, y: 0, d, sharp: true,
    mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; } };
};
// a luz que toma a lente: centro (fx, fy) %, raio r %, opacidade o
const luz = (fx: number, fy: number, r: number, o: number, ang = 0): React.CSSProperties => {
  const mask = `radial-gradient(circle at ${fx}% ${fy}%, #000 0%, #000 ${r}%, rgba(0,0,0,0) ${r * 1.7 + 1}%)`;
  return { width: LW, height: LH, opacity: o, maskImage: mask, WebkitMaskImage: mask,
    background: `repeating-conic-gradient(from ${ang}deg at ${fx}% ${fy}%, rgba(255,176,70,.34) 0deg 4deg, rgba(255,176,70,0) 4deg 13deg), ` +
      `radial-gradient(circle at ${fx}% ${fy}%, #fffdf3 0%, #fff3cf ${r * 0.5}%, rgba(255,222,150,.92) ${r}%, rgba(255,205,110,0) ${r * 1.7 + 1}%)` };
};

// ---------- recorte que afunda (some atrás do morro): corta por baixo numa linha fixa no mundo ----------
// o boneco desce `desce` (fração da própria altura) entre t0 e t1; o corte fica na linha onde estavam os pés
const Afunda: React.FC<{ t0: number; t1: number; desce: number; children: React.ReactNode }> = ({ t0, t1, desce, children }) => {
  const p = clamp((useNow() - t0) / (t1 - t0));
  const ins = 0.08 + p * desce * (627 / 760);             // pés em 92 % do viewBox; altura do boneco = 627/760 do elemento
  return <div style={{ width: "100%", height: "100%", clipPath: `inset(-40% -40% ${ins * 100}% -40%)` }}>{children}</div>;
};

// =====================================================================================================================
// PLANO 4 · brot (17,45 → 21,30)
// =====================================================================================================================
const A4 = 17.45, B4 = 639 / 30;                           // 21,30: corte no quadro exato
const JD4 = DB[4] - 0.02, JH4 = px(520, JD4);               // chão da frente (p4: y ≥ 1296 da pintura)
const JX4 = [236, 404, 604, 772];
const jpos4 = (i: number) => Wp(JX4[i], 1332, JD4);
// rostos que trocam na palavra (Jesus 17,75 · harte 18,29 · Rede 18,53 · murren 19,59 · Dann 20,42)
const EXPR_RED = ["ueberrascht", "schock", "verwirrt", "nachdenklich"] as const;
const EXPR_MUR = ["wuetend", "skeptisch", "wuetend", "skeptisch"] as const;
const OLHO_MUR: V2[] = [[18, 2], [-18, 2], [18, 2], [-18, 2]];
const balanca: Chave[] = [[19.75, { cab: 9 }, 0.13], [19.9, { cab: -9 }, 0.13], [20.05, { cab: 8 }, 0.13], [20.2, { cab: -2 }, 0.13]];
const juenger4 = (i: number) => pose([
  [0, { o: 0, expr: "ehrfuerchtig", olhar: [-18, -8], cab: -5 }],
  [17.75 + i * 0.07, { o: 1 }, 0.12], ...pulo(17.75 + i * 0.07, 26),
  [i < 2 ? 18.29 : 18.53, { expr: EXPR_RED[i], olhar: [-20, -4], cab: -7, ...(i === 1 ? { be1: 40, be2: 60 } : {}) }],
  [19.59 + i * 0.05, { expr: EXPR_MUR[i], olhar: OLHO_MUR[i], cab: i % 2 ? -7 : 7, be1: 6, be2: 4,
    ...(i === 2 ? { bd1: -100, bd2: -50 } : {}), ...(i === 0 ? { bd1: -35, bd2: -90, be1: 35, be2: 90 } : {}) }],
  ...(i === 3 ? balanca : []),
  [20.42 + i * 0.04, { expr: "ueberrascht", olhar: [8, -20], cab: 0, bd1: -6, bd2: -4, be1: 6, be2: 4 }],
]);
// a janela que amanhece: a estrada (weg) com recorte em arco, à frente da parede (o mergulho atravessa e cai no weg)
const WIN_D = DB[1] - 0.1, WIN_HP = 621;                    // miniatura 2:3 de 621 px (z = 0): cabe na abertura (x 595–860, y 155–565)
const WIN: V2 = Wp(727, 360, WIN_D);
const Amanhece: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const o = outC(lin(useNow(), 20.42, 20.62));
  return <div style={{ width: w, height: h, overflow: "hidden", opacity: o, borderTopLeftRadius: "50% 33.4%", borderTopRightRadius: "50% 33.4%" }}><Cena bg="weg" w={w} h={h} /></div>;
};
const janela = H((w, h) => <Amanhece w={w} h={h} />, WIN[0], WIN[1], WIN_D, px((WIN_HP * 2) / 3, WIN_D), px(WIN_HP, WIN_D));
// lamparina que treme (flama na pintura em 692, 652): «harte Rede» abafa e reacende
const Chama: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), sopro = lin(t, 18.29, 18.4) * (1 - lin(t, 18.6, 18.9));
  const o = (0.62 + 0.16 * Math.sin(t * 23) + 0.1 * Math.sin(t * 37 + 1)) * (1 - 0.75 * sopro) + 0.35 * lin(t, 18.6, 18.7) * (1 - lin(t, 18.7, 19.0));
  return <div style={{ width: w, height: h, opacity: clamp(o), background: "radial-gradient(circle at 50% 55%, rgba(255,236,170,.95) 0, rgba(255,190,80,.55) 22%, rgba(255,170,60,0) 62%)" }} />;
};
// a claridade de Jesus, fora de quadro à esquerda, e a sombra dele estendida no chão até os discípulos
const Claridade: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), o = outC(lin(t, 17.7, 18.0)) * (0.9 + 0.1 * Math.sin(t * 2.3));
  return <div style={{ width: w, height: h, opacity: o, background: "linear-gradient(90deg, rgba(255,246,214,.78) 0%, rgba(255,232,170,.42) 30%, rgba(255,220,150,0) 75%)" }} />;
};
const Sombra: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const o = 0.6 * outC(lin(useNow(), 17.75, 18.1));
  return (
    <svg viewBox="0 0 600 120" width={w} height={h} style={{ opacity: o, filter: "blur(3px)", overflow: "visible" }}>
      <path d="M0 52 C60 30 150 34 250 40 L430 44 C455 28 470 30 478 40 C500 30 540 34 560 58 C540 84 500 88 478 78 C470 90 455 92 430 76 L250 82 C150 88 60 92 0 70 Z" fill="rgba(25,12,4,.85)" />
    </svg>
  );
};
const LUZ_D = DB[3] - 0.1, [LUZX, LUZY] = Wp(150, 800, LUZ_D);
const SOMB_D = DB[3] - 0.04, [SOX, SOY] = Wp(300, 1160, SOMB_D);
const CHAMA_D = DB[2] - 0.1, [CHX4, CHY4] = Wp(692, 650, CHAMA_D);
const cam4: Key[] = [
  K(A4, [0, 0], 0), K(17.75, [-4, 2], 0.03, 0, "l"),
  K(18.2, [-90, 30], 0.5, 0, "o"),                                  // «Jesus hält…»: empurra para o lado da luz
  K(18.5, [-120, 36], 0.62, -1.5, "o"), K(19.45, [-60, 30], 0.82, 0, "io"),  // «harte Rede»: tranco; a mesa
  K(19.8, [-150, 30], 1.2, 1, "o"), K(20.12, [-145, 28], 1.22, 0, "l"),      // «murren»: os dois da esquerda
  K(20.38, [150, 30], 1.25, -1, "o"),                                // os dois da direita
  K(20.86, [330, -760], 4.2, 0, "io"),                               // «Dann heißt es»: sobe em arco à janela
  ...mergulho(20.86, B4, [330, -760], 4.2, WIN, WIN_D, WIN_HP).slice(1),
];
const s4: Shot = { a: A4, b: B4, fade: 0, atmos: { poeira: 16, seed: 41 },
  focus: (t) => (t < 20.5 ? JD4 + 0.6 : JD4 + (WIN_D - JD4) * lin(t, 20.5, 20.9)),
  layers: [...nitido(cena("brot")),
    janela,
    H((w, h) => <Chama w={w} h={h} />, CHX4, CHY4, CHAMA_D, px(300, CHAMA_D), px(300, CHAMA_D), { from: 17.62 }),
    H((w, h) => <Claridade w={w} h={h} />, LUZX, LUZY, LUZ_D, px(900, LUZ_D), px(2300, LUZ_D)),
    H((w, h) => <Sombra w={w} h={h} />, SOX, SOY, SOMB_D, px(620, SOMB_D), px(130, SOMB_D)),
    ...[0, 1, 2, 3].map((i) => boneco("juenger", jpos4(i)[0], jpos4(i)[1], JD4, JH4, juenger4(i), { schild: i === 1 || i === 2 }))],
  cam: cam4 };

// =====================================================================================================================
// PLANO 5 · weg (21,30 → 28,30)
// =====================================================================================================================
const A5 = B4, B5 = 28.3;
const JD5 = DW[3] - 0.02, JH5 = px(460, JD5);               // à frente da fatia do caminho perto (p3, y 990–1290)
const pw = (x: number, y: number): V2 => Wp(x, y, JD5);
// [saída (fora do quadro à esquerda), chegada no alto do caminho, t0, t1, afunda t0, t1]
type Rota = [V2, V2, number, number, number, number];
const ROTAS: Rota[] = [
  [pw(90, 1196), pw(800, 862), 21.44, 25.4, 25.75, 26.1],
  [pw(20, 1200), pw(768, 870), 21.75, 26.0, 26.25, 26.6],
  [pw(-50, 1186), pw(808, 868), 22.1, 26.6, 26.75, 27.1],
  [pw(-110, 1200), pw(780, 872), 22.4, 27.15, 27.27, 27.62],   // o último: some em «einfach»
];
const K_LONGE = 0.42;
const rota = ([de, ate, t0, t1, s0, s1]: Rota): Caminho => (t) => {
  const q = clamp((t - t0) / (t1 - t0)), k = 1 + (K_LONGE - 1) * q, s = clamp((t - s0) / (s1 - s0));
  return { x: de[0] + (ate[0] - de[0]) * q, y: de[1] + (ate[1] - de[1]) * q + s * 1.12 * JH5 * K_LONGE, k };
};
const walker = (i: number): Layer => {
  const R = ROTAS[i], L = boneco("juenger", R[0][0], R[0][1], JD5, JH5,
    pose([[0, { costas: true }], ...andar(R[2], R[5] - R[2], 0.32)]), { caminho: rota(R) });
  return { ...L, html: <Afunda t0={R[4]} t1={R[5]} desce={1.12}>{L.html}</Afunda> };
};
// marco de pedra à beira do caminho
const Marco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = backOut(lin(useNow(), 21.55, 21.8), 1.8);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ width: w * 0.86, height: h * 0.96 * k, background: "#6b5a43", border: `7px solid ${TINTA}`, borderRadius: "48% 48% 8px 8px / 26% 26% 8px 8px",
        boxShadow: "inset -14px -10px 0 rgba(0,0,0,.35), 0 10px 0 rgba(0,0,0,.35)", display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", overflow: "hidden", fontFamily: "Anton", color: FACE, lineHeight: 1.02, textShadow: `3px 3px 0 ${TINTA}` }}>
        <div style={{ fontSize: w * 0.17 }}>JOHANNES</div>
        <div style={{ fontSize: w * 0.3 }}>6,66</div>
      </div>
    </div>
  );
};
const MAR_D = JD5 + 0.012, [MAX, MAY] = Wp(286, 1120, MAR_D);  // centro; pé em y ≈ 1185 da pintura (chão p3)
// cancela de guichê «AMT», fantasma, atravessada no caminho; «Kein» (25,09): a barra voa girando e o poste cai de lado
const Cancela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const vis = outC(lin(t, 23.55, 23.85)) * (1 - lin(t, 25.95, 26.3));
  const pisca = t < 23.95 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 47)) : 1;
  const q = clamp((t - 25.09) / 0.42), cai = 86 * q * q, ricochete = t > 25.51 ? -7 * Math.sin((t - 25.51) * 20) * Math.exp(-(t - 25.51) * 9) : 0;
  const b = outC(lin(t, 25.09, 25.6));
  return (
    <svg viewBox="0 0 420 230" width={w} height={h} style={{ overflow: "visible", opacity: 0.85 * vis * pisca, filter: "drop-shadow(0 0 9px rgba(247,201,72,.85))" }}>
      <g transform={`translate(${b * 260} ${-b * 170 + b * b * 120}) rotate(${b * 230} 220 104)`} opacity={1 - lin(t, 25.4, 25.62)}>
        <rect x="44" y="92" width="370" height="26" fill={FACE} stroke={TINTA} strokeWidth="5" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={74 + i * 68} y={94} width={34} height={22} fill={RUBI} />)}
      </g>
      <g transform={`rotate(${cai + ricochete} 40 228)`}>
        <rect x="28" y="70" width="24" height="158" fill={FACE} stroke={TINTA} strokeWidth="5" />
        <rect x="-26" y="6" width="132" height="66" rx="6" fill={FACE} stroke={TINTA} strokeWidth="6" />
        <text x="40" y="56" textAnchor="middle" fontFamily="Anton" fontSize="48" fill={TINTA}>AMT</text>
      </g>
    </svg>
  );
};
const CAN_D = JD5 + 0.01, [CAX, CAY] = Wp(761, 741, CAN_D);   // poste em x ≈ 615, chão y ≈ 838 da pintura
// etiqueta «30 €» que cai em «Keine» e é riscada em «Gebühr»
const Etiqueta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = clamp((t - 26.12) / 0.26), y = -(1 - q * q) * h * 4.2;
  const ang = -18 + 26 * q + (t > 26.38 ? 5 * Math.sin((t - 26.38) * 22) * Math.exp(-(t - 26.38) * 8) : 0);
  const r = lin(t, 26.4, 26.5), r2 = lin(t, 26.5, 26.6);
  return (
    <div style={{ width: w, height: h, transform: `translateY(${y}px) rotate(${ang}deg)`, opacity: t < 26.12 ? 0 : 1 }}>
      <svg viewBox="0 0 240 130" width={w} height={h} style={{ overflow: "visible" }}>
        <path d="M48 8 H228 V122 H48 L6 65 Z" fill={FACE} stroke={TINTA} strokeWidth="7" strokeLinejoin="round" />
        <circle cx="40" cy="65" r="10" fill={TINTA} />
        <text x="140" y="95" textAnchor="middle" fontFamily="Anton" fontSize="78" fill={TINTA}>30 €</text>
        {r > 0 ? <line x1="62" y1="112" x2={62 + 160 * r} y2={112 - 96 * r} stroke={RUBI} strokeWidth="14" strokeLinecap="round" /> : null}
        {r2 > 0 ? <line x1="62" y1="18" x2={62 + 160 * r2} y2={18 + 96 * r2} stroke={RUBI} strokeWidth="14" strokeLinecap="round" /> : null}
      </svg>
    </div>
  );
};
const ETQ_D = JD5 - 0.02, [ETX, ETY] = Wp(600, 1150, ETQ_D);
const SOL: V2 = Wp(322, 312, DW[0]);
const cam5: Key[] = [
  K(A5, [0, 0], 0), K(21.55, [-3, 2], 0.04, 0, "l"),
  K(22.1, [-120, 80], 0.55, 0, "o"), K(23.25, [-95, 72], 0.66, 0, "l"),      // entram pela esquerda, passam pelo marco
  K(23.7, [40, 80], 0.86, 1, "o"), K(24.6, [62, 84], 0.98, 0, "l"),         // sobem; a cancela aparece
  K(24.92, [150, 100], 1.32, 0, "o"), K(25.7, [158, 96], 1.42, 0, "l"),    // «Kein» (impacto)
  K(26.08, [60, 70], 1.0, -1, "o"), K(26.95, [70, 62], 1.06, 0, "l"),     // «Keine Gebühr»: a etiqueta
  K(27.28, [180, 150], 1.75, 0, "o"), K(27.62, [186, 140], 1.8, 0, "l"),    // o último no alto
  K(B5, [-150, -270], 2.3, -2, "io"),                                // sobe ao sol
];
const Sol: Lente = ({ t, fx, fy }) => {
  const q = lin(t, 27.62, B5), o = outC(lin(t, 27.6, 27.95));
  return <div style={luz(fx, fy, 4 + 150 * q * q, o, t * 50)} />;
};
const s5: Shot = { a: A5, b: B5, fade: 0, hits: [25.09], atmos: { poeira: 8, seed: 52, raios: { x: 0.24, ang: -24, forca: 0.42 } },
  focus: JD5,
  layers: [...nitido(cena("weg")),
    H((w, h) => <Marco w={w} h={h} />, MAX, MAY, MAR_D, px(190, MAR_D), px(250, MAR_D), { from: 21.55 }),
    H((w, h) => <Cancela w={w} h={h} />, CAX, CAY, CAN_D, px(620, CAN_D), px(340, CAN_D), { from: 23.5, to: 26.35 }),
    ...[3, 2, 1, 0].map(walker),
    H((w, h) => <Etiqueta w={w} h={h} />, ETX, ETY, ETQ_D, px(300, ETQ_D), px(162, ETQ_D), { from: 26.1 }),
    { ...naLente(cam5, 5.5, Sol, (t) => proj(cam5, t, SOL, DW[0])), from: 27.58 }],
  cam: cam5 };

// =====================================================================================================================
// PLANO 6 · studio (28,30 → 40,00)
// =====================================================================================================================
const A6 = B5, B6 = 40;
// Konrad no chão da frente (p4); CHRIST e SKEPTIKER atrás dos púlpitos (p2), pés escondidos pelo púlpito
const KD = DT[4] - 0.02, KH = px(560, KD), [KX, KY] = Wp(512, 1336, KD);
const PD = DT[2] + 0.9, PHh = px(700, PD);
const [CX, CY] = Wp(271, 680, PD), [SX, SY] = Wp(756, 680, PD);
const fC = rosto(CX, CY, PHh), fS = rosto(SX, SY, PHh), fK = rosto(KX, KY, KH);
const uK = KH / 627, uS = PHh / 627;
// alvo de câmera que põe o rosto em (540, 560) de tela com a câmera em z
const closeP = (f: V2, z: number): V2 => [f[0], f[1] + (400 * (PD - z)) / 10];
const kon = pose([
  [A6, { expr: "verwirrt", olhar: [-8, -14], cab: -3 }],
  [28.89, { expr: "schock", olhar: [0, -6], cab: 0, bd1: -40, be1: 40, bd2: -30, be2: 30 }], ...pulo(28.89, 34),
  [29.73, { expr: "nachdenklich", olhar: [-22, -6], cab: -8, bd1: -6, be1: 6, bd2: -4, be2: 4 }],     // «Christen»
  [33.25, { expr: "verwirrt", olhar: [22, -6], cab: 8 }],                                             // «im Stich»
  [34.01, { expr: "skeptisch", olhar: [22, -6], cab: 6, bd1: -95, bd2: -70 }],                          // «Skeptiker»
  [35.2, { olhar: [-20, -6], cab: -7, bd1: -6, bd2: -4 }], [36.15, { olhar: [20, -6], cab: 7 }],
  [37.04, { expr: "nachdenklich", olhar: [-18, -4], cab: -6 }],
  [37.55, { expr: "ueberrascht", olhar: [16, -20], cab: 4 }],                                          // a moeda sobe
  [38.46, { expr: "wissend", olhar: [0, -4], cab: 0, boca: "fala" }],                                  // «Aber damit…»
  [38.62, { bd1: -152, bd2: -16 }],                                                                   // dedo para cima
  [39.03, { expr: "aha", cab: 3 }],
]);
const christ = pose([
  [A6, { expr: "neutral", olhar: [12, 0], cab: 3 }],
  [28.89, { expr: "ueberrascht", olhar: [0, -4] }],
  [29.73, { expr: "begeistert", bd1: -128, bd2: -20, olhar: [0, -6] }],                                // «Christen»
  [30.76, { expr: "wissend", bd1: -40, bd2: -112 }],                                                  // «Glaube»: mão no peito
  [31.13, { expr: "begeistert", bd1: -142, bd2: -14, be1: 142, be2: 14 }], ...pulo(31.13, 26),          // «Gemeinschaft»
  [32.41, { expr: "traurig", bd1: -6, bd2: -4, be1: 6, be2: 4, olhar: [6, 6] }],                       // «austritt»
  [33.25, { expr: "wuetend", bd1: -96, bd2: -4, olhar: [22, 0], cab: 6 }],                             // «im Stich»: aponta
  [34.3, { expr: "skeptisch", bd1: -6, bd2: -4, cab: 2, olhar: [18, 0] }],
  [37.55, { expr: "schock", olhar: [18, -14] }],
]);
const skep = pose([
  [A6, { expr: "skeptisch", olhar: [-12, 0], cab: -3 }],
  [28.89, { expr: "wuetend" }],
  [29.73, { expr: "skeptisch", bd1: -40, bd2: -100, be1: 40, be2: 100, olhar: [-18, 0] }],             // braços cruzados
  [33.25, { expr: "ueberrascht", olhar: [-20, -4] }],
  [34.01, { expr: "wuetend", be1: 128, be2: 20, bd1: -6, bd2: -4, olhar: [0, -4] }],                   // «Skeptiker»
  [35.2, { expr: "wissend", be1: 40, be2: 110 }],                                                     // «Ich»: mão no peito
  [35.73, { expr: "begeistert", be1: 140, be2: 16, bd1: -140, bd2: -16 }], ...pulo(35.73, 24),          // «ohne Verein»
  [37.04, { expr: "skeptisch", bd1: -62, bd2: -60, be1: 62, be2: 60 }],                               // «warum…»: ombros
  [37.55, { expr: "lachen", bd1: -150, bd2: -20, be1: 6, be2: 4 }], ...pulo(37.55, 22),                // «zahlen?»: joga a moeda
]);
const LETD = DT[1] - 0.5, [LTX, LTY] = Wp(514, 268, LETD);
const LETREIRO: React.CSSProperties = { color: "#ffe9a8", textShadow: "0 0 18px #ffd34d, 0 0 42px #ff9a2a" };
// placa que sobe de trás da cabeça na palavra
const Sobe: React.FC<{ txt: string; from: number; to: number; w: number; h: number; style: React.CSSProperties }> = ({ txt, from, to, w, h, style }) => {
  const t = useNow(), q = backOut(lin(t, from, from + 0.22), 2.2), sai = lin(t, to - 0.15, to);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center",
      transform: `translateY(${(1 - q) * h * 0.9 + sai * h * 0.6}px) scale(${0.5 + 0.5 * q})`, opacity: q > 0 ? 1 - sai : 0 }}>
      <div style={{ ...PLACA, fontSize: h * 0.52, whiteSpace: "nowrap", ...style }}>{txt}</div>
    </div>
  );
};
const PLD = PD - 0.1;
const placa = (txt: string, f: V2, from: number, to: number, style: React.CSSProperties) =>
  H((w, h) => <Sobe txt={txt} from={from} to={to} w={w} h={h} style={style} />, f[0], f[1] - 0.45 * PHh, PLD, px(560, PLD), px(120, PLD), { from, to });
// a moeda: sai da mão direita erguida do SKEPTIKER em «zahlen?», gira e volta
const MOE_D = PD - 0.15, MAO: V2 = [SX + 165 * uS, SY - 532 * uS];
const Moeda: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = clamp((t - 37.6) / 0.85), y = -4 * p * (1 - p) * h * 7.5;
  return (
    <div style={{ width: w, height: h, transform: `translateY(${y}px) scaleX(${0.15 + 0.85 * Math.abs(Math.cos(t * 26))})`, opacity: t < 37.6 ? 0 : 1 }}>
      <svg viewBox="0 0 100 100" width={w} height={h}><circle cx="50" cy="50" r="44" fill={AMBAR} stroke={TINTA} strokeWidth="8" />
        <text x="50" y="68" textAnchor="middle" fontFamily="Anton" fontSize="52" fill={TINTA}>€</text></svg>
    </div>
  );
};
// brilho nas chaves do Konrad (viewBox 58, −168)
const CHAVE: V2 = [KX + 58 * uK, KY - (168 + 19) * uK];
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), a = t > 38.9 ? Math.max(0, Math.sin(((t - 38.9) / 0.55) * Math.PI)) : 0, b = t > 39.55 ? 0.55 + 0.45 * Math.sin((t - 39.55) * 9) : 0;
  const s = Math.max(a, b);
  return (
    <svg viewBox="-50 -50 100 100" width={w} height={h} style={{ overflow: "visible", opacity: s, transform: `scale(${0.6 + 0.6 * s}) rotate(${t * 60}deg)` }}>
      <path d="M0 -48 L8 -8 L48 0 L8 8 L0 48 L-8 8 L-48 0 L-8 -8 Z" fill="#fff6cf" />
      <circle r="9" fill="#fff" />
    </svg>
  );
};
const cam6: Key[] = [
  K(A6, [-260, -560], 0.5, 0), K(28.72, [-40, -150], 0.72, 0, "o"),               // do refletor ao palco
  K(28.89, [-30, -160], 0.74, 0, "l"), K(29.55, [0, -130], 0.92, 0, "l"),          // «Streit» (impacto)
  K(29.98, closeP(fC, 3.2), 3.2, -2, "o"), K(31.05, [fC[0] + 14, closeP(fC, 3.3)[1] - 12], 3.3, 0, "l"),   // chicote: CHRIST
  K(31.35, [fC[0] + 40, closeP(fC, 2.9)[1] - 40], 2.9, 1, "o"), K(32.25, [fC[0] + 50, closeP(fC, 2.95)[1] - 46], 2.95, 0, "l"),
  K(32.6, [-380, -600], 1.7, 0, "o"), K(33.2, [-360, -590], 1.75, 0, "l"),   // «wer austritt»: os dois e o Konrad
  K(33.7, [40, -160], 1.0, 0, "o"), K(33.95, [50, -170], 1.02, 0, "l"),             // segue o dedo: o Konrad vira a cabeça
  K(34.28, closeP(fS, 3.2), 3.2, 2, "o"), K(35.6, [fS[0] - 14, closeP(fS, 3.3)[1] - 12], 3.3, 0, "l"),     // chicote: SKEPTIKER
  K(35.95, [fS[0] - 40, closeP(fS, 2.9)[1] - 40], 2.9, -1, "o"), K(37.05, [fS[0] - 50, closeP(fS, 2.95)[1] - 46], 2.95, 0, "l"),
  K(37.5, [fS[0] * 0.75, -900], 1.8, 0, "o"), K(38.3, [fS[0] * 0.72, -920], 1.85, 0, "l"),   // a moeda sobe
  K(38.85, [fK[0], 330], 2.2, 0, "o"), K(B6, [fK[0], 340], 2.55, 0, "l"),            // escuro: o Konrad no foco
];
// a luz do sol vira o canhão de luz: abre cheia e encolhe no refletor da esquerda (fora do alto do quadro)
const REFL: V2 = Wp(110, 36, DT[1]);
const Refletor: Lente = ({ t, fx, fy }) => {
  const q = outC(lin(t, A6, 28.7));
  return <div style={luz(fx, fy, 160 * (1 - q) + 3, 1 - lin(t, 28.55, 28.78), t * 50)} />;
};
// luzes apagam: escuro em tudo menos num foco âmbar no Konrad (à frente de tudo, atrás dele)
const Escuro: Lente = ({ t, fx, fy }) => {
  const o = outC(lin(t, 38.4, 38.55));
  return <div style={{ width: LW, height: LH, opacity: o, background: `radial-gradient(ellipse 17% 21% at ${fx}% ${fy}%, rgba(255,196,90,.30) 0%, rgba(255,180,70,.16) 55%, rgba(6,8,14,.94) 100%)` }} />;
};
const s6: Shot = { a: A6, b: B6, fade: 0, hits: [28.89], atmos: { poeira: 16, seed: 63 },
  focus: (t) => (t < 29.6 ? 12 : t < 33.4 ? PD : t < 34.1 ? KD + 2 : t < 38.4 ? PD : KD),
  layers: [...cena("studio"),
    T("AUSTRETEN?", LTX, LTY, LETD, 74, 28.89, LETREIRO),
    boneco("christ", CX, CY, PD, PHh, christ, { sharp: true }),
    boneco("skeptiker", SX, SY, PD, PHh, skep, { sharp: true }),
    placa("GEMEINSCHAFT!", fC, 31.13, 32.4, { transform: "rotate(-4deg)" }),
    placa("OHNE VEREIN!", fS, 35.73, 38.45, { background: RUBI, color: FACE, transform: "rotate(4deg)" }),
    H((w, h) => <Moeda w={w} h={h} />, MAO[0], MAO[1], MOE_D, px(70, MOE_D), px(70, MOE_D), { from: 37.55 }),
    { ...naLente(cam6, KD + 0.01, Escuro, (t) => proj(cam6, t, [KX, KY - KH * 0.55], KD)), from: 38.38 },
    boneco("konrad", KX, KY, KD, KH, kon, { sharp: true }),
    H((w, h) => <Brilho w={w} h={h} />, CHAVE[0], CHAVE[1], KD - 0.01, px(46, KD), px(46, KD), { from: 38.85 }),
    { ...naLente(cam6, 5.5, Refletor, (t) => proj(cam6, t, REFL, DT[1])), to: 28.8 }],
  cam: cam6 };

export const SHOTS2: Shot[] = [s4, s5, s6];
