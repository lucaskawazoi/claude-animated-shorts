import { t, fim, SEC } from "./fis-base";
// Capítulo 4 de «O fiscal de graça» (QP1912, Quem Paga?, em pé, filme em camadas): 43,083 → 60,445 s (p5 de «Aí» até a pausa
// depois de «escolha.»), linha 4 do plano.md. Um plano contínuo na rua do bairro (cen-rua-bairro, quente). A lente: a regra do
// governo tira de quem tem menos escolha; nada de placar, carimbo só sobre a regra.
//   43,08  entra na rua em z = 0, sem ninguém (o cap. 3 mergulha na janela que mostra isto); a câmera sobe um pouco.
//   43,40  B (o pedreiro, b-colher) entra pela direita andando; 43,62 C (o eletricista) atrás dele.
//   44,19  «linha»: a faixa amarela se pinta no chão da calçada e o poste sobe com a placa «R$ 55 MIL / POR ANO»; B e C passam
//          por ela (pulinho) e param do lado esquerdo.
//   44,72  «saídas.»: do poste saem os dois braços: ← «CNPJ + NOTA + IMPOSTO» (lado de B) e → «SEM NOTA» (lado da casa de K).
//   45,28  «Tira»: a câmera vai a B; o orçamento «REFORMA DA COZINHA · R$ 3.000» pula ao lado dele; carimbos «CNPJ» (fim de
//          «CNPJ,») e «NOTA» (em «nota,»), adesivo vermelho «+ IMPOSTO» (em «imposto,»); 49,07 «sobe» (impacto): o preço
//          sobe no papel, fica vermelho e ganha a seta para cima.
//   49,95  «Ou»: chicote com borrão até K (a patroa, na frente da casa dela, à direita); «sem nota»: o braço «SEM NOTA» pulsa;
//          «passa»: a seta vermelha corre do braço até o peito de K, «O RISCO É SEU», K leva susto (k-susto).
//   52,73  «Aí a família»: a câmera chega perto de K, que faz a conta (k-calculadora); «adia»: a placa «REFORMA ADIADA» cai e
//          finca na calçada na frente dela.
//   55,05  chicote de volta para B; «perde»: B fica parado, sem serviço (b-parado); a câmera encosta devagar.
//   56,85  «O custo da regra»: a câmera recua para a rua inteira; o vidro do ponto de ônibus acende com o guichê. 58,17 «cai»:
//          o carimbo «O CUSTO CAI EM QUEM TEM MENOS ESCOLHA» bate, preso à tela, abaixo do vidro (som na pausa, 59,80);
//          59,32 «escolha.» (impacto). b − 0,45 s: mergulho no vidro do ponto, que enche o quadro no instante 60,445 com o guichê
//          (abertura do capítulo 5, sem gente). Curtida animada da mistura de 59,9 em diante: nada importante em y 11–29%.
// Efeitos: som/fis4.json.
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulho } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, mvW, Hz, Hw, Doc } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração)
// =====================================================================================================================
const A4 = t("p5", "Aí"), B4 = SEC.p5.end;   // 43,083 → 60,445
const T_LINHA = t("p5", "linha"), T_SAIDAS = t("p5", "saídas."), F_SAIDAS = fim("p5", "saídas.");
const T_TIRA = t("p5", "Tira"), T_CNPJ = t("p5", "CNPJ,"), F_CNPJ = fim("p5", "CNPJ,"), T_NOTA = t("p5", "nota,", 2), T_IMP = t("p5", "imposto,", 2);
const T_PRECO = t("p5", "preço"), T_SOBE = t("p5", "sobe"), F_VOCE = fim("p5", "você.");
const T_OU = t("p5", "Ou"), T_SEM = t("p5", "sem", 2), T_RISCO = t("p5", "risco"), T_PASSA = t("p5", "passa", 2), T_CONTRATA = t("p5", "contrata.", 2);
const T_AI2 = t("p5", "Aí", 2), T_FAMILIA = t("p5", "família"), T_CONTA = t("p5", "conta"), T_ADIA = t("p5", "adia"), F_ADIA = fim("p5", "adia");
const F_REFORMA = fim("p5", "reforma.", 2);
const T_PERDE = t("p5", "perde"), T_TRAB = t("p5", "trabalha."), T_O = t("p5", "O", 1), T_CUSTO = t("p5", "custo");
const T_CAI = t("p5", "cai"), T_ESC = t("p5", "escolha.");
void T_O; void F_VOCE; void T_OU; void F_SAIDAS; void T_CNPJ;

const T_B_IN = A4 + 0.32, T_B_PARA = T_B_IN + 1.25;          // B anda de fora do quadro (direita) até o lugar dele
const T_C_IN = A4 + 0.54, T_C_PARA = T_C_IN + 1.33;
const T_POSTE = T_LINHA, T_ARM_L = T_SAIDAS, T_ARM_R = T_SAIDAS + 0.22, T_TOPO_SAI = T_POSTE + 2.4;   // «R$ 55 MIL» fica 2,3 s
const T_CARD = T_TIRA + 0.05, T_ST_CNPJ = F_CNPJ - 0.06, T_ST_NOTA = T_NOTA + 0.02, T_ST_IMP = T_IMP + 0.04;
const T_W0 = T_OU - 0.03, T_W1 = T_W0 + 0.3, T_WC = (T_W0 + T_W1) / 2;   // chicote B → K
const T_K_IN = T_W0 + 0.02;
const T_SETA = T_PASSA, T_SETA_FIM = T_SETA + 0.32;                  // a seta corre do braço até K
const T_ROTULO = T_SETA_FIM - 0.02, T_ROTULO_SAI = T_FAMILIA + 0.3;
const T_CALC = T_FAMILIA;
const T_PLACA = T_ADIA, T_PLACA_BATE = F_ADIA - 0.01;                // a placa cai e finca no fim de «adia»
const T_V0 = F_REFORMA + 0.24, T_V1 = T_V0 + 0.3, T_VC = (T_V0 + T_V1) / 2;   // chicote K → B
const T_LUZ = T_CUSTO;                                               // o vidro do ponto acende
const T_BATE = T_CAI;
const T_MERG = B4 - 0.45;
const T_FIMM = (Math.ceil(B4 * 30 - 1e-6) - 1) / 30;                 // último quadro do capítulo: o vidro enche o quadro nele

// =====================================================================================================================
// cenas e utilitários (de trz3.tsx)
// =====================================================================================================================
const REA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const GUI = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // quadro 0 do capítulo 5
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
const camX = (c: Cena, x: number, y: number, z: number): C3 => [...cabe(c, [x, y], z), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, r, e);
const zoom = (C: C3, dz: number, px: number, py: number): C3 => [C[0] + ((px - FRAME.W2) * dz) / F, C[1] + ((py - FRAME.H2) * dz) / F, C[2] + dz];
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C, na profundidade d
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, ponto(C, d, (x0 + w / 2) / (2 * FRAME.W2), (y0 + h / 2) / (2 * FRAME.H2)), d, w, h, C[2], extra);
// HTML desenhado em px da pintura (caixa x0, y0, w, h da pintura), na profundidade d
const naPintura = (el: React.ReactNode, x0: number, y0: number, w: number, h: number, d: number, extra: Partial<Layer> = {}): Layer =>
  Hw(el, Wc(REA, x0 + w / 2, y0 + h / 2, d), d, pw(REA, w, d), pw(REA, h, d), w, h, extra);

// ---------- chicote: fonte + filtro de borrão horizontal (trz3) ----------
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

// ---------- gente (trz3): a cabeça fica no ponto px da pintura, o pé em py; ph px de pintura; a troca de pose mantém a cabeça ----------
const CAB: Record<string, [number, number]> = { "b-colher": [0.465, 0.17], "b-parado": [0.54, 0.17], "b-espera": [0.43, 0.16] };
const cabeca = (src: string): [number, number] => CAB[src] ?? DIM[src].head ?? [0.5, 0.2];
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { anda?: (tt: number) => number; pula?: (tt: number) => number; gira?: (tt: number) => number; quieto?: boolean };
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { anda, pula, gira, quieto, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28, v = quieto ? 0 : 1;
  const cab = (src: string) => -(cabeca(src)[0] - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => ({ dx: cab(qual(poses, tt)) + (anda ? pw(c, anda(tt), d) : 0), dy: -(pula ? pw(c, pula(tt), d) : 0),
      rot: v * 1.1 * Math.sin(tt * 2.6 + k) + (gira ? gira(tt) : 0), s: 1 + v * 0.012 * Math.sin(tt * 5.2 + k) })),
    ...resto,
  };
};
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = cabeca(src)[0], w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const rosto = (c: Cena, src: string, P: P3, d: number): V2 => naImg(c, src, P, d, cabeca(src)[0], cabeca(src)[1]);
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);
const pulinho = (t0: number, alto: number, dur = 0.32) => (tt: number) => (tt > t0 && tt < t0 + dur ? alto * Math.sin(Math.PI * (tt - t0) / dur) : 0);

// ---------- papel por código (trz3) ----------
const TINTA = "#1c1a17", VERDE = "#14823a", VERM = "#c81e1e", CINZA = "#56625b", AZUL = "#2b5f8a";
const pulo = (NOW: number, t0: number) => { const a = NOW - t0; return a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30); };
const bump = (NOW: number, t0: number, k = 0.12) => (NOW >= t0 ? 1 + k * Math.exp(-(NOW - t0) / 0.12) * Math.abs(Math.cos((NOW - t0) * 14)) : 1);
const CARTAO: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fffdf6, #f3eee1)", borderRadius: 26, border: `6px solid ${TINTA}`,
  boxShadow: "0 18px 40px rgba(0,0,0,.5)", color: TINTA };
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; fundo?: string }> = ({ txt, t0, fs, cor, rot = -8, fundo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.12 && NOW - t0 < 0.12 + 2 / 30 ? (Math.round((NOW - t0) * 30) % 2 ? 5 : -5) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.09}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.14}px ${fs * 0.26}px ${fs * 0.02}px`,
      transform: `translate(${tr}px, ${-tr}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.96, whiteSpace: "nowrap", textAlign: "center",
      background: fundo ?? "rgba(255,255,255,0)" }}>{txt}</div>
  );
};
const Carimbo: React.FC<{ bate: number; larg: number; cor: string }> = ({ bate, larg, cor }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.4) / 0.4), 2) : 0;
  const sobe = u > 0.1 ? outC((u - 0.1) / 0.35) : 0;
  const y = -1100 * desce - 1300 * sobe, o = u < -0.4 ? 0 : u > 0.4 ? 1 - clamp((u - 0.4) / 0.12) : 1;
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
// camada presa à tela (trz3): path dá o centro (x, y) e a altura h em px do quadro
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const folha = (el: React.ReactNode, dw: number, dh: number, d: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, ...extra });

// =====================================================================================================================
// gente na calçada (pisam na fatia p3, d = 10,63: fatias.py ponto). B e C vêm da direita e param à esquerda da linha; K fica
// à direita, na frente da casa dela, fora do vidro do ponto de ônibus (x 619–678 da pintura), que é o portal do fim.
// =====================================================================================================================
const D_P = 10.6;
const P_B: P3 = [452, 1004, 478], P_C: P3 = [342, 978, 452], P_K: P3 = [782, 1010, 465];
// «trabalha»: B estende a mão vazia, esperando serviço (b-espera); em «regra» volta a ficar parado, cabisbaixo
const T_REGRA = t("p5", "regra");
const B_POSES: Pose = [[0, "b-colher"], [T_PERDE, "b-parado"], [T_TRAB, "b-espera"], [T_REGRA, "b-parado"]];
const bAnda = (tt: number) => 500 * (1 - lin(tt, T_B_IN, T_B_PARA));
const T_B_PULO = T_B_IN + 0.78 * (T_B_PARA - T_B_IN);                // quando B passa a faixa (x 560)
const bPula = (tt: number) => passo(T_B_IN, T_B_PARA)(tt) + pulinho(T_B_PULO - 0.12, 34)(tt) + pulinho(T_SOBE, 18)(tt) + pulinho(T_PERDE, -10, 0.4)(tt) + pulinho(T_TRAB, 16, 0.26)(tt) + pulinho(T_REGRA, -8, 0.3)(tt);
const bB = gente(REA, B_POSES, P_B, D_P, { from: T_B_IN, anda: bAnda, pula: bPula });
const cAnda = (tt: number) => 620 * (1 - lin(tt, T_C_IN, T_C_PARA));
const T_C_PULO = T_C_IN + 0.645 * (T_C_PARA - T_C_IN);
const cPula = (tt: number) => passo(T_C_IN, T_C_PARA)(tt) + pulinho(T_C_PULO - 0.12, 30)(tt);
const cC = gente(REA, [[0, "c-eletricista"]], P_C, D_P + 0.02, { from: T_C_IN, anda: cAnda, pula: cPula });
const K_POSES: Pose = [[0, "k-celular"], [T_SETA_FIM - 0.02, "k-susto"], [T_CALC, "k-calculadora"]];
const kPula = (tt: number) => pulinho(T_SETA_FIM - 0.02, 34)(tt) + pulinho(T_CALC, 14)(tt) + pulinho(T_CONTA, 10, 0.24)(tt) + pulinho(T_PLACA_BATE, 22)(tt);
const kK = gente(REA, K_POSES, P_K, D_P, { from: T_K_IN, pula: kPula });
// o crachá «FISCAL DA RECEITA» de K (cap. 1, usado nos caps. 5 e 6): o mesmo desenho do fis6.tsx (projeto 300 × 210, brilho
// leve), no peito dela em cada pose (fração da imagem; k-celular e k-susto como no fis6, k-calculadora do lado sem a
// calculadora), largura 50/540 da altura dela; anda com o corpo (giro, pulo e escala em volta do pé) e pula de lugar na troca
const CrachaK: React.FC = () => {
  const NOW = useNow(), b = 0.25 + 0.15 * Math.sin(NOW * 4.4);
  return (
    <div style={{ width: 300, height: 210, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", left: 128, top: -26, width: 44, height: 40, borderRadius: 8, background: "#8b9099", border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", inset: 0, background: "#fbfaf4", border: `7px solid ${TINTA}`, borderRadius: 20, overflow: "hidden",
        boxShadow: `0 8px 14px rgba(0,0,0,.4), 0 0 ${Math.round(24 + 70 * b)}px rgba(255,226,120,${(0.7 * b).toFixed(3)})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 46, background: "#1d4f8c" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontSize: 88, lineHeight: 1, color: TINTA, whiteSpace: "nowrap" }}>FISCAL</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontSize: 50, lineHeight: 1, color: "#1d4f8c", whiteSpace: "nowrap" }}>DA RECEITA</div>
      </div>
    </div>
  );
};
const CR_FR: Record<string, [number, number]> = { "k-celular": [0.645, 0.405], "k-susto": [0.63, 0.43], "k-calculadora": [0.37, 0.42] };
const D_CR = D_P - 0.03, CR_W = pw(REA, P_K[2] * (50 / 540), D_CR), CR_H = CR_W * (210 / 300);
const crIn = (src: string) => naImg(REA, src, P_K, D_CR, CR_FR[src][0], CR_FR[src][1]);
const CR0 = crIn("k-celular");
const baseK = (src: string) => Wc(REA, P_K[0] + (0.5 - cabeca(src)[0]) * P_K[2] * asp(src), P_K[1], D_CR);
const comK = (tt: number): Mv => {
  const src = qual(K_POSES, tt), m = kK.mv!(tt), r = ((m.rot ?? 0) * Math.PI) / 180, sK = m.s ?? 1, dyK = ((m.dy ?? 0) * D_P) / F;
  const B0 = baseK(src), C = crIn(src), ox = C[0] - B0[0], oy = C[1] - B0[1];
  const nx = B0[0] + sK * (ox * Math.cos(r) - oy * Math.sin(r)), ny = B0[1] + dyK + sK * (ox * Math.sin(r) + oy * Math.cos(r));
  return { dx: ((nx - CR0[0]) * F) / D_CR, dy: ((ny - CR0[1]) * F) / D_CR, rot: (m.rot ?? 0) - 4, s: sK };
};
const CRACHA_K = Hw(<CrachaK />, CR0, D_CR, CR_W, CR_H, 300, 210, { from: T_K_IN, mv: comK });
const R_B = rosto(REA, "b-colher", P_B, D_P), R_B2 = rosto(REA, "b-parado", P_B, D_P), R_K = rosto(REA, "k-celular", P_K, D_P);
const R_K2 = rosto(REA, "k-calculadora", P_K, D_P);

// =====================================================================================================================
// câmeras
// =====================================================================================================================
const C1: C3 = camX(REA, 0, -150, 0.3);                              // a calçada, o poste e as placas por cima
const C1b: C3 = camX(REA, 60, -150, 0.3);                            // «saídas.»: os dois braços
const C_B: C3 = camX(REA, R_B[0] + 181, -154, 2.2);                 // B à esquerda, o orçamento à direita; as placas abaixo de 10%
const C_Bz: C3 = zoom(C_B, 0.4, 700, 760);                           // «o preço sobe»: um passo até o papel
const C_K: C3 = camC(REA, R_K, D_P, 1.5, 0.72, 0.42);               // K à direita, o braço SEM NOTA por cima
const C_K2: C3 = camC(REA, R_K2, D_P, 2.8, 0.62, 0.36);              // K faz a conta; a placa cai na frente dela
const C_B2: C3 = camX(REA, -122, -72, 3.4);                          // B parado, de perto (a placa de K fica fora do quadro)
const C_FIM: C3 = camX(REA, 50, 0, 0.5);                             // a rua inteira: B e C, o poste, o vidro do ponto

// =====================================================================================================================
// a faixa no chão e o poste com as placas (desenhados em px da pintura)
// =====================================================================================================================
const FX = { x0: 520, y0: 915, w: 80, h: 168 };
const Faixa: React.FC = () => {
  const NOW = useNow(), p = outC(lin(NOW, T_LINHA, T_LINHA + 0.24)) * (1 - outC(lin(NOW, T_V0 + 0.04, T_V0 + 0.24)));   // sai com o poste: sozinha no chão parecia um cone solto (QP1912R)
  if (p <= 0) return null;
  const X = (x: number) => x - FX.x0, Y = (y: number) => y - FX.y0;
  const yTopo = Y(1078) - (Y(1078) - Y(922)) * p;
  return (
    <svg width={FX.w} height={FX.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="fis4faixa"><rect x={-20} y={yTopo} width={FX.w + 40} height={FX.h} /></clipPath></defs>
      <polygon clipPath="url(#fis4faixa)" points={`${X(542)},${Y(1078)} ${X(580)},${Y(1078)} ${X(558)},${Y(922)} ${X(542)},${Y(922)}`}
        fill="rgba(255,214,40,.93)" stroke="rgba(255,250,220,.9)" strokeWidth={1.5} />
    </svg>
  );
};
const D_FX = 10.625;
const FAIXA = naPintura(<Faixa />, FX.x0, FX.y0, FX.w, FX.h, D_FX, { from: T_LINHA, sharp: false });

// o poste: base na beirada da calçada (x 560, y 1074), placas acima das cabeças
const PO = { x0: 280, y0: 270, w: 540, h: 812 };
const POX = 560;
const Poste: React.FC = () => {
  const NOW = useNow(), X = (x: number) => x - PO.x0, Y = (y: number) => y - PO.y0;
  const sobe = outC(lin(NOW, T_POSTE, T_POSTE + 0.2));
  if (sobe <= 0) return null;
  // os braços fecham escondidos pelos chicotes (CNPJ no chicote até K, SEM NOTA no de volta) e o poste afunda: o plano final fica limpo
  const fechaL = outC(lin(NOW, T_W0 + 0.04, T_W0 + 0.22)), afunda = outC(lin(NOW, T_V0 + 0.04, T_V0 + 0.24));
  const topo = pulo(NOW, T_POSTE + 0.12), braL = outC(lin(NOW, T_ARM_L, T_ARM_L + 0.16)) * (1 - fechaL), braR = outC(lin(NOW, T_ARM_R, T_ARM_R + 0.16)) * (1 - afunda);
  const brilhoL = bump(NOW, T_TIRA, 0.1), brilhoR = bump(NOW, T_SEM, 0.14);
  const recolhe = outC(lin(NOW, T_TOPO_SAI, T_TOPO_SAI + 0.25));
  const baseY = Y(1074), altura = (baseY - Y(300 + 128 * recolhe)) * sobe * (1 - afunda);
  if (afunda >= 1) return null;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO }}>
      {/* o poste (metal), sobe do chão */}
      <div style={{ position: "absolute", left: X(POX) - 7, top: baseY - altura, width: 14, height: altura, background: "linear-gradient(90deg, #4c5258, #b9c0c6 45%, #5b6166)",
        border: "2px solid #23272a", borderRadius: 3 }} />
      <div style={{ position: "absolute", left: X(POX) - 16, top: baseY - 6, width: 32, height: 9, background: "#3a3e42", borderRadius: 3, opacity: sobe }} />
      {/* ← CNPJ + NOTA + IMPOSTO (lado de B) */}
      {braL > 0 ? <div style={{ position: "absolute", left: X(300), top: Y(430), width: POX - 300, height: 86, transformOrigin: "100% 50%",
        transform: `scaleX(${braL}) scale(${brilhoL})` }}>
        <svg width={POX - 300} height={86} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <polygon points={`2,43 34,2 ${POX - 302},2 ${POX - 302},84 34,84`} fill="#fbf8ee" stroke={TINTA} strokeWidth={4} strokeLinejoin="round" />
          <polygon points={`8,43 36,8 36,78`} fill={AZUL} />
        </svg>
        <div style={{ position: "absolute", left: 38, right: 4, top: 6, textAlign: "center", lineHeight: 0.98, color: TINTA }}>
          <div style={{ fontSize: 37, whiteSpace: "nowrap" }}>CNPJ + NOTA</div>
          <div style={{ fontSize: 37, whiteSpace: "nowrap", color: AZUL }}>+ IMPOSTO</div>
        </div>
      </div> : null}
      {/* → SEM NOTA (lado da casa de K) */}
      {braR > 0 ? <div style={{ position: "absolute", left: X(POX), top: Y(438), width: 252, height: 72, transformOrigin: "0% 50%",
        transform: `scaleX(${braR}) scale(${brilhoR})` }}>
        <svg width={252} height={72} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <polygon points="2,2 218,2 250,36 218,70 2,70" fill="#fbf8ee" stroke={TINTA} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="216,8 244,36 216,64" fill={VERM} />
        </svg>
        <div style={{ position: "absolute", left: 6, width: 206, top: 10, textAlign: "center", fontSize: 42, lineHeight: 1, color: VERM, whiteSpace: "nowrap" }}>SEM NOTA</div>
      </div> : null}
      {/* a placa da linha, no alto */}
      {topo > 0 && recolhe < 1 ? <div style={{ ...CARTAO, position: "absolute", left: X(330), top: Y(290), width: 320, height: 134, borderRadius: 14, border: `5px solid ${TINTA}`,
        transform: `scale(${topo * (1 - recolhe)})`, opacity: 1 - recolhe, transformOrigin: "73% 100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 70, lineHeight: 0.95, paddingTop: 8, whiteSpace: "nowrap", color: VERDE }}>R$ 55 MIL</div>
        <div style={{ fontSize: 40, lineHeight: 0.95, whiteSpace: "nowrap" }}>POR ANO</div>
      </div> : null}
    </div>
  );
};
const D_PO = 10.45;
const POSTE = naPintura(<Poste />, PO.x0, PO.y0, PO.w, PO.h, D_PO, { from: T_POSTE });

// =====================================================================================================================
// o orçamento de B (px do quadro com a câmera em C_B): «REFORMA DA COZINHA · R$ 3.000», carimbos CNPJ e NOTA, adesivo
// «+ IMPOSTO»; em «sobe» o preço sobe no papel, fica vermelho e ganha a seta
// =====================================================================================================================
const OR = { x0: 468, y0: 650, w: 430, h: 560 };
const Selinho: React.FC<{ txt: string; t0: number; cor: string; rot: number }> = ({ txt, t0, cor, rot }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 0.9 * (1 - outC((NOW - t0) / 0.1));
  return (
    <div style={{ fontSize: 44, lineHeight: 1, color: cor, border: `5px solid ${cor}`, borderRadius: 10, padding: "8px 14px 2px", transform: `rotate(${rot}deg) scale(${k})`,
      opacity: clamp((NOW - t0) / 0.04), whiteSpace: "nowrap", background: "rgba(255,255,255,.6)" }}>{txt} ✔</div>
  );
};
const Orcamento: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_CARD), sai = Math.pow(lin(NOW, T_W0 + 0.02, T_W0 + 0.24), 2);
  const sobe = outC(lin(NOW, T_SOBE, T_SOBE + 0.22)), adesivo = pulo(NOW, T_ST_IMP);
  if (k <= 0) return null;
  return (
    <div style={{ ...CARTAO, position: "absolute", inset: 0, transform: `translate(${-sai * 500}px, ${sai * 200}px) rotate(${3 - sai * 20}deg) scale(${k})`,
      transformOrigin: "20% 90%", opacity: 1 - lin(NOW, T_W0 + 0.15, T_W0 + 0.25), overflow: "visible" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontSize: 30, color: CINZA, letterSpacing: 3 }}>ORÇAMENTO</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontSize: 48, lineHeight: 0.98 }}>REFORMA DA<br />COZINHA</div>
      <div style={{ position: "absolute", left: 28, right: 28, top: 172, height: 5, background: TINTA, opacity: 0.25, borderRadius: 3 }} />
      {/* o preço: sobe no papel em «sobe» */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 196 - 46 * sobe, textAlign: "center", fontSize: 100, lineHeight: 1, whiteSpace: "nowrap",
        color: sobe > 0.5 ? VERM : TINTA, transform: `scale(${1 + 0.1 * sobe * bump(NOW, T_SOBE, 0.4)})` }}>R$ 3.000</div>
      {sobe > 0 ? <svg width={80} height={150} style={{ position: "absolute", right: -46, top: 150 - 40 * sobe, overflow: "visible", transform: `scale(${sobe})`, transformOrigin: "50% 100%" }}>
        <polygon points="40,0 80,56 56,56 56,150 24,150 24,56 0,56" fill={VERM} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      </svg> : null}
      {/* adesivo «+ IMPOSTO» */}
      {adesivo > 0 ? <div style={{ position: "absolute", left: 60, right: 60, top: 318, transform: `rotate(-4deg) scale(${adesivo})`, background: VERM, color: "#fff",
        border: `5px solid ${TINTA}`, borderRadius: 12, textAlign: "center", fontSize: 58, lineHeight: 1, padding: "12px 0 4px", whiteSpace: "nowrap", boxShadow: "0 6px 12px rgba(0,0,0,.35)" }}>+ IMPOSTO</div> : null}
      {/* os carimbos da papelada */}
      <div style={{ position: "absolute", left: 22, top: 430 }}><Selinho txt="CNPJ" t0={T_ST_CNPJ} cor={AZUL} rot={-7} /></div>
      <div style={{ position: "absolute", right: 22, top: 448 }}><Selinho txt="NOTA" t0={T_ST_NOTA} cor={VERDE} rot={5} /></div>
    </div>
  );
};
const D_OR = 9.7;
const ORC = tela(<Orcamento />, C_B, D_OR, OR.x0, OR.y0, OR.w, OR.h, { from: T_CARD - 0.02, to: T_W0 + 0.3 });

// =====================================================================================================================
// K · a seta vermelha do braço SEM NOTA até o peito dela, «O RISCO É SEU» (px do quadro com a câmera em C_K)
// =====================================================================================================================
const SX = { x0: 360, y0: 560, w: 460, h: 470 };
const Seta: React.FC = () => {
  const NOW = useNow(), p = outC(lin(NOW, T_SETA, T_SETA_FIM)), sai = lin(NOW, T_ROTULO_SAI - 0.1, T_ROTULO_SAI + 0.05);
  if (p <= 0 || sai >= 1) return null;
  const x0 = 210, y0 = 20, cx = 160, cy = 360, x1 = 360, y1 = 420, L = 620;
  const ang = Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI;
  return (
    <svg width={SX.w} height={SX.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - sai }}>
      <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={TINTA} strokeWidth={30} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="#e0261c" strokeWidth={18} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {p > 0.95 ? <g transform={`translate(${x1} ${y1}) rotate(${ang})`}><polygon points="16,0 -44,-32 -44,32" fill="#e0261c" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" /></g> : null}
    </svg>
  );
};
const D_SX = 10.1;
const SETA = tela(<Seta />, C_K, D_SX, SX.x0, SX.y0, SX.w, SX.h, { from: T_SETA, to: T_ROTULO_SAI + 0.1 });
const RO = { x0: 196, y0: 1000, w: 380, h: 210 };
const Rotulo: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW, T_ROTULO), sai = outC(lin(NOW, T_ROTULO_SAI - 0.12, T_ROTULO_SAI + 0.04));
  if (k <= 0 || sai >= 1) return null;
  return (
    <div style={{ ...CARTAO, position: "absolute", inset: 0, border: `7px solid ${VERM}`, transform: `rotate(-3deg) scale(${k * (1 - sai)})`, opacity: 1 - sai,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: 84, lineHeight: 0.95, paddingTop: 12, whiteSpace: "nowrap" }}>O RISCO</div>
      <div style={{ fontSize: 92, lineHeight: 0.95, whiteSpace: "nowrap", color: VERM }}>É SEU</div>
    </div>
  );
};
const ROTULO = tela(<Rotulo />, C_K, 9.9, RO.x0, RO.y0, RO.w, RO.h, { from: T_ROTULO - 0.02, to: T_ROTULO_SAI + 0.1 });

// a placa «REFORMA ADIADA» (obj-placa, texto por código na tábua) cai e finca na calçada na frente de K
const D_PL = 10.35;
const PL = { px: 760, py: 1076, ph: 272 };
const plCai = (tt: number) => (tt < T_PLACA_BATE ? -900 * Math.pow(1 - lin(tt, T_PLACA, T_PLACA_BATE), 2) : -16 * Math.exp(-(tt - T_PLACA_BATE) / 0.06) * Math.abs(Math.sin((tt - T_PLACA_BATE) * 30)));
const plRot = (tt: number) => (tt < T_PLACA_BATE ? -9 * (1 - lin(tt, T_PLACA, T_PLACA_BATE)) : 5 * Math.exp(-(tt - T_PLACA_BATE) / 0.18) * Math.sin((tt - T_PLACA_BATE) * 26));
const plMv = mvW(D_PL, (tt) => ({ dy: pw(REA, plCai(tt), D_PL), rot: plRot(tt) }));
const PLP = Wc(REA, PL.px, PL.py, D_PL);
const PLACA: Layer = { src: "obj-placa.png", x: (PLP[0] * F) / D_PL, y: (PLP[1] * F) / D_PL, h: (pw(REA, PL.ph, D_PL) * F) / D_PL, d: D_PL, base: true, shadow: true,
  from: T_PLACA, mv: plMv };
// a tábua da placa: y 4–46% da altura da imagem, x 1–99%
const TB = { w: PL.ph * asp("obj-placa") * 0.9, h: PL.ph * 0.36 };
const TabuaTxt: React.FC = () => (
  <div style={{ ...BALOO, position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: VERM, transform: "rotate(-2deg)" }}>
    <div style={{ fontSize: 46, lineHeight: 0.95, paddingTop: 6, whiteSpace: "nowrap" }}>REFORMA</div>
    <div style={{ fontSize: 50, lineHeight: 0.95, whiteSpace: "nowrap", color: TINTA }}>ADIADA</div>
  </div>
);
const TABUA: Layer = { ...naPintura(<TabuaTxt />, PL.px - TB.w / 2, PL.py - PL.ph + PL.ph * 0.07, TB.w, TB.h, D_PL - 0.01, { from: T_PLACA }),
  mv: (tt: number) => {
    // a tábua gira com a placa em volta do pé dela
    const m = plMv(tt), r = ((plRot(tt) * Math.PI) / 180), cy = pw(REA, PL.ph * 0.68, D_PL - 0.01) * F / (D_PL - 0.01);
    return { dx: (m.dx ?? 0) + Math.sin(r) * cy, dy: (m.dy ?? 0) + (1 - Math.cos(r)) * cy, rot: plRot(tt) };
  } };

// =====================================================================================================================
// o fim: o vidro do ponto de ônibus acende com o guichê (o portal), o carimbo, o mergulho
// =====================================================================================================================
const D_J = 30.5;
const JAN_PX: V2 = [648, 712], JAN_PH = 150;                          // centro e altura em px da pintura (a luz do ponto, x 619–678)
const JAN_C = Wc(REA, JAN_PX[0], JAN_PX[1], D_J);
const HP = JAN_PH * (REA.h / REA.H);                                  // altura vista com a câmera em z = 0
const JAN0 = janelaL(GUI, [], JAN_C[0], JAN_C[1], D_J, HP, 0.5625, { moldura: "nenhuma" });
const Vidro: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const NOW = useNow(), o = 0.4 * (1 - lin(NOW, T_MERG, T_MERG + 0.2)), mold = 1 - lin(NOW, T_MERG + 0.05, T_MERG + 0.25);
  return (
    <div style={{ position: "relative" }}>
      {mold > 0.01 ? <div style={{ position: "absolute", inset: -7, background: "#2f3337", border: "2px solid #15181a", borderRadius: 3, opacity: mold }} /> : null}
      {children}
      {o > 0.01 ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,240,220,.85) 46%, rgba(255,255,255,0) 60%)", opacity: o }} /> : null}
    </div>
  );
};
const JANELA: Layer = { ...JAN0, html: <Vidro>{JAN0.html}</Vidro>, from: T_LUZ, mv: (tt) => ({ o: outC(lin(tt, T_LUZ, T_LUZ + 0.35)) }) };

// a câmera: um caminho só para o capítulo
const T_FIN = T_FIMM, K_FIN = Math.exp(-(T_FIN - T_ESC) / 0.17), SOCO = 1 + 0.12 * K_FIN + 0.03 * Math.min(1, K_FIN / 0.1);
const cam: Key[] = [
  K(A4, [0, 0], 0, 0),
  K(A4 + 0.14, [0, 0], 0, 0, "l"),                            // quadro 0 parado (o mesmo da janela do capítulo 3)
  kc(T_B_IN + 0.5, C1, "io"),                                  // sobe um pouco: a calçada e o céu das placas
  kc(T_LINHA - 0.02, C1, "l", 0, 6, -4, 0.06),                 // pousa: a faixa e o poste
  kc(T_SAIDAS + 0.3, C1b, "o"),                                // «saídas.»: os dois braços
  kc(T_TIRA - 0.02, C1b, "l", 0, 4, -2, 0.04),
  kc(T_TIRA + 0.45, C_B, "io"),                                // «Tira o CNPJ»: B e o orçamento
  kc(T_NOTA, C_B, "l", 0, 6, -4, 0.1),
  kc(T_PRECO - 0.06, C_B, "l", 0, 10, -6, 0.16),
  kc(T_SOBE + 0.26, C_Bz, "o"),                                // «o preço sobe»: um passo até o papel
  kc(T_W0, C_Bz, "l", 0, 4, -4, 0.04),
  kc(T_W1, C_K, "io"),                                         // chicote até K
  kc(T_RISCO, C_K, "l", 0, 6, -4, 0.06),
  kc(T_CONTRATA + 0.3, C_K, "o", 0, 12, -6, 0.18),             // a seta chegou: um passinho
  kc(T_AI2 + 0.05, C_K, "l", 0, 14, -8, 0.2),
  kc(T_CONTA - 0.05, C_K2, "io"),                              // «a família faz a conta»: perto de K
  kc(T_PLACA - 0.02, C_K2, "l", 0, -6, 4, 0.06),
  kc(T_PLACA_BATE + 0.2, C_K2, "o", 0, -10, 26, 0.02),         // a placa finca: a câmera acompanha um pouco
  kc(T_V0, C_K2, "l", 0, -12, 28, 0.04),
  kc(T_V1, C_B2, "io"),                                        // chicote de volta para B
  kc(T_TRAB, C_B2, "l", 0, 0, 0, 0.12),
  kc(T_CUSTO - 0.1, C_B2, "l", 0, 0, 0, 0.22),                 // encosta devagar em B parado
  kc(T_CUSTO + 0.75, C_FIM, "io"),                             // «O custo da regra»: a rua inteira
  kc(T_BATE, C_FIM, "l", 0, 0, 0, 0.04),
  kc(T_MERG, C_FIM, "l", 0, 4, 0, 0.1),
];
const c0 = camAt(cam, T_MERG);
cam.push(...mergulho(T_MERG + 0.01, T_FIN, [c0[1], c0[2]], c0[3], JAN_C, D_J, HP, 9, (2 * FRAME.H2) / SOCO));
{ const u = cam[cam.length - 1]; cam.push([B4, u[1], u[2], u[3], 0, "l"]); }

// o carimbo «O CUSTO CAI EM QUEM TEM MENOS ESCOLHA», preso à tela abaixo do vidro do ponto (fora da faixa da curtida, y 11–29%,
// e da legenda, 66–76%); some para a esquerda logo antes do mergulho (antes de a câmera passar da profundidade dele)
const SE = { dw: 640, dh: 330 };
const Selo: React.FC = () => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Marca txt={<><div style={{ fontSize: 62 }}>O CUSTO CAI</div><div style={{ fontSize: 62, marginTop: 2 }}>EM QUEM TEM</div><div style={{ fontSize: 74, marginTop: 2 }}>MENOS ESCOLHA</div></>}
        t0={T_BATE} fs={62} cor={VERM} rot={-5} fundo="rgba(253,250,241,.94)" />
    </div>
    <div style={{ position: "absolute", left: SE.dw / 2, top: SE.dh / 2 - 60 }}><Carimbo bate={T_BATE} larg={300} cor={VERM} /></div>
  </div>
);
const T_SELO_SAI = T_MERG - 0.09;
const seloPath = (tt: number) => {
  const q = Math.pow(lin(tt, T_SELO_SAI, T_SELO_SAI + 0.12), 2);
  return { x: 452 - q * 1000, y: 1100 + q * 120, h: SE.dh * 0.85,   // x ≈ 190–715: fora da placa «REFORMA ADIADA» (x ≥ 735)
    rot: -q * 20, o: tt < T_BATE - 0.45 ? 0 : 1 };
};
const SELO = presa(cam, folha(<Selo />, SE.dw, SE.dh, 5.95, { from: T_BATE - 0.45, to: T_SELO_SAI + 0.13 }), seloPath);

// =====================================================================================================================
// camadas e plano
// =====================================================================================================================
const rua = (): Layer[] => [...nitido(fatias(REA)).map((l) => ({ ...l, to: A4 + 0.3 })), ...fatias(REA).map((l) => ({ ...l, from: A4 + 0.3, sharp: false }))];
const ATM = { poeira: 12, seed: 431, de: A4, raios: { x: 0.86, ang: -22, cor: "rgba(255,214,150,.5)", forca: 0.3 } };
const borra = (tt: number) => sino(tt, T_W0 + 0.03, T_WC, T_W1 - 0.02, 26) + sino(tt, T_V0 + 0.03, T_VC, T_V1 - 0.02, 26);
const foco = (tt: number) => D_P + (D_J - D_P) * outC(lin(tt, T_MERG, T_MERG + 0.2));
const shot: Shot = { a: A4, b: B4, fade: 0, hits: [T_SOBE, T_ESC], tone: "url(#c4a)", cam, focus: foco, atmos: ATM,
  layers: [fonteL("c4a", cam, borra), ...rua(), JANELA, FAIXA, cC, bB, kK, CRACHA_K, POSTE, PLACA, TABUA, ORC, SETA, ROTULO, SELO] };

export const SHOTS: Shot[] = [shot];
void R_B2;
export const SONDA = { C1, C1b, C_B, C_Bz, C_K, C_K2, C_B2, C_FIM, R_B, R_K, JAN_C, HP, SOCO, T_MERG, T_FIN, cam };
