// Capítulo 7 do roteiro v2 (287,74 → 348,82 s, «el dinero»), ver PLANO-v2.md linha V6 (a parte do dinheiro) e MONTAGEM-v2.md.
// Uma câmera contínua: oficina de falsificação (o Conde, Watts o gravador de Nebraska; notas de 5, 10, 20 no varal; a de 100 bate)
// → o plano a lápis na parede (loja → banco, a lupa) → mergulho na foto do banco → o caixa confere com a lupa; «Y pasaron.» →
// mergulho na lente: o papel da nota com os fiozinhos coloridos → chuva de notas cruza a lente → Serviço Secreto: o mapa, recorte
// real de 1935 («$2,340,000»), 400+ pontinhos, os presos; o Conde na fila: «35» e 35 carimbos «LIBRE», o recorte «arrested 35
// times… never was convicted»; Rubano jura → mergulho na foto de Billy May presa no mapa → o apartamento: ciúme, telefone, máscara
// («anónima»), íris → o macro da chavezinha do cap. 1 (importado de capv1.tsx, é o MESMO) → mergulho no disco, que reflete o metrô →
// armário 317: a porta voa, avalanche de notas, «$51.000» «FALSOS», as chapas → mergulho no cartaz do pilar (fachada da detenção).
// Recortes reais: public/ecos/arquivo/v7-recorte-{2m,35}.jpg (Evening Star, Washington, 10/12/1935, p. B-5; só linhas sem nome).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../ponzi/motor";
import { BG, F, K, O, T, YELLOW, LABEL, clamp, mergulho, outC } from "./kit";
import { asp, PX, Wp, pt, face, Pg, H, useNow, lin, vida, FONT, portalL, STAMPL, GOLD, SIGN } from "./camadas";
import type { V2 } from "./camadas";
import { macroChave, DISCO_CHAVE } from "./capv1";

const fr = (n: number) => n / 30;                        // cortes no quadro exato
const A0 = 287.74, T_AB = fr(9249), T_BC = fr(9432), T_CD = fr(9987), T_DE = 337.96, T_EF = fr(10233), FIM = 348.82, ULT = fr(10464);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// pessoa de pé num ponto da pintura (px, py) na profundidade d, com altura ph em px da pintura (vista com a câmera em z = 0)
type Pos = { x: number; y: number; d: number; hw: number; px: number; py: number; ph: number };
const pos = (px: number, py: number, d: number, ph: number): Pos => { const [x, y] = Wp(px, py, d); return { x, y, d, hw: (ph * PX * d) / F, px, py, ph }; };
const em = (src: string, p: Pos, extra: Partial<Layer> = {}) => Pg(src, p.x, p.y, p.d, p.hw, extra);
const rosto = (src: string, p: Pos, flip = false): V2 => face(src, p.x, p.hw, p.y, flip);
const ponto = (src: string, p: Pos, fx: number, fy: number, flip = false): V2 => pt(src, p.x, fx, fy, p.hw, p.y, flip);
const C = (px: number, py: number): V2 => Wp(px, py, 10);   // alvo de câmera: ponto da pintura no plano do cenário

// movimentos (dx/dy em unidades da camada; mundo · F / d)
const junta = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce<Mv>((m, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const pula = (t0: number) => (t: number): Mv => ({ s: t >= t0 && t < t0 + 0.15 ? 1 + 0.06 * (1 - (t - t0) / 0.15) : 1 });
// entra andando: vem de off (mundo) até a posição entre t0 e t1, com o balanço dos passos
const anda = (t0: number, t1: number, off: number, d: number) => (t: number): Mv => {
  const p = lin(t, t0, t1), e = 1 - (1 - p) * (1 - p), bob = p < 1 ? Math.abs(Math.sin((t - t0) * 9)) * 12 : 0;
  return { dx: ((1 - e) * off * F) / d, dy: (-bob * F) / d };
};
const sai = (t0: number, t1: number, off: number, d: number) => (t: number): Mv => {
  const p = lin(t, t0, t1), bob = p > 0 && p < 1 ? Math.abs(Math.sin((t - t0) * 9)) * 12 : 0;
  return { dx: (p * p * off * F) / d, dy: (-bob * F) / d };
};
// foco que segue o assunto: pares [tempo, profundidade], interpolados
const foco = (pts: [number, number][]) => (t: number) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]; return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0); }
  return pts[pts.length - 1][1];
};
// camada presa à câmera (cobre a tela com o mesmo desenho, qualquer que seja a câmera): w × h px de tela
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, w = 2200, h = 1300, extra: Partial<Layer> = {}): Layer => ({
  html: node(w, h), w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// camada HTML cujo tamanho é dado em px da pintura (ww × hh), centro no ponto (px, py) da pintura, na profundidade d
const Hp = (node: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, ww: number, hh: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d);
  return H(node, x, y, d, (ww * PX * d) / F, (hh * PX * d) / F, extra);
};
const Tp = (txt: string, px: number, py: number, d: number, size: number, from: number, style: React.CSSProperties, to?: number) => {
  const [x, y] = Wp(px, py, d);
  return T(txt, x, y, d, size, from, style, 0, to);
};

// ---------- a cena seguinte emoldurada (foto, cartaz): a pintura + as pessoas que estarão nela + a frente recortada ----------
type FigP = { src: string; px: number; py: number; ph: number; flip?: boolean };
const fp = (src: string, p: Pos, flip = false): FigP => ({ src, px: p.px, py: p.py, ph: p.ph, flip });
const Quadro: React.FC<{ w: number; h: number; bg: string; figs?: FigP[]; frente?: string; moldura: "foto" | "bronze"; sepia?: [number, number] }> =
  ({ w, h, bg, figs = [], frente, moldura, sepia }) => {
    const NOW = useNow();
    const sp = sepia ? 1 - lin(NOW, sepia[0], sepia[1]) : 0, k = h / 1024;
    const borda: React.CSSProperties = moldura === "foto"
      ? { inset: -h * 0.07, background: "#ddd2b6", boxShadow: "0 6px 18px rgba(0,0,0,.5)", borderRadius: h * 0.01 }
      : { inset: -h * 0.06, background: "linear-gradient(135deg, #5a3a12, #c9a050 30%, #6b4716 55%, #d8b465 80%, #4a2e0c)",
          boxShadow: "0 8px 20px rgba(0,0,0,.55), inset 0 0 0 3px rgba(40,22,4,.6)", borderRadius: h * 0.015 };
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        <div style={{ position: "absolute", ...borda }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", filter: sp > 0.01 ? `sepia(${sp}) contrast(${1 + 0.1 * sp}) brightness(${1 - 0.06 * sp})` : undefined }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`ecos/${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
            {figs.map((f, i) => {
              const pw = f.ph * asp(f.src);
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: f.px - f.ph * 0.21, top: f.py - f.ph * 0.03, width: f.ph * 0.42, height: f.ph * 0.05,
                    background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                  <Img src={staticFile(`ecos/${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: f.px - pw / 2, top: f.py - f.ph, width: pw, height: f.ph, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
            {frente ? <Img src={staticFile(`ecos/${frente}`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} /> : null}
          </div>
        </div>
      </div>
    );
  };

// carimbo de cor qualquer (o Stamp do kit é vermelho)
const Selo: React.FC<{ txt: string; from: number; rot?: number; w: number; h: number; cor: string }> = ({ txt, from, rot = -9, w, h, cor }) => {
  const NOW = useNow();
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12)), fs = h * 0.55;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: cor, border: `${fs * 0.1}px solid ${cor}`, borderRadius: fs * 0.16,
        padding: `${fs * 0.04}px ${fs * 0.22}px 0`, transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), whiteSpace: "nowrap",
        letterSpacing: fs * 0.03, background: "rgba(255,255,255,.6)" }}>{txt}</div>
    </div>
  );
};
// brilho de quatro pontas que acende e apaga em t
const Brilho: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => {
  const NOW = useNow(), u = NOW - t, k = u < 0 ? 0 : u < 0.12 ? outC(u / 0.12) : Math.max(0, 1 - (u - 0.12) / 0.35);
  return (
    <svg width={w} height={h} viewBox="-50 -50 100 100" style={{ overflow: "visible", opacity: k }}>
      <path d="M0 -46 Q4 -4 46 0 Q4 4 0 46 Q-4 4 -46 0 Q-4 -4 0 -46 Z" fill="#fffbe8" transform={`scale(${0.4 + 0.6 * k}) rotate(${u * 90})`}
        style={{ filter: "drop-shadow(0 0 6px rgba(255,240,180,.9))" }} />
    </svg>
  );
};

// =====================================================================================================================
// A · oficina de falsificação (287,74 → 308,3): entra o Conde (a nota contra a luz), a prensa, Watts com a chapa; o sussurro;
// 5, 10, 20 no varal, a de 100 bate («cien»); ela chama a atenção; o plano a lápis na parede: loja → banco → lupa; mergulho na
// foto do banco presa no papel.
// =====================================================================================================================
const CONDE_O = pos(800, 860, 8, 570), WATTS = pos(410, 740, 9, 430);
const cfO = rosto("conde-sussurro", CONDE_O), wf = rosto("v7-watts-grava", WATTS);
// o papel na parede da esquerda (cobre o desenho pregado na pintura) e a foto do banco presa nele
const PAPEL_C: V2 = [262, 218], PAPEL_D = 9.95;
const FOTO_B_D = 9.94, FOTO_B: V2 = Wp(290, 262, FOTO_B_D), FOTO_B_HP = 52 * PX;
const CAIXA = pos(1120, 740, 10.12, 560);    // o caixa atrás do balcão (B), também desenhado na foto
const Plano: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const loja = outC(lin(NOW, 305.5, 305.72)), seta = lin(NOW, 306.15, 306.8), banco = outC(lin(NOW, 306.72, 306.92)), lupa = outC(lin(NOW, 307.12, 307.3));
  const bez = (u: number): V2 => [(1 - u) * (1 - u) * 36 + 2 * (1 - u) * u * 28 + u * u * 74, (1 - u) * (1 - u) * 86 + 2 * (1 - u) * u * 124 + u * u * 130];
  const nu = lin(NOW, 306.25, 306.95), [nx, ny] = bez(nu);
  const L = "#3b2f24";
  return (
    <svg width={w} height={h} viewBox="0 0 150 170" style={{ overflow: "visible", filter: "brightness(.8) sepia(.2)" }}>
      <rect x={0} y={0} width={150} height={170} fill="#e2d3ae" stroke="#7d6a48" strokeWidth={1.2} />
      {[30, 52, 74, 96, 118, 140].map((y) => <line key={y} x1={6} x2={144} y1={y} y2={y} stroke="rgba(120,100,70,.12)" strokeWidth={0.6} />)}
      {[[7, 7], [143, 7], [7, 163], [143, 163]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#a62a1c" stroke="#4a1008" strokeWidth={0.6} />)}
      <text x={75} y={19} textAnchor="middle" fontFamily="Baloo" fontSize={11} fill={L}>EL BILLETE DE 100</text>
      <g opacity={loja} transform={`translate(36 52) scale(${0.6 + 0.4 * loja}) translate(-36 -52)`}>
        <rect x={18} y={44} width={36} height={24} fill="none" stroke={L} strokeWidth={1.6} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={16 + i * 6.7} y={34} width={6.7} height={10} fill={i % 2 ? "#ebdfc0" : "#b8402e"} stroke={L} strokeWidth={0.8} />)}
        <rect x={31} y={54} width={10} height={14} fill="none" stroke={L} strokeWidth={1.2} />
        <text x={36} y={80} textAnchor="middle" fontFamily="Baloo" fontSize={10} fill={L}>TIENDA</text>
      </g>
      <path d="M36 86 Q28 124 62 129" fill="none" stroke={L} strokeWidth={1.8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seta} />
      {seta > 0.97 ? <path d="M55 123 L63 129 L54 134" fill="none" stroke={L} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {nu > 0 ? (
        <g transform={`translate(${nx} ${ny}) rotate(${-20 + 30 * nu})`}>
          <rect x={-9} y={-5} width={18} height={10} rx={1} fill="#9fc08a" stroke="#2f5228" strokeWidth={0.8} />
          <text x={0} y={2.6} textAnchor="middle" fontFamily="Baloo" fontSize={6.5} fill="#1f3a1a">100</text>
        </g>) : null}
      <text x={92} y={97} textAnchor="middle" fontFamily="Baloo" fontSize={11} fill={L} opacity={banco}>BANCO</text>
      <g opacity={lupa} transform={`translate(131 90) scale(${0.5 + 0.5 * lupa})`}>
        <circle cx={0} cy={0} r={8} fill="rgba(200,230,255,.35)" stroke={L} strokeWidth={2} />
        <line x1={5.6} y1={5.6} x2={12} y2={12} stroke={L} strokeWidth={3} strokeLinecap="round" />
      </g>
    </svg>
  );
};
// notas presas no varal: batem (tapa), balançam e assentam
const varal = (src: string, px: number, py: number, wpx: number, t0: number, rot0: number, d = 9.9): Layer => {
  const [x, y] = Wp(px, py, d), hw = ((wpx / asp(src)) * PX * d) / F;
  return O(src, x, y, d, hw, { from: t0, sharp: true, mv: (t) => { const u = t - t0; return { s: 1 + 0.4 * Math.exp(-u / 0.05), rot: rot0 + 8 * Math.exp(-u * 2.5) * Math.cos(u * 11) }; } });
};
// a de 100 chama a atenção: brilho vermelho pulsando e traços de ênfase de mangá em volta
const Enfase: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), o = lin(NOW, t0, t0 + 0.15) * (1 - lin(NOW, t1 - 0.25, t1)), p = 0.75 + 0.25 * Math.sin((NOW - t0) * 14);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,70,40,.55) 0, rgba(255,60,30,.25) 40%, rgba(255,60,30,0) 70%)", transform: `scale(${p})` }} />
      <svg viewBox="-100 -60 200 120" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + 0.3, r0 = 62 + 6 * Math.sin((NOW - t0) * 18 + i), r1 = r0 + 18;
          return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0 * 0.6} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1 * 0.6} stroke="#fff" strokeWidth={5} strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 2px #000)" }} />;
        })}
      </svg>
    </div>
  );
};
const camA: Key[] = [
  K(A0, [0, 0], 0, 0), K(288.9, C(880, 400), 2.0, 0, "io"), K(289.6, C(850, 370), 2.8, 1, "o"), K(290.5, C(860, 350), 3.2, 0, "l"),
  K(291.4, C(700, 400), 2.9, -1, "io"), K(292.5, C(560, 430), 3.3, 0, "io"),
  K(293.7, [wf[0] + 60, wf[1] + 110], 4.4, 0, "o"), K(294.9, [wf[0] + 75, wf[1] + 95], 4.6, 1, "l"), K(295.45, [wf[0] + 70, wf[1] + 105], 5.0, 0, "o"),
  K(296.35, cfO, 5.0, -1, "io"), K(297.6, [cfO[0] + 20, cfO[1] + 5], 5.4, 0, "l"),
  K(298.6, C(960, 420), 2.3, 0, "io"), K(300.3, C(975, 410), 2.55, 0, "l"), K(301.6, C(1000, 420), 2.8, 0, "io"),
  K(302.44, C(1120, 140), 6.8, 0, "o"), K(302.9, C(1118, 142), 6.75, 0, "l"), K(304.0, C(1120, 140), 7.3, 0, "io"), K(305.15, C(1115, 145), 7.1, 0, "l"),
  // o papel com Watts embaixo, à direita (ele continua na tela enquanto o plano se desenha)
  K(305.95, C(700, 380), 3.2, 0, "io"), K(306.6, [-426, -215], 3.5, 0, "io"), K(307.25, [-428, -218], 3.55, 0, "l"),
  ...mergulho(307.3, T_AB, [-429, -219], 3.56, FOTO_B, FOTO_B_D, FOTO_B_HP).slice(1),
];
const sA: Shot = { a: A0, b: T_AB, fade: 0, hits: [302.44], atmos: { poeira: 24, seed: 71 },
  focus: foco([[A0, 9], [288.9, 8.2], [291.0, 8.4], [293.3, 9], [295.9, 8], [297.9, 9.6], [305.4, 9.95]]),
  layers: [FONT, BG("cen-oficina-falsificacao"),
    // o Conde: entra andando pela direita (288,05), a nota contra a luz, apresenta a prensa, sussurra
    em("conde-mala", CONDE_O, { flip: true, from: 288.05, to: 289.05, mv: anda(288.05, 289.05, 900, CONDE_O.d) }),
    em("conde-nota", CONDE_O, { from: 289.05, to: 291.23, mv: pula(289.05) }),
    em("conde-apresenta", CONDE_O, { from: 291.23, to: 296.3, mv: pula(291.23) }),
    em("conde-sussurro", CONDE_O, { from: 296.3, mv: pula(296.3) }),
    // Watts entra pela esquerda com a chapa e o buril
    em("v7-watts-grava", WATTS, { from: 290.6, mv: anda(290.6, 291.6, -700, WATTS.d) }),
    Tp("GRABADOR · NEBRASKA", 600, 345, 8.9, 30, 294.17, SIGN, 296.4),
    Tp("WILLIAM WATTS", 600, 300, 8.9, 40, 294.92, GOLD, 296.4),
    // o varal: 5, 10, 20 (embaixo) e a de 100 (em cima, maior, bate no «cien»)
    varal("v7-nota5", 1000, 288, 120, 299.69, -4), varal("v7-nota10", 1110, 290, 120, 300.22, 3), varal("v7-nota20", 1220, 288, 120, 300.68, -2),
    Hp((w, h) => <Enfase w={w} h={h} t0={302.94} t1={305.4} />, 1120, 130, 9.92, 420, 260, { from: 302.9, to: 305.4 }),
    varal("nota100", 1120, 130, 250, 302.44, -3, 9.89),
    // o plano a lápis e a foto do banco (portal)
    Hp((w, h) => <Plano w={w} h={h} />, PAPEL_C[0], PAPEL_C[1], PAPEL_D, 150, 170),
    portalL((w, h) => <Quadro w={w} h={h} bg="cen-banco-caixa" figs={[fp("v7-caixa-lupa", CAIXA)]} frente="v7-banco-frente.png" moldura="foto" sepia={[306.95, 307.95]} />,
      FOTO_B[0], FOTO_B[1], FOTO_B_D, FOTO_B_HP, { mv: () => ({ rot: 0 }) })],
  cam: camA };

// =====================================================================================================================
// B · o banco (308,3 → 314,4): sai da foto; o Conde entra com a nota de 100; o caixa confere com a lupa; «VÁLIDO» no «Y
// pasaron»; a câmera mergulha na lente da lupa: o papel da nota, os fiozinhos vermelhos e azuis acendem no «hilitos»; uma chuva
// de notas cruza a lente e esconde a troca para o Serviço Secreto.
// =====================================================================================================================
const CONDE_B = pos(720, 880, 8, 600);
const tf = rosto("v7-caixa-lupa", CAIXA);
const LENTE_D = 10.24, LENTE: V2 = Wp(530, 286, LENTE_D), LENTE_HP = 79.1;      // lente da lupa da pintura (elipse 92 × 106 px, eixo maior inclinado 17°)
const Z_LENTE = LENTE_D * (1 - LENTE_HP / 1400);
const FIOS: [string, string][] = [
  ["M14 22 q3 -5 6 -1 t6 1 t5 -3", "#e0303a"], ["M62 14 q4 3 2 7 t3 6", "#2f62e0"], ["M30 46 q-4 4 0 8 t2 7", "#e0303a"],
  ["M74 40 q5 -2 7 2 t6 0", "#e0303a"], ["M48 70 q3 5 8 3 t5 4", "#2f62e0"], ["M20 78 q4 -3 7 1 t7 -2", "#2f62e0"],
  ["M84 70 q-3 5 1 8 t-1 7", "#e0303a"], ["M56 30 q2 4 6 3", "#2f62e0"], ["M38 88 q5 -1 6 -5", "#e0303a"], ["M8 54 q4 2 3 6 t4 4", "#e0303a"],
];
const LenteMacro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const o = lin(NOW, 310.9, 311.3), vidro = 1 - lin(NOW, 311.7, 312.3), fio = lin(NOW, 312.44, 312.6) * (1 - 0.4 * lin(NOW, 313.4, 314.3));
  const pan = (NOW - 311) * w * 0.012;
  const filtro = `saturate(${1 + 0.9 * fio}) brightness(${1 + 0.1 * fio})`;
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative", opacity: o }}>
      <Img src={staticFile("ecos/v7-nota-macro.jpg")} maxRetries={10}
        style={{ position: "absolute", left: -w * 0.7 + pan, top: -h * 0.1, width: w * 2.4, height: (w * 2.4) / 1.5, filter: `blur(${w * 0.012}px) ${filtro}` }} />
      <div style={{ position: "absolute", left: w * 0.5 - w * 0.62 + pan, top: h * 0.5 - w * 0.41, width: w * 1.24, height: w * 0.827,
        WebkitMaskImage: "radial-gradient(ellipse, #000 62%, transparent 72%)", maskImage: "radial-gradient(ellipse, #000 62%, transparent 72%)" }}>
        <Img src={staticFile("ecos/v7-nota-macro.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", filter: filtro }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: fio, overflow: "visible" }}>
          {FIOS.map(([d, c], i) => <path key={i} d={d} fill="none" stroke={c} strokeWidth={0.6} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 0.8px #fff) drop-shadow(0 0 1.6px ${c})` }} />)}
        </svg>
      </div>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: vidro,
        background: "radial-gradient(circle at 30% 26%, rgba(255,255,255,.6), rgba(255,255,255,0) 40%), radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 70%, rgba(40,25,5,.35) 100%)" }} />
    </div>
  );
};
// chuva de notas na tela (mesma em B e C, presa à câmera: a troca de plano fica escondida atrás dela)
const ChuvaTela: React.FC<{ w: number; h: number; t0: number; t1: number; n: number }> = ({ w, h, t0, t1, n }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const ti = t0 + r01(i, 51) * (t1 - t0 - 0.5), u = NOW - ti;
        if (u < 0 || u > 1.4) return null;
        const nw = 220 + r01(i, 52) * 200, v = 1500 + r01(i, 53) * 900, x = r01(i, 54) * w, y = -260 + u * v;
        const rot = r01(i, 55) * 360 + u * (r01(i, 56) > 0.5 ? 220 : -220);
        return <Img key={i} src={staticFile("ecos/nota100.png")} maxRetries={10}
          style={{ position: "absolute", left: x - nw / 2, top: y - nw * 0.31, width: nw, height: nw * 0.617, transform: `rotate(${rot}deg) rotateX(${(u * 300) % 360}deg)` }} />;
      })}
    </div>
  );
};
const camB: Key[] = [
  K(T_AB, [0, 0], 0, 0), K(308.95, [200, -170], 1.9, 0, "o"), K(309.75, tf, 4.7, 0, "io"), K(310.2, [tf[0] - 8, tf[1] + 4], 4.85, 0, "l"),
  K(310.65, [170, -160], 2.7, 0, "io"), K(311.05, [160, -165], 2.8, 1, "l"), K(311.55, LENTE, 4.6, 0, "io"),
  ...mergulho(311.58, 312.45, LENTE, 4.62, LENTE, LENTE_D, LENTE_HP),
  K(313.4, [LENTE[0] + 1.5, LENTE[1] + 1], Z_LENTE + 0.01, 0, "l"), K(314.9, [LENTE[0] + 3, LENTE[1] - 0.5], Z_LENTE + 0.02, 0, "l"),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, atmos: { poeira: 18, seed: 72 },
  focus: foco([[T_AB, 10.12], [309.0, 9], [309.5, 10.1], [310.4, 9.2], [311.4, 10.24], [312.5, 10.24]]),
  layers: [FONT, BG("cen-banco-caixa", 10.25),
    { ...em("v7-caixa-lupa", CAIXA, { life: 0, mv: vida(T_AB, 1.3), to: 310.68 }), shadow: false },
    { ...em("v7-caixa-ok", CAIXA, { from: 310.68, mv: pula(310.68) }), shadow: false },
    { src: "v7-banco-frente.png", x: 0, y: 0, h: 1400, d: 10 },
    H((w, h) => <LenteMacro w={w} h={h} />, LENTE[0], LENTE[1], LENTE_D - 0.01, (92 * PX * LENTE_D) / F, (106 * PX * LENTE_D) / F, { from: 310.9, mv: () => ({ rot: 17 }) }),
    (() => { const [x, y] = ponto("v7-caixa-ok", CAIXA, 0.14, 0.28); return H((w, h) => <Selo txt="VÁLIDO" from={310.51} cor="#1d7f35" rot={-10} w={w} h={h} />, x - 40, y + 30, 10.05, 230, 80, { from: 310.51, to: 311.6 }); })(),
    // o Conde entra pela esquerda, mostra a nota ao caixa e pisca no «pasaron»
    em("conde-mala", CONDE_B, { from: 308.45, to: 309.05, mv: anda(308.45, 309.05, -900, CONDE_B.d) }),
    em("conde-nota", CONDE_B, { flip: true, from: 309.05, to: 310.68, mv: pula(309.05) }),
    em("conde-sorriso", CONDE_B, { from: 310.68, mv: pula(310.68) }),
    hud(camB, 10.0, (w, h) => <ChuvaTela w={w} h={h} t0={313.95} t1={315.6} n={26} />, 2200, 1300, { from: 313.95 })],
  cam: camB };

// =====================================================================================================================
// C · Serviço Secreto (314,4 → 332,9): a chuva de notas sobre o mapa; recorte real «$2,340,000 in bogus bills»; 400+ presos
// em pontinhos; a fila dos presos; o Conde algemado na fila — «35» (impacto) e 35 carimbos «LIBRE»; recorte «arrested 35 times…
// never was convicted»; Rubano jura; a câmera sobe à foto de Billy May presa no mapa (Nova York) e mergulha nela.
// =====================================================================================================================
const PONTOS: V2[] = (
  "916,267 1002,156 815,277 860,238 890,403 892,176 985,334 1157,97 1123,383 800,291 696,269 1040,300 1051,282 696,88 " +
  "998,263 1116,205 806,267 834,169 954,212 1122,115 793,172 1127,180 817,137 709,157 662,155 899,95 1077,154 1104,351 " +
  "1099,329 936,328 653,226 1073,145 909,295 1051,175 822,310 841,182 1149,174 760,286 1098,265 821,291 1062,305 733,156 " +
  "1097,223 880,320 996,214 1153,121 872,125 998,178 974,322 844,201 1091,315 1049,148 798,92 1123,155 844,277 1008,308 " +
  "988,205 714,230 831,136 652,74 1133,235 700,256 732,312 848,95 791,181 1177,114 691,211 905,276 1030,322 1041,202 " +
  "1037,260 1030,254 976,246 834,120 1041,234 1091,118 902,306 925,155 1036,163 928,257 882,115 685,102 889,282 1061,341 " +
  "1110,178 712,136 885,229 1122,249 790,130 867,214 807,312 943,156 763,314 865,202 666,99 950,110 1173,150 738,121 " +
  "970,211 1079,263 1070,260 863,376 785,198 728,194 793,356 827,350 934,136 923,365 1048,273 869,247 1061,281 1137,86 " +
  "848,162 983,144 1039,329 729,88 686,153 1032,278 876,396 961,299 836,346 1013,351 655,137 1158,70 1050,329 1089,260 " +
  "1164,140 932,207 814,233 719,283 703,286 736,130 1072,249 1114,101 718,171 888,298 1164,105 820,104 1155,109 1079,172 " +
  "854,147 836,156 929,301 1001,348 1066,198 673,164 843,259 969,349 1167,80 903,246 1086,303 951,194 804,110 1169,131 " +
  "774,222 790,206 924,115 1093,241 1013,174 996,234 707,224 667,73 1006,167 888,102 1001,280 978,132 692,119 1046,138 " +
  "891,341 868,385 931,340 963,310 952,245 1152,163 849,314 1153,78 916,280 683,234 724,304 667,192 954,130 960,345 " +
  "858,305 788,288 857,194 899,231 766,109 887,394 1103,216 653,156 1051,223 849,227 1143,96 817,219 681,188 696,99 " +
  "836,302 922,350 916,125 874,99 781,174 844,134 898,207 960,323 932,193 674,109 975,168 722,268 811,325 732,239 " +
  "770,333 805,127 666,123 656,189 668,138 1108,376 790,220 886,135 1014,184 946,359 980,295 1134,150 1014,282 994,298 " +
  "674,175 871,177 719,145 1021,221 986,185 880,150 898,329 892,154 905,190 966,337 773,345 960,270 832,255 1189,81 " +
  "898,282 1107,115 883,202 939,314 775,263 1100,123 968,186 935,119 924,188 1201,101 787,327 777,131 915,245 1167,69 " +
  "698,157 771,245 663,182 697,134 751,163 794,191 1039,347 670,210 708,247 831,229 1063,182 749,148 697,111 898,147 " +
  "761,227 1057,269 861,131 751,313 807,189 974,202 699,197 898,397 988,163 938,231 692,250 874,261 761,150 917,174 " +
  "920,309 1033,222 1085,324 1086,348 711,206 844,323 845,248 729,210 1050,263 788,113 1043,314 1132,219 815,162 884,267 " +
  "758,306 744,236 1024,308 659,218 678,255 658,164 826,126 726,231 838,330 1120,240 895,134 1119,191 1111,399 779,281 " +
  "1153,190 924,234 752,294 785,146 1037,149 880,307 710,127 1053,240 735,219 1078,334 902,352 752,198 881,243 794,139 " +
  "807,202 997,224 1201,110 708,275 1007,137 800,342 742,80 686,198 1098,283 745,183 754,209 788,313 683,111 863,186 " +
  "644,193 881,373 1106,236 1124,200 878,219 769,144 1127,132 1129,401 827,154 672,265 1167,90 966,243 645,147 994,316 " +
  "727,124 754,263 948,327 946,124 1067,138 740,260 820,248 862,278 680,209 692,278 642,173 1038,245 902,261 1110,132 " +
  "662,234 697,178 950,294 801,258 944,277 710,256 1021,290 886,166 1011,199 1175,124 1125,168 803,303 776,234 1100,366 " +
  "759,192 708,80 647,203 1131,95 1061,157 1072,233 740,96 882,383 1198,88 945,348 849,285 961,153 727,109 1070,170 " +
  "829,333 941,261 961,221 892,374 826,268 750,332 911,305 930,316 1085,247 667,226 847,371 1019,272 1056,208 772,202 " +
  "714,93 731,99 991,351 1134,210 1164,149 644,102 1044,302 873,235 811,250 938,178 972,303 859,228 791,245 916,153"
).split(" ").map((s) => s.split(",").map(Number) as V2);
const Pontos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <svg width={w} height={h} viewBox="600 40 620 400">
      {PONTOS.map(([x, y], i) => {
        const u = NOW - (317.05 + 3.4 * Math.pow(i / PONTOS.length, 0.8));
        if (u < 0) return null;
        const r = 3.3 * (u < 0.12 ? 1.5 * outC(u / 0.12) : 1 + 0.5 * Math.exp(-(u - 0.12) / 0.1));
        return <circle key={i} cx={x} cy={y} r={r} fill="#d01818" stroke="#4a0505" strokeWidth={0.8} />;
      })}
    </svg>
  );
};
// recorte de jornal preso na parede, amarelado, com marca-texto que passa nas linhas na hora certa
type Marca = { x: number; y: number; w: number; h: number; t: number };
const Recorte: React.FC<{ w: number; h: number; src: string; marcas: Marca[]; rot: number }> = ({ w, h, src, marcas, rot }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg)`, boxShadow: "0 5px 14px rgba(0,0,0,.55)" }}>
      <Img src={staticFile(`ecos/arquivo/${src}`)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "sepia(.45) contrast(1.06) brightness(.97)" }} />
      {marcas.map((m, i) => (
        <div key={i} style={{ position: "absolute", left: m.x * w, top: m.y * h, width: m.w * w, height: m.h * h, background: "rgba(255,222,40,.55)", mixBlendMode: "multiply",
          transform: `scaleX(${outC(lin(NOW, m.t, m.t + 0.35))})`, transformOrigin: "0 50%", borderRadius: h * 0.02 }} />
      ))}
      <div style={{ position: "absolute", left: w * 0.5 - h * 0.05, top: -h * 0.03, width: h * 0.1, height: h * 0.1, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #a01810)", boxShadow: "0 2px 3px rgba(0,0,0,.5)" }} />
    </div>
  );
};
const CLIP_D = 9.96, CLIP2M: V2 = Wp(770, 170, CLIP_D), CLIP35: V2 = Wp(720, 300, CLIP_D);
const PRESOS = pos(900, 640, 9.8, 260), CONDE_C = pos(905, 645, 9.8, 285), RUB_C = pos(1190, 700, 9.4, 380);
const ccf = rosto("conde-algemado", CONDE_C), rcf = rosto("v7-rubano-bracos", RUB_C);
const FOTO_BILLY_D = 9.95, FOTO_BILLY: V2 = Wp(1140, 175, FOTO_BILLY_D), FOTO_BILLY_HP = 60 * PX;
const BILLY = pos(1150, 830, 8.5, 600);
// 35 carimbos «LIBRE» na parede em volta do Conde (fora dele, do «35» e do recorte)
const LIBRES: { p: V2; t: number; rot: number }[] = (() => {
  const out: { p: V2; t: number; rot: number }[] = [];
  for (let k = 1; out.length < 35 && k < 4000; k++) {
    const px = 690 + r01(k, 31) * 460, py = 110 + r01(k, 32) * 480;
    const fora = (px > 840 && px < 970 && py > 340) || (px > 590 && px < 850 && py > 250 && py < 350) || (px > 940 && px < 1090 && py > 350 && py < 480);
    if (fora || out.some((o) => Math.abs(o.p[0] - px) < 70 && Math.abs(o.p[1] - py) < 26)) continue;
    out.push({ p: [px, py], t: 323.01 + out.length * 0.046, rot: -20 + r01(k, 33) * 40 });
  }
  return out;
})();
const camC: Key[] = [
  K(T_BC, C(820, 250), 4.6, 0), K(315.7, CLIP2M, 6.0, 0, "io"), K(316.95, [CLIP2M[0] - 8, CLIP2M[1] + 2], 6.2, 0, "l"),
  K(317.9, C(900, 372), 1.8, 0, "io"), K(319.15, C(895, 360), 2.2, 0, "l"), K(319.4, C(890, 330), 2.9, 0, "o"), K(320.75, C(893, 340), 3.0, 0, "l"),
  K(321.6, ccf, 4.6, 0, "io"), K(322.29, [ccf[0] + 30, ccf[1] - 20], 5.3, 0, "o"), K(322.6, [ccf[0] + 35, ccf[1] - 15], 5.15, 0, "l"),
  K(323.5, C(900, 365), 3.4, 0, "io"), K(324.5, [CLIP35[0] + 75, CLIP35[1] + 79], 6.2, 0, "io"), K(326.4, [CLIP35[0] + 83, CLIP35[1] + 81], 6.35, 0, "l"),
  K(327.2, rcf, 5.4, 0, "io"), K(328.88, [rcf[0] - 40, rcf[1] - 10], 5.8, 0, "o"), K(330.45, [rcf[0] - 35, rcf[1] - 12], 5.9, 0, "l"),
  K(331.3, C(1130, 250), 5.0, 0, "io"), K(331.85, [FOTO_BILLY[0], FOTO_BILLY[1] + 40], 5.8, 0, "l"),
  ...mergulho(331.9, T_CD, [FOTO_BILLY[0], FOTO_BILLY[1] + 38], 5.85, FOTO_BILLY, FOTO_BILLY_D, FOTO_BILLY_HP).slice(1),
];
const sC: Shot = { a: T_BC, b: T_CD, fade: 0.35, hits: [322.29], atmos: { poeira: 14, seed: 73, raios: { x: 0.06, ang: -26, forca: 0.3 } },
  focus: foco([[T_BC, 9.96], [317.5, 9.9], [326.8, 9.8], [327.4, 9.4], [330.6, 9.4], [331.4, 9.95]]),
  layers: [FONT, BG("cen-servico-secreto"),
    Hp((w, h) => <Pontos w={w} h={h} />, 910, 240, 9.98, 620, 400, { from: 317.0 }),
    Hp((w, h) => <Recorte w={w} h={h} src="v7-recorte-2m.jpg" rot={-2} marcas={[{ x: 0.635, y: 0.5, w: 0.255, h: 0.17, t: 315.66 }]} />, 770, 170, CLIP_D, 217, 217 * 291 / 1056),
    Hp((w, h) => <Recorte w={w} h={h} src="v7-recorte-35.jpg" rot={2} marcas={[{ x: 0.04, y: 0.36, w: 0.42, h: 0.15, t: 324.6 }, { x: 0.47, y: 0.53, w: 0.5, h: 0.14, t: 325.3 }, { x: 0.04, y: 0.7, w: 0.17, h: 0.13, t: 325.6 }]} />,
      720, 300, CLIP_D, 217, 217 * 381 / 1056, { from: 321.3, mv: (t) => ({ s: 1 + 0.5 * (1 - outC(lin(t, 321.3, 321.5))), rot: 4 * (1 - outC(lin(t, 321.3, 321.6))) }) }),
    Tp("+400", 880, 250, 9.9, 90, 319.19, YELLOW, 321.2),
    // a fila: os presos entram (318) e saem (320,85); o Conde algemado entra (321), tira o chapéu no «Nunca»
    { ...em("v7-presos", PRESOS, { from: 317.4, to: 321.5, mv: junta(anda(317.4, 318.3, 900, PRESOS.d), sai(320.85, 321.45, -900, PRESOS.d)) }), shadow: true },
    em("conde-algemado", CONDE_C, { from: 321.0, to: 325.21, mv: anda(321.0, 321.6, 700, CONDE_C.d) }),
    em("conde-chapeu", CONDE_C, { from: 325.21, mv: pula(325.21) }),
    Tp("35", 1012, 415, 9.6, 130, 322.29, YELLOW, 324.6),
    ...LIBRES.map((s) => { const [x, y] = Wp(s.p[0], s.p[1], 9.97); return STAMPL("LIBRE", x, y, 9.97, 150, s.t, s.rot, { to: 326.7 }); }),
    // Rubano: braços cruzados; jura no «juró»
    em("v7-rubano-bracos", RUB_C, { to: 328.88 }),
    em("v7-rubano-jura", RUB_C, { from: 328.88, mv: pula(328.88) }),
    Tp("PETER RUBANO", 1190, 262, 9.35, 34, 326.89, SIGN, 328.6),
    Tp("SERVICIO SECRETO", 1190, 294, 9.35, 24, 326.89, LABEL, 328.6),
    // a foto de Billy May presa no mapa, em Nova York (portal para o apartamento)
    portalL((w, h) => <Quadro w={w} h={h} bg="cen-apartamento-billy" figs={[fp("v7-billy-carta", BILLY)]} moldura="foto" sepia={[331.7, 332.5]} />,
      FOTO_BILLY[0], FOTO_BILLY[1], FOTO_BILLY_D, FOTO_BILLY_HP),
    hud(camC, 8.5, (w, h) => <ChuvaTela w={w} h={h} t0={313.95} t1={315.6} n={26} />, 2200, 1300, { to: 315.7 })],
  cam: camC };

// =====================================================================================================================
// D · o apartamento de Billy May (332,9 → 337,96): sai da foto; a carta, o vapor, o coração que racha no «engañaba»; o telefone;
// as ondas da ligação; a máscara no «anónima»; uma íris de filme antigo fecha no rosto dela.
// =====================================================================================================================
const bf = rosto("v7-billy-telefone", BILLY);
const Vapor: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2, 3].map((i) => {
        const u = (NOW - t0 - i * 0.28) % 1.1;
        if (NOW - t0 - i * 0.28 < 0) return null;
        const r = w * (0.18 + 0.25 * u);
        return <div key={i} style={{ position: "absolute", left: w * (0.3 + 0.15 * i) - r / 2 + u * w * 0.2, top: h * 0.75 - u * h * 0.7 - r / 2, width: r, height: r, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,.95), rgba(240,240,240,.6) 50%, rgba(255,255,255,0) 72%)", opacity: 1 - u }} />;
      })}
    </div>
  );
};
const Coracao: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.15)), q = outC(lin(NOW, t1, t1 + 0.3)), o = 1 - lin(NOW, t1 + 0.5, t1 + 0.9);
  const lado = (s: number) => (
    <g transform={`translate(${s * 10 * q} ${16 * q}) rotate(${s * 22 * q} 50 80)`}>
      <path d="M50 88 C20 66 8 50 8 34 C8 20 18 10 30 10 C40 10 47 16 50 24 L44 40 L54 52 L46 66 Z" fill="#e0283c" stroke="#5a0a12" strokeWidth={3}
        transform={s > 0 ? "translate(100 0) scale(-1 1)" : undefined} />
    </g>
  );
  return (
    <svg width={w} height={h} viewBox="0 0 100 100" style={{ overflow: "visible", opacity: o, transform: `scale(${0.4 + 0.6 * p})` }}>
      {q < 0.02 ? <path d="M50 88 C20 66 8 50 8 34 C8 20 18 10 30 10 C40 10 47 16 50 24 C53 16 60 10 70 10 C82 10 92 20 92 34 C92 50 80 66 50 88 Z" fill="#e0283c" stroke="#5a0a12" strokeWidth={3} />
        : <>{lado(-1)}{lado(1)}</>}
    </svg>
  );
};
const Ondas: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), o = lin(NOW, t0, t0 + 0.1) * (1 - lin(NOW, t1 - 0.2, t1));
  return (
    <svg width={w} height={h} viewBox="0 0 100 100" style={{ overflow: "visible", opacity: o }}>
      {[0, 1, 2].map((i) => { const u = ((NOW - t0) * 1.6 + i / 3) % 1, r = 12 + u * 40;
        return <path key={i} d={`M ${50 + r * Math.cos(-0.9)} ${50 + r * Math.sin(-0.9)} A ${r} ${r} 0 0 1 ${50 + r * Math.cos(0.5)} ${50 + r * Math.sin(0.5)}`} fill="none"
          stroke="#fff6d8" strokeWidth={5} strokeLinecap="round" opacity={1 - u} style={{ filter: "drop-shadow(0 0 3px rgba(0,0,0,.6))" }} />; })}
    </svg>
  );
};
const Antifaz: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.14)), k = 1 + 0.6 * (1 - p);
  return (
    <svg width={w} height={h} viewBox="0 0 100 40" style={{ overflow: "visible", opacity: lin(NOW, t0, t0 + 0.05), transform: `scale(${k})` }}>
      <path d="M2 14 C10 2 34 2 50 12 C66 2 90 2 98 14 C98 30 80 38 64 32 C58 30 54 26 50 26 C46 26 42 30 36 32 C20 38 2 30 2 14 Z" fill="#141014" stroke="#000" strokeWidth={1.5} />
      <ellipse cx={28} cy={18} rx={10} ry={6} fill="#f6e2d6" opacity={0.0} />
      <path d="M18 18 Q28 11 38 18 Q28 23 18 18 Z" fill="#000" />
      <path d="M62 18 Q72 11 82 18 Q72 23 62 18 Z" fill="#000" />
    </svg>
  );
};
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), r = 1250 * (1 - p * p * (3 - 2 * p));
  return <div style={{ width: w, height: h, background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) ${r}px, #050302 ${r + 30}px)` }} />;
};
const camD: Key[] = [
  K(T_CD, [0, 0], 0, 0), K(333.7, [250, -120], 1.9, 0, "o"), K(334.65, [380, -190], 3.3, 0, "io"), K(335.4, [395, -200], 3.5, 0, "l"),
  K(335.85, bf, 4.7, 0, "o"), K(336.9, [bf[0] - 10, bf[1] + 5], 4.9, 0, "l"), K(337.42, [bf[0], bf[1] - 5], 5.4, 0, "o"), K(338.3, [bf[0] + 2, bf[1] - 7], 5.6, 0, "l"),
];
const sD: Shot = { a: T_CD, b: T_DE, fade: 0, atmos: { poeira: 12, seed: 74 },
  focus: foco([[T_CD, 9.2], [333.6, 8.5]]),
  layers: [FONT, BG("cen-apartamento-billy"),
    em("v7-billy-carta", BILLY, { life: 0, mv: vida(T_CD, 0.7), to: 335.42 }),
    em("v7-billy-telefone", BILLY, { from: 335.42, mv: pula(335.42) }),
    (() => { const [x, y] = ponto("v7-billy-carta", BILLY, 0.86, 0.02); return H((w, h) => <Vapor w={w} h={h} t0={333.3} />, x, y - 30, BILLY.d - 0.02, 120, 150, { from: 333.3, to: 335.42 }); })(),
    (() => { const [x, y] = ponto("v7-billy-carta", BILLY, 0.02, 0.12); return H((w, h) => <Coracao w={w} h={h} t0={334.68} t1={334.95} />, x - 60, y, BILLY.d - 0.03, 110, 110, { from: 334.68, to: 336.0 }); })(),
    (() => { const [x, y] = ponto("v7-billy-telefone", BILLY, 0.95, 0.15); return H((w, h) => <Ondas w={w} h={h} t0={336.58} t1={337.95} />, x + 40, y - 20, BILLY.d - 0.03, 130, 130, { from: 336.58, to: 337.95 }); })(),
    (() => { const W = BILLY.hw * asp("v7-billy-telefone"); return H((w, h) => <Antifaz w={w} h={h} t0={337.4} />, bf[0], bf[1] - 2, BILLY.d - 0.02, W * 0.5, W * 0.2, { from: 337.4 }); })(),
    hud(camD, 7.0, (w, h) => <Iris w={w} h={h} t0={337.45} t1={337.93} />, 2200, 1300, { from: 337.45 })],
  cam: camD };

// =====================================================================================================================
// E · a chavezinha volta (337,96 → 341,1): o MESMO macro do capítulo 1 (macroChave de capv1.tsx): sai do escuro, gira, o brilho
// passa no «llavecita» (impacto); o disco da etiqueta reflete o metrô e a câmera mergulha nele.
// =====================================================================================================================
const KIMG_H = 860, DISC_R = ((140 / 913) * KIMG_H) * 0.92, REFL_H = 2 * DISC_R;   // as mesmas contas de capv1.tsx (REFL_H não é exportado lá)
const camE: Key[] = [
  K(T_DE - 0.3, [0, 30], 0.9, -4), K(338.75, [0, 0], 1.6, -1, "io"), K(339.29, [0, -20], 2.5, 0, "o"), K(339.6, [0, -25], 2.6, 1, "l"),
  K(340.0, [DISCO_CHAVE[0], DISCO_CHAVE[1] + 120], 3.4, 0, "io"), K(340.35, [DISCO_CHAVE[0], DISCO_CHAVE[1] + 70], 3.9, 0, "l"),
  ...mergulho(340.4, T_EF, [DISCO_CHAVE[0], DISCO_CHAVE[1] + 62], 4.0, DISCO_CHAVE, 9, REFL_H),
];
const sE: Shot = { a: T_DE, b: T_EF, fade: 0.3, hits: [339.29], focus: 9,
  layers: [FONT, ...macroChave(camE, 338.75, {}, { src: "cen-metro-armarios", de: 340.0, abre: [340.53, T_EF - 0.04] })],
  cam: camE };

// =====================================================================================================================
// F · o metrô de Times Square (341,1 → 348,82): sai do reflexo; a placa «TIMES SQUARE»; Rubano entra com a chave; o armário
// 317 — a porta voa e as notas desabam; «$51.000» «FALSOS»; as chapas; a câmera mergulha no cartaz do pilar (a fachada da
// detenção federal), que enche o quadro em 348,8.
// =====================================================================================================================
const RUB_F = pos(1230, 790, 9.6, 470);
const PORTA_C: V2 = [1374.5, 325], PORTA_D = 9.99;          // a porta do armário 210 da pintura, que vira o 317
const POSTER_D = 9.97, POSTER: V2 = Wp(1237, 390, POSTER_D), POSTER_HP = 77 * PX;
const Porta: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), o = lin(NOW, t0, t0 + 0.15);
  // a placa de latão «317» por cima do «210» pintado, na inclinação da parede
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile("ecos/v7-porta-317.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <div style={{ position: "absolute", left: w * (14 / 57), top: h * (96 / 338), width: w * (30 / 57), height: h * (40 / 338), opacity: o, transform: "skewY(-18deg)",
        background: "linear-gradient(135deg, #8a5c18, #f3d27a 35%, #b07e28 60%, #f6dc8c 85%, #6e4510)", borderRadius: w * 0.06, boxShadow: "0 1px 2px rgba(0,0,0,.6)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.075, color: "#3a2306", letterSpacing: -0.3 }}>317</div>
    </div>
  );
};
const Interior: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="1346 156 57 338" preserveAspectRatio="none" style={{ overflow: "visible" }}>
    <defs>
      <clipPath id="v7vao"><polygon points="1350,186 1399,160 1399,490 1350,490" /></clipPath>
      <linearGradient id="v7sombra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(0,0,0,.75)" /><stop offset="0.35" stopColor="rgba(0,0,0,.15)" /><stop offset="1" stopColor="rgba(0,0,0,.45)" /></linearGradient>
    </defs>
    <g clipPath="url(#v7vao)">
      <rect x={1346} y={156} width={57} height={338} fill="#0d0c0a" />
      {Array.from({ length: 22 }, (_, i) => {
        const y = 196 + i * 13.5, dx = ((i * 7) % 5) - 2;
        return (
          <g key={i}>
            <rect x={1349 + dx} y={y} width={52} height={12.5} rx={1} fill={i % 3 === 1 ? "#7e9c68" : "#6c8a58"} stroke="#24321c" strokeWidth={0.8} />
            <rect x={1369 + dx} y={y} width={8} height={12.5} fill="#e9e2c8" stroke="#8a8270" strokeWidth={0.4} />
          </g>
        );
      })}
      <rect x={1346} y={156} width={57} height={338} fill="url(#v7sombra)" />
    </g>
    <polygon points="1350,186 1399,160 1399,490 1350,490" fill="none" stroke="rgba(255,220,150,.25)" strokeWidth={2} />
  </svg>
);
// as notas que desabam do armário: saem com força para a esquerda, sobem um pouco e caem para fora do quadro
const notaVoa = (i: number): Layer => {
  const d = 8.2 + r01(i, 41) * 1.6, t0 = 342.88 + i * 0.07;
  const [x0, y0] = Wp(1366 + r01(i, 42) * 22, 210 + r01(i, 43) * 260, d);
  const vx = -(350 + r01(i, 44) * 800), vy = -(150 + r01(i, 45) * 420), g = 1700, spin = (r01(i, 47) > 0.5 ? 1 : -1) * (260 + r01(i, 48) * 420);
  return O("nota100", x0, y0, d, 50 + r01(i, 49) * 30, { from: t0, to: t0 + 1.6, sharp: true,
    mv: (t) => { const u = t - t0; return { dx: ((vx * u) * F) / d, dy: ((vy * u + 0.5 * g * u * u) * F) / d, rot: spin * u, s: 0.5 + 0.5 * outC(u / 0.15) }; } });
};
const camF: Key[] = [
  K(T_EF, [0, 0], 0, 0), K(341.85, [280, -60], 2.3, 0, "io"), K(342.7, [690, -190], 6.4, 0, "io"), K(342.85, [692, -192], 6.45, 0, "l"),
  K(343.0, [660, -160], 6.0, 2.5, "o"), K(343.3, [640, -150], 5.7, -1.2, "l"), K(344.0, [600, -130], 5.4, 0, "io"), K(345.45, [610, -132], 5.6, 0, "l"),
  K(345.6, [615, -135], 5.9, 0, "o"), K(346.55, [700, -230], 6.6, 0, "io"), K(347.25, [700, -225], 6.7, 0, "l"),
  K(347.7, [POSTER[0], POSTER[1] + 30], 6.65, 0, "io"),
  ...mergulho(347.75, ULT, [POSTER[0], POSTER[1] + 28], 6.68, POSTER, POSTER_D, POSTER_HP).slice(1),
];
const sF: Shot = { a: T_EF, b: FIM, fade: 0, atmos: { poeira: 16, seed: 75 },
  focus: foco([[T_EF, 10], [342.2, 9.6], [347.5, 9.97]]),
  layers: [FONT, BG("cen-metro-armarios"),
    Tp("TIMES SQUARE", 800, 200, 9.9, 34, 341.81, SIGN),
    Hp((w, h) => <Interior w={w} h={h} />, PORTA_C[0], PORTA_C[1], PORTA_D + 0.005, 57, 338, { from: 342.85 }),
    Hp((w, h) => <Porta w={w} h={h} t0={341.4} />, PORTA_C[0], PORTA_C[1], PORTA_D, 57, 338, { from: 341.4, to: 343.6,
      mv: (t) => { const u = Math.max(0, t - 342.85); return { dx: -900 * u, dy: 300 * u + 1100 * u * u, rot: -150 * u, s: 1 + 1.6 * u }; } }),
    // Rubano entra pela direita com a chave, vira para o armário; a porta voa e ele pula para trás
    em("v7-rubano-chave", RUB_F, { from: 341.35, to: 342.3, mv: anda(341.35, 342.2, 450, RUB_F.d) }),
    em("v7-rubano-chave", RUB_F, { flip: true, from: 342.3, to: 342.85, mv: pula(342.3) }),
    em("v7-rubano-surpreso", RUB_F, { from: 342.85, mv: (t) => { const p = outC(lin(t, 342.85, 343.15)); return { dx: (-220 * p * F) / RUB_F.d, dy: (-Math.sin(Math.PI * lin(t, 342.85, 343.15)) * 40 * F) / RUB_F.d }; } }),
    ...Array.from({ length: 30 }, (_, i) => notaVoa(i)),
    // na frente das notas que caem (d 8,2–9,8): em 9,3 elas cobriam o número (revisão de 10/12)
    Tp("$51.000", 1330, 330, 8.0, 96, 343.9, YELLOW, 346.0),
    (() => { const [x, y] = Wp(1330, 390, 7.99); return STAMPL("FALSOS", x, y, 7.99, 160, 345.48, -8, { to: 346.1 }); })(),
    // las planchas: deslizam para fora do armário, brilham e caem
    (() => { const d = 9.6, [x, y] = Wp(1290, 372, d), [x0] = Wp(1385, 372, d); return O("v7-planchas", x, y, d, 62, { from: 346.5, to: 347.9, sharp: true,
      mv: (t) => { const p = outC(lin(t, 346.5, 346.85)), u = Math.max(0, t - 347.3); return { dx: ((x0 - x) * (1 - p) * F) / d, dy: ((900 * u * u) * F) / d, s: 0.6 + 0.4 * p, rot: -6 + 40 * u }; } }); })(),
    Hp((w, h) => <Brilho w={w} h={h} t={346.9} />, 1310, 352, 9.55, 60, 60, { from: 346.85, to: 347.5 }),
    // o cartaz no pilar: a fachada da detenção federal (portal para o capítulo 8; ninguém dentro)
    portalL((w, h) => <Quadro w={w} h={h} bg="cen-detencao-fachada" moldura="bronze" />, POSTER[0], POSTER[1], POSTER_D, POSTER_HP)],
  cam: camF };

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE, sF];
