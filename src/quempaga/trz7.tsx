import { t, fim, SEC } from "./trz-base";
// Capítulo 7 de «O 13º e o governo» (QP1812 v4, Quem Paga?, em pé, filme em camadas): 73,131 → 81,733 s (p7, linha 8 do plano.md).
// sM · o caixa do mercado no Natal, quente (A7 → T_CUT): entra na pintura em z = 0, sem ninguém (a porta do cofre do cap. 6
//      mostra isto); J (j-sacolas, a nota na mão) e E (e-presente, decepcionado) sobem do chão. «você gasta»: a câmera vai a J
//      e a nota dela se desenrola (impressora); «Natal»: a nota salta grande (papel por código: CUPOM FISCAL, itens de Natal sem
//      preço, «TRIBUTOS APROX.»), J dá um pulinho; «imposto»: o marca-texto amarelo grifa «TRIBUTOS APROX.»; «quase»: a câmera
//      anda até a esteira, a nota recua para o canto de cima, e as etiquetas «+ IMPOSTO» pulam nos produtos, uma por palavra, até
//      «compra.». «Manda»: chicote até E com o presente; «governo»: a etiqueta do presente «DE: GOVERNO» pula; «presente.»: a
//      câmera chega perto e E murcha; «Presente»: o cartão «PRESENTE COM O SEU DINHEIRO?» cai no alto; «dinheiro?»: a caneta
//      sublinha «SEU DINHEIRO?». «Confere»: a câmera vira para a porta do mercado (a luz da rua) e acelera para ela; o cartão
//      some no clarão.
// sL · a emenda (T_CUT → FIM7), só com o LACO do trz1.tsx: as camadas do quadro 0 do capítulo 1 no relógio dele (t − T_LAST;
//      as HTML atrasadas pelo Freeze), e a câmera, que vem de trás no meio do borrão e do clarão, assenta na câmera do quadro 0.
//      Sem o LACO, sM vai até o fim e termina avançando para a porta.
// Sem impacto (cap. 7 não tem palavra-soco). Nada de «roubo» na tela.
import React from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { FRAME, FPS, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hz, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";
import * as D1 from "./trz1";

// =====================================================================================================================
// tempos
// =====================================================================================================================
export const A7 = SEC.p7.start, FIM7 = SEC.p7.end;                // 73,131 → 81,733
const T_SOBRAR = t("p7", "sobrar,"), F_SOBRAR = fim("p7", "sobrar,"), T_VOCE = t("p7", "você"), T_NATAL = t("p7", "Natal");
const T_IMPOSTO = t("p7", "imposto"), T_EM = t("p7", "em"), T_QUASE = t("p7", "quase"), T_TODA = t("p7", "toda");
const T_COMPRA = t("p7", "compra."), F_COMPRA = fim("p7", "compra.");
const T_MANDA = t("p7", "Manda"), T_ACHOU = t("p7", "achou"), T_GOV = t("p7", "governo"), T_PRES = t("p7", "presente.");
const T_PRES2 = t("p7", "Presente"), T_SEU = t("p7", "seu"), T_DIN = t("p7", "dinheiro?"), F_DIN = fim("p7", "dinheiro?");
const T_CONF = t("p7", "Confere");
const N_LAST = Math.round(FIM7 * FPS) - 1, T_LAST = N_LAST / FPS;  // o último quadro do filme (2451 → 81,700)
const T_CUT = T_CONF + 0.3;                                          // sM → sL, no pico do borrão e do clarão
const POP = { J: A7 + 0.32, E: A7 + 0.5 };

// =====================================================================================================================
// cena e limites da câmera (fatias: 4º número de cada faixa de public/quempaga/prof/cen-mercado-caixa-prof.json)
// =====================================================================================================================
const MER = cena("cen-mercado-caixa", [40, 30.86, 11.55, 7.29, 6.0], 1024, 1536);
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
const kc = (tt: number, p: V2, d: number, z: number, fx = 0.5, fy = 0.5, e?: Key[5]): Key => K(tt, cabe(MER, mira(p, d, z, fx, fy), z), z, 0, e);

// =====================================================================================================================
// gente (cópia do dec6, com pulo e suspiro): pé no ponto (px, py) da pintura, ph px de pintura de altura; a cabeça no x da
// âncora (HX corrige a medida de j-sacolas, que achou a cabeça na nota)
// =====================================================================================================================
const HX: Record<string, number> = { "j-sacolas": 0.63 };
const hx = (src: string) => HX[src] ?? DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { pop?: number; pulo?: number; murcha?: number };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { pop, pulo, murcha, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -((resto.flip ? 1 - hx(src) : hx(src)) - 0.5) * Hh * asp(src);
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const pu = pop !== undefined ? lin(tt, pop, pop + 0.32) : 1, pl = pulo !== undefined ? lin(tt, pulo, pulo + 0.3) : 0;
      const mu = murcha !== undefined ? Math.sin(Math.PI * lin(tt, murcha, murcha + 0.6)) : 0;
      return { dx: cab(qual(tt)),
        dy: (pop !== undefined ? (1 - outC(pu)) * pw(c, ph * 0.5, d) - Math.sin(Math.PI * pu) * pw(c, 30, d) : 0)
          - (pl > 0 && pl < 1 ? Math.sin(Math.PI * pl) * pw(c, 40, d) : 0),
        rot: 1.1 * Math.sin(tt * 2.6 + k), s: (1 + 0.012 * Math.sin(tt * 5.2 + k)) * (1 - 0.035 * mu),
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
// peças: filtro (borrão + clarão), camada presa à tela, pulo, nota fiscal, etiquetas, cartão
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

const TINTA = "#1c1a17", VERMELHO = "#c0241c";
const ITENS = ["PANETONE", "PERU DE NATAL", "REFRIGERANTE", "ARROZ", "FAROFA PRONTA"];
// a nota fiscal (projeto 500 × 780): sem nenhum número (o plano não dá valor); os preços são traços cinza
const Cupom: React.FC<{ tg: number }> = ({ tg }) => {
  const NOW = useNow(), g = outC(lin(NOW, tg, tg + 0.3));
  const linha = (txt: string, i: number) => (
    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 34, lineHeight: 1.25, color: "#3a3631", whiteSpace: "nowrap" }}>
      <span>{txt}</span><span style={{ flex: 1, borderBottom: "4px dotted #b9b2a6", transform: "translateY(-6px)" }} />
      <span style={{ display: "inline-block", width: 74, height: 20, borderRadius: 6, background: "#8f877b" }} />
    </div>
  );
  return (
    <div style={{ width: 500, height: 780, position: "relative", transform: "rotate(-2.5deg)", ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fffefa, #f4f0e6)", boxShadow: "0 22px 44px rgba(0,0,0,.55)",
        clipPath: "polygon(0 0, 100% 0, 100% 97%, 95% 100%, 90% 97%, 85% 100%, 80% 97%, 75% 100%, 70% 97%, 65% 100%, 60% 97%, 55% 100%, 50% 97%, 45% 100%, 40% 97%, 35% 100%, 30% 97%, 25% 100%, 20% 97%, 15% 100%, 10% 97%, 5% 100%, 0 97%)" }} />
      <div style={{ position: "absolute", left: 34, right: 34, top: 30 }}>
        <div style={{ textAlign: "center", fontSize: 34, color: "#6d665b", letterSpacing: 3 }}>MERCADO DO BAIRRO</div>
        <div style={{ textAlign: "center", fontSize: 62, lineHeight: 1.05, color: TINTA }}>CUPOM FISCAL</div>
        <div style={{ borderBottom: "5px dashed #9b9488", margin: "14px 0 12px" }} />
        {ITENS.map(linha)}
        <div style={{ borderBottom: "5px dashed #9b9488", margin: "12px 0 10px" }} />
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, color: TINTA }}>
          <span>TOTAL</span><span style={{ flex: 1 }} /><span style={{ display: "inline-block", width: 120, height: 28, borderRadius: 7, background: "#4c463e" }} />
        </div>
        <div style={{ position: "relative", marginTop: 26, height: 84 }}>
          <div style={{ position: "absolute", left: -14, top: 6, height: 72, width: `${g * 104}%`, background: "rgba(255,221,0,.85)", borderRadius: 10, transform: "skew(-6deg)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", fontSize: 54, lineHeight: 1.5, color: g > 0.5 ? VERMELHO : TINTA, whiteSpace: "nowrap" }}>TRIBUTOS APROX.</div>
        </div>
      </div>
    </div>
  );
};
// a tira da nota na mão de J (projeto 100 × 400): sai da impressora de 0 a 1 (desenrola para baixo)
const Tira: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const u = outC(lin(useNow(), t0, t1));
  return (
    <div style={{ width: 100, height: 400, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 100, height: 400 * (0.32 + 0.68 * u), background: "#fffefa", boxShadow: "0 6px 10px rgba(0,0,0,.35)",
        border: "3px solid #2a2622", borderRadius: 4, overflow: "hidden" }}>
        {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ margin: "14px 12px 0", height: 7, borderRadius: 3, background: i % 4 === 3 ? "#6f685d" : "#c8c1b4", width: `${60 + ((i * 37) % 30)}%` }} />)}
      </div>
    </div>
  );
};
// etiqueta de preço amarela «+ IMPOSTO» pendurada (projeto 250 × 150; o texto cabe com folga em 238), pula em t0
const Etiq: React.FC<{ t0: number; rot: number }> = ({ t0, rot }) => {
  const NOW = useNow(), s = pulo(NOW, t0), bal = 7 * Math.exp(-3 * Math.max(0, NOW - t0)) * Math.sin(10 * (NOW - t0));
  if (NOW < t0) return null;
  return (
    <div style={{ width: 250, height: 150, position: "relative", transform: `rotate(${rot + bal}deg) scale(${s})`, transformOrigin: "50% 0", ...BALOO }}>
      <svg width={250} height={150} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={125} y1={-30} x2={125} y2={22} stroke="#5a3e12" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 6, right: 6, top: 18, bottom: 6, background: "#ffd21f", border: `6px solid ${TINTA}`, borderRadius: 18,
        boxShadow: "0 10px 18px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, lineHeight: 1, color: VERMELHO, whiteSpace: "nowrap", paddingTop: 8 }}>+ IMPOSTO</div>
      <div style={{ position: "absolute", left: 113, top: 28, width: 24, height: 24, borderRadius: 12, background: "#8a6a20", border: `4px solid ${TINTA}` }} />
    </div>
  );
};
// a etiqueta do presente «DE: GOVERNO» (projeto 260 × 160), pula em t0
const Cartela: React.FC<{ t0: number }> = ({ t0 }) => {
  const NOW = useNow(), s = pulo(NOW, t0), bal = 9 * Math.exp(-2.6 * Math.max(0, NOW - t0)) * Math.sin(9 * (NOW - t0));
  if (NOW < t0) return null;
  return (
    <div style={{ width: 260, height: 160, position: "relative", transform: `rotate(${6 + bal}deg) scale(${s})`, transformOrigin: "0% 5%", ...BALOO }}>
      <svg width={260} height={160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 0 8 Q 30 14 58 62" fill="none" stroke="#1f6b32" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 46, top: 26, width: 214, height: 128, background: "#fbf6e8", border: `5px solid ${TINTA}`, borderRadius: 14,
        boxShadow: "0 8px 14px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA }}>
        <div style={{ fontSize: 34, lineHeight: 1, color: "#6d665b" }}>DE:</div>
        <div style={{ fontSize: 44, lineHeight: 1.05, color: VERMELHO, whiteSpace: "nowrap" }}>GOVERNO</div>
      </div>
    </div>
  );
};
// o cartão «PRESENTE COM O SEU DINHEIRO?» (projeto 700 × 300); a caneta sublinha «SEU DINHEIRO?» em tu
const Pergunta: React.FC<{ tu: number }> = ({ tu }) => {
  const u = outC(lin(useNow(), tu, tu + 0.32));
  return (
    <div style={{ width: 700, height: 300, position: "relative", boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26,
      border: `6px solid ${TINTA}`, boxShadow: "0 18px 40px rgba(0,0,0,.55)", ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontSize: 128, lineHeight: 1, color: VERMELHO, whiteSpace: "nowrap" }}>PRESENTE</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 172, textAlign: "center", fontSize: 66, lineHeight: 1.1, whiteSpace: "nowrap" }}>COM O SEU DINHEIRO?</div>
      <svg width={700} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 262 262 Q 440 252 640 266" fill="none" stroke="#d11a1a" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} />
      </svg>
    </div>
  );
};

// =====================================================================================================================
// sM · o caixa do mercado
// =====================================================================================================================
// J um passo à frente de E: as sacolas dela ficam na frente da mochila dele; os dois no chão da fatia p2 (11,55)
const J_P: P3 = [440, 1086, 560], E_P: P3 = [270, 1100, 585];
const D_J = 11.38, D_E = 11.44;
const jM = gente(MER, [[0, "j-sacolas"]], J_P, D_J, { pop: POP.J, pulo: T_NATAL });
const eM = gente(MER, [[0, "e-presente"]], E_P, D_E, { pop: POP.E, murcha: T_PRES });

// enquadramentos
const DUO: V2 = Wc(MER, 355, 830, D_J);
const ROSTO_J: V2 = naImg(MER, "j-sacolas", J_P, D_J, hx("j-sacolas"), 0.2);
const NOTA_J: V2 = naImg(MER, "j-sacolas", J_P, D_J - 0.02, 0.88, 0.235);         // o topo do papel na mão de J
const D_BELT = 6.6, BELT: V2 = Wc(MER, 830, 760, D_BELT);
const PRES_E: V2 = naImg(MER, "e-presente", E_P, D_E, 0.33, 0.27);                 // entre o rosto e o presente
const PACOTE: V2 = naImg(MER, "e-presente", E_P, D_E - 0.04, 0.27, 0.25);           // o laço em cima do presente
const PORTA: V2 = Wc(MER, 250, 400, 40);                                            // a porta do mercado (a rua ao sol)
const Z_W = 0.85, Z_J = 3.0, Z_BELT = 2.8, Z_E = 3.0, Z_E2 = 3.6;

// a câmera no corte do laço (ou no fim, sem ele)
type Laco = { s1: Shot; camS1?: Key[]; cam?: Key[] };
const LACO = (D1 as unknown as { LACO?: Laco }).LACO;
const camL0 = LACO ? camAt(LACO.camS1 ?? LACO.cam ?? LACO.s1.cam, 0) : null;
const foco1 = (lt: number) => (LACO ? (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt)) : 11.4);
const D_S = LACO ? foco1(0) : 11.4;
// de onde a câmera do laço vem no corte: mais atrás e um pouco acima que a do quadro 0, olhando o mesmo ponto
const L_DZ = camL0 ? Math.min(camL0[3] + 1.5, 0.35 * (D_S - camL0[3])) : 0;
const L_DY = camL0 ? (0.1 * 2 * FRAME.H2 * (D_S - (camL0[3] - L_DZ))) / F : 0;

const Z_X = 5.5;                                                     // no corte: já avançando para a porta
const camM: Key[] = [
  K(A7, [0, 0], 0, 0),
  K(A7 + 0.3, [0, 0], 0, 0, "l"),                                    // o mercado vazio (a porta do cofre mostrava isto)
  kc(T_SOBRAR, DUO, D_J, Z_W, 0.5, 0.5, "io"),                       // os dois sobem do chão
  kc(T_VOCE, DUO, D_J, Z_W + 0.12, 0.5, 0.5, "l"),                   // «o que sobrar»: segura
  kc(T_NATAL - 0.04, ROSTO_J, D_J, Z_J, 0.26, 0.34, "io"),           // «você gasta»: anda até J e a nota
  kc(T_EM, ROSTO_J, D_J, Z_J + 0.15, 0.27, 0.34, "l"),               // «Natal … imposto»: a nota grande, o grifo
  kc(T_TODA + 0.02, BELT, D_BELT, Z_BELT, 0.5, 0.47, "io"),          // «quase toda compra»: a esteira
  kc(T_MANDA, BELT, D_BELT, Z_BELT + 0.12, 0.5, 0.47, "l"),          // as etiquetas pulam
  kc(T_MANDA + 0.32, PRES_E, D_E, Z_E, 0.45, 0.5, "io"),             // «Manda»: chicote até E
  kc(T_PRES, PRES_E, D_E, Z_E + 0.12, 0.45, 0.5, "l"),               // «governo»: a etiqueta do presente
  kc(T_PRES2 - 0.02, PRES_E, D_E, Z_E2, 0.45, 0.56, "io"),           // «presente.»: perto, E murcha
  kc(T_CONF, PRES_E, D_E, Z_E2 - 0.15, 0.45, 0.56, "l"),             // «Presente com o seu dinheiro?»: o cartão
  ...(LACO ? [kc(T_CUT, PORTA, 40, Z_X, 0.5, 0.42, "i")]           // «Confere»: vira e acelera para a porta (a luz da rua)
    : [kc(T_CUT, PORTA, 40, Z_X, 0.5, 0.42, "i"), kc(T_LAST, PORTA, 40, Z_X + 1.6, 0.5, 0.42, "o")]),
];
// foco: o fundo enquanto o mercado está vazio, depois quem fala, a esteira, E e a porta
const foco = (tt: number) => {
  const a = 40 + (D_J - 40) * lin(tt, A7 + 0.3, A7 + 0.9);
  const b = a + (D_BELT - a) * lin(tt, T_EM, T_TODA);
  const c = b + (D_E - b) * lin(tt, T_MANDA, T_MANDA + 0.3);
  return c + (40 - c) * lin(tt, T_CONF, T_CUT);
};

// a nota: a tira na mão de J e a nota grande presa à tela
// a tira acompanha o corpo de J (o mesmo giro e o mesmo pulo, em volta do pé dela)
const D_T = D_J - 0.02, TIRA_H = pw(MER, J_P[2] * 0.42, D_T), TIRA_W = TIRA_H * 0.25, TIRA_C: V2 = [NOTA_J[0], NOTA_J[1] + TIRA_H / 2];
const BASE_J = Wc(MER, J_P[0] + (0.5 - hx("j-sacolas")) * J_P[2] * asp("j-sacolas"), J_P[1], D_J);
const comJ = (C: V2, d: number) => (tt: number): Mv => {
  const m = jM.mv!(tt), r = ((m.rot ?? 0) * Math.PI) / 180, s = m.s ?? 1, dyJ = ((m.dy ?? 0) * D_J) / F;
  const ox = C[0] - BASE_J[0], oy = C[1] - BASE_J[1];
  const nx = BASE_J[0] + s * (ox * Math.cos(r) - oy * Math.sin(r)), ny = BASE_J[1] + dyJ + s * (ox * Math.sin(r) + oy * Math.cos(r));
  return { dx: ((nx - C[0]) * F) / d, dy: ((ny - C[1]) * F) / d, rot: m.rot, s, o: m.o };
};
const tira = Hw(<Tira t0={F_SOBRAR} t1={T_NATAL - 0.1} />, TIRA_C, D_T, TIRA_W, TIRA_H, 100, 400, { from: POP.J, mv: comJ(TIRA_C, D_T) });
const T_N0 = T_NATAL - 0.02, T_NV = T_QUASE - 0.08, T_NS = T_MANDA - 0.02;     // salta · recua para o canto · some
const nota = fixo(<Cupom tg={T_IMPOSTO + 0.02} />, camM, 4.4, 500, 780, (tt) => {
  const e = pulo(tt, T_N0), v = outC(lin(tt, T_NV, T_NV + 0.3)), q = Math.pow(lin(tt, T_NS, T_NS + 0.24), 2);
  return [0.6 + (0.32 - 0.6) * v, 0.31 + (0.24 - 0.31) * v, Math.max(0.001, e * (1 - 0.4 * v) * (1 - 0.9 * q)), tt < T_N0 ? 0 : 1 - lin(tt, T_NS + 0.12, T_NS + 0.24)];
}, { from: T_N0 - 0.01, to: T_NS + 0.26 });

// as etiquetas «+ IMPOSTO» sobre os produtos da esteira (na frente da fatia de cada um), uma por palavra
const ETQ: [number, number, number, number, number][] = [         // x, y da pintura (onde a etiqueta pendura), d, quando, giro
  [740, 740, 7.2, T_QUASE + 0.04, -6],                             // a rede de laranjas
  [870, 690, 7.2, T_TODA + 0.02, 5],                               // o pão
  [830, 830, 5.9, T_COMPRA + 0.0, -4],                             // as bananas
  [920, 845, 5.9, T_COMPRA + 0.2, 7],                              // os tomates
];
const etiquetas = ETQ.map(([x, y, d, t0, r]) =>
  Hz(<Etiq t0={t0} rot={r} />, Wc(MER, x, y, d), d, 250, 150, Z_BELT, { from: t0 - 0.01, to: T_MANDA + 0.5 }));

// a etiqueta do presente e o cartão da pergunta
// a ponta do barbante (−130, −72 px do centro, no projeto) no laço do presente: a etiqueta pende à direita dele, a 85% do
// tamanho do projeto com a câmera em Z_E, e fica na frente de J (o braço dela cobria «GOVERNO»)
const K_LACO = (0.85 * (D_E - 0.04 - Z_E)) / F, D_LACO = D_J - 0.05;
const LACO_C: V2 = [PACOTE[0] + 130 * K_LACO, PACOTE[1] + 72 * K_LACO];
const lacoL = Hw(<Cartela t0={T_GOV} />, LACO_C, D_LACO, 260 * K_LACO, 160 * K_LACO, 260, 160, { from: T_GOV - 0.01 });
const T_P0 = T_PRES2 + 0.02;
const pergunta = fixo(<Pergunta tu={T_SEU} />, camM, 5.5, 700, 300, (tt) => {
  const e = pulo(tt, T_P0), q = lin(tt, T_CONF + 0.04, T_CUT - 0.06);
  return [0.5, 0.215 - 0.02 * q, Math.max(0.001, e * (1 + 0.5 * q * q)), tt < T_P0 ? 0 : 1 - q];
}, { from: T_P0 - 0.01, to: T_CUT });

// borrão do chicote (horizontal) e da corrida para a porta (os dois eixos, com clarão)
const fM = (tt: number): [number, number, number] => {
  const ch1 = sino(tt, T_EM + 0.04, T_QUASE + 0.12, T_TODA + 0.02, 14), ch2 = sino(tt, T_MANDA, T_MANDA + 0.14, T_MANDA + 0.32, 22);
  const x = LACO ? sino(tt, T_CONF + 0.04, T_CUT, T_CUT + 0.3, 34) : sino(tt, T_CONF + 0.04, T_CUT, T_LAST + 0.3, 22);
  const luz = LACO ? sino(tt, T_CONF + 0.08, T_CUT, T_CUT + 0.3, 0.85) : 0.5 * lin(tt, T_CONF + 0.08, T_LAST);
  return [ch1 + ch2 + x, x, luz];
};
const sM: Shot = {
  a: A7, b: LACO ? T_CUT : FIM7, fade: 0, cam: camM, tone: "url(#q7m)", focus: foco,
  atmos: { poeira: 16, seed: 731, de: A7, raios: { x: 0.25, ang: -20, forca: 0.35 } },
  layers: [FONT, filtroL("q7m", camM, fM), ...fundo(MER, A7 + 0.3), jM, eM, tira, nota, ...etiquetas, lacoL, pergunta],
};

// =====================================================================================================================
// sL · a emenda: as camadas do 1º plano do capítulo 1 no relógio dele (no último quadro, o tempo 0 do filme); as HTML leem
// o quadro do Remotion, então vão atrasadas pelo Freeze. Dois planos iguais: o 1º com o borrão e o clarão da corrida, o 2º
// sem filtro nosso (o último quadro sai só com o que o capítulo 1 desenha).
// =====================================================================================================================
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const T_L2 = T_CUT + 0.32;
const poeiraDs = [5, 8, 13];                                         // as profundidades da poeira do motor
const sLs: Shot[] = LACO && camL0 ? (() => {
  const L1 = LACO.s1.layers.map((L) => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L));
  const A = LACO.s1.atmos;
  const atmos = A ? { ...A, seed: A.seed ?? Math.round(LACO.s1.a * 10), de: A.de === undefined ? undefined : A.de + T_LAST } : undefined;
  const cam: Key[] = [K(T_CUT, [camL0[1], camL0[2] - L_DY], camL0[3] - L_DZ, camL0[4] ?? 0), K(T_LAST, [camL0[1], camL0[2]], camL0[3], camL0[4] ?? 0, "o")];
  const base = { fade: 0, cam, clock: (tt: number) => tt - T_LAST, focus: (tt: number) => foco1(tt - T_LAST), atmos };
  const fL = (tt: number): [number, number, number] => { const b = sino(tt, T_CUT - 0.2, T_CUT, T_CUT + 0.3, 34); return [b, b, sino(tt, T_CUT - 0.2, T_CUT, T_CUT + 0.3, 0.85)]; };
  // o filtro do borrão vai por último na pilha (o mais perto da câmera): a vida de cada camada (respiração, balanço) usa o
  // índice dela na pilha ordenada por profundidade; uma camada a mais na frente das do capítulo 1 mudava a pose de F no laço
  const dF = Math.max(camL0[3] + 0.4, Math.min(...L1.map((l) => l.d), 5, ...poeiraDs) - 0.01);
  const filtroF: Layer = { ...filtroL("q7l", cam, fL), d: dF, mv: segue(cam, dF) };
  return [
    { ...base, a: T_CUT, b: T_L2, tone: `url(#q7l)${LACO.s1.tone ? " " + LACO.s1.tone : ""}`, layers: [...L1, filtroF] },
    { ...base, a: T_L2, b: FIM7, tone: LACO.s1.tone, layers: L1 },
  ];
})() : [];

export const SHOTS: Shot[] = [sM, ...sLs];
export const SONDA = { laco: !!LACO, camL0, D_S, L_DZ, L_DY, T_CUT, T_LAST, DUO, ROSTO_J, NOTA_J, BELT, PRES_E, PACOTE, PORTA, F_COMPRA, T_ACHOU, F_DIN };
