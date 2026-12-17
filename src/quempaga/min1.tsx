import { t, fim, SEC } from "./min-base";
// Capítulo 1 de «O mínimo de 2027» (Quem Paga?, em pé, 0 → SEC.p5.start ≈ 25,169 s): p1–p4 (linhas 1–4 do plano.md).
// sA · a cozinha da patroa, quente (0 → T_RUA): quadro 0 já andando, close no holerite (por código) nas mãos de J, a
//      doméstica: «EMPREGADA DOMÉSTICA · SALÁRIO R$ 1.621» e, por cima, o carimbo verde com a etiqueta «R$ 1.743 · JANEIRO»
//      descendo devagar; em «mínimo?» o marca-texto passa no 1.621; em «janeiro» o carimbo toma impulso; em «aumentar»
//      (impacto) bate: «R$ 1.743 · JANEIRO» em verde, o 1.621 riscado. A câmera recua: J sorri; em «cento» o cartão
//      «+ R$ 122». Em «não» o sorriso trava (j-desconfia). Em «Três pessoas» a câmera abre a cozinha; os crachás:
//      J «DOMÉSTICA · CARTEIRA ASSINADA», D entra «APOSENTADA · DO INSS», G entra «MANICURE · MEI». Em «Uma delas» um «?»
//      vermelho pula de cabeça em cabeça e para em G em «pagar» (impacto; G leva susto). Chicote com borrão.
// sB · a rua do bairro, quente (T_RUA → FIM1): C, o rapaz do moletom, dança na calçada com o balão «MAS EU GANHO R$ 2 MIL!»
//      (a fala na voz dele); em «parar» congela no meio do passo; em «rapaz» murcha (c-decepcao); em «sozinho» (impacto) o
//      carimbo preto «SOZINHO, NÃO» cai no peito dele; em «Acima» a câmera abre e descem duas placas, que se acendem em
//      «patrão» e «sindicato» (cada uma com «?»); logo depois de «E» o cartão «ACIMA DO MÍNIMO: SÓ A INFLAÇÃO»; mergulho na
//      janela da casa verde (por trás de C), que mostra a cozinha: no instante FIM1 ela enche o quadro (1º quadro do cap. 2).
// Impactos: «aumentar» 2,415 · «pagar.» 13,905 · «sozinho,» 18,175.
// LACO: camadas e câmera do quadro 0 (o capítulo 5 termina nele; o carimbo vale para tempo negativo: sobe até o quadro 0).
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
const T_MIN = t("p1", "mínimo"), T_JAN = t("p1", "janeiro"), T_AUM = t("p1", "aumentar"), T_CENTO = t("p1", "cento"), T_DOIS = t("p1", "dois");
const T_NAO = t("p2", "não"), T_TRES = t("p2", "Três"), T_DOM = t("p2", "doméstica"), T_CART = t("p2", "carteira");
const T_APO = t("p2", "aposentada"), T_INSS = t("p2", "INSS"), T_MANI = t("p2", "manicure"), T_MEI = t("p2", "MEI");
const T_UMA = t("p2", "Uma"), T_DELAS = t("p2", "delas"), T_GANHAR = t("p2", "ganhar"), T_VAI = t("p2", "vai"), T_PAGAR = t("p2", "pagar");
const T_RUA = SEC.p3.start, T_SOBE = t("p3", "O");
const T_PODE = SEC.p4.start, T_PARAR = t("p4", "parar"), T_RAPAZ = t("p4", "rapaz"), T_SOZ = t("p4", "sozinho");
const T_ACIMA = t("p4", "Acima"), T_PATRAO = t("p4", "patrão"), T_SIND = t("p4", "sindicato"), T_SOBEM = fim("p4", "sindicato") + 0.01, T_E = T_SOBEM + 0.19;
const T_APOS = t("p4", "aposentado"), T_INFL = t("p4", "inflação"), F_MIN2 = fim("p4", "mínimo", 2);
export const FIM1 = SEC.p5.start;
const T_MERG = F_MIN2 + 0.1; // mergulho na janela: ≈ 1,1 s (o cartão da inflação fica 1,6 s inteiro antes)

// =====================================================================================================================
// cenários e contas de tela (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const PXC = pxc(COZ);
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
// peças comuns (as do cinco1.tsx, com cor)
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
// pulo curto de quem aparece (0,55 → 1,08 → 1)
const pulo = (u: number) => (u < 0 ? 0 : u < 0.12 ? 0.55 + 0.53 * outC(u / 0.12) : u < 0.24 ? 1.08 - 0.08 * outC((u - 0.12) / 0.12) : 1);

// marca do carimbo que bate em `em`: cresce e assenta em 0,12 s; `cai` = vem de cima (o carimbo que cai no peito)
const Marca: React.FC<{ txt: React.ReactNode; em: number; fs: number; cor: string; rot?: number; cai?: number; style?: React.CSSProperties }> = ({ txt, em: t0, fs, cor, rot = -8, cai = 0, style }) => {
  const NOW = useNow();
  if (NOW < t0 - (cai ? 0.16 : 0)) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), dy = cai && NOW < t0 ? -cai * Math.pow((t0 - NOW) / 0.16, 2) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.03}px`,
      transform: `translateY(${dy}px) rotate(${rot}deg) scale(${NOW < t0 ? 2.2 : k})`, opacity: NOW < t0 ? 0.9 : clamp((NOW - t0) / 0.04) * 0.93, mixBlendMode: NOW < t0 ? undefined : "multiply",
      whiteSpace: "nowrap", textAlign: "center", ...style }}>{txt}</div>
  );
};

// ---------- o carimbo de madeira com a etiqueta «R$ 1.743 · JANEIRO» (como os de verdade: a etiqueta mostra o que imprime) ----------
// trajetória (px do desenho do holerite, relativa ao ponto de contato HOL.marca; escala; giro): entra em movimento pela
// diagonal de cima à direita; no quadro 0 a etiqueta fica AO LADO da cabeça de J (à direita, na altura dos olhos, nunca sobre
// o rosto); desce pelo lado direito, atravessa o papel abaixo do queixo em «janeiro» (impulso) e bate em `bate`. Antes do
// quadro 0 (o fim do capítulo 5) vem chegando de fora do quadro, pela mesma diagonal.
type PC = [number, number, number, number, number];
const ROTA = (bate: number, imp: number): PC[] => [
  [-0.6, 640, -900, 0.75, 16], [0, 390, -566, 0.75, 10], [imp - 0.05, 338, -150, 0.9, 4],
  [imp + 0.3, 8, -250, 1, -3], [bate - 0.16, 8, -250, 1, -3], [bate, 0, 0, 1, 0],
];
const rota = (NOW: number, bate: number, imp: number) => {
  const R = ROTA(bate, imp);
  if (NOW <= R[0][0]) return R[0];
  let i = 1;
  while (i < R.length - 1 && NOW > R[i][0]) i++;
  const [t0, ...a] = R[i - 1], [t1, ...b] = R[i], u = clamp((NOW - t0) / (t1 - t0));
  // −0,6 → 0: reta (já andando no quadro 0); 0 → impulso: sai rápido e assenta; a batida acelera; o resto, suave
  const e = i === 1 ? u : i === 2 ? outC(u) : i === R.length - 1 ? u * u : u * u * (3 - 2 * u);
  return [NOW, ...a.map((v, j) => v + (b[j] - v) * e)] as PC;
};
const VERDE = "#17803d";
const Carimbo: React.FC<{ bate: number; imp: number; larg: number }> = ({ bate, imp, larg }) => {
  const NOW = useNow(), u = NOW - bate;
  const sobe = u > 0.12 ? outC((u - 0.12) / 0.45) : 0, [, rx, ry, sc, gi] = u >= 0 ? [0, 0, 0, 1, 0] : rota(NOW, bate, imp);
  const x = rx + 500 * sobe, y = ry - 1300 * sobe, o = u > 0.45 ? 1 - clamp((u - 0.45) / 0.15) : 1;
  if (o <= 0) return null;
  const HS = 400, bloco = 172, borr = 26, k = larg * 0.22, tremor = u > 0 && u < 0.07 ? 3 * Math.sin(u * 300) : 0;
  return (
    <div style={{ position: "absolute", left: x - larg / 2 + tremor, top: y - HS, width: larg, height: HS, opacity: o, ...BALOO,
      transform: `rotate(${gi + 8 * sobe}deg) scale(${sc})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: (larg - k) / 2, top: 0, width: k, height: k, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #d39a58, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: k * 0.85, width: larg * 0.12, height: HS - bloco - borr - k * 0.85, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, top: HS - bloco - borr, width: larg, height: bloco, borderRadius: 12, background: "linear-gradient(#c28545, #8a5222)", border: "5px solid #2a1406", boxSizing: "border-box", boxShadow: "0 8px 12px rgba(0,0,0,.4)" }}>
        <div style={{ position: "absolute", left: 14, right: 14, top: 12, bottom: 12, background: "#fbf8ef", borderRadius: 6, border: `4px solid ${VERDE}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: VERDE }}>
          <div style={{ fontSize: 78, lineHeight: 0.95 }}>R$ 1.743</div>
          <div style={{ fontSize: 44, lineHeight: 1.0, letterSpacing: 4 }}>JANEIRO</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: larg * 0.03, top: HS - borr, width: larg * 0.94, height: borr, background: VERDE, border: "4px solid #0e3a1c", borderRadius: 4, boxSizing: "border-box" }} />
    </div>
  );
};
const Dedao: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <svg width={70} height={100} viewBox="0 0 70 100" style={{ position: "absolute", left: x - 35, top: y - 50, transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}>
    <path d="M10 95 C 4 60, 6 30, 22 12 C 34 0, 52 6, 54 24 C 56 44, 50 70, 46 95 Z" fill="#c98c5c" stroke="#1a1410" strokeWidth={6} strokeLinejoin="round" />
    <path d="M24 22 C 30 16, 42 16, 44 26" fill="none" stroke="#9a6440" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

// ---------- o holerite de J (540 × 750 px de desenho) ----------
const HOL = { dw: 540, dh: 750, marca: [292, 446] as V2 };
const Holerite: React.FC<{ bate: number; imp: number; luz: number }> = ({ bate, imp, luz }) => {
  const NOW = useNow(), batido = NOW >= bate, g = outC(lin(NOW, luz, luz + 0.3));
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: "#1c1a17" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 8, boxShadow: "0 14px 30px rgba(0,0,0,.5)", border: "4px solid #2a221a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 92, background: "#1f5a3a", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", padding: "0 30px", boxSizing: "border-box" }}>
        <span style={{ color: "#fff", fontSize: 54, lineHeight: 1 }}>HOLERITE</span>
      </div>
      <div style={{ position: "absolute", left: 30, top: 114, fontSize: 43, lineHeight: 1 }}>EMPREGADA DOMÉSTICA</div>
      <div style={{ position: "absolute", left: 22, right: 22, top: 172, height: 4, background: "#2a221a", opacity: 0.25 }} />
      <div style={{ position: "absolute", left: 32, top: 192, fontSize: 36, lineHeight: 1, color: "#56625b" }}>SALÁRIO</div>
      {/* o marca-texto amarelo em «mínimo?» */}
      <div style={{ position: "absolute", left: 24, top: 238, width: 470 * g, height: 118, background: "rgba(255,214,40,.75)", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 36, top: 236, lineHeight: 1, color: batido ? "#8a8480" : "#1c1a17", whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 72 }}>R$ </span><span style={{ fontSize: 126 }}>1.621</span>
      </div>
      {batido ? <div style={{ position: "absolute", left: 26, top: 292, width: 460, height: 14, background: "#c81e1e", transform: "rotate(-5deg)", borderRadius: 7 }} /> : null}
      <div style={{ position: "absolute", left: HOL.marca[0] - 260, top: HOL.marca[1] - 110, width: 520, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Marca txt={<>R$ 1.743<br /><span style={{ fontSize: 54, letterSpacing: 4 }}>JANEIRO</span></>} em={bate} fs={90} cor={VERDE} rot={-7} style={{ background: "rgba(240,255,240,.35)" }} />
      </div>
      <div style={{ position: "absolute", left: 22, right: 22, top: 560, height: 4, background: "#2a221a", opacity: 0.25 }} />
      {[592, 632, 672, 708].map((y, i) => <div key={y} style={{ position: "absolute", left: 34, width: 300 + 120 * ((i * 37) % 3) / 2, top: y, height: 16, borderRadius: 8, background: "rgba(60,60,50,.16)" }} />)}
      <Dedao x={8} y={620} /><Dedao x={532} y={606} flip />
      <div style={{ position: "absolute", left: HOL.marca[0], top: HOL.marca[1] }}><Carimbo bate={bate} imp={imp} larg={400} /></div>
    </div>
  );
};
const bob = (tt: number): Mv => ({ dx: 5 * Math.sin(tt * 2.1), dy: 4 * Math.sin(tt * 3.3 + 1) });

// cartão branco que surge com um pulo em t0 e sai voando para cima em `sai`
const Cartao: React.FC<{ w: number; h: number; t0: number; sai?: number; rot?: number; bate?: number; children: React.ReactNode }> = ({ w, h, t0, sai, rot = -3, bate, children }) => {
  const NOW = useNow(), u = NOW - t0;
  if (u < 0) return null;
  const fora = sai ? Math.pow(lin(NOW, sai, sai + 0.35), 2) : 0, b = bate !== undefined && NOW >= bate ? 0.12 * Math.exp(-(NOW - bate) / 0.12) * Math.cos((NOW - bate) * 26) : 0;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${-1700 * fora}px) rotate(${rot + 6 * fora}deg) scale(${pulo(u) * (1 + b)})` }}>
      <div style={{ ...BALOO, width: w - 16, height: h - 16, background: "#fbf8ef", border: "7px solid #1c1a17", borderRadius: 22, boxShadow: "0 14px 30px rgba(0,0,0,.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", boxSizing: "border-box" }}>{children}</div>
    </div>
  );
};

// =====================================================================================================================
// sA · a cozinha (0 → T_RUA)
// =====================================================================================================================
const D_J = 9.49, D_D = 9.495, D_G = 9.485, PH = 580;
const J1 = Pf(COZ, "j-holerite", 370, 1150, D_J, PH, { life: 0, shadow: true, mv: bob,
  swap: [[T_NAO, "j-desconfia.png"], [T_DOM, "j-ref.png"], [T_UMA, "j-conta.png"]] });
const JA = mundo(J1, "j-holerite");
// o papel na mão dela (recorte: papel x 230–380, y 405–510 de 501 × 1384) desenhado maior que o pintado, com os dedões por cima
const HOL_C: V2 = [JA.xw - JA.ww / 2 + 0.609 * JA.ww, JA.yF - JA.hw + 0.375 * JA.hw];
const HOL_H = 0.264 * JA.hw, HOL_W = (HOL_H * HOL.dw) / HOL.dh, D_HOL = D_J - 0.01;
const holerite = (): Layer => Hw(<Holerite bate={T_AUM} imp={T_JAN} luz={T_MIN + 0.05} />, HOL_C, D_HOL, HOL_W, HOL_H, HOL.dw, HOL.dh, { mv: bob, to: T_NAO });
// câmera do quadro 0 (a emenda do capítulo 5 termina aqui): papel com 712 px de altura (37% do quadro), centro a 0,449 da
// altura; acima dele, o carimbo com a etiqueta legível; o topo do cabo a ≈ 10%
// o papel à esquerda do meio (0,389 da largura) e com o centro a 0,453 da altura: o rosto de J inteiro acima dele (só o alto
// do cabelo sai do quadro), e à direita da cabeça o lugar do carimbo que chega
const cH = (px: number): C3 => cam(HOL_C, D_HOL, D_HOL - (HOL_H * F) / px, 0.389, 0.453);
const CP0 = cH(628), CP1 = cH(690); // de −0,5 s ao carimbo: o papel vai de 628 a 690 px (≈ 655 px no quadro 0)

// D e G entram pela direita (deslocamento em px da pintura)
const anda = (tt: number, t0: number, dist: number) => dist * (1 - outC(lin(tt, t0 - 0.35, t0 + 0.2)));
const passo = (tt: number, t0: number) => (tt > t0 - 0.35 && tt < t0 + 0.2 ? -Math.abs(Math.sin(tt * 15)) * 14 : 0);
const DX_D = 520, DX_G = 460;
const D1 = Pf(COZ, "d-cartao", 515, 1150, D_D, PH, { life: 1, shadow: true, from: T_APO - 0.36, swap: [[T_GANHAR, "d-conta.png"]],
  mv: (tt) => ({ dx: anda(tt, T_APO, DX_D) * PXC, dy: passo(tt, T_APO) * PXC }) });
const G1 = Pf(COZ, "g-esmalte", 662, 1150, D_G, 565, { life: 1, shadow: true, from: T_MANI - 0.36, swap: [[T_PAGAR, "g-susto.png"]],
  mv: (tt) => ({ dx: anda(tt, T_MANI, DX_G) * PXC, dy: passo(tt, T_MANI) * PXC }) });

// os crachás e o «?» numa camada só, desenhada em px da pintura (região x 150–910, y 380–900)
const GR = { x0: 150, y0: 380, w: 760, h: 560 }, D_GR = 9.47;
const Cracha: React.FC<{ x: number; y: number; t0: number; txt: string; sub?: string; t1?: number; fs?: number; cor: string }> = ({ x, y, t0, txt, sub, t1, fs = 24, cor }) => {
  const NOW = useNow(), u = NOW - t0;
  if (u < 0) return null;
  const v = t1 === undefined ? 0 : NOW >= t1 ? pulo(NOW - t1) : -1;
  return (
    <div style={{ position: "absolute", left: x - 80, top: y - 44, width: 160, height: 88, transform: `scale(${pulo(u) * (1 - 0.15 * outC(lin(NOW, T_UMA, T_UMA + 0.4)))})`, transformOrigin: "50% 0%" }}>
      <svg width={160} height={24} style={{ position: "absolute", left: 0, top: -20, overflow: "visible" }}>
        <path d="M 62 24 L 70 2 M 98 24 L 90 2" stroke={cor} strokeWidth={6} fill="none" strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", border: "5px solid #1c1a17", borderRadius: 12, boxShadow: "0 6px 12px rgba(0,0,0,.4)", overflow: "hidden", ...BALOO }}>
        <div style={{ height: 13, background: cor }} />
        <div style={{ textAlign: "center", fontSize: fs, lineHeight: 1.12, color: "#1c1a17", whiteSpace: "nowrap", marginTop: sub ? 4 : 12 }}>
          {txt}{v >= 0 && sub && sub.startsWith(" ·") ? <span style={{ display: "inline-block", color: "#c81e1e", transform: `scale(${v})` }}>{sub}</span> : null}
        </div>
        {sub && !sub.startsWith(" ·") && v >= 0 ? <div style={{ textAlign: "center", fontSize: 14.5, lineHeight: 1.1, color: "#56625b", whiteSpace: "nowrap", transform: `scale(${v})` }}>{sub}</div> : null}
      </div>
    </div>
  );
};
// o «?» vermelho: aparece em «Uma» sobre D, pula para J, volta a D e para sobre G em «pagar»
const PULOS: [number, number, number][] = [[T_UMA, 505, 490], [T_DELAS + 0.05, 370, 490], [T_GANHAR, 505, 490], [T_PAGAR, 655, 505]];
const Interroga: React.FC = () => {
  const NOW = useNow();
  if (NOW < PULOS[0][0]) return null;
  let i = 0;
  while (i + 1 < PULOS.length && NOW >= PULOS[i + 1][0] - 0.24) i++;
  const [t1, x1, y1] = PULOS[i], prev = PULOS[Math.max(0, i - 1)];
  const p = i === 0 ? 1 : clamp((NOW - (t1 - 0.24)) / 0.24), x = prev[1] + (x1 - prev[1]) * p - GR.x0, y = prev[2] + (y1 - prev[2]) * p - Math.sin(Math.PI * p) * 90 - GR.y0;
  const fim = NOW >= T_PAGAR, k = (i === 0 ? pulo(NOW - t1) : 1) * (fim ? 1.25 + 0.1 * Math.exp(-(NOW - T_PAGAR) * 5) * Math.sin((NOW - T_PAGAR) * 40) : 1);
  return <div style={{ position: "absolute", left: x - 60, top: y - 75, width: 120, height: 150, ...BALOO, fontSize: 140, lineHeight: 1, color: "#d11a1a", textAlign: "center",
    WebkitTextStroke: "7px #3a0606", paintOrder: "stroke fill", transform: `rotate(${8 * Math.sin(NOW * 7)}deg) scale(${k})` }}>?</div>;
};
const Grupo: React.FC = () => {
  const NOW = useNow(), dD = anda(NOW, T_APO, DX_D), dG = anda(NOW, T_MANI, DX_G);
  const o = (x: number) => x - GR.x0, q = (y: number) => y - GR.y0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Cracha x={o(370)} y={q(830)} t0={T_DOM + 0.03} txt="DOMÉSTICA" sub="CARTEIRA ASSINADA" t1={T_CART} cor="#2a6fb8" />
      <Cracha x={o(508 + dD)} y={q(872) + passo(NOW, T_APO)} t0={T_APO + 0.2} txt="APOSENTADA" sub="DO INSS" t1={T_INSS} cor="#c0392b" />
      <Cracha x={o(652 + dG)} y={q(842) + passo(NOW, T_MANI)} t0={T_MANI + 0.2} txt="MANICURE" sub=" · MEI" t1={T_MEI} fs={18.5} cor="#1f7a4a" />
      <Interroga />
    </div>
  );
};
const grupo = (): Layer => Hw(<Grupo />, Wc(COZ, GR.x0 + GR.w / 2, GR.y0 + GR.h / 2, D_GR), D_GR, (GR.w * PXC * D_GR) / F, (GR.h * PXC * D_GR) / F, GR.w, GR.h, { from: T_DOM - 0.05 });

// câmeras de sA
const CM: C3 = cam(noCorpo(J1, "j-holerite", 0.5, 0.25), D_J, 4.0, 0.5, 0.455);                 // J sorri com o holerite
const CJ: C3 = cam(Wc(COZ, 370, 800, D_J), D_J, 1.6, 0.42, 0.5);                               // «Três pessoas»: J
const CD: C3 = cam(Wc(COZ, 505, 800, D_D), D_D, 1.6, 0.5, 0.5);                                  // D entra
const CGm: C3 = cam(Wc(COZ, 655, 815, D_G), D_G, 1.6, 0.56, 0.5);                                // G entra
const CW: C3 = cam(Wc(COZ, 515, 860, D_J), D_J, 0.2);                                           // as três na cozinha: «Uma delas»
const CG: C3 = cam(noCorpo(G1, "g-esmalte", 0.5, 0.34), D_G, 2.4, 0.5, 0.5);                    // G em «pagar» (crachás acima da legenda)
const D_CARD = 9.2;
const card122 = (): Layer => tela(
  <Cartao w={600} h={255} t0={T_CENTO} sai={T_TRES - 0.05} bate={T_DOIS}>
    <div style={{ whiteSpace: "nowrap", lineHeight: 1, color: VERDE }}><span style={{ fontSize: 110 }}>+ R$ </span><span style={{ fontSize: 176 }}>122</span></div>
  </Cartao>, CM, D_CARD, 240, 198, 600, 255, { from: T_CENTO - 0.01, to: T_TRES + 0.45 });
const camA: Key[] = [
  kc(-0.5, CP0), kc(-0.49, CP0),
  kc(T_AUM - 0.04, CP1, "o"),                                                                      // empurra devagar; o carimbo bate em «aumentar»
  kc(T_AUM + 0.6, CM, "io"), kc(T_NAO - 0.06, CM, "l", 0, 16, -6),                                 // recua: J sorri; «+ R$ 122»
  kc(T_NAO + 0.25, CM, "o", 0, 20, 8, -0.25), kc(T_TRES - 0.02, CM, "l", 0, 26, 10, -0.3),         // «não é pra todo mundo»: o sorriso trava
  kc(T_TRES + 0.55, CJ, "io"), kc(T_APO - 0.35, CJ, "l", 0, 14, -6, 0.15),                        // «Três pessoas»: J, o crachá
  kc(T_APO + 0.3, CD, "io"), kc(T_MANI - 0.35, CD, "l", 0, 14, -6, 0.15),                         // D entra
  kc(T_MANI + 0.3, CGm, "io"), kc(T_UMA - 0.05, CGm, "l", 0, 10, -6, 0.15),                       // G entra
  kc(T_UMA + 0.4, CW, "io"), kc(T_VAI - 0.05, CW, "l", 0, 20, -14, 0.35),                         // «Uma delas»: o «?» pula
  kc(T_PAGAR + 0.06, CG, "o"), kc(T_RUA - 0.2, CG, "l", 0, 6, 4),                                  // «vai pagar»: G
  kc(T_RUA + 0.04, CG, "i", 6, 160, 0),                                                           // chicote para a direita
];
export const C0: C3 = camAt(camA, 0).slice(1, 4) as C3;
const sA: Shot = { a: 0, b: T_RUA, hits: [T_AUM, T_PAGAR], tone: "url(#m1a)", cam: camA, focus: D_J,
  atmos: { poeira: 16, seed: 5, raios: { x: 0.25, ang: -20, forca: 0.45 } },
  layers: [filtroL("m1a", camA, (tt) => sino(tt, T_RUA - 0.22, T_RUA, T_RUA + 1, 46)), ...fatias(COZ), J1, holerite(), D1, G1, grupo(), card122()] };

// =====================================================================================================================
// sB · a rua do bairro (T_RUA → FIM1)
// =====================================================================================================================
const D_C = 10.62;
// a dança: pula e balança até «parar»; congela no meio do passo até «rapaz»
const danca = (tt: number) => ({ dy: -Math.abs(Math.sin(tt * 8.5)) * 34, rot: 7 * Math.sin(tt * 8.5) });
const C1 = Pf(RUA, "c-danca", 470, 1075, D_C, 560, { life: 0, shadow: true,
  swap: [[T_RAPAZ, "c-decepcao.png"], [T_PATRAO, "c-celular.png"], [T_APOS, "c-decepcao.png"]],
  mv: mvW(D_C, (tt) => (tt < T_PARAR ? danca(tt) : tt < T_RAPAZ ? danca(T_PARAR) : { dy: 0, rot: 0 })) });
const CB1: C3 = cam(noCorpo(C1, "c-danca", 0.5, 0.42), D_C, 3.0, 0.5, 0.6);       // C dança, o balão
const CB2: C3 = cam(noCorpo(C1, "c-decepcao", 0.5, 0.34), D_C, 3.9, 0.5, 0.56);   // «Pode parar»: C congela; «sozinho»
const CB3: C3 = cam(noCorpo(C1, "c-decepcao", 0.5, 0.3), D_C, 1.5, 0.5, 0.56);    // «Acima do mínimo»: as placas
const CB4: C3 = cam(noCorpo(C1, "c-decepcao", 0.5, 0.25), D_C, 1.7, 0.4, 0.6);    // «aposentado»: o cartão; a janela à direita
// o balão do C (px do quadro com a câmera em CB1)
const Balao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = NOW - (T_RUA + 0.06), sai = lin(NOW, T_PODE + 0.05, T_PODE + 0.25), s = lin(NOW, T_SOBE + 0.1, T_SOBE + 0.3);
  if (u < 0 || sai >= 1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${pulo(u) * (1 - sai)})`, transformOrigin: "60% 100%", ...BALOO }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${w * 0.55} ${h * 0.8} L ${w * 0.66} ${h * 1.06} L ${w * 0.72} ${h * 0.78} Z`} fill="#fff" stroke="#1c1a17" strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.82, background: "#fff", border: "8px solid #1c1a17", borderRadius: h * 0.3, boxSizing: "border-box",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>
        <div style={{ fontSize: 58, lineHeight: 1 }}>MAS EU GANHO</div>
        <div style={{ whiteSpace: "nowrap", lineHeight: 1, color: "#c81e1e" }}><span style={{ fontSize: 92 }}>R$ </span><span style={{ fontSize: 150 }}>2 MIL!</span></div>
      </div>
      {s > 0 ? <div style={{ position: "absolute", left: w * 0.93, top: h * 0.4, width: 150, height: 150, borderRadius: "50%", background: "#2f9e57", border: "7px solid #0e3a1c",
        display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 74, lineHeight: 1, transform: `scale(${pulo(NOW - T_SOBE - 0.1)})` }}>▲?</div> : null}
    </div>
  );
};
const balao = (): Layer => tela(<Balao w={560} h={330} />, CB1, D_C - 0.3, 170, 200, 560, 330, { from: T_RUA + 0.05, to: T_PODE + 0.3 });
// o carimbo preto «SOZINHO, NÃO» que cai no peito dele em «sozinho»
const PEITO: V2 = noCorpo(C1, "c-decepcao", 0.5, 0.335);
const sozinho = (): Layer => Hw(<div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
  <Marca txt={<>SOZINHO,<br />NÃO</>} em={T_SOZ} fs={84} cor="#141414" rot={-9} cai={700} style={{ background: "rgba(255,255,255,.55)" }} /></div>,
  PEITO, D_C - 0.06, 380, 272, 460, 330, { from: T_SOZ - 0.17, to: T_E + 0.05 });
// as duas placas pela rua, penduradas: descem em «Acima», acendem em «patrão» e «sindicato», sobem em «E aposentado»
const Placa: React.FC<{ x: number; txt: string; t0: number; acende: number; fs: number; k: number; dy?: number }> = ({ x, txt, t0, acende, fs, k, dy = 0 }) => {
  const NOW = useNow(), a = Math.max(0, NOW - t0);
  const desce = (1 - outC(lin(NOW, t0, t0 + 0.32))) * -520 - Math.pow(lin(NOW, T_SOBEM, T_SOBEM + 0.3), 2) * 1500;
  const rot = 9 * Math.exp(-2.6 * a) * Math.sin(8.5 * a + k);
  const pisca = NOW >= acende && NOW < acende + 0.1 && Math.floor((NOW - acende) * 30) % 2 === 1;
  const ac = NOW >= acende && !pisca, v = ac ? pulo(NOW - acende) : 1;
  return (
    <div style={{ position: "absolute", left: x - 185, top: dy, width: 370, height: 300, transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={370} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={80} y1={-800} x2={90} y2={96} stroke="#3a2a1a" strokeWidth={6} />
        <line x1={290} y1={-800} x2={280} y2={96} stroke="#3a2a1a" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 90, width: 370, height: 180, background: "#2a1d14", border: "8px solid #c9a24a", borderRadius: 16, boxSizing: "border-box",
        boxShadow: ac ? "0 0 40px rgba(255,210,90,.75), 0 10px 20px rgba(0,0,0,.5)" : "0 10px 20px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", ...BALOO }}>
        <div style={{ fontSize: fs, lineHeight: 1, color: ac ? "#fff3c4" : "#6a5a44", textShadow: ac ? "0 0 14px #ffcf4a, 0 0 32px #ffb020" : "none", transform: `scale(${v})`, whiteSpace: "nowrap" }}>{txt}</div>
      </div>
      <div style={{ position: "absolute", left: 296, top: 52, width: 100, height: 100, borderRadius: "50%", background: ac ? "#d11a1a" : "#5a2a22", border: "6px solid #fff", display: "flex",
        alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 70, lineHeight: 1, ...BALOO, transform: `scale(${v})`, boxShadow: ac ? "0 0 24px rgba(255,60,40,.8)" : "none" }}>?</div>
    </div>
  );
};
const placas = (): Layer => tela(<div style={{ position: "absolute", inset: 0 }}>
  <Placa x={185} txt="PATRÃO" t0={T_ACIMA} acende={T_PATRAO} fs={88} k={0} />
  <Placa x={555} txt="SINDICATO" t0={T_ACIMA + 0.12} acende={T_SIND} fs={64} k={1.3} dy={90} />
</div>, CB3, D_C - 0.4, 170, 230, 740, 420, { from: T_ACIMA - 0.02, to: T_E + 0.4 });
// o cartão «ACIMA DO MÍNIMO: SÓ A INFLAÇÃO»
const inflacao = (): Layer => tela(
  <Cartao w={560} h={270} t0={T_E + 0.08} rot={-2}>
    <div style={{ fontSize: 54, lineHeight: 1.05 }}>ACIMA DO MÍNIMO:</div>
    <div style={{ fontSize: 70, lineHeight: 1.05, color: "#c81e1e", whiteSpace: "nowrap" }}>SÓ A INFLAÇÃO</div>
  </Cartao>, CB4, D_C - 0.5, 150, 420, 560, 270, { from: T_E + 0.07 });
// a janela da casa verde (vidro x 691–733, y 404–470 da pintura, na fatia do fundo): mostra a cozinha do 1º quadro do cap. 2
const JAN = { px: 712, py: 437, ph: 66, a: 0.62 }, D_JAN = 39.9;
const JAN_C: V2 = Wc(RUA, JAN.px, JAN.py, D_JAN), JAN_HP = JAN.ph * PXC;
const janela = (): Layer => janelaL(COZ, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN.a, { moldura: "nenhuma" });
const camB: Key[] = [
  kc(T_RUA - 0.02, CB1, undefined, -5, -300, 0), kc(T_RUA + 0.34, CB1, "o"), kc(T_PODE - 0.04, CB1, "l", 0, 14, -8, 0.15), // C dança
  kc(T_PARAR + 0.1, CB2, "o"), kc(T_SOZ - 0.06, CB2, "l", 0, 6, -4, 0.1),                                                  // congela
  kc(T_SOZ + 0.1, CB2, "o", 0, 0, 12, 0.25), kc(T_ACIMA - 0.04, CB2, "l", 0, -6, 14, 0.3),                                 // «sozinho, não»
  kc(T_ACIMA + 0.5, CB3, "io"), kc(T_E - 0.05, CB3, "l", 0, 24, -10, 0.2),                                                 // as placas
  kc(T_APOS + 0.3, CB4, "io"), kc(T_MERG, CB4, "l", 0, 10, -14, 0.15),                                                      // o cartão
  ...mergulhoJanela(T_MERG + 0.01, FIM1, [CB4[0] + 10, CB4[1] - 14], CB4[2] + 0.15, JAN_C, D_JAN, JAN_HP),
];
const focoB = (tt: number) => (tt < T_MERG ? D_C : D_C + (D_JAN - D_C) * outC(lin(tt, T_MERG, FIM1 - 0.25)));
const sB: Shot = { a: T_RUA, b: FIM1, fade: 0, hits: [T_SOZ], tone: "url(#m1b)", cam: camB, focus: focoB,
  atmos: { poeira: 14, seed: 21, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [filtroL("m1b", camB, (tt) => sino(tt, T_RUA - 1, T_RUA, T_RUA + 0.3, 46)), ...fatias(RUA).map((L) => (L.fatia?.i === 1 ? { ...L, mv: (tt: number) => ({ o: 1 - lin(camAt(camB, tt)[3], 21, 25) }) } : L)), janela(), C1, balao(), sozinho(), placas(), inflacao()] };

export const SHOTS: Shot[] = [sA, sB];
// o laço: o capítulo 5 termina no quadro 0 deste plano (mesmas camadas, mesma câmera C0 em t = 0). camS1[0..1] = chaves de
// −0,5 s (a mesma pose); camS1[2] = o fim do empurrão lento (o carimbo bate). O papel é a camada HTML em D_HOL. O carimbo
// de madeira (400 px de largura × escala 0,75, girado) fica à direita do papel, x ≳ 530 do desenho de 540 × 750, de −0,6 s
// ao quadro 0 (ROTA): longe da janela do mergulho do capítulo 5 (x 2–68, y 60–177).
export const LACO = { s1: sA, camS1: camA, C0, D_HOL };
export const SONDA = { HOL_C, HOL_W, HOL_H, D_HOL, C0, CM, CW, CG, CB1, CB2, CB3, CB4, JAN_C, JAN_HP, PEITO, T_MERG };
