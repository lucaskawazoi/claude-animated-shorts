import { t, fim, SEC } from "./trz-base";
// Capítulo 2 de «O 13º e o governo» (QP1812 v4, 18/12): 11,249 → 24,952 (p2 inteiro). Um plano só, no plenário (cen-plenario, frio).
// Lente: o governo tira, todo mundo perde (nenhum placar). F, o funcionário do governo, é «o governo» em pessoa.
// A · «A lei foi assinada em novembro do ano passado»: entra no quadro 0 do plenário em z = 0 (o capítulo 1 mergulha na faixa
//     que mostra isso), ninguém nos primeiros 0,3 s. Em «lei» o papel por código «LEI» pula no alto; F entra pela direita;
//     em «novembro» F bate o carimbo (f-carimba) e a marca vermelha «ASSINADA EM 26/11/2025» bate no papel; «do ano passado»: a
//     caneta vermelha de A circula a data.
// B · «e passou a valer em janeiro, ano de eleição. Coincidência, claro.»: o papel sai e o calendário cai («NOV 2025»); a câmera
//     sobe e F desce no quadro. «janeiro,»: a folha vira para «JAN 2026»; «ano de eleição»: a faixa «ANO DE ELEIÇÃO» acende e
//     F comemora (f-comemora); «Coincidência,» (impacto); «claro.»: o carimbo «COINCIDÊNCIA?» bate e fica parado na pausa.
// C · «E repara no que veio no mesmo pacote: imposto novo de dez por cento no lucro que a empresa paga pro dono, acima de
//     cinquenta mil por mês.»: F (f-entrega) estende um presente com laço (visto de cima); a câmera chega perto. «pacote:» a
//     tampa voa, sai luz e o cartão pula para o alto: «IMPOSTO» → «NOVO» → «10%» → «NO LUCRO» → «PAGO AO DONO» → «ACIMA DE
//     R$ 50 MIL/MÊS» (uma linha por palavra; a caneta sublinha o R$ 50 MIL). O fundo da caixa acende e mostra a rua.
//     Saída: o cartão sobe e a câmera mergulha na caixa aberta (b − 0,45 s), cujo fundo é a cen-rua-bairro como o capítulo 3 a
//     abre (z = 0, sem gente): no instante 24,952 o fundo enche o quadro.
// Impacto: «Coincidência,». Brasão do painel coberto por uma placa de madeira lisa (nenhum símbolo real).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, Wc, fatias, nitido, FONT, useNow, lin, DIM, asp } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mvW, Doc, Hw } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A = SEC.p2.start, B = SEC.p2.end;
const T_LEI = t("p2", "lei"), F_ASSIN = fim("p2", "assinada"), T_NOV = t("p2", "novembro"), T_DO = t("p2", "do");
const T_PASSOU = t("p2", "passou"), T_JAN = t("p2", "janeiro,"), T_ANO = t("p2", "ano", 2), T_ELEI = t("p2", "eleição.");
const T_COINC = t("p2", "Coincidência,"), F_CLARO = fim("p2", "claro."), T_REPARA = t("p2", "repara"), T_VEIO = t("p2", "veio");
const T_PACOTE = t("p2", "pacote:"), T_NOVO = t("p2", "novo"), T_DEZ = t("p2", "dez"), T_LUCRO = t("p2", "lucro");
const T_PAGA = t("p2", "paga"), T_ACIMA = t("p2", "Acima"), T_CINQ = t("p2", "cinquenta");
const HITS = [T_COINC];
const T_MERG = B - 0.45, T_FIM_M = B - 0.02;   // o mergulho termina no último quadro do capítulo

// =====================================================================================================================
// cena, profundidades e utilitários (de dec2.tsx / dec3.tsx)
// =====================================================================================================================
const PLE = cena("cen-plenario", [40, 38.73, 18.94, 9.07, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);   // quadro 0 do capítulo 3
const D_F = 9.05, D_B = 9.0, D_P = 5.5;   // F (pisa na fatia p3, d = 9,07); o presente; papéis presos à tela
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const io = (p: number) => { const x = clamp(p); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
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
// camada presa à tela: path dá o centro (x, y) e a altura h em px do quadro, girada rot, opacidade o
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });
// poeira fria com entrada e saída (a do motor não sai: no fim do mergulho ela passaria rente à lente)
const poeira = (n: number, seed: number, a: number, b: number, cor = "205,228,255", ds = [7, 11, 17]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 6, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.85), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.3 + 0.6 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// pulo de entrada (0 → 1,12 → 1)
const pulo = (tt: number, t0: number) => { const a = tt - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
// surge com pulo e sai encolhendo no lugar (nada anda para a borda)
const caminhoSome = (x: number, y: number, h: number, a: number, b: number, rot = 0) => (tt: number) => {
  const e = pulo(tt, a), q = Math.pow(lin(tt, b, b + 0.24), 2);
  return { x, y: y + q * 30, h: h * Math.max(0.001, e * (1 - 0.85 * q)), rot: rot - q * 8, o: tt < a ? 0 : 1 - lin(tt, b + 0.14, b + 0.24) };
};

// =====================================================================================================================
// papéis e peças por código
// =====================================================================================================================
const TINTA = "#1c1a17", AZUL = "#2b5f8a", VERMELHO = "#b3261e", CARIMBO = "#c81e1e";
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.55)", color: TINTA, position: "relative", overflow: "visible" };
const Pilula: React.FC<{ txt: string; bg: string; fs: number; cor?: string }> = ({ txt, bg, fs, cor = "#fff" }) => (
  <div style={{ ...BALOO, display: "inline-block", background: bg, color: cor, borderRadius: 999, padding: `${fs * 0.12}px ${fs * 0.5}px 0`, fontSize: fs, lineHeight: 1.15, whiteSpace: "nowrap" }}>{txt}</div>
);
const centro = (top: number, el: React.ReactNode, s = 1) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}><div style={{ transform: `scale(${s})` }}>{el}</div></div>
);
// marca de carimbo que bate em t0: cresce e assenta em 0,12 s e treme 2 quadros (dec3); tinta = multiply (só sobre papel)
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor?: string; rot?: number; fundo?: string; tinta?: boolean }> = ({ txt, t0, fs, cor = CARIMBO, rot = -8, fundo, tinta = true }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px 0`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,0)", mixBlendMode: tinta ? "multiply" : "normal", boxShadow: tinta ? undefined : "0 10px 26px rgba(0,0,0,.5)" }}>{txt}</div>
  );
};

// a mão de quem narra (A) com a caneta vermelha: a ponta da caneta em (x, y)
const Mao: React.FC<{ x: number; y: number; o?: number; k?: number }> = ({ x, y, o = 1, k = 1 }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    <g transform={`translate(${x} ${y}) scale(${k} ${k}) rotate(28)`}>
      <rect x={-64} y={-262} width={86} height={104} rx={16} fill="#2f4a6a" stroke="#16202c" strokeWidth={5} transform="rotate(-10)" />
      <polygon points="-9,-24 9,-24 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      <rect x={-11} y={-178} width={22} height={156} rx={6} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
      <rect x={-11} y={-178} width={22} height={28} rx={5} fill="#8a1010" />
      <path d="M -10 -62 C -58 -66, -82 -112, -66 -152 C -50 -190, 16 -192, 32 -154 C 44 -122, 32 -84, 12 -66 Z" fill="#f2c7a0" stroke="#3a2418" strokeWidth={5} />
      <path d="M 12 -66 C 22 -56, 18 -36, 6 -34 C -4 -33, -9 -46, -7 -60" fill="#f2c7a0" stroke="#3a2418" strokeWidth={5} />
      <path d="M -44 -146 C -24 -128, 8 -128, 26 -138" fill="none" stroke="#3a2418" strokeWidth={4} opacity={0.55} />
    </g>
  </svg>
);
// traço da caneta (polilinha) de t0 a t0 + dur; a mão chega 0,25 s antes, segue a ponta e sai depois
const Traco: React.FC<{ pts: V2[]; t0: number; dur: number; esp?: number; cor?: string; mk?: number; semMao?: boolean }> = ({ pts, t0, dur, esp = 12, cor = "#d11a1a", mk = 0.9, semMao = false }) => {
  const NOW = useNow();
  if (NOW < t0 - 0.25) return null;
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const L = segs.reduce((a, b) => a + b, 0), p = io((NOW - t0) / dur);
  let resto = p * L, cur: V2 = pts[0];
  for (let i = 0; i < segs.length; i++) {
    if (resto <= segs[i]) { const u = segs[i] ? resto / segs[i] : 0; cur = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; break; }
    resto -= segs[i]; cur = pts[i + 1];
  }
  const chega = 1 - outC(clamp((NOW - (t0 - 0.25)) / 0.25)), sai = clamp((NOW - t0 - dur - 0.12) / 0.3);
  const d = "M " + pts.map((q) => `${q[0]} ${q[1]}`).join(" L ");
  return (
    <>
      <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p > 0 ? <path d={d} fill="none" stroke={cor} strokeWidth={esp} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${p * L} ${L + 20}`} /> : null}
      </svg>
      {sai < 1 && !semMao ? <Mao x={cur[0] + 260 * chega + 220 * sai} y={cur[1] + 320 * chega + 280 * sai} o={1 - sai} k={mk} /> : null}
    </>
  );
};
const elipse = (cx: number, cy: number, rx: number, ry: number, n = 40, a0 = -110, volta = 1.12): V2[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (i / n) * 360 * volta) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as V2; });

// ---------- A: o papel da lei (sem brasão), carimbado em «novembro» ----------
const LEI = { dw: 680, dh: 440 }, T_LEI_IN = T_LEI - 0.02, T_LEI_SAI = T_PASSOU - 0.1, T_MARCA = T_NOV - 0.02;
const PapelLei: React.FC = () => (
  <div style={{ ...CARTAO, width: LEI.dw, height: LEI.dh, borderRadius: 10, border: `5px solid ${TINTA}`, background: "linear-gradient(#fffef8, #f1ecdd)" }}>
    {centro(18, <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: 18, paddingLeft: 18 }}>LEI</div>)}
    <div style={{ position: "absolute", left: 60, right: 60, top: 140, height: 5, background: TINTA, opacity: 0.8 }} />
    {[170, 200, 230].map((y, i) => <div key={i} style={{ position: "absolute", left: 60, width: [560, 480, 520][i], top: y, height: 12, borderRadius: 6, background: "#cbc4b2" }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 262, display: "flex", justifyContent: "center" }}>
      <Marca t0={T_MARCA} fs={94} rot={-5} txt={<><div style={{ fontSize: 50, lineHeight: 1.05 }}>ASSINADA EM</div><div style={{ lineHeight: 1.0 }}>26/11/2025</div></>} />
    </div>
    <Traco pts={elipse(340, 352, 330, 108, 40, 10)} t0={T_DO + 0.1} dur={0.5} esp={11} mk={0.62} semMao />
  </div>
);

// ---------- B: o calendário (obj-calendario, 845 × 1187): «NOV 2025» vira «JAN 2026» em «janeiro,» ----------
const CAL = { dw: 330, dh: 463 }, T_CAL = T_PASSOU - 0.05, T_CAL_SAI = T_REPARA + 0.02, T_FLIP = T_JAN - 0.02;
const Folha: React.FC<{ mes: string; ano: string }> = ({ mes, ano }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fbf6ea", borderRadius: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...BALOO, color: TINTA }}>
    <div style={{ fontSize: 116, lineHeight: 0.95, color: "#c81e1e" }}>{mes}</div>
    <div style={{ fontSize: 92, lineHeight: 0.95 }}>{ano}</div>
  </div>
);
const Calendario: React.FC = () => {
  const NOW = useNow(), ang = 105 * io(lin(NOW, T_FLIP, T_FLIP + 0.26)), virou = NOW >= T_FLIP + 0.13;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh }}>
      <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: CAL.dw, height: CAL.dh, filter: "drop-shadow(0 12px 14px rgba(0,0,0,.5))" }} />
      <div style={{ position: "absolute", left: 24, top: 111, width: 282, height: 37, display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 30, lineHeight: 1, color: "#fff", letterSpacing: 3, paddingTop: 4 }}>{virou ? "VALE" : "ASSINADA"}</div>
      <div style={{ position: "absolute", left: 14, top: 156, width: 301, height: 293 }}><Folha mes="JAN" ano="2026" /></div>
      {ang < 90 ? (
        <div style={{ position: "absolute", left: 14, top: 156, width: 301, height: 293, transformOrigin: "50% 0", transform: `perspective(700px) rotateX(${ang}deg)`, boxShadow: ang > 1 ? "0 10px 20px rgba(0,0,0,.35)" : undefined }}>
          <Folha mes="NOV" ano="2025" />
        </div>
      ) : null}
    </div>
  );
};
// a faixa «ANO DE ELEIÇÃO» que acende (pisca duas vezes e fica)
const FX = { dw: 660, dh: 120 }, T_ACENDE = T_ANO + 0.04;
const Faixa: React.FC = () => {
  const NOW = useNow(), a = NOW - T_ACENDE;
  const on = a < 0 ? 0 : a < 0.05 ? 1 : a < 0.1 ? 0.15 : a < 0.14 ? 1 : a < 0.17 ? 0.3 : 1;
  return (
    <div style={{ width: FX.dw, height: FX.dh, boxSizing: "border-box", borderRadius: 18, border: `6px solid ${on > 0.5 ? "#ffe680" : "#3a3f48"}`, background: on > 0.5 ? "#1d2430" : "#12161d",
      display: "flex", alignItems: "center", justifyContent: "center", boxShadow: on > 0.5 ? "0 0 36px rgba(255,214,74,.75), 0 12px 26px rgba(0,0,0,.6)" : "0 12px 26px rgba(0,0,0,.6)" }}>
      <div style={{ ...BALOO, fontSize: 76, lineHeight: 1, paddingTop: 8, whiteSpace: "nowrap", color: on > 0.5 ? "#ffd84a" : "#3c424c",
        textShadow: on > 0.5 ? "0 0 18px rgba(255,214,74,.9), 0 0 4px #fff3b0" : undefined }}>ANO DE ELEIÇÃO</div>
    </div>
  );
};

// ---------- C: o cartão que sai do pacote ----------
const CT = { dw: 700, dh: 650 }, T_CT = T_PACOTE + 0.08, T_CT_SAI = T_MERG - 0.02;
const CartaoImposto: React.FC = () => {
  const NOW = useNow(), nv = pulo(NOW, T_NOVO - 0.02), dz = pulo(NOW, T_DEZ - 0.03), lu = pulo(NOW, T_LUCRO - 0.03), pg = pulo(NOW, T_PAGA - 0.03), ac = pulo(NOW, T_ACIMA - 0.03);
  return (
    <div style={{ ...CARTAO, width: CT.dw, height: CT.dh }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <div style={{ fontSize: 84, lineHeight: 1, paddingTop: 8, whiteSpace: "nowrap" }}>IMPOSTO</div>
        <div style={{ transform: `scale(${nv}) rotate(-4deg)`, opacity: nv > 0 ? 1 : 0 }}><Pilula txt="NOVO" bg={VERMELHO} fs={62} /></div>
      </div>
      {dz > 0 ? centro(112, <div style={{ fontSize: 196, lineHeight: 1, color: VERMELHO, whiteSpace: "nowrap" }}>10%</div>, dz) : null}
      {lu > 0 ? centro(316, <div style={{ fontSize: 72, lineHeight: 1, whiteSpace: "nowrap" }}>NO LUCRO</div>, lu) : null}
      {pg > 0 ? centro(394, <Pilula txt="PAGO AO DONO" bg={AZUL} fs={60} />, pg) : null}
      <div style={{ position: "absolute", left: 50, right: 50, top: 484, height: 4, background: TINTA, opacity: ac > 0 ? 0.35 : 0 }} />
      {ac > 0 ? centro(496, <div style={{ fontSize: 44, lineHeight: 1, color: "#5b5446", whiteSpace: "nowrap" }}>ACIMA DE</div>, ac) : null}
      {ac > 0 ? centro(540, <div style={{ fontSize: 84, lineHeight: 1, whiteSpace: "nowrap" }}>R$ 50 MIL/MÊS</div>, ac) : null}
      <Traco pts={[[86, 628], [350, 624], [614, 629]]} t0={T_CINQ + 0.02} dur={0.4} esp={11} mk={0.62} semMao />
    </div>
  );
};

// ---------- o presente (visto de cima): tampa com laço; aberto, o fundo é a rua (portal para o capítulo 3) ----------
// Desenho BX.dw × BX.dh; o fundo (FUN) é a Janela da cen-rua-bairro: no fim do mergulhoJanela o fundo tem 1920 px de altura
// e mostra a rua em z = 0, centrada (o quadro 0 do capítulo 3). A pintura (2400 × 1600 nessa escala) é mais estreita que o
// fundo (≈ 2330 px): os lados do fundo levam uma cópia borrada da rua, que no corte já está fora do quadro.
const BX = { dw: 380, dh: 440 }, FUN = { x: 70, y: 55, w: 240, h: 310 };   // fundo 240 × 310 (0,77): a rua (0,83) cobre-o inteiro
// a rua no fundo na mesma escala da Janela (camadas.tsx): o fundo com FUN.h de altura mostra o quadro 0 do capítulo 3; a área
// pintada passa SOB px de desenho além do fundo (no último quadro a borda vermelha da parede aparecia ≈ 5 px no alto)
const KR = (FUN.h * RUA.h) / (2 * FRAME.H2) / RUA.H, SOB = 3;
const T_BX = T_REPARA - 0.02, T_ABRE = T_PACOTE - 0.02, T_RUA = T_MERG - 0.55;
const Presente: React.FC = () => {
  const NOW = useNow(), a = NOW - T_ABRE;
  const rua = clamp((NOW - T_RUA) / 0.5), luz = a < 0 ? 0 : clamp(a / 0.12) * (1 - 0.55 * lin(NOW, T_ABRE + 0.4, T_ABRE + 1.2));
  const vo = a < 0 ? 0 : outC(clamp(a / 0.4));
  const { dw, dh } = BX, X0 = FUN.x, Y0 = FUN.y, X1 = FUN.x + FUN.w, Y1 = FUN.y + FUN.h, cx = dw / 2, cy = (Y0 + Y1) / 2, e = 14;
  const fita = (x: number, y: number, w: number, h: number) => <rect x={x} y={y} width={w} height={h} fill="#e8b93a" stroke="#6a4a08" strokeWidth={2} />;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: "#c4202a", border: "5px solid #4a080c", boxSizing: "border-box", boxShadow: "0 18px 30px rgba(0,0,0,.55)" }} />
      <svg width={dw} height={dh} style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points={`${e},${e} ${dw - e},${e} ${X1},${Y0} ${X0},${Y0}`} fill="#7c0f16" />
        <polygon points={`${e},${e} ${X0},${Y0} ${X0},${Y1} ${e},${dh - e}`} fill="#9a141d" />
        <polygon points={`${dw - e},${e} ${dw - e},${dh - e} ${X1},${Y1} ${X1},${Y0}`} fill="#6c0c12" />
        <polygon points={`${X0},${Y1} ${X1},${Y1} ${dw - e},${dh - e} ${e},${dh - e}`} fill="#b01a24" />
        {fita(cx - 22, 0, 44, 18)}{fita(cx - 22, dh - 18, 44, 18)}{fita(0, cy - 22, 18, 44)}{fita(dw - 18, cy - 22, 18, 44)}
      </svg>
      <div style={{ position: "absolute", left: X0 - SOB, top: Y0 - SOB, width: FUN.w + 2 * SOB, height: FUN.h + 2 * SOB, overflow: "hidden", background: "radial-gradient(circle, #ffe9a6 0, #e0a43c 55%, #7a3a10 100%)" }}>
        {rua > 0 ? <Img src={staticFile(`${FRAME.dir}${RUA.nome}.jpg`)} maxRetries={10} style={{ position: "absolute", opacity: rua, width: RUA.W * KR, height: RUA.H * KR,
          left: SOB + FUN.w / 2 - (RUA.W * KR) / 2, top: SOB + FUN.h / 2 - (RUA.H * KR) / 2 }} /> : null}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle, rgba(255,246,200,${0.9 * luz * (1 - rua)}), rgba(255,220,120,0) 75%)` }} />
      </div>
      {a < 0.45 ? (
        <div style={{ position: "absolute", left: -8, top: -8, width: dw + 16, height: dh + 16, opacity: 1 - clamp((a - 0.25) / 0.2),
          transform: `translate(${620 * vo}px, ${-140 * vo}px) rotate(${38 * vo}deg)`, transformOrigin: "50% 50%" }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 14, background: "linear-gradient(135deg, #e0333d, #b81b25)", border: "5px solid #4a080c", boxSizing: "border-box", boxShadow: "0 16px 28px rgba(0,0,0,.55)" }} />
          <div style={{ position: "absolute", left: cx + 8 - 25, top: 0, width: 50, height: dh + 16, background: "linear-gradient(90deg, #b8860b, #f5d56a, #b8860b)" }} />
          <div style={{ position: "absolute", left: 0, top: cy + 8 - 25, width: dw + 16, height: 50, background: "linear-gradient(#b8860b, #f5d56a, #b8860b)" }} />
          <svg width={dw + 16} height={dh + 16} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={`translate(${cx + 8 - 238} ${cy + 8 - 210})`}>
              <path d="M 238 208 C 160 120, 110 170, 150 222 C 175 254, 220 230, 238 208 Z" fill="#f2c84a" stroke="#6a4a08" strokeWidth={5} />
              <path d="M 238 208 C 316 120, 366 170, 326 222 C 301 254, 256 230, 238 208 Z" fill="#f2c84a" stroke="#6a4a08" strokeWidth={5} />
              <path d="M 230 214 L 190 300 L 214 292 L 226 318 Z" fill="#e0ad2c" stroke="#6a4a08" strokeWidth={4} />
              <path d="M 246 214 L 286 300 L 262 292 L 250 318 Z" fill="#e0ad2c" stroke="#6a4a08" strokeWidth={4} />
              <circle cx={238} cy={210} r={24} fill="#f5d56a" stroke="#6a4a08" strokeWidth={5} />
            </g>
          </svg>
        </div>
      ) : null}
      {luz > 0.02 ? (
        <svg width={dw} height={dh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: luz * (1 - rua), mixBlendMode: "screen" }}>
          {Array.from({ length: 14 }, (_, i) => {
            const ang = (i / 14) * Math.PI * 2 + 0.2, r0 = 120, r1 = 260 + 200 * vo + 60 * r01(i, 4);
            return <path key={i} d={`M ${cx + Math.cos(ang - 0.05) * r0} ${cy + Math.sin(ang - 0.05) * r0} L ${cx + Math.cos(ang) * r1} ${cy + Math.sin(ang) * r1} L ${cx + Math.cos(ang + 0.05) * r0} ${cy + Math.sin(ang + 0.05) * r0} Z`}
              fill="rgba(255,236,170,.85)" />;
          })}
        </svg>
      ) : null}
    </div>
  );
};

// placa de madeira lisa sobre o brasão do painel da mesa (nenhum símbolo real na tela)
const Tampa: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 4, background: "repeating-linear-gradient(90deg, #121014 0, #121014 5px, #19151a 5px, #19151a 9px)" }} />
);

// =====================================================================================================================
// gente: F, o funcionário do governo (pisa no corredor, fatia p3); entra pela direita depois de 0,3 s
// =====================================================================================================================
const F_X = 560, F_Y = 1140, F_PH = 500;
const T_F_ENTRA = A + 0.32, T_F_CHEGA = T_F_ENTRA + 0.5;
const F_POSES: Pose = [[0, "f-linha"], [T_MARCA - 0.04, "f-carimba"], [T_DO + 0.05, "f-linha"], [T_ELEI, "f-comemora"], [T_BX, "f-entrega"]];
const fAnda = (tt: number): Mv => {
  const andando = tt > T_F_ENTRA && tt < T_F_CHEGA;
  const hop = (t0: number, h: number) => (tt > t0 && tt < t0 + 0.4 ? -Math.sin(Math.PI * lin(tt, t0, t0 + 0.4)) * h : 0);
  return { dx: 620 * (1 - outC(lin(tt, T_F_ENTRA, T_F_CHEGA))), dy: (andando ? -Math.abs(Math.sin((tt - T_F_ENTRA) * 12)) * 16 : 0) + hop(T_ELEI, 40) + hop(T_COINC, 22),
    rot: andando ? 2.5 * Math.sin((tt - T_F_ENTRA) * 12) : 0 };
};
const fLayer = gente(PLE, F_POSES, F_X, F_Y, D_F, F_PH, { from: T_F_ENTRA, anda: fAnda });
const FW = Wc(PLE, F_X, F_Y, D_F), FH = pw(PLE, F_PH, D_F);   // pé de F e altura dele, em mundo

// =====================================================================================================================
// câmera: estações em que F tem o topo da cabeça na altura `topo` do quadro, com a câmera em z
// =====================================================================================================================
const est = (tt: number, z: number, topo: number, cx = 50, e: Key[5] = "io"): Key => K(tt, [cx, FW[1] - FH - ((topo - FRAME.H2) * (D_F - z)) / F], z, 0, e);
const cam: Key[] = [
  K(A, [0, 0], 0, 0),
  K(T_LEI + 0.01, [0, 0], 0, 0, "l"),        // quadro 0 parado (o mesmo da faixa do capítulo 1)
  est(F_ASSIN, 0.8, 700),                    // «A lei foi assinada»: anda até F e o papel
  est(T_DO - 0.05, 0.84, 698, 50, "l"),
  est(T_PASSOU - 0.15, 1.2, 690),            // «do ano passado»: chega perto
  est(T_JAN - 0.1, 1.5, 930),                // «passou a valer»: sobe; F desce no quadro, o calendário no alto
  est(T_COINC - 0.06, 1.6, 935, 50, "l"),
  est(F_CLARO + 0.3, 1.68, 940, 50, "l"),
  est(T_REPARA, 1.7, 940, 50, "l"),
  est(T_VEIO + 0.3, 3.0, 872),               // «repara no que veio»: chega no presente
  est(T_PACOTE, 3.05, 870, 50, "l"),
  est(T_DEZ + 0.3, 3.6, 880, 30, "o"),      // «dez»: chega mais perto
  est(T_LUCRO - 0.05, 3.66, 880, 30, "l"),
  est(T_PAGA + 0.35, 3.25, 872, 70, "io"),   // «paga pro dono»: recua e anda de lado
  est(T_ACIMA - 0.02, 3.3, 872, 70, "l"),
  est(T_CINQ + 0.3, 3.6, 878, 50, "o"),      // «cinquenta»: chega de novo
  est(T_MERG, 3.7, 880, 50, "l"),
];
// o presente: na frente das mãos de F (pilha de papéis do f-entrega, centro em 47% da altura dele), parado
const BX_W = 400 / (F / (D_B - 3.0));                           // 400 px de tela na estação do presente (z = 3)
const BX_H = (BX_W * BX.dh) / BX.dw;
const cB = camAt(cam, T_PACOTE), sF = F / (D_F - cB[3]), sB = F / (D_B - cB[3]);
const maoX = FW[0] - (cabX("f-entrega") - 0.5) * FH * asp("f-entrega"), maoY = FW[1] - FH * 0.53;
const BXC: V2 = [cB[1] + ((maoX - cB[1]) * sF) / sB, cB[2] + ((maoY - cB[2]) * sF) / sB];
const FUN_C: V2 = [BXC[0] + ((FUN.x + FUN.w / 2 - BX.dw / 2) * BX_W) / BX.dw, BXC[1] + ((FUN.y + FUN.h / 2 - BX.dh / 2) * BX_H) / BX.dh];
const HP = ((FUN.h * BX_H) / BX.dh) * (F / D_B);              // altura do fundo vista com a câmera em z = 0
{
  const c0 = camAt(cam, T_MERG);
  cam.push(...mergulhoJanela(T_MERG, T_FIM_M, [c0[1], c0[2]], c0[3], FUN_C, D_B, HP, 9).slice(1));
}
const presente: Layer = Hw(<Presente />, BXC, D_B, BX_W, BX_H, BX.dw, BX.dh,
  { from: T_BX, mv: (tt) => (tt > T_BX + 1 ? {} : { s: Math.max(0.001, pulo(tt, T_BX)), rot: 6 * (1 - clamp((tt - T_BX) / 0.3)) }) });
// onde o presente está no quadro (o cartão nasce dele)
const naTelaB = (tt: number) => { const c = camAt(cam, tt), s = F / (D_B - c[3]); return { x: FRAME.W2 + (BXC[0] - c[1]) * s, y: FRAME.H2 + (BXC[1] - c[2]) * s }; };

// =====================================================================================================================
// camadas
// =====================================================================================================================
const papel = presa(cam, folha(<PapelLei />, LEI.dw, LEI.dh, D_P, { from: T_LEI_IN, to: T_LEI_SAI + 0.3 }), caminhoSome(540, 440, LEI.dh, T_LEI_IN, T_LEI_SAI, -1.5));
const CAL_H = 500, CAL_X = 540, CAL_Y = 530;
const calPath = (tt: number) => {
  const a = Math.max(0, tt - T_CAL), cai = (1 - outC(lin(tt, T_CAL, T_CAL + 0.25))) * -140, e = pulo(tt, T_CAL), q = Math.pow(lin(tt, T_CAL_SAI, T_CAL_SAI + 0.24), 2);
  return { x: CAL_X, y: CAL_Y + cai + q * 30, h: CAL_H * Math.max(0.001, e * (1 - 0.85 * q)), rot: 8 * Math.exp(-2.4 * a) * Math.sin(8 * a) - q * 8,
    o: tt < T_CAL ? 0 : 1 - lin(tt, T_CAL_SAI + 0.14, T_CAL_SAI + 0.24) };
};
const calendario = presa(cam, folha(<Calendario />, CAL.dw, CAL.dh, D_P + 0.05, { from: T_CAL, to: T_CAL_SAI + 0.3 }), calPath);
const faixa = presa(cam, folha(<Faixa />, FX.dw, FX.dh, D_P + 0.02, { from: T_CAL + 0.1, to: T_CAL_SAI + 0.3 }), caminhoSome(540, 850, FX.dh, T_CAL + 0.1, T_CAL_SAI));
const CO = { dw: 720, dh: 160 }, T_CO = F_CLARO + 0.02;
const coinc = presa(cam, folha(<div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
  <Marca t0={T_CO} fs={76} rot={-8} tinta={false} fundo="rgba(255,252,244,.93)" txt="COINCIDÊNCIA?" /></div>, CO.dw, CO.dh, D_P - 0.05, { from: T_CO, to: T_CAL_SAI + 0.3 }),
  (tt) => { const q = Math.pow(lin(tt, T_CAL_SAI, T_CAL_SAI + 0.24), 2); return { x: 540, y: 600 + q * 30, h: CO.dh * (1 - 0.85 * q), o: 1 - lin(tt, T_CAL_SAI + 0.14, T_CAL_SAI + 0.24) }; });
// o cartão: nasce no presente, pula para o alto (centro em 510) e sobe para fora no começo do mergulho
const CT_X = 540, CT_Y = 520;
const cartao = presa(cam, folha(<CartaoImposto />, CT.dw, CT.dh, D_P, { from: T_CT, to: T_CT_SAI + 0.3 }), (tt) => {
  const b0 = naTelaB(T_CT), u = outC(lin(tt, T_CT, T_CT + 0.32)), q = Math.pow(lin(tt, T_CT_SAI, T_CT_SAI + 0.24), 2);
  return { x: b0.x + (CT_X - b0.x) * u, y: b0.y + (CT_Y - b0.y) * u + q * 30, h: CT.dh * (0.12 + 0.88 * u) * Math.max(0.001, 1 - 0.85 * q),
    rot: -10 * (1 - u) - 8 * q, o: tt < T_CT ? 0 : 1 - lin(tt, T_CT_SAI + 0.14, T_CT_SAI + 0.24) };
});
// tampa lisa sobre o brasão da mesa (fatia p2, d = 18,94); desfocada como o painel
const tampa = Hw(<Tampa />, Wc(PLE, 499, 616, 18.9), 18.9, pw(PLE, 66, 18.9), pw(PLE, 64, 18.9), 66, 64, { sharp: false });

// o cenário: fatias nítidas no corte da entrada (a faixa do capítulo 1 mostra a pintura nítida), depois as de foco
const fundo: Layer[] = [
  ...nitido(fatias(PLE)).map((l) => ({ ...l, to: A + 0.35 })),
  ...fatias(PLE).map((l) => ({ ...l, from: A + 0.1, mv: (tt: number) => ({ o: clamp(lin(tt, A + 0.12, A + 0.34)) }) })),
];

const shot: Shot = {
  a: A, b: B, fade: 0, hits: HITS, cam, focus: D_F,
  layers: [FONT, ...fundo, { ...tampa, from: A + 0.1 }, ...nitido([tampa]).map((l) => ({ ...l, to: A + 0.35 })), ...poeira(14, 47, A + 0.25, T_MERG - 0.1, "205,228,255", [11, 15, 21]),
    fLayer, presente, papel, calendario, faixa, coinc, cartao,
  ],
};

export const SHOTS: Shot[] = [shot];
export const SONDA = { cam, fLayer, presente, papel, calendario, faixa, coinc, cartao, BXC, FUN_C, HP, naTelaB };
