// Capítulo 3 do Short da despachante (The Economics Of, terça 15/12/2026): T2 → T3 (fim da janela + conta + veredito).
// A · o centro de triagem (triagem-v, fatias nítidas: o 1º quadro é a janela do mostrador do cap. 2). Câmera parada em
//     [0, 0] e ninguém por 0,3 s; as caixas correm na esteira; a câmera empurra até o painel de partidas pendurado sob a
//     porta de saída. «Twenty minutes to spare»: «20 MIN» (câmera parada); na barra do painel a janela âmbar de 20 min e,
//     em «fifty», o bloco vermelho do caminhão atrasado passando da janela. «Miss that run»: a barra esvazia e fica
//     vermelha; a câmera recua e o dono (você) entra pela direita, mão no rosto; pela porta decola um cargueiro sem
//     marca. «Eighteen thousand extra»: a fatura bate («ANOTHER AIRLINE FLIES THAT RUN» + «+$18,000»), o centro escurece
//     atrás e ele lê a cópia dele. «Ten in, eighteen out»: as duas colunas. «eight»: impacto, carimbo «−$8,000», o quadro
//     congela e perde a cor (os números não), letra miúda «vs. flying home empty».
// B · a sala (dispatch-v): puxada para fora do relógio de pulso. O quadro congelado do centro encolhe num círculo
//     (íris com aro de relógio) até o mostrador no pulso dela (op-relogio, no lugar do quadro 0), e volta a ter cor.
//     «You don't fire her»: «FIRE HER?» volta em FIRE_HER e é riscado; «breakfast»: impacto, vira «BUY HER BREAKFAST»,
//     o café e o saco de papel deslizam pela mesa, ela (op-sorriso) olha de lado com meio sorriso. A vidraça do meio
//     vira amanhecer (a doca) e a câmera mergulha nela: em T3 a janela do doca-v enche o quadro.
import React from "react";
import { Freeze, Img, staticFile } from "remotion";
import { ShotView, camAt, FRAME } from "../quempaga/motor";
import type { Key, Layer, Shot } from "../quempaga/motor";
import { F, K, medidas, mergulhoJanela, outC, clamp } from "../quempaga/kit";
import { cena, fatias, nitido, Wc, Pg, H, useNow, lin, janelaL, FONT } from "../quempaga/camadas";
import type { V2 } from "../quempaga/camadas";
import { Hw, Hz, pw, mvW, ponto } from "../quempaga/pix-pecas";
import { t, fim } from "./base";
import { T2, T3, SALA, OP0, FIRE_HER } from "./sala";
import { DOCA, JANELA_DOCA } from "./eo4";
import { COR } from "./pecas";
import type { NumDef } from "./pecas";
import MED3 from "./medidas-cap3.json";

medidas(MED3);

// ---------- tempos (todos da voz) ----------
const A = T2;                                            // o mostrador do cap. 2 enche o quadro
const T_HUB = t("janela", "hub", 2);                     // «The hub won't wait»
const F_WAIT = fim("janela", "wait");
const T_TWENTY = t("janela", "twenty");
const T_FIFTY = t("janela", "fifty", 2);                 // «Not fifty»
const T_MISS = t("conta-a", "miss");
const F_RUN = fim("conta-a", "run");
const F_IT = fim("conta-a", "it");
const T_18 = t("conta-a", "eighteen");                     // «Eighteen thousand extra»: a fatura bate
const T_TEN = t("conta-a", "ten");
const T_18B = t("conta-a", "eighteen", 2);                 // «eighteen out»
const T_EIGHT = t("conta-b", "eight");                     // impacto
const F_POORER = fim("conta-b", "poorer");
const T_FIRE = t("veredito", "fire");
const F_HER = fim("veredito", "her");
const T_BREAK = t("veredito", "breakfast");              // impacto
const fr = (s: number) => Math.round(s * 30) / 30;       // no quadro exato
const A_SALA = fr(F_POORER + 0.28);                      // corte para a íris (pausa entre «poorer.» e «You»)
const P_FIM = fr(T_FIRE - 0.03);                         // a puxada pousa antes de «FIRE HER?» voltar
const DIVE = fr(T3 - 0.45);                              // começo do mergulho na vidraça
const SAI_PAPEL = fr(T_TEN - 0.2);                       // a fatura sai antes das colunas

// ======================================================================= A · o centro de triagem
const TRI = cena("triagem-v", [40, 31.23, 19.98, 12.24, 6], 1024, 1536);
// pintura (1024 × 1536): porta de saída (moldura vermelha) vão x 488–772 y 108–328 (p0); esteira grande da esquerda
// (p3), base das caixas em y ≈ 920 − 0,5·x de x −80 a 560; mezanino (p4) de y ≈ 1200 para baixo.
// enquadramentos: [cx, cy, z] (o confere.ts acusa borda; o resto foi medido com naTela)
type Cam = [number, number, number];
const F0: Cam = [0, 0, 0];
const F2: Cam = [60, -90, 1.6];          // o painel sob a porta, «20 MIN» embaixo dele
const F3A: Cam = [0, 20, 0];             // largo: porta em cima, o dono à direita embaixo
const F3: Cam = [0, 40, 0.3];            // os números (câmera parada de T_18 até o corte)
const KT = (tt: number, c: Cam, e?: Key[5]): Key => K(tt, [c[0], c[1]], c[2], 0, e);
const camA: Key[] = [
  KT(A, F0), KT(A + 0.3, F0, "l"),                 // 0,3 s parada, ninguém
  KT(fr(F_WAIT + 0.1), F2, "io"),                  // «The hub won't wait»: empurra até o painel
  KT(fr(T_MISS + 0.04), F2, "l"),                  // «20 MIN» parado
  KT(fr(T_MISS + 0.6), F3A, "io"),                 // «Miss that run»: recua, o dono entra
  KT(fr(F_IT - 0.05), F3, "io"),                   // a decolagem: deriva lenta até o quadro dos números
  KT(T_EIGHT, F3, "l"),
];

// ---------- o painel de partidas (com a barra da folga) sob a porta de saída ----------
const D_PAINEL = 19.5;
const PAINEL_C: V2 = Wc(TRI, 630, 440, D_PAINEL);
const BALOO: React.CSSProperties = { fontFamily: "Baloo", fontWeight: 800, whiteSpace: "nowrap", lineHeight: 1 };
const Painel: React.FC = () => {
  const now = useNow();
  const tarde = outC(lin(now, T_FIFTY, T_FIFTY + 0.4));               // o bloco vermelho do caminhão atrasado (0 → 50 min)
  const seca = outC(lin(now, T_MISS, T_MISS + 0.32));                  // a janela âmbar esvazia
  const perdeu = now >= T_MISS + 0.2;
  const pisca = !perdeu && now >= T_HUB && Math.floor((now - T_HUB) * 2.5) % 2 === 0;
  const linha = (hora: string, voo: string, st: string, alvo = false): React.ReactNode => (
    <div style={{ display: "flex", alignItems: "center", height: 58, padding: "0 22px", gap: 26, fontSize: 34, letterSpacing: 2,
      background: alvo ? (perdeu ? "#B5161C" : "#F2B33D") : "transparent", color: alvo ? (perdeu ? "#FFE9E0" : "#1B1206") : "#F7C96A", borderRadius: 6 }}>
      <span style={{ width: 104 }}>{hora}</span><span style={{ flex: 1 }}>{voo}</span>
      <span style={{ opacity: alvo && pisca ? 0.35 : 1 }}>{st}</span>
    </div>
  );
  const W = 640, J = W * (20 / 50);                                    // a barra = 50 min; a janela âmbar = os 20 de folga
  return (
    <div style={{ ...BALOO, width: 760, height: 380, position: "relative", boxSizing: "border-box", padding: "16px 20px", background: "#0B1626",
      border: "6px solid #2B3B52", borderRadius: 14, boxShadow: "inset 0 0 0 3px #05090F" }}>
      <div style={{ fontSize: 28, color: "#8FB6E8", letterSpacing: 6, padding: "4px 22px 10px" }}>DEPARTURES · PACKAGE HUB</div>
      {linha("01:50", "NORVA CARGO", "ON TIME")}
      {linha("02:10", "NIGHT RUN 418", perdeu ? "MISSED" : "CLOSING", true)}
      {linha("02:25", "PELTRA AIR", "ON TIME")}
      <div style={{ position: "absolute", left: 40, top: 282, width: W, height: 56, background: perdeu ? "#4A0A0E" : "#1C2638", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: 56, width: J * (1 - seca), background: "#F2B33D" }} />
        <div style={{ position: "absolute", left: 0, top: 10, height: 36, width: W * tarde, opacity: now >= T_FIFTY ? 0.92 : 0,
          background: "repeating-linear-gradient(135deg, #E0262C 0 18px, #A0141A 18px 36px)", borderRadius: 4 }} />
        <div style={{ position: "absolute", left: J - 3, top: 0, width: 6, height: 56, background: "#FFF6DC" }} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 250, fontSize: 24, color: "#F7C96A", letterSpacing: 3 }}>TIME TO SPARE</div>
      <div style={{ position: "absolute", left: 40 + W * 0.98 - 150, top: 344, width: 150, textAlign: "right", fontSize: 24, color: "#FF6A6A", letterSpacing: 2,
        opacity: clamp((now - T_FIFTY - 0.3) / 0.15) }}>LATE +50</div>
    </div>
  );
};
// o painel desce do teto depois dos 0,3 s parados (o 1º quadro é a pintura pura, como na janela do mostrador do cap. 2)
const painel: Layer = { ...Hw(<Painel />, PAINEL_C, D_PAINEL, pw(TRI, 380, D_PAINEL), pw(TRI, 190, D_PAINEL), 760, 380), from: A + 0.3,
  // sai com a fatura, antes das colunas «IN/OUT»: o texto do painel competia com elas (crítico de fora, 15/12)
  mv: mvW(D_PAINEL, (tt) => ({ dy: -(1 - outC(lin(tt, A + 0.3, A + 0.62))) * pw(TRI, 640, D_PAINEL), o: 1 - lin(tt, SAI_PAPEL, T_TEN - 0.04) })) };

// ---------- as caixas correndo na esteira grande (uma camada do tamanho da pintura, na profundidade da esteira) ----------
// a esteira anda só fora dos números: rápida na abertura e na decolagem, parada no «20 MIN» e na conta
const D_ESTEIRA = 12.2;
const GATE: [number, number][] = [[A + 0.3, 0], [A + 0.45, 1], [F_WAIT - 0.05, 1], [F_WAIT + 0.3, 0], [fr(T_MISS + 0.45), 0], [fr(T_MISS + 0.75), 1], [F_IT - 0.35, 1], [F_IT - 0.05, 0]];
const gate = (tt: number) => {
  if (tt <= GATE[0][0]) return GATE[0][1];
  for (let i = 1; i < GATE.length; i++) if (tt < GATE[i][0]) { const [a, va] = GATE[i - 1], [b, vb] = GATE[i]; return va + (vb - va) * (tt - a) / (b - a); }
  return GATE[GATE.length - 1][1];
};
const andou = (tt: number) => { let s = 0; const n = 120; for (let i = 0; i < n; i++) { const u = A + (tt - A) * (i + 0.5) / n; s += gate(u) * (tt - A) / n; } return Math.max(0, s); };
const Caixas: React.FC = () => {
  const now = useNow(), s = andou(now) * 300, X0 = -90, X1 = 560, L = X1 - X0;
  return (
    <svg width={1024} height={1536} viewBox="0 0 1024 1536" style={{ overflow: "visible" }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = X0 + ((i * 112 + s) % L), k = 1 - 0.55 * (x - X0) / L, w = 78 * k, h = 50 * k, y = 920 - 0.5 * x;
        const o = clamp((x - X0) / 50) * clamp((X1 - x) / 70) * clamp((now - A - 0.3) / 0.3);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(-26)`} opacity={o}>
            <rect x={-w / 2} y={-h} width={w} height={h} rx={3} fill="#C98B4B" stroke="#3B2410" strokeWidth={2.5} />
            <rect x={-w / 2} y={-h} width={w} height={h * 0.28} fill="#E0A766" stroke="#3B2410" strokeWidth={2} />
            <rect x={-w * 0.07} y={-h} width={w * 0.14} height={h} fill="#E9D3A8" opacity={0.8} />
          </g>
        );
      })}
    </svg>
  );
};
const caixas: Layer = { ...Hw(<Caixas />, Wc(TRI, 512, 768, D_ESTEIRA), D_ESTEIRA, pw(TRI, 1024, D_ESTEIRA), pw(TRI, 1536, D_ESTEIRA), 1024, 1536), from: A + 0.3 };

// ---------- pela porta de saída: um cargueiro sem marca decola (recortado no vão da porta) ----------
const D_PORTA = 39.5;
const VAO = { x0: 488, y0: 108, x1: 772, y1: 328 };
const T_DEC0 = fr(F_RUN + 0.1), T_DEC1 = fr(F_IT - 0.3);
const Decolagem: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const now = useNow(), u = lin(now, T_DEC0, T_DEC1), a = Math.pow(u, 1.35), sobe = Math.pow(clamp((u - 0.32) / 0.68), 1.5);
  const pl = w * 0.78, x = -pl * 0.95 + (w + pl * 1.2) * a, y = h * 0.74 - h * 1.15 * sobe, esc = 1 - 0.22 * sobe;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <Img src={staticFile(`${FRAME.dir}eo3-aviao.png`)} maxRetries={10}
        style={{ position: "absolute", left: x, top: y - (pl * 362 / 1470) / 2, width: pl, transform: `scale(${-esc}, ${esc}) rotate(${4 * sobe}deg)`, transformOrigin: "50% 50%" }} />
    </div>
  );
};
const decolagem: Layer = {
  ...H((w, hh) => <Decolagem w={w} h={hh} />, ...Wc(TRI, (VAO.x0 + VAO.x1) / 2, (VAO.y0 + VAO.y1) / 2, D_PORTA), D_PORTA,
    pw(TRI, VAO.x1 - VAO.x0, D_PORTA), pw(TRI, VAO.y1 - VAO.y0, D_PORTA)),
  from: T_DEC0, to: T_DEC1 + 0.05,
};

// ---------- o dono (você): entra pela direita no recuo, mão no rosto; lê a fatura; no impacto, mão no rosto de novo ----------
// em F3 a cabeça dele fica em y ≈ 1040 de tela (abaixo de todos os números + 60 px) e o corpo sai pela beirada de baixo
const D_DONO = 4.5;
const DONO: { x: number; yF: number; hw: number } = { x: 151, yF: 620, hw: 546 };
const T_ENTRA = fr(T_MISS + 0.08);
const entraDono = mvW(D_DONO, (tt) => ({ dx: (1 - outC(lin(tt, T_ENTRA, T_ENTRA + 0.5))) * 260, rot: 0.7 * Math.sin(tt * 2.4) * lin(tt, T_ENTRA + 0.5, T_ENTRA + 0.9) * (1 - lin(tt, T_18 - 0.35, T_18 - 0.1)) }));
const dono = (src: string, extra: Partial<Layer>): Layer => Pg(src, DONO.x, DONO.yF, D_DONO, DONO.hw, { life: 0, shadow: false, sharp: true, ...extra });

// ---------- a fatura (papel no mundo; o texto vai em NUMS) ----------
const D_PAPEL = 3;
const PAPEL_TELA = { x: 380, y: 640, w: 660, h: 560 };
const PAPEL_P = ponto(F3, D_PAPEL, PAPEL_TELA.x / 1080, PAPEL_TELA.y / 1920);
const Fatura: React.FC = () => (
  <div style={{ width: PAPEL_TELA.w, height: PAPEL_TELA.h, boxSizing: "border-box", background: "#F6F0E2", borderRadius: 6, padding: "30px 36px", position: "relative",
    boxShadow: "0 0 0 3px #3A1E0E, 14px 18px 0 rgba(20,10,4,.55)" }}>
    <div style={{ ...BALOO, fontSize: 40, color: "#3A1E0E", letterSpacing: 8 }}>INVOICE</div>
    <div style={{ ...BALOO, fontSize: 20, color: "#8A7458", letterSpacing: 3, marginTop: 10 }}>CHARTER · REPLACEMENT CARRIER · NIGHT RUN 418</div>
    <div style={{ position: "absolute", left: 36, right: 36, top: 118, height: 4, background: "#3A1E0E" }} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 36, width: 300 - i * 60, top: 505 + i * 16, height: 7, borderRadius: 4, background: "#D8CDB6" }} />)}
  </div>
);
const papel: Layer = {
  ...Hz(<Fatura />, PAPEL_P, D_PAPEL, PAPEL_TELA.w, PAPEL_TELA.h, F3[2]),
  from: fr(T_18 - 0.17), to: SAI_PAPEL + 0.2,
  mv: mvW(D_PAPEL, (tt) => {
    const k = 1 - outC(lin(tt, T_18 - 0.17, T_18)), s = Math.pow(lin(tt, SAI_PAPEL, SAI_PAPEL + 0.2), 2);
    const z = (D_PAPEL - F3[2]) / F;   // px de tela → mundo
    return { dy: (-1100 * k + 1500 * s) * z, dx: (-200 * s) * z, rot: -3 - 12 * k - 18 * s };
  }),
};

// ---------- o véu: o centro escurece atrás dos números (o dono fica na frente) ----------
const D_VEU = 5;
const veu: Layer = { ...H((w, hh) => <div style={{ width: w, height: hh, background: "#060A12" }} />, F3[0], F3[1], D_VEU, 640, 1100), from: fr(T_18 - 0.2),
  mv: (tt) => ({ o: 0.52 * outC(lin(tt, T_18 - 0.2, T_18 + 0.05)) }) };

// ---------- os planos do centro ----------
const baseTri = (): Layer[] => [FONT, ...nitido(fatias(TRI)), caixas, painel];
const sTri: Shot = {
  a: A, b: T_EIGHT, fade: 0, focus: 10, cam: camA, atmos: { poeira: 10, seed: 31, de: A + 0.3 },
  layers: [...baseTri(), decolagem, veu, papel,
    dono("char-owner-3", { from: T_ENTRA, to: T_18, mv: entraDono }),
    dono("char-owner-2", { from: T_18 })],
};
// o quadro congelado: relógio parado em T_EIGHT (as camadas HTML no Freeze), sem cor, impacto em «eight»
const QF = Math.round(T_EIGHT * 30);
const congela = (L: Layer): Layer => (L.html ? { ...L, html: <Freeze frame={QF}>{L.html}</Freeze> } : L);
const TOM_FRIO = "grayscale(1) brightness(0.8) contrast(1.06)";
const camF: Key[] = [KT(T_EIGHT, F3), KT(A_SALA, F3, "l")];
const sFrio: Shot = {
  a: T_EIGHT, b: A_SALA, fade: 0, focus: 10, cam: camF, tone: TOM_FRIO, hits: [T_EIGHT], clock: () => T_EIGHT,
  atmos: { poeira: 10, seed: 31 },
  layers: [...baseTri(), veu, dono("char-owner-3", {})].map(congela),
};

// ======================================================================= B · a sala
// a despachante no lugar do quadro 0 (OP0: pé em (600, 1330) da pintura, d = 6, 860 px de pintura de altura)
const D_OPR = OP0.d;
const CS: Cam = [-90, -140, 0.5];        // ela à direita, a mesa à esquerda, a vidraça do meio atrás dos carimbos
// o relógio no pulso esquerdo dela em op-relogio: (0,628; 0,293) da imagem (o mostrador visto de lado no desenho)
const W_REL = (() => { const a = 522 / 1473, w = OP0.hw * a; return [OP0.x - w / 2 + 0.628 * w, OP0.yF - OP0.hw + 0.293 * OP0.hw] as V2; })();
const D_MOS = D_OPR - 0.02;              // o mostrador, logo à frente dela
const Z_MOS0 = D_MOS - 0.9;              // a câmera começa a 0,9 do mostrador
const camS: Key[] = [
  K(A_SALA, W_REL, Z_MOS0, 0),
  KT(P_FIM, CS, "o"),
  KT(DIVE, CS, "l"),
];
// a vidraça do meio (montantes na p1): a mesma janela do amanhecer que o cap. 4 usa na volta (JANELA_DOCA do eo4)
const D_VID = JANELA_DOCA.d;
const VID_C: V2 = Wc(SALA, JANELA_DOCA.px[0], JANELA_DOCA.px[1], D_VID);
const VID_HP = (JANELA_DOCA.ph * SALA.h) / SALA.H;  // altura em px de tela com a câmera em z = 0
const camMerg = mergulhoJanela(DIVE, T3, [CS[0], CS[1]], CS[2], VID_C, D_VID, VID_HP, 10).slice(1);
const camSala: Key[] = [...camS, ...camMerg];

// íris: o quadro congelado do centro dentro de um círculo com aro de relógio. No começo o círculo de conteúdo circunscreve
// o quadro (diagonal 2203 px) e mostra exatamente o último quadro do plano congelado; encolhe até o mostrador do pulso.
const DL = 400, ARO = 22, DC = DL - 2 * ARO, D_REF = 2212;
const D_REAL = 40;                         // o mostrador no pulso, em px de tela, com a câmera em CS
const SFRIO_SEM_TOM: Shot = { ...sFrio, tone: undefined, hits: undefined };
// o encolhimento do mostrador vai um pouco atrás da câmera (que sai rápida, curva "o"): ~5 quadros de círculo visível
// encolhendo de 1400 a 200 px, depois assenta no pulso
const encolhe = (tt: number) => 1 - Math.pow(1 - lin(tt, A_SALA, P_FIM), 2);
const Mostrador: React.FC = () => {
  const now = useNow();
  const g = 1 - lin(now, A_SALA + 0.12, P_FIM);                        // a cor volta enquanto encolhe
  const vira = lin(now, P_FIM - 0.12, P_FIM + 0.08);                   // no fim, o centro vira o mostrador do relógio
  const kf = DC / D_REF;
  return (
    <div style={{ width: DL, height: DL, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "linear-gradient(140deg, #FFE9A8, #C8962E 40%, #8A5A14 70%, #F0CE6E)" }} />
      <div style={{ position: "absolute", left: ARO, top: ARO, width: DC, height: DC, borderRadius: "50%", overflow: "hidden", background: "#0E1C2E" }}>
        {vira < 1 ? (
          <div style={{ position: "absolute", left: DC / 2 - 540 * kf, top: DC / 2 - 960 * kf, width: 1080, height: 1920, transform: `scale(${kf})`, transformOrigin: "0 0",
            opacity: 1 - vira, filter: g > 0.01 ? `grayscale(${g}) brightness(${1 - 0.2 * g}) contrast(${1 + 0.06 * g})` : undefined }}>
            <Freeze frame={Math.round(A_SALA * 30)}><ShotView S={SFRIO_SEM_TOM} t={A_SALA} /></Freeze>
          </div>
        ) : null}
        <svg width={DC} height={DC} viewBox="-50 -50 100 100" style={{ position: "absolute", inset: 0, opacity: vira }}>
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-1.6} y={-44} width={3.2} height={i % 3 ? 6 : 10} fill="#F2D27A" transform={`rotate(${i * 30})`} />)}
          <rect x={-2.2} y={-26} width={4.4} height={28} rx={2} fill="#FFF6DC" transform="rotate(62)" />
          <rect x={-1.6} y={-36} width={3.2} height={38} rx={1.6} fill="#FFF6DC" transform="rotate(-8)" />
          <circle r={4} fill="#F2B33D" />
        </svg>
      </div>
    </div>
  );
};
// escala do mostrador: o diâmetro na tela vai de D_REF·DL/DC (o círculo de conteúdo = D_REF) a D_REAL, em progressão
// geométrica com a mesma curva da câmera
const D_INI = (D_REF * DL) / DC;
const mostrador: Layer = {
  ...H(() => <Mostrador />, W_REL[0], W_REL[1], D_MOS, (DL * D_MOS) / F, (DL * D_MOS) / F),
  from: A_SALA, to: T_BREAK,
  mv: (tt) => {
    const u = encolhe(tt), z = camAt(camSala, tt)[3], alvo = D_INI * Math.pow(D_REAL / D_INI, u);
    return { s: alvo / (DL * D_MOS / (D_MOS - z)) };
  },
};

// a despachante: op-relogio na puxada e no «FIRE HER?»; no impacto de «breakfast», op-sorriso espelhada (olha para o café)
// (parada: do «FIRE HER?» até o mergulho há carimbo na tela; a troca de pose é no impacto)
const despachante = (src: string, extra: Partial<Layer>): Layer => Pg(src, OP0.x, OP0.yF, D_OPR, OP0.hw, { sharp: true, life: 0, ...extra });
// o café e o saco de papel deslizam pela mesa (tampo na p2) e param no canto da frente em «breakfast»
const D_CAFE = 11.4;
const CAFE_PE = Wc(SALA, 238, 694, D_CAFE);
const CAFE_HW = pw(SALA, 112, D_CAFE);
const cafe: Layer = Pg("eo3-cafe", CAFE_PE[0], CAFE_PE[1], D_CAFE, CAFE_HW, {
  life: 0, shadow: true, from: fr(T_BREAK - 0.45),
  mv: mvW(D_CAFE, (tt) => ({ dx: -(1 - outC(lin(tt, T_BREAK - 0.45, T_BREAK))) * pw(SALA, 300, D_CAFE) })),
});
// a vidraça do meio vira amanhecer (a doca, sem ninguém: o cap. 4 abre nela com a câmera em [0, 0])
const amanhecer: Layer = {
  ...janelaL(DOCA, [], VID_C[0], VID_C[1], D_VID, VID_HP, JANELA_DOCA.a, { moldura: "nenhuma" }),
  from: fr(DIVE - 0.1), mv: (tt) => ({ o: outC(lin(tt, DIVE - 0.1, DIVE + 0.15)) }),
};
const sSala: Shot = {
  a: A_SALA, b: T3, fade: 0, cam: camSala, hits: [T_BREAK],
  focus: (tt) => (tt < DIVE ? D_OPR : D_OPR + (D_VID - D_OPR) * outC(lin(tt, DIVE, T3 - 0.08))),
  atmos: { poeira: 8, seed: 33, de: P_FIM },
  // a p2 sai em T3 − 0,13 s: dali em diante o quadro só vê a parte transparente dela (medido no alfa da fatia), mas a
  // câmera colada mostraria a beirada de cima do retângulo (o confere.ts acusa a beirada inteira)
  layers: [FONT, ...fatias(SALA).map((L) => (L.fatia?.i === 2 ? { ...L, to: fr(T3 - 0.13) } : L)), amanhecer, cafe,
    despachante("op-relogio", { to: T_BREAK }),
    despachante("op-sorriso", { from: T_BREAK, flip: true }),
    mostrador],
};

export const SHOTS: Shot[] = [sTri, sFrio, sSala];

// ======================================================================= números e carimbos (px de tela, por cima do filme)
// «20 MIN» embaixo do painel (F2); a fatura, as colunas e o «−$8,000» em F3, todos acima de y ≈ 980 (o dono começa em 1040)
const C20 = 700;            // centro do painel em F2 (x 384–1031, y 290–614)
export const NUMS: NumDef[] = [
  { id: "eo3-20min", plano: "triagem", tipo: "numero", t0: T_TWENTY, corte: fr(T_MISS + 0.02), txt: "20 MIN", s: 170, x: C20, y: 612, ancora: "centro",
    apoio: { txt: "TO SPARE", s: 64, dy: 168 } },
  // a fatura: só a linha do acréscimo
  { id: "eo3-fatura-a", plano: "triagem", tipo: "numero", t0: fr(T_18 + 0.18), corte: SAI_PAPEL, txt: "ANOTHER AIRLINE", s: 62, x: PAPEL_TELA.x, y: 520, ancora: "centro", cor: COR.marrom, impacto: false },
  { id: "eo3-fatura-b", plano: "triagem", tipo: "numero", t0: fr(T_18 + 0.18), corte: SAI_PAPEL, txt: "FLIES THAT RUN", s: 62, x: PAPEL_TELA.x, y: 594, ancora: "centro", cor: COR.marrom, impacto: false },
  { id: "eo3-fatura-v", plano: "triagem", tipo: "numero", t0: fr(T_18 + 0.3), corte: SAI_PAPEL, txt: "+$18,000", s: 150, x: PAPEL_TELA.x, y: 690, ancora: "centro", cor: COR.vermelho },
  // as duas colunas
  { id: "eo3-in", plano: "triagem", tipo: "numero", t0: T_TEN, corte: A_SALA, txt: "IN", s: 74, x: 270, y: 352, ancora: "centro", impacto: false },
  { id: "eo3-in-v", plano: "triagem", tipo: "numero", t0: T_TEN, corte: A_SALA, txt: "+$10,000", s: 90, x: 270, y: 440, ancora: "centro", cor: COR.verde },
  { id: "eo3-out", plano: "triagem", tipo: "numero", t0: T_18B, corte: A_SALA, txt: "OUT", s: 74, x: 810, y: 352, ancora: "centro", impacto: false },
  { id: "eo3-out-v", plano: "triagem", tipo: "numero", t0: T_18B, corte: A_SALA, txt: "−$18,000", s: 90, x: 810, y: 440, ancora: "centro", cor: COR.vermelho },
  // o resultado, com impacto em «eight»; a letra miúda logo depois
  { id: "eo3-menos8", plano: "triagem", tipo: "carimbo", t0: T_EIGHT, corte: A_SALA, txt: "−$8,000", s: 160, x: 540, y: 700, rot: -6 },
  { id: "eo3-miuda", plano: "triagem", tipo: "numero", t0: fr(T_EIGHT + 0.27), corte: A_SALA, txt: "vs. flying home empty", s: 48, x: 540, y: 842, ancora: "centro", impacto: false },
  // o veredito: «FIRE HER?» volta no mesmo lugar, é riscado e vira «BUY HER BREAKFAST»
  { id: "eo3-fire", plano: "sala", tipo: "carimbo", t0: T_FIRE, corte: T_BREAK, txt: "FIRE HER?", s: FIRE_HER.s, x: FIRE_HER.x, y: FIRE_HER.y, rot: FIRE_HER.rot },
  { id: "eo3-risco", plano: "sala", tipo: "carimbo", t0: fr(F_HER - 0.03), corte: T_BREAK, txt: "", s: 150, x: FIRE_HER.x, y: FIRE_HER.y + 6, rot: FIRE_HER.rot + 3, cor: "#1E0F06", pad: [410, -40] },
  { id: "eo3-cafe", plano: "sala", tipo: "carimbo", t0: T_BREAK, corte: fr(DIVE + 2 / 30), txt: "BUY HER BREAKFAST", s: 90, x: FIRE_HER.x, y: FIRE_HER.y, rot: FIRE_HER.rot, cor: COR.verde },
];

export const CLARAO: number[] = [T_EIGHT, T_BREAK];

