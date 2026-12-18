// Capítulo 5 de «O 13º e o governo» (QP1812 v4, 18/12): 50,569 → 64,2526 s (p6 até «frente.»). Um plano só, no escritório
// do patrão (cen-mesa-negociacao, neutro):
//   50,57  o escritório em z = 0, sem ninguém (o cap. 4 mergulha nele); a câmera anda até a ponta da mesa.
//   51,20  a caixa de presente cai no tampo (lacinho; medalhão «13º» na frente) e assenta no fim de «13º» (baque).
//   51,81  «presente.» (impacto): a tampa voa para a direita, a caixa está vazia e de dentro pula a etiqueta «É SEU SALÁRIO».
//          Curtida 50,5–53,0: caixa e etiqueta ficam abaixo de 33% (y 11–29% livre).
//   52,83  «RH:» a câmera recua e vai para a esquerda; 53,42 «patrão»: B (b-conta, calculadora) entra pela esquerda.
//   54,15  «conta»: a fita sai do alto da calculadora, faz a volta e cai na frente da caixa como uma tira larga; uma linha por
//          palavra: «doze» 12 SALÁRIOS, «inteiro,» a tira desenrola até o fim (som de impressora na pausa), «13º,» + 13º,
//          «férias» + FÉRIAS, «imposto» + IMPOSTO, «dentro.» = CUSTO DO ANO (ding na pausa).
//   59,70  «seu salário»: a etiqueta «É SEU SALÁRIO» pula para a frente de B, presa com um clipe na fita.
//   60,69  «lei»: o projetor liga o calendário no telão (NOV); 61,62 «dezembro»: a folha vira para DEZ e um círculo marca.
//   62,51  «governo»: a mão de F (manga cinza, por código) entra pela direita; 62,88 «cobrando» pega a ponta da fita;
//   63,25  «parte»: arranca a fita (rasgo no fim de «a») e sai pela direita levando a etiqueta; 63,54 «dele»: B grita;
//          o telão já mostra o cofre (63,05) e a câmera mergulha nele em «na frente» (63,80 → 64,22): no instante 64,2526
//          a Janela enche o quadro = cen-cofre em z = 0, sem gente (abertura do cap. 6).
import React from "react";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";
import { t, fim, SEC } from "./trz-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, janelaL, FONT, figP, pt, Pg } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hw, Hz, ponto } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
export const A5 = SEC.p6.start, FIM5 = 64.2526;
const F_13 = fim("p6", "13º"), T_PRES = t("p6", "presente."), T_RH = t("p6", "RH:"), T_PAT = t("p6", "patrão");
const T_CONTA = t("p6", "conta"), T_DOZE = t("p6", "doze"), T_FAZ2 = t("p6", "faz", 2), T_INT = t("p6", "inteiro,"), F_INT = fim("p6", "inteiro,");
const T_13B = t("p6", "13º", 2), T_FER = t("p6", "férias"), T_IMP = t("p6", "imposto"), T_DENT = t("p6", "dentro.");
const T_SEU = t("p6", "seu"), T_LEI = t("p6", "lei"), T_DEZ = t("p6", "dezembro,");
const T_GOV = t("p6", "governo"), T_PARTE = t("p6", "parte"), T_DELE = t("p6", "dele"), F_NA = fim("p6", "na"), T_FRENTE = t("p6", "frente.");
const T_NIT = A5 + 0.3;                         // até aqui as fatias são as da foto do portal (nítidas)
const T_CAI = F_13 - 0.25;                      // a caixa cai e assenta no fim de «13º»
const T_COF = T_GOV + 0.62;                     // o telão troca o calendário pelo cofre (DEZ legível 1,5 s)
// a mão pega a ponta em «cobrando» e arranca em «parte» (som de rasgo no fim de «a», 63,21): o arranco precisa acabar antes
// do mergulho (63,80), que leva tudo o que está perto em 0,1 s; «na frente» é o próprio mergulho
const T_COBR = t("p6", "cobrando"), T_ARR = T_PARTE;
void F_NA;
const T_DV0 = FIM5 - 0.45;                      // mergulho ancorado no fim do capítulo
const T_FDV = FIM5 - 1 / 30;

// =====================================================================================================================
// cenas e limites da câmera
// =====================================================================================================================
const MESA = cena("cen-mesa-negociacao", [40, 28.37, 13.27, 9.26, 6.0], 1024, 1536);
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
// as fatias com desfoque por baixo; as nítidas (iguais à foto do portal do cap. 4) por cima, somem em 0,5 s
const fundo = (c: Cena): Layer[] => [
  ...fatias(c).map((l) => ({ ...l, from: T_NIT })),
  ...nitido(fatias(c)).map((l) => ({ ...l, to: T_NIT + 0.5, mv: (tt: number) => ({ o: 1 - lin(tt, T_NIT, T_NIT + 0.5) }) })),
];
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

// =====================================================================================================================
// quem e onde
// =====================================================================================================================
// B no chão, na frente da ponta da mesa, à esquerda (fatia p3, d = 9,26); a caixa no tampo, no meio
const D_B = 9.22, BF = figP(MESA, "b-conta", 330, 1130, D_B, 690);
const CALC = pt("b-conta", BF.x, 0.83, 0.2, BF.hw, BF.yF);        // a boca da calculadora (alto do aparelho)
const TOPO_B = pt("b-conta", BF.x, 0.485, 0, BF.hw, BF.yF);
const D_BOX = 9.245, Z_BOX = 3.3, BOX_P = Wc(MESA, 540, 706, D_BOX);

// câmeras: a da caixa (fundo do corpo a 63% da altura) e a de B (cabeça de B a 30%, no quinto esquerdo; a fita à direita)
const CBOX = mira(BOX_P, D_BOX, Z_BOX, 0.5, 0.63);
const ZB = 1.0, CB = mira(TOPO_B, D_B, ZB, 0.2, 0.3);
const tela = (p: V2, d: number, c: V2, z: number): V2 => [FRAME.W2 + ((p[0] - c[0]) * F) / (d - z), FRAME.H2 + ((p[1] - c[1]) * F) / (d - z)];
const CALC_T = tela(CALC, D_B, CB, ZB);         // a calculadora na tela, câmera de B

// =====================================================================================================================
// peças
// =====================================================================================================================
const INK = "#1f1b17", PAPEL = "#fbf8ef";
// a caixa de presente (projeto 560 × 760 = px de tela na câmera da caixa): corpo x 100–460, y 520–740; tampa com laço;
// medalhão «13º» no corpo; em «presente.» a tampa voa, a boca da caixa mostra o fundo vazio e a etiqueta pula de dentro
const BXW = 560, BXH = 760;
const Caixa: React.FC = () => {
  const NOW = useNow();
  const q = lin(NOW, T_CAI, F_13), cai = -340 * (1 - q * q);
  const amassa = NOW > F_13 && NOW < F_13 + 0.12 ? 1 - 0.08 * Math.sin(((NOW - F_13) / 0.12) * Math.PI) : 1;
  const u = lin(NOW, T_PRES, T_PRES + 0.5), aberta = NOW >= T_PRES;
  const tampa = { x: 760 * u * u + 120 * u, y: -230 * Math.sin(Math.PI * Math.min(1, u * 1.4)) + 120 * u * u, r: 55 * u };
  const e = NOW - T_PRES - 0.04, sobe = e <= 0 ? 0 : Math.min(1.12, outC(e / 0.22) * 1.12) - 0.12 * clamp((e - 0.22) / 0.15);
  const balanco = e > 0 ? 5 * Math.exp(-2.2 * e) * Math.sin(9 * e) : 0;
  const etq = aberta && NOW < T_SEU;
  return (
    <div style={{ width: BXW, height: BXH, position: "relative", ...BALOO, transform: `translateY(${cai}px) scaleY(${amassa})`, transformOrigin: "50% 100%" }}>
      {/* sombra no tampo */}
      <div style={{ position: "absolute", left: 80, top: 722, width: 400, height: 40, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,0,0,.55), rgba(0,0,0,0) 70%)" }} />
      {/* boca da caixa aberta: o fundo vazio */}
      {aberta ? (
        <svg width={BXW} height={BXH} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="100,522 460,522 432,486 128,486" fill="#3d0d12" stroke={INK} strokeWidth={6} />
          <polygon points="128,486 432,486 432,500 128,500" fill="#1d0608" />
        </svg>
      ) : null}
      {/* corpo */}
      <div style={{ position: "absolute", left: 100, top: 520, width: 360, height: 220, background: "linear-gradient(180deg, #e2414b, #b8222e)", border: `6px solid ${INK}`, borderRadius: 6, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 253, top: 520, width: 54, height: 220, background: "linear-gradient(90deg, #c99a2e, #f6d77c, #c99a2e)", borderLeft: `5px solid ${INK}`, borderRight: `5px solid ${INK}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 280 - 66, top: 630 - 66, width: 132, height: 132, borderRadius: "50%", background: "#fffaf0", border: `7px solid ${INK}`, boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, lineHeight: 1, color: "#b3121b", paddingTop: 8 }}>13º</div>
      {/* tampa com laço */}
      <div style={{ position: "absolute", left: 85, top: 452, width: 390, height: 76, transform: `translate(${tampa.x}px, ${tampa.y}px) rotate(${tampa.r}deg)`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #d0313c, #a51d28)", border: `6px solid ${INK}`, borderRadius: 8, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 168, top: 0, width: 54, height: 76, background: "linear-gradient(90deg, #c99a2e, #f6d77c, #c99a2e)", borderLeft: `5px solid ${INK}`, borderRight: `5px solid ${INK}`, boxSizing: "border-box" }} />
        <svg width={390} height={200} style={{ position: "absolute", left: 0, top: -112, overflow: "visible" }}>
          <ellipse cx={150} cy={80} rx={62} ry={38} transform="rotate(-24 150 80)" fill="#f2c64e" stroke={INK} strokeWidth={6} />
          <ellipse cx={240} cy={80} rx={62} ry={38} transform="rotate(24 240 80)" fill="#f2c64e" stroke={INK} strokeWidth={6} />
          <ellipse cx={150} cy={80} rx={26} ry={13} transform="rotate(-24 150 80)" fill="#c99a2e" />
          <ellipse cx={240} cy={80} rx={26} ry={13} transform="rotate(24 240 80)" fill="#c99a2e" />
          <circle cx={195} cy={100} r={22} fill="#e0b23e" stroke={INK} strokeWidth={6} />
        </svg>
      </div>
      {/* etiqueta: sai de dentro da caixa, presa por um barbante; desenhada por cima da tampa que voa */}
      {etq ? (
        <div style={{ position: "absolute", left: 280 - 200, top: 560 - 250 * sobe - 170, width: 400, height: 170, transform: `rotate(${-3 + balanco}deg)`, transformOrigin: "50% 100%" }}>
          <svg width={400} height={600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={`M 200 160 C 210 220, 190 250, 200 ${110 + 250 * sobe}`} stroke="#8a5a14" strokeWidth={6} fill="none" />
          </svg>
          <Etiqueta />
        </div>
      ) : null}
    </div>
  );
};
// a etiqueta de presente (400 × 170): «É SEU / SALÁRIO»
const Etiqueta: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 400, height: 170, ...BALOO }}>
    <div style={{ position: "absolute", inset: 0, background: "#fff8e6", border: `6px solid ${INK}`, borderRadius: 22, boxShadow: "0 12px 22px rgba(0,0,0,.45)",
      clipPath: "polygon(0 18%, 9% 0, 100% 0, 100% 100%, 9% 100%, 0 82%)" }} />
    <div style={{ position: "absolute", left: 22, top: 72, width: 22, height: 22, borderRadius: "50%", background: "#8a5a14", border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 58, right: 10, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#b3121b", textAlign: "center" }}>
      <div style={{ fontSize: 58, lineHeight: 1.0, color: INK }}>É SEU</div>
      <div style={{ fontSize: 66, lineHeight: 1.0 }}>SALÁRIO</div>
    </div>
  </div>
);
const D_CX = D_BOX;
const caixa: Layer = Hz(<Caixa />, [BOX_P[0], BOX_P[1] - ((740 - BXH / 2) * (D_CX - Z_BOX)) / F], D_CX, BXW, BXH, Z_BOX, { from: T_CAI - 0.02 });

// B, o patrão: entra pela esquerda com um pulinho em «patrão»; grita em «frente.» (já no mergulho)
const bG: Layer = Pg(BF.src, BF.x, BF.yF, BF.d, BF.hw, {
  life: 0.25, from: T_PAT - 0.02, swap: [[T_DELE, "b-grita.png"]],      // grita quando a fita some
  mv: mvW(D_B, (tt) => { const u = lin(tt, T_PAT, T_PAT + 0.3); return { dx: -560 * (1 - outC(u)), dy: -46 * Math.sin(Math.PI * u) }; }),
});

// ---------------------------------------------------------------------------------------------------------------------
// a fita da calculadora (projeto 700 × 760 = px de tela na câmera de B; origem no ponto (300, 540) da tela). Sai da boca da
// calculadora, faz a volta no rolinho do alto e cai como uma tira larga (x 100–600 do projeto = 400–900 da tela).
// ---------------------------------------------------------------------------------------------------------------------
const FW = 700, FH = 760, FX0 = 300, FY0 = 540, D_F = 9.2;
const BOCA: V2 = [CALC_T[0] - FX0, CALC_T[1] - FY0];
const SX0 = 100, SX1 = 600, SY0 = 62;           // a tira
// linhas: [tempo, topo, altura, conteúdo]
const L1 = 84, L2 = L1 + 118, L3 = L2 + 118, L4 = L3 + 96, REGUA = L4 + 92 + 4, L5 = REGUA + 16, FUNDO = L5 + 176 + 18;
const LINHAS: [number, number, number, React.ReactNode][] = [
  [T_DOZE, L1, 118, <><span style={{ fontSize: 112 }}>12</span><span style={{ fontSize: 56, marginLeft: 14 }}>SALÁRIOS</span></>],
  [T_13B, L2, 118, <span style={{ fontSize: 112 }}>+ 13º</span>],
  [T_FER, L3, 96, <span style={{ fontSize: 86 }}>+ FÉRIAS</span>],
  [T_IMP, L4, 92, <span style={{ fontSize: 76 }}>+ IMPOSTO</span>],
  [T_DENT, L5, 176, <span style={{ fontSize: 84, color: "#b3121b", lineHeight: "88px", display: "inline-block" }}>= CUSTO<br />DO ANO</span>],
];
// quanto de papel já saiu (abaixo do rolinho): o começo em «conta», tudo em «inteiro,»
const papel = (NOW: number) =>
  (L2 - SY0) * outC(lin(NOW, T_CONTA + 0.05, T_DOZE - 0.05)) + (FUNDO - L2) * outC(lin(NOW, T_INT, T_INT + 0.45));
// a mão de F por código (cópia do dec5): manga do terno cinza, punho branco; (0, 0) = a pinça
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
// a pinça: entra pela direita em «governo», chega perto da ponta, pega em «parte», dá um puxãozinho em «dele» e arranca no fim de «na»
const PONTA: V2 = [SX1 - 46, FUNDO - 10];
const mao = (NOW: number) => {
  const entra = outC(lin(NOW, T_GOV, T_GOV + 0.34)), pega = outC(lin(NOW, T_COBR - 0.05, T_COBR + 0.12));
  const tranco = NOW > T_COBR + 0.14 && NOW < T_COBR + 0.34 ? Math.sin(((NOW - T_COBR - 0.14) / 0.2) * Math.PI) : 0;
  const arr = Math.pow(lin(NOW, T_ARR, T_ARR + 0.36), 1.6);
  const x = PONTA[0] + 520 * (1 - entra) + 70 * (1 - pega) + 22 * tranco + 1150 * arr;
  const y = PONTA[1] + 40 * (1 - entra) - 30 * (1 - pega) - 6 * tranco - 420 * arr;
  return { x, y, r: -8 * (1 - pega) - 14 * arr, arr };
};
const Fita: React.FC = () => {
  const NOW = useNow();
  if (NOW < T_CONTA) return null;
  const sai = outC(lin(NOW, T_CONTA, T_CONTA + 0.25)), h = papel(NOW), m = mao(NOW), arr = m.arr;
  const [bx, by] = BOCA;
  // a tira acompanha a mão depois do arranco (gira em volta da ponta)
  const tira = arr > 0 ? `translate(${m.x - PONTA[0]}px, ${m.y - PONTA[1]}px) rotate(${m.r}deg)` : undefined;
  const sobe = by - 60 - (by - 60 - SY0) * sai;
  return (
    <div style={{ width: FW, height: FH, position: "relative", ...BALOO }}>
      {/* o pescoço da fita: da boca da calculadora ao rolinho (depois do arranco, só um toco rasgado) */}
      <svg width={FW} height={FH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {arr <= 0 ? (
          <path d={`M ${bx - 18} ${by} C ${bx - 24} ${by - 110}, ${SX0 - 20} ${sobe + 70}, ${SX0} ${sobe} L ${SX0 + 46} ${sobe} C ${SX0 + 30} ${sobe + 80}, ${bx + 14} ${by - 100}, ${bx + 18} ${by} Z`}
            fill="#f1ece0" stroke={INK} strokeWidth={4} />
        ) : NOW >= T_DELE ? null : (
          <path d={`M ${bx - 18} ${by} L ${bx - 20} ${by - 52} L ${bx - 8} ${by - 40} L ${bx + 2} ${by - 58} L ${bx + 10} ${by - 42} L ${bx + 20} ${by - 50} L ${bx + 18} ${by} Z`}
            fill="#f1ece0" stroke={INK} strokeWidth={4} />
        )}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: FW, height: FH, transform: tira, transformOrigin: `${PONTA[0]}px ${PONTA[1]}px`,
        opacity: sai, filter: arr > 0.05 ? `blur(${Math.min(10, arr * 14)}px)` : undefined }}>
        {/* a tira (papel) */}
        <div style={{ position: "absolute", left: SX0, top: SY0, width: SX1 - SX0, height: h, background: PAPEL, borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}`,
          boxShadow: "0 16px 26px rgba(0,0,0,.45)", boxSizing: "border-box", backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,0) 0 38px, rgba(120,110,90,.08) 38px 40px)" }}>
          <div style={{ position: "absolute", left: -4, right: -4, bottom: -10, height: 14, background: `linear-gradient(135deg, ${PAPEL} 25%, transparent 25%) -7px 0 / 14px 14px, linear-gradient(225deg, ${PAPEL} 25%, transparent 25%) -7px 0 / 14px 14px` }} />
        </div>
        {/* as linhas: cada uma «imprime» da esquerda para a direita e dá um pulinho */}
        {LINHAS.map(([t0, top, hh, el], i) => {
          if (NOW < t0) return null;
          const p = clamp((NOW - t0) / 0.16), pop = 1 + 0.12 * Math.sin(Math.PI * clamp((NOW - t0) / 0.22));
          return (
            <div key={i} style={{ position: "absolute", left: SX0 + 40, top, width: SX1 - SX0 - 50, height: hh, display: "flex", alignItems: "baseline", color: INK,
              lineHeight: `${hh}px`, whiteSpace: "nowrap", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `scale(${pop})`, transformOrigin: "0% 50%" }}>{el}</div>
          );
        })}
        {NOW >= T_DENT ? <div style={{ position: "absolute", left: SX0 + 18, top: REGUA, width: (SX1 - SX0 - 36) * clamp((NOW - T_DENT) / 0.12), height: 12, borderTop: `4px solid ${INK}`, borderBottom: `4px solid ${INK}` }} /> : null}
        {/* o rolinho do alto */}
        <div style={{ position: "absolute", left: SX0 - 10, top: SY0 - 22, width: SX1 - SX0 + 20, height: 34, borderRadius: 17, background: "linear-gradient(180deg, #fffdf6, #d9d2c2)", border: `4px solid ${INK}`, boxSizing: "border-box" }} />
      </div>
      {NOW >= T_GOV - 0.02 ? (
        <div style={{ position: "absolute", left: m.x, top: m.y, transform: `rotate(${m.r}deg) scale(1.35)`, transformOrigin: "0 0", filter: arr > 0.05 ? `blur(${Math.min(10, arr * 14)}px)` : undefined }}><MaoF /></div>
      ) : null}
    </div>
  );
};
const fitaP = ponto([CB[0], CB[1], ZB], D_F, (FX0 + FW / 2) / (2 * FRAME.W2), (FY0 + FH / 2) / (2 * FRAME.H2));
const fita: Layer = Hz(<Fita />, fitaP, D_F, FW, FH, ZB, { from: T_CONTA - 0.02 });

// a etiqueta pula para a frente de B em «seu salário», presa com um clipe na margem esquerda da fita (projeto = px de tela na
// câmera de B; origem na tela em (170, 860); a etiqueta 250 × 124 em (16, 20) = tela x 186–436, dentro dos 2/3 do meio)
const D_ET = 9.18, ETW = 300, ETH = 180, EX0 = 170, EY0 = 860;
const Etq2: React.FC = () => {
  const NOW = useNow(), e = NOW - T_SEU;
  if (e < 0) return null;
  const k = 0.4 + 0.6 * outC(e / 0.18) + 0.1 * Math.sin(Math.PI * clamp(e / 0.3));
  const r = -5 + 8 * Math.exp(-2.5 * e) * Math.sin(8 * e);
  // presa na fita: sai junto no arranco (um pouco atrasada)
  const m = mao(NOW - 0.05), vai = m.arr > 0 ? `translate(${m.x - PONTA[0]}px, ${m.y - PONTA[1]}px) rotate(${m.r * 1.5}deg)` : undefined;
  return (
    <div style={{ width: ETW, height: ETH, position: "relative", ...BALOO, transform: vai, filter: m.arr > 0.05 ? `blur(${Math.min(10, m.arr * 14)}px)` : undefined }}>
      <div style={{ position: "absolute", left: 16, top: 20, width: 250, height: 124, transform: `rotate(${r}deg) scale(${k})`, transformOrigin: "100% 50%" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff8e6", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: "0 10px 18px rgba(0,0,0,.45)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingTop: 6 }}>
          <div style={{ fontSize: 46, lineHeight: 1.0, color: INK }}>É SEU</div>
          <div style={{ fontSize: 52, lineHeight: 1.0, color: "#b3121b" }}>SALÁRIO</div>
        </div>
        {/* o clipe que prende a etiqueta na fita */}
        <div style={{ position: "absolute", right: -26, top: 34, width: 52, height: 22, borderRadius: 11, border: "6px solid #8d939b", background: "rgba(255,255,255,.2)" }} />
      </div>
    </div>
  );
};
const etqP = ponto([CB[0], CB[1], ZB], D_ET, (EX0 + ETW / 2) / (2 * FRAME.W2), (EY0 + ETH / 2) / (2 * FRAME.H2));
const etq2: Layer = Hz(<Etq2 />, etqP, D_ET, ETW, ETH, ZB, { from: T_SEU - 0.02 });

// ---------------------------------------------------------------------------------------------------------------------
// o telão (x 333–667, y 266–476 da pintura, parede do fundo d = 40): o projetor liga o calendário em «lei» (NOV) e vira para
// DEZ em «dezembro»; em T_COF o calendário apaga e aparece o cofre (a Janela do cap. 6), onde a câmera mergulha
// ---------------------------------------------------------------------------------------------------------------------
const TEL: V2 = [500, 371];
const SLW = 668, SLH = 420;                     // projeto do slide = 2 × px da pintura
const Calendario: React.FC = () => {
  const NOW = useNow();
  const liga = clamp((NOW - T_LEI) / 0.12) * (NOW - T_LEI < 0.2 ? 0.75 + 0.25 * Math.abs(Math.sin((NOW - T_LEI) * 60)) : 1) * (1 - clamp((NOW - T_COF) / 0.2));
  const vira = lin(NOW, T_DEZ, T_DEZ + 0.16), mes = vira < 0.5 ? "NOV" : "DEZ", sy = Math.abs(Math.cos(Math.PI * vira));
  const anel = lin(NOW, T_DEZ + 0.14, T_DEZ + 0.5);
  return (
    <div style={{ width: SLW, height: SLH, position: "relative", opacity: liga, ...BALOO, background: "#f6f2e8", boxShadow: "0 0 40px rgba(255,250,235,.5)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: SLW, height: 168, background: "#1f5f5b", borderBottom: `6px solid ${INK}` }} />
      <div style={{ position: "absolute", left: 0, top: 6, width: SLW, height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 150, lineHeight: 1,
        color: "#fffaf0", transform: `scaleY(${sy})`, paddingTop: 16 }}>{mes}</div>
      <svg width={SLW} height={SLH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <ellipse cx={SLW / 2} cy={90} rx={210} ry={86} fill="none" stroke="#ffd84a" strokeWidth={16} strokeLinecap="round"
          strokeDasharray={1000} strokeDashoffset={1000 * (1 - anel)} transform={`rotate(-6 ${SLW / 2} 90)`} />
        {Array.from({ length: 21 }, (_, i) => {
          const c = i % 7, r = Math.floor(i / 7);
          return <g key={i}><rect x={14 + c * 91.4} y={186 + r * 76} width={88} height={72} fill="none" stroke="#9a9184" strokeWidth={3} />
            <text x={22 + c * 91.4} y={220 + r * 76} fontSize={30} fill="#6b6357" fontFamily="Baloo">{i + 1}</text></g>;
        })}
      </svg>
    </div>
  );
};
const D_SL = 39.93, D_FD = 39.97;
const slide: Layer = Hw(<Calendario />, Wc(MESA, TEL[0], TEL[1], D_SL), D_SL, pw(MESA, 334, D_SL), pw(MESA, 210, D_SL), SLW, SLH, { from: T_LEI - 0.02, to: T_COF + 0.25 });
// o telão escuro do projetor ligado (atrás do slide e da Janela)
const breu: Layer = Hw(<div style={{ width: 340, height: 216, background: "radial-gradient(ellipse, #141a26, #05070c 75%)" }} />, Wc(MESA, TEL[0], TEL[1], D_FD), D_FD,
  pw(MESA, 340, D_FD), pw(MESA, 216, D_FD), 340, 216, { from: T_LEI - 0.02, mv: (tt) => ({ o: clamp((tt - T_LEI) / 0.12) }) });
// a Janela do cofre: em pé (proporção da pintura em 1920 de altura: 1600/1920), 200 px de pintura de altura, no meio do telão
const D_JAN = 39.9, JAN_HP = 200 * (MESA.h / MESA.H), JAN_A = (COF.W * (COF.h / COF.H)) / (2 * FRAME.H2), JAN_C = Wc(MESA, TEL[0], TEL[1], D_JAN);
const janela: Layer = janelaL(COF, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN_A, { moldura: "nenhuma", from: T_COF, mv: (tt) => ({ o: clamp((tt - T_COF) / 0.25) }) });

// =====================================================================================================================
// câmera
// =====================================================================================================================
const g = (tt: number, p: V2, z: number, e?: Key[5], dx = 0, dy = 0, dz = 0): Key => K(tt, cabe(MESA, [p[0] + dx, p[1] + dy], z + dz), z + dz, 0, e);
const camG0: Key[] = [
  K(A5, [0, 0], 0, 0),
  K(A5 + 0.3, [0, 3], 0.05, 0, "l"),                                    // pousa (ninguém nos primeiros 0,3 s)
  g(F_13 - 0.05, CBOX, Z_BOX, "io"),                                    // «E o 13º»: até a ponta da mesa
  g(T_PRES, CBOX, Z_BOX, "l", 3, -2, 0.06),
  g(T_RH, CBOX, Z_BOX, "l", 6, -5, 0.14),                               // segura na etiqueta
  g(T_PAT + 0.32, CB, ZB, "io"),                                        // «RH: o patrão»: recua até B
  g(T_FAZ2, CB, ZB, "l", 4, 2, 0.03),
  g(T_INT + 0.5, CB, ZB, "io", 2, 30, 0.3),                             // «faz a do ano inteiro»: chega na fita
  g(T_DENT, CB, ZB, "l", 4, 32, 0.36),
  g(T_SEU + 0.35, CB, ZB, "io", -10, 6, 0.08),                          // «seu salário»: abre para a etiqueta
  g(T_LEI + 0.55, CB, ZB, "io", -4, 16, 0.16),                          // «lei manda»: anda para o telão
  g(T_GOV, CB, ZB, "l", -2, 18, 0.2),
  g(T_GOV + 0.45, CB, ZB, "io", 10, 24, 0.28),                          // «governo»: a mão entra pela direita
  g(T_DV0, CB, ZB, "l", 14, 24, 0.32),
];
const LAST = camG0[camG0.length - 1];
const DIVE = mergulhoJanela(T_DV0 + 0.005, T_FDV, [LAST[1], LAST[2]], LAST[3], JAN_C, D_JAN, JAN_HP).slice(1);
const camG: Key[] = [...camG0, ...DIVE, [FIM5, ...DIVE[DIVE.length - 1].slice(1)] as Key];

// =====================================================================================================================
// o plano
// =====================================================================================================================
const sG: Shot = {
  a: A5, b: FIM5, fade: 0, cam: camG, hits: [T_PRES],
  // foco: B e a fita; no mergulho, o telão
  focus: (tt) => D_B + (D_JAN - D_B) * lin(tt, T_DV0, T_DV0 + 0.2),
  atmos: { poeira: 14, seed: 555, de: A5 },
  layers: [FONT, ...fundo(MESA), breu, slide, janela, caixa, bG, fita, etq2],
};

export const SHOTS: Shot[] = [sG];
export const SONDA = { CBOX, Z_BOX, CB, ZB, CALC_T, BOX_P, D_BOX, BF, TOPO_B, JAN_C, JAN_HP, JAN_A, camG, fita, caixa, etq2, slide, bG, janela, D_JAN };
// para o conferidor de tempo da câmera (posição na tela de um ponto do mundo)
export const naTelaP = (p: V2, d: number, tt: number) => { const c = camAt(camG, tt); return tela(p, d, [c[1], c[2]], c[3]); };
