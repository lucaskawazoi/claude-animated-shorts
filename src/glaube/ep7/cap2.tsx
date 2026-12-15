// Küster Konrad ep. 7 · capítulo 2 · quadros 545–1085 (18,17 → 36,17 s) · Lukas 2 e o Streit (parágrafos 4–5).
// Plano 1 `taufbuch` (18,17 → 20,92): do FOLHA chapado (a página do cap. 1) a câmera recua: era a janelinha fechada no meio
//   da página direita da Bíblia grande no atril («Das Evangelium · St. Lukas», «Das 2. Kapitel»); o Konrad embaixo, à
//   esquerda, aponta a Bíblia; «LUKAS 2» em «Lukas»; a janelinha abre (duas folhas de papel) e mostra Belém; mergulho nela
//   até a gravura encher a lente no quadro 627.
// Plano 2 `bethlehem` (20,92 → 25,85): sai da gravura nas colinas; três pastores de papel sobem de costas no pé do quadro e um
//   anjo de papel recortado (asas, cabeça lisa, sem rosto) desce no céu. Citação (21,45 → 23,30): câmera travada, cartão
//   da Lutherbibel 1912 em Fraktur perto da lente («… denn euch ist heute / der Heiland geboren …», LUKAS 2,11), cada
//   palavra marcada em âmbar quando é dita. «Heute.»: o anjo sobe, o cartão sai por cima e «HEUTE» salta grande — impacto
//   23,97; «Welcher Tag»: o campo de data de papel «__.__.____» pisca vazio e um «?» vermelho bate; os pastores se
//   entreolham e dão de ombros. Uma folha de calendário (DEZEMBER) cruza a lente e cobre o quadro em 775–776.
// Plano 3 `studio` (25,85 → 36,17): a folha passa e abre o estúdio: dois púlpitos acesos e vazios, o Konrad na frente olha um
//   e outro; «STREIT» cai entre eles — impacto e sino 27,13. Chicote ao púlpito verde: «KIRCHEN» (`kirche`) sobe ao púlpito,
//   abre os braços; aponta o céu em «Himmel»; a estrela de papel pendurada acende em «Geburt»; as quatro velas da coroa
//   no púlpito acendem em «feiern wir mit». Chicote ao púlpito vermelho: «ZEUGE JEHOVAS» (`zeuge`) sobe, calmo; UM dedo
//   em «nur»; a câmera abre para a esquerda e a placa «NUR EIN FEST» desce de cima em «Fest»; em «Sein Geburtstag» ele se
//   vira para a estrela, mão espalmada. As luzes apagam do fundo para a frente: parede (35,42), púlpito (35,76), tudo (35,98):
//   preto chapado no fim (quadro 1085).
// Peças novas (só aqui): Bibel (página com janelinha), Laden (as folhas da janelinha), Engel, Zitat, Heute, Datum, Blatt (a
// folha de calendário que cruza a lente), Stern, Kranz, Letreiro STREIT, Desce (placa que desce), Dunkel (luz que apaga).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, PX, RUBI, TINTA, Wp, backOut, lin, mergulho, nitido, outC, portal, useNow } from "../kit";
import type { V2 } from "../kit";
import { ALT, SOLA, boneco, pose, pulo, rosto, vem } from "../boneco";
import { Kalender, Q } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;
const A = Q[1] / 30, B = Q[2] / 30;                    // 18,167 · 36,167
const T12 = 627 / 30, A2 = 627.5 / 30;                 // a gravura enche o quadro no quadro 627; o plano 2 já no 628
const A3 = 775.5 / 30;                                 // a folha de calendário cobre o quadro nos quadros 775 e 776

// ---------- camada presa à lente (como no ep. 5): o conteúdo mantém o tamanho em tela ----------
const LW = 1100, LH = 1940;
const fixo = (cam: Key[], d: number, render: (s: number, t: number) => React.ReactNode, ex: Partial<Layer> = {}): Layer => {
  const Inner: React.FC = () => {
    const t = useNow(), c = camAt(cam, t), s = d / Math.max(0.3, d - c[3]);
    return <div style={{ position: "relative", width: LW, height: LH }}>{render(s, t)}</div>;
  };
  return { html: <Inner />, w: LW, h: LH, x: 0, y: 0, d, sharp: true, mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; }, ...ex };
};
const noPonto = (s: number, sx: number, sy: number, node: React.ReactNode) => (
  <div style={{ position: "absolute", left: LW / 2 + (sx - 540) / s, top: LH / 2 + (sy - 960) / s, transform: `translate(-50%, -50%) scale(${1 / s})` }}>{node}</div>
);
// alvo de câmera: o ponto de mundo w (profundidade d) cai no ponto de tela (sx, sy) com a câmera em z
const mira = (w: V2, d: number, z: number, sx: number, sy: number): V2 => { const k = F / (d - z); return [w[0] - (sx - 540) / k, w[1] - (sy - 960) / k]; };
// o ponto de mundo na profundidade d que aparece em (sx, sy) com a câmera em [c, z]
const noMundo = (c: V2, z: number, d: number, sx: number, sy: number): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
// pés de quem tem o rosto em (sx, sy) com a câmera em [c, z]
const pes = (c: V2, z: number, d: number, hw: number, sx: number, sy: number): V2 => {
  const f = noMundo(c, z, d, sx, sy);
  return [f[0], f[1] + ((SOLA + 490) * hw) / ALT];
};

// =====================================================================================================================
// PLANO 1 · taufbuch (18,17 → 20,92)
// =====================================================================================================================
const DTB = DS.taufbuch ?? [40, 34.32, 24.8, 12.02, 6.0];
const ARQ = (): Layer[] => BGP("taufbuch", DTB).map((l, i) => (i >= 2 ? { ...l, sharp: true } : l));
// a Bíblia aberta por cima do livro pintado no atril (pintura x 385–812, y 432–640)
const BD = DTB[3] - 0.14, BC = Wp(598.5, 536, BD), BWW = px(427 * PX, BD), BHW = px(208 * PX, BD);
const PAG = Wp(705, 536, BD);
// a janelinha da página direita: um retrato 2:3 de Belém (portal), atrás de duas folhas fechadas
const GRD = BD - 0.01, WIN_H = 0.56 * BHW, WIN_W = (WIN_H * 2) / 3, GRH = (WIN_H * F) / GRD;
const GR: V2 = [PAG[0], BC[1] - BHW / 2 + 0.58 * BHW];
const LDD = BD - 0.02;                                   // as folhas da janelinha, à frente do portal
const WX = 0.5 + (GR[0] - BC[0]) / BWW, WY = 0.58, WWF = WIN_W / BWW, WHF = WIN_H / BHW;   // janela em fração da Bíblia
const T_ABRE = 19.98, T_MERG = 20.22;
// enquadramento do pouso: a Bíblia inteira no alto (≈ 760 px), o Konrad embaixo à esquerda
const Z1 = 1.5, C1 = mira(BC, BD, Z1, 540, 640);
const KD1 = DTB[4] - 0.02, KH1 = px(520, KD1);
const [KX1, KY1] = pes(C1, Z1, KD1, KH1, 236, 1430);

const LUK0 = "Und das Kindlein wuchs und ward stark im Geist; und war in der Wüste, bis daß er sollte hervortreten vor das Volk Israel.";
const LUK2 = "Es begab sich aber zu der Zeit, daß ein Gebot von dem Kaiser Augustus ausging, daß alle Welt geschätzt würde. Und diese Schätzung war die allererste und geschah zur Zeit, da Cyrenius Landpfleger in Syrien war. Und jedermann ging, daß er sich schätzen ließe, ein jeglicher in seine Stadt.";
const Bibel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), luk = backOut(lin(t, 19.66, 19.86), 2);
  const pg = (lado: number, dentro: React.ReactNode) => (
    <div style={{ position: "absolute", top: 0, left: lado < 0 ? 0 : w / 2, width: w / 2, height: h, boxSizing: "border-box", padding: `${h * 0.06}px ${w * 0.03}px`,
      background: FOLHA, fontFamily: FRAKTUR, color: TINTA, overflow: "hidden" }}>{dentro}</div>
  );
  const texto = (s: string, n = 1) => <div style={{ fontSize: h * 0.036, lineHeight: 1.35, textAlign: "justify", opacity: 0.42 }}>{Array.from({ length: n }, () => s).join(" ")}</div>;
  const wx = (WX - 0.5) * w, wy = WY * h, ww = WWF * w, wh = WHF * h;          // janela, na página direita
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -w * 0.022, top: -h * 0.045, right: -w * 0.022, bottom: -h * 0.06, background: TINTA, borderRadius: w * 0.01 }} />
      {pg(-1, <>
        <div style={{ fontSize: h * 0.1, lineHeight: 1, textAlign: "center" }}>Das Evangelium</div>
        <div style={{ fontSize: h * 0.17, lineHeight: 1.15, textAlign: "center", color: RUBI, transform: `scale(${t >= 19.66 ? 0.9 + 0.1 * luk : 1})` }}>St. Lukas</div>
        <div style={{ height: h * 0.03 }} />
        {texto(LUK0, 3)}
      </>)}
      {pg(1, <>
        <div style={{ fontSize: h * 0.1, lineHeight: 1, textAlign: "center" }}>Das 2. Kapitel</div>
        <div style={{ position: "absolute", left: w * 0.03, top: h * 0.3, width: wx - ww / 2 - w * 0.05, bottom: h * 0.06, overflow: "hidden" }}>{texto(LUK2, 2)}</div>
        <div style={{ position: "absolute", left: wx + ww / 2 + w * 0.02, top: h * 0.3, right: w * 0.03, bottom: h * 0.06, overflow: "hidden" }}>{texto(LUK2, 2)}</div>
      </>)}
      {/* a moldura da janelinha (fora da área que a lente vê no 1º quadro) */}
      <div style={{ position: "absolute", left: w / 2 + wx - ww / 2 - w * 0.012, top: wy - wh / 2 - w * 0.012, width: ww + w * 0.024, height: wh + w * 0.024,
        border: `${Math.max(2, w * 0.005)}px solid ${TINTA}`, outline: `${Math.max(1, w * 0.002)}px solid ${RUBI}`, outlineOffset: -w * 0.009, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: w / 2 - w * 0.004, top: 0, width: w * 0.008, height: h, background: "rgba(0,0,0,.35)" }} />
    </div>
  );
};
// as duas folhas da janelinha: FOLHA lisa (é o papel que enche a lente no 1º quadro); a emenda aparece no recuo; abrem em T_ABRE
const Laden: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ang = 106 * outC(lin(t, T_ABRE, T_ABRE + 0.3)), emenda = lin(t, 18.36, 18.56);
  const folha = (lado: -1 | 1) => (
    <div style={{ position: "absolute", left: lado < 0 ? 0 : w / 2, top: 0, width: w / 2 + (lado < 0 ? w * 0.012 : 0), height: h, transformOrigin: lado < 0 ? "0% 50%" : "100% 50%",
      transform: `rotateY(${lado < 0 ? ang : -ang}deg)`, background: FOLHA, boxSizing: "border-box",
      borderRight: lado < 0 ? `${Math.max(1, w * 0.008)}px solid rgba(17,17,17,${0.55 * emenda})` : undefined }}>
      <div style={{ position: "absolute", top: "47%", [lado < 0 ? "right" : "left"]: "8%", width: w * 0.05, height: w * 0.05, borderRadius: "50%", background: RUBI, opacity: emenda }} />
    </div>
  );
  return <div style={{ width: w, height: h, position: "relative", perspective: w * 2.2 }}>{folha(-1)}{folha(1)}</div>;
};

// câmera: do papel colado na lente (a 1,0 da folha) recua em zoom de velocidade constante até o pouso; segura; mergulha
const recuo = (t0: number, t1: number, de: V2, z0: number, ate: V2, z1: number, n = 8): Key[] => {
  const d0 = BD - z0, d1 = BD - z1;
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), e = 1 - (1 - u) * (1 - u), dist = d0 * Math.pow(d1 / d0, e), p = (dist - d0) / (d1 - d0);
    return [t0 + u * (t1 - t0), de[0] + (ate[0] - de[0]) * p, de[1] + (ate[1] - de[1]) * p, BD - dist, 0, "l"] as Key;
  });
};
const C1b: V2 = [C1[0] + 6, C1[1] - 4];
const cam1: Key[] = [
  ...recuo(A, 18.74, GR, LDD - 1.0, C1, Z1),
  K(T_MERG, C1b, Z1 + 0.04, 0, "l"),
  ...mergulho(T_MERG, T12, C1b, Z1 + 0.04, GR, GRD, GRH).slice(1),
];
const kon1 = pose([
  [A, { expr: "wissend", olhar: [14, -14], cab: 4, boca: "fala", bd1: -138, bd2: -22 }],
  [18.62, { expr: "begeistert", olhar: [16, -16], cab: 5, bd1: -142, bd2: -18 }], ...pulo(18.62, 18),   // «Weihnachtsgeschichte»
  [19.66, { expr: "aha", olhar: [18, -18], bd1: -158, bd2: -8 }], ...pulo(19.66, 22),                   // «Lukas»: o dedo sobe
  [T_ABRE, { expr: "ueberrascht", olhar: [20, -18], cab: 6, bd1: -110, bd2: -30 }],                      // a janelinha abre
]);
const s1: Shot = { a: A, b: A2, fade: 0, atmos: { poeira: 14, seed: 71 }, cam: cam1, focus: BD,
  layers: [...ARQ(),
    H((w, h) => <Bibel w={w} h={h} />, BC[0], BC[1], BD, BWW, BHW),
    portal("bethlehem", GR[0], GR[1], GRD, GRH, { from: 18.5 }),
    H((w, h) => <Laden w={w} h={h} />, GR[0], GR[1], LDD, WIN_W, WIN_H),
    boneco("konrad", KX1, KY1, KD1, KH1, kon1, { sharp: true, from: 18.72, to: 20.45 }),
    // «LUKAS 2» preso à lente acima da Bíblia; sai por cima antes de a gravura encher o quadro
    fixo(cam1, BD - 0.4, (s, t) => {
      const q = backOut(lin(t, 19.66, 19.88), 2), sai = outC(lin(t, 20.62, 20.82));
      return noPonto(s, 540, 362 - 420 * sai, <div style={{ ...CARTAO, fontSize: 84, lineHeight: 1.1, whiteSpace: "nowrap", transform: `scale(${0.5 + 0.5 * q}) rotate(-2deg)` }}>LUKAS 2</div>);
    }, { from: 19.66, to: 20.84 })] };

// =====================================================================================================================
// PLANO 2 · bethlehem (20,92 → 25,85)
// =====================================================================================================================
const DBE = DS.bethlehem ?? [40, 40, 25.74, 10.96, 6.0];
const T_CIT = 21.45, T_SOLTA = 23.3, T_HEUTE = 23.97;
const CQ: V2 = [-30, -70], ZQ = 0.35;                                  // travada na citação
// os pastores: no chão da frente (p4 começa em y ≈ 1247), pés em y 1275 da pintura, de costas
const SHD = DBE[4] - 0.02, SHH = px(330, SHD);
const SHX = [300, 505, 712], SHF = ["juenger", "mose", "juenger"] as const;
const shPos = (i: number) => Wp(SHX[i], 1275, SHD);
const ZH = 1.05, CH: V2 = (() => { const [x, y] = shPos(1); const f = rosto(x, y, SHH); return mira([f[0] + 40, f[1]], SHD, ZH, 540, 1470); })();
const pastor = (i: number) => {
  const s = i === 1 ? 1 : -1;
  return pose([
    [0, { costas: true, cab: 4 * s }],
    [22.48, { cab: -6 * s, be1: i === 0 ? 70 : 6, be2: i === 0 ? 60 : 4 }],                          // «heute»: olham o anjo
    [T_HEUTE, { bd1: -60, bd2: -30, be1: 60, be2: 30, cab: 0 }], ...pulo(T_HEUTE + i * 0.04, 30),     // «Heute.»
    [24.48 + i * 0.05, { cab: i === 0 ? 14 : i === 2 ? -14 : 10, bd1: -6, bd2: -4, be1: 6, be2: 4 }],   // «Welcher Tag»: entreolham-se
    [25.0 + i * 0.05, { bd1: -38, bd2: -82, be1: 38, be2: 82 }],                                       // «sagt er nicht»: ombros
  ]);
};
const pastores = (): Layer[] => [0, 1, 2].map((i) => {
  const [x, y] = shPos(i), t0 = 20.98 + i * 0.07;
  const L = boneco(SHF[i], x, y, SHD, SHH * (i === 1 ? 1.06 : 1), pastor(i), { schild: false, sharp: true, caminho: vem(t0, 0.34, [x, y + px(760, SHD)], [x, y]) });
  // de costas no pé do quadro: contorno claro para ler a 360 px
  return { ...L, html: <div style={{ width: "100%", height: "100%", filter: `drop-shadow(0 0 5px ${FACE}) drop-shadow(0 0 3px ${FACE})` }}>{L.html}</div> };
});
// o anjo: papel recortado, asas, cabeça lisa (sem rosto), auréola âmbar; desce, anuncia (braço), sobe e sai
const ANG_D = 15, ANG_H = px(330, ANG_D - ZQ);                      // 330 px de alto na citação
const ANG = noMundo(CQ, ZQ, ANG_D, 318, 792);
const Engel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), bate = Math.sin(t * 7) * 5, braco = -150 * outC(lin(t, 21.51, 21.7)) + 40 * lin(t, 23.2, 23.4);
  const brilho = 0.32 + 0.08 * Math.sin(t * 3.1);
  const asa = (s: number) => (
    <g transform={`rotate(${s * (bate - 4)} ${s * 22} -40)`}>
      <path d={`M ${s * 22} -40 C ${s * 70} -120, ${s * 150} -130, ${s * 140} -40 C ${s * 136} -10, ${s * 120} 20, ${s * 96} 44 C ${s * 70} 30, ${s * 52} 20, ${s * 30} 4 Z`}
        fill={FOLHA} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${s * (40 + k * 22)} ${-56 + k * 8} q ${s * 26} 26 ${s * 20} ${60 - k * 6}`} fill="none" stroke={TINTA} strokeWidth={3} opacity={0.55} />)}
    </g>
  );
  return (
    <svg viewBox="-160 -170 320 340" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <ellipse cx={0} cy={-10} rx={150} ry={175} fill={AMBAR} opacity={brilho} style={{ filter: "blur(22px)" }} />
      {asa(-1)}{asa(1)}
      <path d="M -26 -52 L 26 -52 L 70 150 Q 0 166 -70 150 Z" fill={FOLHA} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -8 -40 L -22 140 M 10 -40 L 26 140" stroke={TINTA} strokeWidth={3} opacity={0.4} />
      <g transform={`rotate(${braco} 24 -44)`}><line x1={24} y1={-44} x2={24} y2={46} stroke={TINTA} strokeWidth={12} strokeLinecap="round" />
        <circle cx={24} cy={50} r={11} fill={FOLHA} stroke={TINTA} strokeWidth={5} /></g>
      <line x1={-24} y1={-44} x2={-40} y2={40} stroke={TINTA} strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={-92} r={34} fill={FOLHA} stroke={TINTA} strokeWidth={6} />
      <ellipse cx={0} cy={-136} rx={30} ry={9} fill="none" stroke={AMBAR} strokeWidth={7} style={{ filter: `drop-shadow(0 0 6px ${AMBAR})` }} />
    </svg>
  );
};
const engelMv = (t: number) => {
  const desce = 1 - outC(lin(t, 20.95, 21.42)), sobe = Math.pow(lin(t, T_SOLTA + 0.02, 23.72), 2);
  return { dy: -1350 * desce - 1700 * sobe + 9 * Math.sin(t * 2.3), dx: 120 * sobe };
};
const cam2: Key[] = [
  K(A2, [0, 0], 0), K(T_CIT - 0.04, CQ, ZQ, 0, "o"), K(T_SOLTA, CQ, ZQ, 0, "l"),          // travada na citação
  K(23.74, CH, ZH, 0, "o"), K(A3, [CH[0] + 6, CH[1] - 5], ZH + 0.03, 0, "l"),           // desce aos pastores; «Heute.»
];
// o cartão da citação (Lutherbibel 1912, Lukas 2,11, letra por letra), preso à lente no terço de cima
const ZW: [string, number][][] = [
  [["…", 99], ["denn", 21.51], ["euch", 22.26], ["ist", 22.38], ["heute", 22.48]],
  [["der", 22.58], ["Heiland", 22.68], ["geboren", 22.91], ["…", 99]],
];
const ZFW = 960, ZFH = 410, ZCY = 418;
const Zitat: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "relative", width: ZFW, height: ZFH, background: FOLHA, border: `8px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 16px 0 rgba(0,0,0,.45)" }}>
    <div style={{ position: "absolute", left: 16, right: 16, top: 14, bottom: 14, border: `3px solid ${RUBI}` }} />
    {ZW.map((ln, i) => (
      <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 40 + i * 104, height: 104, display: "flex", justifyContent: "center", alignItems: "center", gap: 22,
        fontFamily: FRAKTUR, fontSize: 80, lineHeight: 1, whiteSpace: "nowrap", color: TINTA }}>
        {ln.map(([w, s], j) => {
          const p = outC(lin(t, s - 0.02, s + 0.14)), heute = w === "heute" && t >= 23.78;
          return <span key={j} style={{ position: "relative", padding: "0 4px", opacity: heute ? 0.25 : 1 }}>
            <span style={{ position: "absolute", left: 0, bottom: 6, height: "46%", width: `${p * 100}%`, background: AMBAR, opacity: 0.85, zIndex: 0 }} />
            <span style={{ position: "relative", color: w === "heute" && t >= s ? RUBI : TINTA }}>{w}</span>
          </span>;
        })}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: 56, lineHeight: 1, color: FACE, background: RUBI, padding: "8px 30px", letterSpacing: 2 }}>LUKAS 2,11</div>
    </div>
  </div>
);
const HEUTE0: V2 = [800, ZCY - ZFH / 2 + 40 + 52];       // onde a palavra «heute» está no cartão (≈)
const HEUTE1: V2 = [540, 486];
const fixos2 = (): Layer[] => [
  fixo(cam2, 3.2, (s, t) => {
    const q = backOut(lin(t, T_CIT, T_CIT + 0.24), 1.8), sai = Math.pow(lin(t, 23.78, 23.96), 2);
    return noPonto(s, 540, ZCY - 900 * sai, <div style={{ transform: `scale(${0.55 + 0.45 * q}) rotate(${-1.5 + 4 * sai}deg)` }}><Zitat t={t} /></div>);
  }, { from: T_CIT, to: 23.97 }),
  fixo(cam2, 3.1, (s, t) => {
    const p = outC(lin(t, 23.8, T_HEUTE)), x = HEUTE0[0] + (HEUTE1[0] - HEUTE0[0]) * p, y = HEUTE0[1] + (HEUTE1[1] - HEUTE0[1]) * p;
    return noPonto(s, x, y, <div style={{ fontFamily: "Anton", fontSize: 260, lineHeight: 1, whiteSpace: "nowrap", color: AMBAR, WebkitTextStroke: `14px ${TINTA}`,
      paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,.45)", transform: `scale(${0.3 + 0.7 * p}) rotate(${-4 * p}deg)` }}>HEUTE</div>);
  }, { from: 23.8 }),
  fixo(cam2, 3.0, (s, t) => {
    const q = backOut(lin(t, 24.48, 24.7), 2), aceso = Math.sin((t - 24.48) * 14) > 0, iq = backOut(lin(t, 24.85, 25.02), 2.4);
    // o campo de data de papel, vazio: «DATUM: __.__.____»; os traços piscam como um cursor
    return <>
      {noPonto(s, 480, 800, <div style={{ fontFamily: "Anton", background: FOLHA, color: TINTA, border: `8px solid ${TINTA}`, boxShadow: "0 12px 0 rgba(0,0,0,.4)",
        width: 760, height: 160, boxSizing: "border-box", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12, padding: "0 0 26px", fontSize: 80, lineHeight: 1,
        transform: `scale(${0.5 + 0.5 * q}) rotate(2deg)` }}>
        <span style={{ fontSize: 58, marginRight: 14 }}>DATUM:</span>
        {[2, 2, 4].map((n, i) => <React.Fragment key={i}>{i ? <span>.</span> : null}
          <span style={{ display: "inline-block", width: n * 44, height: 70, borderBottom: `12px solid ${aceso ? RUBI : TINTA}` }} /></React.Fragment>)}
      </div>)}
      {t >= 24.85 ? noPonto(s, 950, 772, <div style={{ fontFamily: "Anton", fontSize: 230, lineHeight: 1, color: RUBI, WebkitTextStroke: `12px ${TINTA}`, paintOrder: "stroke fill",
        transform: `scale(${0.3 + 0.7 * iq}) rotate(10deg)` }}>?</div>) : null}
    </>;
  }, { from: 24.48 }),
];

// ---------- a folha de calendário que cruza a lente (a mesma imagem nos dois planos, presa à lente) ----------
const Blatt = (t: number) => {
  const p = lin(t, 25.45, 26.25), cx = 540 + 1750 - 3500 * p, cy = 960 + 620 - 1240 * p;
  return (
    <div style={{ position: "absolute", left: LW / 2 + (cx - 540) - 800, top: LH / 2 + (cy - 960) - 1200, width: 1600, height: 2400, transform: "rotate(-8deg)",
      boxShadow: "0 30px 0 rgba(0,0,0,.45)" }}>
      <Kalender w={1600} h={2400} mes="DEZEMBER 2026" ini={1} dias={31} />
    </div>
  );
};
const folhaLente = (cam: Key[], d: number, ex: Partial<Layer>): Layer => fixo(cam, d, (s, t) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transform: `scale(${1 / s})`, transformOrigin: "50% 50%" }}>{Blatt(t)}</div>
), ex);

const s2: Shot = { a: A2, b: A3, fade: 0, hits: [T_HEUTE], atmos: { poeira: 10, seed: 72 }, cam: cam2, focus: 12,
  layers: [...nitido(BGP("bethlehem", DBE)),
    H((w, h) => <Engel w={w} h={h} />, ANG[0], ANG[1], ANG_D, (ANG_H * 320) / 340, ANG_H, { from: 20.95, to: 23.74, mv: engelMv }),
    ...pastores(),
    ...fixos2(),
    folhaLente(cam2, 2.0, { from: 25.45 })] };

// =====================================================================================================================
// PLANO 3 · studio (25,85 → 36,17)
// =====================================================================================================================
const DT = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];
const T_STREIT = 27.13, T_STERN = 29.2, T_PRETO = 35.98;
// o Konrad no pé do quadro (cabeça abaixo da legenda), como no ep. 5
const KD = DT[4] - 0.02, KH = px(560, KD), [KX, KY0] = Wp(512, 1336, KD), KY = KY0 - 135;
// KIRCHEN e ZEUGE atrás dos púlpitos (p2), pés escondidos; ficam abaixados (escondidos pelo púlpito e pelo palco) até a vez
const PD = DT[2] + 0.9, PHh = px(700, PD);
const [CX, CY] = Wp(271, 680, PD), [SX, SY] = Wp(756, 680, PD);
const fC = rosto(CX, CY, PHh), fS = rosto(SX, SY, PHh);
const W3: V2 = [-30, -160], ZW3 = 0.74;
const C_K1 = mira(fC, PD, 3.2, 540, 560), C_K2 = mira(fC, PD, 2.6, 540, 620);
const C_S1 = mira(fS, PD, 2.6, 540, 600), C_S2 = mira(fS, PD, 2.6, 730, 600);
const cam3: Key[] = [
  K(A3, W3, ZW3), K(27.45, [W3[0] + 4, W3[1] - 3], ZW3 + 0.02, 0, "l"),                     // o palco vazio; «Streit» (impacto)
  K(27.76, C_K1, 3.2, -1, "o"), K(29.5, [C_K1[0] + 8, C_K1[1] - 6], 3.26, -0.5, "l"),           // chicote: KIRCHEN
  K(29.86, C_K2, 2.6, 0, "o"), K(30.98, [C_K2[0] + 6, C_K2[1] - 4], 2.63, 0, "l"),             // recua: estrela, coroa e ele
  K(31.36, C_S1, 2.6, 1.5, "o"), K(33.15, [C_S1[0] - 6, C_S1[1] - 6], 2.63, 0.8, "l"),          // chicote: ZEUGE JEHOVAS (mesmo z do fim)
  K(33.52, C_S2, 2.63, 0, "o"), K(B, [C_S2[0] - 6, C_S2[1] - 4], 2.65, 0, "l"),              // desliza de lado: a placa e a estrela
];
const ABAIXO = -120;                                     // só um pulinho atrás do púlpito; escondido = o: 0
const kon3 = pose([
  [A3, { expr: "nachdenklich", olhar: [0, -8], cab: 0, boca: "fala" }],
  [26.07, { expr: "wissend", olhar: [-22, -8], cab: -8 }],                                    // «hier»: o púlpito verde
  [26.57, { olhar: [22, -8], cab: 8 }],                                                        // «der»: o vermelho
  [T_STREIT, { expr: "schock", olhar: [0, -6], cab: 0, bd1: -40, be1: 40, bd2: -30, be2: 30 }], ...pulo(T_STREIT, 30),
]);
const kirche = pose([
  [0, { o: 0, dy: ABAIXO, expr: "begeistert", olhar: [0, -4] }],
  [27.45, { o: 1 }, 0.05], [27.451, { dy: 0 }, 0.2],                                           // aparece e sobe ao púlpito
  [27.65, { expr: "begeistert", bd1: -70, bd2: -40, be1: 70, be2: 40, olhar: [6, -4] }],        // «Kirchen»
  [28.75, { expr: "ehrfuerchtig", bd1: -152, bd2: -8, be1: 6, be2: 4, olhar: [16, -18], cab: 4 }], // «Himmel»: aponta o céu
  [T_STERN, { expr: "aha", olhar: [18, -20] }], ...pulo(T_STERN, 20),                          // a estrela acende
  [30.19, { expr: "begeistert", bd1: -122, bd2: -14, be1: 122, be2: 14, olhar: [0, -6], cab: 0 }], ...pulo(30.49, 26), // «feiern wir mit»
]);
const zeuge = pose([
  [0, { o: 0, dy: ABAIXO, expr: "neutral", olhar: [0, -2] }],
  [31.12, { o: 1 }, 0.05], [31.121, { dy: 0 }, 0.22],                                          // aparece e sobe ao púlpito, calmo
  [31.29, { expr: "wissend", olhar: [-4, -4], cab: -2 }],                                      // «Zeugen Jehovas»
  [32.47, { expr: "neutral", bd1: -40, bd2: -110, olhar: [0, -2], cab: 0 }],                    // «Jesus hat»: mão no peito
  [33.49, { expr: "wissend", bd1: -150, bd2: -6 }],                                            // «nur»: UM dedo
  [33.81, { cab: 4 }], [34.1, { cab: -2 }],                                                    // «aufgetragen»: assente
  [34.92, { expr: "nachdenklich", olhar: [-22, -8], cab: -9, bd1: -6, bd2: -4 }],              // «Sein»: vira para a estrela
  [35.04, { be1: 96, be2: -18 }],                                                              // «Geburtstag»: mão espalmada
  [35.73, { expr: "neutral", cab: -6 }],                                                       // «nicht»
]);
// a estrela de papel pendurada entre os púlpitos (do lado do verde): escura, acende em «Geburt»
const DST = PD - 0.3, ST: V2 = noMundo(C_S2, 2.6, DST, 190, 350), STR = px(180, DST - 3.2);   // STR = raio·2 em mundo
const Stern: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), on = t >= T_STERN, q = on ? Math.exp(-(t - T_STERN) / 0.14) : 0, bal = 3 * Math.sin(t * 1.6);
  const pts = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 38 : 96, a = (i / 10) * Math.PI * 2 - Math.PI / 2; return `${r * Math.cos(a)},${r * Math.sin(a)}`; }).join(" ");
  return (
    <svg viewBox="-100 -300 200 400" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <g transform={`rotate(${bal} 0 -300)`}>
        <line x1={0} y1={-300} x2={0} y2={-92} stroke={TINTA} strokeWidth={4} />
        {on ? <circle r={150} fill="rgba(247,201,72,.4)" style={{ filter: "blur(26px)" }} /> : null}
        <g transform={`scale(${1 + 0.25 * q})`}>
          <polygon points={pts} fill={on ? AMBAR : "#23262f"} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
          <polygon points={pts} fill="none" stroke={on ? "#fff6cf" : "#3a3f4c"} strokeWidth={3} transform="scale(.72)" />
        </g>
      </g>
    </svg>
  );
};
// a coroa de velas pendurada por fitas vermelhas (como nas igrejas alemãs), do lado do púlpito verde: quatro velas acendem em
// «feiern wir mit». viewBox 300 × 400: fitas do alto (150, 0) até o anel (centro 150, 372).
const ACENDE = [30.2, 30.34, 30.48, 30.62];
const Kranz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <svg viewBox="0 0 300 400" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <g transform={`rotate(${2 * Math.sin(t * 1.3)} 150 0)`}>
      {[[30, 372], [96, 394], [204, 394], [270, 372]].map(([x, y], i) => <line key={`f${i}`} x1={150} y1={-40} x2={x} y2={y} stroke={RUBI} strokeWidth={7} />)}
      <g transform="translate(0 200)">
      {[62, 118, 182, 238].map((x, i) => {
        const on = t >= ACENDE[i], q = backOut(lin(t, ACENDE[i], ACENDE[i] + 0.16), 2.2), fl = 1 + 0.08 * Math.sin(t * 23 + i * 2) + 0.05 * Math.sin(t * 37 + i);
        const y0 = i === 1 || i === 2 ? 58 : 72;
        return <g key={i}>
          {on ? <ellipse cx={x} cy={y0 - 24} rx={34} ry={44} fill={AMBAR} opacity={0.35} style={{ filter: "blur(8px)" }} /> : null}
          <rect x={x - 13} y={y0} width={26} height={170 - y0} fill={RUBI} stroke={TINTA} strokeWidth={5} />
          <line x1={x} y1={y0} x2={x} y2={y0 - 10} stroke={TINTA} strokeWidth={4} />
          {on ? <g transform={`translate(${x} ${y0 - 10}) scale(${q * fl})`}>
            <path d="M 0 -44 C 16 -22 15 -4 0 4 C -15 -4 -16 -22 0 -44 Z" fill={AMBAR} stroke={TINTA} strokeWidth={3} />
            <path d="M 0 -20 C 6 -11 5 -3 0 0 C -5 -3 -6 -11 0 -20 Z" fill={FOLHA} />
          </g> : null}
        </g>;
      })}
      <ellipse cx={150} cy={172} rx={146} ry={26} fill={TINTA} />
      {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, x = 150 + 132 * Math.cos(a), y = 172 + 20 * Math.sin(a);
        return <ellipse key={i} cx={x} cy={y} rx={13} ry={6} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} fill={i % 5 === 0 ? RUBI : "#2f4a2a"} stroke={TINTA} strokeWidth={2} />; })}
      </g></g>
    </svg>
  );
};
const KRD = DST - 0.05, KRB = noMundo(C_K1, 3.2, KRD, 200, 365), KRW = px(300, KRD - 3.2), KRH = (KRW * 400) / 300;   // anel em (220, 300) no 1º enquadramento
// «STREIT» que cai entre os púlpitos (como no ep. 5), no meio do palco vazio
const STD = 30, STW = noMundo(W3, ZW3, STD, 540, 468);
const LETREIRO: React.CSSProperties = { color: "#ffe9a8", textShadow: "0 0 18px #ffd34d, 0 0 42px #ff9a2a" };
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = outC(lin(t, 26.2, 26.37));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.78, lineHeight: 1,
      transform: `translateY(${-(1 - q) * h * 2.4}px) scale(${t >= T_STREIT ? 1 + 0.12 * Math.exp(-(t - T_STREIT) / 0.15) : 1})`, opacity: t < 26.2 ? 0 : 1, ...LETREIRO }}>STREIT</div>
  );
};
// placa que DESCE de cima e assenta (nunca sobe de trás da gente)
const Desce: React.FC<{ txt: string; from: number; w: number; h: number; style: React.CSSProperties }> = ({ txt, from, w, h, style }) => {
  const t = useNow(), q = backOut(lin(t, from, from + 0.24), 1.8);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${-(1 - q) * h * 5}px)`, opacity: t < from ? 0 : 1 }}>
      <div style={{ ...PLACA, fontSize: h * 0.6, whiteSpace: "nowrap", ...style }}>{txt}</div>
    </div>
  );
};
const PLD = PD - 0.1, PLC = noMundo(C_S2, 2.6, PLD, 290, 520);
// luzes que apagam: a parede (atrás de tudo), o púlpito vermelho (por cima dele), e o preto final preso à lente
const Dunkel: React.FC<{ at: number; cor?: string }> = ({ at, cor = "rgb(4,6,10)" }) => {
  const o = outC(lin(useNow(), at, at + 0.06));
  return <div style={{ width: "100%", height: "100%", background: cor, opacity: o }} />;
};
const s3: Shot = { a: A3, b: B, fade: 0, hits: [T_STREIT], atmos: { poeira: 14, seed: 73 }, cam: cam3,
  focus: (t) => (t < 27.5 ? 12 : PD),
  layers: [...BGP("studio", DT),
    H(() => <Dunkel at={35.42} />, C_S2[0], C_S2[1], 39.6, 9000, 14000, { from: 35.4 }),
    H((w, h) => <Letreiro w={w} h={h} />, STW[0], STW[1], STD, px(560, STD - ZW3), px(170, STD - ZW3), { from: 26.15, to: 27.8 }),
    H((w, h) => <Stern w={w} h={h} />, ST[0], ST[1] - 0.5 * STR, DST, STR, STR * 2, { from: 27.5 }),
    boneco("kirche", CX, CY, PD, PHh, kirche, { sharp: true, from: 27.4, to: 31.9 }),
    boneco("zeuge", SX, SY, PD, PHh, zeuge, { sharp: true, from: 31.0 }),
    H((w, h) => <Desce txt="NUR EIN FEST" from={33.71} w={w} h={h} style={{ transform: "rotate(-3deg)" }} />, PLC[0], PLC[1], PLD, px(540, PLD - 2.6), px(130, PLD - 2.6), { from: 33.7 }),
    H((w, h) => <Kranz w={w} h={h} />, KRB[0], KRB[1] - KRH * 0.43, KRD, KRW, KRH, { from: 27.5 }),
    fixo(cam3, 3.5, (s, t) => <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transform: `scale(${1 / s})`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", left: -300, right: -300, top: LH / 2 + (925 - 960), height: 2200, opacity: outC(lin(t, 35.76, 35.82)),
        background: "linear-gradient(rgba(4,6,10,0), rgb(4,6,10) 80px)" }} /></div>, { from: 35.74 }),
    boneco("konrad", KX, KY, KD, KH, kon3, { sharp: true, to: 27.8 }),
    folhaLente(cam3, 2.0, { to: 26.3 }),
    fixo(cam3, 3.6, (_s, t) => <div style={{ position: "absolute", left: -200, top: -200, width: LW + 400, height: LH + 400, background: "#000",
      opacity: outC(lin(t, T_PRETO, T_PRETO + 0.06)) }} />, { from: T_PRETO - 0.02 })] };

export const CAP2: Shot[] = [s1, s2, s3];
