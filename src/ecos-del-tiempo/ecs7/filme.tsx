// ECS7 «Lo tenían agarrado y no lo mataron» (os guerreiros que queriam Cortés vivo) — Short em pé, 1080×1920, 44,63 s:
// o filme inteiro, preso às palavras de palavras.json (roteiro travado de 18/12, 10 falas). Planos e costuras:
//   CAL0  calçada no lago cinza (0–5,0): quadro 0 = último quadro (laço); 6 capitães seguram Cortés na água; «Y» entra o capitão
//         de espada; «mataron» o 2º segura o pulso dele (troca, impacto) → mergulho na água (íris) para o campo
//   CAMPO campo ao meio-dia (5,0–10,2): o da esquerda derruba o inimigo, «0» cinza; o da direita chega com um VIVO, «1» dourado,
//         a pena cai no cocar → mergulho na pena
//   PIN   o pintor (10,2–12,3): pinta na folha em sanfona → mergulho na folha
//   COD   o fólio 64r real (12,3–15,77): selo CÓDICE REAL · 1541; o recorte da 2ª faixa voa; «cautivo» sublinha «cabtivo»
//   RAP   o rapaz no papel (15,77–19,97): gesto do códice → fumaça → túnica; a manta desce em «manta»; fila 1 · 2 · 3 · 4;
//         no «4» (jaguar) a roupa troca (impacto + flash); cartão do guerreiro-jaguar real à esquerda → mergulho no olho
//   TEM   o templo ao entardecer (19,97–23,9): uma figurinha sobe; «bajar» a câmera para e o tambor bate → mergulho no reflexo
//         do fogo no lago
//   CAL1  de volta à calçada (23,9–31,7): close em Cortés puxado (faixa livre para a curtida 23,95–26,95); Olea chega,
//         «CRISTÓBAL DE OLEA» colado nele; 4 capitães caem na água com 1 · 2 · 3 · 4; «se quedó» Olea cai, só água
//   LEJ   plano aberto (31,7–35,67): Cortés tirado da água pelos seus; a fila de amarrados vai para a cidade; «+60»
//   CMP   acampamento (35,67–39,37): três de costas; «tambor» e «templo» o anel do tambor sai do templo ao longe
//   TE2   o templo de perto (39,37–41,37): figurinhas sobem → mergulho no fogo do alto
//   CIM   o alto do templo (41,37–44,6): a pedra VAZIA na luz do fogo; «Cortés» mergulho no braseiro → o quadro 0 (laço)
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Layer, Mv } from "../vertical/motor";
import type { Shot } from "./motor";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, Janela, Fundo, Fumaca, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, PecaImg, largura, brilho, voa } from "./pecas";
import type { Pc, Cam } from "./pecas";
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
const U = 1 / 30, q = (f: number) => f / 30;
export const FIM = q(1339); // fim da última palavra («Cortés.» 44,028) + 0,6 s
const T_CAM = q(150), T_PIN = q(306), T_COD = q(369), T_RAP = q(473), T_TEM = q(599), T_CAL1 = q(717), T_LEJ = q(951), T_CMP = q(1070),
  T_TE2 = q(1181), T_CIM = q(1241), T_LAZ = q(1338);
// cor é texto: dourado = quem foi levado VIVO (o «1…4» dos cativos e, pela rima, os 4 de Olea, e o «+60»); cinza = o morto
export const OURO = "#ffd24a", CINZA = "#b9bfc6";
const CREME = "#efe5cf";

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
const CAL = cena("cen-calzada", [40, 40, 13.71, 10.03, 6], 1024, 1536);
const LEJ = cena("cen-calzada-lejos", [40, 23.07, 11.94, 7.89, 6], 1024, 1536);
const CAM = cena("cen-campo", [40, 40, 14.22, 8.61, 6], 1024, 1536);
const PIN = cena("cen-pintor", [40, 33.94, 25.29, 10.13, 6], 1024, 1536);
const TEM = cena("cen-templo", [40, 40, 21.92, 11.39, 6], 1024, 1536);
const CMP = cena("cen-campamento", [40, 40, 13.93, 9.65, 6], 1024, 1536);
const CIM = cena("cen-cima", [40, 40, 22.72, 10.78, 6], 1024, 1536);
const PAP = cena("papel", [], 1024, 1536); // planos de papel (sem pintura): só a conta de coordenadas

// ---------- movimentos ----------
const bal = (k: number, a = 0.9, t0 = 0) => (t: number): Mv => ({ rot: a * Math.sin((t - t0) * (2.2 + k * 0.37)), s: 1 + 0.008 * Math.sin((t - t0) * (4.8 + k * 0.5)) });
const pul = (t: number, ts: number[], w = 0.12) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7); // plano que começa num portal: nítido no corte

// ---------- peças em HTML ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
// recorte cortado pela linha d'água (mostra a fração de cima); troca de imagem na palavra; afunda = cai e some na água
const Clip: React.FC<{ w: number; h: number; s: string; frac: number; flip?: boolean; troca?: [number, string][]; afunda?: number; giro?: number; sobe?: number }> =
  ({ w, h, s, frac, flip, troca, afunda, giro = 0, sobe }) => {
    const NOW = useNow();
    let im = s;
    for (const [a, x] of troca ?? []) if (NOW >= a) im = x;
    // conserto 1: sobe = sai da água em 0,3 s (o capitão de espada no gancho)
    const p = Math.max(afunda === undefined ? 0 : outC(lin(NOW, afunda, afunda + 0.55)), sobe === undefined ? 0 : 1 - outC(lin(NOW, sobe, sobe + 0.3)));
    return (
      <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
        <Img src={img(im)} maxRetries={10} style={{ position: "absolute", left: 0, top: p * h * 1.05, width: w, height: h / frac,
          transform: `${flip ? "scaleX(-1) " : ""}rotate(${(flip ? -1 : 1) * giro * p}deg)`, transformOrigin: "50% 60%" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: Math.min(h * 0.16, 70), background: "linear-gradient(rgba(52,66,70,0), rgba(52,66,70,.92))" }} />
      </div>
    );
  };
type Ag = { p: Pc; f: number }; // py = linha d'água
const agua = (c: Cena, a: Ag, o: { troca?: [number, string][]; afunda?: number; giro?: number; sobe?: number } & Partial<Layer> = {}): Layer => {
  const { troca, afunda, giro, sobe, ...extra } = o;
  return Hc(c, (w, h) => <Clip w={w} h={h} s={a.p.src} frac={a.f} flip={a.p.flip} troca={troca} afunda={afunda} giro={giro} sobe={sobe} />,
    [a.p.px, a.p.py - (a.p.ph * a.f) / 2], a.p.d, largura(a.p), a.p.ph * a.f, extra);
};
const AguaFoto: React.FC<{ a: Ag }> = ({ a }) => (
  <div style={{ position: "absolute", left: a.p.px - largura(a.p) / 2, top: a.p.py - a.p.ph * a.f }}>
    <Clip w={largura(a.p)} h={a.p.ph * a.f} s={a.p.src} frac={a.f} flip={a.p.flip} />
  </div>
);
// número em código: disco escuro com aro e algarismo na mesma cor; ts = quando cada texto entra (o contador troca no lugar)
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
// rótulo em faixa escura com aro dourado (nome, selo), soco na entrada
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06 * fs / 0.6}px solid ${OURO}`, borderRadius: h * 0.16 * Math.min(1, fs / 0.6), padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: fs < 0.6 ? 1.12 : 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 * fs / 0.6 }}>{t}</div>
    </div>
  );
};
// portal redondo (íris): a cena seguinte (ou papel creme) num círculo que nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx?: Cena, dentro?: React.ReactNode) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const inner = nx ? <Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /> : <div style={{ width: w, height: hp, background: CREME }} />;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}>{inner}</Iris>, w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
// mergulho até o portal encher o quadro em t1 (= início do plano seguinte − 1/30)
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
// anel do tambor: dois anéis que saem do templo a cada batida
const Anel: React.FC<{ w: number; h: number; ts: number[] }> = ({ w, h, ts }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {ts.flatMap((a, i) => [0, 0.2].map((o, j) => {
        const p = clamp(lin(NOW, a, a + 0.9) - o);
        if (NOW < a || p <= 0 || p >= 1) return null;
        return <div key={`${i}-${j}`} style={{ position: "absolute", left: (w / 2) * (1 - p), top: (h / 2) * (1 - p), width: w * p, height: h * p, borderRadius: "50%",
          border: `${w * 0.025}px solid rgba(255,150,80,${0.95 * (1 - p)})`, boxShadow: `0 0 ${w * 0.04}px rgba(255,120,50,${0.8 * (1 - p)})` }} />;
      }))}
    </div>
  );
};
// figurinha em silhueta escura contra o fogo
// conserto 1: luz do fogo = aro laranja em volta da silhueta (antes, preto puro: sumia no celular)
const sil = (c: Cena, p: Pc, extra: Partial<Layer> = {}) => Hc(c, (w, h) => <Img src={img(p.src)} maxRetries={10} style={{ width: w, height: h,
  filter: `brightness(0.15) sepia(1) saturate(3) hue-rotate(-25deg) drop-shadow(0 0 ${Math.max(2, h * 0.03)}px rgba(255,150,60,.95)) drop-shadow(0 0 ${Math.max(3, h * 0.07)}px rgba(255,110,40,.6))`,
  transform: p.flip ? "scaleX(-1)" : undefined }} />, [p.px, p.py - p.ph / 2], p.d, largura(p), p.ph, extra);
const Mais: React.FC<{ w: number; h: number; t0: number; t1: number; n: number }> = ({ w, h, t0, t1, n }) => {
  const NOW = useNow(), v = Math.round(n * outC(lin(NOW, t0, t1))), k = NOW >= t1 ? 1 + 0.25 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.82, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill",
        textShadow: "0 0 30px rgba(255,190,60,.7)", transform: `scale(${k})`, display: "inline-block" }}>+{v}</span>
    </div>
  );
};
// papel real (prova) com borda e sombra; marca = traço vermelho que cresce sob uma palavra (fração da imagem)
const Papel: React.FC<{ w: number; h: number; s: string; marca?: { t0: number; x0: number; x1: number; y: number } }> = ({ w, h, s, marca }) => {
  const NOW = useNow(), pad = w * 0.035, iw = w - 2 * pad, ih = h - 2 * pad, p = marca ? outC(lin(NOW, marca.t0, marca.t0 + 0.3)) : 0;
  return (
    <div style={{ width: w, height: h, background: "#f6f0e2", boxShadow: "0 22px 50px rgba(0,0,0,.5)", position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ position: "absolute", left: pad, top: pad, width: iw, height: ih, filter: "contrast(1.05)" }} />
      {marca && NOW >= marca.t0 ? <div style={{ position: "absolute", left: pad + marca.x0 * iw, top: pad + marca.y * ih, width: (marca.x1 - marca.x0) * iw * p,
        height: Math.max(7, ih * 0.02), background: "#d81e1e", borderRadius: 4, boxShadow: "0 0 8px rgba(216,30,30,.7)" }} /> : null}
    </div>
  );
};
// o pincel do tlacuilo: círculo vermelho, traço turquesa e ponto amarelo (as tintas do códice) desenhados em [t0, t1]
const Pinta: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), seg = (a: number, b: number) => clamp((p - a) / (b - a));
  return (
    <svg width={w} height={h} viewBox="0 0 300 90">
      <circle cx={50} cy={45} r={26} fill="none" stroke="#c0281e" strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seg(0, 0.35)} />
      <path d="M100 60 Q150 18 200 55" fill="none" stroke="#1f9a9a" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seg(0.35, 0.7)} />
      <circle cx={250} cy={45} r={16 * seg(0.7, 1)} fill="#e6b52c" />
    </svg>
  );
};
// papel do códice como chão do plano do rapaz: creme, com uma faixa turquesa no alto e o chão vermelho do códice
const Codice: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(circle at 55% 42%, #f7edd6, #d6c095 70%)", position: "relative" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.354, height: h * 0.012, background: "#2b8f8a", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.651, height: h * 0.008, background: "#b8322a", opacity: 0.6 }} />
  </div>
);
const fundo = (r: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}) => Hc(PAP, r, [512, 768], 10, 2400, 3200, extra);
const fogo = (c: Cena, p: V2, d: number, s: number, extra: Partial<Layer> = {}) => Hc(c, brilho("255,120,45"), p, d, s, s, extra);

// =====================================================================================================================
// CAL0 · 0 → 5,0 · «Seis o siete capitanes aztecas tenían agarrado a Cortés. Y no lo mataron.» Quadro 0 = último quadro.
// Cortés com água pela cintura na abertura da calçada; seis capitães (todos cortados pela linha d'água) seguram braços e
// ombros, nenhuma arma erguida. Puxões em «capitanes», «aztecas», «agarrado»; «Y» o capitão de espada sobe; «mataron» o 2º
// segura o pulso dele (troca, impacto, flash) → mergulho na água: a íris abre o campo ao sol.
// =====================================================================================================================
const CORT: Pc = { src: "cortes-agua", px: 512, py: 990, ph: 280, d: 9.95, base: true };
const CORA: Ag = { p: CORT, f: 1 }; // Cortés já é cortado na cintura: só a fusão com a água
const F1: Ag = { p: { src: "capitan-3", px: 270, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const F2: Ag = { p: { src: "capitan-2", px: 760, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const B1: Ag = { p: { src: "capitan-1", px: 430, py: 960, ph: 520, d: 9.97, flip: true }, f: 0.62 };
const B2: Ag = { p: { src: "capitan-3", px: 610, py: 960, ph: 520, d: 9.97 }, f: 0.62 };
const A1: Ag = { p: { src: "capitan-2", px: 318, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
const A2: Ag = { p: { src: "capitan-1", px: 706, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
// conserto 1: o capitão de espada sai da água à direita, NA FRENTE (do tamanho dos da frente), em «Cortés.» (2,95): ≈ 0,9 s
// inteiro na tela antes de «mataron», à direita de Cortés e abaixo da frase grande
const ESP: Ag = { p: { src: "capitan-espada", px: 718, py: 1080, ph: 560, d: 9.88 }, f: 0.6 };
const TS0 = [0.45, 1.35, 2.24, 2.62];
const tir = (dir: number, ts: number[]) => (t: number): Mv => ({ dx: dir * dP(CAL, 10 * pul(t, ts)) });
const cap = (a: Ag, dir: number, k: number, ts: number[], t0: number, o: Parameters<typeof agua>[2] = {}) =>
  agua(CAL, a, { mv: mvs(bal(k, 0.8, t0), tir(dir, ts)), ...o });
const cortesMv = (ts: number[], t0: number) => mvs(bal(6, 0.6, t0), (t) => ({ rot: 2.2 * pul(t, ts) * Math.sin((t - t0) * 9) }));
export const cal0 = (): Layer[] => [FONT, ...nitido(fatias(CAL)),
  cap(F1, -1, 1, TS0, 0), cap(F2, 1, 2, TS0, 0),
  agua(CAL, ESP, { from: 2.95, sobe: 2.95, troca: [[3.84, "capitan-sujeta"]], mv: mvs(bal(5, 0.8, 2.95), (t) => ({ rot: -5 * Math.exp(-Math.pow((t - 3.9) / 0.1, 2)) })) }),
  cap(B1, -1, 3, TS0, 0), cap(B2, 1, 4, TS0, 0),
  agua(CAL, CORA, { mv: cortesMv(TS0, 0) }),
  cap(A1, -1, 7, TS0, 0), cap(A2, 1, 8, TS0, 0)];
// o quadro 0 desenhado dentro dos portais que voltam à calçada (mesma ordem de profundidade)
export const CalNaFoto: React.FC = () => <>
  <AguaFoto a={F1} /><AguaFoto a={F2} /><AguaFoto a={B1} /><AguaFoto a={B2} /><AguaFoto a={CORA} /><AguaFoto a={A1} /><AguaFoto a={A2} />
</>;

// CAMPO (definido antes do portal que leva a ele)
const GOL: Pc = { src: "guerrero-golpe", px: 290, py: 1180, ph: 460, d: 8.5 };
const CAV: Pc = { src: "cativo", px: 445, py: 1180, ph: 400, d: 8.52, flip: true };
const CampoFoto: React.FC = () => <><PecaImg p={{ ...GOL, base: true }} /><PecaImg p={{ ...CAV, base: true }} /></>;
const W0 = iris(CAL, [512, 1135], 9.85, 120, 4.38, T_CAM - U, CAM, <CampoFoto />);
const K43: Cam = ver(CAL, [655, 890], 10, 1.66);
const sCAL0: Shot = { a: 0, b: T_CAM, fade: 0, hits: [3.84], flash: [3.84], linhas: false, focus: 10, desf: (t) => lin(t, 0.2, 0.9),
  layers: [...cal0(), W0.layer],
  cam: [KV(0, [0, 0, 0]), KV(1.25, ver(CAL, [400, 850], 10, 1.45), 0, "io"), KV(2.15, ver(CAL, [640, 850], 10, 1.5), 0, "io"),
    KV(2.75, ver(CAL, [560, 860], 10, 1.85), 0, "o"), KV(3.1, ver(CAL, [640, 880], 10, 1.5), 0, "io"), KV(3.75, ver(CAL, [648, 878], 10, 1.58), 0, "l"),
    ...mergulho(4.38, T_CAM - U, K43, W0)] };

// =====================================================================================================================
// CAMPO · 5,0 → 10,2 · «No fue piedad. En su ejército, el rango no se ganaba matando. Se ganaba trayendo vivos.»
// O da esquerda golpeia; o inimigo cai e fica: «0» cinza em «matando». O da direita chega puxando um VIVO pelo cabelo:
// «1» dourado em «vivos» e a pena cai no cocar dele → mergulho na pena.
// =====================================================================================================================
const CAI: Pc = { src: "cativo-caido", px: 470, py: 1192, ph: 125, d: 8.52, flip: true };
const LLE: Pc = { src: "guerrero-lleva", px: 655, py: 1120, ph: 430, d: 8.56, flip: true };
const TLA: Pc = { src: "tlacuilo", px: 500, py: 1200, ph: 380, d: 10.0 };
const PinFoto: React.FC = () => <PecaImg p={{ ...TLA, base: true }} />;
const W1 = iris(CAM, [778, 688], 8.45, 70, 9.62, T_PIN - U, PIN, <PinFoto />);
const K96: Cam = ver(CAM, [690, 800], 8.5, 1.55);
const sCAM: Shot = { a: T_CAM, b: T_PIN, fade: 0, hits: [7.79, 9.38], flash: [], linhas: false, focus: 8.5, desf: desf(T_CAM),
  atmos: { poeira: 12, seed: 9, de: T_CAM + 0.1 },
  layers: [FONT, ...fatias(CAM),
    // conserto 1: 5,0–7,5 não fica parado: o da esquerda avança e arma o golpe, o inimigo recua e se debate, a câmera anda
    Gente(CAM, GOL, { life: 0, shadow: false, mv: mvs(bal(1, 0.8, T_CAM), (t) => ({ dx: dP(CAM, 28 * outC(lin(t, 5.4, 7.5))), dy: t > 5.4 && t < 7.5 ? -dP(CAM, 6 * Math.abs(Math.sin(t * 9))) : 0,
      rot: 8 * lin(t, 6.4, 7.5) * (1 - lin(t, 7.5, 7.58)) - 12 * Math.exp(-Math.pow((t - 7.62) / 0.09, 2)) })) }),
    Gente(CAM, CAV, { life: 0, shadow: false, to: 7.76, mv: mvs(bal(2, 1.4, T_CAM), (t) => ({ dx: dP(CAM, 10 * Math.sin((t - T_CAM) * 6.5) * (1 - lin(t, 7.4, 7.58))),
      rot: 4 * Math.sin((t - T_CAM) * 4.3) * (1 - lin(t, 7.4, 7.58)) + 75 * Math.pow(lin(t, 7.58, 7.76), 2) })) }),
    Gente(CAM, CAI, { life: 0, from: 7.76, mv: (t) => ({ dy: -dP(CAM, 14 * Math.sin(lin(t, 7.76, 7.95) * Math.PI)) }) }),
    num(CAM, [530, 985], 8.45, 130, [7.79], ["0"], CINZA, { mv: aparece(7.79, 0.01, 9.28, 0.12) }),
    Gente(CAM, LLE, { life: 0.6, mv: (t) => { const p = outC(lin(t, 8.45, 9.2)); return { dx: dP(CAM, 340 * (1 - p)), dy: t > 8.45 && t < 9.2 ? -dP(CAM, 9 * Math.abs(Math.sin(t * 13))) : 0 }; } }),
    L(CAM, { src: "obj-pluma", px: 778, py: 680, ph: 120, d: 8.5, rot: 25 }, { from: 9.3, mv: (t) => { const p = lin(t, 9.3, 9.62);
      return { dy: -dP(CAM, 300 * (1 - outC(p))), dx: dP(CAM, 30 * Math.sin(p * 7) * (1 - p)), rot: 30 * Math.sin(p * 5) * (1 - p) }; } }),
    num(CAM, [600, 590], 8.4, 140, [9.38], ["1"]),
    W1.layer],
  cam: [KV(T_CAM, [0, 0, 0]), KV(5.9, ver(CAM, [470, 930], 8.5, 1.3), 0, "io"), KV(7.45, ver(CAM, [390, 990], 8.5, 1.6), 0, "l"),
    KV(7.95, ver(CAM, [440, 1020], 8.5, 1.5), 0, "o"), KV(8.95, ver(CAM, [600, 900], 8.5, 1.35), 0, "io"), ...mergulho(9.62, T_PIN - U, K96, W1)] };

// =====================================================================================================================
// PIN · 10,2 → 12,3 · «Sus propios pintores lo dejaron dibujado:» O tlacuilo pinta na folha em sanfona; o círculo vermelho,
// o traço turquesa e o ponto amarelo aparecem na folha; em «dibujado» mergulho na folha (íris creme).
// =====================================================================================================================
const W2 = iris(PIN, [700, 1110], 9.95, 60, 11.6, T_COD - U); // a folha em que o tlacuilo pinta (conserto 1: mergulho desde 11,6, antes 11,95)
const KP: Cam = ver(PIN, [640, 1030], 10, 1.4);
const sPIN: Shot = { a: T_PIN, b: T_COD, fade: 0, focus: 10, desf: desf(T_PIN), atmos: { poeira: 10, seed: 3, de: T_PIN + 0.1, raios: { x: 0.12, ang: 18, forca: 0.35 } },
  layers: [FONT, ...fatias(PIN),
    // conserto 1: o corpo acompanha cada traço (círculo, curva, ponto) em vez do balanço fraco
    Gente(PIN, TLA, { life: 0, shadow: false, mv: (t) => ({ rot: 2.6 * Math.sin((t - T_PIN) * 9) * (t > 10.3 && t < 11.45 ? 1 : 0.4) + 2 * lin(t, 10.3, 11.45),
      dx: dP(PIN, 14 * lin(t, 10.3, 11.45)), dy: -dP(PIN, 6 * Math.abs(Math.sin((t - T_PIN) * 9))) }) }),
    Hc(PIN, (w, h) => <Pinta w={w} h={h} t0={10.3} t1={11.45} />, [655, 1108], 9.97, 150, 45),
    W2.layer],
  cam: [KV(T_PIN, [0, 0, 0]), KV(10.85, ver(PIN, [500, 975], 10, 1.45), 0, "io"), KV(11.35, ver(PIN, [530, 965], 10, 1.5), 0, "l"),
    ...mergulho(11.6, T_COD - U, KP, W2)] };

// =====================================================================================================================
// COD · 12,3 → 15,77 · «el muchacho que agarraba a su primer cautivo, de los pelos,» O fólio 64r real pousa no papel creme;
// selo «CÓDICE REAL · 1541»; a câmera vai à 2ª faixa e o recorte dela voa por cima (≤ 900 px de largura na tela);
// «cautivo» traço vermelho sob «cabtivo».
// =====================================================================================================================
const sCOD: Shot = { a: T_COD, b: T_RAP, fade: 0, focus: 10,
  layers: [FONT, fundo((w, h) => <Fundo w={w} h={h} bg={CREME} />),
    fundo((w, h) => <Fundo w={w} h={h} bg="radial-gradient(circle at 50% 50%, rgba(80,50,20,0) 22%, rgba(80,50,20,.35) 40%)" />, { mv: aparece(T_COD + 0.1, 0.5) }),
    Hc(PAP, (w, h) => <Papel w={w} h={h} s="codex-mendoza-64r" />, [512, 820], 9.6, 500, 702,
      { from: T_COD, mv: mvs(voa(T_COD, T_COD + 0.4, 0, dP(PAP, 900), 14), (t) => ({ rot: -2 + 0.6 * Math.sin(t * 1.3) })) }),
    Hc(PAP, (w, h) => <Faixa w={w} h={h} t="CÓDICE REAL · 1541" from={12.74} cor={OURO} />, [512, 400], 9.4, 620, 70, { from: 12.74 }),
    Hc(PAP, (w, h) => <Papel w={w} h={h} s="codice-64r-manta" marca={{ t0: 14.44, x0: 0.45, x1: 0.65, y: 0.575 }} />, [512, 850], 9.0, 560, 435,
      { from: 13.25, mv: mvs(voa(13.25, 13.6, dP(PAP, 700), dP(PAP, 200), 12), (t) => ({ rot: 1.5 + 0.5 * Math.sin(t * 1.6) })) })],
  cam: [KV(T_COD, [0, 0, 0]), KV(13.15, ver(PAP, [640, 720], 10, 1.08), 0, "io"), KV(13.5, ver(PAP, [530, 840], 10, 1.0), 0, "o"),
    KV(T_RAP + 0.1, ver(PAP, [520, 850], 10, 1.05), 0, "l")] };

// =====================================================================================================================
// RAP · 15,77 → 19,97 · «ganaba una manta con flores. Con cuatro cautivos, lo vestían de jaguar.» O nosso rapaz no gesto do
// códice; fumaça → túnica; a manta desce e troca em «con flores»; um cativo entra na fila a cada número do contador
// 1 · 2 · 3 · 4 (acima do rapaz); no «4» (jaguar) a roupa troca (impacto + flash). Cartão real do guerreiro-jaguar à
// esquerda (index.tsx). Mergulho no olho do jaguar → o templo.
// =====================================================================================================================
const AGA: Pc = { src: "rapaz-agarra", px: 680, py: 1230, ph: 640, d: 9.0 };
const RAP: Pc = { src: "rapaz-tunica", px: 720, py: 1230, ph: 680, d: 9.0 };
// conserto 1: a fila mais junta (a 4ª ficava cortada na borda esquerda) e cada cativo chega NO seu número
const COLA: Pc[] = [0, 1, 2, 3].map((k) => ({ src: "cativo", px: 495 - 70 * k, py: 1230 - 40 * k, ph: 380 - 30 * k, d: 9.2 + 0.05 * k }));
const TQ = [16.92, 17.2, 17.47, 17.74];
const W3 = iris(PAP, [699, 594], 8.95, 45, 19.45, T_TEM - U, TEM);
const K19: Cam = ver(PAP, [560, 780], 10, 1.08);
const sRAP: Shot = { a: T_RAP, b: T_TEM, fade: 0, hits: [16.55, 17.74, 19.12], flash: [19.12], linhas: false, focus: 10,
  layers: [FONT, fundo((w, h) => <Codice w={w} h={h} />),
    Gente(PAP, AGA, { life: 0.6, to: 16.15 }),
    Gente(PAP, RAP, { life: 0.5, from: 16.15, swap: [[16.55, "rapaz-manta.png"], [19.12, "rapaz-jaguar.png"]] }),
    L(PAP, { src: "obj-manta", px: 720, py: 800, ph: 300, d: 8.95 }, { from: 16.15, to: 16.56,
      mv: (t) => ({ dy: -dP(PAP, 650 * (1 - outC(lin(t, 16.15, 16.5)))), rot: 6 * (1 - lin(t, 16.15, 16.5)) }) }),
    Hc(PAP, (w, h) => <Fumaca w={w} h={h} t0={15.95} />, [700, 900], 8.8, 700, 800, { from: 15.95, to: 16.75 }),
    ...COLA.map((p, k) => Gente(PAP, p, { from: TQ[k] - 0.14, life: 0.5, mv: (t) => ({ dx: -dP(PAP, 240 * (1 - outC(lin(t, TQ[k] - 0.14, TQ[k] + 0.04)))),
      o: clamp((t - TQ[k] + 0.14) / 0.08), dy: t < TQ[k] + 0.04 ? -dP(PAP, 10 * Math.abs(Math.sin(t * 14))) : 0 }) })),
    // o «4» some antes do mergulho no olho do jaguar (ampliado, saía com o topo cortado)
    num(PAP, [700, 480], 8.9, 140, TQ, ["1", "2", "3", "4"], OURO, { mv: aparece(TQ[0], 0.01, 19.36, 0.12) }),
    W3.layer],
  cam: [KV(T_RAP, ver(PAP, [690, 820], 10, 1.3)), KV(16.2, ver(PAP, [710, 760], 10, 1.4), 0, "o"), KV(16.6, ver(PAP, [715, 750], 10, 1.45), 0, "l"),
    KV(16.98, ver(PAP, [512, 800], 10, 1.0), 0, "io"), KV(18.95, ver(PAP, [512, 800], 10, 1.03), 0, "l"), KV(19.3, ver(PAP, [540, 790], 10, 1.06), 0, "o"),
    ...mergulho(19.45, T_TEM - U, K19, W3)] };

// =====================================================================================================================
// TEM · 19,97 → 23,9 · «Y el cautivo subía al templo. Para no bajar.» O templo ao entardecer; uma figurinha escura sobe a
// escadaria contra o fogo; em «bajar» a câmera para e o tambor bate uma vez. Depois desce ao reflexo do fogo no lago e
// mergulha nele → a calçada.
// =====================================================================================================================
const W4 = iris(TEM, [555, 1120], 11.2, 110, 23.25, T_CAL1 - U, CAL, <CalNaFoto />);
const KT: Cam = ver(TEM, [555, 960], 11.39, 1.3);
const sTEM: Shot = { a: T_TEM, b: T_CAL1, fade: 0, hits: [22.72], flash: [], linhas: false, focus: 21.9, desf: desf(T_TEM),
  atmos: { poeira: 12, seed: 21, de: T_TEM + 0.1 },
  layers: [FONT, ...fatias(TEM), fogo(TEM, [500, 455], 21.4, 150, { mv: aparece(T_TEM, 0.4) }), fogo(TEM, [645, 455], 21.4, 150, { mv: aparece(T_TEM, 0.4) }),
    sil(TEM, { src: "cativo", px: 548, py: 800, ph: 66, d: 21.5 }, { from: 20.3, mv: (t) => { const p = lin(t, 20.34, 22.72);
      return { dy: -dP(TEM, 235 * p + 4 * Math.abs(Math.sin(t * 12)) * (p < 1 ? 1 : 0)), s: 1 - 0.1 * p, o: clamp((t - 20.3) / 0.2) * (1 - lin(t, 22.75, 23.0)) }; } }),
    W4.layer],
  cam: [KV(T_TEM, [0, 0, 0]), KV(21.0, ver(TEM, [550, 740], 21.9, 1.45), 0, "io"), KV(22.6, ver(TEM, [552, 620], 21.9, 1.68), 0, "io"),
    KV(22.9, ver(TEM, [552, 615], 21.9, 1.69), 0, "l"), ...mergulho(23.25, T_CAL1 - U, KT, W4)] };

// =====================================================================================================================
// CAL1 · 23,9 → 31,7 · «A Cortés lo querían vivo. Entonces llegó un soldado suyo, Cristóbal de Olea. Mató a cuatro de los
// que lo tenían. Y ahí se quedó.» Close em Cortés puxado para as canoas (faixa de 10–28% livre de 23,95 a 26,95 para a
// animação de curtir); Olea chega correndo; o nome colado nele; quatro capitães caem na água, um a cada número 1 · 2 · 3 · 4
// (o MESMO disco dourado do jaguar); em «se quedó» Olea cai na calçada e só se ouve a água.
// =====================================================================================================================
const TS1 = [24.3, 24.9, 25.4];
const KO = [27.95, 28.2, 28.45, 28.66]; // conserto 1: o 4º cai e o «4» acende em «cuatro» (28,66)
const OLE: Pc = { src: "olea-golpe", px: 400, py: 1350, ph: 280, d: 5.95 };
const OCA: Pc = { src: "olea-caido", px: 520, py: 1356, ph: 178, d: 5.95 };
const oleaMv = (t: number): Mv => {
  const ent = 1 - outC(lin(t, 25.75, 26.6)), run = t > 25.75 && t < 26.6 ? -Math.abs(Math.sin(t * 13)) * 12 : 0;
  const lunge = KO.reduce((s, a) => s + 45 * Math.exp(-Math.pow((t - a + 0.05) / 0.1, 2)), 0), adv = 30 * KO.filter((a) => t >= a).length;
  return { dx: dP(CAL, -560 * ent + lunge + adv), dy: dP(CAL, run) };
};
const cae = (a: Ag, t0: number, k: number, dir: number): Layer[] => [
  cap(a, dir, k, TS1, T_CAL1, { to: t0 }),
  agua(CAL, { p: { ...a.p, src: "capitan-cae", ph: a.p.ph * 0.9, flip: false }, f: a.f }, { from: t0, afunda: t0 + 0.05, giro: 25,
    mv: (t) => ({ dx: dP(CAL, 30 * outC(lin(t, t0, t0 + 0.4))) }) }),
  respingo(CAL, a, t0 + 0.22)];
const sCAL1: Shot = { a: T_CAL1, b: T_LEJ, fade: 0, hits: KO, flash: [], linhas: false, desf: desf(T_CAL1),
  focus: (t) => 10 - 3.5 * lin(t, 25.7, 26.3) + 3.5 * lin(t, 27.5, 27.88) - 3.5 * lin(t, 30.2, 30.7),
  layers: [FONT, ...fatias(CAL),
    cap(F1, -1, 1, TS1, T_CAL1), cap(F2, 1, 2, TS1, T_CAL1),
    ...cae(B1, KO[1], 3, -1), ...cae(B2, KO[2], 4, 1),
    agua(CAL, CORA, { mv: mvs(cortesMv(TS1, T_CAL1), (t) => ({ dx: dP(CAL, -6 * Math.sin((t - T_CAL1) * 3) * (1 - lin(t, 26, 27))) })) }),
    ...cae(A1, KO[0], 7, -1), ...cae(A2, KO[3], 8, 1),
    num(CAL, [330, 650], 9.8, 115, [KO[0]], ["1"]), num(CAL, [445, 565], 9.8, 115, [KO[1]], ["2"]),
    num(CAL, [590, 565], 9.8, 115, [KO[2]], ["3"]), num(CAL, [700, 650], 9.8, 115, [KO[3]], ["4"]),
    Gente(CAL, OLE, { life: 0, from: 25.7, to: 30.5, mv: oleaMv }),
    Gente(CAL, OCA, { life: 0, from: 30.5, mv: (t) => ({ dy: -dP(CAL, 12 * Math.sin(lin(t, 30.5, 30.7) * Math.PI)) }) }),
    // conserto 1: o nome em duas linhas, letra ≈ 50% maior (≈ 12 px → ≈ 18 px de altura a 360 px de largura), colado sobre a cabeça dele
    Hc(CAL, (w, h) => <Faixa w={w} h={h} t={"CRISTÓBAL\nDE OLEA"} from={27.07} fs={0.4} lado={0.16} />, [400, 1003], 5.9, 330, 100,
      { from: 27.07, to: 28.32, mv: mvs((t) => ({ dx: oleaMv(t).dx }), aparece(27.07, 0.01, 28.15, 0.15)) })],
  cam: [KV(T_CAL1, [0, 0, 0]), KV(24.55, ver(CAL, [512, 850], 10, 1.9), 0, "o"), KV(25.55, ver(CAL, [520, 860], 10, 2.0), 0, "l"),
    KV(26.35, ver(CAL, [420, 985], 8, 1.22), 0, "io"), KV(27.5, ver(CAL, [420, 1000], 8, 1.26), 0, "l"), KV(27.88, ver(CAL, [510, 880], 9, 1.12), 0, "io"),
    KV(29.9, ver(CAL, [515, 890], 9, 1.18), 0, "l"), KV(30.7, ver(CAL, [520, 975], 7, 1.15), 0, "io"), KV(T_LEJ + 0.2, ver(CAL, [520, 995], 7, 1.22), 0, "l")] };

// =====================================================================================================================
// LEJ · 31,7 → 35,67 · «A Cortés no se lo llevaron. A más de sesenta de sus soldados, sí.» Do alto: na abertura, Cortés é
// puxado pelos seus; a câmera recua pela calçada: filas de amarrados puxadas por um guerreiro para a cidade; «+60».
// =====================================================================================================================
const andaFila = (t: number): Mv => { const p = lin(t, 33.2, 35.9); return { dx: dP(LEJ, 70 * p), dy: dP(LEJ, -98 * p - 3 * Math.abs(Math.sin(t * 10))) }; };
const sLEJ: Shot = { a: T_LEJ, b: T_CMP, fade: 0.35, hits: [34.3], flash: [], linhas: false, focus: (t) => 11.9 - 4 * lin(t, 33.0, 33.8), tone: "saturate(.9)",
  layers: [FONT, ...fatias(LEJ),
    Gente(LEJ, { src: "espanoles-tiran", px: 598, py: 724, ph: 42, d: 11.8 }, { life: 0, shadow: false, mv: (t) => ({ rot: -6 * lin(t, 32.0, 32.85) }) }),
    L(LEJ, { src: "cortes-agua", px: 640, py: 738, ph: 40, d: 11.8, base: true }, { mv: (t) => ({ dx: -dP(LEJ, 16 * outC(lin(t, 32.0, 32.85))), rot: -8 * lin(t, 32.0, 32.85) }) }),
    ...[[480, 1010, 50], [400, 1110, 58], [320, 1210, 66]].map(([px, py, ph]) => Gente(LEJ, { src: "fila-atados", px, py, ph, d: 7.85 }, { life: 0, mv: andaFila })),
    Gente(LEJ, { src: "guerrero-cuerda", px: 548, py: 942, ph: 62, d: 7.85, flip: true }, { life: 0, mv: andaFila }),
    Hc(LEJ, (w, h) => <Mais w={w} h={h} t0={33.6} t1={34.3} n={60} />, [520, 690], 10.5, 380, 150, { from: 33.55 })],
  cam: [KV(T_LEJ - 0.2, ver(LEJ, [620, 760], 11.9, 1.35)), KV(32.9, ver(LEJ, [612, 770], 11.9, 1.45), 0, "io"), KV(33.75, ver(LEJ, [480, 940], 8, 1.2), 0, "io"),
    KV(T_CMP + 0.2, ver(LEJ, [500, 900], 8, 1.3), 0, "l")] };

// =====================================================================================================================
// CMP · 35,67 → 39,37 · «Desde su campamento, los demás oyeron el tambor del templo.» Três espanhóis de costas; a câmera passa
// por cima dos ombros até o templo pequeno no horizonte; em «tambor» e «templo» o anel do tambor sai dele (impacto).
// =====================================================================================================================
const sCMP: Shot = { a: T_CMP, b: T_TE2, fade: 0.35, hits: [37.88, 38.44], flash: [], linhas: false, focus: (t) => 9.65 + 4.3 * lin(t, 36.5, 37.6),
  atmos: { poeira: 10, seed: 31 },
  layers: [FONT, ...fatias(CMP), fogo(CMP, [210, 1190], 9.6, 300), fogo(CMP, [880, 1070], 9.6, 240), fogo(CMP, [700, 405], 39, 80),
    Hc(CMP, (w, h) => <Anel w={w} h={h} ts={[37.88, 38.44]} />, [700, 405], 39, 420, 420, { from: 37.85 }),
    Gente(CMP, { src: "soldados-espalda", px: 540, py: 1330, ph: 340, d: 5.95 }, { life: 0.4, mv: (t) => ({ dy: -dP(CMP, 8 * pul(t, [37.88, 38.44], 0.08)) }) })],
  cam: [KV(T_CMP - 0.2, ver(CMP, [540, 900], 9.65, 1.08)), KV(37.0, ver(CMP, [560, 860], 9.65, 1.14), 0, "io"), KV(37.7, ver(CMP, [620, 760], 13.9, 1.28), 0, "io"), KV(38.1, ver(CMP, [650, 640], 13.9, 1.34), 0, "o"),
    KV(T_TE2 + 0.25, ver(CMP, [680, 470], 13.9, 1.48), 0, "io")] };

// =====================================================================================================================
// TE2 · 39,37 → 41,37 · «Y vieron subir a sus compañeros.» O templo de perto: três figurinhas escuras sobem contra o fogo;
// a câmera sobe com elas e mergulha no fogo do alto → o alto do templo.
// =====================================================================================================================
const W5 = iris(TEM, [620, 485], 21.5, 60, 40.8, T_CIM - U, CIM);
const K40: Cam = ver(TEM, [600, 540], 21.9, 1.66);
const sTE2: Shot = { a: T_TE2, b: T_CIM, fade: 0.4, focus: 21.9, atmos: { poeira: 12, seed: 41 },
  layers: [FONT, ...fatias(TEM), fogo(TEM, [500, 455], 21.4, 150), fogo(TEM, [645, 455], 21.4, 150),
    ...[[548, 805, 60], [554, 748, 57], [549, 694, 54]].map(([px, py, ph], i) => sil(TEM, { src: "atado", px, py, ph, d: 21.5 }, { mv: (t) => ({
      dy: -dP(TEM, 120 * lin(t, 39.4 + i * 0.1, 41.0) + 3 * Math.abs(Math.sin(t * 12 + i))) }) })),
    W5.layer],
  cam: [KV(T_TE2 - 0.25, ver(TEM, [560, 720], 21.9, 1.45)), KV(40.35, ver(TEM, [560, 640], 21.9, 1.58), 0, "io"), ...mergulho(40.8, T_CIM - U, K40, W5)] };

// conserto 1: fogo vivo no alto do templo. Chama = brilho que treme rápido (três senos); Faiscas = brasas que sobem em
// ziguezague e apagam; tudo em função do quadro (determinístico)
const Chama: React.FC<{ w: number; h: number; cor: string; f?: number }> = ({ w, h, cor, f = 0 }) => {
  const NOW = useNow(), n = 0.5 * Math.sin(NOW * 17 + f) + 0.3 * Math.sin(NOW * 29 + 2 * f) + 0.2 * Math.sin(NOW * 7.3 + f);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: 0.72 + 0.28 * n, transform: `scale(${1 + 0.09 * n}, ${1 + 0.14 * n})`, transformOrigin: "50% 70%",
    background: `radial-gradient(circle at 50% 60%, rgba(${cor},.9) 0, rgba(${cor},.4) 36%, rgba(${cor},0) 70%)` }} />;
};
const Faiscas: React.FC<{ w: number; h: number; n: number; seed: number; k?: number; larg?: number }> = ({ w, h, n, seed, k = 1, larg = 0.22 }) => {
  const NOW = useNow(), r = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233 + seed * 37.719) * 43758.5453; return x - Math.floor(x); };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const per = 0.9 + 0.8 * r(i, 1), u = ((NOW / per + r(i, 2)) % 1 + 1) % 1, sz = w * k * (0.03 + 0.03 * r(i, 3));
        const x = w * (0.5 + larg * (r(i, 4) - 0.5) + 0.12 * k * Math.sin(u * 9 + i) * u), y = h * (1 - u);
        return <div key={i} style={{ position: "absolute", left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, borderRadius: "50%",
          background: u < 0.5 ? "#fff2b0" : "#ffb347", opacity: (1 - u) * Math.min(1, u * 8), boxShadow: `0 0 ${sz * 1.6}px rgba(255,150,50,.95)` }} />;
      })}
    </div>
  );
};
const vivo = (c: Cena, p: V2, d: number, s: number, f: number, seed: number): Layer[] => [
  Hc(c, (w, h) => <Chama w={w} h={h} cor="255,120,45" f={f} />, p, d, s, s, { mv: aparece(T_CIM, 0.4) }),
  Hc(c, (w, h) => <Chama w={w} h={h} cor="255,200,90" f={f + 1.7} />, [p[0], p[1] + s * 0.08], d - 0.05, s * 0.5, s * 0.6, { mv: aparece(T_CIM, 0.4) }),
  Hc(c, (w, h) => <Faiscas w={w} h={h} n={16} seed={seed} />, [p[0], p[1] - s * 0.55], d - 0.1, s * 0.75, s * 1.4, { mv: aparece(T_CIM + 0.1, 0.4) })];

// =====================================================================================================================
// CIM · 41,37 → 44,6 · «Ahí le tenían guardado su lugar a Cortés.» O alto do templo à noite: a pedra baixa VAZIA e limpa na
// luz dos braseiros; a câmera se aproxima dela; em «Cortés» mergulho no fogo do braseiro da direita → o quadro 0 (laço).
// =====================================================================================================================
const W6 = iris(CIM, [855, 470], 22.4, 70, 43.2, T_LAZ - U, CAL, <CalNaFoto />);
const KC: Cam = ver(CIM, [600, 790], 10.78, 1.58);
const sCIM: Shot = { a: T_CIM, b: T_LAZ, fade: 0, focus: (t) => 10.8 + 11.4 * lin(t, 43.3, 44.2), desf: (t) => desf(T_CIM)(t) * (0.55 + 0.45 * lin(t, 43.2, 43.6)), atmos: { poeira: 14, seed: 51, de: T_CIM + 0.1 },
  layers: [FONT, ...fatias(CIM), ...vivo(CIM, [170, 420], 22.5, 300, 0, 61), ...vivo(CIM, [855, 420], 22.5, 300, 2.1, 67),
    // brasas no ar entre a pedra e a parede (o fogo dos braseiros sai do quadro quando a câmera entra) e a luz tremendo na pedra
    Hc(CIM, (w, h) => <Faiscas w={w} h={h} n={32} seed={73} k={0.42} larg={0.95} />, [520, 640], 12.5, 760, 900, { mv: aparece(T_CIM + 0.1, 0.4) }),
    Hc(CIM, (w, h) => <Chama w={w} h={h} cor="255,150,70" f={4} />, [512, 900], 10.74, 560, 150, { mv: mvs(aparece(T_CIM, 0.4), () => ({ o: 0.22 })) }), W6.layer],
  // conserto 1: a câmera não para (antes: 41,4–42,75 empurrão lento e 42,75–43,2 quase parada): empurra e gira de leve até o mergulho
  cam: [KV(T_CIM, [0, 0, 0]), KV(42.3, ver(CIM, [540, 850], 10.78, 1.3), 1.2, "io"), ...mergulho(43.2, T_LAZ - U, KC, W6)] };

// LAZ · último quadro = quadro 0 (relógio das camadas congelado em 0; câmera em z = 0; tudo nítido)
const sLAZ: Shot = { a: T_LAZ, b: FIM + 1, fade: 0, focus: 10, clock: () => 0, desf: () => 0, layers: cal0(), cam: [KV(T_LAZ - U, [0, 0, 0])] };

export const SHOTS: Shot[] = [sCAL0, sCAM, sPIN, sCOD, sRAP, sTEM, sCAL1, sLEJ, sCMP, sTE2, sCIM, sLAZ];
