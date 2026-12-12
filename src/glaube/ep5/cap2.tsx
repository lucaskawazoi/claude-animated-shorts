// Küster Konrad ep. 5 · capítulo 2 · quadros 498–1262 (16,60 → 42,07 s) · «In der Bibel…» → Jesaja 9 → o estúdio → preto.
// Plano 1 `taufbuch` (16,60 → 29,77): do âmbar chapado (a chama do cap. 1) a luz encolhe na vela pintada do atril e a câmera
//   recua até o Konrad (à frente, de baixo) e a Bíblia aberta no atril. Em cada «kein» um papelzinho cai na página da direita e
//   é riscado em vermelho no fim da palavra (ADVENT · ADVENTSKRANZ · KERZE). «Aber ein Satz»: os papéis voam, uma linha acende;
//   a linha se solta da página e vem até a lente (a folha do versículo, em Fraktur) enquanto a câmera recua até o Konrad.
//   Citação (24,19 → 29,25): câmera travada, a sala e a folha no escuro, cada palavra acende em âmbar quando é dita; no fim de
//   «Licht» a luz abre da palavra para fora e clareia a folha, a sala e o rosto do Konrad; «JESAJA 9» entra em «Jesaja».
//   Em «neun» a câmera solta e mergulha na luz da palavra até ela encher a lente.
// Plano 2 `studio` (29,77 → 42,07): a luz encolhe no canhão do estúdio; palco ainda vazio, o Konrad na frente olha um púlpito
//   e o outro; em «Streit» o letreiro STREIT cai entre os púlpitos (impacto, sino). (CHRIST e SKEPTIKER só entram fora de
//   quadro, em 31,55: no plano aberto os rostos deles ficavam cortados pela borda, mais ainda no quadro de impacto.)
//   Chicote ao CHRIST: em «Kranz» uma coroa aparece na mão dele, placa GLAUBE ZUM ANFASSEN, a 2ª vela acende em «mehr»;
//   chicote ao SKEPTIKER: calendário DEZEMBER, galho em «Zweige», fogo em «Feuer», o mês escurece em «dunkelsten»; placa
//   HEIDNISCH?; as luzes apagam com um foco nele: preto chapado em 1262.
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, PX, RUBI, TINTA, Wp, backOut, lin, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { ALT, SOLA, boneco, pose, pulo, rosto } from "../boneco";
import { Kranz, Q } from "./comum";

const px = (tela: number, d: number) => (tela * d) / 10;
const A = Q[1] / 30, T2 = 893 / 30, B = Q[2] / 30;          // 16,60 · 29,767 · 42,067

// ---------- camada presa à lente (como no ep. 4): o conteúdo mantém o tamanho em tela ----------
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
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => {
  const c = camAt(cam, t), k = F / Math.max(0.3, d - c[3]);
  return [540 + (x - c[1]) * k, 960 + (y - c[2]) * k];
};
const pct = (s: number, [sx, sy]: V2): V2 => [50 + ((sx - 540) / (LW * s)) * 100, 50 + ((sy - 960) / (LH * s)) * 100];
// a luz que toma a lente (a do ep. 4): centro (fx, fy) %, raio r %, opacidade o
const luz = (fx: number, fy: number, r: number, o: number, ang = 0): React.CSSProperties => {
  const mask = `radial-gradient(circle at ${fx}% ${fy}%, #000 0%, #000 ${r}%, rgba(0,0,0,0) ${r * 1.7 + 1}%)`;
  return { position: "absolute", left: 0, top: 0, width: LW, height: LH, opacity: o, maskImage: mask, WebkitMaskImage: mask,
    background: `repeating-conic-gradient(from ${ang}deg at ${fx}% ${fy}%, rgba(255,176,70,.34) 0deg 4deg, rgba(255,176,70,0) 4deg 13deg), ` +
      `radial-gradient(circle at ${fx}% ${fy}%, #fffdf3 0%, #fff3cf ${r * 0.5}%, rgba(255,222,150,.92) ${r}%, rgba(255,205,110,0) ${r * 1.7 + 1}%)` };
};
// sombra com um furo que abre a partir de um ponto (r em % do raio do gradiente; r = 0 = tudo escuro)
const furo = (fx: number, fy: number, r: number) => `radial-gradient(circle at ${fx}% ${fy}%, rgba(0,0,0,0) ${Math.max(0, r - 16)}%, #000 ${r}%)`;
// alvo de câmera: o ponto de mundo w (na profundidade d) cai no ponto de tela (sx, sy) com a câmera em z
const mira = (w: V2, d: number, z: number, sx: number, sy: number): V2 => { const k = F / (d - z); return [w[0] - (sx - 540) / k, w[1] - (sy - 960) / k]; };

// ===================================================================================================================
// PLANO 1 · taufbuch (16,60 → 29,77)
// ===================================================================================================================
const DTB = DS.taufbuch ?? [40, 34.32, 24.8, 12.02, 6.0];
const ARQ = (): Layer[] => BGP("taufbuch", DTB).map((l, i) => (i >= 2 ? { ...l, sharp: true } : l));   // estantes e janela desfocam
const CAND = Wp(830, 378, DTB[3]);                                  // a chama da vela pintada ao lado do atril (fatia p3)

// a Bíblia: por cima do livro pintado no atril (pintura x 385–812, y 432–640)
const BD = DTB[3] - 0.14, BC = Wp(598.5, 536, BD), BWW = px(427 * PX, BD), BHW = px(208 * PX, BD);
const LINHA = Wp(385 + 0.75 * 427, 432 + 0.62 * 208, BD);           // a linha do versículo na página da direita
const PAG = Wp(705, 536, BD);                                       // centro da página da direita

// o Konrad à frente, no chão da fatia p4, olhando para a Bíblia
const KD1 = DTB[4] - 0.02, KH1 = px(600, KD1), [KX1, KY1] = Wp(380, 1330, KD1), FK1 = rosto(KX1, KY1, KH1);

// a folha do versículo, presa à lente
const DLF = 5.5, DLE = 5.56, DLL = 5.44, DAM = 9.5;
const FW = 940, FH = 600, FCY = 545;
const LINHAS: [string, number][][] = [
  [["Das", 24.39], ["Volk,", 24.51], ["das", 24.73], ["im", 24.83]],
  [["Finstern", 24.97], ["wandelt,", 25.27]],
  [["sieht", 26.10], ["ein", 26.22], ["großes", 26.32]],
  [["Licht.", 26.51]],
];
const FS = 96, LH1 = 108, Y0 = 98;                                  // fonte, entrelinha, centro da 1ª linha (px da folha)
const LICHT: V2 = [540, FCY - FH / 2 + Y0 + 3 * LH1];               // a palavra «Licht.» na tela
const T_LICHT = 26.87, T_LIVRE = 29.05;

const Texto: React.FC<{ t: number; brilho: boolean }> = ({ t, brilho }) => (
  <>
    {LINHAS.map((ln, i) => (
      <div key={i} style={{ position: "absolute", left: 0, right: 0, top: Y0 + i * LH1 - LH1 / 2, height: LH1, display: "flex", justifyContent: "center",
        alignItems: "center", gap: 26, fontFamily: FRAKTUR, fontSize: FS, lineHeight: 1, whiteSpace: "nowrap" }}>
        {ln.map(([w, s]) => {
          const dita = t >= s - 0.03;
          return <span key={w} style={brilho
            ? { color: dita ? AMBAR : FACE, opacity: dita ? 1 : 0.22, textShadow: dita ? "0 0 22px rgba(247,201,72,.85), 0 0 6px rgba(247,201,72,.9)" : undefined }
            : { color: TINTA }}>{w}</span>;
        })}
      </div>
    ))}
  </>
);
const Blatt: React.FC<{ t: number }> = ({ t }) => {
  const r = 175 * outC(lin(t, T_LICHT, T_LICHT + 0.6)), fy = ((Y0 + 3 * LH1) / FH) * 100;
  const ref = backOut(lin(t, 27.45, 27.67), 2);
  return (
    <div style={{ position: "relative", width: FW, height: FH, background: FOLHA, border: `8px solid ${TINTA}`, boxSizing: "border-box",
      boxShadow: "0 16px 0 rgba(0,0,0,.45)" }}>
      <div style={{ position: "absolute", left: 18, right: 18, top: 14, bottom: 14, border: `3px solid ${RUBI}` }} />
      <Texto t={t} brilho={false} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(14,10,6,.9)", opacity: outC(lin(t, 23.75, 24.3)), maskImage: furo(50, fy, r), WebkitMaskImage: furo(50, fy, r) }} />
      <div style={{ position: "absolute", inset: 0, opacity: outC(lin(t, 23.75, 24.3)) * (1 - lin(t, T_LICHT + 0.1, T_LICHT + 0.55)) }}><Texto t={t} brilho /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: Y0 + 3 * LH1 + 58, display: "flex", justifyContent: "center",
        opacity: t < 27.45 ? 0 : 1, transform: `scale(${0.6 + 0.4 * ref})` }}>
        <div style={{ fontFamily: "Anton", fontSize: 76, lineHeight: 1, color: FACE, background: RUBI, padding: "8px 30px", letterSpacing: 2 }}>JESAJA 9</div>
      </div>
    </div>
  );
};

// a Bíblia aberta: «Biblia» em Fraktur na esquerda; Jesaja 9 na direita; a página vira em 17,45; a linha acende em «Satz»
const Bibel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), vira = lin(t, 17.45, 17.78), acende = outC(lin(t, 22.31, 22.56)), saiu = t >= 23.0;
  const corpo = "Denn vns ist ein Kind geboren, ein Son ist vns gegeben, vnd die Herrschafft ist auff seiner Schulder";
  const pg = (lado: number, dentro: React.ReactNode) => (
    <div style={{ position: "absolute", top: 0, left: lado < 0 ? 0 : w / 2, width: w / 2, height: h, boxSizing: "border-box", padding: `${h * 0.07}px ${w * 0.035}px`,
      background: lado < 0 ? `linear-gradient(90deg, ${FACE} 78%, #d9c79a)` : `linear-gradient(270deg, ${FACE} 78%, #d9c79a)`, fontFamily: FRAKTUR, color: TINTA, overflow: "hidden" }}>{dentro}</div>
  );
  const texto = (n: number) => <div style={{ fontSize: h * 0.06, lineHeight: 1.4, textAlign: "justify", opacity: 0.5 }}>{Array.from({ length: n }, () => corpo).join(" ")}</div>;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 2 }}>
      <div style={{ position: "absolute", left: -w * 0.025, top: -h * 0.05, right: -w * 0.025, bottom: -h * 0.07, background: TINTA, borderRadius: w * 0.012 }} />
      {pg(-1, <>
        <div style={{ fontSize: h * 0.2, lineHeight: 1, textAlign: "center" }}>Biblia</div>
        <div style={{ fontSize: h * 0.075, lineHeight: 1.2, textAlign: "center", color: RUBI, marginBottom: h * 0.03 }}>Der Prophet Jesaja</div>
        {texto(2)}
      </>)}
      {pg(1, <>
        <div style={{ fontSize: h * 0.085, lineHeight: 1, textAlign: "center", marginBottom: h * 0.03 }}>Das IX. Capitel</div>
        {texto(2)}
      </>)}
      {/* a linha do versículo: acende em âmbar e depois se solta (fica o rasgo) */}
      <div style={{ position: "absolute", left: w * 0.54, width: w * 0.42, top: h * 0.62 - h * 0.05, height: h * 0.1, background: saiu ? "rgba(17,17,17,.55)" : FACE,
        boxShadow: saiu ? "inset 0 3px 0 rgba(0,0,0,.6)" : undefined }}>
        {!saiu && <>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${acende * 100}%`, background: AMBAR, boxShadow: acende > 0 ? `0 0 ${h * 0.08}px ${AMBAR}` : undefined }} />
          <div style={{ position: "absolute", inset: 0, fontFamily: FRAKTUR, fontSize: h * 0.072, lineHeight: `${h * 0.1}px`, whiteSpace: "nowrap", overflow: "hidden", paddingLeft: 4 }}>Das Volk, das im Finstern wandelt…</div>
        </>}
      </div>
      <div style={{ position: "absolute", left: w / 2 - w * 0.004, top: 0, width: w * 0.008, height: h, background: "rgba(0,0,0,.35)" }} />
      {/* a folha que vira da direita para a esquerda */}
      {vira > 0 && vira < 1 && <div style={{ position: "absolute", left: w / 2, top: 0, width: w / 2, height: h, transformOrigin: "0% 50%",
        transform: `rotateY(${-180 * outC(vira)}deg)`, background: `linear-gradient(270deg, ${FOLHA} 70%, #d9c79a)`, border: `2px solid rgba(17,17,17,.3)` }} />}
    </div>
  );
};

// papelzinho que cai na página da direita e é riscado no fim da palavra; voa em «Aber»
const ZW = (txt: string) => txt.length * 22 + 50;                   // largura em px de tela (z = 0) para letra de 40 px
const Zettel: React.FC<{ w: number; h: number; txt: string; t0: number; ts: number; rot: number }> = ({ w, h, txt, t0, ts, rot }) => {
  const t = useNow(), p = backOut(lin(t, t0, t0 + 0.26), 1.3), st = outC(lin(t, ts, ts + 0.16)), sai = outC(lin(t, 21.72, 22.02));
  return (
    <div style={{ width: w, height: h, opacity: t < t0 ? 0 : 1 - lin(t, 21.9, 22.02),
      transform: `translate(${sai * w * 1.3}px, ${-(1 - p) * h * 5 - sai * h * 4}px) rotate(${rot + sai * 28}deg)` }}>
      <div style={{ position: "relative", width: w, height: h, background: FOLHA, border: `5px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 7px 0 rgba(0,0,0,.4)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 40, color: TINTA, lineHeight: 1 }}>
        {txt}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
          <path d="M 3 62 L 97 40" pathLength={1} stroke={RUBI} strokeWidth={13} strokeLinecap="round" fill="none" strokeDasharray="1 1" strokeDashoffset={1 - st}
            vectorEffect="non-scaling-stroke" style={{ strokeWidth: 9 }} />
        </svg>
      </div>
    </div>
  );
};
const ZETTEL: [string, number, number, number, number][] = [          // texto, cai, risca, y da pintura, giro
  ["ADVENT", 18.11, 18.53, 490, -4], ["ADVENTSKRANZ", 19.16, 19.73, 546, 3], ["KERZE", 20.28, 21.03, 602, -2]];
const zettel = ([txt, t0, ts, py, rot]: (typeof ZETTEL)[number]): Layer => {
  const d = BD - 0.02, [x, y] = Wp(705, py, d);
  return H((w, h) => <Zettel w={w} h={h} txt={txt} t0={t0} ts={ts} rot={rot} />, x, y, d, px(ZW(txt), d), px(62, d), { from: t0 - 0.02, to: 22.05 });
};

// Konrad: aponta a Bíblia, nega em cada «kein», ergue o dedo em «Aber», segue a folha, se espanta na luz
const kon1 = pose([
  [A, { expr: "ehrfuerchtig", olhar: [16, -18], cab: 5, boca: "fala" }],
  [17.13, { expr: "wissend", olhar: [18, -20], cab: 6, bd1: -150, bd2: -6 }],                       // «Bibel»
  [17.91, { expr: "nachdenklich", bd1: -6, bd2: -4 }],                                              // «Dort steht»
  [18.11, { expr: "skeptisch", olhar: [10, -14], cab: -9, bd1: -158, bd2: -24 }],                   // «kein»: o dedo
  [19.16, { cab: 9, olhar: [18, -14] }], ...pulo(19.16, 16),                                        // «kein»
  [20.28, { expr: "ueberrascht", cab: 0, bd1: -48, bd2: -40, be1: 48, be2: 40 }],                   // «keine einzige»
  [21.68, { expr: "aha", olhar: [14, -20], bd1: -152, bd2: -10, be1: 6, be2: 4 }],                  // «Aber»
  [22.31, { expr: "wissend", bd1: -142, bd2: -4 }],                                                 // «Satz»
  [23.0, { expr: "ehrfuerchtig", olhar: [12, -22], cab: 4, bd1: -6, bd2: -4 }],                     // a folha sobe
  [24.97, { expr: "traurig", olhar: [6, -18], cab: -3 }],                                          // «Finstern»
  [T_LICHT, { expr: "aha", olhar: [14, -22], cab: 4, bd1: -128, bd2: -22, be1: 128, be2: 22 }], ...pulo(T_LICHT, 22),   // «Licht»
  [27.45, { expr: "wissend", olhar: [16, -18], bd1: -6, bd2: -4, be1: 6, be2: 4 }],               // «Jesaja»
  [28.63, { expr: "ehrfuerchtig", olhar: [12, -22], cab: 2 }],                                      // «neun»
]);

// câmera: vela → Konrad e a Bíblia → os papéis → a página → recua com a folha → travada → mergulho na luz
// W0 e L1: rosto do Konrad (com orelhas) ≥ 50 px da borda esquerda
const W0 = mira(BC, BD, 0.3, 618, 590), L1 = mira(BC, BD, 0.75, 662, 551), L2 = mira(BC, BD, 3.96, 540, 560), L3 = mira(FK1, KD1, 0.6, 250, 1370);
const cam1: Key[] = [
  K(A, [CAND[0], CAND[1] + 30], 7.5),
  K(17.3, W0, 0.3, 0, "o"), K(17.75, [W0[0] + 8, W0[1] - 4], 0.36, 0, "l"),
  K(18.05, L1, 0.75, -1.5, "o"), K(20.15, [L1[0], L1[1] - 8], 0.85, -1.5, "l"),
  K(20.45, L2, 3.96, 0, "o"), K(23.0, [L2[0] - 6, L2[1] - 4], 4.1, 0, "l"),     // a Bíblia inteira (≈ 1000 px)
  K(23.9, L3, 0.6, 0, "io"), K(T_LIVRE, L3, 0.6, 0, "l"),                                          // travada na citação
  K(T2, [L3[0] + 30, L3[1] - 150], 1.6, 0, "i"),
];
const FL0 = proj(cam1, 23.0, LINHA, BD);
const folha = fixo(cam1, DLF, (s, t) => {
  const p = outC(lin(t, 23.0, 23.85)), x = FL0[0] + (540 - FL0[0]) * p, y = FL0[1] + (FCY - FL0[1]) * p;
  return noPonto(s, x, y, <div style={{ transform: `scale(${0.5 + 0.5 * p}) rotate(${-4 * (1 - p)}deg)`, opacity: lin(t, 23.0, 23.06) }}><Blatt t={t} /></div>);
}, { from: 23.0 });
const escuro = fixo(cam1, DLE, (s, t) => {
  const [fx, fy] = pct(s, LICHT), r = 175 * outC(lin(t, T_LICHT, T_LICHT + 0.7)), m = furo(fx, fy, r);
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: "rgb(10,7,4)", opacity: 0.8 * outC(lin(t, 23.75, 24.3)), maskImage: m, WebkitMaskImage: m }} />;
}, { from: 23.7, to: 27.7 });
// a luz de «Licht»: um estouro curto, uma brasa que fica e, de «neun» em diante, toma a lente
const lenteLuz = fixo(cam1, DLL, (s, t) => {
  const [fx, fy] = pct(s, LICHT);
  const r = t < T_LIVRE ? 3 + 9 * outC(lin(t, T_LICHT, T_LICHT + 0.25)) - 5 * lin(t, T_LICHT + 0.3, T_LICHT + 1.0) : 7 + 157 * Math.pow(lin(t, T_LIVRE, T2), 1.6);
  const o = t < T_LIVRE ? 1 - 0.45 * lin(t, T_LICHT + 0.3, T_LICHT + 1.0) : 0.55 + 0.45 * lin(t, T_LIVRE, T_LIVRE + 0.3);
  return <div style={luz(fx, fy, r, o, t * 50)} />;
}, { from: T_LICHT });
// o âmbar chapado do cap. 1 encolhe na chama da vela pintada
const ambar = fixo(cam1, DAM, (s, t) => {
  const [fx, fy] = pct(s, proj(cam1, t, CAND, DTB[3])), r = 150 * (1 - outC(lin(t, A, 17.05))), m = `radial-gradient(circle at ${fx}% ${fy}%, #000 0%, #000 ${r}%, rgba(0,0,0,0) ${r * 1.25 + 0.5}%)`;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: AMBAR, maskImage: m, WebkitMaskImage: m }} />;
}, { to: 17.1 });

const s1: Shot = { a: A, b: T2, fade: 0, atmos: { poeira: 18, seed: 52 }, cam: cam1, focus: BD,
  layers: [...ARQ(),
    H((w, h) => <Bibel w={w} h={h} />, BC[0], BC[1], BD, BWW, BHW),
    ...ZETTEL.map(zettel),
    // o Konrad só existe enquanto o rosto inteiro cabe no quadro: entra quando o recuo da vela assenta (17,12), sai quando a
    // câmera parte para a página (20,16) e volta quando ela recua até ele (23,62), com 2 quadros de fusão
    boneco("konrad", KX1, KY1, KD1, KH1, kon1, { sharp: true, from: 17.12, to: 20.16, mv: (t) => ({ o: lin(t, 17.12, 17.17) }) }),
    boneco("konrad", KX1, KY1, KD1, KH1, kon1, { sharp: true, from: 23.62, mv: (t) => ({ o: lin(t, 23.62, 23.67) }) }),
    escuro, folha, lenteLuz, ambar] };

// ===================================================================================================================
// PLANO 2 · studio (29,77 → 42,07)
// ===================================================================================================================
const DT = DS.studio ?? [40.0, 40.0, 25.58, 11.84, 6.0];
const KD = DT[4] - 0.02, KH = px(560, KD), [KX, KY0] = Wp(512, 1336, KD), KY = KY0 - 135;
const PD = DT[2] + 0.9, PHh = px(700, PD), U = PHh / ALT;
const [CX, CY] = Wp(271, 680, PD), [SX, SY] = Wp(756, 680, PD);
const fC = rosto(CX, CY, PHh), fS = rosto(SX, SY, PHh);
const REFL: V2 = Wp(110, 36, DT[1]);
// a mão direita do CHRIST (unidades do desenho → mundo), para a coroa ficar presa nela
const mao = (a1: number, a2: number): V2 => {
  const r = Math.PI / 180, ex = 50 - Math.sin(a1 * r) * 105, ey = -330 + Math.cos(a1 * r) * 105;
  const ux = ex - Math.sin((a1 + a2) * r) * 101, uy = ey + Math.cos((a1 + a2) * r) * 101;
  return [CX + ux * U, CY + (uy - SOLA) * U];
};
const SEGURA = { bd1: -40, bd2: -80 };
const MAO = mao(SEGURA.bd1, SEGURA.bd2);
const KRD = PD - 0.25, KRW = px(300, KRD), KRH = KRW * 0.66;
const KRC: V2 = [MAO[0], MAO[1] - 0.24 * KRH - 8 * U];             // centro do box: o anel fica na mão

const camW: V2 = [0, -130];
const C1: V2 = [fC[0], fC[1] + (400 * (PD - 3.2)) / 10];
const C2 = mira(fC, PD, 2.2, 540, 600), C3 = mira(fC, PD, 7.0, 330, 480);
const S1: V2 = [fS[0], fS[1] + (400 * (PD - 3.2)) / 10];
const S3 = mira(fS, PD, 1.6, 540, 600);
// o calendário DEZEMBER na parede entre os púlpitos, à esquerda do SKEPTIKER
const CALD = 30, S2 = mira(fS, PD, 2.0, 745, 540);
const kS2 = F / (CALD - 2.0), CAL: V2 = [S2[0] + (300 - 540) / kS2, S2[1] + (720 - 960) / kS2];

const cam2: Key[] = [
  K(T2, [-260, -560], 0.5, 0), K(30.35, [-40, -150], 0.72, 0, "o"),
  K(30.49, [-30, -160], 0.74, 0, "l"), K(30.8, camW, 0.9, 0, "l"), K(31.45, [camW[0], camW[1] - 3], 0.93, 0, "l"),     // palco vazio
  K(31.7, C1, 3.2, -2, "o"), K(32.6, [C1[0] + 12, C1[1] - 10], 3.3, -1, "l"),                       // chicote: CHRIST
  K(32.92, C2, 2.2, 0, "o"), K(34.38, [C2[0] + 10, C2[1] - 8], 2.3, 0, "l"),                         // a coroa na mão, a placa
  K(34.62, C3, 7.0, 1.5, "o"), K(35.85, [C3[0] + 8, C3[1] - 6], 7.15, 1.5, "l"),                   // «jede Woche ein Licht mehr»
  K(36.1, S1, 3.2, 2, "o"), K(37.4, [S1[0] - 12, S1[1] - 10], 3.3, 0, "l"),                         // chicote: SKEPTIKER
  K(37.66, S2, 2.0, 1, "o"), K(39.9, [S2[0] - 10, S2[1] - 8], 2.15, 1, "l"),                       // chicote: SKEPTIKER e o calendário
  K(40.15, S3, 1.6, 0, "o"), K(B, [S3[0] - 8, S3[1] - 10], 1.72, 0, "l"),                           // HEIDNISCH?
];

const kon2 = pose([
  [T2, { expr: "verwirrt", olhar: [-8, -14], cab: -3, boca: "fala" }],
  [30.49, { expr: "schock", olhar: [0, -6], cab: 0, bd1: -40, be1: 40, bd2: -30, be2: 30 }], ...pulo(30.49, 34),
  [30.85, { expr: "nachdenklich", olhar: [22, -6], cab: 8, bd1: -6, be1: 6, bd2: -4, be2: 4 }],     // o púlpito vermelho
  [31.1, { expr: "wissend", olhar: [-22, -6], cab: -8 }],                                           // «Christen»: o verde
]);
const christ = pose([
  [T2, { expr: "neutral", olhar: [12, 0], cab: 3 }],
  [30.49, { expr: "ueberrascht", olhar: [0, -4] }],
  [31.1, { expr: "begeistert", bd1: -128, bd2: -20, olhar: [0, -6] }],                               // «Christen»
  [32.24, { expr: "wissend", bd1: -6, bd2: -4 }],                                                   // «Der Kranz»
  [32.65, { expr: "begeistert", ...SEGURA, olhar: [14, 6], cab: 4 }],                               // a coroa na mão
  [33.89, { expr: "ehrfuerchtig", olhar: [16, 8] }],                                                 // «Anfassen»
  [35.41, { expr: "aha", olhar: [16, 6] }],                                                          // «mehr»
  [36.16, { expr: "skeptisch", olhar: [18, 0] }],
]);
const skep = pose([
  [T2, { expr: "skeptisch", olhar: [-12, 0], cab: -3 }],
  [30.49, { expr: "wuetend" }],
  [31.1, { expr: "skeptisch", bd1: -40, bd2: -100, be1: 40, be2: 100, olhar: [-18, 0] }],             // braços cruzados
  [36.16, { expr: "wuetend", be1: 130, be2: 18, bd1: -6, bd2: -4, olhar: [0, -4] }],                  // «Skeptiker»
  [37.58, { expr: "wissend", be1: 92, be2: -14, olhar: [-20, 2], cab: -6 }],                          // «Grüne Zweige»: aponta o calendário
  [38.51, { expr: "ueberrascht", olhar: [-20, 0] }],                                                 // «Feuer»
  [39.11, { expr: "skeptisch", olhar: [-16, 4] }],                                                   // «dunkelsten»
  [40.06, { expr: "wuetend", be1: 140, be2: 16, olhar: [0, -4], cab: 0 }],                            // «das ist»
  [40.53, { expr: "wissend", be1: 40, be2: 110, bd1: -40, bd2: -100 }],                               // «heidnischer»: braços cruzados
  [41.55, { expr: "zwinkern" }],                                                                     // «Namen»
]);

// letreiro STREIT que cai entre os púlpitos
const STD = 30, kST = F / (STD - 0.74), STW: V2 = [-30 + (548 - 540) / kST, -160 + (470 - 960) / kST];
const LETREIRO: React.CSSProperties = { color: "#ffe9a8", textShadow: "0 0 18px #ffd34d, 0 0 42px #ff9a2a" };
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = outC(lin(t, 30.33, 30.49)), sai = lin(t, 31.6, 31.75);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.78, lineHeight: 1,
      transform: `translateY(${-(1 - q) * h * 2.4}px)`, opacity: t < 30.33 ? 0 : 1 - sai, ...LETREIRO }}>STREIT</div>
  );
};

// placa que sobe (como no ep. 4), num ponto de tela de um enquadramento
const Sobe: React.FC<{ txt: string; from: number; to: number; w: number; h: number; style: React.CSSProperties }> = ({ txt, from, to, w, h, style }) => {
  const t = useNow(), q = backOut(lin(t, from, from + 0.22), 2.2), sai = lin(t, to - 0.15, to);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center",
      transform: `translateY(${-(1 - q) * h * 0.9 - sai * h * 0.6}px) scale(${0.5 + 0.5 * q})`, opacity: q > 0 ? 1 - sai : 0 }}>
      <div style={{ ...PLACA, fontSize: h * 0.5, whiteSpace: "nowrap", ...style }}>{txt}</div>
    </div>
  );
};
const PLD = PD - 0.1;
const placa = (txt: string, cam: V2, z: number, sy: number, from: number, to: number, largura: number, style: React.CSSProperties) => {
  const k = F / (PLD - z);
  return H((w, h) => <Sobe txt={txt} from={from} to={to} w={w} h={h} style={style} />, cam[0], cam[1] + (sy - 960) / k, PLD, px(largura, PLD), px(124, PLD), { from, to });
};

// a coroa na mão do CHRIST: aparece em «Kranz» (sobe e assenta); a 1ª vela já acesa, a 2ª acende no fim de «mehr»
const CoroaMao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 32.65, 32.9), 1.8);
  return (
    <div style={{ width: w, height: h, transform: `translateY(${(1 - outC(lin(t, 32.65, 32.9))) * h * 0.5}px) scale(${0.4 + 0.6 * q})`, transformOrigin: "50% 74%",
      opacity: t < 32.65 ? 0 : 1 }}>
      <Kranz w={w} h={h} n={4} id="c2k" luz={(i, tt) => (i === 0 ? 1 : i === 1 ? lin(tt, 35.41, 35.5) : 0)} />
    </div>
  );
};

// o calendário: DEZEMBER; galho em «Zweige», fogo em «Feuer», o mês escurece em «dunkelsten»
const Kalender: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 37.5, 37.72), 2), zw = backOut(lin(t, 37.95, 38.13), 1.8), fg = backOut(lin(t, 38.36, 38.53), 2);
  const esc = outC(lin(t, 38.75, 39.13)), fl = 1 + 0.07 * Math.sin(t * 23) + 0.05 * Math.sin(t * 37);
  const dias = Array.from({ length: 35 }, (_, i) => i);          // casas do mês (0 e > 31 ficam vazias)
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${0.5 + 0.5 * q})`, opacity: t < 37.5 ? 0 : 1 }}>
      <div style={{ position: "absolute", left: w * 0.48, top: -h * 0.06, width: w * 0.04, height: h * 0.08, background: TINTA, borderRadius: "50%" }} />
      <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `${w * 0.025}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 10px 0 rgba(0,0,0,.4)" }}>
        <div style={{ height: h * 0.2, background: RUBI, color: FACE, fontFamily: "Anton", fontSize: h * 0.13, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 2 }}>DEZEMBER</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: w * 0.012, padding: w * 0.04 }}>
          {dias.map((d, i) => <div key={i} style={{ height: h * 0.1, fontFamily: "Anton", fontSize: h * 0.06, color: TINTA, opacity: d < 1 || d > 31 ? 0 : 0.8,
            display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid rgba(17,17,17,.25)` }}>{d}</div>)}
        </div>
        <div style={{ position: "absolute", inset: 0, background: TINTA, opacity: 0.86 * esc }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.02, color: FACE, fontFamily: "Anton", fontSize: h * 0.13, textAlign: "center", opacity: esc, letterSpacing: 2 }}>DEZEMBER</div>
      </div>
      {/* o galho de papel preto e a chama em cima dele */}
      <svg viewBox="0 0 200 120" width={w * 1.1} height={w * 0.66} style={{ position: "absolute", left: -w * 0.05, top: h * 0.5, overflow: "visible",
        transform: `scale(${zw})`, transformOrigin: "50% 80%", opacity: t < 37.95 ? 0 : 1 }}>
        <path d="M 6 96 Q 100 72 196 84" stroke={FACE} strokeWidth={10} fill="none" />
        <path d="M 6 96 Q 100 72 196 84" stroke={TINTA} strokeWidth={6} fill="none" />
        {Array.from({ length: 22 }, (_, i) => { const x = 14 + i * 8.2, y = 94 - (x - 6) * 0.11 + 0.0008 * (x - 100) * (x - 100) - 8;
          return <g key={i}><path d={`M ${x} ${y + 6} l -9 -14 M ${x} ${y + 6} l 9 -14`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" fill="none" />
            <path d={`M ${x} ${y + 8} l -9 12 M ${x} ${y + 8} l 9 12`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" fill="none" /></g>; })}
        <g transform={`translate(100 62) scale(${fg * fl})`} opacity={t < 38.36 ? 0 : 1}>
          <ellipse cx={0} cy={-18} rx={40} ry={52} fill={AMBAR} opacity={0.35} />
          <path d="M 0 -58 C 22 -30 20 -4 0 6 C -20 -4 -22 -30 0 -58 Z" fill={AMBAR} stroke={TINTA} strokeWidth={3} />
          <path d="M 0 -26 C 8 -14 7 -4 0 1 C -7 -4 -8 -14 0 -26 Z" fill={FOLHA} />
        </g>
      </svg>
    </div>
  );
};

const Refletor = (s: number, t: number) => {
  const q = outC(lin(t, T2, 30.25)), [fx, fy] = pct(s, proj(cam2, t, REFL, DT[1]));
  return <div style={luz(fx, fy, 160 * (1 - q) + 3, 1 - lin(t, 30.15, 30.35), t * 50)} />;
};
// as luzes apagam: escuro com um foco âmbar no SKEPTIKER, depois preto chapado
const Escuro = (s: number, t: number) => {
  const [fx, fy] = pct(s, proj(cam2, t, fS, PD)), o = outC(lin(t, 41.76, 41.9));
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, opacity: o,
    background: `radial-gradient(ellipse 22% 16% at ${fx}% ${fy}%, rgba(255,196,90,.30) 0%, rgba(255,180,70,.16) 55%, rgba(6,8,14,.95) 100%)` }} />;
};
const Preto = (_s: number, t: number) => <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: "#000", opacity: lin(t, 41.92, 42.03) }} />;
const DL = 5.5;
// o Konrad de costas no pé do quadro, nos planos do SKEPTIKER: olha um púlpito e o outro (cabeça abaixo de y 1150)
const KCD = 8, KCHW = 280, KCC: V2 = [S1[0] + (300 - 540) / (F / (KCD - 3.2)), S1[1] + (1480 - 960) / (F / (KCD - 3.2))];
const KCF = KCC[1] + ((SOLA + 490) * KCHW) / ALT;
const konCostas = pose([
  [35.9, { costas: true, cab: -12 }],
  [36.16, { cab: 12 }],                                                                              // «Skeptiker»
  [36.85, { cab: -10 }], [37.2, { cab: 12 }],
  [40.06, { cab: 8 }], [40.83, { cab: -6 }], [41.27, { cab: 10 }],
]);

const s2: Shot = { a: T2, b: B, fade: 0, hits: [30.49], atmos: { poeira: 16, seed: 64 }, cam: cam2,
  focus: (t) => (t < 31.5 ? 12 : PD),
  layers: [...BGP("studio", DT),
    H((w, h) => <Letreiro w={w} h={h} />, STW[0], STW[1], STD, px(560, STD), px(170, STD), { from: 30.3, to: 31.8 }),
    H((w, h) => <Kalender w={w} h={h} />, CAL[0], CAL[1], CALD, 280 / kS2, 330 / kS2, { from: 37.45, to: 40.0 }),
    boneco("christ", CX, CY, PD, PHh, christ, { sharp: true, from: 31.55, to: 35.97 }),     // sai antes do chicote ao púlpito vermelho
    boneco("skeptiker", SX, SY, PD, PHh, skep, { sharp: true, from: 31.55 }),
    H((w, h) => <CoroaMao w={w} h={h} />, KRC[0], KRC[1], KRD, KRW, KRH, { from: 32.6, to: 35.97 }),
    placa("GLAUBE ZUM ANFASSEN", C2, 2.2, 352, 33.27, 34.5, 760, { transform: "rotate(-3deg)" }),
    placa("HEIDNISCH?", S3, 1.6, 352, 40.53, 42.07, 520, { background: RUBI, color: FACE, transform: "rotate(3deg)" }),
    { ...fixo(cam2, KD + 0.01, Escuro), from: 41.74 },
    boneco("konrad", KX, KY, KD, KH, kon2, { sharp: true, to: 31.8 }),
    boneco("konrad", KCC[0], KCF, KCD, KCHW, konCostas, { sharp: true, sombra: false, from: 35.9 }),
    { ...fixo(cam2, DL, Refletor), to: 30.36 },
    { ...fixo(cam2, DL, Preto), from: 41.9 }] };

export const CAP2: Shot[] = [s1, s2];
