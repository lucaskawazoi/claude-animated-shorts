import "./medidas";
// Capítulo 5 do ECR2 «Alcatraz, 1962» (263,78 → 312,99 s, «la noche»). Uma câmera só, dez lugares:
// a cela do West (vazia, «11 DE JUNIO DE 1962», relógio a giz 21:22) → ele espera na grade; Clarence bate, a câmera passa pela
// grade → o corredor dos canos: Clarence bate e aponta para cima, janela redonda com a lua sobre o teto aberto (IMPACTO
// «luna»), cartão do depoimento do West → mergulho na grade do lado do corredor → West empurra a grade, «CEMENTO», não cede;
// 21:30 ele mergulha na cama → apagam-se as luzes (corte seco), o guarda passa com a lanterna na cabeça do West, «OK»; 21:37
// mergulho na grade → Morris faz «shh» e some no escuro; IMPACTO «Ninguno»: o corredor vazio, os olhos do West na grade, o
// relógio corre → no escuro do fundo, a janela para o teto → os três saem do exaustor e correm (cartão da foto do exaustor) → clarão → a
// margem: descem pelo cano, pulam a cerca, chegam às pedras, enchem a balsa, IMPACTO «agua» → fusão para a cela à 1:45: West
// empurra e a grade ESTOURA (IMPACTO), «OINK» no travesseiro (cartão do depoimento), ele entra no buraco (janela para o teto) → o teto: West sozinho
// (IMPACTO «nadie»), o contorno da balsa que não está mais → volta pelo exaustor (janela para a cela) → a cela → a câmera recua pela porta da cela
// (as barras se fecham) e a cela vira o portão do fundo do corredor ao amanhecer (o cap. 6 abre ali, em [0, 0], vazio).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, CHALK, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, Pg, H, useNow, lin, SIGN, portalL, nitido, vida } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as do cap. 0, sem o mapa de tempo: este capítulo já foi montado na voz do filme)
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
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
// pulsos curtos (batidas): 0 → 1 → 0 em dur segundos a partir de cada instante
const golpes = (t: number, ts: number[], dur = 0.1) => { const s = ts.find((s0) => t >= s0 && t < s0 + dur); return s === undefined ? 0 : Math.sin(((t - s) / dur) * Math.PI); };

const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro de um componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// noite: com as luzes do bloco acesas (21h22–21h30: o TONE_NOITE do cap. 4, cujo espelho do periscópio mostra esta cela
// com ele, e é o primeiro quadro deste capítulo) e apagadas (depois das 21h30, mais escuro)
const NOCHE1 = "brightness(.66) saturate(.7) contrast(1.1) hue-rotate(6deg)";
const NOCHE2 = "brightness(.46) saturate(.62) contrast(1.12) hue-rotate(8deg)";

// altura hp (px da pintura) → altura em mundo na profundidade d; figura de pé com os pés no ponto (px, py) da pintura
const hwp = (hp: number, d: number) => (hp * PX * d) / F;
const fig = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => { const p = Wp(px, py, d); return Pg(src, p[0], p[1], d, hwp(hp, d), extra); };
// caixa HTML com centro (px, py) e tamanho (wp × hp) em px da pintura, na profundidade d
const caixa = (render: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}): Layer => {
  const p = Wp(px, py, d);
  return H(render, p[0], p[1], d, hwp(wp, d), hwp(hp, d), extra);
};
// deslocamento em px da pintura de uma camada na profundidade d
const deslP = (d: number, x: number, y: number) => desl(d, hwp(x, d), hwp(y, d));
// figura que anda por pontos da pintura em profundidades diferentes ([t, px, py, d]), desenhada numa camada de profundidade D
// (como a cabeça que rola no cap. 0): na tela fica onde estaria e no tamanho que teria naquela profundidade
const viaja = (cam: Key[], D: number, ks: number[][], e: (p: number) => number = (p) => p) => {
  const P0 = Wp(ks[0][1], ks[0][2], D);
  return (t: number): Mv => {
    const [px, py, dp] = kf(t, ks, e), c = camAt(cam, t);
    const s = unproj(cam, t, proj(cam, t, Wp(px, py, dp), dp), D);
    return { ...desl(D, s[0] - P0[0], s[1] - P0[1]), s: (D - c[3]) / (dp - c[3]) };
  };
};
// mergulho ao contrário: a câmera sai de dentro do portal (que enche o quadro em a) e recua até [de, z0] em b
const volta = (a: number, b: number, de: V2, z0: number, alvo: V2, d: number, hp: number): Key[] =>
  mergulho(a, b, de, z0, alvo, d, hp).map((k) => [a + b - k[0], k[1], k[2], k[3], 0, "l"] as Key).reverse();

// ---------------------------------------------------------------------------------------------------------------------
// tempos: cortes no quadro exato; impactos no começo exato da palavra (palavras-filme.json)
// ---------------------------------------------------------------------------------------------------------------------
const A5 = 263.78, B5 = 312.99;
const C1 = 269.2, C2 = 272.9, C3 = fr(8243), C4 = fr(8401), C5 = 285.3, C5b = 286.3, C6 = 291.9, C7 = 294.4, C7b = 300.8,
  C8 = fr(9044), C9 = 307.9, C10 = fr(9329), C11 = 312.1;
const HITS = { luna: 271.868, ninguno: 289.05, agua: 300.487, rompio: 304.144, nadie: 308.591 };

// ---------------------------------------------------------------------------------------------------------------------
// peças
// ---------------------------------------------------------------------------------------------------------------------
const Porta: React.FC<{ w: number; h: number; bg: string; filtro?: string; dentro?: React.ReactNode; raio?: number }> = ({ w, h, bg, filtro, dentro, raio }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro, borderRadius: raio ? raio * h : undefined }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
      {dentro}
    </div>
  </div>
);
// figura em px da pintura dentro de um portal, com a mesma sombra que o motor desenha sob quem está de pé
const FigD: React.FC<{ src: string; px: number; py: number; hp: number; flip?: boolean }> = ({ src, px, py, hp, flip }) => {
  const w = hp * asp(src);
  return (
    <>
      <div style={{ position: "absolute", left: px - hp * 0.21, top: py - hp * 0.03, width: hp * 0.42, height: hp * 0.05, background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
      <Img src={staticFile(`${DIR}${src}.png`)} maxRetries={10} style={{ position: "absolute", left: px - w / 2, top: py - hp, width: w, height: hp, transform: flip ? "scaleX(-1)" : undefined }} />
    </>
  );
};
const ObjD: React.FC<{ src: string; px: number; py: number; hp: number; rot?: number }> = ({ src, px, py, hp, rot = 0 }) => {
  const w = hp * asp(src);
  return <Img src={staticFile(`${DIR}${src}.png`)} maxRetries={10} style={{ position: "absolute", left: px - w / 2, top: py - hp / 2, width: w, height: hp, transform: `rotate(${rot}deg)` }} />;
};

// a grade de ventilação da cela do West (papelão pintado por cima da grade de verdade) e, atrás dela, o buraco
const VENT_D = 39.9, VENT_HP = 125, REJ_W = 150, REJ_H = 94;
const VENT: V2 = Wp(740, 554, VENT_D);
const Rejilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${h * 0.13}px solid #575c5e`, borderRadius: h * 0.05,
    background: "repeating-linear-gradient(45deg, #121516 0 3px, rgba(74,80,84,.95) 3px 7px), repeating-linear-gradient(-45deg, #121516 0 3px, rgba(60,66,70,.9) 3px 7px)",
    boxShadow: "inset 0 0 8px rgba(0,0,0,.85), 0 2px 4px rgba(0,0,0,.5)" }} />
);
const rejilla = (mv?: (t: number) => Mv, extra: Partial<Layer> = {}): Layer => caixa((w, h) => <Rejilla w={w} h={h} />, 740, 554, VENT_D - 0.05, REJ_W, REJ_H, { mv, ...extra });
const rejillaDentro = <div style={{ position: "absolute", left: 740 - REJ_W / 2, top: 554 - REJ_H / 2 }}><Rejilla w={REJ_W} h={REJ_H} /></div>;
const Hueco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: `${h * 0.22}px ${h * 0.36}px ${h * 0.26}px ${h * 0.3}px`,
    background: "radial-gradient(ellipse at 50% 50%, #000 55%, #0b0b0a 78%, #34332f)" }} />
);
const HUECO_D = 39.88;
const hueco = (extra: Partial<Layer> = {}): Layer => caixa((w, h) => <Hueco w={w} h={h} />, 740, 554, HUECO_D, REJ_W, REJ_H, extra);
const huecoDentro = <div style={{ position: "absolute", left: 740 - REJ_W / 2, top: 554 - REJ_H / 2 }}><Hueco w={REJ_W} h={REJ_H} /></div>;

// cela do West (cen-cela-1962, sem espelhar): catre à esquerda, grade no meio da parede do fundo; a fatia da frente (os
// batentes da porta) a 14,7 como no cap. 0
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const cela = (sharp: boolean): Layer[] => (sharp ? nitido(BGP("prof/cen-cela-1962", DS_CELA)) : BGP("prof/cen-cela-1962", DS_CELA));
const W_D = 33.0, W_HP = 300;     // West ajoelhado/sentado junto da grade (o Frank do cap. 0 tinha 320)
const W_ESP: V2 = [905, 745], W_EMP: V2 = [906, 701];
// a cabeça (do West às 21h30, do Oink à 1h45) no travesseiro e a ponta do cobertor por cima do pescoço
const CAB: V2 = [515, 392], CAB_D = 33.05, CAB_HP = 95, OINK_HP = 86, OINK_ROT = -8;
const Cobertor: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.1, width: w, height: h * 0.9, borderRadius: `${w * 0.5}px ${w * 0.2}px ${w * 0.1}px ${w * 0.6}px`,
      background: "radial-gradient(ellipse at 40% 30%, #4b4d54, #383a40 55%, #2a2c31)", boxShadow: "0 -3px 6px rgba(0,0,0,.4)" }} />
    <div style={{ position: "absolute", left: w * 0.08, top: h * 0.2, width: w * 0.8, height: h * 0.5, opacity: 0.35,
      background: "repeating-linear-gradient(100deg, rgba(255,255,255,.18) 0 2px, rgba(0,0,0,0) 2px 7px)", borderRadius: w * 0.3 }} />
  </div>
);
const COB: V2 = [507, 441], COB_W = 150, COB_H = 56;
const cobertor = (extra: Partial<Layer> = {}): Layer => caixa((w, h) => <Cobertor w={w} h={h} />, COB[0], COB[1], 33.0, COB_W, COB_H, { sharp: true, ...extra });
const cobertorDentro = <div style={{ position: "absolute", left: COB[0] - COB_W / 2, top: COB[1] - COB_H / 2 }}><Cobertor w={COB_W} h={COB_H} /></div>;
const oink = (extra: Partial<Layer> = {}): Layer => { const p = Wp(CAB[0], CAB[1], CAB_D); return O("c5-oink", p[0], p[1], CAB_D, hwp(OINK_HP, CAB_D), { sharp: true, ...extra }); };

// relógio a giz (minutos desde a meia-noite → ponteiros e «HH:MM» embaixo)
const Reloj: React.FC<{ w: number; h: number; m: (t: number) => number; a: number }> = ({ w, h, m, a }) => {
  const NOW = useNow(), mm = m(NOW), k = pop(NOW, a, 0.3);
  const R = w * 0.4, cx = w / 2, cy = w * 0.46, c = "rgba(250,248,240,.95)";
  const ang = (g: number, r: number): V2 => [cx + r * Math.sin((g * Math.PI) / 180), cy - r * Math.cos((g * Math.PI) / 180)];
  const [mx, my] = ang((mm % 60) * 6, R * 0.8), [hx, hy] = ang(((mm / 60) % 12) * 30, R * 0.5);
  const dd = (n: number) => String(n).padStart(2, "0");
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <circle cx={cx} cy={cy} r={R} fill="rgba(12,14,16,.35)" stroke={c} strokeWidth={w * 0.04} />
        {Array.from({ length: 12 }, (_, i) => { const [x0, y0] = ang(i * 30, R * 0.8), [x1, y1] = ang(i * 30, R * 0.94);
          return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={w * 0.028} strokeLinecap="round" />; })}
        <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={c} strokeWidth={w * 0.055} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={mx} y2={my} stroke={c} strokeWidth={w * 0.035} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={w * 0.035} fill={c} />
      </svg>
      <div style={{ position: "absolute", left: -w * 0.2, top: w * 0.9, width: w * 1.4, textAlign: "center", fontFamily: "Baloo", fontSize: w * 0.32, lineHeight: 1,
        color: "#fff", WebkitTextStroke: `${w * 0.05}px rgba(0,0,0,.8)`, paintOrder: "stroke fill" }}>{dd(Math.floor(mm / 60) % 24)}:{dd(Math.floor(mm % 60))}</div>
    </div>
  );
};
const RW = 92;
const reloj = (px: number, py: number, d: number, m: (t: number) => number, a: number, extra: Partial<Layer> = {}): Layer =>
  caixa((w, h) => <Reloj w={w} h={h} m={m} a={a} />, px, py, d, RW, RW * 1.3, { from: a, ...extra });
const minutos = (ks: number[][]) => (t: number) => kf(t, ks, io)[0];
const RELOJ_CELA: [number, number, number] = [580, 300, 39.5]; // na parede do fundo, à esquerda da pia, acima do travesseiro

// rótulo que aponta para um ponto (o do cap. 0)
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
const rotulo = (txt: string, p: V2, alvo: V2, d: number, hp: number, from: number, to: number, cor?: string): Layer => {
  const w = hp * (txt.length * 0.56 + 0.8);
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={((alvo[0] - p[0]) * F) / d} ay={((alvo[1] - p[1]) * F) / d} cor={cor} />,
    p[0], p[1], d, (w * d) / F, (hp * d) / F, { from, to });
};
// rótulo posto num ponto de tela s com a câmera de t, seta até o ponto de mundo alvo (na profundidade alvoD); hs = altura na tela
const rotuloTela = (txt: string, cam: Key[], t: number, s: V2, alvo: V2, alvoD: number, d: number, hs: number, from: number, to: number, cor?: string): Layer => {
  const z = camAt(cam, t)[3];
  return rotulo(txt, unproj(cam, t, s, d), unproj(cam, t, proj(cam, t, alvo, alvoD), d), d, (hs * (d - z)) / d, from, to, cor);
};
// texto posto num ponto de tela s com a câmera de t (hs = altura da letra na tela)
const textoTela = (txt: string, cam: Key[], t: number, s: V2, d: number, hs: number, from: number, style: React.CSSProperties, write = 0, to?: number): Layer => {
  const z = camAt(cam, t)[3], p = unproj(cam, t, s, d);
  return T(txt, p[0], p[1], d, (hs * (d - z)) / d, from, style, write, to);
};
const GIZ: React.CSSProperties = { ...CHALK, WebkitTextStroke: "6px rgba(0,0,0,.75)", paintOrder: "stroke fill" };

// camada presa à câmera (cobre a tela qualquer que seja a câmera); d tem de ficar à frente do resto e atrás da câmera
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const Tela: React.FC<{ w: number; h: number; cor: string; o: (t: number) => number }> = ({ w, h, cor, o }) => {
  const a = o(useNow());
  return a <= 0.001 ? null : <div style={{ width: w, height: h, background: cor, opacity: Math.min(1, a) }} />;
};
// passagem de um lugar para o outro sem tela vazia: no fundo do escuro para onde a câmera mergulha há uma janela de cantos
// redondos com o primeiro quadro do plano seguinte (a pintura em [0, 0]); ela enche o quadro no corte
const janela = (bg: string, alvo: V2, d: number, hp: number, o: (t: number) => number, filtro?: string, dentro?: React.ReactNode): Layer =>
  portalL((w, h) => <Porta w={w} h={h} bg={bg} filtro={filtro} dentro={dentro} raio={0.25} />, alvo[0], alvo[1], d, hp, { mv: (t) => ({ o: o(t) }) });
// a janela vai mais clara (dentro do escuro ela tem de se ler) e o plano seguinte começa com o mesmo brilho por uma camada
// preta que se abre em 0,35 s; k = 1 − brilho da janela depois do tom do plano (corte seco, sem fusão: a fusão mostrava a
// janela ainda menor que o quadro por cima do plano novo, imagem dupla)
const CLARA1 = "brightness(1.3) saturate(1.4)", K1 = 1 - 0.66 * 1.3; // dentro do NOCHE1
const CLARA2 = "brightness(1.6) saturate(1.6)", K2 = 1 - 0.46 * 1.6; // dentro do NOCHE2
const abre = (cam: Key[], a: number, k: number): Layer => hud(cam, 5.8, (w, h) => <Tela w={w} h={h} cor="#000" o={(t) => k * (1 - lin(t, a, a + 0.35))} />, { to: a + 0.36 });

// ---------------------------------------------------------------------------------------------------------------------
// A · a cela, 21h22 (A5 → C1). Abre vazia e parada, já no tom de noite (o cap. 4 mergulha nesta pintura pelo espelho do
// periscópio); letreiro «11 DE JUNIO DE 1962»; West chega arrastando-se e senta junto da grade; relógio 21:22;
// Clarence bate do outro lado (a grade treme, «TOC TOC»), West encosta o ouvido; a câmera passa pela grade.
// ---------------------------------------------------------------------------------------------------------------------
const V1: V2 = Wp(860, 470, W_D), V1c: V2 = Wp(845, 520, W_D);
const CAM1: Key[] = [
  K(A5, [0, 0], 0), K(264.1, [0, 0], 0, 0, "l"),
  K(265.6, V1, 6, 0, "io"), K(266.4, [V1[0] + 15, V1[1] + 10], 6.4, 0, "l"),
  K(267.3, V1c, 11.5, 0, "io"), K(268.7, [V1c[0] + 5, V1c[1]], 11.9, 0, "l"),
  ...mergulho(268.7, C1, [V1c[0] + 5, V1c[1]], 11.9, VENT, VENT_D, VENT_HP).slice(1),
];
const TOCS = [268.36, 268.55, 268.74];
const westS1: Layer = fig("c5-allen-espera", W_ESP[0], W_ESP[1], W_D, W_HP, { flip: true, life: 0.5, from: 264.15, swap: [[268.3, "c5-allen-escucha.png"]],
  mv: (t) => deslP(W_D, 380 * (1 - outC(lin(t, 264.15, 264.75))), -passo(t, 264.15, 264.75, 14)) });
// do outro lado da grade: o corredor dos canos com o Clarence batendo (é o primeiro quadro do plano B)
const CL_D = 20.4, CL_HP = 270;
const CL_P: V2 = [930, 808];
const corredorClarence = <FigD src="c5-clarence-golpea" px={CL_P[0]} py={CL_P[1]} hp={CL_HP} flip />;
const s1Layers: Layer[] = [FONTES, ...cela(true),
  T("11 DE JUNIO DE 1962", Wp(768, 285, 39.6)[0], Wp(768, 285, 39.6)[1], 39.6, 46, 263.95, SIGN, 0.45, 266.3),
  reloj(RELOJ_CELA[0], RELOJ_CELA[1], RELOJ_CELA[2], () => 21 * 60 + 22, 266.35),
  westS1,
  textoTela("TOC TOC", CAM1, 268.4, [620, 400], 30, 84, 268.36, YELLOW, 0, 268.85),
  // a grade de papelão e o portal entram depois da costura (no espelho do cap. 4 só há a grade pintada)
  portalL((w, h) => <Porta w={w} h={h} bg="cen-pasillo-tubos" dentro={corredorClarence} />, VENT[0], VENT[1], VENT_D, VENT_HP, { mv: (t) => ({ o: lin(t, 268.5, 268.7) }) }),
  rejilla((t) => ({ s: 1 + 0.04 * golpes(t, TOCS), o: lin(t, 264.0, 264.6) * (1 - lin(t, 268.8, 269.0)) })),
];
const sCela21: Shot = { a: A5, b: C1, fade: 0, tone: NOCHE1, focus: W_D, layers: s1Layers, cam: CAM1 };

// ---------------------------------------------------------------------------------------------------------------------
// B · o corredor dos canos (C1 → C3). Clarence bate na grade do West (no fundo, à direita) e aponta para cima; IMPACTO na
// «luna»: janela redonda com a lua sobre o teto aberto, «¡TECHO ABIERTO!». Cartão do depoimento (270,3–275,5) no canto de cima
// à direita: tudo fica à esquerda de 1080 px ou abaixo de 220 px. Dividido depois do impacto; Clarence sai pela esquerda e a
// câmera mergulha na grade do West, que é a cela vista de dentro.
// O corredor é fundo: a câmera só se afasta do eixo o quanto as paredes deixam (senão a parede da frente varre o quadro).
// ---------------------------------------------------------------------------------------------------------------------
const DS_PAS = [40, 20.54, 11.44, 7.71, 6.0];
const pasillo = (sharp: boolean): Layer[] => (sharp ? nitido(BGP("prof/cen-pasillo-tubos", DS_PAS)) : BGP("prof/cen-pasillo-tubos", DS_PAS));
const VENT2_D = 20.45, VENT2_HP = 55;
const VENT2: V2 = Wp(982, 722, VENT2_D);
const LUNA_V: V2 = [250, 200];
const CAM2: Key[] = [
  K(C1, [0, 0], 0), K(269.95, [300, 320], 8.8, 0, "o"), K(271.5, [290, 305], 9.0, 0, "l"),
  K(HITS.luna, LUNA_V, 8.0, 0, "o"), K(273.95, [LUNA_V[0] - 5, LUNA_V[1] - 5], 8.15, 0, "l"),
  ...mergulho(273.95, C3, [LUNA_V[0] - 5, LUNA_V[1] - 5], 8.15, VENT2, VENT2_D, VENT2_HP).slice(1),
];
const clarence: Layer = fig("c5-clarence-golpea", CL_P[0], CL_P[1], CL_D, CL_HP, { flip: true, life: 0, mv: (t) => {
  const sai = io(lin(t, 273.8, 274.1));
  return { ...vida(C1, 1)(t), ...deslP(CL_D, 7 * golpes(t, [269.96, 270.12, 270.28]) - 460 * sai, -40 * Math.sin(sai * Math.PI)), o: 1 - lin(t, 273.95, 274.1) };
} });
// a lua vista do teto, numa janela redonda (sem sombra: recorte redondo com drop-shadow sai preto no render da GPU)
const Luna: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), k = pop(NOW, a, 0.3), o = 1 - lin(NOW, b - 0.2, b), s = w / (2 * 470);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative", boxSizing: "border-box",
      border: `${w * 0.03}px solid rgba(250,248,240,.95)`, transform: `scale(${k})`, opacity: o }}>
      <Img src={staticFile(`${DIR}cen-techo-noche.jpg`)} maxRetries={10}
        style={{ position: "absolute", width: 1536 * s, height: 1024 * s, left: w / 2 - 1000 * s, top: h / 2 - 430 * s }} />
    </div>
  );
};
const D_LUNA = 15;
const luna: Layer = (() => {
  const p = unproj(CAM2, HITS.luna, [600, 300], D_LUNA), z = camAt(CAM2, HITS.luna)[3], ww = (460 * (D_LUNA - z)) / F;
  return H((w, h) => <Luna w={w} h={h} a={HITS.luna} b={274.0} />, p[0], p[1], D_LUNA, ww, ww, { from: HITS.luna, to: 274.0 });
})();
// inteiro de uma vez no «el» de «el techo está abierto» (272,55): 1,4 s legível antes do mergulho de 273,95
const techoTxt = textoTela("¡TECHO ABIERTO!", CAM2, HITS.luna, [600, 600], D_LUNA, 56, 272.55, GIZ, 0, 274.0);
const portal2: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-cela-1962"
  dentro={<>{rejillaDentro}<FigD src="c5-allen-empuja" px={W_EMP[0]} py={W_EMP[1]} hp={W_HP} flip /></>} />,
  VENT2[0], VENT2[1], VENT2_D, VENT2_HP, { mv: (t) => ({ o: lin(t, 273.9, 274.2) }) });
// no mergulho de 273,95 a fatia da parede direita (p2, a 11,44: 40% do quadro, ampliada) sai em 3 quadros
const s2Layers = (sharp: boolean): Layer[] => [FONTES, ...pasillo(sharp).map((l, i) => (i === 2 ? { ...l, mv: (t: number) => ({ o: 1 - lin(t, 273.95, 274.05) }) } : l)),
  clarence, portal2, luna, techoTxt];
const sCanos1: Shot = { a: C1, b: C2, fade: 0, tone: NOCHE1, hits: [HITS.luna], focus: CL_D, layers: s2Layers(true), cam: CAM2 };
const sCanos2: Shot = { a: C2, b: C3, fade: 0.4, tone: NOCHE1, focus: (t) => (t < 274 ? CL_D : VENT2_D), layers: s2Layers(false), cam: CAM2 };

// ---------------------------------------------------------------------------------------------------------------------
// C · a cela, 21h22–21h30 (C3 → C4). West empurra a grade, ela treme e não cede («CEMENTO»); «nueve y media»: o relógio
// anda até 21:30, a câmera recua e o West se joga na cama.
// ---------------------------------------------------------------------------------------------------------------------
const V3: V2 = Wp(810, 560, W_D);
const CAM3: Key[] = [
  K(C3, [0, 0], 0), K(275.6, V3, 12.5, 0, "o"), K(278.1, [V3[0] + 5, V3[1] + 3], 13, 0, "l"),
  K(278.6, [V3[0] + 20, V3[1] - 10], 14.5, 0, "o"), K(278.85, [V3[0] + 21, V3[1] - 10], 14.6, 0, "l"),
  K(279.5, [-60, 120], 3, 0, "io"), K(C4, [-65, 118], 2.9, 0, "l"),
];
const empurra = (t: number) => (t < 275.1 ? 0 : (0.5 + 0.5 * Math.sin(t * 15)) * (t > 278.17 && t < 278.8 ? 2.4 : 1));
const westEmp3: Layer = fig("c5-allen-empuja", W_EMP[0], W_EMP[1], W_D, W_HP, { flip: true, life: 0, to: 279.5,
  mv: (t) => ({ ...vida(C3, 2)(t), ...deslP(W_D, -5 * empurra(t), 0) }) });
// às 21h30 ele se joga na cama (encolhido, girando como bola) e some debaixo do cobertor
const westCama: Layer = fig("c5-allen-espera", 880, 690, W_D, 210, { flip: true, life: 0, from: 279.5, to: C4, mv: (t) => {
  const u = io(lin(t, 279.5, 279.98));
  return { ...deslP(W_D, (540 - 880) * u, (470 - 690) * u - Math.sin(u * Math.PI) * 120), s: 1 - 0.3 * u, rot: -300 * u, o: 1 - lin(t, 279.9, 280.0) };
} });
const s3Layers: Layer[] = [FONTES, ...cela(true), westEmp3, westCama,
  rejilla((t) => deslP(VENT_D - 0.05, -1.5 * empurra(t), 0)),
  rotuloTela("CEMENTO", CAM3, 276.3, [600, 330], Wp(684, 520, VENT_D), VENT_D, 32.0, 84, 276.28, 278.9),
  reloj(RELOJ_CELA[0], RELOJ_CELA[1], RELOJ_CELA[2], minutos([[278.95, 1282], [279.45, 1290]]), 278.85),
];
const sCela21c: Shot = { a: C3, b: C4, fade: 0, tone: NOCHE1, focus: W_D, layers: s3Layers, cam: CAM3 };

// ---------------------------------------------------------------------------------------------------------------------
// D · a cela, luzes apagadas (C4 → C5; corte seco no mesmo enquadramento). A cabeça do West no travesseiro, de olhos
// abertos; o guarda passa diante da porta, para e aponta a lanterna para a cabeça, «OK», sai; 21:37; mergulho na grade
// (o corredor dos canos com o Morris).
// ---------------------------------------------------------------------------------------------------------------------
const BED_V: V2 = [-399, -198];
const CAM3b: Key[] = [
  K(C4, [-65, 118], 2.9), K(281.2, BED_V, 4.5, 0, "io"), K(283.5, [BED_V[0] + 10, BED_V[1] + 5], 4.6, 0, "l"),
  K(284.45, [-60, 120], 6, 0, "io"),
  ...mergulho(284.45, C5, [-60, 120], 6, VENT, VENT_D, VENT_HP).slice(1),
];
const cabezaWest: Layer = (() => { const p = Wp(CAB[0], CAB[1], CAB_D); return O("c5-allen-cabeza", p[0], p[1], CAB_D, hwp(CAB_HP, CAB_D), { sharp: true }); })();
// o guarda (do lado de fora, diante da porta): entra pela direita, para com a lanterna na cabeça, conta e sai pela esquerda
const G_D = 14.4, G_HW = 900, G_T = 282.6, G_SY = 1125;
const G_PE: V2 = unproj(CAM3b, G_T, [1250, G_SY], G_D);
const gX = (t: number) => unproj(CAM3b, G_T, [kf(t, [[281.7, 2350], [282.25, 1250], [283.3, 1250], [284.2, -700]])[0], G_SY], G_D)[0];
const guarda: Layer = Pg("guarda-anda", G_PE[0], G_PE[1], G_D, G_HW, { flip: true, life: 0, from: 281.7, to: 284.25,
  mv: (t) => ({ ...desl(G_D, gX(t) - G_PE[0], -passo(t, 281.7, 282.25, 12) - passo(t, 283.3, 284.2, 12)), rot: t < 282.25 || t > 283.3 ? Math.sin(t * 9.5) * 2 : 0 }) });
const G_W = G_HW * asp("guarda-anda");
const lanterna = (t: number): V2 => [gX(t) - G_W / 2 + 0.07 * G_W, G_PE[1] - 0.5 * G_HW];
const CAB_W: V2 = Wp(CAB[0], CAB[1], CAB_D);
// o facho da lanterna até a cabeça, desenhado na tela (camada presa à câmera)
const Haz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 282.2, 282.35) * (1 - lin(NOW, 283.25, 283.4));
  if (o <= 0.01) return null;
  const ox = (w - 1920) / 2, oy = (h - 1080) / 2;
  const a = proj(CAM3b, NOW, lanterna(NOW), G_D), b = proj(CAM3b, NOW, CAB_W, CAB_D);
  const A: V2 = [a[0] + ox, a[1] + oy], B: V2 = [b[0] + ox, b[1] + oy];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L, r0 = 12, r1 = 105;
  const pts = [[A[0] + nx * r0, A[1] + ny * r0], [B[0] + nx * r1, B[1] + ny * r1], [B[0] - nx * r1, B[1] - ny * r1], [A[0] - nx * r0, A[1] - ny * r0]];
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, mixBlendMode: "screen", opacity: o }}>
      <defs>
        <linearGradient id="c5haz" gradientUnits="userSpaceOnUse" x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]}>
          <stop offset="0" stopColor="rgba(255,246,214,.85)" /><stop offset="1" stopColor="rgba(255,236,190,.3)" />
        </linearGradient>
        <radialGradient id="c5poca"><stop offset="0" stopColor="rgba(255,240,205,.75)" /><stop offset="1" stopColor="rgba(255,230,190,0)" /></radialGradient>
      </defs>
      <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="url(#c5haz)" style={{ filter: "blur(5px)" }} />
      <ellipse cx={B[0]} cy={B[1]} rx={r1 * 1.15} ry={r1 * 0.85} fill="url(#c5poca)" />
    </svg>
  );
};
const portal3: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-pasillo-tubos" dentro={<FigD src="c5-frank-vai" px={700} py={830} hp={430} />} />,
  VENT[0], VENT[1], VENT_D, VENT_HP);
const s3bLayers: Layer[] = [FONTES, ...cela(false), cabezaWest, cobertor(), portal3,
  rejilla((t) => ({ o: 1 - lin(t, 284.9, 285.1) })),
  reloj(RELOJ_CELA[0], RELOJ_CELA[1], RELOJ_CELA[2], minutos([[284.4, 1290], [284.75, 1297]]), 278.85),
  guarda, hud(CAM3b, 14.3, (w, h) => <Haz w={w} h={h} />, { from: 282.2, to: 283.45 }),
  textoTela("OK", CAM3b, 283.0, [470, 330], 14.2, 90, 283.0, GIZ, 0, 283.6),
];
const sCelaOscura: Shot = { a: C4, b: C5, fade: 0, tone: NOCHE2, focus: (t) => (t < 284.45 ? CAB_D : VENT_D), layers: s3bLayers, cam: CAM3b };

// ---------------------------------------------------------------------------------------------------------------------
// E · o corredor dos canos (C5 → C6; luz do corredor, não da cela: o tom clareia numa fusão curta no corte). Morris faz «shh» e vai buscar o Clarence; some no fundo. IMPACTO
// «Ninguno»: o corredor vazio, os olhos do West atrás da grade, o relógio corre; mergulho no escuro do fundo.
// ---------------------------------------------------------------------------------------------------------------------
const MO_D = 20.3, MO_HP = 430;
const MOR_V: V2 = [-120, 160], NIN_V: V2 = [300, 330];
const DARK_D = 39.9, DARK_HP = 130; // a janela (cabe no miolo preto do escuro)
// a janela para o teto no fundo do escuro (logo à frente do escuro)
const J4_D = 39.88, J4: V2 = Wp(640, 430, J4_D);
const CAM4: Key[] = [
  K(C5, [0, 0], 0), K(286.1, MOR_V, 5, 0, "o"), K(286.9, [MOR_V[0] + 5, MOR_V[1]], 5.1, 0, "l"),
  K(288.4, [-60, 60], 4.2, 0, "io"), K(HITS.ninguno, NIN_V, 9, 0, "o"), K(290.75, [NIN_V[0] + 5, NIN_V[1] + 3], 9.1, 0, "l"),
  ...mergulho(290.75, C6, [NIN_V[0] + 5, NIN_V[1] + 3], 9.1, J4, J4_D, DARK_HP).slice(1),
];
const morrisVai = viaja(CAM4, MO_D, [[286.9, 700, 830, MO_D], [287.7, 682, 765, 26], [288.45, 660, 705, 34]]);
const morris: Layer = fig("c5-frank-vai", 700, 830, MO_D, MO_HP, { life: 0, to: 288.5, mv: (t) => {
  const m = morrisVai(t), v = vida(C5, 3)(t);
  return { ...m, dy: (m.dy ?? 0) - (passo(t, 286.9, 288.45, 10) * F) / MO_D, rot: v.rot + (t > 286.9 ? Math.sin(t * 9.5) * 3 : 0), s: (m.s ?? 1) * v.s, o: 1 - lin(t, 288.0, 288.45) };
} });
const Ojos: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), k = pop(NOW, a, 0.2), pisca = golpes(NOW, [289.9, 290.45], 0.14);
  const ojo = (cx: number) => (
    <div style={{ position: "absolute", left: cx - w * 0.2, top: h * 0.08, width: w * 0.4, height: h * 0.84, borderRadius: "50%", background: "#f6f3ea",
      border: `${w * 0.03}px solid #111`, boxSizing: "border-box", transform: `scaleY(${1 - 0.9 * pisca})`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: w * 0.03, top: h * 0.28, width: w * 0.17, height: h * 0.4, borderRadius: "50%", background: "#111" }} />
    </div>
  );
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>{ojo(w * 0.27)}{ojo(w * 0.73)}</div>;
};
const Oscuro: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, #000 50%, rgba(0,0,0,0) 72%)" }} />;
const s4Layers = (sharp: boolean): Layer[] => [FONTES, ...pasillo(sharp), morris,
  caixa((w, h) => <Ojos w={w} h={h} a={288.85} />, 982, 700, VENT2_D - 0.03, 84, 44, { from: 288.85 }),
  reloj(1000, 560, VENT2_D, minutos([[289.35, 21 * 60 + 37], [290.6, 23 * 60 + 12]]), 289.2),
  caixa((w, h) => <Oscuro w={w} h={h} />, 640, 430, DARK_D, 240, 220, { from: 290.3, mv: (t) => ({ o: lin(t, 290.3, 290.7) }) }),
  janela("cen-techo-noche", J4, J4_D, DARK_HP, (t) => lin(t, 290.45, 290.75), CLARA1),
];
const sCanosNoche1: Shot = { a: C5, b: C5b, fade: 0.3, tone: NOCHE1, focus: MO_D, layers: s4Layers(true), cam: CAM4 };
const sCanosNoche2: Shot = { a: C5b, b: C6, fade: 0.4, tone: NOCHE1, hits: [HITS.ninguno], focus: (t) => (t < 288.5 ? MO_D : VENT2_D), layers: s4Layers(false), cam: CAM4 };

// ---------------------------------------------------------------------------------------------------------------------
// F · o teto (C6 → C7). A câmera chega pela janela do corredor e segue entrando; os três saem pulando dele e correm para a esquerda
// (cartão da foto do exaustor no canto de cima à direita); clarão.
// O teto tem a fatia da frente a 6: a câmera quase não anda de lado (senão a borda dela aparece).
// ---------------------------------------------------------------------------------------------------------------------
const DS_TECHO = [40, 40, 16.75, 8.81, 6.0];
// nítido: o plano começa em [0, 0], igual à janela que o mostrava (com foco, o fundo borrava no corte)
const techo = (): Layer[] => nitido(BGP("prof/cen-techo-noche", DS_TECHO));
const R_D = 8.79;
// chega pela janela do fundo do corredor (a pintura em [0, 0]) e segue entrando, devagar
const CAM5: Key[] = [K(C6, [0, 0], 0), K(292.45, [100, 20], 1, 0, "o"), K(C7, [90, 25], 1.15, 0, "l")];
const corredor = (src: string, i: number, t0: number, lx: number, ly: number): Layer => fig(src, lx, ly, R_D, 300, { flip: true, life: 0, from: t0, mv: (t) => {
  const [px, py] = kf(t, [[t0, 780, 690], [t0 + 0.14, (780 + lx) / 2, 470], [t0 + 0.3, lx, ly], [294.4, 330 + 160 * i, ly]], (p) => p); // na mesma ordem, ainda no quadro no clarão
  const corre = t > t0 + 0.3;
  return { ...deslP(R_D, px - lx, py - ly - (corre ? passo(t, t0 + 0.3, 294.4, 16) : 0)), s: 0.35 + 0.65 * outC(lin(t, t0, t0 + 0.3)), rot: corre ? Math.sin(t * 11 + i) * 4 : -12 };
} });
const s5Layers: Layer[] = [FONTES, ...techo(),
  corredor("c5-corre-a", 0, 292.0, 700, 715), corredor("c5-corre-b", 1, 292.15, 820, 708), corredor("c5-corre-c", 2, 292.3, 930, 715),
  abre(CAM5, C6, K1),
  // clarão: 3 quadros subindo aqui, o pico no corte, 3 descendo no plano seguinte
  hud(CAM5, 0.9 + 1.15, (w, h) => <Tela w={w} h={h} cor="#fff" o={(t) => lin(t, 294.3, C7)} />, { from: 294.28 }),
];
const sTecho1: Shot = { a: C6, b: C7, fade: 0, focus: R_D, layers: s5Layers, cam: CAM5 };

// ---------------------------------------------------------------------------------------------------------------------
// G · a margem (C7 → C8). Os três, pequenos, descem pelo cano da encosta, pulam a cerca e descem às pedras, onde viram
// os três em cor (os do cap. 0); John enche a balsa com a sanfona; IMPACTO «agua»: eles e a balsa
// entram na água; fusão direta para a cela.
// ---------------------------------------------------------------------------------------------------------------------
const DS_ORILLA = [40, 40, 22.92, 12.86, 9];
const D_P = 12.8, HW_PE = (372 * 12.8) / 9.6;
const pe = (px: number, py: number): V2 => Wp(px, py, D_P);
const CLA = pe(478, 697), JOH = pe(705, 752), BAL = pe(830, 792), FRA = pe(930, 800);
const V6a: V2 = Wp(560, 330, 22.92);
const CAM6: Key[] = [
  K(C7, V6a, 6), K(295.7, Wp(565, 345, 22.92), 6.2, 0, "l"), K(296.6, Wp(640, 420, 22.92), 5.6, 0, "io"),
  K(297.6, [-80, 200], 3.0, 0, "io"), K(298.3, [-40, 250], 4.2, 0, "o"), K(299.4, [-35, 245], 4.3, 0, "l"),
  K(300.3, [150, 120], 3.0, 0, "io"), K(C8, [160, 112], 2.7, 0, "l"),
];
// os três pequenos (em cor: as silhuetas escuras sumiam contra a encosta à noite), pintados numa camada a 12,7 e levados
// por pontos da pintura em profundidades diferentes: cano → muro → cerca → pedras, até os lugares do cap. 0
const D_SIL = 12.7, HW_SIL = hwp(110, 22.9);
const DESTINO: V2[] = [[930, 800], [705, 752], [478, 697]];
const corredorP = (src: string, i: number): Layer => {
  const o = 0.22 * i, [dx, dy] = DESTINO[i];
  // todos chegam ao seu lugar em 297,35, onde a versão em cor os substitui sem borrifo por cima
  const ks = [[294.45 + o, 348, 300, 22.9], [295.25 + o, 348, 500, 22.9], [295.55 + o, 400, 500, 22.9], [295.8 + o, 440, 445, 22.9],
    [296.05 + o, 480, 545, 21], [296.6 + o, 480, 640, 16], [297.35, dx, dy, D_P]];
  const vai = viaja(CAM6, D_SIL, ks);
  const p0 = Wp(ks[0][1], ks[0][2], D_SIL);
  return Pg("c5-john-desce", p0[0], p0[1], D_SIL, HW_SIL, { life: 0, shadow: false, sharp: true, from: 294.45 + o, to: 297.55, swap: [[295.25 + o, src + ".png"]],
    mv: (t) => { const m = vai(t); return { ...m, dy: (m.dy ?? 0) - (passo(t, 295.25 + o, 297.35, 10) * F) / D_SIL, o: lin(t, 294.45 + o, 294.6 + o) * (1 - lin(t, 297.35, 297.5)) }; } });
};
// o cano (encosta abaixo) e um pedaço de cerca de arame no alto do muro
const Tubo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.4, background: "linear-gradient(90deg, #121417, #4a4640 35%, #7a6e60 50%, #3a3632 70%, #0e0f11)", position: "relative" }}>
    {[0.15, 0.45, 0.75].map((y) => <div key={y} style={{ position: "absolute", left: -w * 0.25, top: h * y, width: w * 1.5, height: w * 0.45, background: "#1b1a18", borderRadius: w * 0.1 }} />)}
  </div>
);
const Cerca: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.12, width: w, height: h * 0.88, opacity: 0.85,
      background: "repeating-linear-gradient(45deg, rgba(150,160,170,.75) 0 1.5px, rgba(0,0,0,0) 1.5px 9px), repeating-linear-gradient(-45deg, rgba(150,160,170,.75) 0 1.5px, rgba(0,0,0,0) 1.5px 9px)" }} />
    {[0, 0.33, 0.66, 1].map((x) => <div key={x} style={{ position: "absolute", left: x * w - 3, top: 0, width: 6, height: h, background: "#2a2c2f" }} />)}
    <div style={{ position: "absolute", left: 0, top: h * 0.1, width: w, height: 4, background: "#2a2c2f" }} />
  </div>
);
const somem = (t: number) => { const u = io(lin(t, 299.6, 300.9)); return { x: 560 * u, y: -147 * u, s: 1 - 0.45 * u, o: 1 - u }; };
const chegam = (t: number) => clamp((t - 297.35) / 0.1);
const mvSome = (d: number, extra?: (t: number) => Mv) => (t: number): Mv => {
  const m = somem(t), e = extra?.(t) ?? {};
  return { ...desl(d, m.x + ((e.dx ?? 0) * d) / F, m.y + ((e.dy ?? 0) * d) / F), s: m.s * (e.s ?? 1), o: m.o * chegam(t), rot: e.rot };
};
const bomba = (t: number) => (t > 298.05 && t < 299.4 ? 1 + 0.05 * Math.max(0, Math.sin(t * 9)) : 1);
const s6Layers: Layer[] = [FONTES, ...BGP("prof/cen-orilla-noche", DS_ORILLA),
  caixa((w, h) => <Tubo w={w} h={h} />, 330, 405, 22.9, 16, 200),
  caixa((w, h) => <Cerca w={w} h={h} />, 440, 482, 22.85, 120, 46),
  corredorP("c5-corre-a", 0), corredorP("c5-corre-b", 1), corredorP("c5-corre-c", 2),
  { ...Pg("clarence-olha", CLA[0], CLA[1], D_P, 0.66 * HW_PE, { from: 297.35 }), mv: mvSome(D_P) },
  { ...Pg("john-balsa", JOH[0], JOH[1], D_P, 0.72 * HW_PE, { life: 0.6, from: 297.35 }), mv: mvSome(D_P, (t) => ({ s: bomba(t) })) },
  { ...O("balsa", BAL[0], BAL[1] - 93, D_P - 0.05, 200, { shadow: false, from: 297.35 }), mv: mvSome(D_P - 0.05, (t) => ({ s: 0.35 + 0.65 * outC(lin(t, 298.05, 299.31)) })) },
  { ...Pg("frank-remo", FRA[0], FRA[1], D_P, HW_PE, { from: 297.35 }), mv: mvSome(D_P) },
  hud(CAM6, 6.6, (w, h) => <Tela w={w} h={h} cor="#fff" o={(t) => 1 - lin(t, C7, 294.5)} />, { to: 294.52 }),
];
const focoOrilla = (t: number) => (t < 296.6 ? 22.9 : D_P);
const sOrilla1: Shot = { a: C7, b: C7b, fade: 0, hits: [HITS.agua], focus: focoOrilla, layers: s6Layers, cam: CAM6 };
const sOrilla2: Shot = { a: C7b, b: C8, fade: 0.3, focus: focoOrilla, layers: s6Layers, cam: CAM6 };

// ---------------------------------------------------------------------------------------------------------------------
// H · a cela, 1h45 (C8 → C9). A cela escura entra em fusão; o relógio corre até 01:45; West empurra e a grade ESTOURA
// (IMPACTO «rompió»); de camiseta, com a roupa no braço, ele põe o Oink no travesseiro («OINK»; cartão do depoimento
// 302,2–306,95 no canto de cima à direita) e entra no buraco; a câmera mergulha atrás dele.
// ---------------------------------------------------------------------------------------------------------------------
const V7: V2 = Wp(850, 600, W_D), BED7: V2 = Wp(600, 470, W_D);
const J7_D = 39.86, J7_HP = 70, J7: V2 = Wp(740, 554, J7_D); // 70: o maior que cabe no miolo preto do buraco
const CAM7: Key[] = [
  K(C8, [0, 0], 0), K(301.95, [0, 0], 0.2, 0, "l"), K(302.9, V7, 12, 0, "io"), K(304.0, [V7[0] - 5, V7[1] - 5], 12.6, 0, "l"),
  K(305.3, [V7[0] - 8, V7[1] - 6], 12.8, 0, "l"), K(305.95, BED7, 9, 0, "io"), K(306.95, [BED7[0] + 15, BED7[1] + 5], 9.3, 0, "l"),
  ...mergulho(306.95, C9, [BED7[0] + 15, BED7[1] + 5], 9.3, J7, J7_D, J7_HP).slice(1),
];
const westEsp7: Layer = fig("c5-allen-espera", W_ESP[0], W_ESP[1], W_D, W_HP, { flip: true, life: 0.5, to: 303.55 });
const westEmp7: Layer = fig("c5-allen-empuja", W_EMP[0], W_EMP[1], W_D, W_HP, { flip: true, life: 0, from: 303.55, to: 305.55,
  mv: (t) => deslP(W_D, t < HITS.rompio ? -6 * (0.5 + 0.5 * Math.sin(t * 16)) : -26 * outC(lin(t, HITS.rompio, HITS.rompio + 0.15)), 0) });
const westTecho7: Layer = fig("c5-allen-techo", 640, 750, W_D, 440, { life: 0.4, from: 305.55, to: 306.95,
  mv: (t) => deslP(W_D, 200 * (1 - outC(lin(t, 305.55, 305.9))), -passo(t, 305.55, 305.9, 12)) });
const westEntra: Layer = (() => {
  const vai = viaja(CAM7, W_D, [[306.95, 805, 640, W_D], [307.4, 748, 585, 39.4]]);
  return fig("c5-allen-buraco", 805, 640, W_D, 150, { flip: true, life: 0, from: 306.95, to: 307.45, mv: (t) => ({ ...vai(t), o: 1 - lin(t, 307.3, 307.42) }) });
})();
// a grade estoura para dentro do buraco; caliça voa
const Caliza: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), p = NOW - a;
  if (p < 0 || p > 0.7) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 12 }, (_, i) => {
        const ang = r01(i, 4) * Math.PI * 2, v = 0.35 + 0.65 * r01(i, 5), s = w * (0.03 + 0.04 * r01(i, 6));
        const x = w / 2 + Math.cos(ang) * v * w * 0.55 * outC(p / 0.5), y = h / 2 + Math.sin(ang) * v * h * 0.5 * outC(p / 0.5) + p * p * h * 2.2;
        return <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s * 0.8, background: i % 2 ? "#8c8a82" : "#5d5b55",
          transform: `rotate(${p * 400 * (r01(i, 7) - 0.5)}deg)`, opacity: 1 - lin(NOW, a + 0.45, a + 0.7) }} />;
      })}
    </div>
  );
};
const s7Layers: Layer[] = [FONTES, ...cela(false), hueco({ from: HITS.rompio }),
  rejilla((t) => { const u = lin(t, HITS.rompio, HITS.rompio + 0.16); return { ...deslP(VENT_D - 0.05, t < HITS.rompio && t > 303.6 ? -2 * Math.sin(t * 16) : 0, 0), s: 1 - 0.6 * u, rot: 25 * u, o: 1 - u }; }),
  caixa((w, h) => <Caliza w={w} h={h} a={HITS.rompio} />, 740, 554, VENT_D - 0.2, 300, 200, { from: HITS.rompio, to: HITS.rompio + 0.75 }),
  reloj(RELOJ_CELA[0], RELOJ_CELA[1], RELOJ_CELA[2], minutos([[301.6, 23 * 60 + 12], [302.45, 25 * 60 + 45]]), C8, { to: 303.5 }),
  westEsp7, westEmp7, westTecho7, westEntra,
  oink({ from: 306.0, mv: (t) => ({ s: pop(t, 306.0), rot: OINK_ROT }) }), cobertor({ from: 306.0 }),
  rotuloTela("OINK", CAM7, 306.2, [560, 220], CAB_W, CAB_D, 30, 96, 306.07, 306.95, "#ffd84a"),
  // no fundo do buraco, a janela para o teto (entra com o mergulho)
  janela("cen-techo-noche", J7, J7_D, J7_HP, (t) => lin(t, 307.0, 307.3), CLARA2),
];
// da margem para a cela, fusão direta (sem névoa: o cinza chapado no meio parecia tela vazia)
const sCela145: Shot = { a: C8, b: C9, fade: 0.4, tone: NOCHE2, hits: [HITS.rompio], focus: (t) => (t < 306.95 ? W_D : HUECO_D), layers: s7Layers, cam: CAM7 };

// ---------------------------------------------------------------------------------------------------------------------
// I · o teto, 1h45 (C9 → C10). A câmera chega pela janela do buraco; West sai do exaustor; IMPACTO «nadie»: a câmera pousa nele, sozinho, e segura;
// recua: o teto inteiro vazio, a cidade longe; giz: o contorno da balsa que não está mais, «?»; ele volta para o buraco.
// ---------------------------------------------------------------------------------------------------------------------
const WR: V2 = [900, 718];
const WIDE_R: V2 = [80, -20];
// a janela para a cela no fundo do exaustor (atrás do West, à frente do escuro); 43 é o menor tamanho que não some
// colado na câmera (o motor corta camadas a menos de 0,25)
const J8_D = 8.795, J8: V2 = Wp(780, 668, J8_D);
const CAM8: Key[] = [
  K(C9, [0, 0], 0), K(308.3, [200, 60], 1.6, 0, "o"), K(HITS.nadie, [280, 80], 2.5, 0, "o"), K(309.35, [283, 82], 2.6, 0, "l"),
  K(309.95, WIDE_R, 0.3, 0, "io"), K(310.45, [WIDE_R[0] + 3, WIDE_R[1]], 0.4, 0, "l"),
  ...mergulho(310.45, C10, [WIDE_R[0] + 3, WIDE_R[1]], 0.4, J8, J8_D, 43).slice(1),
];
const westSolo: Layer = fig("c5-allen-techo", WR[0], WR[1], R_D, 360, { life: 0.5, from: C9, mv: (t) => {
  const [px, py] = kf(t, [[C9, 780, 690], [308.1, 840, 520], [308.3, WR[0], WR[1]], [310.3, WR[0], WR[1]], [310.42, 840, 600], [310.6, 780, 690]]);
  const s = 0.4 + 0.6 * outC(lin(t, C9, 308.3)) - 0.6 * lin(t, 310.35, 310.6);
  return { ...deslP(R_D, px - WR[0], py - WR[1]), s, o: 1 - lin(t, 310.5, 310.6) };
} });
const BalsaGiz: React.FC<{ w: number; h: number; a: number }> = ({ w, h, a }) => {
  const NOW = useNow(), p = lin(NOW, a, a + 0.45), k = pop(NOW, a + 0.4, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <ellipse cx={w / 2} cy={h * 0.7} rx={w * 0.46} ry={h * 0.26} fill="none" stroke="rgba(250,248,240,.92)" strokeWidth={h * 0.045}
          strokeDasharray={`${h * 0.12} ${h * 0.08}`} style={{ opacity: p }} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: -h * 0.35, width: w, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.75, lineHeight: 1, transform: `scale(${k})`, ...YELLOW }}>?</div>
    </div>
  );
};
const EliNegra: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, #000 60%, rgba(0,0,0,0) 72%)" }} />;
// a cela como o plano J começa: buraco, Oink, cobertor e o West saindo do buraco (o westSale em C10, na escala da viaja)
const celaVolta = (
  <>
    {huecoDentro}
    <ObjD src="c5-oink" px={CAB[0]} py={CAB[1]} hp={OINK_HP} rot={OINK_ROT} />
    {cobertorDentro}
    <FigD src="c5-allen-buraco" px={748} py={585} hp={(150 * W_D) / 39.4} />
  </>
);
const s8Layers: Layer[] = [FONTES, ...techo(), westSolo,
  caixa((w, h) => <BalsaGiz w={w} h={h} a={309.55} />, 1130, 690, 8.75, 330, 120, { from: 309.55 }),
  caixa((w, h) => <EliNegra w={w} h={h} />, 780, 668, 8.8, 200, 44, { from: 310.4, mv: (t) => ({ o: lin(t, 310.4, 310.6) }) }),
  // o primeiro quadro do plano J, com o tom da cela apagada
  janela("cen-cela-1962", J8, J8_D, 43, (t) => lin(t, 310.45, 310.6), NOCHE2, celaVolta),
  abre(CAM8, C9, K2),
];
const sTecho2: Shot = { a: C9, b: C10, fade: 0, hits: [HITS.nadie], focus: R_D, layers: s8Layers, cam: CAM8 };

// ---------------------------------------------------------------------------------------------------------------------
// J · a cela de novo (C10 → C11): a câmera chega pela janela do exaustor, em [0, 0]; West sai engatinhando e senta onde
// esperava; o Oink no travesseiro. Tudo nítido e parado no fim: é o que o portal do plano K mostra.
// ---------------------------------------------------------------------------------------------------------------------
// chega pela janela do exaustor (a pintura em [0, 0]), entra um pouco por inércia e volta a [0, 0], parada
const CAM9: Key[] = [K(C10, [0, 0], 0), K(311.3, [12, 8], 1.0, 0, "o"), K(311.8, [0, 0], 0, 0, "io"), K(C11, [0, 0], 0, 0, "l")];
const westSale: Layer = (() => {
  const vai = viaja(CAM9, W_D, [[C10, 748, 585, 39.4], [311.4, 860, 735, W_D]]);
  return fig("c5-allen-buraco", 748, 585, W_D, 150, { life: 0, sharp: true, to: 311.45, mv: vai });
})();
const westVuelve: Layer = fig("c5-allen-espera", W_ESP[0], W_ESP[1], W_D, W_HP, { flip: true, life: 0, sharp: true, from: 311.45, mv: (t) => ({ s: pop(t, 311.45, 0.2) }) });
const s9Layers: Layer[] = [FONTES, ...cela(true), hueco({ sharp: true }), oink({ mv: () => ({ rot: OINK_ROT }) }), cobertor(), westSale, westVuelve];
const sCelaVuelta: Shot = { a: C10, b: C11, fade: 0, tone: NOCHE2, focus: W_D, layers: s9Layers, cam: CAM9 };

// ---------------------------------------------------------------------------------------------------------------------
// K · o corredor ao amanhecer (C11 → B5). Começa dentro da cela (o portal enche o quadro, com o tom da noite); a câmera
// recua, as barras da porta da cela se fecham por cima, e a cela vira o portão do fundo do corredor; portal e barras
// apagam antes do último quadro, que é a pintura do corredor, vazia, em [0, 0] (o primeiro quadro do cap. 6).
// ---------------------------------------------------------------------------------------------------------------------
// no recuo a pintura do corredor fica plana (todas as fatias a 40): em z = 0 é a mesma imagem que o cap. 6 abre com as fatias
// nas profundidades dele, e nenhuma fatia passa rente à câmera (o arco borrado que varria o quadro em 312,6–312,75)
const CORR_PLANO = [40, 40, 40, 40, 40];
const GATE_D = 39.8, GATE_HP = 128;
const GATE: V2 = Wp(765, 628, GATE_D);
const CAM10: Key[] = volta(C11, B5, [0, 0], 0, GATE, GATE_D, GATE_HP);
const BARRAS = [222.7, 395.3, 567.9, 740.5, 913.1, 1085.7, 1258.3];
const Barras: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const NOW = useNow(), u = io(lin(NOW, a, b)), x0 = -1600 * (1 - u);
  return (
    <div style={{ position: "absolute", left: x0, top: 0, width: 1536, height: 1024 }}>
      {[64, 300, 1000].map((y) => <div key={"c" + y} style={{ position: "absolute", left: 140, width: 1260, top: y - 8, height: 16,
        background: "linear-gradient(#0e1216, #4b5560 40%, #2a3138 70%, #0b0e11)" }} />)}
      {BARRAS.map((x) => <div key={x} style={{ position: "absolute", left: x - 9, width: 18, top: 0, height: 1024,
        background: "linear-gradient(90deg, #0d1115, #3a444e 30%, #66717c 48%, #2a3138 70%, #0b0e11)" }} />)}
    </div>
  );
};
const celaDentro = (
  <>
    {huecoDentro}
    <ObjD src="c5-oink" px={CAB[0]} py={CAB[1]} hp={OINK_HP} rot={OINK_ROT} />
    {cobertorDentro}
    <FigD src="c5-allen-espera" px={W_ESP[0]} py={W_ESP[1]} hp={W_HP} flip />
    <Barras a={312.25} b={312.6} />
  </>
);
const s10Layers: Layer[] = [FONTES, ...nitido(BGP("prof/cen-alcatraz-corredor", CORR_PLANO)),
  portalL((w, h) => <Porta w={w} h={h} bg="cen-cela-1962" filtro={NOCHE2} dentro={celaDentro} />, GATE[0], GATE[1], GATE_D, GATE_HP,
    { mv: (t) => ({ o: 1 - lin(t, 312.7, 312.95) }) }),
];
const sAmanecer: Shot = { a: C11, b: B5, fade: 0, focus: 12, layers: s10Layers, cam: CAM10 };

export const SHOTS: Shot[] = [sCela21, sCanos1, sCanos2, sCela21c, sCelaOscura, sCanosNoche1, sCanosNoche2, sTecho1, sOrilla1, sOrilla2,
  sCela145, sTecho2, sCelaVuelta, sAmanecer];

// cartões (canto de cima à direita; o quadro deixa o canto livre enquanto estão no ar)
export const CARDS: Card[] = [
  { src: "c5-west-luna", a: 270.3, b: 275.5, w: 740, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "Declaración de Allen West: «podían ver la luna»", rot: 1.5 },
  { src: "c5-exaustor", a: 292.7, b: 296.4, w: 400, titulo: "FOTO REAL · FBI, 1962", sub: "La tapa del extractor del techo, por donde salieron", rot: -1.5 },
  { src: "c5-west-oink", a: 302.2, b: 306.95, w: 640, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "West: a la 1:45 rompió su pared y dejó a «OINK» en su cama", rot: 1.2 },
];
