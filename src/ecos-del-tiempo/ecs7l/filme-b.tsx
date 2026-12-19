// ECS7 longo · capítulo B · T_B (56,80) → T_C (110,53) · blocos 4–5 (Xochimilco; a volta à calçada; o mordomo; +60).
// Planos e costuras (tempos das palavras de palavras.json, voz final de 19/12):
//   XO   Xochimilco (56,80–83,0): abre vazio 0,3 s (costura A→B); Cortés a cavalo; «desplomó» o cavalo desaba (impacto) e
//        ele cai; o cavalo deitado, ofegante («de gordo o de cansado»); guerreiros o agarram e outros chegam correndo;
//        Bernal Díaz olhando (rótulo colado); «vivo» brilho dourado em Cortés; Olea e dois tlaxcaltecas chegam (rótulo);
//        «espadazos» os capitães voam (impacto); Cortés montado com o pano na cabeça; Olea ferido, amparado → mergulho na
//        água do canal, que mostra o quadro 0
//   CAL2 a calçada no MESMO enquadramento do quadro 0 (83,0–97,73): puxões; Olea chega de novo; 4 capitães caem com
//        1 · 2 · 3 · 4 (o «4» em «cuatro», impacto); «murió» Olea cai (impacto sem flash); silêncio 93,02–93,82 com a
//        câmera parada no capacete dele; dois espanhóis tiram Cortés da água; ele aparece a cavalo → mergulho na poça
//   AZO  a rua sob os telhados (97,73–104,47): o mordomo com o 2º cavalo; guerreiros descem dos telhados; «llevaron» preso;
//        «Vivo.» brilho dourado → mergulho no fim da rua
//   PAL  o palácio (104,47–106,67): Cuauhtémoc no trono (rótulo, sem selo de prova); o mordomo é trazido → mergulho na porta
//   LEJ2 a calçada de longe (106,67–T_C): a fila de amarrados vai para a cidade; «+60» dourado em «sesenta» (impacto) →
//        mergulho na água do lago, que mostra o acampamento vazio (costura B→C)
import "../ecs7/medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Layer, Mv } from "../vertical/motor";
import type { Shot } from "../ecs7/motor";
import type { Cartao } from "../ecs7/cartoes";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, PecaImg, largura } from "../ecs7/pecas";
import type { Pc, Cam } from "../ecs7/pecas";
import { CalNaFoto } from "../ecs7/filme";
import { U, q, T_B, T_C, OURO } from "./tempos";

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
const XO = cena("cen-xochimilco", [40, 21.23, 12.48, 8.65, 6], 1024, 1536);
const CAL = cena("cen-calzada", [40, 40, 13.71, 10.03, 6], 1024, 1536);
const AZO = cena("cen-azoteas", [40, 40, 15.63, 7.86, 6], 1024, 1536);
const PAL = cena("cen-palacio", [40, 30.66, 17.78, 10.05, 6], 1024, 1536);
const LEJ = cena("cen-calzada-lejos", [40, 23.07, 11.94, 7.89, 6], 1024, 1536);
const CMP = cena("cen-campamento", [40, 40, 13.93, 9.65, 6], 1024, 1536);

// cortes: começo de cada plano
const T_CAL2 = q(2490), T_AZO = q(2932), T_PAL = q(3134), T_LEJ2 = q(3200);

// ---------- movimentos (cópia do ecs7/filme.tsx) ----------
const bal = (k: number, a = 0.9, t0 = 0) => (t: number): Mv => ({ rot: a * Math.sin((t - t0) * (2.2 + k * 0.37)), s: 1 + 0.008 * Math.sin((t - t0) * (4.8 + k * 0.5)) });
const pul = (t: number, ts: number[], w = 0.12) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7); // plano que começa num portal: nítido no corte
const corre = (t0: number, t1: number, c: Cena, dx: number, dy = 0, passo = 10) => (t: number): Mv => {
  const p = outC(lin(t, t0, t1));
  return { dx: dP(c, dx * (1 - p)), dy: dP(c, dy * (1 - p)) - (t > t0 && t < t1 ? dP(c, passo * Math.abs(Math.sin(t * 13))) : 0) };
};

// câmera que enquadra um ponto (ver) mas nunca mostra a beirada de baixo nem as dos lados de uma fatia da frente: se o alvo
// está baixo demais, a câmera fica no limite e o alvo desce na tela (confere.ts acusava até 500 px de beirada)
const cabe = (c: Cena, [x, y, z]: Cam): Cam => {
  let cx = x, cy = y;
  for (const d of c.ds.slice(1)) {
    if (d - z < 0.3) continue;
    const s = F / (d - z), yb = ((c.H / 2) * pxc(c) * d) / F - FRAME.H2 / s - 4, xb = ((c.W / 2) * pxc(c) * d) / F - FRAME.W2 / s - 4;
    cy = Math.min(cy, yb); if (xb > 0) cx = Math.max(-xb, Math.min(xb, cx));
  }
  return [cx, cy, z];
};
const V = (c: Cena, p: V2, d: number, m: number, off = 0): Cam => cabe(c, ver(c, p, d, m, off));

// ---------- peças em HTML (cópia do ecs7/filme.tsx) ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
// liso: a faixa cor de água no pé do recorte (camada nítida) só casa com a água desfocada do cenário no enquadramento do
// quadro 0; com a câmera fora dele ela virava uma caixa de borda dura (crítico, 90,5–99 s). A partir de `liso` a faixa some
// em 0,45 s e o pé do recorte vira transparente (máscara): a água do próprio cenário aparece por trás em qualquer enquadramento.
const Clip: React.FC<{ w: number; h: number; s: string; frac: number; flip?: boolean; afunda?: number; giro?: number; liso?: number }> = ({ w, h, s, frac, flip, afunda, giro = 0, liso }) => {
  const NOW = useNow(), p = afunda === undefined ? 0 : outC(lin(NOW, afunda, afunda + 0.55));
  const k = liso === undefined ? 0 : lin(NOW, liso, liso + 0.45), fx = Math.min(h * 0.16, 70);
  const mask = k > 0 ? `linear-gradient(to bottom, #000 0, #000 calc(100% - ${(fx * 1.3).toFixed(1)}px), rgba(0,0,0,${(1 - k).toFixed(3)}) 100%)` : undefined;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={img(s)} maxRetries={10} style={{ position: "absolute", left: 0, top: p * h * 1.05, width: w, height: h / frac,
        transform: `${flip ? "scaleX(-1) " : ""}rotate(${(flip ? -1 : 1) * giro * p}deg)`, transformOrigin: "50% 60%" }} />
      {k < 1 ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: fx, opacity: 1 - k, background: "linear-gradient(rgba(52,66,70,0), rgba(52,66,70,.92))" }} /> : null}
    </div>
  );
};
type Ag = { p: Pc; f: number };
const agua = (c: Cena, a: Ag, o: { afunda?: number; giro?: number; liso?: number } & Partial<Layer> = {}): Layer => {
  const { afunda, giro, liso = T_CAL2 + 0.05, ...extra } = o;
  return Hc(c, (w, h) => <Clip w={w} h={h} s={a.p.src} frac={a.f} flip={a.p.flip} afunda={afunda} giro={giro} liso={liso} />,
    [a.p.px, a.p.py - (a.p.ph * a.f) / 2], a.p.d, largura(a.p), a.p.ph * a.f, extra);
};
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
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06 * fs / 0.6}px solid ${OURO}`, borderRadius: h * 0.16 * Math.min(1, fs / 0.6), padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: fs < 0.6 ? 1.12 : 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 * fs / 0.6 }}>{t}</div>
    </div>
  );
};
// rótulo colado em quem ele nomeia (faixa escura, aro dourado), entra com soco e some em 0,15 s
const rotulo = (c: Cena, t: string, p: V2, d: number, pw: number, ph: number, a: number, b: number, fs = 0.6, mv?: (t: number) => Mv) =>
  Hc(c, (w, h) => <Faixa w={w} h={h} t={t} from={a} fs={fs} lado={0.18} />, p, d, pw, ph, { from: a, to: b, mv: mvs(mv, aparece(a, 0.01, b - 0.15, 0.15)) });
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode, filtro?: string) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const inner = <div style={{ width: w, height: hp, filter: filtro }}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></div>;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}>{inner}</Iris>, w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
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
const respingo = (c: Cena, a: Ag, t0: number) => Hc(c, (w, h) => <Respingo w={w} h={h} t0={t0} />, [a.p.px, a.p.py], a.p.d - 0.02, 300, 130, { from: t0, to: t0 + 0.65 });
const Mais: React.FC<{ w: number; h: number; t0: number; t1: number; n: number }> = ({ w, h, t0, t1, n }) => {
  const NOW = useNow(), v = Math.round(n * outC(lin(NOW, t0, t1))), k = NOW >= t1 ? 1 + 0.25 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.82, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill",
        textShadow: "0 0 30px rgba(255,190,60,.7)", transform: `scale(${k})`, display: "inline-block" }}>+{v}</span>
    </div>
  );
};
// brilho dourado em quem foi levado VIVO (cor é texto): luz em "screen" por cima (não esconde a pessoa) e um anel dourado
// que abre em 0,6 s a partir de t0; mv = o mesmo movimento de quem ele marca
const Aura: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t0 + 0.6), pulso = 0.8 + 0.2 * Math.sin((NOW - t0) * 6);
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 0.85 * pulso * outC(lin(NOW, t0, t0 + 0.15)),
        background: "radial-gradient(circle, rgba(255,214,90,.75) 0, rgba(255,190,60,.35) 40%, rgba(255,190,60,0) 68%)" }} />
      {p < 1 ? <div style={{ position: "absolute", left: w * (0.5 - 0.42 * outC(p)), top: h * (0.5 - 0.42 * outC(p)), width: w * 0.84 * outC(p), height: h * 0.84 * outC(p),
        borderRadius: "50%", border: `${w * 0.03}px solid rgba(255,214,90,${1 - p})`, boxShadow: `0 0 ${w * 0.05}px rgba(255,190,60,${1 - p})` }} /> : null}
    </div>
  );
};
const aura = (c: Cena, p: V2, d: number, s: number, t0: number, sai?: number, mv?: (t: number) => Mv) =>
  Hc(c, (w, h) => <Aura w={w} h={h} t0={t0} />, p, d, s, s, { from: t0, mv: mvs(mv, aparece(t0, 0.01, sai, 0.3)) });

// =====================================================================================================================
// XO · 56,80 → 83,0 · «Dos meses y medio antes, en Xochimilco, el caballo de Cortés se desplomó, de gordo o de cansado. Lo
// tiraron al suelo, y llegaron corriendo más guerreros. Un soldado que estaba ahí, Bernal Díaz, lo dejó escrito: querían
// llevárselo vivo. Mientras lo agarraban, llegó uno de sus soldados, Cristóbal de Olea, y le abrió paso a espadazos. Cortés
// salió con la cabeza herida. Olea, con tres cuchilladas.»
// =====================================================================================================================
const T_DES = 59.9, T_ESP = 76.14, T_MONTA = 77.4;
const dC = XO.ds[3] - 0.05, dF = XO.ds[4] - 0.05; // pé no meio do caminho (p3, até ≈ y 1150) / na frente (p4, de ≈ y 1180)
// o cavalo e o tombo no meio do caminho; o que vem depois (Cortés no chão, capitães, Olea, Bernal) na fatia da frente, para
// a câmera poder chegar perto sem a beira do caminho (p4) subir por cima deles
const CAB: Pc = { src: "cortes-caballo", px: 560, py: 1090, ph: 250, d: dC };
const CAI: Pc = { src: "caballo-caido", px: 600, py: 1100, ph: 150, d: dC };
const CCA: Pc = { src: "cortes-cae", px: 470, py: 1255, ph: 100, d: dF - 0.01 };
const CA2: Pc = { src: "capitan-2", px: 320, py: 1272, ph: 235, d: dF - 0.02, flip: true };
const CA3: Pc = { src: "capitan-3", px: 610, py: 1278, ph: 235, d: dF - 0.02 };
const BER: Pc = { src: "bernal-joven", px: 830, py: 1420, ph: 430, d: dF };
const OLX: Pc = { src: "olea-golpe", px: 250, py: 1440, ph: 280, d: dF - 0.03 };
const TL1: Pc = { src: "tlax-1", px: 100, py: 1400, ph: 310, d: dF - 0.02, flip: true };
const TL2: Pc = { src: "tlax-2", px: 470, py: 1480, ph: 300, d: dF - 0.04 };
const OHE: Pc = { src: "olea-herido", px: 430, py: 1420, ph: 400, d: dF };
const CAB2: Pc = { src: "cortes-caballo", px: 600, py: 1100, ph: 330, d: dC };
// os guerreiros que chegam correndo: dois pela ponte (p1), um pelo caminho (p2), um pela frente (p4)
const CORREM: [Pc, number][] = [
  [{ src: "guerrero-golpe", px: 360, py: 600, ph: 110, d: XO.ds[1] - 0.1 }, 63.85],
  [{ src: "guerrero-cuerda", px: 640, py: 602, ph: 112, d: XO.ds[1] - 0.1, flip: true }, 64.05],
  [{ src: "guerrero-golpe", px: 600, py: 880, ph: 190, d: XO.ds[2] - 0.1, flip: true }, 64.3],
  [{ src: "guerrero-cuerda", px: 720, py: 1250, ph: 260, d: dF - 0.05, flip: true }, 64.6],
];
// arrasto de Cortés pelos capitães em «querían llevárselo vivo»
const arr = (t: number): Mv => ({ dx: -dP(XO, 70 * outC(lin(t, 69.6, 71.6))) });
const W0 = iris(XO, [205, 1120], dC - 0.1, 90, 81.9, T_CAL2 - U, CAL, <CalNaFoto />);
const KX: Cam = V(XO, [330, 1150], dC, 1.3);
const sXO: Shot = { a: T_B, b: T_CAL2, fade: 0, hits: [T_DES, T_ESP], flash: [T_DES], linhas: false,
  focus: (t) => dC - 2.6 * lin(t, 62.2, 62.6) + 2.6 * lin(t, 77.2, 77.6) - 2.6 * lin(t, 79.7, 80.1) + 2.6 * lin(t, 81.6, 82.0),
  desf: (t) => lin(t, T_B + 0.1, T_B + 0.7), atmos: { poeira: 10, seed: 57, de: T_B + 0.1, raios: { x: 0.8, ang: -16, forca: 0.3 } },
  layers: [FONT, ...fatias(XO),
    // o cavalo com Cortés entra trotando para a direita (0,3 s depois do corte) e desaba em «desplomó»
    Gente(XO, CAB, { life: 0, shadow: true, from: T_B + 0.3, to: T_DES, mv: (t) => { const p = lin(t, T_B + 0.3, T_DES);
      return { dx: -dP(XO, 170 * (1 - p)), dy: -dP(XO, 9 * Math.abs(Math.sin(t * 11))), rot: 1.5 * Math.sin(t * 11) + 7 * lin(t, T_DES - 0.3, T_DES), o: clamp((t - T_B - 0.3) / 0.15) }; } }),
    // deitado de barriga: na pancada ele tomba girado e assenta (o desenho saiu de pernas dobradas)
    Gente(XO, CAI, { life: 0, shadow: true, from: T_DES, to: T_MONTA, mv: (t) => { const p = lin(t, T_DES, T_DES + 0.35);
      return { dy: -dP(XO, 26 * Math.sin(Math.min(1, p * 1.6) * Math.PI) * (1 - p)), rot: 16 * (1 - outC(p)) - 3 * Math.sin(p * Math.PI * 2) * (1 - p),
        // ofegante: a barriga sobe e desce (o leve humor do «de gordo o de cansado»)
        s: 1 + 0.035 * Math.max(0, Math.sin((t - T_DES) * 7)) * lin(t, 60.5, 60.8) }; } }),
    // Cortés voa da sela para a frente e cai no chão
    L(XO, { ...CCA, base: true }, { from: T_DES, to: T_MONTA, mv: mvs(arr, (t) => { const p = lin(t, T_DES, T_DES + 0.4);
      return { dx: dP(XO, 90 * (1 - outC(p))), dy: -dP(XO, 170 * (1 - p) + 60 * Math.sin(p * Math.PI)), rot: -80 * (1 - outC(p)) + (t > 62.6 && t < 63.7 ? 3 * Math.sin(t * 20) : 0),
        o: 1 - lin(t, T_MONTA - 0.2, T_MONTA) }; }) }),
    // «Lo tiraron al suelo»: dois capitães pulam em cima e o seguram; «espadazos» um voa e o outro recua
    Gente(XO, CA2, { life: 0.6, from: 62.45, swap: [[T_ESP, "capitan-cae.png"]], mv: mvs(arr, corre(62.45, 62.85, XO, -200), (t) => ({ dx: -dP(XO, 150 * outC(lin(t, T_ESP, T_ESP + 0.4))), rot: -20 * outC(lin(t, T_ESP, T_ESP + 0.4)),
      o: 1 - lin(t, T_ESP + 0.5, T_ESP + 0.8) })) }),
    Gente(XO, CA3, { life: 0.6, from: 62.6, mv: mvs(arr, corre(62.6, 63.0, XO, 230), (t) => ({ dx: dP(XO, 190 * outC(lin(t, T_ESP + 0.05, T_ESP + 0.45))), o: 1 - lin(t, T_ESP + 0.6, T_ESP + 0.9) })) }),
    ...CORREM.map(([p, t0], i) => Gente(XO, p, { life: 0, from: t0, to: T_ESP + 0.9, mv: mvs(corre(t0, t0 + 1.1, XO, (p.flip ? 1 : -1) * 260, -40, 6),
      (t) => ({ dx: dP(XO, (i % 2 ? 1 : -1) * 120 * outC(lin(t, T_ESP + 0.1 * i, T_ESP + 0.5 + 0.1 * i))), o: 1 - lin(t, T_ESP + 0.55, T_ESP + 0.9) })) })),
    // Bernal Díaz olhando, na beira do canal; o nome colado sobre a cabeça dele
    Gente(XO, BER, { life: 0.5, from: 65.9, to: 72.0, mv: mvs(corre(65.9, 66.5, XO, 120), aparece(65.9, 0.15, 71.6, 0.3)) }),
    rotulo(XO, "BERNAL DÍAZ", [790, 1030], dF - 0.06, 300, 64, 67.65, 69.3),
    // «querían llevárselo vivo»: os dois o puxam para trás; brilho dourado nele em «vivo»
    aura(XO, [470, 1215], dF - 0.05, 330, 71.17, 72.9, arr),
    // Olea e os tlaxcaltecas chegam pela frente; «espadazos» golpes
    Gente(XO, TL1, { life: 0.6, shadow: true, from: 72.2, to: 79.9, mv: mvs(corre(72.2, 73.3, XO, -300), (t) => ({ rot: -10 * Math.exp(-Math.pow((t - T_ESP - 0.1) / 0.1, 2)) })) }),
    Gente(XO, OLX, { life: 0, shadow: true, from: 72.6, to: 80.0, mv: mvs(corre(72.6, 73.7, XO, -380), (t) => ({
      dx: dP(XO, 60 * Math.exp(-Math.pow((t - 75.75) / 0.12, 2)) + 70 * Math.exp(-Math.pow((t - T_ESP + 0.02) / 0.1, 2)) + 40 * outC(lin(t, T_ESP, T_ESP + 0.3))) })) }),
    Gente(XO, TL2, { life: 0.6, shadow: true, from: 72.4, to: 79.9, mv: corre(72.4, 73.5, XO, -420) }),
    rotulo(XO, "CRISTÓBAL\nDE OLEA", [250, 1105], dF - 0.08, 330, 110, 74.42, 76.05, 0.4, (t) => ({ dx: dP(XO, 40 * outC(lin(t, T_ESP, T_ESP + 0.3))) })),
    // Cortés montado de novo, com o pano na cabeça; Olea ferido, amparado
    Gente(XO, CAB2, { life: 0.5, from: T_MONTA, mv: (t) => ({ dy: -dP(XO, 14 * Math.sin(lin(t, T_MONTA, T_MONTA + 0.22) * Math.PI)), rot: 1.2 * Math.sin(t * 3), o: clamp((t - T_MONTA) / 0.12) }) }),
    Gente(XO, OHE, { life: 0.4, from: 79.95, mv: (t) => ({ rot: -2 + 2.5 * Math.sin(t * 2.2), dx: dP(XO, -20 + 20 * outC(lin(t, 79.95, 80.4))), o: clamp((t - 79.95) / 0.15) }) }),
    W0.layer],
  cam: [KV(T_B, [0, 0, 0]), KV(58.4, V(XO, [520, 980], dC, 1.18), 0, "io"), KV(59.75, V(XO, [560, 1000], dC, 1.32), 0, "io"),
    KV(60.4, V(XO, [520, 1070], dC, 1.38), -1.5, "o"), KV(62.25, V(XO, [690, 1050], dC, 1.85), 2.5, "io"),
    KV(63.4, V(XO, [440, 1150], dF, 1.4), 0, "io"), KV(65.5, V(XO, [520, 930], dC, 1.08), 0, "io"),
    KV(66.6, V(XO, [790, 1140], dF, 1.45), 0, "io"), KV(68.5, V(XO, [795, 1130], dF, 1.52), 0, "l"),
    KV(69.8, V(XO, [430, 1160], dF, 1.42), 0, "io"), KV(71.6, V(XO, [390, 1160], dF, 1.52), 0, "l"),
    KV(72.9, V(XO, [300, 1230], dF, 1.25), 0, "io"), KV(74.6, V(XO, [290, 1210], dF, 1.38), 0, "io"), KV(76.0, V(XO, [340, 1220], dF, 1.3), 0, "l"),
    KV(77.0, V(XO, [500, 1100], dC, 1.2), 0, "io"), KV(78.1, V(XO, [590, 900], dC, 1.95), 0, "io"), KV(79.4, V(XO, [592, 880], dC, 2.05), 0, "l"),
    KV(80.5, V(XO, [420, 1180], dF, 1.45), 0, "io"), KV(81.5, V(XO, [400, 1170], dF, 1.5), 0, "l"), ...mergulho(81.9, T_CAL2 - U, KX, W0)] };

// =====================================================================================================================
// CAL2 · 83,0 → 97,73 · «Volvamos a la calzada, al agua del principio. Otra vez lo tenían agarrado. Y otra vez llegó Olea.
// Mató a cuatro de los que lo sujetaban. Y esta vez, Olea murió ahí. [silêncio] A Cortés lo sacaron del agua de los brazos y
// lo subieron a un caballo.» Abre no quadro 0 (câmera em z = 0, tudo nítido, as mesmas peças nos mesmos lugares).
// =====================================================================================================================
const CORT: Pc = { src: "cortes-agua", px: 512, py: 990, ph: 280, d: 9.95, base: true };
const CORA: Ag = { p: CORT, f: 1 };
const F1: Ag = { p: { src: "capitan-3", px: 270, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const F2: Ag = { p: { src: "capitan-2", px: 760, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const B1: Ag = { p: { src: "capitan-1", px: 430, py: 960, ph: 520, d: 9.97, flip: true }, f: 0.62 };
const B2: Ag = { p: { src: "capitan-3", px: 610, py: 960, ph: 520, d: 9.97 }, f: 0.62 };
const A1: Ag = { p: { src: "capitan-2", px: 318, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
const A2: Ag = { p: { src: "capitan-1", px: 706, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
const TS2 = [83.82, 84.76, 85.14, 86.5, 86.84];
const KO = [88.49, 88.74, 88.97, 89.19]; // o 4º cai e o «4» acende em «cuatro» (89,20): 89,19 para acender no quadro 2676
const T_MUR = 92.23, T_FIL = 93.9;
const tir = (dir: number, ts: number[]) => (t: number): Mv => ({ dx: dir * dP(CAL, 10 * pul(t, ts)) });
const cap = (a: Ag, dir: number, k: number, ts: number[], t0: number, o: Parameters<typeof agua>[2] = {}) =>
  agua(CAL, a, { ...o, mv: mvs(bal(k, 0.8, t0), tir(dir, ts), o.mv) });
const cortesMv = (ts: number[], t0: number) => mvs(bal(6, 0.6, t0), (t) => ({ rot: 2.2 * pul(t, ts) * Math.sin((t - t0) * 9) }));
const OLE: Pc = { src: "olea-golpe", px: 400, py: 1350, ph: 280, d: 5.95 };
const OCA: Pc = { src: "olea-caido", px: 520, py: 1356, ph: 178, d: 5.95 };
const oleaMv = (t: number): Mv => {
  const ent = 1 - outC(lin(t, 87.5, 88.35)), run = t > 87.5 && t < 88.35 ? -Math.abs(Math.sin(t * 13)) * 12 : 0;
  const lunge = KO.reduce((s, a) => s + 45 * Math.exp(-Math.pow((t - a + 0.05) / 0.1, 2)), 0), adv = 30 * KO.filter((a) => t >= a).length;
  return { dx: dP(CAL, -560 * ent + lunge + adv), dy: dP(CAL, run) };
};
const cae = (a: Ag, t0: number, k: number, dir: number): Layer[] => [
  cap(a, dir, k, TS2, T_CAL2, { to: t0 }),
  // afunda em 0,6 s e sai de cena (antes ficava a caixa vazia do recorte até o fim do plano, na frente do cavalo e do mergulho)
  agua(CAL, { p: { ...a.p, src: "capitan-cae", ph: a.p.ph * 0.9, flip: false }, f: a.f }, { from: t0, to: t0 + 0.7, afunda: t0 + 0.05, giro: 25,
    mv: (t) => ({ dx: dP(CAL, 30 * outC(lin(t, t0, t0 + 0.4))) }) }),
  respingo(CAL, a, t0 + 0.22)];
// a poça do primeiro plano é o portal para a rua dos telhados
const MAY: Pc = { src: "mayordomo-caballo", px: 400, py: 1290, ph: 330, d: AZO.ds[4] - 0.05 };
const AzoFoto: React.FC = () => <PecaImg p={{ ...MAY, base: true }} />;
const W1 = iris(CAL, [650, 1060], 9.85, 70, 96.95, T_AZO - U, AZO, <AzoFoto />);
const K97: Cam = V(CAL, [480, 1020], 9.85, 1.35);
const sCAL2: Shot = { a: T_CAL2, b: T_AZO, fade: 0, hits: [KO[3], T_MUR], flash: [], linhas: false, desf: desf(T_CAL2),
  // o foco só desce para o primeiro plano no começo do mergulho (era 95,9–96,4): até lá Cortés a cavalo, no alto da calçada,
  // fica no desfoque leve da própria calçada, e a câmera de 96,6 olha a calçada (era [330, 950], que o deixava no canto)
  focus: (t) => 10 - 3 * lin(t, 87.4, 87.9) + 2 * lin(t, 88.35, 88.6) - 3 * lin(t, 91.0, 91.8) + 4 * lin(t, 94.0, 94.6) - 4 * lin(t, 96.75, 97.15),
  layers: [FONT, ...fatias(CAL),
    // os dois do fundo seguram as mãos dele até o fim: o da esquerda cede o braço aos espanhóis (94,0); o da direita segura o
    // outro braço, é arrastado junto no puxão e só solta em 95,35, quando Cortés já sobe e some (antes os dois sumiam em 94,0 e Cortés ficava de braços
    // abertos segurando ninguém)
    cap(F1, -1, 1, TS2, T_CAL2, { to: 94.7, mv: aparece(0, 0.01, 94.0, 0.6) }),
    cap(F2, 1, 2, TS2, T_CAL2, { to: 95.7, mv: mvs(aparece(0, 0.01, 95.35, 0.3), (t) => ({ dx: -dP(CAL, 60 * outC(lin(t, 94.5, 95.4))), rot: -5 * lin(t, 94.5, 95.35) })) }),
    ...cae(B1, KO[1], 3, -1), ...cae(B2, KO[2], 4, 1),
    // Cortés: puxado pelos capitães; depois os dois espanhóis o tiram pelos braços (para a esquerda e para cima) e ele some
    agua(CAL, CORA, { to: 95.95, mv: mvs(cortesMv(TS2, T_CAL2), (t) => ({ dx: dP(CAL, -6 * Math.sin((t - T_CAL2) * 3) * (1 - lin(t, 86, 87)) - 90 * outC(lin(t, 94.5, 95.6))),
      dy: -dP(CAL, 40 * outC(lin(t, 94.9, 95.7))), rot: -6 * lin(t, 94.5, 95.3), o: 1 - lin(t, 95.65, 95.95) })) }),
    ...cae(A1, KO[0], 7, -1), ...cae(A2, KO[3], 8, 1),
    ...[[330, 650], [445, 565], [590, 565], [700, 650]].map(([x, y], i) => num(CAL, [x, y], 9.8, 115, [KO[i]], [String(i + 1)], OURO, { mv: aparece(KO[i], 0.01, 90.75, 0.25) })),
    Gente(CAL, OLE, { life: 0, from: 87.45, to: T_MUR, mv: oleaMv }),
    Gente(CAL, OCA, { life: 0, from: T_MUR, mv: (t) => ({ dy: -dP(CAL, 12 * Math.sin(lin(t, T_MUR, T_MUR + 0.2) * Math.PI)) }) }),
    // os dois espanhóis na beira esquerda da água, puxando Cortés pelos braços
    Gente(CAL, { src: "espanoles-tiran", px: 330, py: 1050, ph: 230, d: 9.92 }, { life: 0, shadow: false, from: 93.95,
      mv: mvs(aparece(93.95, 0.25, 95.85, 0.2), (t) => ({ dx: -dP(CAL, 40 * outC(lin(t, 94.5, 95.6))), rot: -7 * lin(t, 94.5, 95.3) + 2 * Math.sin(t * 6) * (t < 95.6 ? 1 : 0) })) }),
    // «lo subieron a un caballo»: Cortés a cavalo, pequeno, no alto da calçada (fatia p2, d 13,71), onde os espanhóis o
    // ergueram, e parte trotando para longe. Pequeno de propósito: o desenho tem a faixa vermelha na cabeça (a ferida de
    // Xochimilco, dois meses antes) e de perto ela lia como ferida na calçada (crítico, falha 9). Desfocado como a calçada
    // (sharp: false): nítido sobre o fundo desfocado ele parecia colado e a faixa ainda se via.
    Gente(CAL, { src: "cortes-caballo", px: 470, py: 700, ph: 72, d: 13.6 }, { life: 0.3, sharp: false, from: 95.75, mv: mvs(aparece(95.75, 0.2), (t) => {
      const p = lin(t, 95.75, T_AZO);
      return { dx: dP(CAL, 30 * p), dy: -dP(CAL, 90 * p + 3 * Math.abs(Math.sin(t * 12))), s: 1 - 0.28 * p, rot: 1.5 * Math.sin(t * 12) };
    }) }),
    W1.layer],
  cam: [KV(T_CAL2, [0, 0, 0]), KV(84.7, V(CAL, [512, 930], 10, 1.32), 0, "io"), KV(85.85, V(CAL, [512, 860], 10, 1.85), 0, "io"),
    KV(87.35, V(CAL, [525, 865], 10, 1.98), 0, "l"), KV(88.25, V(CAL, [420, 985], 8, 1.22), 0, "io"), KV(88.55, V(CAL, [510, 880], 9, 1.12), 0, "o"),
    KV(90.75, V(CAL, [515, 895], 9, 1.2), 0, "l"), KV(91.85, V(CAL, [470, 1160], 7, 1.35), 0, "io"), KV(92.6, V(CAL, [420, 1230], 6, 1.7), 0, "o"),
    KV(92.95, V(CAL, [385, 1238], 6, 1.95), 0, "o"), KV(93.85, V(CAL, [383, 1238], 6, 1.97), 0, "l"),
    KV(94.7, V(CAL, [450, 930], 9.9, 1.4), 0, "io"), KV(95.7, V(CAL, [420, 920], 9.9, 1.45), 0, "l"),
    KV(96.6, V(CAL, [470, 880], 9.9, 1.52), 0, "io"), ...mergulho(96.95, T_AZO - U, K97, W1)] };

// =====================================================================================================================
// AZO · 97,73 → 104,47 · «El mayordomo de Cortés, que le traía otro caballo, no tuvo esa suerte. A él sí se lo llevaron.
// Vivo.» A rua molhada entre as casas: o mordomo puxa o 2º cavalo; guerreiros pulam dos telhados; em «llevaron» ele é
// levado preso; «Vivo.» brilho dourado → mergulho no fim da rua (o palácio).
// =====================================================================================================================
const T_LEV = 102.84, T_VIVO = 103.72;
const PRE: Pc = { src: "mayordomo-preso", px: 470, py: 1300, ph: 360, d: AZO.ds[4] - 0.05 };
const SALTA: [Pc, number, number][] = [
  [{ src: "guerrero-golpe", px: 300, py: 1250, ph: 300, d: AZO.ds[3] - 0.05 }, 100.7, -620],
  [{ src: "guerrero-cuerda", px: 730, py: 1240, ph: 300, d: AZO.ds[3] - 0.05, flip: true }, 101.0, -520],
];
const CUA: Pc = { src: "cuauhtemoc", px: 512, py: 880, ph: 400, d: PAL.ds[3] - 0.05 };
const PalFoto: React.FC = () => <PecaImg p={{ ...CUA, base: true }} />;
const W2 = iris(AZO, [600, 900], AZO.ds[2] - 0.1, 50, 103.95, T_PAL - U, PAL, <PalFoto />);
const KA: Cam = V(AZO, [520, 1000], AZO.ds[3], 1.35);
const sAZO: Shot = { a: T_AZO, b: T_PAL, fade: 0, focus: (t) => AZO.ds[4] + 1.8 * lin(t, 100.2, 100.7) - 1.8 * lin(t, 102.5, 102.9), desf: desf(T_AZO),
  atmos: { poeira: 10, seed: 97, de: T_AZO + 0.1 },
  layers: [FONT, ...fatias(AZO),
    Gente(AZO, MAY, { life: 0, to: T_LEV, mv: (t) => ({ dx: dP(AZO, 70 * lin(t, T_AZO, 100.5)), dy: -dP(AZO, 5 * Math.abs(Math.sin(t * 8))) * (t < 100.5 ? 1 : 0),
      rot: t > 100.5 ? -3 * Math.sin(lin(t, 100.5, 100.9) * Math.PI) : 0 }) }),
    ...SALTA.map(([p, t0, alto], i) => Gente(AZO, p, { life: 0, shadow: false, from: t0, to: T_LEV, mv: (t) => { const u = lin(t, t0, t0 + 0.5);
      return { dy: dP(AZO, alto * (1 - u * u)), dx: dP(AZO, (i ? -1 : 1) * 150 * outC(lin(t, t0 + 0.55, T_LEV - 0.1))), rot: (i ? -1 : 1) * 12 * (1 - u) }; } })),
    Gente(AZO, PRE, { life: 0.5, from: T_LEV, mv: (t) => ({ dx: dP(AZO, 70 + 60 * lin(t, T_LEV, T_PAL)), dy: -dP(AZO, 8 * Math.abs(Math.sin(t * 9))) }) }),
    aura(AZO, [570, 1060], AZO.ds[4] - 0.08, 560, T_VIVO, (t) => ({ dx: dP(AZO, 70 + 60 * lin(t, T_LEV, T_PAL)) })),
    W2.layer],
  cam: [KV(T_AZO, [0, 0, 0]), KV(99.2, V(AZO, [470, 1110], AZO.ds[4], 1.4), 0, "io"), KV(100.4, V(AZO, [520, 1080], AZO.ds[4], 1.5), 0, "l"),
    KV(101.2, V(AZO, [512, 900], AZO.ds[3], 1.08), 0, "io"), KV(102.4, V(AZO, [512, 960], AZO.ds[3], 1.15), 0, "l"),
    KV(103.1, V(AZO, [540, 1110], AZO.ds[4], 1.55), 0, "io"), KV(103.7, V(AZO, [545, 1090], AZO.ds[4], 1.62), 0, "l"), ...mergulho(103.95, T_PAL - U, KA, W2)] };

// =====================================================================================================================
// PAL · 104,47 → 106,67 · «Hasta Cuauhtémoc, el rey azteca.» O salão do palácio: Cuauhtémoc no trono (figura do elenco,
// sem selo de prova), rótulo colado; o mordomo preso é trazido pela esquerda → mergulho na porta atrás do trono.
// =====================================================================================================================
const FILA: Pc[] = [[480, 1010, 50], [400, 1110, 58], [320, 1210, 66]].map(([px, py, ph]) => ({ src: "fila-atados", px, py, ph, d: 7.85 }));
const GUIA: Pc = { src: "guerrero-cuerda", px: 548, py: 942, ph: 62, d: 7.85, flip: true };
const FilaFoto: React.FC = () => <>{FILA.map((p, i) => <PecaImg key={i} p={{ ...p, base: true }} />)}<PecaImg p={{ ...GUIA, base: true }} /></>;
const W3 = iris(PAL, [512, 470], PAL.ds[2] - 0.1, 70, 106.1, T_LEJ2 - U, LEJ, <FilaFoto />);
const KP: Cam = V(PAL, [512, 640], PAL.ds[3], 1.25);
const sPAL: Shot = { a: T_PAL, b: T_LEJ2, fade: 0, focus: PAL.ds[3], desf: desf(T_PAL), atmos: { poeira: 10, seed: 104, de: T_PAL + 0.1 },
  layers: [FONT, ...fatias(PAL),
    Gente(PAL, CUA, { life: 0.4, shadow: false }),
    rotulo(PAL, "CUAUHTÉMOC", [512, 420], PAL.ds[3] - 0.08, 420, 90, 104.91, 106.15),
    Gente(PAL, { src: "mayordomo-preso", px: 370, py: 1190, ph: 290, d: PAL.ds[4] - 0.05 }, { life: 0.5, from: T_PAL + 0.3, mv: (t) => ({ dx: -dP(PAL, 260 * (1 - outC(lin(t, T_PAL + 0.3, 105.9)))), dy: -dP(PAL, 8 * Math.abs(Math.sin(t * 9))) }) }),
    W3.layer],
  cam: [KV(T_PAL, [0, 0, 0]), KV(105.2, V(PAL, [470, 820], PAL.ds[3], 1.22), 0, "io"), KV(105.85, V(PAL, [480, 800], PAL.ds[3], 1.25), 0, "l"), ...mergulho(106.1, T_LEJ2 - U, KP, W3)] };

// =====================================================================================================================
// LEJ2 · 106,67 → T_C · «Ese día se llevaron vivos a más de sesenta soldados.» A calçada de longe: as filas de amarrados
// puxadas para a cidade; «+60» dourado conta até «sesenta» (impacto) → mergulho na água do lago (o acampamento vazio).
// =====================================================================================================================
const T_60 = 108.63;
const andaFila = (t: number): Mv => { const p = lin(t, T_LEJ2 + 0.2, T_C); return { dx: dP(LEJ, 70 * p), dy: dP(LEJ, -98 * p - 3 * Math.abs(Math.sin(t * 10))) }; };
const W4 = iris(LEJ, [800, 990], 11.9, 55, 109.75, T_C - U, CMP);
const KL: Cam = V(LEJ, [640, 1000], 11.94, 1.2);
const sLEJ2: Shot = { a: T_LEJ2, b: T_C, fade: 0, hits: [T_60], flash: [], linhas: false, focus: 7.89, desf: desf(T_LEJ2), tone: "saturate(.9)",
  layers: [FONT, ...fatias(LEJ),
    ...FILA.map((p) => Gente(LEJ, p, { life: 0, mv: andaFila })),
    Gente(LEJ, GUIA, { life: 0, mv: andaFila }),
    Hc(LEJ, (w, h) => <Mais w={w} h={h} t0={107.94} t1={T_60} n={60} />, [470, 900], 7.8, 380, 150, { from: 107.9 }),
    W4.layer],
  cam: [KV(T_LEJ2, [0, 0, 0]), KV(107.7, V(LEJ, [420, 1080], 7.89, 1.55), 0, "io"), KV(109.0, V(LEJ, [450, 1040], 7.89, 1.6), 0, "io"),
    KV(109.5, V(LEJ, [560, 1040], 7.89, 1.28), 0, "l"), ...mergulho(109.75, T_C - U, KL, W4)] };

export const SHOTS_B: Shot[] = [sXO, sCAL2, sAZO, sPAL, sLEJ2];
export const CARTOES_B: Cartao[] = [];
