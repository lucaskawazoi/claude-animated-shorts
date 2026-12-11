// Peças próprias do Quiet Armor no filme em camadas (10/12/2026).
// - O OLHAR DO QI é o «mecanismo desenhado no mundo» do canal: quando «você» lê a cena, medidas se desenham por cima dos
//   objetos reais da foto. Linhas em ciano #3fe6ff com brilho, traço fino e seguro (nada de fofo); o que o olhar NOMEIA
//   (rótulo, número) vai em amarelo #FFD23F na fonte Anton, como «WRONG PILE» e «36 L» no ep. 3 e o número no canto do
//   olho dos eps. 1–3 (libraries/quiet-armor-what-if/fio.md). Ciano fica só para as linhas e o brilho nos olhos de «você».
//   medida, anel, liga, conta, olho e balao são CAMADAS DO MUNDO (mesma profundidade do objeto: andam com a câmera).
// - Sobreposições de tela (por cima do filme, fora da faixa da legenda, y 860–1000): Real (a prova real), Titulo, Grao.
// Medidas em unidades de mundo na profundidade d (as de Wp/pt/face/olhoDe). Espessura e letra saem proporcionais ao tamanho
// do que se mede, para ficarem finas e legíveis no enquadramento em que o objeto enche a tela; ajuste com o último argumento.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../ponzi/motor";
import type { Layer } from "../ponzi/motor";
import { AMARELO, CIANO, F, outC } from "./kit";
import { FONTES, H, lin, useNow } from "./camadas";
import type { V2 } from "./camadas";

const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
// rótulo do que o olhar nomeia: amarelo Anton com contorno preto
export const rotuloCss = (px: number): React.CSSProperties => ({ fontFamily: "Anton", fontSize: px, lineHeight: 1, color: AMARELO, whiteSpace: "nowrap",
  WebkitTextStroke: `${(px * 0.14).toFixed(1)}px #000`, paintOrder: "stroke fill", letterSpacing: px * 0.02,
  textShadow: `0 ${(px * 0.04).toFixed(1)}px ${(px * 0.2).toFixed(1)}px rgba(0,0,0,.65)` });
const ANTON = 0.46; // largura média de um caractere do Anton, em em (para estimar caixas)

// ---------- a caixa de mundo de uma peça: o desenho usa coordenadas de MUNDO (viewBox) ----------
type Caixa = { x0: number; y0: number; ww: number; hh: number };
const caixa = (pts: V2[], m: number): Caixa => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
const naCaixa = (c: Caixa, d: number, from: number, to: number | undefined, el: (k: number) => React.ReactNode): Layer =>
  H((w, h) => <div style={{ position: "relative", width: w, height: h }}>{el(w / c.ww)}</div>, c.x0 + c.ww / 2, c.y0 + c.hh / 2, d, c.ww, c.hh, { from, to });
const Svg: React.FC<{ c: Caixa; k: number; esp: number; children: React.ReactNode }> = ({ c, k, esp, children }) => (
  <svg viewBox={`${c.x0} ${c.y0} ${c.ww} ${c.hh}`} width={c.ww * k} height={c.hh * k}
    style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(Math.max(1.5, esp * k * 1.3)) }}>{children}</svg>
);
const Rotulo: React.FC<{ c: Caixa; k: number; p: V2; tam: number; from: number; txt: string }> = ({ c, k, p, tam, from, txt }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  return <div style={{ position: "absolute", left: (p[0] - c.x0) * k, top: (p[1] - c.y0) * k, transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * outC(q)})`,
    ...rotuloCss(tam * k) }}>{txt}</div>;
};
type Op = { esp?: number; tam?: number; lado?: 1 | -1 };

// ---------- o olhar do QI ----------

// medida: linha de a a b com travessas nas pontas, desenhada em 0,2 s; depois o rótulo (amarelo) ao lado do meio.
// lado = de que lado da linha fica o rótulo (−1 = à esquerda de quem vai de a para b; numa linha horizontal, em cima)
const Medida: React.FC<{ c: Caixa; k: number; a: V2; b: V2; esp: number; from: number }> = ({ c, k, a, b, esp, from }) => {
  const p = outC(lin(useNow(), from, from + 0.2));
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, tk = esp * 4.5;
  const trav = (P: V2) => `M ${P[0] + nx * tk} ${P[1] + ny * tk} L ${P[0] - nx * tk} ${P[1] - ny * tk}`;
  return (
    <Svg c={c} k={k} esp={esp}>
      <path d={trav(a)} stroke={CIANO} strokeWidth={esp} strokeLinecap="round" />
      <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      {p > 0.97 ? <path d={trav(b)} stroke={CIANO} strokeWidth={esp} strokeLinecap="round" /> : null}
    </Svg>
  );
};
export const medida = (a: V2, b: V2, d: number, from: number, rotulo?: string, to?: number, o: Op = {}): Layer => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), esp = o.esp ?? L * 0.009, tam = o.tam ?? Math.max(L * 0.15, esp * 9), lado = o.lado ?? -1;
  const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, off = tam * 0.85 + esp * 4.5;
  const lab: V2 = [(a[0] + b[0]) / 2 + nx * lado * off, (a[1] + b[1]) / 2 + ny * lado * off];
  const lw = rotulo ? (rotulo.length * ANTON * tam) / 2 + tam * 0.3 : 0;
  const c = caixa([a, b, [lab[0] - lw, lab[1] - tam * 0.7], [lab[0] + lw, lab[1] + tam * 0.7]], esp * 8);
  return naCaixa(c, d, from, to, (k) => (<>
    <Medida c={c} k={k} a={a} b={b} esp={esp} from={from} />
    {rotulo ? <Rotulo c={c} k={k} p={lab} tam={tam} from={from + 0.2} txt={rotulo} /> : null}
  </>));
};

// anel: círculo que fecha em ≈ 0,25 s em volta de p (raio r), começando no alto; o rótulo ao lado (lado 1 = direita)
const Anel: React.FC<{ c: Caixa; k: number; p: V2; r: number; esp: number; from: number }> = ({ c, k, p, r, esp, from }) => {
  const q = outC(lin(useNow(), from, from + 0.25));
  return (
    <Svg c={c} k={k} esp={esp}>
      <path d={`M ${p[0]} ${p[1] - r} A ${r} ${r} 0 1 1 ${p[0] - 0.001} ${p[1] - r}`} stroke={CIANO} strokeWidth={esp} fill="none"
        strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} />
      {q > 0.97 ? <circle cx={p[0]} cy={p[1]} r={r * 0.82} stroke={CIANO} strokeWidth={esp * 0.45} fill="none" strokeDasharray={`${r * 0.12} ${r * 0.12}`} opacity={0.7} /> : null}
    </Svg>
  );
};
export const anel = (p: V2, d: number, r: number, from: number, rotulo?: string, to?: number, o: Op = {}): Layer => {
  const esp = o.esp ?? r * 0.055, tam = o.tam ?? r * 0.6, lado = o.lado ?? 1;
  const lw = rotulo ? (rotulo.length * ANTON * tam) / 2 + tam * 0.3 : 0;
  const lab: V2 = [p[0] + lado * (r + tam * 0.35 + lw), p[1] - r * 0.55];
  const c = caixa([[p[0] - r, p[1] - r], [p[0] + r, p[1] + r], [lab[0] - lw, lab[1] - tam * 0.7], [lab[0] + lw, lab[1] + tam * 0.7]], esp * 6);
  return naCaixa(c, d, from, to, (k) => (<>
    <Anel c={c} k={k} p={p} r={r} esp={esp} from={from} />
    {rotulo ? <Rotulo c={c} k={k} p={lab} tam={tam} from={from + 0.25} txt={rotulo} /> : null}
  </>));
};

// liga: tracejado de a a b (desenhado em 0,25 s) com um ponto de luz que anda de a para b a cada 0,7 s
const Liga: React.FC<{ c: Caixa; k: number; a: V2; b: V2; esp: number; from: number }> = ({ c, k, a, b, esp, from }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.25)), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const e: V2 = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  const u = p >= 1 ? ((NOW - from - 0.25) / 0.7) % 1 : -1, m: V2 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  return (
    <Svg c={c} k={k} esp={esp}>
      <path d={`M ${a[0]} ${a[1]} L ${e[0]} ${e[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" strokeDasharray={`${L * 0.035} ${L * 0.025}`} />
      <circle cx={a[0]} cy={a[1]} r={esp * 1.6} fill={CIANO} />
      {p >= 1 ? <circle cx={b[0]} cy={b[1]} r={esp * 1.6} fill={CIANO} /> : null}
      {u >= 0 ? <circle cx={m[0]} cy={m[1]} r={esp * 2.2} fill="#eaffff" /> : null}
    </Svg>
  );
};
export const liga = (a: V2, b: V2, d: number, from: number, to?: number, o: Op = {}): Layer => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), esp = o.esp ?? L * 0.006;
  const c = caixa([a, b], esp * 8);
  return naCaixa(c, d, from, to, (k) => <Liga c={c} k={k} a={a} b={b} esp={esp} from={from} />);
};

// conta: número (amarelo, Anton) que sobe de «de» a «ate» em dur s a partir de from, desacelerando; o impacto de anime vai
// no Shot (hits: [from + dur]). antes/depois = texto colado ao número («×», « L», «%»…)
const Conta: React.FC<{ de: number; ate: number; from: number; dur: number; tam: number; antes: string; depois: string }> = ({ de, ate, from, dur, tam, antes, depois }) => {
  const NOW = useNow(), p = lin(NOW, from, from + dur), v = Math.round(de + (ate - de) * outC(p));
  const pancada = 1 + 0.18 * (1 - outC(lin(NOW, from + dur, from + dur + 0.12))) * (p >= 1 ? 1 : 0);
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${pancada})`, ...rotuloCss(tam) }}>{antes}{v}{depois}</div>;
};
export const conta = (p: V2, d: number, de: number, ate: number, from: number, dur: number, to?: number, o: { tam?: number; antes?: string; depois?: string } = {}): Layer => {
  const tam = o.tam ?? 60, n = (o.antes ?? "").length + String(Math.max(Math.abs(de), Math.abs(ate))).length + 1 + (o.depois ?? "").length;
  const ww = n * ANTON * tam + tam, hh = tam * 1.6;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}>
    <Conta de={de} ate={ate} from={from} dur={dur} tam={(tam * w) / ww} antes={o.antes ?? ""} depois={o.depois ?? ""} /></div>,
  p[0], p[1], d, ww, hh, { from, to });
};

// olho: a assinatura do canal em plano fechado de «você». Um brilho ciano no olho (p, de olhoDe) e o número amarelo (Anton)
// colado ao canto do olho (lado 1 = à direita), que entra seco. tam = altura da letra em mundo.
const Olho: React.FC<{ c: Caixa; k: number; p: V2; lab: V2; tam: number; from: number; txt: string }> = ({ c, k, p, lab, tam, from, txt }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.07), r = tam * 0.42 * (1 + 0.06 * Math.sin(NOW * 9));
  return (<>
    <div style={{ position: "absolute", left: (p[0] - c.x0 - r) * k, top: (p[1] - c.y0 - r) * k, width: 2 * r * k, height: 2 * r * k, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(235,255,255,.95) 0, rgba(63,230,255,.85) 22%, rgba(63,230,255,.25) 50%, rgba(63,230,255,0) 72%)", mixBlendMode: "screen" }} />
    <div style={{ position: "absolute", left: (lab[0] - c.x0) * k, top: (lab[1] - c.y0) * k, transform: `translate(-50%, -50%) scale(${1.12 - 0.12 * outC(q)})`,
      ...rotuloCss(tam * k), textShadow: `0 0 ${(tam * k * 0.35).toFixed(1)}px rgba(255,210,63,.55), 0 ${(tam * k * 0.04).toFixed(1)}px ${(tam * k * 0.2).toFixed(1)}px rgba(0,0,0,.7)` }}>{txt}</div>
  </>);
};
export const olho = (p: V2, d: number, txt: string, from: number, to?: number, o: { tam?: number; lado?: 1 | -1 } = {}): Layer => {
  const tam = o.tam ?? 22, lado = o.lado ?? 1, lw = (txt.length * ANTON * tam) / 2 + tam * 0.2;
  const lab: V2 = [p[0] + lado * (tam * 0.75 + lw), p[1] - tam * 0.55];
  const c = caixa([[p[0] - tam, p[1] - tam], [p[0] + tam, p[1] + tam], [lab[0] - lw, lab[1] - tam * 0.8], [lab[0] + lw, lab[1] + tam * 0.8]], tam * 0.3);
  return { ...naCaixa(c, d - 0.003, from, to, (k) => <Olho c={c} k={k} p={p} lab={lab} tam={tam} from={from} txt={txt} />) };
};

// rótulo solto: o nome que o olhar dá a uma coisa («WRONG PILE», «36 L»), amarelo Anton, centro em p, entra seco
export const rotulo = (txt: string, p: V2, d: number, from: number, to?: number, tam = 40): Layer => {
  const lw = (txt.length * ANTON * tam) / 2 + tam * 0.4, c = caixa([[p[0] - lw, p[1] - tam], [p[0] + lw, p[1] + tam]], tam * 0.2);
  return naCaixa(c, d, from, to, (k) => <Rotulo c={c} k={k} p={p} tam={tam} from={from} txt={txt} />);
};

// ---------- portal num reflexo (vidro, água, tela, óculos) ----------
// A foto do cenário seguinte aparece como reflexo suave numa superfície do mundo (oval de bordas macias, base de
// opacidade) a partir de from e, durante o mergulho t0 → t1, perde a máscara e a transparência: no corte é a foto inteira,
// igual ao primeiro quadro do plano seguinte (BG/BGP nítido com a câmera em [0, 0], z 0). Use com mergulho(t0, t1, …, d, hp)
// na mesma (x, y, d, hp). hp·d/1400 ≥ 0,3, senão o motor não desenha o portal no fim (camada a menos de 0,25 da câmera).
// (mix-blend-mode não serve aqui: a camada HTML do motor tem transform e isola a mistura; o reflexo é a foto mais clara e
// translúcida, que no fim volta a ser exatamente a foto.)
const Reflexo: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; t1: number; base: number }> = ({ bg, w, h, from, t0, t1, base }) => {
  const NOW = useNow(), m = outC(lin(NOW, t0, t1 - 0.1)), ent = lin(NOW, from, from + 0.3), fim = m >= 0.999;
  const mask = fim ? undefined : `radial-gradient(ellipse ${50 + 70 * m}% ${50 + 70 * m}% at 50% 50%, #000 ${35 + 65 * m}%, transparent 100%)`;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", opacity: fim ? 1 : ent * (base + (1 - base) * m), WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10}
        style={{ width: w, height: h, display: "block", filter: fim ? undefined : `brightness(${(1 + 0.22 * (1 - m)).toFixed(3)}) saturate(${(1 + 0.25 * (1 - m)).toFixed(3)})` }} />
    </div>
  );
};
export const reflexo = (bg: string, p: V2, d: number, hp: number, from: number, t0: number, t1: number, base = 0.62): Layer =>
  ({ html: <Reflexo bg={bg} w={hp * 1.5} h={hp} from={from} t0={t0} t1={t1} base={base} />, w: hp * 1.5, h: hp,
    x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, from });

// ---------- balão de fala, preso à cabeça de quem fala ----------
// ponta = ponto de mundo para onde aponta o rabicho (logo acima/ao lado da cabeça, na profundidade d de quem fala); o balão
// fica acima, para o lado «lado» ("d" = direita). Retângulo branco arredondado, texto preto, entra seco.
const quebra = (txt: string, larg: number) => {
  const linhas: string[] = [];
  for (const w of txt.split(" ")) {
    const ult = linhas[linhas.length - 1];
    if (ult !== undefined && (ult + " " + w).length <= larg) linhas[linhas.length - 1] = ult + " " + w; else linhas.push(w);
  }
  return linhas;
};
const SANS = "'Liberation Sans', Arial, Helvetica, 'DejaVu Sans', sans-serif";
const Balao: React.FC<{ c: Caixa; k: number; linhas: string[]; tam: number; caixaB: Caixa; ponta: V2; base: [number, number]; from: number }> =
  ({ c, k, linhas, tam, caixaB, ponta, base, from }) => {
    const q = lin(useNow(), from, from + 0.08), X = (x: number) => (x - c.x0) * k, Y = (y: number) => (y - c.y0) * k, by = caixaB.y0 + caixaB.hh;
    if (q <= 0) return null;
    return (
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${X(ponta[0])}px ${Y(ponta[1])}px`, transform: `scale(${0.9 + 0.1 * outC(q)})`,
        filter: `drop-shadow(0 ${(tam * k * 0.1).toFixed(1)}px ${(tam * k * 0.22).toFixed(1)}px rgba(0,0,0,.4))` }}>
        <svg width={c.ww * k} height={c.hh * k} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={`M ${X(base[0])} ${Y(by) - 2} L ${X(ponta[0])} ${Y(ponta[1])} L ${X(base[1])} ${Y(by) - 2} Z`} fill="#fff" stroke="#151515" strokeWidth={Math.max(1.5, tam * k * 0.06)} strokeLinejoin="round" />
        </svg>
        <div style={{ position: "absolute", left: X(caixaB.x0), top: Y(caixaB.y0), width: caixaB.ww * k, height: caixaB.hh * k, background: "#fff",
          border: `${Math.max(1.5, tam * k * 0.06).toFixed(1)}px solid #151515`, borderRadius: tam * k * 0.45, boxSizing: "border-box",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          fontFamily: SANS, fontWeight: 700, fontSize: tam * k, lineHeight: 1.16, color: "#111", whiteSpace: "nowrap" }}>
          {linhas.map((l, i) => <div key={i}>{l}</div>)}
        </div>
        {/* tampa a costura do rabicho com a borda de baixo do balão */}
        <div style={{ position: "absolute", left: X(base[0]) + tam * k * 0.06, top: Y(by) - tam * k * 0.1, width: (base[1] - base[0]) * k - tam * k * 0.12, height: tam * k * 0.14, background: "#fff" }} />
      </div>
    );
  };
export const balao = (txt: string, ponta: V2, d: number, from: number, to: number, lado: "e" | "d" = "d", o: { tam?: number; larg?: number } = {}): Layer => {
  const tam = o.tam ?? 3.4 * d, linhas = quebra(txt, o.larg ?? 24), n = Math.max(...linhas.map((l) => l.length));
  const bw = n * tam * 0.56 + tam * 1.3, bh = linhas.length * tam * 1.16 + tam * 0.9, rab = tam * 1.1, s = lado === "d" ? 1 : -1;
  const cx = ponta[0] + s * (bw / 2 - tam * 1.4), by = ponta[1] - rab;
  const caixaB: Caixa = { x0: cx - bw / 2, y0: by - bh, ww: bw, hh: bh };
  const b0 = ponta[0] + s * tam * 0.25, b1 = ponta[0] + s * tam * 1.05, base: [number, number] = [Math.min(b0, b1), Math.max(b0, b1)];
  const c = caixa([[caixaB.x0, caixaB.y0], [caixaB.x0 + bw, by], ponta], tam * 0.6);
  return naCaixa(c, d - 0.006, from, to, (k) => <Balao c={c} k={k} linhas={linhas} tam={tam} caixaB={caixaB} ponta={ponta} base={base} from={from} />);
};

// ---------- sobreposições de tela ----------

export const Fontes: React.FC = () => <style>{FONTES}</style>;

// A PROVA REAL na tela: a foto ou o documento de verdade por trás do truque, num cartão no canto de cima (molde de
// ../ecos/evidencias.tsx). Cabeçalho «REAL», a imagem (w × h px, recortada para caber) e uma linha de fonte e ano. Entra
// seco (0,1 s), fica de a até b (≥ 1,5 s), sai seco. Imagens em public/quiet/real/ (licença ao lado). Fica acima de y 840.
// tam = letra da linha da fonte (padrão 22 px; para ler no celular, ≥ 32)
export type CartaoReal = { src: string; a: number; b: number; w: number; h: number; fonte: string; lado?: "d" | "e"; rot?: number; tam?: number };
const Cartao: React.FC<{ c: CartaoReal; t: number }> = ({ c, t }) => {
  const ent = outC((t - c.a) / 0.1), sai = lin(t, c.b - 0.1, c.b), dx = (1 - ent) * 36 + sai * 36, s = c.lado === "e" ? -1 : 1;
  const h = Math.min(c.h, 840 - 48 - 150);
  return (
    <div style={{ position: "absolute", [c.lado === "e" ? "left" : "right"]: 56, top: 48, opacity: ent * (1 - sai),
      transform: `translateX(${s * dx}px) rotate(${c.rot ?? 1.2 * s}deg)`, transformOrigin: "50% 0%" }}>
      <div style={{ background: "#f4f2ec", padding: "0 12px 12px", boxShadow: "0 16px 34px rgba(0,0,0,.55)", width: c.w }}>
        <div style={{ margin: "0 -12px 12px", background: "#111", padding: "8px 14px 6px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 13, height: 13, borderRadius: "50%", background: AMARELO, boxShadow: `0 0 10px ${AMARELO}` }} />
          <div style={{ fontFamily: "Anton", fontSize: 40, lineHeight: 1, color: AMARELO, letterSpacing: 4 }}>REAL</div>
        </div>
        <Img src={staticFile(`quiet/${c.src}`)} maxRetries={10} style={{ width: "100%", height: h, objectFit: "cover", display: "block" }} />
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: c.tam ?? 22, color: "#2a2620", marginTop: 9, lineHeight: 1.15 }}>{c.fonte}</div>
      </div>
    </div>
  );
};
export const Real: React.FC<{ cards: CartaoReal[] }> = ({ cards }) => {
  const t = useCurrentFrame() / FPS;
  return <>{cards.filter((c) => t >= c.a && t < c.b).map((c) => <Cartao key={c.src + c.a} c={c} t={t} />)}</>;
};

// Cartão do título: a regra do episódio numa frase. Letra grande branca com contorno preto, a palavra «amarela» em #FFD23F,
// entra com pancada (cai de 1,4× para 1× em 0,11 s; ponha um impacto de anime no Shot em from). y = centro do bloco.
export const Titulo: React.FC<{ txt: string; amarela?: string; from: number; to: number; y?: number; tam?: number }> = ({ txt, amarela, from, to, y = 330, tam = 118 }) => {
  const t = useCurrentFrame() / FPS;
  if (t < from || t >= to) return null;
  const s = 1 + 0.4 * (1 - outC(lin(t, from, from + 0.11))), alvo = amarela?.toLowerCase();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: y - 540 }}>
      <div style={{ fontFamily: "Anton", fontSize: tam, lineHeight: 1.08, color: "#fff", textAlign: "center", maxWidth: 1600, letterSpacing: 1,
        WebkitTextStroke: `${tam * 0.1}px #000`, paintOrder: "stroke fill", textShadow: `0 ${tam * 0.06}px 0 #000, 0 0 ${tam * 0.3}px rgba(0,0,0,.45)`,
        transform: `scale(${s})`, opacity: lin(t, from, from + 0.03) }}>
        {txt.split(" ").map((w, i) => <span key={i} style={{ color: w.replace(/[^\p{L}\p{N}']/gu, "").toLowerCase() === alvo ? AMARELO : undefined }}>{i ? " " : ""}{w}</span>)}
      </div>
    </AbsoluteFill>
  );
};

// Grão de filme por cima de tudo (foto e boneco ganham o mesmo grão; o desenho chapado deixa de parecer colado).
export const Grao: React.FC<{ forca?: number }> = ({ forca = 0.22 }) => {
  const f = useCurrentFrame(), r = (k: number) => Math.floor((((Math.sin(f * 12.9898 + k * 78.233) * 43758.5453) % 1) + 1) % 1 * 512);
  return <AbsoluteFill style={{ backgroundImage: `url(${staticFile("quiet/fx/grao.png")})`, backgroundSize: "512px 512px",
    backgroundPosition: `${r(1)}px ${r(2)}px`, mixBlendMode: "overlay", opacity: forca, pointerEvents: "none" }} />;
};
