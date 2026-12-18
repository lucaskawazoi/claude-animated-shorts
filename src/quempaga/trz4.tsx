// Capítulo 4 de «O 13º e o governo» (QP1812 v4, 18/12): 37,698 → 50,569 (p5 inteiro). Linha 5 do plano.md.
// Um plano só, no guichê do INSS (cen-reparticao-guiche, frio). A lente: o governo tira, todo mundo perde (nada de placar).
//   37,70  entra no guichê em z = 0, sem ninguém (o cap. 3 mergulha num portal que mostra isto); a câmera pousa 0,3 s.
//   38,03  «INSS?» (impacto): a placa «INSS» (texto por código, sem logotipo) cai e bate em cima do vidro 3; a câmera anda.
//   38,55  F (o governo) sobe atrás do vidro 3 (f-linha).  39,09 «É ele»: J, a doméstica, entra pela esquerda com o envelope
//          «13º» nas mãos (j-holerite); «continua»: o envelope dá um pulinho; «13º.»: a câmera chega perto de J e do vidro.
//   41,12  «ninguém tirou»: a caneta vermelha circula a placa «INSS».  42,09 «doméstica»: a etiqueta «DOMÉSTICA» bate no
//          envelope; «mínimo,»: J conta nos dedos (j-conta).
//   43,94  «leva»: F estica a mão (f-pega) e uma cédula de R$ 20 (por código; cobre a nota verde do recorte) sai da boca do
//          envelope e voa para a mão dele (moedas no fim de «leva»).  44,22 «uns»: o papel «INSS · R$ 121,58 DO 13º» pula
//          (valor exato; a voz diz «uns cento e vinte e dois»), grifo amarelo em «vinte», «DO 13º» pulsa em «13º,»; fica até
//          o fim de «dinheiro.» (3,4 s). «antes»: o envelope emagrece; «ver»: J desconfia (j-desconfia).
//   47,62  a câmera recua e abre o guichê inteiro; «guardado»: o cofrinho «DA DOMÉSTICA» pula, vazio (teia de aranha).
//   48,69  «pra ela:» D, a aposentada, entra pela direita contando as notas (d-conta); F vira para ela.  49,17 «paga»: a
//          cédula atravessa o guichê e chega à mão de D (d-cartao); cartão «PAGA O APOSENTADO DE HOJE» no alto.
//   49,75  F se abaixa atrás do balcão; o vidro 3 passa a mostrar o escritório (Janela da cen-mesa-negociacao).
//   50,12  mergulho no vidro 3, ancorado no fim; J e D saem pelos lados; no instante 50,569 a Janela enche o quadro
//          = cen-mesa-negociacao em z = 0, sem gente (abertura do cap. 5). Curtida 50,5–53,0: nada importante em y 11–29%
//          a partir de 50,4 (o cartão sai às 50,30; F já se abaixou).
import React from "react";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { t, fim, SEC } from "./trz-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, Doc, pw, mira, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
export const A4 = SEC.p5.start, FIM4 = SEC.p5.end;
const T_INSS = t("p5", "INSS?");
const T_E = t("p5", "É", 2), T_CONT = t("p5", "continua"), T_13A = t("p5", "13");
const T_NING = t("p5", "ninguém"), T_DOM = t("p5", "doméstica"), T_GANHA = t("p5", "ganha"), T_MIN = t("p5", "mínimo,");
const T_LEVA = t("p5", "leva"), F_LEVA = fim("p5", "leva"), T_UNS = t("p5", "uns"), T_VINTE = t("p5", "vinte");
const T_13B = t("p5", "13", 2), T_ANTES = t("p5", "antes"), T_VER = t("p5", "ver"), F_DIN = fim("p5", "dinheiro.");
const T_GUARD = t("p5", "guardado"), T_PRA = t("p5", "pra"), T_PAGA = t("p5", "paga"), T_APOS = t("p5", "aposentado");
// coreografia
const T_PLACA = T_INSS - 0.24;                  // a placa cai e bate no impacto de «INSS?»
const T_SOBE = T_INSS + 0.52;                   // F sobe atrás do vidro 3
const T_J = T_E;                                // J entra pela esquerda
const T_VOO = T_LEVA, T_PEGA = F_LEVA;          // a cédula sai do envelope em «leva» e chega à mão de F no fim da palavra
const T_CART = T_UNS, T_CART_SAI = T_ANTES;   // o papel do INSS sai do envelope e cobre-o; em «antes» vai embora (o envelope magro aparece)
const T_RECUA = F_DIN;                          // a câmera abre o guichê inteiro
const T_D = T_PRA;                              // D entra pela direita
const T_VIRA = T_PRA + 0.22;                    // F vira para D
const T_PASSA = T_PAGA, T_RECEBE = T_APOS - 0.02; // a cédula atravessa o guichê e chega a D
const T_ABAIXA = T_RECEBE + 0.06;                  // F se abaixa atrás do balcão
const T_JAN = T_ABAIXA + 0.2;                     // o vidro 3 passa a mostrar o escritório
const T_DV0 = FIM4 - 0.45;                      // começa o mergulho (ancorado no fim do capítulo)
const T_FDV = FIM4 - 1 / 30;                    // o mergulho termina no último quadro do capítulo
const T_LENTE = T_FDV - 0.2;                    // o que está preso à tela cai pela lente nos últimos 0,2 s
const T_AVISO_SAI = T_DV0 + 0.06;               // o cartão de D sai para cima antes de 50,4 (curtida)

// =====================================================================================================================
// cenas
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const MESA = cena("cen-mesa-negociacao", [40, 28.37, 13.27, 9.26, 6.0], 1024, 1536);
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json); cópia do dec5
const BD = BORDAS as Record<string, number[]>;
const lims = (c: Cena, z: number) => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    const dist = d - z;
    if (dist < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`${c.nome}-p${i}`] ?? [1, 1, 1, 1], hh = (c.h * d) / 2, ww = (c.h * (c.W / c.H) * d) / 2, m = 8 * dist;
    if (b[0] > 0.02) y0 = Math.max(y0, (FRAME.H2 * dist + m - hh) / F);
    if (b[2] > 0.02) y1 = Math.min(y1, (hh - FRAME.H2 * dist - m) / F);
    if (b[3] > 0.02) x0 = Math.max(x0, (FRAME.W2 * dist + m - ww) / F);
    if (b[1] > 0.02) x1 = Math.min(x1, (ww - FRAME.W2 * dist - m) / F);
  });
  return { x0, x1, y0, y1 };
};
const cabe = (c: Cena, [x, y]: V2, z: number): V2 => { const L = lims(c, z); return [Math.max(L.x0, Math.min(L.x1, x)), Math.max(L.y0, Math.min(L.y1, y))]; };
const KG = (tt: number, p: V2, z: number, e?: Key[5]): Key => K(tt, cabe(REP, p, z), z, 0, e);

// onde um ponto de mundo (profundidade d) cai na tela com a câmera do instante tt: centro e px de tela por unidade de mundo
const tela = (keys: Key[], p: V2, d: number, tt: number) => {
  const c = camAt(keys, tt), s = F / Math.max(0.3, d - c[3]);
  return { sx: FRAME.W2 + (p[0] - c[1]) * s, sy: FRAME.H2 + (p[1] - c[2]) * s, s };
};
// camada HTML presa à tela: centro (sx, sy) e tamanho w × h em px do quadro (× k(tt)), apesar da câmera (cópia do dec5)
type Tela = { sx: number; sy: number; k?: number; o?: number; rot?: number };
const hud = (keys: Key[], el: React.ReactNode, w: number, h: number, d: number, from: number, to: number | undefined, f: (tt: number) => Tela): Layer => ({
  html: el, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (tt): Mv => {
    const c = camAt(keys, tt), dist = Math.max(0.3, d - c[3]), s = F / dist, q = f(tt);
    return { dx: ((c[1] + (q.sx - FRAME.W2) / s) * F) / d, dy: ((c[2] + (q.sy - FRAME.H2) / s) * F) / d, s: (dist / d) * (q.k ?? 1), o: q.o ?? 1, rot: q.rot ?? 0 };
  },
});

// =====================================================================================================================
// peças (cópias do dec5, adaptadas)
// =====================================================================================================================
// some: sai encolhendo e desbotando no lugar (o cartão de D não pode subir pelo selo do alto nem pela faixa da curtida)
const Cartao: React.FC<{ t0: number; t1: number; w: number; h: number; children: React.ReactNode; rot?: number; some?: boolean }> = ({ t0, t1, w, h, children, rot = -2, some }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), sai = clamp((NOW - t1) / 0.18);
  const k = p < 1 ? 0.55 + 0.6 * outC(p) - 0.15 * Math.sin(Math.PI * p) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative", ...BALOO, transform: `translateY(${some ? 0 : -900 * sai * sai}px) rotate(${rot}deg) scale(${k * (1 - (some ? 0.3 : 0.1) * sai)})`, opacity: clamp(p * 5) * (some ? 1 - sai : 1) }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 18, border: "6px solid #1c1a17", boxShadow: "0 18px 34px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>{children}</div>
    </div>
  );
};
// a cédula de R$ 20 (por código: a nota do recorte f-pega é verde e parece dólar); projeto 100 × 200, em pé
const Nota20: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO, borderRadius: 8, border: "5px solid #6a3d08", background: "linear-gradient(160deg, #ffd36a, #f4a63a 55%, #e2832a)", boxShadow: "0 6px 10px rgba(0,0,0,.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 12, top: 14, fontSize: 34, lineHeight: 1, color: "#5a2f04" }}>R$</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", fontSize: 70, lineHeight: 1, color: "#5a2f04" }}>20</div>
    <div style={{ position: "absolute", left: 22, top: 132, width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, #ffb347, #c45f10)", border: "4px solid #6a3d08" }} />
  </div>
);

// placa «INSS» pendurada em cima do vidro 3 (projeto 320 × 130, correntes para cima); em «ninguém» a caneta vermelha a circula
const PlacaINSS: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_PLACA);
  const desce = (1 - outC(lin(NOW, T_PLACA, T_PLACA + 0.24))) * -620, rot = 9 * Math.exp(-2.4 * a) * Math.sin(8 * a);
  const circ = lin(NOW, T_NING, T_NING + 0.42);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% -200px" }}>
      <svg width={320} height={130} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={70} y1={-520} x2={80} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
        <line x1={250} y1={-520} x2={240} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 130, borderRadius: 14, background: "linear-gradient(#24497d, #173560)", border: "6px solid #e8edf3",
        boxShadow: "0 10px 20px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 96, lineHeight: 1, color: "#fff", letterSpacing: 6, paddingTop: 8 }}>INSS</div>
      {circ > 0 ? (
        <svg width={320} height={130} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ellipse cx={160} cy={66} rx={205} ry={98} fill="none" stroke="#e01b1b" strokeWidth={13} strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - circ} transform="rotate(-5 160 66)" />
        </svg>
      ) : null}
    </div>
  );
};
const D_PL = 19.05, PL_C = Wc(REP, 514, 486, D_PL), PL_W = pw(REP, 118, D_PL);
const placa = (): Layer => Hw(<PlacaINSS />, PL_C, D_PL, PL_W, PL_W * (130 / 320), 320, 130, { from: T_PLACA - 0.02, mv: (tt) => ({ o: 1 - lin(tt, T_DV0 + 0.08, T_DV0 + 0.24) }) }); // some no mergulho (não passa pelo selo do alto)

// ---------------------------------------------------------------------------------------------------------------------
// gente: F atrás do vidro 3; J e D na frente do balcão (pé no chão da fatia p3, d = 14,19; elas em 14,0)
// ---------------------------------------------------------------------------------------------------------------------
type P3 = [number, number, number];
const hx = (src: string, flip = false) => { const v = DIM[src].head?.[0] ?? 0.5; return flip ? 1 - v : v; };
// F: o pé (escondido pelo balcão) no ponto da pintura; a troca de pose mantém a cabeça no x da âncora
const D_F = 20.0, F_P: P3 = [532, 925, 385];
const fHh = pw(REP, F_P[2], D_F);
const fCab = (src: string, flip = false) => -(hx(src, flip) - 0.5) * fHh * asp(src);
const fDy = (tt: number) => (1 - outC(lin(tt, T_SOBE, T_SOBE + 0.4))) * pw(REP, F_P[2] * 0.85, D_F) + Math.pow(lin(tt, T_ABAIXA, T_ABAIXA + 0.35), 1.6) * pw(REP, F_P[2] * 0.95, D_F);
const fMv = (src: string, flip: boolean) => mvW(D_F, (tt) => ({ dx: fCab(src, flip), dy: fDy(tt), rot: 1.1 * Math.sin(tt * 2.6 + 1.3), s: 1 + 0.012 * Math.sin(tt * 5.2 + 1.3) }));
const F_XY = Wc(REP, F_P[0], F_P[1], D_F);
const fLayer = (src: string, from: number, to: number | undefined, flip: boolean): Layer => ({
  src: src + ".png", x: (F_XY[0] * F) / D_F, y: (F_XY[1] * F) / D_F, h: (fHh * F) / D_F, d: D_F, base: true, life: 0, shadow: false, from, to, flip, mv: fMv(src, flip),
});
// ponto (fx, fy) da imagem src de F, em mundo, na profundidade d (com a âncora da cabeça)
const naF = (src: string, flip: boolean, d: number, fx: number, fy: number): V2 => {
  const [px, py, ph] = F_P, w = ph * asp(src), x = flip ? 1 - fx : fx;
  return Wc(REP, px + (x - hx(src, flip)) * w, py - ph + fy * ph, d);
};
const fG = [fLayer("f-linha", T_SOBE, T_PEGA, false), fLayer("f-pega", T_PEGA, T_VIRA, false), fLayer("f-pega", T_VIRA, undefined, true)];
// a cédula na mão de F, por cima da nota verde do recorte (centro 0,186 × 0,452 da imagem)
const D_NM = D_F - 0.02, NOTA_H = pw(REP, F_P[2] * (190 / 1426), D_NM) * 1.25;
const NOTA_E = naF("f-pega", false, D_NM, 0.186, 0.452), NOTA_D = naF("f-pega", true, D_NM, 0.186, 0.452);
const naMao = (p: V2, de: number, ate: number, rot: number): Layer => Hw(<Nota20 />, p, D_NM, NOTA_H / 2, NOTA_H, 100, 200, {
  from: de, to: ate, mv: mvW(D_NM, (tt) => ({ dy: fDy(tt), rot })),
});

// J, a doméstica: entra pela esquerda em «É»; troca de pose na palavra
const D_J = 14.0, J_P: P3 = [345, 1040, 420];
const J_XY = Wc(REP, J_P[0], J_P[1], D_J), J_HW = pw(REP, J_P[2], D_J);
const jAnda = (tt: number) => -pw(REP, 300, D_J) * (1 - outC(lin(tt, T_J, T_J + 0.42)));
const jPulo = (tt: number) => -Math.sin(Math.PI * lin(tt, T_J + 0.3, T_J + 0.52)) * pw(REP, 10, D_J) - Math.sin(Math.PI * lin(tt, T_CONT, T_CONT + 0.2)) * pw(REP, 6, D_J)
  - Math.sin(Math.PI * lin(tt, T_13A, T_13A + 0.24)) * pw(REP, 9, D_J);
const jMv = mvW(D_J, (tt) => ({ dx: jAnda(tt), dy: jPulo(tt) + Math.sin(tt * 2.4) * pw(REP, 1.2, D_J) }));
const jG: Layer = {
  src: "j-holerite.png", x: (J_XY[0] * F) / D_J, y: (J_XY[1] * F) / D_J, h: (J_HW * F) / D_J, d: D_J, base: true, life: 0, shadow: true, from: T_J,
  swap: [[T_MIN, "j-conta.png"], [T_VER, "j-desconfia.png"]], mv: jMv,
};
// o envelope do 13º nas mãos de J (projeto 640 × 440): na frente dela, no peito
const EW = 640, EH = 440, D_EV = D_J - 0.1;
const EV_W = J_P[2] * 0.36, EV_H = EV_W * (EH / EW);
const EV_C = Wc(REP, J_P[0] + 4, J_P[1] - J_P[2] * 0.6, D_EV);
const Envelope: React.FC = () => {
  const NOW = useNow();
  const magro = 1 - 0.13 * outC(lin(NOW, T_ANTES, T_ANTES + 0.3));
  const tag = lin(NOW, T_DOM, T_DOM + 0.14), kTag = tag > 0 && tag < 1 ? 1.5 - 0.5 * tag : 1;
  const min = lin(NOW, T_GANHA, T_GANHA + 0.2);
  const saiu = NOW >= T_VOO;                    // a cédula do meio já foi puxada
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO }}>
      {/* as cédulas que aparecem na boca do envelope (atrás da frente) */}
      {[[150, -8], [270, 4], [390, -3]].map(([x, r], i) => (i === 1 && saiu ? null :
        <div key={i} style={{ position: "absolute", left: x, top: -70 + 22 * (1 - magro) * 4, width: 100, height: 200, transform: `rotate(${r + 90}deg) scale(0.9)`, transformOrigin: "50% 50%" }}><Nota20 /></div>))}
      <div style={{ position: "absolute", inset: 0, transform: `scale(1, ${magro})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 16, border: "6px solid #3a2616", background: "linear-gradient(170deg, #e3b877, #c99a5b 55%, #b7864a)", boxShadow: "0 14px 26px rgba(0,0,0,.45)" }} />
        <svg width={EW} height={EH} style={{ position: "absolute", left: 0, top: 0 }}>
          <polyline points={`6,6 ${EW / 2},150 ${EW - 6},6`} fill="none" stroke="#3a2616" strokeWidth={6} strokeLinejoin="round" />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 150, lineHeight: 1, color: "#1c1a17" }}>13º</div>
        {tag > 0 ? (
          <div style={{ position: "absolute", left: 60, top: 300, width: 520, height: 96, background: "#fbf8ef", border: "5px solid #2a221a", borderRadius: 10,
            transform: `rotate(-3deg) scale(${kTag})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, lineHeight: 1, color: "#1c1a17", paddingTop: 6, opacity: clamp(tag * 4) }}>DOMÉSTICA</div>
        ) : null}
        {min > 0 ? (
          <div style={{ position: "absolute", right: -60, top: 110, padding: "6px 16px", borderRadius: 10, background: "#1f5d9c", color: "#fff", fontSize: 56, lineHeight: 1.1,
            transform: `rotate(8deg) scale(${0.6 + 0.4 * outC(min)})`, opacity: clamp(min * 4), textAlign: "center" }}>1 SALÁRIO<br />MÍNIMO</div>
        ) : null}
      </div>
    </div>
  );
};
const envelope: Layer = Hw(<Envelope />, EV_C, D_EV, pw(REP, EV_W, D_EV), pw(REP, EV_H, D_EV), EW, EH, { from: T_J, mv: jMv, sharp: false });
// a boca do envelope, onde a cédula do meio sai (mundo, na profundidade do envelope)
const BOCA: V2 = [EV_C[0] + pw(REP, EV_W * ((320 - 320) / EW), D_EV), EV_C[1] - pw(REP, EV_H * 0.5, D_EV)];

// D, a aposentada: entra pela direita em «pra ela»; recebe a cédula (d-cartao)
const D_D = 14.0, D_P: P3 = [632, 1040, 405];
const D_XY = Wc(REP, D_P[0], D_P[1], D_D), D_HW = pw(REP, D_P[2], D_D);
const dAnda = (tt: number) => pw(REP, 300, D_D) * (1 - outC(lin(tt, T_D, T_D + 0.4)));
const dPulo = (tt: number) => -Math.sin(Math.PI * lin(tt, T_RECEBE, T_RECEBE + 0.24)) * pw(REP, 10, D_D) + Math.sin(tt * 2.2 + 1) * pw(REP, 1.2, D_D);
const dMv = mvW(D_D, (tt) => ({ dx: dAnda(tt), dy: dPulo(tt) }));
const dG: Layer = {
  src: "d-conta.png", x: (D_XY[0] * F) / D_D, y: (D_XY[1] * F) / D_D, h: (D_HW * F) / D_D, d: D_D, base: true, life: 0, shadow: true, from: T_D,
  swap: [[T_RECEBE, "d-cartao.png"]], mv: dMv,
};
// a mão de D com o cartão (d-cartao, centro da mão ≈ 0,12 × 0,40 da imagem): a cédula pousa ao lado
const naD = (fx: number, fy: number, d: number): V2 => { const w = D_P[2] * asp("d-cartao"); return Wc(REP, D_P[0] + (fx - 0.5) * w, D_P[1] - D_P[2] + fy * D_P[2], d); };
const MAO_D = naD(0.2, 0.33, D_D - 0.05);
const notaD: Layer = Hw(<Nota20 />, MAO_D, D_D - 0.05, pw(REP, 22, D_D), pw(REP, 44, D_D), 100, 200, { from: T_RECEBE, mv: mvW(D_D - 0.05, (tt) => ({ dy: dPulo(tt), rot: 18 })) });

// =====================================================================================================================
// câmera
// =====================================================================================================================
// W: aberto no vidro 3 (placa no alto, F e J inteiros acima do balcão)
const ZW = 3.4, CW: V2 = mira(Wc(REP, 462, 790, 14.19), 14.19, ZW, 0.5, 0.6);
// M: perto de J, do envelope e da mão de F
const ZM = 6.2, CM: V2 = mira(EV_C, D_EV, ZM, 0.38, 0.56);
// M2 («doméstica»): mais perto de J e do envelope; M3 («leva»): anda para a mão de F; M4 («antes»): o rosto de J
const ZM2 = 7.2, CM2: V2 = mira(EV_C, D_EV, ZM2, 0.38, 0.57);
const ZM3 = 6.9, CM3: V2 = mira(EV_C, D_EV, ZM3, 0.4, 0.56);
const J_ROSTO = Wc(REP, J_P[0] + 8, J_P[1] - J_P[2] * 0.84, D_J);
const ZM4 = 7.2, CM4: V2 = mira(J_ROSTO, D_J, ZM4, 0.4, 0.405);
// R: o guichê inteiro (J à esquerda, F no meio, D à direita) e o vidro 3 para o mergulho
const ZR = 1.8, CR: V2 = mira(Wc(REP, 492, 790, 14.19), 14.19, ZR, 0.5, 0.6);
const g = (tt: number, p: V2, z: number, e?: Key[5], dx = 0, dy = 0, dz = 0): Key => KG(tt, [p[0] + dx, p[1] + dy], z + dz, e);
const camG0: Key[] = [
  K(A4, [0, 0], 0, 0),
  K(A4 + 0.3, [0, 3], 0.05, 0, "l"),                                   // pousa (ninguém nos primeiros 0,3 s)
  g(T_INSS + 0.55, CW, ZW, "o"),                                       // «INSS?»: anda até o vidro 3 (a placa bate no caminho)
  g(T_13A, CW, ZW, "l", -6, 2, 0.15),                                  // segura: F sobe, J entra
  g(T_13A + 0.75, CM, ZM, "io"),                                       // «13º.»: chega perto de J e do envelope
  g(T_DOM, CM, ZM, "l", 4, -3, 0.15),                                  // segura (a caneta circula a placa)
  g(T_DOM + 0.5, CM2, ZM2, "io"),                                      // «doméstica»: mais perto
  g(T_LEVA - 0.05, CM2, ZM2, "l", 3, -2, 0.15),
  g(T_LEVA + 0.45, CM3, ZM3, "io"),                                    // «leva»: anda com a cédula para a mão de F
  g(T_ANTES, CM3, ZM3, "l", 6, -5, 0.3),                               // o papel do INSS (preso à tela)
  g(T_ANTES + 0.45, CM4, ZM4, "io"),                                   // «antes de ela ver»: o rosto de J
  g(T_RECUA, CM4, ZM4, "l", 2, -2, 0.1),
  g(T_RECUA + 0.6, CR, ZR, "io"),                                      // abre o guichê inteiro
  g(T_DV0, CR, ZR, "l", 4, -4, 0.2),
];
const D_JAN = 19.1, JAN_HP = pw(REP, 240, 10), JAN_A = 0.8, JAN_C = Wc(REP, 514, 655, D_JAN);
const LAST = camG0[camG0.length - 1];
const DIVE = mergulhoJanela(T_DV0 + 0.005, T_FDV, [LAST[1], LAST[2]], LAST[3], JAN_C, D_JAN, JAN_HP).slice(1);
const camG: Key[] = [...camG0, ...DIVE, [FIM4, ...DIVE[DIVE.length - 1].slice(1)] as Key];

// =====================================================================================================================
// o que voa e os cartões (presos à tela)
// =====================================================================================================================
// a cédula: da boca do envelope à mão de F («leva»); da mão de F à mão de D («paga»), atravessando o guichê
const voo = (de: () => [V2, number], ate: () => [V2, number], t0: number, t1: number, alto: number, r0: number, r1: number): Layer => {
  const W = 100, Hh = 200;
  return hud(camG, <Doc w={W} h={Hh} dw={100} dh={200}><Nota20 /></Doc>, W, Hh, 12.5, t0, t1, (tt) => {
    const u = outC(lin(tt, t0, t1)), [pa, da] = de(), [pb, db] = ate();
    const A = tela(camG, pa, da, tt), B = tela(camG, pb, db, tt);
    const ha = (NOTA_H * A.s) / Hh, hb = (NOTA_H * B.s) / Hh;
    return { sx: A.sx + (B.sx - A.sx) * u, sy: A.sy + (B.sy - A.sy) * u - Math.sin(Math.PI * u) * alto, k: ha + (hb - ha) * u, rot: r0 + (r1 - r0) * u };
  });
};
const voo1 = voo(() => [BOCA, D_EV], () => [NOTA_E, D_NM], T_VOO, T_PEGA + 0.02, 160, 90, 0);
const voo2 = voo(() => [NOTA_D, D_NM], () => [MAO_D, D_D - 0.05], T_PASSA, T_RECEBE + 0.02, 150, 0, 18);

const D_HUD = 12.0;
const fixo = (sx: number, sy: number) => () => ({ sx, sy });
// o papel do INSS (valor exato), no alto à esquerda, legível de «uns» ao fim de «dinheiro.»
const InssPapel: React.FC = () => {
  const NOW = useNow(), grifo = outC(lin(NOW, T_VINTE, T_VINTE + 0.35));
  const pulso = NOW >= T_13B ? 1 + 0.14 * Math.exp(-(NOW - T_13B) / 0.3) * Math.abs(Math.cos((NOW - T_13B) * 9)) : 1;
  return (
    <Cartao t0={T_CART} t1={T_CART_SAI + 1} w={620} h={370} rot={-2}>
      <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: 4 }}>INSS</div>
      <div style={{ position: "relative", fontSize: 128, lineHeight: 1.0, color: "#b3121b", padding: "0 12px", letterSpacing: -2 }}>
        <div style={{ position: "absolute", left: 0, top: 18, height: 104, width: `${100 * grifo}%`, background: "rgba(255,222,40,.92)", borderRadius: 8, transform: "skewX(-8deg)" }} />
        <span style={{ position: "relative" }}>R$ 121,58</span>
      </div>
      <div style={{ fontSize: 70, lineHeight: 1.1, transform: `scale(${pulso})` }}>DO 13º</div>
    </Cartao>
  );
};
// sai da boca do envelope (o ponto dele na tela em «uns») e pousa um pouco acima, cobrindo o envelope; em «antes» sai para a esquerda
const EV0 = tela(camG, EV_C, D_EV, T_LEVA + 0.45);
const cartaoINSS = hud(camG, <InssPapel />, 620, 370, D_HUD, T_CART - 0.01, T_CART_SAI + 0.3, (tt) => {
  const u = outC(lin(tt, T_CART, T_CART + 0.22)), p = lin(tt, T_CART_SAI, T_CART_SAI + 0.28);
  return { sx: Math.max(EV0.sx + 20, 500) - 900 * p * p, sy: EV0.sy - 30 - 90 * (1 - u), rot: -20 * p };
});
// o cofrinho «DA DOMÉSTICA», vazio (porquinho de vidro com teia de aranha), projeto 360 × 300
const Cofrinho: React.FC = () => {
  const NOW = useNow(), p = clamp((NOW - T_GUARD) / 0.2), k = p < 1 ? 0.5 + 0.62 * outC(p) - 0.12 * Math.sin(Math.PI * p) : 1;
  const treme = NOW > T_PRA && NOW < T_PRA + 0.35 ? 5 * Math.sin((NOW - T_PRA) * 60) : 0;
  return (
    <div style={{ width: 360, height: 300, position: "relative", ...BALOO, transform: `scale(${k}) rotate(${treme}deg)`, opacity: clamp(p * 5) }}>
      <svg width={360} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <ellipse cx={180} cy={150} rx={140} ry={100} fill="rgba(255,170,198,.62)" stroke="#c2456a" strokeWidth={11} />
        <ellipse cx={312} cy={150} rx={26} ry={32} fill="#f7a8bd" stroke="#d8607f" strokeWidth={8} />
        <circle cx={306} cy={140} r={5} fill="#a8405c" /><circle cx={318} cy={160} r={5} fill="#a8405c" />
        <polygon points="250,62 272,20 284,72" fill="#f7a8bd" stroke="#d8607f" strokeWidth={7} strokeLinejoin="round" />
        <circle cx={262} cy={118} r={8} fill="#2a1a20" />
        <rect x={130} y={44} width={80} height={12} rx={6} fill="#2a1a20" />
        {[90, 150, 210, 260].map((x, i) => <rect key={i} x={x - 12} y={236} width={26} height={44} rx={8} fill="#f7a8bd" stroke="#d8607f" strokeWidth={7} />)}
        <path d="M 40 150 q -26 -10 -18 -34" fill="none" stroke="#d8607f" strokeWidth={7} strokeLinecap="round" />
        {/* teia de aranha no canto de dentro: está vazio */}
        <g stroke="#ffffff" strokeWidth={2.5} opacity={0.85} fill="none">
          <path d="M 70 92 L 150 92 M 70 92 L 70 170 M 70 92 L 132 150" />
          <path d="M 96 92 Q 92 104 70 110 M 122 92 Q 116 118 70 130 M 146 92 Q 138 136 70 152" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 20, right: 20, top: 122, textAlign: "center", fontSize: 54, lineHeight: 1, color: "#6a1430" }}>VAZIO</div>
      <div style={{ position: "absolute", left: -20, right: -20, top: -64, padding: "6px 0 2px", background: "#fbf8ef", border: "5px solid #2a221a", borderRadius: 10, transform: "rotate(-3deg)",
        textAlign: "center", fontSize: 52, lineHeight: 1.1, color: "#1c1a17" }}>DA DOMÉSTICA</div>
    </div>
  );
};
const COF_X = 300, COF_Y = 0.25 * 1920, T_COF_SAI = T_PAGA - 0.1;
const cofrinho = hud(camG, <Doc w={410} h={342} dw={360} dh={300}><Cofrinho /></Doc>, 410, 342, 12.6, T_GUARD - 0.01, T_COF_SAI + 0.3, (tt) => {
  const p = lin(tt, T_COF_SAI, T_COF_SAI + 0.28);   // cai para a esquerda, para fora do quadro, antes do cartão de D
  return { sx: COF_X - 520 * p * p, sy: COF_Y + 300 * p * p, rot: -40 * p * p, o: 1 - p * p };
});
// «PAGA O APOSENTADO DE HOJE»: no alto, sai para cima antes da curtida (50,4)
const cartaoD = hud(camG, (
  <Cartao t0={T_PAGA} t1={T_AVISO_SAI} w={720} h={250} rot={2} some>
    <div style={{ fontSize: 74, lineHeight: 1.05 }}>PAGA O APOSENTADO</div>
    <div style={{ fontSize: 112, lineHeight: 1.0, color: "#b3121b" }}>DE HOJE</div>
  </Cartao>), 720, 250, D_HUD, T_PAGA - 0.01, T_AVISO_SAI + 0.2, fixo(540, 0.215 * 1920));

// a Janela do escritório no vidro 3 (na frente da fatia do vidro e de F): aparece depois que F se abaixa
const janela = (): Layer => janelaL(MESA, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN_A,
  { moldura: "nenhuma", from: T_JAN, mv: (tt) => ({ o: clamp((tt - T_JAN) / 0.28) }) });

// =====================================================================================================================
// o plano
// =====================================================================================================================
const sG: Shot = {
  a: A4, b: FIM4, fade: 0, cam: camG, hits: [],  // sem impacto em «INSS?»: fica a 1,25 s do «você.» do cap. 3 (regra dos 2 s)
  // foco: o fundo (z = 0) → o vidro 3; perto, J; aberto, o balcão; no mergulho, o escritório
  focus: (tt) => tt < T_13A ? 40 - (40 - D_F) * lin(tt, A4 + 0.3, A4 + 0.9)
    : tt < T_RECUA ? D_F - (D_F - D_J) * lin(tt, T_13A, T_13A + 0.6)
      : D_J + (D_F - D_J) * lin(tt, T_RECUA, T_RECUA + 0.5) + (D_JAN - D_F) * lin(tt, T_JAN, T_DV0 + 0.15),
  atmos: { poeira: 12, seed: 554, de: A4, raios: { x: 0.5, ang: 0, cor: "rgba(170,205,255,.4)", forca: 0.3 } },
  layers: [FONT, ...fundo(REP, A4 + 0.3), ...fG, janela(), placa(), naMao(NOTA_E, T_PEGA, T_VIRA, 0), naMao(NOTA_D, T_VIRA, T_PASSA, 0),
    jG, envelope, dG, notaD, voo1, voo2, cofrinho, cartaoINSS, cartaoD],
};

export const SHOTS: Shot[] = [sG];
export const SONDA = { ZM4, CM4, camG, EV_C, D_EV, NOTA_E, NOTA_D, MAO_D, PL_C, J_XY, D_XY, F_P, D_F, BOCA, JAN_C, JAN_HP, REP, D_J, D_D, J_P, D_P };
