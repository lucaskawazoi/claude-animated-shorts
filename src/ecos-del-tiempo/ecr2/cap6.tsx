import "./medidas";
// Capítulo 6 do ECR2 «Alcatraz, 1962» (312,99 → 360,51 s, «la versión oficial»). Uma câmera só:
// corredor ao amanhecer (rima com a abertura): o guarda corre até o colega, balão «¿O tenemos un muerto… o un MUÑECO?» →
// mergulho no portão do fundo, que dá na baía: «?» sobre a água, o mar devolve remo, colete e pacote → a espuma de uma onda
// cobre a lente e abre no mapa da baía na parede do FBI: cada achado aparece no seu lugar, pregado por uma mão (remo na
// isla Ángel, colete junto à cárcel, colete na praia fora da baía, os dois pacotes com nomes e fotos) → a câmera pousa nas
// fotos da família → recua para o laboratório: o agente olha o cronômetro e o colete murcha no tanque em 1 hora → o recorte
// do «El Sol» de 22/06/1962 cai na cortiça; os três presos ao lado → a câmera volta ao mapa e mergulha na foto do mar aberto
// → 17/07/1962: o cargueiro norueguês; no convés, o marinheiro de binóculo; pelo binóculo, um vulto pequeno e longe; a
// amostra de tecido azul que desbota com sal e sol; o navio segue → a página do relatório do FBI entra e a câmera mergulha
// nela: o papel vira a mesa do arquivo (abertura do cap. 7).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BG, BGP, F, K, O, T, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, Pg, H, useNow, lin, SIGN, portalL, nitido } from "../camadas";
import type { V2 } from "../camadas";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as mesmas do cap0)
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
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
const passo = (t: number, a: number, b: number, k = 10, f = 9.5) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * f)) * k : 0);

const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// camada presa à câmera (cobre a tela qualquer que seja a câmera)
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// o cenário seguinte em miniatura (1536 × 1024 escalado), com o que estiver «dentro» desenhado em px da pintura
const Porta: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
    </div>
  </div>
);
// rótulo que aponta para um ponto (seta da caixa de texto até ax, ay em px da camada a partir do centro)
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
// rótulo em mundo: texto centrado em p, seta até alvo (mundo), profundidade d, altura do texto em px (z = 0)
const rotulo = (txt: string, p: V2, alvo: V2, d: number, hp: number, from: number, to: number, cor?: string): Layer => {
  const w = hp * (txt.length * 0.56 + 0.8);
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={((alvo[0] - p[0]) * F) / d} ay={((alvo[1] - p[1]) * F) / d} cor={cor} />,
    p[0], p[1], d, (w * d) / F, (hp * d) / F, { from, to });
};
// névoa / espuma / fumaça que enche a tela (presa à câmera): k = 0 → nada, k = 1 → opaca
const Cobre: React.FC<{ w: number; h: number; k: (t: number) => number; t0: number; base: string; c1: string; c2: string; seed: number; teto?: number }> = ({ w, h, k, t0, base, c1, c2, seed, teto = 1 }) => {
  const NOW = useNow(), a = k(NOW), p = NOW - t0;
  if (a <= 0.001) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: teto }}>{/* teto < 1: a fumaça inteira nunca tampa tudo */}
      <div style={{ position: "absolute", inset: 0, background: base, opacity: clamp((a - 0.45) / 0.55) }} />
      {Array.from({ length: 11 }, (_, i) => {
        const r = w * (0.2 + 0.14 * r01(i, seed)) * (0.6 + 0.8 * a);
        const cx = w * (-0.2 + 1.4 * r01(i, seed + 1)) + Math.sin(p * 1.3 + i) * w * 0.05, cy = h * (0.1 + 0.8 * r01(i, seed + 2)) - p * h * 0.12;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: clamp(a * 1.5),
          background: `radial-gradient(circle, ${c1} 0, ${c2} 40%, rgba(0,0,0,0) 70%)`, filter: `blur(${w * 0.012}px)` }} />;
      })}
    </div>
  );
};
const ESPUMA = { base: "rgb(222,232,240)", c1: "rgba(240,246,250,.97)", c2: "rgba(205,220,232,.8)" };
const FUMO = { base: "rgb(52,44,44)", c1: "rgba(70,60,58,.97)", c2: "rgba(56,48,48,.8)" };
// pinta um objeto que surge (escala com exagero) e balança
const sobe = (t0: number, k: number) => (t: number): Mv => ({ dy: (1 - outC(lin(t, t0, t0 + 0.35))) * 260 + Math.sin(t * 2.4 + k) * 7, rot: Math.sin(t * 1.9 + k) * 6, o: lin(t, t0, t0 + 0.1) });

// ---------------------------------------------------------------------------------------------------------------------
// tempos (cortes no quadro exato) e impactos (começo exato da palavra em palavras-filme.json)
// ---------------------------------------------------------------------------------------------------------------------
const A6 = 312.99, FIM6 = 360.51;
const T_NIT = fr(9408), T_C1 = 319.3, T_ILHA = 320.3, T_MAPA = 324.1, T_M3 = fr(10288), T_MAR = fr(10535);
// o soco deixa +3 % de zoom até o fim do plano; sem plano novo depois dele: o mergulho final termina a ≈ 26 % de escala por
// quadro e engole os 3 % (com plano novo, a dissolução de câmera parada mostrava o fantasma de 3 %)
const T_DECK = 352.4, T_BIN = 353.25, T_DECK2 = 355.2;
const HITS = { muneco: 318.49, remo: 325.11, hora: 342.44, noruego: 351.27 };

// ---------------------------------------------------------------------------------------------------------------------
// A · o corredor ao amanhecer (A6 → T_ILHA). Abre vazio (o cap. 5 mergulha nesta pintura), letreiro «12 DE JUNIO · 7:20»;
// o colega entra pela direita com o café, o guarda chega correndo pela esquerda e grita (balão); IMPACTO no «muñeco»;
// a câmera passa entre os dois e mergulha no portão do fundo, aberto para a baía.
// ---------------------------------------------------------------------------------------------------------------------
const DS_CORR = [40, 26.28, 16.67, 12.11, 6.0];
const GATE: V2 = Wp(765, 628, 39.8), GATE_HP = 128;
const C_D = 12.0, C_Y = Wp(0, 800, C_D)[1];
const RUN = "c6-guarda-corre", RUN_HW = 430, G2 = "c6-guarda-mesa", G2_HW = 470;
const RUN_X = -420, G2_X = 380;
const runX = (t: number) => kf(t, [[313.3, -1900], [315.9, RUN_X]], (p) => 1 - (1 - p) * (1 - p))[0];
const runMv = (t: number): Mv => {
  const corre = t < 315.9, b = corre ? Math.abs(Math.sin(t * 11)) * 22 : Math.abs(Math.sin(t * 8)) * 6;
  return { ...desl(C_D, runX(t) - RUN_X, -b), rot: corre ? Math.sin(t * 11) * 3 : Math.sin(t * 8) * 1.5 };
};
const g2X = (t: number) => kf(t, [[313.45, 1500], [314.5, G2_X]], outC)[0];
const g2Mv = (t: number): Mv => {
  const pulo = t > HITS.muneco && t < HITS.muneco + 0.35 ? Math.sin(lin(t, HITS.muneco, HITS.muneco + 0.35) * Math.PI) * 34 : 0;
  return desl(C_D, g2X(t) - G2_X, -passo(t, 313.45, 314.5, 10) - pulo);
};
const CAM_C: Key[] = [
  K(A6, [0, 0], 0, 0), K(313.6, [-30, 20], 0.3, 0, "io"),
  K(315.0, [-520, 200], 2.4, 0, "io"), K(316.0, [30, 218], 3.0, 0, "io"), K(317.1, [40, 215], 3.05, 0, "l"),
  K(317.7, [-180, 200], 3.4, 0, "io"), K(HITS.muneco, [-260, 170], 4.2, 0, "o"), K(T_C1, [-262, 168], 4.25, 0, "l"),
  K(319.6, [-40, 160], 3.2, 0, "io"),
  ...mergulho(319.6, T_ILHA, [-40, 160], 3.2, GATE, 39.8, GATE_HP).slice(1),
];
// o balão da fala (preso ao mundo acima do guarda, com a ponta na boca dele)
const GL_D = 11.9, GL_T = 317.8, GL_Z = camAt(CAM_C, GL_T)[3];
const GL_C: V2 = unproj(CAM_C, GL_T, [560, 190], GL_D);
const GL_W = (760 * (GL_D - GL_Z)) / F, GL_H = (200 * (GL_D - GL_Z)) / F;
const BOCA: V2 = (() => { const w = RUN_HW * asp(RUN); return [RUN_X - w / 2 + 0.66 * w, C_Y - RUN_HW + 0.36 * RUN_HW]; })();
const Globo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 317.25, 0.3), o = 1 - lin(NOW, 319.2, 319.45);
  const tip: V2 = [((BOCA[0] - GL_C[0]) * F) / GL_D + w / 2, ((BOCA[1] - GL_C[1]) * F) / GL_D + h / 2];
  const fs = h * 0.29, l2 = NOW >= 318.33, mu = clamp((NOW - HITS.muneco) / 0.12);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, transform: `scale(${k})`, transformOrigin: `${tip[0]}px ${tip[1]}px` }}>
      <svg style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
        <path d={`M ${w * 0.42} ${h * 0.86} L ${tip[0]} ${tip[1] - h * 0.12} L ${w * 0.56} ${h * 0.86} Z`} fill="#fff" stroke="#111" strokeWidth={h * 0.035} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.9, background: "#fff", border: `${h * 0.035}px solid #111`, borderRadius: h * 0.45,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: "#1a1410" }}>
        <div>¿O tenemos un muerto…</div>
        <div style={{ opacity: l2 ? 1 : 0 }}>…o un <span style={{ color: "#c81e1e", display: "inline-block", margin: "0 0.08em", transform: `scale(${1 + 0.16 * (1 - mu) * (NOW >= HITS.muneco ? 1 : 0)})` }}>MUÑECO</span>?</div>
      </div>
      {/* tampa a junção da ponta com o balão */}
      <div style={{ position: "absolute", left: w * 0.43, top: h * 0.8, width: w * 0.12, height: h * 0.07, background: "#fff" }} />
    </div>
  );
};
const globo: Layer = H((w, h) => <Globo w={w} h={h} />, GL_C[0], GL_C[1], GL_D, GL_W, GL_H, { from: 317.2, to: 319.5 });
const corrLayers = (nitida: boolean): Layer[] => [FONTES, ...(nitida ? nitido(BGP("prof/cen-alcatraz-corredor", DS_CORR)) : BGP("prof/cen-alcatraz-corredor", DS_CORR)),
  T("12 DE JUNIO · 7:20", Wp(768, 330, 16.6)[0], Wp(768, 330, 16.6)[1], 16.6, 38, 313.3, SIGN, 0.45, 316.2),
  // o portão do fundo se abre para a baía (some no começo: o cap. 5 chega mergulhando na pintura sem ele)
  portalL((w, h) => <Porta w={w} h={h} bg="cen-alcatraz-ilha" />, GATE[0], GATE[1], 39.8, GATE_HP, { from: 315.6, mv: (t) => ({ o: lin(t, 315.6, 316.6) }) }),
  { ...Pg(G2, G2_X, C_Y, C_D, G2_HW, { life: 0.8, from: 313.4 }), mv: g2Mv },
  { ...Pg(RUN, RUN_X, C_Y, C_D, RUN_HW, { life: 0, from: 313.8 }), mv: runMv },
  globo];
const focoC = (t: number) => (t < 319.6 ? C_D : C_D + 28 * lin(t, 319.6, T_ILHA));
const sCorr0: Shot = { a: A6, b: T_NIT, fade: 0, focus: C_D, layers: corrLayers(true), cam: CAM_C };
const sCorr1: Shot = { a: T_NIT, b: T_ILHA, fade: 0.4, hits: [HITS.muneco], atmos: { poeira: 14, seed: 61 }, focus: focoC, layers: corrLayers(false), cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// B · a baía (T_ILHA → T_MAPA): «¿Llegaron al otro lado?» — giz pontilhado da ilha até a Golden Gate e um «?» grande;
// «el agua fue devolviendo cosas»: remo, colete e pacote boiam à tona; a espuma de uma onda cobre a lente.
// ---------------------------------------------------------------------------------------------------------------------
const ILHA_D = 30;
const CAM_I: Key[] = [
  K(T_ILHA, [0, 0], 0, 0), K(321.3, [-700, 60], 4.0, 0, "io"), K(322.6, [-690, 70], 4.4, 0, "l"),
  K(323.7, [-560, 330], 5.6, 0, "io"), K(T_MAPA, [-555, 335], 5.7, 0, "l"),
];
const D_GIZ = 26, T_GIZ = 321.8;
const Travessia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = lin(NOW, 321.27, 321.95), kq = pop(NOW, 321.6, 0.3);
  const path = "M 1240 560 C 1000 640, 640 640, 380 520";
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: 1 - lin(NOW, 323.1, 323.4) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080, overflow: "visible" }}>
          <defs><mask id="c6trav" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><path d={path} fill="none" stroke="#fff" strokeWidth={40} pathLength={1} strokeDasharray={`${p} 1`} /></mask></defs>
          <path d={path} fill="none" stroke="rgba(0,0,0,.45)" strokeWidth={20} strokeDasharray="30 18" strokeLinecap="round" mask="url(#c6trav)" />
          <path d={path} fill="none" stroke="rgba(250,248,240,.95)" strokeWidth={12} strokeDasharray="30 18" strokeLinecap="round" mask="url(#c6trav)" />
        </svg>
        <div style={{ position: "absolute", left: 300, top: 350, transform: `translate(-50%, -50%) scale(${kq}) rotate(${Math.sin(NOW * 2.2) * 4}deg)`, fontFamily: "Baloo",
          fontSize: 420, lineHeight: 1, ...YELLOW }}>?</div>
      </div>
    </div>
  );
};
const travessia: Layer = (() => { const c = unproj(CAM_I, T_GIZ, [960, 540], D_GIZ), k = (D_GIZ - camAt(CAM_I, T_GIZ)[3]) / F;
  return H((w, h) => <Travessia w={w} h={h} />, c[0], c[1], D_GIZ, 1920 * k, 1080 * k, { from: 321.2 }); })();
const D_ACH = 16, T_ACH = 323.9, Z_ACH = camAt(CAM_I, T_ACH)[3];
const achado = (src: string, sx: number, sy: number, hpx: number, t0: number, k: number, rot = 0): Layer => {
  const p = unproj(CAM_I, T_ACH, [sx, sy], D_ACH);
  return O(src, p[0], p[1], D_ACH, (hpx * (D_ACH - Z_ACH)) / F, { from: t0, mv: (t) => { const m = sobe(t0, k)(t); return { ...m, rot: (m.rot ?? 0) + rot }; } });
};
const Respingo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = clamp(p / 0.06) * (1 - lin(NOW, t0 + 0.2, t0 + 0.55));
  if (o <= 0) return null;
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}>{Array.from({ length: 7 }, (_, i) => {
    const r = h * (0.18 + 0.12 * r01(i, 4)) * (0.6 + 1.3 * clamp(p / 0.35));
    return <div key={i} style={{ position: "absolute", left: w * (0.1 + 0.8 * r01(i, 5)) - r, top: h * (0.7 - 0.4 * r01(i, 6)) - r - p * h * 0.5 * r01(i, 7), width: 2 * r, height: 2 * r,
      borderRadius: "50%", background: "radial-gradient(circle, rgba(235,244,250,.95), rgba(200,218,232,.55) 45%, rgba(200,218,232,0) 70%)" }} />;
  })}</div>;
};
const respingo = (sx: number, sy: number, t0: number): Layer => { const p = unproj(CAM_I, T_ACH, [sx, sy + 40], D_ACH - 0.1);
  return H((w, h) => <Respingo w={w} h={h} t0={t0} />, p[0], p[1], D_ACH - 0.1, (340 * (D_ACH - Z_ACH)) / F, (170 * (D_ACH - Z_ACH)) / F, { from: t0, to: t0 + 0.6 }); };
const sIlha: Shot = { a: T_ILHA, b: T_MAPA, fade: 0, focus: (t) => (t < 322.6 ? ILHA_D : D_ACH),
  layers: [FONTES, BG("cen-alcatraz-ilha", ILHA_D), travessia,
    achado("c6-remo", 600, 700, 110, 322.98, 1, -8), respingo(600, 700, 322.98),
    achado("c6-chaleco", 1010, 660, 190, 323.34, 2, 6), respingo(1010, 660, 323.34),
    achado("c6-bulto", 1400, 690, 190, 323.66, 3, -5), respingo(1400, 690, 323.66),
    hud(CAM_I, 7.5, (w, h) => <Cobre w={w} h={h} k={(t) => io(lin(t, 323.82, 324.08))} t0={323.82} seed={3} {...ESPUMA} />, { from: 323.8 })],
  cam: CAM_I };

// ---------------------------------------------------------------------------------------------------------------------
// C · o mapa da baía na parede do FBI (T_MAPA → T_MAR). A carta náutica é desenhada por código por cima do mapa pintado
// (geografia de verdade: Golden Gate, Alcatraz, isla Ángel, Fort Cronkhite). Cada achado entra no seu lugar, pregado por
// uma mão: remo (IMPACTO), colete na cárcel, colete na praia fora da baía, os dois pacotes; «NOMBRES · DIRECCIONES ·
// FOTOS»; a câmera pousa nas fotos. Recua para o laboratório (o colete murcha no tanque; cronômetro de 1 hora; IMPACTO),
// o recorte do «El Sol» cai na cortiça com os três presos ao lado, e a câmera volta ao mapa e mergulha na foto do mar.
// ---------------------------------------------------------------------------------------------------------------------
const CH_D = 9.98, CU = 1600, CV = 1525;
const CH_C: V2 = Wp(872.5, 204, CH_D), CH_W = (449 * PX * CH_D) / F, CH_H = (428 * PX * CH_D) / F;
const cw = (u: number, v: number): V2 => [CH_C[0] + (u / CU - 0.5) * CH_W, CH_C[1] + (v / CV - 0.5) * CH_H];
const zZ = (Z: number) => CH_D - 10 / Z; // z da câmera para ampliar Z vezes a carta
const KC = (t: number, u: number, v: number, Z: number, e?: Key[5]) => K(t, cw(u, v), zZ(Z), 0, e);
// os achados (unidades da carta) e quando a mão prega cada um
type Achado = { te: number; pin: V2; src: string; c: V2; w: number; rot: number; txt: string; txtAt: V2 };
const BUL_C: V2 = [1110, 690], BUL_W = 330, BUL_H = BUL_W / 1.263;
const ACHADOS: Achado[] = [
  { te: HITS.remo, pin: [790, 628], src: "c6-remo", c: [905, 662], w: 230, rot: -12, txt: "REMO", txtAt: [905, 735] },
  { te: 328.04, pin: [872, 800], src: "c6-chaleco", c: [968, 792], w: 120, rot: 8, txt: "CHALECO", txtAt: [968, 895] },
  { te: 329.85, pin: [145, 765], src: "c6-chaleco", c: [262, 690], w: 120, rot: -6, txt: "CHALECO", txtAt: [262, 805] },
  { te: 331.6, pin: [812, 712], src: "c6-bulto", c: BUL_C, w: BUL_W, rot: 0, txt: "", txtAt: [0, 0] },
];
const bulto = (fx: number, fy: number): V2 => [BUL_C[0] - BUL_W / 2 + fx * BUL_W, BUL_C[1] - BUL_H / 2 + fy * BUL_H];
const ETIQ = [ // «con nombres, direcciones y fotos»
  { txt: "NOMBRES", at: 333.58, p: [1335, 610] as V2, alvo: bulto(0.74, 0.52) },
  { txt: "DIRECCIONES", at: 334.07, p: [1390, 795] as V2, alvo: bulto(0.47, 0.72) },
  { txt: "FOTOS", at: 334.79, p: [985, 515] as V2, alvo: bulto(0.3, 0.26) },
];
const FOTO_MAR: V2 = [150, 1040], FOTO_MAR_W = 230, FOTO_MAR_H = 153; // a foto do mar aberto (portal), pregada a oeste
const MARIN = "0,0 800,0 760,250 700,330 640,444 600,470 560,482 520,522 470,562 455,642 480,742 505,818 420,834 300,852 191,889 150,832 138,761 90,702 40,640 0,610";
const ESTE = "1046,0 1600,0 1600,1525 1480,1525 1440,1200 1460,950 1477,857 1560,700 1538,506 1400,330 1200,180 1046,78";
const SFO = "300,1525 308,1300 289,1169 338,1114 474,1067 492,1000 510,935 600,952 738,978 800,960 880,947 950,967 1023,1048 1060,1150 1108,1250 1150,1400 1210,1525";
const ANGEL = "712,520 735,478 780,462 830,472 858,515 850,575 812,612 760,610 722,575";
const Lbl: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; ls?: number; a?: "middle" | "start" }> = ({ x, y, s, children, ls = 6, a = "middle" }) => (
  <text x={x} y={y} fontSize={s} textAnchor={a} fill="#3d3426" letterSpacing={ls} fontFamily="Georgia, 'DejaVu Serif', serif" fontWeight={700}>{children}</text>
);
// a mão do agente (manga de terno cinza, punho branco, dedo indicador) que entra de baixo à direita, prega e sai
const BR_A = Math.atan2(-820, -980), BR_U: V2 = [Math.cos(BR_A), Math.sin(BR_A)];
const Braco: React.FC<{ NOW: number; te: number; pin: V2 }> = ({ NOW, te, pin }) => {
  const ent = outC(lin(NOW, te - 0.38, te - 0.02)), sai = io(lin(NOW, te + 0.18, te + 0.55)), g = 1 - ent + sai;
  if (NOW < te - 0.38 || NOW > te + 0.55) return null;
  const tip: V2 = [pin[0] + 560 * g, pin[1] + 430 * g], pulso: V2 = [tip[0] - BR_U[0] * 120, tip[1] - BR_U[1] * 120], omb: V2 = [pin[0] + 1100, pin[1] + 920];
  const S = "#3a2a1e";
  return (
    <g>
      <line x1={omb[0]} y1={omb[1]} x2={pulso[0]} y2={pulso[1]} stroke="#141316" strokeWidth={84} strokeLinecap="round" />
      <line x1={omb[0]} y1={omb[1]} x2={pulso[0]} y2={pulso[1]} stroke="#4a4850" strokeWidth={70} strokeLinecap="round" />
      <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${(BR_A * 180) / Math.PI})`}>
        <rect x={-128} y={-22} width={26} height={72} rx={8} fill="#f1ede4" stroke="#141316" strokeWidth={5} />
        <ellipse cx={-72} cy={24} rx={40} ry={34} fill="#f2cfa8" stroke={S} strokeWidth={5} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={-44 + i * 2} cy={12 + i * 15} rx={16} ry={9} fill="#f2cfa8" stroke={S} strokeWidth={4} />)}
        <rect x={-62} y={-10} width={66} height={20} rx={10} fill="#f2cfa8" stroke={S} strokeWidth={5} />
        <ellipse cx={-80} cy={-14} rx={20} ry={11} transform="rotate(-25 -80 -14)" fill="#f2cfa8" stroke={S} strokeWidth={4} />
      </g>
    </g>
  );
};
const Alfinete: React.FC<{ p: V2; k: number }> = ({ p, k }) => (
  <g transform={`translate(${p[0]} ${p[1]}) scale(${k})`}>
    <ellipse cx={6} cy={10} rx={14} ry={6} fill="rgba(40,20,10,.35)" />
    <line x1={0} y1={0} x2={5} y2={9} stroke="#666" strokeWidth={3} />
    <circle cx={0} cy={0} r={15} fill="#d22a22" stroke="#7a0f0a" strokeWidth={3} />
    <circle cx={-5} cy={-5} r={5} fill="rgba(255,255,255,.7)" />
  </g>
);
const Mapa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: CU, height: CV, transform: `scale(${w / CU})`, transformOrigin: "0 0" }}>
        <svg viewBox={`0 0 ${CU} ${CV}`} style={{ position: "absolute", inset: 0, width: CU, height: CV, overflow: "visible" }}>
          <rect x={-26} y={-26} width={CU + 52} height={CV + 52} fill="#3a2414" />
          <rect x={-10} y={-10} width={CU + 20} height={CV + 20} fill="#5a3a20" />
          <rect x={0} y={0} width={CU} height={CV} fill="#a6cadb" />
          {/* paralelos e meridianos */}
          {[300, 600, 900, 1200].map((y) => <line key={"p" + y} x1={0} x2={CU} y1={y} y2={y} stroke="rgba(60,80,100,.22)" strokeWidth={2} />)}
          {[400, 800, 1200].map((x) => <line key={"m" + x} y1={0} y2={CV} x1={x} x2={x} stroke="rgba(60,80,100,.22)" strokeWidth={2} />)}
          {/* curvas de profundidade */}
          {[0, 1, 2].map((i) => <path key={"c" + i} d={`M ${-10} ${980 + i * 140} C ${120 + i * 40} ${900 + i * 120}, ${170 + i * 30} ${760 + i * 60}, ${80 - i * 30} ${520 + i * 30}`} fill="none" stroke="rgba(40,90,120,.35)" strokeWidth={3} strokeDasharray="10 8" />)}
          <path d="M 520 860 C 650 820, 760 860, 980 880 S 1300 760, 1420 640" fill="none" stroke="rgba(40,90,120,.3)" strokeWidth={3} strokeDasharray="10 8" />
          {/* terra */}
          {[MARIN, ESTE, SFO, ANGEL].map((pts, i) => <polygon key={"t" + i} points={pts} fill="#e9d9ae" stroke="#a88a55" strokeWidth={4} strokeLinejoin="round" />)}
          <ellipse cx={535} cy={430} rx={42} ry={74} fill="#a6cadb" stroke="#a88a55" strokeWidth={3} />
          <rect x={1135} y={795} width={55} height={75} rx={8} fill="#e9d9ae" stroke="#a88a55" strokeWidth={3} />
          <ellipse cx={1205} cy={935} rx={32} ry={22} fill="#e9d9ae" stroke="#a88a55" strokeWidth={3} />
          <ellipse cx={843} cy={805} rx={24} ry={11} transform="rotate(-25 843 805)" fill="#d9c08a" stroke="#7a5f30" strokeWidth={4} />
          {/* pontes */}
          <line x1={505} y1={818} x2={510} y2={935} stroke="#c8442a" strokeWidth={10} />
          <polyline points="1023,1048 1205,935 1477,857" fill="none" stroke="#6f6a62" strokeWidth={7} />
          {/* nomes */}
          <Lbl x={230} y={330} s={44}>MARIN</Lbl>
          <Lbl x={720} y={1260} s={50}>SAN FRANCISCO</Lbl>
          <Lbl x={150} y={1260} s={34} ls={4}>OCÉANO</Lbl>
          <Lbl x={150} y={1302} s={34} ls={4}>PACÍFICO</Lbl>
          <Lbl x={1290} y={1080} s={30} ls={3}>BAHÍA DE</Lbl>
          <Lbl x={1290} y={1116} s={30} ls={3}>SAN FRANCISCO</Lbl>
          <Lbl x={880} y={455} s={34} a="start">ISLA ÁNGEL</Lbl>
          <Lbl x={780} y={852} s={30} ls={4}>ALCATRAZ</Lbl>
          <Lbl x={540} y={893} s={26} ls={3} a="start">GOLDEN GATE</Lbl>
          <Lbl x={170} y={598} s={24} ls={2} a="start">PLAYA FORT CRONKHITE</Lbl>
          {/* rosa dos ventos e escala */}
          <g transform="translate(1440 170)"><circle r={70} fill="none" stroke="#5a4a30" strokeWidth={3} /><path d="M 0 -95 L 16 0 L 0 95 L -16 0 Z" fill="#5a4a30" /><path d="M -95 0 L 0 14 L 95 0 L 0 -14 Z" fill="#8a7650" /><Lbl x={0} y={-108} s={30} ls={0}>N</Lbl></g>
          <g transform="translate(60 1450)"><rect width={70} height={10} fill="#3d3426" /><rect x={70} width={70} height={10} fill="#fff" stroke="#3d3426" strokeWidth={2} /><Lbl x={70} y={-12} s={24} ls={1}>1 km</Lbl></g>
          {/* o mar aberto: a linha da Golden Gate até a foto pregada a oeste (17/07/1962) */}
          {NOW >= 350.0 ? <>
            <path d={`M 505 880 C 380 940, 260 990, ${FOTO_MAR[0] + 40} ${FOTO_MAR[1] - FOTO_MAR_H / 2}`} fill="none" stroke="#b81d16" strokeWidth={6} strokeDasharray="16 10"
              opacity={lin(NOW, 350.0, 350.3)} />
            <g transform={`translate(${FOTO_MAR[0]} ${FOTO_MAR[1] - FOTO_MAR_H / 2 - 58}) scale(${pop(NOW, 350.05)})`}><Lbl x={0} y={0} s={40} ls={3}>17 JUL 1962</Lbl></g>
          </> : null}
          {/* barbantes dos pacotes até os alfinetes */}
          {NOW >= 331.6 ? <>
            <line x1={812} y1={712} x2={bulto(0.04, 0.4)[0]} y2={bulto(0.04, 0.4)[1]} stroke="#b81d16" strokeWidth={5} opacity={lin(NOW, 331.6, 331.75)} />
            <line x1={838} y1={690} x2={1330} y2={765} stroke="#b81d16" strokeWidth={5} opacity={lin(NOW, 331.75, 331.9)} />
          </> : null}
        </svg>
        {/* os achados (imagens) */}
        {ACHADOS.map((a, i) => {
          if (NOW < a.te) return null;
          const k = pop(NOW, a.te, 0.28), hh = a.w / asp(a.src);
          return (
            <div key={i} style={{ position: "absolute", left: a.c[0] - a.w / 2, top: a.c[1] - hh / 2, width: a.w, height: hh, transform: `rotate(${a.rot}deg) scale(${k})` }}>
              <div style={{ position: "absolute", left: "6%", top: "10%", width: "92%", height: "92%", borderRadius: "30%", background: "radial-gradient(ellipse, rgba(30,20,10,.38), rgba(30,20,10,0) 70%)" }} />
              <Img src={staticFile(`${DIR}${a.src}.png`)} maxRetries={10} style={{ position: "absolute", inset: 0, width: a.w, height: hh }} />
            </div>
          );
        })}
        {/* o segundo pacote, fechado (desenhado: lona verde-oliva amarrada) */}
        {NOW >= 331.75 ? <div style={{ position: "absolute", left: 1330 - 70, top: 765 - 46, width: 140, height: 92, transform: `rotate(-9deg) scale(${pop(NOW, 331.75, 0.28)})`, borderRadius: 18,
          background: "radial-gradient(ellipse at 35% 30%, #6f7a46, #4a5530 60%, #333c20)", boxShadow: "inset 0 0 14px rgba(0,0,0,.5)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 40, height: 7, background: "#c9b48a" }} />
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 62, width: 7, background: "#c9b48a" }} />
        </div> : null}
        {/* nomes dos achados */}
        {/* (somem depois de 1,6 s: a câmera segue viagem e o nome cortado na borda não fica na tela) */}
        {ACHADOS.filter((a) => a.txt).map((a, i) => NOW >= a.te + 0.15 && NOW < a.te + 1.85 ? (
          <div key={"n" + i} style={{ position: "absolute", left: a.txtAt[0], top: a.txtAt[1], transform: `translate(-50%, -50%) scale(${pop(NOW, a.te + 0.15)})`, opacity: 1 - lin(NOW, a.te + 1.6, a.te + 1.85), fontFamily: "Baloo",
            fontSize: 50, lineHeight: 1, whiteSpace: "nowrap", ...YELLOW, WebkitTextStroke: "9px #000" }}>{a.txt}</div>) : null)}
        <svg viewBox={`0 0 ${CU} ${CV}`} style={{ position: "absolute", inset: 0, width: CU, height: CV, overflow: "visible" }}>
          {/* alfinetes e mãos por cima de tudo */}
          {ACHADOS.map((a, i) => NOW >= a.te ? <Alfinete key={"a" + i} p={a.pin} k={pop(NOW, a.te, 0.18)} /> : null)}
          {NOW >= 331.75 ? <Alfinete p={[838, 690]} k={pop(NOW, 331.75, 0.18)} /> : null}
          {NOW >= 350.05 ? <Alfinete p={[FOTO_MAR[0], FOTO_MAR[1] - FOTO_MAR_H / 2 + 8]} k={pop(NOW, 350.05, 0.18)} /> : null}
          {ACHADOS.map((a, i) => <Braco key={"b" + i} NOW={NOW} te={a.te} pin={a.pin} />)}
        </svg>
        {/* nombres · direcciones · fotos, apontando para o pacote aberto */}
        {ETIQ.map((e, i) => NOW >= e.at && NOW < 336.2 ? (
          <svg key={"e" + i} viewBox={`0 0 ${CU} ${CV}`} style={{ position: "absolute", inset: 0, width: CU, height: CV, overflow: "visible", opacity: 1 - lin(NOW, 335.9, 336.2) }}>
            {(() => { const lp = clamp((NOW - e.at - 0.05) / 0.2), x2 = e.p[0] + (e.alvo[0] - e.p[0]) * lp, y2 = e.p[1] + (e.alvo[1] - e.p[1]) * lp;
              return <><line x1={e.p[0]} y1={e.p[1]} x2={x2} y2={y2} stroke="#000" strokeWidth={10} strokeLinecap="round" /><line x1={e.p[0]} y1={e.p[1]} x2={x2} y2={y2} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
                {lp >= 1 ? <circle cx={e.alvo[0]} cy={e.alvo[1]} r={9} fill="#fff" stroke="#000" strokeWidth={4} /> : null}</>; })()}
          </svg>) : null)}
        {ETIQ.map((e, i) => NOW >= e.at && NOW < 336.2 ? (
          <div key={"t" + i} style={{ position: "absolute", left: e.p[0], top: e.p[1], transform: `translate(-50%, -50%) scale(${pop(NOW, e.at)})`, opacity: 1 - lin(NOW, 335.9, 336.2), fontFamily: "Baloo", fontSize: 44,
            lineHeight: 1, whiteSpace: "nowrap", color: "#fff", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }}>{e.txt}</div>) : null)}
      </div>
    </div>
  );
};
const mapa: Layer = H((w, h) => <Mapa w={w} h={h} />, CH_C[0], CH_C[1], CH_D, CH_W, CH_H);
// a foto do mar aberto pregada no mapa: é o portal para o mar (a pintura com o navio solto e a fumaça de código)
const SHIP_D = 39.95, SHIP_P: V2 = Wp(874, 412, SHIP_D), SHIP_HW = (84 * PX * SHIP_D) / F;
const naviox = (t: number) => Math.max(0, t - 350.0) * 4.2; // px da pintura que o navio já andou para a direita
const Humo: React.FC<{ NOW: number }> = ({ NOW }) => ( // fumaça da chaminé, em px da pintura
  <>{Array.from({ length: 9 }, (_, i) => {
    const a = ((NOW * 0.32 + i / 9) % 1), x = 890 + naviox(NOW) + a * 210 + Math.sin(NOW + i) * 4, y = 384 - a * 105 - a * a * 20, r = 5 + a * 26;
    return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: (1 - a) * 0.6,
      background: "radial-gradient(circle, rgba(64,52,50,.95), rgba(64,52,50,0) 70%)" }} />;
  })}</>
);
const MarPintura: React.FC<{ NOW: number }> = ({ NOW }) => (
  <>
    {["prof/cen-mar-abierto-p0", "c6-mar-p2", "prof/cen-mar-abierto-p3", "prof/cen-mar-abierto-p4"].map((s) =>
      <Img key={s} src={staticFile(`${DIR}${s}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />)}
    <Img src={staticFile(`${DIR}c6-cargueiro.png`)} maxRetries={10} style={{ position: "absolute", left: 808 + naviox(NOW), top: 370, width: 132, height: 84 }} />
    <Humo NOW={NOW} />
  </>
);
const FotoMar: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = NOW < 350.35 ? pop(NOW, 350.05, 0.3) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", left: -w * 0.06, top: -w * 0.06, right: -w * 0.06, bottom: -w * 0.14, background: "#f6f1e4", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}><MarPintura NOW={NOW} /></div>
      </div>
    </div>
  );
};
const FM_D = 9.975, FM_HP = (FOTO_MAR_H / CV) * 428 * PX, FM_C: V2 = cw(FOTO_MAR[0], FOTO_MAR[1]);
const fotoMar: Layer = portalL((w, h) => <FotoMar w={w} h={h} />, FM_C[0], FM_C[1], FM_D, FM_HP, { from: 350.0 });

// o laboratório: o agente (G) ao lado de um tanque de vidro; o colete boia e murcha; cronômetro de giz de 1 hora
const G_D = 9.45, G_HW = 680, GR = "c6-fbi-reloj";
const G_P: V2 = Wp(905, 780, G_D);
const G_W = G_HW * asp(GR);
const SAI_GX = Wp(1700, 780, G_D)[0]; // sai pela direita antes do recorte cair (não fica meio corpo na borda)
const gLab1: Layer = { ...Pg(GR, G_P[0], G_P[1], G_D, G_HW, { life: 0.5, from: 338.4, to: T_M3 - 0.01 }),
  mv: (t) => desl(G_D, (1 - outC(lin(t, 338.4, 339.1))) * 520, -passo(t, 338.4, 339.1, 12)) };
const gLab2: Layer = { ...Pg(GR, G_P[0], G_P[1], G_D, G_HW, { life: 0.5, from: T_M3, to: 345.3, flip: true }),
  mv: (t) => desl(G_D, (SAI_GX - G_P[0]) * io(lin(t, T_M3, 344.25)), -passo(t, T_M3, 344.25, 12)) };
const TQ_D = 9.3, TQ_WW = 320, TQ_HW = 411; // mundo
const TQ_C: V2 = [G_P[0] - G_W / 2 - 20 - TQ_WW / 2, Wp(0, 780, TQ_D)[1] - TQ_HW / 2];
const Tanque: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = io(lin(NOW, 340.8, 342.4));
  const s = w / 1000, vh = 420, vw = vh * asp("c6-chaleco");
  const sy = 1 - 0.5 * u, sx = 1 + 0.12 * u, cy = 215 + 105 * u + Math.sin(NOW * 2.2) * 6;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 1284, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        {/* bancada e pés */}
        <div style={{ position: "absolute", left: 60, top: 628, width: 26, height: 656, background: "linear-gradient(90deg, #4a4f55, #8d949b, #3b4045)" }} />
        <div style={{ position: "absolute", left: 914, top: 628, width: 26, height: 656, background: "linear-gradient(90deg, #4a4f55, #8d949b, #3b4045)" }} />
        <div style={{ position: "absolute", left: 20, top: 600, width: 960, height: 40, borderRadius: 6, background: "linear-gradient(#c9ccd0, #7c8187)" }} />
        {/* vidro de trás e a água */}
        <div style={{ position: "absolute", left: 40, top: 40, width: 920, height: 560, background: "rgba(200,225,235,.18)", border: "6px solid rgba(220,240,248,.55)", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 46, top: 240, width: 908, height: 354, background: "linear-gradient(rgba(90,150,190,.55), rgba(40,90,130,.7))" }} />
        {/* o colete */}
        <Img src={staticFile(`${DIR}c6-chaleco.png`)} maxRetries={10} style={{ position: "absolute", left: 500 - vw / 2, top: cy - vh / 2, width: vw, height: vh,
          transform: `scale(${sx}, ${sy})`, transformOrigin: "50% 75%" }} />
        {/* bolhas que escapam enquanto murcha */}
        {Array.from({ length: 10 }, (_, i) => {
          const t0 = 340.8 + i * 0.16; if (NOW < t0 || NOW > 342.6) return null;
          const a = ((NOW - t0) % 0.9) / 0.9;
          return <div key={i} style={{ position: "absolute", left: 420 + 160 * r01(i, 2), top: 300 - a * 90, width: 18, height: 18, borderRadius: "50%", border: "4px solid rgba(240,250,255,.85)", opacity: 1 - a }} />;
        })}
        {/* água e vidro da frente */}
        <div style={{ position: "absolute", left: 46, top: 240 + 6 * Math.sin(NOW * 2.2), width: 908, height: 354, background: "rgba(70,130,170,.28)", borderTop: "5px solid rgba(220,240,250,.85)" }} />
        <div style={{ position: "absolute", left: 40, top: 40, width: 920, height: 560, border: "8px solid rgba(225,242,250,.75)", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 90, top: 70, width: 40, height: 480, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0))" }} />
      </div>
    </div>
  );
};
const tanque: Layer = H((w, h) => <Tanque w={w} h={h} />, TQ_C[0], TQ_C[1], TQ_D, TQ_WW, TQ_HW, { from: 338.3, to: 344.6 });
// o cronômetro de giz: o ponteiro dá uma volta (60 min) de 340,8 a 342,4; «1 HORA» no impacto
const Reloj: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 339.6, 0.3), p = lin(NOW, 340.8, HITS.hora), ang = p * 360;
  const C = "rgba(250,248,240,.93)";
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <svg viewBox="-120 -150 240 300" style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
        <rect x={-14} y={-140} width={28} height={22} rx={4} fill="none" stroke={C} strokeWidth={6} />
        <circle r={100} fill="rgba(20,24,30,.35)" stroke={C} strokeWidth={8} />
        {p > 0 ? <path d={`M 0 0 L 0 -92 A 92 92 0 ${ang > 180 ? 1 : 0} 1 ${92 * Math.sin((ang * Math.PI) / 180)} ${-92 * Math.cos((ang * Math.PI) / 180)} Z`} fill="rgba(255,216,74,.35)" /> : null}
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={84 * Math.sin(a)} y1={-84 * Math.cos(a)} x2={96 * Math.sin(a)} y2={-96 * Math.cos(a)} stroke={C} strokeWidth={i % 3 ? 4 : 8} />; })}
        <line x1={0} y1={0} x2={78 * Math.sin((ang * Math.PI) / 180)} y2={-78 * Math.cos((ang * Math.PI) / 180)} stroke="#ffd84a" strokeWidth={9} strokeLinecap="round" />
        <circle r={9} fill={C} />
        <text x={0} y={135} textAnchor="middle" fontFamily="Baloo" fontSize={40} fill={C}>{Math.round(p * 60)} MIN</text>
      </svg>
    </div>
  );
};
const RJ_D = 9.0, RJ_C: V2 = [TQ_C[0] - 40, TQ_C[1] - TQ_HW / 2 - 175];
const reloj: Layer = H((w, h) => <Reloj w={w} h={h} />, RJ_C[0], RJ_C[1], RJ_D, 200, 250, { from: 339.6, to: 343.4 });
const unaHora: Layer = T("1 HORA", RJ_C[0] + 230, RJ_C[1] - 30, RJ_D - 0.05, 74, HITS.hora, YELLOW, 0, 343.4);
const AIRE_P: V2 = [TQ_C[0] - 270, TQ_C[1] - 190];
const aire: Layer = rotulo("AIRE", AIRE_P, [TQ_C[0] - 40, TQ_C[1] - 125], RJ_D - 0.05, 46, 341.92, 343.4, "#bfe6ff");

// o recorte do «El Sol» de 22/06/1962 cai na cortiça; os três presos ao lado
const CL_D = 9.965, CL_PW = 200, CL_PH = (CL_PW * 675) / 770, CL_P: V2 = [1215, 205]; // px da pintura
const CL_C: V2 = Wp(CL_P[0], CL_P[1], CL_D), CL_WW = (CL_PW * PX * CL_D) / F, CL_HW = (CL_PH * PX * CL_D) / F;
const clip = (u: number, v: number): V2 => [CL_C[0] + (u - 0.5) * CL_WW, CL_C[1] + (v - 0.5) * CL_HW];
const Recorte: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), c = outC(lin(NOW, 344.0, 344.18)), hl = lin(NOW, 344.55, 344.85);
  const rot = (1 - c) * 18 - 2 + (NOW > 344.18 ? 2.5 * Math.exp(-(NOW - 344.18) / 0.12) * Math.sin((NOW - 344.18) * 40) : 0);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translateY(${-(1 - c) * h * 1.6}px) rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", inset: -w * 0.02, background: "#efe8d6", boxShadow: "0 6px 16px rgba(0,0,0,.45)" }} />
      <Img src={staticFile(`${DIR}arquivo/c6-sol-22jun.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      {/* marca-texto em «22 de junio» */}
      <div style={{ position: "absolute", left: (15 / 770) * w, top: (508 / 675) * h, width: ((300 - 15) / 770) * w * hl, height: (44 / 675) * h, background: "rgba(255,214,60,.5)", mixBlendMode: "multiply" }} />
      {/* etiqueta: de onde vem */}
      <div style={{ position: "absolute", left: w * 0.04, bottom: -h * 0.115, width: w * 0.92, height: h * 0.085, background: "#f4e6c0", border: `${w * 0.004}px solid #8d7445`,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.034, whiteSpace: "nowrap", color: "#2a2018",
        transform: "rotate(-1deg)" }}>DIARIO REAL · EL SOL (PHOENIX) · 22 JUN 1962</div>
      <div style={{ position: "absolute", left: w / 2 - w * 0.025, top: -w * 0.02, width: w * 0.05, height: w * 0.05, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)" }} />
    </div>
  );
};
const recorte: Layer = H((w, h) => <Recorte w={w} h={h} />, CL_C[0], CL_C[1], CL_D, CL_WW, CL_HW, { from: 343.95 });
// os três (foto viva com clipe: a margem à noite com um deles), pregados à direita do recorte, um por um no «los tres»
const Trio: React.FC<{ w: number; h: number; from: number; src: string; fx: number; fh: number; rot: number }> = ({ w, h, from, src, fx, fh, rot }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3);
  if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg) scale(${k})` }}>
      <div style={{ position: "absolute", left: -w * 0.06, top: -w * 0.06, right: -w * 0.06, bottom: -w * 0.16, background: "#f6f1e4", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0b1426" }}>
        <Img src={staticFile(`${DIR}cen-orilla-noche.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.3, top: -h * 0.41, width: w * 1.6, height: (w * 1.6) / 1.5 }} />
        <Img src={staticFile(`${DIR}${src}.png`)} maxRetries={10} style={{ position: "absolute", left: fx * w, top: 0.97 * h - fh * h + Math.sin(NOW * 2.6 + from) * h * 0.01, height: fh * h,
          transform: `rotate(${Math.sin(NOW * 2.6 + from) * 1.5}deg)`, transformOrigin: "50% 100%" }} />
      </div>
      <div style={{ position: "absolute", left: w / 2 - w * 0.05, top: -w * 0.1, width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)" }} />
    </div>
  );
};
const TRIO: [string, number, number, number, number][] = [["frank-remo", 0.32, 0.92, 347.91, 3], ["john-balsa", 0.25, 0.8, 348.12, -2], ["clarence-olha", 0.2, 0.74, 348.33, 2]];
const trio: Layer[] = TRIO.map(([src, fx, fh, from, rot], i) => { const p = Wp(1372, 118 + i * 92, CL_D - 0.005);
  return H((w, h) => <Trio w={w} h={h} from={from} src={src} fx={fx} fh={fh} rot={rot} />, p[0], p[1], CL_D - 0.005, (78 * PX * CL_D) / F, (58 * PX * CL_D) / F, { from }); });

const LAB_V: V2 = [10, -40], TQV: V2 = [TQ_C[0] + 20, -110];
const ZC = (Z: number) => CL_D - 10 / Z;
const CAM_M: Key[] = [
  KC(T_MAPA, 760, 760, 3.0), KC(324.7, 790, 700, 3.4, "io"),
  KC(HITS.remo, 845, 655, 4.8, "o"), KC(326.75, 848, 660, 5.0, "l"),
  KC(327.85, 885, 772, 4.6, "io"), KC(329.1, 888, 776, 4.7, "l"),
  KC(330.05, 330, 760, 4.2, "io"), KC(331.1, 325, 765, 4.3, "l"),
  KC(332.25, 1040, 700, 3.7, "io"), KC(333.35, 1125, 705, 5.6, "io"), KC(335.9, 1120, 707, 5.9, "l"),
  KC(336.55, 1047, 636, 11, "io"), KC(338.15, 1045, 637, 11.8, "l"),
  K(339.15, LAB_V, 1.9, 0, "io"), K(341.6, [LAB_V[0] + 6, LAB_V[1] - 5], 2.0, 0, "l"),
  K(342.2, TQV, 3.2, 0, "io"), K(HITS.hora, [TQV[0] - 6, TQV[1] - 6], 3.7, 0, "o"), K(T_M3, [TQV[0] - 7, TQV[1] - 7], 3.75, 0, "l"),
  K(343.65, [260, -60], 1.7, 0, "io"),
  K(344.45, clip(0.5, 0.62), ZC(2.4), 0, "io"),
  K(345.55, clip(0.5, 0.33), ZC(5.6), 0, "io"), K(347.6, clip(0.5, 0.4), ZC(5.4), 0, "l"),
  K(348.45, Wp(1262, 251, CL_D), ZC(2.2), 0, "io"), K(349.7, Wp(1266, 251, CL_D), ZC(2.25), 0, "l"), // recorte + os três inteiros, acima da legenda
  KC(350.35, 330, 980, 2.6, "io"),
  ...mergulho(350.35, T_MAR, cw(330, 980), zZ(2.6), FM_C, FM_D, FM_HP).slice(1),
];
const SIGN_LAB: V2 = unproj(CAM_M, 339.6, [1450, 140], 8.6);
const sinalLab: Layer = T("LABORATORIO DEL FBI", SIGN_LAB[0], SIGN_LAB[1], 8.6, 38, 338.6, SIGN, 0.45, 342.0);
const SIGN_DIA: V2 = unproj(CAM_M, 343.6, [520, 150], 8.4);
const sinalDia: Layer = T("22 DE JUNIO DE 1962", SIGN_DIA[0], SIGN_DIA[1], 8.4, 38, 343.25, SIGN, 0.45, 345.0);
const focoM = (t: number) => (t < 338.3 ? CH_D : t < 343.6 ? G_D : t < 349.8 ? CL_D : CH_D);
const mapaLayers: Layer[] = [FONTES, BG("cen-fbi-1962"), mapa, fotoMar, gLab1, gLab2, tanque, reloj, unaHora, aire, sinalLab, sinalDia, recorte, ...trio];
const sMapa: Shot = { a: T_MAPA, b: T_MAR, fade: 0, hits: [HITS.remo, HITS.hora], atmos: { poeira: 12, seed: 66 }, focus: focoM,
  layers: [...mapaLayers, hud(CAM_M, 8.9, (w, h) => <Cobre w={w} h={h} k={(t) => 1 - io(lin(t, 324.1, 324.5))} t0={323.82} seed={3} {...ESPUMA} />, { to: 324.55 })], cam: CAM_M };

// ---------------------------------------------------------------------------------------------------------------------
// D · o mar aberto, 17/07/1962 (T_MAR → FIM6). O cargueiro (peça solta, segue andando) e «NOREFJELL»; IMPACTO no
// «noruego»; a fumaça cobre a lente → no convés, o marinheiro de binóculo; pelo binóculo, um vulto pequeno e longe
// («PANTALÓN CASI BLANCO»); de volta ao convés: a amostra de tecido azul desbota com sal e sol; o marinheiro fala; o
// navio segue (o vulto fica para trás); a página do relatório do FBI entra e a câmera mergulha nela: vira a mesa do arquivo.
// ---------------------------------------------------------------------------------------------------------------------
const MAR = (nitida: boolean): Layer[] => [
  { src: "prof/cen-mar-abierto-p0.png", x: 0, y: 0, h: 1400, d: 40, cover: 1536 / 1024 },
  { src: "c6-mar-p2.png", x: 0, y: 0, h: 1400, d: 40 },
  { src: "prof/cen-mar-abierto-p3.png", x: 0, y: 0, h: 1400, d: 9.16 },
  { src: "prof/cen-mar-abierto-p4.png", x: 0, y: 0, h: 1400, d: 6.0 },
].map((l) => (nitida ? { ...l, sharp: true } : l));
const navio: Layer = O("c6-cargueiro", SHIP_P[0], SHIP_P[1], SHIP_D, SHIP_HW, { mv: (t) => ({ dx: naviox(t) * PX }) });
const humo: Layer = H((w, h) => <Vivo f={(NOW) => <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
  <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${w / 1536})`, transformOrigin: "0 0" }}><Humo NOW={NOW} /></div></div>} />,
  0, 0, SHIP_D - 0.02, (1536 * PX * (SHIP_D - 0.02)) / F, (1024 * PX * (SHIP_D - 0.02)) / F);
const CAM_MAR: Key[] = [K(T_MAR, [0, 0], 0, 0), K(HITS.noruego + 0.45, [380, -330], 9.5, 0, "o"), K(T_DECK, [400, -340], 10.2, 0, "l")];
const NOR_P: V2 = unproj(CAM_MAR, 351.9, [660, 300], 30);
const norefjell: Layer = rotulo("NOREFJELL", NOR_P, unproj(CAM_MAR, 351.9, [1000, 450], 30), 30, (52 * (30 - 9.5)) / 30, 351.45, T_DECK);
const DIA_MAR: V2 = unproj(CAM_MAR, 351.75, [470, 160], 25);
const sinalMar: Layer = T("17 DE JULIO DE 1962", DIA_MAR[0], DIA_MAR[1], 25, (38 * (25 - 7)) / 25, 351.45, SIGN, 0.45, T_DECK);
const sMar1: Shot = { a: T_MAR, b: T_DECK, fade: 0, hits: [HITS.noruego], focus: 40,
  layers: [FONTES, ...MAR(true), navio, humo, sinalMar, norefjell,
    hud(CAM_MAR, 12.5, (w, h) => <Cobre w={w} h={h} k={(t) => io(lin(t, 352.12, 352.4))} t0={352.05} seed={8} teto={0.72} {...FUMO} />, { from: 352.1 })],
  cam: CAM_MAR };

// o vulto: pequeno, pálido, longe, sem detalhe
const VU_D = 39.9, VU_P: V2 = Wp(560, 520, VU_D), VU_WW = (40 * PX * VU_D) / F, VU_HW = (18 * PX * VU_D) / F;
const Vulto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), b = Math.sin(NOW * 2.1) * h * 0.08;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1].map((i) => { const a = ((NOW * 0.5 + i * 0.5) % 1); return <div key={i} style={{ position: "absolute", left: w * (0.5 - 0.3 - 0.2 * a), top: h * (0.5 - 0.12 - 0.1 * a),
        width: w * (0.6 + 0.4 * a), height: h * (0.24 + 0.2 * a), borderRadius: "50%", border: `${Math.max(1, h * 0.03)}px solid rgba(230,238,245,${0.5 * (1 - a)})` }} />; })}
      <div style={{ position: "absolute", left: w * 0.3, top: h * 0.43 + b, width: w * 0.42, height: h * 0.16, borderRadius: "50%", background: "linear-gradient(90deg, #6d655c 0 18%, #d8d2c6 30%, #e6e1d6 100%)", opacity: 0.92 }} />
    </div>
  );
};
const vultoMv = (t: number): Mv => ({ dx: -Math.pow(lin(t, 358.85, 360.3), 1.3) * 420, o: 1 - lin(t, 359.7, 360.15) });
const vulto: Layer = H((w, h) => <Vulto w={w} h={h} />, VU_P[0], VU_P[1], VU_D, VU_WW, VU_HW, { mv: vultoMv });
// o binóculo: tela preta com dois círculos de raio R (px de tela)
const Binoculo: React.FC<{ w: number; h: number; r: (t: number) => number; id: string }> = ({ w, h, r, id }) => {
  const NOW = useNow(), R = r(NOW);
  if (R > 1400) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}><rect width={w} height={h} fill="#fff" />
          <circle cx={w / 2 - 300} cy={h / 2} r={Math.max(0, R)} fill="#000" /><circle cx={w / 2 + 300} cy={h / 2} r={Math.max(0, R)} fill="#000" /></mask>
        <radialGradient id={id + "v"}><stop offset="0.82" stopColor="rgba(0,0,0,0)" /><stop offset="1" stopColor="rgba(0,0,0,.65)" /></radialGradient>
      </defs>
      <rect width={w} height={h} fill="#060606" mask={`url(#${id})`} />
      {R > 1 && R < 600 ? <><circle cx={w / 2 - 300} cy={h / 2} r={R} fill={`url(#${id}v)`} /><circle cx={w / 2 + 300} cy={h / 2} r={R} fill={`url(#${id}v)`} /></> : null}
    </svg>
  );
};
// d: à frente de tudo o que o binóculo cobre e atrás da câmera (convés: z ≤ 0,5 → 2,0; binóculo: z ≤ 27 → 28,5)
const binoculo = (cam: Key[], d: number, r: (t: number) => number, id: string, extra: Partial<Layer> = {}): Layer =>
  hud(cam, d, (w, h) => <div style={{ width: w, height: h, position: "relative" }}><Binoculo w={w} h={h} r={r} id={id} /></div>, extra);
// o convés: amurada de aço com corrimão (na frente), o marinheiro atrás dela
const Borda: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.12, bottom: 0, background: "linear-gradient(#80402c, #5b2a1f 35%, #3a1c15)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.12, height: h * 0.05, background: "linear-gradient(90deg, rgba(255,170,100,.5), rgba(255,170,100,.08))" }} />
    {Array.from({ length: 44 }, (_, i) => <div key={i} style={{ position: "absolute", left: (w * (i + 0.5)) / 44, top: h * 0.24, width: h * 0.028, height: h * 0.028, borderRadius: "50%",
      background: "#2a130d", boxShadow: "1px 1px 0 rgba(255,200,160,.35)" }} />)}
    {Array.from({ length: 9 }, (_, i) => <div key={"s" + i} style={{ position: "absolute", left: (w * (i + 0.5)) / 9, top: h * 0.03, width: w * 0.008, height: h * 0.1, background: "linear-gradient(90deg, #4a4540, #9a938a, #3c3732)" }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.065, borderRadius: h * 0.03, background: "linear-gradient(#f0e6d6, #a39b8f 50%, #4c4741)" }} />
  </div>
);
const BO_D = 4.0, BO_WW = 1300, BO_HW = 240, BO_TOP = 72;
const borda: Layer = H((w, h) => <Borda w={w} h={h} />, 0, BO_TOP + BO_HW / 2, BO_D, BO_WW, BO_HW);
// rastro de espuma do navio na água (anda para trás: o navio está andando)
const Esteira: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>{Array.from({ length: 12 }, (_, i) => {
    const x = (((r01(i, 1) * w - NOW * w * 0.09) % w) + w) % w, y = h * (0.15 + 0.75 * r01(i, 2));
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: w * (0.06 + 0.08 * r01(i, 3)), height: h * 0.035, borderRadius: "50%", background: "rgba(235,242,248,.42)", filter: `blur(${h * 0.01}px)` }} />;
  })}</div>;
};
const esteira: Layer = H((w, h) => <Esteira w={w} h={h} />, 0, 40, 5.6, 900, 160);
const MA_D = 4.6, MA_HW = 409, MA_X = 193, MA_YF = 280.6;
const marinero: Layer = Pg("c6-marinero", MA_X, MA_YF, MA_D, MA_HW, { life: 0.3, to: T_DECK2 + 0.05 });
const marineroHabla: Layer = Pg("c6-marinero-habla", MA_X, MA_YF, MA_D, MA_HW, { life: 0.6, from: T_DECK2 });
// a amostra de tecido azul de preso que desbota com sal e sol
const mistura = (a: number[], b: number[], u: number) => a.map((v, i) => Math.round(v + (b[i] - v) * u));
const Muestra: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 355.4, 0.3), u = io(lin(NOW, 356.9, 357.7)), [r, g, b] = mistura([58, 98, 150], [228, 231, 226], u);
  const C = "rgba(250,248,240,.93)";
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", left: w * 0.18, top: h * 0.2, width: w * 0.5, height: h * 0.5, transform: "rotate(-4deg)",
        clipPath: "polygon(0% 4%, 8% 0%, 20% 3%, 33% 0%, 47% 4%, 60% 1%, 74% 3%, 88% 0%, 100% 5%, 97% 22%, 100% 40%, 96% 58%, 100% 77%, 97% 100%, 82% 96%, 66% 100%, 50% 97%, 34% 100%, 18% 96%, 3% 100%, 0% 80%, 4% 60%, 0% 41%, 3% 20%)",
        background: `repeating-linear-gradient(45deg, rgba(255,255,255,.13) 0 3px, rgba(0,0,0,0) 3px 7px), repeating-linear-gradient(-45deg, rgba(0,0,0,.12) 0 3px, rgba(0,0,0,0) 3px 7px), rgb(${r},${g},${b})` }} />
      {/* sal: cristais de giz que caem sobre o pano */}
      {NOW >= 356.93 ? Array.from({ length: 14 }, (_, i) => { const t0 = 356.93 + i * 0.03, q = clamp((NOW - t0) / 0.35);
        return <div key={i} style={{ position: "absolute", left: w * (0.2 + 0.45 * r01(i, 9)), top: h * (0.08 + 0.5 * q * (0.5 + r01(i, 10))), width: w * 0.018, height: w * 0.018, background: C, transform: `rotate(${i * 23}deg)`, opacity: NOW < t0 ? 0 : 1 }} />; }) : null}
      {/* sol de giz */}
      {NOW >= 357.28 ? <svg viewBox="-60 -60 120 120" style={{ position: "absolute", left: w * 0.68, top: -h * 0.02, width: w * 0.26, height: w * 0.26, transform: `scale(${pop(NOW, 357.28)}) rotate(${(NOW - 357.28) * 30}deg)`, overflow: "visible" }}>
        <circle r={22} fill="none" stroke="#ffd84a" strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return <line key={i} x1={32 * Math.cos(a)} y1={32 * Math.sin(a)} x2={48 * Math.cos(a)} y2={48 * Math.sin(a)} stroke="#ffd84a" strokeWidth={6} strokeLinecap="round" />; })}
      </svg> : null}
      {[["SAL", 356.93, 0.1, 0.12], ["SOL", 357.28, 0.8, 0.36]].map(([t, at, x, y]) => NOW >= (at as number) ? (
        <div key={t as string} style={{ position: "absolute", left: w * (x as number), top: h * (y as number), transform: `translate(-50%, -50%) scale(${pop(NOW, at as number)})`, fontFamily: "Baloo",
          fontSize: h * 0.11, color: C, textShadow: "0 0 8px rgba(0,0,0,.6)" }}>{t as string}</div>) : null)}
      <div style={{ position: "absolute", left: w * 0.43, top: h * 0.86, transform: `translate(-50%, -50%) scale(${pop(NOW, 355.88)})`, fontFamily: "Baloo", fontSize: h * 0.11, whiteSpace: "nowrap",
        color: NOW < 357.5 ? "#9cc8ff" : "#fff", WebkitTextStroke: `${h * 0.016}px #000`, paintOrder: "stroke fill" }}>{NOW < 357.5 ? "AZUL DE PRESO" : "→ CASI BLANCO"}</div>
    </div>
  );
};
const CAM_DECK_BASE: Key[] = [
  K(T_DECK, [40, 0], 0, 0), K(T_BIN, [90, -10], 0.5, 0, "io"),
  K(T_DECK2, [-40, 0], 0.1, 0, "l"), K(356.1, [60, -40], 0.6, 0, "io"), K(357.4, [55, -45], 0.7, 0, "l"), // amostra à esquerda, o marinheiro no terço direito
  K(358.15, [95, -40], 1.1, 0, "io"), K(358.85, [98, -42], 1.15, 0, "l"), // x ≤ 100: a fatia do meio (9,16) e o céu (40) não mostram a borda
  K(359.5, [-20, 0], 0.3, 0, "io"),
];
// a página do relatório do FBI (Norefjell) que entra voando no fim; é o portal: por baixo do texto, a mesa do arquivo
const PG_D = 3.0, PG_HP = 480, PG_T = 359.55;
const PG_C: V2 = unproj(CAM_DECK_BASE, PG_T, [900, 470], PG_D);
const CAM_DECK: Key[] = [...CAM_DECK_BASE, K(PG_T, [-20, 0], 0.32, 0, "l"), ...mergulho(PG_T, FIM6, [-20, 0], 0.32, PG_C, PG_D, PG_HP).slice(1)];
const CAM_BIN: Key[] = [K(T_BIN, [VU_P[0] - 120, VU_P[1] - 30], 26.0, 0), K(T_DECK2, [VU_P[0] - 10, VU_P[1] - 5], 27.0, 0, "io")];
const Hoja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), hl = lin(NOW, 359.3, 359.6), doc = 1 - io(lin(NOW, 360.05, 360.4));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, boxShadow: "0 10px 26px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img src={staticFile(`${DIR}cen-archivo-mesa.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
        <div style={{ position: "absolute", inset: 0, opacity: doc }}>
          <Img src={staticFile(`${DIR}arquivo/c6-d09-pagina.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
          <div style={{ position: "absolute", left: (44 / 1536) * w, top: (516 / 1024) * h, width: ((1470 / 1536) * w) * hl, height: (42 / 1024) * h, background: "rgba(255,214,60,.55)", mixBlendMode: "multiply" }} />
          <div style={{ position: "absolute", right: w * 0.02, top: h * 0.015, padding: `${h * 0.008}px ${w * 0.012}px`, background: "#f4e6c0", border: `${w * 0.002}px solid #8d7445`,
            fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.03, color: "#2a2018" }}>DOCUMENTO REAL · FBI, 1962</div>
        </div>
      </div>
    </div>
  );
};
const hoja: Layer = portalL((w, h) => <Hoja w={w} h={h} />, PG_C[0], PG_C[1], PG_D, PG_HP, { from: 359.0,
  mv: (t) => ({ dx: (1 - outC(lin(t, 359.05, 359.45))) * 1700, rot: 7 * (1 - io(lin(t, 359.05, 359.6))) }) });
const MU_D = 5.0, MU_T = 356.8, MU_Z = camAt(CAM_DECK, MU_T)[3];
const MU_C: V2 = unproj(CAM_DECK, MU_T, [600, 390], MU_D);
const muestra: Layer = H((w, h) => <Muestra w={w} h={h} />, MU_C[0], MU_C[1], MU_D, (640 * (MU_D - MU_Z)) / F, (480 * (MU_D - MU_Z)) / F, { from: 355.35, to: 358.9,
  mv: (t) => ({ o: 1 - lin(t, 358.55, 358.85) }) });
const deckLayers = (): Layer[] => [FONTES, ...MAR(false), vulto, esteira, borda];
// o binóculo é o ponto de vista dele: corta do convés para o mar, a máscara fecha sobre o mar até o raio da lente (R_BIN),
// e no fim abre de novo ainda sobre o mar; só então volta o convés (sem máscara)
const R_BIN = 410, rBin = (t: number) => (t < 354.5 ? 1500 - (1500 - R_BIN) * io(lin(t, T_BIN, T_BIN + 0.25)) : R_BIN + (1500 - R_BIN) * io(lin(t, 354.95, T_DECK2)));
const sDeck1: Shot = { a: T_DECK, b: T_BIN, fade: 0, focus: MA_D,
  layers: [...deckLayers(), marinero,
    hud(CAM_DECK, 3.0, (w, h) => <Cobre w={w} h={h} k={(t) => 1 - io(lin(t, T_DECK, 352.62))} t0={352.05} seed={8} teto={0.72} {...FUMO} />, { to: 352.65 })],
  cam: CAM_DECK };
const BIN_LBL: V2 = unproj(CAM_BIN, 354.3, [960, 330], 39.0);
const sBin: Shot = { a: T_BIN, b: T_DECK2, fade: 0, focus: VU_D,
  layers: [FONTES, ...MAR(false), vulto,
    rotulo("PANTALÓN CASI BLANCO", BIN_LBL, [VU_P[0], VU_P[1] - VU_HW * 0.05], 39.0, (46 * (39 - 26.5)) / 39, 353.87, T_DECK2),
    binoculo(CAM_BIN, 28.5, rBin, "c6bin2")],
  cam: CAM_BIN };
const focoDeck = (t: number) => (t < 355.9 ? 9.16 : t < 357.6 ? MU_D : t < 358.9 ? MA_D : t < PG_T ? 9.16 : PG_D);
const sDeck2: Shot = { a: T_DECK2, b: FIM6, fade: 0, focus: focoDeck,
  layers: [...deckLayers(), marineroHabla, muestra, hoja],
  cam: CAM_DECK };

export const SHOTS: Shot[] = [sCorr0, sCorr1, sIlha, sMapa, sMar1, sDeck1, sBin, sDeck2];

// Provas reais (public/edt/ecr2/arquivo/, licenças em D/arquivo/LICENCAS.md): canto de cima à direita livre nesses intervalos
export const CARDS: Card[] = [
  { src: "c6-d04-guardia", a: 316.3, b: 319.25, w: 700, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "El guardia de las 7:20: «O tenemos un muerto o un muñeco en el bloque»", rot: -2 },
  { src: "c6-remo-fbi", a: 325.25, b: 327.0, w: 430, titulo: "FOTO REAL · FBI, 1962", sub: "Remo hecho en la cárcel; uno igual apareció en la isla Ángel", rot: 2 },
  { src: "c6-chaleco-fbi", a: 327.35, b: 331.2, w: 500, titulo: "FOTO REAL · FBI, 1962", sub: "Chaleco hecho con impermeables", rot: -2 },
  { src: "c6-d09-marinero", a: 355.3, b: 358.75, w: 760, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "Un marinero del Norefjell: el azul de preso «se vuelve casi blanco» con sal y sol", rot: 1 },
];
