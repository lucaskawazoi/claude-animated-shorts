import "./medidas";
// Capítulo 4 do ECR2 «Alcatraz, 1962» (198,25 → 263,78 s, «la balsa»). Uma câmera só, dois lugares ligados por lajes que
// cruzam a lente: o corredor dos canos (a grade cai, Frank sai engatinhando e sobe; contador «1 · 2 · 3», cada laje que
// passa é um andar) → a última laje é o chão do taller no alto do bloco: John na costura, Clarence no periscópio de papelão →
// giz «2» com a baía dentro → Frank chega com a revista e o GANSO de borracha pula da página (impacto) → a costura no cano
// quente, vapor → chuva de capas, «+50» (impacto) → giz: capas → 3 coletes + balsa de 1,8 × 4,3 m → «?» da bomba → a folha
// do FBI cai num prendedor: «1 de abril», CONCERTINA (impacto), 28,69 → a concertina perde os botões, ganha a válvula e vira
// fole nas mãos do John; a balsa enche → a mesma folha, só «Books» em foco → West conta o plano num balão (é a versão dele):
// mapa até a ISLA ÁNGEL, a FACA fura a balsa (impacto) e ela afunda → a balsa pronta, «?» → mergulho no espelho do periscópio,
// que mostra a cela do West à noite (o cap. 5 abre nela). Ver videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, CHALK, LABEL, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, Pg, H, useNow, lin, SIGN, portalL } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as mesmas do cap0)
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const kf = (t: number, ks: number[][], e: (p: number) => number = (p) => p): number[] => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const p = e((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
    return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * p);
  }
  return ks[ks.length - 1].slice(1);
};
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do filme, e o render de H roda antes
const TONE_NOITE = "brightness(.66) saturate(.7) contrast(1.1) hue-rotate(6deg)";
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// camada presa à câmera (cobre a tela qualquer que seja a câmera); d fica à frente do resto e atrás da câmera
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// o cenário seguinte em miniatura (1536 × 1024 escalado)
const Porta: React.FC<{ w: number; h: number; bg: string; flip?: boolean; filtro?: string; dentro?: React.ReactNode }> = ({ w, h, bg, flip, filtro, dentro }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: flip ? "scaleX(-1)" : undefined }} />
      {dentro}
    </div>
  </div>
);
// posição em mundo de algo que deve aparecer no ponto (sx, sy) da tela, com pw × ph px, pela câmera cam no tempo t
const naTela = (cam: Key[], t: number, d: number, sx: number, sy: number, pw: number, ph: number) => {
  const c = camAt(cam, t), k = (d - c[3]) / F, [xw, yw] = unproj(cam, t, [sx, sy], d);
  return { xw, yw, ww: pw * k, hw: ph * k };
};
const Htela = (node: (w: number, h: number) => React.ReactNode, cam: Key[], t: number, d: number, sx: number, sy: number, pw: number, ph: number, extra: Partial<Layer> = {}): Layer => {
  const g = naTela(cam, t, d, sx, sy, pw, ph); return H(node, g.xw, g.yw, d, g.ww, g.hw, extra);
};
const Otela = (src: string, cam: Key[], t: number, d: number, sx: number, sy: number, ph: number, extra: Partial<Layer> = {}): Layer => {
  const g = naTela(cam, t, d, sx, sy, 0, ph); return O(src, g.xw, g.yw, d, g.hw, extra);
};
const Ttela = (txt: string, cam: Key[], t: number, d: number, sx: number, sy: number, px: number, from: number, style: React.CSSProperties, write = 0, to?: number): Layer => {
  const c = camAt(cam, t), [xw, yw] = unproj(cam, t, [sx, sy], d);
  return T(txt, xw, yw, d, (px * (d - c[3])) / d, from, style, write, to);
};
const CHALKB: React.CSSProperties = { ...CHALK, fontFamily: "Baloo" };

// rótulo com seta (do cap0): texto no centro, seta até (ax, ay) px da camada
const Rotulo: React.FC<{ w: number; h: number; txt: string; from: number; ax: number; ay: number; cor?: string }> = ({ w, h, txt, from, ax, ay, cor = "#fff" }) => {
  const NOW = useNow(), k = pop(NOW, from), lp = clamp((NOW - from - 0.05) / 0.2);
  const fs = h * 0.72;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg style={{ position: "absolute", left: w / 2, top: h / 2, overflow: "visible", width: 1, height: 1 }}>
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke="#000" strokeWidth={h * 0.14} strokeLinecap="round" />
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke={cor} strokeWidth={h * 0.07} strokeLinecap="round" />
        {lp >= 1 ? <circle cx={ax} cy={ay} r={h * 0.13} fill={cor} stroke="#000" strokeWidth={h * 0.05} /> : null}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`,
        fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.16}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// rótulo em tela: texto em (sx, sy) px de tela, seta até (tx, ty) px de tela, pela câmera cam no tempo t
const rotuloTela = (txt: string, cam: Key[], t: number, d: number, s: V2, alvo: V2, hp: number, from: number, to: number, cor?: string): Layer => {
  const c = camAt(cam, t), k = (d - c[3]) / F, w = hp * (txt.length * 0.56 + 0.8);
  const [xw, yw] = unproj(cam, t, s, d), kz = d / (d - c[3]); // px de tela → px da camada (z = 0)
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={(alvo[0] - s[0]) / kz} ay={(alvo[1] - s[1]) / kz} cor={cor} />,
    xw, yw, d, w * k, hp * k, { from, to });
};
// letreiro amarelo pequeno (placa) que pula
const Placa: React.FC<{ w: number; h: number; txt: string; from: number; cor?: string; fundo?: string }> = ({ w, h, txt, from, cor = "#2a1a08", fundo = "#ffd84a" }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.22);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(-4deg)` }}>
      <div style={{ fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, color: cor, background: fundo, border: `${h * 0.07}px solid #2a1a08`, borderRadius: h * 0.16,
        padding: `${h * 0.12}px ${h * 0.3}px ${h * 0.04}px`, boxShadow: `0 ${h * 0.08}px ${h * 0.16}px rgba(0,0,0,.5)`, whiteSpace: "nowrap", letterSpacing: h * 0.03 }}>{txt}</div>
    </div>
  );
};
const placaTela = (txt: string, cam: Key[], t: number, d: number, sx: number, sy: number, hp: number, from: number, to: number): Layer =>
  Htela((w, h) => <Placa w={w} h={h} txt={txt} from={from} />, cam, t, d, sx, sy, hp * (txt.length * 0.62 + 1.4), hp * 1.25, { from, to });

// ---------------------------------------------------------------------------------------------------------------------
// tempos
// ---------------------------------------------------------------------------------------------------------------------
const A0 = 198.25, FIM = 263.78;
const TC1 = fr(6063), TC2 = fr(6083), TC3 = fr(6103), TC4 = fr(6137); // lajes (cortes escondidos): 202,10 · 202,77 · 203,43 · 204,57
const HITS = { gansos: 215.8, cincuenta: 224.73, acordeon: 237.24, cuchillo: 257.78 };
const B1 = 216.8, B2 = 225.6, B3 = 241.6, B4 = 261.3; // divisões depois de cada impacto (o empurrão deixa 3% de zoom no plano), no meio de um movimento de câmera para a fusão não dobrar o texto parado

// =====================================================================================================================
// A · o corredor dos canos (198,25 → 204,57)
// =====================================================================================================================
const DS_PAS = [40, 20.54, 11.44, 7.71, 6.0];
const D_F = 20.0, PISO = Wp(0, 840, D_F)[1];
// o buraco aberto: a grade da cela, na base da parede da direita (fatia p1)
const HOLE: V2 = Wp(985, 738, 20.3), HOLE_W = (66 * PX * 20.3) / F, HOLE_H = (96 * PX * 20.3) / F;
const Buraco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.08, borderRadius: "22% 30% 18% 26%", background: "#8d8a82", opacity: 0.55, filter: `blur(${h * 0.03}px)` }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: "18% 24% 10% 20%", background: "radial-gradient(ellipse at 50% 55%, #000 0, #07090b 55%, #1d2023 100%)",
      boxShadow: `inset 0 0 ${h * 0.12}px rgba(0,0,0,.9)` }} />
  </div>
);
const Rejilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${h * 0.11}px solid #575c5e`, borderRadius: h * 0.05,
    background: "repeating-linear-gradient(0deg, #121516 0 4px, rgba(74,80,84,.95) 4px 9px)", boxShadow: "inset 0 0 8px rgba(0,0,0,.85)" }} />
);
const QUEDA = 198.55;
const buraco: Layer = H((w, h) => <Buraco w={w} h={h} />, HOLE[0], HOLE[1], 20.32, HOLE_W, HOLE_H, { from: QUEDA });
const rejilla: Layer = H((w, h) => <Rejilla w={w} h={h} />, HOLE[0], HOLE[1], 20.25, HOLE_W, HOLE_H, {
  mv: (t) => { const u = clamp((t - QUEDA) / 0.28); return { ...desl(20.25, -60 * u, u * u * (PISO - HOLE[1] - HOLE_H * 0.3)), rot: -u * 75 }; } });
// poeira que sai do buraco
const Polvo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = clamp(p / 0.08) * (1 - lin(NOW, t0 + 0.3, t0 + 0.8));
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 9 }, (_, i) => {
        const r = h * (0.18 + 0.14 * r01(i, 8)) * (0.7 + 1.3 * clamp(p / 0.5));
        return <div key={i} style={{ position: "absolute", left: w * (0.2 + 0.6 * r01(i, 9)) - r - p * w * 0.3 * r01(i, 2), top: h * (0.5 + 0.3 * r01(i, 10)) - r - p * h * 0.25 * r01(i, 11),
          width: 2 * r, height: 2 * r, borderRadius: "50%", background: "radial-gradient(circle, rgba(190,182,166,.9), rgba(160,150,135,.5) 45%, rgba(150,140,125,0) 70%)",
          filter: `blur(${h * 0.03}px)` }} />;
      })}
    </div>
  );
};
const polvo: Layer = H((w, h) => <Polvo w={w} h={h} t0={QUEDA + 0.02} />, HOLE[0] - 120, HOLE[1] + 40, 20.1, 700, 420, { from: QUEDA, to: QUEDA + 0.9 });
// Frank sai engatinhando (para a esquerda) e salta para a coluna de suportes da parede da esquerda
const HW_SALE = 760;
const xSale = (t: number) => kf(t, [[198.7, HOLE[0] + 60], [200.22, -470]], io)[0];
const frankSale: Layer = { ...Pg("c4-frank-sale", 0, PISO, D_F, HW_SALE, { flip: true, life: 0, from: 198.7, to: 200.25 }),
  mv: (t) => ({ ...desl(D_F, xSale(t), -Math.abs(Math.sin(t * 9)) * 14), rot: Math.sin(t * 9) * 2.5, o: lin(t, 198.7, 198.82) }) };
const LADDER_X = Wp(527, 0, 20.4)[0];
const HW_TR = 1400, W_TR = HW_TR * 0.3557;
const TR_X = LADDER_X + (0.5 - (1 - 0.783)) * W_TR; // espelhado: as mãos (0,783 da imagem) ficam na coluna
const CAM_A1: Key[] = [K(A0, [0, 0], 0, 0), K(QUEDA, [6, 5], 0.12, 0, "l"), K(199.4, [180, 212], 2.4, 0, "o"),
  K(200.2, [110, 210], 2.6, 0, "l"), K(201.0, [70, 60], 2.3, 0, "io"), K(201.55, [65, 40], 2.4, 0, "l"), K(TC1, [70, -228], 2.9, 0, "i")];
const yA1 = (t: number) => camAt(CAM_A1, t)[2];
const pesA1 = (t: number) => PISO - 40 - 70 * io(lin(t, 200.5, 201.5)) + (t > 201.55 ? yA1(t) - yA1(201.55) : 0);
const sobe = (t: number, a: number) => (t > a ? -Math.abs(Math.sin((t - a) * 9.5)) * 26 : 0); // o puxão de cada braçada
const frankTrepaA1: Layer = { ...Pg("c4-frank-trepa", TR_X, 0, D_F, HW_TR, { flip: true, life: 0, from: 200.25 }),
  mv: (t) => ({ ...desl(D_F, 0, pesA1(t) + sobe(t, 201.58) - 60 * (1 - outC(lin(t, 200.25, 200.45)))), rot: t > 201.58 ? Math.sin((t - 201.58) * 9.5) * 2 : 0 }) };

// as lajes do passadiço que cruzam a lente (cada uma é um andar); a última é o chão do taller
const LAJES = [TC1, TC2, TC3, TC4];
const V_LAJE = 9000, H_LAJE = 1500;
const Laje: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {LAJES.map((tc, i) => {
        const top = -210 + (NOW - tc) * V_LAJE + 110; // px da caixa (a caixa começa 110 px acima da tela)
        if (top > h || top + H_LAJE < 0) return null;
        const chao = i === LAJES.length - 1;
        return (
          <div key={i} style={{ position: "absolute", left: 0, top, width: w, height: H_LAJE,
            background: chao ? "linear-gradient(#3a3532, #24201d 8%, #1a1715 50%, #24201d 92%, #3a3532)" : "linear-gradient(#45484a, #1c1e20 6%, #121415 50%, #1c1e20 94%, #45484a)" }}>
            {!chao ? <div style={{ position: "absolute", inset: "7% 0", opacity: 0.55, background: "repeating-linear-gradient(90deg, rgba(90,96,100,.7) 0 6px, rgba(0,0,0,0) 6px 34px), repeating-linear-gradient(0deg, rgba(90,96,100,.7) 0 6px, rgba(0,0,0,0) 6px 34px)" }} /> :
              <div style={{ position: "absolute", inset: "6% 0", opacity: 0.35, background: "radial-gradient(circle at 30% 40%, rgba(120,110,95,.6), rgba(0,0,0,0) 30%), radial-gradient(circle at 75% 60%, rgba(110,100,90,.5), rgba(0,0,0,0) 26%)" }} />}
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, background: chao ? "#4d463f" : "repeating-linear-gradient(45deg, #d8b23a 0 30px, #191919 30px 60px)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 26, background: chao ? "#4d463f" : "repeating-linear-gradient(45deg, #d8b23a 0 30px, #191919 30px 60px)" }} />
          </div>
        );
      })}
    </div>
  );
};
// o contador de andares (giz), preso à câmera, à direita
const Contador: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 201.6, 201.85) * (1 - lin(NOW, 204.35, 204.55));
  if (o <= 0) return null;
  const nums = [TC1, TC2, TC3];
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: 1365, top: 300, display: "flex", alignItems: "center", gap: 18, fontFamily: "Baloo", fontSize: 175, lineHeight: 1 }}>
        {nums.map((tc, i) => {
          const on = NOW >= tc, k = on ? pop(NOW, tc, 0.22) : 1;
          return (
            <React.Fragment key={i}>
              {i > 0 ? <span style={{ fontSize: 70, color: "rgba(250,248,240,.6)" }}>·</span> : null}
              <span style={{ display: "inline-block", transform: `scale(${k})`, color: on ? "#ffd84a" : "rgba(250,248,240,.28)",
                WebkitTextStroke: on ? "8px #000" : undefined, paintOrder: "stroke fill", textShadow: on ? "0 0 18px rgba(255,216,74,.6)" : "0 0 6px rgba(255,255,255,.2)" }}>{i + 1}</span>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1385, top: 470, fontFamily: "Baloo", fontSize: 54, letterSpacing: 6, ...CHALK }}>PISOS</div>
    </div>
  );
};
const D_HUD = 3.6; // à frente das fatias (6,0) e atrás da câmera mais funda destes planos (2,9)
const lajeHud = (cam: Key[], extra: Partial<Layer> = {}): Layer => hud(cam, D_HUD, (w, h) => <Laje w={w} h={h} />, extra);
const contadorHud = (cam: Key[]): Layer => hud(cam, D_HUD - 0.01, (w, h) => <Contador w={w} h={h} />, { from: 201.6, to: 204.6 });

const pasilloN = (sharp: boolean, extra: (t: number) => Mv = () => ({})): Layer[] => BGP("prof/cen-pasillo-tubos", DS_PAS).map((l) => ({ ...l, sharp, mv: extra }));
const sA1: Shot = { a: A0, b: TC1, fade: 0, tone: TONE_NOITE, atmos: { poeira: 10, seed: 41 }, focus: D_F,
  layers: [FONTES, ...pasilloN(false), ...pasilloN(true, (t) => ({ o: 1 - lin(t, 198.7, 199.3) })), buraco, rejilla, polvo, frankSale, frankTrepaA1,
    lajeHud(CAM_A1, { from: TC1 - 0.2 }), contadorHud(CAM_A1)],
  cam: CAM_A1 };

// a subida (três andares): o mesmo corredor 1,8× maior (ninguém compara com o andar de baixo e a câmera ganha altura sem
// mostrar o chão); os dois sobem por canos desenhados no meio, presos à câmera na tela, e as paredes passam
const S_SUBE = 1.8;
const pasilloAlto: Layer[] = BGP("prof/cen-pasillo-tubos", DS_PAS, 1400 * S_SUBE);
const X_TUBO = 150, X_TUBO2 = 700, D_TUBO = 19.6;
const Tubo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w * 0.3, width: w * 0.4, top: 0, height: h,
      background: "linear-gradient(90deg, #2a1a12, #6b3d24 30%, #9a5d38 46%, #5a321e 70%, #22140d)" }} />
    {Array.from({ length: Math.floor(h / (w * 2.6)) }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: w * 0.12, width: w * 0.76, top: i * w * 2.6 + w * 0.6, height: w * 0.24, borderRadius: w * 0.05,
        background: "linear-gradient(#3b3f42, #71777b 45%, #2b2e30)", boxShadow: "0 3px 5px rgba(0,0,0,.6)" }} />
    ))}
  </div>
);
const tubo = (x: number, d: number): Layer => H((w, h) => <Tubo w={w} h={h} />, x, 0, d, 70, 3200);
const camSube = (a: number, b: number): Key[] => [K(a, [150, 320], 1.5, 0), K(b, [150, -500], 1.5, 0, "l")];
const HW_TR2 = 1500;
// pés de quem sobe: fixos na tela (acompanham a câmera) + a braçada; quem sobe mais rápido sai pelo alto no fim
const subindo = (src: string, cam: Key[], handX: number, fxMao: number, d: number, hw: number, sy: number, fase: number, sai?: [number, number]): Layer => {
  const w = hw * asp(src), cx = handX - (fxMao - 0.5) * w;
  const a = cam[0][0], z = cam[0][3];
  return { ...Pg(src, cx, 0, d, hw, { life: 0 }),
    mv: (t) => {
      const cy = camAt(cam, t)[2], pes = cy + ((sy - 540) * (d - z)) / F + hw * 0.98;
      const fora = sai ? -2200 * io(lin(t, sai[0], sai[1])) : 0;
      return { ...desl(d, 0, pes + fora - Math.abs(Math.sin((t - a) * 9.5 + fase)) * 30), rot: Math.sin((t - a) * 9.5 + fase) * 2 };
    } };
};
const sobeShot = (a: number, b: number, cam: Key[], extra: Layer[] = []): Shot => ({ a, b, fade: 0, tone: TONE_NOITE, atmos: { poeira: 8, seed: Math.round(a * 7) },
  focus: D_F, cam,
  layers: [FONTES, ...pasilloAlto, tubo(X_TUBO, D_TUBO), tubo(X_TUBO2, D_TUBO - 0.2),
    subindo("c4-frank-trepa", cam, X_TUBO, 0.783, D_F, HW_TR2, 170, 0, b > TC4 - 0.01 ? [203.75, 204.45] : undefined),
    subindo("c4-john-trepa", cam, X_TUBO2, 0.908, D_F - 0.3, HW_TR2 * 1.04, 560, 1.6, b > TC4 - 0.01 ? [203.95, 204.55] : undefined),
    lajeHud(cam), contadorHud(cam), ...extra] });
const CAM_A2 = camSube(TC1, TC2), CAM_A3 = camSube(TC2, TC3);
const CAM_A4: Key[] = [K(TC3, [150, 320], 1.5, 0), K(204.1, [150, -380], 1.5, 0, "o"), K(TC4, [150, -480], 1.6, 0, "l")];
const sA2 = sobeShot(TC1, TC2, CAM_A2), sA3 = sobeShot(TC2, TC3, CAM_A3), sA4 = sobeShot(TC3, TC4, CAM_A4);

// =====================================================================================================================
// B · o taller no alto do bloco (204,57 → 263,78)
// =====================================================================================================================
const DS_TAL = [40, 30.34, 12.72, 8.86, 6.0];
const T_D = 12.4;
const Wt = (px: number, py: number): V2 => Wp(px, py, T_D);
const at = Wt;
const PISO_T = Wt(0, 800)[1];
// elenco no taller (pés no chão da fatia da balsa, p2)
const JX = Wt(480, 0)[0], CX = Wt(1000, 0)[0];
const F_D = 12.2, FX = Wp(780, 0, F_D)[0], PISO_F = Wp(0, 800, F_D)[1];
const W_D = 11.9, WX = Wp(640, 0, W_D)[0], PISO_W = Wp(0, 800, W_D)[1];
const HW_JS = 450, HW_JB = 430, HW_CL = 590, HW_FR = 530, HW_WE = 500;
const CL_SRC = "c4-clarence-periscopio";
// o espelho do periscópio (o portal do fim) e o olho dele
const PERI_D = T_D - 0.03;
const PERI: V2 = pt(CL_SRC, CX, 0.885, 0.032, HW_CL, PISO_T);
// o motor não desenha nada a menos de 0,25 da câmera e o mergulho termina a d·hp/1400 do portal: hp ≥ 29 aqui
// (o espelho fica maior que a cabeça de papelão do desenho; a moldura cinza do Espelho faz a cabeça nova)
const PERI_HP = 36;
const MAG: V2 = pt("c4-frank-revista", FX, 0.6, 0.38, HW_FR, PISO_F);
// o cano quente na frente das mãos do John (cobre a panela que veio no desenho)
const W_JS = HW_JS * asp("c4-john-sella");
const CANO: V2 = [JX - W_JS / 2 + 0.85 * W_JS, PISO_T - HW_JS + 0.715 * HW_JS], CANO_W = 0.5 * W_JS, CANO_H = 0.15 * HW_JS;
// a folha do FBI (o extrato da conta de Morris): 1400 × 330 unidades, recorte em (55, 80)
const PAP_D = 9.5, PAP_W = 1400, PAP_H = 330, SW = 532, SH = (SW * PAP_H) / PAP_W;
const PAP_C: V2 = Wp(790, 330, PAP_D);
const pp = (u: number, v: number): V2 => [PAP_C[0] + (u / PAP_W - 0.5) * SW, PAP_C[1] + (v / PAP_H - 0.5) * SH];
const RECORTE = { x: 55, y: 80, w: 1290, h: 187 };
type Ret = [number, number, number, number]; // x0, y0, x1, y1 na folha
const R_ABRIL: Ret = [266, 88, 596, 128], R_CONC: Ret = [899, 88, 1114, 128], R_DOL: Ret = [73, 125, 212, 166], R_MARZO: Ret = [267, 183, 616, 223], R_BOOKS: Ret = [380, 220, 504, 260];
// a concertina que vira fole: aparece junto da folha, cresce no meio do taller, vai para as mãos do John
const AC_D = 9.3, MECH: V2 = [-250, 120];
const W_BAL = Wp(820, 735, 12.65); // a balsa pronta
// pontos onde a câmera mira (calculados antes da câmera, só com o mundo)
const CL_CAM: V2 = pt(CL_SRC, CX, 0.5, 0.42, HW_CL, PISO_T); // o Clarence inteiro, periscópio incluído, de perto
const CARD2_REF: Key[] = [K(208.45, at(820, 520), 3.0, 0)];
const CARD2_D = 10.5, CARD2_HP = 280;
const CARD2: V2 = unproj(CARD2_REF, 208.45, [560, 360], CARD2_D);
const CARD2_HW = (CARD2_HP * (CARD2_D - 3.0)) / F; // altura em mundo da moldura

const CAM_T: Key[] = [
  K(TC4, [20, 150], 1.0, 0),
  K(204.95, at(780, 470), 0.5, 0, "o"), K(206.25, at(795, 462), 0.8, 0, "l"),            // o taller inteiro
  K(206.9, CL_CAM, 5.8, 0, "io"), K(207.75, [CL_CAM[0] + 4, CL_CAM[1] + 3], 6.0, 0, "l"),   // Clarence no periscópio
  K(208.45, at(820, 520), 3.0, 0, "io"), K(209.45, at(812, 516), 3.2, 0, "l"),           // giz «2»
  K(210.35, [CARD2[0] - 25, CARD2[1]], 6.3, 0, "io"), K(210.95, [CARD2[0] - 22, CARD2[1] + 2], 6.4, 0, "l"), // a baía dentro do «2»
  K(211.7, at(800, 620), 3.3, 0, "io"), K(213.15, at(802, 622), 3.5, 0, "l"),           // Frank chega com a revista
  K(214.25, [MAG[0], MAG[1] - 30], 9.4, 0, "io"), K(215.75, [MAG[0] + 4, MAG[1] - 32], 9.55, 0, "l"), K(216.4, [MAG[0] + 6, MAG[1] - 33], 9.5, 0, "l"),
  K(217.35, at(560, 650), 5.6, 0, "io"), K(219.75, at(566, 652), 5.9, 0, "l"),           // John na costura
  K(220.55, [CANO[0] - 20, CANO[1] - 80], 6.3, 0, "io"), K(222.3, [CANO[0] - 16, CANO[1] - 84], 6.5, 0, "l"), // vapor
  K(223.15, at(720, 560), 1.2, 0, "io"), K(225.3, at(722, 562), 1.3, 0, "l"),               // chuva de capas
  K(225.95, at(700, 420), 1.4, 0, "io"), K(229.9, at(706, 424), 1.6, 0, "l"),            // giz: capas → coletes + balsa
  K(230.7, at(720, 430), 1.9, 0, "io"), K(231.55, at(724, 432), 2.0, 0, "l"),            // «?»
  K(232.35, [120, -20], 1.5, 0, "io"), K(234.4, [118, -24], 1.8, 0, "l"),                // a folha cai, Frank olha
  K(235.75, pp(700, 160), 5.7, 0, "io"), K(237.2, pp(712, 160), 5.72, 0, "l"),           // 1 de abril · concertina
  K(239.8, pp(610, 162), 5.8, 0, "io"), K(241.3, pp(604, 162), 5.8, 0, "l"),             // 28,69
  K(242.45, [MECH[0] - 5, MECH[1] + 30], 3.4, 0, "io"), K(243.9, [MECH[0] - 9, MECH[1] + 32], 3.6, 0, "l"), // botões, válvula
  K(244.75, [-150, 230], 2.6, 0, "io"), K(245.8, [-146, 232], 2.7, 0, "l"),              // fole: a balsa enche
  K(246.85, pp(560, 190), 5.7, 0, "io"), K(252.35, pp(566, 190), 5.85, 0, "l"),          // a mesma lista: libros
  K(253.5, [314, 172], 2.8, 0, "io"), K(257.7, [318, 175], 3.0, 0, "l"), K(260.95, [322, 177], 3.1, 0, "l"), // West conta
  K(261.85, [300, 232], 2.2, 0, "io"), K(262.75, [304, 230], 2.3, 0, "l"),               // a balsa pronta, «?»
  ...mergulho(262.75, FIM, [304, 230], 2.3, PERI, PERI_D, PERI_HP).slice(1),             // o espelho do periscópio
];

// ---------- as pessoas ----------
const passo = (t: number, a: number, b: number, k = 12) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
const johnSella: Layer = { ...Pg("c4-john-sella", JX, PISO_T, T_D, HW_JS, { life: 0.4, to: 244.4 }),
  mv: (t) => ({ dy: (Math.max(0, Math.sin(t * 5)) * 6 * F) / T_D, rot: Math.sin(t * 5) * 1.2 }) };
const bomba = (t: number) => (t > 244.85 ? 1 + 0.05 * Math.max(0, Math.sin((t - 244.85) * 9)) : 1);
const johnBalsa: Layer = { ...Pg("john-balsa", JX + 40, PISO_T, T_D, HW_JB, { life: 0.6, from: 244.4 }), mv: (t) => ({ s: bomba(t) }) };
const clarence: Layer = { ...Pg(CL_SRC, CX, PISO_T, T_D, HW_CL, { life: 0 }), mv: (t) => ({ rot: Math.sin(t * 1.9) * 0.6, dy: Math.sin(t * 2.3) * 2 }) };
// Frank entra pela direita com a revista (211), sai (216,7), volta (231), sai quando a câmera está na folha
const frankX = (t: number) => (t < 214 ? 900 * (1 - outC(lin(t, 210.85, 211.55))) : t < 225 ? 1100 * io(lin(t, 216.55, 217.1)) : 900 * (1 - outC(lin(t, 230.95, 231.7))));
const frank: Layer = { ...Pg("c4-frank-revista", FX, PISO_F, F_D, HW_FR, { life: 0.5, from: 210.85, to: 246.2 }),
  mv: (t) => { const andando = (t > 210.85 && t < 211.55) || (t > 216.55 && t < 217.1) || (t > 230.95 && t < 231.7);
    return { ...desl(F_D, frankX(t), andando ? -passo(t, 0, 999, 12) : 0), rot: andando ? Math.sin(t * 9.5) * 2 : 0, o: t > 217.1 && t < 230.9 ? 0 : 1 }; } };
const west: Layer = { ...Pg("c4-allen-cuenta", WX, PISO_W, W_D, HW_WE, { life: 0.8, from: 252.5 }),
  mv: (t) => ({ ...desl(W_D, -700 * (1 - outC(lin(t, 252.55, 253.15))), -passo(t, 252.55, 253.15, 12)), rot: t < 253.15 ? Math.sin(t * 9.5) * 2 : 0 }) };

// ---------- B1 · chegada, periscópio, «2», revista, ganso ----------
const periRot: Layer = (() => {
  const alvo = proj(CAM_T, 207.2, pt(CL_SRC, CX, 0.86, 0.25, HW_CL, PISO_T), T_D);
  return rotuloTela("PERISCOPIO DE CARTÓN", CAM_T, 207.2, 10.8, [560, 260], alvo, 72, 206.95, 208.0);
})();
// a moldura de giz com a baía à noite dentro (a segunda pergunta), ondas e «?»
const Ondas: React.FC<{ w: number; h: number; fase: number }> = ({ w, h, fase }) => {
  const NOW = useNow(), p = (x: number) => h * 0.3 + Math.sin(x / w * 16 + NOW * 2.6 + fase) * h * 0.09 + Math.sin(x / w * 37 - NOW * 3.4) * h * 0.04;
  const pts = Array.from({ length: 41 }, (_, i) => `${(i / 40) * w},${p((i / 40) * w)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h }}>
      <defs><linearGradient id={`c4og${fase}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2b4560" /><stop offset="1" stopColor="#0d1a28" /></linearGradient></defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#c4og${fase})`} />
      <polyline points={pts} fill="none" stroke="rgba(220,235,250,.75)" strokeWidth={h * 0.03} />
    </svg>
  );
};
const Moldura2: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 208.11, 0.3), o = 1 - lin(NOW, 211.0, 211.35);
  const q = pop(NOW, 210.55, 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, opacity: o }}>
      <div style={{ position: "absolute", inset: -h * 0.07, border: `${h * 0.03}px solid rgba(250,248,240,.9)`, borderRadius: h * 0.05, boxShadow: "0 0 8px rgba(255,255,255,.35)" }} />
      <Porta w={w} h={h} bg="cen-alcatraz-ilha" filtro={TONE_NOITE} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: w, height: h * 0.45 }}><Ondas w={w} h={h * 0.45} fase={2} /></div>
      {NOW >= 210.55 ? <div style={{ position: "absolute", left: w * 0.62, top: h * 0.02, fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, color: "#ffd84a",
        WebkitTextStroke: `${h * 0.04}px #000`, paintOrder: "stroke fill", transform: `scale(${q})` }}>?</div> : null}
      <div style={{ position: "absolute", left: -h * 0.36, top: -h * 0.42, fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, ...CHALK }}>2</div>
    </div>
  );
};
const moldura2: Layer = portalL((w, h) => <Moldura2 w={w} h={h} />, CARD2[0], CARD2[1], CARD2_D, (CARD2_HW * F) / CARD2_D, { from: 208.05, to: 211.4 });
// a página da revista: um ganso desenhado aparece no «señuelos»
const GansoDesenho: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 214.32, 0.25), o = 1 - lin(NOW, 215.78, 215.82);
  return (
    <svg viewBox="0 0 100 80" style={{ width: w, height: h, transform: `scale(${k})`, opacity: o, overflow: "visible" }}>
      <path d="M18 14 Q24 6 30 12 L32 40 Q46 30 70 36 Q90 42 92 52 Q80 62 52 62 Q34 62 28 50 Z" fill="#6b5f52" stroke="#1d1712" strokeWidth={2.4} />
      <path d="M18 14 L8 16 L18 19 Z" fill="#1d1712" /><path d="M22 14 Q26 18 30 16" stroke="#fff" strokeWidth={3} fill="none" />
      <path d="M44 62 L44 74 M58 62 L58 74" stroke="#1d1712" strokeWidth={2.6} />
    </svg>
  );
};
const PAG_G: V2 = pt("c4-frank-revista", FX, 0.74, 0.37, HW_FR, PISO_F);
const gansoPag: Layer = H((w, h) => <GansoDesenho w={w} h={h} />, PAG_G[0], PAG_G[1], F_D - 0.02, 0.18 * HW_FR * 0.42 * 1.6, 0.12 * HW_FR * 0.42 * 1.6, { from: 214.3, to: 215.85 });
// o ganso de borracha que pula da página no impacto, faz pose, murcha e voa embora
const G_D = 10.6;
const GANSO_P = naTela(CAM_T, 215.9, G_D, 690, 470, 0, 640);
const ganso: Layer = O("c4-ganso", GANSO_P.xw, GANSO_P.yw, G_D, GANSO_P.hw, { from: HITS.gansos - 0.02, to: 217.0, sharp: true,
  mv: (t) => { const k = pop(t, HITS.gansos, 0.3), sai = io(lin(t, 216.35, 216.95)), mag = proj(CAM_T, 215.9, MAG, F_D);
    const ini = unproj(CAM_T, 215.9, mag, G_D), dx0 = (ini[0] - GANSO_P.xw) * (1 - outC(lin(t, HITS.gansos, HITS.gansos + 0.2)));
    const dy0 = (ini[1] - GANSO_P.yw) * (1 - outC(lin(t, HITS.gansos, HITS.gansos + 0.2)));
    return { ...desl(G_D, dx0 - 260 * sai, dy0 - 300 * sai), s: k * (1 - 0.85 * sai), rot: Math.sin(t * 3) * 3 + 540 * sai * sai }; } });
const gansoTxt: Layer = rotuloTela("SEÑUELO DE HULE", CAM_T, 215.9, G_D - 0.1, [1280, 300], [700, 420], 84, 215.86, 216.4, "#ffd84a");

// ---------- B2 · costura, vapor, chuva de capas ----------
// o cano quente: cilindro enferrujado, brasa por cima onde o pano encosta
const Cano: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), q = 0.55 + 0.25 * Math.sin(NOW * 6);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: h * 0.5, background: "linear-gradient(#2a1a12, #7a4a2a 25%, #b06a3a 40%, #5a321e 70%, #1a0f0a)" }} />
      <div style={{ position: "absolute", left: -h * 0.15, top: -h * 0.12, width: h * 0.35, height: h * 1.24, borderRadius: h * 0.08, background: "linear-gradient(90deg, #3b3f42, #7a8085 50%, #2b2e30)" }} />
      <div style={{ position: "absolute", left: w * 0.05, width: w * 0.6, top: -h * 0.12, height: h * 0.5, borderRadius: "50%", opacity: q,
        background: "radial-gradient(ellipse, rgba(255,150,60,.85), rgba(255,90,30,.35) 45%, rgba(255,80,30,0) 70%)", mixBlendMode: "screen" }} />
    </div>
  );
};
const cano: Layer = H((w, h) => <Cano w={w} h={h} />, CANO[0], CANO[1], T_D - 0.05, CANO_W, CANO_H, { to: 244.4 });
// vapor: bolhas que sobem do cano, mais fortes no «vapor»
const Vapor: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), forte = 0.45 + 0.55 * lin(NOW, 219.9, 220.6) * (1 - lin(NOW, 222.8, 223.4));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: forte }}>
      {Array.from({ length: 14 }, (_, i) => {
        const per = 1.6 + 0.6 * r01(i, 3), u = ((NOW + i * 0.37) % per) / per, r = w * (0.08 + 0.12 * u);
        return <div key={i} style={{ position: "absolute", left: w * (0.3 + 0.4 * r01(i, 4)) - r + Math.sin(NOW * 2 + i) * w * 0.05, top: h * (0.92 - 0.85 * u) - r,
          width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: Math.sin(u * Math.PI) * 0.8,
          background: "radial-gradient(circle, rgba(235,235,232,.9), rgba(220,220,215,.4) 45%, rgba(220,220,215,0) 70%)", filter: `blur(${w * 0.02}px)` }} />;
      })}
    </div>
  );
};
const vapor: Layer = H((w, h) => <Vapor w={w} h={h} />, CANO[0] + CANO_W * 0.05, CANO[1] - CANO_H * 3.4, T_D - 0.06, CANO_W * 1.6, CANO_H * 6.6, { to: 244.4 });
// giz da costura: dois panos que se sobrepõem, os pontos e «COSTURA»; a plaquinha «SEGÚN EL FBI»
const Costura: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 217.15, 217.4) * (1 - lin(NOW, 219.85, 220.15));
  if (o <= 0) return null;
  return (
    <svg viewBox="0 0 480 300" style={{ width: w, height: h, opacity: o, overflow: "visible" }}>
      <rect x={20} y={70} width={250} height={110} rx={10} fill="rgba(70,80,50,.55)" stroke="rgba(250,248,240,.9)" strokeWidth={5} transform="rotate(-4 145 125)" />
      <rect x={210} y={90} width={250} height={110} rx={10} fill="rgba(70,80,50,.55)" stroke="rgba(250,248,240,.9)" strokeWidth={5} transform="rotate(3 335 145)" />
      {Array.from({ length: 6 }, (_, i) => { const a = 217.3 + i * 0.25; if (NOW < a) return null;
        const x = 222 + (i % 2) * 22, y = 86 + i * 20;
        return <path key={i} d={`M ${x} ${y} l 16 12 M ${x + 16} ${y} l -16 12`} stroke="rgba(250,248,240,.95)" strokeWidth={5} strokeLinecap="round" />; })}
    </svg>
  );
};
const COST_T = 218.5;
const costura: Layer = Htela((w, h) => <Costura w={w} h={h} />, CAM_T, COST_T, 10.6, 1500, 470, 480, 300, { from: 216.7, to: 220.2 });
const costuraTxt: Layer = Ttela("COSTURA", CAM_T, COST_T, 10.55, 1500, 690, 70, 219.1, CHALKB, 0.3, 220.1);
const segunFbi: Layer = placaTela("SEGÚN EL FBI", CAM_T, COST_T, 10.5, 1500, 280, 46, 217.15, 220.1);
const vaporTxt: Layer = rotuloTela("VAPOR", CAM_T, 221.8, 9.0, [1300, 300], proj(CAM_T, 221.8, [CANO[0] + 30, CANO[1] - 140], T_D), 70, 221.73, 222.45, "#ffd84a");
// chuva de capas (a câmera fica parada de 223,2 a 225,3): cada capa cai do alto da tela até sumir embaixo
const CHUVA_T = 224.0, D_CH = 9.0;
const capas: Layer[] = Array.from({ length: 26 }, (_, i) => {
  const a = 223.2 + i * 0.065, sx = 120 + ((i * 11) % 26) / 25 * 1680 + (r01(i, 3) - 0.5) * 60, ph = 260 + 110 * r01(i, 4);
  const g = naTela(CAM_T, CHUVA_T, D_CH, sx, -320, 0, ph), k = (D_CH - camAt(CAM_T, CHUVA_T)[3]) / F;
  const v = 1000 + 450 * r01(i, 5), giro = (r01(i, 6) - 0.5) * 300;
  return O("impermeavel", g.xw, g.yw, D_CH - i * 0.01, g.hw, { from: a, to: a + 1.75,
    mv: (t) => ({ ...desl(D_CH - i * 0.01, Math.sin((t - a) * 4 + i) * 40 * k, (t - a) * v * k), rot: (t - a) * giro + (r01(i, 7) - 0.5) * 40 }) });
});
const mais50: Layer = Ttela("+50", CAM_T, 224.8, 8.6, 960, 430, 240, HITS.cincuenta, YELLOW, 0, 225.7);
const impermTxt: Layer = Ttela("IMPERMEABLES", CAM_T, 224.0, 8.6, 960, 640, 70, 223.3, { ...LABEL, color: "#fff" }, 0, 224.7);

// ---------- B3 · giz: capas → 3 coletes + balsa 1,8 × 4,3 m; «?»; a folha cai; 1 de abril; concertina ----------
const GZ_T = 227.5, D_GZ = 7.2;
const Pizarra: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 0.85 * lin(NOW, 225.4, 225.85) * (1 - lin(NOW, 231.2, 231.5));
  return <div style={{ width: w, height: h, opacity: o, background: "radial-gradient(ellipse at 50% 45%, rgba(14,20,17,.95), rgba(14,20,17,.85) 55%, rgba(14,20,17,.55))" }} />;
};
const pizarra: Layer = hud(CAM_T, 7.8, (w, h) => <Pizarra w={w} h={h} />, { from: 225.4, to: 231.55 });
const gzO = (src: string, sx: number, sy: number, ph: number, a: number, b: number, rot = 0): Layer =>
  Otela(src, CAM_T, GZ_T, D_GZ, sx, sy, ph, { from: a, to: b, sharp: true, mv: (t) => ({ s: pop(t, a, 0.2), rot, o: 1 - lin(t, b - 0.25, b) }) });
const Seta: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), p = lin(NOW, a, a + 0.18);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      <path d={`M ${w * 0.04} ${h / 2} L ${w * 0.04 + w * 0.82 * p} ${h / 2}`} stroke="rgba(250,248,240,.92)" strokeWidth={h * 0.12} strokeLinecap="round" fill="none" />
      {p >= 1 ? <path d={`M ${w * 0.7} ${h * 0.18} L ${w * 0.9} ${h / 2} L ${w * 0.7} ${h * 0.82}`} stroke="rgba(250,248,240,.92)" strokeWidth={h * 0.12} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
    </svg>
  );
};
// cota a giz (linha com tracinhos nas pontas) desenhada de a até a + 0,3 s
const Cota: React.FC<{ w: number; h: number; a: number; vertical?: boolean }> = ({ w, h, a, vertical }) => {
  const NOW = useNow(), p = lin(NOW, a, a + 0.3);
  const L = vertical ? h : w, c = vertical ? w / 2 : h / 2;
  const seg = (x0: number, y0: number, x1: number, y1: number, k: number) => <path d={`M ${x0} ${y0} L ${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k}`} stroke="rgba(250,248,240,.92)" strokeWidth={7} strokeLinecap="round" />;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", opacity: NOW >= a ? 1 : 0 }}>
      {vertical ? <>{seg(c, 0, c, L, p)}{seg(c - 18, 0, c + 18, 0, 1)}{p >= 1 ? seg(c - 18, L, c + 18, L, 1) : null}</>
        : <>{seg(0, c, L, c, p)}{seg(0, c - 18, 0, c + 18, 1)}{p >= 1 ? seg(L, c - 18, L, c + 18, 1) : null}</>}
    </svg>
  );
};
const GZ_FIM = 231.4;
const giz: Layer[] = [
  ...[0, 1, 2, 3].map((i) => gzO("impermeavel", 390 + i * 95, 280, 150, 225.72 + i * 0.07, 229.95, -6 + i * 4)),
  Ttela("+50 IMPERMEABLES", CAM_T, GZ_T, D_GZ - 0.02, 530, 398, 46, 225.8, CHALKB, 0.3, 229.95),
  Htela((w, h) => <Seta w={w} h={h} a={226.17} />, CAM_T, GZ_T, D_GZ, 800, 280, 130, 60, { from: 226.17, to: 229.95 }),
  ...[0, 1, 2].map((i) => gzO("c4-chaleco", 930 + i * 110, 280, 150, 226.58 + i * 0.12, 229.95, -4 + i * 4)),
  Ttela("3 CHALECOS", CAM_T, GZ_T, D_GZ - 0.02, 1040, 398, 46, 226.8, CHALKB, 0.3, 229.95),
  gzO("balsa", 900, 600, 290, 227.48, GZ_FIM),
  Htela((w, h) => <Cota w={w} h={h} a={228.27} vertical />, CAM_T, GZ_T, D_GZ, 620, 600, 40, 290, { from: 228.27, to: GZ_FIM }),
  Ttela("1,8 m", CAM_T, GZ_T, D_GZ - 0.02, 530, 600, 58, 228.4, CHALKB, 0, GZ_FIM),
  Htela((w, h) => <Cota w={w} h={h} a={229.36} />, CAM_T, GZ_T, D_GZ, 900, 780, 460, 40, { from: 229.36, to: GZ_FIM }),
  Ttela("4,3 m", CAM_T, GZ_T, D_GZ - 0.02, 1210, 780, 58, 229.5, CHALKB, 0, GZ_FIM),
  Ttela("?", CAM_T, 231.0, D_GZ - 0.03, 1230, 540, 230, 230.39, { ...YELLOW, fontFamily: "Baloo" }, 0, GZ_FIM),
];
// a folha do FBI: o recorte real, o marca-texto amarelo, o desfoque que deixa só «Books» e a data nítidos
const PapelFBI: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / PAP_W;
  const desf = 6.5 * lin(NOW, 246.5, 247.6) * (1 - lin(NOW, 252.4, 252.9));
  const R = RECORTE;
  const marca = (r: Ret, t0: number, t1 = 999) => {
    const p = outC(lin(NOW, t0, t0 + 0.28)), o = 1 - lin(NOW, t1, t1 + 0.3);
    if (p <= 0 || o <= 0) return null;
    return <div style={{ position: "absolute", left: r[0], top: r[1], width: (r[2] - r[0]) * p, height: r[3] - r[1], background: "rgba(255,222,40,.62)", mixBlendMode: "multiply", borderRadius: 6, opacity: o }} />;
  };
  const nitido = (r: Ret) => (
    <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2] - r[0], height: r[3] - r[1], overflow: "hidden" }}>
      <Img src={staticFile(`${DIR}arquivo/c4-compras-morris.jpg`)} maxRetries={10} style={{ position: "absolute", left: R.x - r[0], top: R.y - r[1], width: R.w, height: R.h }} />
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PAP_W, height: PAP_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(176deg, #fbf8ef, #f0ead9)", boxShadow: "0 8px 26px rgba(0,0,0,.5)",
          clipPath: "polygon(0 0, 100% 0, 100% 93%, 96% 100%, 88% 95%, 76% 100%, 63% 96%, 50% 100%, 37% 95%, 24% 100%, 12% 96%, 0 100%)" }} />
        <Img src={staticFile(`${DIR}arquivo/c4-compras-morris.jpg`)} maxRetries={10}
          style={{ position: "absolute", left: R.x, top: R.y, width: R.w, height: R.h, mixBlendMode: "multiply", filter: desf > 0.05 ? `blur(${desf.toFixed(2)}px)` : undefined }} />
        {desf > 0.05 ? <>{nitido(R_MARZO)}{nitido(R_BOOKS)}</> : null}
        {marca(R_ABRIL, 235.72, 245.0)}{marca(R_CONC, HITS.acordeon, 245.0)}{marca(R_DOL, 239.91, 245.0)}
        {marca(R_MARZO, 248.31)}{marca(R_BOOKS, 249.75)}
        <div style={{ position: "absolute", left: 18, top: 16, fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 30, color: "#7a2018", letterSpacing: 2 }}>FBI · 1962</div>
      </div>
    </div>
  );
};
// cai do alto e fica no prendedor; sobe pela corda enquanto a concertina vira fole (241,4 → 246,7) e desce de volta para os livros
const cai = (t: number) => ({ dy: -(1 - outC(lin(t, 231.55, 232.05))) * 760 - 700 * io(lin(t, 241.4, 242.0)) * (1 - io(lin(t, 246.0, 246.7))),
  rot: Math.sin((t - 231.55) * 9) * 9 * (1 - lin(t, 231.55, 232.5)) });
const papel: Layer = H((w, h) => <PapelFBI w={w} h={h} />, PAP_C[0], PAP_C[1], PAP_D, SW, SH, { from: 231.55, mv: cai });
const Prendedor: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w * 0.47, width: w * 0.06, top: -h * 6, height: h * 6.3, background: "rgba(40,34,28,.85)" }} />
    <div style={{ position: "absolute", left: w * 0.3, width: w * 0.4, top: 0, height: h, borderRadius: w * 0.06, background: "linear-gradient(90deg, #a77b48, #d9b07a 50%, #94693a)", boxShadow: "0 2px 4px rgba(0,0,0,.5)" }} />
  </div>
);
const prendedor: Layer = H((w, h) => <Prendedor w={w} h={h} />, PAP_C[0], PAP_C[1] - SH / 2 - 4, PAP_D - 0.02, 26, 30, { from: 231.55, mv: cai });
// foto viva do Frank presa com clipe à esquerda da folha (ele respira dentro dela)
const FotoFrank: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), bob = Math.sin(NOW * 2.6) * h * 0.012;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: "rotate(-5deg)" }}>
      <div style={{ position: "absolute", inset: -w * 0.05, bottom: -w * 0.2, background: "#f6f1e4", boxShadow: "0 6px 14px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#2a2018" }}>
        <Img src={staticFile(`${DIR}cen-taller.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.6, top: -h * 0.5, width: w * 2.2, height: (w * 2.2) / 1.5 }} />
        <Img src={staticFile(`${DIR}c4-frank-revista.png`)} maxRetries={10} style={{ position: "absolute", left: w * 0.12, top: h * 0.08 + bob, height: h * 2.2 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -w * 0.17, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: w * 0.1, color: "#2a2018" }}>FRANK MORRIS</div>
      <svg viewBox="0 0 30 80" style={{ position: "absolute", left: w * 0.72, top: -h * 0.14, width: w * 0.1, height: h * 0.4, overflow: "visible" }}>
        <path d="M8 70 L8 14 A7 7 0 0 1 22 14 L22 62 A4 4 0 0 1 14 62 L14 20" fill="none" stroke="#9aa4ad" strokeWidth={3.2} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const FOTO_C = pp(-140, 120);
const fotoFrank: Layer = H((w, h) => <FotoFrank w={w} h={h} />, FOTO_C[0], FOTO_C[1], PAP_D - 0.01, (210 / PAP_W) * SW, (180 / PAP_W) * SW, { from: 231.55, mv: cai });
// rótulos em espanhol em volta da folha (fora da faixa da legenda), na câmera de perto
const papRot = (txt: string, t: number, s: V2, alvoPap: [number, number], from: number, to: number, cor = "#ffd84a"): Layer =>
  rotuloTela(txt, CAM_T, t, PAP_D - 0.06, s, proj(CAM_T, t, pp(alvoPap[0], alvoPap[1]), PAP_D), 70, from, to, cor);
const papRots: Layer[] = [
  papRot("1 DE ABRIL DE 1962", 236.2, [690, 300], [430, 88], 235.93, 239.85),
  papRot("ACORDEÓN", 237.5, [1250, 300], [1005, 88], HITS.acordeon + 0.04, 241.4),
  papRot("28,69 DÓLARES", 240.2, [470, 300], [140, 125], 239.95, 241.4),
  papRot("14 DE MARZO DE 1962", 248.6, [840, 285], [440, 183], 248.31, 252.5, "#fff"),
  papRot("LIBROS", 250.2, [700, 760], [442, 260], 249.98, 252.5),
];
const acuerdate1: Layer = placaTela("ACUÉRDATE", CAM_T, 251.0, PAP_D - 0.08, 1120, 760, 44, 250.8, 252.5);
// a concertina: pula junto da folha no «acordeón», cresce no meio do taller, perde os botões, ganha a válvula, vai às mãos do John
const Concertina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), aperta = NOW > 244.0 && NOW < 244.9 ? 1 - 0.08 * Math.max(0, Math.sin((NOW - 244) * 12)) : 1;
  const sem = NOW >= 243.0, val = pop(NOW, 243.81, 0.25);
  const hex = "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scaleX(${aperta})` }}>
      <Img src={staticFile(`${DIR}c4-acordeon.png`)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      {sem ? <div style={{ position: "absolute", left: w * 0.075, top: h * 0.14, width: w * 0.27, height: h * 0.78, clipPath: hex,
        background: "radial-gradient(ellipse at 40% 35%, #b5492c, #8a2a18 60%, #5e1a0e)", boxShadow: "inset 0 0 12px rgba(0,0,0,.6)" }} /> : null}
      {NOW >= 243.81 ? <div style={{ position: "absolute", left: w * 0.21 - h * 0.11, top: h * 0.53 - h * 0.11, width: h * 0.22, height: h * 0.22, transform: `scale(${val})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ffe9a6, #c9952e 55%, #7a5512)", border: `${h * 0.015}px solid #4a3208` }} />
        <div style={{ position: "absolute", left: "38%", top: "38%", width: "24%", height: "24%", borderRadius: "50%", background: "#2a1c06" }} />
      </div> : null}
      {/* os botões saltam */}
      {NOW >= 242.94 && NOW < 243.9 ? Array.from({ length: 12 }, (_, i) => {
        const u = NOW - 242.94, x0 = w * (0.12 + 0.18 * r01(i, 1)), y0 = h * (0.25 + 0.5 * r01(i, 2));
        const vx = (r01(i, 3) - 0.75) * w * 1.6, vy = -h * (1.2 + r01(i, 4));
        return <div key={i} style={{ position: "absolute", left: x0 + vx * u, top: y0 + vy * u + 0.5 * h * 6 * u * u, width: h * 0.06, height: h * 0.06, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #fff, #e8e2d2)", border: `${h * 0.008}px solid #6a5a4a`, opacity: 1 - lin(NOW, 243.6, 243.9) }} />;
      }) : null}
    </div>
  );
};
const AC_P0 = naTela(CAM_T, 237.4, AC_D, 1540, 245, 0, 230); // ao lado da folha, no impacto
const AC_HW1 = (430 * (AC_D - 3.5)) / F;                        // no meio do taller
const acMao = (): V2 => unproj(CAM_T, 244.85, proj(CAM_T, 244.85, pt("john-balsa", JX + 40, 0.78, 0.45, HW_JB, PISO_T), T_D), AC_D);
const acHw = (t: number) => { const a = lin(t, 241.6, 242.3), b = lin(t, 244.4, 244.85);
  return AC_P0.hw + (AC_HW1 - AC_P0.hw) * io(a) + (0.1 * HW_JB * ((AC_D - camAt(CAM_T, 244.85)[3]) / (T_D - camAt(CAM_T, 244.85)[3])) - AC_HW1) * io(b); };
const concertina: Layer = H((w, h) => <Concertina w={w} h={h} />, AC_P0.xw, AC_P0.yw, AC_D, AC_P0.hw * (975 / 747), AC_P0.hw, { from: HITS.acordeon - 0.02, to: 244.95,
  mv: (t) => {
    const a = io(lin(t, 241.6, 242.3)), b = io(lin(t, 244.4, 244.85)), mao = acMao();
    const x = AC_P0.xw + (MECH[0] - AC_P0.xw) * a + (mao[0] - MECH[0]) * b, y = AC_P0.yw + (MECH[1] - AC_P0.yw) * a + (mao[1] - MECH[1]) * b;
    return { ...desl(AC_D, x - AC_P0.xw, y - AC_P0.yw), s: (acHw(t) / AC_P0.hw) * pop(t, HITS.acordeon, 0.3), rot: -6 * a + Math.sin(t * 2) * 2 * (1 - b), o: 1 - lin(t, 244.75, 244.9) };
  } });
const valvulaTxt: Layer = rotuloTela("VÁLVULA", CAM_T, 243.95, AC_D - 0.1, [620, 300], proj(CAM_T, 243.95, [MECH[0] - 0.29 * AC_HW1 * 1.305, MECH[1] + 0.03 * AC_HW1], AC_D), 64, 243.84, 244.4, "#ffd84a");
const fuelleTxt: Layer = placaTela("FUELLE", CAM_T, 245.3, 9.6, 700, 330, 62, 245.11, 246.1);
// a balsa pronta: enche no «fuelle» (achatada → cheia) e fica até o fim
const BalsaCheia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = outC(lin(NOW, 244.95, 245.95)), resp = NOW > 245.95 ? 1 + 0.012 * Math.sin(NOW * 2.2) : 1;
  return <Img src={staticFile(`${DIR}balsa.png`)} maxRetries={10} style={{ width: w, height: h, transform: `scale(${0.92 + 0.08 * u}, ${(0.2 + 0.8 * u) * resp})`, transformOrigin: "50% 85%", opacity: lin(NOW, 244.9, 245.05) }} />;
};
const HW_BAL = 640;
const balsa: Layer = H((w, h) => <BalsaCheia w={w} h={h} />, W_BAL[0], W_BAL[1], 12.65, HW_BAL * (1401 / 880), HW_BAL, { from: 244.9 });
const ar: Layer = Htela((w, h) => <Vivo f={(NOW) => <Seta w={w} h={h} a={245.12} />} />, CAM_T, 245.4, 10.0, 930, 560, 200, 70, { from: 245.12, to: 246.2 });

// ---------- B4/B5 · West conta o plano (balão com o mapa), a faca, a balsa afunda; a balsa pronta; o espelho ----------
const Globo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = NOW < 260.9 ? pop(NOW, 252.6, 0.3) : 1 - io(lin(NOW, 260.9, 261.15));
  const rota = lin(NOW, 254.3, 256.1), cheg = io(lin(NOW, 254.5, 256.6));
  const AL: V2 = [560, 360], AN: V2 = [528, 244];
  const bx = AL[0] + (AN[0] - AL[0]) * cheg, by = AL[1] + (AN[1] - AL[1]) * cheg;
  const fac = lin(NOW, 257.55, HITS.cuchillo), murcha = lin(NOW, 257.85, 258.25), afunda = io(lin(NOW, 259.06, 259.9));
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${Math.max(0.001, k)})`, transformOrigin: "0% 55%" }}>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", width: 1, height: 1 }}>
        <polygon points={`${w * 0.02},${h * 0.48} ${-w * 0.24},${h * 0.6} ${w * 0.03},${h * 0.66}`} fill="#fbf8ef" stroke="#1d1712" strokeWidth={h * 0.012} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, borderRadius: h * 0.12, background: "#fbf8ef", border: `${h * 0.012}px solid #1d1712`, boxShadow: "0 14px 30px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: w * 0.04, top: h * 0.035, fontFamily: "Baloo", fontSize: h * 0.075, color: "#7a2018", letterSpacing: h * 0.004 }}>LA VERSIÓN DE WEST</div>
      <svg viewBox="0 0 1000 560" style={{ position: "absolute", left: w * 0.04, top: h * 0.15, width: w * 0.92, height: h * 0.79, borderRadius: h * 0.04 }}>
        <defs><clipPath id="c4mapa"><rect x={0} y={0} width={1000} height={560} rx={24} /></clipPath>
          <linearGradient id="c4agua" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1c3a57" /><stop offset="1" stopColor="#0f2236" /></linearGradient></defs>
        <g clipPath="url(#c4mapa)">
          <rect x={0} y={0} width={1000} height={560} fill="url(#c4agua)" />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${60 + i * 140} ${470 - (i % 3) * 120} q 15 -10 30 0 t 30 0`} stroke="rgba(160,200,235,.35)" strokeWidth={4} fill="none" />)}
          <path d="M 0 560 L 0 420 L 120 400 L 330 380 L 420 430 L 470 560 Z" fill="#6f6a4e" stroke="#2b2716" strokeWidth={4} />
          <path d="M 0 0 L 380 0 L 340 80 L 220 150 L 90 175 L 0 190 Z" fill="#5f6b43" stroke="#2b2716" strokeWidth={4} />
          <path d="M 420 0 L 570 0 L 555 60 L 480 92 L 432 64 Z" fill="#5f6b43" stroke="#2b2716" strokeWidth={4} />
          <path d="M 820 0 L 1000 0 L 1000 560 L 880 560 L 850 300 Z" fill="#6f6a4e" stroke="#2b2716" strokeWidth={4} />
          <path d="M 470 150 Q 500 112 556 126 Q 600 150 588 196 Q 566 238 518 232 Q 470 222 462 188 Z" fill={NOW >= 256.0 ? "#7d8a4e" : "#5f6b43"} stroke={NOW >= 256.0 ? "#ffd84a" : "#2b2716"} strokeWidth={NOW >= 256.0 ? 7 : 4} />
          <ellipse cx={AL[0]} cy={AL[1]} rx={26} ry={14} fill="#a8a294" stroke="#2b2716" strokeWidth={4} />
          <path d={`M ${AL[0]} ${AL[1] - 10} L ${AL[0] + (AN[0] - AL[0]) * rota} ${AL[1] - 10 + (AN[1] - AL[1] + 10) * rota}`} stroke="#ffd84a" strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round" />
          {rota >= 1 ? <path d={`M ${AN[0] - 16} ${AN[1] + 30} L ${AN[0]} ${AN[1] + 8} L ${AN[0] + 18} ${AN[1] + 28}`} stroke="#ffd84a" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          <text x={600} y={400} fontFamily="Baloo" fontSize={34} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">ALCATRAZ</text>
          <text x={120} y={510} fontFamily="Baloo" fontSize={30} fill="rgba(255,255,255,.8)">SAN FRANCISCO</text>
          {NOW >= 256.0 ? <text x={600} y={180} fontFamily="Baloo" fontSize={48} fill="#ffd84a" stroke="#000" strokeWidth={8} paintOrder="stroke"
            transform={`translate(600 180) scale(${pop(NOW, 256.0, 0.25)}) translate(-600 -180)`}>ISLA ÁNGEL</text> : null}
          {/* a balsa (vista de cima) vai de Alcatraz até a ilha; a faca; murcha; afunda */}
          {NOW >= 254.4 ? <g transform={`translate(${bx} ${by + 40 * afunda}) scale(${1 - 0.25 * afunda}, ${1 - 0.55 * murcha})`} opacity={1 - afunda}>
            <image href={staticFile(`${DIR}balsa.png`)} x={-70} y={-44} width={140} height={88} />
          </g> : null}
          {NOW >= 257.55 ? <g transform={`translate(${bx + 6} ${by - 150 * (1 - fac) + 40 * afunda}) rotate(135)`} opacity={1 - afunda}>
            <image href={staticFile(`${DIR}c4-cuchillo.png`)} x={-60} y={-57} width={120} height={114} />
          </g> : null}
          {murcha > 0 && murcha < 1 ? <circle cx={bx + 30} cy={by - 20} r={20 + 40 * murcha} fill="none" stroke="rgba(255,255,255,.8)" strokeWidth={4} opacity={1 - murcha} /> : null}
          {afunda > 0 ? Array.from({ length: 6 }, (_, i) => <circle key={i} cx={bx - 30 + i * 12} cy={by - 30 * afunda - i * 8 * afunda} r={5 + (i % 3) * 2} fill="none" stroke="rgba(210,235,255,.85)" strokeWidth={3} opacity={afunda * (1 - lin(NOW, 260.2, 260.8))} />) : null}
        </g>
      </svg>
      {NOW >= 259.72 ? <div style={{ position: "absolute", right: w * 0.05, bottom: h * 0.06, transform: `scale(${pop(NOW, 259.72, 0.22)}) rotate(-4deg)`, fontFamily: "Baloo", fontSize: h * 0.075,
        color: "#2a1a08", background: "#ffd84a", border: `${h * 0.01}px solid #2a1a08`, borderRadius: h * 0.03, padding: `${h * 0.012}px ${h * 0.03}px 0` }}>ACUÉRDATE</div> : null}
    </div>
  );
};
const GLOBO_D = 8.6, GLOBO_T = 255.0;
const globo: Layer = Htela((w, h) => <Globo w={w} h={h} />, CAM_T, GLOBO_T, GLOBO_D, 1240, 400, 1100, 590, { from: 252.58, to: 261.2 });
// «?» sobre a balsa pronta
const fimInterroga: Layer = Ttela("?", CAM_T, 262.3, 10.5, 720, 330, 230, 262.25, { ...YELLOW, fontFamily: "Baloo" }, 0, 263.3);
// o espelho do periscópio: a cela do West à noite (o capítulo 5 abre nela, câmera [0, 0])
const Espelho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.12, background: "#1b1612", borderRadius: h * 0.05 }} />
    <div style={{ position: "absolute", inset: -h * 0.05, background: "linear-gradient(135deg, #8a96a0, #d8e2ea 45%, #6c7882)" }} />
    <Porta w={w} h={h} bg="cen-cela-1962" filtro={TONE_NOITE} />
  </div>
);
const espelho: Layer = portalL((w, h) => <Espelho w={w} h={h} />, PERI[0], PERI[1], PERI_D, PERI_HP, { from: 261.2 });

// ---------- os planos do taller ----------
// as duas fatias da frente somem quando a câmera chega perto delas (senão viram um borrão marrom no meio do quadro)
const SOME = [[4.4, 5.4], [3.7, 4.6]];
const tallerL: Layer[] = BGP("prof/cen-taller", DS_TAL).map((l, i) => (i >= 3 ? { ...l, to: 262.9,
  mv: (t: number) => ({ o: 1 - lin(camAt(CAM_T, t)[3], SOME[i - 3][0], SOME[i - 3][1]) }) } : l));
const comum: Layer[] = [FONTES, ...tallerL, johnSella, cano, vapor, johnBalsa, clarence, frank, west, balsa, espelho];
const focoT = (t: number) => (t < 206.6 ? T_D : t < 208.2 ? T_D : t < 211.2 ? (t < 209.6 ? T_D : CARD2_D) : t < 213.6 ? F_D : t < 216.6 ? (t < 215.7 ? F_D : G_D)
  : t < 223.0 ? T_D : t < 225.4 ? D_CH : t < 231.6 ? T_D : t < 234.3 ? F_D : t < 241.5 ? PAP_D : t < 244.3 ? AC_D : t < 246.3 ? T_D : t < 252.6 ? PAP_D
  : t < 261.4 ? W_D : T_D);
const ATM = { poeira: 14, seed: 7 };
const sB1: Shot = { a: TC4, b: B1, fade: 0, hits: [HITS.gansos], focus: focoT, atmos: ATM, cam: CAM_T,
  layers: [...comum, lajeHud(CAM_T, { to: TC4 + 0.2 }), periRot, moldura2, gansoPag, ganso, gansoTxt] };
const sB2: Shot = { a: B1, b: B2, fade: 0.35, hits: [HITS.cincuenta], focus: focoT, atmos: ATM, cam: CAM_T,
  layers: [...comum, ganso, costura, costuraTxt, segunFbi, vaporTxt, ...capas, impermTxt, mais50] };
const sB3: Shot = { a: B2, b: B3, fade: 0.35, hits: [HITS.acordeon], focus: focoT, atmos: ATM, cam: CAM_T,
  layers: [...comum, mais50, pizarra, ...giz, papel, prendedor, fotoFrank, ...papRots, concertina] };
const sB4: Shot = { a: B3, b: B4, fade: 0.35, hits: [HITS.cuchillo], focus: focoT, atmos: ATM, cam: CAM_T,
  layers: [...comum, papel, prendedor, fotoFrank, ...papRots, acuerdate1, concertina, valvulaTxt, fuelleTxt, ar, globo] };
const sB5: Shot = { a: B4, b: FIM, fade: 0.35, focus: focoT, atmos: ATM, cam: CAM_T,
  layers: [...comum, papel, prendedor, fotoFrank, globo, fimInterroga] };

export const SHOTS: Shot[] = [sA1, sA2, sA3, sA4, sB1, sB2, sB3, sB4, sB5];

// cartões de prova real (canto de cima à direita): nada importante ali nesses intervalos
export const CARDS: Card[] = [
  { src: "c4-oficina", a: 204.9, b: 206.85, w: 400, rot: 2, titulo: "FOTO REAL · 1962", sub: "El escondite sobre el bloque B, fotografiado por el FBI" },
  { src: "c4-periscopio", a: 206.95, b: 209.45, w: 500, rot: -2, titulo: "OBJETO REAL · 1962", sub: "Su periscopio: cartón, cinta y espejos" },
  { src: "c4-revista", a: 211.5, b: 215.55, w: 540, rot: 1.5, titulo: "OBJETO REAL · 1960", sub: "La revista que hallaron en la celda" },
  { src: "c4-chaleco-fbi", a: 226.6, b: 229.95, w: 580, rot: -1.5, titulo: "FOTO REAL · 1962", sub: "Un chaleco hecho con impermeables (FBI)" },
  { src: "c4-cuenta-morris", a: 232.0, b: 235.25, w: 620, rot: 1, titulo: "DOCUMENTO REAL · 1962", sub: "FBI: la cuenta de Frank Morris en la cárcel" },
];
