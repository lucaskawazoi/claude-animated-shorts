// JORNAL EM BRANCO (pista plantada; o cap. 9 o traz de volta em 436,86 s): use `JornalEmBranco` exportado aqui (import de "./capv4"):
// papel creme 0,68:1 (gradiente #f4ecd6→#e2d3b0), «LE JOURNAL» preto em Georgia negrito (8,5% da altura), filete, «1925», filete duplo e 4 colunas vazias.
//
// Capítulo 4 do roteiro v2 (141,18–191,18 s, «la trampa»). Ver my-hub videos/ecos-ricks-largo/{PLANO-v2,MONTAGEM-v2}.md.
// Uma câmera contínua: lousa (o mecanismo do soborno: convencía ✓ / encerraba = jaula de giz em volta do Poisson; o dito em
// letreiro; o pagamento pelas grades) → cartaz «PARÍS — VIENA» (portal) → estação à noite (maleta de notas) → vapor cruza a
// lente → Paris sem nada (gendarme dormindo, banca com jornais em branco; um jornal voa e fica na tela) → o jornal cobre a
// lente → salão do Crillon (segunda tentativa) → cortina cruza a lente → delegacia (o comerciante denuncia, o gendarme apita,
// «SE BUSCA») → quadro do navio na parede (portal) → oceano → janela do navio (portal do salão do navio, cap. 5).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../ponzi/motor";
import { BG, BGP, F, G, K, O, P, STAMP, T, clamp, outC } from "./kit";
import { DIM, asp, Wp, pt, Pg, H, useNow, lin, FONT, DS_SAL, Retrato, portalL, Raios, GOLD } from "./camadas";
import type { V2 } from "./camadas";

// ---------- utilidades ----------
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// poeira que entra devagar (no primeiro quadro do capítulo a lousa tem de ser igual à do portal do capítulo 3)
const poeira = (n: number, seed: number, t0: number, ds: number[]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 6;
  return {
    html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,210,.9), rgba(255,220,170,0) 70%)" }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * 2000 * F) / d, y: ((r01(i, seed + 3) - 0.5) * 1200 * F) / d,
    mv: (t) => ({ dx: Math.sin(t * 0.4 + i) * 40, dy: -((t * 18 + i * 37) % 300) + 150, o: lin(t, t0, t0 + 0.8) * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i))) }),
  };
});
// desloca uma camada de profundidade d por (x, y) de mundo
const mvW = (d: number, f: (t: number) => V2, extra: (t: number) => Mv = () => ({})) => (t: number): Mv => {
  const [x, y] = f(t);
  return { dx: (x * F) / d, dy: (y * F) / d, ...extra(t) };
};
// entrar andando: de dx0 (mundo) até 0 entre t0 e t1, com o balanço do passo
const entra = (t0: number, t1: number, dx0: number, bob = 9): ((t: number) => V2) => (t) => {
  const p = outC(lin(t, t0, t1)), b = t > t0 && t < t1 + 0.1 ? Math.abs(Math.sin((t - t0) * 9)) * bob * (1 - lin(t, t1 - 0.1, t1 + 0.1)) : 0;
  return [dx0 * (1 - p), -b];
};
// projeção na tela de um ponto de mundo (x, y) na profundidade d, para a câmera cam no tempo t
const proj = (cam: Key[], t: number, x: number, y: number, d: number) => {
  const c = camAt(cam, t), k = F / (d - (c[3] as number));
  return { sx: 960 + (x - (c[1] as number)) * k, sy: 540 + (y - (c[2] as number)) * k, k };
};
// Mergulho num portal (variante do kit): a distância cai em progressão geométrica com mais chaves no fim e o alinhamento em
// x/y termina antes do zoom (1-(1-p)^3), para que o último quadro antes do corte já tenha o portal cobrindo a tela inteira.
const mergulho2 = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 16, e = 1.15, ex = 3): Key[] => {
  const zEnd = d * (1 - hp / 1400), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), e), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1), q = 1 - Math.pow(1 - p, ex);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * q, de[1] + (alvo[1] - de[1]) * q, d - dist, 0, "l"] as Key;
  });
};
// camada presa à câmera (cobre a tela inteira, em px de tela): para o que cruza a lente
const hud = (node: React.ReactNode, cam: Key[], dH: number, extra: Partial<Layer> = {}): Layer => ({
  html: node, w: 1920, h: 1080, x: 0, y: 0, d: dH, sharp: true,
  mv: (t) => { const c = camAt(cam, t); return { dx: ((c[1] as number) * F) / dH, dy: ((c[2] as number) * F) / dH, s: (dH - (c[3] as number)) / dH }; },
  ...extra,
});
// rosto (fração da imagem) dos recortes novos (o medir.py achou o papel no lugar do rosto do comerciante)
const ROSTO: Record<string, V2> = {
  "v4-comerciante-denuncia": [0.42, 0.18], "v4-gendarme-apito": [0.62, 0.25], "v4-gendarme-dorme": [0.45, 0.23],
  "conde-apresenta": [0.582, 0.179], "conde-mala": [0.516, 0.196], "c2-poisson-encolhido": [0.469, 0.226], "c2-poisson-boca": [0.484, 0.289],
};
const rosto = (src: string, xw: number, hw: number, yF = G, flip = false): V2 => { const [fx, fy] = ROSTO[src] ?? DIM[src].head ?? [0.5, 0.2]; return pt(src, xw, fx, fy, hw, yF, flip); };
const pop = (a: number) => (t: number): Mv => ({ s: t >= a && t < a + 0.15 ? 1 + 0.05 * (1 - (t - a) / 0.15) : 1 });

// =====================================================================================================================
// Peças em HTML/SVG
// =====================================================================================================================
const CW = "rgba(250,248,240,.93)";
const GIZ_DEFS = (
  <defs>
    <filter id="v4giz" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={2} seed={5} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={5} result="d" />
      <feGaussianBlur in="d" stdDeviation={0.6} />
    </filter>
  </defs>
);

// A lousa: quadro em 1200 x 547 (= mundo x -592..608, y -502..45). Topo: SOBORNO → duas setas. Coluna 1 (convencía):
// estafador ✗ / funcionario ✓. Coluna 2 (encerraba): a porta da POLICÍA, a seta que sai da jaula, «CONFESAR EL SOBORNO» e ✗.
const Lousa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const now = useNow();
  const p = (a: number, d: number) => clamp((now - a) / d);
  const ln = (dd: string, a: number, dur: number, st: React.SVGProps<SVGPathElement>) =>
    p(a, dur) <= 0 ? null : <path d={dd} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p(a, dur)} {...st} />;
  const tx = (id: string, s: string, x: number, y: number, size: number, a: number, dur: number, fill = CW) => {
    if (now < a) return null;
    const ww = s.length * size * 0.62 + 24;
    return (
      <g>
        <clipPath id={id}><rect x={x - ww / 2} y={y - size * 1.05} width={ww * p(a, dur)} height={size * 1.5} /></clipPath>
        <text x={x} y={y} textAnchor="middle" fontFamily="Baloo" fontSize={size} fill={fill} clipPath={`url(#${id})`} filter="url(#v4giz)">{s}</text>
      </g>
    );
  };
  const W = { fill: "none", stroke: CW, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, filter: "url(#v4giz)" };
  const RED = { ...W, stroke: "#ff4a3d", strokeWidth: 20, filter: "url(#v4giz) drop-shadow(0 0 8px rgba(255,60,40,.7))" };
  const RED2 = { ...RED, strokeWidth: 12 };
  const GOLDS = { ...W, stroke: "#ffd84a", strokeWidth: 22, filter: "url(#v4giz) drop-shadow(0 0 14px rgba(255,216,74,.9))" };
  const pulse = (a: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${now < a ? 1 : 1 + 0.25 * (1 - outC((now - a) / 0.25))}) translate(${-cx} ${-cy})`;
  // balão 280 x 70 com a ponta para a cabeça do boneco (à esquerda, embaixo)
  const bub = (x0: number, y0: number, a: number) => {
    if (now < a) return null;
    const sc = 0.4 + 0.6 * outC(p(a, 0.18)), cx = x0 + 140, cy = y0 + 35;
    return (
      <g transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
        <path d={`M${x0 + 14},${y0} L${x0 + 266},${y0} Q${x0 + 280},${y0} ${x0 + 280},${y0 + 14} L${x0 + 280},${y0 + 56} Q${x0 + 280},${y0 + 70} ${x0 + 266},${y0 + 70} L${x0 + 40},${y0 + 70} L${x0 - 20},${y0 + 86} L${x0 + 16},${y0 + 70} L${x0 + 14},${y0 + 70} Q${x0},${y0 + 70} ${x0},${y0 + 56} L${x0},${y0 + 14} Q${x0},${y0} ${x0 + 14},${y0} Z`}
          fill="rgba(255,255,255,.05)" stroke={CW} strokeWidth={5} filter="url(#v4giz)" />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 1200 547" style={{ width: w, height: h, overflow: "visible" }}>
      {GIZ_DEFS}
      {/* topo: o soborno faz duas coisas */}
      {tx("v4t0", "SOBORNO", 600, 74, 54, 141.91, 0.4)}
      {ln("M445,20 L755,20 L755,94 L445,94 Z", 142.2, 0.35, W)}
      {ln("M470,96 Q390,114 312,142", 142.62, 0.28, W)}
      {ln("M312,142 L330,122 M312,142 L338,150", 142.9, 0.1, W)}
      {ln("M730,96 Q810,114 888,142", 142.83, 0.28, W)}
      {ln("M888,142 L870,122 M888,142 L862,150", 143.11, 0.1, W)}
      {ln("M600,150 L600,530", 144.3, 0.4, { ...W, strokeWidth: 4, opacity: 0.55 })}
      {/* coluna 1: convencía */}
      {tx("v4t1", "1 · CONVENCÍA", 300, 198, 44, 144.36, 0.85)}
      {ln("M44,250 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0 M36,226 L104,226 M52,226 L56,202 L84,202 L88,226 M70,276 L70,326 M70,290 L46,314 M70,290 L94,314 M70,326 L54,356 M70,326 L86,356", 145.86, 0.45, W)}
      <rect x={46} y={243} width={48} height={13} rx={5} fill="rgba(20,20,20,.95)" stroke={CW} strokeWidth={4} opacity={p(146.0, 0.12)} filter="url(#v4giz)" />
      {tx("v4t2", "ESTAFADOR", 260, 336, 32, 145.86, 0.4)}
      {bub(120, 212, 146.46)}
      {tx("v4t3", "SOBORNO", 260, 260, 38, 146.52, 0.3)}
      <g transform={pulse(147.82, 480, 250)}>
        {ln("M440,210 L520,290", 147.6, 0.1, RED)}
        {ln("M520,210 L440,290", 147.7, 0.1, RED)}
      </g>
      {ln("M44,415 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0 M38,392 L102,392 M48,392 Q48,364 70,364 Q92,364 92,392 M70,441 L70,486 M70,452 L46,476 M70,452 L96,474 M70,486 L54,514 M70,486 L86,514 M90,474 L120,474 L120,500 L90,500 Z M99,474 L99,467 L111,467 L111,474", 147.8, 0.45, W)}
      {bub(120, 377, 148.1)}
      {tx("v4t4", "SOBORNO", 260, 425, 38, 148.16, 0.3)}
      {tx("v4t5", "FUNCIONARIO", 260, 500, 32, 148.69, 0.5)}
      <g transform={pulse(149.7, 480, 415)}>
        <circle cx={480} cy={415} r={58} fill={`rgba(255,216,74,${0.2 * p(149.47, 0.2)})`} />
        {ln("M440,415 L468,447 L522,380", 149.47, 0.2, GOLDS)}
      </g>
      {/* coluna 2: encerraba */}
      {tx("v4t6", "2 · ENCERRABA", 900, 198, 44, 150.4, 0.75)}
      {ln("M640,470 L640,300 L760,300 L760,470 M628,470 L772,470 M742,385 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0", 153.14, 0.35, W)}
      {tx("v4t7", "POLICÍA", 700, 284, 32, 153.14, 0.35)}
      {ln("M884,330 Q830,248 772,318", 152.79, 0.4, W)}
      {ln("M772,318 L772,292 M772,318 L796,312", 153.19, 0.12, W)}
      {tx("v4t8", "CONFESAR", 700, 500, 30, 154.17, 0.45, "#ff6a5c")}
      {tx("v4t9", "EL SOBORNO", 700, 530, 26, 154.83, 0.4, "#ff6a5c")}
      <g transform={pulse(155.4, 828, 268)}>
        {ln("M806,246 L850,290", 155.19, 0.1, RED2)}
        {ln("M850,246 L806,290", 155.29, 0.1, RED2)}
      </g>
    </svg>
  );
};

// jaula de giz (mundo 360 x 575) que cai em volta do Poisson no «encerraba»
const Jaula: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const S = { fill: "none", stroke: CW, strokeWidth: 9, strokeLinecap: "round" as const, filter: "url(#v4giz) drop-shadow(0 0 6px rgba(255,255,255,.45))" };
  const bars = Array.from({ length: 8 }, (_, i) => 12 + i * 48);
  return (
    <svg viewBox="0 0 360 575" style={{ width: w, height: h, overflow: "visible" }}>
      {GIZ_DEFS}
      <path d={`M6,48 Q180,-14 354,48 M6,48 L354,48 M6,330 L354,330 M6,566 L354,566 ${bars.map((x) => `M${x},48 L${x},566`).join(" ")}`} {...S} />
    </svg>
  );
};
// cadeado de giz dourado que fecha a jaula
const Cadeado: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const now = useNow(), k = clamp((now - a) / 0.12), sh = (1 - outC(clamp((now - a - 0.08) / 0.1))) * -14;
  const S = { fill: "none", stroke: "#ffe08a", strokeWidth: 7, strokeLinecap: "round" as const, filter: "url(#v4giz) drop-shadow(0 0 10px rgba(255,216,74,.9))" };
  return (
    <svg viewBox="0 0 76 96" style={{ width: w, height: h, overflow: "visible", opacity: k, transform: `scale(${0.5 + 0.5 * outC(k)})` }}>
      {GIZ_DEFS}
      <path d="M20,46 L20,28 Q20,8 38,8 Q56,8 56,28 L56,46" transform={`translate(0 ${sh})`} {...S} />
      <rect x={8} y={44} width={60} height={46} rx={7} {...S} fill="rgba(255,216,74,.22)" />
      <path d="M38,60 L38,74" {...S} />
      <circle cx={38} cy={60} r={5} fill="#ffe08a" />
    </svg>
  );
};
// placa de rua «SIN SALIDA» (azul, T branco com a barra vermelha) pendurada na jaula
const SinSalida: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const now = useNow(), q = now - a;
  const rot = q < 0 ? 0 : 26 * Math.exp(-q * 3.2) * Math.cos(q * 10);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg)`, transformOrigin: "50% 0%" }}>
      <div style={{ position: "absolute", left: w * 0.49, top: -h * 0.18, width: Math.max(2, w * 0.025), height: h * 0.2, background: "#2a2a2a" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: w, background: "#1f4fa0", border: `${w * 0.05}px solid #f4f4f4`, borderRadius: w * 0.1, boxSizing: "border-box", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", left: "41%", top: "30%", width: "18%", height: "60%", background: "#f4f4f4" }} />
        <div style={{ position: "absolute", left: "16%", top: "14%", width: "68%", height: "18%", background: "#d42020" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: w * 1.04, width: w, height: h - w * 1.04, background: "#f4f4f4", borderRadius: w * 0.06, border: `${w * 0.025}px solid #222`,
        boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: w * 0.16, color: "#1a1a1a", whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>SIN SALIDA</div>
    </div>
  );
};
// o letreiro de madeira com o dito dos estafadores, pendurado por correntes
const Letrero: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const now = useNow();
  const lit = (a: number): React.CSSProperties => {
    const k = clamp((now - a) / 0.3);
    return k <= 0 ? { color: "rgba(245,207,110,.22)" } : { ...GOLD, letterSpacing: 3, opacity: 0.3 + 0.7 * k, transform: `scale(${1 + 0.12 * (1 - outC(k))})` };
  };
  const line = (txt: string, a: number, top: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: h * top, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.25, lineHeight: 1, whiteSpace: "nowrap", ...lit(a) }}>{txt}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0.12, 0.88].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: w * x - 5, top: -h * 2.2, width: 10, height: h * 2.22,
          background: "repeating-linear-gradient(180deg, #2b2116 0 14px, #8a7350 14px 18px, #2b2116 18px 30px)" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#6a4020, #42250f)", border: "7px solid #c9a24a", borderRadius: 16,
        boxShadow: "0 12px 26px rgba(0,0,0,.6), inset 0 0 18px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.08, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.11, color: "#f2e3bf", letterSpacing: 4, opacity: 0.85 }}>
        — DICHO DE ESTAFADORES —
      </div>
      {line("NO SE PUEDE ESTAFAR", 159.27, 0.32)}
      {line("A UN HOMBRE HONESTO", 160.14, 0.62)}
    </div>
  );
};
// cartaz de viagem na parede da sala: a imagem do meio é a estação (portal); as margens ficam por fora do retângulo
const Cartel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: -h * 0.1, right: -h * 0.1, top: -h * 0.5, bottom: -h * 0.26, background: "linear-gradient(#22304f, #141c30)",
      border: `${h * 0.025}px solid #d9b45a`, borderRadius: h * 0.03, boxShadow: "0 6px 16px rgba(0,0,0,.6)" }} />
    <div style={{ position: "absolute", left: -h * 0.1, right: -h * 0.1, top: -h * 0.44, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.2, lineHeight: 1,
      color: "#f3d27a", whiteSpace: "nowrap", letterSpacing: h * 0.01 }}>PARÍS — VIENA</div>
    <div style={{ position: "absolute", left: -h * 0.1, right: -h * 0.1, bottom: -h * 0.21, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.11, lineHeight: 1,
      color: "#e9dcc0", whiteSpace: "nowrap", letterSpacing: h * 0.012 }}>EXPRESO NOCTURNO</div>
    <Img src={staticFile("ecos/cen-estacao-noite.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
  </div>
);
// placa esmaltada da plataforma
const PlacaTren: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const now = useNow(), q = now - a, rot = q < 0 ? 0 : 9 * Math.exp(-q * 3) * Math.cos(q * 8);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg)`, transformOrigin: "50% -200%" }}>
      {[0.15, 0.85].map((x, i) => <div key={i} style={{ position: "absolute", left: w * x - 3, top: -h * 3, width: 6, height: h * 3, background: "#1d1d1d" }} />)}
      <div style={{ position: "absolute", inset: 0, background: "#1b3f8b", border: `${h * 0.07}px solid #ece5d2`, borderRadius: h * 0.14, boxShadow: "0 6px 16px rgba(0,0,0,.6)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.5, color: "#fff", whiteSpace: "nowrap", letterSpacing: h * 0.03 }}>PARÍS — VIENA</div>
    </div>
  );
};
// notas de franco saindo pela fresta da maleta (âncora embaixo, na fresta)
const Nota: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(135deg, #dccb9c, #b9c6cb 55%, #d2c294)", border: `${Math.max(1.5, h * 0.05)}px solid #6d5b3a`, borderRadius: h * 0.08,
    boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${w * 0.06}px`, fontFamily: "Georgia, serif",
    fontWeight: 700, fontSize: h * 0.36, color: "#2c3d5a" }}>
    <span>100</span><div style={{ width: h * 0.55, height: h * 0.55, borderRadius: "50%", border: `${Math.max(1, h * 0.04)}px solid #6d5b3a`, background: "rgba(255,255,255,.35)" }} /><span>100</span>
  </div>
);
const Billetes: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const now = useNow();
  const ns = [[-0.28, -24, 0], [-0.05, -6, 0.06], [0.17, 14, 0.12], [0.33, 32, 0.18]];
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {ns.map(([x, rot, dt], i) => {
        const k = outC(clamp((now - a - dt) / 0.18)), fl = Math.sin(now * 13 + i * 2) * 4 * k;
        return (
          <div key={i} style={{ position: "absolute", left: w * (0.5 + x) - w * 0.17, bottom: 0, width: w * 0.34, height: h * 0.9 * k, overflow: "hidden",
            transform: `rotate(${rot + fl}deg)`, transformOrigin: "50% 100%" }}>
            <div style={{ position: "absolute", left: 0, top: 0 }}><Nota w={w * 0.34} h={h * 0.9} /></div>
          </div>
        );
      })}
    </div>
  );
};
// vapor da locomotiva (bolhas que sobem e crescem, em laço)
const Bocanada: React.FC<{ w: number; h: number; t0: number; per?: number }> = ({ w, h, t0, per = 1.6 }) => {
  const now = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 6 }, (_, i) => {
        const ph = (((now - t0) / per + i / 6) % 1 + 1) % 1, r = w * (0.12 + 0.22 * ph);
        return <div key={i} style={{ position: "absolute", left: w * (0.5 + 0.18 * Math.sin(i * 2.1 + ph * 2)) - r, top: h * (0.85 - 0.75 * ph) - r, width: r * 2, height: r * 2, borderRadius: "50%",
          opacity: 0.55 * Math.sin(ph * Math.PI), background: "radial-gradient(circle, rgba(235,232,228,.95) 0, rgba(215,210,204,.6) 45%, rgba(200,195,190,0) 70%)" }} />;
      })}
    </div>
  );
};
// vapor que cruza a lente (presa à câmera): cobre de t0 a t1 e se desfaz de t1 a t2
const VaporTela: React.FC<{ t0: number; t1: number; t2: number }> = ({ t0, t1, t2 }) => {
  const now = useNow(), c = outC(clamp((now - t0) / (t1 - t0))) * (1 - clamp((now - t1) / (t2 - t1)));
  if (c <= 0.001) return null;
  return (
    <div style={{ width: 1920, height: 1080, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(226,224,220,1)", opacity: clamp((c - 0.45) / 0.45) }} />
      {Array.from({ length: 14 }, (_, i) => {
        const r = (260 + r01(i, 41) * 300) * (0.3 + 0.9 * c), x = 1920 * (1.15 - (0.25 + 0.95 * r01(i, 43)) * c) + Math.sin(now * 0.8 + i) * 30, y = 1080 * r01(i, 47);
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: Math.min(1, c * 1.4),
          background: "radial-gradient(circle, rgba(240,238,234,1) 0, rgba(226,224,220,.85) 45%, rgba(210,206,200,0) 70%)" }} />;
      })}
    </div>
  );
};
// «Zzz» do gendarme
const Zzz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const now = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2].map((i) => {
        const ph = ((now / 1.5 + i / 3) % 1 + 1) % 1;
        return <div key={i} style={{ position: "absolute", left: w * (0.15 + 0.45 * ph), top: h * (0.75 - 0.7 * ph), fontFamily: "Baloo", fontSize: h * (0.18 + 0.2 * ph), color: "#fff",
          WebkitTextStroke: `${h * 0.02}px #1d2540`, paintOrder: "stroke fill", opacity: Math.sin(ph * Math.PI), lineHeight: 1 }}>Z</div>;
      })}
    </div>
  );
};

// O jornal em branco (a pista). Papel creme 0,68:1, «LE JOURNAL», «1925», colunas vazias. Exportado para o capítulo 9.
export const JornalEmBranco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "linear-gradient(170deg, #f4ecd6 0%, #ece0c2 60%, #e2d3b0 100%)",
    boxShadow: `0 ${h * 0.015}px ${h * 0.04}px rgba(0,0,0,.45)`, fontFamily: "Georgia, 'Times New Roman', serif", color: "#141210" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.04, textAlign: "center", fontSize: h * 0.085, fontWeight: 700, letterSpacing: h * 0.003, lineHeight: 1, whiteSpace: "nowrap" }}>LE JOURNAL</div>
    <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, top: h * 0.145, height: Math.max(1, h * 0.003), background: "#141210" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.155, textAlign: "center", fontSize: h * 0.03, fontWeight: 700, lineHeight: 1 }}>1925</div>
    <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, top: h * 0.195, height: Math.max(2, h * 0.006), background: "#141210" }} />
    <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, top: h * 0.207, height: Math.max(1, h * 0.002), background: "#141210" }} />
    {[1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: w * (0.05 + i * 0.225), top: h * 0.235, bottom: h * 0.04, width: Math.max(1, h * 0.0025), background: "rgba(20,18,16,.32)" }} />)}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 40% 35%, rgba(255,255,255,0) 55%, rgba(120,90,40,.18) 100%)" }} />
  </div>
);
// o miolo do jornal em tela cheia (o que se vê quando ele encosta na lente: só colunas vazias)
const PapelTela: React.FC<{ dx: number; o: number }> = ({ dx, o }) => (
  <div style={{ position: "absolute", left: dx, top: 0, width: 1920, height: 1080, opacity: o, background: "linear-gradient(170deg, #efe5ca, #e6d8b8)",
    boxShadow: dx < 0 ? "30px 0 60px rgba(0,0,0,.45)" : undefined }}>
    {[330, 960, 1590].map((x) => <div key={x} style={{ position: "absolute", left: x - 4, top: 0, width: 8, height: 1080, background: "rgba(20,18,16,.28)" }} />)}
  </div>
);

// cortina de veludo que cruza a lente da direita para a esquerda (presa à câmera); cobre tudo em t1
const CortinaTela: React.FC<{ t0: number; t1: number; t2: number }> = ({ t0, t1, t2 }) => {
  const now = useNow();
  const x = now < t1 ? 1920 - 2070 * outC(clamp((now - t0) / (t1 - t0))) * 1 : -150 - 2600 * Math.pow(clamp((now - t1) / (t2 - t1)), 1.3);
  if (x >= 1920 || x <= -2600) return null;
  return (
    <div style={{ width: 1920, height: 1080, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: x, top: -20, width: 2600, height: 1120, boxShadow: "-40px 0 60px rgba(0,0,0,.5), 40px 0 60px rgba(0,0,0,.5)",
        background: "repeating-linear-gradient(90deg, #4a070d 0, #7e121d 70px, #b0202d 115px, #7e121d 160px, #4a070d 230px)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70, background: "repeating-linear-gradient(90deg, #c9a24a 0 10px, #8a6a22 10px 16px)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,.4))" }} />
      </div>
    </div>
  );
};
// cartaz «SE BUSCA» com o rosto do Conde, colado no vidro da delegacia
const SeBusca: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const now = useNow(), k = clamp((now - a) / 0.12);
  const box = w * 0.7, src = "conde-calmo", m = DIM[src], sc = box / (m.w * 0.62), cx = m.w * 0.509, cy = m.h * 0.165;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: k > 0 ? 1 : 0, transform: `rotate(-4deg) scale(${1 + 0.6 * (1 - outC(k))})` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#f2e8cf, #e3d3ad)", boxShadow: "0 6px 14px rgba(0,0,0,.5)", borderRadius: 3 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.04, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.14, color: "#1a1410", lineHeight: 1, whiteSpace: "nowrap" }}>SE BUSCA</div>
      <div style={{ position: "absolute", left: (w - box) / 2, top: h * 0.22, width: box, height: box, overflow: "hidden", background: "#cbbd9a", border: `${w * 0.02}px solid #3a2a1a`, boxSizing: "border-box" }}>
        <Img src={staticFile(`ecos/${src}.png`)} maxRetries={10} style={{ position: "absolute", width: m.w * sc, height: m.h * sc, left: box / 2 - cx * sc, top: box / 2 - cy * sc, filter: "sepia(.5)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.22 + box + h * 0.035, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.1, color: "#b01c1c", lineHeight: 1 }}>ESTAFADOR</div>
      <div style={{ position: "absolute", left: w * 0.47, top: h * 0.01, width: w * 0.06, height: w * 0.06, borderRadius: "50%", background: "#c42020" }} />
    </div>
  );
};
// janela iluminada no casco do navio: o salão do navio (portal do capítulo 5), moldura de latão por fora do retângulo
const Escotilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.17, borderRadius: h * 0.2, background: "linear-gradient(135deg, #7a5418, #f0cf72 30%, #9c6a1a 55%, #e9c566 80%, #6a4610)",
      boxShadow: `0 0 ${h * 0.6}px ${h * 0.12}px rgba(255,196,110,.55)` }} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const a = (i / 8) * Math.PI * 2, rx = w / 2 + h * 0.085, ry = h / 2 + h * 0.085;
      return <div key={i} style={{ position: "absolute", left: w / 2 + Math.cos(a) * rx - h * 0.025, top: h / 2 + Math.sin(a) * ry - h * 0.025, width: h * 0.05, height: h * 0.05, borderRadius: "50%", background: "#5a3a0c" }} />;
    })}
    <Img src={staticFile("ecos/cen-navio-salao.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
  </div>
);
// selo redondo opaco (o Stamp das camadas usa multiply e some sobre fundo escuro)
const Selo: React.FC<{ txt: string; from: number; w: number; h: number; rot?: number }> = ({ txt, from, w, h, rot = -12 }) => {
  const now = useNow(), k = 1 + 1.3 * (1 - outC((now - from) / 0.12));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", background: "rgba(255,250,238,.94)", border: `${h * 0.08}px solid #c81e1e`, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, color: "#c81e1e",
      transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((now - from) / 0.04), boxShadow: "0 6px 16px rgba(0,0,0,.45)" }}>{txt}</div>
  );
};
const slam = (a: number, k = 0.7, dur = 0.14) => (t: number): Mv => ({ s: t < a ? 1 : 1 + k * (1 - outC((t - a) / dur)) });
// gaivota que bate as asas
const Gaviota: React.FC<{ w: number; h: number; ph: number }> = ({ w, h, ph }) => {
  const now = useNow(), k = 16 * Math.sin(now * 13 + ph);
  return (
    <svg viewBox="-50 -30 100 50" style={{ width: w, height: h, overflow: "visible" }}>
      <path d={`M-46,${-k * 0.4} Q-24,${-k - 6} -3,2 Q0,5 3,2 Q24,${-k - 6} 46,${-k * 0.4}`} fill="none" stroke="#fbf5ea" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M-46,${-k * 0.4} Q-24,${-k - 6} -3,2 Q0,5 3,2 Q24,${-k - 6} 46,${-k * 0.4}`} fill="none" stroke="rgba(60,50,50,.55)" strokeWidth={1.5} />
    </svg>
  );
};

// =====================================================================================================================
// S1 · a lousa (141,18 → 164,47): o Conde «professor» à esquerda; o mecanismo desenhado vivo; o Poisson entra pela direita e
// a jaula de giz cai («encerraba», impacto); a porta da POLICÍA e o cadeado; o letreiro com o dito desce do teto; «sin salida».
// =====================================================================================================================
const T0 = 141.18, T_PAGO = 164.47, T_TREN = 168.3, T_RUA = 171.95, T_SAL = 179.95, T_POL = 185.75, T_MAR = 188.95, T1 = 191.18;
const CO_X = -690, CO_D = 8.8, CO_H = 500;            // o Conde à esquerda do quadro
const PO_X = 450, PO_D = 8.8, PO_H = 480;             // o Poisson diante da metade direita
const JAULA_D = 8.7, JAULA_Y = 52.5;
const POSTER: V2 = [798, -256], POSTER_D = 9.98, POSTER_HP = 118; // o cartaz no lugar do quadrinho da parede da direita

const BOARD = H((w, h) => <Lousa w={w} h={h} />, 8, -228.5, 9.95, 1200, 547);
const JAULA = H((w, h) => <Jaula w={w} h={h} />, PO_X, JAULA_Y, JAULA_D, 360, 575, {
  from: 150.9, mv: (t) => {
    const fall = t < 151.05 ? -720 * (1 - Math.pow(lin(t, 150.9, 151.05), 2)) : -18 * Math.exp(-(t - 151.05) * 9) * Math.abs(Math.sin((t - 151.05) * 22));
    return { dy: (fall * F) / JAULA_D };
  } });
const CADEADO = H((w, h) => <Cadeado w={w} h={h} a={155.65} />, PO_X, 85, 8.65, 76, 96, { from: 155.65 });
const SINSAL = H((w, h) => <SinSalida w={w} h={h} a={163.8} />, 310, -120, 8.6, 100, 140, {
  from: 163.62, mv: (t) => ({ dy: (-260 * (1 - Math.pow(lin(t, 163.62, 163.8), 2)) * F) / 8.6 }) });
const LETRERO = H((w, h) => <Letrero w={w} h={h} />, 0, -395, 9.3, 860, 215, {
  from: 157.55, mv: (t) => {
    const q = t - 157.55, p = outC(clamp(q / 0.32));
    return { dy: (-620 * (1 - p) * F) / 9.3, rot: q > 0.32 ? 3 * Math.exp(-(q - 0.32) * 2.5) * Math.sin((q - 0.32) * 7) : 0 };
  } });
const CARTEL = portalL((w, h) => <Cartel w={w} h={h} />, POSTER[0], POSTER[1], POSTER_D, POSTER_HP, { from: 142.4 });

const camS1: Key[] = [
  K(T0, [0, 0], 0, 0),
  K(142.35, [-260, -140], 1.8, 0, "io"),   // o Conde entra; «SOBORNO» no alto
  K(143.4, [-260, -180], 2.3, 0, "l"),
  K(144.25, [-250, -190], 2.5, 0, "l"),
  K(144.95, [-330, -160], 4.0, 0, "o"),    // «Primero, convencía»
  K(145.6, [-340, -150], 4.15, 0, "l"),
  K(146.15, [-420, -110], 4.3, 0, "o"),    // estafador ✗ (o Conde faz «shh»)
  K(147.95, [-400, -115], 4.6, 0, "l"),
  K(148.5, [-430, -60], 4.3, 0, "o"),      // funcionario ✓ (o Conde com o documento)
  K(149.35, [-410, -60], 4.5, 0, "l"),
  K(149.6, [-360, -70], 4.95, 0, "o"),
  K(150.2, [-350, -70], 5.0, 0, "l"),
  K(150.95, [240, -60], 1.6, 0, "io"),     // «Y segundo»: o Poisson entra, a jaula cai
  K(151.55, [380, -60], 3.1, 0, "o"),
  K(152.5, [390, -65], 3.3, 0, "l"),
  K(153.25, [260, -90], 3.5, 0, "io"),     // a porta da POLICÍA
  K(154.6, [250, -85], 3.75, 0, "l"),
  K(155.35, [400, -40], 4.6, 0, "o"),      // o cadeado
  K(157.2, [410, -50], 4.9, 0, "l"),
  K(158.3, [-150, -200], 1.2, 0, "io"),    // o letreiro desce
  K(159.0, [-130, -210], 1.4, 0, "l"),
  K(159.6, [-30, -212], 1.15, 0, "o"),     // o letreiro, com o giz de baixo acima da faixa da legenda (y ≤ 840)
  K(161.1, [0, -215], 1.3, 0, "l"),
  K(161.95, [420, -70], 4.0, 0, "io"),     // «Poisson quiso hacer trampa»
  K(163.45, [430, -75], 4.3, 0, "l"),
  K(163.95, [390, -10], 4.9, 0, "o"),      // «sin salida»
  K(164.7, [385, -10], 5.0, 0, "l"),
];
const coEntra = entra(141.48, 142.25, -520);
const poEntra = entra(150.22, 150.85, 620, 12);
const sS1: Shot = { a: T0, b: T_PAGO, fade: 0, hits: [151.05],
  focus: (t) => (t < 141.5 ? 10 : 9.3),
  layers: [FONT, BG("c2-cen-lousa"), BOARD, CARTEL, LETRERO,
    P("conde-apresenta", CO_X, CO_D, CO_H, { flip: true, from: 141.48, to: 147.76, swap: [[145.66, "conde-segredo.png"]], mv: mvW(CO_D, coEntra) }),
    P("conde-documento", CO_X, CO_D, CO_H, { from: 147.76, to: 157.44, mv: pop(147.76) }),
    P("conde-chapeu", CO_X, CO_D, CO_H, { from: 157.44, swap: [[160.61, "conde-sorriso.png"]], mv: pop(157.44) }),
    P("c2-poisson-ansioso", PO_X, PO_D, PO_H, { from: 150.22, mv: mvW(PO_D, poEntra),
      swap: [[151.05, "c2-poisson-encolhido.png"], [152.58, "c2-poisson-ansioso.png"], [154.17, "c2-poisson-boca.png"], [155.65, "c2-poisson-encolhido.png"],
        [161.83, "c2-poisson-sorri.png"], [163.8, "c2-poisson-boca.png"]] }),
    JAULA, CADEADO, SINSAL,
    ...poeira(18, 4, 141.5, [7, 8.5, 9.5])],
  cam: camS1 };

// =====================================================================================================================
// S2 · o pagamento pelas grades (164,47 → 168,30): o maço do soborno passa para a mão do Conde e some no bolso; «y después
// pagó la torre»: uma torre de maços cresce na palma dele («TORRE»); a câmera mergulha no cartaz «PARÍS — VIENA».
// =====================================================================================================================
const C2_X = 120, C2_D = 8.9;
const MAO_PO: V2 = pt("c2-poisson-paga", PO_X, 0.2, 0.31, PO_H, G);            // o maço na mão do Poisson (virado)
const PALMA: V2 = pt("conde-apresenta", C2_X, 0.9, 0.37, CO_H, G);              // a palma do Conde (virado)
const MACO_D = 8.75, MACO_H = 46;
const voo = (t0: number, dur: number, de: V2, para: V2, arco = 70) => (t: number): V2 => {
  const p = outC(lin(t, t0, t0 + dur));
  return [(para[0] - de[0]) * p, (para[1] - de[1]) * p - Math.sin(p * Math.PI) * arco];
};
const BOLSO: V2 = pt("conde-apresenta", C2_X, 0.62, 0.3, CO_H, G);
const macoSoborno: Layer = O("francos", MAO_PO[0], MAO_PO[1], MACO_D, MACO_H, { from: 165.31, to: 166.4,
  mv: (t) => {
    const [x, y] = voo(165.31, 0.34, MAO_PO, [PALMA[0], PALMA[1] - 18])(t);
    const q = lin(t, 166.15, 166.38), bx = (BOLSO[0] - PALMA[0]) * q, by = (BOLSO[1] - PALMA[1] + 18) * q;
    return { dx: ((x + bx) * F) / MACO_D, dy: ((y + by) * F) / MACO_D, s: 1 - 0.9 * q, rot: (1 - outC(lin(t, 165.31, 165.65))) * -30 };
  } });
const torre: Layer[] = Array.from({ length: 7 }, (_, i) => {
  const t0 = 166.78 + i * 0.075, alvo: V2 = [PALMA[0] + Math.sin(i * 2.3) * 4, PALMA[1] - 18 - i * 22];
  return O("francos", MAO_PO[0], MAO_PO[1], MACO_D - i * 0.002, MACO_H - i * 1.5, { from: t0, mv: (t) => {
    const [x, y] = voo(t0, 0.3, MAO_PO, alvo, 90)(t);
    return { dx: (x * F) / MACO_D, dy: (y * F) / MACO_D, rot: (1 - outC(lin(t, t0, t0 + 0.3))) * 40 + Math.sin(i * 1.7) * 4 };
  } });
});
const camS2: Key[] = [
  K(T_PAGO - 0.15, [250, -40], 2.9, 0),
  K(165.2, [270, -45], 3.25, 0, "l"),
  K(165.65, [230, -30], 3.6, 0, "o"),     // o maço chega à palma
  K(166.3, [240, -35], 3.7, 0, "l"),
  K(166.95, [250, -70], 3.3, 0, "o"),     // a torre de maços
  K(167.3, [252, -78], 3.38, 0, "l"),
  ...mergulho2(167.35, T_TREN, [255, -80], 3.42, POSTER, POSTER_D, POSTER_HP, 16, 1.15, 2.2).slice(1),
];
const sS2: Shot = { a: T_PAGO, b: T_TREN, fade: 0.27,
  focus: (t) => (t < 167.35 ? 8.85 : 8.85 + 1.13 * lin(t, 167.35, 167.7)),
  // no fim do mergulho as camadas que já saíram da tela somem (a lousa com filtro de giz ampliada 12x levava 5 min por quadro)
  layers: [FONT, BG("c2-cen-lousa"), { ...BOARD, to: 168.0 }, CARTEL, { ...LETRERO, to: 167.75 }, { ...JAULA, to: 167.85 }, { ...CADEADO, to: 167.85 }, { ...SINSAL, to: 167.65 },
    P("conde-apresenta", C2_X, C2_D, CO_H, { flip: true, mv: pop(166.78), to: 167.6 }),
    P("c2-poisson-paga", PO_X, PO_D, PO_H, { flip: true, to: 167.85, swap: [[165.31, "c2-poisson-ansioso.png"], [166.37, "c2-poisson-paga.png"], [166.78, "c2-poisson-sorri.png"]] }),
    macoSoborno, ...torre.map((l) => ({ ...l, to: 167.7 })),
    T("SOBORNO", PALMA[0], PALMA[1] - 70, 8.6, 30, 165.65, STAMP, 0, 166.2),
    { ...T("TORRE", PALMA[0] + 24, PALMA[1] - 112, 8.55, 34, 167.21, STAMP, 0, 167.7), mv: slam(167.21) },
    ...poeira(12, 9, 0, [7, 8.5, 9.5])],
  cam: camS2 };

// =====================================================================================================================
// S3 · a estação à noite (168,30 → 171,95): o Conde entra andando com a maleta; a placa «PARÍS — VIENA» desce; na maleta
// as notas saem pela fresta; o vapor da locomotiva cruza a lente (esconde a troca para Paris de dia).
// =====================================================================================================================
const TR_X = -150, TR_D = 8.4, TR_H = 480, TR_W = TR_H * asp("conde-mala");
const trOff = (t: number) => -840 * (1 - lin(t, 168.45, 171.9));
const trMv = (d: number) => (t: number): Mv => {
  const b = Math.abs(Math.sin((t - 168.45) * 8.5)) * 9;
  return { dx: (trOff(t) * F) / d, dy: (-b * F) / d };
};
const MALA: V2 = [TR_X - TR_W / 2 + 0.8 * TR_W, G - TR_H + 0.71 * TR_H];   // centro da maleta (sem o deslocamento do passo)
const FRESTA: V2 = [TR_X - TR_W / 2 + 0.8 * TR_W, G - TR_H + 0.615 * TR_H];
const malaEm = (t: number): V2 => [MALA[0] + trOff(t), MALA[1]];
const camS3: Key[] = [
  K(T_TREN, [0, 0], 0, 0),
  K(169.3, [-250, 20], 1.7, 0, "io"),
  K(170.15, [-210, 40], 2.3, 0, "l"),
  K(170.9, [malaEm(170.9)[0] - 7, 165], 5.6, 0, "o"),   // a maleta
  K(171.5, [malaEm(171.5)[0] - 4, 160], 5.8, 0, "l"),
  K(172.1, [malaEm(172.1)[0], 155], 5.95, 0, "l"),
];
const notaVoa = (i: number): Layer => {
  const t0 = 171.0 + i * 0.22, d = 8.3;
  return H((w, h) => <Nota w={w} h={h} />, FRESTA[0] + 10, FRESTA[1] - 20, d, 46, 24, { from: t0, mv: (t) => {
    const q = t - t0;
    return { dx: ((trOff(t) - q * 160 - Math.sin(q * 6 + i) * 20) * F) / d, dy: ((-q * 120 + q * q * 60) * F) / d, rot: q * (i % 2 ? 260 : -220) };
  } });
};
const sS3: Shot = { a: T_TREN, b: T_RUA, fade: 0,
  focus: (t) => (t < 168.6 ? 10 : TR_D),
  layers: [FONT, BG("cen-estacao-noite"),
    H((w, h) => <Bocanada w={w} h={h} t0={168} />, 344, -470, 9.9, 420, 420, { mv: (t) => ({ o: lin(t, T_TREN, T_TREN + 0.5) }) }),
    H((w, h) => <Bocanada w={w} h={h} t0={168.7} per={2.2} />, 120, 170, 9.6, 520, 300, { mv: (t) => ({ o: lin(t, T_TREN, T_TREN + 0.5) }) }),
    H((w, h) => <PlacaTren w={w} h={h} a={169.42} />, -150, -235, 9.6, 380, 80, { from: 169.1, mv: (t) => ({ dy: (-420 * (1 - Math.pow(lin(t, 169.1, 169.42), 2)) * F) / 9.6 }) }),
    P("conde-mala", TR_X, TR_D, TR_H, { life: 0.5, mv: trMv(TR_D) }),
    { ...H((w, h) => <Billetes w={w} h={h} a={170.68} />, FRESTA[0], FRESTA[1] - 30, TR_D - 0.02, 120, 60, { from: 170.6 }), mv: trMv(TR_D - 0.02) },
    notaVoa(0), notaVoa(1), notaVoa(2),
    hud(<VaporTela t0={171.35} t1={T_RUA} t2={172.75} />, camS3, 6.6, { from: 171.3 })],
  cam: camS3 };

// =====================================================================================================================
// S4 · Paris sem nada (171,95 → 179,95): o vapor se desfaz numa rua de sol; «ni un policía»: o gendarme dorme em pé;
// «ni un periódico»: na banca, os jornais estão em branco; um deles solta do prendedor, voa até a lente e fica («acuérdate»,
// o anel amarelo, impacto no segundo «periódico»); depois encosta na lente (só as colunas vazias) e esconde a troca.
// =====================================================================================================================
const GE_X = 560, GE_D = 9.3, GE_H = 470;
const geFace = rosto("v4-gendarme-dorme", GE_X, GE_H);
const KIOSK: V2 = [-406, -137], KIOSK_D = 9.9, KIOSK_H = 171;
const J0 = 175.43, J1 = 176.55, J2 = 179.45;
const camS4: Key[] = [
  K(T_RUA, [120, 20], 0.8, 0),
  K(173.7, [250, -10], 1.8, 0, "l"),
  K(174.25, [geFace[0] - 25, geFace[1] - 5], 4.6, 0, "o"),   // «Ni un policía»: o gendarme dormindo
  K(175.0, [geFace[0] - 20, geFace[1] - 8], 4.75, 0, "l"),
  K(175.5, [KIOSK[0] + 76, KIOSK[1] + 17], 3.4, 0, "o"),     // «Ni un periódico»: a banca
  K(176.6, [-310, -110], 3.0, 0, "l"),
  K(178.6, [-260, -95], 2.7, 0, "l"),
  K(178.75, [-255, -95], 2.9, 0, "o"),
  K(180.1, [-230, -90], 2.6, 0, "l"),
];
const J_DE = proj(camS4, J0, KIOSK[0], KIOSK[1], KIOSK_D);
const J_H0 = KIOSK_H * J_DE.k;
// o voo do jornal em px de tela (centro, altura, giro) e o miolo em tela cheia
const jornalEm = (t: number) => {
  if (t < J1) {
    const p = outC(lin(t, J0, J1));
    return { x: J_DE.sx + (960 - J_DE.sx) * p, y: J_DE.sy + (470 - J_DE.sy) * p - 140 * Math.sin(p * Math.PI), h: J_H0 + (800 - J_H0) * p, rot: 30 * Math.sin(p * Math.PI) * (1 - p) - 3 * p, miolo: 0 };
  }
  const u = t - J1, bump = t >= 178.72 ? 40 * Math.exp(-(t - 178.72) / 0.15) : 0;
  const base = { x: 960 + 8 * Math.sin(u * 2), y: 470 + 6 * Math.sin(u * 1.7), h: 800 + 40 * lin(t, J1, J2) + bump, rot: -3 + 1.2 * Math.sin(u * 1.3), miolo: 0 };
  if (t < J2) return base;
  const q = lin(t, J2, T_SAL);
  const h = base.h * (1 + 2 * q * q);
  return { ...base, x: base.x + (960 - base.x) * q, y: base.y + (540 - 0.1 * h - base.y) * q, h, rot: base.rot * (1 - q), miolo: clamp((q - 0.45) / 0.5) };
};
const JornalTela: React.FC = () => {
  const now = useNow();
  if (now < J0) return null;
  const j = jornalEm(now), w = j.h * 0.68;
  const anel = clamp((now - 176.7) / 0.6), anelO = 1 - clamp((now - J2) / 0.2);
  return (
    <div style={{ width: 1920, height: 1080, position: "relative", overflow: "hidden" }}>
      {j.miolo < 1 ? (
        <div style={{ position: "absolute", left: j.x - w / 2, top: j.y - j.h / 2, width: w, height: j.h, transform: `rotate(${j.rot}deg)` }}>
          <JornalEmBranco w={w} h={j.h} />
          {anel > 0 && anelO > 0 ? (
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: -w * 0.16, top: -j.h * 0.1, width: w * 1.32, height: j.h * 1.2, overflow: "visible", opacity: anelO }}>
              <path d="M52,3 C82,4 98,22 97,50 C96,80 78,97 50,97 C20,97 3,78 4,48 C5,20 24,4 56,6" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - anel}
                fill="none" stroke="#ffd84a" strokeWidth={1.6} strokeLinecap="round" vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 16, filter: "drop-shadow(0 0 3px rgba(0,0,0,.6))" }} />
            </svg>
          ) : null}
        </div>
      ) : null}
      {j.miolo > 0 ? <PapelTela dx={0} o={j.miolo} /> : null}
    </div>
  );
};
const sS4: Shot = { a: T_RUA, b: T_SAL, fade: 0, hits: [178.72],
  focus: (t) => (t < J0 ? 9.4 : 9.4 - 3.9 * outC(lin(t, J0, 176.1))),
  layers: [FONT, BG("cen-banca-jornal"),
    H((w, h) => <Raios w={w} h={h} />, -100, 0, 9.6, 2400, 1500, { mv: (t) => ({ o: 0.8 * (1 - lin(t, J0, 176.0)) }) }),
    P("v4-gendarme-dorme", GE_X, GE_D, GE_H, { life: 1.6 }),
    H((w, h) => <Zzz w={w} h={h} />, geFace[0] + 95, geFace[1] - 95, GE_D - 0.05, 170, 170, { to: 175.6 }),
    H((w, h) => <JornalEmBranco w={w} h={h} />, KIOSK[0], KIOSK[1], KIOSK_D, KIOSK_H * 0.68, KIOSK_H, { to: J0 }),
    hud(<VaporTela t0={171.35} t1={T_RUA} t2={172.75} />, camS4, 4.9, { to: 172.8 }),
    hud(<JornalTela />, camS4, 4.9, { from: J0 })],
  cam: camS4 };

// =====================================================================================================================
// S5 · a segunda tentativa (179,95 → 185,75): o miolo do jornal sai da lente para a esquerda e revela o salão do Crillon
// (fatiado); o Conde volta andando com a maleta, vira vendedor de novo («2»), outros comerciantes boquiabertos; a cortina
// de veludo cruza a lente.
// =====================================================================================================================
const SD = 12.12;
const [SC_X, SC_Y] = Wp(470, 760, SD), [SA_X, SA_Y] = Wp(1010, 765, SD), [SB_X, SB_Y] = Wp(1305, 765, SD);
const SC_H = 520, SA_H = 500, SB_H = 520;
const scFace = rosto("conde-apresenta", SC_X, SC_H, SC_Y, true);
const scEntra = entra(180.05, 181.6, -760, 10);
const camS5: Key[] = [
  K(T_SAL, [-150, 120], 1.2, 0),
  K(181.5, [-300, 160], 2.6, 0, "io"),     // o Conde volta a Paris
  K(182.3, [-320, 165], 2.9, 0, "l"),
  K(182.9, [scFace[0] + 40, scFace[1] + 20], 7.6, 0, "o"),   // «intentó venderla»
  K(183.5, [scFace[0] + 50, scFace[1] + 18], 7.8, 0, "l"),
  K(184.2, [scFace[0] + 120, scFace[1] + 5], 7.0, 0, "o"),   // «por segunda vez»: o «2» bate no fim do «vez»
  K(184.55, [scFace[0] + 125, scFace[1] + 5], 7.1, 0, "l"),
  K(185.15, [520, 40], 4.8, 0, "io"),      // «a otros comerciantes»
  K(186.0, [540, 30], 5.1, 0, "l"),
];
const PapelSai: React.FC = () => {
  const now = useNow(), q = clamp((now - T_SAL) / 0.45);
  if (q >= 1) return null;
  return <div style={{ width: 1920, height: 1080, position: "relative", overflow: "hidden" }}><PapelTela dx={-2300 * Math.pow(q, 1.6)} o={1} /></div>;
};
const sS5: Shot = { a: T_SAL, b: T_POL, fade: 0,
  focus: SD,
  layers: [FONT, ...BGP("prof/cen-crillon-salao", DS_SAL),
    Pg("conde-mala", SC_X, SC_Y, SD, SC_H, { to: 182.51, life: 0.5, mv: mvW(SD, scEntra) }),
    Pg("conde-apresenta", SC_X, SC_Y, SD, SC_H, { flip: true, from: 182.51, mv: pop(182.51) }),
    Pg("c2-comerciantes-a", SA_X, SA_Y, SD, SA_H, { life: 0.7 }),
    Pg("c2-comerciantes-b", SB_X, SB_Y, SD, SB_H, { life: 0.7 }),
    H((w, h) => <Selo txt="2" from={184.24} w={w} h={h} />, scFace[0] + 150, scFace[1] - 40, SD - 0.1, 110, 110, { from: 184.24 }),
    ...poeira(14, 21, 0, [9.5, 10.5, 11.5]),
    hud(<PapelSai />, camS5, 5.0, { to: T_SAL + 0.5 }),
    hud(<CortinaTela t0={185.3} t1={T_POL} t2={186.2} />, camS5, 5.9, { from: 185.28 })],
  cam: camS5 };

// =====================================================================================================================
// S6 · a delegacia (185,75 → 188,95): a cortina sai; o comerciante denuncia com o papel; o gendarme entra apitando
// («policía», impacto); o cartaz «SE BUSCA» com o rosto do Conde bate no vidro; a câmera sobe e mergulha no quadro do navio.
// =====================================================================================================================
const CM_X = -60, CM_D = 8.7, CM_H = 500, GA_X = 380, GA_D = 8.8, GA_H = 480;
const BUSCA: V2 = [-300, -467], NAVIO: V2 = [-619, -488], NAVIO_D = 9.96, NAVIO_HP = 210;
const camS6: Key[] = [
  K(T_POL, [-120, -40], 2.0, 0),
  K(186.7, [-90, -70], 3.4, 0, "o"),       // o comerciante grita com o papel
  K(187.25, [-80, -75], 3.5, 0, "l"),
  K(187.44, [130, -70], 2.9, 0, "o"),      // o gendarme apita
  K(187.95, [140, -80], 3.1, 0, "l"),
  K(188.3, [-320, -430], 5.3, 0, "io"),    // «el Conde»: o cartaz SE BUSCA
  K(188.4, [-345, -435], 5.4, 0, "l"),
  ...mergulho2(188.45, T_MAR, [-360, -438], 5.45, NAVIO, NAVIO_D, NAVIO_HP, 14).slice(1),
];
const sS6: Shot = { a: T_POL, b: T_MAR, fade: 0, hits: [187.44],
  focus: (t) => (t < 188.0 ? CM_D : CM_D + 1.26 * lin(t, 188.0, 188.4)),
  layers: [FONT, BG("cen-policia-paris"),
    portalL((w, h) => <Retrato bg="cen-oceano" figs={[]} w={w} h={h} moldura="ouro" />, NAVIO[0], NAVIO[1], NAVIO_D, NAVIO_HP),
    H((w, h) => <SeBusca w={w} h={h} a={187.75} />, BUSCA[0], BUSCA[1], 9.97, 150, 200, { from: 187.75, to: 188.8 }),
    P("v4-comerciante-denuncia", CM_X, CM_D, CM_H, { life: 1.4 }),
    P("v4-gendarme-apito", GA_X, GA_D, GA_H, { from: 187.2, life: 1.2, mv: mvW(GA_D, entra(187.2, 187.44, 760, 14)) }),
    ...poeira(12, 31, 0, [7, 8.5, 9.5]),
    hud(<CortinaTela t0={185.3} t1={T_POL} t2={186.2} />, camS6, 4.2, { to: 186.25 })],
  cam: camS6 };

// =====================================================================================================================
// S7 · o oceano (188,95 → 191,18): o transatlântico ao pôr do sol; gaivotas; o Conde no convés tira o chapéu; a câmera
// mergulha na janela iluminada do casco, que é o salão do navio (o capítulo 5 abre nele).
// =====================================================================================================================
const JANELA: V2 = [399, 45], JANELA_D = 9.98, JANELA_HP = 70;
const gaviota = (x0: number, y0: number, d: number, vx: number, ph: number): Layer =>
  H((w, h) => <Gaviota w={w} h={h} ph={ph} />, x0, y0, d, 90, 45, { mv: (t) => ({ dx: ((t - T_MAR) * vx * F) / d, dy: ((Math.sin(t * 2 + ph) * 12) * F) / d }) });
const sS7: Shot = { a: T_MAR, b: T1, fade: 0,
  focus: JANELA_D,
  layers: [FONT, BG("cen-oceano"),
    portalL((w, h) => <Escotilla w={w} h={h} />, JANELA[0], JANELA[1], JANELA_D, JANELA_HP),
    Pg("conde-chapeu", 250, -6, 9.975, 56, { shadow: false, life: 0.6, from: T_MAR + 0.15, mv: (t) => ({ o: lin(t, T_MAR + 0.15, T_MAR + 0.4) }) }),
    gaviota(-700, -330, 7.4, 120, 0), gaviota(-420, -250, 8.2, 90, 1.7), gaviota(650, -380, 7.8, -110, 3.1)],
  cam: [K(T_MAR, [0, 0], 0, 0), ...mergulho2(189.0, T1, [0, 0], 0, JANELA, JANELA_D, JANELA_HP, 18)] };

export const SHOTS: Shot[] = [sS1, sS2, sS3, sS4, sS5, sS6, sS7];
