// Küster Konrad ep. 7, capítulo 6 (136,07 → 169,87 s, quadros 4082–5096): a resposta, a tese, o círculo pago, a pergunta e o laço.
// Abre no âmbar chapado: a câmera está colada na chama da vela da mesa do Konrad na `sakristei` e recua até a sala (a chama do
// cenáculo do cap. 5 vira a chama da vela). O cartão «WARUM NICHT SEINE GEBURT?» desce no fio; em «Weihnachten» desce a coluna
// WEIHNACHTEN e as fichas AUFTRAG · DATUM · URSPRUNG entram apagadas (✗) cada uma na sua palavra; em «Todestag» desce a coluna
// TODESTAG e em «alles da» as três acendem (✓). A câmera desce ao Konrad e TRAVA na tese: a árvore à esquerda acende em
// «verbietet», o pão na mesa em «aufgetragen»; mãos abertas em «hat?». Uma folha cruza a lente e abre no calendário do colega na
// `firma` (APRIL 2026, círculo no 2; o colega embaixo, à direita): o círculo pulsa em «umkringelte»; a câmera recua um passo e em
// 156,24 (impacto) escreve-se «GEDÄCHTNISMAHL» embaixo do dia (destaque) e num cartão grande à esquerda do colega; as luas em
// «Mond»; em «wandert» a folha voa, a câmera chega perto e MÄRZ 2027 (círculo no 22, segunda, lua cheia) fica com a câmera
// travada na data. Outra folha cruza a lente: o Konrad do quadro 0 estende a caneta vermelha a quem assiste, fichas
// GEBURT · TOD · FREIER TAG?; a câmera recua até o quadro 0 (saida) e os dois últimos quadros são abertura() congelada.
import React from "react";
import { Freeze } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, F, FACE, FOLHA, H, K, PLACA, RUBI, T, TINTA, backOut, clamp, lin, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { boneco, pose, pulo } from "../boneco";
import type { Chave } from "../boneco";
import { D_KONRAD0, D_PLACA0, GEDAECHTNIS, KONRAD0, Kalender, Q, abertura, colega, pxw, saida } from "./comum";

const A = Q[5] / 30, B = Q[6] / 30;                        // 136,07 e 169,87
const T_X1 = 4612 / 30;                                     // folha na lente: sacristia → calendário
const T_X2 = 4890 / 30;                                     // folha na lente: calendário → festa
const T_FRZ = 5086 / 30;                                    // daqui ao fim: o quadro 0 congelado

// camada presa à lente: centro na tela (sx, sy), w × h px de tela; d tem de ficar à frente de tudo e atrás da câmera nunca
const lente = (cam: Key[], d: number, sx: number, sy: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), k = (d - c[3]) / d;
    return { dx: ((c[1] + ((sx - 540) * (d - c[3])) / F) * F) / d, dy: ((c[2] + ((sy - 960) * (d - c[3])) / F) * F) / d, s: k }; },
});
// recuo de dentro de uma peça (distância d − z cresce em escala log, chegada seca)
const recuo = (t0: number, t1: number, de: V2, d: number, dist0: number, para: V2, z1: number, n = 16): Key[] => {
  const z0 = d - dist0, d1 = d - z1;
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), e = 1 - Math.pow(1 - u, 2.2), dist = dist0 * Math.pow(d1 / dist0, e), z = d - dist, p = (z0 - z) / (z0 - z1);
    return [t0 + u * (t1 - t0), de[0] + (para[0] - de[0]) * p, de[1] + (para[1] - de[1]) * p, z, 0, "l"] as Key;
  });
};
const pop = (t: number, t0: number, s = 2) => (t < t0 ? 0 : 0.6 + 0.4 * backOut((t - t0) / 0.22, s));

// ---------- a folha que cruza a lente (costura interna, corte no quadro em que ela cobre tudo) ----------
const Blatt: React.FC<{ t0: number; t1: number; vertical?: boolean }> = ({ t0, t1, vertical }) => {
  const t = useNow(), off = ((t - t0) / (t1 - t0) - 0.5) * 2;
  const tx = vertical ? 0 : -off * 1350, ty = vertical ? -off * 2350 : 0;
  return (
    <div style={{ width: 1300, height: 2200, transform: `translate(${tx}px, ${ty}px) rotate(${vertical ? 0 : -3}deg)`, background: FOLHA,
      border: `16px solid ${TINTA}`, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 260, background: TINTA }} />
      {Array.from({ length: 8 }, (_, i) => <div key={`h${i}`} style={{ position: "absolute", left: 0, right: 0, top: 380 + i * 230, height: 5, background: "rgba(17,17,17,.28)" }} />)}
      {Array.from({ length: 6 }, (_, i) => <div key={`v${i}`} style={{ position: "absolute", top: 260, bottom: 0, left: (i + 1) * 182, width: 5, background: "rgba(17,17,17,.28)" }} />)}
    </div>
  );
};

// ================= 1. a sacristia (136,07 → 153,73) =================
const D_FL = 27.84, FL: V2 = [-552.4, -700.4];                        // chama da vela (pintura 385, 607; fatia p2)
const FL_C: V2 = [FL[0], FL[1] + 10];                                  // centro da elipse da chama: a câmera parte daqui
const Chama: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), f = t < A + 0.4 ? 1 : 1 + 0.05 * Math.sin(t * 23) * Math.sin(t * 7.1);
  return (
    <svg width={w} height={h} viewBox="-80 -150 160 300" style={{ overflow: "visible", display: "block" }}>
      <defs><radialGradient id="c6halo"><stop offset="0" stopColor="rgba(247,201,72,.5)" /><stop offset="1" stopColor="rgba(247,201,72,0)" /></radialGradient></defs>
      <ellipse cx={0} cy={-10} rx={80} ry={140} fill="url(#c6halo)" />
      <g transform={`translate(0 10) scale(1 ${f}) translate(0 -10)`}>
        <path d="M 0 -95 C 14 -60 30 -30 30 10 L -30 10 C -30 -30 -14 -60 0 -95 Z" fill={AMBAR} />
        <ellipse cx={0} cy={10} rx={30} ry={62} fill={AMBAR} />
      </g>
    </svg>
  );
};

// enquadramentos (mundo), sempre avançando depois do recuo da chama (sem vaivém): F1 o Konrad diante da cortiça; F2 as duas
// colunas; F2b e F4 um passo mais perto a cada 2–3 s; F5 a tese, travada no rosto do Konrad
const F1: V2 = [0, -200], Z1 = 0.5, F2: V2 = [0, -200], Z2 = 1.5, F2B: V2 = [0, -200], Z2B = 1.9, F4: V2 = [0, -200], Z4 = 2.3;
const F5: V2 = [30, 72.3], Z5 = 3.36, F5B: V2 = [20, 40], Z5B = 2.95;
const CAM1: Key[] = [
  ...recuo(A, 136.75, FL_C, D_FL, 0.36, F1, Z1),
  K(137.5, F1, Z1 + 0.05, 0, "l"),
  K(137.95, F2, Z2, 0, "o"), K(140.85, F2, Z2 + 0.08, 0, "l"),
  K(141.25, F2B, Z2B, 0, "o"), K(143.2, F2B, Z2B + 0.04, 0, "l"),
  K(143.6, F4, Z4, 0, "o"), K(144.85, F4, Z4 + 0.04, 0, "l"),
  K(145.28, F5, Z5, 0, "o"), K(149.3, F5, Z5 + 0.03, 0, "l"),           // a tese: 1º pouso
  K(149.85, F5B, Z5B, 0, "o"), K(T_X1, F5B, Z5B + 0.03, 0, "l"),         // «ehren»: um passo atrás, os dois caminhos entram (crítica-1)
];
// crítica-1 (15/12): 8,4 s de close parado na tese → 2º pouso e as duas placas dos dois caminhos, cada uma na sua palavra
const Wege: React.FC = () => {
  const t = useNow();
  const pl: [string, number, number, string][] = [["NICHT VERBOTEN", 151.05, 300, TINTA], ["AUFGETRAGEN", 151.95, 815, RUBI]];
  return (
    <div style={{ position: "relative", width: 1080, height: 220 }}>
      {pl.map(([s, t0, x, cor]) => t >= t0 ? (
        <div key={s} style={{ position: "absolute", left: x, top: 110, transform: `translate(-50%, -50%) scale(${pop(t, t0)}) rotate(${cor === RUBI ? 3 : -3}deg)` }}>
          <div style={{ ...PLACA, fontSize: 82, whiteSpace: "nowrap", color: cor }}>{s}</div>
        </div>) : null)}
    </div>
  );
};

// o Konrad (d 5,9): busto embaixo nas colunas, de corpo inteiro e perto na tese (rosto em 540, 650)
const KX = 30, KY = 283.3, KD = 5.9, KH = 356.8;
const konS1: Chave[] = [
  [0, { expr: "wissend", olhar: [8, -16], cab: -4, boca: "fala" }],
  [136.51, { olhar: [0, 0], cab: 0 }],                                                  // «zurück»: para a lente
  [136.99, { expr: "aha", bd1: -150, bd2: -10, olhar: [6, -16] }], ...pulo(136.99, 22), // «Frage»: aponta o cartão
  [137.87, { expr: "wissend", bd1: -6, bd2: -4, olhar: [-12, -16], cab: -6 }],          // «Weihnachten»: olha a coluna
  [138.65, { bd1: -120, bd2: -30, olhar: [0, -4], cab: 0 }],                            // «drei Dinge»
  [139.29, { bd1: -6, bd2: -4 }],
  [139.96, { expr: "nachdenklich", be1: 140, be2: 10, olhar: [-14, -16] }], ...pulo(139.96, 18),   // «Auftrag»
  [140.55, { be1: 6, be2: 4 }],
  [141.31, { expr: "skeptisch", be1: 125, be2: 20 }], ...pulo(141.31, 16),             // «Datum»
  [142.03, { be1: 6, be2: 4 }],
  [142.69, { expr: "nachdenklich", be1: 145, be2: 5, cab: -6 }], ...pulo(142.69, 16),  // «Ursprung»
  [143.07, { be1: 6, be2: 4 }],
  [143.63, { expr: "aha", bd1: -135, bd2: -15, olhar: [14, -16], cab: 6 }], ...pulo(143.63, 22),  // «Todestag»
  [144.29, { expr: "wissend", bd1: -95, bd2: -30, be1: 95, be2: 30, cab: 0, olhar: [0, -6] }],    // «alles da»
  [144.85, { bd1: -6, bd2: -4, be1: 6, be2: 4, olhar: [0, 0] }],
  [145.42, { expr: "wissend", bd1: 25, bd2: 125 }],                                     // «bin überzeugt»: a mão no peito
  [146.36, { bd1: -6, bd2: -4 }],
  [146.48, { cab: -9 }, 0.12], [146.66, { cab: 9 }, 0.12], [146.84, { cab: -6 }, 0.12], [147.02, { cab: 0 }, 0.15],   // «niemand»
  [147.25, { olhar: [-16, -2] }],                                                       // «Baum»: olha a árvore
  [147.91, { olhar: [0, 0], expr: "nachdenklich", bd1: -150, bd2: -8 }],                // «alte Frage»: dedo erguido
  [148.83, { bd1: -6, bd2: -4, expr: "wissend" }],
  [149.85, { expr: "ehrfuerchtig", olhar: [0, -10] }],                                  // «ehren»
  [150.71, { expr: "nachdenklich", be1: 62, be2: -10, olhar: [-16, -4], cab: -5 }],     // «nicht verbietet»: mão aberta à árvore
  [151.95, { be1: 6, be2: 4, bd1: -62, bd2: 10, olhar: [16, -2], cab: 5 }],             // «nur so»: mão aberta ao pão
  [152.79, { expr: "wissend" }],
  [153.29, { expr: "neutral", bd1: -55, bd2: -40, be1: 55, be2: 40, olhar: [0, 0], cab: 0 }], ...pulo(153.29, 14),   // «hat?»
];

// cartão da pergunta (o do cap. 3), pendurado num fio vermelho na frente da cortiça
const Karte: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fs = h * 0.32, sw = 0.8 * Math.sin(t * 1.7);
  return (
    <div style={{ width: w, height: h, transform: `rotate(${sw}deg)`, transformOrigin: "50% -80%", position: "relative" }}>
      <div style={{ position: "absolute", left: "50%", bottom: "100%", width: fs * 0.07, marginLeft: -fs * 0.035, height: 1600, background: RUBI }} />
      <div style={{ width: w, height: h, boxSizing: "border-box", background: FACE, border: `${fs * 0.08}px solid ${TINTA}`, borderRadius: fs * 0.1,
        boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.45)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "Anton", fontSize: fs, lineHeight: 1.08, color: TINTA, textAlign: "center", whiteSpace: "nowrap" }}>
        <div>WARUM NICHT</div><div style={{ color: RUBI }}>SEINE GEBURT?</div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: -fs * 0.1, width: fs * 0.26, height: fs * 0.26, marginLeft: -fs * 0.13, borderRadius: "50%", background: RUBI, border: `${fs * 0.05}px solid ${TINTA}` }} />
    </div>
  );
};
// desce no fio (com um quique) em t0 e sobe de volta em t1
const fio = (t0: number, t1: number, alto = 1300) => (t: number) => {
  const u = clamp((t - t0) / 0.32), v = clamp((t - t1) / 0.3);
  return { dy: -alto * (1 - backOut(u, 1.4)) - 1600 * v * v };
};

// as duas colunas: WEIHNACHTEN (as fichas entram apagadas, ✗) e TODESTAG (as três acendem em «alles da», ✓)
const Spalte: React.FC<{ w: number; h: number; titulo: string; tempos: number[]; ja?: boolean; luz?: number }> = ({ w, h, titulo, tempos, ja, luz = 1e9 }) => {
  const t = useNow(), bw = w * 0.022, fsT = w * 0.13, fs = w * 0.125;
  const itens = ["AUFTRAG", "DATUM", "URSPRUNG"];
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      {[0.12, 0.88].map((x) => <div key={x} style={{ position: "absolute", left: w * x - w * 0.008, bottom: "100%", width: w * 0.016, height: 1600, background: RUBI }} />)}
      <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `${bw}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: `0 ${w * 0.035}px 0 rgba(0,0,0,.45)` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.17, background: TINTA, color: ja ? AMBAR : FACE, fontFamily: "Anton", fontSize: fsT,
        display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{titulo}</div>
      {itens.map((s, i) => {
        const y = h * (0.235 + i * 0.255), sh = h * 0.2, x = w * 0.07, sw = w * 0.86;
        const t0 = ja ? -1 : tempos[i], on = t >= t0, aceso = ja && t >= luz + i * 0.09;
        const k = ja ? (aceso ? 1 + 0.1 * Math.max(0, 1 - (t - luz - i * 0.09) / 0.2) : 1) : pop(t, t0);
        const marca = ja ? outC(lin(t, luz + i * 0.09, luz + i * 0.09 + 0.18)) : outC(lin(t, t0 + 0.12, t0 + 0.3));
        const mx = sw * 0.83, my = sh * 0.5, mr = sh * 0.26;
        return (
          <div key={s} style={{ position: "absolute", left: x, top: y, width: sw, height: sh }}>
            {!on ? <div style={{ position: "absolute", inset: 0, border: `${w * 0.01}px dashed rgba(17,17,17,.35)`, borderRadius: w * 0.02 }} /> :
              <div style={{ position: "absolute", inset: 0, transform: `scale(${k})`, background: aceso ? AMBAR : FACE, border: `${w * 0.012}px solid ${TINTA}`, borderRadius: w * 0.02,
                boxShadow: `0 ${w * 0.012}px 0 rgba(0,0,0,.35)`, display: "flex", alignItems: "center", paddingLeft: w * 0.05, boxSizing: "border-box" }}>
                <span style={{ fontFamily: "Anton", fontSize: fs, color: TINTA, opacity: ja ? (aceso ? 1 : 0.4) : 0.4, whiteSpace: "nowrap" }}>{s}</span>
                <svg width={sw} height={sh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                  {ja ? <path d={`M ${mx - mr} ${my} L ${mx - mr * 0.25} ${my + mr * 0.7} L ${mx + mr} ${my - mr * 0.8}`} fill="none" stroke={TINTA} strokeWidth={w * 0.022}
                    strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - marca} /> : <>
                    <path d={`M ${mx - mr} ${my - mr} L ${mx + mr} ${my + mr}`} stroke={RUBI} strokeWidth={w * 0.026} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(marca * 2)} />
                    <path d={`M ${mx + mr} ${my - mr} L ${mx - mr} ${my + mr}`} stroke={RUBI} strokeWidth={w * 0.026} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(marca * 2 - 1)} /></>}
                </svg>
              </div>}
          </div>
        );
      })}
    </div>
  );
};
const SP_D = 16, SP_W = 640, SP_H = 957, SP_Y = -693;

// a árvore (silhueta escura que acende de leve em «verbietet») e o pão na mesa (acende em «aufgetragen»)
const Baum: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), luz = outC(lin(t, 151.05, 151.45)), o = lin(t, 144.95, 145.2);
  const tiers = [[-100, -66, 24], [-72, -40, 20], [-46, -16, 15], [-22, 6, 10]] as const;   // (y topo, y base, meia-largura) em unidades
  const luzes: V2[] = [[-8, -60], [10, -52], [-14, -34], [6, -26], [16, -30], [-20, -10], [0, -6], [20, -4], [-4, -84], [-10, 2]];
  return (
    <svg width={w} height={h} viewBox="-29 -104 58 104" preserveAspectRatio="none" style={{ overflow: "visible", display: "block", opacity: o }}>
      <defs><radialGradient id="c6baum"><stop offset="0" stopColor="rgba(247,201,72,.5)" /><stop offset="1" stopColor="rgba(247,201,72,0)" /></radialGradient></defs>
      <ellipse cx={0} cy={-45} rx={44} ry={66} fill="url(#c6baum)" opacity={luz} />
      {tiers.map(([y0, y1, r], i) => <path key={i} d={`M 0 ${y0} L ${r} ${y1} L ${-r} ${y1} Z`} fill={TINTA} opacity={0.9} stroke={AMBAR} strokeOpacity={0.35 + 0.4 * luz} strokeWidth={0.8} />)}
      <rect x={-3} y={6} width={6} height={10} fill={TINTA} />
      {luzes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.9} fill={AMBAR} opacity={luz * (0.75 + 0.25 * Math.sin(t * 6 + i))} />)}
      <path d="M 0 -103 l 2.2 4.4 4.8 .7 -3.5 3.4 .8 4.8 -4.3 -2.3 -4.3 2.3 .8 -4.8 -3.5 -3.4 4.8 -.7 Z" fill={luz > 0.01 ? AMBAR : TINTA} />
    </svg>
  );
};
const Brot: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), luz = outC(lin(t, 152.79, 153.15));
  const furos: V2[] = [];
  for (let r = -2; r <= 2; r++) for (let c = -6; c <= 6; c++) if ((c / 7) ** 2 + (r / 2.6) ** 2 < 1) furos.push([c * 12, -18 + r * 7.5]);
  return (
    <svg width={w} height={h} viewBox="-115 -55 230 110" style={{ overflow: "visible", display: "block" }}>
      <ellipse cx={0} cy={-18} rx={150} ry={80} fill={AMBAR} opacity={0.5 * luz} />
      <ellipse cx={0} cy={22} rx={104} ry={18} fill={TINTA} />
      <ellipse cx={0} cy={-14} rx={90} ry={30} fill={luz > 0.5 ? AMBAR : FACE} stroke={TINTA} strokeWidth={5} />
      <ellipse cx={0} cy={-14} rx={78} ry={23} fill="none" stroke={AMBAR} strokeWidth={4} opacity={0.6 + 0.4 * luz} />
      {furos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2} fill={TINTA} opacity={0.6} />)}
    </svg>
  );
};

const L1: Layer[] = [
  ...BGP("sakristei"),
  H((w, h) => <Brot w={w} h={h} />, 922, -255.2, 27.8, 562, 269),
  H((w, h) => <Chama w={w} h={h} />, FL[0], FL[1], D_FL, 160, 300),
  // o cartão da pergunta desce em «zurück zur Frage» e sobe quando as colunas descem
  H((w, h) => <Karte w={w} h={h} />, 0, -665.5, 10, 722, 285, { from: 136.75, to: 137.85, mv: fio(136.75, 137.5) }),
  H((w, h) => <Spalte w={w} h={h} titulo="WEIHNACHTEN" tempos={[139.96, 141.31, 142.69]} />, -369.75, SP_Y, SP_D, SP_W, SP_H,
    { from: 137.87, to: 145.2, mv: fio(137.87, 144.85) }),
  H((w, h) => <Spalte w={w} h={h} titulo="TODESTAG" tempos={[]} ja luz={144.29} />, 369.75, SP_Y, SP_D, SP_W, SP_H,
    { from: 143.63, to: 145.2, mv: fio(143.63, 144.85) }),
  H((w, h) => <Baum w={w} h={h} />, -294, -74.6, 12, 225, 708, { from: 144.95 }),
  boneco("konrad", KX, KY, KD, KH, pose(konS1), { sharp: true }),
  lente(CAM1, 4.6, 540, 330, 1080, 220, <Wege />, { from: 150.9 }),
  lente(CAM1, 4.5, 540, 960, 1300, 2200, <Blatt t0={153.55} t1={2 * T_X1 - 153.55} />, { from: 153.5 }),
];
const s1: Shot = { a: A, b: T_X1, fade: 0, cam: CAM1, focus: (t) => (t < 136.8 ? 27.85 : t < 144.9 ? 16 : 12), layers: L1, atmos: { poeira: 12, seed: 67 } };

// ================= 2. o calendário do colega na `firma` (153,73 → 163,0) =================
// O Kalender cobre o calendário pintado na parede da direita (fatia p1, d 30,29): pintura x 728–1010, y 255–480.
const D_KAL = 30.2, KAL_C: V2 = [1684.6, -1889.8], KAL_W = 1330.7, KAL_H = 1061.7;
const FK: V2 = [1595.9, -1357.1], ZK = 15.41;               // o calendário inteiro (900 × 718 px, y 241–959)
const FK2: V2 = [1467.5, -1350.0], ZK2 = 12.79;             // um passo atrás: calendário (765 px) e o colega (o impacto, as luas)
const geo = (w: number, h: number, ini: number, dia: number) => {
  const top = h * 0.2, cw = w / 7, ch = (h - top - h * 0.03) / 7, i = ini + dia - 1;
  return { top, cw, ch, x: (i % 7) * cw, y: top + ch * (1 + Math.floor(i / 7)) };
};
const Wand: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), a = GEDAECHTNIS[2026], b = GEDAECHTNIS[2027];
  const fl = lin(t, 158.29, 158.62), ga = geo(w, h, a.ini, a.kreis), gb = geo(w, h, b.ini, b.kreis);
  const anel = (g: ReturnType<typeof geo>, t0: number, key: string) => {
    const u = lin(t, t0, t0 + 0.4); if (u <= 0 || u >= 1) return null;
    const r = Math.min(g.cw, g.ch) * 0.62, cx = g.x + g.cw / 2, cy = g.y + g.ch / 2;
    return <ellipse key={key} cx={cx} cy={cy} rx={r * 1.1 * (1 + 0.8 * u)} ry={r * 0.92 * (1 + 0.8 * u)} fill="none" stroke={RUBI} strokeWidth={w * 0.012}
      opacity={1 - u} transform={`rotate(-20 ${cx} ${cy})`} />;
  };
  const lua = pop(t, 159.6), mo = pop(t, 160.85), mar = lin(t, 162.35, 162.9);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      {t >= 158.29 ? <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h }}>
        <Kalender w={w} h={h} mes={b.mes} ini={b.ini} dias={b.dias} kreis={b.kreis} k={outC(lin(t, 159.2, 159.85))} mond={1} />
        <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {mo > 0 ? <rect x={gb.cw * 0.06} y={gb.top + gb.ch * 0.08} width={gb.cw * 0.88} height={gb.ch * 0.84} rx={gb.ch * 0.12} fill="none" stroke={RUBI}
            strokeWidth={w * 0.009} transform={`translate(${gb.cw / 2} ${gb.top + gb.ch / 2}) scale(${mo}) translate(${-gb.cw / 2} ${-gb.top - gb.ch / 2})`} /> : null}
          {lua > 0 ? <g transform={`translate(${gb.x + gb.cw * 0.86} ${gb.y + gb.ch * 0.02}) scale(${lua})`}>
            <circle r={gb.ch * 0.7} fill={AMBAR} opacity={0.35} />
            <circle r={gb.ch * 0.44} fill={FACE} stroke={TINTA} strokeWidth={w * 0.005} />
            <circle cx={-gb.ch * 0.08} cy={-gb.ch * 0.06} r={gb.ch * 0.06} fill={TINTA} opacity={0.15} />
            <circle cx={gb.ch * 0.1} cy={gb.ch * 0.08} r={gb.ch * 0.04} fill={TINTA} opacity={0.15} />
          </g> : null}
          {anel(gb, 161.87, "p22")}
          {mar > 0 && mar < 1 ? <rect x={w * 0.01} y={h * 0.01} width={w * 0.98} height={gb.top * 0.76} fill="none" stroke={AMBAR} strokeWidth={w * 0.012} opacity={1 - mar} /> : null}
        </svg>
      </div> : null}
      {fl < 1 ? <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `translateY(${-h * 2.8 * fl * fl}px) rotate(${-9 * fl}deg)`, transformOrigin: "50% 0%" }}>
        <Kalender w={w} h={h} mes={a.mes} ini={a.ini} dias={a.dias} kreis={a.kreis} k={1} mond={lin(t, 157.45, 157.8)} destaque={t >= 156.24 ? "GEDÄCHTNISMAHL" : undefined} />
        <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{anel(ga, 154.3, "a1")}{anel(ga, 154.62, "a2")}</svg>
      </div> : null}
    </div>
  );
};
// o colega (Testemunha de Jeová) embaixo, à direita, olhando o calendário dele: calmo, educado
const ZX = 1733.4, ZY = -246.3, ZD = 24, ZH = 848.6;
const zCh: Chave[] = [
  [0, { expr: "neutral", olhar: [-12, -14], cab: 4 }],
  [154.27, { expr: "nachdenklich", olhar: [-14, -16] }],
  [157.45, { expr: "aha", be1: 140, be2: 10, olhar: [-14, -16] }], ...pulo(157.45, 16),    // «Mond»: aponta
  [158.29, { be1: 6, be2: 4, expr: "nachdenklich" }],                                        // «wandert»
  [159.13, { expr: "ehrfuerchtig", olhar: [-6, -10], cab: 0 }],                              // «2027»
  [160.85, { expr: "neutral", be1: 150, be2: 6, olhar: [0, 0] }], ...pulo(160.85, 14),       // «Montag»: um dedo
  [162.35, { be1: 6, be2: 4, expr: "ehrfuerchtig" }],                                        // «März»: aceno
  [162.42, { cab: -7 }, 0.12], [162.58, { cab: 0 }, 0.12],
];
const ZEUGE = boneco("zeuge", ZX, ZY, ZD, ZH, pose(zCh), { sharp: true });
const CAM2: Key[] = [
  K(T_X1, FK, ZK), K(155.15, FK, ZK + 0.05, 0, "l"),
  K(155.55, FK2, ZK2, 0, "o"), K(158.2, FK2, ZK2 - 0.05, 0, "l"),               // o impacto e as luas: calendário e o colega
  K(158.6, FK, ZK, 0, "o"), K(T_X2, FK, ZK, 0, "l"),                            // a folha voa; travada na data
];
const KAL = H((w, h) => <Wand w={w} h={h} />, KAL_C[0], KAL_C[1], D_KAL, KAL_W, KAL_H);
// «GEDÄCHTNISMAHL» grande no impacto (o destaque do calendário fica pequeno embaixo do dia): preso à lente, à esquerda do colega
const Mahl: React.FC = () => {
  const t = useNow(), k = pop(t, 156.24, 2.4), sai = lin(t, 157.4, 157.62);
  return (
    <div style={{ width: 620, height: 140, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateX(${-900 * sai * sai}px)` }}>
      <div style={{ ...CARTAO, fontSize: 68, lineHeight: 1.1, whiteSpace: "nowrap", transform: `scale(${k})`, boxShadow: "0 8px 0 rgba(0,0,0,.4)" }}>GEDÄCHTNISMAHL</div>
    </div>
  );
};
// um plano só: o impacto deixa a imagem 3 % maior até o fim dele, o que aqui não pesa (não há portal; o corte é sob a folha)
const s2: Shot = { a: T_X1, b: T_X2, fade: 0, cam: CAM2, focus: 30, hits: [156.24],
  layers: [...BGP("firma"), KAL, ZEUGE, lente(CAM2, 16, 540, 960, 1300, 2200, <Blatt t0={153.55} t1={2 * T_X1 - 153.55} />, { to: 153.95 }),
    lente(CAM2, 16.2, 330, 1190, 620, 140, <Mahl />, { from: 156.24, to: 157.63 }),
    lente(CAM2, 16.4, 540, 960, 1300, 2200, <Blatt t0={162.82} t1={2 * T_X2 - 162.82} vertical />, { from: 162.8 })] };

// ================= 3. a pergunta e o laço (163,0 → 169,87) =================
// O Konrad do quadro 0 (mesma camada de abertura()), de frente, estende a caneta vermelha a quem assiste; fichas no alto.
const FQ: V2 = [-120, 60], ZQ = 1.2, FQ2: V2 = [-130, 70], ZQ2 = 1.5;
const CAM4: Key[] = [
  K(T_X2, FQ, ZQ), K(165.55, FQ, ZQ + 0.03, 0, "l"),
  K(165.95, FQ2, ZQ2, 0, "o"),
  ...saida(167.87, 169.45, FQ2, ZQ2),
];
const konS4: Chave[] = [
  [0, { expr: "wissend", olhar: [0, 0], cab: 0, boca: "fala", bd1: -130, bd2: -10 }],      // estende a caneta
  [163.23, { expr: "aha" }], ...pulo(163.23, 20),                                           // «du:»
  [163.76, { expr: "wissend", cab: -6 }],                                                   // «Geburt»
  [164.7, { cab: 6 }],                                                                      // «Tod»
  [165.02, { cab: 0, expr: "nachdenklich", olhar: [6, -6] }],                               // «freier Tag»
  [165.87, { expr: "wissend", olhar: [0, 0] }],
  [166.57, { expr: "aha" }], ...pulo(166.57, 14),                                           // «rot»
  [167.03, { expr: "wissend" }],
  [167.41, { bd1: -6, bd2: -4 }],                                                           // a caneta vai embora
  [167.87, { olhar: [10, 4], cab: 3 }],
  [169.19, { expr: "nachdenklich", olhar: [16, 8], cab: 6 }],                               // «einer:»: volta à cadeira vazia
  [169.42, { boca: undefined }],
];
const KON4 = boneco("konrad", pxw(-360, D_KONRAD0), pxw(1920 + 120 - 960, D_KONRAD0), D_KONRAD0, pxw(760, D_KONRAD0), pose(konS4, KONRAD0), { sharp: true });
// os colegas brindam em «Weihnachtsfeier» e voltam exatamente à pose do quadro 0
const chefCh: Chave[] = [[163.76, { expr: "aha" }], [164.7, { expr: "lachen" }], [168.6, { bd1: -150, bd2: -15 }], [168.95, { bd1: -120, bd2: -40 }]];
const kgCh: Chave[] = [[165.02, { expr: "aha", cab: -6 }], [165.6, { expr: "lachen", cab: 0 }], [168.6, { be1: 145, be2: 15 }], [168.95, { be1: 110, be2: 40 }]];
const kCh: Chave[] = [[164.7, { expr: "nachdenklich", olhar: [-14, -4] }], [165.5, { expr: "neutral", olhar: [-12, 0] }], [168.6, { bd1: -125, bd2: -35 }],
  [168.95, { bd1: -95, bd2: -60 }]];

// fichas, caneta e o brilho dela (presos à lente: a câmera segura enquanto eles existem)
const Frage: React.FC = () => {
  const t = useNow(), sai = lin(t, 167.42, 167.8), dyS = -760 * sai * sai;
  const fichas: [string, number, number][] = [["GEBURT", 163.76, 200], ["TOD", 164.7, 445], ["FREIER TAG?", 165.02, 765]];
  const p = outC(lin(t, 163.12, 163.5)), po = lin(t, 167.42, 167.75);
  const px = 650 + 120 * p + 700 * po * po, py = 1443 - 643 * p, ps = 0.25 + 0.55 * p;
  const tampa = outC(lin(t, 166.57, 166.85));
  return (
    <div style={{ position: "relative", width: 1080, height: 1920 }}>
      {fichas.map(([s, t0, x]) => t >= t0 ? (
        <div key={s} style={{ position: "absolute", left: x, top: 380 + dyS, transform: `translate(-50%, -50%) scale(${pop(t, t0)})` }}>
          <div style={{ ...PLACA, fontSize: 70, whiteSpace: "nowrap", color: s === "TOD" ? RUBI : TINTA }}>{s}</div>
        </div>) : null)}
      {t >= 163.12 ? <div style={{ position: "absolute", left: px, top: py, transform: `translate(-50%, -50%) rotate(-30deg) scale(${ps})` }}>
        <svg width={560} height={120} viewBox="-280 -60 560 120" style={{ overflow: "visible", display: "block" }}>
          <path d="M -280 -14 L -232 -34 L -232 34 L -280 14 Z" fill={RUBI} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-232} y={-42} width={64} height={84} fill={TINTA} />
          <rect x={-170} y={-50} width={330} height={100} rx={16} fill={RUBI} stroke={TINTA} strokeWidth={9} />
          <rect x={-60} y={-50} width={70} height={100} fill={FACE} stroke={TINTA} strokeWidth={6} />
          <g transform={`translate(${190 + 160 * tampa} ${-60 * tampa}) rotate(${40 * tampa})`} opacity={1 - lin(t, 166.75, 166.95)}>
            <rect x={-34} y={-54} width={120} height={108} rx={18} fill={TINTA} />
            <rect x={60} y={-70} width={16} height={60} rx={6} fill={TINTA} />
          </g>
        </svg>
      </div> : null}
    </div>
  );
};

const L4: Layer[] = [
  ...nitido(BGP("firma")),
  colega("chef", chefCh), colega("kollegin", kgCh), colega("kollege", kCh),
  KON4,
  T("KEIN WEIHNACHTEN?", 0, pxw(300 - 960, D_PLACA0), D_PLACA0, 84, 169.05, PLACA),
  lente(CAM4, 2.0, 540, 960, 1080, 1920, <Frage />, { to: 167.85 }),
  lente(CAM4, 1.8, 540, 960, 1300, 2200, <Blatt t0={162.82} t1={2 * T_X2 - 162.82} vertical />, { to: 163.2 }),
];
const s4: Shot = { a: T_X2, b: T_FRZ, fade: 0, cam: CAM4, focus: 10, layers: L4 };
// o laço: o quadro 0 exato (camadas congeladas no instante 0)
const s5: Shot = { a: T_FRZ, b: B, fade: 0, cam: [[T_FRZ, 0, 0, 0, 0]], focus: 10, clock: () => 0,
  layers: abertura().map((l) => (l.html ? { ...l, html: <Freeze frame={0}>{l.html}</Freeze> } : l)) };

export const CAP6: Shot[] = [s1, s2, s4, s5];
