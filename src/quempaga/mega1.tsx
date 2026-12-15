import { t, fim, SEC } from "./mega-base";
// Capítulo 1 de «A Mega e as bets» (Quem Paga?, em pé, 0 → SEC.p3.start ≈ 14,36 s): p1 e p2.
// sA · lotérica, câmera baixa no balcão (0 → T_AB): quadro 0 já andando; a mão da avó (D) empurra o volante da Mega comum
//      para a câmera, duas moedinhas caem na fenda, o painel «MEGA DA VIRADA · MAIS DE R$ 1 BILHÃO» pisca atrás. Em
//      «proibiu as bets» o foco vai para a porta «BETS» ao fundo, que bate; o cadeado fecha em «bets». Em «e mandou a» a câmera
//      volta à fenda (mais duas moedas); em «conta» (impacto) sobe da fenda ao rosto da avó (borrão vertical) e segura em
//      «pra você que joga na Mega». Em «Eu acho isso» chicote para a direita, com borrão.
// sB · a porta «BETS» de perto (T_AB → T_BC): quem narra (A) entra pela fila tirando a caneta de trás da orelha em «cara de
//      pau» (impacto em «pau»); em «papel» a caneta vermelha circula «Proíbe» na folha da MP 1.394 pregada na porta; em «próprio
//      governo» ele tira do bolso a folha dobrada, e a câmera vai até ela.
// sC · o Diário Oficial e a barra (T_BC → FIM1): a folha desdobra e vira o Diário Oficial de 10/12 (data em «dez», assinatura
//      impressa em «Lula», «41,68%» circulado em «provisória», «43,79%» riscado); em «cem reais» a nota de R$ 100 no balcão vira a
//      barra «DE CADA R$ 100 APOSTADOS»; em «onze» (impacto) a fatia «PRÊMIOS» encolhe de R$ 43,79 para R$ 41,68 e a lasca de
//      R$ 2,11 voa; o tio (B) mostra a conta na calculadora; o painel atrás não muda; em «Parece pouco» A belisca a lasca, e a
//      folha na outra mão vira a janela da repartição (cen-reparticao-guiche, ninguém dentro): mergulho até encher o quadro.
// Impactos: «conta» 1,85 · «pau» 4,46 · «onze» 12,45 (2,6 e 8,0 s entre eles).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, O, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, useNow, lin, Janela, FONT, Wc, pxc, Pf } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, ponto, mira, Hz, borrao } from "./pix-pecas";

// =====================================================================================================================
// tempos (todos da narração; o fim do capítulo é o começo do p3)
// =====================================================================================================================
const T_PROIB = t("p1", "proibiu"), T_BETS = t("p1", "bets"), F_BETS = fim("p1", "bets"), T_MANDOU = t("p1", "mandou");
const T_CONTA = t("p1", "conta"), F_MEGA = fim("p1", "Mega"), T_EU = t("p1", "Eu"), T_CARA = t("p1", "cara"), T_PAU = t("p1", "pau");
const F_PAU = fim("p1", "pau"), T_E2 = t("p1", "e", 2), T_PAPEL = t("p1", "papel"), T_PROPRIO = t("p1", "próprio");
const T_GOV2 = t("p1", "governo", 2), F_GOV2 = fim("p1", "governo", 2);
const T_DIA = SEC.p2.start, T_DEZ = t("p2", "dez"), T_LULA = t("p2", "Lula"), T_MEDIDA = t("p2", "medida"), T_PROV = t("p2", "provisória");
const F_PROV = fim("p2", "provisória"), T_CEM = t("p2", "cem"), T_REAIS = t("p2", "reais"), T_APOST = t("p2", "apostados");
const T_DOIS = t("p2", "dois"), T_ONZE = t("p2", "onze"), T_SAEM = t("p2", "saem"), T_PARECE = t("p2", "Parece"), T_POUCO = t("p2", "pouco");
export const FIM1 = SEC.p3.start;
// cortes: sA→sB no pico do chicote; sB→sC com a folha dobrada no centro do quadro (dissolução curta)
const T_AB = T_EU + 0.17, T_BC = F_GOV2 + 0.12;

// =====================================================================================================================
// cenário (fatias: 4º número de cada faixa de public/quempaga/prof/cen-loterica-prof.json)
// =====================================================================================================================
const LOT = cena("cen-loterica", [40, 35.54, 24.98, 9.72, 6.0], 1024, 1536);
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536); // o 1º quadro do capítulo 2
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
type C3 = [number, number, number];
// ponto de mundo (profundidade d) que a câmera C vê no px (sx, sy) do quadro
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
// imagem com centro no px (sx, sy) e altura hs px vista pela câmera C
const img = (src: string, C: C3, d: number, sx: number, sy: number, hs: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = em(C, d, sx, sy);
  return O(src, x, y, d, (hs * (d - C[2])) / F, extra);
};
// HTML desenhado em px do quadro (caixa x0, y0, w, h) como visto pela câmera C
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, em(C, d, x0 + w / 2, y0 + h / 2), d, w, h, C[2], extra);
// coisa pintada (px, py, largura, altura em px da pintura) → camada HTML no mesmo lugar, na profundidade d
const naPintura = (c: Cena, el: (w: number, h: number) => React.ReactNode, px: number, py: number, pw: number, ph: number, d: number, extra: Partial<Layer> = {}): Layer => {
  const k = (c.h / c.H) * (d / F), x = (px - c.W / 2) * k, y = (py - c.H / 2) * k, ww = pw * k, hw = ph * k;
  return { html: el((ww * F) / d, (hw * F) / d), w: (ww * F) / d, h: (hw * F) / d, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra };
};

// =====================================================================================================================
// peças
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
// fonte + borrão do chicote (horizontal e vertical); o tom do plano aponta para ele: tone "url(#id)"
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

// ---------- o painel da Virada (pintado liso e dourado no alto da parede): texto por código, luzes que piscam ----------
// área clara do painel na pintura: x 488–640, y 222–462 (moldura dourada por fora). O número nunca muda.
const PAINEL = { x: 564, y: 342, w: 152, h: 240 };
const Painel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), pisca = Math.floor(NOW * 6) % 2, brilho = 0.82 + 0.18 * Math.sin(NOW * 11);
  const nb = 9, bulbs = Array.from({ length: nb * 2 + 6 }, (_, i) => i);
  const linha = (txt: string, fs: number, cor: string, extra: React.CSSProperties = {}) => (
    <div style={{ fontSize: fs, lineHeight: 1.0, color: cor, whiteSpace: "nowrap", WebkitTextStroke: `${fs * 0.06}px #4a0a08`, paintOrder: "stroke fill", ...extra }}>{txt}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 45%, rgba(255,250,215,${0.55 * brilho}), rgba(255,226,140,${0.35 * brilho}) 70%, rgba(255,200,90,.2))` }} />
      {bulbs.map((i) => {
        // luzinhas em volta: cima, baixo e lados, acendendo alternadas
        const per = i < nb ? [(i + 0.5) / nb, 0.02] : i < 2 * nb ? [(i - nb + 0.5) / nb, 0.98] : i < 2 * nb + 3 ? [0.03, 0.2 + (i - 2 * nb) * 0.3] : [0.97, 0.2 + (i - 2 * nb - 3) * 0.3];
        const on = (i + pisca) % 2 === 0;
        return <div key={i} style={{ position: "absolute", left: per[0] * w - w * 0.028, top: per[1] * h - w * 0.028, width: w * 0.056, height: w * 0.056, borderRadius: "50%",
          background: on ? "radial-gradient(circle, #fffef0, #ffd23a 60%, rgba(255,180,40,0))" : "rgba(150,90,20,.55)", boxShadow: on ? `0 0 ${w * 0.05}px #ffe27a` : undefined }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.14, bottom: h * 0.06, display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", gap: h * 0.012, filter: `drop-shadow(0 0 ${w * 0.03 * brilho}px rgba(255,120,40,.8))` }}>
        {linha("MEGA DA", w * 0.17, "#1d7a3e", { WebkitTextStroke: `${w * 0.01}px #08361a` })}
        {linha("VIRADA", w * 0.2, "#1d7a3e", { WebkitTextStroke: `${w * 0.012}px #08361a` })}
        {linha("MAIS DE", w * 0.15, "#b3121b")}
        {linha("R$ 1", w * 0.3, "#c8141e")}
        {linha("BILHÃO", w * 0.215, "#c8141e")}
      </div>
    </div>
  );
};
const painel = () => naPintura(LOT, (w, h) => <Painel w={w} h={h} />, PAINEL.x, PAINEL.y, PAINEL.w, PAINEL.h, 39.9);

// ---------- a porta «BETS» (obj-porta-bets, 635×1493): placa por código, bate fechando, cadeado; folha da MP 1.394 pregada ----------
const PORTA_A = 635 / 1493;
const PLACA = { x: 0.343, y: 0.206, w: 0.315, h: 0.07 }, CADEADO = { x: 0.49, y: 0.47 };
const FOLHA = { x: 0.09, y: 0.565, w: 0.82, h: 0.34 }; // a folha da MP 1.394 no painel de baixo da porta
// círculo da caneta vermelha: elipse (cx, cy, rx, ry, em px do desenho) traçada de t0 a t0 + 0,42 s, com a caneta na ponta
// do traço; a caneta sobe e some em 0,25 s
const Circulo: React.FC<{ cx: number; cy: number; rx: number; ry: number; t0: number }> = ({ cx, cy, rx, ry, t0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.42), sai = clamp((NOW - t0 - 0.42) / 0.25);
  if (NOW < t0) return null;
  const a0 = -2.4, a = a0 + p * Math.PI * 2.15, px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a);
  const n = 48, pts = Array.from({ length: Math.max(2, Math.round(n * p)) }, (_, i) => {
    const b = a0 + (i / (n - 1)) * Math.PI * 2.15, r = 1 + 0.06 * Math.sin(b * 3);
    return `${(cx + rx * r * Math.cos(b)).toFixed(1)},${(cy + ry * r * Math.sin(b)).toFixed(1)}`;
  });
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <polyline points={pts.join(" ")} fill="none" stroke="#d11a1a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      {sai < 1 ? <g transform={`translate(${px + 40 * sai} ${py - 120 * sai}) rotate(32)`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// «Proíbe»: a 1ª palavra da ementa (1ª linha, à esquerda; medida no desenho 600 × dh)
const Ementa: React.FC<{ w: number; h: number; circ?: number; vis: number }> = ({ w, h, circ, vis }) => {
  const dw = 600, dh = 600 * (FOLHA.h * 1493) / (FOLHA.w * 635);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${w / dw}, ${h / dh})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", boxShadow: "0 10px 26px rgba(0,0,0,.55)", transform: "rotate(-1.2deg)", ...BALOO, color: "#1c1a17",
          padding: "26px 30px", boxSizing: "border-box", opacity: vis }}>
          <div style={{ position: "absolute", left: 250, top: -18, width: 100, height: 38, background: "rgba(235,225,190,.85)", transform: "rotate(3deg)" }} />
          <div style={{ fontSize: 25, lineHeight: 1.1, color: "#25563a" }}>MEDIDA PROVISÓRIA Nº 1.394</div>
          <div style={{ fontSize: 21, lineHeight: 1.25, color: "#5b6e62" }}>25/09/2026 · ementa</div>
          <div style={{ height: 3, background: "#25563a", margin: "10px 0 12px" }} />
          <div style={{ fontSize: 39, lineHeight: 1.12, position: "relative" }}>
            <span style={{ color: "#b3121b" }}>Proíbe</span> a exploração, a oferta, a intermediação e a publicidade de loterias de apostas de quota fixa no território nacional.
            {circ !== undefined ? <Circulo cx={62} cy={22} rx={86} ry={36} t0={circ} /> : null}
          </div>
          <div style={{ position: "absolute", left: 30, bottom: 20, fontSize: 19, color: "#5b6e62" }}>Planalto · planalto.gov.br</div>
        </div>
      </div>
    </div>
  );
};
// abre: segundo em que a porta bate (gira 70° → 0); tranca: o cadeado fecha (pulo + brilho); circ: a caneta circula «Proíbe»
const Porta: React.FC<{ w: number; h: number; abre?: number; tranca?: number; circ?: number; folha?: boolean }> = ({ w, h, abre, tranca, circ, folha }) => {
  const NOW = useNow();
  const ang = abre === undefined ? 0 : NOW < abre ? 64 : (() => { const u = NOW - abre; return u < 0.12 ? 64 * (1 - outC(u / 0.12)) : -5 * Math.exp(-u * 9) * Math.sin(u * 40); })();
  const k = tranca === undefined || NOW < tranca ? 0 : Math.exp(-(NOW - tranca) / 0.15);
  const fs = PLACA.h * h * 0.78;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 3 }}>
      <div style={{ position: "absolute", left: w * 0.04, top: h * 0.03, width: w * 0.92, height: h * 0.96, background: "linear-gradient(#0b0806, #1d140e)" }} />
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0% 50%", transform: `rotateY(${ang}deg)`, filter: ang > 1 ? `brightness(${1 - ang / 160})` : undefined }}>
        <Img src={staticFile(`${FRAME.dir}obj-porta-bets.png`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} maxRetries={10} />
        <div style={{ position: "absolute", left: PLACA.x * w, top: PLACA.y * h, width: PLACA.w * w, height: PLACA.h * h, display: "flex", alignItems: "center",
          justifyContent: "center", ...BALOO, fontSize: fs, lineHeight: 1, color: "#2a1806", letterSpacing: fs * 0.08, textShadow: "0 1px 0 rgba(255,230,160,.6)" }}>BETS</div>
        {k > 0.02 ? <div style={{ position: "absolute", left: CADEADO.x * w - w * 0.3, top: CADEADO.y * h - w * 0.3, width: w * 0.6, height: w * 0.6, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,240,180,${0.9 * k}), rgba(255,200,80,${0.4 * k}) 35%, rgba(255,200,80,0) 70%)`, mixBlendMode: "screen" }} /> : null}
        {folha ? <div style={{ position: "absolute", left: FOLHA.x * w, top: FOLHA.y * h }}><Ementa w={FOLHA.w * w} h={FOLHA.h * h} circ={circ} vis={1} /></div> : null}
      </div>
    </div>
  );
};

// ---------- o balcão da frente (granito claro, fenda das moedas, frente azul e branca como o balcão pintado) ----------
// desenhado em px do quadro na câmera C0: topo (borda de lá) em y 0 da caixa, a fenda em FENDA_Y, a frente embaixo
const BAL = { x0: -2600, y0: 660, w: 5200, h: 1700 }, FENDA_Y = 1772 - 660, FENDA = { x: 130, w: 760 }; // FENDA.x em px do quadro
const Balcao: React.FC<{ w: number; h: number; fenda?: boolean }> = ({ w, h, fenda = true }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: FENDA_Y + 60, borderRadius: "18px 18px 0 0",
      background: "linear-gradient(#bfa98f, #d9c6ad 30%, #e8d8c2 70%, #f1e4d1)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: FENDA_Y + 60, opacity: 0.35,
      background: "radial-gradient(circle at 20% 30%, rgba(120,90,60,.5) 0 2px, rgba(0,0,0,0) 3px) 0 0 / 23px 19px, radial-gradient(circle at 70% 60%, rgba(90,70,50,.45) 0 1.5px, rgba(0,0,0,0) 3px) 0 0 / 31px 27px" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 26, background: "linear-gradient(rgba(60,40,20,.45), rgba(60,40,20,0))" }} />
    {fenda ? <div style={{ position: "absolute", left: FENDA.x - BAL.x0, top: FENDA_Y - 16, width: FENDA.w, height: 32, borderRadius: 16,
      background: "linear-gradient(#050302, #1a120c 60%, #3a2c20)", boxShadow: "inset 0 6px 10px rgba(0,0,0,.9), 0 2px 0 rgba(255,250,240,.7), 0 -2px 0 rgba(90,70,50,.6)" }} /> : null}
    <div style={{ position: "absolute", left: 0, top: FENDA_Y + 50, width: w, height: 22, borderRadius: 11, background: "linear-gradient(#fff6e8, #cbb69a)" }} />
    <div style={{ position: "absolute", left: 0, top: FENDA_Y + 70, width: w, height: h - FENDA_Y - 70,
      background: "linear-gradient(#1f4fa0 0 26%, #f2efe6 26% 62%, #1f4fa0 62% 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: FENDA_Y + 70, width: w, height: 40, background: "linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,0))" }} />
  </div>
);

// ---------- moedas: escorregam da beira do volante e caem na fenda (somem na boca da fenda) ----------
// [solta em (s), x do quadro, giro]; a beira do volante vem de BEIRA (y no quadro, na C0) e desce com o empurrão
type Moeda = [number, number, number];
const MOEDAS: Moeda[] = [[-0.05, 330, 1], [0.13, 520, -1]];
const Moedas: React.FC<{ beira: (tt: number) => number; lista: Moeda[] }> = ({ beira, lista }) => {
  const NOW = useNow(), boca = FENDA_Y + BAL.y0 - 8; // y da boca da fenda (px do quadro na C0)
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden", clipPath: `inset(0 0 ${1920 - boca}px 0)` }}>
      {lista.map(([t0, x, g], i) => {
        const u = NOW - t0, y0 = beira(Math.min(NOW, t0)) - 26;
        if (u < -0.6) return null;
        // antes de soltar, a moeda vem na beira do volante, inclinando; depois cai com gravidade e gira
        const queda = u <= 0 ? 0 : 1900 * u * u + 120 * u, y = y0 + queda, tilt = u <= 0 ? 8 * (1 + u / 0.6) : 8 + 340 * u * g;
        if (y > boca + 60) return null;
        const r = 52;
        return (
          <svg key={i} width={r * 2.4} height={r * 2.4} viewBox="-48 -48 96 96" style={{ position: "absolute", left: x - r * 1.2 + (u > 0 ? g * 30 * u : 0), top: y - r * 1.2, overflow: "visible",
            transform: `rotate(${tilt}deg)` }}>
            <defs>
              <radialGradient id={`mo${i}`} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#fff3b8" /><stop offset=".45" stopColor="#e0a823" /><stop offset="1" stopColor="#8a5a08" /></radialGradient>
            </defs>
            <ellipse cx={0} cy={6} rx={40} ry={40 * (0.42 + 0.3 * Math.abs(Math.cos(tilt * 0.02)))} fill="#6b4306" />
            <ellipse cx={0} cy={0} rx={40} ry={40 * (0.42 + 0.3 * Math.abs(Math.cos(tilt * 0.02)))} fill={`url(#mo${i})`} stroke="#5a3a05" strokeWidth={3} />
            <ellipse cx={0} cy={0} rx={28} ry={28 * (0.42 + 0.3 * Math.abs(Math.cos(tilt * 0.02)))} fill="none" stroke="rgba(255,245,200,.7)" strokeWidth={3} />
          </svg>
        );
      })}
    </div>
  );
};

// =====================================================================================================================
// sA · a abertura no balcão (0 → T_AB)
// =====================================================================================================================
// câmera de referência do quadro 0 (a emenda do capítulo 4 termina aqui): alvo [0, −340] de mundo, z 0,3, sem giro
export const C0: C3 = [0, -270, 0.3];
const D_BAL = 3.4, D_MAO = 3.38, D_MOE = 3.36, D_AVO = 5.4, D_PORTA_LONGE = 20;
// a mão e o volante (c1-mao-avo-a, 593×970): beira da frente do volante a 0,99 da altura, faixa do topo do volante a 0,505
const MAO_H = 1700, MAO_W = (MAO_H * 593) / 970, BEIRA0 = 1560, MAO_X = -320; // a borda esquerda da imagem fora do quadro: o antebraço não cobre o painel
const empurra = (tt: number) => outC(lin(tt, -0.55, 0.95)); // o empurrão para a câmera (já andando no quadro 0)
const beira = (tt: number) => BEIRA0 + 70 * empurra(tt) + 0.06 * 0.5 * MAO_H * empurra(tt);
const mao = (keys: Key[], some?: [number, number]): Layer => {
  const L = img("c1-mao-avo-a", C0, D_MAO, MAO_X + MAO_W / 2, BEIRA0 - 0.99 * MAO_H + MAO_H / 2, MAO_H, { sharp: false });
  return { ...L, mv: (tt) => { const e = empurra(tt), o = some ? 1 - lin(tt, some[0], some[1]) : 1;
    return { dy: (70 * e * (D_MAO - C0[2])) / D_MAO * (F / F), s: 1 + 0.06 * e, o }; } };
};
// a avó (d-volante) fora do quadro à esquerda no quadro 0; o rosto entra quando a câmera sobe
const AVO_H = 1500;
const avo = img("d-volante", C0, D_AVO, -470 + 0.087 * (AVO_H * 511 / 1410), 430 - 0.18 * AVO_H + AVO_H / 2, AVO_H, { life: 1 });
const ROSTO_AVO: V2 = (() => { const L = avo, wx = (L.x * L.d) / F, wy = (L.y * L.d) / F, hw = (L.h * L.d) / F, a = 511 / 1410;
  return [wx + (0.413 - 0.5) * hw * a, wy + (0.18 - 0.5) * hw]; })();
// a porta longe, à direita, atrás do balcão (o pé fica escondido pela borda do balcão)
const PORTA_LONGE_H = 600;
// «proibiu as bets» (0,45 → 1,05 s): a câmera sobe e avança (CT) e a porta vem para perto junto: na CT ela fica com PORTA_ALVO
// (centro x, pé y, largura, em px do quadro), à direita e abaixo do painel, o pé escondido pela beira do balcão desfocado.
// A porta anda pelo z da câmera (0 até t 0,42: o quadro 0 e a emenda do capítulo 4 não mudam) e volta no chicote de 1,6 s.
const CT: C3 = [266, -444, 2.2], PORTA_ALVO = { x: 838, pe: 1690, w: 440 }, T_VOLTA = 1.6, T_VOLTOU = 1.76;
const portaLonge = (keys: Key[]): Layer => {
  const L = H0((w, h) => <Porta w={w} h={h} abre={F_BETS - 0.1} tranca={F_BETS + 0.1} />, C0, D_PORTA_LONGE, 790, 280, PORTA_LONGE_H * PORTA_A, PORTA_LONGE_H);
  const d = L.d, k = F / (d - CT[2]), sAlvo = PORTA_ALVO.w / (L.w! * (d / F) * k), hAlvo = L.h * (d / F) * k * sAlvo;
  const wx = CT[0] + (PORTA_ALVO.x - FRAME.W2) / k, wy = CT[1] + (PORTA_ALVO.pe - hAlvo / 2 - FRAME.H2) / k;
  const DX = (wx * F) / d - L.x, DY = (wy * F) / d - L.y;
  return { ...L, mv: (tt) => {
    const z = camAt(keys, tt)[3] as number, p = clamp((z - 0.42) / (CT[2] - 0.42)) * (1 - outC(lin(tt, T_VOLTA, T_VOLTOU)));
    // desce antes de crescer: no meio do caminho o canto de cima da porta não passa na frente do painel
    return p <= 0 ? {} : { dx: DX * p, dy: DY * Math.pow(p, 0.6), s: 1 + (sAlvo - 1) * Math.pow(p, 1.4) };
  } };
};
function H0(r: (w: number, h: number) => React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer {
  const p = em(C, d, x0 + w / 2, y0 + h / 2), ww = (w * (d - C[2])) / F, hw = (h * (d - C[2])) / F;
  return { html: r((ww * F) / d, (hw * F) / d), w: (ww * F) / d, h: (hw * F) / d, x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, ...extra };
}
const balcao = (fenda = true) => tela(<Balcao w={BAL.w} h={BAL.h} fenda={fenda} />, C0, D_BAL, BAL.x0, BAL.y0, BAL.w, BAL.h, { sharp: false });
const moedas = (lista: Moeda[]) => tela(<Moedas beira={beira} lista={lista} />, C0, D_MOE, 0, 0, 1080, 1920, { sharp: false });

const Z_AVO = 1.6, C_AVO = mira(ROSTO_AVO, D_AVO, Z_AVO, 0.33, 0.34);
const camA: Key[] = [
  K(-0.4, [C0[0] - 12, C0[1] + 22], 0.1, 0), K(0.42, [C0[0] + 6, C0[1] - 12], 0.42, 0, "o"),                                    // quadro 0 já andando: empurra junto com a mão
  K(1.05, [CT[0], CT[1]], CT[2], 0.8, "io"), K(T_VOLTA, [CT[0] + 2, CT[1] - 1], CT[2] + 0.02, 0.6, "l"),                         // «proibiu as bets»: sobe e avança até a porta (bate em 1,12–1,24)
  K(T_VOLTOU, [C0[0] + 30, C0[1] + 25], 1.0, -0.6, "io"), K(T_CONTA - 0.02, [C0[0] + 30, C0[1] + 25], 1.0, -0.6, "l"),          // chicote de volta à fenda; «e mandou a»
  K(T_CONTA + 0.36, [C_AVO[0] + 30, C_AVO[1] + 20], Z_AVO - 0.15, 0, "o"),                          // «conta»: sobe ao rosto da avó
  K(F_MEGA, C_AVO, Z_AVO + 0.25, 0, "l"),                                                            // segura: «pra você que joga na Mega»
  K(T_AB + 0.02, [C_AVO[0] + 520, C_AVO[1] + 40], Z_AVO + 0.6, 5, "i"),                              // chicote para a direita
];
const focoA = (tt: number) => (tt < T_PROIB ? D_MAO : tt < T_PROIB + 0.3 ? D_MAO + (D_PORTA_LONGE - D_MAO) * outC(lin(tt, T_PROIB, T_PROIB + 0.3))
  : tt < T_VOLTA ? D_PORTA_LONGE : tt < T_CONTA ? D_PORTA_LONGE + (D_MAO - D_PORTA_LONGE) * outC(lin(tt, T_VOLTA, T_VOLTOU)) : tt < T_CONTA + 0.2 ? D_MAO : D_AVO);
const MOEDAS2: Moeda[] = [...MOEDAS, [T_VOLTA + 0.08, 420, -1], [T_VOLTA + 0.18, 600, 1]];
const sA: Shot = { a: 0, b: T_AB, hits: [T_CONTA], tone: "url(#chA)", cam: camA, focus: focoA,
  atmos: { poeira: 22, seed: 3, raios: { x: 0.1, ang: -24, forca: 0.5 } },
  layers: [filtroL("chA", camA, (tt) => [sino(tt, T_EU - 0.05, T_AB, T_AB + 1, 46), sino(tt, T_CONTA, T_CONTA + 0.14, T_CONTA + 0.34, 26) + sino(tt, T_VOLTA, T_VOLTA + 0.08, T_VOLTOU + 0.02, 22)]),
    ...fatias(LOT), painel(), portaLonge(camA), avo,
    balcao(), mao(camA, [T_CONTA + 0.04, T_CONTA + 0.2]), moedas(MOEDAS2)] };

// =====================================================================================================================
// sB · a porta «BETS» de perto (T_AB → T_BC)
// =====================================================================================================================
// a porta e quem narra de pé no chão da fatia p3 (d 9,72): a porta à direita das colunas da fila (nenhuma na frente da folha;
// o topo fica abaixo do painel), ele à esquerda dela, vindo pela fila. Plano aberto em «cara de pau»; em «pau» a câmera vai à folha pregada (legível até a folha dobrada chegar)
const D3 = 9.72;
const PORTA_P: [number, number, number] = [690, 1090, 560]; // pé x, pé y, altura (px da pintura)
const PORTA_PE: V2 = Wc(LOT, PORTA_P[0], PORTA_P[1], D3 + 0.01);
const PORTA_HW = (PORTA_P[2] * pxc(LOT) * (D3 + 0.01)) / F, PORTA_WW = PORTA_HW * PORTA_A;
const PORTA_CEN: V2 = [PORTA_PE[0], PORTA_PE[1] - PORTA_HW / 2];
const naPorta = (fx: number, fy: number): V2 => [PORTA_CEN[0] + (fx - 0.5) * PORTA_WW, PORTA_CEN[1] + (fy - 0.5) * PORTA_HW];
const portaPerto = (): Layer => {
  const d = D3 + 0.01, w = (PORTA_WW * F) / d, h = (PORTA_HW * F) / d;
  return { html: <Porta w={w} h={h} circ={T_PAPEL - 0.02} folha />, w, h, x: (PORTA_CEN[0] * F) / d, y: (PORTA_CEN[1] * F) / d, d, sharp: false };
};
const FOLHA_C = naPorta(FOLHA.x + FOLHA.w / 2, FOLHA.y + FOLHA.h / 2);
const T_ENTRA = T_CARA - 0.45, T_TIRA = T_PROPRIO - 0.02, T_JOGA = F_GOV2 - 0.3;
// quem narra: pé em (470, 1110) da pintura, 450 px de altura, à esquerda da porta; entra andando pela fila (da esquerda)
const NAR_P: [number, number, number] = [470, 1110, 450];
const narB = Pf(LOT, "c1-a-caneta", NAR_P[0], NAR_P[1], D3, NAR_P[2], { life: 1, shadow: true,
  swap: [[F_PAU + 0.02, "a-explica.png"], [T_TIRA, "c1-a-dobrada.png"], [T_JOGA, "a-pergunta.png"]],
  mv: (tt) => { const p = lin(tt, T_ENTRA, T_ENTRA + 0.5); return { dx: (-520 * (1 - outC(p)) * F) / D3, dy: p > 0 && p < 1 ? -Math.abs(Math.sin(tt * 13)) * 12 : 0 }; } });
const NAR_X = (narB.x * D3) / F, NAR_YF = (narB.y * D3) / F, NAR_HW = (narB.h * D3) / F;
// a folha dobrada na mão (c1-a-dobrada: x 0,72, y 0,245 do recorte)
const DOBRADA_C: V2 = [NAR_X + (0.72 - 0.5) * NAR_HW * (582 / 1399), NAR_YF - NAR_HW + 0.245 * NAR_HW];
const Z_W = 2.0, Z_R = 5.0;
const naTelaDe = (C: C3, p: V2, d: number): V2 => [W() / 2 + ((p[0] - C[0]) * F) / (d - C[2]), HQ() / 2 + ((p[1] - C[1]) * F) / (d - C[2])];
// plano aberto: a porta e ele de corpo inteiro, os pés a 86% da altura
const CW: C3 = [...mira([(NAR_X - 0.22 * NAR_HW + PORTA_CEN[0] + PORTA_WW / 2) / 2, PORTA_PE[1]], D3, Z_W, 0.5, 0.73), Z_W] as C3; // pé a 73%: a folha da porta (texto) acima da faixa da legenda no plano aberto
// leitura: a folha da MP 1.394 no meio, a 38% da altura
const CR: C3 = [...mira(FOLHA_C, D3, Z_R, 0.5, 0.38), Z_R] as C3;
const CW2 = CR;
// a folha dobrada: sai do bolso dele em «próprio» e, em «governo», vem voando para o meio do quadro, crescendo até a metade da
// folha do Diário Oficial do plano seguinte (que desdobra)
const Dobrada: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, #f7f3e8, #e6dfcc 48%, #fbf8ef 52%, #ece5d2)", borderRadius: w * 0.03,
      boxShadow: "0 6px 14px rgba(0,0,0,.4)", border: `${w * 0.012}px solid #2a221a` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: w * 0.012, background: "rgba(120,100,70,.5)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.25, background: "#1f5a3a", borderRadius: `${w * 0.03}px ${w * 0.03}px 0 0` }} />
    {[0.38, 0.5, 0.62, 0.74].map((y) => <div key={y} style={{ position: "absolute", left: w * 0.08, right: w * 0.3, top: h * y, height: h * 0.035, background: "rgba(60,50,40,.3)" }} />)}
  </div>
);
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; r: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.r };
  } });
const DOBR_W = 720, DOBR_H = 500; // a folha do Diário Oficial (720 × 1000) dobrada ao meio
const dobrada = (keys: Key[]): Layer => {
  const d = 2.0, base: Layer = { html: <Dobrada w={DOBR_W} h={DOBR_H} />, w: DOBR_W, h: DOBR_H, x: 0, y: 0, d, sharp: true, from: T_TIRA };
  return presa(keys, base, (tt) => {
    const c = camAt(keys, tt), [hx, hy] = naTelaDe([c[1], c[2], c[3]], DOBRADA_C, D3), hm = (0.1 * NAR_HW * F) / (D3 - c[3]);
    const u = outC(lin(tt, T_JOGA, T_BC - 0.01));
    return { x: hx + (DO_TELA.x - hx) * u, y: hy + (DO_TELA.y - hy) * u, h: hm + (DO_TELA.h * 0.5 * (1 - 0.3 / 4.4) - hm) * u, r: 10 * (1 - u) };
  });
};
const camB: Key[] = [
  K(T_AB, [CW[0] - 260, CW[1] + 20], Z_W - 0.25, 4), K(T_AB + 0.42, [CW[0], CW[1]], Z_W, 0, "o"),       // chega do chicote
  K(T_PAU, [CW[0] + 12, CW[1] - 4], Z_W + 0.18, 0, "l"),                                                 // «cara de pau»: ele e a porta
  K(T_PAU + 0.45, [CR[0], CR[1]], Z_R, 0, "o"),                                                           // «pau»: a folha da porta
  K(T_JOGA, [CR[0] + 6, CR[1] + 3], Z_R + 0.25, 0, "l"),                                                  // segura a leitura
  K(T_BC + 0.3, [CR[0] + 30, CR[1] + 10], Z_R + 0.4, 0, "l"),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, hits: [T_PAU], tone: "url(#chB)", cam: camB, focus: D3,
  atmos: { poeira: 18, seed: 11, raios: { x: 0.12, ang: -24, forca: 0.4 } },
  layers: [filtroL("chB", camB, (tt) => [sino(tt, T_AB - 1, T_AB, T_AB + 0.3, 46), 0]),
    ...fatias(LOT), portaPerto(), narB, dobrada(camB)] };

// =====================================================================================================================
// sC · o Diário Oficial, a barra e o mergulho (T_BC → FIM1)
// =====================================================================================================================
// o balcão da frente de novo (a barra em cima); o tio (B) atrás, à esquerda; quem narra à direita (c1-a-belisca)
const C1: C3 = [0, -270, 0.3];
const D_GENTE = 5.4;
const TIO_H = 1300, NAR_H = 1400;
const tio = img("b-volante", C1, D_GENTE + 0.02, 175, 330 + TIO_H / 2, TIO_H, { life: 1, swap: [[T_DOIS - 0.1, "b-conta.png"]] });
const nar = img("c1-a-belisca", C1, D_GENTE, 850, 250 + NAR_H / 2, NAR_H, { life: 1 });
const parte = (L: Layer, aspect: number, fx: number, fy: number): V2 => {
  const wx = (L.x * L.d) / F, wy = (L.y * L.d) / F, hw = (L.h * L.d) / F;
  return [wx + (fx - 0.5) * hw * aspect, wy + (fy - 0.5) * hw];
};
const DEDOS = parte(nar, 535 / 1337, 0.81, 0.165);
// a folha do Diário Oficial (desenho 720 × 1000): primeiro grande no meio do quadro (leitura), depois no peito de quem narra
// (à esquerda dele, acima do balcão); a câmera mergulha nela em «pouco». DO_TELA = a folha na leitura (px do quadro na C1)
const DO_A = 0.72, DW = 720, DH = 1000, D_DO = 4.4;
const Diario: React.FC<{ w: number; h: number; dia: number; dez: number; lula: number; circ: number; abre: number }> = ({ w, h, dia, dez, lula, circ, abre }) => {
  const NOW = useNow(), u = outC(lin(NOW, dia, dia + 0.32)), pa = clamp((NOW - abre) / 0.2);
  const marca = (t0: number) => clamp((NOW - t0) / 0.18);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: DW, height: DH, transform: `scale(${w / DW}, ${h / DH})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", boxShadow: "0 18px 40px rgba(0,0,0,.55)", borderRadius: 6,
          transform: `scaleY(${0.5 + 0.5 * u})`, transformOrigin: "50% 50%", ...BALOO, color: "#1c1a17", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 128, background: "#1f5a3a" }} />
          <div style={{ position: "absolute", left: 36, top: 24, width: 80, height: 80, borderRadius: "50%", border: "6px solid #e8d48a", background: "#2f7a52" }} />
          <div style={{ position: "absolute", left: 136, top: 22, fontSize: 40, lineHeight: 1.05, color: "#fff" }}>DIÁRIO OFICIAL</div>
          <div style={{ position: "absolute", left: 136, top: 66, fontSize: 30, lineHeight: 1.1, color: "#e8d48a" }}>DA UNIÃO</div>
          <div style={{ position: "absolute", left: 36, top: 146, fontSize: 30, lineHeight: 1.1, color: "#25563a" }}>
            Publicado em <span style={{ background: `linear-gradient(90deg, rgba(255,214,60,.85) ${marca(dez) * 100}%, rgba(255,214,60,0) ${marca(dez) * 100}%)`, padding: "0 6px" }}>10/12/2026</span>
          </div>
          <div style={{ position: "absolute", left: 36, right: 36, top: 200, fontSize: 36, lineHeight: 1.1 }}>MEDIDA PROVISÓRIA Nº 1.407</div>
          <div style={{ position: "absolute", left: 36, right: 36, top: 248, height: 3, background: "#1f5a3a" }} />
          <div style={{ position: "absolute", left: 36, right: 36, top: 266, fontSize: 22, lineHeight: 1.25, color: "#5b6e62" }}>Art. 1º · Lei 13.756, art. 16, II, «i»:</div>
          <div style={{ position: "absolute", left: 36, right: 36, top: 306, fontSize: 40, lineHeight: 1.14 }}>
            <span style={{ position: "relative", color: "#7a6a5a" }}>43,79%<span style={{ position: "absolute", left: -4, right: -4, top: "50%", height: 6, background: "#c81e1e", transform: "rotate(-6deg)" }} /></span>
            <span style={{ display: "inline-block", width: 34 }} />
            <span style={{ position: "relative", color: "#b3121b", fontSize: 54 }}>41,68%
              <Circulo cx={92} cy={32} rx={120} ry={46} t0={circ} />
            </span>
            <div style={{ fontSize: 33, lineHeight: 1.16, marginTop: 12 }}>… para o pagamento de prêmios e o recolhimento do imposto de renda incidente sobre a premiação</div>
          </div>
          <div style={{ position: "absolute", left: 36, right: 36, top: 700, fontSize: 22, lineHeight: 1.3, color: "#5b6e62" }}>Brasília, 10 de dezembro de 2026</div>
          <div style={{ position: "absolute", left: 120, right: 120, top: 800, height: 3, background: "#1c1a17" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 812, textAlign: "center", fontSize: 32, lineHeight: 1.1 }}>
            <span style={{ backgroundImage: "linear-gradient(rgba(255,214,60,.85), rgba(255,214,60,.85))", backgroundSize: `${marca(lula) * 100}% 45%`, backgroundPosition: "0 90%",
              backgroundRepeat: "no-repeat", padding: "0 6px" }}>LUIZ INÁCIO LULA DA SILVA</span>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", fontSize: 19, color: "#5b6e62" }}>MP 1.407, art. 1º · Planalto</div>
          {pa > 0 ? <div style={{ position: "absolute", left: 18, top: 18, width: DW - 36, height: DH - 36, opacity: pa, overflow: "hidden", borderRadius: 3 }}>
            <Janela c={REP} figs={[]} w={DW - 36} h={DH - 36} moldura="nenhuma" />
          </div> : null}
        </div>
      </div>
    </div>
  );
};
const DO_TELA = { x: 540, y: 200 + 1030 / 2, h: 1030 }; // a folha na leitura, px do quadro na C1 (10,4% a 64%)
const DO_C: V2 = em(C1, D_DO, DO_TELA.x, DO_TELA.y);
const DO_HW = (DO_TELA.h * (D_DO - C1[2])) / F;
// no peito de quem narra, do lado esquerdo dele (recorte 0,2 × 0,42), em pé (a janela precisa estar reta no fim do mergulho)
const DO_S_MAO = 0.28;
const DO_MAO: V2 = em(C1, D_DO, 640, 904 - (DO_TELA.h * DO_S_MAO) / 2);
const T_DESCE = T_CEM - 0.3, T_ABRE = T_POUCO - 0.04, T_MERG = T_POUCO + 0.02, T_CHEIO = FIM1 - 0.03;
const diario = (): Layer => {
  const w = (DO_HW * DO_A * F) / D_DO, h = (DO_HW * F) / D_DO;
  return { html: <Diario w={w} h={h} dia={T_BC - 0.1} dez={T_DEZ} lula={T_LULA} circ={F_PROV - 0.36} abre={T_ABRE} />, w, h,
    x: (DO_C[0] * F) / D_DO, y: (DO_C[1] * F) / D_DO, d: D_DO, sharp: true,
    mv: (tt) => {
      const p = outC(lin(tt, T_DESCE, T_DESCE + 0.45)), s = 1 + (DO_S_MAO - 1) * p;
      return { dx: (((DO_MAO[0] - DO_C[0]) * p) * F) / D_DO, dy: (((DO_MAO[1] - DO_C[1]) * p) * F) / D_DO, s, rot: -6 * p * (1 - lin(tt, T_PARECE, T_MERG)) };
    } };
};
// a barra «DE CADA R$ 100 APOSTADOS» no balcão: nasce da nota de R$ 100 em «cem», a fatia PRÊMIOS encolhe em «onze»
const BARRA = { x: 170, y: 905, w: 740 }; // px do quadro na C1: o rótulo em y 905–955, a barra em 1005–1101
const Barra: React.FC<{ nota: number; vira: number; corta: number }> = ({ nota, vira, corta }) => {
  const NOW = useNow(), pv = outC(lin(NOW, vira, vira + 0.4)), pc = outC(lin(NOW, corta, corta + 0.18)), pn = outC(lin(NOW, nota, nota + 0.25));
  const premio = 43.79 - 2.11 * pc, bw = BARRA.w, bh = 96;
  const FATIAS: [number, string][] = [[17.32, "#3d6f95"], [6.8, "#55809f"], [3.0, "#6c8aa1"], [2.91, "#7d97a8"], [3.53, "#5b7c92"], [22.65, "#8a9aa3"]];
  const nw = 380 + (bw - 380) * pv, nh = 180 + (bh - 180) * pv;
  return (
    <div style={{ width: 1080, height: 400, position: "relative", ...BALOO }}>
      <div style={{ position: "absolute", left: BARRA.x, top: 0, width: bw, textAlign: "center", fontSize: 46, lineHeight: 1, color: "#fff", opacity: pv,
        WebkitTextStroke: "10px #2a1806", paintOrder: "stroke fill" }}>DE CADA R$ 100 APOSTADOS</div>
      {pv < 1 ? <div style={{ position: "absolute", left: 540 - nw / 2, top: 148 - nh / 2, width: nw, height: nh, borderRadius: 10, opacity: pn * (1 - pv * 0.9),
        background: "linear-gradient(135deg, #4e8fb5, #7fc1cf 45%, #3f7ea1)", border: "5px solid #23506b", boxShadow: "0 10px 20px rgba(0,0,0,.4)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 96 * (1 - pv), color: "#f3fbff", WebkitTextStroke: "6px #1d4a63", paintOrder: "stroke fill",
        transform: `scale(${0.8 + 0.2 * pn})` }}>R$ 100</div> : null}
      {pv > 0 ? <div style={{ position: "absolute", left: BARRA.x, top: 100, width: bw, height: bh, display: "flex", opacity: pv, borderRadius: 14,
        boxShadow: "0 10px 22px rgba(0,0,0,.45)", border: "5px solid #1c1a17" }}>
        <div style={{ width: `${premio}%`, height: "100%", background: "linear-gradient(#ffe27a, #e0a823)", borderRadius: "9px 0 0 9px",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#2a1806" }}>
          <div style={{ fontSize: 30, lineHeight: 1 }}>PRÊMIOS</div>
          <div style={{ fontSize: 42, lineHeight: 1.05, transform: `scale(${1 + 0.25 * Math.exp(-Math.max(0, NOW - corta) / 0.12) * (NOW >= corta ? 1 : 0)})` }}>{pc < 0.5 ? "R$ 43,79" : "R$ 41,68"}</div>
        </div>
        {pc < 1 ? <div style={{ width: `${2.11 * (1 - pc)}%`, height: "100%", background: "#ffd23f", borderLeft: "4px dashed #c81e1e" }} /> : null}
        {FATIAS.map(([p, c], i) => <div key={i} style={{ width: `${p}%`, height: "100%", background: c, borderLeft: "3px solid #1c1a17",
          borderRadius: i === FATIAS.length - 1 ? "0 9px 9px 0" : 0 }} />)}
      </div> : null}
    </div>
  );
};
// a lasca de R$ 2,11: sai da barra em «onze», voa e fica no ar; em «Parece» vai para os dedos de quem narra
const D_LASCA = 4.2;
const BARRA_P: V2 = em(C1, D_LASCA, BARRA.x + (43.79 / 100) * BARRA.w, BARRA.y + 148);
const DEDOS_L: V2 = [DEDOS[0] * (D_LASCA / nar.d), DEDOS[1] * (D_LASCA / nar.d)];
const LASCA_AR: V2 = em(C1, D_LASCA, 700, 620); // onde a lasca paira entre «onze» e «Parece»
const Lasca: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", ...BALOO }}>
    <div style={{ position: "absolute", left: w * 0.44, top: h * 0.06, width: w * 0.12, height: h * 0.88, background: "linear-gradient(#fff0a0, #e0a823)", border: `${w * 0.02}px solid #1c1a17`, borderRadius: w * 0.02 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.36, textAlign: "center", fontSize: w * 0.21, lineHeight: 1, color: "#fff", WebkitTextStroke: `${w * 0.04}px #2a1806`,
      paintOrder: "stroke fill", whiteSpace: "nowrap" }}>R$ 2,11</div>
  </div>
);
const LASCA_W = 210, LASCA_HS = 150; // px do quadro na C1
const lasca = (): Layer => {
  const ww = (LASCA_W * (D_LASCA - C1[2])) / F, hw = (LASCA_HS * (D_LASCA - C1[2])) / F;
  return { html: <Lasca w={(ww * F) / D_LASCA} h={(hw * F) / D_LASCA} />, w: (ww * F) / D_LASCA, h: (hw * F) / D_LASCA,
    x: (BARRA_P[0] * F) / D_LASCA, y: (BARRA_P[1] * F) / D_LASCA, d: D_LASCA, sharp: true, from: T_ONZE, to: T_MERG + 0.25,
    mv: (tt) => {
      // voa da barra até LASCA_AR (dentro do quadro), gira duas voltas inteiras (chega de pé) e paira; em «Parece», aos dedos
      const u = lin(tt, T_ONZE, T_ONZE + 0.5), pousa = outC(lin(tt, T_PARECE - 0.28, T_PARECE + 0.02));
      const voo: V2 = [BARRA_P[0] + (LASCA_AR[0] - BARRA_P[0]) * outC(u), BARRA_P[1] + (LASCA_AR[1] - BARRA_P[1]) * outC(u) - 60 * Math.sin(Math.PI * u)];
      const x = voo[0] + (DEDOS_L[0] - voo[0]) * pousa, y = voo[1] + (DEDOS_L[1] - voo[1]) * pousa + Math.sin(tt * 5) * 8 * (1 - pousa);
      return { dx: ((x - BARRA_P[0]) * F) / D_LASCA, dy: ((y - BARRA_P[1]) * F) / D_LASCA, rot: (1 - pousa) * (outC(u) * 720 + 10 * Math.sin(tt * 4)) };
    } };
};
// a conta do tio na calculadora, num balão em cima dele
const Conta: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), k = outC(clamp((NOW - t0) / 0.18)), dw = 480, dh = 140;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: k * (1 - clamp((NOW - t1) / 0.15)) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${(w / dw) * (0.7 + 0.3 * k)}, ${(h / dh) * (0.7 + 0.3 * k)})`, transformOrigin: "30% 100%" }}>
        <div style={{ position: "absolute", inset: 0, background: "#c8d8b0", border: "7px solid #2b3326", borderRadius: 16, boxShadow: "0 8px 18px rgba(0,0,0,.45)",
          display: "flex", alignItems: "center", justifyContent: "center", ...BALOO, fontSize: 50, color: "#1f2a1a", whiteSpace: "nowrap" }}>
          R$ 43,79<span style={{ margin: "0 12px", color: "#c81e1e" }}>→</span>R$ 41,68
        </div>
        <div style={{ position: "absolute", left: dw * 0.22, bottom: -26, width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderTop: "28px solid #2b3326" }} />
      </div>
    </div>
  );
};
const T_CONTA_TIO = T_ONZE + 0.25;
const contaTio = () => tela(<Conta w={480} h={140} t0={T_CONTA_TIO} t1={T_PARECE - 0.2} />, C1, D_GENTE - 0.04, 60, 170, 480, 140, { from: T_CONTA_TIO });
const D_BALC = 4.6; // atrás da folha (4,4), na frente das pessoas (5,4)
const balcaoC = () => tela(<Balcao w={BAL.w} h={BAL.h} fenda={false} />, C1, D_BALC, BAL.x0, 880, BAL.w, BAL.h, { sharp: false });
const barra = () => tela(<Barra nota={T_CEM - 0.15} vira={T_REAIS} corta={T_ONZE} />, C1, D_BALC - 0.01, 0, BARRA.y, 1080, 400,
  { mv: (tt) => ({ o: 1 - lin(tt, T_PARECE - 0.4, T_PARECE - 0.08) }) }); // some antes de «Parece» (v2: ainda a 60% e cortada à esquerda)

// câmera: a folha (leitura) → desce para o balcão em «cem» → a barra → sobe à conta do tio e ao painel em «saem do prêmio» →
// a lasca nos dedos em «Parece» → mergulho na folha, que enche o quadro no último quadro do capítulo
const DO_FIM_HP = DO_TELA.h * DO_S_MAO * ((D_DO - C1[2]) / D_DO); // altura da folha na mão, na tela com a câmera em z 0 (px)
const JAN_HP = DO_FIM_HP * ((DH - 36) / DH); // a janela é a folha menos a margem
const DO_FIM_C: V2 = DO_MAO;
const C_LER = mira(DO_C, D_DO, C1[2], 0.5, DO_TELA.y / HQ());
const C_PARECE = mira(DEDOS_L, D_LASCA, 1.2, 0.62, 0.3);
const camC: Key[] = [
  K(T_BC - 0.3, [C_LER[0], C_LER[1]], C1[2] - 0.3, 0),
  K(T_DEZ, [C_LER[0], C_LER[1]], C1[2] - 0.06, 0, "o"),                                               // a folha desdobra
  K(T_DESCE + 0.02, [C_LER[0], C_LER[1] - 4], C1[2] + 0.06, 0, "l"),                                  // leitura: data, assinatura, 41,68%
  K(T_APOST, [C1[0], C1[1] + 20], C1[2] + 0.2, 0, "io"),                                          // «cem reais apostados»: a barra
  K(T_ONZE - 0.05, [C1[0], C1[1] + 25], C1[2] + 0.35, 0, "l"),
  K(T_SAEM + 0.25, [C1[0] - 40, C1[1] - 40], C1[2] + 0.2, -0.5, "o"),                                // a conta do tio e o painel
  K(T_PARECE - 0.12, [C1[0] - 35, C1[1] - 45], C1[2] + 0.27, 0, "l"),
  K(T_MERG, [C_PARECE[0], C_PARECE[1]], 1.2, 0, "o"),                                                  // «Parece»: a lasca nos dedos
  ...mergulhoJanela(T_MERG, T_CHEIO, [C_PARECE[0], C_PARECE[1]], 1.2, DO_FIM_C, D_DO, JAN_HP, 8).slice(1),
  K(FIM1 + 0.2, DO_FIM_C, D_DO * (1 - JAN_HP / HQ()), 0, "l"),
];
const focoC = (tt: number) => (tt < T_DESCE ? D_DO : tt < T_SAEM ? D_BAL + 0.4 : tt < T_MERG ? D_GENTE - 0.6 : borrao(camC, D_DO, T_MERG, T_CHEIO, 10)(tt));
const sC: Shot = { a: T_BC, b: FIM1, fade: 0.2, hits: [T_ONZE], cam: camC, focus: focoC,
  atmos: { poeira: 20, seed: 17, raios: { x: 0.1, ang: -24, forca: 0.4 } },
  layers: [FONT, ...fatias(LOT), painel(), tio, contaTio(), nar, balcaoC(), barra(), diario(), lasca()] };

export const SHOTS: Shot[] = [sA, sB, sC];
// a emenda (capítulo 4): o plano do quadro 0, a câmera dele e a câmera de referência
export const LACO = { s1: sA, camS1: camA, C0 };
// para a sonda de conferência (o filme não usa)
export const SONDA = { T_AB, T_BC, ROSTO_AVO, C_AVO, FOLHA_C, DOBRADA_C, DO_C, DO_MAO, DEDOS, DEDOS_L, BARRA_P, DO_FIM_HP, JAN_HP, CR, CW, PORTA_CEN, naTela };
