import { t, fim, SEC, PALAVRAS } from "./dec-base";
// Capítulo 3 de «A 2ª parcela do 13º» (Quem Paga?, em pé, filme em camadas, 18/12): 40,977 → 48,6245 (p6 de «Agora» a «igual.»).
// Um plano só, na cozinha (cen-cozinha, quente). Peças copiadas do min2.tsx (QP1712), que tem J na mesma cozinha.
// · Entra no quadro 0 da cozinha em z = 0, sem gente nos primeiros 0,3 s (o capítulo 2 termina num visor que mostra isso).
// · «Agora faz a conta comigo»: a câmera anda para dentro; J entra pela esquerda lendo o holerite (de pé, no chão da frente); o cartão «FAZ A CONTA /
//   COMIGO» pula sobre a mesa no fim de «Agora».
// · «A doméstica, que ganha um mínimo»: o cartão sai; a câmera chega em J e o crachá «DOMÉSTICA · 1 MÍNIMO» pula no peito
//   dela (ao lado da cabeça); em «mínimo» o «1 MÍNIMO» pulsa e J conta nos dedos.
// · Na pausa depois de «mínimo.» a conta dela (papel por código, «conta nossa») sai da mão de J e cresce à direita; cada linha
//   pula quando é dita: «2ª PARCELA R$ 810,50» (já na chegada), «IR R$ 0» em «Imposto» e «(já não pagava)» em «já»,
//   «INSS − R$ 121,58» em «só o INSS», «= R$ 688,92» dentro de «INSS,» (para ficar ≥ 1,5 s na tela); J aponta para o papel,
//   cruza os braços, conta.
// · Carimbo cinza «IGUAL» bate no fim de «Ficou» (a voz não tem pausa antes de «igual.»), impacto de anime em «igual.».
// · Saída: a câmera mergulha na vidraça da direita da janela da cozinha (a dos prédios), que já mostra a rua do motoboy
//   (cen-rua-bairro, em z = 0, sem gente) e enche o quadro no instante 48,6245 (= quadro 0 do capítulo 4). O papel fica
//   preso à tela durante o mergulho (cópias em profundidades em escada, sempre na frente do que ainda está à vista) e
//   voa para a esquerda antes do fim.
import React from "react";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, DIM, asp, pxc } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mvW, Doc, Hz, ponto } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A3 = SEC.p6.start;
const B3 = PALAVRAS.find((w) => w.start > A3 + 7 && w.text === "O")!.start;   // «O motoboy» = 48,6245 (o 1º «o» do p6 é «só o INSS»)
const F_AGORA = fim("p6", "Agora"), T_FAZ = t("p6", "faz"), T_DOM = t("p6", "doméstica,"), T_MINIMO = t("p6", "mínimo."), F_MINIMO = fim("p6", "mínimo.");
const T_IMPOSTO = t("p6", "Imposto"), T_JA = t("p6", "já"), T_SO = t("p6", "só"), T_INSS = t("p6", "INSS,"), T_COMO = t("p6", "como");
const T_FICOU = t("p6", "Ficou"), F_FICOU = fim("p6", "Ficou"), T_IGUAL = t("p6", "igual.");

// =====================================================================================================================
// cenas e utilitários (de min2.tsx)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);   // quadro 0 do capítulo 4
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const cabX = (src: string) => (DIM[src]?.head ? DIM[src].head![0] : 0.5);
type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const noCorpo = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, flip: boolean, fx: number, fy: number, tt: number, anda?: (tt: number) => Mv): V2 => {
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), src = qual(poses, tt), ww = Hh * asp(src), fl = flip ? -1 : 1, m = anda?.(tt) ?? {};
  const cx = P[0] - fl * (cabX(src) - 0.5) * ww + (m.dx ?? 0);
  return [cx + fl * (fx - 0.5) * ww, P[1] - Hh + fy * Hh + (m.dy ?? 0)];
};
const entra = (t0: number, t1: number, dx0: number) => (tt: number): Mv => {
  const p = lin(tt, t0, t1);
  return { dx: dx0 * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin((tt - t0) * 11)) * 16 : 0, rot: p > 0 && p < 1 ? 2.5 * Math.sin((tt - t0) * 11) : 0 };
};
// camada presa à tela: path dá o centro (x, y) e a altura h em px do quadro, girada rot, opacidade o
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });
const naTelaP = (p: V2, d: number, c: Key): V2 => { const s = F / (d - c[3]); return [FRAME.W2 + (p[0] - c[1]) * s, FRAME.H2 + (p[1] - c[2]) * s]; };
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,232,190", ds = [7, 11, 17]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d + 300 * F / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d - 250 * F / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// pulo de entrada (0 → 1,12 → 1)
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };

// =====================================================================================================================
// papéis por código
// =====================================================================================================================
const TINTA = "#1c1a17", VERDE = "#14823a", AZUL = "#2b5f8a", VERM = "#a8251c", CINZA = "#62666c";
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.5)", color: TINTA, position: "relative", overflow: "visible" };
const Pilula: React.FC<{ txt: string; bg: string; fs: number }> = ({ txt, bg, fs }) => (
  <div style={{ display: "inline-block", background: bg, color: "#fff", borderRadius: 999, padding: `${fs * 0.1}px ${fs * 0.5}px ${fs * 0.0}px`, fontSize: fs, lineHeight: 1.15, whiteSpace: "nowrap" }}>{txt}</div>
);
// marca de carimbo que bate em t0: cresce e assenta em 0,12 s e treme 2 quadros (min2)
// origem: ponto fixo do «bate» (padrão o centro); tinta: false = selo opaco por cima (sem multiply, que some no verde escuro)
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor?: string; rot?: number; fundo?: string; origem?: string; tinta?: boolean }> = ({ txt, t0, fs, cor = VERDE, rot = -8, fundo, origem = "50% 50%", tinta = true }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.0}px`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, transformOrigin: origem, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,.0)", mixBlendMode: tinta ? "multiply" : "normal" }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até bate e subindo depois (min2 / cinco1)
const Carimbo: React.FC<{ bate: number; larg: number; cor?: string }> = ({ bate, larg, cor = VERDE }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.5) / 0.5), 2) : 0;
  const sobe = u > 0.07 ? outC((u - 0.07) / 0.35) : 0;   // sobe mais cedo que no min2: o IGUAL tem só ≈ 0,4 s antes do mergulho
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

// ---------- o cartão «FAZ A CONTA / COMIGO» (sobre a mesa) ----------
const CF = { dw: 640, dh: 300 };
const CartaoConta: React.FC = () => (
  <div style={{ ...CARTAO, width: CF.dw, height: CF.dh, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
    <div style={{ fontSize: 92, lineHeight: 1, whiteSpace: "nowrap", paddingTop: 14 }}>FAZ A CONTA</div>
    <Pilula txt="COMIGO" bg={AZUL} fs={78} />
  </div>
);

// ---------- o crachá de J ----------
const CR = { dw: 420, dh: 210 };
const T_CRACHA = T_DOM + 0.02, T_CR_SAI = F_MINIMO + 0.05;
const Cracha: React.FC = () => {
  const NOW = useNow(), e = pulo(NOW, T_CRACHA), sai = outC(lin(NOW, T_CR_SAI, T_CR_SAI + 0.2));
  const bate = NOW >= T_MINIMO ? 1 + 0.16 * Math.exp(-(NOW - T_MINIMO) / 0.12) * Math.abs(Math.cos((NOW - T_MINIMO) * 18)) : 1;
  return (
    <div style={{ width: CR.dw, height: CR.dh, transform: `scale(${e * (1 - sai)}) rotate(-4deg)`, opacity: 1 - sai, position: "relative" }}>
      <div style={{ position: "absolute", left: -46, top: CR.dh / 2 - 34, width: 0, height: 0, borderTop: "34px solid transparent", borderBottom: "34px solid transparent", borderRight: `52px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: CR.dw / 2 - 40, top: -22, width: 80, height: 34, borderRadius: 8, background: "#9aa3ab", border: `4px solid ${TINTA}` }} />
      <div style={{ ...CARTAO, position: "absolute", inset: 0, borderRadius: 18, border: `6px solid ${TINTA}`, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: VERDE }} />
        <div style={{ fontSize: 60, lineHeight: 1, whiteSpace: "nowrap", paddingTop: 10, paddingLeft: 16 }}>DOMÉSTICA</div>
        <div style={{ fontSize: 70, lineHeight: 1, whiteSpace: "nowrap", color: VERDE, paddingLeft: 16, transform: `scale(${bate})` }}>1 MÍNIMO</div>
      </div>
    </div>
  );
};

// ---------- a conta de J (520 × 680): cada linha pula quando é dita; o carimbo cinza IGUAL no fim ----------
const PP = { dw: 480, dh: 680 };
const T_PAP = F_MINIMO + 0.01, T_L_IR = T_IMPOSTO - 0.02, T_L_JA = T_JA - 0.02, T_L_INSS = T_SO - 0.03, T_L_TOT = T_INSS + 0.3;
const T_BATE = F_FICOU;   // a pancada no fim de «Ficou» (não há pausa antes de «igual.»)
const Conta: React.FC = () => {
  const NOW = useNow();
  const linha = (t0: number, top: number, rot: string, valor: React.ReactNode, fsv: number, cor = TINTA, extra?: React.ReactNode) => {
    const e = t0 <= 0 ? 1 : pulo(NOW, t0);
    if (e <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 18, right: 14, top, transform: `scale(${e})`, transformOrigin: "0 50%" }}>
        <div style={{ fontSize: 34, lineHeight: 1, color: "#56625b", whiteSpace: "nowrap" }}>{rot}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
          <div style={{ fontSize: fsv, lineHeight: 1, color: cor, whiteSpace: "nowrap" }}>{valor}</div>
          {extra}
        </div>
      </div>
    );
  };
  const ja = pulo(NOW, T_L_JA);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: TINTA }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1ead9)", borderRadius: 12, boxShadow: "0 22px 44px rgba(0,0,0,.55)", border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 78, background: "#1f5a3a", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#fff", fontSize: 42, lineHeight: 1, letterSpacing: 2, paddingTop: 8, whiteSpace: "nowrap" }}>13º · 2ª PARCELA</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontSize: 30, lineHeight: 1, whiteSpace: "nowrap", color: "#56625b" }}>DOMÉSTICA · 1 MÍNIMO</div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 130, height: 4, background: TINTA, opacity: 0.3 }} />
      {linha(-1, 142, "2ª PARCELA", "R$ 810,50", 88)}
      {linha(T_L_IR, 274, "IR", "R$ 0", 88, "#8a8480",
        ja > 0 ? <div style={{ fontSize: 36, lineHeight: 1, color: "#7a5a2a", whiteSpace: "nowrap", transform: `scale(${ja})`, transformOrigin: "0 70%" }}>(já não pagava)</div> : null)}
      {linha(T_L_INSS, 406, "INSS", "− R$ 121,58", 80, VERM)}
      {NOW >= T_L_TOT ? <div style={{ position: "absolute", left: 16, right: 16, top: 532, height: 5, background: TINTA, opacity: 0.55 }} /> : null}
      {linha(T_L_TOT, 520, "", "= R$ 688,92", 86, VERDE)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 28, lineHeight: 1.1, color: "#7a5a2a", whiteSpace: "nowrap" }}>conta nossa</div>
      {/* IGUAL: carimbo cinza por cima do cabeçalho, metade para fora do papel (17/12, crítico do v1: no meio da conta ele
          cobria «− R$ 121,58» e «= R$ 688,92»). Cresce a partir da base, para cima: nem no quadro do bate encosta nos valores. */}
      <div style={{ position: "absolute", left: 0, right: 0, top: -70, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Marca txt="IGUAL" t0={T_BATE} fs={110} cor={CINZA} rot={-10} fundo="rgba(243,241,235,.95)" origem="50% 100%" tinta={false} />
      </div>
      <div style={{ position: "absolute", left: 240, top: 92 }}><Carimbo bate={T_BATE} larg={380} cor={CINZA} /></div>
    </div>
  );
};

// pessoa posta com o pé num ponto da pintura (min2 gente())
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

// =====================================================================================================================
// gente: J (doméstica) de pé no chão da frente (fatia p3), à esquerda da mesa, virada para a direita (para o papel).
// Atrás da mesa (como no min2) ela ficava pequena no canto e a ponta da mesa (p3) virava uma mancha desfocada na metade de baixo.
// =====================================================================================================================
const DP = 9.45, PH = 850, J_X = 300, J_Y = 1150;
const T_J_ENTRA = A3 + 0.32;
const J_POSES: Pose = [[0, "j-holerite"], [T_DOM, "j-ref"], [T_MINIMO, "j-conta"], [T_IMPOSTO, "j-aponta"], [T_JA, "j-desconfia"],
  [T_INSS, "j-aponta"], [T_COMO, "j-conta"], [T_FICOU, "j-desconfia"]];
const jAnda = (tt: number): Mv => {
  const e = entra(T_J_ENTRA, T_J_ENTRA + 0.6, -pw(COZ, 380, DP))(tt);
  const bate = tt > T_IGUAL && tt < T_IGUAL + 0.35 ? -Math.abs(Math.sin((tt - T_IGUAL) * 14)) * 14 : 0;   // tremidinha no IGUAL
  return { ...e, dy: (e.dy ?? 0) + bate };
};
const jLayer = gente(COZ, J_POSES, J_X, J_Y, DP, PH, { from: T_J_ENTRA, anda: jAnda });
const jMao = (tt: number) => noCorpo(COZ, J_POSES, J_X, J_Y, DP, PH, false, 0.55, 0.33, tt, jAnda);

// =====================================================================================================================
// câmera
// =====================================================================================================================
type C3 = [number, number, number];
const kc = (tt: number, C: C3, e?: Key[5], dx = 0, dy = 0, dz = 0, r = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
const C1: C3 = [-60, -60, 0.6];      // entrando na cozinha: J chega pela esquerda, o cartão sobre a mesa
const CJ: C3 = [-148, -200, 1.6];     // mais perto de J (cabeça a ≈ 17%); o crachá à direita da cabeça dela
const CB: C3 = [-125, -91, 1.0];     // J inteira à esquerda (cabeça a ≈ 13%, pés a ≈ 90%), a conta à direita
// a vidraça da direita da janela (pintura x 455–600, y 104–326): a janela em pé com a rua do capítulo 4
const JAN_PX = 527, JAN_PY = 215, JAN_PH = 222, JAN_A = 145 / 222, D_J = 39.98;
const JAN_C: V2 = Wc(COZ, JAN_PX, JAN_PY, D_J), JAN_HP = JAN_PH * pxc(COZ);
// 17/12 (coordenação): a voz ganhou 0,5 s de pausa depois de «igual.» (pausas.py); o mergulho fica ancorado no fim do
// capítulo, com a mesma duração de antes (≈ 0,46 s), e o IGUAL ganha esse meio segundo parado na tela.
const T_MERG = Math.max(F_FICOU - 0.03, B3 - 0.48);
const cam: Key[] = [
  K(A3, [0, 0], 0, 0),
  K(A3 + 0.14, [0, 0], 0, 0, "l"),                    // quadro 0 parado (o mesmo do visor do capítulo 2)
  kc(T_FAZ + 0.55, C1, "io"),                         // anda para dentro; J entra
  kc(T_DOM - 0.04, C1, "l", 12, -6, 0.1),
  kc(T_DOM + 0.4, CJ, "o"),                           // «doméstica»: chega em J (crachá)
  kc(T_MINIMO, CJ, "l", 6, -4, 0.08),
  kc(T_MINIMO + 0.25, CJ, "o", 6, -10, 0.25),           // «mínimo»: um soquinho
  kc(T_PAP + 0.55, CB, "io"),                         // a conta cresce à esquerda
  kc(T_JA - 0.02, CB, "l", 0, -4, 0.05),
  kc(T_JA + 0.35, CB, "o", -6, -12, 0.1),             // «já não pagava»
  kc(T_SO - 0.03, CB, "l", -6, -12, 0.12),
  kc(T_SO + 0.35, CB, "o", -14, -22, 0.2),             // «só o INSS»
  kc(T_FICOU - 0.05, CB, "l", -14, -22, 0.24),
  kc(T_MERG, CB, "l", -14, -24, 0.26),
];
const c0 = camAt(cam, T_MERG);
// o último quadro do capítulo (48,600) é o fim do mergulho: terminando em B3 (0,0245 s depois) ele ainda mostrava a beirada da
// vidraça e a pia embaixo (prancha de 17/12)
const T_FIMM = (Math.ceil(B3 * 30 - 1e-6) - 1) / 30;
cam.push(...mergulhoJanela(T_MERG, T_FIMM, [c0[1], c0[2]], c0[3], JAN_C, D_J, JAN_HP, 9));
{ const u = cam[cam.length - 1]; cam.push([B3, u[1], u[2], u[3], 0, "l"]); }
// primeiro instante em que a câmera passa de z (amostra de 1/300 s)
const quandoZ = (z: number) => { for (let tt = A3; tt <= B3; tt += 1 / 300) if (camAt(cam, tt)[3] >= z) return tt; return B3 + 1; };

// =====================================================================================================================
// camadas
// =====================================================================================================================
const D_P = 5.5;
const caminhoPula = (x: number, y: number, h: number, a: number, b: number, rot = 0, sai: 1 | -1 = 1) => (tt: number) => {
  const e = pulo(tt, a), q = Math.pow(lin(tt, b, b + 0.28), 2);
  return { x: x + sai * q * 900, y: y - q * 260, h: h * Math.max(0.001, e), rot: rot + sai * q * 16, o: tt < a ? 0 : 1 - lin(tt, b + 0.18, b + 0.28) };
};
// o cartão «FAZ A CONTA COMIGO», sobre a mesa, do fim de «Agora» até «A doméstica»
const T_CF = F_AGORA + 0.005, T_CF_SAI = T_DOM - 0.14;
const cartao = presa(cam, folha(<CartaoConta />, CF.dw, CF.dh, D_P, { from: T_CF, to: T_CF_SAI + 0.3 }), caminhoPula(650, 1010, CF.dh, T_CF, T_CF_SAI, -3, 1));
// o crachá, ao lado da cabeça de J (na profundidade dela), com a ponta apontando para ela: no peito sairia dos 2/3 do meio
const CR_P = ponto(CJ, DP - 0.02, 720 / 1080, 560 / 1920);
const cracha = Hz(<Cracha />, CR_P, DP - 0.03, CR.dw, CR.dh, CJ[2], { from: T_CRACHA - 0.02, to: T_CR_SAI + 0.25 });
// a conta: sai da mão de J, cresce à direita (x 425–905, y 565–1245) e voa para a esquerda no fim do mergulho
const SLOT: V2 = [665, 905], T_PAP_SAI = T_FIMM - 0.2;
const papPath = (tt: number) => {
  const c = camAt(cam, Math.min(tt, T_PAP + 0.4)), m = naTelaP(jMao(T_PAP), DP, c);
  const u = outC(lin(tt, T_PAP, T_PAP + 0.4)), sai = Math.pow(lin(tt, T_PAP_SAI, T_PAP_SAI + 0.15), 2);
  return { x: m[0] + (SLOT[0] - m[0]) * u - sai * 1150, y: m[1] + (SLOT[1] - m[1]) * u - 140 * Math.sin(Math.PI * u) - sai * 320,
    h: PP.dh * (0.12 + 0.88 * u), rot: 12 * (1 - u) - 20 * sai, o: tt < T_PAP ? 0 : 1 };
};
// no mergulho a câmera atravessa as fatias da frente: o papel vai em cópias, cada uma logo à frente da fatia seguinte, e
// troca de cópia quando a anterior fica rente à lente (sempre na frente do que ainda está à vista; mesma posição na tela)
const ESCADA = [5.9, 9.4, 14.95, 29.95, 39.9];
const contaL: Layer[] = ESCADA.map((d, i) => {
  const de = i === 0 ? T_PAP : quandoZ(ESCADA[i - 1] - 0.3), ate = i === ESCADA.length - 1 ? T_PAP_SAI + 0.16 : quandoZ(d - 0.3);
  return presa(cam, folha(<Conta />, PP.dw, PP.dh, d, { from: de, to: ate }), papPath);
}).filter((L) => (L.from ?? 0) < (L.to ?? 1e9));
// a vidraça mostra a rua (sem gente): acende no mergulho
const T_JAN = T_MERG + 0.1;
const janela: Layer = { ...janelaL(RUA, [], JAN_C[0], JAN_C[1], D_J, JAN_HP, JAN_A, { moldura: "nenhuma" }), from: T_JAN,
  mv: (tt) => ({ o: outC(lin(tt, T_JAN, T_FIMM - 0.02)) }) };

// luz da janela (faixas que descem do alto), poeira na luz (min2)
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen", opacity: clamp((NOW - A3 - 0.2) / 0.6) * (1 - lin(NOW, T_MERG - 0.1, T_MERG + 0.05)) }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: w * (0.18 + i * 0.16), top: -h * 0.05, width: w * (0.07 + 0.03 * (i % 2)), height: h * 1.2,
          transform: `rotate(${-16 - i * 2}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.02}px)`, opacity: 0.5 + 0.12 * Math.sin(NOW * 1.1 + i * 1.7),
          background: "linear-gradient(rgba(255,222,160,.7), rgba(255,205,140,.25) 60%, rgba(255,200,130,0))" }} />
      ))}
    </div>
  );
};
const luz = H((w, h) => <Luz w={w} h={h} />, 40, -300, 7.2, 481, 556, { sharp: true, to: T_MERG + 0.05 });

// fatias: nítidas no quadro 0 (o visor do capítulo 2 mostra a pintura nítida), depois com profundidade de campo
const fundo: Layer[] = [
  ...nitido(fatias(COZ)).map((l) => ({ ...l, to: A3 + 0.35, mv: () => ({ o: 1 }) })),
  ...fatias(COZ).map((l) => ({ ...l, from: A3 + 0.1, mv: (tt: number) => ({ o: clamp(lin(tt, A3 + 0.12, A3 + 0.34)) }) })),
];
// foco em J; no mergulho passa para a janela (a rua chega nítida)
const foco = (tt: number) => DP + (40 - DP) * outC(lin(tt, T_MERG, T_FIMM));

const shot: Shot = {
  a: A3, b: B3, fade: 0, hits: [T_IGUAL], cam, focus: foco,
  layers: [FONT, ...fundo, luz, ...poeira(16, 31, A3 + 0.2, T_MERG + 0.02),
    jLayer, cracha, cartao, ...contaL, janela,
  ],
};

export const SHOTS: Shot[] = [shot];
export const SONDA = { T_FIMM, cam, JAN_C, JAN_HP, D_J, T_MERG, B3, contaL, cracha, cartao, janela, jLayer, CR_P };
void T_COMO;
