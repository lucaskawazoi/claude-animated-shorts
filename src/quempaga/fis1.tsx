import { t, fim, SEC } from "./fis-base";
// Capítulo 1 de «O fiscal de graça» (QP1912, Quem Paga?, em pé, 0 → SEC.p1.end = 12,128 s): p1 (linha 1 do plano.md).
// Um plano contínuo na cen-cozinha (quente, em reforma: lona, saco de cimento e tijolos, por código), mais a
// cópia dele sem atmosfera para o mergulho:
// - quadro 0 já andando: K, a patroa (k-celular), rosto grande, e o celular por código na mão dela, de frente para nós:
//   «PIX ENVIADO · R$ 350,00 · PARA: PEDREIRO» (o anel do «enviado» abre no quadro 0); a câmera empurra devagar.
//   «fiscal»: F (o governo, f-cracha) entra pela DIREITA com o crachá por código «FISCAL / DA RECEITA» e o prende no peito
//   dela no fim da palavra (clique); K vira k-cracha (olha o próprio peito, o celular na palma). «pra milhões»: a câmera recua
//   e mostra B, o pedreiro, ao fundo na lona; «autônomos»: etiqueta «AUTÔNOMO» sobre ele.
// - «Então arrumou»: a câmera vai a K e F (f-linha, o carimbo na mão); «graça:» (impacto): o carimbo «FISCAL / DE GRAÇA» desce
//   no alto, do lado de F (o Estado), e bate no fim da palavra (som na pausa). «você,»: a câmera vai ao rosto e ao crachá.
// - «que paga»: K ergue o celular (k-celular) e B estende a mão (b-espera); «pedreiro»: a câmera abre os dois; «Pix.»: B volta
//   à colher. «A partir»: o calendário «A PARTIR DE / JAN / 2027» surge ao lado de K; «janeiro,»: a caneta circula «JAN»;
//   «deve»: o calendário sai voando e a câmera avança até B (primeiro em frente, depois à esquerda: a beirada da p4);
//   «imposto»: a guia «IMPOSTO / DO PEDREIRO» sai do bolso dele; no fim da palavra voa (papel) e a câmera vai com ela, num
//   chicote com borrão, até o celular de K, onde gruda em «nota,». «conta»: a etiqueta «NA SUA CONTA» bate na guia; «também»:
//   K leva o susto (k-susto) e o celular pula da mão e fica no ar; «você.»: a guia cai e a tela vira o guichê; b − 0,45 s:
//   mergulho pela tela, que enche o quadro no instante 12,128 com o cen-reparticao-guiche (abertura do capítulo 2, sem gente).
// Impacto: «graça:» 3,56. Efeitos: som/fis1.json.
// LACO: camadas e câmera do quadro 0 (o capítulo 6 termina nele): o plano sA, com a câmera camA em t = 0. No quadro 0: K e o
// celular grande; F está fora do quadro (à direita), o crachá ainda não existe (vem com F).
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, Wc, useNow, lin, DIM, asp, janelaL, pxc, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const T_FISCAL = t("p1", "fiscal"), F_FISCAL = fim("p1", "fiscal");
const T_MILH = t("p1", "milhões"), T_AUTO = t("p1", "autônomos.");
const T_ENTAO = t("p1", "Então"), T_GRACA = t("p1", "graça:"), F_GRACA = fim("p1", "graça:");
const T_VOCE = t("p1", "você,"), T_PAGA = t("p1", "paga"), T_PED = t("p1", "pedreiro"), T_PIX = t("p1", "Pix.");
const T_A = t("p1", "A"), T_JAN = t("p1", "janeiro,"), T_SE = t("p1", "se"), T_DEVE = t("p1", "deve"), T_IMP = t("p1", "imposto"), F_IMP = fim("p1", "imposto");
const T_NOTA = t("p1", "nota,"), T_CONTA = t("p1", "conta"), T_TAMBEM = t("p1", "também"), T_VOCE2 = t("p1", "você", 2);
export const FIM1 = SEC.p1.end;
const T_KC1 = F_FISCAL + 0.1;                   // K olha o crachá (k-cracha)
const T_COLA = T_NOTA + 0.02;                   // a guia gruda no celular
const T_TROCA = T_VOCE2 + 0.02;                 // a tela vira o guichê, a guia cai
const T_DIVE = FIM1 - 0.45;                     // mergulho ancorado no fim do capítulo

// =====================================================================================================================
// cenários e contas
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // 1º quadro do capítulo 2
const PXC = pxc(COZ);
type C3 = [number, number, number];
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json; cópia do min4)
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
const cam = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...cabe(COZ, mira(p, d, z, fx, fy), z), z] as C3;
// câmera com o ponto (px, py) da pintura (na profundidade d) em (fx, fy) do quadro e Z px de tela por px da pintura
const camZ = (px: number, py: number, d: number, Z: number, fx = 0.5, fy = 0.5): C3 => cam(Wc(COZ, px, py, d), d, d * (1 - PXC / Z), fx, fy);
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
// HTML desenhado em px do quadro (caixa centrada em fx, fy; w × h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, fx: number, fy: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, fx, fy), d, w, h, C[2], extra);
const pp = (px: number, d: number) => pw(COZ, px, d);       // px da pintura → mundo, na profundidade d

// =====================================================================================================================
// peças comuns (filtro do chicote, pulo, carimbo)
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const NOW = useNow(), bx = Math.max(0, b(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${(bx * 0.35).toFixed(1)}`} />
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
const TINTA = "#1c1a17", VERMELHO = "#c81e1e", VERDE = "#17985a";
const CARTAO: React.CSSProperties = { ...BALOO, background: "linear-gradient(#ffffff, #f3efe4)", border: `6px solid ${TINTA}`, borderRadius: 18, color: TINTA,
  boxShadow: "0 16px 34px rgba(0,0,0,.45)", textAlign: "center", whiteSpace: "nowrap", boxSizing: "border-box" };

// =====================================================================================================================
// gente (cópia do min4): pé no ponto (px, py) da pintura, ph px de pintura de altura; a troca de pose mantém a cabeça no x
// da âncora; anda = deslocamento em px da pintura; amp = tamanho do balanço
// =====================================================================================================================
// b-espera não tem a cabeça medida (o rosto está em 0,37 da largura): sem isto o pedreiro pulava de lado na troca de pose
const HX: Record<string, number> = { "b-espera": 0.37 };
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { anda?: (tt: number) => number; pula?: (tt: number) => number; amp?: number };
const gente = (poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { anda, pula, amp = 1, ...resto } = o;
  const P = Wc(COZ, px, py, d), Hh = pp(ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => { const hx = HX[src] ?? DIM[src].head?.[0] ?? 0.5; return -((resto.flip ? 1 - hx : hx) - 0.5) * Hh * asp(src); };
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(tt)) + (anda ? pp(anda(tt), d) : 0), dy: -(pula ? pp(pula(tt), d) : 0),
      rot: amp * 1.1 * Math.sin(tt * 2.6 + k), s: 1 + amp * 0.012 * Math.sin(tt * 5.2 + k) })),
    ...resto,
  };
};
// ponto (fx, fy) da imagem src de quem está em gente(…, [px, py, ph], …), em px da pintura (com a cabeça na âncora)
const naImg = (src: string, [px, py, ph]: P3, fx: number, fy: number, flip = false): [number, number] => {
  const hx = DIM[src].head?.[0] ?? 0.5, w = ph * asp(src);
  return [px + (flip ? hx - fx : fx - hx) * w, py - ph + fy * ph];
};
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 12)) * 7 : 0);

// =====================================================================================================================
// o elenco na cozinha (px da pintura; profundidades entre a fatia do chão p3 = 9,5 / p2 = 15,07 e a câmera)
// =====================================================================================================================
const D_K = 9.49, D_F = 9.475, D_CR = 9.468, D_MINI = 9.462, D_P = 9.43, D_G = 9.4, D_B = 15.05;
const K_P: P3 = [470, 1250, 880], F_P: P3 = [800, 1262, 900], B_P: P3 = [250, 905, 520];
// K: celular → olha o crachá → ergue o celular de novo → susto
const kPula = (tt: number) => (tt > T_TAMBEM && tt < T_TAMBEM + 0.34 ? 26 * Math.sin((Math.PI * (tt - T_TAMBEM)) / 0.34) : 0); // o susto tira ela do chão
const KL = gente([[0, "k-celular"], [T_KC1, "k-cracha"], [T_PAGA, "k-celular"], [T_TAMBEM, "k-susto"]], K_P, D_K, { amp: 0.45, pula: kPula });
// F entra pela direita (espelhado: o braço com o crachá aponta para K); no fim de «fiscal» o crachá fica no peito dela, F
// troca para f-linha (o carimbo na mão) e dá um passo para trás
const X_CARD = naImg("f-cracha", F_P, 0.88, 0.335, true);       // o cartão na mão de F, com F em F_P
const K_HEAD = naImg("k-celular", K_P, 0.465, 0.183);
const K_PEITO: [number, number] = [K_HEAD[0] + 58, K_HEAD[1] + 160]; // o peito esquerdo de K (à direita no quadro)
const DX_PIN = K_PEITO[0] - X_CARD[0];                         // onde F para: a mão dele no peito dela
const T_FIN = T_FISCAL - 0.3, T_PIN = F_FISCAL - 0.02;
const fAnda = (tt: number) => (tt < T_PIN ? DX_PIN + 430 * (1 - outC(lin(tt, T_FIN, T_PIN))) : DX_PIN + 12 * outC(lin(tt, T_KC1, T_KC1 + 0.4)));
const FL = gente([[0, "f-cracha"], [T_PIN + 0.03, "f-linha"]], F_P, D_F, { flip: true, from: T_FIN, anda: fAnda, pula: passo(T_FIN, T_PIN), amp: 0.6 });
// B, o pedreiro, ao fundo na lona (espelhado: a mão de b-espera vai para K); colher → espera o Pix → colher
const bPula = (tt: number) => (tt > 0.3 && tt < 0.62 ? 16 * Math.sin((Math.PI * (tt - 0.3)) / 0.32) : 0) + passo(T_AUTO, T_AUTO + 0.5)(tt);
const BL = gente([[0, "b-espera"], [T_FISCAL, "b-colher"], [T_PAGA, "b-espera"], [T_PIX + 0.08, "b-colher"]], B_P, D_B, { flip: true, amp: 0.8, pula: bPula, sharp: true });   // nítido: ele é metade da promessa
const B_BOLSO = naImg("b-colher", B_P, 0.62, 0.36, true);
const B_HEAD = naImg("b-colher", B_P, 0.5, 0.12, true);

// ---------- o crachá: na mão de F até o fim de «fiscal», depois no peito de K ----------
const Cracha: React.FC = () => {
  const NOW = useNow(), aperta = NOW > T_PIN && NOW < T_PIN + 0.16 ? 1 - 0.08 * Math.sin((Math.PI * (NOW - T_PIN)) / 0.16) : 1;
  return (
    <div style={{ position: "relative", width: 300, height: 210, transform: `scale(${aperta}) rotate(${-5 + 2 * Math.sin(NOW * 2.1)}deg)` }}>
      <div style={{ position: "absolute", left: 128, top: 0, width: 44, height: 34, background: "#9aa0a8", borderRadius: 7, border: "4px solid #2a2f36" }} />
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: 24, bottom: 0, borderRadius: 14, borderTop: "26px solid #1f5a3a",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 4 }}>
        <div style={{ fontSize: 76, lineHeight: 0.95 }}>FISCAL</div>
        <div style={{ fontSize: 38, lineHeight: 1.05, color: "#1f5a3a" }}>DA RECEITA</div>
      </div>
    </div>
  );
};
const CR_W = 72, CR_H = 50;                                     // px da pintura
const cracha = (): Layer => Hw(<Cracha />, Wc(COZ, K_PEITO[0], K_PEITO[1], D_CR), D_CR, pp(CR_W, D_CR), pp(CR_H, D_CR), 300, 210, { from: T_FIN,
  mv: mvW(D_CR, (tt) => (tt < T_PIN ? { dx: pp(fAnda(tt) - DX_PIN, D_CR), dy: pp(X_CARD[1] - K_PEITO[1] - passo(T_FIN, T_PIN)(tt), D_CR) }
    : { dy: pp((X_CARD[1] - K_PEITO[1]) * (1 - outC(lin(tt, T_PIN, T_PIN + 0.1))) - kPula(tt), D_CR) })) });

// =====================================================================================================================
// o celular de K (por código, de frente para nós): corpo 460 × 818, tela 420 × 746 (9:16) no meio; 264 px da pintura de altura
// =====================================================================================================================
const PH_PX = 264, KD = PH_PX / 818;                           // px da pintura por px do desenho do celular
const PH_C0 = naImg("k-celular", K_P, 0.27, 0.4);              // centro do celular na mão de K
const PH_C: V2 = Wc(COZ, PH_C0[0], PH_C0[1], D_P);
const SCR_HP = 746 * KD * PXC, SCR_A = 420 / 746;              // a tela: altura vista em z = 0 e proporção (portal)
const PULO_PX = 30;                                            // o celular pula da mão no susto
const celMv = (tt: number): Mv => {
  if (tt < T_TAMBEM) return { dx: pp(1.5 * Math.sin(tt * 2.3), D_P), dy: pp(1.2 * Math.sin(tt * 3.1 + 1), D_P), rot: 0.6 * Math.sin(tt * 2.0) };
  const u = tt - T_TAMBEM, sobe = PULO_PX * outC(u / 0.22) + 10 * Math.exp(-u / 0.12) * Math.sin(u * 30) * (u < 0.5 ? 1 : 0);
  return { dy: pp(-sobe, D_P), rot: 7 * Math.exp(-u / 0.16) * Math.sin(u * 22) };
};
const Corpo: React.FC<{ mini?: boolean }> = ({ mini }) => (
  <div style={{ position: "relative", width: 460, height: 818 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 64, background: "linear-gradient(135deg, #3a3d46, #15161b 60%, #2b2e36)", border: "5px solid #0b0b0e",
      boxShadow: "0 22px 40px rgba(0,0,0,.5), inset 0 0 0 4px #565a66", boxSizing: "border-box" }} />
    <div style={{ position: "absolute", left: 186, top: 12, width: 88, height: 16, borderRadius: 8, background: "#050506" }} />
    {mini ? (
      <div style={{ position: "absolute", left: 20, top: 36, width: 420, height: 746, borderRadius: 34, background: "linear-gradient(#f6fbf8, #e3f1e9)" }}>
        <div style={{ position: "absolute", left: 152, top: 100, width: 116, height: 116, borderRadius: "50%", background: VERDE }} />
        <div style={{ position: "absolute", left: 70, top: 290, width: 280, height: 120, borderRadius: 14, background: "#c9dcd1" }} />
      </div>
    ) : null}
  </div>
);
// a tela do Pix (o recibo): o anel do «enviado» abre no quadro 0; some na troca para o guichê
const TelaPix: React.FC = () => {
  const NOW = useNow(), o = 1 - lin(NOW, T_TROCA, T_TROCA + 0.16), u = (NOW + 0.05) / 0.55;
  const k = 1 + 0.1 * Math.exp(-Math.pow((NOW - 0.05) / 0.12, 2));
  return (
    <div style={{ position: "relative", width: 420, height: 746, borderRadius: 34, overflow: "hidden", opacity: o, ...BALOO, color: TINTA,
      background: "linear-gradient(#f7fcf9, #e6f3ec)", transform: `translateY(${-30 * lin(NOW, T_TROCA, T_TROCA + 0.16)}px)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 74, background: VERDE }}>
        <div style={{ position: "absolute", left: 26, top: 4, fontSize: 20, color: "#eafff3" }}>9:41</div>
        <div style={{ position: "absolute", right: 26, top: 8, width: 32, height: 14, border: "3px solid #eafff3", borderRadius: 4 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontSize: 32, color: "#fff" }}>COMPROVANTE</div>
      </div>
      {u > 0 && u < 1 ? (
        <div style={{ position: "absolute", left: 210 - (50 + 100 * u), top: 127 - (50 + 100 * u), width: 2 * (50 + 100 * u), height: 2 * (50 + 100 * u),
          borderRadius: "50%", border: `${10 * (1 - u) + 2}px solid ${VERDE}`, opacity: 1 - u, boxSizing: "border-box" }} />
      ) : null}
      <svg width={420} height={120} style={{ position: "absolute", left: 0, top: 67, overflow: "visible" }}>
        <g transform={`translate(210 60) scale(${k * 0.68})`}>
          <circle r={62} fill={VERDE} stroke="#0d5a35" strokeWidth={6} />
          <path d="M -30 2 L -8 24 L 32 -20" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 172, textAlign: "center", fontSize: 56, lineHeight: 1, color: "#0f7a45" }}>PIX ENVIADO</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 226, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1, transform: `scale(${bump(NOW, 0.18, 0.08)})` }}>
        <span style={{ fontSize: 60 }}>R$ </span><span style={{ fontSize: 150, letterSpacing: -2 }}>350</span><span style={{ fontSize: 64 }}>,00</span>
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 384, height: 4, background: "#bcd3c6" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 398, textAlign: "center", lineHeight: 1, whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 40, color: "#55605a" }}>PARA: </span><span style={{ fontSize: 56 }}>PEDREIRO</span>
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 520, height: 86, borderRadius: 43, background: "#d7e6dd" }} />
    </div>
  );
};
// as camadas do celular grande (na mão de K quando ela está com o celular) e o celular pequeno na palma (k-cracha)
const celular = (): Layer[] => {
  const corpo = (o: Partial<Layer>) => Hw(<Corpo />, PH_C, D_P, pp(460 * KD, D_P), pp(PH_PX, D_P), 460, 818, { mv: mvW(D_P, celMv), ...o });
  const pix = (o: Partial<Layer>) => Hw(<TelaPix />, PH_C, D_P - 0.004, pp(420 * KD, D_P), pp(746 * KD, D_P), 420, 746, { mv: mvW(D_P, celMv), ...o });
  return [corpo({ to: T_KC1 }), corpo({ from: T_PAGA }), pix({ to: T_KC1 }), pix({ from: T_PAGA, to: T_DIVE + 0.2 }),
    // a tela vira o guichê (o portal do capítulo 2): por baixo do recibo, que some em «você.»
    janelaL(REP, [], PH_C[0], PH_C[1], D_P - 0.002, SCR_HP, SCR_A, { moldura: "nenhuma", from: T_VOCE2 - 0.3, mv: mvW(D_P, celMv) })];
};
const MINI = naImg("k-cracha", K_P, 0.085, 0.405);
const mini = (): Layer => Hw(<Corpo mini />, Wc(COZ, MINI[0], MINI[1], D_MINI), D_MINI, pp(46, D_MINI), pp(82, D_MINI), 460, 818,
  { from: T_KC1, to: T_PAGA, mv: () => ({ rot: -14 }) });

// ---------- a guia «IMPOSTO / DO PEDREIRO»: sai do bolso de B em «imposto», voa até o celular, gruda em «nota,» ----------
const Guia: React.FC = () => {
  const NOW = useNow(), u = NOW - T_CONTA;
  return (
    <div style={{ position: "relative", width: 400, height: 230, ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fffdf4, #f1ead6)", border: `5px solid ${TINTA}`, borderRadius: 8, boxShadow: "0 10px 20px rgba(0,0,0,.4)",
        borderTop: "18px dashed #c9b98f" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontSize: 80, lineHeight: 1, color: TINTA }}>IMPOSTO</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 108, textAlign: "center", fontSize: 44, lineHeight: 1, color: "#7a3a12" }}>DO PEDREIRO</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 168, height: 38, background: "repeating-linear-gradient(90deg, #1c1a17 0 4px, transparent 4px 9px, #1c1a17 9px 15px, transparent 15px 19px)" }} />
      {u >= 0 ? (
        <div style={{ position: "absolute", left: 6, right: 6, top: 150, height: 88, background: VERMELHO, border: "5px solid #5a0a08", borderRadius: 12, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, lineHeight: 1, paddingTop: 6, whiteSpace: "nowrap",
          transform: `rotate(-6deg) scale(${pulo(u)})`, boxShadow: "0 8px 14px rgba(0,0,0,.45)" }}>NA SUA CONTA</div>
      ) : null}
    </div>
  );
};
// câmeras (precisam vir antes da guia: o ponto de partida dela é o bolso de B visto pela câmera CB)
const CA0 = camZ(365, 660, D_K, 2.15, 0.5, 0.42), CA0b = camZ(K_HEAD[0], K_HEAD[1], D_K, 2.95, 0.55, 0.325); // quadro 0
const CW1 = camZ(360, 700, D_K, 1.9);                                       // «pra milhões»: K e B ao fundo
const CF2 = camZ(630, 640, D_K, 1.65, 0.5, 0.44);                              // «Então arrumou»: K e F
const CK = camZ(K_HEAD[0] + 30, K_HEAD[1] + 70, D_K, 2.7, 0.5, 0.38);         // «você,»: rosto e crachá
const CW2 = camZ(373, 770, D_K, 1.7);                                        // «pedreiro»: K com o celular e B
const CB = camZ(B_P[0], B_P[1] - 0.55 * B_P[2], D_B, 2.8, 0.62, 0.47);         // «se ele deve imposto»: B, o bolso
const CK3 = camZ(K_HEAD[0], K_HEAD[1], D_K, 2.8, 0.55, 0.325), CK3b = camZ(K_HEAD[0], K_HEAD[1] + 6, D_K, 2.92, 0.55, 0.325);
const camA: Key[] = [
  kc(-0.6, CA0, "l"),
  kc(0.12, CA0, "l", 0, 2, -3, 0.12),                               // quadro 0: os dois, já andando
  kc(T_FISCAL - 0.12, CA0b, "io"),                                  // «não tem»: chega na patroa, a tempo do crachá
  kc(T_PIN + 0.06, CA0b, "l", 0, 6, 2, 0.04),                       // segura: o crachá no peito
  kc(T_MILH + 0.3, CW1, "io"),                                      // «pra milhões»: recua, B ao fundo
  kc(T_ENTAO - 0.02, CW1, "l", 0, 10, -6, 0.1),
  kc(T_ENTAO + 0.5, CF2, "io"),                                     // «Então arrumou»: K e F
  kc(T_VOCE - 0.04, CF2, "l", 0, -6, 4, 0.18),                      // segura: o carimbo
  kc(T_VOCE + 0.38, CK, "io"),                                      // «você,»: o rosto e o crachá
  kc(T_PED - 0.04, CK, "l", 0, 4, -4, 0.12),
  kc(T_PED + 0.42, CW2, "io"),                                      // «pedreiro»: K e B
  kc(T_DEVE, CW2, "l", 0, 12, 0, 0.14),                        // o calendário
  // «deve imposto»: B. Primeiro avança (até passar da fatia da frente, p4 = 6), depois vai para a esquerda: com a câmera
  // entre z ≈ 5 e 6 a beirada esquerda da p4 aparece se ela já estiver lá
  K(T_IMP - 0.04, [-415, -265], 5.95, 0, "io"),
  kc(T_IMP + 0.1, CB, "o"),
  kc(F_IMP, CB, "l", 0, 4, -3, 0.08),                               // a guia sai do bolso
  kc(F_IMP + 0.4, CK3, "io"),                                       // chicote com a guia até o celular de K
  kc(T_DIVE, CK3b, "l"),                                            // a etiqueta, o susto, a troca de tela
];
const CD = camAt(camA, T_DIVE);
const PH_END: V2 = [PH_C[0], PH_C[1] - pp(PULO_PX, D_P)];          // a tela, já parada no ar
// a tela enche o quadro 0,04 s antes do fim: o último quadro do capítulo já é o guichê inteiro, como o capítulo 2 abre
camA.push(...mergulhoJanela(T_DIVE + 0.01, FIM1 - 0.04, [CD[1], CD[2]], CD[3], PH_END, D_P - 0.002, SCR_HP));
export const C0: C3 = camAt(camA, 0).slice(1, 4) as C3;

// a guia: parte do bolso de B (visto por CB) na profundidade D_G, do tamanho que teria lá; voa até a tela do celular
const GW = 400 * KD, GH = 230 * KD;                                       // px da pintura (mesma escala do celular)
const G_FIM: V2 = [PH_C[0] + pp(-6 * KD, D_P), PH_C[1] + pp((192 - 373) * KD, D_P)]; // na tela, por cima do «PIX ENVIADO»
const B_BOLSO_W = Wc(COZ, B_BOLSO[0], B_BOLSO[1], D_B);
const kG = (D_G - CB[2]) / (D_B - CB[2]);
const G_INI: V2 = [CB[0] + (B_BOLSO_W[0] - CB[0]) * kG, CB[1] + (B_BOLSO_W[1] - CB[1]) * kG];
const s0 = kG;                                                            // o tamanho que a guia teria no bolso de B
const guiaMv = (tt: number): Mv => {
  const sobe = outC(lin(tt, T_IMP, T_IMP + 0.3)), u = ss(lin(tt, F_IMP, T_COLA)), cai = lin(tt, T_TROCA, T_TROCA + 0.3);
  const x0 = G_INI[0], y0 = G_INI[1] - pp(35 * s0, D_G) * sobe;          // sai do bolso e sobe um pouco
  const arco = -pp(160, D_G) * Math.sin(Math.PI * u);
  const x = x0 + (G_FIM[0] - x0) * u, y = y0 + (G_FIM[1] - y0) * u + arco + pp(420, D_G) * cai * cai;
  const s = (s0 * (0.4 + 0.75 * sobe)) * (1 - u) + u * (1 + 0.06 * Math.exp(-Math.max(0, tt - T_COLA) / 0.08) * (tt > T_COLA ? 1 : 0));
  const tap = tt > T_COLA && tt < T_COLA + 0.12 ? -4 * Math.sin((Math.PI * (tt - T_COLA)) / 0.12) : 0;
  return { dx: x - G_FIM[0], dy: y - G_FIM[1], s, rot: -8 + 30 * Math.sin(Math.PI * u) * (1 - u) + tap + 25 * cai, o: 1 - cai };
};
const guia = (): Layer => Hw(<Guia />, G_FIM, D_G, pp(GW, D_G), pp(GH, D_G), 400, 230, { from: T_IMP - 0.01, to: T_TROCA + 0.32, mv: mvW(D_G, guiaMv) });

// =====================================================================================================================
// a obra: lona, saco de cimento e tijolos no chão do fundo (p2)
// =====================================================================================================================
const OX = 120, OY = 850, OW = 320, OH = 130;
const Obra: React.FC = () => {
  const o = (x: number) => x - OX, q = (y: number) => y - OY;
  return (
    <div style={{ position: "relative", width: OW, height: OH }}>
      <svg width={OW} height={OH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <polygon points={`${o(140)},${q(878)} ${o(332)},${q(872)} ${o(372)},${q(968)} ${o(128)},${q(976)}`} fill="rgba(70,120,170,.55)" stroke="rgba(30,60,90,.6)" strokeWidth={2} />
        <path d={`M ${o(170)} ${q(900)} L ${o(300)} ${q(915)} M ${o(160)} ${q(940)} L ${o(330)} ${q(948)}`} stroke="rgba(220,235,250,.5)" strokeWidth={3} fill="none" />
      </svg>
      <div style={{ position: "absolute", left: o(112), top: q(880), width: 78, height: 62, background: "linear-gradient(#d9cfb8, #b9ac90)", border: "3px solid #5a5040",
        borderRadius: "10px 10px 6px 6px", ...BALOO, fontSize: 13, color: "#4a4234", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 6px rgba(0,0,0,.35)" }}>CIMENTO</div>
      {[[0, 0], [30, 0], [60, 0], [15, -14], [45, -14], [30, -28]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: o(335) + x, top: q(920) + y, width: 30, height: 14, background: "#b5532e", border: "2px solid #5a2410", borderRadius: 2 }} />
      ))}
    </div>
  );
};
const obra = (): Layer => Hw(<Obra />, Wc(COZ, OX + OW / 2, OY + OH / 2, 15.06), 15.06, pp(OW, 15.06), pp(OH, 15.06), OW, OH);

// =====================================================================================================================
// cartões: «AUTÔNOMO» sobre B, o calendário, o carimbo
// =====================================================================================================================
const Etiqueta: React.FC = () => {
  const NOW = useNow(), u = NOW - T_AUTO;
  if (u < 0) return null;
  return (
    <div style={{ width: 330, height: 130, position: "relative", transform: `scale(${pulo(u)})`, opacity: 1 - lin(NOW, T_ENTAO + 0.05, T_ENTAO + 0.25) }}>
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: 0, height: 100, fontSize: 54, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center",
        paddingTop: 8, borderColor: "#7a5a12", background: "linear-gradient(#ffe46a, #ffcf2e)" }}>AUTÔNOMO</div>
      <div style={{ position: "absolute", left: 150, top: 96, width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: "28px solid #7a5a12" }} />
    </div>
  );
};
const etiqueta = (): Layer => Hw(<Etiqueta />, Wc(COZ, B_HEAD[0] + 90, B_HEAD[1] - 95, D_B - 0.2), D_B - 0.2, pp(215, D_B - 0.2), pp(85, D_B - 0.2), 330, 130,
  { from: T_AUTO - 0.02, to: T_ENTAO + 0.6 });
const Calendario: React.FC = () => {
  const NOW = useNow(), u = NOW - T_A, sai = Math.pow(lin(NOW, T_DEVE, T_DEVE + 0.22), 2), c = clamp((NOW - T_JAN) / 0.4);
  if (u < 0) return null;
  return (
    <div style={{ width: 360, height: 440, position: "relative", ...BALOO, transformOrigin: "50% 0",
      transform: `translateY(${-1400 * sai}px) scale(${0.89 * pulo(u)}) rotate(${-3 + 1.5 * Math.sin(NOW * 2.4) + 14 * sai}deg)` }}>
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: 18, bottom: 0, borderRadius: 14, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 74, background: VERMELHO, color: "#fff", fontSize: 40, lineHeight: "84px" }}>A PARTIR DE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 84, fontSize: 124, lineHeight: 1, color: VERMELHO }}>JAN</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 216, fontSize: 158, lineHeight: 1, color: TINTA, letterSpacing: -2 }}>2027</div>
      </div>
      {c > 0 ? (
        <svg width={360} height={440} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ellipse cx={180} cy={162} rx={128} ry={64} fill="none" stroke="#d11a1a" strokeWidth={10} strokeLinecap="round" pathLength={1}
            strokeDasharray={`${c * 1.05} 2`} transform="rotate(-6 180 162)" />
        </svg>
      ) : null}
      {[70, 160, 250].map((x) => <div key={x} style={{ position: "absolute", left: x + 10, top: 0, width: 20, height: 46, borderRadius: 10, background: "#8a8f96", border: "4px solid #2a2f36" }} />)}
    </div>
  );
};
const calendario = (): Layer => tela(<Calendario />, CW2, D_K - 0.25, 0.29, 0.215, 360, 440, { from: T_A - 0.02, to: T_DEVE + 0.25 });
// o carimbo: desce grande desde «graça:» (o impacto) e bate no fim da palavra (som na pausa); treme 2 quadros; fica até «você,»
const Carimbo: React.FC = () => {
  const NOW = useNow(), u = (NOW - T_GRACA) / (F_GRACA - T_GRACA);
  if (u < 0) return null;
  const bate = u >= 1, k = bate ? 1 + 0.07 * Math.exp(-(NOW - F_GRACA) / 0.05) : 1 + 0.35 * (1 - Math.pow(u, 2.4));
  const tremor = bate && NOW - F_GRACA < 0.07 ? 7 * Math.sin((NOW - F_GRACA) * 300) : 0, sai = lin(NOW, T_VOCE, T_VOCE + 0.2);
  return (
    <div style={{ width: 500, height: 260, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - sai, transform: `scale(${1 + 0.3 * sai})` }}>
      <div style={{ ...BALOO, fontSize: 88, lineHeight: 0.98, color: VERMELHO, border: `10px solid ${VERMELHO}`, borderRadius: 18, padding: "18px 28px 4px", background: "rgba(255,250,240,.92)",
        transform: `translateX(${tremor}px) rotate(-7deg) scale(${k})`, opacity: bate ? 0.97 : 0.9, whiteSpace: "nowrap", textAlign: "center",
        boxShadow: bate ? "0 3px 6px rgba(0,0,0,.25)" : `0 ${40 * (1 - u)}px ${30 + 30 * (1 - u)}px rgba(0,0,0,.35)` }}>FISCAL<br />DE GRAÇA</div>
    </div>
  );
};
const carimbo = (): Layer => tela(<Carimbo />, CF2, D_F - 0.5, 0.58, 0.18, 500, 260, { from: T_GRACA - 0.01, to: T_VOCE + 0.22 });

// =====================================================================================================================
// os planos
// =====================================================================================================================
const foco = (tt: number) => D_K + (D_B - D_K) * sino(tt, T_DEVE, T_DEVE + 0.25, F_IMP + 0.25, 1);
const camadas = (): Layer[] => [...fatias(COZ), obra(), BL, etiqueta(), calendario(), KL, FL, cracha(), mini(), ...celular(), guia(), carimbo()];
const B_A = T_DIVE + 0.12;
const sA: Shot = { a: 0, b: B_A, hits: [T_GRACA], tone: "url(#fis1a)", cam: camA, focus: foco,
  atmos: { poeira: 16, seed: 19, raios: { x: 0.32, ang: 16, forca: 0.32 } },
  layers: [filtroL("fis1a", camA, (tt) => sino(tt, F_IMP + 0.02, F_IMP + 0.2, F_IMP + 0.4, 28)), ...camadas()] };
// o mergulho, sem poeira nem raios (somem na dissolução de 0,3 s): no corte o quadro é só o guichê, como o capítulo 2 abre
const sD: Shot = { a: B_A, b: FIM1, fade: 0.3, cam: camA, focus: foco, layers: [FONT, ...camadas()] };

export const SHOTS: Shot[] = [sA, sD];
// o laço: o capítulo 6 termina no quadro 0 deste plano (mesmas camadas, mesma câmera C0 em t = 0). camS1[0] = −0,6 s; o
// empurrão lento vai até «fiscal» (0,92). Em tempo negativo: K e o celular parados no lugar, o anel do «enviado» fechado.
export const LACO = { s1: sA, camS1: camA, C0, D_K };
export const SONDA = { C0, CA0, CW1, CF2, CK, CW2, CB, CK3, PH_C, PH_END, SCR_HP, K_PEITO, X_CARD, DX_PIN, G_INI, G_FIM, s0, kG, T_DIVE };
