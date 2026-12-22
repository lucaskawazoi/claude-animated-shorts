// ECS10: o que os quatro capítulos usam em comum — cenas, portais, letra à mão, balões de conversa, fios de tinta, carimbos.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "./motor";
import { F, clamp, mergulhoJanela, outC } from "../vertical/kit";
import { cena, fatias, Janela, lin, nitido, pxc, useNow, vida, Wc } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { Hc, KV, L, mvs, PecaImg } from "./pecas";
import { ptJ } from "./tinta";
import type { Cam, Pc } from "./pecas";
import { OURO, TINTA, VERDE } from "./tempos";
import PROF from "./prof.json";

// ---------- cenas ----------
// profundidades = prof.json (as fatias de fatiar-profundidade.py). As duas fatias da frente ficam na MESMA profundidade CH:
// o chão e quem pisa nele andam juntos com qualquer câmera (com a da frente a 6,0 o pé escorregava).
export const CH = 9;
export const CEN = (nome: string): Cena => {
  const ds = (PROF as Record<string, number[]>)[nome];
  return cena(nome, ds.map((d, i) => (i >= 3 ? CH : Math.max(d, CH + 1.5))), 1024, 1536);
};
export const D = CH - 0.06;   // quem pisa no chão
export const DF = CH - 0.3;   // mesa e o que fica à frente de quem pisa

export const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
export const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
export const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

// ---------- portal redondo ----------
export type Port = { layer: Layer; alvo: V2; hp: number; d: number };
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
export const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode, sepia?: [number, number]): Port => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  return { layer: { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} sepia={sepia} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 }, alvo: [xw, yw], hp, d };
};
export const mergulho = (t0: number, t1: number, de: Cam, P: Pick<Port, "alvo" | "hp" | "d">): Key[] =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];

// ---------- chão ----------
export const Sombra: React.FC<{ w: number; h: number; f?: number }> = ({ w, h, f = 0.5 }) =>
  <div style={{ width: w, height: h, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(20,10,5,${f}), rgba(20,10,5,0) 70%)` }} />;
export const sombra = (c: Cena, [px, py]: V2, w: number, extra: Partial<Layer> = {}, f = 0.55) =>
  Hc(c, (a, b) => <Sombra w={a} h={b} f={f} />, [px, py], CH - 0.02, w, w * 0.16, extra);

// ---------- movimento ----------
// alterna desenhos: [segundo, desenho] vira swap do motor
export const troca = (...xs: [number, string][]): [number, string][] => xs.map(([t, s]) => [t, s + ".png"]);
export const some = (t0: number, dur = 0.25) => (t: number): Mv => ({ o: 1 - clamp((t - t0) / dur) });
export const treme = (t0: number, dur: number, a: number) => (t: number): Mv => {
  const k = t < t0 || t > t0 + dur ? 0 : 1 - (t - t0) / dur; return { dx: a * k * Math.sin(t * 70), dy: a * 0.5 * k * Math.sin(t * 53) };
};
export const cai = (t0: number, dur: number, alto: number) => (t: number): Mv => { // cai do alto e quica uma vez
  const p = lin(t, t0, t0 + dur), y = p < 0.7 ? (p / 0.7) ** 2 : 1 - 0.08 * Math.sin(((p - 0.7) / 0.3) * Math.PI);
  return { dy: -(1 - y) * alto, o: t < t0 ? 0 : 1 };
};

// ---------- papel e letra à mão ----------
// folha de carta: papel envelhecido, dobras e manchas. Tudo em px da camada.
export const Folha: React.FC<{ w: number; h: number; children?: React.ReactNode }> = ({ w, h, children }) => (
  <div style={{ width: w, height: h, position: "relative", borderRadius: w * 0.008, overflow: "hidden", background: "#efe2c2",
    boxShadow: `0 ${w * 0.02}px ${w * 0.05}px rgba(0,0,0,.55), inset 0 0 ${w * 0.12}px rgba(140,95,40,.38)` }}>
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 82% 12%, rgba(150,100,40,.22), rgba(150,100,40,0) 22%), radial-gradient(circle at 12% 88%, rgba(150,100,40,.25), rgba(150,100,40,0) 26%),
      linear-gradient(0deg, rgba(120,80,30,0) 32.6%, rgba(120,80,30,.26) 33.1%, rgba(255,250,230,.45) 33.5%, rgba(255,250,230,0) 34.4%),
      linear-gradient(0deg, rgba(120,80,30,0) 65.8%, rgba(120,80,30,.26) 66.3%, rgba(255,250,230,.45) 66.7%, rgba(255,250,230,0) 67.6%)` }} />
    {children}
  </div>
);
// a frase se escreve da esquerda para a direita entre t0 e t1; com pena = a mão acompanha a ponta (tamanho em px)
export type Linha = { txt: string; t0: number; t1: number; x: number; y: number; fs: number; cor?: string; rot?: number; pena?: number };
export const PONTA: V2 = [0.01, 0.02]; // ponta da pena em mano-pluma (fração da imagem)
export const Letra: React.FC<Linha> = ({ txt, t0, t1, x, y, fs, cor = TINTA, rot = -2, pena }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), o = pena ? clamp((NOW - t0 + 0.12) / 0.1) * (1 - clamp((NOW - t1) / 0.12)) : 0;
  const sobe = 1 - outC(clamp((NOW - t0 + 0.25) / 0.25)) + clamp((NOW - t1 - 0.05) / 0.25);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, transformOrigin: "0 50%", whiteSpace: "nowrap", fontFamily: "Caveat", fontWeight: 700, fontSize: fs, lineHeight: 1, color: cor }}>
      <span style={{ display: "inline-block", clipPath: `inset(-30% ${(100 - 106 * p).toFixed(2)}% -30% -6%)` }}>{txt}</span>
      {o > 0 ? <Img src={img("mano-pluma")} maxRetries={10} style={{ position: "absolute", height: pena, opacity: o,
        left: `${p * 100}%`, top: fs * (0.72 - 0.34 * Math.abs(Math.sin(NOW * 23)) * (p > 0 && p < 1 ? 1 : 0)) + sobe * pena! * 0.3, transform: `translate(-${PONTA[0] * 100}%, -${PONTA[1] * 100}%)` }} /> : null}
    </div>
  );
};

// ---------- conversa de hoje ----------
// balão do telefone; dig = [de, até] mostra os três pontinhos antes de virar texto. lado e = recebido, d = enviado
export const Balao: React.FC<{ w: number; h: number; txt: string; t0: number; dig?: number; lado?: "e" | "d"; fs?: number }> = ({ w, h, txt, t0, dig = 0, lado = "e", fs }) => {
  const NOW = useNow(), a = t0 - dig, k = 0.5 + 0.5 * outC(clamp((NOW - a) / 0.18)), esc = NOW < t0, f = fs ?? h * 0.4;
  const pop = esc ? 1 : 1 + 0.07 * (1 - clamp((NOW - t0) / 0.16));
  return (
    <div style={{ width: w, height: h, opacity: NOW < a ? 0 : 1, transform: `scale(${k * pop})`, transformOrigin: lado === "e" ? "0 100%" : "100% 100%", display: "flex", justifyContent: lado === "e" ? "flex-start" : "flex-end", alignItems: "flex-end" }}>
      <div style={{ position: "relative", flexShrink: 0, background: lado === "e" ? "#ddd6f6" : "#d6f5c6", borderRadius: h * 0.3, padding: `${h * 0.16}px ${h * 0.3}px ${h * 0.1}px`, minWidth: h * 1.2, boxShadow: `0 ${h * 0.05}px ${h * 0.14}px rgba(0,0,0,.45)`,
        fontFamily: "Baloo", fontWeight: 800, fontSize: f, lineHeight: 1.1, color: "#1b1d2a", whiteSpace: "pre", textAlign: "left" }}>
        <div style={{ position: "absolute", bottom: 0, [lado === "e" ? "left" : "right"]: -h * 0.09, width: h * 0.34, height: h * 0.34, background: lado === "e" ? "#ddd6f6" : "#d6f5c6",
          clipPath: lado === "e" ? "polygon(0 100%, 100% 0, 100% 100%)" : "polygon(0 0, 100% 100%, 0 100%)" }} />
        {esc ? <span style={{ display: "inline-flex", gap: f * 0.22, padding: `${f * 0.3}px 0 ${f * 0.36}px` }}>{[0, 1, 2].map((i) =>
          <span key={i} style={{ width: f * 0.34, height: f * 0.34, borderRadius: "50%", background: "#8b8fa3", transform: `translateY(${-f * 0.2 * Math.max(0, Math.sin(NOW * 9 - i * 0.9))}px)` }} />)}</span> : txt}
      </div>
    </div>
  );
};

// ---------- fios de tinta ----------
// n fios que saem da caixa A, dançam e entram em B (frações do svg w×h), entre t0 e t1; cada fio é um traço que corre
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
export const Hilos: React.FC<{ w: number; h: number; de: [number, number, number, number]; para: [number, number, number, number]; t0: number; t1: number; n?: number; cor?: string }> = ({ w, h, de, para, t0, t1, n = 46, cor = TINTA }) => {
  const NOW = useNow();
  if (NOW < t0 || NOW > t1 + 0.05) return null;
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = t0 + r01(i, 1) * 0.35 * (t1 - t0), p = lin(NOW, a, t1 - r01(i, 2) * 0.15 * (t1 - t0)); if (p <= 0 || p >= 1) return null;
        const x0 = (de[0] + de[2] * r01(i, 3)) * w, y0 = (de[1] + de[3] * r01(i, 4)) * h, x1 = (para[0] + para[2] * r01(i, 5)) * w, y1 = (para[1] + para[3] * r01(i, 6)) * h;
        const mx = (x0 + x1) / 2 + (r01(i, 7) - 0.5) * w * 0.5, my = Math.min(y0, y1) - r01(i, 8) * h * 0.22, e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2;
        return <path key={i} d={`M ${x0} ${y0} C ${x0 + (r01(i, 9) - 0.5) * w * 0.4} ${y0 - h * 0.12}, ${mx} ${my}, ${x1} ${y1}`} fill="none" stroke={cor} strokeWidth={2.5 + 3.5 * r01(i, 10)} strokeLinecap="round"
          pathLength={1} strokeDasharray="0.16 2" strokeDashoffset={0.16 - e * 1.16} opacity={0.92} />;
      })}
    </svg>
  );
};

// ---------- carimbo e etiquetas ----------
export const Sello: React.FC<{ w: number; h: number; txt: string; from: number; cor?: string; rot?: number; mult?: boolean }> = ({ w, h, txt, from, cor = VERDE, rot = -8, mult }) => {
  const NOW = useNow(), k = 1 + 1.4 * (1 - outC((NOW - from) / 0.12)), fs = h * 0.6;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < from ? 0 : 1 }}>
      <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1, color: cor, border: `${fs * 0.11}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.16}px ${fs * 0.24}px ${fs * 0.02}px`, background: mult ? undefined : "rgba(250,244,230,.93)",
        mixBlendMode: mult ? "multiply" : undefined, transform: `rotate(${rot}deg) scale(${k})`, whiteSpace: "nowrap", letterSpacing: fs * 0.03, boxShadow: mult ? undefined : `0 ${fs * 0.08}px ${fs * 0.2}px rgba(0,0,0,.4)` }}>{txt}</div>
    </div>
  );
};
// faixa com nome (quem é, onde é)
export const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < from ? 0 : 1 }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.05}px solid ${OURO}`, borderRadius: h * 0.16, padding: `${h * 0.05}px ${h * 0.28}px 0`,
        fontFamily: "Baloo", fontWeight: 800, fontSize: h * fs, lineHeight: 1.25, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.015 }}>{t}</div>
    </div>
  );
};

// ---------- atalhos de montagem ----------
// cenário com fonte; macio = com desfoque de profundidade (planos que não começam num portal)
// mapa e tampo de mesa são superfícies planas: uma folha só (fatiados por profundidade, a emenda vira uma faixa escura)
const PLANO: Record<string, number> = { "cen-mapa": CH - 0.34, "cen-tela": CH - 0.28, "cen-castillo": CH };
export const fundo = (c: Cena, macio = false): Layer[] => PLANO[c.nome]
  ? [FONTES, Hc(c, (a, b) => <Img src={img(`${c.nome}.jpg`)} maxRetries={10} style={{ width: a, height: b, display: "block" }} />, [c.W / 2, c.H / 2], PLANO[c.nome], c.W, c.H, { life: 0, shadow: false })]
  : [FONTES, ...(macio ? fatias(c) : nitido(fatias(c)))];
// gente num plano que começa num portal ou numa varredura: a respiração entra devagar depois do corte; sombra larga no pé
export const Gv = (c: Cena, p: Pc, cut: number, k: number, extra: Partial<Layer> = {}): Layer => {
  const { mv, ...r } = extra;
  return L(c, { ...p, base: true }, { life: 0, shadow: true, mv: mvs(vida(cut, k), mv), ...r });
};
// as mesmas peças desenhadas dentro do portal
export const Dentro: React.FC<{ ps: Pc[] }> = ({ ps }) => <>{ps.map((p, i) => <PecaImg key={i} p={p} />)}</>;
// pé da menina de tinta (ou do filho de pixel) para que o ponto (fx, fy) do desenho caia em `alvo`
export const peDe = (nome: string, alvo: V2, ph: number, fx: number, fy: number, flip?: boolean): V2 => {
  const [x, y] = ptJ(nome, [0, 0], ph, fx, fy, flip); return [alvo[0] - x, alvo[1] - y];
};
// só entre a e b (o quadro b já é do desenho seguinte)
export const vis = (a: number, b: number): Partial<Layer> => ({ from: a, to: b - 1 / 60 });
