// ECL1 «Pompeya, la última semana» · amostra da abertura (75,6 s, 16:9). Planos com tempos da voz em palavras.json
// (H/ecl1-pompeya/plano-abertura.md é o plano; MONTAGEM-abertura.md, a entrega). Peças em public/edt/ecl1/.
// Regras deste episódio: prova = texto da época escrito em código (o latim se escreve e vira espanhol) + pinturas antigas que
// viram o nosso desenho; o texto numa parede fatiada vai no cenário INTEIRO (jpg, d = 10), senão escorrega na paralaxe.
// Cor é texto na virada: latim na cor do suporte (tinta vermelha, tinta marrom, pena, risco cinza); espanhol branco com
// contorno escuro (a mesma voz da legenda).
import "./medidas";
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FPS, FRAME } from "../../ponzi/motor";
import { BG, BGP, DIM, F, K, O, clamp, outC, mergulho } from "../kit";
import { H, PX, Pg, Stamp, Wp, lin, nitido, portalL, useNow } from "../camadas";
import type { Card } from "../evidencias";

type V2 = [number, number];
type Cam = [number, number, number];
const W2 = 960, H2 = 540;

// ---------- posições ----------
const DS: Record<string, number[]> = {
  "calle-tarde": [40, 21.84, 13.05, 8.72, 6.0], escritorio: [40, 34.59, 23.12, 9.78, 6.0], cocina: [40, 31.47, 15.68, 9.81, 6.0],
  fachada: [40, 24.14, 15.95, 11.92, 6.0], "fachada-rota": [40, 22.16, 14.91, 11.02, 6.0], excavacion: [40, 14.6, 12.29, 9.88, 6.0],
  esquina: [40, 23.47, 12.96, 8.51, 6.0], taberna: [40, 32.59, 22.53, 12.11, 6.0], tejeduria: [40, 27.43, 18.26, 13.05, 6.0],
  lararium: [40, 27.99, 15.76, 9.2, 6.0], bryullov: [40, 40, 13.72, 9.87, 6.0], "calle-ceniza": [40, 18.81, 12.67, 9.0, 6.0],
};
const cen = (n: string) => BGP(`prof/cen-${n}`, DS[n]);           // fatiado (paralaxe)
const plano = (n: string) => BG(`cen-${n}`);                         // inteiro, d = 10 (texto na parede, fusão com pintura)
const k = (t: number, x: number, y: number, z: number, e?: Key[5]): Key => K(t, [x, y], z, 0, e);
// figura de pé no ponto (px, py) da pintura, na fatia d; hp = altura em px da pintura
const figP = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(px, py, d);
  return Pg(src, x, y, d, (hp * PX * d) / F, extra);
};
// ponto de tela (sx, sy) com a câmera c → mundo na profundidade d
const doQuadro = (sx: number, sy: number, d: number, c: Cam): V2 => [c[0] + ((sx - W2) * (d - c[2])) / F, c[1] + ((sy - H2) * (d - c[2])) / F];
const htmlS = (r: (w: number, h: number) => React.ReactNode, sx: number, sy: number, d: number, Ws: number, Hs: number, c: Cam, extra: Partial<Layer> = {}) => {
  const [x, y] = doQuadro(sx, sy, d, c);
  return H(r, x, y, d, (Ws * (d - c[2])) / F, (Hs * (d - c[2])) / F, extra);
};
const objS = (src: string, sx: number, sy: number, d: number, Hs: number, c: Cam, extra: Partial<Layer> = {}) => {
  const [x, y] = doQuadro(sx, sy, d, c);
  return O(src, x, y, d, (Hs * (d - c[2])) / F, extra);
};
const htmlP = (r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wpx: number, hpx: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return H(r, x, y, d, (wpx * PX * d) / F, (hpx * PX * d) / F, extra);
};

// ---------- tremor: todas as camadas na mesma fase, amplitude ∝ 1/d (como câmera que treme, com paralaxe) ----------
const ruido = (t: number, s: number) => Math.sin(t * 31.4 + s) * 0.6 + Math.sin(t * 13.1 + s * 2.1) * 0.4;
const treme = (env: (t: number) => number, A: number) => (L: Layer): Layer => {
  const m0 = L.mv, a0 = A * Math.min(2, 10 / L.d);
  return { ...L, mv: (t) => { const m = m0?.(t) ?? {}; const a = env(t) * a0; return { ...m, dx: (m.dx ?? 0) + a * ruido(t, 1), dy: (m.dy ?? 0) + a * 0.7 * ruido(t, 4) }; } };
};

// ---------- texto ----------
export const FELL = "Fell, 'IM FELL English', Georgia, serif", CINZEL = "Cinzel, 'Liberation Serif', serif";
export const PINTADO: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 700, color: "#a3271c", letterSpacing: "0.03em", textShadow: "0 0 1px rgba(120,20,10,.6)" };
export const TINTA: React.CSSProperties = { fontFamily: FELL, color: "#3a220e" };
export const PENA: React.CSSProperties = { fontFamily: FELL, color: "#1d140b" };
export const RISCO: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 600, color: "rgba(40,30,24,.95)", letterSpacing: "0.06em" };
export const ES = (fs: number): React.CSSProperties => ({ fontFamily: "Baloo", color: "#fff", WebkitTextStroke: `${fs * 0.15}px #1a120c`, paintOrder: "stroke fill" });

export type Fila = { la: string; es?: string; w: [number, number]; v?: number; fs?: number; marca?: number; hl?: number };
type EscritoP = { w: number; h: number; filas: Fila[]; y0: number; lh: number; fs: number; la: React.CSSProperties;
  fonte?: string; fy?: number; fonteSt?: React.CSSProperties; cai?: number; quebra?: number; esK?: number };
// Linhas que se escrevem (w = início e fim), viram espanhol numa varredura (v) e podem levar marca-texto (marca), destaque (hl),
// cair (cai) ou ser cortadas por uma rachadura (quebra). Tamanhos em fração da altura da caixa.
export const Escrito: React.FC<EscritoP> = (p) => {
  const NOW = useNow();
  return (
    <div style={{ width: p.w, height: p.h, position: "relative" }}>
      {p.filas.map((f, i) => {
        const fs = (f.fs ?? 1) * p.fs * p.h, top = (p.y0 + i * p.lh) * p.h;
        const e = lin(NOW, f.w[0], f.w[1]), q = f.v === undefined ? 0 : lin(NOW, f.v, f.v + 0.45);
        const c = p.cai === undefined ? 0 : lin(NOW, p.cai + i * 0.07, p.cai + i * 0.07 + 0.55);
        const m = f.marca === undefined ? 0 : lin(NOW, f.marca, f.marca + 0.4);
        const hl = f.hl === undefined ? 0 : clamp((NOW - f.hl) / 0.35);
        const box: React.CSSProperties = { position: "absolute", left: 0, width: p.w, top: top - fs * 0.7, height: fs * 1.4, display: "flex",
          alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" };
        return (
          <React.Fragment key={i}>
            <div style={{ ...box, clipPath: `inset(-20% ${(1 - e) * 100}% -20% ${q * 100}%)`, opacity: 1 - c,
              transform: `translateY(${c * c * p.h * 0.3}px) rotate(${c * (i % 2 ? 4 : -4)}deg)` }}>
              <span style={{ fontSize: fs, lineHeight: 1, padding: `0 ${fs * 0.15}px`, ...p.la,
                backgroundImage: m ? "linear-gradient(rgba(255,214,70,0) 18%, rgba(255,214,70,.72) 18%, rgba(255,214,70,.72) 88%, rgba(255,214,70,0) 88%)" : undefined,
                backgroundSize: `${m * 100}% 100%`, backgroundRepeat: "no-repeat" }}>{f.la}</span>
            </div>
            {f.es ? (
              <div style={{ ...box, clipPath: `inset(-20% ${(1 - q) * 100}% -20% 0)`, transform: `scale(${1 + 0.12 * Math.sin(Math.PI * hl)})` }}>
                <span style={{ fontSize: fs * (p.esK ?? 0.95), lineHeight: 1, ...ES(fs * (p.esK ?? 0.95)), ...(f.hl !== undefined && NOW >= f.hl ? { color: "#ffd84a" } : {}) }}>{f.es}</span>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      {p.quebra !== undefined && NOW >= p.quebra ? (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: p.w, height: p.h, overflow: "visible", opacity: 1 - (p.cai === undefined ? 0 : lin(NOW, p.cai, p.cai + 0.5)) }}>
          <polyline points="18,-4 26,14 22,27 34,41 31,55 45,66 41,80 53,104" fill="none" stroke="rgba(40,26,16,.92)" strokeWidth={1.1}
            vectorEffect="non-scaling-stroke" style={{ strokeWidth: p.h * 0.012 }} strokeDasharray="200" strokeDashoffset={200 * (1 - clamp((NOW - p.quebra) / 0.12))} />
          <polyline points="34,41 46,38 60,44 72,40 88,47" fill="none" stroke="rgba(40,26,16,.85)" vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: p.h * 0.008 }} strokeDasharray="200" strokeDashoffset={200 * (1 - clamp((NOW - p.quebra - 0.06) / 0.12))} />
        </svg>
      ) : null}
      {p.fonte ? (
        <div style={{ position: "absolute", left: 0, width: p.w, top: (p.fy ?? 0.92) * p.h, textAlign: "center", fontFamily: CINZEL, fontWeight: 700,
          fontSize: p.h * 0.045, letterSpacing: "0.06em", whiteSpace: "nowrap", opacity: lin(NOW, p.filas[0].w[0], p.filas[0].w[0] + 0.4) * (1 - (p.cai === undefined ? 0 : lin(NOW, p.cai, p.cai + 0.4))), ...p.fonteSt }}>{p.fonte}</div>
      ) : null}
    </div>
  );
};
// Um texto por vez (conserto 1, 17/12): o latim se escreve (w), fica ≈ 2 s e some em `sai`; depois cada frase da tradução
// entra SOZINHA no tempo da voz, grande e centrada (hl = hora em que a frase vira amarela com pulso). `fonte` = selo de prova
// no pé da peça, ≥ 28 px de letra na TV. Tamanhos em px da caixa (htmlS: px de tela com a câmera no ponto C do plano).
export type Frase = { l: string[]; a: number; b: number; hl?: number };
export const Vira: React.FC<{ w: number; h: number; la: { t: string; w: [number, number]; fs?: number }[]; laSt: React.CSSProperties; laFs: number;
  sai: number; frases: Frase[]; esFs: number; fonte?: string; fonteSt?: React.CSSProperties; fonteFs: number; area?: number; laLh?: number }> = (p) => {
  const NOW = useNow(), area = p.area ?? 0.84, oLa = 1 - lin(NOW, p.sai, p.sai + 0.16);
  const f = p.frases.find((x) => NOW >= x.a && NOW < x.b);
  const col: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: p.w, height: p.h * area, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center" };
  let es: React.ReactNode = null;
  if (f) {
    const e = outC((NOW - f.a) / 0.2), o = 1 - lin(NOW, f.b - 0.12, f.b), am = f.hl !== undefined && NOW >= f.hl;
    const pulso = am ? 1 + 0.1 * Math.sin(Math.PI * clamp((NOW - f.hl!) / 0.35)) : 1;
    es = (
      <div style={{ ...col, opacity: e * o, transform: `scale(${(0.9 + 0.1 * e) * pulso})` }}>
        {f.l.map((s, j) => <div key={j} style={{ fontSize: p.esFs, lineHeight: 1.12, whiteSpace: "nowrap", ...ES(p.esFs), ...(am ? { color: "#ffd84a" } : {}) }}>{s}</div>)}
      </div>
    );
  }
  return (
    <div style={{ width: p.w, height: p.h, position: "relative" }}>
      {oLa > 0 ? (
        <div style={{ ...col, opacity: oLa }}>
          {p.la.map((r, i) => (
            <div key={i} style={{ fontSize: p.laFs * (r.fs ?? 1), lineHeight: p.laLh ?? 1.28, whiteSpace: "nowrap", padding: `0 ${p.laFs * 0.15}px`,
              clipPath: `inset(-30% ${(1 - lin(NOW, r.w[0], r.w[1])) * 100}% -30% 0)`, ...p.laSt }}>{r.t}</div>
          ))}
        </div>
      ) : null}
      {es}
      {p.fonte ? (
        <div style={{ position: "absolute", left: 0, width: p.w, top: p.h * (area + 0.02), textAlign: "center", fontFamily: CINZEL, fontWeight: 700,
          fontSize: p.fonteFs, letterSpacing: "0.05em", whiteSpace: "nowrap", opacity: lin(NOW, p.la[0].w[0], p.la[0].w[0] + 0.4), ...p.fonteSt }}>{p.fonte}</div>
      ) : null}
    </div>
  );
};
// celular deitado na mesa da cozinha (conserto 2): apagado; em `a` acende e vibra até `b` (som phone-buzz em 16,27 s)
const Celular: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), on = NOW >= a, vib = on && NOW < b ? 1 : 0, luz = on ? 0.6 + 0.4 * Math.abs(Math.sin((NOW - a) * 8)) : 0;
  const arco = (lado: "left" | "right"): React.CSSProperties => ({ position: "absolute", top: -h * 0.15, height: h * 1.3, width: w * 0.12, [lado]: -w * 0.2,
    borderRadius: "50%", [lado === "left" ? "borderLeft" : "borderRight"]: `${Math.max(3, h * 0.12)}px solid rgba(255,255,255,.9)`, opacity: 0.45 + 0.55 * Math.abs(Math.sin(NOW * 22)) });
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {on ? <div style={{ position: "absolute", left: -w * 0.45, top: -h * 1.1, width: w * 1.9, height: h * 3.2, borderRadius: "50%",
        background: `radial-gradient(ellipse, rgba(200,232,255,${0.55 * luz}), rgba(200,232,255,0) 68%)` }} /> : null}
      <div style={{ position: "absolute", inset: 0, transform: `translate(${vib * 4 * Math.sin(NOW * 170)}px, ${vib * 1.5 * Math.sin(NOW * 131)}px) rotate(${vib * 2.5 * Math.sin(NOW * 113)}deg)` }}>
        <div style={{ position: "absolute", inset: 0, background: "#141414", borderRadius: `${w * 0.09}px / ${h * 0.32}px`, border: `${Math.max(2, h * 0.07)}px solid #33363a`,
          boxShadow: "0 5px 6px rgba(0,0,0,.55)" }} />
        <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.16, bottom: h * 0.16, borderRadius: `${w * 0.06}px / ${h * 0.22}px`,
          background: on ? `rgba(220,240,255,${0.65 + 0.35 * luz})` : "#1c2128" }} />
      </div>
      {vib ? <><div style={arco("left")} /><div style={arco("right")} /></> : null}
    </div>
  );
};
// boneco existente escurecido em silhueta (conserto 3: quem foge na rua de cinza; quem ficou na porta)
const Silueta: React.FC<{ w: number; h: number; src: string; luz: number }> = ({ w, h, src, luz }) =>
  <Img src={staticFile(`${FRAME.dir}${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: `brightness(${luz}) saturate(0.4)` }} />;
const silueta = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}, luz = 0.12): Layer => {
  const m = DIM[src], hw = (hp * PX * d) / F, ww = (hw * m.w) / m.h, [x, y] = Wp(px, py, d);
  return H((w, h) => <Silueta w={w} h={h} src={src} luz={luz} />, x, y - hw / 2, d, ww, hw, { sharp: false, ...extra });
};
// luz quente de lamparina dentro da porta: a silhueta de quem ficou se lê contra ela
const LuzPuerta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, opacity: 0.85 + 0.1 * Math.sin(NOW * 7) + 0.05 * Math.sin(NOW * 17),
    background: "radial-gradient(ellipse 62% 58% at 50% 62%, rgba(255,178,96,.95), rgba(232,118,46,.5) 55%, rgba(200,80,20,0) 100%)" }} />;
};
// peça (recorte) com uma caixa de texto por cima, na mesma camada: o texto nunca escorrega da peça
const Pieza: React.FC<{ w: number; h: number; img: string; caja: [number, number, number, number]; children: (w: number, h: number) => React.ReactNode }> =
  ({ w, h, img, caja, children }) => (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}${img}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      <div style={{ position: "absolute", left: caja[0] * w, top: caja[1] * h, width: (caja[2] - caja[0]) * w, height: (caja[3] - caja[1]) * h }}>
        {children((caja[2] - caja[0]) * w, (caja[3] - caja[1]) * h)}
      </div>
    </div>
  );
// cartão do nome, colado em quem ele nomeia
export const Nome: React.FC<{ w: number; h: number; nome: string; sub?: string; from: number; to?: number }> = ({ w, h, nome, sub, from, to }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.3), s = to === undefined ? 0 : lin(NOW, to - 0.25, to);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: p * (1 - s) }}>
      <div style={{ transform: `translateY(${(1 - p) * h * 0.25}px)`, background: "rgba(24,15,9,.82)", borderLeft: `${h * 0.07}px solid #d9a441`,
        padding: `${h * 0.06}px ${h * 0.2}px ${h * 0.08}px`, boxShadow: "0 6px 18px rgba(0,0,0,.45)" }}>
        <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: h * (sub ? 0.4 : 0.5), color: "#f6ead2", letterSpacing: h * 0.025, lineHeight: 1.1, whiteSpace: "nowrap" }}>{nome}</div>
        {sub ? <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: h * 0.2, color: "#e0b257", letterSpacing: h * 0.03, lineHeight: 1.2, whiteSpace: "nowrap" }}>{sub}</div> : null}
      </div>
    </div>
  );
};
const nome = (nm: string, sub: string | undefined, from: number, sx: number, sy: number, d: number, c: Cam, extra: Partial<Layer> = {}, Ws = 560, Hs = 120) =>
  htmlS((w, h) => <Nome w={w} h={h} nome={nm} sub={sub} from={from} />, sx, sy, d, Ws, Hs, c, { from, ...extra });
const carimbo = (txt: string, from: number, sx: number, sy: number, d: number, Ws: number, c: Cam, rot = -8) =>
  htmlS((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} />, sx, sy, d, Ws, Ws * 0.34, c, { from });

// l1/l2: outra versão da pergunta (bloco 7: «¿QUEDARSE BAJO TECHO, / O SALIR?»); sem elas, a do bloco 1
export const Pregunta: React.FC<{ w: number; h: number; from: number; l1?: string; l2?: string }> = ({ w, h, from, l1 = "¿POR QUÉ ALGUNOS", l2 = "SE QUEDARON?" }) => {
  const NOW = useNow(), e1 = lin(NOW, from, from + 0.55), e2 = lin(NOW, from + 0.45, from + 1.05);
  const st: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 900, fontSize: h * 0.36, color: "#fff6e6", letterSpacing: h * 0.02, lineHeight: 1.12,
    whiteSpace: "nowrap", textShadow: "0 6px 26px rgba(0,0,0,.9), 0 3px 0 #2a1a10" };
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...st, clipPath: `inset(-30% ${(1 - e1) * 100}% -30% 0)` }}>{l1}</div>
      <div style={{ ...st, color: "#ffb08a", clipPath: `inset(-30% ${(1 - e2) * 100}% -30% 0)` }}>{l2}</div>
    </div>
  );
};
// letras do anúncio achadas na parede em 1756: desbotadas, faltando pedaços
const Achado: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), o = lin(NOW, from, from + 0.8);
  const L = ["IN PRAEDIS IVLIAE SP. F. FELICIS", "LOCANTVR", "BALNEVM VENERIVM ET NONGENTVM TABERNAE PERGVLAE", "CENACVLA",
    "EX IDIBVS AVG. PRIMIS IN IDVS AVG. SEXTAS ANNOS CONTINVOS QVINQVE"];
  const r = (i: number) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
  return (
    <div style={{ width: w, height: h, opacity: o, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      {L.map((s, j) => (
        <div key={j} style={{ ...PINTADO, color: "#8e2a1e", fontSize: h * (j === 1 ? 0.2 : 0.11), lineHeight: 1.25, whiteSpace: "nowrap" }}>
          {s.split("").map((ch, i) => <span key={i} style={{ opacity: r(j * 97 + i) < 0.22 ? 0.08 : 0.45 + 0.4 * r(j * 31 + i) }}>{ch}</span>)}
        </div>
      ))}
    </div>
  );
};
// buraco na parede rachada com a cena seguinte dentro (o mergulho termina nele)
const Buraco: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => {
  const poly = "polygon(6% 3%, 22% 0%, 31% 4%, 47% 1%, 58% 5%, 74% 0%, 94% 4%, 100% 19%, 96% 33%, 100% 52%, 97% 71%, 100% 88%, 92% 100%, 71% 96%, 55% 100%, 38% 97%, 21% 100%, 4% 95%, 0% 77%, 3% 58%, 0% 38%, 4% 20%)";
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -h * 0.05, background: "#1d140c", clipPath: poly }} />
      <Img src={staticFile(`${FRAME.dir}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: poly }} />
    </div>
  );
};
// pintura real (arquivo/) num quadro escuro
export const Pintura: React.FC<{ w: number; h: number; src: string }> = ({ w, h, src }) => (
  <div style={{ width: w, height: h, position: "relative", boxShadow: "0 0 0 10px #2b1d12, 0 0 0 14px #8a6a3a, 0 30px 80px rgba(0,0,0,.8)" }}>
    <Img src={staticFile(`${FRAME.dir}arquivo/${src}.jpg`)} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
  </div>
);
// (staticFile dentro do componente: FRAME.dir só vale depois do setFrame do index)
export const Quadro: React.FC<{ w: number; h: number; src: string }> = ({ w, h, src }) =>
  <Img src={staticFile(`${FRAME.dir}arquivo/${src}.jpg`)} maxRetries={10} style={{ width: w, height: h, display: "block" }} />;
const Cor: React.FC<{ w: number; h: number; c: string }> = ({ w, h, c }) => <div style={{ width: w, height: h, background: c }} />;
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: 0.55 + 0.25 * Math.sin(NOW * 2.3),
    background: "radial-gradient(ellipse, rgba(255,70,20,.85), rgba(200,40,10,.35) 45%, rgba(120,20,0,0) 70%)" }} />;
};
// cinza caindo (três profundidades, paralaxe pela câmera)
const cinza = (n: number, seed: number): Layer[] => Array.from({ length: n }, (_, i) => {
  const r = (j: number) => ((Math.sin((i + seed) * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = [5, 8, 13][i % 3], s = 3 + r(1) * 6, v = 60 + r(2) * 70;
  return { html: <div style={{ width: s * 2, height: s * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,196,190,.95), rgba(170,165,160,0) 70%)" }} />,
    w: s * 2, h: s * 2, d, x: ((r(3) - 0.5) * 2300 * F) / d, y: 0, sharp: false,
    mv: (t: number) => ({ dy: ((((t * v + r(4) * 1400) % 1400) - 700) * 1), dx: Math.sin(t * 0.7 + i) * 30 }) } as Layer;
});
// poeira que cai do telhado no tremor
const poeiraCai = (i: number, a: number): Layer => {
  const r = (j: number) => ((Math.sin(i * 7.31 + j * 3.77) * 43758.5453) % 1 + 1) % 1;
  const d = 9, s = 2 + r(1) * 4, t0 = a + r(2) * 2.2, xw = -900 + r(3) * 700;
  return { html: <div style={{ width: s * 2, height: s * 2, borderRadius: "50%", background: "rgba(214,190,150,.9)" }} />, w: s * 2, h: s * 2, d,
    x: (xw * F) / d, y: (-560 * F) / d, from: t0, to: t0 + 2.4, sharp: true,
    mv: (t: number) => ({ dy: 0.5 * 900 * (t - t0) ** 2 * (F / d), dx: Math.sin((t - t0) * 4 + i) * 8 }) } as Layer;
};

// ---------- texto da época (FATOS.md §1, §3, §5) ----------
export const ANUNCIO: Omit<Fila, "w" | "v">[] = [
  { la: "IN PRAEDIS IULIAE", es: "EN LAS PROPIEDADES" }, { la: "SP. F. FELICIS", es: "DE JULIA FÉLIX" }, { la: "LOCANTUR", es: "SE RENTAN", fs: 1.25 },
  { la: "BALNEUM VENERIUM", es: "UN BAÑO DE LUJO" }, { la: "ET NONGENTUM TABERNAE", es: "TIENDAS" }, { la: "PERGULAE CENACULA", es: "Y DEPARTAMENTOS" },
  { la: "EX IDIBUS AUG. PRIMIS", es: "DESDE ESTE AGOSTO" }, { la: "IN IDUS AUG. SEXTAS", es: "HASTA EL SEXTO AGOSTO" },
  { la: "ANNOS CONTINUOS QUINQUE", es: "CINCO AÑOS SEGUIDOS" },
];
// o anúncio pintado na parede (planos inteiros da fachada); escrito pelo pintor em S7, já pronto depois
const anuncioParede = (o: { marca?: number; quebra?: number; cai?: number; ja?: boolean }, extra: Partial<Layer> = {}) => {
  const W8 = [[25.1, 25.55], [25.55, 25.95], [25.95, 26.35], [26.35, 27.0], [27.25, 27.55], [27.55, 27.85], [27.85, 28.15], [28.15, 28.45], [28.45, 28.8]];
  const filas: Fila[] = ANUNCIO.map((f, i) => ({ la: f.la, fs: f.fs, w: (o.ja ? [0, 0.01] : W8[i]) as [number, number], marca: i === 8 ? o.marca : undefined }));
  return htmlP((w, h) => <Escrito w={w} h={h} filas={filas} y0={0.07} lh={0.105} fs={0.062} la={PINTADO} quebra={o.quebra} cai={o.cai} />, 725, 355, 10, 430, 370, extra);
};

// ---------- planos ----------
const S: Shot[] = [];

// S1 · 0–6,0 · fala 1: a rua ao entardecer treme; o título no quadro 0; Iris passa, firma a jarra e segue
{
  const env = (t: number) => (t < 2.6 ? 1 : 1 - 0.9 * lin(t, 2.6, 4.6)) * (1 - lin(t, 4.6, 5.3));
  const tr = treme(env, 9);
  const px = (t: number) => (t < 1.9 ? 1300 - (220 * t) / 1.9 : t < 3.1 ? 1080 : 1080 - (320 * (t - 3.1)) / 2.9);
  const anda = (t: number) => (t < 1.9 || t > 3.1 ? 1 : 0);
  S.push({ a: 0, b: 6.0, fade: 0, focus: 9,
    cam: [k(0, 0, -20, 0.5), k(2.6, 0, -20, 0.7, "io"), k(4.3, 150, -10, 1.6, "io"), k(6.0, 110, -10, 1.75, "l")],
    layers: [
      ...cen("calle-tarde").map(tr),
      tr(figP("obj-jarra", 300, 585, 13.05, 120, { shadow: false, life: 0, mv: (t) => ({ rot: env(t) * 5 * Math.sin(t * 38) }) })),
      tr(figP("i1-jarra", 1300, 800, 8.72, 440, { flip: true, life: 0.6, mv: (t) => ({ dx: (px(t) - 1300) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 9 * anda(t),
        rot: anda(t) * 1.8 * Math.sin(t * 6.5) + (1 - anda(t)) * env(t) * 2 * Math.sin(t * 20) }) })),
      ...Array.from({ length: 14 }, (_, i) => poeiraCai(i, 0.15)),
    ] }); // o título «POMPEYA · LA ÚLTIMA SEMANA» vai na tela (Sobre): no mundo ele saía pela borda em 3 s
}
// S2 · 6,0–7,85 · fala 2: Plínio escreve à lamparina; manuscrito real no cartão; a câmera acelera para o rolo dele.
// (conserto 1: o corte para o rolo veio para 7,85, no «Hubo», para o latim ficar ≈ 2 s antes da tradução no tempo da voz)
{
  const C: Cam = [370, -60, 4.0];
  S.push({ a: 6.0, b: 7.85, fade: 0, focus: 9.78, atmos: { poeira: 16, seed: 3 },
    cam: [k(6.0, 150, -40, 1.6), k(6.85, 370, -60, 4.0, "o"), k(7.45, 380, -55, 4.1, "l"), k(7.85, 660, 70, 6.6, "i")],
    layers: [
      ...cen("escritorio"),
      figP("pl1-escribe", 1180, 900, 9.78, 600, { life: 0.5 }),
      nome("PLINIO EL JOVEN", "TESTIGO · CARTAS 6.20", 6.3, 420, 650, 9.78, C, {}, 600, 130), // embaixo à esquerda: o cartão do manuscrito fica em cima
    ] });
}
// S3 · 7,85–13,45 · fala 2: o rolo de perto. Um texto por vez: o latim de Plínio se escreve já no corte e fica ≈ 1,7 s;
// some; cada frase em espanhol entra sozinha no tempo da voz (muchos días 9,11 · poco temidos 10,15 · en Campania 11,89)
{
  const C: Cam = [0, 0, 1.0];
  const la = [{ t: "Praecesserat per multos dies", w: [7.88, 8.15] as [number, number] }, { t: "tremor terrae, minus formidolosus", w: [8.15, 8.45] as [number, number] },
    { t: "quia Campaniae solitus.", w: [8.45, 8.65] as [number, number] }];
  const frases: Frase[] = [
    { l: ["Hubo temblores", "durante muchos días,"], a: 9.6, b: 10.45 },
    { l: ["poco temidos", "porque son normales"], a: 10.45, b: 11.88 },
    { l: ["en Campania."], a: 11.88, b: 14 },
  ];
  S.push({ a: 7.85, b: 13.45, fade: 0.2, focus: 5,
    cam: [k(7.85, 0, -30, 0.3), k(8.6, 0, 0, 1.0, "o"), k(13.45, 40, 15, 1.35, "l")],
    layers: [
      plano("escritorio"),
      htmlS((w, h) => <Pieza w={w} h={h} img="obj-rollo" caja={[0.1, 0.06, 0.88, 0.86]}>{(cw, ch) =>
        <Vira w={cw} h={ch} la={la} laSt={TINTA} laFs={60} sai={9.42} frases={frases} esFs={90} fonte="TEXTO REAL · CARTAS 6.20" fonteFs={46}
          fonteSt={{ color: "#5a3a1a" }} />}</Pieza>, 960, 430, 5, 1238, 900, C),
      objS("obj-lucerna", 230, 730, 4, 330, C, { sharp: true }),
    ] });
}
// S4 · 13,45–16,9 · fala 3: corte seco para a cozinha de hoje; a lâmpada balança de verdade (≈ 15°) e ela olha para cima;
// o celular na mesa acende e vibra em 16,27 (som phone-buzz). Conserto 2: antes 7° e o crítico a viu parada.
const balanco = (t: number) => (15 - 4 * lin(t, 13.45, 18.6)) * (1 - lin(t, 18.6, 18.95)) * Math.sin((2 * Math.PI * (t - 13.45)) / 1.6);
const lampada = (): Layer => {
  const L = O("obj-bombilla", -12, -900 + 917 / 2, 11, 917, { sharp: true });
  const r = L.h / 2;
  return { ...L, mv: (t) => { const th = balanco(t), a = (th * Math.PI) / 180; return { rot: th, dx: -r * Math.sin(a), dy: -r * (1 - Math.cos(a)) }; } };
};
{
  const tr = treme(() => 0.35, 5);
  S.push({ a: 13.45, b: 16.9, fade: 0, focus: 6,
    cam: [k(13.45, 100, -60, 0.6), k(15.0, 110, -25, 0.95, "io"), k(16.9, 135, 15, 1.35, "io")],
    layers: [...cen("cocina").map(tr), tr(lampada()), tr(figP("h1-lampara", 1210, 900, 6.0, 520, { life: 0.7 })),
      tr(htmlP((w, h) => <Celular w={w} h={h} a={16.27} b={16.95} />, 760, 652, 5.95, 112, 30))] });
}
// S5 · 16,9–19,6 · fala 3: ela olha o celular; em «deja de ser normal» a lâmpada para; o escuro dura ≤ 0,5 s (Sobre)
S.push({ a: 16.9, b: 19.6, fade: 0.25, focus: 6,
  cam: [k(16.9, 230, -50, 2.3), k(19.6, 250, -40, 2.7, "l")],
  layers: [...cen("cocina"), lampada(), figP("h2-celular", 1210, 900, 6.0, 520, { life: 0.5 })] });
// S6 · 19,6–24,9 · fala 4: Pompeia de dia; Julia chega pela calçada; o nome colado nela
{
  const px = (t: number) => 150 + 370 * outC(lin(t, 19.7, 21.9));
  const anda = (t: number) => (t > 19.7 && t < 21.8 ? 1 : 0);
  const C: Cam = [-260, -40, 2.4];
  S.push({ a: 19.6, b: 24.9, fade: 0, focus: 11.92, atmos: { raios: { x: 0.85, ang: 32, forca: 0.35 } },
    cam: [k(19.6, -80, -60, 1.0), k(21.3, -120, -60, 1.2, "l"), k(22.5, -260, -40, 2.4, "o"), k(24.9, -270, -40, 2.5, "l")],
    layers: [
      ...cen("fachada"),
      figP("j2-mira", 150, 780, 11.92, 400, { flip: true, life: 0.6, mv: (t) => ({ dx: (px(t) - 150) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 8 * anda(t), rot: anda(t) * 1.6 * Math.sin(t * 6.5) }) }),
      nome("JULIA FÉLIX", "PROPIETARIA", 22.86, 1190, 380, 11.92, C),
    ] });
}
// S7 · 24,9–27,2 · fala 5: o pintor pinta o anúncio na parede (cenário inteiro: a letra não escorrega); Julia aponta
S.push({ a: 24.9, b: 27.2, fade: 0.3, focus: 10,
  cam: [k(24.9, -70, -110, 1.3), k(27.2, -30, -170, 2.6, "io")],
  layers: [
    plano("fachada"),
    anuncioParede({}),
    figP("j1-apunta", 380, 790, 10, 420, { life: 0.6 }),
    figP("p1-pinta", 905, 800, 10, 375, { life: 0, mv: (t) => ({ rot: 2.2 * Math.sin(t * 9), dx: Math.min(1, lin(t, 25.1, 27.0)) * 30 - 15 }) }),
  ] });
// S8 · 27,2–34,0 · fala 5: o anúncio de perto. Um texto por vez (conserto 1): o latim termina de se pintar (28,15) e fica até
// 29,1 (≈ 2 s na tela desde o corte); some; a tradução entra uma frase por vez no tempo da voz (baños 28,8 · en renta 30,84 ·
// por cinco años 32,11), «POR CINCO AÑOS SEGUIDOS» em amarelo com pulso em «cinco» (32,37)
{
  const C: Cam = [0, 0, 1.0];
  const W8: [number, number][] = [[25.1, 25.55], [25.55, 25.95], [25.95, 26.35], [26.35, 27.0], [27.25, 27.43], [27.43, 27.61], [27.61, 27.79], [27.79, 27.97], [27.97, 28.15]];
  const la = ANUNCIO.map((f, i) => ({ t: f.la, fs: f.fs, w: W8[i] }));
  const frases: Frase[] = [
    { l: ["UN BAÑO DE LUJO,", "TIENDAS", "Y DEPARTAMENTOS"], a: 29.28, b: 30.82 },
    { l: ["SE RENTAN", "EN LAS PROPIEDADES", "DE JULIA FÉLIX"], a: 30.82, b: 32.08 },
    { l: ["POR CINCO AÑOS", "SEGUIDOS"], a: 32.08, b: 35, hl: 32.37 },
  ];
  S.push({ a: 27.2, b: 34.0, fade: 0.25, focus: 5,
    cam: [k(27.2, 0, -40, 0.8), k(28.0, 0, -20, 1.0, "o"), k(34.0, 0, 0, 1.12, "l")],
    layers: [
      plano("fachada"),
      htmlS((w, h) => <Pieza w={w} h={h} img="obj-panel-cal" caja={[0.07, 0.09, 0.93, 0.89]}>{(cw, ch) =>
        <Vira w={cw} h={ch} la={la} laSt={PINTADO} laFs={43} laLh={1.16} sai={29.1} frases={frases} esFs={78} area={0.86} fonte="TEXTO REAL · CIL IV 1136" fonteFs={46}
          fonteSt={{ color: "#6b4a2a" }} />}</Pieza>, 960, 425, 5, 1188, 960, C),
    ] });
}
// S9 · 34,0–37,2 · fala 6: «5 AÑOS» na parede; a câmera recua e acha Julia pensativa na calçada
{
  // conserto 1: o anúncio inteiro no quadro (antes a câmera colada na última linha cortava o topo em 34–36 s)
  const C: Cam = [-59, -153, 3.4];
  S.push({ a: 34.0, b: 37.2, fade: 0.25, focus: 10,
    cam: [k(34.0, -59, -153, 3.4), k(34.9, -59, -150, 3.45, "l"), k(37.2, -90, -40, 1.6, "io")],
    layers: [
      plano("fachada"),
      anuncioParede({ ja: true, marca: 34.2 }),
      carimbo("5 AÑOS", 34.1, 1575, 600, 10, 400, C, -7),
      figP("j3-perfil", 150, 790, 10, 420, { life: 0.6, mv: (t) => ({ dx: 230 * outC(lin(t, 35.0, 36.6)) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 7 * (t > 35.0 && t < 36.5 ? 1 : 0) }) }),
    ] });
}
// S10 · 37,2–42,33 · fala 6–7: a mesma fachada rachada pelo terremoto de 62 (corte seco no impacto); o anúncio cai
// («ya no existe»), abre-se um buraco na rachadura e a câmera mergulha nele até a escavação de 1756
{
  const C: Cam = [-80, -40, 1.8];
  const env = (t: number) => 1 - lin(t, 37.2, 38.8);
  const tr = treme(env, 7);
  const alvo = Wp(700, 300, 10);
  S.push({ a: 37.2, b: 42.33, fade: 0, focus: 10, hits: [37.2],
    cam: [k(37.2, -90, -40, 1.6), k(40.6, -80, -40, 1.8, "l"), ...mergulho(40.6, 42.33 - 1 / FPS, [-80, -40], 1.8, alvo, 10, 210, 10)],
    layers: [
      ...[plano("fachada-rota"), anuncioParede({ ja: true, quebra: 37.2, cai: 39.75 })].map(tr),
      tr(figP("j3-perfil", 380, 790, 10, 420, { life: 0.6, to: 41.0, mv: (t) => ({ o: 1 - lin(t, 40.6, 41.0) }) })),
      { ...carimbo("TERREMOTO DEL AÑO 62", 37.85, 1400, 740, 10, 400, C, -6), to: 40.6 },
      portalL((w, h) => <Buraco w={w} h={h} bg="cen-excavacion" />, alvo[0], alvo[1], 10, 210, { from: 40.85, mv: (t) => ({ s: outC(lin(t, 40.85, 41.35)) }) }),
    ] });
}
// S11 · 42,33–45,55 · fala 7: escavação de 1756 à noite; as letras achadas na parede; o copista copia
{
  // conserto 3: a câmera nunca para (sai do mergulho ainda andando) e o copista age: escreve, ergue os olhos para a parede
  // em «alguien» (43,2–44,0) e volta a escrever em «copió»
  const C: Cam = [220, 90, 1.9];
  const olha = (t: number) => lin(t, 43.15, 43.45) * (1 - lin(t, 43.9, 44.2));
  const mvCp = (t: number) => { const u = olha(t), e = 1 - u; return { rot: -4 * u + e * 1.3 * Math.sin(t * 16), dy: -12 * u + e * 3 * Math.abs(Math.sin(t * 16)) }; };
  S.push({ a: 42.33, b: 45.55, fade: 0, focus: 9.88, atmos: { poeira: 14, seed: 7 },
    cam: [k(42.33, 0, 0, 0), k(44.3, 200, 80, 1.75, "o"), k(45.2, 245, 100, 2.15, "l"), k(45.55, 300, 170, 3.4, "i")],
    layers: [
      ...nitido(cen("excavacion")),
      htmlP((w, h) => <Achado w={w} h={h} from={42.45} />, 770, 515, 12.29, 700, 190),
      figP("cp1-copia", 1000, 880, 9.88, 400, { life: 0.5, mv: mvCp }),
      nome("UN COPISTA", "AÑO 1756", 43.4, 1360, 330, 9.88, C),
    ] });
}
// S12 · 45,55–48,4 · fala 7: a cópia de 1756 na folha, letra de pena; carimbo «1756»
{
  const C: Cam = [0, 0, 1.0];
  const filas: Fila[] = ANUNCIO.map((f, i) => ({ la: f.la, fs: f.fs, w: [45.7 + i * 0.17, 45.95 + i * 0.17] as [number, number] }));
  // selo de prova em duas linhas grandes (conserto 3: ≥ 28 px de letra na TV)
  S.push({ a: 45.55, b: 48.4, fade: 0.2, focus: 5, atmos: { poeira: 10, seed: 9 },
    cam: [k(45.55, -60, -40, 0.5), k(46.3, -20, -10, 1.0, "o"), k(48.4, 10, 0, 1.2, "l")],
    layers: [
      plano("excavacion"),
      htmlS((w, h) => <Pieza w={w} h={h} img="obj-papel-1756" caja={[0.08, 0.07, 0.92, 0.82]}>{(cw, ch) =>
        <Escrito w={cw} h={ch} filas={filas} y0={0.06} lh={0.083} fs={0.058} la={PENA} fonte={"TEXTO REAL\nCOPIADO EN 1756"} fy={0.8}
          fonteSt={{ color: "#4a3420", fontSize: ch * 0.068, whiteSpace: "pre", lineHeight: 1.12 }} />}</Pieza>, 760, 445, 5, 655, 840, C),
      carimbo("1756", 47.48, 1390, 470, 4.8, 560, C, -10),
    ] });
}
// S13 · 48,4–55,6 · fala 8: «Pompeya» de Bakałowicz (1885), um rapaz escrevendo na parede → a câmera entra pela fonte e a
// pintura vira o nosso desenho da mesma esquina (casa pela carranca da fonte) → Julia na esquina, com o nome
{
  const C: Cam = [-205, 118, 2.7];
  const pj = (t: number) => 380 + 180 * outC(lin(t, 52.3, 53.7)), aj = (t: number) => (t > 52.3 && t < 53.6 ? 1 : 0);
  const some = (t: number) => ({ o: 1 - lin(t, 50.95, 51.65) });
  S.push({ a: 48.4, b: 55.6, fade: 0.45, focus: 10,
    cam: [k(48.4, 180, -200, -9.2), k(49.6, 180, -195, -8.6, "l"), k(50.95, 190, 370, 4.0, "io"), k(52.2, 180, 350, 4.2, "l"),
      k(53.5, -200, 120, 2.6, "io"), k(55.6, -210, 115, 2.75, "l")],
    layers: [
      plano("esquina"),
      H((w, h) => <Cor w={w} h={h} c="#120c08" />, 0, 0, 10, 4000, 2300, { to: 51.7, mv: some }),
      H((w, h) => <Pintura w={w} h={h} src="bakalowicz-1885" />, 180.4, -200.3, 10, 1918 * (1200 / 1976), 1918, { to: 51.7, mv: some }),
      figP("j2-mira", 380, 880, 10, 430, { from: 52.2, flip: true, life: 0.6, mv: (t) => ({ dx: (pj(t) - 380) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 8 * aj(t), rot: aj(t) * 1.6 * Math.sin(t * 6.5) }) }),
      nome("JULIA FÉLIX", undefined, 54.91, 1230, 330, 10, C, {}, 480, 100),
    ] });
}
// S14 · 55,6–57,4 · fala 8: Successus no tear, apaixonado
{
  const C: Cam = [300, 60, 2.6];
  S.push({ a: 55.6, b: 57.4, fade: 0.3, focus: 13.05, atmos: { poeira: 16, raios: { x: 0.62, ang: 24, forca: 0.4 }, seed: 11 },
    cam: [k(55.6, 200, -10, 1.6), k(57.4, 300, 60, 2.6, "io")],
    layers: [...cen("tejeduria"), figP("s1-telar", 1100, 860, 13.05, 420, { life: 0.6 }), nome("SUCCESSUS", "TEJEDOR", 55.67, 1300, 250, 13.05, C)] });
}
// S15 · 57,4–60,3 · fala 8: a taberna; Iris passa com a jarra; o grafite real na parede junto à escada vira espanhol
{
  const C: Cam = [-150, 100, 1.1];
  const px = (t: number) => 1120 - 260 * lin(t, 57.5, 59.9);
  const mvI = (t: number) => ({ dx: (px(t) - 1120) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 9, rot: 1.6 * Math.sin(t * 6.5) });
  const filas: Fila[] = [
    { la: "DIXI, SCRIPSI:", es: "LO DIJE, LO ESCRIBÍ:", w: [57.55, 57.95], v: 58.95 },
    { la: "AMAS HIREDEM", es: "AMAS A IRIS,", w: [57.95, 58.3], v: 59.15 },
    { la: "QUAE TE NON CURAT", es: "QUE NO TE HACE CASO", w: [58.3, 58.75], v: 59.35 },
  ];
  S.push({ a: 57.4, b: 60.3, fade: 0.3, focus: 12.11, atmos: { poeira: 12, seed: 13 },
    cam: [k(57.4, -150, 100, 1.0), k(60.3, -140, 95, 1.3, "l")],
    layers: [
      ...cen("taberna"),
      htmlP((w, h) => <Escrito w={w} h={h} filas={filas} y0={0.2} lh={0.25} fs={0.1} esK={1.05} la={RISCO} fonte={"GRAFITI REAL\nCIL IV 8258–8259"} fy={0.8}
        fonteSt={{ color: "#3e3026", fontSize: h * 0.105, whiteSpace: "pre", lineHeight: 1.1 }} />, 545, 330, 32.59, 350, 270),
      figP("i1-jarra", 1120, 900, 12.11, 520, { flip: true, life: 0.5, mv: mvI }),
      nome("IRIS", "ESCLAVA", 57.96, 1640, 220, 12.11, C, { mv: mvI }, 340, 110),
    ] });
}
// S16 · 60,3–64,0 · fala 8: Cecílio, o banqueiro, escreve nas tábuas enceradas; aquarela real do lararium dele no cartão
{
  // conserto 3: a câmera anda o plano inteiro; Cecílio entra andando com as tábuas, para e escreve, e firma o recibo
  // em «recibo» (62,56)
  const C: Cam = [290, 90, 2.5];
  const pc = (t: number) => 1100 - 150 * outC(lin(t, 60.1, 61.5)), ac = (t: number) => (t < 61.4 ? 1 : 0);
  const mvC = (t: number) => {
    const esc = t > 61.6 ? 1 : 0, firma = lin(t, 62.5, 62.62) * (1 - lin(t, 62.75, 63.0));
    return { dx: (pc(t) - 1000) * PX, dy: -Math.abs(Math.sin(t * 6.5)) * 8 * ac(t) + 6 * firma, rot: ac(t) * 1.5 * Math.sin(t * 6.5) + esc * (1 - firma) * 1.1 * Math.sin(t * 15) + 3 * firma };
  };
  S.push({ a: 60.3, b: 64.0, fade: 0.3, focus: 15.76, atmos: { poeira: 14, seed: 17 },
    cam: [k(60.3, 150, 30, 1.0), k(64.0, 290, 95, 2.6, "l")], // no limite da fatia da frente (beirada direita), sem passar
    layers: [
      ...cen("lararium"),
      figP("c1-tablillas", 1000, 880, 15.76, 470, { life: 0.5, mv: mvC }),
      nome("CECILIO", "BANQUERO", 60.35, 720, 300, 15.76, C, { mv: (t) => ({ dx: (pc(t) - 1000) * PX }) }),
    ] });
}
// S17 · 64,0–67,02 · fala 9: «El último día de Pompeya» (Briulov, 1833) em tela cheia → vira o nosso desenho da mesma rua
// (casa pelo vulcão e pela rua) e a câmera entra nele com profundidade
S.push({ a: 64.0, b: 67.02, fade: 0.45, focus: 12, atmos: { poeira: 22, seed: 19 },
  cam: [k(64.0, 0, 0, 0), k(65.9, 10, -5, 0.35, "l"), k(67.02, 200, -40, 2.4, "io")],
  layers: [
    ...cen("bryullov"),
    H((w, h) => <Quadro w={w} h={h} src="bryullov-1833" />,
      0, 0, 10, 2100, 1474, { to: 66.0, mv: (t) => ({ o: 1 - lin(t, 65.2, 65.95) }) }),
  ] });
// S18 · 67,02–70,6 · fala 9–10: impacto em «destruida» → a rua da fala 1 na manhã depois, sob a cinza
const brilho = () => htmlP((w, h) => <Brilho w={w} h={h} />, 900, 330, 40, 420, 170);
// conserto 3: a câmera avança rua adentro e alguém atravessa a cinza com a trouxa no ombro (Iris em silhueta, anônima)
{
  const px = (t: number) => 940 - 330 * lin(t, 67.1, 70.6);
  S.push({ a: 67.02, b: 70.6, fade: 0, focus: 9, hits: [67.02],
    cam: [k(67.02, 0, -20, 0.5), k(70.6, 90, -45, 2.4, "l")],
    layers: [...cen("calle-ceniza"), brilho(), ...cinza(36, 1),
      silueta("i1-jarra", 940, 650, 12.67, 230, { flip: true, mv: (t) => ({ dx: (px(t) - 940) * PX, dy: -Math.abs(Math.sin(t * 5.5)) * 7, rot: 1.6 * Math.sin(t * 5.5) }) }, 0.14)] });
}
// S19 · 70,6–72,54 · fala 10: «si la tierra avisó durante días» — Julia diante do anúncio, um tremor leve
{
  const tr = treme((t) => 0.5 * (1 - lin(t, 71.8, 72.5)), 6);
  S.push({ a: 70.6, b: 72.54, fade: 0.4, focus: 10,
    cam: [k(70.6, -120, -90, 1.2), k(72.54, -110, -100, 1.4, "l")], // o anúncio inteiro no quadro (conserto 1)
    layers: [...[plano("fachada"), anuncioParede({ ja: true })].map(tr), tr(figP("j3-perfil", 380, 790, 10, 420, { life: 0.6 }))] });
}
// S20 · 72,54–75,57 · fala 10: a rua sob a cinza, a pergunta grande (escrita até 73,6; parada < 2 s, a câmera segue)
{
  const C: Cam = [0, -20, 0.5];
  S.push({ a: 72.54, b: 75.57, fade: 0, focus: 9,
    cam: [k(72.54, 0, -20, 0.5), k(75.57, 0, -30, 1.0, "l")],
    layers: [...cen("calle-ceniza"), brilho(), ...cinza(36, 1),
      // conserto 3: quem ficou — figura pequena, de pé e imóvel na porta à direita, contra a luz de uma lamparina lá dentro
      htmlP((w, h) => <LuzPuerta w={w} h={h} />, 1261, 447, 18.7, 92, 204, { sharp: false }),
      silueta("j2-mira", 1262, 541, 18.6, 152, {}, 0.1),
      htmlS((w, h) => <Pregunta w={w} h={h} from={72.54} />, 960, 330, 5.5, 1500, 360, C)] });
}
export const SHOTS = S;

// ---------- cartões de prova real (evidencias.tsx) ----------
export const CARDS: Card[] = [
  // conserto 3: cartões ≈ 1,75× (letra do título ≥ 28 px na TV); o do manuscrito entra sob a poeira e sai no corte para o rolo
  { src: "plinio-vat-lat-1777", a: 6.1, b: 7.85, w: 420, titulo: "MANUSCRITO REAL · SIGLO XIV", sub: "Vat. lat. 1777", rot: -2, k: 1.75, lado: "e" },
  { src: "bazzani-lararium", a: 61.0, b: 63.9, w: 270, titulo: "ACUARELA REAL · SIGLO XIX", sub: "Lararium de Cecilio", rot: -2, k: 1.75 },
];

// ---------- por cima do filme (tela): título, selo das pinturas, poeira do corte da fala 1→2, escuro da fala 3 ----------
// Conserto 17/12: o título é «POMPEYA · LA ÚLTIMA SEMANA» (o nome do vídeo), em tela, tremendo junto com a rua e sem sair
// pela borda; a poeira some até 6,3 s; o escuro de «deja de ser normal» dura 0,5 s; selos com letra ≥ 28 px.
export type Selo = { a: number; b: number; titulo: string; sub?: string };
export const SELOS: Selo[] = [
  { a: 48.6, b: 50.9, titulo: "PINTURA REAL · 1885", sub: "Stefan Bakałowicz, «Pompeya»" },
  { a: 64.1, b: 65.95, titulo: "PINTURA REAL · 1833", sub: "Karl Briulov, «El último día de Pompeya»" },
];
// carimbo em tela (no mundo ele ficava atrás do altar da frente ou corria pela paralaxe com a câmera andando)
const CARIMBOS = [{ txt: "TABLILLAS · AÑOS 15–62", a: 62.4, b: 64.0, x: 500, y: 640, w: 300, rot: -6 }];
// escuro de «deja de ser normal» (≤ 0,5 s até o preto, volta no corte)
export const escuroAt = (t: number) => (t < 19.2 ? 0 : t < 19.6 ? lin(t, 19.2, 19.35) : 1 - lin(t, 19.6, 19.7));
// título do vídeo; k = escala, treme = acompanha o tremor da rua desenhada (a versão realista não treme: o clipe já treme)
export const Titulo: React.FC<{ t: number; left: number; top: number; k?: number; treme?: boolean }> = ({ t, left, top, k = 1, treme = true }) => {
  const tit = 1 - lin(t, 3.4, 4.0), env = treme ? (t < 2.6 ? 1 : 1 - 0.9 * lin(t, 2.6, 4.6)) : 0;
  const sombra = "0 6px 26px rgba(0,0,0,.8), 0 3px 0 #3a2210";
  if (tit <= 0) return null;
  return (
    <div style={{ position: "absolute", left, top, opacity: tit, transform: `translate(${env * 11 * ruido(t, 1)}px, ${env * 8 * ruido(t, 4)}px)` }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 150 * k, color: "#fff4dc", letterSpacing: 10 * k, lineHeight: 1, textShadow: sombra }}>POMPEYA</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 58 * k, color: "#ffd27a", letterSpacing: 12 * k, marginTop: 14 * k, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.85), 0 2px 0 #3a2210" }}>LA ÚLTIMA SEMANA</div>
    </div>
  );
};
// selo «PINTURA REAL» no canto de cima à esquerda
export const SeloTela: React.FC<{ s: Selo; t: number }> = ({ s, t }) => {
  const p = outC((t - s.a) / 0.3), q = lin(t, s.b - 0.3, s.b);
  return (
    <div style={{ position: "absolute", left: 64, top: 56, opacity: p * (1 - q), transform: `translateX(${(1 - p) * -60}px) rotate(-1.5deg)`,
      background: "#f3eee2", padding: "18px 30px 16px", boxShadow: "0 14px 30px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 50, color: "#2a2018", letterSpacing: 1 }}>{s.titulo}</div>
      {s.sub ? <div style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: 32, color: "#4a3d30", marginTop: 6 }}>{s.sub}</div> : null}
    </div>
  );
};
export const Sobre: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const po = clamp((t - 5.7) / 0.25) * (1 - lin(t, 6.0, 6.3));
  const escuro = escuroAt(t);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Titulo t={t} left={96} top={250} />
      {po > 0 ? (
        <AbsoluteFill style={{ opacity: po }}>
          <AbsoluteFill style={{ background: "rgba(150,118,84,.7)" }} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const r = 420 + 90 * (i % 3), cx = 960 + 700 * Math.cos(i * 0.8 + t * 0.6), cy = 540 + 380 * Math.sin(i * 1.3 + t * 0.5);
            return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(230,210,175,.9), rgba(160,130,95,0) 70%)", filter: "blur(20px)" }} />;
          })}
        </AbsoluteFill>
      ) : null}
      {escuro > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: escuro }} /> : null}
      {CARIMBOS.filter((c) => t >= c.a && t < c.b).map((c) => (
        <div key={c.txt} style={{ position: "absolute", left: c.x - c.w / 2, top: c.y - c.w * 0.17, opacity: 1 - lin(t, c.b - 0.22, c.b) }}>
          <Stamp txt={c.txt} from={c.a} rot={c.rot} w={c.w} h={c.w * 0.34} />
        </div>
      ))}
      {SELOS.filter((s) => t >= s.a && t < s.b).map((s) => <SeloTela key={s.titulo} s={s} t={t} />)}
    </AbsoluteFill>
  );
};
