import { t, fim, SEC } from "./mega-base";
// Capítulo 3 de «A Mega e as bets» (Quem Paga?, em pé, filme em camadas): SEC.p7.start → SEC.p10.start (p7–p9). Tudo na
// repartição fria (cen-reparticao-guiche, fatiada), câmera única que pousa e segura; planos colados só pelo limite de camadas.
// A · p7 (a Virada): o 1º quadro é a pintura em z = 0 (o portal do capítulo 2), sem ninguém; F sobe de trás do balcão do
//     guichê 3 em «Virada?». O calendário desce numa corda na frente do guichê: «3 NOV · apostas abertas»; vira a folha na
//     pausa antes de «A regra nova»: «10 DEZ · regra nova», com o art. 2º da MP 1.407 («entra em vigor na data de sua
//     publicação», circulado em «saiu»). A entra pela esquerda com o volante da Virada (dourado, por código) e o põe no balcão
//     em «venda»; o calendário sobe. Em «governo», F ergue o carimbo (c3-f-ergue) sobre o volante e PARA NO AR; em «disseram»
//     a placa «Vale para a Virada? · Sem resposta oficial · até 14/12» desce ao lado dele.
// B · «Pressa teve» (impacto): com a outra mão, F carimba «URGENTE» em três envelopes (EMBRATUR, CPB, COB) e eles sobem pelo
//     tubo expresso, o da Embratur por último, em «Embratur». «não começarem o ano sem esse dinheiro»: desce a folha da EXM
//     nº 2569/2026, § 9, e a caneta vermelha circula «sem essa fonte». «Pra te contar a regra do seu jogo, pressa nenhuma»: a
//     câmera volta ao carimbo, que continua parado no ar sobre o volante, e a placa continua lá.
// C · p8: A pega o volante e vira para o guichê 2, agora «CAIXA», de cortina baixa; ergue o volante e espera (impacto em
//     «dizer»); bate no vidro com a caneta depois de «dizer»; a cortina não se mexe.
// D · p9: chicote para C, sério («joga quem quer», na voz dele); recua para os dois, A concorda com a cabeça. Em «Só que o
//     governo» a câmera gira até a porta «BETS» (corrente e cadeado): ela bate fechada em «fechou» (impacto). Em «piorou o
//     prêmio» a pilha «PRÊMIOS» do balcão perde a lasca. Em «Com a mesma caneta», os dois papéis lado a lado sob a lâmpada
//     (MP 1.394 · 25/09 · proíbe as bets; MP 1.407 · 10/12 · corta o prêmio), o mesmo nome impresso embaixo, e a caneta
//     risca as duas assinaturas num traço só (impacto em «caneta»); o papel da MP 1.407 vira a janela para o balcão da
//     lotérica (cen-loterica em z = 0, ninguém dentro), cheia no fim do capítulo.
// ⚠️ O painel da Virada (MAIS DE R$ 1 BILHÃO) não aparece neste capítulo; o volante da Virada nunca perde moeda.
// Impactos: «Pressa» 45,30 · «dizer» 54,70 · «fechou» 60,01 · «caneta» 64,02 (9,4 · 5,3 · 4,0 s entre eles).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, mergulho, outC, clamp } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, asp, Pg, SIGN } from "./camadas";
import type { V2 } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz, borrao } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A3 = SEC.p7.start;
export const FIM3 = SEC.p10.start;
const T_VIRADA = t("p7", "Virada"), T_APOSTA = t("p7", "Aposta"), F_NOV = fim("p7", "novembro");
const T_SAIU = t("p7", "saiu"), T_COM = t("p7", "com"), T_VENDA = t("p7", "venda"), F_VENDA = fim("p7", "venda");
const T_NEM = t("p7", "nem"), T_GOV = t("p7", "governo"), T_DISSERAM = t("p7", "disseram"), F_ELA = fim("p7", "ela");
const T_PRESSA = t("p7", "Pressa"), F_TEVE = fim("p7", "teve"), T_ESPORTE = t("p7", "esporte"), T_EMBRA = t("p7", "Embratur");
const F_EMBRA = fim("p7", "Embratur"), T_NAO = t("p7", "não"), T_SEM = t("p7", "sem"), F_DINHEIRO = fim("p7", "dinheiro");
const T_PRA = t("p7", "Pra", 3), T_PRESSA2 = t("p7", "pressa", 2), F_NENHUMA = fim("p7", "nenhuma");
const T_P8 = SEC.p8.start, T_ANTIGA = t("p8", "antiga"), T_DIZER = t("p8", "dizer"), F_DIZER = fim("p8", "dizer");
const T_P9 = SEC.p9.start, T_JOGA = t("p9", "joga"), T_VERDADE = t("p9", "Verdade"), T_DEFENDO = t("p9", "defendo");
const F_DIREITO = fim("p9", "direito"), T_SO = t("p9", "Só"), T_FECHOU = t("p9", "fechou"), F_CONC = fim("p9", "concorrente");
const T_BETS = t("p9", "bets"), T_PIOROU = t("p9", "piorou"), T_PREMIO = t("p9", "prêmio"), F_LOTERIA = fim("p9", "loteria");
const T_COM2 = t("p9", "Com"), T_CANETA = t("p9", "caneta");
// cortes de plano (mesma câmera, mesmas camadas em comum: invisíveis)
const T_AB = T_PRESSA - 0.05, T_BC = T_P8, T_CD = T_P9, T_DE = T_SO;

// =====================================================================================================================
// cenas
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const LOT = cena("cen-loterica", [40, 35.54, 24.98, 9.72, 6.0], 1024, 1536);
// fatias nítidas (o 1º quadro é a foto do portal do capítulo 2, que é nítida)
const fundo = (): Layer[] => nitido(fatias(REP));
const D_CH = 14.19 - 0.01;   // chão de quem pisa no meio da sala (p3)
const D_F = 20.5;            // F atrás do balcão (entre o vidro, p1 28,42, e o balcão, p2 19,14)
const D_BAL = 16.8;          // coisas em cima do balcão (entre a beirada da frente, p3, e o tampo, p2)
const P = (px: number, py: number, d: number): V2 => Wc(REP, px, py, d);

// =====================================================================================================================
// gente: o meio dos pés no ponto (px, py) da pintura; ph = altura do corpo em px da pintura
// =====================================================================================================================
const PES: Record<string, number> = { "f-linha": 0.472, "c3-f-ergue": 0.559, "c3-c-serio": 0.59, "a-volante": 0.518, "a-aponta": 0.462,
  "a-explica": 0.475, "a-encara": 0.502 };
const CORPO: Record<string, number> = { "c3-f-ergue": 0.83 }; // fração da altura da imagem do alto da cabeça aos pés
const alt = (src: string, ph: number) => ph / (CORPO[src] ?? 1);
const pessoa = (src: string, px: number, py: number, d: number, ph: number, extra: Partial<Layer> = {}): Layer => {
  const [x, yF] = P(px, py, d), hw = pw(REP, alt(src, ph), d), w = hw * asp(src), f = extra.flip ? -1 : 1;
  return Pg(src, x - f * ((PES[src] ?? 0.5) - 0.5) * w, yF, d, hw, { shadow: false, ...extra });
};
// F: atrás do balcão do guichê 3, os pés escondidos em (525, 975); sobe de trás do balcão em «Virada?»
const FX = 525, FY = 975, FPH = 345;
const T_FSOBE = A3 + 0.3, T_ERGUE = T_GOV;
const fSobe = mvW(D_F, (tt) => ({ dy: (1 - outC(lin(tt, T_FSOBE, T_FSOBE + 0.32))) * pw(REP, 300, D_F) }));
const fLinha = pessoa("f-linha", FX, FY, D_F, FPH, { from: T_FSOBE, to: T_ERGUE, mv: fSobe });
// com o carimbo no alto: parado no ar, só o tremor de quem segura (sem respiração)
const fErgue = (de: number, ate = FIM3 + 1) => pessoa("c3-f-ergue", FX, FY, D_F, FPH, { from: de, to: ate, life: 0,
  mv: (tt) => ({ dy: -Math.pow(1 - lin(tt, T_ERGUE, T_ERGUE + 0.12), 2) * 40 + 10 * Math.sin(Math.PI * lin(tt, T_PRESSA2, T_PRESSA2 + 0.7)),
    rot: (0.25 + 0.7 * Math.sin(Math.PI * lin(tt, T_PRESSA2 - 0.1, F_NENHUMA + 0.2))) * Math.sin(tt * 23) * lin(tt, T_ERGUE + 0.3, T_ERGUE + 1) }) });
// o carimbo no alto, na pintura (a base vermelha do recorte: x 0,195, y 0,143 da imagem c3-f-ergue)
const CARIMBO_PX = FX + (0.195 - PES["c3-f-ergue"]) * alt("c3-f-ergue", FPH) * asp("c3-f-ergue"), CARIMBO_PY = FY - alt("c3-f-ergue", FPH) * (1 - 0.143);
// A (quem narra): de pé na frente do balcão, à esquerda
const AX = 240, AY = 1178, APH = 470;
const T_AENTRA = T_COM - 0.15, T_POE = T_VENDA + 0.12;
const aEntra = mvW(D_CH, (tt) => {
  const p = lin(tt, T_AENTRA, T_AENTRA + 0.6);
  return { dx: -pw(REP, 520, D_CH) * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin(tt * 12)) * 16 : 0 };
});
// concorda com a cabeça (duas descidas curtas) em «Verdade»
const aceno = (t0: number) => (tt: number): Mv => { const u = lin(tt, t0, t0 + 0.6); return { dy: u > 0 && u < 1 ? Math.abs(Math.sin(u * Math.PI * 2)) * 14 : 0, s: 1 - (u > 0 && u < 1 ? 0.012 * Math.abs(Math.sin(u * Math.PI * 2)) : 0) }; };
// C (o rapaz do moletom), sério, olhando para A
const CX = 655, CY = 1186, CPH = 490;

// =====================================================================================================================
// peças
// =====================================================================================================================
// ---------- o volante da Virada: o da Mega com cabeçalho dourado (nunca perde moeda) ----------
const Virada: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const u = w / 300;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: "rotate(-6deg)", filter: "drop-shadow(0 6px 8px rgba(0,0,0,.45))" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fffaf0", borderRadius: 8 * u, border: `${3 * u}px solid #d9a521`, overflow: "hidden" }}>
        <div style={{ ...BALOO, height: 74 * u, background: "linear-gradient(90deg, #b8860b, #ffd85a 45%, #c8901a)", color: "#3a2400", fontSize: 30 * u,
          lineHeight: 1.05, textAlign: "center", paddingTop: 6 * u, boxSizing: "border-box" }}><div>MEGA DA</div><div>VIRADA</div></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 7 * u, padding: `${12 * u}px ${16 * u}px` }}>
          {Array.from({ length: 36 }, (_, i) => <div key={i} style={{ height: 24 * u, border: `${2 * u}px solid #d9a521`, borderRadius: 3 * u,
            background: [4, 11, 17, 22, 29, 33].includes(i) ? "#1c1a17" : "transparent" }} />)}
        </div>
      </div>
    </div>
  );
};
const VIR_W = 66, VIR_H = 88; // px da pintura; deitado no balcão (inclinado para trás), a base no tampo
const Deitado: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, perspective: w * 2.2 }}>
    <div style={{ width: w, height: h, transform: "rotateX(48deg)", transformOrigin: "50% 100%" }}><Virada w={w} h={h} /></div>
  </div>
);
const volanteBalcao = (de: number, ate: number) => H((w, h) => <Deitado w={w} h={h} />, ...P(CARIMBO_PX - 4, 790 - VIR_H / 2, D_BAL), D_BAL,
  pw(REP, VIR_W, D_BAL), pw(REP, VIR_H, D_BAL), { from: de, to: ate, sharp: false, mv: (tt) => ({ s: 1 + 0.25 * (1 - outC(lin(tt, de, de + 0.15))) }) });

// ---------- o calendário: desce numa corda, «3 NOV · apostas abertas»; vira para «10 DEZ · regra nova» + o art. 2º ----------
const T_CAL = T_APOSTA - 0.12, T_FLIP = F_NOV + 0.03, T_CIRC = T_SAIU + 0.04, T_SAI_CAL = F_VENDA - 0.3;
const PaginaCal: React.FC = () => {
  const NOW = useNow(), p = clamp((NOW - T_FLIP) / 0.16), c = clamp((NOW - T_CIRC) / 0.45);
  const depois = NOW >= T_FLIP;
  return (
    <div style={{ ...BALOO, width: 845, height: 1187, position: "relative" }}>
      {/* cabeçalho (a faixa azul do recorte) */}
      <div style={{ position: "absolute", left: 30, top: 275, width: 785, height: 175, display: "flex", alignItems: "center", justifyContent: "center",
        background: depois ? "#9c1c1c" : "#26545e", borderRadius: 8, transform: depois ? `perspective(700px) rotateX(${(1 - p) * 90}deg)` : undefined, transformOrigin: "50% 0" }}>
        <div style={{ fontSize: 132, lineHeight: 1, color: "#fff", whiteSpace: "nowrap", letterSpacing: 2 }}>{depois ? "10 DEZ" : "3 NOV"}</div>
      </div>
      {/* o corpo da folha: cobre a grade do recorte */}
      <div style={{ position: "absolute", left: 30, top: 465, width: 785, height: 660, background: "#fbf7ec", borderRadius: 6, display: "flex", flexDirection: "column",
        alignItems: "center", paddingTop: 34, boxSizing: "border-box", color: "#1c1a17" }}>
        {!depois ? (
          <>
            <div style={{ fontSize: 96, lineHeight: 1.05, color: "#1f6b3a", whiteSpace: "nowrap" }}>apostas</div>
            <div style={{ fontSize: 96, lineHeight: 1.05, color: "#1f6b3a", whiteSpace: "nowrap" }}>abertas</div>
            <div style={{ fontSize: 52, lineHeight: 1.3, color: "#8a6a1a", whiteSpace: "nowrap", marginTop: 26 }}>Mega da Virada</div>
          </>
        ) : (
          <div style={{ opacity: clamp((NOW - T_FLIP - 0.05) / 0.1), display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 100, lineHeight: 1.05, color: "#b3191c", whiteSpace: "nowrap" }}>regra nova</div>
            <div style={{ width: 700, height: 4, background: "#1c1a17", opacity: 0.6, margin: "22px 0 18px" }} />
            <div style={{ fontSize: 48, lineHeight: 1.18, whiteSpace: "nowrap", textAlign: "center" }}>
              <div>«Esta Medida Provisória</div>
              <div>entra em vigor</div>
              <div style={{ position: "relative", display: "inline-block", padding: "0 6px" }}>na data de sua publicação.»
                {c > 0 ? <Circulo p={c} /> : null}
              </div>
            </div>
            <div style={{ fontSize: 38, lineHeight: 1.4, color: "#5b4e3a", whiteSpace: "nowrap", marginTop: 16 }}>MP 1.407/2026, art. 2º</div>
          </div>
        )}
      </div>
    </div>
  );
};
const Calendario: React.FC = () => {
  const NOW = useNow(), a = NOW - T_CAL;
  const desce = (1 - outC(lin(NOW, T_CAL, T_CAL + 0.32))) * -1500 - Math.pow(lin(NOW, T_SAI_CAL, T_SAI_CAL + 0.35), 2) * 2400;
  const sw = 1.1 * Math.exp(-2.6 * Math.max(0, a - 0.3)) * Math.sin(7 * a) + (NOW >= T_FLIP ? 1.4 * Math.exp(-4 * (NOW - T_FLIP)) * Math.sin(14 * (NOW - T_FLIP)) : 0);
  return (
    <div style={{ width: 845, height: 1187, position: "relative", transform: `translateY(${desce}px) rotate(${sw}deg)`, transformOrigin: "422px -2400px" }}>
      <div style={{ position: "absolute", left: 414, top: -3000, width: 16, height: 3030, background: "linear-gradient(90deg, #6b4a2a, #c49a5c 45%, #6b4a2a)" }} />
      <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: 845, height: 1187 }} />
      <PaginaCal />
    </div>
  );
};

// ---------- o círculo da caneta vermelha (com a ponta da caneta andando), medido no próprio texto ----------
const Circulo: React.FC<{ p: number; cor?: string }> = ({ p, cor = "#d41e1e" }) => {
  const fi = ((200 + 360 * p) * Math.PI) / 180, A = 3.2, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  return (
    <>
      <div style={{ position: "absolute", left: "-6%", top: "-22%", width: "112%", height: "144%", borderRadius: "50%", border: `8px solid ${cor}`,
        boxSizing: "border-box", transform: "rotate(-3deg)", WebkitMaskImage: `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`,
        maskImage: `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)` }} />
      {p < 1 ? <Caneta x={`${-6 + 1.12 * ux}%`} y={`${-22 + 1.44 * uy}%`} /> : null}
    </>
  );
};
// a caneta vermelha de quem narra (a ponta no ponto x, y)
const Caneta: React.FC<{ x: string | number; y: string | number; rot?: number; k?: number }> = ({ x, y, rot = 28, k = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    <svg width={40 * k} height={170 * k} viewBox="0 0 40 170" style={{ position: "absolute", left: -6 * k, top: -164 * k, transform: `rotate(${rot}deg)`, transformOrigin: `${6 * k}px ${164 * k}px` }}>
      <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
      <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
      <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
    </svg>
  </div>
);

// ---------- a placa: «Vale para a Virada? · Sem resposta oficial · até 14/12» (desce numa corrente, balança) ----------
const T_PLACA = T_DISSERAM - 0.06, T_SAI_PLACA = T_P8 - 0.05, T_SOBE1 = T_PRESSA + 0.05, T_VOLTA = T_PRA + 0.12;
const PlacaV: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - (NOW >= T_VOLTA ? T_VOLTA : T_PLACA));
  const desce = (1 - outC(lin(NOW, T_PLACA, T_PLACA + 0.3))) * -700 - Math.pow(lin(NOW, T_SOBE1, T_SOBE1 + 0.35), 2) * 2600 * (1 - outC(lin(NOW, T_VOLTA, T_VOLTA + 0.35)))
    - Math.pow(lin(NOW, T_SAI_PLACA, T_SAI_PLACA + 0.35), 2) * 2600;
  const rot = 9 * Math.exp(-2.6 * a) * Math.sin(8.5 * a);
  return (
    <div style={{ width: 640, height: 330, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% -600px" }}>
      <svg width={640} height={330} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={170} y1={-1400} x2={190} y2={40} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
        <line x1={470} y1={-1400} x2={450} y2={40} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center" }}>
        <div style={{ ...SIGN, ...BALOO, textAlign: "center", whiteSpace: "nowrap", padding: "8px 30px 6px" }}>
          <div style={{ fontSize: 66, lineHeight: 1.12, color: "#ffd84a" }}>Vale para a Virada?</div>
          <div style={{ fontSize: 50, lineHeight: 1.15 }}>Sem resposta oficial</div>
          <div style={{ fontSize: 50, lineHeight: 1.15 }}>até 14/12</div>
        </div>
      </div>
    </div>
  );
};

// ---------- a plaquinha do guichê 3 (por cima do «3» pintado) ----------
const GovPlaca: React.FC = () => (
  <div style={{ ...BALOO, width: 360, height: 64, background: "#0f2a4a", border: "5px solid #c9d3de", borderRadius: 8, boxSizing: "border-box",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 38, letterSpacing: 1, whiteSpace: "nowrap" }}>GOVERNO FEDERAL</div>
);
const D_GOV = 19.1, govPlaca = () => Hw(<GovPlaca />, P(592, 523, D_GOV), D_GOV, pw(REP, 196, D_GOV), pw(REP, 35, D_GOV), 360, 64,
  { sharp: true, mv: (tt) => ({ o: clamp(lin(tt, A3 + 0.15, A3 + 0.55)) }) });

// ---------- os envelopes, o carimbo «URGENTE» e o tubo expresso (no balcão, à direita de F) ----------
// px de projeto 1000 × 2600; o tampo do balcão em y = 2400 do projeto; o tubo em x = 900
const ENV_DW = 1000, ENV_DH = 2600, BAL_Y = 2400, TUBO_X = 905;
const ENVS = [
  { txt: "EMBRATUR", x: 175, bate: T_PRESSA + 0.2, vai: T_EMBRA - 0.06 },
  { txt: "CPB", x: 425, bate: T_PRESSA + 0.47, vai: T_ESPORTE + 0.22 },
  { txt: "COB", x: 675, bate: T_PRESSA + 0.74, vai: T_ESPORTE - 0.12 },
];
const EW = 230, EH = 242;
const Envelope: React.FC<{ txt: string; bate: number }> = ({ txt, bate }) => {
  const NOW = useNow(), k = NOW >= bate ? 1 + 0.9 * (1 - outC((NOW - bate) / 0.1)) : 0;
  return (
    <div style={{ width: EW, height: EH, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + "obj-envelope.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: EW, height: EH }} />
      <div style={{ ...BALOO, position: "absolute", left: EW * 0.1, top: EH * 0.34, width: EW * 0.8, height: EH * 0.3, background: "#fbf8f0", borderRadius: 6,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: txt.length > 4 ? 35 : 64, color: "#1c1a17", whiteSpace: "nowrap" }}>{txt}</div>
      {k > 0 ? (
        <div style={{ ...BALOO, position: "absolute", left: EW * 0.06, top: EH * 0.66, width: EW * 0.88, display: "flex", justifyContent: "center" }}>
          <div style={{ fontSize: 34, lineHeight: 1.1, color: "#c81e1e", border: "5px solid #c81e1e", borderRadius: 6, padding: "2px 8px 0", transform: `rotate(-8deg) scale(${k})`,
            mixBlendMode: "multiply", whiteSpace: "nowrap", opacity: clamp((NOW - bate) / 0.04) }}>URGENTE</div>
        </div>
      ) : null}
    </div>
  );
};
// o carimbo de madeira que bate rápido nos três (sai de cima, bate, sobe, anda para o próximo)
const Carimbinho: React.FC = () => {
  const NOW = useNow();
  if (NOW < T_PRESSA - 0.05 || NOW > ENVS[2].bate + 0.35) return null;
  let x = ENVS[0].x, y = -260;
  for (let i = 0; i < ENVS.length; i++) {
    const b = ENVS[i].bate, xa = i ? ENVS[i - 1].x : ENVS[0].x - 120;
    if (NOW < b + 0.14) { const u = lin(NOW, b - 0.13, b); x = xa + (ENVS[i].x - xa) * outC(lin(NOW, b - 0.2, b - 0.06)); y = -260 * (1 - u * u); break; }
    x = ENVS[i].x; y = -260 * lin(NOW, b, b + 0.12);
  }
  const fora = lin(NOW, ENVS[2].bate + 0.1, ENVS[2].bate + 0.35);
  return (
    <div style={{ position: "absolute", left: x + EW / 2 - 70, top: BAL_Y - EH - 150 + y - fora * 900, width: 140, height: 170 }}>
      <div style={{ position: "absolute", left: 45, top: 0, width: 50, height: 70, borderRadius: "50% 50% 30% 30%", background: "radial-gradient(circle at 35% 30%, #a86a3a, #5a3418)" }} />
      <div style={{ position: "absolute", left: 60, top: 60, width: 20, height: 50, background: "#6b4423" }} />
      <div style={{ position: "absolute", left: 0, top: 105, width: 140, height: 42, borderRadius: 6, background: "linear-gradient(#8a5a2a, #5a3418)" }} />
      <div style={{ position: "absolute", left: 6, top: 145, width: 128, height: 16, borderRadius: 3, background: "#c81e1e" }} />
      {/* rastro de pressa */}
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: -60 - i * 30, top: 40 + i * 30, width: 50, height: 6, borderRadius: 3, background: "rgba(255,255,255,.55)" }} />)}
    </div>
  );
};
const Tubo: React.FC<{ envelopes: boolean }> = ({ envelopes }) => {
  const NOW = useNow();
  return (
    <div style={{ width: ENV_DW, height: ENV_DH, position: "relative" }}>
      {/* o tubo de vidro do teto ao balcão, com a boca de latão */}
      <div style={{ position: "absolute", left: TUBO_X - 60, top: 0, width: 120, height: BAL_Y - 150, borderRadius: "0 0 10px 10px",
        background: "linear-gradient(90deg, rgba(160,200,230,.55), rgba(230,245,255,.25) 30%, rgba(120,160,200,.18) 60%, rgba(200,230,250,.5))",
        boxShadow: "inset 0 0 0 4px rgba(200,225,245,.6)" }} />
      <div style={{ position: "absolute", left: TUBO_X - 82, top: BAL_Y - 240, width: 164, height: 240, borderRadius: "14px 14px 6px 6px",
        background: "linear-gradient(90deg, #6b4a14, #d8ad4a 35%, #8a6420 70%, #5a3c10)", boxShadow: "0 10px 20px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: TUBO_X - 58, top: BAL_Y - 222, width: 116, height: 150, borderRadius: 10, background: "#0a0f16" }} />
      {envelopes ? ENVS.map((e) => {
        // anda até a boca do tubo e sobe por ele (some lá em cima)
        const u = lin(NOW, e.vai - 0.2, e.vai), v = Math.pow(lin(NOW, e.vai, e.vai + 0.35), 1.6);
        if (NOW < T_PRESSA - 0.4 || v >= 1) return null;
        const entra = 1 - outC(lin(NOW, T_PRESSA - 0.35, T_PRESSA - 0.05));
        const x = e.x + (TUBO_X - EW / 2 - e.x) * outC(u) + entra * 700, y = BAL_Y - EH - (u >= 1 ? 0 : 0) - v * (BAL_Y + 400);
        const s = 1 - 0.45 * clamp(u * 1.4);
        return <div key={e.txt} style={{ position: "absolute", left: x, top: y, transform: `scale(${s}) rotate(${v * 30}deg)`, transformOrigin: "50% 100%" }}><Envelope txt={e.txt} bate={e.bate} /></div>;
      }) : null}
      {envelopes ? <Carimbinho /> : null}
    </div>
  );
};
// o projeto do tubo, no balcão: a boca em (TUBO_PX, 786) da pintura; 1000 px de projeto = 300 px da pintura
const TUBO_PX = 850, ENV_PPX = 300 / ENV_DW;
const tubo = (envelopes: boolean, extra: Partial<Layer> = {}) => {
  const cx = TUBO_PX + (ENV_DW / 2 - TUBO_X) * ENV_PPX, cy = 786 + (ENV_DH / 2 - BAL_Y) * ENV_PPX;
  return Hw(<Tubo envelopes={envelopes} />, P(cx, cy, D_BAL), D_BAL, pw(REP, ENV_DW * ENV_PPX, D_BAL), pw(REP, ENV_DH * ENV_PPX, D_BAL), ENV_DW, ENV_DH, { sharp: true, ...extra });
};

// ---------- a folha da EXM nº 2569/2026, § 9 (desce presa num prendedor; a caneta circula «sem essa fonte») ----------
const T_DOC = T_NAO - 0.35, T_SAI_DOC = F_DINHEIRO + 0.02, T_CIRC2 = T_SEM + 0.02;
const FolhaEXM: React.FC = () => {
  const NOW = useNow(), c = clamp((NOW - T_CIRC2) / 0.45);
  const desce = (1 - outC(lin(NOW, T_DOC, T_DOC + 0.3))) * -900 - Math.pow(lin(NOW, T_SAI_DOC, T_SAI_DOC + 0.3), 2) * 2400;
  const rot = 3 * Math.exp(-3 * Math.max(0, NOW - T_DOC)) * Math.sin(9 * (NOW - T_DOC));
  return (
    <div style={{ width: 800, height: 470, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% -500px" }}>
      <div style={{ position: "absolute", left: 396, top: -1500, width: 8, height: 1500, background: "#8a8f96" }} />
      <div style={{ ...BALOO, position: "absolute", inset: 0, boxSizing: "border-box", padding: "26px 44px", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 8,
        boxShadow: "0 22px 50px rgba(0,0,0,.6), inset 0 0 0 2px rgba(120,100,60,.25)", color: "#1c1a17" }}>
        <div style={{ fontSize: 42, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap" }}>EXPOSIÇÃO DE MOTIVOS</div>
        <div style={{ fontSize: 36, lineHeight: 1.2, textAlign: "center", whiteSpace: "nowrap", color: "#5b4e3a" }}>EMI nº 2569/2026 · § 9</div>
        <div style={{ height: 4, background: "#1c1a17", margin: "12px 0 16px" }} />
        <div style={{ fontSize: 54, lineHeight: 1.2, whiteSpace: "nowrap" }}>
          <div>«as entidades iniciarão</div>
          <div>o exercício de 2027</div>
          <div><span style={{ position: "relative", display: "inline-block", padding: "0 6px" }}>sem essa fonte{c > 0 ? <Circulo p={c} /> : null}</span>»</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 370, top: -26, width: 60, height: 56, borderRadius: 8, background: "linear-gradient(#c9ccd2, #7b8088)", boxShadow: "0 4px 8px rgba(0,0,0,.4)" }} />
    </div>
  );
};

// ---------- o guichê 2 vira «CAIXA»: cortina baixa, placa azul ----------
// a janela do guichê 2 na pintura: x 180–365, y 522–778 (a p2); a placa por cima do «2» pintado (250–295 × 528–568)
const T_CAIXA = T_P8 - 0.4;
const Caixa: React.FC = () => {
  const NOW = useNow(), k = NOW >= T_P8 ? Math.exp(-(NOW - T_P8) / 0.25) : 0;
  return (
    <div style={{ width: 185, height: 262, position: "relative" }}>
      {/* a cortina de enrolar, baixa até o balcão */}
      <div style={{ position: "absolute", left: 3, top: 26, width: 179, height: 232, background: "repeating-linear-gradient(#d8cfb8 0 9px, #c4b998 9px 11px)",
        boxShadow: "inset 0 -6px 10px rgba(0,0,0,.25), inset 0 6px 8px rgba(0,0,0,.3)" }} />
      <div style={{ position: "absolute", left: 3, top: 248, width: 179, height: 10, background: "#8a7a58" }} />
      <div style={{ position: "absolute", left: 88, top: 252, width: 4, height: 0 }} />
      {/* a placa da Caixa */}
      <div style={{ ...BALOO, position: "absolute", left: 24, top: -2, width: 137, height: 34, borderRadius: 5, background: "#005ca9", display: "flex", alignItems: "center",
        justifyContent: "center", color: "#fff", fontSize: 26, letterSpacing: 1, boxShadow: `0 0 ${18 * k}px rgba(255,160,40,${0.8 * k}), 0 3px 6px rgba(0,0,0,.4)`,
        borderBottom: "5px solid #f39200", boxSizing: "border-box" }}>CAIXA</div>
    </div>
  );
};
const D_CX = 19.14 - 0.02;
const caixa = () => Hw(<Caixa />, P(272, 522 + 131, D_CX), D_CX, pw(REP, 185, D_CX), pw(REP, 262, D_CX), 185, 262, { from: T_CAIXA, sharp: true,
  mv: (tt) => ({ o: clamp(lin(tt, T_CAIXA, T_CAIXA + 0.2)) }) });

// A com o volante da Virada erguido (o volante verde do recorte a-volante coberto pelo dourado)
const AVol: React.FC<{ w: number; h: number; flip: boolean }> = ({ w, h, flip }) => {
  // o volante verde no recorte: x 425–547 de 564, y 232–404 de 1429
  const x0 = (flip ? 564 - 547 : 425) / 564, y0 = 222 / 1429, vw = 136 / 564, vh = 190 / 1429;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + "a-volante.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, transform: flip ? "scaleX(-1)" : undefined }} />
      <div style={{ position: "absolute", left: x0 * w - vw * w * 0.06, top: y0 * h, width: vw * w * 1.12, height: vh * h }}><Virada w={vw * w * 1.12} h={vh * h} /></div>
    </div>
  );
};
const aVolante = (de: number, ate: number, flip: boolean, mv?: (tt: number) => Mv) => {
  const [x, yF] = P(AX, AY, D_CH), hw = pw(REP, APH, D_CH), w = hw * asp("a-volante"), f = flip ? -1 : 1;
  const xw = x - f * (PES["a-volante"] - 0.5) * w;
  return { html: <AVol w={(w * F) / D_CH} h={(hw * F) / D_CH} flip={flip} />, w: (w * F) / D_CH, h: (hw * F) / D_CH, x: (xw * F) / D_CH, y: (yF * F) / D_CH, d: D_CH,
    base: true, life: 1, from: de, to: ate, mv } as Layer;
};

// ---------- a porta «BETS» (obj-porta-bets: placa lisa em x 218–418, y 306–412 de 635 × 1493) ----------
const T_BATE = T_FECHOU;
const Porta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  // vem aberta (girada nas dobradiças) e bate fechada em «fechou»; a corrente sacode
  const p = lin(NOW, T_BATE - 0.32, T_BATE), ang = 72 * (1 - p * p), a = Math.max(0, NOW - T_BATE);
  const tremor = NOW >= T_BATE ? 2.2 * Math.exp(-a / 0.18) * Math.sin(a * 60) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 4 }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "4% 50%", transform: `rotateY(${-ang}deg) rotate(${tremor}deg)`, filter: `brightness(${1 - 0.35 * (ang / 72)})` }}>
        <Img src={staticFile(FRAME.dir + "obj-porta-bets.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
        <div style={{ ...BALOO, position: "absolute", left: (220 / 635) * w, top: (308 / 1493) * h, width: (196 / 635) * w, height: (102 / 1493) * h, display: "flex",
          alignItems: "center", justifyContent: "center", fontSize: (78 / 1493) * h, color: "#2a1a08", letterSpacing: (4 / 1493) * h, textShadow: "0 1px 0 rgba(255,230,160,.6)" }}>BETS</div>
      </div>
    </div>
  );
};
const PORTA_X = 900, PORTA_Y = 1058, PORTA_PH = 470;
const porta = () => {
  const hw = pw(REP, PORTA_PH, D_CH), ww = hw * (635 / 1493);
  return H((w, h) => <Porta w={w} h={h} />, ...P(PORTA_X, PORTA_Y - PORTA_PH / 2, D_CH - 0.02), D_CH - 0.02, ww, hw, { sharp: false });
};

// ---------- a pilha «PRÊMIOS» no balcão (obj-moedas: coluna de moedas 370 × 1256): perde a lasca em «piorou» ----------
const LASCA = 0.16; // a lasca: o alto da pilha
const Pilha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = lin(NOW, T_PIOROU, T_PIOROU + 0.7), img = staticFile(FRAME.dir + "obj-moedas.png");
  const pula = NOW >= T_PIOROU ? 1 + 0.06 * Math.exp(-(NOW - T_PIOROU) / 0.12) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(${LASCA * 100}% 0 0 0)`, transform: `scaleY(${pula})`, transformOrigin: "50% 100%" }}>
        <Img src={img} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      </div>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${(1 - LASCA) * 100}% 0)`, opacity: 1 - lin(NOW, T_PIOROU + 0.45, T_PIOROU + 0.7),
        transform: `translate(${outC(u) * w * 1.6}px, ${-Math.sin(Math.min(1, u) * Math.PI * 0.8) * h * 0.25 + u * u * h * 0.1}px) rotate(${u * 140}deg)`, transformOrigin: `50% ${LASCA * 50}%` }}>
        <Img src={img} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      </div>
      {/* a faixa «PRÊMIOS» */}
      <div style={{ ...BALOO, position: "absolute", left: -w * 0.6, top: h * 0.44, width: w * 2.2, height: h * 0.13, background: "#fbf8f0", border: `${w * 0.025}px solid #3a2a10`,
        borderRadius: w * 0.04, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: h * 0.09, color: "#1c1a17",
        boxShadow: "0 6px 12px rgba(0,0,0,.4)", whiteSpace: "nowrap", transform: `scaleY(${pula})` }}>PRÊMIOS</div>
    </div>
  );
};
const PILHA_X = 735, PILHA_PH = 175, D_PILHA = 15.6;
const pilha = () => {
  const hw = pw(REP, PILHA_PH, D_PILHA), ww = hw * (370 / 1256);
  return H((w, h) => <Pilha w={w} h={h} />, ...P(PILHA_X, 788 - PILHA_PH / 2, D_PILHA), D_PILHA, ww, hw, { sharp: false, from: T_SO + 0.1 });
};

// ---------- os dois papéis das MPs sob a lâmpada; a caneta risca as duas assinaturas num traço só ----------
// projeto 1000 × 760 (dois papéis 440 × 610 lado a lado, a lâmpada em cima); o papel da direita vira a janela
const PAP_DW = 1000, PAP_DH = 760, PW = 440, PH = 610, PL = 30, PR = 530, PT = 130;
const T_RISCO = T_COM2 + 0.02, T_RISCO_F = T_CANETA - 0.04;
const ASS_Y = PT + 452; // a linha da assinatura (projeto)
const Papel: React.FC<{ mp: string; data: string; diz: string }> = ({ mp, data, diz }) => (
  <div style={{ ...BALOO, width: PW, height: PH, boxSizing: "border-box", padding: "26px 28px", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 6,
    boxShadow: "0 18px 40px rgba(0,0,0,.6), inset 0 0 0 2px rgba(120,100,60,.25)", color: "#1c1a17", textAlign: "center", position: "relative" }}>
    <div style={{ fontSize: 30, lineHeight: 1.1, color: "#5b4e3a", whiteSpace: "nowrap" }}>MEDIDA PROVISÓRIA</div>
    <div style={{ fontSize: 64, lineHeight: 1.1, whiteSpace: "nowrap" }}>MP {mp}</div>
    <div style={{ fontSize: 46, lineHeight: 1.15, color: "#5b4e3a", whiteSpace: "nowrap" }}>{data}</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "14px 0 16px", opacity: 0.7 }} />
    <div style={{ fontSize: 50, lineHeight: 1.1, color: "#b3191c", whiteSpace: "nowrap" }}>{diz}</div>
    {/* a assinatura e o nome impresso */}
    <svg width={340} height={60} style={{ position: "absolute", left: 50, top: ASS_Y - PT - 70 }}>
      <path d="M 8 48 C 34 8, 52 56, 74 26 S 112 8, 128 40 S 170 54, 190 18 C 204 0, 214 46, 238 36 S 290 22, 334 30" fill="none" stroke="#1d3c8a" strokeWidth={4} strokeLinecap="round" />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: ASS_Y - PT, height: 3, background: "#1c1a17" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: ASS_Y - PT + 12, fontSize: 25, lineHeight: 1.1, whiteSpace: "nowrap", letterSpacing: 0.5 }}>LUIZ INÁCIO LULA DA SILVA</div>
  </div>
);
const Papeis: React.FC = () => {
  const NOW = useNow(), r = clamp((NOW - T_RISCO) / (T_RISCO_F - T_RISCO)), x0 = PL + 30, x1 = PR + PW - 30, xr = x0 + (x1 - x0) * r;
  const luz = 0.85 + 0.15 * Math.sin(NOW * 9) * Math.sin(NOW * 3.1);
  return (
    <div style={{ width: PAP_DW, height: PAP_DH, position: "relative" }}>
      {/* o cone de luz da lâmpada */}
      <div style={{ position: "absolute", left: 40, top: 70, width: 920, height: 690, opacity: 0.55 * luz,
        background: "radial-gradient(ellipse 55% 70% at 50% 0%, rgba(255,226,150,.85), rgba(255,210,120,0) 75%)" }} />
      <div style={{ position: "absolute", left: PL, top: PT, transform: "rotate(-2deg)" }}><Papel mp="1.394" data="25/09" diz="proíbe as bets" /></div>
      <div style={{ position: "absolute", left: PR, top: PT }}><Papel mp="1.407" data="10/12" diz="corta o prêmio" /></div>
      {/* a lâmpada pendurada */}
      <div style={{ position: "absolute", left: 496, top: -1400, width: 8, height: 1420, background: "#2a2a2a" }} />
      <div style={{ position: "absolute", left: 400, top: 10, width: 200, height: 70, borderRadius: "100px 100px 12px 12px", background: "linear-gradient(#2f6b4a, #1c4430)",
        boxShadow: "0 8px 16px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: 440, top: 68, width: 120, height: 26, borderRadius: "0 0 60px 60px", background: `rgba(255,240,190,${luz})`, boxShadow: `0 0 40px 14px rgba(255,220,140,${0.6 * luz})` }} />
      {/* o risco da caneta, da 1ª assinatura à 2ª, num traço só */}
      {r > 0 ? (
        <>
          <svg width={PAP_DW} height={PAP_DH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={`M ${x0} ${ASS_Y - 34} L ${xr} ${ASS_Y - 34 + (xr - x0) * 0.012}`} stroke="#d41e1e" strokeWidth={11} strokeLinecap="round" fill="none" />
          </svg>
          {r < 1 ? <Caneta x={xr} y={ASS_Y - 34 + (xr - x0) * 0.012} rot={34} k={1.3} /> : null}
        </>
      ) : null}
    </div>
  );
};
// o projeto em pé no balcão, à frente de F, centrado em PAP_PX; 1000 px de projeto = PAP_PPX px da pintura
const PAP_PX = 480, PAP_PPX = 380 / PAP_DW, D_PAP = 16.6;
const PAP_C = P(PAP_PX, 788 - (PAP_DH / 2 - 0) * PAP_PPX + 14, D_PAP);
const papeis = () => Hw(<Papeis />, PAP_C, D_PAP, pw(REP, PAP_DW * PAP_PPX, D_PAP), pw(REP, PAP_DH * PAP_PPX, D_PAP), PAP_DW, PAP_DH,
  { sharp: true, from: T_PIOROU + 0.1, mv: mvW(D_PAP, (tt) => ({ dy: (1 - outC(lin(tt, T_PIOROU + 0.12, T_PIOROU + 0.45))) * -2600 })) });
// o papel da direita no mundo (o portal): centro e altura
const pap = (x: number, y: number): V2 => soma(PAP_C, [pw(REP, (x - PAP_DW / 2) * PAP_PPX, D_PAP), pw(REP, (y - PAP_DH / 2) * PAP_PPX, D_PAP)]);
const PORT_C = pap(PR + PW / 2, PT + PH / 2), PORT_HW = pw(REP, PH * PAP_PPX, D_PAP), PORT_HP = (PORT_HW * F) / D_PAP;
const T_VIRA = T_CANETA - 0.02, T_MERG = T_CANETA - 0.04;
const portal = () => janelaL(LOT, [], PORT_C[0], PORT_C[1], D_PAP - 0.01, PORT_HP, PW / PH, { moldura: "nenhuma", from: T_VIRA,
  mv: (tt) => ({ o: clamp(lin(tt, T_VIRA, T_VIRA + 0.16)) }) });

// ---------- chicote: borrão horizontal (copiado do pix1) ----------
const BALOO_CSS = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b0 }) => {
  const NOW = useNow(), b = Math.max(0, b0(NOW));
  return (
    <>
      <style>{BALOO_CSS}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${b.toFixed(1)} ${(b * 0.05).toFixed(2)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// =====================================================================================================================
// câmera
// =====================================================================================================================
// limites das fatias (pix3, mesma pintura): a p4 (d 6, as cadeiras) encosta embaixo e dos lados: |cx| ≤ 150 + 54 z e
// −454 − 96 z ≤ cy ≤ 138 + 96 z enquanto z < 5,7. Passada a p4 (z ≥ 5,8), valem as bordas da p3 (confere.ts).
const cabe = ([x, y]: V2, z: number): V2 => z >= 5.8 ? [x, y] : [Math.max(-150 - 54 * z, Math.min(150 + 54 * z, x)), Math.max(-454 - 96 * z, Math.min(138 + 96 * z, y))];
const KC = (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, cabe(p, z), z, r, e);
// pontos que a câmera procura
const CAL_Z = 1.9, CAL_C: V2 = [10, -190];                                    // o calendário (perto, no meio)
const D_CAL = 10.5, CAL_P = ponto([CAL_C[0], CAL_C[1], CAL_Z], D_CAL, 0.5, 0.39), CAL_DW = 780;
const F_ROSTO = P(FX + 2, FY - FPH * 0.9, D_F), STAMP = P(CARIMBO_PX, CARIMBO_PY, D_F), VOL = P(CARIMBO_PX, 760, D_BAL);
const A_ROSTO = P(AX, AY - APH * 0.84, D_CH), C_ROSTO = P(CX - 8, CY - CPH * 0.85, D_CH);
const Z_BAL = 0.7, C_BAL = mira(soma(A_ROSTO, [260, -60]), D_CH, Z_BAL, 0.5, 0.42);     // A chega, o balcão e F
const Z_F = 6.4, C_F = mira(F_ROSTO, D_F, Z_F, 0.56, 0.36);                              // F ergue o carimbo; a placa
const D_PLACA = 18, PLACA_P = P(600, 560, D_PLACA), PLACA_PW = 200;
const Z_ENV = 6.3, C_ENV = mira(P(705, 700, D_BAL), D_BAL, Z_ENV, 0.5, 0.42);           // os envelopes e o tubo
const Z_DOC = 6.6, C_DOC = soma(C_ENV, [-60, -260]), D_DOC = 11.6, DOC_P = ponto([C_DOC[0], C_DOC[1], Z_DOC], D_DOC, 0.5, 0.36);
const Z_ST = 7.2, C_ST = mira(STAMP, D_F, Z_ST, 0.36, 0.36);                              // «pressa nenhuma»: o carimbo parado
const Z_CX = 2.6, C_CX = mira(P(290, 700, D_CH), D_CH, Z_CX, 0.37, 0.42);                 // A no guichê da Caixa
const Z_C = 3.0, C_C = mira(C_ROSTO, D_CH, Z_C, 0.56, 0.38);                              // C, sério
const Z_AC = 1.2, C_AC = mira(soma(A_ROSTO, C_ROSTO).map((v) => v / 2) as V2, D_CH, Z_AC, 0.5, 0.45);  // os dois
const Z_PT = 7.5, C_PT = mira(P(PORTA_X, PORTA_Y - PORTA_PH * 0.55, D_CH), D_CH, Z_PT, 0.64, 0.45);     // a porta
const Z_PI = 7.0, C_PI = mira(P(PILHA_X, 788 - PILHA_PH * 0.55, D_PILHA), D_PILHA, Z_PI, 0.5, 0.42);     // a pilha
const Z_PA = 7.4, C_PA = mira(PAP_C, D_PAP, Z_PA, 0.5, 0.43);                                         // os papéis
// o soco de zoom do impacto em «caneta» ainda vale 2,8 % no fim: o mergulho para com a janela 2,8 % menor, e o soco a enche
const T_ULT = Math.ceil(FIM3 * 30 - 1) / 30, kB = Math.exp(-(T_ULT - T_CANETA) / 0.17), SOCO_B = 1 + 0.12 * kB + 0.03 * Math.min(1, kB / 0.1);
export const cam3: Key[] = [
  KC(A3, [0, 0], 0, 0),
  KC(T_APOSTA + 0.15, CAL_C, CAL_Z, -0.6, "io"),                              // aproxima: o calendário desce
  KC(T_FLIP, soma(CAL_C, [4, 6]), CAL_Z + 0.08, 0, "l"),                     // «3 NOV · apostas abertas»
  KC(T_FLIP + 0.35, soma(CAL_C, [0, 60]), CAL_Z + 0.45, 0.4, "o"),           // vira: «10 DEZ · regra nova», o art. 2º
  KC(T_COM + 0.1, soma(CAL_C, [-4, 66]), CAL_Z + 0.55, 0, "l"),
  KC(F_VENDA - 0.05, C_BAL, Z_BAL, 0, "io"),                                   // recua: A chega e põe o volante
  KC(T_GOV - 0.1, soma(C_BAL, [6, -4]), Z_BAL + 0.08, 0, "l"),
  KC(T_DISSERAM + 0.1, C_F, Z_F, 0, "io"),                                     // F ergue o carimbo e para; a placa desce
  KC(T_PRESSA - 0.08, soma(C_F, [-6, 4]), Z_F + 0.25, 0, "l"),
  KC(T_PRESSA + 0.25, C_ENV, Z_ENV, 1.2, "o"),                                  // «Pressa» (impacto): os envelopes
  KC(T_ESPORTE + 0.3, soma(C_ENV, [4, -20]), Z_ENV + 0.1, 0, "io"),
  KC(T_EMBRA + 0.1, soma(C_ENV, [2, -90]), Z_ENV + 0.15, 0, "io"),             // segue o da Embratur tubo acima
  KC(T_NAO + 0.05, C_DOC, Z_DOC, 0, "io"),                                       // a folha da EMI desce: «sem essa fonte»
  KC(F_DINHEIRO, soma(C_DOC, [3, 4]), Z_DOC + 0.12, 0, "l"),
  KC(T_PRA + 0.45, C_ST, Z_ST, 0, "io"),                                         // de volta ao carimbo, parado no ar
  KC(F_NENHUMA, soma(C_ST, [-4, 6]), Z_ST + 0.55, 0, "l"),
  KC(T_P8 + 0.55, C_CX, Z_CX, 0, "io"),                                          // «Caixa,»: A no guichê fechado
  KC(T_DIZER - 0.05, soma(C_CX, [6, -4]), Z_CX + 0.2, 0, "l"),
  KC(T_P9 - 0.05, soma(C_CX, [8, -6]), Z_CX + 0.3, 0, "l"),
  KC(T_P9 + 0.4, C_C, Z_C, 3, "o"),                                              // chicote: C, sério
  KC(T_P9 + 0.55, C_C, Z_C, 0, "o"),
  KC(T_VERDADE - 0.05, soma(C_C, [-6, -2]), Z_C + 0.15, 0, "l"),
  KC(T_VERDADE + 0.5, C_AC, Z_AC, 0, "io"),                                      // recua: os dois; A concorda
  KC(F_DIREITO, soma(C_AC, [8, -4]), Z_AC + 0.15, 0, "l"),
  KC(T_SO + 0.36, [Math.min(C_PT[0], 440), (C_AC[1] + C_PT[1]) / 2], 5.9, -5, "i"),   // gira até a porta «BETS» (passa a p4 dentro dela)
  KC(T_SO + 0.6, C_PT, Z_PT, -1.5, "o"),
  KC(T_FECHOU - 0.1, soma(C_PT, [0, 4]), Z_PT + 0.1, 0, "io"),
  KC(T_BETS, soma(C_PT, [-6, 0]), Z_PT + 0.3, 0, "l"),
  KC(T_PIOROU - 0.08, C_PI, Z_PI, 0, "io"),                                      // a pilha perde a lasca
  KC(T_PIOROU + 0.3, soma(C_PI, [10, -6]), Z_PI + 0.1, 0, "l"),
  KC(T_PREMIO + 0.3, C_PA, Z_PA, 0, "io"),                                       // os dois papéis sob a lâmpada
  KC(T_MERG, soma(C_PA, [6, 2]), Z_PA + 0.2, 0, "l"),
  ...mergulho(T_MERG, T_ULT - 0.04, soma(C_PA, [6, 2]), Z_PA + 0.2, PORT_C, D_PAP - 0.01, PORT_HP, 8, (2 * FRAME.H2) / SOCO_B).slice(1),
  K(FIM3 + 0.3, PORT_C, (D_PAP - 0.01) * (1 - PORT_HP / ((2 * FRAME.H2) / SOCO_B)), 0, "l"),
];
// foco: em quem atua (F atrás do balcão, quem está no chão, o balcão); no mergulho, um borrão leve
const foco = (tt: number) => {
  if (tt >= T_MERG) return borrao(cam3, D_PAP, T_MERG, FIM3, 3)(tt);
  if (tt < T_COM - 0.2) return D_CAL;
  if (tt < T_GOV - 0.2) return D_CH;
  if (tt < T_P8 + 0.3) return tt < T_PRESSA ? D_F : tt < T_NAO - 0.2 ? D_BAL : tt < T_SAI_DOC ? D_DOC : D_F;
  if (tt < T_SO + 0.3) return D_CH;
  return tt < T_PIOROU - 0.3 ? D_CH : D_BAL;
};

// =====================================================================================================================
// planos (mesma câmera; colados pelo limite de camadas)
// =====================================================================================================================
const ATM = { poeira: 14, seed: 33, de: A3 };
// o calendário com CAL_DW px de tela na câmera do close (o projeto é 845 × 1187)
const calendarioL = () => Hw(<Calendario />, CAL_P, D_CAL, (CAL_DW * (D_CAL - CAL_Z)) / F, (CAL_DW * (1187 / 845) * (D_CAL - CAL_Z)) / F, 845, 1187,
  { from: T_CAL - 0.02, to: T_SAI_CAL + 0.4 });
const placa = () => Hw(<PlacaV />, PLACA_P, D_PLACA, pw(REP, PLACA_PW, D_PLACA), pw(REP, (PLACA_PW * 330) / 640, D_PLACA), 640, 330,
  { from: T_PLACA - 0.02, to: T_SAI_PLACA + 0.4, sharp: false });
const folha = () => Hz(<FolhaEXM />, DOC_P, D_DOC, 800, 470, Z_DOC, { from: T_DOC - 0.02, to: T_SAI_DOC + 0.35 });
const A_POSES: [number, string][] = [[T_POE, "a-explica.png"], [T_PRA, "a-encara.png"]];
const sA: Shot = {
  a: A3, b: T_AB, fade: 0, hits: [], focus: foco, cam: cam3, atmos: ATM,
  layers: [FONT, ...fundo(), govPlaca(), fLinha, fErgue(T_ERGUE), volanteBalcao(T_POE, T_P8), tubo(false, { mv: (tt) => ({ o: clamp(lin(tt, A3 + 0.15, A3 + 0.6)) }) }),
    aVolante(T_AENTRA, T_POE, false, aEntra),
    pessoa("a-explica", AX, AY, D_CH, APH, { from: T_POE, swap: A_POSES }),
    calendarioL(), placa()],
};
const sB: Shot = {
  a: T_AB, b: T_BC, fade: 0, hits: [T_PRESSA], focus: foco, cam: cam3, atmos: ATM,
  layers: [FONT, ...fundo(), govPlaca(), fErgue(T_ERGUE), volanteBalcao(T_POE, T_P8), tubo(true),
    pessoa("a-explica", AX, AY, D_CH, APH, { swap: A_POSES }), placa(), folha()],
};
const sC: Shot = {
  a: T_BC, b: T_CD, fade: 0, hits: [T_DIZER], focus: foco, cam: cam3, atmos: ATM,
  layers: [FONT, ...fundo(), govPlaca(), fErgue(T_ERGUE), tubo(false), caixa(), placa(),
    aVolante(T_P8, F_DIZER, false, mvW(D_CH, (tt) => ({ dy: -Math.sin(Math.PI * lin(tt, T_ANTIGA, T_ANTIGA + 0.25)) * 30 }))),
    pessoa("a-aponta", AX, AY, D_CH, APH, { from: F_DIZER, flip: true })],
};
const camC: Key[] = cam3;
const sD: Shot = {
  a: T_CD, b: T_DE, fade: 0, hits: [], focus: foco, cam: cam3, atmos: ATM, tone: "url(#ch3D)",
  layers: [filtroL("ch3D", camC, (tt) => sino(tt, T_P9 - 0.08, T_P9 + 0.15, T_P9 + 0.45, 46)), FONT, ...fundo(), fErgue(T_ERGUE), tubo(false), caixa(), porta(),
    pessoa("a-aponta", AX, AY, D_CH, APH, { flip: true, swap: [[T_P9 + 0.2, "a-encara.png"], [T_VERDADE, "a-explica.png"], [T_DEFENDO, "a-encara.png"]], mv: aceno(T_VERDADE) }),
    pessoa("c3-c-serio", CX, CY, D_CH, CPH, {})],
};
const sE: Shot = {
  a: T_DE, b: FIM3, fade: 0, hits: [T_FECHOU, T_CANETA], focus: foco, cam: cam3, atmos: ATM, tone: "url(#ch3E)",
  layers: [filtroL("ch3E", camC, (tt) => sino(tt, T_SO, T_SO + 0.3, T_SO + 0.6, 40)), FONT, ...fundo(), fErgue(T_ERGUE), tubo(false), porta(), pilha(), papeis(), portal(),
    pessoa("c3-c-serio", CX, CY, D_CH, CPH, { to: T_SO + 0.22 })],
};

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE];
// para a sonda de conferência (o filme não usa)
export const SONDA = { CAIXA: P(272, 650, D_CX), PORTA: P(PORTA_X, PORTA_Y - PORTA_PH / 2, D_CH - 0.02), PILHA: P(PILHA_X, 788 - PILHA_PH / 2, D_PILHA), cam3, CAL_P, F_ROSTO, STAMP, VOL, A_ROSTO, C_ROSTO, PLACA_P, DOC_P, PAP_C, PORT_C, PORT_HP, SOCO_B,
  C_BAL, C_F, C_ENV, C_DOC, C_ST, C_CX, C_C, C_AC, C_PT, C_PI, C_PA };
