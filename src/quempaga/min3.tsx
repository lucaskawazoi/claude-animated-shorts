import { t, fim, SEC } from "./min-base";
// Capítulo 3 de «O mínimo de 2027» (Quem Paga?, em pé, filme em camadas): 42,895 («Segunda,») → 58,438 (fim de «Pagou.»).
// A · o guichê do INSS (frio, cen-reparticao-guiche): entra no vidro do guichê em z = 0, sem ninguém; o selo «2º» pula;
//     D (a aposentada) entra andando pela esquerda contando as notas e F (o funcionário) se levanta atrás do vidro, lendo.
//     «mínimo»: o extrato do INSS cai no alto («BENEFÍCIO · R$ 1.621»); «cento e vinte e dois»: «→ R$ 1.743» e a barra enche
//     até «+ R$ 122»; «inteiros»: a barra pulsa; «sem desconto»: «DESCONTO R$ 0»; «Ganhou» (impacto): o carimbo verde GANHOU
//     desce no extrato, D sorri com o cartão, F ergue o carimbo. Chicote com borrão para a direita.
// B · o salão (quente, cen-salao): selo «3º»; G (a manicure) coça a cabeça; «manicure»: crachá «MANICURE · MEI»; «Ela não
//     tem salário»: dá de ombros; «boleto do MEI»: G sob a papelada e o boleto cai no alto («2026 R$ 81,05»); «cinco por
//     cento»: o selo «5% DO MÍNIMO» bate; «mais um trocado»: a letra pequena acende; «Esse sobe sozinho»: o boleto cresce
//     sozinho e chega «2027 R$ 87,15» (G se assusta); «seis reais e dez»: a barra do bolso dela perde «− R$ 6,10/mês»;
//     «Um esmalte»: boleto e barra saem, G ergue o esmalte com a etiqueta «R$ 6,10»; «Pagou» (impacto): carimbo vermelho
//     PAGOU. Mergulho no espelho de pé do salão: o reflexo apaga e o vidro é a cozinha (cen-cozinha, z = 0, ninguém) =
//     1º quadro do capítulo 4.
// Impactos: «Ganhou» 47,82 · «Pagou» 57,88 (≥ 2 s entre eles).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulho } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, H, janelaL } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração)
// =====================================================================================================================
const A3 = t("p6", "Segunda,");
export const FIM3 = SEC.p6.end;
const T_MIN = t("p6", "mínimo:"), T_CENTO = t("p6", "cento", 2), T_INT = t("p6", "inteiros,"), T_SEM = t("p6", "sem");
const T_GAN = t("p6", "Ganhou.", 2), F_GAN = fim("p6", "Ganhou.", 2);
const T_TER = t("p6", "Terceira,"), T_MANI = t("p6", "manicure."), T_ELA = t("p6", "Ela", 2), T_BOL = t("p6", "boleto");
const T_CINCO = t("p6", "cinco"), T_MAIS = t("p6", "mais", 2), T_ESSE = t("p6", "Esse"), T_SOZ = t("p6", "sozinho:");
const T_SEIS = t("p6", "seis"), T_MES = t("p6", "mês."), T_SAL = t("p6", "salário,"), T_UMESM = t("p6", "Um", 3), T_PAG = t("p6", "Pagou.");
const T_AB = F_GAN + 0.02;              // guichê → salão (chicote com borrão)
const T_SAI = T_UMESM - 0.05;           // boleto e barra saem
const T_MERG = T_PAG + 0.15;            // mergulho no espelho
const T_APAGA = T_MERG;                 // o reflexo apaga e o vidro vira a cozinha

// =====================================================================================================================
// cenas (4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const SAL = cena("cen-salao", [40, 28.91, 14.83, 8.86, 6.0], 1024, 1536);
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536); // 1º quadro do capítulo 4
const fundo = (c: Cena, tt?: number): Layer[] =>
  tt === undefined ? fatias(c) : [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json; cópia do cinco4)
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
type C3 = [number, number, number];
const camC = (c: Cena, p: V2, d: number, z: number, fx: number, fy: number): C3 => [...cabe(c, mira(p, d, z, fx, fy), z), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, (x0 + w / 2) / (2 * FRAME.W2), (y0 + h / 2) / (2 * FRAME.H2)), d, w, h, C[2], extra);
// selo preso na tela (posição e tamanho fixos no quadro, qualquer câmera): d maior que o z da câmera enquanto aparece
const hud = (el: React.ReactNode, keys: Key[], X: number, Y: number, w: number, h: number, d: number, extra: Partial<Layer> = {}): Layer => ({
  html: <div style={{ width: w, height: h, position: "relative" }}>{el}</div>, w, h, x: 0, y: 0, d, sharp: true,
  mv: (tt) => { const c = camAt(keys, tt), z = c[3]; return { dx: ((c[1] + ((X - FRAME.W2) * (d - z)) / F) * F) / d, dy: ((c[2] + ((Y - FRAME.H2) * (d - z)) / F) * F) / d, s: (d - z) / d }; },
  ...extra,
});

// ---------- chicote: fonte + filtro de borrão horizontal (cópia do cinco1) ----------
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao }) => {
  const NOW = useNow(), b = Math.max(0, borrao(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${b.toFixed(1)} ${(b * 0.05).toFixed(2)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const fonteL = (id: string, keys: Key[], borrao: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={borrao} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// ---------- gente (cópia do cinco4): pé no ponto (px, py) da pintura, ph px de pintura; a troca de pose mantém a cabeça ----------
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { sobe?: number; anda?: (tt: number) => number; pula?: (tt: number) => number };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { sobe, anda, pula, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => { const hx = DIM[src].head?.[0] ?? 0.5; return -((resto.flip ? 1 - hx : hx) - 0.5) * Hh * asp(src); };
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(tt)) + (anda ? pw(c, anda(tt), d) : 0),
      dy: (sobe !== undefined ? (1 - outC(lin(tt, sobe, sobe + 0.45))) * 1300 : 0) - (pula ? pw(c, pula(tt), d) : 0),
      rot: 1.1 * Math.sin(tt * 2.6 + k), s: 1 + 0.012 * Math.sin(tt * 5.2 + k) })),
    ...resto,
  };
};
// ponto (fx, fy) da imagem de quem está em gente(c, [[0, src]], [px, py, ph], d), em mundo
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = DIM[src].head?.[0] ?? 0.5, w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const rosto = (c: Cena, src: string, P: P3, d: number): V2 => naImg(c, src, P, d, DIM[src].head?.[0] ?? 0.5, DIM[src].head?.[1] ?? 0.2);
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);

// ---------- peças de papel ----------
const PAPEL: React.CSSProperties = { ...BALOO, position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 12, border: "5px solid #2a221a",
  boxShadow: "0 18px 40px rgba(0,0,0,.55)", color: "#1c1a17" };
const pulo = (NOW: number, t0: number) => (NOW < t0 ? 0 : 0.55 + 0.45 * outC((NOW - t0) / 0.16) + 0.08 * Math.sin(Math.min(1, (NOW - t0) / 0.3) * Math.PI));
// cartão que cai de cima em t0 (pulo curto) e sobe de volta em sai
const cai = (d: number, t0: number, sai?: number) => mvW(d, (tt) => {
  const q = 1 - outC(lin(tt, t0, t0 + 0.28)), s = sai === undefined ? 0 : Math.pow(lin(tt, sai, sai + 0.35), 2);
  return { dy: -q * 700 - s * 2200, rot: 5 * q * Math.sin(tt * 14), o: clamp((tt - t0) / 0.06) };
});
// marca do carimbo (texto com moldura) que bate em t0: cresce e assenta em 0,12 s
const Marca: React.FC<{ txt: React.ReactNode; em: number; fs: number; rot?: number; cor?: string; fundo?: string }> = ({ txt, em: t0, fs, rot = -8, cor = "#c81e1e", fundo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12));
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.1}px ${fs * 0.2}px ${fs * 0.02}px`,
      transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center", background: fundo }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até `bate` e subindo depois (cópia do cinco1)
const Carimbo: React.FC<{ bate: number; larg: number }> = ({ bate, larg }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.4) / 0.4), 2) : 0;
  const sobe = u > 0.12 ? outC((u - 0.12) / 0.45) : 0;
  const y = -900 * desce - 1100 * sobe, o = u < -0.4 ? 0 : u > 0.5 ? 1 - clamp((u - 0.5) / 0.15) : 1;
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: "#b81818", border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
// o selo redondo do caso («2º», «3º»): pula em t0, sai em t1
const Selo: React.FC<{ txt: string; t0: number; t1: number }> = ({ txt, t0, t1 }) => {
  const NOW = useNow(), k = pulo(NOW, t0), o = 1 - lin(NOW, t1, t1 + 0.2);
  if (k <= 0 || o <= 0) return null;
  return (
    <div style={{ ...BALOO, position: "absolute", inset: 0, borderRadius: "50%", background: "#ffd84a", border: "9px solid #1c1a17", boxShadow: "0 8px 18px rgba(0,0,0,.5)",
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, lineHeight: 1, color: "#1c1a17", paddingTop: 8, boxSizing: "border-box",
      transform: `scale(${k}) rotate(${-8 + 8 * k}deg)`, opacity: o }}>{txt}</div>
  );
};

// =====================================================================================================================
// A · o guichê do INSS (A3 → T_AB)
// =====================================================================================================================
const D_D = 14.12, P_D: P3 = [400, 1250, 500];
const T_ENTRA = A3 + 0.32;
const dD = gente(REP, [[0, "d-conta"], [T_GAN - 0.02, "d-cartao"]], P_D, D_D, { from: T_ENTRA,
  anda: (tt) => -560 * (1 - outC(lin(tt, T_ENTRA, T_ENTRA + 0.75))), pula: passo(T_ENTRA, T_ENTRA + 0.75) });
// F atrás do vidro do guichê 3 (entre a parede do fundo, p1, e as divisórias, p2): o balcão (p3) esconde da cintura para baixo
const D_F = 21, P_F: P3 = [568, 880, 330];
const fF = gente(REP, [[0, "f-le"], [T_GAN - 0.12, "f-linha"]], P_F, D_F, { from: A3 + 0.35, sobe: A3 + 0.4, shadow: false });
// o vidro do guichê 3 por cima dele (brilho frio na diagonal)
const D_VID = 19.6, VID_C = Wc(REP, 515, 648, D_VID);
const vidro = H((w, h) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: 0.55 }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(170,205,235,.10), rgba(120,170,210,.18))" }} />
    <div style={{ position: "absolute", left: "-30%", top: "-20%", width: "28%", height: "160%", transform: "rotate(24deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(235,245,255,.45), rgba(255,255,255,0))" }} />
    <div style={{ position: "absolute", left: "38%", top: "-20%", width: "9%", height: "160%", transform: "rotate(24deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(235,245,255,.3), rgba(255,255,255,0))" }} />
  </div>
), VID_C[0], VID_C[1], D_VID, pw(REP, 262, D_VID), pw(REP, 256, D_VID));

const R_D = rosto(REP, "d-conta", P_D, D_D);
const C_A1: C3 = camC(REP, R_D, D_D, 1.4, 0.4, 0.5);    // D chega ao guichê, F atrás do vidro
const C_A2: C3 = camC(REP, R_D, D_D, 4.4, 0.3, 0.57);   // D embaixo à esquerda; o extrato no alto, a barra à direita
// o extrato (projeto 700 × 600, em px do quadro com a câmera em C_A2)
const D_EX = 13.6, EX = { x0: 190, y0: 196, w: 700, h: 600 };
const Extrato: React.FC = () => {
  const NOW = useNow(), novo = pulo(NOW, T_CENTO), risca = clamp((NOW - T_CENTO) / 0.15), desc = pulo(NOW, T_SEM - 0.04);
  const brilho = NOW >= T_SEM ? 0.5 + 0.5 * Math.cos((NOW - T_SEM) * 7) : 0;
  return (
    <div style={PAPEL}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 86, background: "#1d3f6e", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 34px", boxSizing: "border-box" }}>
        <span style={{ color: "#fff", fontSize: 46, lineHeight: 1 }}>INSS · EXTRATO</span>
      </div>
      <div style={{ position: "absolute", left: 150, top: 104, fontSize: 40, lineHeight: 1, color: "#56625b" }}>BENEFÍCIO</div>
      <div style={{ position: "absolute", left: 40, top: 150, fontSize: 96, lineHeight: 1, color: risca > 0 ? "#8a8480" : "#1c1a17" }}>R$ 1.621</div>
      {risca > 0 ? <div style={{ position: "absolute", left: 32, top: 192, width: 400 * risca, height: 11, background: "#c81e1e", borderRadius: 6, transform: "rotate(-5deg)" }} /> : null}
      {novo > 0 ? <div style={{ position: "absolute", left: 30, top: 258, fontSize: 124, lineHeight: 1, color: "#0d6b34", transform: `scale(${novo})`, transformOrigin: "0 50%", whiteSpace: "nowrap" }}>→ R$ 1.743</div> : null}
      <div style={{ position: "absolute", left: 30, right: 30, top: 428, height: 4, background: "#2a221a", opacity: 0.3 }} />
      {desc > 0 ? <div style={{ position: "absolute", left: 24, top: 452, padding: "10px 18px", borderRadius: 12, display: "flex", alignItems: "baseline", gap: 24, transform: `scale(${desc})`, transformOrigin: "0 50%",
        background: `rgba(255,214,40,${0.25 + 0.6 * brilho})`, whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 56, lineHeight: 1 }}>DESCONTO</span><span style={{ fontSize: 96, lineHeight: 1 }}>R$ 0</span></div> : null}
      <div style={{ position: "absolute", left: 500, top: 178, width: 0, height: 0 }}>
        <div style={{ position: "absolute", left: -230, top: -80, width: 460, height: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Marca txt="GANHOU" em={T_GAN} fs={96} rot={-10} cor="#0f7a3c" fundo="rgba(240,255,240,.8)" />
        </div>
        <Carimbo bate={T_GAN} larg={280} />
      </div>
    </div>
  );
};
const EXTRATO = tela(<Extrato />, C_A2, D_EX, EX.x0, EX.y0, EX.w, EX.h, { from: T_MIN - 0.02, mv: cai(D_EX, T_MIN) });
// a barra «+ R$ 122» (projeto 330 × 520): enche de baixo para cima de «cento» ao fim de «dois»; pulsa em «inteiros»
const BAR = { x0: 560, y0: 815, w: 330, h: 450 };
const Barra: React.FC = () => {
  const NOW = useNow(), p = outC(lin(NOW, T_CENTO, T_CENTO + 1.05)), et = pulo(NOW, T_CENTO + 0.05), pul = NOW >= T_INT ? Math.exp(-(NOW - T_INT) / 0.35) : 0;
  const H0 = 255, y0 = 150;
  return (
    <div style={{ ...BALOO, position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center", transform: `scale(${et * (1 + 0.15 * pul)})` }}>
        <div style={{ background: "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 16, padding: "8px 18px 0", fontSize: 92, lineHeight: 1.05, color: "#0d6b34", whiteSpace: "nowrap",
          boxShadow: pul > 0.02 ? `0 0 ${50 * pul}px rgba(80,255,140,${pul})` : "0 8px 18px rgba(0,0,0,.45)" }}>+ R$ 122</div>
      </div>
      <div style={{ position: "absolute", left: 105, top: y0, width: 120, height: H0, borderRadius: 18, background: "rgba(20,30,40,.55)", border: "7px solid #1c1a17", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${p * 100}%`, background: "linear-gradient(90deg, #12823f, #3fd07a, #12823f)" }} />
      </div>
    </div>
  );
};
const BARRA = tela(<Barra />, C_A2, D_EX + 0.05, BAR.x0, BAR.y0, BAR.w, BAR.h, { from: T_CENTO - 0.02 });
// pontos para a câmera mirar
const noEx = (x: number, y: number): V2 => ponto(C_A2, D_EX, (EX.x0 + x) / 1080, (EX.y0 + y) / 1920);
const noBar = (x: number, y: number): V2 => ponto(C_A2, D_EX, (BAR.x0 + x) / 1080, (BAR.y0 + y) / 1920);
const C_A3: C3 = [...mira(soma(noBar(165, 250), [-120, 0]), D_EX, 4.8, 0.5, 0.6), 4.8] as C3;   // «inteiros»: a barra
const C_A4: C3 = [...mira(noEx(330, 500), D_EX, 5.4, 0.5, 0.4), 5.4] as C3;                      // «sem desconto»
const C_A5: C3 = [C_A2[0] + 10, C_A2[1] - 6, 3.9];                // «Ganhou»: o carimbo e D sorrindo
const camA: Key[] = [
  K(A3, [0, 0], 0, 0),
  kc(A3 + 1.0, C_A1, "io"), kc(T_MIN - 0.25, C_A1, "l", 0, 12, -6, 0.3),   // D chega
  kc(T_MIN + 0.3, C_A2, "o"), kc(T_INT - 0.1, C_A2, "l", 0, 10, -6, 0.25), // o extrato e a barra
  kc(T_INT + 0.3, C_A3, "o"), kc(T_SEM - 0.12, C_A3, "l", 0, 0, -6, 0.15),  // «inteiros»
  kc(T_SEM + 0.3, C_A4, "o"), kc(T_GAN - 0.1, C_A4, "l", 0, 4, 4, 0.12),    // «sem desconto»
  kc(T_GAN + 0.22, C_A5, "o"), kc(T_AB - 0.16, C_A5, "l", 0, 8, -4, 0.12), // «Ganhou»
  kc(T_AB + 0.04, C_A5, "i", 6, 640, 0, 0.12),                             // chicote para a direita
];
const SELO2 = hud(<Selo txt="2º" t0={A3 + 0.08} t1={T_GAN - 0.3} />, camA, 0.215 * 1080, 0.127 * 1920, 132, 132, 6.6, { to: T_GAN });
const sA: Shot = { a: A3, b: T_AB, fade: 0, hits: [T_GAN], tone: "url(#c3a) saturate(1.04)", cam: camA, focus: (tt) => (tt < T_MIN ? D_D : D_EX),
  atmos: { poeira: 14, seed: 331, de: A3, raios: { x: 0.14, ang: 10, cor: "rgba(190,215,255,.42)", forca: 0.32 } },
  layers: [fonteL("c3a", camA, (tt) => sino(tt, T_AB - 0.22, T_AB, T_AB + 1, 46)), ...fundo(REP, A3 + 0.3), fF, vidro, dD, EXTRATO, BARRA, SELO2] };

// =====================================================================================================================
// B · o salão (T_AB → FIM3): G, o boleto do MEI, a barra do bolso, o esmalte e o mergulho no espelho
// =====================================================================================================================
const D_G = 8.84, P_G: P3 = [360, 1165, 560];
const gG = gente(SAL, [[0, "g-sobra"], [T_SAL, "g-hesita"], [T_BOL, "g-papelada"], [T_SOZ, "g-susto"], [T_MES, "g-sobra"], [T_UMESM, "g-esmalte"]], P_G, D_G);
const R_G = rosto(SAL, "g-sobra", P_G, D_G);
// crachá no peito: «MANICURE · MEI»
const CR_C = naImg(SAL, "g-sobra", P_G, D_G, DIM["g-sobra"].head![0], 0.47);
const Cracha: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_MANI);
  return k > 0 ? (
    <div style={{ ...BALOO, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(-3deg)` }}>
      <div style={{ background: "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 12, padding: "8px 18px 0", fontSize: 50, lineHeight: 1.05, color: "#1c1a17", whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,.45)" }}>
        MANICURE · MEI</div>
    </div>) : null;
};
const CRACHA = Hw(<Cracha />, CR_C, D_G - 0.05, pw(SAL, 250, D_G), pw(SAL, 56, D_G), 470, 105, { from: T_MANI - 0.02, to: T_BOL - 0.04 });

// o espelho de pé (por código), à direita dela: o vidro é a janela da cozinha; até T_APAGA, o reflexo do salão por cima
const D_M = 8.8, M_PE = Wc(SAL, 664, 1100, D_M), M_HP = 700, M_A = 9 / 16, M_LEG = 70;
const M_C: V2 = [M_PE[0], M_PE[1] - ((M_LEG + M_HP / 2) * D_M) / F];
const Moldura: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), bw = 34, gw = w - 2 * bw, gh = gw / M_A, n = 7;
  const lamp = (x: number, y: number, i: number) => <div key={`${x}-${y}`} style={{ position: "absolute", left: x - 13, top: y - 13, width: 26, height: 26, borderRadius: "50%",
    background: "radial-gradient(circle at 40% 35%, #fffef2, #ffe9a8 60%, #e0b25a)", boxShadow: `0 0 ${16 + 4 * Math.sin(NOW * 3 + i)}px rgba(255,226,150,.95)` }} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.3, top: gh + 2 * bw - 10, width: 16, height: h - gh - 2 * bw + 10, background: "#3b2a1a", transform: "rotate(14deg)", transformOrigin: "50% 0" }} />
      <div style={{ position: "absolute", right: w * 0.3, top: gh + 2 * bw - 10, width: 16, height: h - gh - 2 * bw + 10, background: "#3b2a1a", transform: "rotate(-14deg)", transformOrigin: "50% 0" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: gh + 2 * bw, borderRadius: 16, background: "linear-gradient(135deg, #8a5a14, #f2cf6a 25%, #9c6a1a 50%, #f6d77c 75%, #7a4d10)",
        boxShadow: "0 16px 30px rgba(0,0,0,.5), inset 0 0 0 5px rgba(70,40,5,.6)" }} />
      {Array.from({ length: n }, (_, i) => [lamp(bw / 2, bw + (i * gh) / (n - 1), i), lamp(w - bw / 2, bw + (i * gh) / (n - 1), i + 9)])}
      {[1, 2, 3].map((i) => lamp(bw + (i * gw) / 4, bw / 2, i + 20))}
    </div>
  );
};
const M_W = M_HP * M_A, MOL_W = M_W + 68, MOL_H = M_HP + 68 + M_LEG;
const MOLDURA = H((w, h) => <Moldura w={MOL_W} h={MOL_H} />, M_C[0], M_C[1] + ((M_LEG / 2) * D_M) / F, D_M + 0.01, (MOL_W * D_M) / F, (MOL_H * D_M) / F,
  { html: <Moldura w={MOL_W} h={MOL_H} />, w: MOL_W, h: MOL_H });
const JANELA = janelaL(COZ, [], M_C[0], M_C[1], D_M, M_HP, M_A, { moldura: "nenhuma" });
const Reflexo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 1 - lin(NOW, T_APAGA, T_APAGA + 0.22);
  return o <= 0 ? null : (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: o }}>
      <Img src={staticFile(`${FRAME.dir}cen-salao.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.9, top: -h * 0.35, height: h * 1.9, transform: "scaleX(-1)", filter: "blur(3px) saturate(.8) brightness(1.08)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,.35), rgba(255,255,255,0) 40%, rgba(255,255,255,.18) 62%, rgba(255,255,255,0) 80%)" }} />
    </div>
  );
};
const REFLEXO = H(() => <Reflexo w={M_W} h={M_HP} />, M_C[0], M_C[1], D_M - 0.005, (M_W * D_M) / F, (M_HP * D_M) / F, { html: <Reflexo w={M_W} h={M_HP} />, w: M_W, h: M_HP });

// câmeras do salão
const C_B1: C3 = camC(SAL, R_G, D_G, 1.0, 0.42, 0.4);    // G inteira
const C_B2: C3 = camC(SAL, R_G, D_G, 1.8, 0.45, 0.44);   // «Ela não tem salário»
const C_B3: C3 = camC(SAL, R_G, D_G, 2.6, 0.36, 0.6);    // G embaixo; o boleto no alto
// o boleto do MEI (projeto 700 × 660, em px do quadro com a câmera em C_B3)
const D_BO = 8.5, BO = { x0: 190, y0: 192, w: 700, h: 660 };
const Boleto: React.FC = () => {
  const NOW = useNow(), selo = NOW >= T_CINCO, peq = NOW >= T_MAIS ? 0.5 + 0.5 * Math.cos((NOW - T_MAIS) * 7) : 0, novo = pulo(NOW, T_ESSE + 0.06);
  const cresce = 1 + 0.08 * outC(lin(NOW, T_ESSE, T_ESSE + 0.5)) + 0.03 * Math.sin(lin(NOW, T_ESSE, T_ESSE + 0.6) * Math.PI * 3) * (1 - lin(NOW, T_ESSE, T_ESSE + 0.6));
  return (
    <div style={{ ...PAPEL, transform: `scale(${cresce})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 84, background: "#1e5f5a", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 30px", boxSizing: "border-box" }}>
        <span style={{ color: "#fff", fontSize: 44, lineHeight: 1 }}>MEI · BOLETO MENSAL</span>
      </div>
      <div style={{ position: "absolute", left: 36, top: 122, display: "flex", alignItems: "baseline", gap: 20, whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 44, color: "#56625b" }}>2026</span><span style={{ fontSize: 118, lineHeight: 1, color: novo > 0 ? "#8a8480" : "#1c1a17" }}>R$ 81,05</span></div>
      {selo ? <div style={{ position: "absolute", right: 22, top: 246 }}><Marca txt="5% DO MÍNIMO" em={T_CINCO} fs={46} rot={-6} cor="#1d4f91" fundo="rgba(235,242,255,.85)" /></div> : null}
      <div style={{ position: "absolute", left: 24, top: 318, padding: "6px 12px", borderRadius: 10, fontSize: 34, lineHeight: 1.1, color: "#3a3a3a", whiteSpace: "nowrap",
        background: peq > 0 ? `rgba(255,214,40,${0.25 + 0.6 * peq})` : undefined }}>+ R$ 1 ICMS e/ou R$ 5 ISS</div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 380, height: 4, background: "#2a221a", opacity: 0.3 }} />
      {novo > 0 ? <div style={{ position: "absolute", left: 30, top: 404, display: "flex", alignItems: "baseline", gap: 18, whiteSpace: "nowrap", transform: `scale(${novo})`, transformOrigin: "0 50%" }}>
        <span style={{ fontSize: 44, color: "#56625b" }}>2027</span><span style={{ fontSize: 130, lineHeight: 1, color: "#b3121b" }}>R$ 87,15</span></div> : null}
      {novo > 0 ? <div style={{ position: "absolute", left: 30, top: 580, fontSize: 25, lineHeight: 1.15, color: "#6a6f6c", whiteSpace: "nowrap" }}>2027 = conta pela regra · boleto ainda não publicado</div> : null}
    </div>
  );
};
const BOLETO = tela(<Boleto />, C_B3, D_BO, BO.x0, BO.y0, BO.w, BO.h, { from: T_BOL - 0.02, mv: cai(D_BO, T_BOL, T_SAI) });
const noBo = (x: number, y: number): V2 => ponto(C_B3, D_BO, (BO.x0 + x) / 1080, (BO.y0 + y) / 1920);
const C_B4: C3 = [C_B3[0] + 15, C_B3[1] - 15, 2.75];          // «mais um trocado»: a letra pequena
const C_B45: C3 = camC(SAL, R_G, D_G, 2.3, 0.4, 0.58);               // «Esse sobe sozinho»: o boleto cresce
// a barra do bolso dela (projeto 330 × 560): cheia de verde; em «seis» o topo vermelho cai («− R$ 6,10/mês»)
const C_B5: C3 = camC(SAL, R_G, D_G, 2.5, 0.33, 0.6);                                  // G à esquerda, a barra à direita
const BB = { x0: 540, y0: 870, w: 330, h: 410 };
const BarraG: React.FC = () => {
  const NOW = useNow(), et = pulo(NOW, T_SEIS), u = Math.max(0, NOW - T_SEIS - 0.15), q = clamp(u / 0.5);
  const H0 = 250, top = 150, perde = 0.24;
  return (
    <div style={{ ...BALOO, position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center", transform: `scale(${et})` }}>
        <div style={{ background: "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 16, padding: "6px 16px 0", lineHeight: 1.0, color: "#b3121b", whiteSpace: "nowrap", boxShadow: "0 8px 18px rgba(0,0,0,.45)" }}>
          <span style={{ fontSize: 78 }}>− R$ 6,10</span><span style={{ fontSize: 40 }}>/mês</span></div>
      </div>
      <div style={{ position: "absolute", left: 105, top, width: 120, height: H0, borderRadius: 18, background: "rgba(40,25,15,.5)", border: "7px solid #1c1a17", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${(1 - perde) * 100}%`, background: "linear-gradient(90deg, #12823f, #3fd07a, #12823f)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${perde * 100}%`, background: "linear-gradient(90deg, #a51515, #ff5a4a, #a51515)",
          transform: `translateY(${-(q * q) * 160}px)`, opacity: 1 - q }} />
      </div>
      {q > 0 ? <div style={{ position: "absolute", left: 235, top: top + 20, fontSize: 70, lineHeight: 1, color: "#b3121b", opacity: Math.min(1, q * 3) }}>▼</div> : null}
    </div>
  );
};
const D_BB = 8.6;
const BARRA_G = tela(<BarraG />, C_B5, D_BB, BB.x0, BB.y0, BB.w, BB.h, { from: T_SEIS - 0.02,
  mv: mvW(D_BB, (tt) => ({ dy: Math.pow(lin(tt, T_SAI, T_SAI + 0.35), 2) * 2600, o: 1 - lin(tt, T_SAI + 0.2, T_SAI + 0.35) })) });
// «Um esmalte»: a etiqueta de preço pendurada embaixo do esmalte (mão direita dela: 0,80 × 0,27 do recorte)
const MAO = naImg(SAL, "g-esmalte", P_G, D_G, 0.8, 0.27);
const Etiqueta: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_UMESM + 0.12), bal = 6 * Math.exp(-2.5 * Math.max(0, NOW - T_UMESM)) * Math.sin((NOW - T_UMESM) * 9);
  return k > 0 ? (
    <div style={{ ...BALOO, position: "absolute", inset: 0, transform: `rotate(${bal}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", left: 158, top: 0, width: 4, height: 60, background: "#5a3a1a" }} />
      <div style={{ position: "absolute", left: 10, top: 56, width: 300, height: 120, transform: `scale(${k})`, transformOrigin: "50% 0", background: "#ffd84a", border: "6px solid #1c1a17",
        borderRadius: "14px 14px 14px 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, lineHeight: 1, paddingTop: 8, boxSizing: "border-box", color: "#1c1a17", boxShadow: "0 8px 16px rgba(0,0,0,.45)" }}>R$ 6,10</div>
    </div>) : null;
};
const ET_W = 320, ET_H = 190;
const ETIQUETA = Hw(<Etiqueta />, soma(MAO, [-pw(SAL, 18, D_G), (pw(SAL, ET_H * 0.5 * 0.42, D_G))]), D_G - 0.06, pw(SAL, ET_W * 0.42, D_G), pw(SAL, ET_H * 0.42, D_G), ET_W, ET_H, { from: T_UMESM });
// «Pagou»: o carimbo vermelho no peito dela
const PG_C = naImg(SAL, "g-esmalte", P_G, D_G, 0.5, 0.5);
const PAGOU = Hw(<div style={{ position: "absolute", inset: 0 }}>
  <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center" }}><Marca txt="PAGOU" em={T_PAG} fs={100} rot={-10} fundo="rgba(255,245,240,.75)" /></div>
  <div style={{ position: "absolute", left: 240, top: 110 }}><Carimbo bate={T_PAG} larg={280} /></div></div>,
  PG_C, D_G - 0.12, pw(SAL, 210, D_G), pw(SAL, 100, D_G), 480, 230, { from: T_PAG - 0.45 });
const C_B6: C3 = camC(SAL, R_G, D_G, 2.2, 0.36, 0.4); // o rosto, o esmalte e o espelho
// o último quadro deste capítulo (o do corte): o mergulho termina nele, com o soco do impacto ainda vivo (≈ 1,6%) descontado
const T_FIN = Math.floor(FIM3 * 30) / 30, K_FIN = Math.exp(-(T_FIN - T_PAG) / 0.17), SOCO = 1 + 0.12 * K_FIN + 0.03 * Math.min(1, K_FIN / 0.1);
const camB: Key[] = [
  kc(T_AB - 0.02, C_B1, undefined, -5, -70, 0, 0.6),
  kc(T_AB + 0.34, C_B1, "o"), kc(T_ELA - 0.1, C_B1, "l", 0, 8, -6, 0.2),        // «Terceira, a manicure»
  kc(T_ELA + 0.35, C_B2, "o"), kc(T_BOL - 0.12, C_B2, "l", 0, 6, -4, 0.15),     // «Ela não tem salário»
  kc(T_BOL + 0.3, C_B3, "o"), kc(T_MAIS - 0.1, C_B3, "l", 0, 6, -6, 0.15),      // o boleto; «cinco por cento»
  kc(T_MAIS + 0.3, C_B4, "o", 2), kc(T_ESSE - 0.08, C_B4, "l", 2, 4, 0, 0.1),      // «mais um trocado»
  kc(T_ESSE + 0.35, C_B45, "o"), kc(T_SEIS - 0.12, C_B45, "l", 0, 6, -4, 0.1),  // «Esse sobe sozinho»
  kc(T_SEIS + 0.3, C_B5, "o"), kc(T_UMESM - 0.08, C_B5, "l", 0, 8, -4, 0.12),   // a barra do bolso
  kc(T_UMESM + 0.3, C_B6, "o"), kc(T_MERG, C_B6, "l", 0, 6, -2, 0.08),          // «Um esmalte. Pagou.»
  ...mergulho(T_MERG + 0.01, T_FIN, [C_B6[0] + 6, C_B6[1] - 2], C_B6[2] + 0.08, M_C, D_M, M_HP, 8, (2 * FRAME.H2) / SOCO),
];
const SELO3 = hud(<Selo txt="3º" t0={T_TER + 0.05} t1={T_SAI} />, camB, 0.215 * 1080, 0.127 * 1920, 132, 132, 4.3, { to: T_SAI + 0.25 });
const focoB = (tt: number) => (tt < T_BOL ? D_G : tt < T_SEIS ? D_BO : D_G);
const camadasB = (): Layer[] => [...fundo(SAL), MOLDURA, JANELA, REFLEXO, gG, CRACHA, BOLETO, BARRA_G, ETIQUETA, PAGOU, SELO3];
const sB: Shot = { a: T_AB, b: T_MERG, fade: 0, hits: [T_PAG], tone: "url(#c3b)", cam: camB, focus: focoB,
  atmos: { poeira: 14, seed: 337, raios: { x: 0.9, ang: -18, forca: 0.4 } },
  layers: [fonteL("c3b", camB, (tt) => sino(tt, T_AB - 1, T_AB, T_AB + 0.32, 46)), ...camadasB()] };
// o mesmo plano sem poeira nem raios, que entra dissolvendo no começo do mergulho: no corte o vidro é a cozinha limpa
const sB2: Shot = { a: T_MERG, b: FIM3, fade: 0.3, hits: [T_PAG], cam: camB, focus: focoB, layers: [FONTE_L(), ...camadasB()] };
function FONTE_L(): Layer { return { html: <style>{FONTE}</style>, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true }; }

export const SHOTS: Shot[] = [sA, sB, sB2];
export const SONDA = { C_A1, C_A2, C_A3, C_A4, C_A5, C_B1, C_B2, C_B3, C_B4, C_B45, C_B5, C_B6, M_C, SOCO, T_AB, T_MERG };
