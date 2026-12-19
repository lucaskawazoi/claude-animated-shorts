// ECS8: cópia sem mudança das peças do ECS7.
// ECS7: cópia sem mudança. Peças comuns do ECS6 «El Turco» (cópia de ../ecs5/pecas.tsx, sem mudança) (Short em pé): cenas, peça na coordenada da pintura, câmera que
// enquadra um ponto da pintura, portal (Janela) pendurado na cena, e os componentes em HTML (contador, calendário, placa,
// brilho, marcas). As posições são em px da pintura 1024×1536 de cada cena: a mesma conta serve à camada do plano e ao
// desenho dentro do portal que leva a ela, e a costura do mergulho fica exata.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "../vertical/motor";
import { F, asp, clamp, outC } from "../vertical/kit";
import { Wc, pxc, janelaL, useNow, lin } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";

// ---------- peça na pintura ----------
// px, py = centro (ou o pé, base) em px da pintura; ph = altura em px da pintura; d = profundidade (a da fatia do chão em
// que ela pisa, um pouco à frente). Na câmera em z = 0 cai exatamente onde estaria pintada, qualquer que seja d.
export type Pc = { src: string; px: number; py: number; ph: number; d: number; base?: boolean; flip?: boolean; rot?: number };
export const arq = (s: string) => (/\.(png|jpg)$/.test(s) ? s : s + ".png");
const chave = (s: string) => s.replace(/\.(png|jpg)$/, "");
export const largura = (p: Pc) => p.ph * asp(chave(p.src));
// soma movimentos (deslocamentos e giro somam; escala e opacidade multiplicam)
export const mvs = (...fs: (((t: number) => Mv) | undefined)[]) => (t: number): Mv => {
  const r: Mv = { dx: 0, dy: 0, rot: 0, s: 1, o: 1 };
  for (const f of fs) { if (!f) continue; const m = f(t); r.dx! += m.dx ?? 0; r.dy! += m.dy ?? 0; r.rot! += m.rot ?? 0; r.s! *= m.s ?? 1; r.o! *= m.o ?? 1; }
  return r;
};
export const L = (c: Cena, p: Pc, extra: Partial<Layer> = {}): Layer => {
  const k = pxc(c), giro = p.rot ? (() => ({ rot: p.rot })) : undefined;
  const { mv, ...resto } = extra;
  return { src: arq(p.src), x: (p.px - c.W / 2) * k, y: (p.py - c.H / 2) * k, h: p.ph * k, d: p.d, base: p.base, flip: p.flip, sharp: true,
    mv: giro || mv ? mvs(giro, mv) : undefined, ...resto };
};
// gente: pé no chão, respiração e sombra
export const Gente = (c: Cena, p: Pc, extra: Partial<Layer> = {}): Layer => L(c, { ...p, base: true }, { life: 1, shadow: true, ...extra });
// ponto (fx, fy) da imagem da peça, em px da pintura
export const ptP = (p: Pc, fx: number, fy: number): V2 => {
  const w = largura(p), top = p.base ? p.py - p.ph : p.py - p.ph / 2;
  return [p.px - w / 2 + (p.flip ? 1 - fx : fx) * w, top + fy * p.ph];
};
// deslocamento em px da pintura → unidades da camada (mv.dx/dy)
export const dP = (c: Cena, v: number) => v * pxc(c);
// camada HTML com centro e tamanho em px da pintura
export const Hc = (c: Cena, render: (w: number, h: number) => React.ReactNode, [px, py]: V2, d: number, pw: number, ph: number, extra: Partial<Layer> = {}): Layer => {
  const k = pxc(c);
  return { html: render(pw * k, ph * k), w: pw * k, h: ph * k, x: (px - c.W / 2) * k, y: (py - c.H / 2) * k, d, sharp: true, ...extra };
};

// ---------- câmera ----------
// põe o ponto (px, py) da fatia d da cena c no centro da tela deslocado de `off` px para baixo, ampliado m vezes
// (tamanho na tela ÷ tamanho com a câmera em z = 0): [x, y, z] da câmera
export type Cam = [number, number, number];
export const ver = (c: Cena, [px, py]: V2, d: number, m: number, off = 0): Cam => {
  const z = d * (1 - 1 / m), [x, y] = Wc(c, px, py, d), s = F / (d - z);
  return [x, y - off / s, z];
};
export const KV = (t: number, v: Cam, r = 0, e?: Key[5]): Key => [t, v[0], v[1], v[2], r, e];
export const mistura = (a: Cam, b: Cam, u: number): Cam => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

// ---------- portal: a cena seguinte numa janela pendurada nesta ----------
// centro (px, py) e altura ph em px da pintura da cena `host`, na profundidade d, proporção a (largura/altura ≥ 9:16);
// `dentro` = o que está na cena seguinte além da pintura (as peças, em px da pintura dela: PecasNaFoto)
export const portal = (host: Cena, [px, py]: V2, d: number, ph: number, a: number, nx: Cena, dentro: React.ReactNode,
  o: { moldura?: "foto" | "ouro" | "nenhuma"; sepia?: [number, number] } & Partial<Layer> = {}) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host);
  return { layer: janelaL(nx, [], xw, yw, d, hp, a, { moldura: "nenhuma", dentro, ...o }), alvo: [xw, yw] as V2, hp, d };
};
// a mesma coisa para um portal dentro de uma camada que se move junto (papel voando): centro em unidades de camada
export const portalCamada = (x: number, y: number, d: number, hp: number, a: number, nx: Cena, dentro: React.ReactNode,
  o: { moldura?: "foto" | "ouro" | "nenhuma"; sepia?: [number, number] } & Partial<Layer> = {}) => {
  const xw = (x * d) / F, yw = (y * d) / F;
  return { layer: janelaL(nx, [], xw, yw, d, hp, a, { moldura: "nenhuma", dentro, ...o }), alvo: [xw, yw] as V2, hp, d };
};
// as peças desenhadas dentro do portal (mesmas posições do plano seguinte)
export const PecaImg: React.FC<{ p: Pc; o?: number; filtro?: string }> = ({ p, o = 1, filtro }) => {
  const w = largura(p), top = p.base ? p.py - p.ph : p.py - p.ph / 2;
  return <Img src={staticFile(FRAME.dir + arq(p.src))} maxRetries={10} style={{ position: "absolute", left: p.px - w / 2, top, width: w, height: p.ph, opacity: o,
    filter: filtro, transform: `rotate(${p.rot ?? 0}deg) scale(${p.flip ? -1 : 1}, 1)`, transformOrigin: p.base ? "50% 100%" : "50% 50%" }} />;
};

// ---------- movimentos ----------
// papel que entra voando de (dx, dy) girando rot e assenta em [t0, t1]
export const voa = (t0: number, t1: number, dx: number, dy: number, rot: number) => (t: number): Mv => {
  const q = 1 - outC(lin(t, t0, t1));
  return { dx: q * dx, dy: q * dy, rot: q * rot, o: t < t0 ? 0 : 1 };
};
export const aparece = (t0: number, dur = 0.25, sai?: number, durSai = 0.25) => (t: number): Mv =>
  ({ o: clamp((t - t0) / dur) * (sai === undefined ? 1 : 1 - clamp((t - sai) / durSai)) });
export const surge = (t0: number, dur = 0.18) => (t: number): Mv => { const p = clamp((t - t0) / dur); return { s: 0.6 + 0.4 * outC(p), o: p > 0 ? 1 : 0 }; };
// andar: desloca dx (px da pintura, já convertidos) entre t0 e t1, com o balanço do passo
export const anda = (t0: number, t1: number, dx: number, passo = 9) => (t: number): Mv => {
  const p = lin(t, t0, t1), andando = t > t0 && t < t1;
  return { dx: dx * p, dy: andando ? -Math.abs(Math.sin((t - t0) * 9)) * passo : 0 };
};

// ---------- componentes HTML ----------
const BALOO = "Baloo";
export const brilho = (cor = "255,190,80") => (w: number, h: number) => <Brilho w={w} h={h} cor={cor} />;
const Brilho: React.FC<{ w: number; h: number; cor: string }> = ({ w, h, cor }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: 0.75 + 0.25 * Math.sin(NOW * 5),
    background: `radial-gradient(circle, rgba(${cor},.85) 0, rgba(${cor},.35) 38%, rgba(${cor},0) 70%)` }} />;
};
const milhar = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// número que conta de `de` (0) a n entre t0 e t1 (desacelerando) e dá um soco em t1
export const Contador: React.FC<{ w: number; h: number; n: number; t0: number; t1: number; painel?: boolean; de?: number }> = ({ w, h, n, t0, t1, painel, de = 0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / (t1 - t0)), v = Math.round(de + (n - de) * (1 - Math.pow(1 - p, 2.2)));
  const pop = NOW >= t1 ? 1 + 0.22 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < t0 - 0.05 ? 0 : 1,
      background: painel ? "linear-gradient(#1d140d, #2b1d12)" : undefined, border: painel ? `${h * 0.05}px solid #8a6a2e` : undefined, borderRadius: h * 0.06,
      boxShadow: painel ? "inset 0 0 30px rgba(0,0,0,.8)" : undefined }}>
      <div style={{ fontFamily: BALOO, fontSize: h * 0.7, lineHeight: 1, color: "#ffd84a", WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill",
        transform: `scale(${pop})`, letterSpacing: h * 0.02, textShadow: "0 0 24px rgba(255,200,60,.6)" }}>{milhar(v)}</div>
    </div>
  );
};
// X vermelho que bate em t0
export const Xis: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12));
  const barra = (r: number) => <div style={{ position: "absolute", left: "-6%", top: "44%", width: "112%", height: "12%", background: "#d42a22", borderRadius: h * 0.05,
    transform: `rotate(${r}deg)`, boxShadow: "0 0 0 3px rgba(255,255,255,.7)" }} />;
  return <div style={{ width: w, height: h, position: "relative", opacity: NOW >= t0 ? 1 : 0, transform: `scale(${k})` }}>{barra(45)}{barra(-45)}</div>;
};
// elipse vermelha desenhada à mão em t0 (marca um nome, uma data)
export const Elipse: React.FC<{ w: number; h: number; t0: number; cor?: string }> = ({ w, h, t0, cor = "#e0221b" }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.3), r = Math.min(w, h) * 0.06;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - r} ry={h / 2 - r} fill="none" stroke={cor} strokeWidth={r} strokeLinecap="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform={`rotate(-4 ${w / 2} ${h / 2})`} />
    </svg>
  );
};
// rótulo datilografado («FOTO REAL · 1913») num papel claro
export const Rotulo: React.FC<{ w: number; h: number; txt: string }> = ({ w, h, txt }) => (
  <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", background: "#f3eee2", boxShadow: "0 4px 10px rgba(0,0,0,.45)",
    fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.5, color: "#2a2018", whiteSpace: "nowrap", letterSpacing: h * 0.02 }}>{txt}</div>
);
// moldura de papel (borda clara e sombra) atrás de uma prova
export const Papel: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, background: "#f4efe3", boxShadow: "0 18px 40px rgba(0,0,0,.6)" }} />;
