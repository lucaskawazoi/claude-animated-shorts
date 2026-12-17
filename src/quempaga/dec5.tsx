// Capítulo 5 de «A 2ª parcela do 13º» (Quem Paga?, em pé, filme em camadas): 64,31 → 81,498 s (p7 inteiro; tempos antigos abaixo +1,0 s até a doméstica).
// Um plano só, no guichê do INSS (frio):
//   63,31  entra no guichê em z = 0, sem ninguém (o cap. 4 mergulha nas letras «INSS» e cai nisto); a câmera anda até o
//          vidro 3; a placa «INSS» (por código) cai e balança em cima do vidro; os três envelopes (DOMÉSTICA, ENCARREGADO,
//          MOTOBOY) deslizam no balcão; F sobe atrás do vidro; em «dos três?» os envelopes pulam um a um.
//   65,77  «INSS.» (impacto): F se curva (f-carimba); 66,45 a marca «INSS» bate no envelope da doméstica e uma cédula de
//          R$ 20 (por código, por cima da nota verde do recorte) voa para a mão dele (f-pega). O mesmo com o do motoboy
//          (68,0) e o do encarregado (69,4). Em «acabou» o cartão «IR: ACABOU ATÉ R$ 5 MIL»; em «INSS, não:» o cartão
//          «INSS: CONTINUA» (F com as três cédulas em leque).
//   72,52  «doméstica,»: o envelope dela sai do balcão e vem para a lente (preso à tela, 37–60% da altura, um pouco à
//          direita) e J entra pequena à esquerda dele, desconfiada (j-desconfia); «mínimo,»: J conta nos dedos (j-conta).
//          «um»: F sai do guichê pela direita; a mão dele (por código, manga do terno) entra pela direita, por trás do
//          envelope, e em «leva» puxa uma cédula de R$ 20 para fora da boca do envelope; a linha «INSS: R$ 121,58 do 13º»
//          aparece; «cento»: o R$ 121,58 pulsa; «vinte»: o grifo amarelo; «13º»: «conta nossa» e a mão dá um puxão; no fim
//          de «13º,» a mão arranca a cédula e sai pela direita (abaixo da faixa da curtida). «dinheiro.»: J desconfia de novo.
//          Respiro (77,82–78,25): a imagem segura. «isso»: a caneta vermelha circula o R$ 121,58; «imposto»: o carimbo de
//          madeira desce; «roubo.» (impacto): bate «IMPOSTO É ROUBO» em vermelho no envelope.
//          Curtida 76,55–79,05 (x 20–80%, y 11–29%): F já saiu; mão, cédula, J e envelope ficam abaixo de 29%.
//   80,12  o vidro 3 passa a mostrar a rua (Janela da cen-rua-bairro); 81,10 → 81,498 a câmera mergulha nele; o envelope
//          e J passam pela lente. No instante 81,498 a Janela enche o quadro = cen-rua-bairro em z = 0, sem gente (abertura do cap. 6).
import React from "react";
import { FRAME, camAt, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { t, fim, SEC } from "./dec-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, Doc, pw, mira, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
// 17/12 (coordenação): a voz ganhou pausas de 0,5 s depois de «igual.» e de «fora.» (o p7 começa 1,0 s mais tarde) e de 0,7 s
// depois de «roubo.» (pausas.py): o começo e o fim vêm das seções; os tempos fixos abaixo andaram +1,0 s.
export const A5 = SEC.p7.start, FIM5 = SEC.p7.end;
const T_LEVA = t("p7", "leva"), F_AINDA = fim("p7", "ainda"), T_TRES = t("p7", "três?");
const T_INSS = t("p7", "INSS."), F_INSS = fim("p7", "INSS.");
const T_ACABOU = t("p7", "acabou"), T_INSS2 = t("p7", "INSS", 2);
const T_DOM = t("p7", "doméstica,"), T_LEVA2 = t("p7", "leva", 2), T_VINTE = t("p7", "vinte"), T_13 = t("p7", "13º", 3);
const T_ANTES = t("p7", "antes"), F_DINH = fim("p7", "dinheiro", 2), T_PRA = t("p7", "Pra"), T_ISSO = t("p7", "isso");
const T_IMP = t("p7", "imposto", 2), T_ROUBO = t("p7", "roubo.");
// 17/12 (crítico do v1): o close do envelope mudava pouco por ≈ 6 s; agora troca algo a cada ≈ 1,5 s (J, a mão de F, o pulso)
const T_J = T_DOM + 0.2, T_MIN = t("p7", "mínimo,"), T_UM = t("p7", "um"), T_CENTO = t("p7", "cento"), F_13 = fim("p7", "13º", 3);
const T_DIN2 = t("p7", "dinheiro", 2);
const T_MAO = T_LEVA2 - 0.3;                    // a mão de F entra pela direita, por trás do envelope
const T_PUXA = F_13 + 0.04;                     // no fim de «13º,» a mão arranca a cédula e sai pela direita
// a coreografia do guichê
const T_PLACA = A5 + 0.34;                      // a placa cai (depois dos 0,3 s vazios)
const T_DESL = F_AINDA + 0.02;                  // os envelopes deslizam (som de papel no fim de «ainda»)
const T_SOBE = T_LEVA + 0.62;                   // F sobe atrás do vidro
// carimbo e cédula de cada envelope: [pose curvada, marca, cédula sai, cédula chega (f-pega)]
const CIC: Record<"J" | "E" | "B", [number, number, number, number]> = {
  J: [T_INSS, F_INSS, F_INSS + 0.11, F_INSS + 0.35],
  E: [68.85, 69.0, 69.26, 69.5],
  B: [70.05, fim("p7", "ganha"), 70.5, 70.74],
};
const T_VOA = T_DOM;                            // o envelope da doméstica vem para a lente
const T_PERTO = T_VOA + 0.48;
const T_JAN = T_ROUBO + 0.03;                   // o vidro 3 passa a mostrar a rua
const T_DV0 = FIM5 - 0.4;                       // começa o mergulho (com a pausa depois de «roubo.», o carimbo fica ≈ 0,85 s parado)
const T_FDV = FIM5 - 1 / 30;                    // o mergulho termina no último quadro do capítulo (79,767 = quadro 2393)
const T_PASSA = T_FDV - 0.15;                   // o envelope da lente cai para fora do quadro nos últimos 0,15 s

// =====================================================================================================================
// cenas
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json); cópia do min5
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

// =====================================================================================================================
// peças (copiadas do min5 e adaptadas)
// =====================================================================================================================
const hx = (src: string) => DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
// F atrás do vidro 3: pé (escondido pelo balcão) no ponto da pintura; sobe em `sobe`, vai embora para a direita em `sai`;
// a troca de pose mantém a cabeça no x da âncora
const D_F = 20.0, F_P: P3 = [514, 925, 385];
const T_SAI = T_UM;                             // F sai em «um mínimo»: o rosto dele deixa o alto do quadro antes da curtida (76,55)
const fSai = (tt: number) => pw(REP, 300, D_F) * Math.pow(lin(tt, T_SAI, T_SAI + 0.75), 1.6);
const POSES: Pose = [[0, "f-linha"], [CIC.J[0], "f-carimba"], [CIC.J[3], "f-pega"], [CIC.E[0], "f-carimba"], [CIC.E[3], "f-pega"], [CIC.B[0], "f-carimba"], [CIC.B[3], "f-pega"]];
const qual = (tt: number) => { let s = POSES[0][1]; for (const [a, n] of POSES) if (tt >= a) s = n; return s; };
const fG: Layer = (() => {
  const [px, py, ph] = F_P, P = Wc(REP, px, py, D_F), Hh = pw(REP, ph, D_F);
  const cab = (src: string) => -(hx(src) - 0.5) * Hh * asp(src);
  return {
    src: POSES[0][1] + ".png", x: (P[0] * F) / D_F, y: (P[1] * F) / D_F, h: (Hh * F) / D_F, d: D_F, base: true, life: 0, shadow: false, from: T_SOBE,
    swap: POSES.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(D_F, (tt) => {
      const anda = lin(tt, T_SAI, T_SAI + 0.75);
      return { dx: cab(qual(tt)) + fSai(tt), dy: (1 - outC(lin(tt, T_SOBE, T_SOBE + 0.4))) * pw(REP, ph * 0.85, D_F) - (anda > 0 && anda < 1 ? Math.abs(Math.sin(anda * 14)) * pw(REP, 9, D_F) : 0),
        rot: 1.1 * Math.sin(tt * 2.6 + 1.3) + (anda > 0 && anda < 1 ? 3 : 0), s: 1 + 0.012 * Math.sin(tt * 5.2 + 1.3) };
    }),
  };
})();
// ponto (fx, fy) da imagem src de F, em mundo, na profundidade d
const naF = (src: string, d: number, fx: number, fy: number): V2 => {
  const [px, py, ph] = F_P, w = ph * asp(src);
  return Wc(REP, px + (fx - hx(src)) * w, py - ph + fy * ph, d);
};

// camada HTML presa à tela: centro (sx, sy) e tamanho w × h em px do quadro (× k(tt)), apesar da câmera
type Tela = { sx: number; sy: number; k?: number; o?: number; rot?: number };
const hud = (keys: Key[], el: React.ReactNode, w: number, h: number, d: number, from: number, to: number | undefined, f: (tt: number) => Tela): Layer => ({
  html: el, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (tt): Mv => {
    const c = camAt(keys, tt), dist = Math.max(0.3, d - c[3]), s = F / dist, q = f(tt);
    return { dx: ((c[1] + (q.sx - FRAME.W2) / s) * F) / d, dy: ((c[2] + (q.sy - FRAME.H2) / s) * F) / d, s: (dist / d) * (q.k ?? 1), o: q.o ?? 1, rot: q.rot ?? 0 };
  },
});
// papel branco que surge com um pulo curto em t0 e sai subindo em t1
// opaco: sai subindo rápido sem desbotar (o «INSS: CONTINUA» desbotando por cima da placa «INSS» dava texto duplo)
const Cartao: React.FC<{ t0: number; t1: number; w: number; h: number; children: React.ReactNode; rot?: number; opaco?: boolean }> = ({ t0, t1, w, h, children, rot = -2, opaco }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), sai = clamp((NOW - t1) / 0.18);
  const k = p < 1 ? 0.55 + 0.6 * outC(p) - 0.15 * Math.sin(Math.PI * p) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative", ...BALOO, transform: `translateY(${(opaco ? -900 : -260) * sai * sai}px) rotate(${rot}deg) scale(${k * (1 - 0.1 * sai)})`, opacity: clamp(p * 5) * (opaco ? 1 : 1 - sai) }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 18, border: "6px solid #1c1a17", boxShadow: "0 18px 34px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>{children}</div>
    </div>
  );
};
// marca de carimbo (texto com moldura) que bate em t0: cresce, assenta em 0,12 s e treme 2 quadros
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; style?: React.CSSProperties }> = ({ txt, t0, fs, cor, rot = -8, style }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.3 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.1 && NOW - t0 < 0.17 ? 7 * Math.sin((NOW - t0) * 300) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.1}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.03}px`,
      transform: `translate(${tr}px, ${-tr * 0.6}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: "rgba(255,252,244,.82)", boxShadow: "0 8px 18px rgba(0,0,0,.35)", ...style }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até `bate` e subindo depois (cópia do min5)
const Carimbo: React.FC<{ bate: number; larg: number; tinta?: string; desceEm?: number; sobeEm?: number }> = ({ bate, larg, tinta = "#b81818", desceEm = 0.5, sobeEm = 0.45 }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + desceEm) / desceEm), 2) : 0;
  const sobe = u > 0.07 ? outC((u - 0.07) / sobeEm) : 0;
  const y = -900 * desce - 1100 * sobe, o = u > 0.5 ? 1 - clamp((u - 0.5) / 0.15) : 1;
  if (o <= 0 || u < -desceEm - 0.05) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: tinta, border: "4px solid #2a1406", borderRadius: 4 }} />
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

// ---------------------------------------------------------------------------------------------------------------------
// o envelope da 2ª parcela (projeto 640 × 440): aba, etiqueta com o nome, marca «INSS» em tS, emagrece em tN.
// O da doméstica (`perto`) leva, na lente, a conta dela: «INSS: R$ 121,58 do 13º» (pulso, grifo, «conta nossa», círculo da
// caneta), a mão de F que puxa uma cédula pela boca do envelope e o carimbo «IMPOSTO É ROUBO».
// ---------------------------------------------------------------------------------------------------------------------
const EW = 640, EH = 440;
// a mão de F por código (manga do terno cinza, punho branco), em px do envelope; (0, 0) = o ponto da pinça
const MaoF: React.FC = () => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={44} y={-46} width={760} height={92} rx={22} fill="#5b5f66" stroke="#1d1f22" strokeWidth={6} />
    <path d="M 300 -40 L 300 40" stroke="#1d1f22" strokeWidth={4} opacity={0.35} />
    <rect x={26} y={-41} width={34} height={82} rx={10} fill="#f5f2ea" stroke="#1d1f22" strokeWidth={5} />
    <ellipse cx={4} cy={0} rx={38} ry={35} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-26} cy={-22} rx={17} ry={12} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-31} cy={-3} rx={17} ry={12} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-27} cy={15} rx={16} ry={11} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-14} cy={28} rx={11} ry={16} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} transform="rotate(35 -14 28)" />
  </svg>
);
// onde está a pinça (px do envelope) e o giro da mão: entra por trás do envelope com a pinça escondida dentro dele; em «leva»
// sobe e tira meia cédula pela boca; em «13º» dá um puxão; no fim de «13º,» arranca e sai pela direita, um pouco para baixo
const PINCA: V2 = [500, -58];
const maoF = (NOW: number) => {
  const entra = outC(lin(NOW, T_MAO, T_LEVA2)), sobe = outC(lin(NOW, T_LEVA2, T_LEVA2 + 0.32)), arranca = Math.pow(lin(NOW, T_PUXA, T_PUXA + 0.38), 1.7);
  const tranco = NOW > T_13 && NOW < T_13 + 0.3 ? Math.sin(((NOW - T_13) / 0.3) * Math.PI) : 0;
  return { x: PINCA[0] + 760 * (1 - entra) + 900 * arranca, y: PINCA[1] + 96 * (1 - sobe) + 10 * tranco + 60 * arranca, rot: -4 * tranco + 14 * arranca };
};
const Envelope: React.FC<{ nome: string; tS: number; tN: number; perto?: boolean }> = ({ nome, tS, tN, perto }) => {
  const NOW = useNow();
  const magro = 1 - 0.07 * outC(lin(NOW, tN, tN + 0.2)) - (perto ? 0.06 * outC(lin(NOW, T_ANTES + 0.1, T_ANTES + 0.35)) : 0);
  const bate = NOW >= tS && NOW < tS + 0.16 ? 1 - 0.07 * Math.sin(((NOW - tS) / 0.16) * Math.PI) : 1;
  const conta = perto ? lin(NOW, T_LEVA2, T_LEVA2 + 0.15) : 0;
  const grifo = perto ? outC(lin(NOW, T_VINTE, T_VINTE + 0.4)) : 0;
  const de13 = perto ? lin(NOW, T_13, T_13 + 0.12) : 0;
  const circ = perto ? lin(NOW, T_ISSO, T_ISSO + 0.45) : 0;
  const pulso = perto && NOW >= T_CENTO ? 1 + 0.16 * Math.exp(-(NOW - T_CENTO) / 0.3) * Math.abs(Math.cos((NOW - T_CENTO) * 9)) : 1;
  // a mão de F e a cédula que ela puxa: atrás da frente do envelope (só aparece o que sai pela boca ou passa da borda direita)
  const m = maoF(NOW), naMaoF = perto && NOW >= T_MAO && NOW < T_PUXA + 0.4;
  const atras = naMaoF ? (
    <>
      {NOW >= T_LEVA2 ? <div style={{ position: "absolute", left: m.x - 92, top: m.y - 36, width: 100, height: 200, transform: `rotate(${-7 + m.rot}deg)`, transformOrigin: "90% 18%" }}><Nota20 /></div> : null}
      <div style={{ position: "absolute", left: m.x, top: m.y, transform: `rotate(${m.rot}deg)` }}><MaoF /></div>
    </>
  ) : null;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO }}>
      {atras}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${bate}, ${magro * bate})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 16, border: "6px solid #3a2616", background: "linear-gradient(170deg, #dcae6c, #c99a5b 55%, #b7864a)", boxShadow: "0 14px 26px rgba(0,0,0,.45)" }} />
        <svg width={EW} height={EH} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={`6,6 ${EW / 2},170 ${EW - 6},6`} fill="#c08e50" stroke="#3a2616" strokeWidth={6} strokeLinejoin="round" />
        </svg>
        <div style={{ position: "absolute", left: 34, top: 28, width: 572, height: 104, background: "#fbf8ef", border: "5px solid #2a221a", borderRadius: 10, transform: "rotate(-2deg)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: nome.length > 9 ? 74 : 86, lineHeight: 1, color: "#1c1a17", paddingTop: 6 }}>{nome}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontSize: 44, lineHeight: 1, color: "#4a3018", opacity: 1 - conta }}>2ª PARCELA · 13º</div>
        <div style={{ position: "absolute", left: 412, top: 100, width: 220, height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Marca txt="INSS" t0={tS} fs={72} cor="#c81e1e" rot={-12} />
        </div>
        {conta > 0 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: EW, height: EH, opacity: conta, transform: `scale(${0.9 + 0.1 * outC(conta)})`, transformOrigin: "50% 60%" }}>
            <div style={{ position: "absolute", left: 50, top: 170, fontSize: 54, lineHeight: 1, color: "#1c1a17" }}>INSS:</div>
            <div style={{ position: "absolute", left: 48, top: 236, width: 544 * grifo, height: 88, background: "rgba(255,222,40,.9)", borderRadius: 8, transform: "skewX(-8deg)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 226, textAlign: "center", fontSize: 102, lineHeight: 1, color: "#b3121b", transform: `scale(${pulso})` }}>R$ 121,58</div>
            <div style={{ position: "absolute", left: 50, top: 352, fontSize: 50, lineHeight: 1, color: "#1c1a17", opacity: de13 }}>do 13º</div>
            <div style={{ position: "absolute", right: 46, top: 354, fontSize: 32, lineHeight: 1.2, padding: "2px 14px", borderRadius: 8, background: "#c0161b", color: "#fff", opacity: de13 }}>conta nossa</div>
            {circ > 0 ? (
              <svg width={EW} height={EH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                <ellipse cx={EW / 2} cy={278} rx={292} ry={74} fill="none" stroke="#d01616" strokeWidth={10} strokeLinecap="round" pathLength={1}
                  strokeDasharray={1} strokeDashoffset={1 - circ} transform={`rotate(-3 ${EW / 2} 278)`} />
              </svg>
            ) : null}
          </div>
        ) : null}
      </div>
      {perto ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: EW, height: 236, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Marca txt={<>IMPOSTO<br />É ROUBO</>} t0={T_ROUBO} fs={84} cor="#c81e1e" rot={-7} style={{ background: "rgba(255,250,240,.96)" }} />
          </div>
          <div style={{ position: "absolute", left: EW / 2, top: 196 }}><Carimbo bate={T_ROUBO} larg={330} desceEm={T_ROUBO - T_IMP} sobeEm={0.22} /></div>
        </>
      ) : null}
    </div>
  );
};

// =====================================================================================================================
// o guichê: placa, envelopes no balcão, cédulas, F
// =====================================================================================================================
// placa «INSS» pendurada em cima do vidro 3 (projeto 320 × 130, correntes para cima)
const PlacaINSS: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_PLACA);
  const desce = (1 - outC(lin(NOW, T_PLACA, T_PLACA + 0.28))) * -520, rot = 9 * Math.exp(-2.4 * a) * Math.sin(8 * a);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% -200px" }}>
      <svg width={320} height={130} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={70} y1={-520} x2={80} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
        <line x1={250} y1={-520} x2={240} y2={8} stroke="#59616b" strokeWidth={6} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 130, borderRadius: 14, background: "linear-gradient(#24497d, #173560)", border: "6px solid #e8edf3",
        boxShadow: "0 10px 20px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 96, lineHeight: 1, color: "#fff", letterSpacing: 6, paddingTop: 8 }}>INSS</div>
    </div>
  );
};
const D_PL = 19.05, PL_C = Wc(REP, 514, 486, D_PL), PL_W = pw(REP, 118, D_PL);
// 17/12 (crítico do v1): a placa some debaixo do cartão «IR: ACABOU» (que a cobre inteira) e não volta; antes ela reaparecia
// sob o «INSS: CONTINUA» quando ele saía, e as duas palavras «INSS» ficavam uma em cima da outra na passagem
const placa = (): Layer => Hw(<PlacaINSS />, PL_C, D_PL, PL_W, PL_W * (130 / 320), 320, 130, { from: T_PLACA - 0.02, to: T_ACABOU + 0.25 });

// os três envelopes no balcão (de pé, base no tampo, y 800 da pintura), diante do vidro 3
const D_EV = 18.9, EV_W = 92, EV_H = EV_W * (EH / EW), EV_Y = 800 - EV_H / 2;
const EVS: { k: "J" | "E" | "B"; nome: string; x: number; i: number }[] = [
  { k: "J", nome: "DOMÉSTICA", x: 418, i: 0 }, { k: "B", nome: "ENCARREGADO", x: 514, i: 1 }, { k: "E", nome: "MOTOBOY", x: 610, i: 2 },
];
const envelope = (k: "J" | "E" | "B"): Layer => {
  const e = EVS.find((v) => v.k === k)!, c = Wc(REP, e.x, EV_Y, D_EV), t0 = T_DESL + 0.12 * e.i, th = T_TRES + 0.1 * e.i;
  return Hw(<Envelope nome={e.nome} tS={CIC[k][1]} tN={CIC[k][2]} />, c, D_EV, pw(REP, EV_W, D_EV), pw(REP, EV_H, D_EV), EW, EH, {
    from: t0 - 0.01, to: k === "J" ? T_VOA : T_DV0, sharp: false,
    mv: mvW(D_EV, (tt) => ({
      o: 1 - lin(tt, T_DV0 - 0.22, T_DV0),                       // somem atrás do envelope da lente antes do mergulho
      dx: -pw(REP, 420, D_EV) * (1 - outC(lin(tt, t0, t0 + 0.4))),
      dy: -Math.sin(Math.PI * lin(tt, th, th + 0.22)) * pw(REP, 16, D_EV),
      rot: -6 * (1 - outC(lin(tt, t0, t0 + 0.4))),
    })),
  });
};
// as cédulas que saem de cada envelope e chegam à mão de F (a nota verde do recorte f-pega: centro 0,186 × 0,452)
const D_NM = D_F - 0.02;
const NOTA_C = naF("f-pega", D_NM, 0.186, 0.452), NOTA_H = pw(REP, F_P[2] * (190 / 1426), D_NM);
const D_VOO = 19.5;
const voo = (k: "J" | "E" | "B"): Layer => {
  const e = EVS.find((v) => v.k === k)!, de = Wc(REP, e.x, 800 - EV_H, D_VOO), ate: V2 = [(NOTA_C[0] * D_VOO) / D_NM, (NOTA_C[1] * D_VOO) / D_NM];
  const t0 = CIC[k][2], t1 = CIC[k][3], hh = pw(REP, 46, D_VOO);
  return Hw(<Nota20 />, de, D_VOO, hh / 2, hh, 100, 200, { from: t0, to: t1,
    mv: mvW(D_VOO, (tt) => { const u = outC(lin(tt, t0, t1)); return { dx: (ate[0] - de[0]) * u, dy: (ate[1] - de[1]) * u - Math.sin(Math.PI * u) * pw(REP, 70, D_VOO), rot: 34 * u - 20 * (1 - u), s: 0.8 + 0.2 * u }; }) });
};
// as cédulas na mão de F, por cima da nota verde: 1, 2, 3 em leque; só nas poses f-pega; vão embora com ele
const NaMao: React.FC = () => {
  const NOW = useNow(), n = NOW < CIC.E[3] ? 1 : NOW < CIC.B[3] ? 2 : 3;
  const leque = n === 3 ? 1 + 0.4 * outC(lin(NOW, T_INSS2, T_INSS2 + 0.25)) : 1;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 50, top: 40, width: 100, height: 200, transform: `rotate(${34 - (n - 1 - i) * 16 * leque}deg)`, transformOrigin: "55% 40%" }}><Nota20 /></div>
      ))}
    </div>
  );
};
const naMao = (de: number, ate?: number): Layer => Hw(<NaMao />, NOTA_C, D_NM, NOTA_H * 1.55 * (200 / 280), NOTA_H * 1.55, 200, 280,
  { from: de, to: ate, mv: mvW(D_NM, (tt) => ({ dx: fSai(tt), o: 1 - lin(tt, T_SAI + 0.5, T_SAI + 0.75) })) });

// a Janela da rua no vidro 3 (na frente da fatia do vidro, 19,14): aparece em «roubo», a câmera mergulha nela
const D_JAN = 19.1, JAN_HP = pw(REP, 240, 10), JAN_A = 0.8, JAN_C = Wc(REP, 514, 655, D_JAN);
const janela = (): Layer => janelaL(RUA, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN_A,
  { moldura: "nenhuma", from: T_JAN, mv: (tt) => ({ o: clamp((tt - T_JAN) / 0.28) }) });

// =====================================================================================================================
// câmera
// =====================================================================================================================
const D_BAL = D_EV;
// aberto: o tampo do balcão (y 800) a 64% da altura, vidro 3 no meio
// (z ≤ 9,5 e tampo a ≈ 65%: a placa «INSS» fica abaixo de 10% da altura e a cabeça de F abaixo dos cartões)
const ZW = 8.85, CW: V2 = mira(Wc(REP, 514, 800, D_BAL), D_BAL, ZW, 0.5, 0.655);
const ZW2 = 9.1, CW2: V2 = mira(Wc(REP, 500, 800, D_BAL), D_BAL, ZW2, 0.5, 0.66);
const ZW3 = 9.2, CW3: V2 = mira(Wc(REP, 530, 800, D_BAL), D_BAL, ZW3, 0.5, 0.66);
const ZW4 = 9.3, CW4: V2 = mira(Wc(REP, 510, 800, D_BAL), D_BAL, ZW4, 0.5, 0.665);
// perto: o vidro 3 por trás do envelope (o envelope é preso à tela)
const ZC = 11.0, CC: V2 = mira(Wc(REP, 514, 770, D_BAL), D_BAL, ZC, 0.5, 0.5);
const g = (tt: number, p: V2, z: number, e?: Key[5], dx = 0, dy = 0, dz = 0): Key => KG(tt, [p[0] + dx, p[1] + dy], z + dz, e);
const camG0: Key[] = [
  K(A5, [0, 0], 0, 0),
  K(A5 + 0.3, [0, 3], 0.06, 0, "l"),                               // pousa (ninguém nos primeiros 0,3 s)
  g(T_DESL + 0.75, CW, ZW, "io"), g(T_INSS - 0.05, CW, ZW, "l", 5, -3, 0.15),    // «leva dinheiro»: até o vidro 3
  g(CIC.J[3] + 0.45, CW2, ZW2, "io"), g(CIC.E[0], CW2, ZW2, "l", -4, 2, 0.1),    // a cédula da doméstica; «acabou»
  g(CIC.E[3] + 0.1, CW3, ZW3, "io"), g(CIC.B[0], CW3, ZW3, "l", 4, -2, 0.1),     // o do motoboy
  g(T_INSS2 + 0.2, CW4, ZW4, "io"), g(T_VOA, CW4, ZW4, "l", 0, -4, 0.15),        // o do encarregado; «INSS, não:»
  g(T_PERTO + 0.1, CC, ZC, "io"), g(F_DINH, CC, ZC, "l", 0, -6, 0.35),           // «doméstica»: o envelope vem
  g(T_PRA, CC, ZC, "l", 0, -6, 0.35),                                            // respiro: segura
  g(T_PRA + 0.6, CC, ZC, "io", 0, -14, 0.75), g(T_ROUBO, CC, ZC, "l", 0, -16, 0.85), g(T_DV0, CC, ZC, "l", 0, -18, 0.9),
];
const LAST = camG0[camG0.length - 1];
const DIVE = mergulhoJanela(T_DV0 + 0.005, T_FDV, [LAST[1], LAST[2]], LAST[3], JAN_C, D_JAN, JAN_HP).slice(1);
const camG: Key[] = [...camG0, ...DIVE, [FIM5, ...DIVE[DIVE.length - 1].slice(1)] as Key];

// =====================================================================================================================
// cartões e o envelope na lente (presos à tela)
// =====================================================================================================================
const D_HUD = 16.5;
const fixo = (sx: number, sy: number) => () => ({ sx, sy });
const cartaoIR = hud(camG, (
  <Cartao t0={T_ACABOU} t1={T_INSS2 - 0.16} w={720} h={236}>
    <div style={{ fontSize: 56, lineHeight: 1.1 }}>IR: <span style={{ color: "#127a3a" }}>ACABOU</span> ATÉ</div>
    <div style={{ fontSize: 124, lineHeight: 1.0, color: "#127a3a" }}>R$ 5 MIL</div>
  </Cartao>), 720, 236, D_HUD, T_ACABOU - 0.01, T_INSS2 + 0.05, fixo(540, 0.165 * 1920));
const cartaoINSS = hud(camG, (
  <Cartao t0={T_INSS2} t1={T_VOA - 0.15} w={640} h={236} rot={2} opaco>
    <div style={{ fontSize: 60, lineHeight: 1.1 }}>INSS:</div>
    <div style={{ fontSize: 124, lineHeight: 1.0, color: "#b3121b" }}>CONTINUA</div>
  </Cartao>), 640, 236, D_HUD, T_INSS2 - 0.01, T_VOA + 0.1, fixo(540, 0.165 * 1920));

// o envelope da doméstica: no T_VOA sai do lugar do balcão (mesmo tamanho e ponto na tela) e vem para a lente; pousa um
// pouco menor e à direita (x 287–933, y 37–60%) para J caber à esquerda dele
const EP_W = 750, EP_H = EP_W * (EH / EW), EP_Y = 0.485 * 1920, EP_X = 610, EP_K = 0.86;
const evJ = envelope("J");
const r0 = naTela(evJ, T_VOA, camAt(camG, T_VOA))!;
const R0 = { sx: r0.sx, sy: r0.sy, k: r0.h / EP_H };
const envPerto = hud(camG, <Doc w={EP_W} h={EP_H} dw={EW} dh={EH}><Envelope nome="DOMÉSTICA" tS={CIC.J[1]} tN={CIC.J[2]} perto /></Doc>, EP_W, EP_H, 18.0, T_VOA, FIM5 + 0.1,
  (tt) => {
    const u = outC(lin(tt, T_VOA, T_PERTO)), arco = Math.sin(Math.PI * lin(tt, T_VOA, T_PERTO)) * 90;
    const p = lin(tt, T_PASSA, T_FDV - 0.01);                   // o carimbo fica legível até quase o fim e o envelope cai pela lente
    return { sx: R0.sx + (EP_X - R0.sx) * u, sy: R0.sy + (EP_Y - R0.sy) * u - arco + 950 * p * p, k: (R0.k + (EP_K - R0.k) * u) * (1 + 0.6 * p), o: 1 - p, rot: -4 * (1 - u) + 2 * Math.sin(Math.PI * u) + 6 * p };
  });
// J pequena à esquerda do envelope, o pé na linha de baixo dele (60%), a cabeça abaixo da faixa da curtida (≥ 31%): entra
// pela esquerda com um pulinho em «doméstica,»; troca de pose na palavra (o motor dá o pulo da troca); cai com o envelope
const J_H = 560, J_X = 168, J_Y = EP_Y + (EP_H * EP_K) / 2 - J_H / 2;
const jPerto: Layer = {
  ...hud(camG, null, J_H * 0.37, J_H, 18.2, T_J, FIM5 + 0.1, (tt) => {
    const u = outC(lin(tt, T_J, T_J + 0.28)), p = lin(tt, T_PASSA, T_FDV - 0.01);
    return { sx: J_X - 330 * (1 - u), sy: J_Y - 46 * Math.sin(Math.PI * u) + 950 * p * p, k: 1 + 0.6 * p, o: 1 - p };
  }),
  html: undefined, src: "j-desconfia.png", life: 0.8, swap: [[T_MIN, "j-conta.png"], [T_DIN2, "j-desconfia.png"]],
};

// =====================================================================================================================
// o plano
// =====================================================================================================================
const sG: Shot = {
  a: A5, b: FIM5, fade: 0, cam: camG, hits: [T_INSS, T_ROUBO],
  // foco: o fundo (z = 0) → F; perto, o fundo amolece um pouco (o envelope é nítido); no mergulho, a rua
  focus: (tt) => tt < T_VOA ? 40 - (40 - D_F) * lin(tt, A5 + 0.3, A5 + 0.9)
    : D_F - 4.5 * lin(tt, T_VOA, T_PERTO) + (D_JAN - D_F + 4.5) * lin(tt, T_JAN, T_DV0 + 0.15),
  atmos: { poeira: 12, seed: 553, de: A5, raios: { x: 0.5, ang: 0, cor: "rgba(170,205,255,.4)", forca: 0.3 } },
  layers: [FONT, ...fundo(REP, A5 + 0.3), fG, janela(), placa(), evJ, envelope("B"), envelope("E"),
    voo("J"), voo("E"), voo("B"), naMao(CIC.J[3], CIC.E[0]), naMao(CIC.E[3], CIC.B[0]), naMao(CIC.B[3]),
    cartaoIR, cartaoINSS, jPerto, envPerto],
};

export const SHOTS: Shot[] = [sG];
export const SONDA = { CW, ZW, CC, ZC, JAN_C, JAN_HP, NOTA_C, PL_C, R0, F_P, D_F, T_VOA, T_DV0, fG, camG };
