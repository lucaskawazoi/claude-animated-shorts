// ECS9 · capítulo D (T_D = 130,300 → FIM, «respuesta, angel, fecho» + laço), preso às palavras da voz final (palavras.json).
// Ajudantes copiados de ../ecs8/filme-d.tsx (Iris, iris, mergulho), nunca importados de lá. A visitante de hoje é a
// protagonista de todos os planos de explicação (no corte, de pé na faixa da rua no alto).
//   C1   o corte (130,30–144,40): abre vazio em [0,0,0]; a visitante surge na rua olhando os pés («¿Y qué lo estaba
//        hundiendo?»); a câmera desce no lodo, o torrão em close, brilhos d'água; o torrão voa para a balança: «1 KG DE
//        TIERRA» em «kilo», cinco cópias de obj-gotas no outro prato e «5 KG DE AGUA» em «cinco», a balança pende para a
//        água; o palácio desce sobre a laje e o lodo debaixo dele se aperta, gotas saindo pelos lados (impacto suave em
//        «esponja»); dois poços puxam a água para cima → mergulho na boca do poço (a cozinha)
//   COC  a cozinha de hoje (144,40–147,93): a torneira correndo, a visitante com o copo; pílula «7 DE CADA 10 LITROS» em
//        «siete»; ela ergue o copo em «llave» → mergulho no copo («de ahí abajo»)
//   C2   o corte (147,93–152,83): a faixa da cidade inteira desce duas vezes («baja», «medio metro»), a linha tracejada do
//        nível antigo fica; régua «HASTA 50 CM AL AÑO» → mergulho numa casa da faixa (a Reforma)
//   REF  a Reforma (152,83–155,90): o Ángel (obj-angel-bajo) no plinto, a visitante olhando; cartão real de 1910 → mergulho
//        na base do monumento
//   C3   o corte (155,90–157,83): o Ángel na rua, três estacas descem até o fundo duro em «pilotes»; «El piso bajó a su
//        alrededor»: a rua desce em volta, o Ángel fica → mergulho no anjo dourado
//   REF2 a Reforma (157,83–159,90): troca obj-angel-bajo → obj-angel-alto com «+14 ESCALONES» em «catorce» (impacto);
//        a visitante olhando para cima → mergulho no asfalto
//   C4   o corte (159,90–164,73): lado a lado, o Ángel nas estacas fica; o palácio na laje (setas de peso em «peso») desce
//        abaixo da linha da rua (impacto em «calle») → mergulho na fachada do palácio
//   HOY  o Eje Central hoje (164,73–169,57): cartão real de 2017; régua «CASI 1,5 M»; a visitante desce a escada de
//        frente (frente-1/-2) → mergulho numa janela da base (o pórtico)
//   POR  o pórtico (169,57–172,23): ela sobe os degraus de costas (sube-1/-2); contorno de planta dourado nos degraus em
//        «dibujó»; a câmera recua até [0,0,0]
//   VOLTA o Eje Central (172,23–174,43): a câmera recua de dentro de um portal redondo (o pórtico) aberto ao pé da escada,
//        abaixo da calçada, até o quadro 0; pílula «DEBAJO DE LA CALLE»
//   LAÇO hoy0() de q(FIM_Q − 12) ao fim (o último quadro = o quadro 0)
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "./motor";
import { FRAME } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, PecaImg, ptP, surge, aparece, mvs } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { hoy0, CEN_HOY, VIS0 } from "./quadro0";
import { OURO, CINZA, VERMELHO, T_D, U, q, FIM, FIM_Q } from "./tempos";

// ---------- tempos dos planos (quadros inteiros) ----------
const T_COC = q(4332), T_C2 = q(4438), T_REF = q(4585), T_C3 = q(4677), T_REF2 = q(4735), T_C4 = q(4797);
const T_HOY = q(4942), T_POR = q(5087), T_VOLTA = q(5167);
const T_LACO = q(FIM_Q - 12), T_ENCHE = q(FIM_Q - 13);
const AGUA = "#a9cbe3"; // cinza-azulado: a água (nunca dourado)
const TINTA = "#1e1818";

// ---------- cenas ----------
// o corte como lousa: plano (tudo a d 14, sem paralaxe), desenhado como uma imagem só + a faixa da cidade com o céu
// estendido para cima (a linha da rua fica a y 156 da pintura, colada no alto: sem o céu a câmera não enquadra quem está
// de pé na rua sem mostrar a borda de cima)
const CT = cena("cen-corte2", [14, 14, 14, 14, 14], 1024, 1536);
const DC = 14, RUA = 690; // a superfície da rua no cen-corte2
const COC = cena("cen-cocina", [40, 31.18, 16.1, 13.68, 6.0], 1024, 1536);
const REF = cena("cen-reforma", [40, 28.63, 20.13, 11.77, 6.0], 1024, 1536);
const POR = cena("cen-portico", [40, 37.43, 33.92, 26.02, 6.0], 1024, 1536);

// ---------- movimentos ----------
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const outBack = (p: number) => { const c = 1.7, k = clamp(p) - 1; return 1 + (c + 1) * k * k * k + c * k * k; };
const pop = (now: number, t0: number, k = 0.45, dur = 0.2) => 1 + k * (1 - outC((now - t0) / dur));
const sw = (...pares: [number, string][]) => pares.map(([t, s]) => [t, s + ".png"] as [number, string]);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const letra = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor,
  WebkitTextStroke: `${(fs * 0.13).toFixed(1)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", letterSpacing: fs * 0.02 });

// ---------- portal redondo (íris) e mergulho: copiados do ECS8 ----------
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
// o contrário: começa cobrindo o quadro e fecha num círculo enquanto a câmera recua; some apagando em [t1 − 0,35, t1]
const IrisVolta: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 + 36.4 * (1 - outC(lin(NOW, t0, t0 + 0.5))), R = (r / 100) * Math.sqrt((w * w + h * h) / 2), f = 0.06 * w;
  const m = `radial-gradient(circle at 50% 50%, #000 ${(R - f).toFixed(1)}px, transparent ${R.toFixed(1)}px)`;
  return <div style={{ width: w, height: h, opacity: 1 - lin(NOW, t1 - 0.35, t1), WebkitMaskImage: m, maskImage: m }}>{children}</div>;
};
type Portal = { layer: Layer; alvo: V2; hp: number; d: number };
const F10 = 10;
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode, volta = false,
  extra: Partial<Layer> = {}): Portal => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const jan = <Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} />;
  const layer: Layer = { html: volta ? <IrisVolta w={w} h={hp} t0={t0} t1={t1}>{jan}</IrisVolta> : <Iris w={w} h={hp} t0={t0} t1={t1}>{jan}</Iris>,
    w, h: hp, x: (xw * F10) / d, y: (yw * F10) / d, d, sharp: true, from: volta ? undefined : t0, to: volta ? t1 : undefined, ...extra };
  return { layer, alvo: [xw, yw], hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: Portal): Key[] =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// o mergulho ao contrário: em t0 a câmera está dentro do portal (que enche o quadro), em t1 em [0,0,0]
const recua = (t0: number, t1: number, P: Portal): Key[] =>
  mergulhoJanela(t0, t1, [0, 0], 0, P.alvo, P.d, P.hp).map((k) => [t0 + t1 - k[0], k[1], k[2], k[3], 0, "l"] as Key).reverse();

// =====================================================================================================================
// o corte: base, faixa da cidade com o céu estendido, brilhos d'água
// =====================================================================================================================
const BASE_CT: Layer = { src: "cen-corte2.jpg", x: 0, y: 0, h: CT.h, d: DC, sharp: true };
// a faixa que desce em C2 e C3: a própria pintura de y 300 a 712 (céu baixo, cidade, rua), com a borda de cima esfumada no
// céu da pintura e a de baixo no lodo (parada, é idêntica à pintura)
const FY0 = 300, FY1 = 712;
const FaixaCidade: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const s = w / 1024, m = `linear-gradient(to bottom, transparent, #000 ${(130 * s).toFixed(1)}px, #000 calc(100% - ${(16 * s).toFixed(1)}px), transparent)`;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", WebkitMaskImage: m, maskImage: m }}>
      <Img src={staticFile(`${FRAME.dir}cen-corte2.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: -FY0 * s, width: 1024 * s, height: 1536 * s }} />
    </div>
  );
};
const faixa = (mv?: (t: number) => Mv) => Hc(CT, (w, h) => <FaixaCidade w={w} h={h} />, [512, (FY0 + FY1) / 2], DC, 1024, FY1 - FY0, { mv });
// a cava: o lodo recortado em volta da laje (linha de corte escura nos lados e no fundo) e a sombra de contato embaixo dela.
// Caixa = a largura da pintura, de y 600 a 1100; x0, x1, y0 e yb(t) em px da pintura (yb = o fundo da laje).
const CAVA_Y = 600, CAVA_H = 500;
const Cava: React.FC<{ w: number; h: number; x0: number; x1: number; yb: (t: number) => number; t0?: number }> = ({ w, h, x0, x1, yb, t0 }) => {
  const NOW = useNow(), s = w / 1024, b = yb(NOW) - CAVA_Y, y0 = RUA - CAVA_Y, o = t0 === undefined ? 1 : clamp((NOW - t0) / 0.3), lin6 = `${6 * s}px solid rgba(12,7,3,.92)`;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: x0 * s, top: y0 * s, width: (x1 - x0) * s, height: (b - y0 + 8) * s, background: "linear-gradient(rgba(22,14,8,.6), rgba(22,14,8,.32))",
        borderLeft: lin6, borderRight: lin6, borderBottom: lin6, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: (x0 - 10) * s, top: (b - 4) * s, width: (x1 - x0 + 20) * s, height: 34 * s, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(10,6,2,.62), rgba(10,6,2,0) 70%)" }} />
    </div>
  );
};
const cava = (x0: number, x1: number, yb: (t: number) => number, extra: Partial<Layer> = {}, t0?: number) =>
  Hc(CT, (w, h) => <Cava w={w} h={h} x0={x0} x1={x1} yb={yb} t0={t0} />, [512, CAVA_Y + CAVA_H / 2], DC, 1024, CAVA_H, extra);
const Brilhos: React.FC<{ w: number; h: number; n?: number; seed?: number }> = ({ w, h, n = 46, seed = 3 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const o = Math.pow(Math.max(0, Math.sin(NOW * (1.3 + 2.2 * r01(i, seed + 2)) + 6.28 * r01(i, seed + 3))), 6);
        if (o < 0.03) return null;
        const r = (0.006 + 0.008 * r01(i, seed + 4)) * w;
        return <div key={i} style={{ position: "absolute", left: r01(i, seed) * w - r, top: r01(i, seed + 1) * h - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: o,
          background: "radial-gradient(circle, rgba(235,248,255,1) 0, rgba(170,215,245,.7) 35%, rgba(170,215,245,0) 70%)" }} />;
      })}
    </div>
  );
};
const brilhos = (extra: Partial<Layer> = {}) => Hc(CT, (w, h) => <Brilhos w={w} h={h} />, [510, 1010], DC, 720, 580, extra);
// a linha tracejada do nível da rua (o nível antigo, que fica quando a cidade desce)
const Tracejado: React.FC<{ w: number; h: number; t0: number; sai?: number }> = ({ w, h, t0, sai = 1e9 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.35)), o = 1 - lin(NOW, sai, sai + 0.25);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", opacity: o }}>
    <div style={{ width: `${(p * 100).toFixed(1)}%`, height: h * 0.32, backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,.95) 0 ${h * 1.6}px, rgba(255,255,255,0) ${h * 1.6}px ${h * 2.6}px)`,
      filter: "drop-shadow(0 0 3px rgba(0,0,0,.9))" }} />
  </div>;
};
// régua vertical (cota) com o rótulo ao lado: de y0 a y1 (px da pintura, relativos à caixa), acende em t0
const Cota: React.FC<{ w: number; h: number; x: number; y0: number; y1: (t: number) => number; t0: number; txt: string; cor: string; fs: number; tx: number; ty: number; esq?: boolean; centro?: boolean }> =
  ({ w, h, x, y0, y1, t0, txt, cor, fs, tx, ty, esq, centro }) => {
    const NOW = useNow();
    if (NOW < t0) return null;
    const s = w / 1000, p = outC(lin(NOW, t0, t0 + 0.22)), yb = y0 + (y1(NOW) - y0) * p, k = pop(NOW, t0, 0.35, 0.22);
    const tick = (y: number) => <div style={{ position: "absolute", left: (x - 22) * s, top: y * s - 3 * s, width: 44 * s, height: 6 * s, background: cor, boxShadow: "0 0 0 2px #000" }} />;
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        <div style={{ position: "absolute", left: x * s - 3 * s, top: y0 * s, width: 6 * s, height: Math.max(0, yb - y0) * s, background: cor, boxShadow: "0 0 0 2px #000" }} />
        {tick(y0)}{tick(yb)}
        <div style={{ position: "absolute", left: esq ? undefined : tx * s, right: esq ? (1000 - tx) * s : undefined, top: ty * s - fs * s * 0.5,
          transform: `${centro ? "translateX(-50%) " : ""}scale(${k})`, transformOrigin: centro ? "50% 50%" : esq ? "100% 50%" : "0 50%" }}><span style={letra(fs * s, cor)}>{txt}</span></div>
      </div>
    );
  };

// =====================================================================================================================
// C1 · 130,30 → 144,40 · «¿Y qué lo estaba hundiendo? Ese lodo es casi pura agua: en muchas partes, por cada kilo de tierra
// hay más de cinco kilos de agua. Con setenta y cinco mil toneladas encima, el agua se va saliendo, y el lodo se aprieta como
// una esponja. Y la ciudad entera hace lo mismo:»
// =====================================================================================================================
const VX = 720; // a visitante na rua, à direita (fora das pílulas, longe dos números), grande: 300 px da pintura
const VC: Pc = { src: "visita-mira-b", px: VX, py: RUA, ph: 300, d: DC, base: true };
const APARECE = 130.62, LODO = 131.94, KILO = 134.61, CINCO = 135.61, ESPONJA = 142.02;
// o torrão sai do lodo logo abaixo da rua e voa para o prato esquerdo da balança, que está de pé na rua
const TER: Pc = { src: "obj-terron", px: 520, py: 800, ph: 240, d: DC };
const PIV: V2 = [420, 522], BRACO = 120, PENDE = 85, PRATO_E: V2 = [PIV[0] - BRACO, PIV[1] + PENDE];
const TER_PRATO = { x: PRATO_E[0], y: PRATO_E[1] - 33, ph: 66 };
const VOA0 = 133.62, VOA1 = 134.42;
const angBal = (t: number) => 9 * outBack(lin(t, CINCO + 0.02, CINCO + 0.45));
const terMv = (t: number): Mv => {
  const p = outC(lin(t, VOA0, VOA1)), arco = -70 * Math.sin(Math.PI * p), th = (angBal(t) * Math.PI) / 180;
  return { dx: dP(CT, (TER_PRATO.x - TER.px) * p), dy: dP(CT, (TER_PRATO.y - TER.py) * p + arco - BRACO * Math.sin(th)), s: 1 + (TER_PRATO.ph / TER.ph - 1) * p,
    rot: 8 * Math.sin((t - LODO) * 2.4) * (1 - p), o: t < LODO ? 0 : 1 - lin(t, 136.9, 137.15) };
};
// a balança de pé na rua (base em y 689, sombra de contato): o braço pende para a água; rótulos acendem NA palavra
const BAL_C: V2 = [420, 600], BAL_W = 700, BAL_H = 300;
const Balanca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / BAL_W, th = (angBal(NOW) * Math.PI) / 180, o = 1 - lin(NOW, 136.9, 137.15);
  const px = PIV[0] - (BAL_C[0] - BAL_W / 2), py = PIV[1] - (BAL_C[1] - BAL_H / 2);
  const E: V2 = [px - BRACO * Math.cos(th), py - BRACO * Math.sin(th)], D: V2 = [px + BRACO * Math.cos(th), py + BRACO * Math.sin(th)];
  const prato = ([x, y]: V2) => (
    <g>
      <line x1={x} y1={y} x2={x - 50} y2={y + PENDE} stroke="#2a2a2a" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + 50} y2={y + PENDE} stroke="#2a2a2a" strokeWidth={3} />
      <path d={`M ${x - 62} ${y + PENDE} Q ${x} ${y + PENDE + 22} ${x + 62} ${y + PENDE} Z`} fill="#c9a24a" stroke={TINTA} strokeWidth={4} />
    </g>
  );
  const rotulo = (txt: string, t0: number, [x, y]: V2, cor: string) => NOW < t0 ? null : (
    <div style={{ position: "absolute", left: x * s, top: (y - 92) * s, transform: `translate(-50%, 0) scale(${pop(NOW, t0)})` }}><span style={letra(26 * s, cor)}>{txt}</span></div>
  );
  const nGotas = NOW < CINCO ? 0 : Math.min(5, 1 + Math.floor((NOW - CINCO) / 0.07));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: (px - 95) * s, top: (py + 158) * s, width: 190 * s, height: 26 * s, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(12,8,4,.6), rgba(12,8,4,0) 70%)" }} />
      <svg width={w} height={h} viewBox={`0 0 ${BAL_W} ${BAL_H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${px} ${py} L ${px} ${py + 160}`} stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
        <path d={`M ${px} ${py} L ${px} ${py + 160}`} stroke="#b38b3a" strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${px - 62} ${py + 166} L ${px + 62} ${py + 166}`} stroke={TINTA} strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${px - 62} ${py + 166} L ${px + 62} ${py + 166}`} stroke="#b38b3a" strokeWidth={9} strokeLinecap="round" />
        <line x1={E[0]} y1={E[1]} x2={D[0]} y2={D[1]} stroke={TINTA} strokeWidth={15} strokeLinecap="round" />
        <line x1={E[0]} y1={E[1]} x2={D[0]} y2={D[1]} stroke="#d6ad52" strokeWidth={8} strokeLinecap="round" />
        {prato(E)}{prato(D)}
        <circle cx={px} cy={py} r={13} fill="#d6ad52" stroke={TINTA} strokeWidth={5} />
      </svg>
      {Array.from({ length: nGotas }, (_, i) => {
        const t0 = CINCO + 0.07 * i, cai = 1 - outC((NOW - t0) / 0.18), gx = D[0] - 40 + 20 * i, gy = D[1] + PENDE - 4;
        return <Img key={i} src={staticFile(`${FRAME.dir}obj-gotas.png`)} maxRetries={10}
          style={{ position: "absolute", left: (gx - 7) * s, top: (gy - 84 - 60 * cai) * s, height: 84 * s, width: 14 * s }} />;
      })}
      {rotulo("1 KG DE TIERRA", KILO, [E[0] + 30, E[1]], CINZA)}
      {rotulo("5 KG DE AGUA", CINCO, [D[0] + 20, D[1]], AGUA)}
    </div>
  );
};
// o palácio desce do céu e senta na laje, que fica logo abaixo da rua dentro da cava; depois o lodo debaixo se aperta (SQ)
const PAL: Pc = { src: "obj-palacio", px: 420, py: 722, ph: 240, d: DC, base: true }; // 320 de largura (≥ 40% da tela)
const LAJE: Pc = { src: "obj-plancha", px: 420, py: 791, ph: 201, d: DC };             // de y 690 a 892
const DESCE0 = 137.05, DESCE1 = 137.6;
const SQ = (t: number) => 30 * outC(lin(t, 139.45, 141.95)) + 9 * bump(t, ESPONJA + 0.06, 0.07);
const SAI_C1 = aparece(0, 0.01, 143.42, 0.16); // apaga no começo do mergulho para a cozinha
const palMv = (t: number): Mv => ({ dy: dP(CT, -720 * (1 - outC(lin(t, DESCE0, DESCE1))) + SQ(t)), o: (t < DESCE0 ? 0 : 1) * (SAI_C1(t).o ?? 1) });
const ESP_C: V2 = [420, 935], ESP_W = 600, ESP_H = 190; // caixa: x 120–720, y 840–1030
const Esponja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / ESP_W, top = 58 + SQ(NOW), bot = 125, sq = clamp(SQ(NOW) / 30);
  const furos = "radial-gradient(circle at 30% 40%, rgba(20,14,8,.55) 0 22%, rgba(20,14,8,0) 26%)";
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: outC(lin(NOW, 137.4, 137.9)) }}>
      <div style={{ position: "absolute", left: 150 * s, width: 300 * s, top: top * s, height: (bot - top) * s, borderRadius: 14 * s,
        background: `${furos}, linear-gradient(rgba(98,78,52,.82), rgba(70,54,36,.86))`, backgroundSize: `${34 * s}px ${(24 - 8 * sq) * s}px, 100% 100%`,
        border: `${4 * s}px solid rgba(30,20,10,.9)`, boxShadow: "inset 0 0 18px rgba(0,0,0,.5)" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: `${8 + 84 * r01(i, 7)}%`, top: `${12 + 70 * r01(i, 8)}%`, width: 13 * s, height: 13 * s, borderRadius: "50%",
            opacity: 0.9 * (1 - 0.85 * sq), background: "radial-gradient(circle, #e9f6ff 0, #8fc3e6 55%, rgba(143,195,230,0) 72%)" }} />
        ))}
      </div>
      {Array.from({ length: 14 }, (_, i) => {
        const t0 = 139.45 + 0.17 * i, u = (NOW - t0) / 0.75;
        if (u <= 0 || u >= 1) return null;
        const lado = i % 2 ? 1 : -1, x = lado > 0 ? 450 + 150 * u : 150 - 150 * u, y = 72 + 16 * (i % 3) + 30 * u * u;
        return <div key={i} style={{ position: "absolute", left: (x - 9) * s, top: (y - 12) * s, width: 18 * s, height: 24 * s, opacity: 1 - u * u,
          borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%", background: "radial-gradient(circle at 40% 60%, #f2fbff 0, #9fd0f0 50%, #5d9cc9 100%)",
          transform: `rotate(${lado * 90}deg)`, boxShadow: "0 0 0 2px rgba(0,0,0,.6)" }} />;
      })}
    </div>
  );
};
// dois poços puxando a água do lodo para cima; o da direita sobe até a boca (o portal da cozinha)
const POCOS = [160, 630], POCO_C: V2 = [405, 890], POCO_W = 570, POCO_H = 580; // caixa x 120–690, y 600–1180
const Pocos: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.4));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - t0) / 0.15) }}>
      <svg width={w} height={h} viewBox={`0 0 ${POCO_W} ${POCO_H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {POCOS.map((x, i) => {
          const lx = x - (POCO_C[0] - POCO_W / 2), y0 = i ? 40 : 90, y1 = y0 + (550 - y0) * p;
          return (
            <g key={i}>
              <line x1={lx} y1={y0} x2={lx} y2={y1} stroke={TINTA} strokeWidth={26} />
              <line x1={lx} y1={y0} x2={lx} y2={y1} stroke="#7b8288" strokeWidth={18} />
              <line x1={lx} y1={y0} x2={lx} y2={y1} stroke="#cfeaff" strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={(NOW * 90) % 28} />
              {i === 0 ? <rect x={lx - 24} y={y0 - 20} width={48} height={22} rx={4} fill="#5d646a" stroke={TINTA} strokeWidth={4} /> : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
const W_COC_P: V2 = [630, 602];
const V_LL: Pc = { src: "visita-llave", px: 640, py: 1310, ph: 900, d: 13.55, base: true, flip: true };
const P_COC = iris(CT, W_COC_P, DC, 118, 143.45, T_COC - U, COC, <PecaImg p={V_LL} />);
const KPRE: Cam = ver(CT, [610, 640], DC, 1.4);
const sC1: Shot = { a: T_D, b: T_COC, fade: 0, focus: DC, hits: [ESPONJA], flash: [], linhas: false,
  layers: [FONT, BASE_CT, brilhos(),
    cava(205, 635, (t) => 892 + SQ(t), { from: 137.0, mv: SAI_C1 }, 137.0),
    L(CT, LAJE, { from: DESCE0, mv: palMv }),
    L(CT, PAL, { from: DESCE0, mv: palMv }),
    Hc(CT, (w, h) => <Esponja w={w} h={h} />, ESP_C, DC, ESP_W, ESP_H, { from: 137.4, mv: SAI_C1 }),
    Hc(CT, (w, h) => <Balanca w={w} h={h} />, BAL_C, DC, BAL_W, BAL_H, { from: 133.9, to: 137.2, mv: aparece(133.9, 0.3) }),
    L(CT, TER, { from: LODO, mv: (t) => { const m = terMv(t), sg = surge(LODO, 0.2)(t); return { ...m, s: (m.s ?? 1) * (t < VOA0 ? (sg.s ?? 1) : 1) }; }, to: 137.2 }),
    Hc(CT, (w, h) => <Pocos w={w} h={h} t0={142.95} />, POCO_C, DC, POCO_W, POCO_H, { from: 142.95 }),
    Gente(CT, VC, { from: APARECE, mv: mvs(surge(APARECE, 0.22), SAI_C1), swap: sw([132.6, "visita-mira"], [134.3, "visita-mira-b"], [136.55, "visita-mira"],
      [138.9, "visita-mira-b"], [140.5, "visita-mira"], [ESPONJA, "visita-mira-b"], [143.3, "visita-mira"]) }),
    P_COC.layer],
  cam: [KV(T_D, [0, 0, 0]), KV(130.95, ver(CT, [700, 560], DC, 1.45), 0, "io"), KV(131.55, ver(CT, [702, 565], DC, 1.48), 0, "l"),
    KV(132.15, ver(CT, [560, 700], DC, 1.15), 0, "io"), KV(133.4, ver(CT, [555, 705], DC, 1.2), 0, "l"),
    KV(134.15, ver(CT, [490, 620], DC, 1.1), 0, "io"), KV(135.5, ver(CT, [492, 622], DC, 1.12), 0, "l"), KV(136.75, ver(CT, [494, 625], DC, 1.13), 0, "l"),
    KV(137.45, ver(CT, [480, 740], DC, 1.1), 0, "io"), KV(139.3, ver(CT, [490, 720], DC, 1.16), 0, "io"), KV(141.0, ver(CT, [495, 715], DC, 1.18), 0, "l"),
    KV(142.1, ver(CT, [498, 712], DC, 1.2), 0, "o"), KV(142.85, ver(CT, [470, 740], DC, 1.1), 0, "io"), KV(143.4, KPRE, 0, "io"),
    ...mergulho(143.44, T_COC - U, KPRE, P_COC).slice(1)] };
// =====================================================================================================================
// COC · 144,40 → 147,93 · «siete de cada diez litros que salen de la llave se sacan de ahí abajo.»
// =====================================================================================================================
const LLAVE = 146.41;
const Jorro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = clamp((NOW - 144.45) / 0.12) * (1 - lin(NOW, 146.25, 146.4));
  return <div style={{ width: w, height: h, opacity: o, borderRadius: w / 2,
    background: `repeating-linear-gradient(180deg, rgba(225,245,255,.95) 0 ${w * 0.9}px, rgba(160,205,235,.75) ${w * 0.9}px ${w * 1.8}px)`,
    backgroundPosition: `0 ${(NOW * 420) % (w * 1.8)}px`, boxShadow: "0 0 6px rgba(200,235,255,.8)" }} />;
};
const V_LLB: Pc = { ...V_LL, src: "visita-llave-b" };
const COPO = ptP({ ...V_LLB, ph: 900 }, 0.87, 0.16); // o copo erguido (llave-b)
const P_C2 = iris(COC, COPO, 13.5, 260, 146.85, T_C2 - U, CT);
const KCOPO: Cam = ver(COC, [578, 575], 13.55, 1.25);
const sCOC: Shot = { a: T_COC, b: T_C2, fade: 0, focus: 13.55, desf: desf(T_COC),
  layers: [FONT, ...fatias(COC),
    Hc(COC, (w, h) => <Jorro w={w} h={h} />, [502, 614], 13.5, 12, 34, { from: 144.4, to: 146.45 }),
    Gente(COC, V_LL, { swap: sw([LLAVE, "visita-llave-b"]), mv: mvs((t) => ({ rot: -1.2 * bump(t, 145.0, 0.25) }), aparece(0, 0.01, 147.2, 0.18)) }),
    P_C2.layer],
  cam: [KV(T_COC, [0, 0, 0]), KV(145.2, ver(COC, [540, 740], 13.55, 1.12), 0, "io"), KV(146.3, ver(COC, [530, 720], 13.55, 1.15), 0, "l"),
    KV(146.8, KCOPO, 0, "io"), ...mergulho(146.84, T_C2 - U, KCOPO, P_C2).slice(1)] };

// =====================================================================================================================
// C2 · 147,93 → 152,83 · «Por eso la ciudad baja, y en algunas zonas, casi medio metro al año.»
// =====================================================================================================================
const BAJA = 148.72, MEDIO = 151.22;
const drop2 = (t: number) => 34 * outC(lin(t, BAJA, 149.45)) + 30 * outC(lin(t, 150.75, 151.9));
const W_REF_P: V2 = [300, 640]; // uma casa da faixa da cidade
const ANG: Pc = { src: "obj-angel-bajo", px: 525, py: 878, ph: 700, d: 20.0, base: true };
const P_REF = iris(CT, W_REF_P, DC, 120, 152.0, T_REF - U, REF, <PecaImg p={ANG} />, false, { mv: (t) => ({ dy: dP(CT, drop2(t)) }) });
const P_REF_ALVO: V2 = [P_REF.alvo[0], P_REF.alvo[1] + (64 * pxc(CT) * DC) / F10]; // o portal já desceu 64 px
const P_REF2: Portal = { ...P_REF, alvo: P_REF_ALVO };
const KREF_P: Cam = ver(CT, [320, 700], DC, 1.5);
const sC2: Shot = { a: T_C2, b: T_REF, fade: 0, focus: DC,
  layers: [FONT, BASE_CT, faixa((t) => ({ dy: dP(CT, drop2(t)) })), brilhos(),
    Hc(CT, (w, h) => <Pocos w={w} h={h} t0={148.2} />, POCO_C, DC, POCO_W, POCO_H, { from: 148.2, mv: (t) => ({ dy: dP(CT, drop2(t)) }) }),
    Hc(CT, (w, h) => <Tracejado w={w} h={h} t0={BAJA} />, [510, RUA], DC, 760, 14, { from: BAJA }),
    Hc(CT, (w, h) => <Cota w={w} h={h} x={250} y0={60} y1={(t) => 60 + drop2(t)} t0={MEDIO} txt="HASTA 50 CM AL AÑO" cor={CINZA} fs={30} tx={452} ty={150} centro />,
      [500, RUA - 10], DC, 1000, 100, { from: MEDIO, mv: aparece(MEDIO, 0.01, 151.85, 0.15) }),
    Gente(CT, { ...VC, src: "visita-mira", px: 560 }, { from: 148.3, swap: sw([149.02, "visita-mira-b"], [MEDIO, "visita-mira"]),
      mv: (t) => ({ dy: dP(CT, drop2(t)), s: surge(148.3, 0.2)(t).s, o: surge(148.3, 0.2)(t).o }) }),
    P_REF.layer],
  cam: [KV(T_C2, [0, 0, 0]), KV(148.55, ver(CT, [480, 640], DC, 1.2), 0, "io"), KV(150.5, ver(CT, [478, 650], DC, 1.24), 0, "l"),
    KV(151.3, ver(CT, [460, 660], DC, 1.22), 0, "io"), KV(151.95, KREF_P, 0, "io"), ...mergulho(152.0, T_REF - U, KREF_P, P_REF2).slice(1)] };
// =====================================================================================================================
// REF · 152,83 → 155,90 · «El Ángel de la Independencia, del mismo año de la fiesta, está clavado en pilotes.»
// =====================================================================================================================
const V_R: Pc = { src: "visita-mira-b", px: 300, py: 1150, ph: 300, d: 11.7, base: true };
const SombraBase: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,12,6,.5), rgba(20,12,6,0) 70%)" }} />;
const angelL = (p: Pc, extra: Partial<Layer> = {}) => L(REF, p, extra);
const sombraAng = Hc(REF, (w, h) => <SombraBase w={w} h={h} />, [525, 880], 20.05, 420, 46);
const ANG_C: Pc = { src: "obj-angel-bajo", px: 330, py: RUA, ph: 360, d: DC, base: true };
const V_C3: Pc = { src: "visita-mira", px: 500, py: RUA, ph: 300, d: DC, base: true };
const P_C3 = iris(REF, [525, 905], 20.0, 110, 155.3, T_C3 - U, CT, <><PecaImg p={ANG_C} /><PecaImg p={V_C3} /></>);
const KREF_B: Cam = ver(REF, [525, 880], 20.0, 1.3);
const sREF: Shot = { a: T_REF, b: T_C3, fade: 0, focus: 20, desf: desf(T_REF),
  layers: [FONT, ...fatias(REF), sombraAng, angelL(ANG),
    Gente(REF, { ...V_R, px: 700 }, { swap: sw([154.74, "visita-mira"]) }), P_C3.layer],
  cam: [KV(T_REF, [0, 0, 0]), KV(153.55, [-60, 235, 1.1], 0, "io"), KV(154.95, [-72, 250, 1.3], 0, "l"),
    KV(155.28, KREF_B, 0, "io"), ...mergulho(155.31, T_C3 - U, KREF_B, P_C3).slice(1)] };

// =====================================================================================================================
// C3 · 155,90 → 157,83 · «…pilotes. El piso bajó a su alrededor,»
// =====================================================================================================================
const PILOTES = 155.95, PISO = 156.76;
const PIL_C: V2 = [330, 1020], PIL_W = 200, PIL_H = 640; // caixa x 230–430, y 700–1340; estacas de y 705 até o fundo duro
const Pilotes: React.FC<{ w: number; h: number; t0?: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), s = w / PIL_W, p = t0 === undefined ? 1 : outC(lin(NOW, t0, t0 + 0.42));
  return (
    <div style={{ width: w, height: h, position: "relative", clipPath: `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)` }}>
      {[50, 100, 150].map((x) => (
        <Img key={x} src={staticFile(`${FRAME.dir}obj-pilote.png`)} maxRetries={10}
          style={{ position: "absolute", left: (x - 21) * s, top: 5 * s, width: 42 * s, height: (PIL_H - 10) * s, filter: "drop-shadow(0 0 3px rgba(0,0,0,.7))" }} />
      ))}
      <div style={{ position: "absolute", left: 10 * s, right: 10 * s, top: (PIL_H - 16) * s, height: 10 * s, borderRadius: 5 * s, background: OURO, opacity: p >= 1 ? 0.85 : 0, boxShadow: `0 0 12px ${OURO}` }} />
    </div>
  );
};
const drop3 = (t: number) => 50 * outC(lin(t, PISO, 157.55));
const ANJO = ptP(ANG_C, 0.5, 0.07); // o anjo dourado no alto da coluna
const P_REF3 = iris(CT, ANJO, DC, 70, 157.35, T_REF2 - U, REF, <PecaImg p={ANG} />);
const KANJO: Cam = ver(CT, [ANJO[0] + 20, ANJO[1] + 60], DC, 1.6);
const sC3: Shot = { a: T_C3, b: T_REF2, fade: 0, focus: DC,
  layers: [FONT, BASE_CT, faixa((t) => ({ dy: dP(CT, drop3(t)) })), brilhos(),
    Hc(CT, (w, h) => <Pilotes w={w} h={h} t0={PILOTES} />, PIL_C, DC, PIL_W, PIL_H),
    Hc(CT, (w, h) => <Tracejado w={w} h={h} t0={PISO} />, [620, RUA], DC, 500, 14, { from: PISO }),
    L(CT, ANG_C),
    Gente(CT, V_C3, { swap: sw([PISO, "visita-mira-b"], [157.45, "visita-mira"]), mv: mvs((t) => ({ dy: dP(CT, drop3(t)) }), aparece(0, 0.01, 157.36, 0.15)) }),
    P_REF3.layer],
  cam: [KV(T_C3, [0, 0, 0]), KV(156.35, ver(CT, [450, 830], DC, 1.15), 0, "io"), KV(156.9, ver(CT, [455, 820], DC, 1.17), 0, "l"),
    KV(157.3, KANJO, 0, "io"), ...mergulho(157.36, T_REF2 - U, KANJO, P_REF3).slice(1)] };

// as peças do C4 (definidas antes porque o portal do REF2 as desenha)
const PESO = 161.65, BAJO = 163.6, CALLE = 164.29;
const ANG_4: Pc = { ...ANG_C, px: 260, ph: 330 };
const PAL4: Pc = { src: "obj-palacio", px: 580, py: 722, ph: 225, d: DC, base: true }; // 300 de largura
const LAJE4: Pc = { src: "obj-plancha", px: 580, py: 785, ph: 190, d: DC };             // de y 690 a 880
const V_C4: Pc = { ...VC, px: 810 };
const afunda = (t: number) => 150 * outC(lin(t, BAJO, CALLE + 0.05)) + 10 * bump(t, CALLE + 0.06, 0.08);
const CAVA4 = (t: number) => 880 + afunda(t);
const DentroC4: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: ANG_4.px - PIL_W / 2, top: PIL_C[1] - PIL_H / 2 }}><Pilotes w={PIL_W} h={PIL_H} /></div>
    <PecaImg p={ANG_4} />
    <div style={{ position: "absolute", left: 0, top: CAVA_Y }}><Cava w={1024} h={CAVA_H} x0={380} x1={780} yb={CAVA4} /></div>
    <PecaImg p={LAJE4} /><PecaImg p={PAL4} /><PecaImg p={{ ...V_C4, src: "visita-mira-b" }} />
  </>
);
// =====================================================================================================================
// REF2 · 157,83 → 159,90 · «…y le agregaron catorce escalones para subir.»
// =====================================================================================================================
const CATORCE = 158.37;
const ANG_ALTO: Pc = { ...ANG, src: "obj-angel-alto", ph: 724 };
const Catorce: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (NOW < CATORCE) return null;
  const n = 1 + Math.round(13 * outC(lin(NOW, CATORCE, 158.8))), k = pop(NOW, CATORCE, 0.5) * (n === 14 ? pop(NOW, 158.8, 0.2) : 1);
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ ...letra(h * 0.56, OURO), textShadow: "0 0 24px rgba(255,200,60,.6)" }}>+{n}</span>
      <span style={letra(h * 0.22, OURO)}>ESCALONES</span>
    </div>
  );
};
const P_C4 = iris(REF, [525, 985], 11.7, 110, 159.45, T_C4 - U, CT, <DentroC4 />);
const KASF: Cam = ver(REF, [525, 945], 11.7, 1.2);
const sREF2: Shot = { a: T_REF2, b: T_C4, fade: 0, focus: 20, desf: desf(T_REF2), hits: [CATORCE],
  layers: [FONT, ...fatias(REF), sombraAng, angelL(ANG, { to: CATORCE }),
    angelL(ANG_ALTO, { from: CATORCE, mv: (t) => ({ s: pop(t, CATORCE, 0.06, 0.18) }) }),
    Hc(REF, (w, h) => <Catorce w={w} h={h} />, [300, 700], 19.9, 300, 190, { from: CATORCE, mv: aparece(CATORCE, 0.01, 159.25, 0.15) }),
    Gente(REF, { ...V_R, src: "visita-mira" }, { swap: sw([159.3, "visita-mira-b"]) }), P_C4.layer],
  cam: [KV(T_REF2, [0, 0, 0]), KV(158.25, [-120, 160, 1.6], 0, "io"), KV(159.2, [-130, 150, 1.8], 0, "l"),
    KV(159.42, KASF, 0, "io"), ...mergulho(159.45, T_C4 - U, KASF, P_C4).slice(1)] };

// =====================================================================================================================
// C4 · 159,90 → 164,73 · «Bellas Artes, en cambio, cargaba más peso del que ese lodo había aguantado nunca, y bajó más que
// la calle.»
// =====================================================================================================================
const palMv4 = (t: number): Mv => ({ dy: dP(CT, afunda(t)) });
const Setas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = clamp((NOW - PESO) / 0.15) * (1 - lin(NOW, 163.35, 163.6)), b = 6 * Math.sin((NOW - PESO) * 9);
  const seta = (x: number) => <path d={`M ${x - 16} 0 L ${x + 16} 0 L ${x + 16} ${92 + b} L ${x + 34} ${92 + b} L ${x} ${140 + b} L ${x - 34} ${92 + b} L ${x - 16} ${92 + b} Z`}
    fill={VERMELHO} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />;
  return <svg width={w} height={h} viewBox="0 0 360 160" style={{ opacity: o, overflow: "visible" }}>{seta(30)}{seta(330)}</svg>;
};
const FACH: V2 = [580, 722 + 150 - 112]; // o meio da fachada depois de afundar
const P_HOY = iris(CT, FACH, DC, 120, 164.38, T_HOY - U, CEN_HOY, <PecaImg p={{ ...VIS0, src: "visita-mira", py: 1165, ph: 245 }} />);
const KC4: Cam = ver(CT, [525, 765], DC, 1.02);
const sC4: Shot = { a: T_C4, b: T_HOY, fade: 0, focus: DC, hits: [CALLE],
  layers: [FONT, BASE_CT, brilhos(),
    Hc(CT, (w, h) => <Pilotes w={w} h={h} />, [ANG_4.px, PIL_C[1]], DC, PIL_W, PIL_H),
    L(CT, ANG_4),
    cava(380, 780, CAVA4),
    L(CT, LAJE4, { mv: palMv4 }), L(CT, PAL4, { mv: palMv4 }),
    Hc(CT, (w, h) => <Setas w={w} h={h} />, [580, 520], DC, 400, 178, { from: PESO, to: 163.65 }),
    Hc(CT, (w, h) => <Tracejado w={w} h={h} t0={163.45} />, [510, RUA], DC, 760, 14, { from: 163.45 }),
    Gente(CT, V_C4, { swap: sw([PESO, "visita-mira"], [BAJO, "visita-mira-b"], [CALLE, "visita-mira"]) }),
    P_HOY.layer],
  cam: [KV(T_C4, [0, 0, 0]), KV(160.5, ver(CT, [521, 740], DC, 1.0), 0, "io"), KV(161.55, ver(CT, [580, 720], DC, 1.2), 0, "io"),
    KV(162.95, ver(CT, [575, 725], DC, 1.23), 0, "l"), KV(163.55, ver(CT, [521, 760], DC, 1.0), 0, "io"), KV(164.33, KC4, 0, "l"),
    ...mergulho(164.38, T_HOY - U, KC4, P_HOY).slice(1)] };
// =====================================================================================================================
// HOY · 164,73 → 169,57 · «Del lado del Eje Central, la banqueta quedó casi metro y medio más arriba. Por eso hoy primero bajas.»
// =====================================================================================================================
const BANQUETA = 165.96, METRO = 166.72, ARRIBA = 167.66, BAJAS = 168.45;
const V_H: Pc = { ...VIS0, src: "visita-mira", py: 1165, ph: 245, d: 11.75 };
// desce a escada de frente: troca frente-1/-2 a cada degrau (≈ 0,32 s) e vem de y 1165 a 1240 (o lugar do quadro 0)
const PASSO = 0.32, NPASSOS = 4;
const descer: [number, string][] = Array.from({ length: NPASSOS }, (_, i) => [BAJAS + i * PASSO, i % 2 ? "visita-frente-2" : "visita-frente-1"]);
const hoyMv = (t: number): Mv => {
  const p = lin(t, BAJAS, BAJAS + NPASSOS * PASSO), dy = (VIS0.py - V_H.py) * p, k = 1 + (VIS0.ph / V_H.ph - 1) * p;
  const bob = t > BAJAS && t < BAJAS + NPASSOS * PASSO ? -5 * Math.abs(Math.sin(((t - BAJAS) / PASSO) * Math.PI)) : 0;
  return { dy: dP(CEN_HOY, dy + bob), s: k };
};
const W_POR: V2 = [690, 990];
const V_SUBE: Pc = { src: "visita-sube-1", px: 520, py: 1128, ph: 190, d: 25.9, base: true };
const P_POR = iris(CEN_HOY, W_POR, 16.1, 110, 169.05, T_POR - U, POR, <PecaImg p={V_SUBE} />);
const KPOR: Cam = [180, 380, 2.6];
const sHOY: Shot = { a: T_HOY, b: T_POR, fade: 0, focus: 11.75, desf: desf(T_HOY),
  layers: [FONT, ...fatias(CEN_HOY),
    Hc(CEN_HOY, (w, h) => <Cota w={w} h={h} x={760} y0={25} y1={() => 165} t0={METRO} txt="CASI 1,5 M" cor={CINZA} fs={40} tx={735} ty={95} esq />,
      [500, 930], 16.0, 1000, 200, { from: METRO, mv: aparece(METRO, 0.01, 168.2, 0.2) }),
    Gente(CEN_HOY, V_H, { swap: sw([BANQUETA, "visita-mira-b"], [ARRIBA, "visita-mira"], ...descer), mv: hoyMv }),
    P_POR.layer],
  cam: [KV(T_HOY, [0, 0, 0]), KV(165.6, [-40, 330, 2.4], 0, "io"), KV(166.55, [135, 345, 2.6], 0, "io"), KV(167.75, [145, 360, 2.7], 0, "l"), KV(168.4, [-90, 390, 2.9], 0, "io"),
    KV(169.0, [-80, 420, 3.0], 0, "l"), ...mergulho(169.05, T_POR - U, [-80, 420, 3.0], P_POR).slice(1)] };

// =====================================================================================================================
// POR · 169,57 → 172,23 · «Y luego todavía subes los escalones que dibujó Boari…» A câmera recua até [0,0,0].
// =====================================================================================================================
const SUBE0 = 169.65, DIBUJO = 171.08, NSUB = 6, PSUB = 0.3;
const subir: [number, string][] = Array.from({ length: NSUB }, (_, i) => [SUBE0 + i * PSUB, i % 2 ? "visita-sube-1" : "visita-sube-2"]);
const SUBE_Y1 = 1000, SUBE_PH1 = 178;
const subeMv = (t: number): Mv => {
  const p = lin(t, SUBE0, SUBE0 + NSUB * PSUB), bob = t > SUBE0 && t < SUBE0 + NSUB * PSUB ? -4 * Math.abs(Math.sin(((t - SUBE0) / PSUB) * Math.PI)) : 0;
  return { dy: dP(POR, (SUBE_Y1 - V_SUBE.py) * p + bob), s: 1 + (SUBE_PH1 / V_SUBE.ph - 1) * p };
};
const V_TOPO: Pc = { ...V_SUBE, src: (NSUB - 1) % 2 ? "visita-sube-1" : "visita-sube-2", py: SUBE_Y1, ph: SUBE_PH1 }; // como ela fica no alto
const DEGRAUS = [16, 46, 76, 106, 133]; // y das quinas (relativos à caixa: y 930 + …)
const Planta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / 820, p = outC(lin(NOW, DIBUJO, DIBUJO + 0.55)), brilho = 0.55 + 0.45 * Math.exp(-Math.max(0, NOW - DIBUJO - 0.5) / 0.4);
  return (
    <svg width={w} height={h} viewBox="0 0 820 145" style={{ overflow: "visible", opacity: 1 - lin(NOW, 171.85, 172.15), filter: `drop-shadow(0 0 ${6 * brilho}px ${OURO})` }}>
      {DEGRAUS.map((y, i) => <line key={i} x1={10} y1={y} x2={810} y2={y} stroke={OURO} strokeWidth={5} strokeDasharray="1" pathLength={1} strokeDashoffset={1 - clamp(p * 1.3 - i * 0.07)} />)}
      <line x1={10} y1={DEGRAUS[0]} x2={10} y2={DEGRAUS[4]} stroke={OURO} strokeWidth={5} opacity={p} />
      <line x1={810} y1={DEGRAUS[0]} x2={810} y2={DEGRAUS[4]} stroke={OURO} strokeWidth={5} opacity={p} />
    </svg>
  );
};
const sPOR: Shot = { a: T_POR, b: T_VOLTA, fade: 0, focus: 25.9, desf: (t) => lin(t, T_POR + 0.1, T_POR + 0.7) * (1 - lin(t, 171.6, 172.15)),
  layers: [FONT, ...fatias(POR),
    Hc(POR, (w, h) => <Planta w={w} h={h} />, [510, 1002], 26.0, 820, 145, { from: DIBUJO }),
    Gente(POR, V_SUBE, { swap: sw(...subir), mv: subeMv })],
  cam: [KV(T_POR, [0, 0, 0]), KV(170.4, [0, 300, 2.2], 0, "io"), KV(171.15, [10, 330, 2.5], 0, "l"), KV(171.55, [12, 335, 2.55], 0, "l"),
    KV(172.2, [0, 0, 0], 0, "io")] };

// =====================================================================================================================
// VOLTA · 172,23 → 174,43 · «…solo que ahora empiezan debajo de la calle.» A câmera sai de dentro de um portal redondo
// aberto ao pé da escada (abaixo da calçada), com o pórtico dentro, e recua até o quadro 0.
// =====================================================================================================================
const W_VOLTA: V2 = [640, 1345];
const P_VOLTA = iris(CEN_HOY, W_VOLTA, 6.0, 150, T_VOLTA, 173.85, POR, <PecaImg p={V_TOPO} />, true);
const respiraFim = (t: number): Mv => ({ dy: 1.5 * Math.sin(t * 1.3) * (1 - lin(t, 173.8, 174.3)) });
const sVOLTA: Shot = { a: T_VOLTA, b: T_LACO, fade: 0, focus: 11.79, desf: () => 0,
  layers: [FONT, ...fatias(CEN_HOY), L(CEN_HOY, VIS0, { mv: respiraFim }), P_VOLTA.layer],
  cam: [...recua(T_VOLTA, 173.3, P_VOLTA), KV(T_ENCHE, [0, 0, 0])] };

// =====================================================================================================================
// LAÇO · o último plano é o quadro 0 (hoy0, relógio congelado em t = 0, sem desfoque)
// =====================================================================================================================
const sLACO: Shot = { a: T_LACO, b: FIM + 1, fade: 0, focus: 10, clock: () => 0, desf: () => 0, layers: hoy0(), cam: [KV(T_ENCHE, [0, 0, 0])] };

export const SHOTS_D: Shot[] = [sC1, sCOC, sC2, sREF, sC3, sREF2, sC4, sHOY, sPOR, sVOLTA, sLACO];
export const CARTOES_D: Cartao[] = [
  { src: "angel-1910", a: 153.1, b: 155.8, w: 620, titulo: "FOTO REAL · 1910", sub: "Foto: Aurelio Escobar Castellanos, CC BY 2.5", rot: -2, lado: "e" },
  { src: "eje-2017", a: 165.0, b: 167.9, w: 600, titulo: "HOY · EJE CENTRAL", sub: "Foto: Wotancito, CC BY-SA 4.0", rot: 2, lado: "e" },
];
export const ROTULOS_D: Rotulo[] = [
  { a: 132.3, b: 133.6, txt: "CASI PURA AGUA", cor: "cinza" },
  { a: 137.2, b: 139.2, txt: "75.000 TONELADAS" },
  { a: 141.6, b: 142.9, txt: "COMO UNA ESPONJA", cor: "cinza" },
  { a: 144.79, b: 147.0, txt: "7 DE CADA 10 LITROS" },
  { a: BAJA, b: 150.55, txt: "LA CIUDAD BAJA" },
  { a: 160.0, b: 161.35, txt: "BELLAS ARTES", cor: "ouro" },
  { a: 161.55, b: 163.1, txt: "MÁS PESO" },
  { a: 163.55, b: 164.7, txt: "MÁS QUE LA CALLE" },
  { a: BAJAS, b: 169.55, txt: "PRIMERO BAJAS", cor: "branco" },
  { a: 169.62, b: 170.95, txt: "LUEGO SUBES", cor: "branco" },
  { a: 171.05, b: 172.15, txt: "QUE DIBUJÓ BOARI", cor: "ouro" },
  { a: 172.45, b: 173.95, txt: "DEBAJO DE LA CALLE" },
];
export const SHOTS = SHOTS_D; // para o confere.ts
