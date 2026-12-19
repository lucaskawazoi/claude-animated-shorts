// ECS8 · capítulo B (T_B = 39,967 → T_C = 80,100: balsa, días, reloj, playa), preso às palavras da voz final (palavras.json).
// Planos e costuras:
//   MAR    o mar ao meio-dia (39,967–59,633): abre VAZIO na câmera [0, 0, 0] (= o portal do fim de A); «Velasco» sobe da água
//          e nada até a balsa, que sobe numa crista; «2 M» dourado ao lado da balsa em «dos metros»; «Desde ahí» ele já está
//          sentado nela; «4» cinza em «cuatro» sobre os quatro companheiros (distâncias e viradas diferentes); o mais perto,
//          braço erguido, em plano conjunto com a balsa (conserto 1: nada de close no rosto), pílula «SU COMPAÑERO DE LITERA» e o
//          balão «¡REMA PARA ACÁ, GORDO!»; «No pudo» ele rema e não sai do
//          lugar (setas de vento contra, pílula «CONTRA EL VIENTO»); «La mano» só a mão acima da água, que desce devagar e
//          some (sem rosto, sem impacto), «< 2 M» cinza entre o remo e o lugar da mão; «el barco» o destróier pequeno some no
//          horizonte; pílula «4 DÍAS DE BÚSQUEDA» no mar vazio; o papel oficial cruza a lente (carimbo «MUERTOS» em «muertos»,
//          «8» cinza em «ocho») e sai revelando Velasco de perto, sozinho na balsa (conserto 1: a câmera pousa nele)
//   NOC1   o mesmo enquadramento à noite (59,633–60,533, corte em «sin comer»): a câmera segue o mesmo avanço
//   TAR    o mesmo avanço às 5 da tarde (60,533–66,767): pílula «LAS 5 DE LA TARDE» e impacto (sem flash) em «cinco»;
//          barbatanas em círculo, ele de pé com o remo erguido em «llegaban»; elas mergulham e a pose dissolve nele mordendo a sola do
//          sapato («arrancarles», «tira»); uma onda cruza a lente (mergulho na onda) → a noite
//   REL    a noite (66,767–73,767): «¿Cuántas veces…?» o relógio de pulso enorme na frente (ponteiros em código, 15:27) e o
//          celular de hoje entra ao lado com a mesma hora acesa; «Él miraba» o relógio desce e a câmera vai a Velasco olhando o
//          pulso (pílula «CADA 2 O 3 MINUTOS»); «Y en diez días» uma lupa com o mostrador sai do pulso, os ponteiros correm
//          (pílula «10 DÍAS» ouro) e param às 6 em «nunca se atrasó» com brilho dourado → mergulho no mostrador → a praia
//   PLA    a praia ao amanhecer (73,767–80,100): balsa encalhada e Velasco deitado; pílula «9 DE MARZO»; uma onda empurra a
//          balsa em «llegó»; o camponês com o burro chega pela direita; balão «¿QUÉ PAÍS ES ESTE?»; «COLOMBIA» dourado preso à
//          tela, impacto com flash; mergulho no céu do amanhecer → `cen-salon` vazio enche em T_C − 2/30 (costura B → C; conserto 2)
// Impactos: «cuatro» (43,09, só o número, sem flash), «cinco» (61,46, sem flash), «Colombia» (79,20, com flash).
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "../vertical/motor";
import type { Shot } from "./motor";
import { camAt } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow, Stamp } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, surge, anda, PecaImg, largura, mistura } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { CEN_MAR } from "./quadro0";
import { OURO, CINZA, T_B, T_C, U, q } from "./tempos";

const T_NO1 = q(1789), T_TAR = q(1816), T_REL = q(2003), T_PLA = q(2213); // «sin» 59,66 · «Todas» 60,56 · onda · «La mañana» 73,81

// ---------- cenas ----------
const MAR = CEN_MAR; // cen-mar [40, 40, 12.18, 8.02, 6]
const TAR = cena("cen-mar-tarde", [40, 40, 40, 9.8, 6], 1024, 1536);
const NOC = cena("cen-mar-noche", [40, 40, 40, 10, 6], 1024, 1536);
const PLA = cena("cen-playa", [40, 19.61, 19.61, 10.28, 6], 1024, 1536); // «seguro» (p1 = p2): a câmera anda de lado
const SAL = cena("cen-salon", [40, 37.97, 28.5, 12.62, 6], 1024, 1536); // só a pintura, dentro do portal B → C

// ---------- movimentos ----------
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7); // plano que começa num portal: nítido no corte
const io = (p: number) => { const x = clamp(p); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (p: number) => { const c = 1.7, k = clamp(p) - 1; return 1 + (c + 1) * k * k * k + c * k * k; };
// boia na onda (o mesmo balanço do quadro 0, com fase própria)
const boia = (k: number, a = 1) => (t: number): Mv => ({ dy: a * 5 * Math.sin(t * (1.7 + 0.11 * k) + k), rot: a * 2 * Math.sin(t * (1.15 + 0.09 * k) + 0.6 + k) });
const TARDE = "sepia(.22) saturate(1.15) brightness(.93) hue-rotate(-6deg)";
const NOITE = "brightness(.62) saturate(.72) hue-rotate(8deg)";

// ---------- peças em HTML ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const AZUL = "20,64,116";
// câmera que só avança em direção a um ponto da tela (sem pan): nenhuma paralaxe nesse ponto. No horizonte do cen-mar a fatia
// do céu (12,18) e a do mar (8,02) só se sobrepõem em y ≈ 463–528: um pan para cima abria uma faixa cinza entre elas.
const zoomP = (c: Cena, [px, py]: V2, z: number): Cam => [((px - c.W / 2) * pxc(c) * z) / F, ((py - c.H / 2) * pxc(c) * z) / F, z];
// figura na água: py = linha d'água; f, cw = fração da imagem mostrada (de cima, da esquerda); afunda = desce e some (durA s)
type Ag = { p: Pc; f?: number; cw?: number; cor?: string; filtro?: string };
const Clip: React.FC<{ w: number; h: number; a: Ag; afunda?: number; durA?: number; sobe?: number; baixa?: (t: number) => number }> = ({ w, h, a, afunda, durA = 0.55, sobe, baixa }) => {
  const NOW = useNow(), f = a.f ?? 1, cw = a.cw ?? 1;
  const p = baixa ? baixa(NOW) : Math.max(afunda === undefined ? 0 : io(lin(NOW, afunda, afunda + durA)), sobe === undefined ? 0 : 1 - outC(lin(NOW, sobe, sobe + 0.35)));
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
      <Img src={img(a.p.src)} maxRetries={10} style={{ position: "absolute", left: 0, top: p * h * 1.05, width: w / cw, height: h / f,
        transform: a.p.flip ? "scaleX(-1)" : undefined, filter: a.filtro }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: Math.min(h * 0.22, 60), background: `linear-gradient(rgba(${a.cor ?? AZUL},0), rgba(${a.cor ?? AZUL},.85) 70%, rgba(${a.cor ?? AZUL},.95))` }} />
    </div>
  );
};
const agua = (c: Cena, a: Ag, o: { afunda?: number; durA?: number; sobe?: number; baixa?: (t: number) => number } & Partial<Layer> = {}): Layer => {
  const { afunda, durA, sobe, baixa, ...extra } = o, W = largura(a.p), f = a.f ?? 1, cw = a.cw ?? 1;
  return Hc(c, (w, h) => <Clip w={w} h={h} a={a} afunda={afunda} durA={durA} sobe={sobe} baixa={baixa} />,
    [a.p.px - W / 2 + (W * cw) / 2, a.p.py - (a.p.ph * f) / 2], a.p.d, W * cw, a.p.ph * f, extra);
};
// recorte com filtro de luz (tarde, noite); py = pé quando base
const pic = (c: Cena, p: Pc, filtro?: string, extra: Partial<Layer> = {}) =>
  Hc(c, (w, h) => <Img src={img(p.src)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro, transform: p.flip ? "scaleX(-1)" : undefined }} />,
    [p.px, p.base ? p.py - p.ph / 2 : p.py], p.d, largura(p), p.ph, extra);
// número em código: disco escuro com aro e algarismo na mesma cor (do ECS7)
const Num: React.FC<{ w: number; h: number; ts: number[]; txt: string[]; cor?: string }> = ({ w, h, ts, txt, cor = OURO }) => {
  const NOW = useNow();
  let i = -1;
  ts.forEach((a, k) => { if (NOW >= a) i = k; });
  if (i < 0) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - ts[i]) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px ${cor === OURO ? "rgba(255,190,60,.85)" : "rgba(0,0,0,.6)"}, 0 ${h * 0.05}px 0 rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt[i]}</span>
    </div>
  );
};
const num = (c: Cena, p: V2, d: number, s: number, ts: number[], txt: string[], cor?: string, extra: Partial<Layer> = {}) =>
  Hc(c, (w, h) => <Num w={w} h={h} ts={ts} txt={txt} cor={cor} />, p, d, s, s, { from: ts[0], ...extra });
// portal redondo (íris, do ECS7): nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// camada presa à tela (segue a câmera); d > z da câmera + 0,25 enquanto aparece (do ECS7)
const tela = (keys: Key[], d: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({ html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; }, ...extra });
// respingo (do ECS7) e ondinha que fica onde algo sumiu
const Respingo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t0 + 0.6), e = outC(p);
  if (NOW < t0 || p >= 1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * (0.5 - 0.5 * e), top: h * (0.5 - 0.18 * e), width: w * e, height: h * 0.36 * e, borderRadius: "50%",
        border: `${h * 0.05}px solid rgba(235,245,255,${0.9 * (1 - p)})` }} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 6) * Math.PI, r = w * 0.45 * p;
        return <div key={i} style={{ position: "absolute", left: w / 2 - Math.cos(a) * r - h * 0.05, top: h * 0.5 - Math.sin(a) * h * 1.3 * p + h * 1.6 * p * p - h * 0.05,
          width: h * 0.1, height: h * 0.1, borderRadius: "50%", background: `rgba(235,245,255,${1 - p})` }} />; })}
    </div>
  );
};
const respingo = (c: Cena, [px, py]: V2, d: number, t0: number, s = 1) => Hc(c, (w, h) => <Respingo w={w} h={h} t0={t0} />, [px, py], d, 300 * s, 130 * s, { from: t0, to: t0 + 0.65 });
const Ondita: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 0.4, 0.8].map((o, i) => {
        const p = lin(NOW, t0 + o, t0 + o + 1.2);
        if (p <= 0 || p >= 1) return null;
        return <div key={i} style={{ position: "absolute", left: (w / 2) * (1 - p), top: (h / 2) * (1 - p), width: w * p, height: h * p, borderRadius: "50%",
          border: `${Math.max(2, h * 0.07)}px solid rgba(225,240,255,${0.7 * (1 - p)})` }} />;
      })}
    </div>
  );
};
// medida desenhada (linha com duas travas) e o texto acima (ou abaixo); cresce do meio em 0,28 s
const Medida: React.FC<{ w: number; h: number; t0: number; txt: string; cor: string; abaixo?: boolean }> = ({ w, h, t0, txt, cor, abaixo }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const p = outC(lin(NOW, t0, t0 + 0.28)), k = 1 + 0.4 * (1 - outC((NOW - t0) / 0.22));
  const sw = Math.max(5, h * 0.075), y = abaixo ? h * 0.18 : h * 0.84, tk = h * 0.14, x0 = w / 2 - (p * (w - 2 * sw)) / 2, x1 = w / 2 + (p * (w - 2 * sw)) / 2;
  const traco = (c: string, e: number) => (
    <g stroke={c} strokeWidth={sw + e} strokeLinecap="round" fill="none">
      <line x1={x0} y1={y} x2={x1} y2={y} /><line x1={x0} y1={y - tk} x2={x0} y2={y + tk} /><line x1={x1} y1={y - tk} x2={x1} y2={y + tk} />
    </g>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{traco("#000", sw * 0.9)}{traco(cor, 0)}</svg>
      <div style={{ position: "absolute", left: -w, width: 3 * w, top: abaixo ? h * 0.34 : 0, height: h * 0.62, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.52, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.06}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap",
        transform: `scale(${k})`, opacity: clamp((NOW - t0 - 0.08) / 0.1) }}>{txt}</div>
    </div>
  );
};
// balão de fala; tx = ponta do rabicho (fração da largura) embaixo
const Balao: React.FC<{ w: number; h: number; t0: number; t1: number; txt: string[]; tx: number }> = ({ w, h, t0, t1, txt, tx }) => {
  const NOW = useNow();
  if (NOW < t0 || NOW > t1 + 0.2) return null;
  const k = 0.55 + 0.45 * outBack((NOW - t0) / 0.25), o = 1 - lin(NOW, t1, t1 + 0.2);
  const bh = h * 0.76, sw = Math.max(4, h * 0.035), bx = Math.min(Math.max(tx, 0.22), 0.78) * w, bw = w * 0.08;
  const n = Math.max(...txt.map((s) => s.length)), fs = Math.min((bh * 0.78) / (txt.length * 1.06), (w * 0.9) / (n * 0.56));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, transform: `scale(${k})`, transformOrigin: `${tx * 100}% 100%` }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${bx - bw} ${bh - sw * 1.5} L ${tx * w} ${h - sw} L ${bx + bw} ${bh - sw * 1.5} Z`} fill="#fff" stroke="#1e1818" strokeWidth={sw} strokeLinejoin="round" />
        <rect x={sw / 2} y={sw / 2} width={w - sw} height={bh - sw} rx={bh * 0.3} fill="#fff" stroke="#1e1818" strokeWidth={sw} />
        <rect x={bx - bw + sw} y={bh - sw * 2.4} width={2 * bw - 2 * sw} height={sw * 2.2} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bh, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: fs, lineHeight: 1.04, color: "#1e1818", textAlign: "center", whiteSpace: "nowrap", paddingTop: fs * 0.14 }}>
        {txt.map((s, i) => <div key={i}>{s}</div>)}
      </div>
    </div>
  );
};
// setas de vento que correm para a esquerda (contra quem rema para a direita)
const Viento: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow();
  if (NOW < t0 || NOW > t1) return null;
  const o0 = clamp((NOW - t0) / 0.2) * (1 - lin(NOW, t1 - 0.25, t1));
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      {[0.2, 0.55, 0.88].map((fy, i) => {
        const u = ((NOW - t0) * 1.3 + i * 0.37) % 1, x = w * (0.62 - 0.6 * u), Lh = w * 0.36, y = h * fy, a = Math.sin(u * Math.PI) * o0, c = h * 0.09;
        const corpo = `M ${x + Lh} ${y} Q ${x + Lh * 0.55} ${y - h * 0.07} ${x + c} ${y}`;
        return (
          <g key={i} opacity={a}>
            <path d={corpo} stroke="#1e1818" strokeWidth={h * 0.075} fill="none" strokeLinecap="round" />
            <path d={corpo} stroke="#f4f8ff" strokeWidth={h * 0.038} fill="none" strokeLinecap="round" />
            <path d={`M ${x} ${y} L ${x + c * 1.5} ${y - c} L ${x + c * 1.5} ${y + c} Z`} fill="#f4f8ff" stroke="#1e1818" strokeWidth={h * 0.02} strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
};
// mostrador de relógio em código (sem números, sem marca): traços, ponteiros, centro; hora em horas (fração = minutos)
const Mostrador: React.FC<{ w: number; hora: number; seg?: number }> = ({ w, hora, seg }) => {
  const r = w / 2, rad = (a: number) => (a * Math.PI) / 180;
  const pt = (ang: number, len: number, lw: number, cor: string) =>
    <line x1={r} y1={r} x2={r + len * Math.sin(rad(ang))} y2={r - len * Math.cos(rad(ang))} stroke={cor} strokeWidth={lw} strokeLinecap="round" />;
  return (
    <svg width={w} height={w} style={{ display: "block" }}>
      <circle cx={r} cy={r} r={r} fill="#ece0c4" />
      <circle cx={r} cy={r} r={r * 0.97} fill="none" stroke="rgba(120,95,60,.35)" strokeWidth={r * 0.03} />
      {Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30), q3 = i % 3 === 0;
        return <line key={i} x1={r + r * 0.72 * Math.sin(a)} y1={r - r * 0.72 * Math.cos(a)} x2={r + r * 0.88 * Math.sin(a)} y2={r - r * 0.88 * Math.cos(a)}
          stroke="#3a3128" strokeWidth={r * (q3 ? 0.07 : 0.04)} strokeLinecap="round" />; })}
      {pt(((hora % 12) / 12) * 360, r * 0.48, r * 0.09, "#2a2520")}
      {pt((hora % 1) * 360, r * 0.74, r * 0.06, "#2a2520")}
      {seg !== undefined ? pt((seg % 60) * 6, r * 0.8, r * 0.022, "#6b5a46") : null}
      <circle cx={r} cy={r} r={r * 0.08} fill="#2a2520" />
    </svg>
  );
};
// o relógio de pulso (obj-reloj) com o mostrador em código por cima dos ponteiros desenhados (fixos em 10h10)
const DIAL = { cx: 0.478, cy: 0.438, r: 0.372 }; // centro em fração da imagem; raio em fração da largura
const Reloj: React.FC<{ w: number; h: number; hora: (t: number) => number }> = ({ w, h, hora }) => {
  const NOW = useNow(), dw = DIAL.r * 2 * w;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={img("obj-reloj")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
      <div style={{ position: "absolute", left: DIAL.cx * w - dw / 2, top: DIAL.cy * h - dw / 2 }}><Mostrador w={dw} hora={hora(NOW)} seg={NOW * 1.0} /></div>
    </div>
  );
};
// o celular de hoje com a hora acesa (desenhada em código)
const Celular: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <Img src={img("obj-celular")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
    <div style={{ position: "absolute", left: 0, width: w, top: h * 0.2, textAlign: "center", fontFamily: "Baloo", fontSize: w * 0.3, lineHeight: 1, color: "#ffffff",
      textShadow: "0 0 18px rgba(140,190,255,.9)" }}>15:27</div>
    <div style={{ position: "absolute", left: w * 0.3, width: w * 0.4, top: h * 0.2 + w * 0.38, height: w * 0.045, borderRadius: w * 0.03, background: "rgba(255,255,255,.55)" }} />
  </div>
);

// =====================================================================================================================
// MAR · 39,967 → 59,633 · «Velasco nadó hasta una balsa de dos metros. Desde ahí vio a cuatro compañeros pelear contra las
// olas. Su compañero de litera le gritaba: ¡Rema para acá, gordo! No pudo: remaba contra el viento. La mano de su compañero se
// hundió a menos de dos metros del remo. Y el barco siguió hasta Cartagena. Los buscaron cuatro días. Después, los declararon
// muertos a los ocho. Pero él seguía en la balsa,»
// =====================================================================================================================
const DOS = 41.4, CUATRO = 43.09, REMA = 47.3, NO_PUDO = 48.62, MENOS = 51.99;
const NADA: Ag = { p: { src: "velasco-nada", px: 275, py: 1062, ph: 92, d: 7.25 } };
// a balsa (2 m = 232 px da pintura): o objeto, depois as poses que trazem a própria balsa (mesma largura, mesmo pé)
const BALSA: Pc = { src: "obj-balsa", px: 470, py: 1120, ph: 211, d: 7.2, base: true };
const VS: Pc = { src: "velasco-sentado", px: 470, py: 1120, ph: 265, d: 7.2, base: true };
const VR: Pc = { src: "velasco-rema", px: 474, py: 1120, ph: 338, d: 7.2, base: true }; // pá do remo ≈ (590, 1095)
// os quatro companheiros (base = linha d'água), distâncias e viradas diferentes; o de litera é o mais perto
const F1: Ag = { p: { src: "marinero-agua", px: 320, py: 772, ph: 85, d: 7.9, flip: true } };
const F2: Ag = { p: { src: "marinero-agua", px: 420, py: 702, ph: 66, d: 7.95 } };
const F3: Ag = { p: { src: "marinero-agua", px: 520, py: 795, ph: 100, d: 7.75, flip: true } };
// Conserto 2: menor (ph 250 → 180: ≈ 16–17% da altura no plano conjunto, era ≈ 23%), a mão erguida no mesmo lugar (x ≈ 665)
const NEAR: Ag = { p: { src: "marinero-agua", px: 723, py: 1075, ph: 180, d: 7.15 } };
// o de litera afunda em duas fases: a cabeça some com a câmera longe (49,0–50,3); só o antebraço e a mão ficam e descem devagar
// diante da câmera em «se hundió» (51,15–52,6). Sem rosto em quadro enquanto afunda.
const baixaNear = (t: number) => Math.max(1 - outC(lin(t, 42.7, 43.05)), 0.62 * io(lin(t, 49.0, 50.3)) + 0.43 * io(lin(t, 51.15, 52.6)));
const agita = (k: number) => (t: number): Mv => ({ dy: 7 * Math.sin(t * (4.1 + 0.3 * k) + k), rot: 4 * Math.sin(t * (3.3 + 0.2 * k) + 2 * k) });
// o papel oficial cruza a lente (preso à tela): entra, carimbo «MUERTOS», «8» cinza, sai revelando o mar largo
const P_IN = 56.1, P_OUT = 58.78, MUERTOS = 57.48, OCHO = 58.23;
const PapelOficial: React.FC = () => {
  const NOW = useNow();
  if (NOW < P_IN || NOW > P_OUT + 0.25) return null;
  const e = 1 - outC(lin(NOW, P_IN, P_IN + 0.26)), s2 = Math.pow(lin(NOW, P_OUT, P_OUT + 0.24), 2);
  const dy = -2300 * e + 2500 * s2, dx = -260 * s2, rot = -2.5 - 9 * e - 10 * s2, z = 1 + 0.045 * lin(NOW, P_IN + 0.26, P_OUT);
  const barra = (top: number, w: number, left = 250) => <div style={{ position: "absolute", left, top, width: w, height: 22, borderRadius: 11, background: "rgba(70,60,50,.26)" }} />;
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -110, top: -120, width: 1300, height: 2160, background: "linear-gradient(170deg, #f6f0e0, #e9dec2)",
        boxShadow: "0 30px 80px rgba(0,0,0,.6)", transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${z})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 580, top: 330, width: 140, height: 140, borderRadius: "50%", border: "9px solid rgba(110,85,50,.55)", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", inset: 18, borderRadius: "50%", border: "6px solid rgba(110,85,50,.45)" }} />
        </div>
        {barra(520, 800)}{barra(568, 700, 300)}{barra(616, 760, 270)}
        <div style={{ position: "absolute", left: 500, top: 740 }}><Num w={300} h={300} ts={[OCHO]} txt={["8"]} cor={CINZA} /></div>
        {barra(1420, 820)}{barra(1468, 760, 270)}{barra(1516, 800)}{barra(1564, 620, 340)}
        {NOW >= MUERTOS ? <div style={{ position: "absolute", left: 240, top: 1120 }}><Stamp txt="MUERTOS" from={MUERTOS} rot={-9} w={820} h={250} /></div> : null}
      </div>
    </div>
  );
};
// o avanço que atravessa os três céus (dia → noite → tarde, cortes nas palavras). Conserto 1: a câmera pousa nele (quem a fala
// nomeia): Velasco com ≈ 36% → 41% da altura (a balsa ≈ 18% → 20%), acima da faixa da legenda
const VELW: Pc = { src: "velasco-sentado", px: 360, py: 1040, ph: 170, d: 7.3, base: true };
const P0: Cam = ver(MAR, [362, 990], 7.3, 2.6), P1: Cam = ver(MAR, [362, 985], 7.3, 2.95);
const AVANCO: Key[] = [KV(56.32, P0), KV(P_OUT, P0), KV(62.0, P1, 0, "l")];
const avAt = (t: number) => mistura(P0, P1, lin(t, P_OUT, 62.0));
const CAM_MAR: Key[] = [KV(T_B, [0, 0, 0]),
  KV(40.85, ver(MAR, [390, 1000], 7.25, 1.3), 0, "io"),          // ele sobe da água e nada
  KV(41.5, ver(MAR, [455, 1000], 7.2, 1.5), 0, "io"),            // a balsa na crista, «2 M»
  KV(42.62, ver(MAR, [470, 995], 7.2, 1.56), 0, "l"),            // «Desde ahí»: já sentado nela
  KV(43.05, ver(MAR, [585, 870], 7.6, 1.1), 0, "io"),            // os quatro, «4» em «cuatro»
  KV(45.2, ver(MAR, [578, 862], 7.6, 1.15), 0, "l"),
  // conserto 1: nada de close no rosto em pânico; plano conjunto dele com a balsa de Velasco e o balão (conserto 2: ≈ 16–17%)
  KV(45.95, ver(MAR, [630, 950], 7.17, 1.12), 0, "io"),          // o de litera, braço erguido, ao lado da balsa
  KV(48.5, ver(MAR, [628, 952], 7.17, 1.17), 0, "l"),            // balão «¡REMA PARA ACÁ, GORDO!»
  // conserto 2: mais aberto e à direita, o companheiro inteiro no quadro enquanto afunda (antes o braço cortava na borda)
  KV(49.1, ver(MAR, [580, 990], 7.2, 1.4), 0, "io"),             // «No pudo»: rema contra o vento
  KV(50.6, ver(MAR, [560, 985], 7.2, 1.5), 0, "l"),
  KV(51.2, ver(MAR, [530, 1020], 7.15, 1.7), 0, "io"),          // o remo e a mão; a mão desce devagar
  KV(52.95, ver(MAR, [540, 1020], 7.15, 1.78), 0, "l"),
  KV(53.8, zoomP(MAR, [590, 495], 1.6), 0, "io"),              // «el barco siguió»: o horizonte
  KV(54.85, zoomP(MAR, [585, 495], 1.75), 0, "l"),
  KV(56.31, zoomP(MAR, [455, 495], 1.75), 0, "io"),            // «Los buscaron cuatro días»: o mar vazio
  ...AVANCO];                                                     // debaixo do papel: o mar largo (o papel esconde o pulo)
const sMAR: Shot = { a: T_B, b: T_NO1, fade: 0, hits: [CUATRO], flash: [], linhas: false, focus: 7.3, desf: desf(T_B),
  layers: [FONT, ...fatias(MAR),
    agua(MAR, NADA, { from: 40.27, to: 42.46, sobe: 40.3, mv: (t) => ({ dx: dP(MAR, 60 * outC(lin(t, 40.45, 41.95))), dy: 3 * Math.sin(t * 7.5), rot: 1.5 * Math.sin(t * 7.5 + 1) }) }),
    respingo(MAR, [300, 1062], 7.23, 40.32, 0.8),
    pic(MAR, BALSA, undefined, { from: 40.9, to: 42.46, mv: mvs(boia(1), (t) => ({ dy: dP(MAR, 70 * (1 - outC(lin(t, 40.9, 41.32)))), rot: -8 * (1 - outC(lin(t, 40.9, 41.35))),
      o: clamp((t - 40.9) / 0.12) })) }),
    Hc(MAR, (w, h) => <Medida w={w} h={h} t0={DOS} txt="2 M" cor={OURO} />, [470, 862], 7.1, 232, 72, { from: DOS, mv: aparece(DOS, 0.01, 42.22, 0.2) }),
    pic(MAR, VS, undefined, { from: 42.45, to: NO_PUDO, mv: mvs(boia(1), surge(42.45, 0.16)) }),
    respingo(MAR, [430, 1110], 7.18, 42.45, 0.9),
    pic(MAR, VR, undefined, { from: NO_PUDO, to: 56.32, mv: mvs(boia(1, 0.7), (t) => ({ rot: 3.5 * Math.sin((t - NO_PUDO) * 6.5) * (t < 50.75 ? 1 : 0.25),
      dx: -dP(MAR, 14 * lin(t, 48.9, 50.7)) })) }),
    Hc(MAR, (w, h) => <Viento w={w} h={h} t0={48.75} t1={50.75} />, [600, 775], 7.0, 200, 110, { from: 48.75, to: 50.75 }),
    // os três de longe somem entre as ondas (pequenos, longe) antes do plano conjunto, que agora os teria no quadro; a camada
    // acaba quando acaba de afundar (senão a faixa da linha d'água ficava como um retângulo solto)
    agua(MAR, F1, { from: 42.55, sobe: 42.55, afunda: 45.42, durA: 0.45, to: 45.87, mv: agita(1) }),
    agua(MAR, F2, { from: 42.62, sobe: 42.62, afunda: 45.5, durA: 0.45, to: 45.95, mv: agita(2) }),
    agua(MAR, F3, { from: 42.68, sobe: 42.68, afunda: 45.56, durA: 0.42, to: 45.98, mv: agita(3) }),
    agua(MAR, NEAR, { from: 42.7, to: 52.75, baixa: baixaNear, mv: (t) => { const m = agita(4)(t), k = t < 49.0 ? 1 : 0.3;
      return { dy: (m.dy ?? 0) * k, rot: (m.rot ?? 0) * k + 3 * Math.sin(t * 9) * (t > 47.3 && t < 48.6 ? 1 : 0) }; } }),
    num(MAR, [430, 560], 7.5, 130, [CUATRO], ["4"], CINZA, { mv: aparece(CUATRO, 0.01, 45.0, 0.2) }),
    Hc(MAR, (w, h) => <Balao w={w} h={h} t0={REMA} t1={48.62} txt={["¡REMA PARA ACÁ,", "GORDO!"]} tx={0.45} />, [745, 805], 7.1, 250, 150, { from: REMA, to: 48.85 }), // ≈ 49 px de letra; conserto 2: logo acima dele
    Hc(MAR, (w, h) => <Ondita w={w} h={h} t0={52.45} />, [672, 1075], 7.14, 120, 34, { from: 52.45, to: 54.2 }),
    Hc(MAR, (w, h) => <Medida w={w} h={h} t0={MENOS} txt="< 2 M" cor={CINZA} abaixo />, [629, 1100], 7.12, 78, 64, { from: MENOS, mv: aparece(MENOS, 0.01, 53.3, 0.3) }),
    pic(MAR, { src: "obj-destructor", px: 585, py: 463, ph: 40, d: 11.9, base: true }, undefined, { from: 53.2, to: 55.2,
      mv: (t) => ({ dx: dP(MAR, 60 * lin(t, 53.2, 55.0)), s: 1 - 0.25 * lin(t, 53.2, 55.0), o: 1 - lin(t, 54.55, 55.05) }) }),
    pic(MAR, VELW, undefined, { from: 56.32, mv: boia(9) }),
    // d 5,5: a câmera de perto (P0) chega a z ≈ 4,5 debaixo do papel; com d 4,6 ele sumia (d − z < 0,25). Ainda na frente da fatia 6
    tela(CAM_MAR, 5.5, <PapelOficial />, { from: P_IN, to: P_OUT + 0.26 })],
  cam: CAM_MAR };

// =====================================================================================================================
// NOC1 · 59,633 → 60,533 · «sin comer ni beber.» o mesmo enquadramento à noite (corte na palavra, o avanço continua)
// =====================================================================================================================
const sNOC1: Shot = { a: T_NO1, b: T_TAR, fade: 0.12, focus: 7.3, layers: [FONT, ...fatias(NOC), pic(NOC, VELW, NOITE, { mv: boia(9) })], cam: AVANCO };

// =====================================================================================================================
// TAR · 60,533 → 66,767 · «Todas las tardes, a las cinco en punto, llegaban los tiburones. Trató de comerse sus zapatos, y no
// pudo arrancarles ni una tira.» Barbatanas em círculo; ele de pé com o remo; elas mergulham; ele morde a sola do sapato.
// =====================================================================================================================
const CINCO = 61.46, LLEGABAN = 62.2; // «zapatos» 63,34: dissolve de pose 63,25–63,45 com a câmera chegando perto
const AGUA_T = "22,48,50";
const RA: Pc = { src: "velasco-remo-alto", px: 360, py: 1040, ph: 238, d: 7.3, base: true };
const BALSA_T: Pc = { src: "obj-balsa", px: 360, py: 1040, ph: 135, d: 7.3, base: true };
const ZAP: Pc = { src: "velasco-zapato", px: 360, py: 992, ph: 140, d: 7.28, base: true };
// barbatana num arco da elipse em volta da balsa (centro 360, 1040): as do fundo atrás da balsa, a da frente na frente
const aleta = (th0: number, th1: number, d: number, t0: number, t1: number) => {
  const th = (t: number) => ((th0 + (th1 - th0) * lin(t, t0, t1)) * Math.PI) / 180;
  return agua(TAR, { p: { src: "obj-aleta", px: 360, py: 1040, ph: 62, d, flip: th0 > 180 }, f: 0.8, cor: AGUA_T, filtro: "brightness(.78) sepia(.3)" },
    { from: t0, to: t1 + 0.32, sobe: t0, afunda: t1, durA: 0.3,
      mv: (t) => ({ dx: dP(TAR, 178 * Math.cos(th(t))), dy: dP(TAR, 42 * Math.sin(th(t))), s: 1 + 0.12 * Math.sin(th(t)) }) });
};
// a onda que cruza a lente (mergulho na onda → a noite): faixa de água que sobe e passa; presa à tela nos dois planos.
// Conserto 1: mais curta e mais rápida (0,5 s): cobre a tela inteira só em 66,73–66,80 (os quadros 2002–2004, em volta do corte
// 66,767); a borda de trás também é crista (ondulada, com espuma), nunca uma reta, e a água se desfaz em 66,80–66,95 (a noite
// aparece por trás enquanto ela sobe). Conserto 2: a água é mais curta (HO 2550 → 2260) e some mais cedo (66,78–66,88): tela
// cheia só em 2002–2003 (0,07 s), e o azul vazio que ficava em 66,75–66,95 perde ≈ 2,5 quadros (a noite aparece já em 2004)
const O0 = 66.518, O1 = 67.018, HO = 2260;
const crista = (alto: number, baixo: number, fase: number) =>
  Array.from({ length: 13 }, (_, i) => `Q ${i * 90 + 45} ${(i + fase) % 2 ? baixo : alto} ${i * 90 + 90} 0`).join(" ");
const Onda: React.FC = () => {
  const NOW = useNow(), u = lin(NOW, O0, O1);
  if (u <= 0 || u >= 1) return null;
  const top = 1945 - 4505 * u, fim = top - 10 + HO, cauda = crista(-50, 36, 1), op = 1 - io(lin(NOW, 66.78, 66.88));
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden", opacity: op }}>
      <svg width={1160} height={80} style={{ position: "absolute", left: -40, top: top - 50 }} viewBox="0 -40 1160 80">
        <path d={`M 0 0 ${crista(-30, 20, 0)} L 1160 40 L 0 40 Z`} fill="#f2ead3" />
      </svg>
      <div style={{ position: "absolute", left: -40, top: top - 10, width: 1160, height: HO,
        background: "linear-gradient(#f2ead3 0, #d9e7e6 50px, #2f7b8a 160px, #14495f 800px, #0d2e4a 1500px, #121a44 2260px)" }} />
      <svg width={1160} height={140} style={{ position: "absolute", left: -40, top: fim - 60 }} viewBox="0 -60 1160 140">
        <path d={`M 0 -60 L 0 0 ${cauda} L 1170 -60 Z`} fill="#121a44" />
        <path d={`M 0 0 ${cauda}`} fill="none" stroke="rgba(214,230,244,.5)" strokeWidth={9} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const KZ: Cam = ver(TAR, [362, 928], 7.25, 2.15);
const CAM_TAR: Key[] = [KV(P_OUT, P0), KV(CINCO, avAt(CINCO), 0, "l"),
  KV(62.05, ver(TAR, [380, 960], 7.3, 1.25), 0, "io"),           // o círculo das barbatanas
  KV(63.1, ver(TAR, [372, 965], 7.3, 1.33), 0, "l"),
  KV(63.45, ver(TAR, [362, 935], 7.25, 2.0), 0, "o"),            // «zapatos»: perto
  KV(65.0, KZ, 0, "l"), KV(66.4, ver(TAR, [360, 925], 7.25, 2.28), 0, "l"), KV(67.0, ver(TAR, [360, 920], 7.25, 2.34), 0, "l")];
const sTAR: Shot = { a: T_TAR, b: T_REL, fade: 0.12, hits: [CINCO], flash: [], linhas: false, focus: 7.3,
  layers: [FONT, ...fatias(TAR),
    pic(TAR, VELW, TARDE, { to: LLEGABAN, mv: boia(9) }),
    pic(TAR, RA, TARDE, { from: LLEGABAN, to: 63.46, mv: mvs(boia(9, 0.7), (t) => ({ s: 1 + 0.06 * bump(t, LLEGABAN + 0.05, 0.08), rot: 2.5 * Math.sin((t - LLEGABAN) * 3.1),
      o: 1 - lin(t, 63.25, 63.45) })) }),
    aleta(195, 285, 7.6, 61.95, 63.05), aleta(255, 345, 7.62, 62.1, 63.1), aleta(25, 150, 6.9, 62.0, 63.12),
    pic(TAR, BALSA_T, TARDE, { from: 63.25, mv: mvs(boia(10, 0.6), (t) => ({ o: lin(t, 63.25, 63.45) })) }),
    pic(TAR, ZAP, TARDE, { from: 63.25, mv: mvs(boia(10, 0.6), (t) => ({ o: lin(t, 63.25, 63.45), rot: -4 * bump(t, 65.12, 0.09) + 3 * bump(t, 65.42, 0.12) - 4.5 * bump(t, 65.98, 0.1),
      dy: -dP(TAR, 3 * (bump(t, 64.4, 0.1) + bump(t, 65.12, 0.09) + bump(t, 65.98, 0.1))) })) }),
    tela(CAM_TAR, 4.5, <Onda />, { from: O0, to: O1 })],
  cam: CAM_TAR };

// =====================================================================================================================
// REL · 66,767 → 73,767 · «¿Cuántas veces miras la hora en un día? Él miraba su reloj cada dos o tres minutos. Y en diez días,
// ese reloj nunca se atrasó.»
// =====================================================================================================================
const MIRAS = 67.3, LUPA = 70.86, NUNCA = 72.33;
const horaReloj = (t: number) => 15 + 27 / 60 + (t - 66.7) / 3600;
const horaLupa = (t: number) => 6 - 30 * Math.pow(1 - lin(t, 70.95, NUNCA), 3); // os ponteiros correm e param às 6 (o amanhecer)
const Lupa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (NOW < LUPA) return null;
  const k = 0.55 + 0.45 * outBack((NOW - LUPA) / 0.25), g = NOW >= NUNCA ? 0.45 + 0.55 * Math.exp(-(NOW - NUNCA) / 0.45) : 0, rim = w * 0.06;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      {g > 0 ? <div style={{ position: "absolute", inset: -w * 0.28, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,214,90,${0.9 * g}) 42%, rgba(255,200,60,0) 70%)` }} /> : null}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#1e1818", boxShadow: "0 10px 24px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: rim, top: rim }}><Mostrador w={w - 2 * rim} hora={horaLupa(NOW)} /></div>
      {g > 0 ? <div style={{ position: "absolute", inset: rim * 0.3, borderRadius: "50%", border: `${rim * 0.7}px solid ${OURO}`, opacity: g }} /> : null}
    </div>
  );
};
const Linha: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.25));
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <line x1={0} y1={h} x2={w * p} y2={h - h * p} stroke="#1e1818" strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={h} x2={w * p} y2={h - h * p} stroke="#f4efe3" strokeWidth={4} strokeLinecap="round" strokeDasharray="14 10" />
    </svg>
  );
};
// a praia dentro do mostrador: a mesma pintura e as mesmas peças do 1º quadro do plano PLA
const BALSA_P: Pc = { src: "obj-balsa", px: 300, py: 940, ph: 170, d: 10.0, base: true };
const VELP: Pc = { src: "velasco-playa", px: 430, py: 1072, ph: 125, d: 9.0, flip: true, base: true };
const PlayaFoto: React.FC = () => <><PecaImg p={BALSA_P} /><PecaImg p={VELP} /></>;
// conserto 1: a câmera fica perto de Velasco o tempo todo (ele ≈ 40% da altura, a balsa ≈ 20%); a lupa é menor e sai do pulso
// para o alto, junto da cabeça, para caber no mesmo enquadramento. A íris tem o raio do mostrador da lupa (0,44 × LUPA_S)
const LUPA_C: V2 = [445, 830], LUPA_S = 100, PULSO: V2 = [374, 932];
const W_PLA = iris(NOC, LUPA_C, 7.15, (0.44 * LUPA_S) / (0.348 * 0.8113), 72.92, T_PLA - U, PLA, <PlayaFoto />);
const KL: Cam = ver(NOC, [393, 910], 7.22, 2.82);
const CAM_REL: Key[] = [KV(T_REL, ver(NOC, [480, 830], 5.0, 1.03)),
  KV(67.6, ver(NOC, [498, 830], 5.0, 1.08), 0, "l"),              // o celular entra com a mesma hora
  KV(68.45, ver(NOC, [505, 836], 5.0, 1.1), 0, "l"),
  KV(69.1, ver(NOC, [372, 985], 7.3, 2.85), 0, "io"),             // «Él miraba su reloj»: ele, de noite, de perto
  KV(70.45, ver(NOC, [372, 982], 7.3, 2.95), 0, "l"),
  KV(71.05, ver(NOC, [390, 917], 7.25, 2.75), 0, "io"),           // a lupa sai do pulso (ele e a lupa no quadro, abaixo de «10 DÍAS»)
  KV(72.5, ver(NOC, [392, 912], 7.23, 2.8), 0, "io"),
  ...mergulho(72.92, T_PLA - U, KL, W_PLA)];
const sREL: Shot = { a: T_REL, b: T_PLA, fade: 0, focus: (t) => 5 + 2.3 * lin(t, 68.45, 69.0),
  layers: [FONT, ...fatias(NOC),
    pic(NOC, VELW, NOITE, { mv: mvs(boia(9), (t) => ({ rot: 2 * (bump(t, 69.45, 0.12) + bump(t, 69.95, 0.12) + bump(t, 70.45, 0.12)) })) }),
    Hc(NOC, (w, h) => <Reloj w={w} h={h} hora={horaReloj} />, [360, 800], 5.0, 349, 700, { to: 68.95,
      mv: (t) => ({ dy: dP(NOC, 950 * Math.pow(lin(t, 68.42, 68.9), 2)), rot: 1.8 * Math.sin((t - 66.7) * 1.3) - 6 * lin(t, 68.42, 68.9) }) }),
    Hc(NOC, (w, h) => <Celular w={w} h={h} />, [662, 860], 5.1, 215, 440, { from: MIRAS, to: 68.85,
      mv: (t) => ({ dx: dP(NOC, 480 * (1 - outC(lin(t, MIRAS, MIRAS + 0.32))) + 520 * Math.pow(lin(t, 68.4, 68.8), 2)), rot: 4 * (1 - outC(lin(t, MIRAS, MIRAS + 0.4))) - 1.5 }) }),
    Hc(NOC, (w, h) => <Linha w={w} h={h} t0={LUPA} />, [(PULSO[0] + LUPA_C[0]) / 2, (PULSO[1] + LUPA_C[1]) / 2], 7.22, LUPA_C[0] - PULSO[0], PULSO[1] - LUPA_C[1], { from: LUPA }),
    Hc(NOC, (w, h) => <Lupa w={w} h={h} />, LUPA_C, 7.2, LUPA_S, LUPA_S, { from: LUPA }),
    W_PLA.layer,
    tela(CAM_REL, 4.5, <Onda />, { to: O1 })],
  cam: CAM_REL };

// =====================================================================================================================
// PLA · 73,767 → 80,100 · «La mañana del 9 de marzo, la balsa llegó a una playa. Un campesino lo encontró, y él le preguntó:
// ¿Qué país es este? Colombia.» → mergulho no céu do amanhecer → cen-salon vazio (costura B → C)
// =====================================================================================================================
const LLEGO = 75.28, CAMPESINO = 76.2, PREGUNTO = 77.42, QUE = 77.98, COL = 79.2;
const CAMP: Pc = { src: "campesino-burro", px: 900, py: 1080, ph: 330, d: 8.5 }; // anda até px 620
const Colombia: React.FC = () => {
  const NOW = useNow();
  if (NOW < COL) return null;
  const k = 0.5 + 0.5 * outBack((NOW - COL) / 0.22), o = 1 - lin(NOW, 79.92, 80.06);
  return (
    <div style={{ width: 1080, height: 1920, position: "relative" }}>
      <div style={{ position: "absolute", top: 470, left: 0, width: 1080, textAlign: "center", opacity: o, transform: `scale(${k}) rotate(-3deg)` }}>
        <span style={{ fontFamily: "Baloo", fontSize: 170, lineHeight: 1.05, color: OURO, WebkitTextStroke: "22px #000", paintOrder: "stroke fill",
          textShadow: "0 0 40px rgba(255,190,60,.85), 0 8px 0 rgba(0,0,0,.5)" }}>COLOMBIA</span>
      </div>
    </div>
  );
};
// conserto 2: a íris e o mergulho acabam 1 quadro antes (2401, era 2402): nenhum quadro de janela com borda antes da costura;
// 2402 repete o enquadramento cheio, igual ao 1º quadro do C (que não mudou)
const W_SAL = iris(PLA, [300, 470], 9.5, 340, 79.5, T_C - 2 * U, SAL);
const KC: Cam = ver(PLA, [500, 830], 9, 1.42);
const CAM_PLA: Key[] = [KV(T_PLA, [0, 0, 0]),
  KV(74.9, ver(PLA, [360, 930], 10, 1.25), 0, "io"),             // a balsa encalhada, «9 DE MARZO»
  KV(75.95, ver(PLA, [380, 950], 10, 1.32), 0, "l"),
  KV(76.75, ver(PLA, [560, 960], 9, 1.35), 0, "io"),             // o camponês chega
  KV(77.6, ver(PLA, [505, 975], 9, 1.55), 0, "io"),              // «le preguntó»
  KV(78.9, ver(PLA, [492, 965], 9, 1.62), 0, "l"),
  KV(79.25, ver(PLA, [540, 880], 9, 1.38), 0, "o"),              // «Colombia»
  KV(79.42, ver(PLA, [525, 862], 9, 1.4), 0, "l"),
  ...mergulho(79.5, T_C - 2 * U, KC, W_SAL)];
const sPLA: Shot = { a: T_PLA, b: T_C, fade: 0, hits: [COL], flash: [COL], linhas: false, focus: 9.2, desf: desf(T_PLA),
  layers: [FONT, ...fatias(PLA),
    L(PLA, BALSA_P, { mv: (t) => ({ dx: dP(PLA, 16 * outC(lin(t, LLEGO - 0.08, LLEGO + 0.45))), dy: -dP(PLA, 5 * bump(t, LLEGO + 0.15, 0.15)), rot: -2 * bump(t, LLEGO + 0.1, 0.2),
      o: 1 - lin(t, 79.48, 79.68) }) }), // somem no mergulho (perto da câmera ficavam enormes)
    Gente(PLA, VELP, { life: 0.3, mv: (t) => ({ rot: -3 * bump(t, PREGUNTO + 0.1, 0.18) - 2 * bump(t, QUE + 0.3, 0.2), o: 1 - lin(t, 79.5, 79.7) }) }),
    Gente(PLA, CAMP, { life: 0.5, from: 76.05, mv: mvs(anda(CAMPESINO, 77.35, -dP(PLA, 280), 7), (t) => ({ s: 1 + 0.03 * bump(t, COL + 0.05, 0.1), o: 1 - lin(t, 79.55, 79.75) })) }),
    Hc(PLA, (w, h) => <Balao w={w} h={h} t0={QUE} t1={79.05} txt={["¿QUÉ PAÍS", "ES ESTE?"]} tx={0.82} />, [400, 860], 8.9, 220, 120, { from: QUE, to: 79.27 }),
    W_SAL.layer,
    tela(CAM_PLA, 4.5, <Colombia />, { from: COL })],
  cam: CAM_PLA };

export const SHOTS_B: Shot[] = [sMAR, sNOC1, sTAR, sREL, sPLA];
export const CARTOES_B: Cartao[] = []; // sem prova real neste capítulo (o cartão do Caldas é do A)
// um rótulo por batida (só o que a voz diz), nunca dois juntos; a faixa de 8% a 17% fica livre enquanto cada um está na tela
export const ROTULOS_B: Rotulo[] = [
  { a: 45.45, b: 47.2, txt: "SU COMPAÑERO DE LITERA" },
  { a: 48.75, b: 50.6, txt: "CONTRA EL VIENTO" },
  { a: 54.98, b: 56.4, txt: "4 DÍAS DE BÚSQUEDA" },
  { a: CINCO, b: 63.25, txt: "LAS 5 DE LA TARDE" },
  { a: 69.36, b: 70.78, txt: "CADA 2 O 3 MINUTOS" },
  { a: 71.11, b: 72.85, txt: "10 DÍAS", cor: "ouro" },
  { a: 74.42, b: 76.15, txt: "9 DE MARZO" },
];
export const SHOTS = SHOTS_B; // para o confere.ts
