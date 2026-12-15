// Peças comuns do ECS3 «La huella de la Mona Lisa» (Short em pé): cenas, peça na coordenada da pintura, câmera que
// enquadra um ponto da pintura, portal (Janela) pendurado na cena, e os componentes em HTML (contador, calendário, placa,
// brilho, marcas). As posições são em px da pintura 1024×1536 de cada cena: a mesma conta serve à camada do plano e ao
// desenho dentro do portal que leva a ela, e a costura do mergulho fica exata.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "../vertical/motor";
import { F, asp, clamp, outC, medidas } from "../vertical/kit";
import { cena, Wc, pxc, janelaL, useNow, lin } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";

// provas reais (não passam pelo medir.py: são jpg/png de arquivo)
medidas({
  "arquivo/p1-parede-vazia-1911": { w: 640, h: 887, head: null }, "arquivo/p10-mona-lisa": { w: 1610, h: 2400, head: null },
  "arquivo/p12-joconde-reconnue-1913": { w: 1280, h: 1596, head: null }, "arquivo/p2-retrato-peruggia-1909": { w: 759, h: 858, head: null },
  "arquivo/p3-ficha-1909-verso": { w: 1094, h: 1100, head: null }, "arquivo/p4-ficha-1909-frente": { w: 1088, h: 1100, head: null },
  "arquivo/p5-polegares-1913": { w: 1280, h: 834, head: null }, "arquivo/p6-quarto-paris-1913": { w: 564, h: 778, head: null },
  "arquivo/p7-hotel-tripoli-1913": { w: 498, h: 1000, head: null }, "arquivo/p8-geri-1913": { w: 644, h: 1000, head: null },
  "arquivo/p9-homolle": { w: 660, h: 996, head: null },
});

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
export const ESC = cena("cen-escada-servico", [40, 29.34, 18.01, 13.28, 6], 1024, 1536);
export const SAL = cena("cen-salao-carre", [40, 40, 38.83, 30.07, 6], 1024, 1536);
export const ARQ = cena("cen-arquivo", [40, 39.94, 27.3, 14.34, 6], 1024, 1536);
export const ALTO = cena("cen-arquivo-alto", [40, 32.26, 17.21, 11.17, 6], 1024, 1536);
export const QUA = cena("cen-quarto-paris", [40, 35.42, 19.44, 10.51, 6], 1024, 1536);
export const HOT = cena("cen-hotel-florenca", [40, 34.86, 15.8, 9.65, 6], 1024, 1536);
export const EST = cena("cen-estacao-florenca", [40, 32.81, 18.35, 11.14, 6], 1024, 1536);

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
// número que conta de 0 a n entre t0 e t1 (desacelerando) e dá um soco em t1
export const Contador: React.FC<{ w: number; h: number; n: number; t0: number; t1: number; painel?: boolean }> = ({ w, h, n, t0, t1, painel }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / (t1 - t0)), v = Math.round(n * (1 - Math.pow(1 - p, 2.2)));
  const pop = NOW >= t1 ? 1 + 0.22 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < t0 - 0.05 ? 0 : 1,
      background: painel ? "linear-gradient(#1d140d, #2b1d12)" : undefined, border: painel ? `${h * 0.05}px solid #8a6a2e` : undefined, borderRadius: h * 0.06,
      boxShadow: painel ? "inset 0 0 30px rgba(0,0,0,.8)" : undefined }}>
      <div style={{ fontFamily: BALOO, fontSize: h * 0.7, lineHeight: 1, color: "#ffd84a", WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill",
        transform: `scale(${pop})`, letterSpacing: h * 0.02, textShadow: "0 0 24px rgba(255,200,60,.6)", whiteSpace: "nowrap" }}>{milhar(v)}</div>
    </div>
  );
};
// folhinha de parede: o ano vira de 1911 a 1913 a partir de t0 (uma folha a cada 0,22 s)
export const Folhinha: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), k = Math.max(0, Math.min(2, Math.floor((NOW - t0) / 0.22) + (NOW >= t0 ? 1 : 0)));
  const fase = NOW >= t0 && k < 2 ? ((NOW - t0) % 0.22) / 0.22 : 1;
  return (
    <div style={{ width: w, height: h, background: "#efe6cf", border: `${w * 0.03}px solid #5a4126`, boxShadow: "0 4px 10px rgba(0,0,0,.5)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BALOO, color: "#3a2a1a" }}>
      <div style={{ fontSize: h * 0.16, color: "#a3201b", lineHeight: 1 }}>AGOSTO</div>
      <div style={{ fontSize: h * 0.36, lineHeight: 1.05, transform: `rotateX(${(1 - fase) * 80}deg)`, color: k === 2 ? "#a3201b" : "#3a2a1a" }}>{1911 + k}</div>
    </div>
  );
};
// placa pendurada «LUNES» com o carimbo «CERRADO» que bate em tCarimbo
export const Placa: React.FC<{ w: number; h: number; t0: number; tCarimbo: number }> = ({ w, h, t0, tCarimbo }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), k = 1 + 1.3 * (1 - outC((NOW - tCarimbo) / 0.12));
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${2 * Math.sin(NOW * 2.2)}deg)`, transformOrigin: "50% -20%", opacity: p }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#3b2414, #2a180c)", border: `${h * 0.05}px solid #c9a24a`, borderRadius: h * 0.06,
        display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 18px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: BALOO, fontSize: h * 0.42, color: "#f6e6c2", letterSpacing: h * 0.04, lineHeight: 1, marginTop: -h * 0.18 }}>LUNES</div>
      </div>
      {NOW >= tCarimbo ? <div style={{ position: "absolute", left: "8%", right: "8%", top: "52%", height: "40%", display: "flex", alignItems: "center", justifyContent: "center",
        border: `${h * 0.04}px solid #d42a22`, color: "#d42a22", background: "rgba(255,245,230,.9)", fontFamily: BALOO, fontSize: h * 0.26, lineHeight: 1,
        transform: `rotate(-7deg) scale(${k})`, borderRadius: h * 0.04 }}>CERRADO</div> : null}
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
// a gaveta do índice: frente de madeira, porta-etiqueta de latão e a fenda com o desenho do polegar DIREITO
export const Indice: React.FC<{ w: number; h: number; tAcende: number; tNega: number }> = ({ w, h, tAcende, tNega }) => {
  const NOW = useNow(), a = clamp((NOW - tAcende) / 0.3), nega = NOW >= tNega ? 1 - clamp((NOW - tNega - 0.6) / 0.4) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(#6b4423, #4a2c14)", border: `${h * 0.025}px solid #2a180a`, borderRadius: h * 0.03,
      boxShadow: "0 16px 40px rgba(0,0,0,.6), inset 0 0 40px rgba(0,0,0,.5)" }}>
      <div style={{ position: "absolute", left: "12%", right: "12%", top: "6%", height: "16%", background: "linear-gradient(#e8c66a, #a8822c)", borderRadius: h * 0.02,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BALOO, fontSize: h * 0.075, color: "#3a2208", letterSpacing: h * 0.005 }}>PULGAR DERECHO</div>
      <div style={{ position: "absolute", left: "22%", right: "22%", top: "28%", bottom: "8%", borderRadius: "46% 46% 40% 40%", background: "#120a04",
        boxShadow: `inset 0 0 ${h * 0.05}px rgba(0,0,0,1), 0 0 ${h * 0.08 * a}px rgba(70,200,90,${0.8 * a})`,
        border: `${h * 0.012}px solid rgba(70,200,90,${0.4 + 0.6 * a})` }}>
        <Img src={staticFile(FRAME.dir + "polegar-direito-verde.png")} maxRetries={10} style={{ position: "absolute", inset: "6%", width: "88%", height: "88%", objectFit: "contain", opacity: 0.55 + 0.35 * a }} />
        {nega > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: `rgba(212,42,34,${0.35 * nega})` }} /> : null}
      </div>
    </div>
  );
};
// a ficha de 1909 desenhada (obj-ficha-branca) com os dois polegares nos quadros de cima, que entram em tDois
export const FichaDois: React.FC<{ w: number; h: number; tDois: number }> = ({ w, h, tDois }) => {
  const NOW = useNow(), p = clamp((NOW - tDois) / 0.25), q = clamp((NOW - tDois - 0.35) / 0.25);
  const rot = (txt: string, cor: string, left: string, o: number) => <div style={{ position: "absolute", left, width: "30%", top: "62%", textAlign: "center", fontFamily: BALOO,
    fontSize: h * 0.075, color: cor, WebkitTextStroke: `${h * 0.008}px #000`, paintOrder: "stroke fill", opacity: o }}>{txt}</div>;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + "obj-ficha-branca.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <Img src={staticFile(FRAME.dir + "polegar-1909-azul-ficha.png")} maxRetries={10} style={{ position: "absolute", left: "9%", top: "12%", width: "20%", opacity: p, transform: `scale(${0.7 + 0.3 * p})` }} />
      <Img src={staticFile(FRAME.dir + "polegar-direito-verde.png")} maxRetries={10} style={{ position: "absolute", right: "9%", top: "12%", width: "20%", opacity: q, transform: `scale(${0.7 + 0.3 * q})` }} />
      {rot("IZQUIERDO", "#5aa8ff", "4%", p)}{rot("DERECHO", "#5fd36a", "66%", q)}
    </div>
  );
};
