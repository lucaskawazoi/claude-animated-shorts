// Capítulo 2 do Short da despachante (The Economics Of, terça 15/12/2026), de T1 a T2: «…truck is stuck outside the
// airport fence. Wait for my truck, or no deal. Wait, and your plane gets home fifty minutes late. Fifty minutes. So
// what? After landing, your plane flies a night run for a package hub.»
// A · a cerca (T1 → TC). Abre no cerca-v em [0, 0], z = 0, sem ninguém (o motorista está fora do quadro, à direita, e a
//     prancheta está de lado, virada pelo vento). A câmera empurra até o caminhão parado na chuva e corre pela cerca até
//     o portão fechado, onde o motorista espera DE COSTAS (a voz do cliente vem do telefone dela: ninguém de boca à
//     vista). Na voz do cliente a luz vira neon (A1 → A2: dissolução de 0,3 s para o tom forte e o brilho magenta do
//     sinal). «or no deal»: a prancheta «ACCEPTED: ____» em branco, presa ao portão. «Wait, and your plane…»: o relógio
//     do poste dispara; em «fifty» trava em 50 min com impacto e entra «+50 MIN», câmera parada, motorista fora do quadro.
//     Em «minutes» a câmera puxa de volta até [0, 0] e corta (TC) para…
// B · a sala (TC → T2). …a mesma imagem dentro do pontinho âmbar do monitor da rota, e a puxada continua até pousar
//     nela, que olha o relógio de pulso de testa franzida («So what?»). «After landing»: ela vira o mostrador para a
//     câmera; em «flies» o mostrador vira janela do centro de triagem e a câmera mergulha nele; em T2 («hub») a pintura
//     do triagem-v enche o quadro (inteira, sem ninguém: é o quadro de abertura do capítulo 3).
//     O mostrador é pequeno demais para o motor (camada a menos de 0,25 de distância da câmera não é desenhada): o fim
//     do mergulho vai para o plano B2, a mesma cena com toda profundidade × LAMBDA e a câmera × LAMBDA, que projeta
//     idêntico. A troca é num quadro em que só o recorte dela (opaco) e o mostrador aparecem.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME } from "../quempaga/motor";
import type { Key, Layer, Shot } from "../quempaga/motor";
import { F, K, mergulho, mergulhoJanela, medidas, clamp } from "../quempaga/kit";
import { cena, Wc, pxc, fatias, nitido, figP, Pg, useNow, lin, FONT, asp } from "../quempaga/camadas";
import type { Cena, V2 } from "../quempaga/camadas";
import { mira, soma, Doc, Hw, BALOO } from "../quempaga/pix-pecas";
import { t, fim } from "./base";
import { T1, T2, SALA, OP0, D_OP, D_MON, rota } from "./sala";
import { COR } from "./pecas";
import type { NumDef } from "./pecas";
import MED2 from "./medidas-cap2.json";

medidas(MED2);

// ---------- tempos (todos da voz) ----------
const T_FENCE = t("pista-a", "fence");
const T_VIRA = t("pista-b", "Wait");               // a voz do cliente ao telefone: a luz vira neon
const T_NO = t("pista-b", "no");
const T_WAIT2 = t("pista-c", "Wait");             // o relógio dispara
const T_FIFTY = t("pista-c", "fifty");            // trava em 50 min: impacto, «+50 MIN»
const T_MIN = t("janela", "minutes");             // «Fifty minutes.»: o número sai e a câmera puxa para fora
const TC = T_MIN + 0.33;                          // corte cerca → sala (a cerca dentro do pontinho âmbar)
const TL = fim("janela", "what") - 0.15;          // pousa nela em «So what?»
const T_AFTER = t("janela", "After");             // ela vira o mostrador para a câmera
const T_PUSH = T_AFTER + 0.3;
const T_FLIES = t("janela", "flies");             // o mostrador vira janela do centro de triagem
const TD = t("janela", "night") + 0.09;           // começa o mergulho no mostrador
const T_PE = TD - 0.25;
const T_VENTO = T1 + 0.35;                        // a prancheta gira de volta para a frente (some no corte de entrada)

// ---------- A · a cerca ----------
const CERCA = cena("cerca-v", [40, 30.58, 15.48, 9.34, 6], 1024, 1536);
// pintura (1024 × 1536): caminhão x 0–480 (cabine 200–480, y 555–870); portão x 548–895, y 590–815, poste do meio x 730;
// poste do sinal vermelho x 917 (sinal y 545–575); chão diante do portão (y 820–975) na p2; asfalto molhado da frente
// (y 921–1290) na p3. O quadro em z = 0 mostra x 166–858.
const D_P2 = 15.48 - 0.01;                        // peças presas ao portão e ao poste
const D_MOT = 9.34 - 0.01;                        // o motorista pisa em (895, 1000): p3 (fatias.py ponto)
const MOT = figP(CERCA, "eo2-courier-costas", 895, 1000, D_MOT, 190); // fora do quadro em z = 0 (borda esquerda em x 861)
const TOM = "saturate(1.55) contrast(1.08) hue-rotate(-12deg) brightness(1.04)"; // a virada para o neon

// peça desenhada presa à pintura da cerca: centro (px, py) e tamanho pw × ph em px da pintura, na profundidade d,
// desenhada em dw × dh. A mesma peça vira camada do mundo (A) e item da janela da cerca no monitor (B).
type Peca = { d: number; px: number; py: number; pw: number; ph: number; dw: number; dh: number; el: React.ReactNode };
const camada = (p: Peca, extra: Partial<Layer> = {}): Layer =>
  Hw(p.el, Wc(CERCA, p.px, p.py, p.d), p.d, (p.pw * pxc(CERCA) * p.d) / F, (p.ph * pxc(CERCA) * p.d) / F, p.dw, p.dh, extra);
type Item = { d: number; no: React.ReactNode };
const item = (p: Peca): Item => ({
  d: p.d,
  no: <div style={{ position: "absolute", left: p.px - p.pw / 2, top: p.py - p.ph / 2, width: p.pw, height: p.ph }}><Doc w={p.pw} h={p.ph} dw={p.dw} dh={p.dh}>{p.el}</Doc></div>,
});
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// chuva andando (a pintura já tem chuva parada): riscos que caem inclinados; entra em 0,6 s (a foto do portal não tem)
const CH_W = 1434, CH_H = 2150;                   // 1,4 × a pintura, centrada nela
const Chuva: React.FC<{ n: number; seed: number; larg: number; o: number }> = ({ n, seed, larg, o }) => {
  const NOW = useNow(), entra = clamp((NOW - T1) / 0.6);
  if (entra <= 0) return null;
  return (
    <svg width={CH_W} height={CH_H} style={{ position: "absolute", left: 0, top: 0, opacity: o * entra }}>
      {Array.from({ length: n }, (_, i) => {
        const x = r01(i, seed) * CH_W, v = 1500 + r01(i, seed + 3) * 700, L = 26 + r01(i, seed + 4) * 30;
        const y = ((r01(i, seed + 2) * (CH_H + 80) + v * NOW) % (CH_H + 80)) - 80;
        return <line key={i} x1={x} y1={y} x2={x - 0.22 * L} y2={y + L} stroke="rgba(205,228,255,1)" strokeOpacity={0.35 + 0.45 * r01(i, seed + 5)} strokeWidth={larg} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// a prancheta presa num gancho do portão: no corte de entrada está de lado (invisível) e o vento a gira até ficar de
// frente, assentando antes de a câmera chegar. «ACCEPTED» com a linha em branco (a carga ainda não foi aceita).
const Prancheta: React.FC = () => {
  const NOW = useNow(), a = NOW - T_VENTO;
  const giro = a <= 0 ? 90 : 90 * Math.exp(-4.2 * a) * Math.cos(5.2 * a);
  return (
    <div style={{ width: 460, height: 620, perspective: 900 }}>
      <div style={{ width: 460, height: 620, position: "relative", transform: `rotateY(${giro}deg)`, transformOrigin: "50% 0" }}>
        <div style={{ position: "absolute", left: 200, top: -6, width: 60, height: 52, border: "9px solid #9aa4ad", borderBottom: "none", borderRadius: "30px 30px 0 0", boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, top: 30, width: 460, height: 590, borderRadius: 22, background: "linear-gradient(160deg, #8f5f2e, #5a3716)" }} />
        <div style={{ ...BALOO, position: "absolute", left: 34, top: 104, width: 392, height: 488, borderRadius: 6, padding: "40px 30px 0", boxSizing: "border-box",
          background: "linear-gradient(#f6f3ea, #e3ddcc)", color: "#1b2530", whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 40, lineHeight: 1, letterSpacing: 2, color: "#56616d" }}>GATE 4 · TRUCK</div>
          <div style={{ height: 5, background: "#56616d", margin: "16px 0 48px" }} />
          <div style={{ fontSize: 64, lineHeight: 1 }}>ACCEPTED:</div>
          <div style={{ height: 7, background: "#1b2530", marginTop: 96 }} />
          <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 44, fontSize: 40, lineHeight: 1, color: "#56616d" }}>
            <div style={{ width: 40, height: 40, border: "6px solid #56616d", borderRadius: 4, boxSizing: "border-box" }} />YES
            <div style={{ width: 40, height: 40, border: "6px solid #56616d", borderRadius: 4, boxSizing: "border-box", marginLeft: 26 }} />NO
          </div>
          {[[60, 150, 14], [300, 120, 10], [210, 330, 16], [90, 390, 9], [330, 300, 12]].map(([x, y, r], i) => (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2.4, borderRadius: "50%", background: "rgba(140,170,200,.28)", border: "2px solid rgba(255,255,255,.5)" }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 140, top: 62, width: 180, height: 70, borderRadius: 14, background: "linear-gradient(#eef2f5, #8f99a3)", border: "5px solid #47505a", boxSizing: "border-box" }} />
      </div>
    </div>
  );
};

// o relógio do poste do sinal, com anel de neon: em «Wait,» o ponteiro dos minutos dispara (acelerando) e a fatia
// vermelha do atraso cresce atrás dele; em «fifty» trava em 50 min e não se mexe mais
const Relogio: React.FC = () => {
  const NOW = useNow();
  const u = clamp((NOW - T_WAIT2) / (T_FIFTY - T_WAIT2)), min = NOW >= T_FIFTY ? 50 : 50 * Math.pow(u, 2.2);
  const am = (min * 6 * Math.PI) / 180, ah = ((60 + min * 0.5) * Math.PI) / 180, R = 172;
  const pt = (a: number, r: number) => `${228 + r * Math.sin(a)} ${228 - r * Math.cos(a)}`;
  const fatia = min > 0.05 ? `M 228 228 L ${pt(0, R - 6)} A ${R - 6} ${R - 6} 0 ${min > 30 ? 1 : 0} 1 ${pt(am, R - 6)} Z` : "";
  return (
    <svg width={456} height={540} viewBox="0 0 456 540">
      <rect x={213} y={396} width={30} height={124} fill="#2f343a" />
      <circle cx={228} cy={228} r={194} fill="none" stroke={COR.magenta} strokeOpacity={0.12} strokeWidth={46} />
      <circle cx={228} cy={228} r={194} fill="none" stroke={COR.magenta} strokeOpacity={0.28} strokeWidth={24} />
      <circle cx={228} cy={228} r={194} fill="none" stroke="#ffd0f4" strokeWidth={8} />
      <circle cx={228} cy={228} r={186} fill="#1a1e23" />
      <circle cx={228} cy={228} r={R} fill="#f2eee3" />
      {fatia ? <path d={fatia} fill="rgba(215,40,46,.88)" /> : null}
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * 6 * Math.PI) / 180, g = i % 5 === 0;
        return <line key={i} x1={228 + (R - (g ? 30 : 14)) * Math.sin(a)} y1={228 - (R - (g ? 30 : 14)) * Math.cos(a)} x2={228 + (R - 4) * Math.sin(a)} y2={228 - (R - 4) * Math.cos(a)} stroke="#1a1e23" strokeWidth={g ? 9 : 3} />;
      })}
      <line x1={228} y1={228} x2={228 + 96 * Math.sin(ah)} y2={228 - 96 * Math.cos(ah)} stroke="#1a1e23" strokeWidth={16} strokeLinecap="round" />
      <line x1={228 - 24 * Math.sin(am)} y1={228 + 24 * Math.cos(am)} x2={228 + 150 * Math.sin(am)} y2={228 - 150 * Math.cos(am)} stroke="#1a1e23" strokeWidth={10} strokeLinecap="round" />
      <circle cx={228} cy={228} r={14} fill={COR.vermelho} />
    </svg>
  );
};

// o brilho magenta do sinal do portão depois da virada (só no A2, que entra por dissolução)
const Brilho: React.FC = () => (
  <div style={{ width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,90,215,.62) 0%, rgba(255,63,208,.26) 32%, rgba(255,63,208,0) 70%)" }} />
);

const P_PRANCHETA: Peca = { d: D_P2, px: 812, py: 712, pw: 46, ph: 62, dw: 460, dh: 620, el: <Prancheta /> };
const P_RELOGIO: Peca = { d: D_P2, px: 917, py: 505, pw: 76, ph: 90, dw: 456, dh: 540, el: <Relogio /> };     // mostrador em (917, 498), r 30
const P_BRILHO: Peca = { d: D_P2 + 0.005, px: 917, py: 560, pw: 260, ph: 260, dw: 260, dh: 260, el: <Brilho /> };
const P_CHUVA_LONGE: Peca = { d: 25, px: 512, py: 768, pw: CH_W, ph: CH_H, dw: CH_W, dh: CH_H, el: <Chuva n={130} seed={3} larg={2.2} o={0.5} /> };
const P_CHUVA_PERTO: Peca = { d: 7, px: 512, py: 768, pw: CH_W, ph: CH_H, dw: CH_W, dh: CH_H, el: <Chuva n={70} seed={11} larg={3.4} o={0.55} /> };

// A faixa da cerca. O fatiador pôs a tela (que deixa ver o pátio através dela) na p1, a 30,58, e o chão e o alto do
// portão na p2: com a câmera funda o portão se rasga ao meio e aparece o fundo repintado. Esta faixa da própria pintura
// (y 440–860, borda de cima esfumada) vai na profundidade da p2, logo à frente dela: em z = 0 é idêntica; ao avançar,
// cerca, portão, caminhão e chão andam juntos (a tela perde a paralaxe com o pátio, que é o preço).
// A faixa desce até y 1150 (o asfalto, que em z = 0 fica atrás da p3): quando a câmera funda sobe, a costura entre o
// chão da p2 (até y ≈ 916) e o asfalto da p3 (de y ≈ 921) abre no pé do quadro e mostra este asfalto, não o fundo.
const faixa = (y0: number, y1: number, d: number, mascara: string): Peca => ({
  d, px: CERCA.W / 2, py: (y0 + y1) / 2, pw: CERCA.W, ph: y1 - y0, dw: CERCA.W, dh: y1 - y0,
  el: (
    <div style={{ width: CERCA.W, height: y1 - y0, overflow: "hidden", position: "relative", WebkitMaskImage: mascara, maskImage: mascara }}>
      <Img src={staticFile(`${FRAME.dir}${CERCA.nome}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: -y0, width: CERCA.W, height: CERCA.H }} />
    </div>
  ),
});
const P_FAIXA = faixa(440, 1150, 15.48, "linear-gradient(to bottom, transparent 0px, #000 30px)");

const motorista = (): Layer => Pg(MOT.src, MOT.x, MOT.yF, MOT.d, MOT.hw, { sharp: true, life: 0 });
// as faixas vêm logo depois das fatias: mesma profundidade da p2/p3 e, na ordenação estável do motor, por cima delas
const camadasA = (neon: boolean): Layer[] => [FONT, ...nitido(fatias(CERCA)), camada(P_FAIXA), camada(P_CHUVA_LONGE), camada(P_RELOGIO), camada(P_PRANCHETA),
  ...(neon ? [camada(P_BRILHO)] : []), motorista(), camada(P_CHUVA_PERTO)];

// ---------- câmera da cerca ----------
// limites das beiradas (bordas.json; confere.ts): à direita, a p3 aguenta cx ≤ 747 − 54·(9,34 − z) e a p4 cx ≤ 480 −
// 54·(6 − z) enquanto está à frente da câmera; por isso o motorista (à direita) só é enquadrado com z > 5,75 (p4 atrás).
const F1 = Wc(CERCA, 400, 750, D_P2), Z_F1 = 3.8;                    // o caminhão parado
const MOT_C = Wc(CERCA, 895, 905, D_MOT);                              // meio do corpo do motorista
const Z_F2 = 6.3, F2 = mira(MOT_C, D_MOT, Z_F2, 0.45, 0.52);          // ele de costas diante do portão, a prancheta ao lado
const Z_F2b = 6.75, F2b = mira(MOT_C, D_MOT, Z_F2b, 0.43, 0.5);
const PRA = Wc(CERCA, 812, 712, D_P2), Z_F3 = 12.6;                  // a prancheta enche o meio do quadro
// antes de avançar, a câmera sobe para a altura da prancheta: o motorista (à frente, d 9,33) sai por baixo do quadro
// em vez de passar gigante pela lente
const SOBE: V2 = [600, -150], Z_SOBE = 7.2;
const REL = Wc(CERCA, 917, 498, D_P2), Z_F4 = 11.5;
// o relógio à direita, «+50 MIN» à esquerda; a prancheta (abaixo e à esquerda) fica fora do quadro
const F4 = mira(REL, D_P2, Z_F4, 0.76, 0.46);
const CAM_A: Key[] = [
  K(T1, [0, 0], 0, 0),
  K(T1 + 1.15, F1, Z_F1, -0.8, "o"),                // segue o embalo do mergulho e assenta no caminhão
  K(T_FENCE + 0.2, F2, Z_F2, 0.5, "io"),            // corre pela cerca até o portão: o motorista espera de costas
  K(T_NO - 0.35, F2b, Z_F2b, 0, "l"),               // «Wait for my truck»: quase parada nele
  K(T_NO, SOBE, Z_SOBE, 0, "io"),                   // «or no deal»: sobe à prancheta…
  K(T_NO + 0.32, PRA, Z_F3, 0, "o"),                // …e chega nela: «ACCEPTED» em branco
  K(T_WAIT2 - 0.02, soma(PRA, [0, 4]), Z_F3 + 0.15, 0, "l"),
  K(T_FIFTY - 0.42, F4, Z_F4, 0, "io"),             // sobe ao relógio, que já disparou
  K(T_FIFTY, F4, Z_F4 + 0.12, 0, "o"),
  K(T_MIN, F4, Z_F4 + 0.12, 0, "l"),                // parada enquanto «+50 MIN» se lê
  K(TC, [0, 0], 0, 0, "i"),                         // puxa para fora, acelerando até o corte
];
const sA1: Shot = { a: T1, b: T_VIRA, fade: 0, focus: 15.48, cam: CAM_A, layers: camadasA(false) };
const sA2: Shot = { a: T_VIRA, b: TC, fade: 0.3, focus: 15.48, cam: CAM_A, layers: camadasA(true), tone: TOM, hits: [T_FIFTY] };

// ---------- B · a sala ----------
// a janela da cerca no monitor da rota: a cerca inteira (fatias + peças + motorista, na ordem das profundidades) como
// está em TC com a câmera em [0, 0], z = 0, com o mesmo tom do A2; centrada no pontinho âmbar
const JanelaP: React.FC<{ c: Cena; itens: Item[]; w: number; h: number; filtro?: string }> = ({ c, itens, w, h, filtro }) => {
  const k = (h * c.h) / (2 * FRAME.H2) / c.H, ox = w / 2 - (c.W * k) / 2, oy = h / 2 - (c.H * k) / 2;
  const ord = [...itens].sort((a, b) => b.d - a.d);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
      <div style={{ position: "absolute", left: ox, top: oy, width: c.W, height: c.H, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {ord.map((it, i) => <React.Fragment key={i}>{it.no}</React.Fragment>)}
      </div>
    </div>
  );
};
const ITENS_CERCA: Item[] = [
  ...CERCA.ds.map((d, i) => ({ d, no: <Img src={staticFile(`${FRAME.dir}prof/${CERCA.nome}-p${i}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: CERCA.W, height: CERCA.H }} /> })),
  { d: MOT.d, no: (() => { const ph = 190, pw = ph * asp(MOT.src); return (
    <>
      <div style={{ position: "absolute", left: 895 - ph * 0.21, top: 1000 - ph * 0.03, width: ph * 0.42, height: ph * 0.05, background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
      <Img src={staticFile(`${FRAME.dir}${MOT.src}.png`)} maxRetries={10} style={{ position: "absolute", left: 895 - pw / 2, top: 1000 - ph, width: pw, height: ph }} />
    </>); })() },
  ...[P_FAIXA, P_CHUVA_LONGE, P_RELOGIO, P_PRANCHETA, P_BRILHO, P_CHUVA_PERTO].map(item),
];
const D_JAN = D_MON - 0.006;
const PONTO: V2 = [887.4, 422.9];                 // o pontinho âmbar (sala.tsx: Rota (84, 104) do viewBox, no MON de 110 × 143 em (850, 380))
const JAN_HP = 36, JAN_W = (JAN_HP * 9) / 16;     // altura da janela vista em z = 0 (≈ o anel do pontinho)
const JAN_C = Wc(SALA, PONTO[0], PONTO[1], D_JAN);

// ela: a mesma posição do quadro 0 (pé em (600, 1330), 860 px de pintura). op-relogio olha o relógio; eo2-op-mostra
// vira o mostrador para a câmera (mostrador medido no recorte 544 × 1498: centro (341,5; 393), vidro r 19,25, aro r 23)
const OP_REL = Pg("op-relogio", OP0.x, OP0.yF, D_OP, OP0.hw, { sharp: true, life: 0, to: T_AFTER,
  mv: (tt) => ({ rot: 0.6 * Math.sin(tt * 2.6), s: 1 + 0.006 * Math.sin(tt * 5.2) }) });
const OP_MOS = Pg("eo2-op-mostra", OP0.x, OP0.yF, D_OP, OP0.hw, { sharp: true, life: 0, from: T_AFTER });
const MOS_W = OP0.hw * asp("eo2-op-mostra");
const DIAL: V2 = [OP0.x - MOS_W / 2 + (341.5 / 544) * MOS_W, OP0.yF - OP0.hw + (393 / 1498) * OP0.hw];
const R_IN = 19.25, R_OUT = 23.4;
const DIAL_OUT = ((2 * R_OUT) / 1498) * OP0.hw;                       // lado da camada (mundo, d = 6)
const HP_IN = ((2 * R_IN) / 1498) * OP0.hw * F / D_OP;              // o vidro visto em z = 0 (px)
const HF = 2350;                                                     // o vidro enche o quadro (diagonal 2203) com folga
const CAB_REL = [OP0.x - (OP0.hw * asp("op-relogio")) / 2 + 0.483 * OP0.hw * asp("op-relogio"), OP0.yF - OP0.hw + 0.112 * OP0.hw] as V2;

// o mostrador por cima do pintado: aro de aço e, no vidro, o centro de triagem na escala em que estará quando o vidro
// tiver HF de diâmetro na tela (a pintura com 2400 de altura, centrada: o capítulo 3 em [0, 0], z = 0). O azul do
// mostrador some em «flies»; ponteiros e marcas somem no mergulho
const DW = 600, RP = (DW / 2) * (R_IN / R_OUT);
const Mostrador: React.FC = () => {
  const NOW = useNow();
  const face = 1 - lin(NOW, T_FLIES, T_FLIES + 0.5), maos = 1 - lin(NOW, TD + 0.2, TD + 0.7);
  const ph = (2 * RP * 2400) / HF, pw = (ph * 1024) / 1536;
  const ang = (g: number) => (g * Math.PI) / 180;
  return (
    <div style={{ width: DW, height: DW, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 38% 32%, #f4f7fa 0%, #b9c1c9 38%, #6c757e 70%, #3c434a 100%)", boxShadow: "inset 0 0 0 6px #2a3036" }} />
      <div style={{ position: "absolute", left: DW / 2 - RP, top: DW / 2 - RP, width: 2 * RP, height: 2 * RP, borderRadius: "50%", overflow: "hidden", background: "#0c1630" }}>
        <Img src={staticFile(`${FRAME.dir}triagem-v.jpg`)} maxRetries={10} style={{ position: "absolute", left: RP - pw / 2, top: RP - ph / 2, width: pw, height: ph }} />
        {face > 0 ? <div style={{ position: "absolute", inset: 0, opacity: face, background: "radial-gradient(circle at 45% 38%, #2d58a8 0%, #173068 52%, #0a1736 100%)" }} /> : null}
        {maos > 0 ? (
          <svg width={2 * RP} height={2 * RP} style={{ position: "absolute", left: 0, top: 0, opacity: maos }}>
            {Array.from({ length: 12 }, (_, i) => {
              const a = ang(i * 30), r0 = RP * (i % 3 === 0 ? 0.74 : 0.8), r1 = RP * 0.9;
              return <line key={i} x1={RP + r0 * Math.sin(a)} y1={RP - r0 * Math.cos(a)} x2={RP + r1 * Math.sin(a)} y2={RP - r1 * Math.cos(a)} stroke="#f3f6fb" strokeWidth={i % 3 === 0 ? 11 : 7} strokeLinecap="round" />;
            })}
            <line x1={RP} y1={RP} x2={RP + RP * 0.5 * Math.sin(ang(-58))} y2={RP - RP * 0.5 * Math.cos(ang(-58))} stroke="#f3f6fb" strokeWidth={13} strokeLinecap="round" />
            <line x1={RP} y1={RP} x2={RP + RP * 0.68 * Math.sin(ang(58))} y2={RP - RP * 0.68 * Math.cos(ang(58))} stroke="#f3f6fb" strokeWidth={9} strokeLinecap="round" />
            <circle cx={RP} cy={RP} r={12} fill="#f3f6fb" />
            <path d={`M ${RP * 0.25} ${RP * 0.55} Q ${RP * 0.7} ${RP * 0.05} ${RP * 1.45} ${RP * 0.3}`} stroke="rgba(255,255,255,.22)" strokeWidth={26} fill="none" strokeLinecap="round" />
          </svg>
        ) : null}
      </div>
    </div>
  );
};
const MOSTRADOR: Layer = Hw(<Mostrador />, DIAL, D_OP, DIAL_OUT, DIAL_OUT, DW, DW, { from: T_AFTER });

// ---------- câmera da sala ----------
// puxada: o mergulho do pouso até a janela, de trás para a frente (sai rápido do pontinho e assenta nela)
const LAND_Z = 1.8, LAND = mira(CAB_REL, D_OP, LAND_Z, 0.42, 0.27);
const ida = mergulhoJanela(TC, TL, LAND, LAND_Z, JAN_C, D_JAN, JAN_HP, 12);
const VOLTA: Key[] = ida.map((k) => [TC + TL - k[0], k[1], k[2], k[3], 0, "l"] as Key).reverse();
const Z_PE = 3.8;                                   // o mostrador no meio do quadro, ela da cintura para cima
const CAM_B: Key[] = [
  ...VOLTA,
  K(T_PUSH, soma(LAND, [4, -6]), LAND_Z + 0.08, 0, "l"),            // pousada nela, quase parada
  K(T_PE, DIAL, Z_PE, 0, "io"),                                     // empurra até o mostrador que ela mostra
  ...mergulho(TD, T2, DIAL, Z_PE, DIAL, D_OP, HP_IN, 10, HF),        // mergulha no vidro: em T2 ele tem HF de diâmetro
];
const zEm = (tt: number) => camAt(CAM_B, tt)[3];
const quando = (ok: (tt: number) => boolean) => { let a = TD, b = T2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (ok(m)) b = m; else a = m; } return b; };
// troca B1 → B2 quando o vidro está a 0,28 da câmera: o quadro inteiro é recorte opaco dela + mostrador (cobre.py)
const TK = quando((tt) => D_OP - zEm(tt) <= 0.28);
// no B2 ela sai quando o vidro já cobre o quadro inteiro
const TQ = quando((tt) => (HP_IN * D_OP) / (D_OP - zEm(tt)) >= 2215);
const alturaJanela = (tt: number) => (JAN_HP * D_JAN) / Math.max(0.01, D_JAN - zEm(tt));
const JANELA: Layer = {
  html: <JanelaP c={CERCA} itens={ITENS_CERCA} w={JAN_W} h={JAN_HP} filtro={TOM} />, w: JAN_W, h: JAN_HP,
  x: (JAN_C[0] * F) / D_JAN, y: (JAN_C[1] * F) / D_JAN, d: D_JAN, sharp: true, to: TL + 0.1,
  mv: (tt) => ({ o: 1 - lin(alturaJanela(tt), 80, 41) }),            // encolhe e se apaga no pontinho
};
// foco: na parede dos monitores enquanto a câmera sai do pontinho (a p1 gigante fica sem desfoque); nela ao pousar
const focoB = (tt: number) => (tt >= TL ? D_OP : D_OP + (D_MON - D_OP) * clamp((zEm(tt) - 5) / 7));
const sB1: Shot = { a: TC, b: TK, fade: 0, focus: focoB, cam: CAM_B,
  layers: [FONT, ...fatias(SALA), rota({ sharp: false }), JANELA, OP_REL, OP_MOS, MOSTRADOR] };
const LAMBDA = 4;
const escala = (L: Layer, extra: Partial<Layer> = {}): Layer => ({ ...L, d: L.d * LAMBDA, ...extra });
const sB2: Shot = { a: TK, b: T2, fade: 0, focus: D_OP * LAMBDA,
  cam: CAM_B.map((k) => [k[0], k[1] * LAMBDA, k[2] * LAMBDA, k[3] * LAMBDA, k[4], k[5]] as Key),
  layers: [escala(OP_MOS, { to: TQ }), escala(MOSTRADOR)] };

export const SHOTS: Shot[] = [sA1, sA2, sB1, sB2];
// «+50 MIN»: na trava do relógio, câmera parada, à esquerda do relógio; ninguém no quadro
export const NUMS: NumDef[] = [
  { id: "eo2-50min", plano: "cerca", tipo: "numero", t0: T_FIFTY, corte: T_MIN, txt: "+50", s: 300, x: 300, y: 660, ancora: "centro", tema: "neon",
    apoio: { txt: "MIN", s: 140, dy: 255 } },
];
export const CLARAO: number[] = [T_FIFTY];
// para o conferidor do capítulo (não usado no filme)
export const _EO2 = { TC, TL, TK, TQ, TD, T_FIFTY, T_MIN, CAM_A, CAM_B, DIAL, HP_IN, HF, MOT, CERCA, JAN_C, D_JAN, JAN_HP };
