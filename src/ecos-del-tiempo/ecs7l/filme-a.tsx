// ECS7 longo · capítulo A (0 → T_B = 56,80 s, blocos 1–3), preso às palavras da voz final (palavras.json). Planos e costuras:
//   CAL0  calçada no lago cinza (0–12,3): quadro 0 = último quadro (laço, mesmas camadas de cal0() em t = 0); puxões nas
//         palavras; «Lo tenían» o capitão de espada sobe da água; «mataron» o 2º segura o pulso (troca, impacto, flash);
//         «No fue piedad. Tampoco fue miedo» a câmera passa de rosto em rosto dos capitães; «regla» corte seco com tambor
//         para o escudo (chimalli) erguido na frente da câmera → mergulho no centro dourado do escudo → o campo
//   CAMPO campo ao meio-dia (12,3–17,57): o da esquerda derruba o inimigo, «0» cinza em «matar»; o da direita chega com um
//         VIVO, «1» dourado em «vivo», a pena cai no cocar → mergulho na pena
//   PIN   o pintor (17,57–19,8): pinta na folha em sanfona → mergulho na folha (íris creme)
//   COD   o fólio 64r real (19,8–21,9): selo «CÓDICE REAL · 1541» em «libro» → mergulho na página → o papel do rapaz
//   RAP   o rapaz no papel do códice (21,9–34,77): gesto do códice («de los pelos»); fumaça → túnica; «manta» a manta desce;
//         contador 1 · 2 · 3 · 4 NA palavra (primer · dos · tres · cuatro), um cativo entra na fila a cada número; a roupa
//         troca na palavra (manta · traje · insignia · jaguar); o recorte real de cada degrau pousa em pilha à esquerda;
//         «cuatro» impacto + flash → mergulho no papel em branco
//   VAZ   a página vazia (34,77–39,7): o guerreiro do «0» diante de uma página creme sem nada → mergulho na página
//   PUP   a carteira escolar (39,7–45,9): o rapaz-jaguar como figura do livro aberto; «Le costó cuatro hombres vivos»
//         quatro sombras de cativos atrás dele, «4» dourado em «cuatro» (some antes de 45,0: faixa da curtida 45–48 livre)
//         → mergulho no olho do jaguar
//   TEM   o templo ao entardecer (45,9–56,8): figurinhas sobem; «bajar» a câmera para e o tambor bate; desce ao reflexo do
//         fogo na água e dentro dele Cortés na calçada, «?» dourado em «capitán»; «Y no era la primera vez» perde a cor
//         (memória); o reflexo vira Xochimilco vazio e a câmera mergulha nele (enche em T_B − 1/30, volta a cor)
import "../ecs7/medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "../vertical/motor";
import type { Shot } from "../ecs7/motor";
import { camAt } from "../ecs7/motor";
import type { Cartao } from "../ecs7/cartoes";
import { F, BG, DIM, mergulhoJanela, outC, clamp, medidas } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, Janela, Fundo, Fumaca, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, PecaImg, largura, brilho, voa } from "../ecs7/pecas";
import type { Pc, Cam } from "../ecs7/pecas";
import { CalNaFoto } from "../ecs7/filme";
import { OURO, CINZA, T_B, U, q } from "./tempos";

medidas({
  "arquivo/codice-64r-dos": { w: 280, h: 275, head: null },
  "arquivo/codice-64r-tres": { w: 242, h: 275, head: null },
});

const T_CORTE = q(329); // «regla» (10,97): corte seco para o escudo
const T_CAM = q(369), T_PIN = q(527), T_COD = q(594), T_RAP = q(657), T_VAZ = q(1043), T_PUP = q(1191), T_TEM = q(1377);
const T_MEM = 53.5, T_VOL = 55.75; // perde a cor («Y no era la primera vez» 53,39) e volta no mergulho para Xochimilco
const CREME = "#efe5cf";

// ---------- cenas ----------
const CAL = cena("cen-calzada", [40, 40, 13.71, 10.03, 6], 1024, 1536);
const CAM = cena("cen-campo", [40, 40, 14.22, 8.61, 6], 1024, 1536);
const PIN = cena("cen-pintor", [40, 33.94, 25.29, 10.13, 6], 1024, 1536);
const TEM = cena("cen-templo", [40, 40, 21.92, 11.39, 6], 1024, 1536);
const PUP = cena("cen-pupitre", [], 1024, 1536); // carteira vista de cima: plana, uma camada só (BG)
const XOC = cena("cen-xochimilco", [], 1024, 1536); // só a pintura, dentro do portal da costura A → B
const PAP = cena("papel", [], 1024, 1536);

// ---------- movimentos ----------
const bal = (k: number, a = 0.9, t0 = 0) => (t: number): Mv => ({ rot: a * Math.sin((t - t0) * (2.2 + k * 0.37)), s: 1 + 0.008 * Math.sin((t - t0) * (4.8 + k * 0.5)) });
const pul = (t: number, ts: number[], w = 0.12) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));

// ---------- peças em HTML (do ECS7 de 45 s) ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const Clip: React.FC<{ w: number; h: number; s: string; frac: number; flip?: boolean; troca?: [number, string][]; sobe?: number }> =
  ({ w, h, s, frac, flip, troca, sobe }) => {
    const NOW = useNow();
    let im = s;
    for (const [a, x] of troca ?? []) if (NOW >= a) im = x;
    const p = sobe === undefined ? 0 : 1 - outC(lin(NOW, sobe, sobe + 0.3));
    return (
      <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
        <Img src={img(im)} maxRetries={10} style={{ position: "absolute", left: 0, top: p * h * 1.05, width: w, height: h / frac,
          transform: flip ? "scaleX(-1)" : undefined }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: Math.min(h * 0.16, 70), background: "linear-gradient(rgba(52,66,70,0), rgba(52,66,70,.92))" }} />
      </div>
    );
  };
type Ag = { p: Pc; f: number };
const agua = (c: Cena, a: Ag, o: { troca?: [number, string][]; sobe?: number } & Partial<Layer> = {}): Layer => {
  const { troca, sobe, ...extra } = o;
  return Hc(c, (w, h) => <Clip w={w} h={h} s={a.p.src} frac={a.f} flip={a.p.flip} troca={troca} sobe={sobe} />,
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
// portal redondo (íris): nasce em t0 e abre até cobrir a janela 9:16 em t1 (t1 = Infinity: fica aberto em 34,8%)
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
// dentro = conteúdo do portal: a cena seguinte (Janela + peças), papel creme, ou um desenho próprio (w, h) → nó
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx?: Cena, dentro?: React.ReactNode | ((w: number, h: number) => React.ReactNode)) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const inner = typeof dentro === "function" ? dentro(w, hp)
    : nx ? <Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /> : <div style={{ width: w, height: hp, background: CREME }} />;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}>{inner}</Iris>, w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
const sil = (c: Cena, p: Pc, extra: Partial<Layer> = {}) => Hc(c, (w, h) => <Img src={img(p.src)} maxRetries={10} style={{ width: w, height: h,
  filter: `brightness(0.15) sepia(1) saturate(3) hue-rotate(-25deg) drop-shadow(0 0 ${Math.max(2, h * 0.03)}px rgba(255,150,60,.95)) drop-shadow(0 0 ${Math.max(3, h * 0.07)}px rgba(255,110,40,.6))`,
  transform: p.flip ? "scaleX(-1)" : undefined }} />, [p.px, p.py - p.ph / 2], p.d, largura(p), p.ph, extra);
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
// papel real (prova) com borda e sombra
const Papel: React.FC<{ w: number; h: number; s: string }> = ({ w, h, s }) => {
  const pad = w * 0.035;
  return (
    <div style={{ width: w, height: h, background: "#f6f0e2", boxShadow: "0 22px 50px rgba(0,0,0,.5)", position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ position: "absolute", left: pad, top: pad, width: w - 2 * pad, height: h - 2 * pad, filter: "contrast(1.05)" }} />
    </div>
  );
};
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
const Codice: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(circle at 55% 42%, #f7edd6, #d6c095 70%)", position: "relative" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.354, height: h * 0.012, background: "#2b8f8a", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.651, height: h * 0.008, background: "#b8322a", opacity: 0.6 }} />
  </div>
);
const fundo = (r: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}) => Hc(PAP, r, [512, 768], 10, 2400, 3200, extra);
const fogo = (c: Cena, p: V2, d: number, s: number, extra: Partial<Layer> = {}) => Hc(c, brilho("255,120,45"), p, d, s, s, extra);
// o quadro inteiro de um plano de papel (câmera em z = 0) desenhado dentro de um portal: fundo do códice + peças em px da pintura
const PapelNaFoto: React.FC<{ w: number; h: number; children?: React.ReactNode }> = ({ w, h, children }) => {
  const s = h / 1920, k = pxc(PAP), fw = 2400 * k, fh = 3200 * k;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 540 - fw / 2, top: 960 - fh / 2 }}><Codice w={fw} h={fh} /></div>
        <div style={{ position: "absolute", left: 540 - 512 * k, top: 960 - 768 * k, width: 1024, height: 1536, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
      </div>
    </div>
  );
};

// =====================================================================================================================
// CAL0 · 0 → 12,3 · «Seis o siete capitanes aztecas tenían agarrado a Hernán Cortés, metido en el agua. Lo tenían. Y no lo
// mataron. No fue piedad. Tampoco fue miedo. Fue una regla.» As MESMAS peças e posições de cal0() (quadro 0 = último
// quadro); só os tempos mudam (puxões nas palavras novas; a espada sobe em «Lo tenían», o pulso em «mataron»).
// =====================================================================================================================
const CORA: Ag = { p: { src: "cortes-agua", px: 512, py: 990, ph: 280, d: 9.95, base: true }, f: 1 };
const F1: Ag = { p: { src: "capitan-3", px: 270, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const F2: Ag = { p: { src: "capitan-2", px: 760, py: 880, ph: 380, d: 9.99, flip: true }, f: 0.6 };
const B1: Ag = { p: { src: "capitan-1", px: 430, py: 960, ph: 520, d: 9.97, flip: true }, f: 0.62 };
const B2: Ag = { p: { src: "capitan-3", px: 610, py: 960, ph: 520, d: 9.97 }, f: 0.62 };
const A1: Ag = { p: { src: "capitan-2", px: 318, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
const A2: Ag = { p: { src: "capitan-1", px: 706, py: 1040, ph: 560, d: 9.9 }, f: 0.6 };
const ESP: Ag = { p: { src: "capitan-espada", px: 718, py: 1080, ph: 560, d: 9.88 }, f: 0.6 };
const T_ESP = 4.76, MATARON = 6.42;
const TS0 = [0.71, 1.18, 1.99, 2.76, 3.98, 4.93]; // capitanes · aztecas · agarrado · Cortés · agua · tenían
const tir = (dir: number, ts: number[]) => (t: number): Mv => ({ dx: dir * dP(CAL, 10 * pul(t, ts)) });
const cap = (a: Ag, dir: number, k: number) => agua(CAL, a, { mv: mvs(bal(k, 0.8, 0), tir(dir, TS0)) });
const cortesMv = mvs(bal(6, 0.6, 0), (t) => ({ rot: 2.2 * pul(t, TS0) * Math.sin(t * 9) }));
// o escudo (chimalli) que um capitão ergue na frente da câmera em «regla»: aro azul, campo branco, centro dourado, penas
const Chimalli: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 300 360">
    {[-60, -40, -20, 0, 20, 40, 60].map((a, i) => (
      <g key={i} transform={`rotate(${a} 150 150)`}>
        <ellipse cx={150} cy={318} rx={17} ry={44} fill="#f4f1e6" stroke="#111" strokeWidth={6} />
        <ellipse cx={150} cy={342} rx={11} ry={18} fill="#2f63ad" />
      </g>
    ))}
    <circle cx={150} cy={150} r={142} fill="#2f63ad" stroke="#111" strokeWidth={9} />
    <circle cx={150} cy={150} r={114} fill="#f4f1e6" stroke="#111" strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI;
      return <circle key={i} cx={150 + 86 * Math.cos(a)} cy={150 + 86 * Math.sin(a)} r={11} fill="#2b8f8a" stroke="#111" strokeWidth={4} />; })}
    <circle cx={150} cy={150} r={56} fill="#e6b52c" stroke="#b8322a" strokeWidth={10} />
    <circle cx={150} cy={150} r={61} fill="none" stroke="#111" strokeWidth={4} />
  </svg>
);
const ESC_W = 300, ESC_H = 360, ESC: V2 = [512, 700 + ESC_H / 2]; // centro do círculo do escudo em (512, 850)
const GOL: Pc = { src: "guerrero-golpe", px: 290, py: 1180, ph: 460, d: 8.5 };
const CAV: Pc = { src: "cativo", px: 445, py: 1180, ph: 400, d: 8.52, flip: true };
const CampoFoto: React.FC = () => <><PecaImg p={{ ...GOL, base: true }} /><PecaImg p={{ ...CAV, base: true }} /></>;
const W0 = iris(CAL, [512, 850], 7.95, 60, 11.35, T_CAM - U, CAM, <CampoFoto />);
const KSH: Cam = ver(CAL, [512, 862], 8, 1.7);
// rostos dos capitães (px da pintura: cabeça da medida, recorte pela linha d'água)
const sCAL0: Shot = { a: 0, b: T_CAM, fade: 0, hits: [MATARON, T_CORTE], flash: [MATARON], linhas: false, desf: (t) => lin(t, 0.2, 0.9),
  focus: (t) => (t < T_CORTE ? 10 : 8),
  layers: [FONT, ...nitido(fatias(CAL)),
    cap(F1, -1, 1), cap(F2, 1, 2),
    agua(CAL, ESP, { from: T_ESP, sobe: T_ESP, troca: [[MATARON, "capitan-sujeta"]], mv: mvs(bal(5, 0.8, T_ESP), (t) => ({ rot: -5 * bump(t, MATARON + 0.06) })) }),
    cap(B1, -1, 3), cap(B2, 1, 4),
    agua(CAL, CORA, { mv: cortesMv }),
    cap(A1, -1, 7), cap(A2, 1, 8),
    Hc(CAL, (w, h) => <Chimalli w={w} h={h} />, ESC, 8.0, ESC_W, ESC_H, { from: T_CORTE,
      mv: (t) => ({ s: 1 + 0.09 * Math.exp(-(t - T_CORTE) / 0.12), rot: -6 * Math.exp(-(t - T_CORTE) / 0.15) + 1.2 * Math.sin((t - T_CORTE) * 2.4) }) }),
    W0.layer],
  cam: [KV(0, [0, 0, 0]), KV(1.25, ver(CAL, [400, 850], 10, 1.45), 0, "io"), KV(2.2, ver(CAL, [630, 850], 10, 1.5), 0, "io"),
    KV(2.95, ver(CAL, [517, 850], 10, 1.85), 0, "o"), KV(3.6, ver(CAL, [517, 865], 10, 1.9), 0, "l"), KV(4.45, ver(CAL, [517, 925], 10, 1.7), 0, "io"),
    KV(5.25, ver(CAL, [610, 880], 10, 1.45), 0, "io"), KV(5.95, ver(CAL, [648, 878], 10, 1.58), 0, "io"), KV(6.7, ver(CAL, [652, 882], 10, 1.64), 0, "l"),
    KV(7.2, ver(CAL, [630, 880], 10, 1.6), 0, "l"),
    KV(7.8, ver(CAL, [322, 885], 9.9, 1.95), 0, "io"), KV(8.6, ver(CAL, [433, 815], 9.97, 1.95), 0, "io"),
    KV(9.4, ver(CAL, [602, 826], 9.97, 1.95), 0, "io"), KV(10.15, ver(CAL, [704, 885], 9.9, 1.95), 0, "io"),
    KV(q(328), ver(CAL, [570, 875], 10, 1.55), 0, "io"),
    KV(T_CORTE, ver(CAL, [512, 870], 8, 1.6), 0, "l"), KV(11.3, KSH, 0, "o"), ...mergulho(11.35, T_CAM - U, KSH, W0).slice(1)] };

// =====================================================================================================================
// CAMPO · 12,3 → 17,57 · «En su ejército, nadie subía de rango por matar. Subía por traer al enemigo vivo.»
// =====================================================================================================================
const CAI: Pc = { src: "cativo-caido", px: 470, py: 1192, ph: 125, d: 8.52, flip: true };
const LLE: Pc = { src: "guerrero-lleva", px: 655, py: 1120, ph: 430, d: 8.56, flip: true };
const TLA: Pc = { src: "tlacuilo", px: 500, py: 1200, ph: 380, d: 10.0 };
const PinFoto: React.FC = () => <PecaImg p={{ ...TLA, base: true }} />;
const W1 = iris(CAM, [778, 688], 8.45, 70, 16.95, T_PIN - U, PIN, <PinFoto />);
const K96: Cam = ver(CAM, [690, 800], 8.5, 1.55);
const MATAR = 14.41, VIVO = 16.7;
const sCAM: Shot = { a: T_CAM, b: T_PIN, fade: 0, hits: [], flash: [], linhas: false, focus: 8.5, desf: desf(T_CAM),
  atmos: { poeira: 12, seed: 9, de: T_CAM + 0.1 },
  layers: [FONT, ...fatias(CAM),
    Gente(CAM, GOL, { life: 0, shadow: false, mv: mvs(bal(1, 0.8, T_CAM), (t) => ({ dx: dP(CAM, 28 * outC(lin(t, 12.45, 14.1))), dy: t > 12.45 && t < 14.1 ? -dP(CAM, 6 * Math.abs(Math.sin(t * 9))) : 0,
      rot: 8 * lin(t, 13.35, 14.1) * (1 - lin(t, 14.1, 14.18)) - 12 * bump(t, 14.22, 0.09) })) }),
    Gente(CAM, CAV, { life: 0, shadow: false, to: 14.38, mv: mvs(bal(2, 1.4, T_CAM), (t) => ({ dx: dP(CAM, 10 * Math.sin((t - T_CAM) * 6.5) * (1 - lin(t, 14.0, 14.2))),
      rot: 4 * Math.sin((t - T_CAM) * 4.3) * (1 - lin(t, 14.0, 14.2)) + 75 * Math.pow(lin(t, 14.2, 14.38), 2) })) }),
    Gente(CAM, CAI, { life: 0, from: 14.38, mv: (t) => ({ dy: -dP(CAM, 14 * Math.sin(lin(t, 14.38, 14.57) * Math.PI)) }) }),
    num(CAM, [530, 985], 8.45, 130, [MATAR], ["0"], CINZA, { mv: aparece(MATAR, 0.01, 15.95, 0.12) }),
    Gente(CAM, LLE, { life: 0.6, mv: (t) => { const p = outC(lin(t, 15.29, 16.1)); return { dx: dP(CAM, 340 * (1 - p)), dy: t > 15.29 && t < 16.1 ? -dP(CAM, 9 * Math.abs(Math.sin(t * 13))) : 0 }; } }),
    L(CAM, { src: "obj-pluma", px: 778, py: 680, ph: 120, d: 8.5, rot: 25 }, { from: 16.38, mv: (t) => { const p = lin(t, 16.38, 16.7);
      return { dy: -dP(CAM, 300 * (1 - outC(p))), dx: dP(CAM, 30 * Math.sin(p * 7) * (1 - p)), rot: 30 * Math.sin(p * 5) * (1 - p) }; } }),
    num(CAM, [700, 610], 8.4, 140, [VIVO], ["1"]),
    W1.layer],
  cam: [KV(T_CAM, [0, 0, 0]), KV(13.1, ver(CAM, [470, 930], 8.5, 1.3), 0, "io"), KV(14.05, ver(CAM, [390, 990], 8.5, 1.6), 0, "l"),
    KV(14.6, ver(CAM, [440, 1020], 8.5, 1.5), 0, "o"), KV(15.5, ver(CAM, [530, 975], 8.5, 1.38), 0, "io"), KV(16.45, K96, 0, "io"),
    ...mergulho(16.95, T_PIN - U, K96, W1).slice(1)] };

// =====================================================================================================================
// PIN · 17,57 → 19,8 · «Sus propios pintores lo dejaron dibujado,» o tlacuilo pinta; mergulho na folha (íris creme)
// =====================================================================================================================
const W2 = iris(PIN, [700, 1110], 9.95, 60, 19.1, T_COD - U);
const KP: Cam = ver(PIN, [640, 1030], 10, 1.4);
const sPIN: Shot = { a: T_PIN, b: T_COD, fade: 0, focus: 10, desf: desf(T_PIN), atmos: { poeira: 10, seed: 3, de: T_PIN + 0.1, raios: { x: 0.12, ang: 18, forca: 0.35 } },
  layers: [FONT, ...fatias(PIN),
    Gente(PIN, TLA, { life: 0, shadow: false, mv: (t) => ({ rot: 2.6 * Math.sin((t - T_PIN) * 9) * (t > 17.7 && t < 18.95 ? 1 : 0.4) + 2 * lin(t, 17.7, 18.95),
      dx: dP(PIN, 14 * lin(t, 17.7, 18.95)), dy: -dP(PIN, 6 * Math.abs(Math.sin((t - T_PIN) * 9))) }) }),
    Hc(PIN, (w, h) => <Pinta w={w} h={h} t0={17.7} t1={18.95} />, [655, 1108], 9.97, 150, 45),
    W2.layer],
  cam: [KV(T_PIN, [0, 0, 0]), KV(18.25, ver(PIN, [500, 975], 10, 1.45), 0, "io"), KV(18.85, ver(PIN, [530, 965], 10, 1.5), 0, "l"),
    ...mergulho(19.1, T_COD - U, KP, W2)] };

// =====================================================================================================================
// COD · 19,8 → 21,9 · «y ese libro todavía existe.» O fólio 64r real pousa no papel creme; selo «CÓDICE REAL · 1541» em
// «libro»; a câmera vai ao alto da página e mergulha nela → o papel do rapaz (o portal já mostra o rapaz no gesto)
// =====================================================================================================================
const AGA: Pc = { src: "rapaz-agarra", px: 640, py: 1250, ph: 600, d: 9.0 };
const LIBRO = 20.11;
const W3 = iris(PAP, [470, 680], 9.55, 50, 21.2, T_RAP - U, undefined, (w, h) => <PapelNaFoto w={w} h={h}><PecaImg p={{ ...AGA, base: true }} /></PapelNaFoto>);
const KCOD: Cam = ver(PAP, [490, 700], 10, 1.14);
const sCOD: Shot = { a: T_COD, b: T_RAP, fade: 0, focus: 10,
  layers: [FONT, fundo((w, h) => <Fundo w={w} h={h} bg={CREME} />),
    fundo((w, h) => <Fundo w={w} h={h} bg="radial-gradient(circle at 50% 50%, rgba(80,50,20,0) 22%, rgba(80,50,20,.35) 40%)" />, { mv: aparece(T_COD + 0.1, 0.5) }),
    Hc(PAP, (w, h) => <Papel w={w} h={h} s="codex-mendoza-64r" />, [512, 820], 9.6, 500, 702,
      { from: T_COD, mv: mvs(voa(T_COD, T_COD + 0.4, 0, dP(PAP, 900), 14), (t) => ({ rot: -1.2 + 0.5 * Math.sin(t * 1.3) * (1 - lin(t, 20.9, 21.2)) })) }),
    Hc(PAP, (w, h) => <Faixa w={w} h={h} t="CÓDICE REAL · 1541" from={LIBRO} cor={OURO} />, [512, 400], 9.4, 620, 70, { from: LIBRO }),
    W3.layer],
  cam: [KV(T_COD, [0, 0, 0]), KV(20.55, ver(PAP, [512, 760], 10, 1.05), 0, "io"), KV(21.0, ver(PAP, [495, 705], 10, 1.1), 0, "l"),
    ...mergulho(21.2, T_RAP - U, KCOD, W3)] };

// =====================================================================================================================
// RAP · 21,9 → 34,77 · «El muchacho que agarraba a su primer cautivo, de los pelos, recibía una manta con flores. Con dos
// cautivos, un traje rojo y un gorro en punta. Con tres, una insignia a la espalda. Con cuatro, lo vestían de jaguar.»
// =====================================================================================================================
const RAP: Pc = { src: "rapaz-tunica-l", px: 690, py: 1250, ph: 640, d: 9.0 };
const RECIBIA = 24.86, MANTA = 25.38, TRAJE = 28.04, INSIGNIA = 30.76, JAGUAR = 33.81, CUATRO = 32.56;
const TQ = [23.23, 27.12, 30.3, CUATRO]; // primer · dos · tres · cuatro: o número acende NA palavra
const TFILA = [RECIBIA + 0.06, 27.12, 30.3, CUATRO]; // o 1º cativo da fila é o do gesto (sai da fumaça)
const COLA: Pc[] = [0, 1, 2, 3].map((k) => ({ src: "cativo", px: 505 - 45 * k, py: 1250 - 35 * k, ph: 320 - 22 * k, d: 9.2 + 0.05 * k }));
// recortes reais do fólio, um por degrau: cartão no alto à esquerda (CartaoCodice, abaixo), selo «CÓDICE REAL · 1541»;
// o enquadramento deixa o rapaz e o contador na metade direita enquanto o cartão está na tela
const SELO = "CÓDICE REAL\n1541"; // conserto do crítico (19/12): 64 px (era 48 num cartão do index), em duas linhas
const CARTOES: Cartao[] = [
  { src: "codice-64r-manta", a: MANTA, b: 27.12, w: 400, titulo: SELO, rot: -2.5, foco: [0.55, 0.6], lado: "e" },
  { src: "codice-64r-dos", a: 27.12, b: 30.3, w: 370, titulo: SELO, rot: 2, foco: [0.49, 0.32], lado: "e" },
  { src: "codice-64r-tres", a: 30.3, b: CUATRO, w: 330, titulo: SELO, rot: -2, foco: [0.25, 0.38], lado: "e" },
  { src: "codice-64r-jaguar", a: CUATRO, b: 34.3, w: 400, titulo: SELO, rot: 2.5, foco: [0.35, 0.6], lado: "e" },
];
// Os recortes num cartão só, no alto à esquerda, preso à tela dentro do RAP (conserto do crítico, 19/12): o Cartoes do
// index deslizava da borda esquerda («ICE REAL» cortado em 25,4) e sobrepunha um cartão ao seguinte por 0,3 s (selo
// duplicado em 27,1 · 30,3 · 32,6). Aqui o cartão nasce no lugar (cresce a partir do alto, sem passar da borda), troca o
// recorte NA palavra com um pulo de 0,22 s (dos e tres mais estreitos: o cartão não desce sobre o contador) e sai encolhendo no lugar antes do mergulho (34,33); nunca dois ao mesmo tempo.
const Fita: React.FC<{ lado: number }> = ({ lado }) => <div style={{ position: "absolute", top: -14, [lado < 0 ? "left" : "right"]: -22, width: 96, height: 30,
  background: "rgba(236,222,180,.78)", boxShadow: "0 1px 3px rgba(0,0,0,.25)", transform: `rotate(${lado * 28}deg)` }} />;
const CartaoCodice: React.FC<{ w: number; h: number; cards: Cartao[] }> = ({ w, h, cards }) => {
  const t = useNow(), a0 = cards[0].a, fim = cards[cards.length - 1].b;
  let i = -1;
  cards.forEach((c, k) => { if (t >= c.a) i = k; });
  if (i < 0 || t >= fim) return null;
  const c = cards[i], u = clamp((t - c.a) / (c.b - c.a));
  const ent = clamp((t - a0) / 0.3), sai = clamp((t - (fim - 0.3)) / 0.3), pulo = i > 0 ? 0.05 * (1 - outC((t - c.a) / 0.22)) : 0;
  const back = 1 + 2.6 * Math.pow(ent - 1, 3) + 1.6 * Math.pow(ent - 1, 2); // outBack
  const rot = (i > 0 ? cards[i - 1].rot + (c.rot - cards[i - 1].rot) * outC((t - c.a) / 0.25) : c.rot) + 0.7 * Math.sin((t - a0) * 1.4);
  const m = DIM[`arquivo/${c.src}`], hImg = m ? (c.w * m.h) / m.w : c.w * 1.4;
  const [fx, fy] = c.foco ?? [0.5, 0.4];
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: 64, top: 48, opacity: clamp((t - a0) / 0.12) * (1 - sai), transformOrigin: "50% 0%",
        transform: `translateY(${12 * clamp((t - a0) / (fim - a0))}px) rotate(${rot}deg) scale(${(0.6 + 0.4 * back) * (1 - 0.12 * sai) * (1 + pulo)})` }}>
        <div style={{ background: "#f3eee2", padding: "14px 14px 12px", boxShadow: "0 16px 34px rgba(0,0,0,.55)", position: "relative" }}>
          <Fita lado={-1} /><Fita lado={1} />
          <div style={{ width: c.w, height: hImg, overflow: "hidden", position: "relative", margin: "0 auto" }}>
            <Img src={img(`arquivo/${c.src}.${c.ext ?? "jpg"}`)} maxRetries={10} style={{ width: c.w, height: hImg, display: "block", filter: "contrast(1.06) sepia(.12)",
              transform: `scale(${1 + 0.12 * u})`, transformOrigin: `${fx * 100}% ${fy * 100}%` }} />
          </div>
          <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 64, color: "#2a2018", marginTop: 6, letterSpacing: 1,
            lineHeight: 1, whiteSpace: "pre", textAlign: "center" }}>{c.titulo}</div>
        </div>
      </div>
    </div>
  );
};
// camada presa à tela (segue a câmera); d > z da câmera + 0,25 enquanto aparece (no RAP a câmera fica em z ≤ 1,8 até 34,33)
const tela = (keys: Key[], d: number, html: React.ReactNode): Layer => ({ html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; } });
const W4 = iris(PAP, [835, 385], 8.85, 45, 34.33, T_VAZ - U);
const KJ: Cam = ver(PAP, [660, 760], 10, 1.32);
const CAM_RAP: Key[] = [KV(T_RAP, [0, 0, 0]), KV(22.9, ver(PAP, [570, 820], 10, 1.18), 0, "io"), KV(23.6, ver(PAP, [575, 812], 10, 1.2), 0, "l"),
    KV(24.55, ver(PAP, [575, 805], 10, 1.22), 0, "o"), KV(25.3, ver(PAP, [580, 800], 10, 1.12), 0, "io"),
    KV(26.2, ver(PAP, [562, 800], 10, 1.1), 0, "io"), KV(27.0, ver(PAP, [570, 795], 10, 1.12), 0, "l"), KV(28.3, ver(PAP, [576, 775], 10, 1.2), 0, "o"),
    KV(29.6, ver(PAP, [565, 805], 10, 1.1), 0, "io"), KV(30.5, ver(PAP, [560, 800], 10, 1.08), 0, "io"), KV(31.15, ver(PAP, [576, 772], 10, 1.2), 0, "o"),
    KV(32.25, ver(PAP, [565, 805], 10, 1.1), 0, "io"), KV(32.8, ver(PAP, [560, 800], 10, 1.06), 0, "o"), KV(33.95, ver(PAP, [585, 775], 10, 1.2), 0, "io"),
    ...mergulho(34.33, T_VAZ - U, ver(PAP, [590, 770], 10, 1.22), W4)];
const sRAP: Shot = { a: T_RAP, b: T_VAZ, fade: 0, hits: [CUATRO], flash: [CUATRO], linhas: false, focus: 10,
  layers: [FONT, fundo((w, h) => <Codice w={w} h={h} />),
    Gente(PAP, AGA, { life: 0.6, to: RECIBIA + 0.06, mv: (t) => ({ rot: -3.5 * bump(t, 24.5, 0.13) + 2 * bump(t, 23.6, 0.15) }) }),
    Hc(PAP, (w, h) => <Fumaca w={w} h={h} t0={RECIBIA - 0.1} />, [650, 950], 8.8, 720, 820, { from: RECIBIA - 0.1, to: RECIBIA + 0.75 }),
    Gente(PAP, RAP, { life: 0.5, from: RECIBIA + 0.06, swap: [[MANTA, "rapaz-manta-l.png"], [TRAJE, "rapaz-cuexteca.png"], [INSIGNIA, "rapaz-insignia.png"], [JAGUAR, "rapaz-jaguar-l.png"]],
      mv: (t) => ({ s: 1 + 0.05 * [MANTA, TRAJE, INSIGNIA, JAGUAR].reduce((s, a) => s + bump(t, a + 0.05, 0.08), 0) }) }),
    L(PAP, { src: "obj-manta", px: 690, py: 880, ph: 260, d: 8.95 }, { from: RECIBIA + 0.1, to: MANTA + 0.01,
      mv: (t) => ({ dy: -dP(PAP, 650 * (1 - outC(lin(t, RECIBIA + 0.1, MANTA - 0.03)))), rot: 6 * (1 - lin(t, RECIBIA + 0.1, MANTA)) }) }),
    ...COLA.map((p, k) => Gente(PAP, p, { from: TFILA[k] - 0.14, life: 0.5, mv: (t) => ({ dx: -dP(PAP, 240 * (1 - outC(lin(t, TFILA[k] - 0.14, TFILA[k] + 0.04)))),
      o: clamp((t - TFILA[k] + 0.14) / 0.08), dy: t < TFILA[k] + 0.04 ? -dP(PAP, 10 * Math.abs(Math.sin(t * 14))) : 0 }) })),
    num(PAP, [430, 700], 8.9, 130, TQ, ["1", "2", "3", "4"], OURO), // sobre a fila, abaixo do cartão
    W4.layer, tela(CAM_RAP, 5, <CartaoCodice w={1080} h={1920} cards={CARTOES} />)],
  cam: CAM_RAP };

// =====================================================================================================================
// VAZ · 34,77 → 39,7 · «Y por matar a un enemigo, en esa página no hay premio. Ni un solo dibujo.» A prova real: o fólio
// 64r como papel na mesa creme, selo «CÓDICE REAL · 1541»; o guerreiro do «0» entra e fica de pé na margem, de fora.
// «esa página» a câmera desce pelas faixas e cada cativo levado vivo ganha um aro dourado; «no hay premio» o pé da página;
// «Ni un solo dibujo» recua até a página inteira, ele de fora olhando → mergulho no guerreiro-jaguar do fólio (a carteira).
// 1º quadro: a câmera dentro do creme da mesa, abaixo do papel (= o portal creme do RAP). (Conserto do coordenador, 19/12.)
// =====================================================================================================================
// papel 412×578 em (600, 740), d = 9,6: miolo 383 px = 800 px do fólio × 0,479; na tela (1,5625 px/px) 599 px em ×1 e ≤ 900 até ×1,5
const FOL = { x: 600, y: 740, w: 412, h: 578.2, d: 9.6 };
const FOL_PAD = FOL.w * 0.035, FOL_K = (FOL.w - 2 * FOL_PAD) / 800;
const fol = (fx: number, fy: number): V2 => [FOL.x - FOL.w / 2 + FOL_PAD + fx * FOL_K, FOL.y - FOL.h / 2 + FOL_PAD + fy * FOL_K];
// cativos seguros pelos guerreiros do fólio (px do fólio 800×1147) e a hora do aro: 2ª faixa em «página», 3ª e 4ª na descida;
// todos somem em 39,15–39,3, no começo do mergulho (o zoom os levaria para cima da legenda de «dibujo»)
const AROS: [number, number, number][] = [[638, 462, 36.5], [238, 728, 36.68], [466, 705, 36.76], [646, 720, 36.84], [236, 1008, 36.98], [468, 1005, 37.06]];
const FolioAros: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), pad = w * 0.035, k = (w - 2 * pad) / 800, r = 70 * k;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Papel w={w} h={h} s="codex-mendoza-64r" />
      {AROS.map(([fx, fy, a], i) => {
        if (NOW < a) return null;
        const u = NOW - a, fl = Math.exp(-u / 0.22), s = 1.45 - 0.45 * outC(u / 0.18) + 0.03 * Math.sin(u * 5 + i);
        return <div key={i} style={{ position: "absolute", left: pad + fx * k - r, top: pad + fy * k - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
          boxSizing: "border-box", border: `${r * 0.12}px solid ${OURO}`, opacity: clamp(u / 0.06) * (1 - lin(NOW, 39.15, 39.3)), transform: `scale(${s})`,
          boxShadow: `0 0 0 ${r * 0.035}px rgba(60,30,0,.75), 0 0 ${r * (0.3 + 0.7 * fl)}px rgba(255,190,60,${0.6 + 0.4 * fl}), inset 0 0 ${r * 0.25}px rgba(255,200,80,${0.35 + 0.4 * fl})` }} />;
      })}
    </div>
  );
};
const GOV: Pc = { src: "guerrero-golpe", px: 318, py: 1029, ph: 211, d: 9.55 }; // pé na altura do pé da página, na margem esquerda
const POR_MATAR = 35.141, T_SELO = 35.6, SOLO = 38.45;
const entra = (t: number) => -dP(PAP, 330 * (1 - outC(lin(t, 34.85, 35.55))));
const JAG: Pc = { src: "rapaz-jaguar-l", px: 690, py: 930, ph: 330, d: 9.99, base: true, rot: 7 };
const PupFoto: React.FC = () => <PecaImg p={JAG} />;
const W5 = iris(PAP, fol(565, 650), 9.55, 80, 39.15, T_PUP - U, PUP, <PupFoto />); // no guerreiro-jaguar da 3ª faixa
const KV5: Cam = ver(PAP, [552, 845], 9.6, 1.06);
const sVAZ: Shot = { a: T_VAZ, b: T_PUP, fade: 0, focus: 10,
  layers: [FONT, fundo((w, h) => <Fundo w={w} h={h} bg={CREME} />),
    fundo((w, h) => <Fundo w={w} h={h} bg="radial-gradient(circle at 50% 53%, rgba(80,50,20,0) 18%, rgba(80,50,20,.42) 42%)" />, { mv: aparece(T_VAZ + 0.1, 0.5) }),
    Hc(PAP, (w, h) => <FolioAros w={w} h={h} />, [FOL.x, FOL.y], FOL.d, FOL.w, FOL.h, { mv: (t) => ({ rot: -0.8 + 0.35 * Math.sin((t - T_VAZ) * 1.3) }) }),
    Hc(PAP, (w, h) => <Faixa w={w} h={h} t={SELO} from={T_SELO} cor={OURO} />, [600, 440], 9.5, 520, 58,
      { from: T_SELO, mv: (t) => ({ rot: -1.2 + 0.5 * Math.sin((t - T_SELO) * 1.7) }) }),
    Gente(PAP, GOV, { life: 0.5, mv: (t) => ({ dx: entra(t), dy: t > 34.85 && t < 35.55 ? -dP(PAP, 7 * Math.abs(Math.sin(t * 12))) : 0,
      rot: 2.5 * bump(t, 38.75, 0.25) }) }),
    num(PAP, [315, 770], 9.5, 82, [POR_MATAR], ["0"], CINZA, { mv: (t) => ({ dx: entra(t), s: 1 + 0.12 * bump(t, SOLO, 0.12) }) }),
    W5.layer],
  cam: [KV(T_VAZ, ver(PAP, [600, 1380], 9.6, 2.4)),
    KV(35.55, ver(PAP, [542, 846], 9.6, 1.0), 0, "io"),        // a página inteira, ele chega na margem; «0» em «matar»
    KV(36.25, ver(PAP, [550, 846], 9.6, 1.06), 0, "io"),
    KV(36.52, ver(PAP, [605, 700], 9.6, 1.5), 0, "io"),       // «página»: 2ª faixa
    KV(36.8, ver(PAP, [605, 790], 9.6, 1.5), 0, "l"),         // 3ª faixa
    KV(37.0, ver(PAP, [607, 880], 9.6, 1.5), 0, "l"),       // 4ª faixa
    KV(37.4, ver(PAP, [610, 914], 9.6, 1.48), 0, "o"),         // «premio»: o pé da página
    KV(37.95, ver(PAP, [615, 922], 9.6, 1.5), 0, "l"),
    KV(38.5, ver(PAP, [545, 848], 9.6, 1.03), 0, "io"),        // «Ni un solo dibujo»: a página inteira, ele de fora
    ...mergulho(39.15, T_PUP - U, KV5, W5)] };

// =====================================================================================================================
// PUP · 39,7 → 45,9 · «Ese guerrero jaguar de tus libros de la escuela no se compró el traje. Le costó cuatro hombres
// vivos.» A carteira de hoje vista de cima, o livro aberto; o rapaz-jaguar é a figura da página da direita; quatro sombras
// de cativos se levantam atrás dele, «4» dourado em «cuatro». Faixa 10–28% livre de 45,0 a 48,0 (o «4» some antes).
// =====================================================================================================================
const CUATRO2 = 43.85;
const TSOM = [43.47, 43.6, 43.73, CUATRO2];
const SOMBRAS: Pc[] = [[615, 925], [650, 905], [740, 900], [775, 920]].map(([px, py], k) => ({ src: "cativo", px, py, ph: 290 - 10 * k, d: 9.995, flip: k >= 2, rot: 7 }));
const sombra = (p: Pc, t0: number) => Hc(PUP, (w, h) => <Img src={img(p.src)} maxRetries={10} style={{ width: w, height: h, filter: "brightness(0)", opacity: 0.5,
  transform: `${p.flip ? "scaleX(-1) " : ""}rotate(${(p.flip ? -1 : 1) * (p.rot ?? 0)}deg)`, transformOrigin: "50% 100%" }} />, [p.px, p.py - p.ph / 2], p.d, largura(p), p.ph,
  { from: t0 - 0.12, mv: (t) => ({ o: clamp((t - t0 + 0.12) / 0.15), dy: dP(PUP, 30 * (1 - outC(lin(t, t0 - 0.12, t0 + 0.05)))) }) });
// o olho do jaguar (cabeça da medida, girada com a figura)
const OLHO: V2 = [723, 655];
const W6 = iris(PUP, OLHO, 9.98, 26, 45.3, T_TEM - U, TEM);
const K6: Cam = ver(PUP, [718, 690], 10, 1.95);
const sPUP: Shot = { a: T_PUP, b: T_TEM, fade: 0, focus: 10, desf: desf(T_PUP),
  layers: [FONT, BG("cen-pupitre", 10, 2400, 0, 1024 / 1536),
    ...SOMBRAS.map((p, k) => sombra(p, TSOM[k])),
    L(PUP, JAG, { mv: (t) => ({ rot: 0.6 * Math.sin((t - T_PUP) * 2.1), s: 1 + 0.01 * Math.sin((t - T_PUP) * 3.3) + 0.05 * bump(t, CUATRO2 + 0.05, 0.1) }) }),
    num(PUP, [575, 640], 9.9, 115, [CUATRO2], ["4"], OURO, { mv: aparece(CUATRO2, 0.01, 44.8, 0.15) }),
    W6.layer],
  cam: [KV(T_PUP, [0, 0, 0]), KV(40.7, ver(PUP, [640, 770], 10, 1.32), 0, "io"), KV(41.6, ver(PUP, [675, 780], 10, 1.55), 0, "io"),
    KV(42.55, ver(PUP, [690, 760], 10, 1.72), 0, "io"), KV(43.35, ver(PUP, [680, 790], 10, 1.5), 0, "io"), KV(44.45, ver(PUP, [690, 775], 10, 1.58), 0, "l"),
    KV(45.0, K6, 0, "io"), ...mergulho(45.3, T_TEM - U, K6, W6).slice(1)] };

// =====================================================================================================================
// TEM · 45,9 → 56,8 · «¿Y los cautivos? Subían los escalones del templo. Para no bajar. Ahora piensa cuánto valía, vivo, el
// capitán de los extranjeros. Y no era la primera vez que lo tenían en sus manos.»
// =====================================================================================================================
const BAJAR = 49.22, CAPITAN = 51.88;
// «?» dourado sobre Cortés, em px da pintura da calçada (desenhado dentro do reflexo)
const Interroga: React.FC = () => {
  const NOW = useNow();
  if (NOW < CAPITAN) return null;
  const k = 1 + 0.6 * (1 - outC((NOW - CAPITAN) / 0.22)), y = 6 * Math.sin((NOW - CAPITAN) * 4);
  return <div style={{ position: "absolute", left: 517 - 80, top: 560 + y, width: 160, height: 170, display: "flex", alignItems: "center", justifyContent: "center",
    transform: `scale(${k})`, fontFamily: "Baloo", fontSize: 170, lineHeight: 1, color: OURO, WebkitTextStroke: "9px #000", paintOrder: "stroke fill",
    textShadow: "0 0 30px rgba(255,190,60,.9)" }}>?</div>;
};
// o reflexo do fogo na água: um círculo que abre e fica, com a calçada dentro (ondulação e brilho de fogo por cima)
const Reflexo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.5));
  if (r <= 0) return null;
  return (
    <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)`, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${(w * 0.006 * Math.sin(NOW * 3.1)).toFixed(2)}px) scaleY(${1 + 0.012 * Math.sin(NOW * 2.3)})` }}>
        <Janela c={CAL} figs={[]} w={w} h={h} moldura="nenhuma" dentro={<><CalNaFoto /><Interroga /></>} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(255,140,60,0) 45%, rgba(255,110,40,.45) 72%)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.5, background: `repeating-linear-gradient(0deg, rgba(255,210,160,0) 0, rgba(255,210,160,0) ${h * 0.03}px, rgba(255,210,160,.35) ${h * 0.03}px, rgba(255,210,160,.35) ${h * 0.034}px)`,
        backgroundPosition: `0 ${(NOW * h * 0.04).toFixed(1)}px` }} />
    </div>
  );
};
const REF: V2 = [690, 1240], REF_PH = 360, T_REF = 50.05; // no rastro do fogo na água perto (fatia d = 6), na frente dela
const W7 = iris(TEM, REF, 5.85, REF_PH, 55.45, T_B - U, XOC);
const KR: Cam = ver(TEM, REF, 5.9, 2.72, -150);
const temLayers: Layer[] = [FONT, ...fatias(TEM),
  fogo(TEM, [470, 440], 21.4, 150, { mv: aparece(T_TEM, 0.4) }), fogo(TEM, [700, 440], 21.4, 150, { mv: aparece(T_TEM, 0.4) }),
  ...[[550, 800, 62], [556, 755, 59], [552, 710, 56]].map(([px, py, ph], i) => sil(TEM, { src: "atado", px, py, ph, d: 21.5 }, { from: 46.9, mv: (t) => ({
    dy: -dP(TEM, 210 * lin(t, 47.1 + i * 0.12, BAJAR - 0.05) + 3 * Math.abs(Math.sin(t * 12 + i)) * (t < BAJAR ? 1 : 0)),
    o: clamp((t - 46.9) / 0.25) * (1 - lin(t, 49.45, 49.75)) }) })),
  Hc(TEM, (w, h) => <Anel w={w} h={h} ts={[BAJAR]} />, [585, 445], 21.3, 360, 360, { from: BAJAR - 0.02, to: BAJAR + 1 }),
  Hc(TEM, (w, h) => <Reflexo w={w} h={h} t0={T_REF} />, REF, 5.9, (REF_PH * 9) / 16, REF_PH, { from: T_REF }),
  W7.layer];
const temCam = [KV(T_TEM, [0, 0, 0]), KV(46.9, ver(TEM, [552, 800], 21.9, 1.35), 0, "io"), KV(48.4, ver(TEM, [552, 665], 21.9, 1.6), 0, "io"),
  KV(BAJAR, ver(TEM, [552, 630], 21.9, 1.66), 0, "o"), KV(49.75, ver(TEM, [552, 629], 21.9, 1.665), 0, "l"),
  KV(50.65, ver(TEM, REF, 5.9, 2.6, -150), 0, "io"), KV(52.2, ver(TEM, [687, 1237], 5.9, 2.64, -150), 0.5, "l"), KV(53.9, ver(TEM, [693, 1242], 5.9, 2.68, -150), -0.4, "l"),
  KV(55.1, KR, 0, "l"), ...mergulho(55.45, T_B - U, KR, W7).slice(1)];
const temFoco = (t: number) => 21.9 - 15.95 * lin(t, 49.8, 50.6);
const sTEM: Shot = { a: T_TEM, b: T_MEM, fade: 0, hits: [BAJAR], flash: [], linhas: false, focus: temFoco, desf: desf(T_TEM),
  atmos: { poeira: 12, seed: 21, de: T_TEM + 0.1 }, layers: temLayers, cam: temCam };
// a memória: o mesmo plano sem cor (dissolução de 0,7 s por cima do colorido); a cor volta no mergulho para Xochimilco
const sMEM: Shot = { ...sTEM, a: T_MEM, b: T_VOL, fade: 0.7, hits: [], tone: "grayscale(.88) sepia(.28) contrast(1.06) brightness(.94)" };
const sVOL: Shot = { ...sTEM, a: T_VOL, b: T_B, fade: 0.6, hits: [] };

export const SHOTS_A: Shot[] = [sCAL0, sCAM, sPIN, sCOD, sRAP, sVAZ, sPUP, sTEM, sMEM, sVOL];
export const CARTOES_A: Cartao[] = []; // os recortes do códice vão no próprio RAP (CartaoCodice), um de cada vez
export const SHOTS = SHOTS_A; // para o confere.ts
