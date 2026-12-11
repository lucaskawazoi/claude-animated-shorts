// Küster Konrad ep. 4, capítulo 1 (quadros 0–652, 0 → 21,73 s), batidas 1–3: «Katholisch, evangelisch, orthodox: Was ist eigentlich der Unterschied?»
// Plano 1 (0 → 20,10), UMA câmera: o quadro 0 (três igrejas em moldura de papel) → placas caem em cada nome → o quadro racha em 4,01
//   (impacto) → o Konrad atira o contracheque na lente (rk / ev, impacto em 8,03) → a página do credo cai por cima, a câmera pousa na
//   tarja vermelha → três tiras (KATH., EV., ORTH.) → volta à tarja: rachadura e contador «1000+ JAHRE» → a câmera mergulha na tarja e o
//   vermelho toma a lente (costura interna).
// Plano 2 (20,10 → 21,73): o vermelho sobe como cortina e revela o Konrad com a Bíblia de fita vermelha; ela abre («Die 1. Epistel S. Pauli
//   an die Korinther»); a câmera mergulha na gravura (cenário `korinth`) até enchê-la exatamente em 652 (costura com o cap. 2).
// Peças novas (só aqui): LohnJ, CredoRiss, Tira, Zaehler, Bibel, Moldura, Cortina.
import React from "react";
import { camAt } from "../../ponzi/motor";
import type { Layer, Key, Shot } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, lin, mergulho, outC, portal, useNow } from "../kit";
import { boneco, pose, pulo } from "../boneco";
import type { Chave } from "../boneco";
import { CredoSeite, Lohnzettel, abertura } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;   // tamanho de mundo que aparece com `tela` px na câmera em z = 0
const FIM1 = 20.1, FIM = 652 / 30;                         // costura vermelha interna (quadro 603) e fim do capítulo (quadro 652)

// =====================================================================================================================
// Peças
// =====================================================================================================================
// Contracheque do quadro 0..: as letras da confissão aparecem em «rk» (6,81) e viram «ev» (7,61), com um pulinho
const LohnJ: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const tc = t < 6.81 ? 0 : t < 7.61 ? 6.81 : 7.61;
  const konf = tc === 0 ? " " : tc === 6.81 ? "rk" : "ev";
  const pop = tc ? 1 + 0.04 * Math.exp(-(t - tc) / 0.1) : 1;
  return <div style={{ width: w, height: h, transform: `scale(${pop})` }}><Lohnzettel w={w} h={h} konf={konf} /></div>;
};

// Página do credo com a rachadura que sai da tarja em «streiten» (17,31)
const RISSE: number[][][] = [   // pontos em % da página, a partir da tarja
  [[53.7, 42.4], [57, 38], [60, 45], [64, 40], [68, 48], [73, 43], [78, 50], [84, 45], [90, 52], [100, 47]],
  [[53.7, 42.4], [50, 47], [46, 41], [41, 49], [36, 44], [30, 51], [24, 45], [16, 52], [8, 46], [0, 50]],
  [[53.7, 42.4], [52, 36], [55, 30], [51, 24], [54, 16], [50, 8], [52, 0]],
  [[53.7, 42.4], [56, 50], [52, 58], [57, 66], [53, 74], [56, 84], [52, 92], [54, 100]],
];
const CredoRiss: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 17.31, 17.85));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <CredoSeite w={w} h={h} wort="tarja" />
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
        {RISSE.map((pts, i) => (
          <path key={i} d={pts.map(([x, y], j) => `${j ? "L" : "M"}${(x * w) / 100} ${(y * h) / 100}`).join(" ")} fill="none" stroke={TINTA} strokeWidth={h * 0.016}
            strokeLinejoin="bevel" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, Math.max(0, p * 1.2 - i * 0.05))} />
        ))}
      </svg>
    </div>
  );
};

// Tira da linha do credo (KATH. / EV. com a tarja; ORTH. com o vão tracejado que pulsa em «fehlt», 14,69)
const Tira: React.FC<{ w: number; h: number; tag: string; wort: "tarja" | "fehlt" }> = ({ w, h, tag, wort }) => {
  const t = useNow(), fs = h * 0.32;
  const pulso = wort === "fehlt" && t >= 14.69 ? 1 + 0.16 * Math.exp(-(t - 14.69) / 0.3) : 1;
  const vao = wort === "tarja"
    ? <span style={{ display: "inline-block", width: "3.4em", height: "0.9em", background: RUBI, verticalAlign: "-0.1em", borderRadius: fs * 0.08 }} />
    : <span style={{ display: "inline-block", width: "3.4em", height: "0.9em", borderBottom: `${fs * 0.09}px dashed ${RUBI}`, verticalAlign: "-0.1em", transform: `scale(${pulso})`,
        background: t >= 14.69 ? "rgba(142,27,27,.14)" : undefined }} />;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", display: "flex", background: FOLHA, border: `${h * 0.05}px solid ${TINTA}`, boxShadow: `0 ${h * 0.09}px 0 rgba(0,0,0,.4)` }}>
      <div style={{ ...CARTAO, width: "29%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: h * 0.4, padding: 0,
        borderLeft: `${h * 0.1}px solid ${RUBI}` }}>{tag}</div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FRAKTUR, fontSize: fs, color: TINTA, whiteSpace: "nowrap" }}>
        <span>ex Patre&nbsp;</span>{vao}<span>&nbsp;procedit</span>
      </div>
    </div>
  );
};

// Contador «1000+ JAHRE» (gira 17,95 → 18,85)
const Zaehler: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 17.95, 18.85)), n = Math.round(1000 * p);
  const pop = 0.6 + 0.4 * backOut(lin(t, 17.95, 18.15), 2);
  return (
    <div style={{ ...PLACA, width: w, height: h, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, fontSize: h * 0.6,
      whiteSpace: "nowrap", transform: `scale(${pop})`, color: p >= 1 ? RUBI : TINTA, borderWidth: h * 0.05 }}>{n}{p >= 1 ? "+" : ""} JAHRE</div>
  );
};

// A Bíblia aberta: capa gira em t0 → t0 + 0,24; o cabeçalho em Fraktur entra em tc; a gravura (portal) fica numa camada à frente da página direita.
const Bibel: React.FC<{ w: number; h: number; t0: number; tc: number }> = ({ w, h, t0, tc }) => {
  const t = useNow(), ab = outC(lin(t, t0, t0 + 0.24)), cab = 0.6 + 0.4 * backOut(lin(t, tc, tc + 0.2), 2), vis = t >= tc ? 1 : 0;
  const corpo = "Paulus, beruffen zum Apostel Jhesu Christi, durch den willen Gottes, vnd Bruder Sosthenes, der Gemeine Gottes zu Corinthen.";
  const pg = (lado: number, dentro: React.ReactNode) => (
    <div style={{ position: "absolute", top: 0, left: lado < 0 ? 0 : w / 2, width: w / 2, height: h, boxSizing: "border-box", padding: `${h * 0.06}px ${w * 0.04}px`,
      background: lado < 0 ? "linear-gradient(90deg, #f3e6c4 80%, #d9c79a)" : "linear-gradient(270deg, #f3e6c4 80%, #d9c79a)", fontFamily: FRAKTUR, color: TINTA, overflow: "hidden" }}>{dentro}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 2, transform: `scale(${0.6 + 0.4 * ab})`, opacity: Math.min(1, ab * 3) }}>
      <div style={{ position: "absolute", left: -w * 0.02, top: -w * 0.02, right: -w * 0.02, bottom: -w * 0.02, background: "#1a1410", borderRadius: w * 0.012, boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)` }} />
      {pg(-1, <>
        <div style={{ fontSize: h * 0.088, lineHeight: 1.05, textAlign: "center", transform: `scale(${cab})`, opacity: vis }}>Die 1. Epistel</div>
        <div style={{ fontSize: h * 0.088, lineHeight: 1.05, textAlign: "center", color: RUBI, transform: `scale(${cab})`, opacity: vis }}>S. Pauli an die</div>
        <div style={{ fontSize: h * 0.105, lineHeight: 1.05, textAlign: "center", color: RUBI, transform: `scale(${cab})`, opacity: vis }}>Korinther</div>
        <div style={{ fontSize: h * 0.04, lineHeight: 1.35, marginTop: h * 0.03, textAlign: "justify", opacity: 0.5 }}>{corpo}</div>
      </>)}
      {pg(1, <>
        <div style={{ fontSize: h * 0.08, lineHeight: 1, textAlign: "center", transform: `scale(${cab})`, opacity: vis }}>Das 1. Capitel</div>
        <div style={{ fontSize: h * 0.04, lineHeight: 1.35, marginTop: h * 0.6, textAlign: "justify", opacity: 0.5 }}>{corpo}</div>
      </>)}
      <div style={{ position: "absolute", left: w / 2 - w * 0.004, top: 0, width: w * 0.008, height: h, background: "rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", left: w / 2 - w * 0.01, top: h * 0.98, width: w * 0.02, height: h * 0.16, background: RUBI }} />
      <div style={{ position: "absolute", left: w / 2, top: -w * 0.02, width: w / 2 + w * 0.02, height: h + w * 0.04, background: "#1a1410", transformOrigin: "0% 50%",
        transform: `rotateY(${-180 * ab}deg)`, backfaceVisibility: "hidden", border: `${w * 0.006}px solid #7a5a1e`, boxSizing: "border-box" }} />
    </div>
  );
};
const Moldura: React.FC<{ w: number; h: number; furo: [number, number]; from: number }> = ({ w, h, furo, from }) => {
  const t = useNow(), [fw, fh] = furo, bx = (w - fw) / 2, by = (h - fh) / 2, s = 0.85 + 0.15 * backOut(lin(t, from, from + 0.2), 2);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, display: "block", overflow: "visible" }}>
      <path d={`M0 0 H${w} V${h} H0 Z M${bx} ${by} V${by + fh} H${bx + fw} V${by} Z`} fill={TINTA} fillRule="evenodd" opacity={Math.min(1, (s - 0.85) * 8)} />
      <rect x={bx * 0.45} y={by * 0.45} width={w - bx * 0.9} height={h - by * 0.9} fill="none" stroke={AMBAR} strokeWidth={Math.max(1.5, bx * 0.12)} />
    </svg>
  );
};
// A cortina vermelha (costura): RUBI chapado; no plano 2 sobe e deixa um fio de tinta preta na borda de baixo
const Cortina: React.FC<{ w: number; h: number; borda?: boolean }> = ({ w, h, borda }) => (
  <div style={{ width: w, height: h, background: RUBI, borderBottom: borda ? `${w * 0.02}px solid ${TINTA}` : undefined, boxSizing: "border-box" }} />
);

// =====================================================================================================================
// Plano 1 (0 → 20,10)
// =====================================================================================================================
// Konrad do quadro 0, sempre embaixo à direita (d = 9). Nada antes de t > 0: o quadro 0 fica como o abertura() o desenha.
const KON: Chave[] = [
  [0.3, { boca: "fala", expr: "wissend", olhar: [-16, -20], cab: -6 }],
  [1.17, { olhar: [-2, -22], cab: 0 }],
  [2.08, { olhar: [12, -18], cab: 5 }],
  [2.87, { expr: "verwirrt", olhar: [0, -12], cab: 0, be1: 125, be2: 25 }],                      // «Was ist eigentlich der Unterschied?»
  [4.01, { expr: "schock", olhar: [-8, -12], be1: 6, be2: 4 }], ...pulo(4.01, 50),               // o quadro racha: susto
  [4.17, { expr: "wuetend", olhar: [-20, -8], bd1: -145, bd2: -30 }],                            // arma o braço
  [4.3, { bd1: -10, bd2: -6 }],                                                                  // atira o contracheque na lente
  [4.62, { expr: "nachdenklich", olhar: [-22, -4], cab: -6 }],                                   // «Auf der Lohnabrechnung»
  [6.81, { expr: "aha" }],                                                                       // rk
  [7.61, { expr: "wissend" }],                                                                   // ev
  [8.03, { expr: "ueberrascht", olhar: [-14, -10] }], ...pulo(8.03, 40),
  [8.72, { expr: "nachdenklich", olhar: [-22, -8] }],                                            // a página do credo cai
  [11.21, { expr: "wissend", olhar: [-18, -14] }],                                               // «Wort.»
  [15.78, { expr: "skeptisch", olhar: [-14, -16] }],                                             // «Und über dieses eine Wort»
  [17.31, { expr: "ueberrascht", olhar: [-14, -14] }], ...pulo(17.31, 26),                       // «streiten»
  [19.7, { expr: "aha", olhar: [-16, -16] }],                                                    // «Also fangen wir da an»
];
const racha = (t: number) => backOut(lin(t, 4.01, 4.27), 2.2);
const BASE0 = abertura(racha, KON);

// placas que caem no céu de cada igreja (do mesmo estilo da placa do assunto), uma por nome
const placa = (txt: string, xs: number, ys: number, t0: number, t1: number, rot: number, dir: number): Layer => ({
  ...T(txt, (xs * 11.5) / F, (ys * 11.5) / F, 11.5, 52, t0, { ...PLACA, transform: `rotate(${rot}deg)` }),
  mv: (t) => { const q = 1 - Math.pow(1 - lin(t, t0, t1), 2); return { dx: dir * 70 * (1 - q), dy: -40 * (1 - q), s: 0.6 + 0.4 * q, o: lin(t, t0, t0 + 0.07) }; },   // surge no lugar (de lado saía cortada pela borda), abaixo do título
});
const PLACAS: Layer[] = [
  placa("KATHOLISCH", -330, -690, 0.31, 0.5, -3, -1),
  placa("EVANGELISCH", 25, -620, 1.17, 1.36, 2, 1),
  placa("ORTHODOX", 345, -470, 2.08, 2.27, -2, 1),
];

// contracheque (d = 3): atirado pelo Konrad (começa pequeno na mão dele, em 330, 640), cai torto e a câmera pousa na linha «Konfession»
const LZ_D = 3, LZW = 600, LZH = 810;
const LOHN = H((w, h) => <LohnJ w={w} h={h} />, 0, 0, LZ_D, px(LZW, LZ_D), px(LZH, LZ_D), { from: 4.2, to: 12.4,
  mv: (t) => { const p = lin(t, 4.22, 4.52), e = outC(p);
    return { dx: 330 * (1 - e), dy: 640 * (1 - e), s: 0.12 + 0.88 * backOut(p, 1.4), rot: -4 + 70 * (1 - e), o: 1 - lin(t, 11.9, 12.2) }; } });
const CAM_L: [number, number] = [36, 46];                  // câmera pousada em «Konfession» (z = 0,6): linha à esquerda do centro, longe da legenda
const sigla = (txt: string, t0: number, t1: number, rot: number): Layer =>
  T(txt, CAM_L[0] + (70 * (LZ_D - 0.6 - 0.03)) / F, CAM_L[1] + (-108 * (LZ_D - 0.6 - 0.03)) / F, LZ_D - 0.03, 34, t0, { ...CARTAO, transform: `rotate(${rot}deg)` }, 0, t1);

// página do credo (d = 2,5): cai em 8,72 por cima do contracheque; tarja a 4,3 % da largura e 42,4 % da altura (medir na prancha)
const PG_D = 2.5, PGW0 = 780, PGH0 = 700;
const PG: [number, number] = [-30, -101];
const TARJA: [number, number] = [PG[0] + px(0.043 * PGH0, PG_D), PG[1] + px(-0.076 * PGH0, PG_D)];
const CAM_T: [number, number] = [TARJA[0], TARJA[1] + 46];  // câmera pousada na tarja, tarja em cima da legenda (y ≈ −330)
const PAGINA = H((w, h) => <CredoRiss w={w} h={h} />, PG[0], PG[1], PG_D, px(PGW0, PG_D), px(PGH0, PG_D), { from: 8.72,
  mv: (t) => { const e = outC(lin(t, 8.72, 9.05));
    const o = t < 15.3 ? 1 - lin(t, 12.0, 12.3) : lin(t, 15.3, 15.6);
    return { dy: -1800 * (1 - e), rot: 3 + 25 * (1 - e), o }; } });

// três tiras (câmera em z = 0,3, centro em [0, 0]; legenda abaixo de y = −35)
const TD = 2.0;
const tira = (tag: string, wort: "tarja" | "fehlt", yw: number, t0: number): Layer =>
  H((w, h) => <Tira w={w} h={h} tag={tag} wort={wort} />, 0, yw, TD, px(800, TD), px(150, TD), { from: t0, to: 15.7,
    mv: (t) => { const e = outC(lin(t, t0, t0 + 0.25)), s = lin(t, 15.4, 15.65);
      return { dx: 1000 * (1 - e) - 1200 * s * s, rot: -1.5 + 6 * (1 - e) }; } });
const TIRAS = [tira("KATH.", "tarja", -85, 12.11), tira("EV.", "tarja", -51, 12.55), tira("ORTH.", "fehlt", -17, 14.25)];

// contador e a lente vermelha do fim do plano
const ZAEHL = H((w, h) => <Zaehler w={w} h={h} />, CAM_T[0], CAM_T[1] - 34, TD, px(700, TD) * 0.62, px(170, TD) * 0.62, { from: 17.95, to: 19.62 });
const LENTE = H((w, h) => <Cortina w={w} h={h} />, TARJA[0], TARJA[1], 2.4, 140, 240, { mv: (t) => ({ o: lin(t, 19.85, 20.0) }), from: 19.8 });

// Konrad em BUSTO (fixo na tela, embaixo à direita, cabeça em y ≈ 1190–1500): vem para a frente logo depois do impacto de 4,01 e sai para baixo em 19,4
const CAM1: Key[] = [
    K(0, [0, 0], 0, 0, "l"), K(0.26, [0, 0], 0, 0, "l"),
    K(2.9, [0, 0], 0.15, 0, "l"),                                                           // só um empurrão centrado: o quadro de papel e o Konrad inteiros
    K(3.3, [0, 0], 0.2, 0, "o"), K(4.0, [0, -20], 0.08, 0, "l"),                            // e racha
    K(4.7, CAM_L, 0.6, 0, "o"), K(8.65, CAM_L, 0.6, 0, "l"),                                // pousa em «Konfession» (rk / ev)
    K(9.3, [0, -25], 0.2, 0, "o"), K(10.9, [0, -25], 0.2, 0, "l"),                          // a página do credo cai
    K(11.21, CAM_T, 1.1, 0, "o"), K(11.95, CAM_T, 1.1, 0, "l"),                             // pousa na tarja em «Wort»
    K(12.3, [0, 0], 0.3, 0, "o"), K(15.45, [0, 0], 0.3, 0, "l"),                            // as três tiras
    K(15.9, CAM_T, 1.1, 0, "o"), K(17.3, CAM_T, 1.1, 0, "l"),                               // volta à tarja
    K(17.6, CAM_T, 1.35, 0, "o"), K(19.7, CAM_T, 1.35, 0, "l"),                             // rachadura e contador
    K(FIM1, TARJA, 1.9, 0, "i"),                                                            // mergulho na tarja; o vermelho toma a lente
  ];
const KB_D = 1.8, KB_HW = (777 * KB_D) / F;
const kb = pose([
  [4.0, { expr: "schock", olhar: [-10, -8], cab: 0, boca: "fala" }],
  [4.4, { expr: "wuetend", olhar: [-20, -8], bd1: -6, be1: 6 }],
  [4.62, { expr: "nachdenklich", olhar: [-22, -6], cab: -6 }],
  [5.61, { expr: "aha", olhar: [-14, -22], bd1: -135, bd2: -20 }],                 // «zwei Buchstaben»: aponta para cima
  [6.55, { bd1: -6, bd2: -4, expr: "wissend" }],
  [6.81, { expr: "aha", bd1: -145, bd2: -15, olhar: [-12, -22] }],                 // rk
  [7.61, { be1: 145, be2: 15, bd1: -6, bd2: -4, expr: "begeistert" }],             // ev
  [8.03, { expr: "ueberrascht", be1: 6, be2: 4 }], ...pulo(8.03, 40),
  [8.72, { expr: "nachdenklich", olhar: [-20, -10] }],
  [11.21, { expr: "ueberrascht", olhar: [-10, -16], bd1: -50, bd2: -40 }], ...pulo(11.21, 30),  // «ein einziges lateinisches Wort»
  [11.7, { expr: "wissend", bd1: -6, bd2: -4 }],
  [14.25, { expr: "skeptisch", olhar: [-22, -24], cab: -8 }],                      // olha a tira ORTH.
  [14.69, { expr: "wuetend", olhar: [-22, -24] }],                                 // «fehlt es»
  [15.3, { expr: "skeptisch", olhar: [-14, -16], cab: 0 }],
  [17.31, { expr: "wuetend", olhar: [-6, -14], bd1: -100, bd2: -80, be1: 100, be2: 80 }], ...pulo(17.31, 30),   // «streiten»: briga
  [18.0, { expr: "ueberrascht", olhar: [-20, -26], cab: -8, bd1: -6, bd2: -4, be1: 6, be2: 4 }],               // «mehr als tausend Jahren»: olha o contador
  [18.39, { expr: "ehrfuerchtig", olhar: [-20, -26] }],
  [19.2, { expr: "aha", olhar: [-10, -16], cab: 0 }],
]);
const KB0 = boneco("konrad", 0, 0, KB_D, KB_HW, kb, { sharp: true });
const KBUST: Layer = { ...KB0, from: 4.1, to: 19.8, mv: (t) => {
  const [, cx, cy, cz] = camAt(CAM1, t) as unknown as number[], dist = KB_D - cz;
  const p = outC(lin(t, 4.1, 4.6)), q = lin(t, 19.4, 19.75);
  const sxc = 310 + (250 - 310) * p, syc = 960 + (612 - 960) * p + 800 * q * q;
  return { dx: ((cx + (sxc * dist) / F) * F) / KB_D - KB0.x, dy: ((cy + (syc * dist) / F) * F) / KB_D - KB0.y, s: (dist / KB_D) * (0.35 + 0.65 * p) };
} };
const s1: Shot = { a: 0, b: FIM1, hits: [4.01, 8.03], atmos: { poeira: 12, seed: 3 }, focus: 12,
  layers: [...BASE0.map((l, i) => (i === 4 ? { ...l, to: 4.1 } : l)), KBUST, ...PLACAS, LOHN, sigla("römisch-katholisch", 6.81, 7.61, -3), sigla("evangelisch", 7.61, 8.9, 2), PAGINA, ...TIRAS, ZAEHL, LENTE],
  cam: CAM1 };

// =====================================================================================================================
// Plano 2 (20,10 → 21,73): o vermelho sobe; o Konrad abre a Bíblia; mergulho na gravura (`korinth`)
// =====================================================================================================================
const DD = DS.dreikirchen ?? [40, 40, 21.12, 14.75, 6];
const KD = DD[3] - 0.02, KH = px(860, KD - 0.6);   // Konrad com 860 px de altura na câmera em z = 0,6
const [KX, KY] = Wp(512, 1130, KD);                                       // chão da fatia p3, ao pé da igreja do meio
const T_ABRE = 20.42, T_CAB = 20.62, T_DIVE = 21.0;
const BBD = 4.6, BB: [number, number] = [0, 168], BBW = 331, BBH = 216;   // Bíblia aberta, embaixo, abaixo da legenda
const GRD = BBD - 0.01, GRH = 261, GR: [number, number] = [BB[0] + BBW / 4, BB[1] + 0.12 * BBH];
const GRW_W = (((GRH * 2) / 3) * GRD) / F, GRH_W = (GRH * GRD) / F;
const kon2 = pose([
  [FIM1, { expr: "wissend", olhar: [0, -10], cab: 0, be1: 60, be2: 70, livro: true, boca: "fala" }],
  [T_ABRE, { expr: "begeistert", olhar: [0, -14], cab: 4, be1: 6, be2: 4, livro: false }],
  [20.9, { expr: "wissend", olhar: [0, -10], cab: 0 }],                                    // «wo alle anfangen»
]);
const s2: Shot = { a: FIM1, b: FIM, fade: 0, atmos: { poeira: 14, seed: 5 }, focus: KD,
  layers: [...BGP("dreikirchen", DD),
    boneco("konrad", KX, KY, KD, KH, kon2, { sharp: true }),
    H((w, h) => <Bibel w={w} h={h} t0={T_ABRE} tc={T_CAB} />, BB[0], BB[1], BBD, BBW, BBH, { from: T_ABRE - 0.02 }),
    portal("korinth", GR[0], GR[1], GRD, GRH, { from: T_CAB }),
    H((w, h) => <Moldura w={w} h={h} furo={[w / 1.18, h / 1.12]} from={T_CAB} />, GR[0], GR[1], GRD - 0.005, GRW_W * 1.18, GRH_W * 1.12, { from: T_CAB }),
    H((w, h) => <Cortina w={w} h={h} borda />, 0, 0, 1.5, 140, 240, { to: 20.5,
      mv: (t) => ({ dy: -3200 * outC(lin(t, 20.14, 20.42)) }) })],
  cam: [K(FIM1, [0, 0], 0.45, 0, "l"), K(T_DIVE, [0, 0], 0.6, 0, "o"), ...mergulho(T_DIVE, FIM, [0, 0], 0.6, GR, GRD, GRH)] };

export const CAP1: Shot[] = [s1, s2];
