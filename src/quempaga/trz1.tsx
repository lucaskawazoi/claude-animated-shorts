import { t, fim, SEC } from "./trz-base";
// Capítulo 1 de «O 13º e o governo» (QP1812 v4, Quem Paga?, em pé, 0 → SEC.p1.end = 11,249 s): p1 (linha 1 do plano.md).
// Um plano contínuo na cen-rua-bairro (quente), mais a cópia dele sem atmosfera para o mergulho:
// - quadro 0 já andando: F (o governo, f-comemora) em cima de um caixote, punhos para cima nos dois paus da faixa verde «IR ZERO
//   NO 13º! / ATÉ R$ 5 MIL» (por código), confete de papel caindo; rosto grande; a câmera empurra devagar. 0,50: rajada de
//   confete dos punhos. «tirou»: a câmera recua (F inteiro no caixote, a faixa). «Imposto»: «IR ZERO» pulsa; «13º»: o 13º pulsa;
//   3,22 (pausa): 2ª rajada. «quem ganha»: a câmera vai à 2ª linha e ao rosto; «cinco»: a caneta vermelha sublinha «R$ 5 MIL».
// - «E a segunda»: chicote com borrão para baixo e à direita, até E (o motoboy) com os dois envelopes no peito (papel por código):
//   «1ª PARCELA» gordo, «2ª PARCELA» murcho; «segunda»/«parcela»: o murcho pulsa; «seu»: a câmera chega perto; «menor»: o murcho
//   encolhe com um sopro e a boca de E abre, indignada. «Não é erro»: a câmera abre para E de meio corpo; «RH:»: E no celular
//   (e-celular), os envelopes na mão espalmada, e o cartão «LIGANDO PRO RH».
// - «é o governo»: a câmera abre a fila: a placa «FILA DO 13º» sobre o painel da rua (um telão num poste, que mostra o plenário
//   AO VIVO), faixas de chão amarelas; F desce do caixote (f-pega, com uma nota de R$ 20 por cima da nota verde da imagem) e anda
//   até a frente de E. «frente.» (impacto): a câmera dá um soco para perto, F arranca um pedaço do envelope murcho (o rasgo, e o
//   pedaço na mão dele) e o carimbo «NÃO É ERRO» desce grande e bate no envelope no fim da palavra (pausa de 0,4 s, com o som);
//   b − 0,45 s: mergulho no telão, que enche o quadro no instante 11,249 com o plenário (abertura do capítulo 2, sem gente).
// Impacto: «frente.» 10,339. Efeitos: som/trz1.json.
// LACO: camadas e câmera do quadro 0 (o capítulo 7 termina nele): o plano sA. Fora dele no quadro 0: E (x 720 da pintura),
// o telão (x 600); dentro: F no caixote, a faixa, os paus, o confete (que cai também em tempo negativo).
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela, asp } from "./kit";
import { cena, fatias, useNow, lin, Pf, janelaL, Wc, pxc, FONT } from "./camadas";
import type { V2 } from "./camadas";
import { BALOO, ponto, mira, Hz, Hw, mvW } from "./pix-pecas";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const T_IMP = t("p1", "Imposto"), T_TIROU = t("p1", "tirou"), T_13 = t("p1", "13º"), F_13 = fim("p1", "13º");
const T_QUEM = t("p1", "quem"), T_CINCO = t("p1", "cinco");
const T_E = t("p1", "E"), T_SEG = t("p1", "segunda"), T_PARC = t("p1", "parcela"), T_SEU = t("p1", "seu"), T_MENOR = t("p1", "menor");
const T_MESMO = t("p1", "mesmo"), T_NAO = t("p1", "Não"), T_RH = t("p1", "RH:");
const T_E2 = t("p1", "é", 3), T_FRENTE = t("p1", "frente."), F_FRENTE = fim("p1", "frente."); // «é» 3ª: «E» e «Não é» vêm antes
export const FIM1 = SEC.p1.end;
const T_BURST = [0.5, F_13 + 0.005];           // rajadas de confete (com o som: 0,50 e a pausa depois de «13º»)
const T_DIVE = FIM1 - 0.45;                     // mergulho ancorado no fim do capítulo

// =====================================================================================================================
// cenários e contas
// =====================================================================================================================
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const PLEN = cena("cen-plenario", [40, 38.73, 18.94, 9.07, 6.0], 1024, 1536);
const PXC = pxc(RUA);
type C3 = [number, number, number];
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, em(C, d, x0 + w / 2, y0 + h / 2), d, w, h, C[2], extra);
const mundo = (L: Layer, src: string) => { const xw = (L.x * L.d) / F, yF = (L.y * L.d) / F, hw = (L.h * L.d) / F; return { xw, yF, hw, ww: hw * asp(src) }; };
const noCorpo = (L: Layer, src: string, fx: number, fy: number): V2 => { const m = mundo(L, src), x = L.flip ? 1 - fx : fx; return [m.xw - m.ww / 2 + x * m.ww, m.yF - m.hw + fy * m.hw]; };
const cam = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...mira(p, d, z, fx, fy), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
const pw = (px: number, d: number) => (px * PXC * d) / F;              // px da pintura → mundo, na profundidade d
// câmera com o ponto (px, py) da pintura (na profundidade d) em (fx, fy) do quadro e Z px de tela por px da pintura
const camZ = (px: number, py: number, d: number, Z: number, fx = 0.5, fy = 0.5): C3 => cam(Wc(RUA, px, py, d), d, d * (1 - PXC / Z), fx, fy);

// =====================================================================================================================
// peças comuns (as do dec1.tsx)
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const NOW = useNow(), bx = Math.max(0, b(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${(bx * 0.75).toFixed(1)} ${bx.toFixed(1)}`} />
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
const pulo = (u: number) => (u < 0 ? 0 : u < 0.12 ? 0.55 + 0.53 * outC(u / 0.12) : u < 0.24 ? 1.08 - 0.08 * outC((u - 0.12) / 0.12) : 1);
const bump = (NOW: number, t0: number, k = 0.1) => (NOW < t0 ? 1 : 1 + k * Math.exp(-(NOW - t0) / 0.13) * Math.cos((NOW - t0) * 22));
const ss = (u: number) => { const v = clamp(u); return v * v * (3 - 2 * v); };
const mola = (NOW: number, t0: number, k: number, tau = 0.07) => (NOW < t0 ? 0 : k * (1 - Math.exp(-(NOW - t0) / tau) * Math.cos((NOW - t0) * 20)));
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const Dedao: React.FC<{ x: number; y: number; flip?: boolean; k?: number; rot?: number }> = ({ x, y, flip, k = 1, rot = 0 }) => (
  <svg width={70} height={100} viewBox="0 0 70 100" style={{ position: "absolute", left: x - 35, top: y - 50, transform: `${flip ? "scaleX(-1) " : ""}rotate(${rot}deg) scale(${k})`, overflow: "visible" }}>
    <path d="M10 95 C 4 60, 6 30, 22 12 C 34 0, 52 6, 54 24 C 56 44, 50 70, 46 95 Z" fill="#f2c9a0" stroke="#1a1410" strokeWidth={6} strokeLinejoin="round" />
    <path d="M24 22 C 30 16, 42 16, 44 26" fill="none" stroke="#c9946a" strokeWidth={4} strokeLinecap="round" />
  </svg>
);
const Caneta: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`rotate(30) scale(${k})`}>
    <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
    <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
    <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
  </g>
);

// =====================================================================================================================
// os envelopes de pagamento (papel por código, os do dec1.tsx)
// =====================================================================================================================
const TINTA = "#2a1d12", VERMELHO = "#c81e1e";
const KRAFT1 = "linear-gradient(160deg, #e6c18a 0%, #cf9f60 55%, #b98848 100%)";
const KRAFT2 = "linear-gradient(170deg, #ecd3a6 0%, #dcbb88 60%, #cdab76 100%)";
const JANF = { x: 0.21, y: 0.052, w: 0.58 }, JAN_A = 0.62;
const Nota: React.FC<{ x: number; y: number; w: number; h: number; rot: number; cor: string }> = ({ x, y, w, h, rot, cor }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: cor, border: "4px solid rgba(20,20,30,.55)", borderRadius: 8, transform: `rotate(${rot}deg)`, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: "12%", bottom: "12%", border: "3px solid rgba(255,255,255,.35)", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: "58%", top: "22%", width: "30%", height: "56%", borderRadius: "50%", background: "rgba(255,255,255,.3)" }} />
  </div>
);
const Envelope: React.FC<{ n: 1 | 2; w: number; h: number; lab?: number; notas?: number }> = ({ n, w, h, lab = 1, notas = 0 }) => {
  const gordo = n === 1, jw = JANF.w * w, jh = jw / JAN_A;
  return (
    <div style={{ position: "relative", width: w, height: h, ...BALOO }}>
      {gordo ? (
        <>
          <Nota x={w * 0.1} y={-h * 0.04 * notas - h * 0.16 * (1 - notas)} w={w * 0.52} h={h * 0.3} rot={-9} cor="#5f86b8" />
          <Nota x={w * 0.36} y={-h * 0.06 * notas - h * 0.19 * (1 - notas)} w={w * 0.52} h={h * 0.3} rot={7} cor="#c08046" />
          <Nota x={w * 0.22} y={-h * 0.02 * notas - h * 0.12 * (1 - notas)} w={w * 0.52} h={h * 0.3} rot={-2} cor="#8e8f9a" />
        </>
      ) : null}
      <div style={{ position: "absolute", inset: 0, background: gordo ? KRAFT1 : KRAFT2, border: `7px solid ${TINTA}`, borderRadius: gordo ? w * 0.08 : w * 0.03, boxSizing: "border-box",
        boxShadow: gordo ? "inset -22px -26px 46px rgba(90,50,10,.5), inset 18px 16px 34px rgba(255,240,205,.55), 0 18px 30px rgba(0,0,0,.5)" : "0 8px 14px rgba(0,0,0,.38)" }} />
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <polyline points={`${w * 0.04},${h * 0.02} ${w / 2},${h * (gordo ? 0.34 : 0.24)} ${w * 0.96},${h * 0.02}`} fill="none" stroke={TINTA} strokeOpacity={0.5} strokeWidth={6} strokeLinejoin="round" />
        {gordo ? null : (
          <>
            <path d={`M ${w * 0.08} ${h * 0.72} L ${w * 0.3} ${h * 0.69} L ${w * 0.52} ${h * 0.74}`} fill="none" stroke="#9c7a4c" strokeWidth={4} strokeOpacity={0.6} />
            <path d={`M ${w * 0.6} ${h * 0.12} L ${w * 0.86} ${h * 0.2} L ${w * 0.95} ${h * 0.16}`} fill="none" stroke="#9c7a4c" strokeWidth={4} strokeOpacity={0.6} />
          </>
        )}
      </svg>
      {gordo ? null : (
        <div style={{ position: "absolute", left: JANF.x * w - 6, top: JANF.y * h - 6, width: jw + 12, height: jh + 12, border: `6px solid #6d5a40`, borderRadius: 10, boxSizing: "border-box",
          background: "linear-gradient(135deg, rgba(198,226,238,.96), rgba(150,192,212,.92))", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "-20%", top: "-10%", width: "28%", height: "140%", background: "rgba(255,255,255,.45)", transform: "rotate(18deg)" }} />
        </div>
      )}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: gordo ? h * 0.44 : h * 0.685, bottom: h * 0.045, background: "rgba(250,244,228,.9)", border: `4px solid ${TINTA}`,
        borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA, transform: `scale(${lab})` }}>
        <div style={{ fontSize: w * (gordo ? 0.13 : 0.142), lineHeight: 1.0, whiteSpace: "nowrap" }}>{gordo ? "1ª" : "2ª"} PARCELA</div>
        <div style={{ fontSize: w * (gordo ? 0.3 : 0.25), lineHeight: 0.95, color: gordo ? "#1f5a3a" : "#8a3a1a", whiteSpace: "nowrap" }}>13º</div>
      </div>
    </div>
  );
};
type Pos = { x: number; y: number; w: number; h: number; rot?: number; s?: number; o?: string };
const Em: React.FC<{ p: Pos; children: React.ReactNode }> = ({ p, children }) => (
  <div style={{ position: "absolute", left: p.x, top: p.y, width: p.w, height: p.h, transform: `rotate(${p.rot ?? 0}deg) scale(${p.s ?? 1})`, transformOrigin: p.o ?? "50% 50%" }}>{children}</div>
);
const Sopro: React.FC<{ t0: number }> = ({ t0 }) => {
  const NOW = useNow(), u = (NOW - t0) / 0.4;
  if (u < 0 || u > 1) return null;
  return (
    <svg width={330} height={200} style={{ position: "absolute", left: 0, top: -90, overflow: "visible", opacity: 1 - u }}>
      {[[60, 120, -150], [165, 95, -90], [270, 120, -30]].map(([x, y, a], i) => {
        const r0 = 30 + 60 * u, r1 = r0 + 34, c = Math.cos((a * Math.PI) / 180), sn = Math.sin((a * Math.PI) / 180);
        return <line key={i} x1={x + r0 * c} y1={y + r0 * sn} x2={x + r1 * c} y2={y + r1 * sn} stroke="#3a2a1a" strokeWidth={9} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// =====================================================================================================================
// o elenco na rua (px da pintura; profundidades entre a fatia do chão p3 = 10,63 e a câmera)
// =====================================================================================================================
const D_PROPS = 10.618, D_TV = 10.612, D_F = 10.606, D_E = 10.6, D_DOC = 10.55, D_PED = 10.592, D_ST = 10.45, D_CONF = 10.3;
const PH = 560, X_F0 = 230, Y_F0 = 945, X_F1 = 500, Y_F1 = 1064, X_E = 720, Y_E = 1072;
// F no caixote, punhos nos paus da faixa; dois pulinhos de festa (o confete)
const hop = (tt: number) => T_BURST.reduce((s, b) => s + (tt > b && tt < b + 0.3 ? 9 * Math.sin((Math.PI * (tt - b)) / 0.3) : 0), 0);
const F1 = Pf(RUA, "f-comemora", X_F0, Y_F0, D_F, PH, { life: 1, shadow: true, to: T_E2 - 0.001, mv: mvW(D_F, (tt) => ({ dy: -pw(hop(tt), D_F) })) });
// F desce do caixote e anda até a frente de E (espelhado: olha para ele); em «frente.» um bote curto na direção de E
const fPath = (tt: number): V2 => {
  const u1 = lin(tt, T_E2, T_E2 + 0.32), u2 = lin(tt, T_E2 + 0.32, T_FRENTE - 0.04), DX = X_F1 - X_F0, DY = Y_F1 - Y_F0;
  const bote = tt > T_FRENTE && tt < T_FRENTE + 0.35 ? 10 * Math.sin((Math.PI * (tt - T_FRENTE)) / 0.35) : 0;
  const passo = u2 > 0 && u2 < 1 ? -Math.abs(Math.sin(tt * 15)) * 7 : 0;
  return [0.25 * DX * u1 + 0.75 * DX * ss(u2) + bote, DY * u1 - 55 * Math.sin(Math.PI * u1) + passo];
};
const F2 = Pf(RUA, "f-pega", X_F0, Y_F0, D_F, PH, { flip: true, life: 1, shadow: true, from: T_E2,
  mv: mvW(D_F, (tt) => { const [dx, dy] = fPath(tt); return { dx: pw(dx, D_F), dy: pw(dy, D_F) }; }) });
// E: q-e-holerite com os envelopes no peito; em «RH:» o celular (e-celular), os envelopes na mão espalmada
const balE = mvW(D_E, (tt) => ({ dx: pw(1.6 * Math.sin(tt * 2.1), D_E), dy: pw(1.2 * Math.sin(tt * 3.3 + 1), D_E) }));
const E = Pf(RUA, "q-e-holerite", X_E, Y_E, D_E, PH, { life: 0, shadow: true, swap: [[T_RH, "e-celular.png"]], mv: balE });

// ---------- o par do peito (q-e-holerite): o desenho do dec1 (650 × 876 = 1,6 × px da imagem, ampliado 1,3×) ----------
// um envelope em cada mão (no dec1 o murcho ficava atrás do gordo): as duas etiquetas legíveis e fora da faixa da legenda
const yM = (NOW: number) => 128 + 18 * ss(lin(NOW, T_E - 0.6, T_MESMO + 0.4));
const sM = (NOW: number) => 1 - mola(NOW, T_MENOR, 0.2) - mola(NOW, T_MESMO, 0.06, 0.06);
const hM = (NOW: number) => (NOW > T_MENOR && NOW < T_MENOR + 0.28 ? -50 * Math.sin((Math.PI * (NOW - T_MENOR)) / 0.28) : 0);
const ParPeito: React.FC = () => {
  const NOW = useNow(), treme = NOW > T_SEG && NOW < T_SEG + 0.4 ? 5 * Math.sin((NOW - T_SEG) * 50) * (1 - (NOW - T_SEG) / 0.4) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Em p={{ x: 8, y: 112, w: 330, h: 366, rot: -6 }}><Envelope n={1} w={330} h={366} notas={1} /></Em>
      <Em p={{ x: 352 + treme, y: yM(NOW) + hM(NOW), w: 270, h: 410, rot: 5 + 4 * ss(lin(NOW, T_E - 0.6, T_MESMO + 0.4)) + treme * 0.4, s: sM(NOW), o: "50% 85%" }}>
        <Envelope n={2} w={270} h={410} lab={bump(NOW, T_SEG, 0.1) * bump(NOW, T_PARC, 0.08)} /><Sopro t0={T_MENOR} />
      </Em>
      <Dedao x={22} y={232} k={1.5} rot={-12} /><Dedao x={552} y={300} flip k={1.5} rot={8} />
    </div>
  );
};
const EH = mundo(E, "q-e-holerite");
const PAR_C: V2 = noCorpo(E, "q-e-holerite", 0.59, 0.4775);
const PAR_H = 1.3 * (876 / 1.6 / 1422) * EH.hw, PAR_W = (650 / 876) * PAR_H;
const parPeito = (): Layer => Hw(<ParPeito />, PAR_C, D_DOC, PAR_W, PAR_H, 650, 876, { mv: E.mv, to: T_RH - 0.001 });
// a boca de E abre, indignada, em «menor» (por cima do sorriso pintado da q-e-holerite; o desenho do dec1)
const PELE = "#fde3c3";
const Boca: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW - T_MENOR) * (1 + mola(NOW, T_MESMO, 0.12, 0.05) * Math.exp(-Math.max(0, NOW - T_MESMO) / 0.4));
  return (
    <svg width={240} height={160} viewBox="0 0 240 160" style={{ overflow: "visible" }}>
      <ellipse cx={120} cy={74} rx={112} ry={40} fill={PELE} />
      <g transform={`translate(120 84) scale(1.45 ${1.45 * k})`}>
        <path d="M -44 -22 Q 0 -36 44 -22 Q 52 26 0 34 Q -52 26 -44 -22 Z" fill="#4a1410" stroke="#120806" strokeWidth={13} strokeLinejoin="round" />
        <path d="M -24 20 Q 0 6 24 20 Q 14 30 0 30 Q -14 30 -24 20 Z" fill="#e0707a" />
        <path d="M -34 -22 Q 0 -31 34 -22 L 30 -12 Q 0 -19 -30 -12 Z" fill="#fff" />
      </g>
    </svg>
  );
};
const k0 = EH.hw / 1422;
const boca = (): Layer => Hw(<Boca />, noCorpo(E, "q-e-holerite", 261 / 472, 305 / 1422), D_E - 0.004, 60 * k0, 40 * k0, 240, 160, { mv: E.mv, from: T_MENOR, to: T_RH - 0.001 });

// ---------- o par na mão espalmada (e-celular, palma em 0,13 × 0,255; desenho do dec1 ampliado S_CEL×) ----------
// em «frente.» F arranca o canto do murcho (rasgo) e ele dá um tranco
const RASGO = "polygon(48% 0, 100% 0, 100% 100%, 0 100%, 0 36%, 10% 31%, 17% 24%, 27% 21%, 33% 12%, 41% 9%)";
const ParMao: React.FC = () => {
  const NOW = useNow(), rasg = NOW >= T_FRENTE, j = rasg ? 9 * Math.exp(-(NOW - T_FRENTE) / 0.1) * Math.sin((NOW - T_FRENTE) * 60) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Em p={{ x: 20, y: 40, w: 302, h: 335, rot: -14 }}><Envelope n={1} w={302} h={335} /></Em>
      <Em p={{ x: 300 + j, y: 225, w: 231, h: 350, rot: 10 + j * 0.5, s: 0.87 + 0.04 * Math.sin(NOW * 9) * (NOW < T_E2 ? 1 : 0) }}>
        <div style={{ position: "absolute", inset: 0, clipPath: rasg ? RASGO : undefined }}><Envelope n={2} w={231} h={350} lab={bump(NOW, T_RH, 0.08)} /></div>
      </Em>
      <Dedao x={316} y={370} k={1.1} rot={-6} />
    </div>
  );
};
const S_CEL = 1.25, PARC = { dw: 640, dh: 640, fx: 0.13, fy: 0.255, ih: 1396 };
const MAO_C: V2 = noCorpo(E, "e-celular", PARC.fx, PARC.fy), MAO_H = S_CEL * (PARC.dh / 1.6 / PARC.ih) * mundo(E, "e-celular").hw, kM = MAO_H / PARC.dh;
const parMao = (): Layer => Hw(<ParMao />, MAO_C, D_DOC, MAO_H, MAO_H, PARC.dw, PARC.dh, { from: T_RH, mv: E.mv });
// centro do murcho na mão (desenho 300 + 231/2, 225 + 350/2), em mundo
const MURCHO_C: V2 = [MAO_C[0] + (415 - 320) * kM, MAO_C[1] + (400 - 320) * kM];

// ---------- a mão de F (f-pega, a nota verde da imagem em ≈ 0,10 × 0,45): nota de R$ 20 por cima; em «frente.» o pedaço ----------
const Pedaco: React.FC = () => {
  const NOW = useNow(), rasg = NOW >= T_FRENTE;
  return (
    <div style={{ width: 150, height: 240, position: "relative", ...BALOO }}>
      {rasg ? (
        <div style={{ position: "absolute", left: -10, top: 10, width: 170, height: 210, transform: `rotate(-10deg) scale(${pulo(NOW - T_FRENTE)})` }}>
          <div style={{ position: "absolute", inset: 0, background: KRAFT2, clipPath: "polygon(0 6%, 55% 0, 100% 12%, 86% 36%, 100% 60%, 74% 100%, 0 94%)", boxShadow: "0 6px 10px rgba(0,0,0,.4)" }} />
          <div style={{ position: "absolute", left: 18, top: 40, fontSize: 66, lineHeight: 1, color: "#8a3a1a" }}>2ª</div>
          <div style={{ position: "absolute", left: 20, top: 112, fontSize: 30, lineHeight: 1, color: TINTA }}>PARC</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 18, top: 8, width: 114, height: 224, background: "linear-gradient(170deg, #f4a35a, #e0823a)", border: "5px solid #7a3e12",
          borderRadius: 10, transform: "rotate(-6deg)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: "rotate(-90deg)", fontSize: 54, color: "#5a2a06", whiteSpace: "nowrap" }}>R$ 20</div>
        </div>
      )}
    </div>
  );
};
const kF = mundo(F2, "f-pega").hw / 1426;
const pedaco = (): Layer => Hw(<Pedaco />, noCorpo(F2, "f-pega", 0.1, 0.452), D_PED, 150 * 0.85 * kF, 240 * 0.85 * kF, 150, 240, { from: T_E2, mv: F2.mv });

// =====================================================================================================================
// a rua: caixote, paus e faixa, o telão no poste com a placa da fila, as faixas de chão (uma camada, px da pintura)
// =====================================================================================================================
const X0 = 40, Y0 = 180, PW = 900, PHH = 940;
const Risca: React.FC<{ t0: number; dur?: number }> = ({ t0, dur = 0.35 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const p = outC(clamp((NOW - t0) / dur)), sai = clamp((NOW - t0 - dur) / 0.3);
  return (
    <>
      <div style={{ position: "absolute", left: 0, bottom: -2, height: 5, width: `${p * 100}%`, background: "#e8231f", borderRadius: 3 }} />
      {sai < 1 ? (
        <svg width={1} height={1} style={{ position: "absolute", left: `${p * 100}%`, bottom: 1, overflow: "visible", opacity: 1 - sai }}>
          <g transform={`translate(${14 * sai} ${-40 * sai})`}><Caneta k={0.42} /></g>
        </svg>
      ) : null}
    </>
  );
};
const CONTORNO: React.CSSProperties = { WebkitTextStroke: "3px #0c3a20", paintOrder: "stroke fill" };
const Faixa: React.FC = () => {
  const NOW = useNow(), onda = Math.sin(NOW * 3.1) * 1.1;
  return (
    <div style={{ ...BALOO, width: 260, height: 86, position: "relative", transform: `skewY(${onda}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#22925a, #176c3b)", border: "4px solid #0c3a20", borderRadius: 6, boxShadow: "0 5px 9px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 4, textAlign: "center", whiteSpace: "nowrap", fontSize: 25, lineHeight: 1.05, color: "#fff", ...CONTORNO }}>
        <span style={{ display: "inline-block", transform: `scale(${bump(NOW, T_IMP, 0.14)})` }}>IR ZERO</span> NO{" "}
        <span style={{ display: "inline-block", color: "#ffd84a", transform: `scale(${bump(NOW, T_13, 0.2)})` }}>13º</span>!
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 33, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1.05, color: "#fff", ...CONTORNO }}>
        <span style={{ fontSize: 21 }}>ATÉ </span>
        <span style={{ position: "relative", display: "inline-block", fontSize: 40, color: "#ffd84a", transform: `scale(${bump(NOW, T_CINCO, 0.1)})` }}>R$ 5 MIL<Risca t0={T_CINCO} /></span>
      </div>
    </div>
  );
};
const Caixote: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#7a4c22", border: "4px solid #3a220c", borderRadius: 4, boxSizing: "border-box", boxShadow: "0 8px 10px rgba(0,0,0,.4)" }}>
    {[0.04, 0.37, 0.7].map((f) => (
      <div key={f} style={{ position: "absolute", left: "3%", right: "3%", top: `${f * 100}%`, height: "27%", background: "linear-gradient(#c99558, #a9733c)", borderRadius: 3, boxShadow: "inset 0 -3px 0 rgba(60,30,8,.45)" }} />
    ))}
    {[0.0, 0.92].map((f) => <div key={f} style={{ position: "absolute", left: `${f * 100}%`, top: 0, width: "8%", height: "100%", background: "#8a5a2c", borderLeft: "2px solid #3a220c", borderRight: "2px solid #3a220c" }} />)}
  </div>
);
// o telão: janela 150 × 188 de pintura com centro em (600, 392) (a Janela do plenário entra nela, camada à parte)
const TV = { x: 640, y: 392, w: 150, h: 188, base: 1040 };
// o telão e a placa brotam do chão quando a fila aparece (antes disso não existem: os closes de E ficam limpos)
const T_UP = T_E2 + 0.04;
const sobe = (tt: number) => { if (tt < T_UP) return 0; const u = lin(tt, T_UP, T_UP + 0.3) - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; };
const Rua: React.FC = () => {
  const NOW = useNow(), o = (x: number) => x - X0, q = (y: number) => y - Y0;
  const kt = sobe(NOW), fita = outC(lin(NOW, T_E2, T_E2 + 0.4));
  return (
    <div style={{ width: PW, height: PHH, position: "relative" }}>
      {fita > 0 ? [1018, 1080].map((y) => (
        <div key={y} style={{ position: "absolute", left: o(380), top: q(y), width: 540 * fita, height: 9, borderRadius: 2, boxShadow: "0 2px 3px rgba(0,0,0,.35)",
          background: "repeating-linear-gradient(115deg, #ffcf1f 0 12px, #1c1a17 12px 22px)" }} />
      )) : null}
      {kt > 0 ? <div style={{ position: "absolute", inset: 0, transform: `scale(${kt})`, transformOrigin: `${o(TV.x)}px ${q(TV.base)}px` }}>
      <div style={{ position: "absolute", left: o(TV.x - 4), top: q(480), width: 8, height: TV.base + 2 - 480, background: "linear-gradient(90deg, #4d5056, #a9adb4, #4d5056)" }} />
      <div style={{ position: "absolute", left: o(TV.x - 26), top: q(TV.base - 6), width: 52, height: 14, borderRadius: "50%", background: "radial-gradient(ellipse, #2a2a2e, #55585e)" }} />
      <div style={{ position: "absolute", left: o(TV.x - TV.w / 2 - 9), top: q(TV.y - TV.h / 2 - 9), width: TV.w + 18, height: TV.h + 18, background: "#1d1e24", border: "2px solid #44464e",
        borderRadius: 8, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: o(TV.x - 106), top: q(236), width: 212, height: 56, background: "#fbf8ef",
          border: "4px solid #c81e1e", borderRadius: 9, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 30,
          color: "#1c1a17", whiteSpace: "nowrap", boxShadow: "0 5px 8px rgba(0,0,0,.4)", paddingTop: 4 }}>FILA DO<span style={{ color: VERMELHO, marginLeft: 9 }}>13º</span></div>
      </div> : null}
      {[X_F0 - 121, X_F0 + 125].map((x) => (
        <div key={x} style={{ position: "absolute", left: o(x) - 4, top: q(280), width: 8, height: 720, background: "linear-gradient(90deg, #6b4a26, #c39560, #6b4a26)", borderRadius: 3 }} />
      ))}
      <div style={{ position: "absolute", left: o(X_F0 - 128), top: q(285) }}><Faixa /></div>
      <Caixote x={o(X_F0 - 130)} y={q(940)} w={260} h={100} />
    </div>
  );
};
const rua = (): Layer => Hw(<Rua />, Wc(RUA, X0 + PW / 2, Y0 + PHH / 2, D_PROPS), D_PROPS, pw(PW, D_PROPS), pw(PHH, D_PROPS), PW, PHH);
const TV_C: V2 = Wc(RUA, TV.x, TV.y, D_TV), TV_HP = TV.h * PXC;
const tv = (): Layer => janelaL(PLEN, [], TV_C[0], TV_C[1], D_TV, TV_HP, TV.w / TV.h, { moldura: "nenhuma", from: T_UP,
  mv: (tt) => { const k = sobe(tt); return { s: k, dy: (1 - k) * (TV.base - TV.y) * PXC }; } });

// =====================================================================================================================
// confete de papel em volta de F (px da pintura x 120–600, y 120–1000): cai sempre (também em tempo negativo, para o laço),
// para de nascer quando F desce; duas rajadas dos punhos
// =====================================================================================================================
const CF = { x0: X_F0 - 222, y0: 120, w: 480, h: 880 };
const FX = { x: X_F0 - 128 - CF.x0 - 6, y: 285 - CF.y0 - 8, w: 272, h: 100 };  // a faixa, no desenho do confete
const atras = (x: number, y: number) => x > FX.x && x < FX.x + FX.w && y > FX.y && y < FX.y + FX.h;
const CORES = ["#e8312a", "#ffd23a", "#2f9e57", "#2f6fd1", "#ffffff", "#ff7ab8", "#ff9a2e"];
const PUNHOS: V2[] = [[X_F0 - 121 - CF.x0, 480 - CF.y0], [X_F0 + 125 - CF.x0, 512 - CF.y0]];
const Confete: React.FC = () => {
  const NOW = useNow(), fade = 1 - lin(NOW, T_E2 + 0.6, T_E2 + 1.2);
  const ps: React.ReactNode[] = [];
  for (let i = 0; i < 44; i++) {
    const v = 150 + r01(i, 2) * 120, P = (CF.h + 80) / v, ph = r01(i, 3) * P, tau = (((NOW + ph) % P) + P) % P;
    if (NOW - tau > T_E2) continue;
    const x = r01(i, 1) * CF.w + 22 * Math.sin(NOW * 2.2 + i), y = -40 + tau * v;
    if (atras(x, y)) continue;
    ps.push(<div key={`c${i}`} style={{ position: "absolute", left: x, top: y, width: 11, height: 16, background: CORES[i % CORES.length], borderRadius: 2,
      transform: `rotate(${(NOW * 220 + i * 47) % 360}deg) scaleY(${Math.cos(NOW * 7 + i)})`, boxShadow: "0 0 0 1px rgba(0,0,0,.25)" }} />);
  }
  T_BURST.forEach((b, k) => {
    const tau = NOW - b;
    if (tau < 0 || tau > 1.7) return;
    for (let i = 0; i < 30; i++) {
      const [px, py] = PUNHOS[i % 2], a = (-90 + (i % 2 ? 1 : -1) * (8 + r01(i, 5 + k) * 52)) * (Math.PI / 180), sp = 260 + r01(i, 6 + k) * 330;
      const dr = Math.exp(-tau * 2.2), x = px + Math.cos(a) * sp * (1 - dr) / 2.2, y = py + Math.sin(a) * sp * (1 - dr) / 2.2 + 160 * tau * tau;
      if (atras(x, y)) continue;
      ps.push(<div key={`b${k}-${i}`} style={{ position: "absolute", left: x, top: y, width: 12, height: 17, background: CORES[(i + k) % CORES.length], borderRadius: 2, opacity: 1 - lin(tau, 1.3, 1.7),
        transform: `rotate(${(tau * 600 + i * 31) % 360}deg) scaleY(${Math.cos(tau * 9 + i)})`, boxShadow: "0 0 0 1px rgba(0,0,0,.25)" }} />);
    }
  });
  return <div style={{ width: CF.w, height: CF.h, position: "relative", opacity: fade }}>{ps}</div>;
};
const confete = (): Layer => Hw(<Confete />, Wc(RUA, CF.x0 + CF.w / 2, CF.y0 + CF.h / 2, D_CONF), D_CONF, pw(CF.w, D_CONF), pw(CF.h, D_CONF), CF.w, CF.h, { to: T_E2 + 1.25 });

// =====================================================================================================================
// câmeras
// =====================================================================================================================
const CA0 = camZ(X_F0 + 12, 425, D_F, 2.92, 0.5, 0.335), CA0b = camZ(X_F0 + 12, 421, D_F, 3.12, 0.5, 0.33); // quadro 0: rosto, faixa; empurra
const CW1 = camZ(X_F0 + 26, 630, D_F, 2.2);                                // «tirou»: F inteiro no caixote, a faixa em cima
const CB = camZ(X_F0 + 10, 328, D_F, 3.25, 0.5, 0.22);                     // «quem ganha»: a 2ª linha da faixa e o rosto
const CE = camZ(X_E, 758, D_E, 3.125);                                // «segunda»: E com os envelopes no peito
const CE2 = camZ(X_E + 12, 752, D_E, 3.3);                          // «seu»: perto
const CR = camZ(704, 808, D_E, 2.35);                                // «Não é erro do RH»: E de meio corpo, no celular
const CQW = camZ(424, 690, D_E, 1.6);                                // «é o governo»: a fila, F desce
const CQ = camZ(TV.x + 10, TV.y, D_TV, 2.0, 0.5, 0.27);                    // «frente.»: o telão em cima, o carimbo no envelope
const CQd: C3 = [CQ[0], CQ[1] - 6, CQ[2] + 0.1];
const camA: Key[] = [
  kc(-0.6, CA0, "l"),
  kc(T_TIROU - 0.02, CA0b, "l"),                                     // quadro 0 já andando
  kc(T_TIROU + 0.42, CW1, "io"),                                     // «tirou»: recua
  kc(T_QUEM - 0.05, CW1, "l", 0, 10, -8, 0.08),                      // segura (o 13º pulsa, a rajada)
  kc(T_QUEM + 0.32, CB, "io", -2),                                   // «quem ganha»: a faixa de perto
  kc(T_E - 0.02, CB, "l", -2, 6, 4, 0.08),                           // segura (a caneta sublinha)
  kc(T_SEG + 0.03, CE, "io"),                                        // chicote até E
  kc(T_SEU - 0.04, CE, "l", 0, 5, -4, 0.05),
  kc(T_SEU + 0.3, CE2, "io"),                                        // «seu»: perto
  kc(T_NAO - 0.04, CE2, "l", 0, 4, 4, 0.06),
  kc(T_NAO + 0.36, CR, "io"),                                        // «Não é erro»: meio corpo
  kc(T_E2 - 0.02, CR, "l", 0, 6, -5, 0.08),
  kc(T_E2 + 0.42, CQW, "io"),                                        // a fila; F desce
  kc(T_FRENTE - 0.02, CQW, "l", 0, 14, 0, 0.1),
  kc(T_FRENTE + 0.12, CQ, "o"),                                      // «frente.»: soco para perto
  kc(T_DIVE, CQd, "l"),                                              // segura: o carimbo
  // o telão enche o quadro 0,04 s antes do fim: o último quadro do capítulo (11,233) já é o plenário inteiro, como o cap. 2 abre
  ...mergulhoJanela(T_DIVE + 0.01, FIM1 - 0.04, [CQd[0], CQd[1]], CQd[2], TV_C, D_TV, TV_HP),
];
export const C0: C3 = camAt(camA, 0).slice(1, 4) as C3;

// cartão «LIGANDO PRO RH» (na câmera CR, em cima à esquerda, acima dos envelopes) e o carimbo (na câmera CQ, sobre o murcho)
const CartaoRH: React.FC = () => {
  const NOW = useNow(), u = NOW - T_RH;
  if (u < 0) return null;
  const sai = Math.pow(lin(NOW, T_E2, T_E2 + 0.3), 2), toque = Math.sin(NOW * 40) * (u < 0.6 ? 1 : 0);
  return (
    <div style={{ ...BALOO, width: 330, height: 230, position: "relative", transform: `translateY(${-1500 * sai}px) rotate(${-4 + 6 * sai}deg) scale(${pulo(u)})` }}>
      <div style={{ position: "absolute", inset: 6, background: "#fbf8ef", border: "7px solid #1c1a17", borderRadius: 24, boxShadow: "0 14px 30px rgba(0,0,0,.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", paddingTop: 8 }}>
        <div style={{ fontSize: 40, lineHeight: 1 }}>LIGANDO PRO</div>
        <div style={{ fontSize: 128, lineHeight: 0.92, color: VERMELHO }}>RH</div>
      </div>
      <svg width={90} height={90} viewBox="-45 -45 90 90" style={{ position: "absolute", left: -26, top: -30, overflow: "visible", transform: `rotate(${toque * 9}deg)` }}>
        <circle r={40} fill="#2f9e57" stroke="#1c1a17" strokeWidth={6} />
        <path d="M -18 -20 Q -24 -6 -10 10 Q 4 24 20 18 L 22 8 L 10 2 L 4 8 Q -6 2 -10 -8 L -4 -14 L -10 -26 Z" fill="#fff" stroke="#1c1a17" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
const cartaoRH = (): Layer => tela(<CartaoRH />, CR, D_E - 0.4, 150, 215, 330, 230, { from: T_RH - 0.01, to: T_E2 + 0.32 });
// o carimbo desce grande desde «frente.» (legível, com sombra) e bate no fim da palavra (som na pausa), treme 2 quadros
const Carimbo: React.FC = () => {
  const NOW = useNow(), u = (NOW - T_FRENTE) / (F_FRENTE - T_FRENTE);
  if (u < 0) return null;
  const bate = u >= 1, k = bate ? 1 + 0.07 * Math.exp(-(NOW - F_FRENTE) / 0.05) : 1 + 0.3 * (1 - Math.pow(u, 2.4));
  const tremor = bate && NOW - F_FRENTE < 0.07 ? 7 * Math.sin((NOW - F_FRENTE) * 300) : 0;
  return (
    <div style={{ width: 620, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...BALOO, fontSize: 90, lineHeight: 1, color: VERMELHO, border: `9px solid ${VERMELHO}`, borderRadius: 16, padding: "12px 22px 2px", background: "rgba(255,250,240,.92)",
        transform: `translateX(${tremor}px) rotate(-8deg) scale(${k})`, opacity: bate ? 0.97 : 0.9, whiteSpace: "nowrap",
        boxShadow: bate ? "0 3px 6px rgba(0,0,0,.25)" : `0 ${40 * (1 - u)}px ${30 + 30 * (1 - u)}px rgba(0,0,0,.35)` }}>NÃO É ERRO</div>
    </div>
  );
};
const ST_C: V2 = [MURCHO_C[0] - pw(22, D_ST), MURCHO_C[1] - pw(26, D_ST)];
const carimbo = (): Layer => Hz(<Carimbo />, ST_C, D_ST, 620, 200, CQ[2], { from: T_FRENTE - 0.01 });

// =====================================================================================================================
// os planos
// =====================================================================================================================
const B_A = T_DIVE + 0.12;
const sA: Shot = { a: 0, b: B_A, hits: [T_FRENTE], tone: "url(#q1a)", cam: camA, focus: D_E,
  atmos: { poeira: 12, seed: 7, raios: { x: 0.8, ang: 22, forca: 0.4 } },
  layers: [filtroL("q1a", camA, (tt) => sino(tt, T_E, T_E + 0.12, T_SEG, 34)), ...fatias(RUA), rua(), tv(), F1, F2, E, parPeito(), boca(), parMao(),
    pedaco(), confete(), cartaoRH(), carimbo()] };
// o mergulho, sem poeira nem raios (somem na dissolução de 0,3 s): no corte o quadro é só o plenário, como o capítulo 2 abre
const sD: Shot = { a: B_A, b: FIM1, fade: 0.3, cam: camA, focus: D_E,
  layers: [FONT, ...fatias(RUA), rua(), tv(), F2, E, parMao(), pedaco(), carimbo()] };

export const SHOTS: Shot[] = [sA, sD];
// o laço: o capítulo 7 termina no quadro 0 deste plano (mesmas camadas, mesma câmera C0 em t = 0). camS1[0] = −0,6 s; o
// empurrão lento vai até «tirou» (1,33). F, a faixa e o confete andam também em tempo negativo.
export const LACO = { s1: sA, camS1: camA, C0, D_F };
export const SONDA = { C0, CA0, CW1, CB, CE, CE2, CR, CQW, CQ, TV_C, TV_HP, MAO_C, MURCHO_C, ST_C, PAR_C, T_E2, T_DIVE, F_FRENTE };
