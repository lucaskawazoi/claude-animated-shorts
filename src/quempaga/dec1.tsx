import { t, fim, SEC } from "./dec-base";
// Capítulo 1 de «A 2ª parcela do 13º» (Quem Paga?, em pé, 0 → SEC.p4.start = 19,788 s): p1–p3 (linhas 1–3 do plano.md).
// sA · a rua, quente (0 → T_AB ≈ 5,5): quadro 0 já andando: E, o motoboy, da cabeça aos joelhos, rosto indignado (boca aberta
//      e veia de raiva por código) com os dois envelopes grandes na frente do peito (papel por código): «1ª PARCELA · 13º» gordo
//      e «2ª PARCELA · 13º» murcho, escorregando; no alto, «VEIO MENOR?». «13º»: a câmera anda para perto e os 13º pulsam;
//      «menor»: o murcho murcha com um pulo (sopro); «primeira?»: o gordo estufa; «Veio.»: o «?» vira um ✓ verde; «E não é»:
//      a câmera desce ao carimbo; «erro.» (impacto): «NÃO É ERRO» bate e fica legível até o chicote (≈ 0,5 s).
// sB · a rua (T_AB → FIM1): E no celular, bravo (e-celular), os envelopes na mão erguida; o contador «CHAMADAS: 1 → 2 → 3»
//      pula ao lado (a piada). Em «novidade» (impacto) o cartão verde «ATÉ R$ 5 MIL»; «cinco»: a caneta sublinha o valor;
//      «Imposto»: a etiqueta «IR» pula nos envelopes; «Renda»: a caneta a risca; «13º»: a 2ª linha «SEM IMPOSTO DE RENDA NO
//      13º»; «acabou.»: o marca-texto, E abaixa o celular e comemora (e-comemora, envelopes no punho) e o cartão voa. Em «Três pessoas» a câmera abre a rua; J entra pela esquerda com o
//      crachá «DOMÉSTICA · 1 MÍNIMO», o crachá de E «MOTOBOY · R$ 4.500», B entra pela direita de capacete «ENCARREGADO DE
//      OBRA · R$ 8.000». Em «Ué!» (impacto) E grita com a mão para a frente (e-grita) e o envelope «2ª PARCELA» na mão; balão
//      «POR QUE VEIO MENOR?»; J e B olham para ele. A câmera anda até o envelope e mergulha na janelinha dele, que mostra a
//      máquina da cen-divisao: no instante FIM1 ela enche o quadro, como o capítulo 2 abre (K(a, [0, 0], 0, 0), sem gente).
// Impactos: «erro.» 4,787 · «novidade:» 8,018 · «Ué!» 16,512.
// LACO: camadas e câmera do quadro 0 (o capítulo 6 termina nele): o plano sA inteiro; os envelopes são a camada HTML em
// D_HOL (= D_DOC0); o murcho escorrega desde −0,8 s, então o relógio negativo do capítulo 6 também anda.
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela, asp } from "./kit";
import { cena, fatias, useNow, lin, Pf, janelaL, Wc, pxc } from "./camadas";
import type { V2 } from "./camadas";
import { BALOO, ponto, mira, Hz, Hw, mvW } from "./pix-pecas";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const T_SEG = t("p1", "segunda"), T_VEIO = t("p1", "veio"), T_PRIM = t("p1", "primeira?"), T_VEIO2 = t("p1", "veio", 2);
const T_13A = t("p1", "13º"), T_MENOR = t("p1", "menor"), F_MENOR = fim("p1", "menor"), T_NAO = t("p1", "não");
const T_ERRO = t("p1", "erro."), F_ERRO = fim("p1", "erro.");
const T_O = SEC.p2.start, T_RH = t("p2", "RH."), F_RH = fim("p2", "RH."), T_MAS = t("p2", "Mas"), T_NOV = t("p2", "novidade:");
const T_CINCO = t("p2", "cinco"), T_IMP = t("p2", "Imposto"), T_REN = t("p2", "Renda"), T_13B = t("p2", "13º");
const T_ACABOU = t("p2", "acabou."), F_ACABOU = fim("p2", "acabou.");
const T_TRES = t("p2", "Três"), T_DOM = t("p2", "doméstica,"), T_MOTO = t("p2", "motoboy", 2), F_MOTO = fim("p2", "motoboy", 2);
const T_ENC = t("p2", "encarregado"), T_UE = SEC.p3.start, T_IMP3 = t("p3", "Imposto"), T_POR = t("p3", "por"), T_MINHA = t("p3", "minha");
export const FIM1 = SEC.p4.start;
// o carimbo «NÃO É ERRO» (4,79) fica legível ≥ 0,5 s: o chicote só começa em T_CHI e o plano sB entra em T_AB (a voz já
// está em «O motoboy»)
const T_CHI = T_ERRO + 0.57, T_AB = T_CHI + 0.14;
const T_C = [T_AB + 0.1, T_AB + 0.62, T_AB + 1.12];  // o contador de chamadas: 1 → 2 → 3
const T_DIVE = T_POR + 0.12;                         // mergulho na janelinha: ≈ 1,1 s
const T_JF = T_DIVE - 0.3;                           // a máquina aparece na janelinha (ainda pequena)
const T_SAI = T_IMP3 - 0.1;                          // os crachás de E e B saem; a câmera vai ao envelope
const T_BSAI = T_SAI + 0.4;                          // o balão sai

// =====================================================================================================================
// cenários e contas de tela (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
const PXC = pxc(RUA);
type C3 = [number, number, number];
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, em(C, d, x0 + w / 2, y0 + h / 2), d, w, h, C[2], extra);
const mundo = (L: Layer, src: string) => { const xw = (L.x * L.d) / F, yF = (L.y * L.d) / F, hw = (L.h * L.d) / F; return { xw, yF, hw, ww: hw * asp(src) }; };
const noCorpo = (L: Layer, src: string, fx: number, fy: number): V2 => { const m = mundo(L, src), x = L.flip ? 1 - fx : fx; return [m.xw - m.ww / 2 + x * m.ww, m.yF - m.hw + fy * m.hw]; };
const cam = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...mira(p, d, z, fx, fy), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);

// =====================================================================================================================
// peças comuns (as do min1.tsx)
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const NOW = useNow(), bx = b(NOW);
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${Math.max(0, bx).toFixed(1)} 0`} />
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
// batida curta em torno de 1 (estufa e volta) a partir de t0
const bump = (NOW: number, t0: number, k = 0.1) => (NOW < t0 ? 1 : 1 + k * Math.exp(-(NOW - t0) / 0.13) * Math.cos((NOW - t0) * 22));
const ss = (u: number) => { const v = clamp(u); return v * v * (3 - 2 * v); };

// marca do carimbo que bate em `em`: cresce e assenta em 0,12 s
const Marca: React.FC<{ txt: React.ReactNode; em: number; fs: number; cor: string; rot?: number; style?: React.CSSProperties }> = ({ txt, em: t0, fs, cor, rot = -8, style }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tremor = NOW - t0 < 0.07 ? 4 * Math.sin((NOW - t0) * 300) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.03}px`,
      transform: `translateX(${tremor}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.95, whiteSpace: "nowrap", textAlign: "center", ...style }}>{txt}</div>
  );
};
const Dedao: React.FC<{ x: number; y: number; flip?: boolean; k?: number; rot?: number }> = ({ x, y, flip, k = 1, rot = 0 }) => (
  <svg width={70} height={100} viewBox="0 0 70 100" style={{ position: "absolute", left: x - 35, top: y - 50, transform: `${flip ? "scaleX(-1) " : ""}rotate(${rot}deg) scale(${k})`, overflow: "visible" }}>
    <path d="M10 95 C 4 60, 6 30, 22 12 C 34 0, 52 6, 54 24 C 56 44, 50 70, 46 95 Z" fill="#f2c9a0" stroke="#1a1410" strokeWidth={6} strokeLinejoin="round" />
    <path d="M24 22 C 30 16, 42 16, 44 26" fill="none" stroke="#c9946a" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

// =====================================================================================================================
// os envelopes de pagamento (papel por código)
// =====================================================================================================================
const TINTA = "#2a1d12", VERMELHO = "#c81e1e", VERDE = "#17803d";
const KRAFT1 = "linear-gradient(160deg, #e6c18a 0%, #cf9f60 55%, #b98848 100%)";
const KRAFT2 = "linear-gradient(170deg, #ecd3a6 0%, #dcbb88 60%, #cdab76 100%)";
// janelinha do murcho (fração do envelope): proporção 0,62 = a da Janela que mostra a cen-divisao
const JAN_A = 0.62;
const JANF = { x: 0.21, y: 0.052, w: 0.58 };
const Nota: React.FC<{ x: number; y: number; w: number; h: number; rot: number; cor: string }> = ({ x, y, w, h, rot, cor }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: cor, border: "4px solid rgba(20,20,30,.55)", borderRadius: 8, transform: `rotate(${rot}deg)`, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: "12%", bottom: "12%", border: "3px solid rgba(255,255,255,.35)", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: "58%", top: "22%", width: "30%", height: "56%", borderRadius: "50%", background: "rgba(255,255,255,.3)" }} />
  </div>
);
// n = 1: o gordo (estufado, notas saindo pela boca); n = 2: o murcho (achatado, mais claro, vincos, janelinha)
// notas = 1: as notas saem pouco da boca do gordo (no close do quadro 0 não cobrem a boca de E)
const Envelope: React.FC<{ n: 1 | 2; w: number; h: number; lab?: number; labO?: number; notas?: number }> = ({ n, w, h, lab = 1, labO = 1, notas = 0 }) => {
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
          <div style={{ position: "absolute", left: "18%", top: "30%", width: "64%", height: "30%", background: "rgba(140,150,120,.45)", borderRadius: 6, transform: "rotate(-6deg)" }} />
          <div style={{ position: "absolute", left: "-20%", top: "-10%", width: "28%", height: "140%", background: "rgba(255,255,255,.45)", transform: "rotate(18deg)" }} />
        </div>
      )}
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: gordo ? h * 0.44 : h * 0.685, bottom: h * 0.045, background: "rgba(250,244,228,.9)", border: `4px solid ${TINTA}`,
        borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA, transform: `scale(${lab})`, opacity: labO }}>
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

// =====================================================================================================================
// sA · o close das mãos de E (0 → T_O)
// =====================================================================================================================
const D_E = 10.62, D_J = 10.625, D_B = 10.615, PH = 560;
const E0 = Pf(RUA, "q-e-holerite", 480, 1075, D_E, PH, { life: 0, shadow: true, mv: mvW(D_E, (tt) => ({ dx: 3 * Math.sin(tt * 2.1), dy: 2.5 * Math.sin(tt * 3.3 + 1) })) });
// o par de envelopes do close: desenho 650 × 876 px = 1,6 × px da imagem q-e-holerite (472 × 1422), cobrindo x 0,16–1,02 e
// y 0,235–0,62 dela, aqui ampliado PAR_S× e descido PAR_DY (fração da figura): os envelopes grandes na frente do peito, o
// rosto de E inteiro em cima. O gordo cobre o papel pintado (x 0,36–0,88, y 0,275–0,415) e as mãos; o murcho fica atrás
// dele, à direita, escorrega e murcha
const PAR0 = { dw: 650, dh: 876, fx: 0.59, fy: 0.4275 }, PAR_S = 1.3, PAR_DY = 0.05;
const yM = (NOW: number) => 210 + 40 * ss(lin(NOW, -0.8, 3.7));             // o murcho escorregando (já andando no quadro 0)
const mola = (NOW: number, t0: number, k: number, tau = 0.07) => (NOW < t0 ? 0 : k * (1 - Math.exp(-(NOW - t0) / tau) * Math.cos((NOW - t0) * 20)));
// «menor»: o murcho murcha com um pulo; «Veio.»: mais um pouco
const sM = (NOW: number) => 1 - mola(NOW, T_MENOR, 0.2) - mola(NOW, T_VEIO2, 0.06, 0.06);
const hM = (NOW: number) => (NOW > T_MENOR && NOW < T_MENOR + 0.28 ? -50 * Math.sin((Math.PI * (NOW - T_MENOR)) / 0.28) : 0);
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
const ParClose: React.FC = () => {
  const NOW = useNow(), treme = NOW > T_SEG && NOW < T_SEG + 0.4 ? 5 * Math.sin((NOW - T_SEG) * 50) * (1 - (NOW - T_SEG) / 0.4) : 0;
  const b13 = bump(NOW, T_13A, 0.1);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Em p={{ x: 294 + treme, y: yM(NOW) + hM(NOW), w: 330, h: 500, rot: 1 + 7 * ss(lin(NOW, -0.8, 3.7)) + treme * 0.4, s: sM(NOW), o: "50% 85%" }}>
        <Envelope n={2} w={330} h={500} lab={bump(NOW, T_SEG, 0.08) * b13} /><Sopro t0={T_MENOR} />
      </Em>
      <Em p={{ x: 128, y: 57, w: 431, h: 478, rot: -2, s: bump(NOW, T_PRIM, 0.12) }}><Envelope n={1} w={431} h={478} lab={bump(NOW, T_PRIM, 0.08) * b13} notas={1} /></Em>
      <Dedao x={146} y={300} k={1.5} rot={8} /><Dedao x={548} y={286} flip k={1.5} rot={8} />
      <div style={{ position: "absolute", left: 345 - 320, top: 590 - 120, width: 640, height: 240, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Marca txt="NÃO É ERRO" em={T_ERRO} fs={86} cor={VERMELHO} rot={-8} style={{ background: "rgba(255,250,240,.9)" }} />
      </div>
    </div>
  );
};
const E0M = mundo(E0, "q-e-holerite");
const PAR0_C: V2 = noCorpo(E0, "q-e-holerite", PAR0.fx, PAR0.fy + PAR_DY);
const PAR0_H = PAR_S * (PAR0.dh / 1.6 / 1422) * E0M.hw, PAR0_W = (PAR0.dw / PAR0.dh) * PAR0_H;
export const D_DOC0 = D_E - 0.02;
const par0 = (): Layer => Hw(<ParClose />, PAR0_C, D_DOC0, PAR0_W, PAR0_H, PAR0.dw, PAR0.dh, { mv: E0.mv });
// o rosto de E: a boca pintada (sorriso, x 238–283, y 297–311 da imagem) vira por código uma boca aberta, indignada; a
// veia de raiva (💢) pulsa ao lado do capacete. Desenho = 4 × px da imagem
const PELE = "#fde3c3";
const Boca: React.FC = () => {
  const NOW = useNow(), k = 1 + mola(NOW, T_VEIO2, 0.12, 0.05) * Math.exp(-Math.max(0, NOW - T_VEIO2) / 0.4);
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
const Veia: React.FC = () => {
  const NOW = useNow(), k = 1 + 0.12 * Math.abs(Math.sin(NOW * 7)) + mola(NOW, T_MENOR, 0.25, 0.05) * Math.exp(-Math.max(0, NOW - T_MENOR) / 0.3)
    + mola(NOW, T_VEIO2, 0.25, 0.05) * Math.exp(-Math.max(0, NOW - T_VEIO2) / 0.3);
  return (
    <svg width={360} height={360} viewBox="-90 -90 180 180" style={{ overflow: "visible" }}>
      <g transform={`scale(${k}) rotate(12)`} fill="none" strokeLinecap="round">
        {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 18 -62 Q 16 -20 62 -18" stroke="#3a0a08" strokeWidth={30} />)}
        {[0, 90, 180, 270].map((a) => <path key={a + 1} transform={`rotate(${a})`} d="M 18 -62 Q 16 -20 62 -18" stroke="#ff2a22" strokeWidth={18} />)}
      </g>
    </svg>
  );
};
const fig0 = (fx: number, fy: number) => noCorpo(E0, "q-e-holerite", fx, fy);
const k0 = E0M.hw / 1422;                                                    // mundo por px da imagem
const boca = (): Layer => Hw(<Boca />, fig0(261 / 472, 305 / 1422), D_E - 0.004, 60 * k0, 40 * k0, 240, 160, { mv: E0.mv });
const veia = (): Layer => Hw(<Veia />, fig0(1.03, 0.175), D_E - 0.006, 150 * k0, 150 * k0, 360, 360, { mv: E0.mv });
// câmeras de sA: a figura com fig px de altura, o alto do capacete em topo (fração do quadro), o meio dela em x
const fr = (fig: number, topo: number, x: number): C3 => cam(fig0(0.5, 0), D_E, D_E - (E0M.hw * F) / fig, x, topo);
const CA0 = fr(1560, 0.115, 0.47), CA0b = fr(1600, 0.112, 0.47);          // quadro 0: rosto + os dois envelopes; empurra devagar
const CA1 = fr(1720, 0.075, 0.45);                                             // «13º»: anda para perto
const CA2 = fr(1780, 0.06, 0.45);                                           // «E não é erro»: o rosto e o carimbo
// «VEIO MENOR?» preso à tela (10–17% da altura) enquanto a câmera anda: compensa a câmera para ficar onde CA0 o põe
const fixo = (keys: Key[], C: C3, d: number, p: V2) => (tt: number): Mv => {
  const c = camAt(keys, tt), k = (d - c[3]) / (d - C[2]);
  return { dx: ((c[1] + (p[0] - C[0]) * k - p[0]) * F) / d, dy: ((c[2] + (p[1] - C[1]) * k - p[1]) * F) / d, s: k };
};
const Veio: React.FC = () => {
  const NOW = useNow(), k = bump(NOW, T_VEIO, 0.12) * bump(NOW, T_VEIO2, 0.1), q = NOW < T_VEIO2 ? 7 * Math.sin(NOW * 6.5) : 0;
  const ok = NOW >= T_VEIO2, kc2 = ok ? pulo(NOW - T_VEIO2) : 0;
  return (
    <div style={{ ...BALOO, width: 760, height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 112, lineHeight: 1, color: "#fff",
      WebkitTextStroke: "16px #111", paintOrder: "stroke fill", whiteSpace: "nowrap", transform: `scale(${k})`, textShadow: "0 8px 0 rgba(0,0,0,.35)" }}>
      VEIO <span style={{ color: "#ffd84a", marginLeft: 26 }}>MENOR</span>
      {ok ? (
        <span style={{ display: "inline-block", marginLeft: 18, width: 112, height: 112, borderRadius: 56, background: VERDE, border: "9px solid #111", boxSizing: "border-box",
          transform: `scale(${kc2}) rotate(${-8 * (1 - Math.min(1, (NOW - T_VEIO2) / 0.2))}deg)`, position: "relative", top: 4 }}>
          <svg width={94} height={94} viewBox="0 0 94 94" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M 22 50 L 40 68 L 74 28" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ) : <span style={{ color: "#ffd84a", display: "inline-block", transform: `rotate(${q}deg)` }}>?</span>}
    </div>
  );
};
const D_VEIO = D_E - 0.5;
const camA: Key[] = [
  kc(-0.5, CA0), kc(-0.49, CA0),
  kc(T_13A - 0.02, CA0b, "o"),                                     // quadro 0 já andando: empurra devagar
  kc(T_13A + 0.36, CA1, "io"),                                     // «13º»: anda para perto
  kc(T_NAO - 0.16, CA1, "l", 0, 6, 4, 0.05),                       // segura (o murcho murcha, o ✓)
  kc(T_ERRO - 0.04, CA2, "io"),                                    // «E não é»: desce ao carimbo
  kc(T_CHI, CA2, "l", 0, 6, 3, 0.05),                              // segura: o carimbo fica legível
  kc(T_AB + 0.04, CA2, "i", 6, 240, -10),                          // chicote para a direita
];
const VEIO_P = em(CA0, D_VEIO, 190 + 380, 196 + 65);
const veio = (): Layer => tela(<Veio />, CA0, D_VEIO, 190, 196, 760, 130, { from: -2, to: T_AB + 0.2, mv: fixo(camA, CA0, D_VEIO, VEIO_P) });
export const C0: C3 = camAt(camA, 0).slice(1, 4) as C3;
const sA: Shot = { a: 0, b: T_AB, hits: [T_ERRO], tone: "url(#d1a)", cam: camA, focus: D_E,
  atmos: { poeira: 12, seed: 7, raios: { x: 0.8, ang: 22, forca: 0.4 } },
  layers: [filtroL("d1a", camA, (tt) => sino(tt, T_CHI, T_AB, T_AB + 1, 46)), ...fatias(RUA), E0, boca(), veia(), par0(), veio()] };

// =====================================================================================================================
// sB · a rua (T_O → FIM1)
// =====================================================================================================================
// o balanço de E (mundo) some antes do mergulho, para a janelinha parar no lugar
const balE = (tt: number) => { const a = 1 - lin(tt, T_IMP3, T_POR); return { dx: a * 4 * Math.sin(tt * 2.1), dy: a * 3 * Math.sin(tt * 3.3 + 1) }; };
const E1 = Pf(RUA, "e-celular", 480, 1075, D_E, PH, { life: 0, shadow: true, swap: [[T_ACABOU, "e-comemora.png"], [T_UE, "e-grita.png"]], mv: mvW(D_E, balE) });
// J entra pela esquerda; B, de capacete, pela direita (deslocamento em px da pintura); B espelhado (olha para E)
const anda = (tt: number, t0: number, dist: number) => dist * (1 - outC(lin(tt, t0 - 0.35, t0 + 0.2)));
const passo = (tt: number, t0: number) => (tt > t0 - 0.35 && tt < t0 + 0.2 ? -Math.abs(Math.sin(tt * 15)) * 14 : 0);
const DX_J = -460, DX_B = 460, X_J = 232, X_E = 480, X_B = 765;
const J1 = Pf(RUA, "j-ref", X_J, 1075, D_J, 540, { life: 1, shadow: true, from: T_DOM - 0.36, swap: [[T_UE, "j-desconfia.png"]],
  mv: (tt) => ({ dx: anda(tt, T_DOM, DX_J) * PXC, dy: passo(tt, T_DOM) * PXC }) });
const B1 = Pf(RUA, "b-capacete", X_B, 1075, D_B, PH, { life: 1, shadow: true, flip: true, from: T_ENC - 0.36,
  mv: (tt) => ({ dx: anda(tt, T_ENC, DX_B) * PXC, dy: passo(tt, T_ENC) * PXC }) });

// os envelopes na mão de E: no celular (mão erguida, imagem e-celular 656 × 1396, palma em 0,13 × 0,255) e no grito (mão para
// a frente, imagem e-grita 804 × 1330, palma em 0,87 × 0,31). Desenho = 1,6 × px da imagem.
const ParCel: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Em p={{ x: 20, y: 40, w: 302, h: 335, rot: -14 }}><Envelope n={1} w={302} h={335} /></Em>
      <Em p={{ x: 300, y: 225, w: 231, h: 350, rot: 10, s: 0.87 + 0.04 * Math.sin(NOW * 9) * (NOW < T_C[2] + 0.5 ? 1 : 0) }}><Envelope n={2} w={231} h={350} /></Em>
      <Dedao x={316} y={370} k={1.1} rot={-6} />
    </div>
  );
};
const PARC = { dw: 640, dh: 640, fx: 0.13, fy: 0.255, iw: 656, ih: 1396 };
// grito: o murcho na frente, reto (a janelinha fica alinhada ao quadro), centrado na palma; o gordo atrás, para cima e à esquerda
const E2_P: Pos = { x: 160, y: 100, w: 239, h: 362 };
const ParGrita: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Em p={{ x: 30, y: 20, w: 290, h: 322, rot: -13 }}><Envelope n={1} w={290} h={322} /></Em>
      <Em p={E2_P}><Envelope n={2} w={E2_P.w} h={E2_P.h} lab={bump(NOW, T_MINHA, 0.1) * bump(NOW, T_UE + 0.05, 0.12)} labO={1 - lin(NOW, T_DIVE + 0.05, T_DIVE + 0.3)} /></Em>
      <Dedao x={172} y={290} k={1.05} rot={-4} />
    </div>
  );
};
const PARG = { dw: 560, dh: 560, fx: 0.87, fy: 0.31, iw: 804, ih: 1330 };
const D_DOC = D_E - 0.05, D_JAN = D_DOC - 0.004;
const E1C = mundo(E1, "e-celular"), E1G = mundo(E1, "e-grita");
const docEm = (src: string, P: typeof PARC) => { const C = noCorpo(E1, src, P.fx, P.fy), H = (P.dh / 1.6 / P.ih) * mundo(E1, src).hw; return { C, H, W: (P.dw / P.dh) * H }; };
const DC = docEm("e-celular", PARC), DG = docEm("e-grita", PARG);
const parCel = (): Layer => Hw(<ParCel />, DC.C, D_DOC, DC.W, DC.H, PARC.dw, PARC.dh, { to: T_ACABOU - 0.001, mv: mvW(D_DOC, balE) });
// «acabou.»: E abaixa o celular e comemora (e-comemora 610 × 1409, punho em 0,098 × 0,043); os envelopes presos no punho,
// atrás dele (o punho cobre a base), até o «Ué!». Desenho 520 × 520 = 1,6 × px da imagem; o punho no ponto (255, 400)
const ParCom: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW - T_ACABOU), bal = 4 * Math.sin(NOW * 7);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `rotate(${bal}deg) scale(${k})`, transformOrigin: "255px 400px" }}>
      <Em p={{ x: 92, y: 108, w: 240, h: 266, rot: -12 }}><Envelope n={1} w={240} h={266} /></Em>
      <Em p={{ x: 232, y: 138, w: 180, h: 272, rot: 14, s: 0.85 }}><Envelope n={2} w={180} h={272} /></Em>
    </div>
  );
};
const PCOM = { dw: 520, dh: 520, ax: 255, ay: 400, fx: 0.098, fy: 0.043, ih: 1409 }, D_COM = D_E + 0.004;
const kCom = (1 / 1.6 / PCOM.ih) * mundo(E1, "e-comemora").hw, PUNHO = noCorpo(E1, "e-comemora", PCOM.fx, PCOM.fy);
const parCom = (): Layer => Hw(<ParCom />, [PUNHO[0] + (PCOM.dw / 2 - PCOM.ax) * kCom, PUNHO[1] + (PCOM.dh / 2 - PCOM.ay) * kCom], D_COM, PCOM.dw * kCom, PCOM.dh * kCom,
  PCOM.dw, PCOM.dh, { from: T_ACABOU, to: T_UE - 0.001, mv: mvW(D_COM, balE) });
const parGrita = (): Layer => Hw(<ParGrita />, DG.C, D_DOC, DG.W, DG.H, PARG.dw, PARG.dh, { from: T_UE, mv: mvW(D_DOC, balE) });
// a janelinha do murcho no grito, em mundo (desenho → mundo: k por px de desenho)
const kG = DG.H / PARG.dh;
const JW_DC: V2 = [E2_P.x + (JANF.x + JANF.w / 2) * E2_P.w, E2_P.y + JANF.y * E2_P.h + (JANF.w * E2_P.w) / JAN_A / 2];
const JW_C: V2 = [DG.C[0] + (JW_DC[0] - PARG.dw / 2) * kG, DG.C[1] + (JW_DC[1] - PARG.dh / 2) * kG];
const JW_HW = ((JANF.w * E2_P.w) / JAN_A) * kG, JW_HP = (JW_HW * F) / D_JAN;
const janela = (): Layer => janelaL(DIV, [], JW_C[0], JW_C[1], D_JAN, JW_HP, JAN_A, { moldura: "nenhuma", from: T_JF, mv: (tt) => ({ o: lin(tt, T_JF, T_JF + 0.28) }) });

// o contador de chamadas (a piada): um número por ≈ 0,5 s, voa para cima em «Mas»
const Contador: React.FC = () => {
  const NOW = useNow();
  if (NOW < T_C[0]) return null;
  const i = NOW >= T_C[2] ? 2 : NOW >= T_C[1] ? 1 : 0, u = NOW - T_C[i], fora = Math.pow(lin(NOW, T_MAS, T_MAS + 0.3), 2);
  return (
    <div style={{ ...BALOO, width: 340, height: 300, transform: `translateY(${-1500 * fora}px) rotate(${4 + 4 * fora}deg) scale(${(i === 0 ? pulo(u) : 1) * bump(NOW, T_C[i], i ? 0.14 : 0)})` }}>
      <div style={{ position: "absolute", inset: 8, background: "#fbf8ef", border: "7px solid #1c1a17", borderRadius: 24, boxShadow: "0 14px 30px rgba(0,0,0,.45)", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", color: "#1c1a17" }}>
        <div style={{ fontSize: 50, lineHeight: 1 }}>CHAMADAS:</div>
        <div style={{ fontSize: 176, lineHeight: 0.95, color: VERMELHO, transform: `scale(${i ? pulo(u) : 1})` }}>{i + 1}</div>
      </div>
    </div>
  );
};
// a etiqueta «IR» (o imposto que mordia o 13º): pula em «Imposto», presa aos envelopes na mão de E; a caneta vermelha de quem
// narra a risca em «Renda»; cai quando E comemora («acabou.»). Desenho 320 × 230 px de tela na câmera CB2
const Etiqueta: React.FC = () => {
  const NOW = useNow(), u = NOW - T_IMP;
  if (u < 0) return null;
  const cai = lin(NOW, T_ACABOU, T_ACABOU + 0.4), p = clamp((NOW - T_REN) / 0.3), sai = clamp((NOW - T_REN - 0.3) / 0.3);
  const x0 = 26, x1 = 300, y = 122, px = x0 + (x1 - x0) * outC(p), py = y - 8 * Math.sin(Math.PI * p);
  return (
    <div style={{ ...BALOO, position: "absolute", left: 0, top: 0, width: 320, height: 230, transform: `translateY(${700 * cai * cai}px) rotate(${-8 + 50 * cai}deg) scale(${pulo(u)})`, transformOrigin: "60% 20%", opacity: 1 - cai }}>
      <svg width={320} height={230} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 60 14 L 300 14 Q 312 14 312 26 L 312 204 Q 312 216 300 216 L 60 216 L 8 115 Z" fill="#d9382a" stroke="#1c1a17" strokeWidth={9} strokeLinejoin="round" />
        <circle cx={52} cy={115} r={13} fill="#fbf8ef" stroke="#1c1a17" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 70, right: 10, top: 0, height: 230, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 170, lineHeight: 1,
        color: "#fff", WebkitTextStroke: "10px #1c1a17", paintOrder: "stroke fill", paddingTop: 18 }}>IR</div>
      {NOW >= T_REN ? (
        <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={`M ${x0} ${y + 6} Q ${(x0 + px) / 2} ${y - 10} ${px} ${py}`} fill="none" stroke="#c4100f" strokeWidth={22} strokeLinecap="round" />
          {sai < 1 ? <g transform={`translate(${px + 60 * sai} ${py - 160 * sai}) rotate(30) scale(1.9)`} opacity={1 - sai}>
            <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
            <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
            <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
          </g> : null}
        </svg>
      ) : null}
    </div>
  );
};
// sublinhado da caneta vermelha de quem narra sob «R$ 5 MIL» (medido no quadro de 9,4 s: o texto ocupa x 169–622, y 45–142
// do miolo do cartão; um círculo em volta cortaria o «ATÉ»), traçado de t0 a t0 + dur, a caneta na ponta
const Sublinha: React.FC<{ x0: number; x1: number; y: number; t0: number; dur?: number }> = ({ x0, x1, y, t0, dur = 0.35 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.3);
  if (NOW < t0) return null;
  const px = x0 + (x1 - x0) * outC(p), py = y - 5 * Math.sin(Math.PI * p);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x0} ${y + 3} Q ${(x0 + px) / 2} ${y + 9} ${px} ${py}`} fill="none" stroke="#e8231f" strokeWidth={14} strokeLinecap="round" />
      {sai < 1 ? <g transform={`translate(${px + 60 * sai} ${py - 160 * sai}) rotate(30) scale(1.6)`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// o cartão verde da novidade: 1ª linha em «novidade», 2ª em «13º», marca-texto em «acabou», voa logo depois (o punho de E
// sobe com os envelopes atrás dele)
const T_VOA = T_ACABOU + 0.32;
const CartaoVerde: React.FC = () => {
  const NOW = useNow(), u = NOW - T_NOV;
  if (u < 0) return null;
  const fora = Math.pow(lin(NOW, T_VOA, T_VOA + 0.35), 2), l2 = NOW >= T_13B ? pulo(NOW - T_13B) : 0, mt = outC(lin(NOW, T_ACABOU, T_ACABOU + 0.3));
  return (
    <div style={{ ...BALOO, width: 760, height: 430, transform: `translateY(${-1700 * fora}px) rotate(${-2 + 6 * fora}deg) scale(${pulo(u)})` }}>
      <div style={{ position: "absolute", inset: 8, background: "#1f7a4a", border: "8px solid #0c2f1c", borderRadius: 26, boxShadow: "0 16px 32px rgba(0,0,0,.5)", color: "#fff" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1 }}>
          <span style={{ fontSize: 66 }}>ATÉ </span><span style={{ fontSize: 136, display: "inline-block", transform: `scale(${bump(NOW, T_CINCO, 0.1)})` }}>R$ 5 MIL</span>
        </div>
        <Sublinha x0={160} x1={634} y={160} t0={T_CINCO} />
        <div style={{ position: "absolute", left: 28, right: 28, top: 196, height: 196, transform: `scale(${l2})`, display: l2 > 0 ? "block" : "none" }}>
          <div style={{ position: "absolute", left: 6, top: 6, width: 680 * mt, height: 84, background: "rgba(255,214,40,.85)", borderRadius: 10 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontSize: 64, lineHeight: 1, whiteSpace: "nowrap", color: mt > 0.5 ? "#0c2f1c" : "#fff" }}>SEM IMPOSTO DE RENDA</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontSize: 76, lineHeight: 1, whiteSpace: "nowrap" }}>NO 13º</div>
        </div>
      </div>
    </div>
  );
};
// os crachás: uma camada só, em px da pintura (região x 60–960, y 620–900)
const GR = { x0: 60, y0: 620, w: 900, h: 280 }, D_GR = D_E - 0.03;
const Cracha: React.FC<{ x: number; y: number; t0: number; sai: number; l1: string; l2?: string; val: string; cor: string; w?: number }> = ({ x, y, t0, sai, l1, l2, val, cor, w = 168 }) => {
  const NOW = useNow(), u = NOW - t0, k = 1 - outC(lin(NOW, sai, sai + 0.18));
  if (u < 0 || k <= 0) return null;
  const h = l2 ? 122 : 100;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${pulo(u) * k})`, transformOrigin: "50% 0%" }}>
      <svg width={w} height={24} style={{ position: "absolute", left: 0, top: -20, overflow: "visible" }}>
        <path d={`M ${w / 2 - 18} 24 L ${w / 2 - 10} 2 M ${w / 2 + 18} 24 L ${w / 2 + 10} 2`} stroke={cor} strokeWidth={6} fill="none" strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", border: "5px solid #1c1a17", borderRadius: 12, boxShadow: "0 6px 12px rgba(0,0,0,.4)", overflow: "hidden", ...BALOO,
        display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ height: 12, width: "100%", background: cor, flex: "0 0 auto" }} />
        <div style={{ fontSize: 21, lineHeight: 1.08, color: "#1c1a17", whiteSpace: "nowrap", marginTop: 5 }}>{l1}</div>
        {l2 ? <div style={{ fontSize: 21, lineHeight: 1.08, color: "#1c1a17", whiteSpace: "nowrap" }}>{l2}</div> : null}
        <div style={{ fontSize: 34, lineHeight: 1.05, color: cor, whiteSpace: "nowrap", marginTop: 2 }}>{val}</div>
      </div>
    </div>
  );
};
const Grupo: React.FC = () => {
  const NOW = useNow(), dJ = anda(NOW, T_DOM, DX_J), dB = anda(NOW, T_ENC, DX_B);
  const o = (x: number) => x - GR.x0, q = (y: number) => y - GR.y0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Cracha x={o(X_J + 4 + dJ)} y={q(800) + passo(NOW, T_DOM)} t0={T_DOM + 0.12} sai={T_ENC} l1="DOMÉSTICA" val="1 MÍNIMO" cor="#2a6fb8" />
      <Cracha x={o(X_E + 22)} y={q(772)} t0={T_MOTO + 0.06} sai={T_SAI} l1="MOTOBOY" val="R$ 4.500" cor={VERMELHO} />
      <Cracha x={o(X_B - 38 + dB)} y={q(772) + passo(NOW, T_ENC)} t0={T_ENC + 0.12} sai={T_SAI} l1="ENCARREGADO" l2="DE OBRA" val="R$ 8.000" cor="#c98a12" w={176} />
    </div>
  );
};
const grupo = (): Layer => Hw(<Grupo />, Wc(RUA, GR.x0 + GR.w / 2, GR.y0 + GR.h / 2, D_GR), D_GR, (GR.w * PXC * D_GR) / F, (GR.h * PXC * D_GR) / F, GR.w, GR.h, { from: T_DOM - 0.4, to: T_SAI + 0.25 });

// o balão do grito
const Balao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = NOW - (T_UE + 0.05), sai = lin(NOW, T_BSAI, T_BSAI + 0.2);
  if (u < 0 || sai >= 1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${pulo(u) * (1 - sai)})`, transformOrigin: "70% 100%", ...BALOO }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${w * 0.62} ${h * 0.78} L ${w * 0.8} ${h * 1.1} L ${w * 0.76} ${h * 0.76} Z`} fill="#fff" stroke="#1c1a17" strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.82, background: "#fff", border: "8px solid #1c1a17", borderRadius: h * 0.3, boxSizing: "border-box",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>
        <div style={{ fontSize: 62, lineHeight: 1 }}>POR QUE</div>
        <div style={{ fontSize: 92, lineHeight: 1, color: VERMELHO, whiteSpace: "nowrap" }}>VEIO MENOR?</div>
      </div>
    </div>
  );
};

// câmeras de sB
const CB1: C3 = cam(noCorpo(E1, "e-celular", 0.42, 0.3), D_E, 5.4, 0.54, 0.55);      // E no celular; envelopes à esquerda, contador à direita
const CB2: C3 = cam(noCorpo(E1, "e-celular", 0.45, 0.3), D_E, 3.0, 0.5, 0.57);       // «novidade»: o cartão em cima, E embaixo
const CW: C3 = cam(Wc(RUA, 505, 790, D_E), D_E, 0.35, 0.5, 0.5);                    // «Três pessoas»: a rua
const CJ: C3 = cam(Wc(RUA, 385, 775, D_E), D_E, 1.15, 0.5, 0.5);                     // J entra: J e E
const CBB: C3 = cam(Wc(RUA, 620, 800, D_E), D_E, 1.4, 0.5, 0.5);                    // B entra: E e B
const CU: C3 = cam(Wc(RUA, 600, 790, D_E), D_E, 1.8, 0.5, 0.5);                     // «Ué!»: E grita, B olha
const CU2: C3 = cam(JW_C, D_JAN, 6.2, 0.5, 0.47);                                   // «por que a minha»: o envelope
const camB: Key[] = [
  kc(T_AB - 0.02, CB1, undefined, -5, -300, 0), kc(T_AB + 0.34, CB1, "o"), kc(T_MAS - 0.04, CB1, "l", 0, 12, -6, 0.15),  // E no celular
  kc(T_NOV - 0.06, CB2, "io"), kc(T_TRES - 0.04, CB2, "l", 0, 18, -10, 0.3),                                            // a novidade
  kc(T_TRES + 0.5, CW, "io"), kc(T_DOM - 0.3, CW, "l", 0, 10, 0, 0.1),                                                  // a rua
  kc(T_DOM + 0.3, CJ, "io"), kc(T_ENC - 0.05, CJ, "l", 0, 14, -6, 0.2),                                                  // J e E; o crachá de E
  kc(T_ENC + 0.3, CBB, "io"), kc(T_UE - 0.03, CBB, "l", 0, 10, -4, 0.12),                                               // B
  kc(T_UE + 0.1, CU, "o"), kc(T_SAI - 0.02, CU, "l", 0, 8, -6, 0.15),                                                    // «Ué!»
  kc(T_DIVE, CU2, "io"),                                                                                                 // anda até o envelope
  ...mergulhoJanela(T_DIVE + 0.01, FIM1, [CU2[0], CU2[1]], CU2[2], JW_C, D_JAN, JW_HP),
];
const D_CARD = D_E - 0.6;
const contador = (): Layer => tela(<Contador />, CB1, D_E - 0.4, 560, 205, 340, 300, { from: T_C[0] - 0.01, to: T_MAS + 0.4 });
const etiqueta = (): Layer => tela(<Etiqueta />, CB2, D_E - 0.1, 150, 688, 320, 230, { from: T_IMP - 0.01, to: T_ACABOU + 0.45 });
const cartao = (): Layer => tela(<CartaoVerde />, CB2, D_CARD, 160, 250, 760, 430, { from: T_NOV - 0.01, to: T_TRES + 0.4 });
const balao = (): Layer => tela(<Balao w={600} h={330} />, CU, D_E - 0.4, 150, 220, 600, 330, { from: T_UE + 0.04, to: T_BSAI + 0.25 });
const sB: Shot = { a: T_AB, b: FIM1, fade: 0.27, hits: [T_NOV, T_UE], tone: "url(#d1b)", cam: camB, focus: D_E,
  atmos: { poeira: 14, seed: 21, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [filtroL("d1b", camB, (tt) => sino(tt, T_AB - 1, T_AB, T_AB + 0.3, 46)), ...fatias(RUA), J1, E1, B1, grupo(), parCom(), parCel(), parGrita(), janela(), contador(), etiqueta(), cartao(), balao()] };

export const SHOTS: Shot[] = [sA, sB];
// o laço: o capítulo 6 termina no quadro 0 deste plano (mesmas camadas, mesma câmera C0 em t = 0). camS1[0..1] = chaves de
// −0,5 s (a mesma pose); camS1[2] = o fim do empurrão lento (o carimbo bate). Os envelopes são a camada HTML em D_HOL
// (= D_DOC0), presa às mãos de E (mesmo balanço dele); o murcho escorrega desde −0,8 s. O «VEIO MENOR?» é a camada HTML em
// D_E − 0,5 (de −2 s a T_O).
export const LACO = { s1: sA, camS1: camA, C0, D_HOL: D_DOC0, PAR0_C, PAR0_H, PAR0_W };
export const SONDA = { PAR0_C, PAR0_H, D_DOC0, C0, CA0, CA1, CA2, CB1, CB2, CW, CJ, CBB, CU, CU2, JW_C, JW_HP, D_JAN, DC, DG, E1C, E1G, T_DIVE, T_JF, F_ERRO, F_RH, F_ACABOU, F_MOTO };
