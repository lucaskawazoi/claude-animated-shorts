// «O fiscal de graça» (QP1912, 19/12) · capítulo 3: 26,028 → 43,083 (p3, p4 e p5 até «casa.»), linha 3 do plano.md.
// Um plano só, na cozinha (cen-cozinha, quente), no canto da mesa (o cap. 1 fica no close de K com o celular):
// · entra na pintura em z = 0, ninguém nos primeiros 0,3 s; K, a patroa, entra pela esquerda apontando (k-aponta) e J, a
//   diarista, entra pela direita limpando a mesa (j-limpa). O balão da fala de K (p3, na voz dela): «A MINHA DIARISTA GANHA
//   POUCO,» e, em «fora!», «TÁ FORA!».
// · «Tá fora, sim»: a câmera vai a J; a régua pequena «R$ 55 MIL POR ANO» volta ao lado dela, a linha passa por cima da
//   cabeça de J e a barra enche só até abaixo da linha («abaixo disso»); «livre»: J comemora; o selo verde «SEM CNPJ» ·
//   «SEM NOTA» (em «CNPJ» e «nota») e «ATÉ 2028, PELO MENOS» (em «até»).
// · «Mas repara»: chicote com borrão para a esquerda; J desconfia; K vira e aponta para F, o governo, que entra pela esquerda
//   com o pacote de papel pardo; em «pacote.» o pacote voa para a mão de K (k-paga); a tampa abre na pausa e sobe o papel da
//   lei: «LEI DA REFORMA · QUEM TOMA SERVIÇO SEM NOTA RESPONDE JUNTO PELO IMPOSTO». O marca-texto passa em «quem toma serviço
//   sem nota»; em «junto» (impacto) a caneta vermelha circula «RESPONDE JUNTO» e K leva susto; «E a letra»: a câmera desce
//   para a margem; «pra quem contrata em casa»: a caneta escreve «EM CASA TAMBÉM», que termina em «casa.».
// Saída: mergulho na palavra «CASA» do bilhete: as letras já mostram a rua do bairro (cen-rua-bairro) e a janela em pé que
// sai delas enche o quadro no instante 43,083 (= quadro 0 do capítulo 4, z = 0, ninguém).
// Impacto: «junto» (39,34), o único do capítulo.
import React from "react";
import { Img, staticFile } from "remotion";
import { t, fim, SEC } from "./fis-base";
import { FRAME, camAt, pisca } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, Wc, fatias, useNow, lin, janelaL, DIM, asp } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mvW, Doc, Hz, Hw, ponto, mira } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A3 = SEC.p3.start, B3 = t("p5", "Aí");
const T_DIAR = t("p3", "diarista"), T_FORA1 = t("p3", "fora!");
const T_TAFORA = SEC.p4.start, T_ABAIXO = t("p4", "abaixo"), T_LIVRE = t("p4", "livre"), T_CNPJ = t("p4", "CNPJ"), T_NOTA = t("p4", "nota,");
const T_ATE = t("p4", "até"), T_2028 = t("p4", "2028."), F_2028 = fim("p4", "2028."), T_MAS = t("p4", "Mas"), T_REPARA = t("p4", "repara");
const T_PACOTE = t("p4", "pacote."), F_PACOTE = fim("p4", "pacote.");
const T_LEI = t("p5", "lei"), T_QUEM = t("p5", "quem"), T_SEM = t("p5", "sem"), T_RESP = t("p5", "responde"), T_JUNTO = t("p5", "junto");
const T_E = t("p5", "E"), T_EXC = t("p5", "exceção"), T_EM = t("p5", "em"), T_CASA = t("p5", "casa.");
const T_MERG = B3 - 0.45;                       // mergulho ancorado no fim do capítulo

// =====================================================================================================================
// cenas e utilitários (de min1.tsx / min2.tsx)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);   // quadro 0 do capítulo 4
type C3 = [number, number, number];
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
const cam = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...mira(p, d, z, fx, fy), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], dx = 0, dy = 0, dz = 0, r = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, em(C, d, x0 + w / 2, y0 + h / 2), d, w, h, C[2], extra);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// j-limpa: a medida da cabeça (0,252; 0,471) caiu no pano; a cabeça está no meio da largura
const CABX: Record<string, number> = { "j-limpa": 0.5 };
const cabX = (src: string) => CABX[src] ?? (DIM[src]?.head ? DIM[src].head![0] : 0.5);
type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, o: Partial<Layer> & { anda?: (tt: number) => Mv } = {}): Layer => {
  const { anda, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), fl = o.flip ? -1 : 1;
  const cab = (src: string) => -fl * (cabX(src) - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    ...resto,
    mv: mvW(d, (tt) => { const m = anda?.(tt) ?? {}; return { ...m, dx: cab(qual(poses, tt)) + (m.dx ?? 0) }; }),
  };
};
// ponto (fx, fy) da imagem de quem foi posto com gente(), em mundo, no tempo tt (com a pose do momento e o deslocamento dele)
const noCorpo = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, flip: boolean, fx: number, fy: number, tt: number, anda?: (tt: number) => Mv): V2 => {
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), src = qual(poses, tt), ww = Hh * asp(src), fl = flip ? -1 : 1, m = anda?.(tt) ?? {};
  const cx = P[0] - fl * (cabX(src) - 0.5) * ww + (m.dx ?? 0);
  return [cx + fl * (fx - 0.5) * ww, P[1] - Hh + fy * Hh + (m.dy ?? 0)];
};
const entra = (t0: number, t1: number, dx0: number) => (tt: number): Mv => {
  const p = lin(tt, t0, t1);
  return { dx: dx0 * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin((tt - t0) * 11)) * 16 : 0, rot: p > 0 && p < 1 ? 2.5 * Math.sin((tt - t0) * 11) : 0 };
};
// camada presa à tela: path dá o centro (x, y) e a altura h em px do quadro, girada rot, opacidade o (min2.tsx)
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });
// ponto de mundo na profundidade d → tela (px), com a câmera c
const naTelaP = (p: V2, d: number, c: Key): V2 => { const s = F / (d - c[3]); return [FRAME.W2 + (p[0] - c[1]) * s, FRAME.H2 + (p[1] - c[2]) * s]; };
// pulo de entrada (0 → 1,12 → 1)
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));
// fonte (Baloo e Caveat, a letra de mão da caneta) + o filtro do borrão horizontal do chicote (min1.tsx)
const FONTES = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const NOW = useNow(), bx = b(NOW);
  return (
    <>
      <style>{FONTES}</style>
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
// poeira de obra com entrada e saída (min2.tsx): toda atrás do papel da lei, nada passa rente à lente no mergulho
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,232,190", ds = [8, 11, 17]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d - 150 * F / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});

// pessoa como camada HTML, para cortar as pernas atrás da mesa (min2.tsx); a cabeça fica no ponto x da pintura
const PessoaH: React.FC<{ poses: Pose; w: number; h: number; flip: boolean; corte: (now: number) => number }> = ({ poses, w, h, flip, corte }) => {
  const NOW = useNow(), src = qual(poses, NOW), iw = h * asp(src), hx = (flip ? 1 - cabX(src) : cabX(src)) * iw;
  let pop = 1;
  for (const [a] of poses) if (a > 0 && NOW >= a && NOW < a + 0.15) pop = 1 + 0.05 * (1 - (NOW - a) / 0.15);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: w / 2 - hx, top: 0, width: iw, height: h, transform: `scale(${pop})`, transformOrigin: "50% 100%",
        clipPath: `inset(0 0 ${(corte(NOW) * 100).toFixed(2)}% 0)` }}>
        <Img src={staticFile(FRAME.dir + pisca(src + ".png", NOW))} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: iw, height: h, transform: flip ? "scaleX(-1)" : undefined }} />
      </div>
    </div>
  );
};
const genteH = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number,
  o: { flip?: boolean; from?: number; to?: number; anda?: (tt: number) => Mv; corte: (tt: number) => number }): Layer => {
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), hL = (Hh * F) / d, wL = hL * 1.5;
  return { html: <PessoaH poses={poses} w={wL} h={hL} flip={!!o.flip} corte={o.corte} />, w: wL, h: hL, x: (P[0] * F) / d, y: ((P[1] - Hh / 2) * F) / d, d,
    life: 1, sharp: false, from: o.from, to: o.to, mv: mvW(d, (tt) => o.anda?.(tt) ?? {}) };
};

// =====================================================================================================================
// gente: K (patroa) na frente, à esquerda da mesa; J (diarista) atrás da mesa, à direita; F (governo) entra pela esquerda
// =====================================================================================================================
const DK = 9.49, PHK = 580, K_X = 480, K_Y = 1150;
const DF = 9.48, PHF = 610, F_X = 225, F_Y = 1150;
const DJ = 15.2, PHJ = 420, J_X = 760, J_Y = 720;
const T_K_IN = A3 + 0.32, T_J_IN = A3 + 0.4;
const T_F_IN = T_REPARA - 0.12, T_F_OUT = F_PACOTE + 0.3;
const T_POUSA = T_PACOTE + 0.36;                // o pacote chega na mão de K
const T_K_VIRA = T_REPARA;                      // K vira e aponta para F
const kAnda = (tt: number): Mv => {
  const e = entra(T_K_IN, T_K_IN + 0.55, -pw(COZ, 620, DK))(tt);
  const ai = tt > T_JUNTO && tt < T_JUNTO + 0.35 ? -Math.sin(Math.PI * lin(tt, T_JUNTO, T_JUNTO + 0.35)) * 30 : 0;   // o pulo do susto
  return { ...e, dy: (e.dy ?? 0) + ai };
};
const KA: Pose = [[0, "k-aponta"]];
const KC: Pose = [[0, "k-paga"], [T_JUNTO, "k-susto"]];
// K some no pico do borrão do 1º chicote (fica fora de cena enquanto a câmera olha J) e volta no pico do 2º, já virada para F
const T_CHIC1 = T_TAFORA + 0.2, T_CHIC2 = T_REPARA + 0.06;
// life: 0 (sem o balanço do motor): o crachá no peito anda exatamente junto com ela
const kA = gente(COZ, KA, K_X, K_Y, DK, PHK, { from: T_K_IN, to: T_CHIC1, anda: kAnda, life: 0 });
const kB = gente(COZ, KA, K_X, K_Y, DK, PHK, { flip: true, from: T_CHIC2, to: T_POUSA, anda: kAnda, life: 0 });
const kC = gente(COZ, KC, K_X, K_Y, DK, PHK, { from: T_POUSA, anda: kAnda, life: 0 });
const kMao = (tt: number) => noCorpo(COZ, KC, K_X, K_Y, DK, PHK, false, 0.16, 0.45, tt, kAnda);   // a mão com o pacote (k-paga)

// ---------- o crachá «FISCAL DA RECEITA» que K ganhou no cap. 1 (o mesmo desenho do fis1.tsx: 300 × 210, faixa verde) ----------
const Cracha: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ position: "relative", width: 300, height: 210, transform: `rotate(${-4 + 1.5 * Math.sin(NOW * 2.1)}deg)`, ...BALOO }}>
      <div style={{ position: "absolute", left: 128, top: 0, width: 44, height: 34, background: "#9aa0a8", borderRadius: 7, border: "4px solid #2a2f36" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 24, bottom: 0, background: "linear-gradient(#ffffff, #f3efe4)", border: "6px solid #1c1a17", borderTop: "26px solid #1f5a3a",
        borderRadius: 14, boxShadow: "0 16px 34px rgba(0,0,0,.45)", color: "#1c1a17", boxSizing: "border-box", whiteSpace: "nowrap", textAlign: "center",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 4 }}>
        <div style={{ fontSize: 76, lineHeight: 0.95 }}>FISCAL</div>
        <div style={{ fontSize: 38, lineHeight: 1.05, color: "#1f5a3a" }}>DA RECEITA</div>
      </div>
    </div>
  );
};
// o peito esquerdo dela (à direita no quadro), como no cap. 1 e no fis5.tsx: 0,066 da altura à direita da cabeça, 0,365 abaixo do topo
const PEITO = (src: string): V2 => [(DIM[src].head?.[0] ?? 0.5) + 0.066 / asp(src), 0.365];
const CR_FR = 0.09, D_CR = DK - 0.005;                     // largura do crachá = 9% da altura de K (cap. 1: 8%, cap. 6: 9%)
// um crachá para cada camada de K (mesmo from/to, mesma pose, mesmo andar, espelhado com ela)
const crachaK = (poses: Pose, flip: boolean, from?: number, to?: number): Layer => {
  const wpx = CR_FR * PHK, hpx = (wpx * 210) / 300, k = D_CR / DK;
  const at = (tt: number): V2 => { const [fx, fy] = PEITO(qual(poses, tt)), p = noCorpo(COZ, poses, K_X, K_Y, DK, PHK, flip, fx, fy, tt, kAnda); return [p[0] * k, p[1] * k]; };
  const p0 = at(from ?? A3);
  return Hw(<Cracha />, p0, D_CR, pw(COZ, wpx, D_CR), pw(COZ, hpx, D_CR), 300, 210, { from, to, sharp: false,
    mv: (tt) => { const p = at(tt); return { dx: ((p[0] - p0[0]) * F) / D_CR, dy: ((p[1] - p0[1]) * F) / D_CR }; } });
};
const crA = crachaK(KA, false, T_K_IN, T_CHIC1), crB = crachaK(KA, true, T_CHIC2, T_POUSA), crC = crachaK(KC, false, T_POUSA);

const FP: Pose = [[0, "f-entrega"]];
const fAnda = (tt: number): Mv => {
  const e = entra(T_F_IN, T_F_IN + 0.55, -pw(COZ, 480, DF))(tt);
  const u = lin(tt, T_F_OUT, T_F_OUT + 0.6), sai = -Math.pow(u, 2) * pw(COZ, 700, DF);
  return { ...e, dx: (e.dx ?? 0) + sai, dy: (e.dy ?? 0) + (u > 0 && u < 1 ? -Math.abs(Math.sin((tt - T_F_OUT) * 11)) * 16 : 0) };
};
const fL = gente(COZ, FP, F_X, F_Y, DF, PHF, { from: T_F_IN, to: T_F_OUT + 0.62, anda: fAnda });
const fMao = (tt: number) => noCorpo(COZ, FP, F_X, F_Y, DF, PHF, false, 0.48, 0.44, tt, fAnda);   // o maço nas mãos dele

// J limpa (balança o pano) até «livre»; comemora; desconfia em «Mas repara»
const JP: Pose = [[0, "j-limpa"], [T_LIVRE, "j-comemora"], [T_MAS, "j-desconfia"]];
const jAnda = (tt: number): Mv => {
  const e = entra(T_J_IN, T_J_IN + 0.55, pw(COZ, 400, DJ))(tt);
  const pano = tt < T_LIVRE ? 9 * Math.sin((tt - T_J_IN) * 9) * lin(tt, T_J_IN + 0.5, T_J_IN + 0.7) : 0;
  const viva = (tt > T_LIVRE && tt < T_LIVRE + 0.45 ? -Math.abs(Math.sin((tt - T_LIVRE) * 14)) * 18 : 0) + (tt > T_2028 && tt < T_2028 + 0.3 ? -Math.sin(Math.PI * lin(tt, T_2028, T_2028 + 0.3)) * 14 : 0);
  return { ...e, dx: (e.dx ?? 0) + pw(COZ, pano, DJ), dy: (e.dy ?? 0) + viva };
};
const CORTE_J = (tt: number) => (tt < T_LIVRE ? 0.36 : 0.3);
// J sai de cena no pico do borrão do 2º chicote (no plano de F e K a cabeça dela ficava cortada no canto de cima)
const jL = genteH(COZ, JP, J_X, J_Y, DJ, PHJ, { from: T_J_IN, to: T_CHIC2, anda: jAnda, corte: CORTE_J });

// =====================================================================================================================
// câmeras
// =====================================================================================================================
const CA: C3 = cam(Wc(COZ, 615, 785, DK), DK, 0.45, 0.5, 0.5);                 // K aponta para J (as duas inteiras)
const CJ: C3 = cam(Wc(COZ, 760, 500, DJ), DJ, 2.2, 0.7, 0.42);                // J e a régua
const CK: C3 = cam(Wc(COZ, 390, 790, DK), DK, 0.45, 0.5, 0.5);                 // F entra com o pacote
const K_TOPO = noCorpo(COZ, KC, K_X, K_Y, DK, PHK, false, 0.59, 0.0, T_LEI, kAnda);
const CP: C3 = cam(K_TOPO, DK, 2.0, 0.5, 0.15);                               // K atrás do papel da lei (o rosto acima dele)
const D_L = 5.6;                                                               // plano do papel da lei
// o papel (LD, px do desenho = px de tela na câmera CP): centro na tela em CP
const LD = { dw: 760, dh: 690 }, L_T: V2 = [540, 947];   // margem de baixo maior: no fim do mergulho o papel cobre o quadro inteiro
const L_C: V2 = em(CP, D_L, L_T[0], L_T[1]);
const CW: C3 = [...em(CP, D_L, 540, 1010), CP[2] + 0.15] as C3;           // «E a letra»: desce para a margem do bilhete
// a palavra «CASA» do bilhete (desenho): Caveat 92, linha centrada em y 500
const NOTA = { fs: 88, y: 458 }, NOTA_W = 7.239 * NOTA.fs, NOTA_X = (LD.dw - NOTA_W) / 2;
const CASA_C: V2 = [NOTA_X + 1.505 * NOTA.fs + (1.994 * NOTA.fs) / 2, NOTA.y + 0.525 * NOTA.fs];
const JAN_H = 220, JAN_A = 9 / 16, D_J = D_L - 0.004;
const JAN_C: V2 = em(CP, D_J, L_T[0] - LD.dw / 2 + CASA_C[0], L_T[1] - LD.dh / 2 + CASA_C[1]);
const JAN_HP = (JAN_H * (D_J - CP[2])) / D_J;
const T_LETRAS = T_MERG, T_JANELA = B3 - 0.2;   // QP1912R: o bilhete fica inteiro durante o respiro novo, até o mergulho

const camK: Key[] = [
  K(A3, [0, 0], 0, 0),
  K(A3 + 0.14, [0, 0], 0, 0, "l"),                                      // quadro 0 parado (o mesmo da janela do capítulo 2)
  kc(A3 + 0.95, CA, "io", -20, 10, -0.1),                               // anda para a mesa; K e J entram
  kc(T_TAFORA - 0.05, CA, "l", 10, -6, 0.08),                           // o balão
  kc(T_CHIC1 + 0.1, CJ, "i", -60, 30, -0.3),                            // «Tá fora, sim»: chicote com borrão até J
  kc(T_TAFORA + 0.62, CJ, "o", -14, 10, -0.2),                          // J e a régua
  kc(T_LIVRE - 0.1, CJ, "l", -6, 4, -0.08),                             // a barra enche abaixo da linha
  kc(T_LIVRE + 0.35, CJ, "o", 0, 0, 0.05),                              // «livre»: J comemora
  kc(T_ATE - 0.1, CJ, "l", -4, -4, 0.12),                                // o selo
  kc(T_ATE + 0.35, CJ, "o", -8, -8, 0.2),                               // «até 2028»
  kc(F_2028 + 0.05, CJ, "l", -12, -10, 0.26),
  kc(T_REPARA + 0.12, CK, "i", 30, 0, 0),                               // «Mas repara»: chicote para a esquerda
  kc(T_REPARA + 0.4, CK, "o"),
  kc(T_PACOTE - 0.05, CK, "l", 8, -4, 0.1),                             // F entra com o pacote
  kc(T_POUSA + 0.1, CK, "io", 60, -10, 0.15),                           // o pacote voa para K
  kc(T_LEI + 0.2, CP, "io"),                                            // a tampa abre, sobe o papel da lei
  kc(T_RESP, CP, "l", 0, -4, 0.06),
  kc(T_E - 0.05, CP, "l", 0, -8, 0.12),                                 // «junto»: a caneta circula
  kc(T_E + 0.55, CW, "io"),                                             // «E a letra»: desce para a margem
  kc(T_MERG, CW, "l", 0, 0, 0.06),                                      // «em casa»: a caneta escreve
];
const c0 = camAt(camK, T_MERG);
camK.push(...mergulhoJanela(T_MERG + 0.01, B3, [c0[1], c0[2]], c0[3], JAN_C, D_J, JAN_HP, 9));
const foco = (tt: number) =>
  tt < T_TAFORA ? DK + 2 : tt < T_MAS ? DK + 2 + (DJ - DK - 2) * outC(lin(tt, T_TAFORA, T_TAFORA + 0.5)) : tt < T_MERG ? DK : DK + (D_L - DK) * outC(lin(tt, T_MERG, T_MERG + 0.2));

// =====================================================================================================================
// papéis por código
// =====================================================================================================================
const TINTA = "#1c1a17", VERDE = "#14823a", VERMELHO = "#d11a1a", AZUL = "#2b4a6b";
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 22, border: `6px solid ${TINTA}`,
  boxShadow: "0 16px 36px rgba(0,0,0,.5)", color: TINTA, position: "relative" };

// ---------- o balão de K (p3, na voz dela): 640 × 360 ----------
const BL = { w: 560, h: 330 };
const T_BAL = T_K_IN + 0.25, T_BAL_SAI = T_TAFORA + 0.02;
const Balao: React.FC = () => {
  const NOW = useNow(), u = pulo(NOW, T_BAL), sai = lin(NOW, T_BAL_SAI, T_BAL_SAI + 0.2), f = pulo(NOW, T_FORA1);
  if (NOW < T_BAL || sai >= 1) return null;
  const { w, h } = BL;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${u * (1 - sai)})`, transformOrigin: "22% 100%", ...BALOO }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${w * 0.16} ${h * 0.78} L ${w * 0.1} ${h * 1.08} L ${w * 0.32} ${h * 0.8} Z`} fill="#fff" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.82, background: "#fff", border: `8px solid ${TINTA}`, borderRadius: h * 0.26, boxSizing: "border-box",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: TINTA, textAlign: "center" }}>
        <div style={{ fontSize: 54, lineHeight: 1.02, whiteSpace: "nowrap" }}>A MINHA DIARISTA</div>
        <div style={{ fontSize: 54, lineHeight: 1.02, whiteSpace: "nowrap", opacity: NOW >= T_DIAR + 0.3 ? 1 : 0.0 }}>GANHA POUCO,</div>
        <div style={{ fontSize: 92, lineHeight: 1.0, whiteSpace: "nowrap", color: VERMELHO, transform: `scale(${f})`, height: 92 }}>TÁ FORA!</div>
      </div>
    </div>
  );
};

// ---------- a régua (junto de J, px de tela na câmera CJ: a faixa y 380–1200) ----------
// a régua pequena à esquerda de J; a linha tracejada de R$ 55 mil passa por cima da cabeça dela (J fica abaixo da linha); a
// barra enche de baixo até o nível de J («abaixo disso»); embaixo, o selo verde
const RG = { x0: 0, y0: 260, w: 1080, h: 940 };
const T_RG = T_TAFORA + 0.36;
const LINHA_Y = 404, TUBO = { x: 226, w: 92, topo: 340, base: 900 }, ENCHE_Y = 590;
const PILULA: React.CSSProperties = { position: "absolute", background: VERDE, color: "#fff", borderRadius: 18, border: "5px solid #0b3d1c", padding: "12px 24px 2px", fontSize: 60,
  lineHeight: 1, whiteSpace: "nowrap", boxShadow: "0 10px 20px rgba(0,0,0,.4)" };
const Regua: React.FC = () => {
  const NOW = useNow(), a = pulo(NOW, T_RG), l = outC(lin(NOW, T_RG + 0.1, T_RG + 0.45)), en = outC(lin(NOW, T_ABAIXO, T_ABAIXO + 0.7));
  const s1 = pulo(NOW, T_CNPJ), s2 = pulo(NOW, T_NOTA), s3 = pulo(NOW, T_ATE) * (NOW >= T_2028 ? 1 + 0.14 * Math.exp(-(NOW - T_2028) / 0.1) * Math.cos((NOW - T_2028) * 28) : 1);
  const o = (y: number) => y - RG.y0;
  const yF = TUBO.base - (TUBO.base - ENCHE_Y) * en;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      {/* a régua em pé */}
      <div style={{ position: "absolute", left: TUBO.x, top: o(TUBO.topo), width: TUBO.w, height: TUBO.base - TUBO.topo, transform: `scale(${a})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#efe8d6", border: `6px solid ${TINTA}`, boxSizing: "border-box", overflow: "hidden", boxShadow: "0 14px 28px rgba(0,0,0,.45)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: yF - TUBO.topo, bottom: 0, background: "linear-gradient(#2fbf5a, #14823a)", boxShadow: "0 0 16px rgba(60,220,110,.7)" }} />
          {[0.25, 0.5, 0.75].map((k) => <div key={k} style={{ position: "absolute", left: 0, width: 24, top: (TUBO.base - TUBO.topo) * k, height: 5, background: TINTA, opacity: 0.5 }} />)}
        </div>
      </div>
      {/* a linha de R$ 55 mil: corta a régua e passa por cima da cabeça de J */}
      <div style={{ position: "absolute", left: TUBO.x - 14, top: o(LINHA_Y) - 6, width: 780 * l, height: 12,
        backgroundImage: `repeating-linear-gradient(90deg, ${VERMELHO} 0 34px, transparent 34px 54px)` }} />
      {l > 0 ? (
        <div style={{ position: "absolute", left: 316, top: o(LINHA_Y) - 122, transform: `scale(${pulo(NOW, T_RG + 0.2)})`, transformOrigin: "0% 100%" }}>
          <div style={{ ...CARTAO, borderColor: VERMELHO, padding: "12px 24px 4px", display: "flex", alignItems: "baseline", gap: 16, whiteSpace: "nowrap" }}>
            <span style={{ fontSize: 84, lineHeight: 1, color: VERMELHO }}>R$ 55 MIL</span><span style={{ fontSize: 42, lineHeight: 1 }}>POR ANO</span>
          </div>
        </div>
      ) : null}
      {/* o selo verde: SEM CNPJ, · SEM NOTA · ATÉ 2028, PELO MENOS (posições fixas: nada pula quando o seguinte entra) */}
      {s1 > 0 ? <div style={{ ...PILULA, left: 217, top: o(990), transform: `scale(${s1}) rotate(-3deg)` }}>SEM CNPJ,</div> : null}
      {s2 > 0 ? <div style={{ ...PILULA, left: 564, top: o(990), transform: `scale(${s2}) rotate(2deg)` }}>SEM NOTA</div> : null}
      {s3 > 0 ? <div style={{ ...CARTAO, position: "absolute", left: 246, top: o(1092), transform: `scale(${s3}) rotate(-1deg)`, padding: "12px 26px 2px", fontSize: 56, lineHeight: 1,
        whiteSpace: "nowrap", color: VERDE, borderColor: VERDE }}>ATÉ 2028, PELO MENOS</div> : null}
    </div>
  );
};

// ---------- o pacote de papel pardo (360 × 260): barbante, etiqueta, a tampa abre na pausa depois de «pacote.» ----------
const EV = { dw: 360, dh: 260 };
const T_ABRE = F_PACOTE + 0.01;
const Pacote: React.FC = () => {
  const NOW = useNow(), ab = outC(lin(NOW, T_ABRE, T_ABRE + 0.18)), TOP = 70;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: EV.dw, height: EV.dh, ...BALOO }}>
      {/* a tampa aberta fica atrás (o papel sai por cima) */}
      <svg width={EV.dw} height={EV.dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g transform={`translate(0 ${TOP}) scale(1 ${1 - 2 * ab})`}>
          <polygon points={`6,0 ${EV.dw - 6},0 ${EV.dw / 2},${110}`} fill={ab > 0.5 ? "#a87442" : "#c4905a"} stroke="#3a2410" strokeWidth={6} strokeLinejoin="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, top: TOP, width: EV.dw, height: EV.dh - TOP, background: "linear-gradient(#c99660, #a87442)", border: "6px solid #3a2410", borderRadius: 10, boxSizing: "border-box", boxShadow: "0 12px 22px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: EV.dw * 0.62, top: TOP, width: 12, height: EV.dh - TOP, background: "#efe3c4", borderLeft: "2px solid #7a5a2a", borderRight: "2px solid #7a5a2a" }} />
      <div style={{ position: "absolute", left: 0, top: TOP + (EV.dh - TOP) * 0.55, width: EV.dw, height: 12, background: "#efe3c4", borderTop: "2px solid #7a5a2a", borderBottom: "2px solid #7a5a2a" }} />
      <div style={{ position: "absolute", left: 26, top: TOP + 26, width: 170, height: 58, background: "#fffdf6", border: `4px solid ${TINTA}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 38, lineHeight: 1, color: TINTA, paddingTop: 6, boxSizing: "border-box" }}>REFORMA</div>
      {/* a tampa fechada, por cima, até abrir */}
      {ab < 0.5 ? (
        <svg width={EV.dw} height={EV.dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g transform={`translate(0 ${TOP}) scale(1 ${1 - 2 * ab})`}>
            <polygon points={`6,0 ${EV.dw - 6},0 ${EV.dw / 2},${110}`} fill="#b9844f" stroke="#3a2410" strokeWidth={6} strokeLinejoin="round" />
          </g>
        </svg>
      ) : null}
    </div>
  );
};
// em tela: nas mãos de F (que entra), voa em «pacote.» para a mão de K, fica com ela; no susto cai
const D_EV = 7.0;
const evAlt = (dRef: number, c: Key) => (pw(COZ, 140, dRef) * F) / (dRef - c[3]);    // altura em tela: ≈ 140 px da pintura (cobre o maço de F)
const evPath = (tt: number) => {
  const c = camAt(camK, tt), mf = naTelaP(fMao(Math.min(tt, T_PACOTE)), DF, c), mk = naTelaP(kMao(Math.max(tt, T_POUSA)), DK, c);
  const u = 0.5 - 0.5 * Math.cos(Math.PI * lin(tt, T_PACOTE, T_POUSA));
  const x = mf[0] + (mk[0] - mf[0]) * u, y = mf[1] + (mk[1] - mf[1]) * u - Math.sin(Math.PI * u) * 80;
  const cai = Math.pow(lin(tt, T_JUNTO, T_JUNTO + 0.4), 2);
  return { x: x - 60 * cai, y: y + 900 * cai, h: evAlt(DK, c) * (1 + 0.08 * Math.sin(Math.PI * u)), rot: -4 + 14 * Math.sin(Math.PI * u) - 40 * cai, o: 1 - lin(tt, T_JUNTO + 0.3, T_JUNTO + 0.4) };
};
const pacote = presa(camK, folha(<Pacote />, EV.dw, EV.dh, D_EV, { from: T_F_IN, to: T_JUNTO + 0.42 }), evPath);

// ---------- o papel da lei (760 × 700) ----------
const L1 = { y: 106, fs: 64 }, L2 = { y: 180, fs: 64 }, L3 = { y: 270, fs: 76 }, L4 = { y: 372, fs: 64 };
const RESP_W = 8.099 * L3.fs, ELI = { cx: LD.dw / 2, cy: L3.y + 0.476 * L3.fs, rx: RESP_W / 2 + 26, ry: 52 };
const T_CIRC0 = T_JUNTO, T_CIRC1 = T_JUNTO + 0.38;
const T_ESC0 = T_EXC + 0.25, T_ESC1 = T_EM;   // a caneta escreve «EM CASA TAMBÉM» de «pra quem contrata» até «em» (inteiro em «casa.»)
const elipse = (p: number): V2 => {   // de −160° no sentido horário, uma volta e um tico, com a mão um pouco torta
  const a = (-160 + 380 * p) * (Math.PI / 180), w = 1 + 0.04 * Math.sin(3 * a + 1) + 0.03 * p;
  return [ELI.cx + ELI.rx * w * Math.cos(a), ELI.cy + ELI.ry * w * Math.sin(a)];
};
// a caneta vermelha (desenho por código, como a do min2.tsx), com a ponta em (x, y)
const Caneta: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(28) scale(1.6)`} opacity={o}>
    <rect x={-10} y={-160} width={20} height={140} rx={6} fill={VERMELHO} stroke="#4a0a08" strokeWidth={3} />
    <rect x={-10} y={-160} width={20} height={30} rx={5} fill="#8a1010" />
    <rect x={-6} y={-122} width={5} height={70} rx={2} fill="#ff8a7a" opacity={0.6} />
    <polygon points="-10,-22 10,-22 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
    <polygon points="-3,-8 3,-8 0,0" fill={VERMELHO} />
  </g>
);
const Lei: React.FC = () => {
  const NOW = useNow();
  const hl1 = outC(lin(NOW, T_QUEM, T_QUEM + 0.42)), hl2 = outC(lin(NOW, T_SEM, T_SEM + 0.3));
  const pc = clamp((NOW - T_CIRC0) / (T_CIRC1 - T_CIRC0)), pe = clamp((NOW - T_ESC0) / (T_ESC1 - T_ESC0));
  const letras = lin(NOW, T_LETRAS, T_LETRAS + 0.2);
  const kRua = (JAN_H * RUA.h) / (2 * FRAME.H2) / RUA.H, img = { w: RUA.W * kRua, h: RUA.H * kRua };
  // a caneta: chega em «responde», circula em «junto», descansa, vai à margem e escreve; sai para cima no fim
  const sub = outC(lin(NOW, T_CASA + 0.34, T_CASA + 0.62)), SUB_Y = NOTA.y + NOTA.fs * 1.02;   // QP1912R: o risco por baixo do bilhete
  let pen: V2 | null = null, po = 1;
  const pontaNota = (p: number): V2 => [NOTA_X + NOTA_W * p, NOTA.y + NOTA.fs * 0.72 - 8 * Math.sin(p * 40)];
  if (NOW >= T_RESP - 0.1 && NOW < T_CIRC0) { const u = outC(lin(NOW, T_RESP - 0.1, T_RESP + 0.2)), p0 = elipse(0); pen = [p0[0] + 380 * (1 - u), p0[1] + 420 * (1 - u)]; }
  else if (NOW >= T_CIRC0 && NOW < T_CIRC1 + 0.05) pen = elipse(pc);
  else if (NOW >= T_CIRC1 + 0.05 && NOW < T_ESC0) {   // sai do círculo para descansar à direita (fora do texto) e em «exceção» vai à margem
    const e1 = elipse(1), r: V2 = [ELI.cx + ELI.rx + 10, ELI.cy + ELI.ry + 40], n0 = pontaNota(0), a = outC(lin(NOW, T_CIRC1 + 0.05, T_CIRC1 + 0.35)), u = 0.5 - 0.5 * Math.cos(Math.PI * lin(NOW, T_E + 0.6, T_ESC0 - 0.02));
    const q: V2 = [e1[0] + (r[0] - e1[0]) * a, e1[1] + (r[1] - e1[1]) * a - 50 * Math.sin(Math.PI * a)];
    pen = [q[0] + (n0[0] - q[0]) * u, q[1] + (n0[1] - q[1]) * u - 60 * Math.sin(Math.PI * u)]; }
  else if (sub > 0) { pen = [NOTA_X + NOTA_W * sub, SUB_Y + 8 * Math.sin(Math.PI * sub)]; po = 1 - lin(NOW, T_MERG - 0.05, T_MERG + 0.05); }
  else if (NOW >= T_ESC0 && NOW < T_ESC1 + 0.3) { const q = lin(NOW, T_ESC1, T_ESC1 + 0.3); const pn = pontaNota(pe); pen = [pn[0] + 200 * q, pn[1] - 500 * q * q]; po = 1 - q; }
  const linha = (L: { y: number; fs: number }, txt: string, cor = TINTA) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: L.y, textAlign: "center", fontSize: L.fs, lineHeight: 1, color: cor, whiteSpace: "nowrap" }}>{txt}</div>
  );
  const pts = Array.from({ length: 41 }, (_, i) => elipse((pc * i) / 40));
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fffdf6, #f1ead9)", borderRadius: 12, border: `5px solid ${TINTA}`, boxShadow: "0 22px 44px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: AZUL, borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#fff", fontSize: 58, lineHeight: 1, letterSpacing: 3, paddingTop: 10 }}>LEI DA REFORMA</span>
      </div>
      {/* marca-texto em «quem toma serviço sem nota» */}
      <div style={{ position: "absolute", left: (LD.dw - 9.718 * L1.fs) / 2 - 10, top: L1.y + 4, width: (9.718 * L1.fs + 20) * hl1, height: L1.fs * 0.82, background: "rgba(255,214,40,.75)", borderRadius: 8 }} />
      <div style={{ position: "absolute", left: (LD.dw - 4.661 * L2.fs) / 2 - 10, top: L2.y + 4, width: (4.661 * L2.fs + 20) * hl2, height: L2.fs * 0.82, background: "rgba(255,214,40,.75)", borderRadius: 8 }} />
      {linha(L1, "QUEM TOMA SERVIÇO")}
      {linha(L2, "SEM NOTA")}
      {linha(L3, "RESPONDE JUNTO", pc >= 1 ? "#a8251c" : TINTA)}
      {linha(L4, "PELO IMPOSTO")}
      <div style={{ position: "absolute", left: 30, right: 30, top: 446, height: 4, background: TINTA, opacity: 0.12 }} />
      {/* o bilhete à mão: EM CASA TAMBÉM (revelado da esquerda para a direita, a caneta na ponta) */}
      <div style={{ position: "absolute", left: NOTA_X, top: NOTA.y, width: NOTA_W + 20, height: NOTA.fs * 1.2, fontFamily: "Caveat", fontWeight: 700, fontSize: NOTA.fs, lineHeight: 1,
        color: VERMELHO, whiteSpace: "nowrap", clipPath: `inset(-20px ${((1 - pe) * 100).toFixed(2)}% -20px -20px)` }}>EM CASA TAMBÉM</div>
      {letras > 0 ? (
        <div style={{ position: "absolute", left: NOTA_X + 1.505 * NOTA.fs, top: NOTA.y, fontFamily: "Caveat", fontWeight: 700, fontSize: NOTA.fs, lineHeight: 1, whiteSpace: "nowrap", color: "transparent", opacity: letras,
          backgroundImage: `url(${staticFile(FRAME.dir + RUA.nome + ".jpg")})`, backgroundSize: `${img.w}px ${img.h}px`,
          backgroundPosition: `${CASA_C[0] - img.w / 2 - (NOTA_X + 1.505 * NOTA.fs)}px ${CASA_C[1] - img.h / 2 - NOTA.y}px`, WebkitBackgroundClip: "text", backgroundClip: "text" }}>CASA</div>
      ) : null}
      <svg width={LD.dw} height={LD.dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {pc > 0 ? <polyline points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={VERMELHO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.92} /> : null}
        {sub > 0 ? <path d={`M ${NOTA_X} ${SUB_Y} q ${NOTA_W / 2} 16 ${NOTA_W} -4`} fill="none" stroke={VERMELHO} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sub} /> : null}
        {pen ? <Caneta x={pen[0]} y={pen[1]} o={po} /> : null}
      </svg>
    </div>
  );
};
// no mundo (plano D_L, fixo: a câmera mergulha nele); sai de dentro do pacote e cresce até o lugar dele em CP
const T_SOBE0 = T_ABRE + 0.12, T_SOBE1 = T_LEI + 0.05;
const leiMv = (tt: number): Mv => {
  const u = outC(lin(tt, T_SOBE0, T_SOBE1));
  if (u >= 1) return {};
  const c = camAt(camK, tt), m = naTelaP(kMao(T_SOBE0), DK, c), s = F / (D_L - c[3]);
  const mw: V2 = [(m[0] - FRAME.W2) / s + c[1], (m[1] - 40 - FRAME.H2) / s + c[2]];   // a boca do pacote, no plano do papel
  const dx = (mw[0] - L_C[0]) * (1 - u), dy = (mw[1] - L_C[1]) * (1 - u) - 140 * Math.sin(Math.PI * u);
  return { dx: (dx * F) / D_L, dy: (dy * F) / D_L, s: 0.14 + 0.86 * u, rot: -10 * (1 - u) };
};
const lei: Layer = { ...Hz(<Lei />, L_C, D_L, LD.dw, LD.dh, CP[2]), from: T_SOBE0, mv: leiMv };
// a janela em pé da rua (sai das letras de «CASA» no fim do mergulho)
const janela: Layer = { ...janelaL(RUA, [], JAN_C[0], JAN_C[1], D_J, JAN_HP, JAN_A, { moldura: "nenhuma" }), from: T_JANELA,
  mv: (tt) => ({ o: outC(lin(tt, T_JANELA, B3 - 0.03)) }) };

// luz da janela da cozinha (faixas que descem do alto), apaga no mergulho
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen", opacity: clamp((NOW - A3 - 0.2) / 0.6) * (1 - lin(NOW, T_MERG, T_MERG + 0.25)) }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: w * (0.18 + i * 0.16), top: -h * 0.05, width: w * (0.07 + 0.03 * (i % 2)), height: h * 1.2,
          transform: `rotate(${-16 - i * 2}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.02}px)`, opacity: 0.45 + 0.12 * Math.sin(NOW * 1.1 + i * 1.7),
          background: "linear-gradient(rgba(255,222,160,.65), rgba(255,205,140,.22) 60%, rgba(255,200,130,0))" }} />
      ))}
    </div>
  );
};
const luz: Layer = { html: <Luz w={481} h={556} />, w: 481, h: 556, x: (-120 * F) / 7.4, y: (-330 * F) / 7.4, d: 7.4, sharp: true };

// as camadas presas à tela da câmera do momento
const D_BAL = 9.3;
// o chão da frente (p4) não aparece com a câmera olhando J de cima da mesa: não é desenhado (o conferidor o trata como encostado)
const T_P4_SAI = T_TAFORA + 0.2, T_P4_VOLTA = T_REPARA - 0.06;
const balao = tela(<Balao />, CA, D_BAL, 220, 216, BL.w, BL.h, { from: T_BAL - 0.01, to: T_BAL_SAI + 0.22 });
const regua = tela(<Regua />, CJ, 15.0, RG.x0, RG.y0, RG.w, RG.h, { from: T_RG - 0.01, to: T_REPARA + 0.08 });

// =====================================================================================================================
// o plano
// =====================================================================================================================
const shot: Shot = {
  a: A3, b: B3, fade: 0, hits: [T_JUNTO], cam: camK, focus: foco, tone: "url(#fis3)",
  layers: [filtroL("fis3", camK, (tt) => sino(tt, T_TAFORA - 0.02, T_CHIC1, T_CHIC1 + 0.3, 40) + sino(tt, T_MAS + 0.15, T_CHIC2, T_REPARA + 0.32, 40)),
    ...fatias(COZ).flatMap((L) => (L.fatia?.i === 4 ? [{ ...L, to: T_P4_SAI }, { ...L, from: T_P4_VOLTA }] : [L])), luz, ...poeira(16, 31, A3 + 0.2, T_MERG + 0.1),
    jL, kA, kB, kC, crA, crB, crC, fL, balao, regua, pacote, lei, janela,
  ],
};

export const SHOTS: Shot[] = [shot];
export const SONDA = { camK, CA, CJ, CK, CP, CW, L_C, L_T, JAN_C, JAN_HP, D_J, T_MERG, kMao, fMao, KA, KC, FP, JP, kAnda, fAnda, jAnda, noCorpo, COZ, DK, DF, DJ,
  K_X, K_Y, F_X, F_Y, J_X, J_Y, PHK, PHF, PHJ, naTelaP };
void Wc;
