// ECL1 «Pompeya, la última semana» · bloco 8 «La mañana», JÁ NO TEMPO DO FILME (552,6–635,0 s): entra só no EdtEcl1Filme1a8
// (filme1a8.tsx, do montador A), POR CIMA do bloco 7 a partir de 552,6 s; sem título e sem legenda própria (a legenda é a do filme).
// Pedido: H/MONTADOR-cap78.md (parte B); entrega: H/MONTAGEM-cap8.md. Motor da foto, efeitos e mapa importados do cap45.tsx.
// Junção 7→8 (mora aqui): o último quadro do e7-k6 (as almofadas saindo para a pedra) avança para a tocha do jardim, véu de fogo, e abre
// da tocha do grupo na praia escura de Estabia (e8-k1). Carimbos deste bloco: «LA MAÑANA» e «MISENO» (desenhados aqui, não no filme).
// Regras: nada de sangue nem corpo sofrendo (o almirante deita e fica quieto; a cidade é cinza cobrindo, sem corpos).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "./filme";
import { BordaEntra, VeuSai, entra, sai } from "./filme1a4";
import type { Junta } from "./filme1a4";
import { Clip, Foto, Mapa, PlanoView, chama, ds, fogo, kp, luz, mancha, nevoa, pomes, poeira, ru } from "./cap45";
import type { FotoP, Fx, Plano } from "./cap45";

const W = 1920, H = 1080;
export const INI8 = 552.6;
export const FIM8 = 635.0; // 19050 quadros (voz até 632,80)
const K = "cap78/";
// clipes Kling e quadros extraídos deles (-ini = 1º quadro, -fim = último) em public/edt/ecl1/cap78/
const sst = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };

const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, inteira: f.inteira, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const V = (id: string, a: number, b: number, src: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={src} a={a} b={b + 0.1} de={de} vel={vel} />, ...extra }); // + 0,1 s: o corte é do plano, não do fim da Sequence
// cinza caindo (flocos lentos, claros): a pedra-pomes do bloco 6 em pequeno e devagar
const cinza = (x0: number, y0: number, x1: number, y1: number, d: number, n: number, s: number, t0: number, v = 150, vx = 36, tam = 3.2) =>
  pomes(x0, y0, x1, y1, d, n, s, t0, v, vx, tam, "206,202,196");
// um efeito que se apaga entre t0 e t1 (a chama da lamparina)
const ate = (f: Fx, t0: number, t1: number): Fx => ({ d: f.d, r: (t, c) => {
  const o = 1 - sst((t - t0) / (t1 - t0));
  return o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, opacity: o }}>{f.r(t, c)}</div>;
} });

// um quadro de clipe parado (1920×1080: o 1º ou o último quadro, extraído do mp4), com zoom suave em torno de (ox, oy) que termina parado
// exatamente no enquadramento do clipe; vida em coordenadas de tela: brilho de tocha [x, y, raio] e efeitos com a câmera nula
const C0 = { x: 0, y: 0, z: 0 };
const Parado: React.FC<{ src: string; t: number; a: number; b: number; s0: number; s1: number; ox: number; oy: number; luzes?: [number, number, number][]; fx?: Fx[];
  mares?: [number, number, number, number, number][] }> =
  ({ src, t, a, b, s0, s1, ox, oy, luzes = [], fx = [], mares = [] }) => {
    const u = clamp((t - a) / (b - a)), s = s0 + (s1 - s0) * (1 - (1 - u) * (1 - u));
    const url = staticFile(`edt/ecl1/${K}${src}.jpg`);
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
        <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, transform: `scale(${s.toFixed(4)})` }}>
          <Img src={url} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
          {/* mar / água viva: o recorte do próprio quadro deformado por turbulência que muda a cada quadro (o «chama» do cap45, em tela) */}
          {mares.map(([x, y, w, h, forca], i) => {
            const id = `mar-${src}-${i}`, f1 = 0.012 + 0.004 * Math.sin(t * 2.3 + i), f2 = 0.04 + 0.01 * Math.sin(t * 3.7 + i);
            return (
              <React.Fragment key={id}>
                <svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="-10%" y="-10%" width="120%" height="120%">
                  <feTurbulence type="fractalNoise" baseFrequency={`${f1.toFixed(4)} ${f2.toFixed(4)}`} numOctaves={2} seed={3 + i} />
                  <feDisplacementMap in="SourceGraphic" scale={forca} xChannelSelector="R" yChannelSelector="G" /></filter></svg>
                <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", filter: `url(#${id})`,
                  WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, rgba(0,0,0,0) 100%)", maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, rgba(0,0,0,0) 100%)" }}>
                  <Img src={url} maxRetries={10} style={{ position: "absolute", left: -x, top: -y, width: W, height: H }} />
                </div>
              </React.Fragment>
            );
          })}
          {luzes.map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
            mixBlendMode: "screen", opacity: clamp(0.4 + 0.45 * ru(t, i * 2.3 + 1)),
            background: "radial-gradient(circle, rgba(255,176,86,.9) 0%, rgba(255,120,40,.35) 28%, rgba(0,0,0,0) 70%)" }} />)}
          {fx.map((f, i) => <React.Fragment key={i}>{f.r(t, C0)}</React.Fragment>)}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };

// ---------- peças de tela ----------
// a cinza cobre o lugar: a cor some, um véu cinza baixa a luz e uma camada de cinza (com grão) sobe do chão até `alto` da tela
const Cobre: React.FC<{ t: number; t0: number; t1: number; alto?: number; id: string }> = ({ t, t0, t1, alto = 0.62, id }) => {
  const p = sst((t - t0) / (t1 - t0));
  if (p <= 0) return null;
  const h = H * alto * p;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "rgb(140,137,132)", mixBlendMode: "color", opacity: 0.9 * p }} />
      <AbsoluteFill style={{ background: "rgb(172,168,162)", opacity: 0.14 * p }} />
      <div style={{ position: "absolute", left: -40, width: W + 80, bottom: -20, height: h + 160, filter: "blur(5px)",
        background: "linear-gradient(0deg, rgba(150,146,140,.94) 0%, rgba(158,154,148,.72) 50%, rgba(160,156,150,0) 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: 0.55 * p }}>
        <defs>
          <filter id={`grao-${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={2} seed={11} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.34  0 0 0 0 0.33  0 0 0 0.9 -0.32" /></filter>
          <linearGradient id={`gm-${id}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={1} />
            <stop offset={clamp((h + 60) / H)} stopColor="#fff" stopOpacity={0.8} /><stop offset={clamp((h + 200) / H)} stopColor="#fff" stopOpacity={0} /></linearGradient>
          <mask id={`mk-${id}`}><rect width={W} height={H} fill={`url(#gm-${id})`} /></mask>
        </defs>
        <rect width={W} height={H} filter={`url(#grao-${id})`} mask={`url(#mk-${id})`} />
      </svg>
    </AbsoluteFill>
  );
};
// véu cinza por cima de tudo (a luz que volta: o véu sai)
const Veu: React.FC<{ o: number; cor?: string }> = ({ o, cor = "120,118,114" }) =>
  o <= 0.002 ? null : <AbsoluteFill style={{ background: `rgb(${cor})`, opacity: clamp(o) }} />;

// cartão de citação real: as frases entram com a voz, o selo embaixo (o desenho do selo do 6.2: Cinzel claro)
const Cita: React.FC<{ t: number; a: number; b: number; l: { s: string; t: number }[]; fonte: string; top: number; fs?: number; fundo?: boolean }> =
  ({ t, a, b, l, fonte, top, fs = 76, fundo = true }) => {
    if (t < a || t >= b) return null;
    const o = 1 - lin(t, b - 0.3, b), sh = "0 2px 16px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9)";
    return (
      <AbsoluteFill style={{ opacity: o }}>
        {fundo ? <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 34% at 50% ${((top + 120) / H) * 100}%, rgba(0,0,0,.62), rgba(0,0,0,0) 100%)`,
          opacity: outC((t - a) / 0.3) }} /> : null}
        <div style={{ position: "absolute", left: 0, width: W, top, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {l.map((x, i) => {
            const e = outC((t - x.t) / 0.32);
            return <div key={i} style={{ fontFamily: FELL, fontSize: fs, lineHeight: 1.2, color: "#f6ecd8", whiteSpace: "nowrap", opacity: e,
              transform: `translateY(${((1 - e) * 18).toFixed(1)}px)`, textShadow: sh }}>{x.s}</div>;
          })}
          <div style={{ marginTop: 20, fontFamily: CINZEL, fontWeight: 700, fontSize: 46, letterSpacing: "0.05em", color: "#e9d3a6", whiteSpace: "nowrap",
            textShadow: sh, opacity: outC((t - l[0].t - 0.25) / 0.4) }}>{fonte}</div>
        </div>
      </AbsoluteFill>
    );
  };
// «140–300 °C» grande, por código: entra em duas batidas com a voz («ciento cuarenta» · «y trescientos grados») e o ar treme de calor
const Calor: React.FC<{ t: number }> = ({ t }) => {
  const a = 577.52, b = 578.34, fim = 579.9;
  if (t < a || t >= fim + 0.3) return null;
  const e1 = outC((t - a) / 0.22), e2 = outC((t - b) / 0.22), o = 1 - lin(t, fim, fim + 0.3), f = (0.012 + 0.004 * Math.sin(t * 7)).toFixed(4);
  const st: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 900, fontSize: 200, color: "#fff1dc", letterSpacing: 4, whiteSpace: "nowrap", display: "inline-block",
    textShadow: "0 0 26px rgba(255,128,48,.9), 0 0 90px rgba(255,80,20,.65), 0 8px 22px rgba(0,0,0,.9)" };
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="calor8" x="-10%" y="-30%" width="120%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency={`${f} 0.05`} numOctaves={2} seed={Math.floor(t * 12) % 50} />
          <feDisplacementMap in="SourceGraphic" scale={7} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 26% at 50% 36%, rgba(40,14,4,.55), rgba(0,0,0,0) 100%)", opacity: e1 }} />
      <div style={{ position: "absolute", left: 0, width: W, top: 250, display: "flex", justifyContent: "center", alignItems: "baseline", filter: "url(#calor8)" }}>
        <span style={{ ...st, opacity: e1, transform: `scale(${(1.3 - 0.3 * e1).toFixed(3)})` }}>140</span>
        <span style={{ ...st, opacity: e2, transform: `scale(${(1.3 - 0.3 * e2).toFixed(3)})` }}>–300 °C</span>
      </div>
    </AbsoluteFill>
  );
};
// o mapa: uma mancha de cinza escura nasce no Vesúvio e desce sobre HERCULANO (em coordenadas do svg do Mapa, que escala 1→1,05 em 52% 55%)
const Escurece: React.FC<{ t: number; a: number; b: number; t0: number }> = ({ t, a, b, t0 }) => {
  const p = sst((t - t0) / 0.9);
  if (p <= 0) return null;
  const s = 1 + 0.05 * lin(t, a, b), sc = (x: number, y: number) => [998.4 + (x - 998.4) * s, 594 + (y - 594) * s];
  const [vx, vy] = sc(1236, 380), [hx, hy] = sc(1116, 486), m = Math.min(1, p * 1.4), cx = vx + (hx - vx) * m, cy = vy + (hy - vy) * m, r = (50 + 120 * p) * s;
  return <div style={{ position: "absolute", left: cx - r * 1.35, top: cy - r, width: r * 2.7, height: r * 2, borderRadius: "50%", filter: "blur(7px)", opacity: 0.95,
    background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(36,34,32,.95) 35%, rgba(58,54,50,.6) 65%, rgba(58,54,50,0) 100%)" }} />;
};
// carimbo do canto (o desenho do filme1a6.tsx, letra 48 px)
const CARIMBOS8 = [{ txt: "LA MAÑANA", de: 553.94, ate: 557.3 }, { txt: "MISENO", de: 603.6, ate: 607.4 }];
const Carimbo8: React.FC<{ t: number }> = ({ t }) => {
  const c = CARIMBOS8.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = 48, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};

// ======================= BLOCO 8 · «La mañana» (552,6–635,0) =======================
// 0 · 552,6–553,85 · junção 7→8: o clipe das almofadas CONTINUA exatamente onde o bloco 7 está (o A toca o e7-k6 de 546,51 a 0,68×:
// em 552,6 o clipe está em 4,148 s; aqui segue igual, sem salto) e a câmera avança para a lamparina da parede, à direita da porta; véu de
// fogo; abre da tocha da direita do grupo na praia (o 1º quadro do e8-k1)
export const J78: Junta = { z0: 552.6, z1: 553.55, s1: 4.8, i0: 553.2, i1: 553.85, cx: 1200, cy: 318, cor: "255,184,104", veu: 0.95, luz: true }; // a lamparina da parede
const J78e: Junta = { ...J78, cx: 1290, cy: 490 }; // a tocha da direita no 1º quadro do e8-k1
P.push({ id: "8.0", a: 552.6, b: 553.2, ate: 553.9, estilo: (t) => sai(t, J78), veu: (t) => <VeuSai t={t} j={J78} />,
  fundo: () => <Clip src={`${K}e7-k6-almohadas`} a={552.6} b={554.0} de={(552.6 - 546.51) * 0.68} vel={0.68} /> });
// 1 · 553,05–556,0 · «En otras partes ya era de día. En Estabia, escribe Plinio,»: a praia no breu, o grupo com almofadas e tochas; o 1º quadro
// do clipe parado, as tochas pulsando e a cinza caindo; a câmera recua da tocha do meio até o enquadramento do clipe, que segue (1v)
P.push({ id: "8.1", a: 553.2, b: 556.0, estilo: (t) => entra(t, J78e), veu: (t) => <BordaEntra t={t} j={J78e} />, fundo: (t) => (
  <Parado src="e8-k1-noche-negra-ini" t={t} a={553.2} b={556.0} s0={1.22} s1={1} ox={1290} oy={490} mares={[[940, 330, 980, 540, 26]]}
    luzes={[[716, 476, 150], [324, 424, 110], [1290, 490, 120], [52, 416, 70]]} fx={[cinza(0, -80, 1536, 1100, 10, 130, 811, 552.5, 170, 40, 3.6)]} />
) });
// 1v · 556,0–561,61 · «…era "una noche más negra y más densa que todas las noches"»: o clipe (0,9×) e o cartão 6.16 no céu escuro
V("8.1v", 556.0, 561.61, `${K}e8-k1-noche-negra`, 0, 0.88, {
  tela: (t) => <Cita t={t} a={557.5} b={561.6} top={110} l={[{ s: "Una noche más negra", t: 557.55 }, { s: "y más densa que todas las noches", t: 559.17 }]}
    fonte="TEXTO REAL · PLINIO, CARTAS 6.16" /> });
// 2 · 561,61–566,0 · «Antes del amanecer, del otro lado del Vesubio, otra ciudad de la costa, Herculano,»: o mapa da baía do bloco 5; MAÑANA
// acende em «amanecer»; HERCULANO pulsa em «otra ciudad» e, em «Herculano», a cinza escura desce do Vesúvio e cobre a cidade
P.push({ id: "8.2", a: 561.61, b: 566.0, fundo: (t) => (
  <AbsoluteFill>
    <Mapa t={t} a={561.61} b={566.0} marcos={[0, 0, 562.08]} foco={{ n: "HERCULANO", t: 564.33 }} />
    <Escurece t={t} a={561.61} b={566.0} t0={565.61} />
  </AbsoluteFill>
) });
// 3 · 566,0–568,25 · «…ya había quedado enterrada.»: Herculano à noite, o brilho da encosta pulsando e escorrendo, a água reflete; em
// «enterrada» a cidade escurece
{
  const n = "e8-02-herculano", q = 10;
  F("8.3", 566.0, 568.25, { nome: n, plano: q, inteira: true, cam: [kp(566.0, 900, 420, 1.12, q), kp(568.3, 960, 450, 1.22, q, "l")],
    luzCena: (t) => 1 + 0.08 * Math.sin(t * 5.1) * Math.sin(t * 1.7),
    fx: [chama(n, "lava83", 1130, 260, 720, 360, q - 0.01, 12, 0.8), luz(1150, 250, q - 0.02, 420, "rgba(255,100,30,.75)", 0.3, 0.3, 2),
      luz(1320, 380, q - 0.02, 260, "rgba(255,120,40,.7)", 0.25, 0.3, 5), chama(n, "agua83", 1060, 850, 520, 260, q - 0.01, 8, 1.1),
      mancha(0, 380, 1536, 1024, q - 0.05, (t) => -0.6 * sst((t - 567.35) / 0.8), 1)] });
}
// 4 · 568,25–573,93 · «No fue la piedra. Fueron corrientes de gas y ceniza ardiendo, que bajaron por la montaña.»: a onda desce a encosta
V("8.4", 568.25, 573.93, `${K}e8-k2-oleada`, 0, 0.865);
// 5 · 573,93–580,03 · «En la mañana llegaron a Pompeya, a temperaturas de entre ciento cuarenta y trescientos grados.»: a nuvem cinza engole os
// telhados (clipe, 0,83×) e «140–300 °C» grande
V("8.5", 573.93, 580.03, `${K}e8-k3-oleada-pompeya`, 0, 0.81, { tela: (t) => <Calor t={t} /> });
// 6 · 580,03–583,2 · «Destruyeron la ciudad, la enterraron…»: a família que ficou (a do bloco 7), lá dentro; pó cai do teto; em «enterraron»
// a chama da lamparina e a vela apagam e o cinza cobre a cena. Ninguém sofre na tela: só a luz que vai embora
{
  const n = "e7-03-adentro", q = 10;
  const cam = [kp(580.03, 760, 560, 1.08, q), kp(583.2, 740, 600, 1.2, q, "l")];
  const fx = [ate(luz(602, 805, q - 0.02, 280, "rgba(255,166,80,.75)", 0.5, 0.25, 1), 581.75, 582.2), ate(chama(n, "lamp86", 602, 800, 60, 90, q - 0.01, 6, 1.5), 581.75, 582.2),
    ate(chama(n, "vela86", 1194, 414, 44, 80, q - 0.01, 5, 1.3), 581.9, 582.3), ate(luz(1194, 420, q - 0.02, 160, "rgba(255,170,90,.7)", 0.35, 0.2, 2), 581.9, 582.3),
    mancha(560, 740, 650, 860, q - 0.03, (u) => -0.9 * sst((u - 581.8) / 0.4), 1), mancha(1160, 370, 1230, 470, q - 0.03, (u) => -0.85 * sst((u - 581.95) / 0.4), 1),
    cinza(250, -30, 1350, 700, q - 0.1, 70, 861, 579.9, 200, 14, 2.8)];
  P.push({ id: "8.6", a: 580.03, b: 583.2, fotoCam: cam, foto: n, plano: q, inteira: true, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} inteira cam={cam} t={t} luzCena={(u) => fogo(u, 0.09) * (1 - 0.55 * sst((u - 581.75) / 0.7))} fx={fx} />
      <Cobre t={t} t0={582.0} t1={583.2} alto={0.5} id="c86" />
    </AbsoluteFill>
  ) });
}
// 7 · 582,9–585,1 · «…y mataron a quienes seguían ahí.»: a rua vazia, coberta de cinza, quase parada (a trilha quase cala); só flocos e bruma
{
  const n = "e8-04-calle-ceniza", q = 10;
  F("8.7", 583.2, 585.1, { nome: n, plano: q, inteira: true, cam: [kp(582.9, 768, 540, 1.04, q), kp(585.2, 768, 516, 1.13, q, "l")], luzCena: () => 0.86,
    fx: [cinza(0, -50, 1536, 1024, q - 0.1, 140, 871, 582.0, 120, 30, 3.8), nevoa(500, 620, q - 0.05, 1400, 260, 22, 0.28, 2, "200,198,194")] }, { fade: 0.6 });
}
// 8 · 585,1–592,27 · «Los baños de Julia, la taberna de la escalera, la casa de Cecilio: todo quedó bajo la ceniza.»: os lugares dos blocos 2–3,
// no mesmo enquadramento do 6.9 (lá caía a pedra); a cor some e a cinza sobe do chão até cobrir; a casa segura até «ceniza»
{
  const n = "c1-12-banos", q = ds(n, 2);
  P.push({ id: "8.8a", a: 585.1, b: 586.95, fotoCam: [kp(585.1, 700, 560, 1.12, q), kp(586.95, 730, 600, 1.22, q, "l")], foto: n, plano: q, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} cam={[kp(585.1, 700, 560, 1.12, q), kp(586.95, 730, 600, 1.22, q, "l")]} t={t} luzCena={() => 0.72} tom="saturate(0.6) sepia(0.12)"
        fx={[cinza(0, -100, 1536, 1024, ds(n, 3) - 0.1, 120, 881, 585.0, 230, 40, 3.6), chama(n, "agua88", 540, 820, 700, 360, q, 7, 0.8)]} />
      <Cobre t={t} t0={585.15} t1={586.9} alto={0.34} id="c88a" />
    </AbsoluteFill>
  ) });
}
{
  const n = "b3-01-taberna", q = ds(n, 2);
  const cam = [kp(586.95, 900, 560, 1.15, q), kp(588.75, 950, 570, 1.26, q, "l")];
  P.push({ id: "8.8b", a: 586.95, b: 588.7, fotoCam: cam, foto: n, plano: q, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} cam={cam} t={t} luzCena={() => 0.68} tom="saturate(0.6) sepia(0.12)"
        fx={[cinza(1250, 60, 1536, 980, ds(n, 3) + 0.5, 70, 882, 586.8, 230, 40, 3.6), poeira(700, 100, 1300, 900, ds(n, 2) - 0.2, 50, 883, "200,196,190", 0.8)]} />
      <Cobre t={t} t0={587.0} t1={588.65} alto={0.34} id="c88b" />
    </AbsoluteFill>
  ) });
}
{
  const n = "c1-08-silla", q = ds(n, 2);
  const cam = [kp(588.7, 820, 560, 1.15, q), kp(592.3, 880, 610, 1.3, q, "l")];
  P.push({ id: "8.8c", a: 588.7, b: 592.27, fotoCam: cam, foto: n, plano: q, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} cam={cam} t={t} luzCena={() => 0.66} tom="saturate(0.6) sepia(0.12)"
        fx={[cinza(0, 0, 460, 660, ds(n, 1) + 0.3, 60, 884, 588.5, 200, 30, 3.4), poeira(100, 100, 1300, 900, ds(n, 2) - 0.2, 70, 885, "200,196,190", 0.85)]} />
      <Cobre t={t} t0={588.8} t1={591.1} alto={0.42} id="c88c" />
    </AbsoluteFill>
  ) });
}
// 9 · 592,27–596,74 · «En la playa de Estabia, el almirante se levantó, cayó, y no volvió a moverse.»: os dois criados o ajudam a sentar, ele
// deita de novo sobre a vela (Kling de 1,15 s, 1,13×: deita entre 594,4 e 595,5, em «cayó») e o último quadro fica parado: quieto.
// Sem sangue; o esforço de levantar dura ≈ 1 s de tela
V("8.9", 592.27, 595.68, `${K}e8-k4-playa-almirante`, 1.1, 1.12);
P.push({ id: "8.9b", a: 595.68, b: 596.74, fundo: (t) => (
  <Parado src="e8-k4-playa-almirante-fim" t={t} a={595.68} b={596.9} s0={1} s1={1.07} ox={760} oy={700} luzes={[[732, 592, 80], [1300, 740, 90]]} mares={[[600, 230, 1320, 230, 18]]}
    fx={[cinza(0, -80, 1536, 1100, 10, 110, 891, 595.0, 140, 30, 3.6)]} />
) });
// 10 · 596,74–603,49 · «Dos días después, cuando volvió la luz, encontraron su cuerpo intacto, sin heridas, vestido como estaba.»: o corpo
// em paz sobre o pano, na praia; o cinza sai e a luz do dia volta em «volvió la luz»; a câmera chega devagar ao rosto sereno
{
  const n = "e8-05-cuerpo", q = 10;
  const cam = [kp(596.74, 740, 540, 1.05, q), kp(603.5, 580, 640, 1.32, q, "o")];
  P.push({ id: "8.10", a: 596.74, b: 603.49, fotoCam: cam, foto: n, plano: q, inteira: true, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} inteira cam={cam} t={t} luzCena={(u) => 0.42 + 0.58 * sst((u - 597.85) / 1.7)}
        fx={[chama(n, "mar810", 1150, 370, 760, 170, q - 0.01, 6, 0.9), cinza(0, -50, 1536, 1024, q - 0.1, 60, 8101, 596.0, 120, 30, 3)]} />
      <Veu o={0.5 * (1 - sst((t - 597.85) / 1.9))} />
    </AbsoluteFill>
  ) });
}
// 11 · 603,49–607,73 · «En Miseno, esa mañana, Plinio y su madre por fin salieron de la ciudad.»: os dois na multidão; o 1º quadro do clipe
// parado com a cinza caindo, a câmera recua até o enquadramento, e o clipe anda (0,9×, 0–1,9 s); carimbo «MISENO»
P.push({ id: "8.11", a: 603.49, b: 605.6, fundo: (t) => (
  <Parado src="e8-k5-huida-ini" t={t} a={603.49} b={605.6} s0={1.12} s1={1} ox={980} oy={420}
    fx={[cinza(0, -80, 1536, 1100, 10, 90, 8111, 603.0, 160, 40, 3.2), nevoa(300, 420, 9.9, 1700, 300, 30, 0.2, 4, "200,198,194")]} />
) });
V("8.11v", 605.6, 607.73, `${K}e8-k5-huida`, 0, 0.9);
// 12 · 607,73–615,88 · «Ella le rogó que huyera solo. Era mayor y le pesaba el cuerpo; moriría en paz si no era la causa de su muerte.»: a mãe
// segura o braço dele e pede; a câmera fica nela e, em «su muerte», passa ao rosto dele
{
  const n = "e8-06-ruego", q = 10;
  F("8.12", 607.73, 615.88, { nome: n, plano: q, inteira: true, cam: [kp(607.73, 640, 440, 1.2, q), kp(612.4, 600, 420, 1.32, q), kp(615.88, 860, 400, 1.34, q, "io")],
    fx: [cinza(0, -50, 1536, 1024, q - 0.1, 80, 8121, 607.0, 150, 36, 3.2), nevoa(300, 470, q - 0.05, 1700, 320, 26, 0.24, 6, "200,198,194")] });
}
// 13 · 615,88–618,92 · «Él la tomó de la mano y la obligó a apurar el paso.»: o resto do clipe (1,92–5,0 s): ele aperta a mão e a puxa
V("8.13", 615.88, 618.92, `${K}e8-k5-huida`, 1.92, 1.0);
// 14 · 618,92–624,43 · «Y entonces, también sobre ellos, cayó la oscuridad. No como una noche sin luna:»: a nuvem negra baixa sobre a estrada
// (Kling, 0,915×) e a luz some por código até quase preto
V("8.14", 618.92, 624.43, `${K}e8-k6-oscuridad`, 0, 0.895, { estilo: (t) => ({ filter: `brightness(${(1 - 0.82 * sst((t - 620.6) / 3.8)).toFixed(3)})` }) });
// 15 · 624,43–626,45 · «como un cuarto cerrado con la lámpara apagada.»: a lamparina do Plínio (e7-08) de perto, no escuro; em «apagada» ela
// apaga e fica preto
{
  const n = "e7-08-plinio-lee", q = 10;
  F("8.15", 624.43, 626.45, { nome: n, plano: q, inteira: true, cam: [kp(624.43, 560, 660, 1.6, q), kp(626.45, 470, 720, 1.95, q, "l")],
    luzCena: (t) => 0.62 * fogo(t, 0.1) * (1 - sst((t - 626.06) / 0.28)),
    fx: [chama(n, "lamp815", 406, 738, 60, 96, q - 0.01, 6, 1.6), luz(406, 742, q - 0.02, 300, "rgba(255,166,80,.8)", 0.45, 0.25, 4)] });
}
// 16 · 626,45–630,9 · «"Se oían alaridos de mujeres, llantos de niños, gritos de hombres".»: quase preto; só a citação em branco e o selo 6.20
P.push({ id: "8.16", a: 626.45, b: 630.9, fundo: (t) => (
  <AbsoluteFill style={{ background: "#040303" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(60,56,52,.35), rgba(0,0,0,0) 100%)", opacity: 0.6 + 0.4 * Math.sin(t * 0.8) }} />
  </AbsoluteFill>
), tela: (t) => <Cita t={t} a={627.0} b={630.85} top={250} fs={94} fundo={false}
  l={[{ s: "Se oían alaridos de mujeres,", t: 627.13 }, { s: "llantos de niños,", t: 628.65 }, { s: "gritos de hombres", t: 629.48 }]} fonte="TEXTO REAL · PLINIO, CARTAS 6.20" /> });
// 17 · 630,9–635,0 · «Los dos sobrevivieron.»: mãe e filho abraçados sob a cinza; a luz cinza volta devagar, a câmera se afasta; segura até
// 634 e escurece até 635,0 (o fim do filme)
{
  const n = "e8-07-sobrevivieron", q = 10;
  F("8.17", 630.9, FIM8, { nome: n, plano: q, inteira: true, cam: [kp(630.9, 640, 440, 1.25, q), kp(FIM8, 690, 470, 1.12, q, "o")],
    luzCena: (t) => 0.92 * sst((t - 630.9) / 2.3),
    fx: [cinza(0, -50, 1536, 1024, q - 0.1, 60, 8171, 630.0, 110, 26, 3), nevoa(600, 520, q - 0.05, 1600, 300, 18, 0.2, 8, "210,208,204")] });
}
export const PLANOS_CAP8 = P;

export const FilmeCap8: React.FC<{ fim?: boolean }> = ({ fim = true }) => {
  const t = useCurrentFrame() / FPS;
  if (t < INI8) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, fim = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= fim) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  const preto = fim ? lin(t, 634.0, FIM8 - 0.03) : 0;
  return (
    <AbsoluteFill>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
      {atual.tela?.(t)}
      <Carimbo8 t={t} />
      {preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto }} /> : null}
    </AbsoluteFill>
  );
};
