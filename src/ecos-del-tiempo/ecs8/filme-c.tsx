// ECS8 · capítulo C (T_C = 80,10 → T_D = 127,867): heroe, periodico, verdad. Preso às palavras da voz final (palavras.json).
//   SAL  salão do governo (80,10–85,83): abre vazio; «Volvió» Velasco entra pelo tapete (pílula HÉROE ouro); «presidente,
//        un general» a câmera pousa no general; «condecoró» a medalha aparece no peito (troca de pose, aro dourado, impacto);
//        o general recua; «besaron reinas» duas rainhas entram e beijam, os fotógrafos chegam e disparam; mergulho no flash
//   ANU  a parede dos anúncios (85,83–99,33): dois cartazes dos anos 50 desenhados em código, sem marca (relógio · sapato,
//        Velasco pequeno em cada um); «$ 500» conta em «quinientos», «+ 1 RELOJ» em «un reloj»; «$ 2.000» em «dos mil»;
//        Velasco sorri tímido embaixo; os preços somem antes da faixa da curtida (94,2–97,2: 10–28% livre); os jornais da
//        versão oficial voam e cobrem cartazes e herói; carimbo TORMENTA no meio da tela (impacto) → mergulho na foto do jornal
//   RED  a redação de Bogotá (99,33–115,40): Velasco entra pela direita e pergunta (pílula BOGOTÁ · 1955); a câmera vai ao
//        repórter (faixa EL REPORTERO · 28 AÑOS), segura nele («?» dourado); sobe ao relógio de parede que gira (pílula
//        20 SESIONES × 6 HORAS); desce aos dois frente a frente (DÍA 4); segura no sorriso; carimbo NO HABÍA TORMENTA
//        (impacto) → um círculo de lembrança abre ao lado da cabeça dele com o convés sem cor, e a câmera mergulha nele
//   CUB  o convés (115,40–127,87): sem cor, o céu limpo (a pergunta grande ¿POR QUÉ SE CAYERON?); «El barco» a cor volta e
//        a câmera desce baixa entre as caixas, horizonte inclinado; setas de peso sobre as caixas, o navio inclina mais
//        (pílula PROHIBIDO); seta de volta riscada com X em «vuelta»; carimbo CONTRABANDO (impacto); geladeira, televisor e
//        lavadora saltam um por palavra → mergulho na lavadora aberta (portal) com a gráfica vazia, enche em T_D − 1/30
// Kit só de ./ (ecs8), ../vertical e remotion: os ajudantes do ECS7 (Faixa, Iris, iris, mergulho, Anel, tela) estão copiados.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow, Stamp } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, Xis, ptP, PecaImg } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { OURO, T_C, T_D, U, q } from "./tempos";

// ---------- tempos ----------
const T_ANU = q(2575); // 85,833: enche o flash (anúncios)
const T_RED = q(2980); // 99,333: enche a foto do jornal (redação), antes de «Semanas» 99,36
const T_CUB = q(3462); // 115,40: enche a lembrança (convés), antes de «Entonces» 115,45
const T_COR = q(3510); // 117,00: a cor volta, antes de «El barco» 117,03

// ---------- cenas ----------
const SAL = cena("cen-salon", [40, 37.97, 28.5, 12.62, 6], 1024, 1536);
const RED = cena("cen-redaccion", [40, 31.25, 16.61, 7.72, 6], 1024, 1536);
const CUB = cena("cen-cubierta", [40, 21.34, 11.09, 8.54, 6], 1024, 1536);
const IMP = cena("cen-imprenta", [40, 24.78, 17.52, 11.22, 6], 1024, 1536); // só a pintura, no portal da costura C → D
const PAR = cena("pared", [], 1024, 1536); // a parede dos anúncios: só coordenadas (tudo em código, plano)

// ---------- movimentos ----------
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const outBack = (p: number) => { const c = 1.7, k = clamp(p) - 1; return 1 + (c + 1) * k * k * k + c * k * k; };
// entra deslizando de dx (px da pintura) até o lugar entre t0 e t1, com passo
const chega = (c: Cena, t0: number, t1: number, dx: number, passo = 8) => (t: number): Mv => {
  const p = lin(t, t0, t1);
  return { dx: dP(c, dx * (1 - outC(p))), dy: t > t0 && t < t1 ? -dP(c, passo * Math.abs(Math.sin((t - t0) * 11))) : 0, o: clamp((t - t0) / 0.12) };
};
const sai = (c: Cena, t0: number, t1: number, dx: number, passo = 8) => (t: number): Mv => {
  const p = lin(t, t0, t1);
  return { dx: dP(c, dx * p * p), dy: t > t0 && t < t1 ? -dP(c, passo * Math.abs(Math.sin((t - t0) * 11))) : 0 };
};

// ---------- peças em HTML (copiadas do ECS7; nada importado de ../ecs7*) ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06}px solid ${OURO}`, borderRadius: h * 0.16, padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 }}>{t}</div>
    </div>
  );
};
// portal redondo (íris): nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; aro?: string; children: React.ReactNode }> = ({ w, h, t0, t1, aro, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {aro ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${(r + 1.6 * (1 - lin(NOW, t1 - 0.4, t1))).toFixed(2)}% at 50% 50%)`, background: aro }} /> : null}
      <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>
    </div>
  );
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx?: Cena,
  dentro?: React.ReactNode | ((w: number, h: number) => React.ReactNode), aro?: string) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const inner = typeof dentro === "function" ? dentro(w, hp)
    : nx ? <Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /> : <div style={{ width: w, height: hp, background: "#fff" }} />;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1} aro={aro}>{inner}</Iris>, w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
// a câmera parte de `de` (com giro r0, que se desfaz durante o mergulho) e enche o portal em t1
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>, r0 = 0): Key[] =>
  [KV(t0, de, r0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// aro dourado que sai do peito (a medalha) e brilha
const AnelOuro: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 0.85 * Math.exp(-Math.max(0, NOW - t0) / 0.5),
        background: "radial-gradient(circle, rgba(255,220,110,.95) 0, rgba(255,200,70,.45) 30%, rgba(255,190,60,0) 62%)" }} />
      {[0, 0.18].map((o, j) => {
        const p = clamp(lin(NOW, t0, t0 + 0.8) - o);
        if (NOW < t0 || p <= 0 || p >= 1) return null;
        return <div key={j} style={{ position: "absolute", left: (w / 2) * (1 - p), top: (h / 2) * (1 - p), width: w * p, height: h * p, borderRadius: "50%",
          border: `${w * 0.03}px solid rgba(255,210,74,${0.95 * (1 - p)})`, boxShadow: `0 0 ${w * 0.05}px rgba(255,190,60,${0.8 * (1 - p)})` }} />;
      })}
    </div>
  );
};
// flash de fotógrafo: brilho branco que estoura em cada tempo e apaga em ≈ 0,25 s
const Flashes: React.FC<{ w: number; h: number; ts: number[] }> = ({ w, h, ts }) => {
  const NOW = useNow(), k = ts.reduce((s, a) => s + (NOW >= a ? Math.exp(-(NOW - a) / 0.09) : 0), 0);
  if (k < 0.01) return null;
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: Math.min(1, k),
    background: "radial-gradient(circle, rgba(255,255,255,1) 0, rgba(255,255,240,.85) 14%, rgba(255,255,230,.35) 34%, rgba(255,255,220,0) 66%)" }} />;
};
// «?» dourado pequeno, que cai do alto e balança
const Interroga: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), k = 1 + 0.6 * (1 - outC((NOW - t0) / 0.22)), y = h * 0.04 * Math.sin((NOW - t0) * 4);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${y}px) scale(${k})`,
    fontFamily: "Baloo", fontSize: h * 0.95, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill",
    textShadow: "0 0 20px rgba(255,190,60,.85)" }}>?</div>;
};
// carimbo em duas linhas (o Stamp do kit é de uma linha só)
const Sello: React.FC<{ w: number; h: number; txt: string; from: number; rot?: number; fundo?: string }> = ({ w, h, txt, from, rot = -7, fundo = "rgba(255,250,240,.86)" }) => {
  const NOW = useNow(), k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12)), fs = h * 0.34;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.02, color: "#c81e1e", border: `${fs * 0.1}px solid #c81e1e`, borderRadius: fs * 0.16,
        padding: `${fs * 0.1}px ${fs * 0.28}px 0`, background: fundo, textAlign: "center", whiteSpace: "pre",
        transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), letterSpacing: fs * 0.03, boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>{txt}</div>
    </div>
  );
};
// camada presa à tela (segue a câmera); d > z da câmera + 0,25 enquanto aparece
const tela = (keys: Key[], d: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({ html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; } });

// =====================================================================================================================
// SAL · 80,10 → 85,83 · «Volvió como héroe. El presidente, un general, lo condecoró. Lo besaron reinas de belleza.»
// Chão do salão (parquet) na fatia 12,62 (y ≈ 990–1318 da pintura): todos pisam em y ≈ 1230, d ≈ 12,4.
// =====================================================================================================================
const CONDECORO = 82.89, FL1 = 84.75, FL2 = 85.1;
const VEL: Pc = { src: "velasco-entra", px: 470, py: 1230, ph: 600, d: 12.4, base: true };
const VEL_M: Pc = { ...VEL, src: "velasco-medalla" };
const GEN: Pc = { src: "general-medalla", px: 300, py: 1226, ph: 640, d: 12.42, base: true };
const RE1: Pc = { src: "reina-beso", px: 615, py: 1195, ph: 600, d: 12.45, base: true }; // à direita dele e um passo atrás: beija a bochecha
const RE2: Pc = { ...RE1, px: 325, flip: true, d: 12.46 };                                // à esquerda, espelhada
const FOT: Pc = { src: "fotografos", px: 880, py: 1420, ph: 600, d: 9.0, base: true };   // mais perto da câmera, à direita
const FLASH = ptP(FOT, 0.1, 0.09);
const PEITO = ptP(VEL_M, 0.6, 0.33);
// a parede dos anúncios como é vista com a câmera em z = 0 (o portal do flash e o 1º quadro do ANU são iguais)
const ParedeFoto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const s = h / 1920, k = pxc(PAR);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 540 - 512 * k, top: 960 - 768 * k, width: 1024, height: 1536, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <ParedeArte />
        </div>
      </div>
    </div>
  );
};
const W_F = iris(SAL, FLASH, 8.95, 90, FL2 - 0.04, T_ANU - U, undefined, (w, h) => <ParedeFoto w={w} h={h} />);
const KF: Cam = ver(SAL, FLASH, 8.95, 1.45);
const sSAL: Shot = { a: T_C, b: T_ANU, fade: 0, hits: [CONDECORO], flash: [CONDECORO], linhas: false, focus: 12.4, desf: desf(T_C),
  atmos: { poeira: 10, seed: 41, de: T_C + 0.1 },
  layers: [FONT, ...fatias(SAL),
    Gente(SAL, GEN, { from: 80.6, mv: mvs(chega(SAL, 80.6, 81.5, -300, 8), (t) => ({ rot: -2.5 * bump(t, 82.2, 0.18) + 3 * bump(t, CONDECORO + 0.05, 0.1) }), sai(SAL, 83.3, 83.85, -300)), to: 83.86 }),
    Gente(SAL, VEL, { from: 80.42, to: CONDECORO, mv: chega(SAL, 80.42, 81.35, 380, 9) }),
    Gente(SAL, VEL_M, { from: CONDECORO, mv: (t) => ({ s: 1 + 0.05 * bump(t, CONDECORO + 0.05, 0.08) + 0.012 * Math.sin((t - CONDECORO) * 3) }) }),
    Hc(SAL, (w, h) => <AnelOuro w={w} h={h} t0={CONDECORO} />, PEITO, 12.38, 200, 200, { from: CONDECORO, to: CONDECORO + 1.2 }),
    Gente(SAL, RE2, { from: 83.85, mv: mvs(chega(SAL, 83.85, 84.1, -220, 4), (t) => ({ rot: 2.5 * lin(t, 84.0, 84.2) })) }),
    Gente(SAL, RE1, { from: 83.85, mv: mvs(chega(SAL, 83.85, 84.1, 220, 4), (t) => ({ rot: -2.5 * lin(t, 84.0, 84.2) })) }),
    Gente(SAL, FOT, { from: 84.0, life: 0.4, mv: mvs(chega(SAL, 84.0, 84.35, 320, 6), (t) => ({ dy: -dP(SAL, 6 * (bump(t, FL1, 0.06) + bump(t, FL2, 0.06))) })) }),
    Hc(SAL, (w, h) => <Flashes w={w} h={h} ts={[FL1, FL2]} />, FLASH, 8.97, 420, 420, { from: FL1 - 0.05 }),
    W_F.layer],
  cam: [KV(T_C, [0, 0, 0]),
    KV(81.3, ver(SAL, [500, 860], 12.4, 1.3), 0, "io"),             // «Volvió como héroe»: ele no tapete
    KV(81.95, ver(SAL, [420, 840], 12.4, 1.42), 0, "io"),           // «el presidente, un general»: os dois
    KV(82.85, ver(SAL, [405, 830], 12.4, 1.5), 0, "l"),
    KV(83.4, ver(SAL, [440, 832], 12.4, 1.5), 0, "o"),              // «condecoró»: segura
    KV(84.15, ver(SAL, [480, 850], 12.4, 1.3), 0, "io"),           // «besaron reinas»
    KV(84.7, ver(SAL, [540, 850], 12.4, 1.34), 0, "l"),
    KV(85.15, KF, 0, "io"), ...mergulho(85.2, T_ANU - U, KF, W_F).slice(1)] };

// =====================================================================================================================
// ANU · 85,83 → 99,33 · «Hizo anuncios: la marca de su reloj le pagó quinientos pesos colombianos y un reloj nuevo. La de
// sus zapatos, dos mil, porque eran tan fuertes que no se los pudo comer. Y la versión oficial no cambió: una tormenta los
// había tirado al mar.» Tudo plano (d ≈ 9–10). Nenhuma marca: só o objeto desenhado e os nossos números.
// =====================================================================================================================
const QUIN = 87.95, RELOJ2 = 89.41, DOSMIL = 91.63, PRECO_SAI = 92.75, TORMENTA = 96.73;
const P1 = { x: 330, y: 560, w: 360, h: 510, rot: -2 }, P2 = { x: 700, y: 575, w: 360, h: 510, rot: 1.5 };
const VAN: Pc = { src: "velasco-medalla", px: 520, py: 1330, ph: 480, d: 9.3, base: true };
const Pared: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "#d8cca8" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "64%",
      background: "repeating-linear-gradient(90deg, #ddd2b0 0, #ddd2b0 2.2%, #d2c59f 2.2%, #d2c59f 4.4%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: "64%", height: "6%", background: "linear-gradient(#5a3a22, #3b2414)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: "63.4%", height: "0.8%", background: "#8a6236" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: "70%", bottom: 0,
      background: "repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0, rgba(0,0,0,.18) 0.25%, rgba(0,0,0,0) 0.25%, rgba(0,0,0,0) 7%), linear-gradient(#6b4527, #3a2312)" }} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 32%, rgba(255,240,200,.25) 0, rgba(0,0,0,0) 40%, rgba(20,10,0,.45) 100%)" }} />
  </div>
);
// cartaz de anúncio dos anos 50: moldura creme, fundo de raios, o objeto grande e o herói pequeno; nenhuma letra
const Cartaz: React.FC<{ w: number; h: number; obj: string; base: string; luz: string }> = ({ w, h, obj, base, luz }) => {
  const zap = obj === "obj-zapato";
  return (
    <div style={{ width: w, height: h, background: "#f2e8cf", padding: w * 0.045, boxSizing: "border-box", boxShadow: `0 ${h * 0.03}px ${h * 0.06}px rgba(0,0,0,.5)`, position: "relative" }}>
      <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", border: `${w * 0.012}px solid #1e1818`,
        background: `repeating-conic-gradient(from 0deg at 50% 42%, ${luz} 0deg 7deg, ${base} 7deg 14deg)` }}>
        <div style={{ position: "absolute", left: "50%", top: "42%", width: w * 0.62, height: w * 0.62, transform: "translate(-50%, -50%)", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,245,210,.85) 0, rgba(255,245,210,0) 70%)" }} />
        <Img src={img(obj)} maxRetries={10} style={zap
          ? { position: "absolute", left: "8%", top: "22%", width: "84%", transform: "rotate(-10deg)" }
          : { position: "absolute", left: "33%", top: "5%", height: "60%" }} />
        <div style={{ position: "absolute", left: "-5%", bottom: "-2%", width: "36%", height: "44%", overflow: "hidden" }}>
          <Img src={img("velasco-medalla")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: "100%" }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "8%", background: "#1e1818" }} />
        {[0.48, 0.62, 0.76, 0.9].map((x, i) => <div key={i} style={{ position: "absolute", left: `${x * 100 - 2.5}%`, bottom: "2.2%", width: "5%", height: "3.6%",
          borderRadius: "50%", background: OURO }} />)}
      </div>
    </div>
  );
};
const ParedeArte: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 512 - 750, top: 768 - 1050 }}><Pared w={1500} h={2100} /></div>
    {([[P1, "obj-reloj", "#2c6e8e", "#3d86a8"], [P2, "obj-zapato", "#b9412a", "#cf5a3c"]] as const).map(([p, o, b, l], i) => (
      <div key={i} style={{ position: "absolute", left: p.x - p.w / 2, top: p.y - p.h / 2, transform: `rotate(${p.rot}deg)` }}><Cartaz w={p.w} h={p.h} obj={o} base={b} luz={l} /></div>
    ))}
  </>
);
const milhar = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// preço que conta de 0 a n entre t0 e t1 e, opcionalmente, ganha uma 2ª linha em t2
const Preco: React.FC<{ w: number; h: number; n: number; t0: number; t1: number; t2?: number; mais?: string }> = ({ w, h, n, t0, t1, t2, mais }) => {
  const NOW = useNow(), v = Math.round(n * outC(lin(NOW, t0, t1))), pop = NOW >= t1 ? 1 + 0.2 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  const fs = h * (mais ? 0.5 : 0.8), st: React.CSSProperties = { fontFamily: "Baloo", lineHeight: 1, color: OURO, paintOrder: "stroke fill", whiteSpace: "nowrap",
    textShadow: "0 0 24px rgba(255,190,60,.7), 0 6px 0 rgba(0,0,0,.5)" };
  const k2 = t2 !== undefined && NOW >= t2 ? 1 + 0.4 * (1 - outC((NOW - t2) / 0.2)) : 0;
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ ...st, fontSize: fs, WebkitTextStroke: `${fs * 0.1}px #000`, transform: `scale(${pop})` }}>$ {milhar(v)}</span>
      {mais ? <span style={{ ...st, fontSize: fs * 0.62, WebkitTextStroke: `${fs * 0.07}px #000`, transform: `scale(${k2})`, marginTop: h * 0.02 }}>{mais}</span> : null}
    </div>
  );
};
// jornal da época: cabeçalho e manchete em barras (nenhuma letra), foto de tempestade desenhada, colunas cinza
// Conserto 1: os jornais 1 e 2 trazem a foto do herói (cinza, cortada no peito) no lado que o jornal do meio não cobre, para
// haver gente na tela entre a saída de Velasco (94,8) e a chegada dele à redação (99,85); o carimbo TORMENTA não chega nela
const Jornal: React.FC<{ w: number; h: number; tempestade?: boolean; heroi?: "izq" | "der" }> = ({ w, h, tempestade, heroi }) => (
  <div style={{ width: w, height: h, background: "#ece5d2", padding: w * 0.05, boxSizing: "border-box", boxShadow: `0 ${h * 0.025}px ${h * 0.05}px rgba(0,0,0,.55)`, position: "relative" }}>
    <div style={{ height: "8%", background: "#1e1818", borderRadius: w * 0.01 }} />
    <div style={{ height: "0.8%", background: "#1e1818", marginTop: "1.2%" }} />
    <div style={{ height: "4.5%", width: "92%", background: "#3a3430", marginTop: "3%", borderRadius: w * 0.01 }} />
    <div style={{ height: "4.5%", width: "70%", background: "#3a3430", marginTop: "1.6%", borderRadius: w * 0.01 }} />
    <div style={{ height: "34%", marginTop: "3%", position: "relative", overflow: "hidden", border: `${w * 0.008}px solid #1e1818`,
      background: tempestade ? "linear-gradient(#3b4148, #6d747c 60%, #4a5560)" : "linear-gradient(#7d858c, #b4b9bd)" }}>
      {tempestade ? (
        <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
          {[[22, 16, 18], [44, 12, 22], [70, 17, 20], [56, 22, 16]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.55} fill="#2a2e33" />)}
          <polygon points="52,24 44,40 51,40 45,56 62,34 54,34 60,24" fill="#ffd84a" stroke="#1e1818" strokeWidth={0.8} />
          {Array.from({ length: 14 }, (_, i) => <line key={i} x1={6 + i * 7} y1={30} x2={2 + i * 7} y2={58} stroke="rgba(220,230,240,.55)" strokeWidth={0.8} />)}
          <path d="M0 52 Q12 46 24 52 T48 52 T72 52 T100 52 L100 60 L0 60 Z" fill="#26313a" />
        </svg>
      ) : heroi ? (
        <Img src={img("velasco-medalla")} maxRetries={10} style={{ position: "absolute", top: "6%", width: "23.4%", [heroi === "izq" ? "left" : "right"]: heroi === "izq" ? "21%" : "23%",
          filter: "grayscale(1) sepia(.25) contrast(1.08) brightness(1.05)" }} />
      ) : <div style={{ position: "absolute", left: "20%", top: "35%", width: "60%", height: "40%", background: "#5f676e", borderRadius: "40% 40% 8% 8%" }} />}
    </div>
    <div style={{ display: "flex", gap: "4%", marginTop: "3%", height: "34%" }}>
      {[0, 1, 2].map((c) => (
        <div key={c} style={{ flex: 1, background: `repeating-linear-gradient(#ece5d2 0, #ece5d2 ${h * 0.012}px, #a8a196 ${h * 0.012}px, #a8a196 ${h * 0.019}px)` }} />
      ))}
    </div>
  </div>
);
const JORNAIS = [
  { x: 330, y: 820, w: 380, h: 500, rot: -8, d: 9.2, t: 94.45, de: [-700, 500] },
  { x: 700, y: 840, w: 380, h: 500, rot: 6, d: 9.15, t: 94.9, de: [700, 520] },
  { x: 512, y: 880, w: 360, h: 520, rot: -2, d: 9.1, t: 95.35, de: [0, 800] }, // Conserto 1: 360 de largura (era 400), deixa a foto do herói dos lados à vista
];
const FOTO_J: V2 = [512, 835]; // o centro da foto da tempestade no jornal do meio (margens em % contam pela largura; 838 com 400 de largura)
const W_J = iris(PAR, FOTO_J, 9.04, 150, 98.45, T_RED - U, RED);
const KJ: Cam = ver(PAR, FOTO_J, 9.04, 1.32);
const sANU: Shot = { a: T_ANU, b: T_RED, fade: 0, hits: [TORMENTA], flash: [TORMENTA], linhas: false, focus: 9.6, desf: () => 0,
  layers: [FONT, Hc(PAR, (w, h) => <Pared w={w} h={h} />, [512, 768], 10, 1500, 2100),
    ...([[P1, "obj-reloj", "#2c6e8e", "#3d86a8"], [P2, "obj-zapato", "#b9412a", "#cf5a3c"]] as const).map(([p, o, b, l], i) =>
      Hc(PAR, (w, h) => <Cartaz w={w} h={h} obj={o} base={b} luz={l} />, [p.x, p.y], 9.98 - 0.01 * i, p.w, p.h,
        { mv: (t) => ({ rot: p.rot, s: 1 + 0.04 * bump(t, i ? DOSMIL : QUIN, 0.1) }) })),
    // Conserto 1: os preços no canto livre de baixo à direita de cada cartaz (abaixo do objeto, à direita do marinheiro,
    // acima da faixa preta), girados com o cartaz; antes ficavam no meio de baixo e cobriam o rosto do marinheiro
    Hc(PAR, (w, h) => <Preco w={w} h={h} n={500} t0={QUIN} t1={QUIN + 0.45} t2={RELOJ2} mais="+ 1 RELOJ" />, [389, 697], 9.95, 200, 120,
      { from: QUIN - 0.02, mv: mvs(aparece(QUIN - 0.02, 0.05, PRECO_SAI, 0.2), () => ({ rot: P1.rot })) }),
    Hc(PAR, (w, h) => <Preco w={w} h={h} n={2000} t0={DOSMIL} t1={DOSMIL + 0.45} />, [751, 690], 9.94, 210, 70,
      { from: DOSMIL - 0.02, mv: mvs(aparece(DOSMIL - 0.02, 0.05, PRECO_SAI, 0.2), () => ({ rot: P2.rot })) }),
    // ele entra depois dos cartazes, sorri tímido (balança leve na cintura) e sai quando os jornais chegam
    Gente(PAR, VAN, { from: 92.55, to: 94.8, life: 0.5, shadow: false, mv: mvs(chega(PAR, 92.55, 93.15, 430, 9), sai(PAR, 94.25, 94.78, -560, 9),
      (t) => ({ rot: 1.6 * Math.sin((t - 93.3) * 5) * lin(t, 93.3, 93.6) * (1 - lin(t, 94.0, 94.25)), s: 1 + 0.02 * bump(t, 93.6, 0.15) })) }),
    ...JORNAIS.map((j, i) => Hc(PAR, (w, h) => <Jornal w={w} h={h} tempestade={i === 2} heroi={i === 0 ? "izq" : i === 1 ? "der" : undefined} />, [j.x, j.y], j.d, j.w, j.h,
      { from: j.t, mv: (t) => { const p = 1 - outC(lin(t, j.t, j.t + 0.32)); return { dx: dP(PAR, j.de[0] * p), dy: dP(PAR, j.de[1] * p), rot: j.rot + 25 * p * (i % 2 ? 1 : -1),
        s: 1 + 0.03 * bump(t, j.t + 0.34, 0.06) }; } })),
    Hc(PAR, (w, h) => <Stamp txt="TORMENTA" from={TORMENTA} rot={-8} w={w} h={h} />, [512, 790], 9.0, 380, 121, { from: TORMENTA, to: 98.5 }),
    W_J.layer],
  cam: [KV(T_ANU, [0, 0, 0]),
    KV(86.55, ver(PAR, [330, 600], 9.98, 1.45), 0, "io"),     // o cartaz do relógio
    KV(87.85, ver(PAR, [330, 640], 9.98, 1.5), 0, "l"),
    KV(88.6, ver(PAR, [330, 680], 9.98, 1.56), 0, "o"),       // «quinientos»: o preço sobe
    KV(90.3, ver(PAR, [338, 670], 9.98, 1.52), 0, "l"),       // «y un reloj nuevo»
    KV(91.1, ver(PAR, [700, 640], 9.98, 1.5), 0, "io"),       // «La de sus zapatos»
    KV(92.6, ver(PAR, [700, 690], 9.98, 1.56), 0, "l"),       // «dos mil»
    KV(93.4, ver(PAR, [520, 1010], 9.3, 1.5), 0, "io"),       // ele entra e sorri tímido
    KV(94.05, ver(PAR, [520, 1000], 9.3, 1.56), 0, "l"),
    KV(95.05, ver(PAR, [512, 800], 9.15, 1.12), 0, "io"),     // os jornais cobrem tudo (faixa 10–28% só parede)
    KV(96.6, ver(PAR, [512, 790], 9.15, 1.15), 0, "l"),
    KV(97.7, ver(PAR, [512, 795], 9.15, 1.19), 0, "l"),
    KV(98.4, KJ, 0, "io"), ...mergulho(98.45, T_RED - U, KJ, W_J).slice(1)] };

// =====================================================================================================================
// RED · 99,33 → 115,40 · «Semanas después, entró solo a un periódico de Bogotá a preguntar cuánto le pagaban por su historia.
// Se lo pasaron a un reportero de veintiocho años. Acuérdate de él. Veinte sesiones, de seis horas cada una. Al cuarto día,
// el reportero le pidió que describiera la tormenta. Y Velasco sonrió: Es que no había tormenta.»
// Frente da redação (fatia 6, y ≥ 1330): Velasco entra pela direita; o repórter na cadeira da esquerda, Velasco depois na da
// direita (cada recorte traz a sua cadeira e cobre a pintada).
// =====================================================================================================================
const ENTRO = 100.1, PREG = 101.78, CUANTO = 102.5, REPORTERO = 105.0, ACUERDATE = 106.58, VEINTE = 107.47, SWAP = 107.3; // a troca de pose acontece fora do quadro (a câmera está no repórter)
const DESCRIBIERA = 111.42, SONRIO = 113.01, NO_HABIA = 114.41;
const VE: Pc = { src: "velasco-entra", px: 770, py: 1470, ph: 660, d: 5.85, base: true };
const VC: Pc = { src: "velasco-cuenta", px: 750, py: 1445, ph: 620, d: 5.88, base: true };
const RP: Pc = { src: "reportero-pregunta", px: 300, py: 1445, ph: 610, d: 5.9, base: true };
const CABEZA_RP = ptP(RP, 0.541, 0.191), CABEZA_VC = ptP(VC, 0.422, 0.194);
const Ponteiros: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), e = p * p * (3 - 2 * p), m = 30 + 360 * 9 * e, hr = 300 + 360 * 0.75 * e;
  const vel = t0 < NOW && NOW < t1 ? Math.sin(Math.PI * p) : 0;
  return (
    <svg width={w} height={h} viewBox="-50 -50 100 100">
      {vel > 0.05 ? <path d="M0 0 L0 -40 A40 40 0 0 1 34.6 -20 Z" fill={`rgba(255,250,235,${0.35 * vel})`} transform={`rotate(${m - 60})`} /> : null}
      <line x1={0} y1={0} x2={0} y2={-24} stroke="#1e1818" strokeWidth={5} strokeLinecap="round" transform={`rotate(${hr})`} />
      <line x1={0} y1={0} x2={0} y2={-38} stroke="#1e1818" strokeWidth={3.2} strokeLinecap="round" transform={`rotate(${m})`} />
      <circle cx={0} cy={0} r={4} fill="#1e1818" />
    </svg>
  );
};
// «20 SESIONES» acende contando durante «Veinte» (107,47–107,86); «× 6 HORAS» entra em «seis» (108,65). Em código, no lugar da
// pílula: no plano aberto o relógio de parede cai na faixa da pílula (8–17%), e subir a câmera abre buraco entre as fatias
const Sesiones: React.FC<{ w: number; h: number; t0: number; t1: number; t2: number }> = ({ w, h, t0, t1, t2 }) => {
  const NOW = useNow(), v = Math.max(1, Math.round(20 * outC(lin(NOW, t0, t1)))), pop = NOW >= t1 ? 1 + 0.2 * (1 - clamp((NOW - t1) / 0.22)) : 1;
  const k2 = NOW >= t2 ? 1 + 0.4 * (1 - outC((NOW - t2) / 0.2)) : 0, fs = h * 0.42;
  const st: React.CSSProperties = { fontFamily: "Baloo", lineHeight: 1, color: "#ffffff", paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.5)" };
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: clamp((NOW - t0 + 0.05) / 0.08) * (1 - lin(NOW, 109.75, 109.95)) }}>
      <span style={{ ...st, fontSize: fs, WebkitTextStroke: `${fs * 0.12}px #000`, transform: `scale(${pop})` }}>{v} SESIONES</span>
      <span style={{ ...st, fontSize: fs * 0.8, WebkitTextStroke: `${fs * 0.1}px #000`, transform: `scale(${k2})`, marginTop: h * 0.04 }}>× 6 HORAS</span>
    </div>
  );
};
// o convés sem cor, dentro do círculo de lembrança
const CUB_TOM = "grayscale(1) contrast(1.06) brightness(1.04)";
const Lembranca = (w: number, h: number) => <div style={{ width: w, height: h, filter: CUB_TOM }}><Janela c={CUB} figs={[]} w={w} h={h} moldura="nenhuma" /></div>;
const W_T = iris(RED, [560, 800], 5.8, 200, 114.72, T_CUB - U, undefined, Lembranca, "rgba(255,255,255,.9)");
const KT: Cam = ver(RED, [600, 860], 5.8, 1.6);
const CAM_RED: Key[] = [KV(T_RED, [0, 0, 0]),
  KV(100.5, ver(RED, [728, 1010], 5.85, 1.2), 0, "io"),          // «entró solo»: ele chega pela direita
  KV(101.6, ver(RED, [735, 1045], 5.85, 1.28), 0, "l"),
  KV(102.55, ver(RED, [745, 1040], 5.85, 1.45), 0, "io"),        // «cuánto le pagaban»
  KV(103.95, ver(RED, [740, 1030], 5.85, 1.5), 0, "l"),
  KV(104.85, ver(RED, [330, 1060], 5.9, 1.4), 0, "io"),          // «reportero»: pousa nele
  KV(106.0, ver(RED, [325, 1040], 5.9, 1.48), 0, "l"),
  KV(106.75, ver(RED, [318, 990], 5.9, 1.75), 0, "o"),           // «Acuérdate de él»: segura
  KV(107.1, ver(RED, [316, 985], 5.9, 1.78), 0, "l"),
  KV(107.75, ver(RED, [530, 770], 16.61, 1.02), 0, "io"),        // «Veinte sesiones»: o plano aberto, o relógio no alto gira e os dois trabalham
  KV(109.45, ver(RED, [536, 772], 16.61, 1.045), 0, "l"),
  KV(110.3, ver(RED, [548, 985], 5.9, 1.12), 0, "io"),          // «Al cuarto día»: os dois frente a frente
  KV(111.25, ver(RED, [545, 1005], 5.9, 1.16), 0, "l"),
  KV(112.15, ver(RED, [540, 1000], 5.9, 1.2), 0, "l"),          // «describiera la tormenta»
  KV(112.95, ver(RED, [700, 985], 5.88, 1.8), 0, "io"),          // «Y Velasco sonrió»: segura no sorriso
  KV(113.7, ver(RED, [705, 985], 5.88, 1.85), 0, "l"),
  KV(114.4, ver(RED, [640, 960], 5.88, 1.6), 0, "io"),           // «no había tormenta»
  KV(114.95, KT, 0, "l"), ...mergulho(115.0, T_CUB - U, KT, W_T).slice(1)];
const redFoco = (t: number) => (t < 107.6 ? 5.9 : t < 109.6 ? 5.9 + 4 * lin(t, 107.6, 108.1) : 9.9 - 4 * lin(t, 109.6, 110.2));
// no plano aberto das sessões quase tudo nítido (o relógio do fundo precisa ler)
const redDesf = (t: number) => lin(t, T_RED + 0.1, T_RED + 0.7) * (1 - 0.75 * lin(t, 107.5, 108.0) * (1 - lin(t, 109.6, 110.1)));
const sRED: Shot = { a: T_RED, b: T_CUB, fade: 0, hits: [NO_HABIA], flash: [NO_HABIA], linhas: false, focus: redFoco, desf: redDesf,
  atmos: { poeira: 8, seed: 17, de: T_RED + 0.2 },
  layers: [FONT, ...fatias(RED),
    Hc(RED, (w, h) => <Ponteiros w={w} h={h} t0={VEINTE + 0.1} t1={109.85} />, [656, 264], 31.2, 112, 112),
    Gente(RED, RP, { from: 100.3, life: 0.6, mv: (t) => ({ rot: 2.5 * bump(t, REPORTERO + 0.1, 0.15) - 3 * bump(t, DESCRIBIERA, 0.18) + 1.2 * Math.sin(t * 7) * (lin(t, 105.6, 106.4) * (1 - lin(t, 106.4, 106.6)) + lin(t, 107.6, 107.8) * (1 - lin(t, 109.7, 109.9))) }) }),
    Gente(RED, VE, { from: 99.7, to: SWAP, life: 0.5, mv: mvs(chega(RED, 99.7, 101.45, 340, 10), (t) => ({ rot: -2.5 * bump(t, PREG + 0.1, 0.15) - 2.5 * bump(t, CUANTO + 0.1, 0.15) })) }),
    Gente(RED, VC, { from: SWAP, life: 0.5, mv: (t) => ({ rot: 2 * bump(t, 112.4, 0.2) + 1.5 * bump(t, 113.9, 0.15) + 1.4 * Math.sin(t * 5.3) * lin(t, 107.6, 107.8) * (1 - lin(t, 109.7, 109.9)), s: 1 + 0.02 * bump(t, SONRIO + 0.1, 0.15) }) }),
    Hc(RED, (w, h) => <Faixa w={w} h={h} t="EL REPORTERO · 28 AÑOS" from={REPORTERO} fs={0.56} lado={0.25} />, [CABEZA_RP[0] - 10, CABEZA_RP[1] + 175], 5.86, 420, 50,
      { from: REPORTERO, mv: aparece(REPORTERO, 0.05, 106.45, 0.12) }),
    Hc(RED, (w, h) => <Interroga w={w} h={h} t0={ACUERDATE} />, [CABEZA_RP[0], CABEZA_RP[1] - 130], 5.86, 80, 90, { from: ACUERDATE, mv: aparece(ACUERDATE, 0.05, 107.3, 0.15) }),
    // o contador das sessões preso à tela a 21–38% da altura (a câmera ainda recua do repórter quando «Veinte» começa)
    tela(CAM_RED, 5.6, <div style={{ width: 1080, height: 1920, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 400, width: 1080, height: 330 }}>
      <Sesiones w={1080} h={330} t0={VEINTE} t1={107.86} t2={108.65} /></div></div>, { from: VEINTE - 0.05, to: 109.96 }),
    W_T.layer,
    // o carimbo preso à tela, a ≈ 30% da altura (acima do rosto dele, fora da legenda)
    tela(CAM_RED, 5.6, <div style={{ width: 1080, height: 1920, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 380, width: 1080, height: 400 }}>
      <Sello w={1080} h={400} txt={"NO HABÍA\nTORMENTA"} from={NO_HABIA} /></div></div>, { from: NO_HABIA, to: 115.12 })],
  cam: CAM_RED };

// =====================================================================================================================
// CUB · 115,40 → 127,867 · «Entonces, ¿por qué se cayeron? El barco venía sobrecargado. En un barco de guerra estaba prohibido
// llevar carga, y con tanto peso no pudo dar la vuelta para rescatarlos. Y las cajas eran contrabando: refrigeradores,
// televisores, lavadoras.» Sem cor até 117,0 (lembrança: o céu limpo); depois a cor volta e a câmera desce baixa entre as
// caixas da popa, horizonte inclinado (6°) como no bloco da queda; o diagrama vive sobre a pintura.
// =====================================================================================================================
const CARGA = 120.42, VUELTA = 122.4, CONTRA = 124.77, TS_CAJA = [125.7, 126.38, 126.86];
const Peso: React.FC<{ w: number; h: number; t0: number; forte: number }> = ({ w, h, t0, forte }) => {
  const NOW = useNow(), e = outBack((NOW - t0) / 0.25), y = 6 * Math.sin((NOW - t0) * 6) + 10 * bump(NOW, forte + 0.08, 0.1);
  return (
    <svg width={w} height={h} viewBox="0 0 100 170" style={{ overflow: "visible", opacity: clamp((NOW - t0) / 0.06) }}>
      <g transform={`translate(0 ${y - 40 * (1 - e)}) translate(50 85) scale(${1 + 0.18 * bump(NOW, forte + 0.08, 0.1)}) translate(-50 -85)`}>
        <path d="M30 6 Q50 -6 70 6" fill="none" stroke="#1e1818" strokeWidth={7} />
        <polygon points="18,10 82,10 92,58 8,58" fill="#3a3a3e" stroke="#1e1818" strokeWidth={5} strokeLinejoin="round" />
        <rect x={26} y={20} width={30} height={6} rx={3} fill="#6c6c72" />
        <polygon points="36,66 64,66 64,112 86,112 50,160 14,112 36,112" fill="#ffffff" stroke="#1e1818" strokeWidth={6} strokeLinejoin="round" />
      </g>
    </svg>
  );
};
const Volta: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), cab = clamp((p - 0.9) / 0.1);
  const d = "M70 250 L70 120 A80 80 0 0 1 230 120 L230 190";
  return (
    <svg width={w} height={h} viewBox="0 0 300 300" style={{ overflow: "visible" }}>
      <path d={d} fill="none" stroke="#1e1818" strokeWidth={36} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <polygon points="190,185 270,185 230,250" fill="#ffffff" stroke="#1e1818" strokeWidth={8} strokeLinejoin="round" opacity={cab}
        transform={`translate(230 205) scale(${0.4 + 0.6 * cab}) translate(-230 -205)`} />
    </svg>
  );
};
const CAJAS: Pc[] = [
  { src: "obj-caja-nevera", px: 315, py: 1120, ph: 330, d: 8.42, base: true },   // Conserto 1: 15 px à esquerda (era 330), fora do pé de Velasco
  { src: "obj-caja-tv", px: 515, py: 1165, ph: 190, d: 8.4, base: true },          // Conserto 1: 40 px mais baixa (era 1125), o salto não cobre os pés dele
  { src: "obj-caja-lavadora", px: 680, py: 1120, ph: 230, d: 8.38, base: true },   // igual: o mergulho e a costura C → D não mudam
];
const salta = (t0: number) => (t: number): Mv => {
  const p = lin(t, t0 - 0.06, t0 + 0.16);
  return { o: t >= t0 - 0.06 ? 1 : 0, s: 0.45 + 0.55 * outBack(p), dy: -dP(CUB, 70 * Math.sin(Math.PI * lin(t, t0 - 0.06, t0 + 0.3))), rot: 6 * Math.sin((t - t0) * 9) * (1 - lin(t, t0, t0 + 0.6)) };
};
const BOCA = ptP(CAJAS[2], 0.64, 0.56); // o pictograma da lavadora: a caixa abre ali
const W_L = iris(CUB, BOCA, 8.3, 170, 127.05, T_D - U, IMP, undefined, "#5b3d1f");
const KL: Cam = ver(CUB, BOCA, 8.3, 1.42);
const CAM_CUB: Key[] = [KV(T_CUB, [0, 0, 0]),
  KV(116.3, ver(CUB, [512, 640], 21.34, 1.02), 0, "io"),          // o céu limpo, sem cor
  KV(116.95, ver(CUB, [518, 656], 21.34, 1.04), 0, "l"),
  KV(117.9, ver(CUB, [540, 670], 11.09, 1.22), 5, "io"),           // «El barco venía sobrecargado»: Velasco agarrado entre as pilhas, abaixo da pergunta
  KV(118.6, ver(CUB, [545, 665], 11.09, 1.25), 5.5, "l"),
  KV(119.6, ver(CUB, [512, 760], 11.09, 1.1), 5, "io"),            // «prohibido llevar carga»: as duas pilhas e os pesos
  KV(120.45, ver(CUB, [512, 765], 11.09, 1.12), 5.5, "l"),
  KV(121.2, ver(CUB, [520, 770], 11.09, 1.12), 8, "o"),            // o peso inclina o navio
  KV(121.95, ver(CUB, [560, 660], 21.34, 1.04), 6, "io"),          // «no pudo dar la vuelta»: o mar
  KV(123.1, ver(CUB, [562, 655], 21.34, 1.05), 6, "l"),
  KV(124.25, ver(CUB, [645, 700], 11.09, 1.15), 2.5, "io"),        // «contrabando»: Velasco e as caixas da direita (o carimbo no alto delas)
  KV(125.1, ver(CUB, [645, 698], 11.09, 1.17), 2.5, "l"),
  KV(125.75, ver(CUB, [520, 955], 8.54, 1.2), 3, "io"),           // geladeira · televisor · lavadora
  KV(126.85, ver(CUB, [535, 960], 8.54, 1.24), 2, "l"),
  KV(127.05, KL, 1.5, "io"), ...mergulho(127.15, T_D - U, KL, W_L, 1.5).slice(1)];
const cubFoco = (t: number) => (t < 117.0 ? 21.3 : t < 121.6 ? 10 : t < 123.5 ? 21 : t < 125.4 ? 11 : 8.4);
const cubLayers: Layer[] = [FONT, ...fatias(CUB),
  Hc(CUB, (w, h) => <Peso w={w} h={h} t0={119.4} forte={CARGA} />, [300, 520], 10.95, 120, 200, { from: 119.4, to: 121.9 }),
  Hc(CUB, (w, h) => <Peso w={w} h={h} t0={119.75} forte={CARGA} />, [730, 560], 10.95, 120, 200, { from: 119.75, to: 121.9 }),
  Hc(CUB, (w, h) => <Volta w={w} h={h} t0={121.25} t1={122.3} />, [600, 420], 21.0, 300, 300, { from: 121.25, to: 123.9 }),
  Hc(CUB, (w, h) => <Xis w={w} h={h} t0={VUELTA} />, [600, 410], 20.95, 220, 220, { from: VUELTA, to: 123.9 }),
  // conserto 2: o carimbo do kit (multiply, letra de 35) sumia contra as caixas. Agora o selo opaco (fundo claro, sem
  // transparência), letra de 44 na pintura (≈ 710 px de largura na tela), no alto das pilhas e acima do chapéu de Velasco,
  // por ≈ 0,8 s (124,77 → sai em 125,48–125,60, antes das três caixas que saltam a partir de 125,64)
  Hc(CUB, (w, h) => <Sello txt="CONTRABANDO" from={CONTRA} rot={-7} w={w} h={h} fundo="#fffaf0" />, [600, 455], 10.9, 360, 130, { from: CONTRA, to: 125.62, mv: aparece(CONTRA, 0.01, 125.48, 0.12) }),
  ...CAJAS.map((p, i) => L(CUB, p, { from: TS_CAJA[i] - 0.06, mv: salta(TS_CAJA[i]) })),
  W_L.layer];
// Conserto 1: Velasco agarrado (o mesmo recorte do capítulo A) no chão do corredor, ao pé das pilhas (fatia 11,09), de
// 117,0 (volta com a cor; a lembrança em cinza fica vazia) até o mergulho: entre os pesos (pilhas), abaixo da seta de volta,
// à esquerda do carimbo e acima das três caixas que saltam. Treme com o navio e se encolhe em «carga» e «contrabando».
const VCUB: Pc = { src: "velasco-agarrado", px: 505, py: 868, ph: 300, d: 11.0, base: true };
const velCub = Gente(CUB, VCUB, { from: T_COR, life: 0.5, mv: (t) => ({ rot: 1.1 * Math.sin(t * 5.3) * lin(t, 117.0, 117.6) - 3.5 * bump(t, CARGA + 0.1, 0.15)
  - 2.5 * bump(t, 121.2, 0.3) - 3 * bump(t, CONTRA + 0.06, 0.12) + 2 * bump(t, TS_CAJA[0] + 0.05, 0.1)
  - 4 * outC(lin(t, TS_CAJA[2], TS_CAJA[2] + 0.2)), dx: -dP(CUB, 6) * bump(t, CONTRA + 0.06, 0.15) }) });
const sCUBm: Shot = { a: T_CUB, b: T_COR, fade: 0, focus: cubFoco, desf: desf(T_CUB), tone: CUB_TOM, layers: cubLayers, cam: CAM_CUB };
const sCUB: Shot = { a: T_COR, b: T_D, fade: 0.5, hits: [CONTRA], flash: [CONTRA], linhas: false, focus: cubFoco, layers: [...cubLayers, velCub], cam: CAM_CUB };

export const SHOTS_C: Shot[] = [sSAL, sANU, sRED, sCUBm, sCUB];
export const CARTOES_C: Cartao[] = [];
export const ROTULOS_C: Rotulo[] = [
  { a: 80.73, b: 82.45, txt: "HÉROE", cor: "ouro" },
  { a: 84.35, b: 85.8, txt: "REINAS DE BELLEZA", cor: "branco" },
  { a: 85.92, b: 87.85, txt: "ANUNCIOS", cor: "branco" },
  { a: 101.18, b: 103.75, txt: "BOGOTÁ · 1955" },
  { a: 110.15, b: 112.35, txt: "DÍA 4" },
  { a: 115.5, b: 118.6, txt: "¿POR QUÉ SE CAYERON?", grande: true },
  { a: 119.71, b: 121.25, txt: "PROHIBIDO" }, // sai antes da seta de volta, que sobe à faixa do alto
];
export const SHOTS = SHOTS_C; // para o confere.ts
