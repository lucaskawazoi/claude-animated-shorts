import { t, fim, SEC } from "./fis-base";
// Capítulo 6 de «O fiscal de graça» (QP1912, Quem Paga?, em pé, filme em camadas): 75,903 → 84,922 s (p7, linha 6 do plano.md).
// sM · a cozinha, quente (A6 → T_CUT): entra na pintura em z = 0, sem ninguém (a janela da casa da rua do cap. 5 mostra isto);
//      K (k-celular, o crachá «FISCAL DA RECEITA» no peito) e B (b-espera, a mão estendida esperando o pagamento) sobem do
//      chão. «amigo:»: o crachá brilha. «imposto é dele,»: a câmera vai a B e, em «dele,», a guia «IMPOSTO DO PEDREIRO» pula
//      sobre a mão dele. «mas»: chicote até K; o celular salta grande (tela: «PIX ENVIADO · PARA: PEDREIRO») e a guia voa da mão
//      de B para a tela, pequena; «seu.»: a etiqueta vermelha «NA SUA CONTA» bate na guia e K se assusta (k-susto). «Manda»: o
//      celular volta para a mão, a câmera abre nos dois e o cartão «MANDA PRA QUEM PAGA PEDREIRO NO PIX» cai no alto; B dá um
//      pulinho de impaciência em «paga». «E antes»: a câmera vai a K; «próximo»: o celular salta de novo, «PRÓXIMO PIX · ENVIAR?»
//      com o botão pulsando; «pergunta:»: o celular volta, K olha o próprio peito (k-cracha) e a câmera desce até o crachá;
//      «quem»: o crachá enche o meio do quadro; «fiscal»: o crachá acende e a câmera sobe ao rosto de K; o clarão do crachá
//      leva ao laço.
// sL · a emenda (T_CUT → FIM6), só com o LACO do fis1.tsx (cópia do jeito do trz7): as camadas do quadro 0 do capítulo 1 no
//      relógio dele (t − T_LAST; as HTML atrasadas pelo Freeze) e a câmera, que vem de trás no meio do borrão e do clarão,
//      assenta na câmera do quadro 0. Sem o LACO, sM vai até o fim e termina com K de novo no celular, rosto grande.
// Sem impacto (cap. 6 não tem palavra-soco). Sem carimbo (nenhum carimbo do canal neste capítulo). Efeitos: som/fis6.json.
import React from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { FRAME, FPS, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";
import * as D1 from "./fis1";

// =====================================================================================================================
// tempos
// =====================================================================================================================
export const A6 = SEC.p7.start, FIM6 = SEC.p7.end;                 // 75,903 → 84,922
const T_AMIGO = t("p7", "amigo:"), F_AMIGO = fim("p7", "amigo:"), T_IMPOSTO = t("p7", "imposto"), T_DELE = t("p7", "dele,");
const T_MAS = t("p7", "mas"), T_RISCO = t("p7", "risco"), T_SEU = t("p7", "seu."), F_SEU = fim("p7", "seu.");
const T_MANDA = t("p7", "Manda"), T_PAGA = t("p7", "paga"), T_E = t("p7", "E", 3), T_ANTES = t("p7", "antes"), T_PROX = t("p7", "próximo");
const T_PERG = t("p7", "pergunta:"), F_PERG = fim("p7", "pergunta:"), T_QUEM = t("p7", "quem", 2), T_FISCAL = t("p7", "fiscal");
const T_AGORA = t("p7", "agora?", 2);
const N_LAST = Math.round(FIM6 * FPS) - 1, T_LAST = N_LAST / FPS;  // o último quadro do filme (2547 → 84,900)
const T_CUT = T_FISCAL + 0.22;                                       // sM → sL, no pico do clarão do crachá
const POP = { K: A6 + 0.32, B: A6 + 0.5 };

// =====================================================================================================================
// cena e limites da câmera (fatias: 4º número de cada faixa de public/quempaga/prof/cen-cozinha-prof.json)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const fundo = (c: Cena, tt: number): Layer[] =>
  [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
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
// câmera para o ponto p (profundidade d) cair na fração (fx, fy) do quadro, com a câmera em z (sem mostrar beirada)
const kc = (tt: number, p: V2, d: number, z: number, fx = 0.5, fy = 0.5, e?: Key[5]): Key => K(tt, cabe(COZ, mira(p, d, z, fx, fy), z), z, 0, e);
// fração do quadro em que cai o ponto de mundo p (profundidade d) com a câmera em c
const naFr = (c: Key, p: V2, d: number): [number, number] => {
  const k = F / (d - c[3]);
  return [0.5 + ((p[0] - c[1]) * k) / (2 * FRAME.W2), 0.5 + ((p[1] - c[2]) * k) / (2 * FRAME.H2)];
};

// =====================================================================================================================
// gente (cópia do trz7, com pulo): pé no ponto (px, py) da pintura, ph px de pintura de altura; a cabeça no x da âncora
// (HX corrige b-espera, que não tem a cabeça medida: o rosto está em 0,37 da largura, a mão estendida à esquerda)
// =====================================================================================================================
const HX: Record<string, number> = { "b-espera": 0.37 };
const hx = (src: string) => HX[src] ?? DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { pop?: number; pulo?: number };
const qualPose = (poses: Pose) => (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { pop, pulo, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -((resto.flip ? 1 - hx(src) : hx(src)) - 0.5) * Hh * asp(src);
  const qual = qualPose(poses);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const pu = pop !== undefined ? lin(tt, pop, pop + 0.32) : 1, pl = pulo !== undefined ? lin(tt, pulo, pulo + 0.3) : 0;
      return { dx: cab(qual(tt)),
        dy: (pop !== undefined ? (1 - outC(pu)) * pw(c, ph * 0.5, d) - Math.sin(Math.PI * pu) * pw(c, 30, d) : 0)
          - (pl > 0 && pl < 1 ? Math.sin(Math.PI * pl) * pw(c, 40, d) : 0),
        rot: 1.1 * Math.sin(tt * 2.6 + k), s: 1 + 0.012 * Math.sin(tt * 5.2 + k),
        o: pop !== undefined ? clamp((tt - pop) / 0.08) : 1 };
    }),
    ...resto,
    ...(pop !== undefined ? { from: pop } : {}),
  };
};
// ponto (fx, fy) da imagem de quem está em gente(c, [[0, src]], [px, py, ph], d), em mundo
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const w = ph * asp(src);
  return Wc(c, px + (fx - hx(src)) * w, py - ph + fy * ph, d);
};

// =====================================================================================================================
// peças: filtro (borrão + clarão), camada presa à tela, pulo (cópia do trz7)
// =====================================================================================================================
const FonteFiltro: React.FC<{ id: string; f: (tt: number) => [number, number, number] }> = ({ id, f }) => {
  const [bx, by, luz] = f(useNow());
  const s = (1 + 0.9 * luz).toFixed(3), c = (0.16 * luz).toFixed(3);
  return (
    <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
      <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation={`${Math.max(0, bx).toFixed(1)} ${Math.max(0, by).toFixed(1)}`} />
        <feComponentTransfer>
          <feFuncR type="linear" slope={s} intercept={c} /><feFuncG type="linear" slope={s} intercept={c} /><feFuncB type="linear" slope={s} intercept={(0.1 * luz).toFixed(3)} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], f: (tt: number) => [number, number, number]): Layer =>
  ({ html: <FonteFiltro id={id} f={f} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };

// camada HTML presa à tela: centro na fração (fx, fy) do quadro e altura hs px de tela (largura ws), qualquer que seja a
// câmera (keys); d só decide quem fica na frente (precisa ficar > z + 0,3 durante a vida dela). pos(tt) → [fx, fy, escala, opacidade]
const fixo = (el: React.ReactNode, keys: Key[], d: number, ws: number, hs: number, pos: (tt: number) => [number, number, number, number], extra: Partial<Layer> = {}): Layer => ({
  html: el, w: ws, h: hs, x: 0, y: 0, d, sharp: true,
  mv: (tt) => {
    const c = camAt(keys, tt), dist = d - c[3], [fx, fy, s, o] = pos(tt);
    const wx = c[1] + ((fx - 0.5) * 2 * FRAME.W2 * dist) / F, wy = c[2] + ((fy - 0.5) * 2 * FRAME.H2 * dist) / F;
    return { dx: (wx * F) / d, dy: (wy * F) / d, s: Math.max(0.001, (s * dist) / d), o };
  },
  ...extra,
});

const TINTA = "#1c1a17", VERMELHO = "#c0241c", PIXCOR = "#16a58e";

// o crachá «FISCAL DA RECEITA» (projeto 300 × 210), com o brilho (g de 0 a 1) e o clarão do laço (fl de 0 a 1)
const Cracha: React.FC<{ g: (tt: number) => number; fl: (tt: number) => number }> = ({ g, fl }) => {
  const NOW = useNow(), b = g(NOW), x = fl(NOW);
  return (
    <div style={{ width: 300, height: 210, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", left: -230, top: -210, width: 760, height: 630, borderRadius: "50%",
        background: `radial-gradient(closest-side, rgba(255,240,160,${Math.min(1, 0.85 * b + 0.9 * x).toFixed(3)}), rgba(255,220,110,0))` }} />
      {[[-44, -50, 1], [332, 26, 0.8], [282, 230, 0.65]].map(([sx, sy, k], i) => {
        const e = Math.max(0, b - 0.45) / 0.55, r = 70 * k * e;
        return e > 0.02 ? (
          <svg key={i} width={2 * r} height={2 * r} viewBox="-1 -1 2 2" style={{ position: "absolute", left: sx - r, top: sy - r, overflow: "visible", transform: `rotate(${NOW * 90 + i * 30}deg)` }}>
            <path d="M 0 -1 Q 0.12 -0.12 1 0 Q 0.12 0.12 0 1 Q -0.12 0.12 -1 0 Q -0.12 -0.12 0 -1 Z" fill="#fff7c8" stroke="#e0a400" strokeWidth={0.06} />
          </svg>) : null;
      })}
      <div style={{ position: "absolute", left: 128, top: -26, width: 44, height: 40, borderRadius: 8, background: "#8b9099", border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", inset: 0, background: "#fbfaf4", border: `7px solid ${TINTA}`, borderRadius: 20, overflow: "hidden",
        boxShadow: `0 8px 14px rgba(0,0,0,.4), 0 0 ${Math.round(24 + 70 * b + 90 * x)}px rgba(255,226,120,${Math.min(1, 0.7 * b + 0.8 * x).toFixed(3)})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 46, background: "#1d4f8c" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontSize: 88, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>FISCAL</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontSize: 50, lineHeight: 1, color: "#1d4f8c", whiteSpace: "nowrap" }}>DA RECEITA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: `rgba(255,250,225,${(0.55 * x).toFixed(3)})` }} />
      </div>
    </div>
  );
};

// o celular grande (projeto 460 × 820): 1ª vez o Pix enviado (a guia cai na metade de baixo da tela); 2ª vez o próximo Pix
const Fone: React.FC<{ t2: number }> = ({ t2 }) => {
  const NOW = useNow(), segunda = NOW >= t2 - 0.05, bat = segunda ? 1 + 0.07 * Math.max(0, Math.sin((NOW - t2) * 9)) : 1;
  return (
    <div style={{ width: 460, height: 820, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, background: "#16171b", borderRadius: 64, boxShadow: "0 24px 50px rgba(0,0,0,.6)", border: "5px solid #000" }} />
      <div style={{ position: "absolute", left: 22, right: 22, top: 22, bottom: 22, background: "#f6f7f4", borderRadius: 46, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 118, background: PIXCOR, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 12 }}>
          <span style={{ color: "#fff", fontSize: 64, lineHeight: 1 }}>PIX</span>
        </div>
        {!segunda ? (
          <>
            <svg width={120} height={120} style={{ position: "absolute", left: 148, top: 140 }} viewBox="0 0 120 120">
              <circle cx={60} cy={60} r={54} fill={PIXCOR} /><path d="M 32 62 L 52 82 L 90 40" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ position: "absolute", left: 0, right: 0, top: 272, textAlign: "center", fontSize: 62, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>PIX ENVIADO</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 344, textAlign: "center", fontSize: 40, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>PARA: PEDREIRO</div>
          </>
        ) : (
          <>
            <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontSize: 66, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>PRÓXIMO PIX</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 256, textAlign: "center", fontSize: 42, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>PARA: PEDREIRO</div>
            <div style={{ position: "absolute", left: 58, right: 58, top: 470, height: 140, borderRadius: 70, background: PIXCOR, transform: `scale(${bat})`,
              display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 74, lineHeight: 1, boxShadow: "0 10px 20px rgba(0,0,0,.3)" }}>ENVIAR?</div>
          </>
        )}
      </div>
    </div>
  );
};

// a guia «IMPOSTO DO PEDREIRO» (projeto 360 × 300: o papel em cima; a etiqueta «NA SUA CONTA» bate embaixo em tg)
const Guia: React.FC<{ tg: number }> = ({ tg }) => {
  const NOW = useNow(), s = pulo(NOW, tg);
  return (
    <div style={{ width: 360, height: 300, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 360, height: 196, background: "linear-gradient(#fffdf6, #f1ecdf)", border: `6px solid ${TINTA}`,
        borderRadius: 14, boxShadow: "0 12px 22px rgba(0,0,0,.45)", transform: "rotate(-3deg)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "#8a2a22", color: "#fff", fontSize: 34, lineHeight: "46px", textAlign: "center" }}>GUIA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 56, textAlign: "center", fontSize: 58, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>IMPOSTO</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", fontSize: 50, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>DO PEDREIRO</div>
      </div>
      {NOW >= tg && (
        <div style={{ position: "absolute", left: 4, top: 170, width: 352, height: 112, background: VERMELHO, border: `6px solid ${TINTA}`, borderRadius: 16,
          transform: `rotate(4deg) scale(${s})`, transformOrigin: "50% 50%", boxShadow: "0 10px 18px rgba(0,0,0,.45)",
          display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 56, lineHeight: 1, whiteSpace: "nowrap" }}>NA SUA CONTA</div>
      )}
    </div>
  );
};

// o cartão «MANDA PRA QUEM PAGA PEDREIRO NO PIX» (projeto 760 × 290)
const Manda: React.FC = () => (
  <div style={{ width: 760, height: 290, position: "relative", boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26,
    border: `6px solid ${TINTA}`, boxShadow: "0 18px 40px rgba(0,0,0,.55)", ...BALOO, color: TINTA, textAlign: "center" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 18, fontSize: 52, lineHeight: 1 }}>MANDA PRA QUEM</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 84, fontSize: 92, lineHeight: 1, color: "#1d4f8c", whiteSpace: "nowrap" }}>PAGA PEDREIRO</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 190, fontSize: 76, lineHeight: 1, color: PIXCOR, whiteSpace: "nowrap" }}>NO PIX</div>
  </div>
);

// =====================================================================================================================
// sM · a cozinha
// =====================================================================================================================
// K à esquerda, B à direita e um passo atrás, com a mão estendida para o celular dela; os dois no chão da fatia p3 (9,5)
const K_P: P3 = [380, 1135, 540], B_P: P3 = [655, 1110, 575];
const D_K = 9.44, D_B = 9.47;
const T_SUSTO = T_SEU, T_VOLTA1 = T_MANDA, T_F2 = T_PROX, T_VOLTA2 = T_PERG;
const posesK: Pose = [[0, "k-celular"], [T_SUSTO, "k-susto"], [T_VOLTA1 + 0.2, "k-celular"], [T_VOLTA2 + 0.12, "k-cracha"]];
type Laco = { s1: Shot; camS1?: Key[]; cam?: Key[] };
const LACO = (D1 as unknown as { LACO?: Laco }).LACO;
if (!LACO) posesK.push([T_AGORA, "k-celular"]);
const kM = gente(COZ, posesK, K_P, D_K, { pop: POP.K });
const bM = gente(COZ, [[0, "b-espera"]], B_P, D_B, { pop: POP.B, pulo: T_PAGA });   // QP1912R: o pulinho continua em «paga»

// onde fica o crachá no peito de K, em cada pose (fração da imagem), e o celular na mão dela (k-celular)
const CR_FR: Record<string, [number, number]> = { "k-celular": [0.645, 0.405], "k-susto": [0.63, 0.43], "k-cracha": [0.6, 0.385] };
const CR_PH = 50;                                                    // largura do crachá em px da pintura
const D_CR = D_K - 0.03, CR_W = pw(COZ, CR_PH, D_CR), CR_H = CR_W * (210 / 300);
const crIn = (src: string) => naImg(COZ, src, K_P, D_CR, CR_FR[src][0], CR_FR[src][1]);
const CR0 = crIn("k-celular");
const baseK = (src: string) => Wc(COZ, K_P[0] + (0.5 - hx(src)) * K_P[2] * asp(src), K_P[1], D_K);
const poseK = qualPose(posesK);
// o crachá acompanha o corpo de K (o mesmo giro e o mesmo pulo, em volta do pé dela), e pula de lugar quando a pose troca
const comK = (tt: number): Mv => {
  const src = poseK(tt), m = kM.mv!(tt), r = ((m.rot ?? 0) * Math.PI) / 180, s = m.s ?? 1, dyK = ((m.dy ?? 0) * D_K) / F;
  const B0 = baseK(src), C = crIn(src), ox = C[0] - B0[0], oy = C[1] - B0[1];
  const nx = B0[0] + s * (ox * Math.cos(r) - oy * Math.sin(r)), ny = B0[1] + dyK + s * (ox * Math.sin(r) + oy * Math.cos(r));
  return { dx: ((nx - CR0[0]) * F) / D_CR, dy: ((ny - CR0[1]) * F) / D_CR, rot: (m.rot ?? 0) - 4, s, o: m.o };
};
const brilho = (tt: number) => 0.25 + 0.15 * Math.sin(tt * 4.4) + sino(tt, F_AMIGO - 0.3, F_AMIGO, F_AMIGO + 0.5, 0.75) + sino(tt, T_FISCAL - 0.05, T_FISCAL + 0.12, T_CUT + 0.3, 0.75);
const clarao = (tt: number) => (LACO ? sino(tt, T_FISCAL + 0.04, T_CUT, T_CUT + 0.4, 1) : 0);
const cracha = Hw(<Cracha g={brilho} fl={clarao} />, CR0, D_CR, CR_W, CR_H, 300, 210, { from: POP.K, mv: comK });

// enquadramentos
const DUO: V2 = Wc(COZ, 515, 860, D_K);
const ROSTO_K: V2 = naImg(COZ, "k-celular", K_P, D_K, hx("k-celular"), 0.183);
const FONE_K: V2 = naImg(COZ, "k-celular", K_P, D_K - 0.02, 0.32, 0.335);         // o celular na mão de K
const MIRA_K: V2 = naImg(COZ, "k-celular", K_P, D_K, 0.5, 0.3);                     // K de meio corpo
const PALMA_B: V2 = naImg(COZ, "b-espera", B_P, D_B, 0.15, 0.41);                    // a mão estendida de B
const MIRA_B: V2 = naImg(COZ, "b-espera", B_P, D_B, 0.3, 0.28);                      // entre o rosto e a mão de B
const CR2: V2 = crIn("k-cracha");                                                    // o crachá com K olhando para ele
const ROSTO_K2: V2 = naImg(COZ, "k-cracha", K_P, D_K, hx("k-cracha"), 0.2);
const Z_W = 1.3, Z_B = 3.1, Z_K = 2.7, Z_W2 = 0.8, Z_K2 = 2.9, Z_CR = 6.2;

const camM: Key[] = [
  K(A6, [0, 0], 0, 0),
  K(A6 + 0.3, [0, 0], 0, 0, "l"),                                    // a cozinha vazia (a janela da casa da rua mostrava isto)
  kc(F_AMIGO - 0.25, DUO, D_K, Z_W, 0.5, 0.52, "io"),                // «Se prepara, meu amigo:» os dois sobem do chão
  kc(T_IMPOSTO, DUO, D_K, Z_W + 0.1, 0.5, 0.52, "l"),                // o crachá brilha
  kc(T_DELE + 0.02, MIRA_B, D_B, Z_B, 0.5, 0.45, "io"),              // «o imposto é dele,»: B e a mão estendida
  kc(T_MAS, MIRA_B, D_B, Z_B + 0.1, 0.5, 0.45, "l"),
  kc(T_MAS + 0.3, MIRA_K, D_K, Z_K, 0.7, 0.43, "io"),               // «mas»: chicote até K (o celular salta à esquerda)
  kc(T_MANDA, MIRA_K, D_K, Z_K + 0.2, 0.7, 0.43, "l"),              // «o risco agora é seu.»
  kc(T_MANDA + 0.45, DUO, D_K, Z_W2, 0.5, 0.6, "io"),                // «Manda»: abre nos dois (o alto fica para o cartão)
  kc(T_E, DUO, D_K, Z_W2 + 0.15, 0.47, 0.6, "l"),
  kc(T_PROX + 0.05, MIRA_K, D_K, Z_K2, 0.68, 0.43, "io"),            // «E antes do próximo Pix,»: K de perto
  kc(T_PERG, MIRA_K, D_K, Z_K2 + 0.12, 0.68, 0.43, "l"),
  kc(T_QUEM, CR2, D_CR, Z_CR, 0.5, 0.5, "io"),                       // «pergunta: quem»: desce até o crachá
  kc(T_FISCAL, CR2, D_CR, Z_CR + 0.1, 0.5, 0.53, "l"),
  ...(LACO ? [kc(T_CUT, CR2, D_CR, Z_CR + 0.25, 0.5, 0.62, "io")]  // «fiscal»: sobe ao rosto; o crachá acende
    : [kc(T_AGORA, CR2, D_CR, Z_CR + 0.25, 0.5, 0.62, "io"), kc(T_LAST, ROSTO_K, D_K, 3.6, 0.5, 0.36, "io")]),
];
// foco: o fundo enquanto a cozinha está vazia, depois K/B (no mesmo chão)
const foco = (tt: number) => 40 + (D_K - 40) * lin(tt, A6 + 0.3, A6 + 0.9);

// o celular grande: salta da mão de K para a esquerda do quadro em «mas» e volta em «Manda»; salta de novo em «próximo»
// e volta em «pergunta:»
const FONE_AT: [number, number] = [0.3, 0.4], FONE_S = 0.85;
const T_F1 = T_MAS + 0.05;
const voo = (tt: number, t0: number, t1: number, de: [number, number], para: [number, number]) => {
  const u = outC(lin(tt, t0, t1));
  return [de[0] + (para[0] - de[0]) * u, de[1] + (para[1] - de[1]) * u - 0.05 * Math.sin(Math.PI * u)] as [number, number];
};
const naMao = (tt: number) => naFr(camAt(camM, tt), FONE_K, D_K - 0.02);
const foneLive = (tt: number, t0: number, t1: number): [number, number, number, number] | null => {
  if (tt < t0 - 0.01 || tt > t1 + 0.26) return null;
  if (tt <= t1) { const [x, y] = voo(tt, t0, t0 + 0.24, naMao(t0), FONE_AT); return [x, y, FONE_S * Math.max(0.001, pulo(tt, t0)), 1]; }
  const q = lin(tt, t1, t1 + 0.2), [x, y] = voo(tt, t1, t1 + 0.2, FONE_AT, naMao(tt));
  return [x, y, FONE_S * (1 - 0.88 * q), 1 - lin(tt, t1 + 0.08, t1 + 0.18)];
};
const fonePos = (tt: number): [number, number, number, number] => foneLive(tt, T_F1, T_VOLTA1) ?? foneLive(tt, T_F2, T_VOLTA2) ?? [0.3, 0.4, 0.001, 0];
const fone = fixo(<Fone t2={T_F2} />, camM, 4.4, 460, 820, fonePos, { from: T_F1 - 0.01, to: T_VOLTA2 + 0.26 });

// a guia: pula sobre a mão de B em «dele,», voa para a metade de baixo da tela do celular em «mas … risco», leva a etiqueta
// «NA SUA CONTA» em «seu.» e volta com o celular para a mão de K em «Manda»
const GUIA_S = 0.62, NA_TELA: [number, number] = [FONE_AT[0] + 0.005, FONE_AT[1] + 0.105];
const sobreB = (tt: number): [number, number] => { const [x, y] = naFr(camAt(camM, tt), PALMA_B, D_B); return [x - 0.06, y - 0.1]; };
const T_G0 = T_DELE + 0.02, T_G1 = T_F1 + 0.08, T_G2 = T_RISCO + 0.06;
const guiaPos = (tt: number): [number, number, number, number] => {
  if (tt < T_G1) return [...sobreB(tt), 0.7 * pulo(tt, T_G0), tt < T_G0 ? 0 : 1];
  if (tt < T_VOLTA1) { const [x, y] = voo(tt, T_G1, T_G2, sobreB(T_G1), NA_TELA); return [x, y, 0.7 + (GUIA_S - 0.7) * outC(lin(tt, T_G1, T_G2)), 1]; }
  const f = fonePos(tt), k = f[2] / FONE_S;
  return [f[0] + (NA_TELA[0] - FONE_AT[0]) * k, f[1] + (NA_TELA[1] - FONE_AT[1]) * k, GUIA_S * k, f[3]];
};
const guia = fixo(<Guia tg={T_SEU} />, camM, 4.3, 360, 300, guiaPos, { from: T_G0 - 0.01, to: T_VOLTA1 + 0.26 });

// o cartão do compartilhar, no alto (y ≈ 12–27%), de «Manda» até «E antes»
const T_C0 = T_MANDA + 0.04, T_C1 = T_ANTES;
const manda = fixo(<Manda />, camM, 4.2, 760, 290, (tt) => {
  const e = pulo(tt, T_C0), q = lin(tt, T_C1 - 0.1, T_C1 + 0.12);
  return [0.5, 0.195 - 0.03 * q, Math.max(0.001, e * (1 - 0.5 * q)), tt < T_C0 ? 0 : 1 - q];
}, { from: T_C0 - 0.01, to: T_C1 + 0.13 });

// borrão: o chicote de B a K (horizontal) e o clarão do crachá no laço (os dois eixos)
const fM = (tt: number): [number, number, number] => {
  const ch = sino(tt, T_MAS, T_MAS + 0.14, T_MAS + 0.3, 22);
  const x = LACO ? sino(tt, T_FISCAL + 0.06, T_CUT, T_CUT + 0.3, 30) : 0;
  const luz = LACO ? sino(tt, T_FISCAL + 0.08, T_CUT, T_CUT + 0.3, 0.85) : 0;
  return [ch + x, x, luz];
};
const sM: Shot = {
  a: A6, b: LACO ? T_CUT : FIM6, fade: 0, cam: camM, tone: "url(#q6m)", focus: foco,
  atmos: { poeira: 18, seed: 619, de: A6, raios: { x: 0.37, ang: 18, forca: 0.4 } },
  layers: [FONT, filtroL("q6m", camM, fM), ...fundo(COZ, A6 + 0.3), kM, bM, cracha, fone, guia, manda],
};

// =====================================================================================================================
// sL · a emenda (cópia do trz7): as camadas do 1º plano do capítulo 1 no relógio dele (no último quadro, o tempo 0 do filme);
// as HTML leem o quadro do Remotion, então vão atrasadas pelo Freeze. Dois planos iguais: o 1º com o borrão e o clarão,
// o 2º sem filtro nosso (o último quadro sai só com o que o capítulo 1 desenha).
// =====================================================================================================================
const camL0 = LACO ? camAt(LACO.camS1 ?? LACO.cam ?? LACO.s1.cam, 0) : null;
const foco1 = (lt: number) => (LACO ? (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt)) : D_K);
const D_S = LACO ? foco1(0) : D_K;
// de onde a câmera do laço vem no corte: mais atrás e um pouco acima que a do quadro 0, olhando o mesmo ponto
const L_DZ = camL0 ? Math.min(camL0[3] + 1.5, 0.35 * (D_S - camL0[3])) : 0;
const L_DY = camL0 ? (0.1 * 2 * FRAME.H2 * (D_S - (camL0[3] - L_DZ))) / F : 0;
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const T_L2 = T_CUT + 0.32;
const poeiraDs = [5, 8, 13];                                         // as profundidades da poeira do motor
const sLs: Shot[] = LACO && camL0 ? (() => {
  const L1 = LACO.s1.layers.map((L) => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L));
  const A = LACO.s1.atmos;
  const atmos = A ? { ...A, seed: A.seed ?? Math.round(LACO.s1.a * 10), de: A.de === undefined ? undefined : A.de + T_LAST } : undefined;
  const cam: Key[] = [K(T_CUT, cabe(COZ, [camL0[1] + 40, camL0[2] - L_DY], camL0[3] - L_DZ), camL0[3] - L_DZ, camL0[4] ?? 0), K(T_LAST, [camL0[1], camL0[2]], camL0[3], camL0[4] ?? 0, "o")];
  const base = { fade: 0, cam, clock: (tt: number) => tt - T_LAST, focus: (tt: number) => foco1(tt - T_LAST), atmos };
  const fL = (tt: number): [number, number, number] => { const b = sino(tt, T_CUT - 0.2, T_CUT, T_CUT + 0.3, 30); return [b, b, sino(tt, T_CUT - 0.2, T_CUT, T_CUT + 0.3, 0.85)]; };
  // o filtro do borrão vai por último na pilha (o mais perto da câmera): a vida de cada camada usa o índice dela na pilha
  // ordenada por profundidade; uma camada a mais na frente das do capítulo 1 mudaria a pose de alguém no laço
  const dF = Math.max(camL0[3] + 0.4, Math.min(...L1.map((l) => l.d), 5, ...poeiraDs) - 0.01);
  const filtroF: Layer = { ...filtroL("q6l", cam, fL), d: dF, mv: segue(cam, dF) };
  return [
    { ...base, a: T_CUT, b: T_L2, tone: `url(#q6l)${LACO.s1.tone ? " " + LACO.s1.tone : ""}`, layers: [...L1, filtroF] },
    { ...base, a: T_L2, b: FIM6, tone: LACO.s1.tone, layers: L1 },
  ];
})() : [];

export const SHOTS: Shot[] = [sM, ...sLs];
export const SONDA = { laco: !!LACO, camL0, D_S, L_DZ, L_DY, T_CUT, T_LAST, DUO, ROSTO_K, FONE_K, MIRA_K, PALMA_B, MIRA_B, CR2, ROSTO_K2, F_SEU, F_PERG };
