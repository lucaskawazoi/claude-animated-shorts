import { t, fim, SEC, PALAVRAS } from "./min-base";
// Capítulo 4 de «O mínimo de 2027» (Quem Paga?, em pé, filme em camadas, 17/12; p7 regravado ≈ 15h depois do comentário do
// Lucas na Ilha): SEC.p7.start (58,438) → «E» de «E cada real…» (77,139), linhas 9a–9e do plano.
// A · a cozinha (A4 → T_AB): entra na pintura em z = 0, sem gente. J, D e G sobem de baixo e olham para a câmera; em
//     «aumento?» um «?» grande pula sobre as três; em «minha leitura» A entra pela direita com a caneta vermelha e acende
//     «OPINIÃO DO CANAL» (impacto em «leitura»). «O mínimo…»: desce a placa «PRECISA-SE · R$ 1.500 (exemplo)» com a
//     etiqueta «LEI»; em «proíbe» (impacto) o carimbo «PROIBIDO ABAIXO DE R$ 1.743». O papel some e a câmera mergulha na
//     placa: lá dentro, a rua.
// B · a rua (T_AB → T_BC): L com o currículo diante da porta da loja com «VAGA»; «TESE DO CANAL»; em «perder» (impacto)
//     a porta fecha, a plaquinha vira «FECHADO» e L baixa os ombros (l-fora). Chicote com borrão para a direita.
// C · a cozinha (T_BC → FIM4): K com a calculadora e o papel da conta (SALÁRIO 1.743 + 20% = R$ 2.091,60 / MÊS, conta
//     nossa · regra de 2026); em «pequeno empresário» entra B com o crachá «PEQUENO EMPRESÁRIO»; o total acende em «mais
//     cara» e a caneta o circula em «cem». 9e, plano aberto: «TESE DO CANAL»; em «diarista» o crachá de J vira «DIARISTA ·
//     SEM CARTEIRA»; em «vaga» a placa «VAGA» do B vira «FECHADO»; em «preço» (impacto) a etiqueta «R$ ↑» pula na mesa. A
//     janela da cozinha passa a mostrar o guichê do INSS e a câmera mergulha nela: cheia em FIM4 = 1º quadro do capítulo 5
//     (cen-reparticao-guiche em z = 0, ninguém dentro).
// Impactos: «leitura», «proíbe», «perder», «preço».
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, figP, figura, SIGN } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const A4 = SEC.p7.start;
const T_CADA = t("p7", "cada", 2);
export const FIM4 = PALAVRAS.filter((w) => w.start < T_CADA - 0.01).slice(-1)[0].start; // «E cada real…» = 77,139
const T_QUEM = t("p7", "quem"), T_AUM = t("p7", "aumento"), F_AUM = fim("p7", "aumento"), T_MINHA = t("p7", "minha"), T_LEIT = t("p7", "leitura");
const T_MINIMO = t("p7", "mínimo"), T_PROIBE = t("p7", "proíbe"), F_PROIBE = fim("p7", "proíbe"), T_JOVEM = t("p7", "jovem");
const T_PERDER = t("p7", "perder"), F_PERDER = fim("p7", "perder"), T_PRA = t("p7", "pra"), T_PATROA = t("p7", "patroa");
const T_PEQ = t("p7", "pequeno"), T_EMPR = t("p7", "empresário"), T_MAIS = t("p7", "mais"), F_CARA = fim("p7", "cara");
const T_DOM = t("p7", "doméstica"), T_QUASE = t("p7", "quase"), T_DOIS = t("p7", "dois"), T_CEM = t("p7", "cem");
const T_SE = t("p7", "se"), T_DIAR = t("p7", "diarista"), F_DIAR = fim("p7", "diarista"), T_VAGA = t("p7", "vaga");
const T_PRECO = t("p7", "preço"), T_CUSTO = t("p7", "custo");
// cortes
const T_AB = T_JOVEM;          // cozinha → rua (mergulho na placa)
const T_BC = T_PRA;            // rua → cozinha (chicote com borrão)

// =====================================================================================================================
// cenas (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // 1º quadro do capítulo 5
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
// câmera [x, y, z] para o ponto p (profundidade d) cair na fração (fx, fy) do quadro, dentro dos limites da cena
const cam = (c: Cena, p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...cabe(c, mira(p, d, z, fx, fy), z), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], dx = 0, dy = 0, dz = 0, r = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
// HTML desenhado em px do quadro (caixa centrada em fx, fy; w × h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, fx: number, fy: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, fx, fy), d, w, h, C[2], extra);

// =====================================================================================================================
// peças comuns (filtro do chicote, gente, carimbo, caneta)
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => [number, number] }> = ({ id, borrao: b }) => {
  const NOW = useNow(), [bx, by] = b(NOW);
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${Math.max(0, bx).toFixed(1)} ${Math.max(0, by).toFixed(1)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => [number, number]): Layer =>
  ({ html: <FonteFiltro id={id} borrao={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// ---------- gente (cópia do cinco4): pé no ponto (px, py) da pintura, ph px de pintura de altura; a troca de pose mantém a
// cabeça no x da âncora; anda = deslocamento em px da pintura ----------
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { anda?: (tt: number) => number; pula?: (tt: number) => number; sacode?: (tt: number) => number };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { anda, pula, sacode, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => { const hx = DIM[src].head?.[0] ?? 0.5; return -((resto.flip ? 1 - hx : hx) - 0.5) * Hh * asp(src); };
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(tt)) + (anda ? pw(c, anda(tt), d) : 0), dy: -(pula ? pw(c, pula(tt), d) : 0),
      rot: 1.1 * Math.sin(tt * 2.6 + k) + (sacode ? sacode(tt) : 0), s: 1 + 0.012 * Math.sin(tt * 5.2 + k) })),
    ...resto,
  };
};
// ponto (fx, fy) da imagem src de quem está em gente(c, …, [px, py, ph], d), em mundo (sem a respiração)
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = DIM[src].head?.[0] ?? 0.5, w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);

// carimbo (texto com moldura) que bate em `em`: cresce e assenta em 0,12 s
const Marca: React.FC<{ txt: React.ReactNode; em: number; fs: number; cor?: string; rot?: number; style?: React.CSSProperties }> = ({ txt, em: t0, fs, cor = "#c81e1e", rot = -8, style }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tremor = NOW - t0 < 0.07 ? 4 * Math.sin(NOW * 400) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.1}px ${fs * 0.2}px ${fs * 0.02}px`,
      transform: `translate(${tremor}px, 0) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: "rgba(255,250,240,.82)", ...style }}>{txt}</div>
  );
};
// círculo da caneta vermelha (elipse em px do desenho), traçado de t0 a t0 + dur, com a caneta na ponta (cópia do cinco1)
const Circulo: React.FC<{ cx: number; cy: number; rx: number; ry: number; t0: number; dur?: number; esp?: number }> = ({ cx, cy, rx, ry, t0, dur = 0.42, esp = 8 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.25);
  if (NOW < t0) return null;
  const a0 = -2.4, a = a0 + p * Math.PI * 2.15, px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a);
  const n = 48, pts = Array.from({ length: Math.max(2, Math.round(n * p)) }, (_, i) => {
    const b = a0 + (i / (n - 1)) * Math.PI * 2.15, r = 1 + 0.06 * Math.sin(b * 3);
    return `${(cx + rx * r * Math.cos(b)).toFixed(1)},${(cy + ry * r * Math.sin(b)).toFixed(1)}`;
  });
  const k = esp / 8;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <polyline points={pts.join(" ")} fill="none" stroke="#d11a1a" strokeWidth={esp} strokeLinecap="round" strokeLinejoin="round" />
      {sai < 1 ? <g transform={`translate(${px + 40 * k * sai} ${py - 120 * k * sai}) rotate(32) scale(${k})`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// pulo curto de entrada (0 → 1 com um passo de 8% acima) e saída (1 → 0) de uma peça
const pulo = (NOW: number, t0: number, t1 = 1e9) => {
  const u = clamp((NOW - t0) / 0.18), v = clamp((NOW - t1) / 0.18);
  return { s: (0.55 + 0.45 * outC(u) + 0.1 * Math.sin(Math.PI * u)) * (1 - 0.6 * v), o: clamp(u * 3) * (1 - v) };
};
const CARTAO: React.CSSProperties = { ...BALOO, background: "linear-gradient(#ffffff, #f3efe4)", border: "6px solid #1c1a17", borderRadius: 18, color: "#1c1a17",
  boxShadow: "0 16px 34px rgba(0,0,0,.45)", textAlign: "center", whiteSpace: "nowrap", boxSizing: "border-box" };

// =====================================================================================================================

// etiqueta que fica parada no quadro (fx, fy) enquanto a câmera anda: compensa posição e avanço da câmera (d = 5,5, na
// frente de tudo; só em trecho com a câmera abaixo de z ≈ 4)
const D_HUD = 5.5;
const hud = (el: React.ReactNode, keys: Key[], fx: number, fy: number, w: number, h: number, extra: Partial<Layer> = {}): Layer => {
  const ox = (fx - 0.5) * 2 * FRAME.W2, oy = (fy - 0.5) * 2 * FRAME.H2;
  return { html: el, w, h, x: 0, y: 0, d: D_HUD, sharp: true, ...extra,
    mv: (tt) => { const c = camAt(keys, tt), z = c[3]; return { dx: (c[1] * F + ox * (D_HUD - z)) / D_HUD, dy: (c[2] * F + oy * (D_HUD - z)) / D_HUD, s: (D_HUD - z) / D_HUD }; } };
};
// etiqueta pequena (OPINIÃO DO CANAL, TESE DO CANAL)
const Etiq: React.FC<{ txt: string; em: number; ate?: number; cor?: string }> = ({ txt, em, ate = 1e9, cor = "#1c1a17" }) => {
  const NOW = useNow(), p = pulo(NOW, em, ate);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...BALOO, fontSize: 42, lineHeight: 1, color: "#fff", background: cor, borderRadius: 34, padding: "12px 26px 6px", border: "5px solid #fff",
        boxShadow: "0 6px 14px rgba(0,0,0,.45)", transform: `scale(${p.s})`, opacity: p.o, whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// crachá (clipe + cartão com faixa colorida); `troca` = [tempo, texto novo, cor nova]
const Cracha2: React.FC<{ txt: React.ReactNode; em: number; fs?: number; faixa?: string; troca?: [number, React.ReactNode, string] }> = ({ txt, em, fs = 46, faixa = "#2f6fb3", troca }) => {
  const NOW = useNow(), u = outC(clamp((NOW - em) / 0.14));
  if (NOW < em) return null;
  const virou = troca && NOW >= troca[0], g = troca ? clamp((NOW - troca[0]) / 0.16) : 0, flip = troca && NOW > troca[0] - 0.08 && NOW < troca[0] + 0.08;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", transform: `scale(${0.4 + 0.6 * u}) rotate(${-4 + 3 * Math.sin(NOW * 2.3)}deg) scaleX(${flip ? 0.15 : 1})`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", left: "44%", top: 0, width: "12%", height: "14%", background: "#8a8f96", borderRadius: 6, border: "3px solid #2a2f36" }} />
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: "10%", bottom: 0, fontSize: fs, lineHeight: 1.05, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", borderTop: `20px solid ${virou ? troca![2] : faixa}`, borderRadius: 12, transform: virou && g < 1 ? `scale(${1 + 0.12 * (1 - g)})` : undefined }}>
        {virou ? troca![1] : txt}</div>
    </div>
  );
};
// placa pendurada «VAGA» → «FECHADO» (projeto 320 × 200)
const PlaquinhaVaga: React.FC<{ em: number; vira: number }> = ({ em, vira }) => {
  const NOW = useNow(), a = Math.max(0, NOW - em), desce = (1 - outC(lin(NOW, em, em + 0.3))) * -500;
  const g = lin(NOW, vira, vira + 0.22), ang = 180 * outC(g), verso = ang > 90, rot = 8 * Math.exp(-2.6 * a) * Math.sin(8.5 * a) + (g > 0 && g < 1 ? 6 * Math.sin(g * 9) : 0);
  if (NOW < em) return null;
  return (
    <div style={{ width: 320, height: 200, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0", perspective: 900 }}>
      <svg width={320} height={200} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={90} y1={-400} x2={110} y2={40} stroke="#9a7a3a" strokeWidth={6} strokeDasharray="11 6" />
        <line x1={230} y1={-400} x2={210} y2={40} stroke="#9a7a3a" strokeWidth={6} strokeDasharray="11 6" />
      </svg>
      <div style={{ position: "absolute", left: 10, top: 34, width: 300, height: 150, transform: `rotateX(${ang}deg)`, background: verso ? "#fbe9e6" : "#eaf7ee",
        border: `8px solid ${verso ? "#b3121b" : "#1f6a3a"}`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 18px rgba(0,0,0,.4)" }}>
        <div style={{ ...BALOO, transform: verso ? "scaleY(-1)" : undefined, fontSize: verso ? 60 : 92, lineHeight: 1, color: verso ? "#b3121b" : "#1f6a3a", paddingTop: 8 }}>
          {verso ? "FECHADO" : "VAGA"}</div>
      </div>
    </div>
  );
};

// =====================================================================================================================
// A · a cozinha: J, D e G; o «?»; A e «OPINIÃO DO CANAL»; a placa «PRECISA-SE» (A4 → T_AB)
// =====================================================================================================================
const D = 9.49;
const subir = (t0: number) => (tt: number) => -900 * (1 - outC(lin(tt, t0, t0 + 0.32)));
const T_3 = A4 + 0.32;
const J_A: P3 = [300, 1170, 700], D_A: P3 = [490, 1170, 700], G_A: P3 = [680, 1170, 700], A_A: P3 = [840, 1185, 725];
const JA = gente(COZ, [[0, "j-ref"]], J_A, D, { from: T_3, pula: subir(T_3) });
const DA = gente(COZ, [[0, "d-cartao"]], D_A, D, { from: T_3 + 0.08, pula: subir(T_3 + 0.08) });
const GA = gente(COZ, [[0, "g-esmalte"]], G_A, D, { from: T_3 + 0.16, pula: subir(T_3 + 0.16) });
const T_AIN = T_MINHA - 0.12;
const AA = gente(COZ, [[0, "a-aponta"]], A_A, D - 0.01, { from: T_AIN, anda: (tt) => 420 * (1 - outC(lin(tt, T_AIN, T_AIN + 0.45))), pula: passo(T_AIN, T_AIN + 0.45) });
const C3G: C3 = cam(COZ, Wc(COZ, 495, 640, D), D, 0.55, 0.5, 0.4);       // as três
const C3A: C3 = cam(COZ, Wc(COZ, 640, 660, D), D, 0.25, 0.5, 0.42);      // as três e A entrando
const CB: C3 = cam(COZ, Wc(COZ, 520, 600, D), D, 1.5, 0.5, 0.58);        // a placa no alto, as cabeças embaixo
// a placa «PRECISA-SE» (projeto 600 × 760: tábua com 40 px de moldura; papel 520 × 680 que some e mostra a rua)
const D_SN = 12.0, SN_C: V2 = ponto(CB, D_SN, 0.5, 0.29);
const T_SINAL = T_MINIMO - 0.1, T_ABRE = T_AB - 0.3, T_MERG_A = T_AB - 0.55;
const Sinal: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_SINAL);
  const desce = (1 - outC(lin(NOW, T_SINAL, T_SINAL + 0.32))) * -900;
  const rot = (7 * Math.exp(-2.6 * a) * Math.sin(8.5 * a) + (NOW > T_PROIBE && NOW < T_PROIBE + 0.1 ? 2 * Math.sin(NOW * 300) : 0)) * (1 - lin(NOW, T_MERG_A - 0.2, T_MERG_A));
  const papel = 1 - lin(NOW, T_ABRE, T_ABRE + 0.18), lei = pulo(NOW, T_SINAL + 0.35);
  return (
    <div style={{ width: 600, height: 760, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={600} height={760} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={150} y1={-900} x2={170} y2={20} stroke="#9a7a3a" strokeWidth={9} strokeDasharray="15 8" />
        <line x1={450} y1={-900} x2={430} y2={20} stroke="#9a7a3a" strokeWidth={9} strokeDasharray="15 8" />
      </svg>
      <div style={{ position: "absolute", inset: 0, border: "40px solid #7a4a22", borderRadius: 18, boxShadow: "0 18px 40px rgba(0,0,0,.5), inset 0 0 0 4px #3a2010",
        boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 40, top: 40, width: 520, height: 680, background: "#fbf8ef", opacity: papel, ...BALOO, color: "#1c1a17", textAlign: "center" }}>
        <div style={{ fontSize: 92, lineHeight: 1, marginTop: 70, color: "#1f6a3a" }}>PRECISA-SE</div>
        <div style={{ height: 6, background: "#1c1a17", margin: "26px 50px 30px", borderRadius: 3 }} />
        <div style={{ fontSize: 132, lineHeight: 1 }}>R$ 1.500</div>
        <div style={{ fontSize: 36, lineHeight: 1, color: "#6a6f6c", marginTop: 18 }}>(exemplo)</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}>
          <Marca txt={<>PROIBIDO ABAIXO<br />DE R$ 1.743</>} em={T_PROIBE} fs={64} rot={-9} style={{ background: "rgba(255,250,240,.92)" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: -10, top: -30, transform: `scale(${lei.s}) rotate(-8deg)`, opacity: lei.o * papel }}>
        <div style={{ ...BALOO, fontSize: 46, lineHeight: 1, color: "#fff", background: "#1c1a17", borderRadius: 30, padding: "12px 26px 6px", border: "5px solid #fff" }}>LEI</div>
      </div>
    </div>
  );
};
const SINAL = Hz(<Sinal />, SN_C, D_SN - 0.02, 600, 760, CB[2], { from: T_SINAL - 0.01 });
// lá dentro, a rua: L com o currículo diante da loja (a mesma do plano B, em px da pintura)
const D_L = 10.63, L_F = figP(RUA, "l-curriculo", 610, 1090, D_L, 560);
const LJ = { px: 330, py: 905, w: 300, h: 520 }, D_LJ = 19.2;
const Loja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), fecha = outC(lin(NOW, T_PERDER, T_PERDER + 0.2));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 860, transform: `scale(${w / 500}, ${h / 860})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 0, top: 60, width: 500, height: 800, background: "linear-gradient(#e9d6a8, #d8c08c)", border: "6px solid #6a4a22", boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: -20, top: 40, width: 540, height: 110, background: "repeating-linear-gradient(90deg, #c0392b 0 54px, #f6efe2 54px 108px)",
          borderRadius: "10px 10px 30px 30px", boxShadow: "0 10px 14px rgba(0,0,0,.35)" }} />
        <div style={{ position: "absolute", left: 90, top: 230, width: 320, height: 630, background: "#2a1a0e", border: "12px solid #5a3414", boxSizing: "border-box" }} />
        {/* a folha da porta: aberta (estreita, de lado) → fechada em «perder» */}
        <div style={{ position: "absolute", left: 102, top: 242, width: 296 * (0.18 + 0.82 * fecha), height: 606, background: "linear-gradient(90deg, #8a5a2a, #b07a3e)",
          border: "6px solid #3a2010", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: "12%", right: "12%", top: 40, height: 230, background: "rgba(170,210,235,.75)", border: "5px solid #3a2010" }} />
          <div style={{ position: "absolute", right: 22, top: 330, width: 22, height: 22, borderRadius: 11, background: "#e0b040" }} />
        </div>
        <div style={{ position: "absolute", left: 150, top: 300, width: 200, height: 0 }}>
          <div style={{ position: "absolute", left: -60, top: -40 }}><PlaquinhaVaga em={-10} vira={T_PERDER + 0.05} /></div>
        </div>
      </div>
    </div>
  );
};
const PS_HP = 680 * (D_SN - CB[2]) / D_SN; // altura do papel com a câmera em z = 0
const JAN_RUA = janelaL(RUA, [L_F], SN_C[0], SN_C[1], D_SN, PS_HP, 520 / 680, { moldura: "nenhuma", from: T_ABRE - 0.05,
  dentro: <div style={{ position: "absolute", left: LJ.px - LJ.w / 2, top: LJ.py - LJ.h, width: LJ.w, height: LJ.h }}><Loja w={LJ.w} h={LJ.h} /></div> });
const INTERROGA = tela(<Interroga />, C3G, D - 0.4, 0.5, 0.17, 240, 270, { from: T_AUM - 0.02, to: T_MINHA + 0.2 });
function Interroga() {
  const NOW = useNow(), p = pulo(NOW, T_AUM, T_MINHA - 0.1);
  return <div style={{ ...BALOO, fontSize: 250, lineHeight: 1, color: "#d11a1a", WebkitTextStroke: "14px #1c1a17", paintOrder: "stroke fill", textAlign: "center",
    transform: `scale(${p.s}) rotate(${8 * Math.sin(NOW * 5)}deg)`, opacity: p.o }}>?</div>;
}
const camA: Key[] = [
  K(A4, [0, 0], 0, 0),
  kc(T_3 + 0.5, C3G, "io"), kc(T_MINHA - 0.15, C3G, "l", 0, -6, 0.12),            // as três sobem e olham; «?»
  kc(T_LEIT + 0.05, C3A, "o"), kc(T_MINIMO - 0.05, C3A, "l", 8, 0, 0.08),         // A entra; «OPINIÃO DO CANAL»
  kc(T_MINIMO + 0.5, CB, "io"), kc(T_MERG_A, CB, "l", 0, -8, 0.25),              // a placa desce; «proíbe»
  ...mergulhoJanela(T_MERG_A + 0.01, T_AB, [CB[0], CB[1] - 8], CB[2] + 0.25, SN_C, D_SN, PS_HP),
];
const OPINIAO = hud(<Etiq txt="OPINIÃO DO CANAL" em={T_LEIT} ate={T_MINIMO + 0.1} />, camA, 0.5, 0.125, 480, 90, { from: T_LEIT - 0.01, to: T_MINIMO + 0.35 });
const sA: Shot = { a: A4, b: T_AB, fade: 0, hits: [T_LEIT, T_PROIBE], tone: "url(#c4ka)", cam: camA, focus: (tt) => (tt < T_MINIMO + 0.3 ? D : D_SN),
  atmos: { poeira: 16, seed: 58, de: A4, raios: { x: 0.34, ang: 18, forca: 0.45 } },
  layers: [filtroL("c4ka", camA, () => [0, 0]), ...fundo(COZ, A4 + 0.3), JAN_RUA, SINAL, JA, DA, GA, AA, INTERROGA, OPINIAO] };

// =====================================================================================================================
// B · a rua (T_AB → T_BC): L, a loja «VAGA»; «perder»: a porta fecha, «FECHADO», L baixa os ombros
// =====================================================================================================================
const LB = figura(L_F, T_AB, 1.7, { shadow: true, swap: [[F_PERDER + 0.02, "l-fora.png"]] });
const LJ_C = Wc(RUA, LJ.px, LJ.py - LJ.h / 2, D_LJ);
const LOJA = Hw(<Loja w={500} h={860} />, LJ_C, D_LJ, (LJ.w * 1.5625 * D_LJ) / F, (LJ.h * 1.5625 * D_LJ) / F, 500, 860);
const L_ROSTO = Wc(RUA, 610, 1090 - 560 * 0.85, D_L);
const CL: C3 = cam(RUA, [(L_ROSTO[0] + LJ_C[0] * (D_L / D_LJ)) / 2 + 20, L_ROSTO[1] + 60], D_L, 1.2, 0.5, 0.4);
const camB: Key[] = [
  K(T_AB, [0, 0], 0, 0),
  kc(T_AB + 0.55, CL, "io"), kc(T_PERDER - 0.05, CL, "l", 6, -4, 0.15),          // L e a loja
  kc(T_PERDER + 0.3, CL, "o", 0, 20, 0.55), kc(T_BC - 0.25, CL, "l", 4, 24, 0.6),   // «perder»: a porta fecha, aproxima
  K(T_BC + 0.03, cabe(RUA, [CL[0] + 640, CL[1] + 24], CL[2] + 0.6), CL[2] + 0.6, 0, "i"),                                         // chicote para a direita
];
const TESE_B = hud(<Etiq txt="TESE DO CANAL" em={T_AB + 0.3} cor="#7a1414" />, camB, 0.5, 0.125, 420, 90, { from: T_AB + 0.29, to: T_BC - 0.2 });
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, hits: [T_PERDER], tone: "url(#c4kb)", cam: camB, focus: D_L,
  atmos: { poeira: 14, seed: 64, de: T_AB, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [filtroL("c4kb", camB, (tt) => [sino(tt, T_BC - 0.25, T_BC, T_BC + 1, 46), 0]), ...fundo(RUA, T_AB + 0.3), LOJA, LB, TESE_B] };

// =====================================================================================================================
// C · a cozinha (T_BC → FIM4): K, a conta, B; as três trocas; a janela que mostra o guichê
// =====================================================================================================================
const J_C: P3 = [360, 1170, 680], K_C: P3 = [545, 1170, 690], B_C: P3 = [725, 1170, 690];
const JC = gente(COZ, [[0, "j-ref"], [T_DOM, "j-aponta"], [T_DIAR, "j-desconfia"]], J_C, D);
const KC = gente(COZ, [[0, "k-calculadora"]], K_C, D);
const T_BIN = T_PEQ - 0.1;
const BC = gente(COZ, [[0, "b-conta"]], B_C, D, { from: T_BIN, anda: (tt) => 460 * (1 - outC(lin(tt, T_BIN, T_BIN + 0.5))), pula: passo(T_BIN, T_BIN + 0.5) });
const K_ROSTO2 = naImg(COZ, "k-calculadora", K_C, D, 0.55, 0.2), B_ROSTO = naImg(COZ, "b-conta", B_C, D, 0.485, 0.134);
const CK2: C3 = cam(COZ, K_ROSTO2, D, 1.8, 0.74, 0.2);                                                 // K e a conta
const PAPEL_C = ponto(CK2, D - 0.35, 0.46, 0.46);
const CKB: C3 = cam(COZ, [0.62 * PAPEL_C[0] + 0.38 * B_ROSTO[0], (PAPEL_C[1] + B_ROSTO[1]) / 2], D, 0.4, 0.5, 0.36); // a conta, K e B
const CTR: C3 = cam(COZ, Wc(COZ, 545, 760, D), D, 0.0, 0.5, 0.5);                                     // as três e a janela
// a conta da patroa (projeto 660 × 600): o total aparece em «mais» e a caneta o circula em «cem»
const T_PAPEL = T_PATROA - 0.04, T_SAI = T_SE + 0.05;
const Conta: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_PAPEL, T_SAI), tot = clamp((NOW - T_MAIS + 0.05) / 0.3);
  return (
    <div style={{ width: 660, height: 600, position: "relative", transform: `scale(${p.s}) rotate(-2deg)`, opacity: p.o }}>
      <div style={{ ...CARTAO, position: "absolute", inset: 0, borderRadius: 10, border: "5px solid #2a221a",
        background: "repeating-linear-gradient(#fbf8ef 0 58px, #dfe7ef 58px 61px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, ...BALOO, fontSize: 66, lineHeight: 1, color: "#1c1a17", textAlign: "center" }}>SALÁRIO 1.743</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 116, ...BALOO, fontSize: 40, lineHeight: 1, color: "#3a3a3a", textAlign: "center" }}>+ 20% (INSS, SEGURO, FGTS) =</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 182, height: 6, background: "#1c1a17", borderRadius: 3 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 210, ...BALOO, fontSize: 114, lineHeight: 1, color: "#b3121b", textAlign: "center", whiteSpace: "nowrap",
        clipPath: `inset(0 ${(1 - tot) * 100}% 0 0)` }}>R$ 2.091,60</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 342, ...BALOO, fontSize: 62, lineHeight: 1, color: "#1c1a17", textAlign: "center", opacity: tot }}>POR MÊS</div>
      <Circulo cx={330} cy={266} rx={312} ry={88} t0={T_CEM + 0.02} dur={0.42} esp={9} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, fontFamily: "'Comic Sans MS', 'Segoe Print', cursive", fontSize: 40, lineHeight: 1.1, color: "#1d4fa8",
        textAlign: "center", transform: "rotate(-3deg)" }}>conta nossa · regra de 2026</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, ...BALOO, fontSize: 24, lineHeight: 1.2, color: "#6a6f6c", textAlign: "center" }}>
        INSS 8% + seguro 0,8% + FGTS 8% + 3,2% · eSocial (LC 150/2015)</div>
    </div>
  );
};
const CONTA = tela(<Conta />, CK2, D - 0.35, 0.46, 0.46, 660, 600, { from: T_PAPEL - 0.01, to: T_SAI + 0.2 });
// crachás: J («DOMÉSTICA · CARTEIRA» → «DIARISTA · SEM CARTEIRA» em «diarista»), B («PEQUENO EMPRESÁRIO»)
const segueP = (P: Layer) => (tt: number): Mv => { const v = P.mv!(tt); return { dx: v.dx, dy: v.dy }; };
const CR_J = Hz(<Cracha2 em={T_BC + 0.3} txt={<><span>DOMÉSTICA</span><span style={{ fontSize: 30 }}>COM CARTEIRA</span></>}
  troca={[T_DIAR, <><span>DIARISTA</span><span style={{ fontSize: 30, color: "#b3121b" }}>SEM CARTEIRA</span></>, "#b3121b"]} />,
  naImg(COZ, "j-ref", J_C, D, 0.5, 0.42), D - 0.02, 300, 150, CTR[2], { from: T_BC + 0.29, mv: segueP(JC) });
const CR_B = Hz(<Cracha2 em={T_EMPR} faixa="#e0a020" fs={38} txt={<><span>PEQUENO</span><span>EMPRESÁRIO</span></>} />,
  naImg(COZ, "b-conta", B_C, D, 0.3, 0.42), D - 0.02, 300, 150, CTR[2], { from: T_EMPR - 0.01, mv: segueP(BC) });
// a placa «VAGA» do B (pendurada acima dele): vira «FECHADO» em «vaga»
const VAGA = Hz(<PlaquinhaVaga em={T_SE + 0.05} vira={T_VAGA} />, naImg(COZ, "b-conta", B_C, D, -0.1, -0.12), D - 0.3, 320, 200, CTR[2], { from: T_SE + 0.04 }); // entra com o plano aberto: no plano fechado o selo do canal a cobria
// a etiqueta de preço «R$ ↑» que pula na mesa em «preço»
const Preco: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_CUSTO);
  return (
    <div style={{ width: 300, height: 170, transform: `scale(${p.s}) rotate(-8deg)`, opacity: p.o, display: "flex", alignItems: "center" }}>
      <div style={{ ...BALOO, fontSize: 112, lineHeight: 1, color: "#1c1a17", background: "#ffd84a", border: "8px solid #2a1806", borderRadius: "22px 80px 80px 22px",
        padding: "16px 50px 4px 30px", boxShadow: "0 10px 20px rgba(0,0,0,.45)", whiteSpace: "nowrap" }}>R$ <span style={{ color: "#b3121b" }}>↑</span></div>
    </div>
  );
};
const PRECO = tela(<Preco />, CTR, D - 0.4, 0.5, 0.47, 300, 170, { from: T_CUSTO - 0.01 });
// a janela da cozinha (vidro: pintura x 150–375, y 70–240, fatia p0): passa a mostrar o guichê e a câmera mergulha nela
const WIN = { px: 262, py: 155, ph: 170, a: 1.32 }, D_WIN = 39.95;
const WIN_C: V2 = Wc(COZ, WIN.px, WIN.py, D_WIN), WIN_HP = WIN.ph * (2400 / 1536);
const T_JAN = T_PRECO - 0.85, T_MERG_C = T_PRECO - 0.12;
const JAN_REP: Layer = { ...janelaL(REP, [], WIN_C[0], WIN_C[1], D_WIN, WIN_HP, WIN.a, { moldura: "nenhuma" }), from: T_JAN, mv: (tt) => ({ o: lin(tt, T_JAN, T_JAN + 0.25) }) };
const camC: Key[] = [
  K(T_BC, cabe(COZ, [CK2[0] - 620, CK2[1]], CK2[2]), CK2[2], -4), kc(T_BC + 0.32, CK2, "o"), kc(T_PEQ - 0.05, CK2, "l", -6, 4, 0.08), // K e a conta
  kc(T_PEQ + 0.4, CKB, "io"), kc(T_DOM - 0.1, CKB, "l", 8, 0, 0.1),                                            // B entra
  kc(T_QUASE - 0.1, CK2, "io", 0, 0, 0.4), kc(T_SE - 0.08, CK2, "l", -6, 4, 0.5),                               // o total, a caneta
  kc(T_SE + 0.4, CTR, "io"), kc(T_MERG_C, CTR, "l", 0, 0, 0.12),                                               // as três trocas
  ...mergulhoJanela(T_MERG_C + 0.01, FIM4 - 0.045, [CTR[0], CTR[1]], CTR[2] + 0.12, WIN_C, D_WIN, WIN_HP), // cheia nos 2 últimos quadros
];
const TESE_C = hud(<Etiq txt="TESE DO CANAL" em={T_SE + 0.05} ate={T_MERG_C} cor="#7a1414" />, camC, 0.66, 0.125, 420, 90, { from: T_SE + 0.04, to: T_MERG_C + 0.1 });
const sC: Shot = { a: T_BC, b: FIM4, fade: 0, hits: [T_PRECO], tone: "url(#c4kc)", cam: camC, focus: (tt) => (tt < T_MERG_C ? D : D_WIN),
  atmos: { poeira: 16, seed: 71, raios: { x: 0.34, ang: 18, forca: 0.45 } },
  layers: [filtroL("c4kc", camC, (tt) => [sino(tt, T_BC - 1, T_BC, T_BC + 0.3, 46), 0]), ...fatias(COZ), JAN_REP, JC, KC, BC, CONTA, CR_J, CR_B, VAGA, PRECO, TESE_C] };

export const SHOTS: Shot[] = [sA, sB, sC];
export const SONDA = { A4, T_AB, T_BC, FIM4, C3G, C3A, CB, CL, CK2, CKB, CTR, SN_C, WIN_C };
