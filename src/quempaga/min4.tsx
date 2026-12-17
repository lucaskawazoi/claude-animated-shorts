import { t, fim, SEC, PALAVRAS } from "./min-base";
// Capítulo 4 de «O mínimo de 2027» (Quem Paga?, em pé, filme em camadas, 17/12): SEC.p7.start (58,438) → «E repara:» (71,441),
// linha 9 do plano: «E quem paga o aumento da doméstica? Não é o governo. É a patroa: quase dois mil e cem por mês. O que não
// chega na doméstica, quase quinhentos reais, a lei manda pro INSS e pra um FGTS em nome dela, que ela só saca quando a lei deixa.»
// A · a cozinha (A4 → T_AB): entra na pintura em z = 0, sem gente (o portal do capítulo 3 é a cozinha vazia). J entra pela
//     esquerda em «quem»; em «aumento» ergue o holerite; em «doméstica?» um «?» vermelho pula sobre ela. «Não é o governo»: a
//     câmera vira para a porta (à direita), a placa «GOVERNO» desce pendurada e o carimbo preto «NÃO» bate nela; K, a patroa,
//     entra pela porta com a calculadora. «patroa:» (impacto): soco em K, crachá «PATROA», J aponta para ela. «quase dois mil e
//     cem por mês»: o papel da conta dela («SALÁRIO 1.743 · + 20% (INSS, SEGURO, FGTS) = R$ 2.091,60 POR MÊS», à mão «conta
//     nossa · regra de 2026»); a caneta vermelha circula o total.
// B · a cozinha, mesma câmera (T_AB → T_BC): K entrega o envelope (k-paga); a pilha «R$ 1.612» sai dele e vai às mãos de J;
//     «quase quinhentos»: as outras duas pilhas pulam do envelope, «INSS ≈ R$ 284» e «FGTS DELA ≈ R$ 195»; «a lei manda»: a
//     fresta se abre no chão entre as duas, e em «INSS» a pilha do INSS escorrega por ela; «e pra um FGTS»: o cofrinho de J
//     (com o crachá «DOMÉSTICA») aparece nas mãos dela, a pilha do FGTS entra nele e o cadeado fecha; a etiqueta diz «FGTS DELA
//     ≈ R$ 195 · SAQUE SÓ NOS CASOS DA LEI»; «que ela só»: J sacode o cofrinho e o cadeado não abre. A câmera desce e cai na
//     fresta (chicote vertical com borrão).
// C · o cofre (T_BC → FIM4), o mais escuro: a câmera chega de cima, a pilha do INSS (e só ela) cai lá dentro e bate no chão;
//     na parede do fundo, à esquerda da coluna de dinheiro, a portinhola de ferro gradeada levanta a grade e mostra o vidro do
//     guichê (cen-reparticao-guiche em z = 0, ninguém dentro): mergulhoJanela, cheia em FIM4 = 1º quadro do capítulo 5.
// O FGTS NÃO vai para o cofre: fica no cofrinho trancado nas mãos de J (conta em nome dela, que ela não mexe).
// Impacto: «patroa:» (o único do capítulo no plano).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, SIGN } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const A4 = SEC.p7.start;
const T_REPARA = t("p7", "repara");
export const FIM4 = PALAVRAS.filter((w) => w.start < T_REPARA - 0.01).slice(-1)[0].start; // «E repara:» = 71,441
const T_QUEM = t("p7", "quem"), T_AUM = t("p7", "aumento"), T_DOM = t("p7", "doméstica"), F_DOM = fim("p7", "doméstica");
const T_NAO = t("p7", "Não"), T_GOV = t("p7", "governo"), F_GOV = fim("p7", "governo");
const T_PAT = t("p7", "patroa"), T_QUASE = t("p7", "quase"), T_DOIS = t("p7", "dois"), T_CEM = t("p7", "cem"), F_MES = fim("p7", "mês");
const T_O = t("p7", "o", 3), T_CHEGA = t("p7", "chega"), T_QUASE2 = t("p7", "quase", 2), T_QUIN = t("p7", "quinhentos"), F_REAIS = fim("p7", "reais");
const T_LEI = t("p7", "lei"), T_INSS = t("p7", "INSS"), F_INSS = fim("p7", "INSS");
const T_PRA = t("p7", "pra"), T_FGTS = t("p7", "FGTS"), F_FGTS = fim("p7", "FGTS"), T_NOME = t("p7", "nome"), F_DELA = fim("p7", "dela");
const T_QUE = t("p7", "que", 2), F_SO = fim("p7", "só"), F_SACA = fim("p7", "saca");
// cortes
const T_AB = T_O;              // cozinha → cozinha (mesma câmera, sem emenda visível: as camadas que seguem são as mesmas)
const T_BC = F_SO + 0.04;      // cozinha → cofre (chicote vertical com borrão: a câmera cai pela fresta)

// =====================================================================================================================
// cenas (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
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
// a cozinha: J e K (as mesmas camadas nos planos A e B)
// =====================================================================================================================
const D = 9.49;
const J_P: P3 = [340, 1170, 800], K_P: P3 = [780, 1170, 820];
const T_JIN = T_QUEM + 0.12, T_KIN = T_NAO - 0.06;
// J: entra, ergue o holerite, aponta a patroa, recebe a pilha, desconfia dos «quase quinhentos», segura o cofrinho
const T_PJ = T_O + 0.2, T_PJ1 = T_O + 0.56, T_COF = T_PRA - 0.1;
const J_POSES: Pose = [[0, "j-ref"], [T_AUM, "j-holerite"], [T_NAO + 0.1, "j-ref"], [T_PAT, "j-aponta"], [T_PJ1, "j-conta"], [T_QUIN + 0.2, "j-desconfia"], [T_COF, "j-conta"]];
// K: calculadora; entrega o envelope; volta à calculadora em «a lei»
const K_POSES: Pose = [[0, "k-calculadora"], [T_O, "k-paga"], [T_LEI, "k-calculadora"]];
// sacode: J sacode o cofrinho em «que ela só» (o cadeado não abre)
const T_SACODE = T_QUE;
const sacodeJ = (tt: number) => (tt > T_SACODE && tt < T_SACODE + 0.4 ? 3.5 * Math.sin((tt - T_SACODE) * 46) * (1 - (tt - T_SACODE) / 0.4) : 0);
const JL = gente(COZ, J_POSES, J_P, D, { from: T_JIN, anda: (tt) => -470 * (1 - outC(lin(tt, T_JIN, T_JIN + 0.5))), pula: passo(T_JIN, T_JIN + 0.5), sacode: sacodeJ });
const KL = gente(COZ, K_POSES, K_P, D, { from: T_KIN, anda: (tt) => 430 * (1 - outC(lin(tt, T_KIN, T_KIN + 0.62))), pula: passo(T_KIN, T_KIN + 0.62) });
// pontos do corpo (medidos nas imagens: rosto de J ≈ (0,54; 0,17); de K ≈ (0,56; 0,2))
const J_ROSTO = naImg(COZ, "j-ref", J_P, D, 0.54, 0.17);
const J_MAOS = naImg(COZ, "j-conta", J_P, D, 0.45, 0.4);
const K_ROSTO = naImg(COZ, "k-calculadora", K_P, D, 0.55, 0.2);
const K_PEITO = naImg(COZ, "k-calculadora", K_P, D, 0.33, 0.4);
const K_MAO = naImg(COZ, "k-paga", K_P, D, 0.08, 0.43);
const PE_MEIO = Wc(COZ, 540, 1170, D);

// =====================================================================================================================
// A · J entra, «?», GOVERNO / NÃO, K entra, «PATROA», a conta dela (A4 → T_AB)
// =====================================================================================================================
const CJ: C3 = cam(COZ, J_ROSTO, D, 1.5, 0.42, 0.33);                                   // J (rosto a 1/3)
const CW: C3 = cam(COZ, [(J_ROSTO[0] + K_ROSTO[0]) / 2, J_ROSTO[1] + 260], D, 0.7, 0.5, 0.45); // as duas e a porta
const CK: C3 = cam(COZ, K_ROSTO, D, 3.0, 0.56, 0.3);                                    // soco em K
const CP: C3 = cam(COZ, K_ROSTO, D, 2.3, 0.73, 0.19);                                   // a conta, K à direita
const camA: Key[] = [
  K(A4, [0, 0], 0, 0),
  kc(T_JIN + 0.55, CJ, "io"), kc(T_NAO - 0.05, CJ, "l", 18, -10, 0.25),                 // J entra, ergue o holerite, «?»
  kc(T_NAO + 0.36, CW, "o"), kc(T_PAT - 0.06, CW, "l", 20, 0, 0.15),                  // «Não é o governo»: vira para a porta
  kc(T_PAT + 0.12, CK, "o"), kc(T_QUASE - 0.04, CK, "l", -6, 4, 0.1),                   // «patroa:»
  kc(T_QUASE + 0.4, CP, "io"), kc(T_AB, CP, "l", -10, 6, 0.2),                         // «quase dois mil e cem por mês»
];
// o «?» vermelho sobre J
const Interroga: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_DOM + 0.05, T_NAO + 0.2);
  return <div style={{ ...BALOO, fontSize: 210, lineHeight: 1, color: "#d11a1a", WebkitTextStroke: "12px #1c1a17", paintOrder: "stroke fill", textAlign: "center",
    transform: `scale(${p.s}) rotate(${8 * Math.sin(NOW * 5)}deg)`, opacity: p.o }}>?</div>;
};
const INTERROGA = tela(<Interroga />, CJ, D - 0.1, 0.63, 0.2, 200, 230, { from: T_DOM, to: T_NAO + 0.45 });
// a placa «GOVERNO» pendurada (desce em «Não»), o carimbo preto «NÃO» bate nela em «governo», sobe em «patroa»
const T_PLACA = T_NAO + 0.2, T_CARIMBO = T_GOV + 0.08, T_SOBE = T_PAT - 0.02;
const PlacaGov: React.FC = () => {
  const NOW = useNow(), a = Math.max(0, NOW - T_PLACA);
  const desce = (1 - outC(lin(NOW, T_PLACA, T_PLACA + 0.3))) * -520 - Math.pow(lin(NOW, T_SOBE, T_SOBE + 0.3), 2) * 1900;
  const rot = 9 * Math.exp(-2.6 * a) * Math.sin(8.5 * a) + (NOW > T_CARIMBO && NOW < T_CARIMBO + 0.12 ? 3 * Math.sin(NOW * 300) : 0);
  return (
    <div style={{ width: 600, height: 380, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={600} height={380} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={170} y1={-700} x2={190} y2={110} stroke="#9a7a3a" strokeWidth={8} strokeDasharray="13 7" />
        <line x1={430} y1={-700} x2={410} y2={110} stroke="#9a7a3a" strokeWidth={8} strokeDasharray="13 7" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 100, display: "flex", justifyContent: "center" }}>
        <div style={{ ...SIGN, ...BALOO, fontSize: 118, lineHeight: 1.18, padding: "4px 40px 0", whiteSpace: "nowrap" }}>GOVERNO</div>
      </div>
      <div style={{ position: "absolute", left: 120, right: 0, top: 226, display: "flex", justifyContent: "center" }}>
        <Marca txt="NÃO" em={T_CARIMBO} fs={104} cor="#141414" rot={-9} style={{ background: "rgba(255,250,240,.94)" }} />
      </div>
    </div>
  );
};
const PLACA = tela(<PlacaGov />, CW, D - 0.3, 0.5, 0.2, 600, 380, { from: T_PLACA - 0.02, to: T_SOBE + 0.4 });
// o crachá «PATROA» no peito de K (bate com o impacto)
const Cracha: React.FC<{ txt: string; em: number; fs?: number }> = ({ txt, em, fs = 64 }) => {
  const NOW = useNow(), u = outC(clamp((NOW - em) / 0.14));
  if (NOW < em) return null;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", transform: `scale(${0.4 + 0.6 * u}) rotate(${-4 + 3 * Math.sin(NOW * 2.3)}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", left: "44%", top: 0, width: "12%", height: "16%", background: "#8a8f96", borderRadius: 6, border: "3px solid #2a2f36" }} />
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: "12%", bottom: 0, fontSize: fs, lineHeight: 1.1, display: "flex", alignItems: "center", justifyContent: "center",
        borderTop: "22px solid #c0392b", borderRadius: 12 }}>{txt}</div>
    </div>
  );
};
const CRACHA_K = Hz(<Cracha txt="PATROA" em={T_PAT} />, K_PEITO, D - 0.02, 320, 150, CK[2], { from: T_PAT - 0.02,
  mv: (tt) => { const v = KL.mv!(tt); return { dx: v.dx, dy: v.dy }; } });
// o papel da conta da patroa (projeto 640 × 600): o total aparece em «dois» e a caneta o circula em «cem»
const Conta: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_QUASE - 0.02, T_AB + 0.12), tot = clamp((NOW - T_DOIS + 0.08) / 0.3);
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
      <Circulo cx={330} cy={266} rx={312} ry={88} t0={T_CEM + 0.05} dur={0.42} esp={9} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 456, fontFamily: "'Comic Sans MS', 'Segoe Print', cursive", fontSize: 42, lineHeight: 1.1, color: "#1d4fa8",
        textAlign: "center", transform: "rotate(-3deg)" }}>conta nossa · regra de 2026</div>
    </div>
  );
};
const CONTA = tela(<Conta />, CP, D - 0.35, 0.5, 0.47, 660, 600, { from: T_QUASE - 0.04, to: T_AB + 0.32 });

const sA: Shot = { a: A4, b: T_AB, fade: 0, hits: [T_PAT], tone: "url(#c4ka)", cam: camA, focus: D,
  atmos: { poeira: 16, seed: 58, de: A4, raios: { x: 0.34, ang: 18, forca: 0.45 } },
  layers: [filtroL("c4ka", camA, () => [0, 0]), ...fundo(COZ, A4 + 0.3), JL, KL, INTERROGA, PLACA, CRACHA_K, CONTA] };

// =====================================================================================================================
// B · o envelope e as três pilhas, a fresta, o cofrinho de J (T_AB → T_BC)
// =====================================================================================================================
// pilha de notas com etiqueta (projeto 520 × 470): linha pequena em cima, o número grande embaixo; `afunda` = de t0 a t1 a
// pilha desce a própria altura e some de baixo para cima (entra na fresta: o corte fica parado na linha do chão)
const Pilha: React.FC<{ sob?: string; num: string; cor?: string; afunda?: [number, number] }> = ({ sob, num, cor = "#1c1a17", afunda }) => {
  const NOW = useNow(), e = afunda ? clamp((NOW - afunda[0]) / (afunda[1] - afunda[0])) : 0;
  return (
    <div style={{ width: 520, height: 470, position: "relative", clipPath: `inset(-40% -20% ${(e * 100).toFixed(1)}% -20%)` }}>
      <Img src={staticFile(`${FRAME.dir}obj-cedulas.png`)} maxRetries={10} style={{ position: "absolute", left: 10, top: 150, width: 500, height: 342 }} />
      <div style={{ ...CARTAO, position: "absolute", left: 0, right: 0, top: 0, padding: "8px 10px 4px", borderRadius: 16 }}>
        {sob ? <div style={{ fontSize: 56, lineHeight: 1.05, color: "#3a3a3a" }}>{sob}</div> : null}
        <div style={{ fontSize: 112, lineHeight: 1.0, color: cor }}>{num}</div>
      </div>
    </div>
  );
};
const PD = D - 0.25; // profundidade das pilhas (na frente de J e K)
// camada de pilha com centro em P0 (mundo) e altura de mundo hw; o movimento vem em mundo (mvW)
const pilhaL = (el: React.ReactNode, P0: V2, hw: number, mv: (tt: number) => Mv, from: number, to?: number): Layer =>
  ({ html: el, w: (hw * (520 / 470) * F) / PD, h: (hw * F) / PD, x: (P0[0] * F) / PD, y: (P0[1] * F) / PD, d: PD, sharp: true, from, to, mv: mvW(PD, mv) });
// voo de P0 a P1 (mundo) entre t0 e t1, em arco, crescendo de s0 a s1
const voo = (P0: V2, P1: V2, t0: number, t1: number, s1 = 1, arco = 160, s0 = 0.25) => (tt: number): Mv => {
  const u = outC(lin(tt, t0, t1)), up = Math.sin(Math.PI * lin(tt, t0, t1)) * arco;
  return { dx: (P1[0] - P0[0]) * u, dy: (P1[1] - P0[1]) * u - up, s: s0 + (s1 - s0) * outC(lin(tt, t0, t0 + 0.25)), rot: 5 * Math.sin(tt * 2.2 + P1[0] * 0.01) };
};
// ---------- enquadramentos ----------
const J_CINTA = naImg(COZ, "j-conta", J_P, D, 0.47, 0.56);                                        // a pilha de J, na altura do avental
const CM: C3 = cam(COZ, [(J_ROSTO[0] + K_ROSTO[0]) / 2, K_MAO[1] - 120], D, 1.1, 0.5, 0.45);       // a entrega
const CJP: C3 = cam(COZ, J_CINTA, D, 1.6, 0.42, 0.55);                                            // J com a pilha dela
const PE_C = Wc(COZ, 560, 1170, D);
const CWB: C3 = cam(COZ, PE_C, D, 0.4, 0.5, 0.83);                                                // aberto: as duas, as pilhas, a fresta
const D_FR = D + 0.005; // entre as pessoas (9,49) e a fatia do chão (9,5)
const FRESTA: V2 = ponto(CWB, D_FR, 0.47, 0.62);
const CJ2: C3 = cam(COZ, J_MAOS, D, 1.9, 0.3, 0.5);                                               // o cofrinho nas mãos de J
const hTela = (z: number, d = PD) => (470 * (d - z)) / F; // altura de mundo de uma pilha em tamanho real com a câmera em z
// ---------- o envelope na mão de K (maior que o pintado): as pilhas saem dele ----------
const ENV_D = D - 0.06, ENV_H = 190;
const ENV: Layer = { src: "obj-envelope.png", x: (K_MAO[0] * F) / ENV_D, y: (K_MAO[1] * F) / ENV_D, h: (ENV_H * F) / ENV_D, d: ENV_D, from: T_AB - 0.02, to: T_LEI - 0.02,
  mv: (tt) => { const v = KL.mv!(tt), u = outC(lin(tt, T_AB, T_AB + 0.2));
    const tr = (tt > T_PJ - 0.05 && tt < T_PJ + 0.2) || (tt > T_QUIN - 0.05 && tt < T_QUIN + 0.35) ? 4 * Math.sin(tt * 60) : 0;
    return { dx: v.dx, dy: v.dy, rot: -14 + tr, s: 0.5 + 0.5 * u }; } };
// ---------- a pilha de J: do envelope à altura do avental dela; entra no bolso do avental em «quinhentos» ----------
const H_J = hTela(CJP[2]) * 0.9, T_BOLSO = T_QUIN + 0.2;
const PJ = pilhaL(<Pilha num="R$ 1.612" cor="#0d6a34" />, K_MAO, H_J, (tt) => {
  const v = voo(K_MAO, J_CINTA, T_PJ, T_PJ1, 1, 140)(tt), g = lin(tt, T_BOLSO, T_BOLSO + 0.3);
  return { ...v, dy: (v.dy ?? 0) + 160 * g, s: (v.s ?? 1) * (1 - 0.8 * g), o: 1 - g };
}, T_PJ, T_BOLSO + 0.32);
// ---------- INSS e FGTS: pulam do envelope em «quinhentos» e pairam no ar entre as duas ----------
const H_P = hTela(CWB[2]);
// no quadro aberto: o FGTS no alto à direita, o INSS mais embaixo à esquerda (por cima), a fresta no chão entre as pernas
const P_INSS = ponto(CWB, PD, 0.42, 0.5), P_FGTS = ponto(CWB, PD, 0.5, 0.325);
const T_PI = T_QUIN, T_PF = T_QUIN + 0.15;
// INSS: em «a lei» desce até a fresta (encolhe a 0,62); em «INSS» afunda nela
const T_DESCE = T_LEI + 0.04, T_CHAO = T_INSS + 0.02, S_FR = 0.62;
const FR_TELA: [number, number] = [0.47, 0.62];
const NA_FRESTA: V2 = (() => { const p = ponto(CWB, PD, FR_TELA[0], FR_TELA[1]); return [p[0], p[1] - (H_P * S_FR) / 2]; })();
const PI_L = pilhaL(<Pilha sob="INSS" num="≈ R$ 284" cor="#b3121b" afunda={[T_CHAO, F_INSS - 0.04]} />, K_MAO, H_P, (tt) => {
  const v = voo(K_MAO, P_INSS, T_PI, T_PI + 0.38, 1, 120)(tt);
  if (tt < T_DESCE) return v;
  const u = outC(lin(tt, T_DESCE, T_CHAO)), e = clamp((tt - T_CHAO) / (F_INSS - 0.04 - T_CHAO)), s = 1 - (1 - S_FR) * u;
  return { dx: P_INSS[0] - K_MAO[0] + (NA_FRESTA[0] - P_INSS[0]) * u, dy: P_INSS[1] - K_MAO[1] + (NA_FRESTA[1] - P_INSS[1]) * u + H_P * s * e,
    s, rot: (1 - u) * (v.rot ?? 0) + 3 * Math.sin(e * 9) };
}, T_PI, F_INSS);
// FGTS: paira até «FGTS» e entra no cofrinho nas mãos de J
const COFRE_C: V2 = [J_MAOS[0] + 10, J_MAOS[1] - 40];
const T_FG0 = T_FGTS - 0.3, T_FG1 = T_FGTS + 0.12;
const PF_L = pilhaL(<Pilha sob="FGTS DELA" num="≈ R$ 195" cor="#1d4fa8" />, K_MAO, H_P, (tt) => {
  const v = voo(K_MAO, P_FGTS, T_PF, T_PF + 0.38, 1, 120)(tt);
  if (tt < T_FG0) return v;
  const u = outC(lin(tt, T_FG0, T_FG1));
  return { dx: P_FGTS[0] - K_MAO[0] + (COFRE_C[0] - P_FGTS[0]) * u, dy: P_FGTS[1] - K_MAO[1] + (COFRE_C[1] - 60 - P_FGTS[1]) * u - Math.sin(Math.PI * u) * 200,
    s: 1 - 0.75 * u, o: 1 - clamp((u - 0.8) / 0.2), rot: 10 * u };
}, T_PF, T_FG1 + 0.04);
// ---------- a fresta no chão, entre as duas: abre em «a lei», brilho azul-escuro de baixo ----------
const Fresta: React.FC = () => {
  const NOW = useNow(), a = outC(lin(NOW, T_LEI, T_LEI + 0.3)) * (1 - 0.5 * lin(NOW, F_INSS + 0.1, F_INSS + 0.4)) + 1.2 * lin(NOW, T_QUE, T_BC - 0.02);
  return (
    <svg width={520} height={140} viewBox="0 0 520 140" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="frg" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#5f8fd6" stopOpacity={0.9} /><stop offset="100%" stopColor="#0a1426" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={260} cy={70} rx={260 * a} ry={56 * a} fill="url(#frg)" opacity={0.75} />
      <path d={`M ${260 - 245 * a} 70 L ${260 - 150 * a} ${70 - 15 * a} L ${260 - 60 * a} ${70 - 9 * a} L ${260 + 40 * a} ${70 - 20 * a} L ${260 + 150 * a} ${70 - 11 * a} L ${260 + 245 * a} 70
        L ${260 + 140 * a} ${70 + 13 * a} L ${260 + 30 * a} ${70 + 18 * a} L ${260 - 80 * a} ${70 + 11 * a} L ${260 - 170 * a} ${70 + 15 * a} Z`}
        fill="#04070d" stroke="#2a1a10" strokeWidth={4} />
    </svg>
  );
};
const FRESTA_L = Hz(<Fresta />, FRESTA, D_FR, 520, 140, CWB[2], { from: T_LEI - 0.02 });
// ---------- o cofrinho de J (obj-cofre, aquecido) com o crachá «DOMÉSTICA» e o cadeado ----------
const T_CAD = F_FGTS - 0.18;
const Cofrinho: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_COF), cad = outC(lin(NOW, T_CAD - 0.2, T_CAD)), fecha = NOW >= T_CAD;
  const sac = NOW > T_SACODE && NOW < T_SACODE + 0.4 ? 10 * Math.sin((NOW - T_SACODE) * 46) * (1 - (NOW - T_SACODE) / 0.4) : 0;
  const brilho = NOW > T_FG1 - 0.05 && NOW < T_FG1 + 0.35 ? 1 - (NOW - T_FG1 + 0.05) / 0.4 : 0;
  return (
    <div style={{ width: 340, height: 420, position: "relative", transform: `scale(${p.s}) rotate(${sac}deg)`, opacity: p.o, transformOrigin: "50% 80%" }}>
      <Img src={staticFile(`${FRAME.dir}obj-cofre.png`)} maxRetries={10} style={{ position: "absolute", left: 20, top: 60, width: 300, height: 357,
        filter: `sepia(.35) saturate(1.3) hue-rotate(-12deg) brightness(${1.12 + 0.5 * brilho})` }} />
      <div style={{ ...CARTAO, position: "absolute", left: 84, top: 112, width: 170, height: 56, fontSize: 30, lineHeight: "44px", border: "4px solid #1c1a17", borderRadius: 8,
        borderTop: "10px solid #2f6fb3" }}>DOMÉSTICA</div>
      <svg width={120} height={170} viewBox="0 0 120 170" style={{ position: "absolute", left: 178, top: 170 - 110 * (1 - cad), overflow: "visible", opacity: clamp(cad * 4),
        transform: `rotate(${sac * 1.8}deg)`, transformOrigin: "60px 40px" }}>
        <path d={`M 32 ${fecha ? 72 : 52} L 32 40 A 28 28 0 0 1 88 40 L 88 72`} fill="none" stroke="#9aa0a8" strokeWidth={14} strokeLinecap="round" />
        <rect x={14} y={70} width={92} height={78} rx={12} fill="#d9a522" stroke="#4a3208" strokeWidth={6} />
        <circle cx={60} cy={102} r={10} fill="#4a3208" /><rect x={56} y={104} width={8} height={24} fill="#4a3208" />
      </svg>
    </div>
  );
};
const COFRINHO = Hz(<Cofrinho />, COFRE_C, D - 0.12, 340, 420, CJ2[2], { from: T_COF - 0.01,
  mv: (tt) => { const v = JL.mv!(tt); return { dx: v.dx, dy: v.dy }; } });
// a etiqueta do cofrinho: «FGTS DELA ≈ R$ 195 · SAQUE SÓ NOS CASOS DA LEI»
const Etiqueta: React.FC = () => {
  const NOW = useNow(), p = pulo(NOW, T_FG1), lei = clamp((NOW - F_FGTS) / 0.15);
  return (
    <div style={{ ...CARTAO, width: 430, height: 330, transform: `scale(${p.s}) rotate(2deg)`, opacity: p.o, padding: "14px 6px 0" }}>
      <div style={{ fontSize: 58, lineHeight: 1.05, color: "#1d4fa8" }}>FGTS DELA</div>
      <div style={{ fontSize: 112, lineHeight: 1.0 }}>≈ R$ 195</div>
      <div style={{ fontSize: 36, lineHeight: 1.15, color: "#3a3a3a", marginTop: 10, opacity: 0.3 + 0.7 * lei }}>SAQUE SÓ NOS<br />CASOS DA LEI</div>
    </div>
  );
};
const ETIQ = tela(<Etiqueta />, CJ2, D - 0.2, 0.635, 0.36, 430, 330, { from: T_FG1 - 0.01 });

const camB: Key[] = [
  kc(T_AB, (() => { const c = camAt(camA, T_AB); return [c[1], c[2], c[3]] as C3; })(), "l"),
  kc(T_AB + 0.32, CM, "io"), kc(T_PJ + 0.1, CM, "l", -8, 4, 0.06),                      // K entrega o envelope
  kc(T_PJ1 + 0.12, CJP, "io"), kc(T_QUIN - 0.02, CJP, "l", 6, -4, 0.12),               // a pilha de J
  kc(T_QUIN + 0.45, CWB, "io"), kc(T_FGTS - 0.32, CWB, "l", 0, 6, 0.04),               // «quase quinhentos»: as duas no ar; a fresta; «INSS»
  kc(T_FGTS + 0.05, CJ2, "io"), kc(T_NOME, CJ2, "l", 6, -4, 0.15),                     // «e pra um FGTS»: o cofrinho
  kc(T_NOME + 0.35, CJ2, "io", 10, 0, 0.5), kc(T_QUE + 0.12, CJ2, "l", 12, 0, 0.62),    // «em nome dela»: aproxima
  K(T_BC - 0.12, cabe(COZ, [(CJ2[0] + FRESTA[0]) / 2, FRESTA[1]], 2.3), 2.3, 0, "io"),     // desce para a fresta
  K(T_BC + 0.02, [FRESTA[0], FRESTA[1]], 8.0, 0, "i"),                                    // cai nela (a fatia da frente passa)
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, tone: "url(#c4kb)", cam: camB, focus: D,
  atmos: { poeira: 16, seed: 58, raios: { x: 0.34, ang: 18, forca: 0.45 } },
  layers: [filtroL("c4kb", camB, (tt) => [0, sino(tt, T_BC - 0.22, T_BC, T_BC + 0.5, 50)]), ...fatias(COZ), JL, KL, CONTA, FRESTA_L, ENV, PJ, PF_L, PI_L, COFRINHO, ETIQ] };

// =====================================================================================================================
// C · o cofre (T_BC → FIM4): a pilha do INSS cai no escuro; a portinhola gradeada abre e mostra o guichê
// =====================================================================================================================
// a portinhola: parede do fundo do cofre, à esquerda da coluna de dinheiro (pintura x 300–400, y 470–650, fatia p0)
const PT = { px: 352, py: 560, ph: 196 }, D_PT = 39.9;
const PT_C: V2 = Wc(COF, PT.px, PT.py, D_PT), PT_HP = PT.ph * (2400 / 1536);
const JAN = janelaL(REP, [], PT_C[0], PT_C[1], D_PT, PT_HP, 9 / 16, { moldura: "nenhuma" });
const T_GRADE = F_SACA + 0.02;
// a moldura de ferro com rebites e a grade que sobe (um pouco à frente da janela)
const Portinhola: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), sobe = outC(lin(NOW, T_GRADE, T_GRADE + 0.22)), b = w * 0.16;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -b, right: -b, top: -b, bottom: -b, border: `${b}px solid #3b4350`, borderRadius: b * 0.35,
        boxShadow: `inset 0 0 0 ${b * 0.12}px #1b1f26, 0 0 ${b * 1.2}px rgba(120,170,255,.35)` }} />
      {[0, 1, 2, 3].map((i) => [0.06, 0.94].map((fy) => <div key={`${i}${fy}`} style={{ position: "absolute", left: -b * 0.55 + i * (w + b * 0.1) / 3, top: fy < 0.5 ? -b * 0.6 : h + b * 0.4,
        width: b * 0.36, height: b * 0.36, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #aab3c0, #4a525e)" }} />))}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -sobe * h * 1.05, height: h }}>
          {[0.17, 0.34, 0.5, 0.66, 0.83].map((x) => <div key={x} style={{ position: "absolute", left: x * w - w * 0.03, top: 0, width: w * 0.06, height: h,
            background: "linear-gradient(90deg, #2a3038, #9aa4b2, #2a3038)" }} />)}
          {[0.25, 0.75].map((y) => <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y * h - w * 0.03, height: w * 0.06, background: "linear-gradient(#2a3038, #9aa4b2, #2a3038)" }} />)}
        </div>
      </div>
    </div>
  );
};
const PORTINHOLA: Layer = { html: <Portinhola w={PT_HP * 9 / 16} h={PT_HP} />, w: (PT_HP * 9) / 16, h: PT_HP, x: (PT_C[0] * F) / (D_PT - 0.05),
  y: (PT_C[1] * F) / (D_PT - 0.05), d: D_PT - 0.05, sharp: true };
// a câmera pousa com a portinhola no alto do quadro; a pilha do INSS cai do teto (de onde vem a luz) e bate no chão em F_SACA
const Z_C = 3.0, C_BAT: C3 = cam(COF, PT_C, D_PT, Z_C, 0.5, 0.36);
// antes do mergulho a câmera sobe um pouco: a portinhola perto do meio (o mergulho chega centrado, sem sobra de moldura)
const C_BAT2: C3 = cam(COF, PT_C, D_PT, Z_C + 0.15, 0.5, 0.45);
const QD = 15.0, Q_C = ponto(C_BAT, QD, 0.5, 0.67), Q_H = hTela(Z_C, QD);
const QUEDA: Layer = { html: <Pilha sob="INSS" num="≈ R$ 284" cor="#b3121b" />, w: (Q_H * (520 / 470) * F) / QD, h: (Q_H * F) / QD,
  x: (Q_C[0] * F) / QD, y: (Q_C[1] * F) / QD, d: QD, sharp: true, from: T_BC,
  mv: mvW(QD, (tt) => { const u = clamp((tt - T_BC) / (F_SACA - T_BC)), cai = (1 - u * u) * -2200,
    bate = tt > F_SACA ? -Math.abs(Math.sin((tt - F_SACA) * 18)) * 50 * Math.exp(-(tt - F_SACA) * 8) : 0;
    return { dy: cai + bate, rot: (1 - u) * 16, s: tt > F_SACA && tt < F_SACA + 0.08 ? 1.04 : 1 }; }) };
const T_MERG = F_SACA + 0.13;
const camC: Key[] = [
  K(T_BC, cabe(COF, [C_BAT[0], C_BAT[1] - 320], Z_C - 0.6), Z_C - 0.6, 0),
  kc(T_BC + 0.26, C_BAT, "o"),
  kc(F_SACA + 0.03, C_BAT, "l", 0, 4, 0.06),
  kc(T_MERG, C_BAT2, "io"),
  ...mergulhoJanela(T_MERG + 0.01, FIM4 - 0.012, [C_BAT2[0], C_BAT2[1]], C_BAT2[2], PT_C, D_PT, PT_HP), // cheia já no último quadro (71,433)
];
const sC: Shot = { a: T_BC, b: FIM4, fade: 0, tone: "url(#c4c)", cam: camC, focus: (tt) => (tt < T_MERG ? QD : D_PT),
  atmos: { poeira: 14, seed: 471, raios: { x: 0.5, ang: 0, cor: "rgba(150,190,255,.45)", forca: 0.4 } },
  layers: [filtroL("c4c", camC, (tt) => [0, sino(tt, T_BC - 0.3, T_BC, T_BC + 0.22, 50)]), ...fatias(COF), JAN, PORTINHOLA, QUEDA] };

export const SHOTS: Shot[] = [sA, sB, sC];
export const SONDA = { A4, T_AB, T_BC, FIM4, CJ, CW, CK, CP, CM, CJP, CWB, CJ2, C_BAT, PT_C, PT_HP, FRESTA, K_MAO, J_MAOS, P_INSS, P_FGTS };
