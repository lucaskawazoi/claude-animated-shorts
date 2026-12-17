import { t, fim, SEC } from "./min-base";
// Capítulo 2 de «O mínimo de 2027» (Quem Paga?, em pé, filme em camadas, 17/12): 25,169 → 42,895 (p5 inteiro e p6 até «Ganhou.»
// da doméstica). Um plano só, na cozinha (cen-cozinha, quente), com a câmera pousando a cada batida.
// A · «A regra» (p5): entra no quadro 0 da cozinha em z = 0 (o capítulo 1 mergulha na janela de uma casa da rua que mostra a
//     cozinha), ninguém nos primeiros 0,3 s; a câmera anda para dentro, até a mesa. A patroa (K, calculadora) entra pela esquerda
//     e a doméstica (J) pela direita, as duas atrás da mesa (escala certa: o horizonte da pintura é a altura do tampo). Em «Hoje»
//     o cartão branco «HOJE» pula na frente da mesa e em «mil seiscentos» ganha o «R$ 1.621». «Em primeiro de janeiro»: o
//     calendário cai entre as duas e a folha vira «1º JAN»; na pausa antes de «vai a mil setecentos» o carimbo verde «R$ 1.743» bate no cartão
//     (o 1.621 encolhe para o canto e é riscado; o mesmo gesto do quadro 0 do filme) e a etiqueta vira «1º JAN». «o governo já anunciou» (impacto): o papel
//     «GOVERNO ANUNCIOU · 11/12» voa para a frente (sem decreto: letra pequena «anúncio; decreto ainda não publicado»). «Na
//     carteira»: K estende o envelope, que pula grande com a etiqueta «SALÁRIO DE JANEIRO» e em «recebe em fevereiro» voa para a
//     mão de J passando pela folha do calendário, que vira «RECEBE EM / FEVEREIRO».
// B · «faz a conta comigo» (p6): K sai pela esquerda; o holerite sai da mão de J e cresce à esquerda do quadro (SALÁRIO R$ 1.743 ·
//     INSS 7,5% − R$ 130,73 · LÍQUIDO R$ 1.612,27, letra pequena «conta nossa · regra de 2026»). «Primeira»: selo «1º». «tirando o
//     INSS»: a caneta vermelha risca o desconto. «ela fica com»: o líquido acende e a barra aparece; «cento e treze»: a barra enche
//     de «HOJE R$ 1.499» a «JANEIRO R$ 1.612» e a etiqueta «+ R$ 113» pula no pé do holerite; «Ganhou.» (impacto): carimbo verde
//     GANHOU no alto do holerite (no mergulho ele sai por cima, nunca pela faixa da legenda), J comemora; a câmera segura 0,2 s.
//     Saída: a câmera mergulha na palavra «INSS» do holerite: as letras já mostram o guichê do INSS (cen-reparticao-guiche) e a
//     janela em pé enche o quadro no instante 42,895 (= quadro 0 do capítulo 3, em z = 0, sem gente).
// Impactos: «anunciou.», «Ganhou.».
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, DIM, asp } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mvW, Doc, Hz, ponto } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A2 = SEC.p5.start, B2 = t("p6", "Segunda,");
const T_MINIMO = t("p5", "mínimo"), T_HOJE = t("p5", "Hoje,"), T_MIL1 = t("p5", "mil"), T_SEIS = t("p5", "seiscentos"), T_EM = t("p5", "Em"), T_PRIM = t("p5", "primeiro");
const T_MIL2 = fim("p5", "janeiro,") + 0.01, F_TRES = fim("p5", "três:"), T_O2 = t("p5", "o", 2), T_GOV = t("p5", "governo");
const T_ANUN = t("p5", "anunciou."), T_NA = t("p5", "Na"), T_SAL = t("p5", "salário"), T_QUE = t("p5", "que"), T_VOCE = t("p5", "você");
const T_RECEBE = t("p5", "recebe"), T_FEV = t("p5", "fevereiro.");
const T_AGORA = SEC.p6.start, F_COMIGO = fim("p6", "comigo."), T_PRIMEIRA = t("p6", "Primeira,"), T_DOM = t("p6", "doméstica:");
const T_TIRANDO = t("p6", "tirando"), T_INSS = t("p6", "INSS,"), T_ELA = t("p6", "ela"), T_CENTO = t("p6", "cento"), T_TREZE = t("p6", "treze");
const T_MAIS = t("p6", "mais"), T_HOJE2 = t("p6", "hoje."), T_GANHOU = t("p6", "Ganhou."), F_GANHOU = fim("p6", "Ganhou.");

// =====================================================================================================================
// cenas e utilitários (de cinco2.tsx)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const GUI = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // quadro 0 do capítulo 3
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const cabX = (src: string) => (DIM[src]?.head ? DIM[src].head![0] : 0.5);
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
// camada presa à tela: path dá o centro (x, y) e a altura h em px do quadro, girada rot, opacidade o (cinco2.tsx)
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
// poeira com entrada e saída (a do motor não sai: no fim do mergulho ela passaria rente à lente)
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,232,190", ds = [7, 11, 17]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d + 300 * F / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d - 250 * F / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// pulo de entrada (0 → 1,12 → 1) e saída que encolhe
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };

// =====================================================================================================================
// papéis por código
// =====================================================================================================================
const TINTA = "#1c1a17", VERDE = "#14823a", AZUL = "#2b5f8a";
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.5)", color: TINTA, position: "relative", overflow: "visible" };
const Pilula: React.FC<{ txt: string; bg: string; fs: number }> = ({ txt, bg, fs }) => (
  <div style={{ display: "inline-block", background: bg, color: "#fff", borderRadius: 999, padding: `${fs * 0.1}px ${fs * 0.5}px ${fs * 0.0}px`, fontSize: fs, lineHeight: 1.15, whiteSpace: "nowrap" }}>{txt}</div>
);
// marca de carimbo (verde ou vermelha) que bate em t0: cresce e assenta em 0,12 s e treme 2 quadros
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor?: string; rot?: number; fundo?: string }> = ({ txt, t0, fs, cor = VERDE, rot = -8, fundo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.0}px`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,.0)", mixBlendMode: "multiply" }}>{txt}</div>
  );
};
// o carimbo de madeira (base verde) descendo até bate e subindo depois (cinco1.tsx)
const Carimbo: React.FC<{ bate: number; larg: number; cor?: string }> = ({ bate, larg, cor = VERDE }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.5) / 0.5), 2) : 0;
  const sobe = u > 0.14 ? outC((u - 0.14) / 0.45) : 0;
  const y = -1100 * desce - 1300 * sobe, o = u < -0.5 ? 0 : u > 0.5 ? 1 - clamp((u - 0.5) / 0.15) : 1;
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: cor, border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
// risco da caneta vermelha de quem narra (de x0 a x1 em y, traçado de t0 a t0 + dur, a caneta na ponta)
const Risco: React.FC<{ x0: number; x1: number; y: number; t0: number; dur?: number; esp?: number }> = ({ x0, x1, y, t0, dur = 0.35, esp = 12 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.3);
  if (NOW < t0) return null;
  const px = x0 + (x1 - x0) * outC(p), py = y - 6 * Math.sin(Math.PI * p);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x0} ${y + 4} Q ${(x0 + px) / 2} ${y - 8} ${px} ${py}`} fill="none" stroke="#d11a1a" strokeWidth={esp} strokeLinecap="round" />
      {sai < 1 ? <g transform={`translate(${px + 60 * sai} ${py - 160 * sai}) rotate(30) scale(1.5)`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};

// ---------- o cartão «HOJE»: R$ 1.621 em «mil seiscentos»; em «mil setecentos» o carimbo verde R$ 1.743 e a etiqueta «1º JAN» ----------
const CH = { dw: 680, dh: 360 };
const CartaoHoje: React.FC = () => {
  // antes do carimbo: etiqueta no meio, R$ 1.621 grande no centro; no carimbo o número velho encolhe para o canto de cima e é
  // riscado, a etiqueta vai para a esquerda e vira «1º JAN», e o R$ 1.743 verde ocupa o meio
  const NOW = useNow(), n = pulo(NOW, T_MIL1 - 0.02), g = outC(lin(NOW, T_MIL2 - 0.1, T_MIL2 + 0.1)), risca = clamp((NOW - T_MIL2 - 0.08) / 0.15);
  const nx = 340 + 172 * g, ny = 213 - 153 * g, ns = (1 - 0.62 * g) * n;
  return (
    <div style={{ ...CARTAO, width: CH.dw, height: CH.dh }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, display: "flex", justifyContent: "center", transform: `translateX(${-214 * g}px)` }}>
        <Pilula txt={g > 0.5 ? "1º JAN" : "HOJE"} bg={g > 0.5 ? VERDE : AZUL} fs={56} />
      </div>
      {NOW >= T_MINIMO && n <= 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: 66, lineHeight: 1, color: "#8a8480",
        whiteSpace: "nowrap", transform: `scale(${pulo(NOW, T_MINIMO)})` }}>SALÁRIO MÍNIMO</div> : null}
      {n > 0 ? (
        <div style={{ position: "absolute", left: nx - 340, top: ny - 105, width: 680, height: 210, display: "flex", justifyContent: "center", alignItems: "center", transform: `scale(${ns})`,
          color: g > 0.5 ? "#8a8480" : TINTA }}>
          <span style={{ fontSize: 110, lineHeight: 1 }}>R$&nbsp;</span><span style={{ fontSize: 190, lineHeight: 1 }}>1.621</span>
        </div>
      ) : null}
      {risca > 0 ? <div style={{ position: "absolute", left: 398, top: 58, width: 228 * risca, height: 9, background: "#c81e1e", borderRadius: 5, transform: "rotate(-6deg)", transformOrigin: "0 50%" }} /> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", justifyContent: "center" }}>
        <Marca txt="R$ 1.743" t0={T_MIL2} fs={150} rot={-5} fundo="rgba(240,255,240,.55)" />
      </div>
      <div style={{ position: "absolute", left: 340, top: 300 }}><Carimbo bate={T_MIL2} larg={300} /></div>
    </div>
  );
};

// ---------- o calendário (obj-calendario, 845 × 1187): cai em «Em», a folha vira «1º JAN» em «primeiro» e «FEVEREIRO» em «você» ----------
const CAL = { dw: 300, dh: 421 };
const T_CAL = T_EM - 0.06, T_FL1 = T_PRIM - 0.04, T_FL2 = T_VOCE - 0.05;
const Folha: React.FC<{ fase: number }> = ({ fase }) => (
  <div style={{ position: "absolute", left: 13, top: 142, width: 274, height: 266, background: fase === 0 ? "transparent" : "#fbf6ea", borderRadius: 6, display: "flex",
    flexDirection: "column", alignItems: "center", justifyContent: "center", ...BALOO, color: TINTA }}>
    {fase === 1 ? <div style={{ display: "flex", alignItems: "baseline", whiteSpace: "nowrap" }}><span style={{ fontSize: 132, lineHeight: 1, color: "#c81e1e" }}>1º</span><span style={{ fontSize: 76, lineHeight: 1 }}>&nbsp;JAN</span></div> : null}
    {fase === 2 ? <>
      <div style={{ fontSize: 40, lineHeight: 1.1, color: "#5b5446" }}>RECEBE EM</div>
      <div style={{ fontSize: 52, lineHeight: 1.1, color: "#c81e1e" }}>FEVEREIRO</div>
    </> : null}
  </div>
);
const Calendario: React.FC = () => {
  const NOW = useNow(), fase = NOW >= T_FL2 ? 2 : NOW >= T_FL1 ? 1 : 0;
  const ant = NOW >= T_FL2 ? 1 : 0, vira = NOW >= T_FL2 ? lin(NOW, T_FL2, T_FL2 + 0.28) : lin(NOW, T_FL1, T_FL1 + 0.28);
  const mes = fase === 2 ? "FEVEREIRO" : fase === 1 ? "JANEIRO" : "DEZEMBRO";
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh, perspective: 900 }}>
      <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh, filter: "drop-shadow(0 12px 14px rgba(0,0,0,.5))" }} />
      <div style={{ position: "absolute", left: 22, top: 101, width: 256, height: 34, display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 30, lineHeight: 1, color: "#fff", letterSpacing: 2 }}>{mes}</div>
      <Folha fase={fase} />
      {/* a folha anterior sobe girando pela argola (a nova já está embaixo) */}
      {vira > 0 && vira < 1 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh, transformOrigin: "50% 24%", transform: `rotateX(${-170 * outC(vira)}deg)`, opacity: 1 - lin(vira, 0.7, 1), backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
          <Folha fase={ant === 1 ? 1 : 0} />
          {ant === 0 ? <div style={{ position: "absolute", left: 13, top: 142, width: 274, height: 266, background: "rgba(251,246,234,.92)", borderRadius: 6 }} /> : null}
        </div>
      ) : null}
    </div>
  );
};

// ---------- o papel do anúncio (Ministério do Planejamento, 11/12/2026, pela imprensa) ----------
const GV = { dw: 700, dh: 400 };
const Anuncio: React.FC = () => (
  <div style={{ ...CARTAO, width: GV.dw, height: GV.dh, borderRadius: 10, border: "none", background: "linear-gradient(#fbf8f0, #efe9da)", padding: "22px 34px" }}>
    <div style={{ fontSize: 50, lineHeight: 1.1, whiteSpace: "nowrap", textAlign: "center" }}>GOVERNO ANUNCIOU · 11/12</div>
    <div style={{ height: 5, background: TINTA, margin: "10px 0 16px" }} />
    <div style={{ fontSize: 46, lineHeight: 1.15, whiteSpace: "nowrap", textAlign: "center" }}>«R$ 1.743 a partir de</div>
    <div style={{ fontSize: 46, lineHeight: 1.15, whiteSpace: "nowrap", textAlign: "center" }}>1º de janeiro»</div>
    <div style={{ fontSize: 25, lineHeight: 1.3, whiteSpace: "nowrap", textAlign: "center", color: "#5b5446", marginTop: 14 }}>Ministério do Planejamento, 11/12/2026, pela imprensa</div>
    <div style={{ fontSize: 25, lineHeight: 1.3, whiteSpace: "nowrap", textAlign: "center", color: "#a0281e" }}>anúncio; decreto ainda não publicado</div>
  </div>
);

// ---------- o envelope do salário (obj-envelope, 711 × 749) com a etiqueta ----------
const EV = { dw: 330, dh: 348 };
const Envelope: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_SAL - 0.04);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: EV.dw, height: EV.dh }}>
      <Img src={staticFile(FRAME.dir + "obj-envelope.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: EV.dw, height: EV.dh, filter: "drop-shadow(0 10px 10px rgba(0,0,0,.5))" }} />
      {e > 0 ? (
        <div style={{ position: "absolute", left: 18, right: 18, top: 120, height: 124, background: "#fffdf6", border: `4px solid ${TINTA}`, borderRadius: 10, transform: `scale(${e}) rotate(-3deg)`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...BALOO, color: TINTA }}>
          <div style={{ fontSize: 46, lineHeight: 1.05 }}>SALÁRIO</div>
          <div style={{ fontSize: 46, lineHeight: 1.05 }}>DE JANEIRO</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- o holerite de J (410 × 860): SALÁRIO · INSS 7,5% − R$ 130,73 (riscado) · LÍQUIDO R$ 1.612,27; embaixo, o lugar do GANHOU ----------
const HL = { dw: 410, dh: 860 };
const INSS_FS = 56, INSS_X = 20, INSS_Y = 318, INSS_W = 2.086 * INSS_FS;   // a palavra «INSS» (caixa do texto no desenho)
const INSS_C: V2 = [INSS_X + INSS_W / 2, INSS_Y + INSS_FS * 0.62];         // centro das letras
const JAN_H = 230, JAN_A = 9 / 16;                                          // a janela em pé que sai das letras (px do desenho)
const T_LETRAS = T_GANHOU + 0.16, T_JANELA = B2 - 0.2;
const kGui = (JAN_H * GUI.h) / (2 * 960) / GUI.H;                           // px do desenho por px da pintura do guichê
const Holerite: React.FC = () => {
  const NOW = useNow(), luz = lin(NOW, T_ELA, T_ELA + 0.25), pulso = luz > 0 ? 0.8 + 0.2 * Math.sin((NOW - T_ELA) * 8) : 0;
  const letras = lin(NOW, T_LETRAS, T_LETRAS + 0.2);
  const img = { w: GUI.W * kGui, h: GUI.H * kGui };
  const linha = (y: number, label: React.ReactNode, valor: React.ReactNode, fsl: number, fsv: number, cor = TINTA) => (
    <>
      <div style={{ position: "absolute", left: 20, top: y, fontSize: fsl, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ position: "absolute", left: 16, top: y + fsl * 1.05, fontSize: fsv, lineHeight: 1, color: cor, whiteSpace: "nowrap" }}>{valor}</div>
    </>
  );
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1ead9)", borderRadius: 12, boxShadow: "0 22px 44px rgba(0,0,0,.55)", border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: "#1f5a3a", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#fff", fontSize: 54, lineHeight: 1, letterSpacing: 3, paddingTop: 10 }}>HOLERITE</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 102, textAlign: "center", fontSize: 32, lineHeight: 1, whiteSpace: "nowrap" }}>EMPREGADA DOMÉSTICA</div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 146, height: 4, background: TINTA, opacity: 0.3 }} />
      {linha(160, "SALÁRIO", "R$ 1.743", 40, 92)}
      {/* INSS: a palavra fica solta (é a porta do mergulho) */}
      <div style={{ position: "absolute", left: INSS_X, top: INSS_Y, fontSize: INSS_FS, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>INSS</div>
      {letras > 0 ? <div style={{ position: "absolute", left: INSS_X, top: INSS_Y, fontSize: INSS_FS, lineHeight: 1, whiteSpace: "nowrap", color: "transparent", opacity: letras,
        backgroundImage: `url(${staticFile(FRAME.dir + GUI.nome + ".jpg")})`, backgroundSize: `${img.w}px ${img.h}px`,
        backgroundPosition: `${INSS_C[0] - img.w / 2 - INSS_X}px ${INSS_C[1] - img.h / 2 - INSS_Y}px`, WebkitBackgroundClip: "text", backgroundClip: "text",
        WebkitTextStroke: "1.5px rgba(30,60,90,.8)" }}>INSS</div> : null}
      <div style={{ position: "absolute", left: INSS_X + INSS_W + 16, top: INSS_Y + 12, fontSize: 42, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>7,5%</div>
      <div style={{ position: "absolute", left: 16, top: INSS_Y + 64, fontSize: 76, lineHeight: 1, color: "#a8251c", whiteSpace: "nowrap" }}>− R$ 130,73</div>
      <Risco x0={12} x1={396} y={INSS_Y + 64 + 44} t0={T_INSS + 0.02} dur={0.4} esp={12} />
      <div style={{ position: "absolute", left: 16, right: 16, top: 478, height: 4, background: TINTA, opacity: 0.3 }} />
      <div style={{ position: "absolute", left: 6, right: 6, top: 488, height: 128, borderRadius: 14, background: luz > 0 ? `rgba(255,214,40,${0.6 * luz * pulso})` : undefined,
        boxShadow: luz > 0 ? `0 0 ${40 * luz}px rgba(255,200,40,${0.7 * luz})` : undefined }} />
      {linha(496, "LÍQUIDO", "R$ 1.612,27", 40, 78, VERDE)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 630, textAlign: "center", fontSize: 27, lineHeight: 1.1, color: "#7a5a2a", whiteSpace: "nowrap" }}>conta nossa · regra de 2026</div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 680, height: 4, background: TINTA, opacity: 0.15 }} />
    </div>
  );
};
// a barra (230 × 520): HOJE R$ 1.499 (cinza) → JANEIRO R$ 1.612 (verde) em «cento e treze»
const BR = { dw: 230, dh: 520 };
const T_BAR = T_ELA + 0.05, T_ENCHE0 = T_CENTO - 0.05, T_ENCHE1 = T_TREZE + 0.2;
const Barra: React.FC = () => {
  const NOW = useNow(), a = pulo(NOW, T_BAR), en = outC(lin(NOW, T_ENCHE0, T_ENCHE1)), topo = lin(NOW, T_ENCHE0, T_ENCHE0 + 0.2);
  const hoje = 0.7 + 0.3 * (NOW >= T_HOJE2 && NOW < T_HOJE2 + 0.6 ? Math.abs(Math.sin((NOW - T_HOJE2) * 10)) : 0);
  const yB = 492, yH = 300, yJ = 110, TX = 140, TW = 70;   // fundo, nível de hoje, nível de janeiro; trilho
  const yF = yH - (yH - yJ) * en;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: BR.dw, height: BR.dh, transform: `scale(${a})`, transformOrigin: "50% 100%", ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(255,253,246,.96)", borderRadius: 22, border: `5px solid ${TINTA}`, boxShadow: "0 16px 34px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: TX, top: 90, width: TW, height: yB - 90, borderRadius: 14, background: "#e4ddcc", border: `4px solid ${TINTA}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: yH - 90, bottom: 0, background: `rgba(120,128,138,${hoje})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: yF - 90, height: yH - yF, background: "linear-gradient(#2fbf5a, #14823a)", boxShadow: "0 0 18px rgba(60,220,110,.8)" }} />
        {/* corte do eixo: a barra não começa no zero */}
        <svg width={TW} height={30} style={{ position: "absolute", left: -4, top: yB - 90 - 74 }}><path d={`M0 12 L${TW / 4} 2 L${TW / 2} 12 L${(3 * TW) / 4} 2 L${TW} 12 L${TW} 24 L${(3 * TW) / 4} 14 L${TW / 2} 24 L${TW / 4} 14 L0 24 Z`} fill="#fffdf6" /></svg>
      </div>
      <div style={{ position: "absolute", left: 10, top: yH - 36, width: 126, textAlign: "left" }}>
        <div style={{ fontSize: 28, lineHeight: 1.05, color: "#5b6670" }}>HOJE</div>
        <div style={{ fontSize: 33, lineHeight: 1.05, whiteSpace: "nowrap", letterSpacing: -1 }}>R$ 1.499</div>
      </div>
      <div style={{ position: "absolute", left: 10, top: yJ - 26, width: 126, textAlign: "left", opacity: topo, transform: `translateY(${(1 - outC(topo)) * 30}px)` }}>
        <div style={{ fontSize: 28, lineHeight: 1.05, color: VERDE }}>JANEIRO</div>
        <div style={{ fontSize: 33, lineHeight: 1.05, whiteSpace: "nowrap", color: VERDE, letterSpacing: -1 }}>R$ 1.612</div>
      </div>
    </div>
  );
};
// a etiqueta amarela «+ R$ 113», em cima da barra
const ET = { dw: 400, dh: 150 }, T_ET = T_CENTO - 0.02;
const Etiqueta: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_ET);
  return (
    <div style={{ width: ET.dw, height: ET.dh, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${e}) rotate(-4deg)` }}>
      <div style={{ ...BALOO, background: "#ffd84a", border: `7px solid ${TINTA}`, borderRadius: 24, padding: "12px 24px 0", fontSize: 96, lineHeight: 1.05, color: TINTA, whiteSpace: "nowrap",
        boxShadow: "0 12px 26px rgba(0,0,0,.45)" }}>+ R$ 113</div>
    </div>
  );
};
const Selo: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_SELO);
  return (
    <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#ffd84a", border: `6px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
      transform: `scale(${e}) rotate(${-10 + 10 * clamp((NOW - T_SELO) / 0.3)}deg)`, boxShadow: "0 10px 22px rgba(0,0,0,.45)", ...BALOO, fontSize: 68, lineHeight: 1, color: TINTA, paddingTop: 8 }}>1º</div>
  );
};
const T_SELO = F_COMIGO + 0.03;
// a janela em pé do guichê (só a pintura: o capítulo 3 entra nela sem gente), centrada na palavra
const JanelaGui: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = (h * GUI.h) / (2 * FRAME.H2) / GUI.H;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <Img src={staticFile(`${FRAME.dir}${GUI.nome}.jpg`)} maxRetries={10} style={{ position: "absolute", left: w / 2 - (GUI.W * k) / 2, top: h / 2 - (GUI.H * k) / 2, width: GUI.W * k, height: GUI.H * k }} />
    </div>
  );
};

// pessoa como camada HTML, para cortar as pernas atrás da mesa (pela fresta entre as pernas da mesa apareciam os sapatos de J);
// a cabeça fica no ponto x da pintura, como em gente(); troca de pose com o mesmo pulinho do motor
const PessoaH: React.FC<{ poses: Pose; w: number; h: number; flip: boolean; corte: (now: number) => number }> = ({ poses, w, h, flip, corte }) => {
  const NOW = useNow(), src = qual(poses, NOW), iw = h * asp(src), hx = (flip ? 1 - cabX(src) : cabX(src)) * iw;
  let pop = 1;
  for (const [a] of poses) if (a > 0 && NOW >= a && NOW < a + 0.15) pop = 1 + 0.05 * (1 - (NOW - a) / 0.15);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: w / 2 - hx, top: 0, width: iw, height: h, transform: `scale(${pop})`, transformOrigin: "50% 100%",
        clipPath: `inset(0 0 ${(corte(NOW) * 100).toFixed(2)}% 0)` }}>
        <Img src={staticFile(FRAME.dir + src + ".png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: iw, height: h, transform: flip ? "scaleX(-1)" : undefined }} />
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
// gente: K (patroa) à esquerda e J (doméstica) à direita, atrás da mesa; as duas viradas uma para a outra
// =====================================================================================================================
const DP = 15.2, PH = 400;
const K_X = 470, K_Y = 745, J_X = 800, J_Y = 745;
const T_K_ENTRA = A2 + 0.32, T_J_ENTRA = A2 + 0.42, T_K_SAI = T_AGORA + 0.05;
const T_ENV_VOA = fim("p5", "janeiro,", 2) + 0.02, T_ENV_CHEGA = T_FEV - 0.05;
const K_POSES: Pose = [[0, "k-calculadora"], [T_NA - 0.02, "k-paga"], [T_ENV_VOA + 0.05, "k-calculadora"]];
const kAnda = (tt: number): Mv => {
  const e = entra(T_K_ENTRA, T_K_ENTRA + 0.6, -pw(COZ, 380, DP))(tt);
  const pulinho = tt > T_MIL2 + 0.05 && tt < T_MIL2 + 0.4 ? -Math.sin(Math.PI * lin(tt, T_MIL2 + 0.05, T_MIL2 + 0.4)) * 40 : 0; // «ai» no carimbo
  const sai = Math.pow(lin(tt, T_K_SAI, T_K_SAI + 0.6), 2) * -pw(COZ, 520, DP);
  return { ...e, dx: (e.dx ?? 0) + sai, dy: (e.dy ?? 0) + pulinho + (tt > T_K_SAI && tt < T_K_SAI + 0.6 ? -Math.abs(Math.sin((tt - T_K_SAI) * 11)) * 16 : 0) };
};
const CORTE = 0.3;   // fração de baixo da figura escondida (abaixo do tampo da mesa)
const kLayer = genteH(COZ, K_POSES, K_X, K_Y, DP, PH, { flip: true, from: T_K_ENTRA, to: T_K_SAI + 0.62, anda: kAnda,
  corte: (tt) => CORTE * lin(tt, T_K_ENTRA + 0.45, T_K_ENTRA + 0.65) * (1 - lin(tt, T_K_SAI + 0.05, T_K_SAI + 0.3)) });
const T_J_HOL = T_AGORA + 0.16;   // o holerite sai da mão dela
const J_POSES: Pose = [[0, "j-ref"], [T_HOJE + 0.02, "j-holerite"], [T_SEIS, "j-conta"], [T_PRIM, "j-aponta"], [T_GOV, "j-desconfia"], [T_SAL, "j-ref"],
  [T_ENV_CHEGA, "j-holerite"], [T_J_HOL + 0.12, "j-ref"], [T_DOM, "j-aponta"], [T_TIRANDO, "j-desconfia"], [T_CENTO, "j-conta"], [T_GANHOU, "j-comemora"]];
const jAnda = (tt: number): Mv => {
  const e = entra(T_J_ENTRA, T_J_ENTRA + 0.6, pw(COZ, 380, DP))(tt);
  const vibra = tt > T_GANHOU && tt < T_GANHOU + 0.5 ? -Math.abs(Math.sin((tt - T_GANHOU) * 16)) * 22 : 0; // pulinho do GANHOU
  return { ...e, dy: (e.dy ?? 0) + vibra };
};
const jLayer = genteH(COZ, J_POSES, J_X, J_Y, DP, PH, { flip: true, from: T_J_ENTRA, anda: jAnda, corte: () => CORTE });
const jMao = (tt: number) => noCorpo(COZ, J_POSES, J_X, J_Y, DP, PH, true, 0.5, 0.36, tt, jAnda);
const kMao = (tt: number) => noCorpo(COZ, K_POSES, K_X, K_Y, DP, PH, true, 0.08, 0.43, tt, kAnda);

// =====================================================================================================================
// câmera
// =====================================================================================================================
type C3 = [number, number, number];
const CA: C3 = [292, -219, 3.5];                    // as duas atrás da mesa, cabeças a ≈ 15% da altura; a mesa livre para os cartões
const kc = (tt: number, C: C3, e?: Key[5], dx = 0, dy = 0, dz = 0, r = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
// o holerite fica no plano D_H; a câmera da conta (CB) o vê 1:1 no desenho
const D_H = 6.5, CB: C3 = [300, -214, 3.5];
const HOL_BOX = { x: 200, y: 338 };                 // canto do holerite na tela, em CB
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
const HOL_C: V2 = em(CB, D_H, HOL_BOX.x + HL.dw / 2, HOL_BOX.y + HL.dh / 2);
const INSS_T: V2 = [HOL_BOX.x + INSS_C[0], HOL_BOX.y + INSS_C[1]];     // centro do «INSS» na tela, em CB
const D_J = D_H - 0.004, JAN_C: V2 = em(CB, D_J, INSS_T[0], INSS_T[1]);
const JAN_HP = (JAN_H * (D_J - CB[2])) / D_J;        // altura da janela vista em z = 0 (para o mergulhoJanela)
const T_MERG = T_GANHOU + 0.2;
const cam: Key[] = [
  K(A2, [0, 0], 0, 0),
  K(A2 + 0.14, [0, 0], 0, 0, "l"),                                      // quadro 0 parado (o mesmo da janela do capítulo 1)
  kc(A2 + 0.75, CA, "io", -40, -10, -0.5),                              // anda para dentro da cozinha
  kc(T_HOJE + 0.25, CA, "o", -20, 0, -0.2),                             // as duas entram; o cartão HOJE
  kc(T_MIL1 + 0.3, CA, "io", -5, 10, 0.05),                             // «mil seiscentos»: chega no número
  kc(T_EM + 0.35, CA, "io", 10, -25, 0.15),                             // o calendário cai; «primeiro de janeiro»
  kc(T_MIL2 + 0.25, CA, "o", 0, 15, 0.25),                              // o carimbo R$ 1.743
  kc(T_O2 - 0.05, CA, "l", 6, 18, 0.32),
  kc(T_O2 + 0.3, CA, "io", -10, 10, 0.05),                              // o papel do anúncio
  kc(T_NA + 0.35, CA, "io", -45, -10, 0.2),                             // «Na carteira»: K estende o envelope
  kc(T_ENV_VOA + 0.05, CA, "l", -50, -8, 0.28),
  kc(T_ENV_CHEGA + 0.1, CA, "io", 30, -10, 0.2),                        // o envelope voa para J
  kc(T_AGORA + 0.1, CA, "l", 32, -8, 0.24),
  kc(T_AGORA + 0.7, CB, "io"),                                          // «faz a conta comigo»: o holerite cresce
  kc(T_TIRANDO - 0.05, CB, "l", 0, 2, 0.03),
  kc(T_INSS + 0.15, CB, "io", 0, 6, 0.12),                              // «tirando o INSS»: chega mais perto
  kc(T_ELA - 0.05, CB, "l", 0, 6, 0.14),
  kc(T_ELA + 0.45, CB, "io", 0, 0, 0.02),                               // «ela fica com»: recua um tico para a barra
  kc(T_TREZE + 0.2, CB, "l", 0, -2, 0.06),
  kc(T_GANHOU - 0.05, CB, "o", 0, 2, 0.12),                             // o carimbo
];
const c0 = camAt(cam, T_MERG);
cam.push(...mergulhoJanela(T_MERG, B2, [c0[1], c0[2]], c0[3], JAN_C, D_J, JAN_HP, 9));

// =====================================================================================================================
// camadas
// =====================================================================================================================
const D_P = 5.5;   // papéis presos à tela (na frente de tudo, câmera até z ≈ 3,8)
const caminhoPula = (x: number, y: number, h: number, a: number, b: number, rot = 0, sai: 1 | -1 = 1) => (tt: number) => {
  const e = pulo(tt, a), q = Math.pow(lin(tt, b, b + 0.28), 2);
  return { x: x + sai * q * 900, y: y - q * 260, h: h * Math.max(0.001, e), rot: rot + sai * q * 16, o: tt < a ? 0 : 1 - lin(tt, b + 0.18, b + 0.28) };
};
// o cartão HOJE / 1º JAN, na frente da mesa
const T_CARTAO_SAI = T_O2 - 0.04, T_CARTAO = fim("p5", "regra.") + 0.01;
const cartao = presa(cam, folha(<CartaoHoje />, CH.dw, CH.dh, D_P, { from: T_CARTAO, to: T_CARTAO_SAI + 0.3 }), caminhoPula(540, 990, CH.dh, T_CARTAO, T_CARTAO_SAI, -2, -1));
// o calendário cai entre as duas (pendurado num prego), balança, e sobe em «Agora»
const calPath = (tt: number) => {
  const a = Math.max(0, tt - T_CAL), desce = (1 - outC(lin(tt, T_CAL, T_CAL + 0.3))) * -700, sobe = Math.pow(lin(tt, T_AGORA - 0.06, T_AGORA + 0.22), 2) * -1300;
  return { x: 540, y: 450 + desce + sobe, h: CAL.dh, rot: 9 * Math.exp(-2.4 * a) * Math.sin(8 * a), o: tt < T_CAL ? 0 : 1 };
};
const calendario = presa(cam, folha(<Calendario />, CAL.dw, CAL.dh, D_P + 0.05, { from: T_CAL, to: T_AGORA + 0.4 }), calPath);
// o papel do anúncio voa da direita e sai para a direita em «Na carteira»
const T_GV_SAI = T_NA + 0.55;
const anuncio = presa(cam, folha(<Anuncio />, GV.dw, GV.dh, D_P - 0.05, { from: T_O2 - 0.06, to: T_GV_SAI + 0.3 }), (tt) => {
  const q = 1 - outC(lin(tt, T_O2 - 0.06, T_O2 + 0.18)), e = Math.pow(lin(tt, T_GV_SAI, T_GV_SAI + 0.26), 2);
  return { x: 540 + q * 520 + e * 900, y: 1010 + q * 60 - e * 200, h: GV.dh, rot: q * 14 + e * 12, o: 1 - lin(tt, T_GV_SAI + 0.16, T_GV_SAI + 0.26) };
});
// o envelope: sai da mão de K, pula grande na frente dela, voa pela folha do calendário e encolhe na mão de J
const ENV_SHOW: V2 = [350, 1000];
const envPath = (tt: number) => {
  const c = camAt(cam, tt), mk = naTelaP(kMao(Math.min(tt, T_ENV_VOA)), DP, c), mj = naTelaP(jMao(T_ENV_CHEGA + 0.2), DP, c);
  const sai = outC(lin(tt, T_SAL - 0.08, T_SAL + 0.2));
  const voa = 0.5 - 0.5 * Math.cos(Math.PI * lin(tt, T_ENV_VOA, T_ENV_CHEGA));
  const meio: V2 = [560, 560];                              // passa pela folha do calendário
  const p0: V2 = [mk[0] + (ENV_SHOW[0] - mk[0]) * sai, mk[1] + (ENV_SHOW[1] - mk[1]) * sai];
  const u = voa, b0 = (1 - u) * (1 - u), b1 = 2 * u * (1 - u), b2 = u * u;   // curva de Bézier: mostra → calendário → mão de J
  const x = b0 * p0[0] + b1 * meio[0] + b2 * mj[0], y = b0 * p0[1] + b1 * meio[1] + b2 * mj[1];
  const h = (0.18 + 0.82 * sai) * EV.dh * (1 - 0.8 * Math.pow(u, 2));
  return { x, y, h, rot: -6 + 14 * u, o: tt < T_SAL - 0.08 ? 0 : 1 - lin(tt, T_ENV_CHEGA - 0.06, T_ENV_CHEGA + 0.04) };
};
const envelope = presa(cam, folha(<Envelope />, EV.dw, EV.dh, D_P - 0.1, { from: T_SAL - 0.08, to: T_ENV_CHEGA + 0.05 }), envPath);

// o holerite no plano D_H (fixo no mundo: a câmera mergulha nele); sai da mão de J em «Agora»
const T_VOA0 = T_J_HOL, T_VOA1 = T_J_HOL + 0.55;
const holMv = (tt: number): Mv => {
  const u = outC(lin(tt, T_VOA0, T_VOA1));
  if (u >= 1) return {};
  const c = camAt(cam, tt), m = naTelaP(jMao(T_VOA0), DP, c);              // a mão de J na tela
  const s = F / (D_H - c[3]), mw: V2 = [(m[0] - FRAME.W2) / s + c[1], (m[1] - FRAME.H2) / s + c[2]];  // a mesma posição no plano do holerite
  const dx = (mw[0] - HOL_C[0]) * (1 - u), dy = (mw[1] - HOL_C[1]) * (1 - u) - 120 * Math.sin(Math.PI * u);
  return { dx: (dx * F) / D_H, dy: (dy * F) / D_H, s: 0.12 + 0.88 * u, rot: 14 * (1 - u) };
};
const holerite: Layer = { ...Hz(<Holerite />, HOL_C, D_H, HL.dw, HL.dh, CB[2]), from: T_VOA0, mv: holMv };
const naHol = (x: number, y: number, d = D_H): V2 => em(CB, d, HOL_BOX.x + x, HOL_BOX.y + y);
const selo = Hz(<Selo />, naHol(65, -38, D_H - 0.0008), D_H - 0.0008, 120, 120, CB[2], { from: T_SELO - 0.02 });
const barra = Hz(<Barra />, em(CB, D_H, 760, 980), D_H, BR.dw, BR.dh, CB[2], { from: T_BAR - 0.02 });
const etiqueta = Hz(<Etiqueta />, naHol(205, 772, D_H - 0.0012), D_H - 0.0012, ET.dw, ET.dh, CB[2], { from: T_ET - 0.02,
  mv: (tt) => ({ o: 1 - lin(tt, T_MERG + 0.02, T_MERG + 0.14) }) });   // some no começo do mergulho: não desce pela faixa da legenda
// GANHOU: o carimbo verde bate em cima da barra e da beirada do holerite (um instante antes da palavra, na pausa)
const T_BATE = T_GANHOU - 0.05;
const ganhou = Hz(<div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
  <Marca txt="GANHOU" t0={T_BATE} fs={90} rot={-9} fundo="rgba(235,255,235,.6)" />
  <div style={{ position: "absolute", left: 230, top: 128 }}><Carimbo bate={T_BATE} larg={340} /></div>
</div>, naHol(205, 218, D_H - 0.0016), D_H - 0.0016, 460, 220, CB[2], { from: T_BATE - 0.55 });
// a janela do guichê (na frente do papel, sobre o «INSS»): acende no fim do mergulho
const janela: Layer = { ...janelaL(GUI, [], JAN_C[0], JAN_C[1], D_J, JAN_HP, JAN_A, { moldura: "nenhuma" }), from: T_JANELA,
  mv: (tt) => ({ o: outC(lin(tt, T_JANELA, B2 - 0.03)) }) };
void JanelaGui;

// luz da janela (faixas que descem do alto, no plano da pia), poeira na luz
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen", opacity: clamp((NOW - A2 - 0.2) / 0.6) * (1 - lin(NOW, T_MERG, T_MERG + 0.25)) }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: w * (0.18 + i * 0.16), top: -h * 0.05, width: w * (0.07 + 0.03 * (i % 2)), height: h * 1.2,
          transform: `rotate(${-16 - i * 2}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.02}px)`, opacity: 0.5 + 0.12 * Math.sin(NOW * 1.1 + i * 1.7),
          background: "linear-gradient(rgba(255,222,160,.7), rgba(255,205,140,.25) 60%, rgba(255,200,130,0))" }} />
      ))}
    </div>
  );
};
const luz = H((w, h) => <Luz w={w} h={h} />, 248, -315, 7.2, 481, 556, { sharp: true });

// o chão da frente (p4) e a ponta da mesa (p3) saem do quadro na entrada; no mergulho a câmera chega perto deles: param de
// desenhar quando o holerite cobre o quadro (ver SONDA)
const T_FUNDO_SAI = B2;
const fundo: Layer[] = [
  ...nitido(fatias(COZ)).map((l) => ({ ...l, to: A2 + 0.35, mv: (tt: number) => ({ o: 1 }) })),
  ...fatias(COZ).map((l, i) => ({ ...l, from: A2 + 0.1, to: i === 4 ? A2 + 1.5 : T_FUNDO_SAI, mv: (tt: number) => ({ o: clamp(lin(tt, A2 + 0.12, A2 + 0.34)) }) })),
];
const foco = (tt: number) => (tt < A2 + 0.4 ? DP : DP);

const shot: Shot = {
  a: A2, b: B2, fade: 0, hits: [T_ANUN, T_GANHOU], cam, focus: foco,
  layers: [FONT, ...fundo, luz, ...poeira(16, 23, A2 + 0.2, T_MERG + 0.1),
    kLayer, { ...jLayer, to: T_FUNDO_SAI },
    calendario, cartao, anuncio, envelope,
    holerite, barra, etiqueta, selo, ganhou, janela,
  ],
};

export const SHOTS: Shot[] = [shot];
export const SONDA = { cam, CA, CB, HOL_C, INSS_T, JAN_C, JAN_HP, D_J, T_MERG, holerite, barra, etiqueta, selo, ganhou, janela, cartao, calendario, anuncio, envelope, kLayer, jLayer, jMao, kMao };
void T_RECEBE; void F_TRES; void T_MAIS; void F_GANHOU; void T_MIL1;
