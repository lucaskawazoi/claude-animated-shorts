// Capítulo 2 do roteiro v2 (32,16–87,44 s, «la torre», primeira metade). Ver my-hub videos/ecos-ricks-largo/PLANO-v2.md e
// MONTAGEM-v2.md. Uma câmera contínua: café fatiado → mergulho na foto do jornal que o Conde lê (a feira de 1889, sépia) →
// TEMPORAL / «vence 1909» / desmontar → corte no impacto «La radio» para a ponta da torre (anéis de telégrafo, telegrafista,
// pintores, moedas) → a câmera recua para fora da foto do jornal e volta ao café («un hombre leyó en el periódico») → a torre
// vira sucata → o cartão-postal real de 1925 na mesa → corte no impacto «Citroën» para o cais à noite (a torre acende
// CITROËN, 250.000 focos, a torre «por pedazos», «el Conde», cinco idiomas, cinco minutos) → revoada de folhas → a gráfica
// (papel timbrado de Correos y Telégrafos, a antena da torre ligada ao cabeçalho por uma seta) → convite com a foto real
// do Crillon que vira a pintura e enche o quadro em 87,44 s.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, O, T, YELLOW, clamp, outC, mergulho } from "./kit";
import { asp, PX, Wp, plate, pt, face, Pg, H, useNow, lin, vida, figura, nitido, FONT, DS_CAFE, portalL, Stamp, STAMPL, Raios, GOLD, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";

const img = (s: string) => staticFile(`ecos/${s}`);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// ---------- peças em comum ----------
// conteúdo desenhado em px da pintura (1536×1024) dentro de uma caixa w×h
const Plate: React.FC<{ w: number; h: number; corta?: boolean; children: React.ReactNode }> = ({ w, h, corta, children }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: corta ? "hidden" : "visible" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${w / 1536})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);
// camada HTML do tamanho exato de um cenário plano (BG em d = 10, 1400 de altura), um pouco à frente; desenho em px da pintura
const pintura = (node: React.ReactNode, dp = 9.95, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Plate w={w} h={h}>{node}</Plate>, 0, 0, dp, (2100 * dp) / 10, (1400 * dp) / 10, extra);
// camada que cobre o quadro inteiro em px de tela (1920×1080), qualquer que seja a câmera (o desenho por cima de tudo)
const tela = (cam: Key[], d: number, node: React.ReactNode): Layer => ({
  html: node, w: 1920, h: 1080, x: 0, y: 0, d, sharp: true, life: 0,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// ponto de mundo (x, y) na profundidade d → px de tela, com a câmera do plano no instante t
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => {
  const c = camAt(cam, t), s = F / (d - c[3]);
  return [960 + (x - c[1]) * s, 540 + (y - c[2]) * s];
};
// o mergulho ao contrário: a câmera começa com o portal enchendo o quadro e recua até (ate, zAte)
const saida = (t0: number, t1: number, alvo: V2, d: number, hp: number, ate: V2, zAte: number, n = 8): Key[] =>
  mergulho(t0, t1, ate, zAte, alvo, d, hp, n).map((k) => [t0 + t1 - k[0], k[1], k[2], k[3], 0, "l"] as Key).reverse();
// pulo curto quando a pose troca (camadas separadas em vez de swap)
const pop = (at: number) => (t: number) => ({ s: t >= at && t < at + 0.15 ? 1 + 0.05 * (1 - (t - at) / 0.15) : 1 });

// foto/quadro que é o cenário seguinte: imagem inteira (h × 1,5h), pessoas de pé (figs), extras em px da pintura (dentro),
// filtro no tempo, e uma segunda imagem por cima que some (a foto real que vira a pintura)
const Quadro: React.FC<{ w: number; h: number; bg: string; figs?: Fig[]; dentro?: React.ReactNode; filtro?: (t: number) => string | undefined;
  borda?: boolean; sobre?: { src: string; de: number; ate: number; filtro?: string } }> = ({ w, h, bg, figs = [], dentro, filtro, borda, sobre }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {borda ? <div style={{ position: "absolute", inset: -h * 0.07, background: "#f7f2e6", boxShadow: "0 6px 18px rgba(0,0,0,.45)", borderRadius: h * 0.01 }} /> : null}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", filter: filtro?.(NOW) }}>
        <Plate w={w} h={h} corta>
          <Img src={img(bg)} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} maxRetries={10} />
          {dentro}
          {figs.map((f, i) => {
            const [px, py] = plate(f.x, f.yF, f.d), ph = (f.hw * F) / f.d / PX, pw = ph * asp(f.src);
            return (
              <React.Fragment key={i}>
                <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                  background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                <Img src={img(f.src + ".png")} maxRetries={10}
                  style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
              </React.Fragment>
            );
          })}
          {sobre ? <Img src={img(sobre.src)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024,
            opacity: 1 - lin(NOW, sobre.de, sobre.ate), filter: sobre.filtro }} /> : null}
        </Plate>
      </div>
    </div>
  );
};

// etiqueta de papelão num barbante (o pivô do balanço é o meio da caixa = ponta de cima do barbante); carimbo e risco opcionais
const Etiqueta: React.FC<{ txt: string; w: number; h: number; sello?: { txt: string; from: number }; risca?: number; cor?: string }> = ({ txt, w, h, sello, risca, cor = "#5b1a10" }) => {
  const NOW = useNow();
  const q = risca === undefined ? 0 : clamp((NOW - risca) / 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w / 2 - w * 0.008, top: h / 2, width: w * 0.016, height: h * 0.16, background: "#2c2017" }} />
      <div style={{ position: "absolute", left: w * 0.04, top: h * 0.64, width: w * 0.92, height: h * 0.34, background: "linear-gradient(#d7b98a, #c4a06c)",
        border: `${h * 0.012}px solid #5a4024`, borderRadius: h * 0.03, clipPath: "polygon(8% 0, 92% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)",
        display: "flex", alignItems: sello ? "flex-start" : "center", justifyContent: "center", paddingTop: sello ? h * 0.02 : 0, boxSizing: "border-box",
        fontFamily: "Baloo", fontSize: Math.min(h * (sello ? 0.11 : 0.14), (w * 1.25) / txt.length), color: cor,
        letterSpacing: h * 0.008, whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ position: "absolute", left: w / 2 - h * 0.025, top: h * 0.65, width: h * 0.05, height: h * 0.05, borderRadius: "50%", background: "#2c2017" }} />
      {risca !== undefined ? (
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.08, top: h * 0.72, width: w * 0.84, height: h * 0.2 }}>
          <path d="M2 30 L98 10" fill="none" stroke="#d42020" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
        </svg>
      ) : null}
      {sello ? (
        <div style={{ position: "absolute", left: w * 0.1, top: h * 0.8, width: w * 0.8, height: h * 0.17 }}>
          <Stamp txt={sello.txt} from={sello.from} rot={-6} w={w * 0.8} h={h * 0.17} />
        </div>
      ) : null}
    </div>
  );
};

// anéis de rádio saindo de (cx, cy): nascem a cada per s entre de e ate, crescem até rmax e somem em vida s
const Ondas: React.FC<{ cx: number; cy: number; de: number; ate: number; rmax: number; per?: number; vida?: number; lw?: number; cor?: string; morse?: boolean }> =
  ({ cx, cy, de, ate, rmax, per = 0.42, vida = 1.5, lw = 7, cor = "rgba(170,235,255,.95)", morse }) => {
    const NOW = useNow();
    if (NOW < de) return null;
    const out: React.ReactNode[] = [];
    const n = Math.floor((Math.min(ate, NOW) - de) / per);
    for (let j = Math.max(0, n - 6); j <= n; j++) {
      const s = de + j * per, a = NOW - s;
      if (a < 0 || a > vida) continue;
      const q = a / vida, r = rmax * Math.pow(q, 0.7), o = (1 - q) * Math.min(1, a / 0.05), k = j === 0 ? 2.2 : 1;
      out.push(<div key={j} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%",
        border: `${lw * k * (1 - 0.5 * q)}px solid ${cor}`, boxShadow: `0 0 ${lw * 3}px ${cor}, inset 0 0 ${lw * 2}px ${cor}`, opacity: o }} />);
      if (morse) for (let m = 0; m < 3; m++) {
        const ang = -2.3 + m * 0.8 + j * 0.37;
        out.push(<div key={`m${j}-${m}`} style={{ position: "absolute", left: cx + Math.cos(ang) * r, top: cy + Math.sin(ang) * r, opacity: o,
          transform: `translate(-50%,-50%) rotate(${(ang * 180) / Math.PI + 90}deg)`, fontFamily: "Baloo", fontSize: lw * 5, color: "#ffe27a",
          WebkitTextStroke: `${lw * 0.5}px #2a1a08`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{["· — ·", "— · —", "· · —"][(j + m) % 3]}</div>);
      }
    }
    const g = Math.max(0, 1 - (NOW - Math.min(ate, NOW)) / 0.6) * (0.75 + 0.25 * Math.sin(NOW * 18));
    out.push(<div key="g" style={{ position: "absolute", left: cx - lw * 9, top: cy - lw * 9, width: lw * 18, height: lw * 18, borderRadius: "50%",
      background: `radial-gradient(circle, rgba(255,255,255,.95), ${cor} 30%, rgba(120,220,255,0) 70%)`, opacity: g }} />);
    return <>{out}</>;
  };

// pulsos de telégrafo correndo por um fio de A até B (px da pintura)
const Pulsos: React.FC<{ a: V2; b: V2; de: number; ate: number; per?: number; dur?: number }> = ({ a, b, de, ate, per = 0.22, dur = 0.55 }) => {
  const NOW = useNow();
  const out: React.ReactNode[] = [];
  for (let s = de; s <= Math.min(ate, NOW); s += per) {
    const q = (NOW - s) / dur;
    if (q < 0 || q > 1) continue;
    const x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, big = Math.round((s - de) / per) % 3 === 0;
    out.push(<div key={s} style={{ position: "absolute", left: x - (big ? 11 : 7), top: y - (big ? 5 : 5), width: big ? 22 : 14, height: 10, borderRadius: 5,
      background: "#eafcff", boxShadow: "0 0 10px 4px rgba(140,225,255,.9)" }} />);
  }
  return <>{out}</>;
};

// pintor pendurado (o desenho tem a tábua e os cabos); balanço que para antes do corte do plano
const PINT = "c1-pintor";
type Pend = { x: number; y: number; d: number; hw: number; flip?: boolean; k: number };
const balanco = (P: Pend, ate: number, desce = 47.2) => (t: number) => { const a = 1 - lin(t, ate - 0.5, ate - 0.05), b = 1 - outC(lin(t, desce + P.k * 0.06, desce + 0.6 + P.k * 0.06));
  return { rot: a * 2.5 * Math.sin(t * 1.4 + P.k), dx: (a * 8 * Math.sin(t * 1.4 + P.k) * F) / P.d, dy: (-900 * b * F) / P.d }; };
const pendL = (P: Pend, ate: number): Layer => O(PINT, P.x, P.y, P.d, P.hw, { flip: P.flip, life: 0, from: 47.2, mv: balanco(P, ate) });
// o mesmo pintor desenhado dentro de uma foto (px da pintura), parado
const pendFoto = (P: Pend, i: number) => {
  const [px, py] = plate(P.x, P.y, P.d), ph = (P.hw * F) / P.d / PX, pw = ph * asp(PINT);
  return <Img key={`p${i}`} src={img(PINT + ".png")} maxRetries={10}
    style={{ position: "absolute", left: px - pw / 2, top: py - ph / 2, width: pw, height: ph, transform: P.flip ? "scaleX(-1)" : undefined }} />;
};

// pessoa no cais à noite: o mesmo desenho, mais escuro e frio (camada HTML centrada no corpo)
const Pn = (src: string, xw: number, yF: number, d: number, hw: number, extra: Partial<Layer> = {}, flip = false): Layer =>
  H(() => <Img src={img(src + ".png")} maxRetries={10} style={{ width: "100%", height: "100%", transform: flip ? "scaleX(-1)" : undefined,
    filter: "brightness(.74) saturate(.82) contrast(1.06) drop-shadow(6px 0 10px rgba(255,200,90,.35))" }} />,
  xw, yF - hw / 2, d, hw * asp(src), hw, { life: 0.6, ...extra });

// balão de fala com rabinho (de cap1)
const Balao: React.FC<{ txt: string; from: number; w: number; h: number; tail?: number }> = ({ txt, from, w, h, tail = 0.3 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.14) + 0.08 * Math.sin(clamp((NOW - from) / 0.3) * Math.PI);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.78, background: "#fffdf6", border: `${h * 0.05}px solid #1d140e`,
        borderRadius: h * 0.39, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.4, color: "#22170f", whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ position: "absolute", left: w * tail, top: h * 0.72, width: 0, height: 0, borderLeft: `${h * 0.1}px solid transparent`,
        borderRight: `${h * 0.1}px solid transparent`, borderTop: `${h * 0.24}px solid #1d140e` }} />
    </div>
  );
};

// =====================================================================================================================
// A · café fatiado (32,16 → 34,9): «París, 1925». O Conde entra pela esquerda lendo o jornal; a câmera mergulha na foto
// do jornal — a feira de 1889 em sépia.
// =====================================================================================================================
const T_AB = 1047 / 30, T_BC = 42.72, T_CE = 1483 / 30, T_EF = 59.74, T_FG = 2253 / 30;
const JO = "conde-jornal", CD = 10.6, CH = 509;
const [CX, CY] = Wp(560, 845, CD); // à esquerda do terraço: a câmera que o segue não descobre o fundo atrás da fachada
const jp = (fx: number, fy: number): V2 => pt(JO, CX, fx, fy, CH, CY);
const FOTO = jp(0.712, 0.385), FOTO_D = 10.56, FOTO_HP = (((104 / 1414) * CH) * F) / FOTO_D; // ≥ 33 px: a câmera para a mais de 0,25 da foto
const MAN = jp(0.205, 0.34), MAN_D = 10.57, MAN_W = (190 / 1414) * CH, MAN_H = (54 / 1414) * CH;
const FILT_1889 = "sepia(.8) contrast(1.08) brightness(.96) saturate(.9)";
const VIS: Fig = { src: "c1-visitantes", x: -360, yF: 330, d: 7.6, hw: 440 };
// a manchete por cima das barras cinzentas da página esquerda
const Manchete: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, transform: "rotate(10deg)", background: "#efe5cf", borderRadius: h * 0.04, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", fontFamily: "Georgia, 'Times New Roman', serif", color: "#1e1a16", lineHeight: 1.0 }}>
    <div style={{ fontSize: h * 0.42, fontWeight: 900, letterSpacing: h * 0.01 }}>LA TORRE</div>
    <div style={{ fontSize: h * 0.24, fontWeight: 700, marginTop: h * 0.04, whiteSpace: "nowrap" }}>¡CUESTA UNA FORTUNA!</div>
  </div>
);
// o Conde entra andando pela esquerda (por trás da mesa da frente), lendo, e para
const anda = (t: number): V2 => { const p = outC(lin(t, 32.46, 33.7)), bob = (1 - lin(t, 33.55, 33.8)) * Math.abs(Math.sin(t * 9)) * 9; return [-(1 - p) * 1080, -bob]; };
const mvA = (d: number) => (t: number) => { const [x, y] = anda(t); return { dx: (x * F) / d, dy: (y * F) / d }; };
const placa = Wp(430, 370, 13.5);
const jornalA = [
  { ...Pg(JO, CX, CY, CD, CH, { life: 0 }), mv: mvA(CD) },
  H((w, h) => <Manchete w={w} h={h} />, MAN[0], MAN[1], MAN_D, MAN_W, MAN_H, { mv: mvA(MAN_D) }),
  portalL((w, h) => <Quadro w={w} h={h} bg="cen-feira-1889.jpg" figs={[VIS]} filtro={() => FILT_1889} borda />, FOTO[0], FOTO[1], FOTO_D, FOTO_HP,
    { mv: (t) => ({ ...mvA(FOTO_D)(t), rot: -9 * (1 - lin(t, 34.25, 34.75)) }) }),
];
const sA: Shot = { a: 32.16, b: T_AB, fade: 0, atmos: { poeira: 16, seed: 21 }, focus: CD,
  layers: [FONT, ...nitido(BGP("prof/cen-cafe-paris", DS_CAFE)), T("PARÍS · 1925", placa[0], placa[1], 13.5, 64, 32.3, SIGN, 0.45), ...jornalA],
  cam: [K(32.16, [0, 0], 0, 0), K(32.95, [-110, 30], 1.0, 0, "io"), K(33.7, [CX + 20, CY - 330], 3.6, 0, "io"),
    K(34.05, [FOTO[0] - 10, FOTO[1] - 30], 7.6, 0, "o"), ...mergulho(34.1, T_AB - 1 / 30, [FOTO[0] - 10, FOTO[1] - 30], 7.62, FOTO, FOTO_D, FOTO_HP).slice(1)] };

// =====================================================================================================================
// B · a feira de 1889 em sépia (34,9 → 42,72): visitantes apontam; a etiqueta TEMPORAL cai na torre; carimbo «VENCE 1909»;
// operários levam vigas e vigas despencam; a câmera sobe pela torre no «¿Sabes qué la salvó?» até o corte no impacto.
// =====================================================================================================================
const TAG_B = Wp(1100, 200, 9.9), TAG_BD = 9.9; // alta na torre: na subida do «¿Sabes qué la salvó?» não cai na faixa da legenda
const OP = "c1-operarios", opX = (t: number) => -1000 + (t - 39.1) * 560;
const viga = (i: number, at: number, px: number, rot: number): Layer => {
  const [xw, yEnd] = Wp(px, 772, 9.8);
  return O("c1-viga", xw, yEnd - 25, 9.8, 70, { from: at - 0.45, mv: (t) => { const p = clamp((t - (at - 0.45)) / 0.45);
    const bounce = t > at ? -30 * Math.abs(Math.sin((t - at) * 9)) * Math.exp(-(t - at) * 6) : 0;
    return { dy: ((-520 * (1 - p * p) + bounce) * F) / 9.8, rot: rot + (1 - p) * 40 * (i % 2 ? 1 : -1) }; } });
};
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, tone: FILT_1889, atmos: { poeira: 14, seed: 23 },
  focus: (t) => (t < 35.4 ? 10 - 2.4 * lin(t, 34.95, 35.4) : t < 36.0 ? 7.6 + 2.3 * lin(t, 35.4, 36.0) : t < 39.4 ? 9.9 : t < 40.9 ? 9.9 - 2.7 * lin(t, 39.4, 39.8) : 7.2 + 2.8 * lin(t, 40.9, 41.4)),
  layers: [FONT, BG("cen-feira-1889"), figura(VIS, T_AB, 0.6),
    H((w, h) => <Etiqueta txt="TEMPORAL" w={w} h={h} sello={{ txt: "VENCE 1909", from: 39.2 }} />, TAG_B[0], TAG_B[1], TAG_BD, 300, 400, { from: 35.4,
      mv: (t) => { const k = t - 35.4, p = outC(k / 0.3), kick = t > 39.2 ? 6 * Math.sin((t - 39.2) * 7) * Math.exp(-(t - 39.2) * 2) : 0;
        return { dy: (-600 * (1 - p) * F) / TAG_BD, rot: 14 * Math.sin(k * 3.4) * Math.exp(-k * 0.7) + kick }; } }),
    viga(0, 39.75, 1010, -6), viga(1, 39.95, 1150, 9), viga(2, 40.2, 1080, -14),
    Pg(OP, 0, 330, 7.0, 400, { from: 39.1, to: 41.9, mv: (t) => ({ dx: (opX(t) * F) / 7.0, dy: -Math.abs(Math.sin(t * 9)) * 8 }) })],
  cam: [K(T_AB, [0, 0], 0, 0), K(35.5, [-130, 10], 0.9, 0, "o"), K(36.3, [370, -320], 3.0, 0, "io"), K(37.2, [372, -315], 3.4, 1, "l"),
    K(38.3, [440, -300], 4.7, 0, "io"), K(39.2, [449, -300], 5.1, 0, "l"), K(39.32, [449, -298], 4.85, -1.5, "o"), K(39.5, [440, -290], 4.8, 0, "l"),
    K(40.2, [140, 60], 1.3, 0, "o"), K(40.9, [180, 50], 1.5, 0, "l"), K(41.6, [400, -170], 2.6, 0, "io"), K(42.45, [420, -330], 3.9, 0, "l"),
    K(T_BC, [430, -400], 4.7, 0, "i")] };

// =====================================================================================================================
// C · a ponta da torre (42,72 → 49,43): impacto em «La radio»: anéis de telégrafo saindo da ponta; os pulsos descem pelo fio
// até o telegrafista; «la dejaron en pie»: o TEMPORAL é riscado e voa; pintores e moedas no «costaba una fortuna»; a câmera
// recua até o quadro inteiro, que é a foto do jornal do plano seguinte.
// =====================================================================================================================
const PUNTA: V2 = [750, 100];
const TEL: Fig = { src: "v2-telegrafista", x: Wp(440, 880, 8.6)[0], yF: Wp(440, 880, 8.6)[1], d: 8.6, hw: 353, flip: true };
const telFace = face(TEL.src, TEL.x, TEL.hw, TEL.yF, true);
const PINTORES: Pend[] = [
  { x: Wp(690, 535, 9.3)[0], y: Wp(690, 535, 9.3)[1], d: 9.3, hw: 300 * 1.367 * 0.93, k: 0 },
  { x: Wp(815, 545, 9.2)[0], y: Wp(815, 545, 9.2)[1], d: 9.2, hw: 290 * 1.367 * 0.92, flip: true, k: 2 },
];
const TAG_C = Wp(885, 392, 9.7); // pendurada na sacada da lanterna (no alto, longe da faixa da legenda)
const moeda = (i: number, a: number, x0: number, spread: number): Layer => {
  const d = 5 + r01(i, 1) * 1.5, start = a + i * 0.05, xw = x0 + (r01(i, 2) - 0.5) * spread, v = 1050 + r01(i, 3) * 300;
  return O("c1-moeda", xw, -520, d, 44 + r01(i, 5) * 22, { from: start, to: start + 1.3,
    mv: (t) => ({ dy: ((t - start) * v * F) / d, dx: (Math.sin((t - start) * 3 + i) * 60 * F) / d, rot: (t - start) * (r01(i, 4) > 0.5 ? 320 : -320) }) });
};
const sC: Shot = { a: T_BC, b: T_CE, fade: 0, hits: [T_BC],
  focus: (t) => (t < 43.7 ? 9.9 : t < 45.8 ? 9.9 - 1.3 * lin(t, 43.7, 44.4) : 8.6 + 0.7 * lin(t, 45.8, 46.4)),
  layers: [FONT, BG("v2-cen-torre-punta"),
    pintura(<>
      <Ondas cx={PUNTA[0]} cy={PUNTA[1]} de={T_BC} ate={46.0} rmax={760} per={0.4} vida={1.6} lw={6} morse />
      <Pulsos a={[300, 600]} b={[700, 218]} de={43.5} ate={45.6} />
    </>),
    H((w, h) => <Raios w={w} h={h} />, -723, 565, 9, 2600, 1700, { mv: (t) => ({ o: lin(t, T_BC, T_BC + 0.4) * (1 - lin(t, 48.6, 49.2)) }) }),
    figura(TEL, T_BC, 1.3, { mv: (t) => { const v = vida(T_BC, 1.3)(t), a = 1 - lin(t, 48.9, 49.38); return { rot: v.rot * a, s: 1 + (v.s - 1) * a }; } }),
    H((w, h) => <Etiqueta txt="TEMPORAL" w={w} h={h} risca={46.05} />, TAG_C[0], TAG_C[1], 9.7, 230, 300, { from: 43.9, to: 47.9,
      mv: (t) => { const k = Math.max(0, t - 46.75), p = outC((t - 43.9) / 0.3);
        return { dx: ((k * k * 1600 + k * 300) * F) / 9.7, dy: ((-k * k * 1500 - 500 * (1 - p)) * F) / 9.7, rot: 8 * Math.sin(t * 2.1) + k * 260 }; } }),
    ...PINTORES.map((P) => pendL(P, T_CE)),
    ...Array.from({ length: 12 }, (_, i) => moeda(i, 47.85, 0, 700))],
  cam: [K(T_BC, [-20, -330], 3.8, 0), K(43.15, [-25, -345], 4.4, -1.5, "o"), K(43.75, [-300, 60], 2.2, 0, "o"),
    K(44.7, [telFace[0] + 60, telFace[1] + 20], 4.1, 0, "io"), K(45.6, [telFace[0] + 70, telFace[1] + 25], 4.35, 1, "l"),
    K(46.5, [90, -40], 0.7, 0, "o"), K(47.3, [100, -35], 0.9, 0, "l"), K(47.95, [-20, 60], 2.6, 0, "io"), K(48.85, [-10, 70], 2.9, 1, "l"),
    K(T_CE - 1 / 30, [0, 0], 0, 0, "i")] };

// =====================================================================================================================
// E · de volta ao café (49,43 → 59,74): a câmera sai da foto do jornal (que vira sépia) e revela o Conde lendo; a manchete;
// «y pensó»; voa até a torre, que vira sucata com «SE VENDE»; o sorriso; o cartão-postal real de 1925 na mesa da frente.
// =====================================================================================================================
const FILT_JORNAL = (t: number) => { const s = lin(t, 49.6, 50.35); return s > 0.01 ? `sepia(${0.85 * s}) grayscale(${0.25 * s}) contrast(${1 + 0.08 * s})` : undefined; };
const resp = (d: number) => (t: number) => ({ dy: (Math.sin(t * 2.4) * 2.2 * lin(t, 50.6, 51.2) * F) / d });
const cFace = face(JO, CX, CH, CY), pFace = face("conde-pensa", CX, CH, CY), sFace = face("conde-sorriso", CX, CH, CY);
const SUC = Wp(1145, 255, 33.2), SUC_H = 510 * PX * 3.32, TAG_E = Wp(1150, 262, 33.1);
const POSTAL = Wp(292, 712, 5.98), POSTAL_H = 150 * PX * 0.598;
// pétalas de primavera caindo (uma camada só, em mundo, a d = 11,5: atrás do Conde, nunca perto da câmera)
const Petalas: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow(), o = lin(NOW, de, de + 0.6);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 16 }, (_, i) => {
        const per = 5 + r01(i, 1) * 3, q = (((NOW - de) / per + r01(i, 2)) % 1 + 1) % 1;
        const x = (r01(i, 3) * 0.9 + 0.05 + q * 0.25 + 0.03 * Math.sin(NOW * 1.7 + i)) * w, y = (q * 1.1 - 0.05) * h, s = w * (0.006 + r01(i, 4) * 0.006);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s * 1.6, height: s, borderRadius: "50%",
          background: r01(i, 5) > 0.5 ? "#f6b8c8" : "#fbe0e6", transform: `rotate(${NOW * 120 * (r01(i, 6) - 0.5) + i * 40}deg)`, opacity: 0.9 }} />;
      })}
    </div>
  );
};
const Postal: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, transform: "rotate(-7deg)", background: "#f4efe2", padding: h * 0.035, boxSizing: "border-box",
    boxShadow: "4px 8px 14px rgba(0,0,0,.45)", borderRadius: h * 0.012 }}>
    <Img src={img("arquivo/torre-citroen-1925.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
  </div>
);
const fotoC = (w: number, h: number) => <Quadro w={w} h={h} bg="v2-cen-torre-punta.jpg" figs={[TEL]} dentro={<>{PINTORES.map(pendFoto)}</>} filtro={FILT_JORNAL} borda />;
const camE: Key[] = [
  ...saida(T_CE, 50.5, FOTO, FOTO_D, FOTO_HP, [FOTO[0] - 10, FOTO[1] - 25], 7.7),
  K(51.35, [CX + 10, CY - 370], 5.0, 0, "io"), K(51.95, [cFace[0], cFace[1] + 10], 6.3, 0, "o"),
  K(52.6, [MAN[0], MAN[1] + 2], 9.3, 0, "o"), K(53.75, [MAN[0] + 3, MAN[1] + 3], 9.45, 1, "l"),
  K(54.45, [cFace[0], cFace[1] + 15], 6.4, 0, "io"), K(55.2, [pFace[0], pFace[1] + 15], 6.7, 0, "l"),
  K(56.15, [960, -720], 7.6, 0, "io"), K(57.15, [965, -735], 7.9, 1, "l"),
  K(57.7, [sFace[0] - 30, sFace[1] + 40], 5.3, 0, "io"), K(58.0, [sFace[0] - 34, sFace[1] + 42], 5.45, 0, "l"), K(58.5, [POSTAL[0], POSTAL[1]], 4.4, 0, "io"), K(T_EF, [POSTAL[0] + 4, POSTAL[1] - 3], 4.75, -1, "l"),
];
const sE: Shot = { a: T_CE, b: T_EF, fade: 0, atmos: { poeira: 14, seed: 25 },
  focus: (t) => (t < 55.35 ? CD : t < 56.1 ? CD + 22.6 * lin(t, 55.35, 56.0) : t < 57.4 ? 33.2 : t < 58.1 ? 33.2 - 22.6 * lin(t, 57.4, 57.8) : CD - 4.6 * lin(t, 58.1, 58.4)),
  layers: [FONT, ...BGP("prof/cen-cafe-paris", DS_CAFE),
    { ...Pg(JO, CX, CY, CD, CH, { life: 0, to: 54.85 }), mv: resp(CD) },
    H((w, h) => <Manchete w={w} h={h} />, MAN[0], MAN[1], MAN_D, MAN_W, MAN_H, { mv: resp(MAN_D), to: 54.85 }),
    portalL(fotoC, FOTO[0], FOTO[1], FOTO_D, FOTO_HP, { to: 54.85, mv: (t) => ({ ...resp(FOTO_D)(t), rot: -9 * lin(t, 50.0, 50.5) }) }),
    Pg("conde-pensa", CX, CY, CD, CH, { from: 54.85, to: 57.38, mv: pop(54.85) }),
    Pg("conde-sorriso", CX, CY, CD, CH, { from: 57.38, mv: pop(57.38) }),
    T("?", cFace[0] + 120, cFace[1] - 120, 10.4, 120, 55.0, YELLOW, 0, 55.35),
    H((w, h) => <Petalas w={w} h={h} de={49.7} />, 0, -50, 11.5, 2400, 1300, { to: 55.4 }),
    // a pintura inteira na profundidade da torre enquanto a câmera olha só para ela (a fatia p1 tem a ponta do toldo
    // recortada no alto à esquerda; a pintura inteira mostra o toldo inteiro)
    { ...BG("cen-cafe-paris", 33.22), from: 55.98, to: 57.35 },
    O("torre-sucata", SUC[0], SUC[1], 33.2, SUC_H, { from: 55.95, mv: (t) => ({ o: clamp((t - 55.95) / 0.3), s: 0.92 + 0.08 * outC((t - 55.95) / 0.4) }) }),
    H((w, h) => <Etiqueta txt="SE VENDE" w={w} h={h} />, TAG_E[0], TAG_E[1], 33.1, 1150, 1500, { from: 56.45,
      mv: (t) => { const k = t - 56.45, p = outC(k / 0.28); return { dy: (-2200 * (1 - p) * F) / 33.1, rot: 15 * Math.sin(k * 3.6) * Math.exp(-k * 0.8) }; } }),
    H((w, h) => <Postal w={w} h={h} />, POSTAL[0], POSTAL[1], 5.98, POSTAL_H * (967 / 1400) * 1.07, POSTAL_H * 1.07, { from: 58.0 })],
  cam: camE };

// =====================================================================================================================
// F · o cais do Sena à noite (59,74 → 75,1): impacto em «Citroën»: as letras acendem; 250.000 focos; curiosos de boca aberta;
// a torre em pedaços com etiquetas; o Conde entra e se apresenta (impacto em «Conde»); cinco idiomas; cinco minutos; uma
// revoada de folhas timbradas cruza a lente e esconde a troca para a gráfica.
// =====================================================================================================================
const LETRAS = "CITROËN".split("");
const ladoE = (q: number): V2 => [992 + (1052 - 992) * q, 452 - (452 - 98) * q], ladoD = (q: number): V2 => [1128 + (1068 - 1128) * q, 452 - (452 - 98) * q];
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const Pedaco: React.FC<{ x: number; y: number; txt: string; at: number; cor?: string }> = ({ x, y, txt, at, cor }) => {
  const NOW = useNow();
  if (NOW < at) return null;
  const k = NOW - at, p = outC(k / 0.25);
  return (
    <div style={{ position: "absolute", left: x - 85, top: y - 70 - 160 * (1 - p), width: 170, height: 140, transform: `rotate(${12 * Math.sin(k * 3.8) * Math.exp(-k * 0.9)}deg)` }}>
      <Etiqueta txt={txt} w={170} h={140} cor={cor} />
    </div>
  );
};
// linha tracejada de corte (açougue) que se desenha de a até b no intervalo [de, de + 0,4]
const Corte: React.FC<{ a: V2; b: V2; de: number }> = ({ a, b, de }) => {
  const NOW = useNow(), p = clamp((NOW - de) / 0.4);
  if (p <= 0) return null;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <div style={{ position: "absolute", left: a[0], top: a[1] - 3, width: L * p, height: 6, transformOrigin: "0 50%", transform: `rotate(${ang}deg)`,
    background: "repeating-linear-gradient(90deg, #ffe27a 0 14px, rgba(0,0,0,0) 14px 24px)", filter: "drop-shadow(0 0 3px rgba(0,0,0,.9))" }} />;
};
const Luzes: React.FC<{ de: number }> = ({ de }) => {
  const NOW = useNow();
  const on = lin(NOW, de, de + 0.25);
  const n = lin(NOW, 61.67, 63.55) * 250000;
  return (
    <>
      <div style={{ position: "absolute", left: 1060 - 260, top: 30, width: 520, height: 520, borderRadius: "50%", opacity: 0.55 * on,
        background: "radial-gradient(circle, rgba(255,190,80,.55), rgba(255,150,40,.18) 45%, rgba(255,150,40,0) 70%)" }} />
      {Array.from({ length: 2 * 18 }, (_, i) => {
        const lado = i % 2 ? ladoD : ladoE, q = Math.floor(i / 2) / 17, at = de + q * 0.5;
        if (NOW < at) return null;
        const [x, y] = lado(q), tw = 0.7 + 0.3 * Math.sin(NOW * 11 + i * 1.9);
        return <div key={i} style={{ position: "absolute", left: x - 4, top: y - 4, width: 8, height: 8, borderRadius: "50%", background: "#fff4c8",
          boxShadow: `0 0 8px 3px rgba(255,200,80,${0.9 * tw})`, opacity: tw }} />;
      })}
      {LETRAS.map((c, i) => {
        const at = de + 0.12 + i * 0.09;
        if (NOW < at) return null;
        const p = outC((NOW - at) / 0.12), fl = 0.85 + 0.15 * Math.sin(NOW * 7 + i * 2.3);
        return <div key={c + i} style={{ position: "absolute", left: 1060, top: 168 + i * 40, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * p})`,
          fontFamily: "Baloo", fontSize: 38, lineHeight: 1, color: "#fff1b8", opacity: fl,
          textShadow: "0 0 4px #ffd24a, 0 0 10px #ffb020, 0 0 22px rgba(255,160,40,.9)" }}>{c}</div>;
      })}
      {NOW >= 61.6 ? (
        <div style={{ position: "absolute", left: 700, top: 205, transform: "translate(-50%,-50%)", textAlign: "center", opacity: lin(NOW, 61.6, 61.75) * (1 - lin(NOW, 66.2, 66.7)) }}>
          <div style={{ fontFamily: "Baloo", fontSize: 92, lineHeight: 1, ...YELLOW, WebkitTextStroke: "8px #000" }}>{fmt(n)}</div>
          <div style={{ fontFamily: "Baloo", fontSize: 44, lineHeight: 1.1, color: "#fff1b8", WebkitTextStroke: "6px #000", paintOrder: "stroke fill", letterSpacing: 4 }}>FOCOS</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, opacity: 1 - lin(NOW, 69.6, 70.1) }}>
        <Corte a={[985, 206]} b={[1140, 198]} de={66.9} />
        <Corte a={[940, 462]} b={[1180, 452]} de={67.3} />
        <Pedaco x={1200} y={150} txt="SE VENDE" at={68.3} />
        <Pedaco x={1215} y={330} txt="VENDIDO" at={68.5} cor="#b01414" />
        <Pedaco x={1270} y={430} txt="SE VENDE" at={68.7} />
      </div>
    </>
  );
};
// a revoada de folhas timbradas que cruza a lente (px de tela, igual nos dois planos que se dissolvem)
const Revoada: React.FC = () => {
  const NOW = useNow();
  return (
    <>{Array.from({ length: 6 }, (_, i) => {
      const t0 = 74.78 + i * 0.07, q = (NOW - t0) / 0.5;
      if (q < 0 || q > 1) return null;
      const h = 1150 + r01(i, 1) * 300, x = -900 + q * 3700, y = 120 + r01(i, 2) * 500 + Math.sin(q * 3 + i) * 80;
      return <Img key={i} src={img("v2-timbre.png")} maxRetries={10} style={{ position: "absolute", left: x - (h * 0.712) / 2, top: y - h / 2, height: h, width: h * 0.712,
        transform: `rotate(${-30 + r01(i, 3) * 60 + q * 50}deg)`, filter: "blur(2px) brightness(.95)", boxShadow: "0 20px 40px rgba(0,0,0,.4)" }} />;
    })}</>
  );
};
const [CUX, CUY] = Wp(330, 920, 8.2), CUH = 360 * PX * 0.82;
const [NX, NY] = Wp(980, 960, 8.0), NH = 380 * PX * 0.8;
const [DX, DY] = Wp(1180, 965, 8.1), DH = 330 * PX * 0.81;
const nFace = face("conde-chapeu", NX, NH, NY);
const entra = (t: number) => { const p = outC(lin(t, 68.95, 69.85)); return { dx: ((1 - p) * 900 * F) / 8.0, dy: (-(1 - lin(t, 69.7, 69.9)) * Math.abs(Math.sin(t * 8)) * 7 * F) / 8.0 }; };
const RELOGIO: V2 = [nFace[0] + 150, nFace[1] - 200];
const Relogio: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  if (NOW < de) return null;
  const k = 0.4 + 0.6 * outC((NOW - de) / 0.18), a = 30 * outC(lin(NOW, de + 0.25, de + 1.1));
  const cx = w * 0.49, cy = h * 0.39 * 0.78, R = w * 0.26;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <Img src={img("c2-relogio.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.78, filter: "brightness(.85)" }} />
      <svg viewBox="-1 -1 2 2" style={{ position: "absolute", left: cx - R * 0.85, top: cy - R * 0.85, width: R * 1.7, height: R * 1.7 }}>
        <path d={`M0 0 L0 -1 A1 1 0 0 1 ${Math.sin((a * Math.PI) / 180)} ${-Math.cos((a * Math.PI) / 180)} Z`} fill="rgba(230,60,40,.45)" />
      </svg>
      <div style={{ position: "absolute", left: cx - R * 0.04, top: cy - R * 0.62, width: R * 0.08, height: R * 0.62, background: "#2a1a0c", borderRadius: R * 0.04,
        transformOrigin: "50% 100%", transform: `rotate(${a}deg)` }} />
      <div style={{ position: "absolute", left: cx - R * 0.05, top: cy - R * 0.42, width: R * 0.1, height: R * 0.42, background: "#2a1a0c", borderRadius: R * 0.05,
        transformOrigin: "50% 100%", transform: `rotate(${120 + a / 12}deg)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.8, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.17, lineHeight: 1, ...YELLOW, WebkitTextStroke: `${h * 0.02}px #000` }}>5 MIN</div>
    </div>
  );
};
const BALOES: [string, number, number, number, number][] = [["Bonjour", -250, -150, 71.65, 0.72], ["Hello", 150, -205, 71.8, 0.25], ["Guten Tag", -225, -55, 71.95, 0.75],
  ["Ciao", 210, -60, 72.1, 0.2], ["Szia", -40, -235, 72.25, 0.5]];
const camF: Key[] = [
  K(T_EF, [399, -290], 5.6, 0), K(60.3, [399, -300], 6.0, 2, "o"), K(61.5, [320, -282], 2.4, 0, "io"), K(63.0, [190, -262], 2.0, 0, "io"),
  K(63.9, [180, -255], 2.1, 1, "l"), K(65.0, [0, 20], -0.8, 0, "io"), K(66.1, [10, 25], -0.5, -1, "l"),
  K(67.2, [270, -200], 1.8, 0, "io"), K(68.3, [280, -195], 2.0, 0, "l"), K(68.7, [282, -195], 2.15, 1, "o"), K(69.25, [282, -192], 2.1, 0, "l"),
  K(69.95, [nFace[0] - 110, nFace[1] + 30], 3.4, 0, "io"), K(70.35, [nFace[0] - 110, nFace[1] + 26], 3.6, 0, "l"),
  K(70.55, [nFace[0] - 110, nFace[1] + 12], 4.5, -2, "o"), K(71.2, [nFace[0] - 108, nFace[1] + 13], 4.4, 0, "l"),
  K(71.95, [nFace[0] - 20, nFace[1] - 60], 3.1, 0, "io"), K(73.1, [nFace[0] + 60, nFace[1] - 40], 2.9, 1, "l"), K(73.9, [RELOGIO[0] - 10, RELOGIO[1] + 20], 3.4, 0, "io"),
  K(74.9, [RELOGIO[0] - 6, RELOGIO[1] + 20], 3.9, 0, "l"), K(T_FG + 0.4, [RELOGIO[0] - 4, RELOGIO[1] + 20], 4.2, 0, "l"),
];
const sF: Shot = { a: T_EF, b: T_FG, fade: 0, hits: [T_EF, 70.35],
  focus: (t) => (t < 64.0 ? 10 : t < 66.2 ? 8.2 : t < 69.3 ? 10 : 8.0),
  layers: [FONT, BG("v2-cen-torre-noche"), pintura(<Luzes de={T_EF} />),
    Pn("v2-curiosos", CUX, CUY, 8.2, CUH),
    Pn("conde-calmo", NX, NY, 8.0, NH, { from: 68.9, to: 69.85, mv: entra }),
    Pn("conde-chapeu", NX, NY, 8.0, NH, { from: 69.85, to: 71.23, mv: pop(69.85) }),
    Pn("conde-apresenta", NX, NY, 8.0, NH, { from: 71.23, mv: pop(71.23) }),
    Pn("c1-damas", DX, DY, 8.1, DH, { from: 72.6, mv: (t) => ({ dx: ((1 - outC(lin(t, 72.6, 73.15))) * 700 * F) / 8.1 }) }),
    T("EL CONDE", nFace[0] - 235, nFace[1] - 10, 7.9, 50, 70.15, GOLD, 0.3, 71.3),
    H((w, h) => <>{BALOES.map(([txt, x, y, at, tail]) => (
      <div key={txt} style={{ position: "absolute", left: (x + 450) * (w / 900) - ((64 + txt.length * 24) * w) / 900 / 2, top: (y + 350) * (h / 700) - (90 * h) / 700 / 2 }}>
        <Balao txt={txt} from={at} w={((64 + txt.length * 24) * w) / 900} h={(90 * h) / 700} tail={tail} />
      </div>))}</>, nFace[0], nFace[1], 7.8, 900, 700, { from: 71.6, to: 73.6 }),
    H((w, h) => <Relogio w={w} h={h} de={73.6} />, RELOGIO[0], RELOGIO[1], 7.7, 200, 300, { from: 73.6 }),
    tela(camF, 5.5, <Revoada />)],
  cam: camF };

// =====================================================================================================================
// G · a gráfica (75,1 → 87,44): as folhas timbradas saem da prensa; «Ministère des Postes et Télégraphes»; carimbo OFICIAL;
// «¿Por qué ese ministerio?»; a torre na janela emite anéis e uma seta a liga a «TÉLÉGRAPHES»; o Conde pisca; um convite
// sai da prensa com a foto real do Crillon (1915), que vira a pintura enquanto a câmera mergulha nela.
// =====================================================================================================================
// v2-timbre = c1-timbre com «PARIS, LE 14 MAI 1925» (era AVRIL; o capítulo 1 diz que a ideia veio em maio)
const TB = "v2-timbre", TB_D = 7.0, TB_H = 460, TB_W = TB_H * (645 / 906);
const TOPO: V2 = [-250, -40];
const tb = (fx: number, fy: number): V2 => [TOPO[0] + (fx - 0.5) * TB_W, TOPO[1] + (fy - 0.5) * TB_H];
const PRENSA: V2 = Wp(470, 380, TB_D);
const folha = (xw: number, yw: number, rot: number, at: number): Layer =>
  O(TB, xw, yw, TB_D, TB_H, { from: at, mv: (t) => { const p = outC((t - at) / 0.42); return { dx: ((PRENSA[0] - xw) * (1 - p) * F) / TB_D, dy: ((PRENSA[1] - yw) * (1 - p) * F) / TB_D,
    rot: rot - (1 - p) * 25, s: 0.3 + 0.7 * p }; } });
const TELEG = tb(0.66, 0.3466), CABEC = tb(0.5, 0.34), SELO = tb(0.5, 0.63);
const JANELA: V2 = [1010, 78], TIPG = Wp(JANELA[0], JANELA[1], 10);
const [GX, GY] = Wp(900, 800, 9.5), GH = 330 * PX * 0.95; // mais ao fundo: a cabeça fica acima da faixa da legenda
// o convite: sai da prensa e para flutuando; a foto (portal) fica um pouco à frente do cartão
const CV: V2 = [60, -100], CV_D = 6.85, CV_H = 235, CV_W = CV_H * 1.32;
const FOTO_G: V2 = [CV[0], CV[1]], FOTO_GD = 6.83, FOTO_GH = ((CV_H * 0.62) * F) / FOTO_GD;
const voaCv = (d: number) => (t: number) => { const p = outC(lin(t, 85.5, 86.05)); return { dx: ((PRENSA[0] - CV[0]) * (1 - p) * F) / d, dy: ((PRENSA[1] - CV[1]) * (1 - p) * F) / d,
  rot: -20 * (1 - p), s: 0.25 + 0.75 * p }; };
const Convite: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(#f8f1de, #eadcb8)", borderRadius: h * 0.03, boxShadow: "0 10px 26px rgba(0,0,0,.5)",
    border: `${h * 0.012}px solid #b8923e`, position: "relative", fontFamily: "Georgia, 'Times New Roman', serif", color: "#3a2a12", textAlign: "center" }}>
    <div style={{ position: "absolute", inset: h * 0.03, border: `${h * 0.006}px solid #c9a24a`, borderRadius: h * 0.02 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.035, fontSize: h * 0.075, letterSpacing: h * 0.012, fontWeight: 700 }}>INVITACIÓN</div>
  </div>
);
const Marca: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow(), p = clamp((NOW - de) / 0.35);
  return <div style={{ width: w, height: h, background: "rgba(255,214,40,.6)", mixBlendMode: "multiply", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, borderRadius: h * 0.2 }} />;
};
const camG: Key[] = [
  K(T_FG, [-120, -40], 1.2, 0), K(75.9, [-180, -60], 1.8, 0, "o"), K(76.7, [-230, -105], 4.2, 0, "io"), K(77.4, [CABEC[0], CABEC[1] - 2], 5.5, 0, "io"),
  K(78.4, [CABEC[0] + 10, CABEC[1] + 4], 5.6, 1, "l"), K(79.0, [SELO[0], SELO[1] - 30], 4.3, 0, "io"), K(79.15, [SELO[0], SELO[1] - 28], 4.1, -1.5, "o"),
  K(79.9, [-60, -60], 1.6, 0, "io"), K(80.7, [-50, -70], 1.75, 1, "l"), K(81.6, [300, -315], 3.0, 0, "io"), K(82.9, [305, -318], 3.2, 0, "l"),
  K(83.9, [40, -170], 0.9, 0, "io"), K(84.8, [30, -175], 1.0, 0, "l"), K(85.6, [-10, -150], 1.4, 1, "l"),
  K(86.15, [FOTO_G[0] - 20, FOTO_G[1] + 10], 3.0, 0, "io"), ...mergulho(86.25, 87.4, [FOTO_G[0] - 20, FOTO_G[1] + 10], 3.05, FOTO_G, FOTO_GD, FOTO_GH).slice(1),
];
const Seta: React.FC = () => {
  const NOW = useNow();
  if (NOW < 83.35 || NOW > 86.3) return null;
  const a = proj(camG, NOW, [TIPG[0], TIPG[1] + 20], 10), b = proj(camG, NOW, [TELEG[0] + 6, TELEG[1] - 14], TB_D);
  const p = clamp((NOW - 83.4) / 0.85), o = 1 - lin(NOW, 85.8, 86.2);
  const mx = (a[0] + b[0]) / 2 + 120, my = Math.min(a[1], b[1]) - 60;
  const d = `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`;
  const ang = Math.atan2(b[1] - my, b[0] - mx), L = 34;
  const head = `M${b[0]} ${b[1]} L${b[0] - L * Math.cos(ang - 0.45)} ${b[1] - L * Math.sin(ang - 0.45)} M${b[0]} ${b[1]} L${b[0] - L * Math.cos(ang + 0.45)} ${b[1] - L * Math.sin(ang + 0.45)}`;
  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: o, overflow: "visible" }}>
      <path d={d} fill="none" stroke="#000" strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <path d={d} fill="none" stroke="#ffd84a" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      {p >= 1 ? <><path d={head} stroke="#000" strokeWidth={17} strokeLinecap="round" fill="none" /><path d={head} stroke="#ffd84a" strokeWidth={9} strokeLinecap="round" fill="none" /></> : null}
    </svg>
  );
};
const sG: Shot = { a: T_FG, b: 87.44, atmos: { poeira: 22, seed: 29 },
  focus: (t) => (t < 79.6 ? TB_D : t < 80.9 ? 9.0 : t < 83.5 ? 10 : t < 85.4 ? 8.0 : CV_D),
  layers: [FONT, BG("cen-grafica"),
    pintura(<div style={{ position: "absolute", left: 795, top: 0, width: 268, height: 352, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -795, top: 0, width: 1536, height: 1024 }}>
        <Ondas cx={JANELA[0]} cy={JANELA[1]} de={82.3} ate={85.3} rmax={330} per={0.45} vida={1.4} lw={4} />
      </div>
    </div>),
    folha(30 - 280, 0, -9, 75.15), folha(-200, -20, 6, 75.3), folha(-300, -30, -4, 75.45), folha(TOPO[0], TOPO[1], 0, 75.6),
    STAMPL("OFICIAL", SELO[0], SELO[1], 6.98, 190, 79.03, -12),
    O("c1-carimbo", SELO[0], SELO[1] - 95, 6.9, 200, { from: 78.62, to: 79.7, mv: (t) => {
      const down = outC((t - 78.65) / 0.38), up = clamp((t - 79.08) / 0.35); return { dy: ((-640 * (1 - down) - 560 * up * up) * F) / 6.9 }; } }),
    H((w, h) => <Marca w={w} h={h} de={84.05} />, TELEG[0], TELEG[1], 6.99, (118 / 645) * TB_W, 10, { from: 84.05 }),
    T("?", -10, -230, 7.2, 230, 79.55, YELLOW, 0, 82.2),
    Pg("conde-documento", GX, GY, 9.5, GH, { to: 79.19 }),
    Pg("conde-segredo", GX, GY, 9.5, GH, { from: 79.19, to: 85.16, mv: pop(79.19) }),
    Pg("conde-sorriso", GX, GY, 9.5, GH, { from: 85.16, mv: pop(85.16) }),
    H((w, h) => <Convite w={w} h={h} />, CV[0], CV[1], CV_D, CV_W, CV_H, { from: 85.5, mv: voaCv(CV_D) }),
    portalL((w, h) => <Quadro w={w} h={h} bg="cen-crillon-fachada.jpg" sobre={{ src: "arquivo/v2-crillon-1915.jpg", de: 86.75, ate: 87.15, filtro: "sepia(.55) contrast(1.05)" }} />,
      FOTO_G[0], FOTO_G[1], FOTO_GD, FOTO_GH, { from: 85.5, mv: voaCv(FOTO_GD) }),
    tela(camG, 5.5, <><Revoada /><Seta /></>)],
  cam: camG };

export const SHOTS: Shot[] = [sA, sB, sC, sE, sF, sG];
