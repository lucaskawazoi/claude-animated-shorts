import { t, fim, SEC } from "./dec-base";
// Capítulo 6 de «A 2ª parcela do 13º» (Quem Paga?, em pé, filme em camadas): 79,798 → 88,601 s (p8, linha 10 do plano.md).
// sR · a rua do bairro, quente (A6 → T_CUT): entra na pintura em z = 0, sem ninguém (o vidro do guichê do cap. 5 mostra isto);
//      J (j-ref), E (e-celular, ainda no telefone com o RH) e B (b-capacete) sobem do chão um a um; em «13º» caem os três
//      carimbos pequenos sobre eles: IGUAL (cinza, J), GANHOU (verde, E), TÁ FORA (preto, B). Em «melhor» a câmera vai a E;
//      em «RH» E desliga o celular e comemora (e-comemora). Em «Manda» a câmera pega J e E; em «achou» J aponta para E (quem
//      achou que a firma errou a conta); em «errou» E protesta (e-grita). Em «E você:» a câmera recua para os três, J cruza os
//      braços; «ganhou, ficou igual ou tá fora?»: cada carimbo pisca na sua palavra (E comemora de novo; B dá um pulo de susto).
//      Em «Confere» E segura os dois envelopes (1ª gorda, 2ª murcha) e a câmera desce às mãos dele, com borrão vertical.
// sL · a emenda (T_CUT → FIM6), só com o LACO do dec1.tsx: as camadas do quadro 0 do capítulo 1 no relógio dele (t − T_LAST;
//      as HTML atrasadas pelo Freeze), e a câmera, que vem de cima e de trás no meio do borrão, assenta na câmera do quadro 0.
//      Sem o LACO, sR vai até o fim e termina no close dos envelopes desenhados aqui.
// Sem impacto (cap. 6 não tem palavra-soco). Sem cartão de pedido (a voz basta).
import React from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { FRAME, FPS, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hw, Hz } from "./pix-pecas";
import BORDAS from "./bordas.json";
import * as D1 from "./dec1";

// =====================================================================================================================
// tempos
// =====================================================================================================================
export const A6 = SEC.p8.start, FIM6 = SEC.p8.end;               // 79,798 → 88,601
const T_13 = t("p8", "13º"), T_MELHOR = t("p8", "melhor"), T_RH = t("p8", "RH");
const T_MANDA = t("p8", "Manda"), T_ACHOU = t("p8", "achou"), T_ERROU = t("p8", "errou");
const T_E = t("p8", "E"), T_VOCE = t("p8", "você", 2), T_GANHOU = t("p8", "ganhou,"), T_IGUAL = t("p8", "igual"), T_TA = t("p8", "tá");
const F_FORA = fim("p8", "fora?"), T_CONF = t("p8", "Confere");
const N_LAST = Math.round(FIM6 * FPS) - 1, T_LAST = N_LAST / FPS;  // o último quadro do filme (2657 → 88,567)
const T_CUT = T_CONF + 0.3;                                          // sR → sL, no pico do borrão da descida
// entradas e carimbos
const POP = { J: A6 + 0.32, E: A6 + 0.5, B: A6 + 0.68 };
const SELO = { J: T_13 + 0.13, E: T_13 + 0.4, B: T_13 + 0.69 };     // o último bate em ≈ 81,56; o som cai na pausa depois de «13º»

// =====================================================================================================================
// cena e limites da câmera (fatias: 4º número de cada faixa de public/quempaga/prof/cen-rua-bairro-prof.json)
// =====================================================================================================================
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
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
const kc = (tt: number, p: V2, d: number, z: number, fx = 0.5, fy = 0.5, e?: Key[5]): Key => K(tt, cabe(RUA, mira(p, d, z, fx, fy), z), z, 0, e);

// =====================================================================================================================
// gente (cópia do min5, com pulo): pé no ponto (px, py) da pintura, ph px de pintura de altura; a troca de pose mantém a
// cabeça no x da âncora (HX corrige as medidas que acharam a cabeça no punho ou no papel)
// =====================================================================================================================
const HX: Record<string, number> = { "j-comemora": 0.41, "j-desconfia": 0.53, "j-aponta": 0.38, "e-comemora": 0.55 };
const hx = (src: string) => HX[src] ?? DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { pop?: number; pulo?: number };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { pop, pulo, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -((resto.flip ? 1 - hx(src) : hx(src)) - 0.5) * Hh * asp(src);
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const pu = pop !== undefined ? lin(tt, pop, pop + 0.32) : 1, pl = pulo !== undefined ? lin(tt, pulo, pulo + 0.3) : 0;
      return { dx: cab(qual(tt)),
        dy: (pop !== undefined ? (1 - outC(pu)) * pw(c, ph * 0.5, d) - Math.sin(Math.PI * pu) * pw(c, 30, d) : 0)
          - (pl > 0 && pl < 1 ? Math.sin(Math.PI * pl) * pw(c, 46, d) : 0),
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
// peças: filtro do chicote vertical (cópia do min4), carimbo pequeno que pisca, os dois envelopes
// =====================================================================================================================
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const by = b(useNow());
  return (
    <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
      <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation={`0 ${Math.max(0, by).toFixed(1)}`} />
      </filter>
    </svg>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// carimbo pequeno: bate em t0 (cresce, assenta em 0,12 s, treme 2 quadros); em tb pisca duas vezes (cresce e inverte a cor)
const Selo: React.FC<{ txt: string; t0: number; tb: number; cor: string; rot: number; fs: number }> = ({ txt, t0, tb, cor, rot, fs }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const u = NOW - t0, v = NOW - tb;
  const k = 1 + 1.3 * (1 - outC(u / 0.12)), tr = u > 0.1 && u < 0.17 ? 7 * Math.sin(u * 300) : 0;
  const pis = v >= 0 && v < 0.7 ? 0.55 * Math.exp(-v * 3.2) * (0.7 + 0.3 * Math.cos(v * 26)) : 0;
  const inv = (v >= 0 && v < 0.11) || (v >= 0.22 && v < 0.33);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: inv ? "#fffaf0" : cor, border: `${fs * 0.11}px solid ${cor}`, borderRadius: fs * 0.16,
        padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.03}px`, whiteSpace: "nowrap", background: inv ? cor : "rgba(255,252,244,.9)",
        transform: `translate(${tr}px, ${-tr * 0.6}px) rotate(${rot}deg) scale(${k + pis})`, opacity: clamp(u / 0.04),
        boxShadow: pis > 0.05 ? `0 0 ${40 * pis + 10}px ${cor}, 0 8px 18px rgba(0,0,0,.35)` : "0 8px 18px rgba(0,0,0,.35)" }}>{txt}</div>
    </div>
  );
};

// os dois envelopes de pagamento (projeto 520 × 470): «1ª PARCELA · 13º» gordo em cima, «2ª PARCELA · 13º» murcho embaixo
const Env: React.FC<{ x: number; y: number; w: number; h: number; txt: string; gordo: boolean; rot: number }> = ({ x, y, w, h, txt, gordo, rot }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, ...BALOO }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: gordo ? 22 : 8, border: "6px solid #3b2410",
      background: gordo ? "radial-gradient(ellipse at 45% 40%, #e9c58a, #c9944f 70%, #a8743a)" : "linear-gradient(170deg, #d8b37a, #c39352 60%, #b5844a)",
      boxShadow: gordo ? "0 22px 30px rgba(0,0,0,.5), inset 0 -14px 24px rgba(90,50,10,.35)" : "0 10px 16px rgba(0,0,0,.45)" }} />
    <svg width={w} height={h * 0.5} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={`M 8 8 L ${w / 2} ${h * 0.42} L ${w - 8} 8`} fill="none" stroke="#7a4f22" strokeWidth={5} />
    </svg>
    {!gordo ? <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={`M ${w * 0.15} ${h * 0.75} L ${w * 0.3} ${h * 0.62} L ${w * 0.42} ${h * 0.8}`} fill="none" stroke="rgba(80,45,10,.45)" strokeWidth={4} />
      <path d={`M ${w * 0.7} ${h * 0.68} L ${w * 0.85} ${h * 0.82}`} fill="none" stroke="rgba(80,45,10,.45)" strokeWidth={4} />
    </svg> : null}
    <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, top: h * 0.44, height: h * 0.4, background: "#fbf8ef", border: "4px solid #3b2410", borderRadius: 6,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: h * 0.17, lineHeight: 1, color: "#1c1a17", whiteSpace: "nowrap" }}>{txt}</div>
  </div>
);
const Envelopes: React.FC = () => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Env x={150} y={250} w={350} h={200} txt="2ª PARCELA · 13º" gordo={false} rot={5} />
    <Env x={10} y={10} w={380} h={250} txt="1ª PARCELA · 13º" gordo rot={-4} />
  </div>
);
const fonte = (): Layer => FONT;

// =====================================================================================================================
// sR · os três na rua
// =====================================================================================================================
const D_P = 10.6;                                    // na frente da fatia do chão da calçada (p3, 10,63)
// J e B um passo à frente de E: o braço de J que aponta e o punho de E não somem atrás de ninguém
const J_P: P3 = [352, 1078, 488], E_P: P3 = [512, 1058, 520], B_P: P3 = [672, 1078, 496];
const D_J = D_P - 0.03, D_E = D_P, D_B = D_P - 0.02;
const jR = gente(RUA, [[0, "j-ref"], [T_ACHOU, "j-aponta"], [T_E, "j-desconfia"]], J_P, D_J, { pop: POP.J });
const eR = gente(RUA, [[0, "e-celular"], [T_RH, "e-comemora"], [T_ERROU, "e-grita"], [T_GANHOU, "e-comemora"], [T_CONF - 0.04, "e-conta"]], E_P, D_E, { pop: POP.E });
const bR = gente(RUA, [[0, "b-capacete"]], B_P, D_B, { pop: POP.B, pulo: T_TA });

// enquadramentos
const Z_W = 1.0, Z_W2 = 0.85, Z_E = 4.6, Z_JE = 2.0;
const TRIO: V2 = Wc(RUA, 512, 820, D_P);
const ROSTO_E: V2 = naImg(RUA, "e-celular", E_P, D_E, hx("e-celular"), 0.18);
const JE: V2 = Wc(RUA, 452, 780, D_P);
// carimbos sobre a cabeça de cada um (o de E um pouco à direita: o punho do e-comemora sobe à esquerda)
const D_SELO = D_P - 0.08, SW = 220, SH = 100;
// `fora`: trechos em que o enquadramento cortaria o carimbo na borda (o de J e o de B somem no close de E; o de B também
// no plano de J com E) e ele some por 0,12 s nas pontas
const janela = (tt: number, [a, b]: [number, number]) => clamp(Math.min((tt - a) / 0.12, (b - tt) / 0.12));
const selo = (txt: string, p: V2, t0: number, tb: number, cor: string, rot: number, fora: [number, number][] = []): Layer =>
  Hz(<Selo txt={txt} t0={t0} tb={tb} cor={cor} rot={rot} fs={44} />, p, D_SELO, SW, SH, Z_W, { from: t0 - 0.01, to: T_CONF + 0.25,
    mv: (tt) => ({ o: (1 - lin(tt, T_CONF, T_CONF + 0.25)) * fora.reduce((o, w) => o * (1 - janela(tt, w)), 1) }) });
const S_J = naImg(RUA, "j-ref", J_P, D_SELO, hx("j-ref") + 0.08, -0.07);     // um pouco para dentro: 2/3 do meio
const S_E = naImg(RUA, "e-celular", E_P, D_SELO, hx("e-celular"), -0.07);
const S_B = naImg(RUA, "b-capacete", B_P, D_SELO, hx("b-capacete") - 0.08, -0.07);
const selos = [
  selo("IGUAL", S_J, SELO.J, T_IGUAL, "#5d5a55", -7, [[T_MELHOR + 0.1, T_ACHOU]]),
  selo("GANHOU", S_E, SELO.E, T_GANHOU, "#127a3a", 5),
  selo("TÁ FORA", S_B, SELO.B, T_TA, "#1c1a17", -5, [[T_MELHOR + 0.1, T_VOCE + 0.3]]),
];
// os envelopes nas mãos de E (e-conta: as mãos com as notas em ≈ 0,30 × 0,43 da imagem)
const ENV_C: V2 = naImg(RUA, "e-conta", E_P, D_E - 0.06, 0.36, 0.44);
const ENV_H = pw(RUA, E_P[2] * 0.27, D_E - 0.06), ENV_W = ENV_H * (520 / 470);
const envL = Hw(<Envelopes />, ENV_C, D_E - 0.06, ENV_W, ENV_H, 520, 470, { from: T_CONF - 0.05, mv: (tt) => ({ o: clamp((tt - T_CONF + 0.05) / 0.06) }) });

// =====================================================================================================================
// o LACO do capítulo 1 (camadas + câmera do quadro 0); sem ele, sR vai até o fim
// =====================================================================================================================
type Laco = { s1: Shot; camS1?: Key[]; cam?: Key[] };
const LACO = (D1 as unknown as { LACO?: Laco }).LACO;
const camL0 = LACO ? camAt(LACO.camS1 ?? LACO.cam ?? LACO.s1.cam, 0) : null;
const foco1 = (lt: number) => (LACO ? (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt)) : D_P);
// de onde a câmera do laço vem no corte: mais atrás e mais acima que a do quadro 0, olhando o mesmo ponto (o assunto na
// profundidade do foco do cap. 1, que é o de E)
const D_S = LACO ? foco1(0) : D_P;
const L_DZ = camL0 ? Math.min(camL0[3], 0.35 * (D_S - camL0[3])) : 0;
const L_DY = camL0 ? (0.24 * 2 * FRAME.H2 * (D_S - (camL0[3] - L_DZ))) / F : 0;

// descida em sR: no corte, as mãos de E na mesma altura do quadro e no mesmo tamanho que o laço mostra no corte
const Z_FIM = D_E - (ENV_H * F) / (0.4 * 2 * FRAME.H2);          // sem laço: os envelopes com ≈ 40% da altura do quadro
const Z_CUT = LACO && camL0 ? Math.max(Z_W2 + 0.5, D_E - (D_S - (camL0[3] - L_DZ))) : Z_FIM - 1.6;
const camR: Key[] = [
  K(A6, [0, 0], 0, 0),
  K(A6 + 0.3, [0, 0], 0, 0, "l"),                                    // a rua vazia (o vidro do guichê mostrava isto)
  kc(T_13 - 0.02, TRIO, D_P, Z_W, 0.5, 0.52, "io"),                  // os três sobem do chão
  kc(T_MELHOR, TRIO, D_P, Z_W + 0.12, 0.5, 0.52, "l"),               // os carimbos caem
  kc(T_RH + 0.04, ROSTO_E, D_E, Z_E, 0.5, 0.33, "io"),               // «melhor que o RH»: E no telefone
  kc(T_MANDA, ROSTO_E, D_E, Z_E + 0.2, 0.52, 0.33, "l"),             // desliga e comemora
  kc(T_ACHOU + 0.12, JE, D_P, Z_JE, 0.5, 0.45, "io"),                // «Manda pra quem achou»: J aponta para E
  kc(T_E, JE, D_P, Z_JE + 0.15, 0.5, 0.45, "l"),                     // «errou»: E protesta
  kc(T_VOCE + 0.25, TRIO, D_P, Z_W2, 0.5, 0.52, "io"),               // «E você:» os três
  kc(T_CONF, TRIO, D_P, Z_W2 + 0.18, 0.5, 0.52, "l"),                // «ganhou, ficou igual ou tá fora?»
  ...(LACO ? [kc(T_CUT, ENV_C, D_E - 0.06, Z_CUT, 0.5, 0.74, "i")]   // «Confere»: desce acelerando às mãos de E
    : [kc(T_CUT, ENV_C, D_E - 0.06, Z_CUT, 0.5, 0.7, "i"), kc(T_LAST, ENV_C, D_E - 0.06, Z_FIM, 0.5, 0.4, "o")]),
];
const sR: Shot = {
  a: A6, b: LACO ? T_CUT : FIM6, fade: 0, cam: camR, tone: "url(#q6r)",
  focus: (tt) => 40 - (40 - D_P) * lin(tt, A6 + 0.3, A6 + 0.9),
  atmos: { poeira: 14, seed: 861, de: A6, raios: { x: 0.8, ang: 22, forca: 0.4 } },
  layers: [fonte(), filtroL("q6r", camR, (tt) => sino(tt, T_CONF + 0.04, T_CUT, T_CUT + 0.3, LACO ? 46 : 30)), ...fundo(RUA, A6 + 0.3),
    jR, eR, bR, ...selos, envL],
};

// =====================================================================================================================
// sL · a emenda: as camadas do 1º plano do capítulo 1 no relógio dele (no último quadro, o tempo 0 do filme); as HTML leem
// o quadro do Remotion, então vão atrasadas pelo Freeze. Dois planos iguais: o 1º com o borrão da descida, o 2º sem filtro
// nosso (o último quadro sai só com o que o capítulo 1 desenha).
// =====================================================================================================================
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const T_L2 = T_CUT + 0.32;
const sLs: Shot[] = LACO && camL0 ? (() => {
  const L1 = LACO.s1.layers.map((L) => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L));
  const A = LACO.s1.atmos;
  const atmos = A ? { ...A, seed: A.seed ?? Math.round(LACO.s1.a * 10), de: A.de === undefined ? undefined : A.de + T_LAST } : undefined;
  const cam: Key[] = [K(T_CUT, [camL0[1], camL0[2] - L_DY], camL0[3] - L_DZ, camL0[4] ?? 0), K(T_LAST, [camL0[1], camL0[2]], camL0[3], camL0[4] ?? 0, "o")];
  const base = { fade: 0, cam, clock: (tt: number) => tt - T_LAST, focus: (tt: number) => foco1(tt - T_LAST), atmos };
  return [
    { ...base, a: T_CUT, b: T_L2, tone: `url(#q6l)${LACO.s1.tone ? " " + LACO.s1.tone : ""}`,
      layers: [fonte(), filtroL("q6l", cam, (tt) => sino(tt, T_CUT - 0.2, T_CUT, T_CUT + 0.3, 46)), ...L1] },
    { ...base, a: T_L2, b: FIM6, tone: LACO.s1.tone, layers: [fonte(), ...L1] },
  ];
})() : [];

export const SHOTS: Shot[] = [sR, ...sLs];
export const SONDA = { laco: !!LACO, camL0, D_S, L_DZ, L_DY, Z_CUT, Z_FIM, T_CUT, T_LAST, ENV_C, ENV_H, TRIO, ROSTO_E, JE, S_J, S_E, S_B, F_FORA };
