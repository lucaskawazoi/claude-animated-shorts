import "./medidas";
// Capítulo 2 do ECR3 «Garbo» (92,77 → 152,05 s, «primero, hazte nazi»). Uma câmera só, três lugares e dois mapas.
// A · Madri, o escritório alemão (abre vazio: o capítulo 1 chega mergulhando nesta pintura). O Juan surge de trás da
//     mesa com o dedo erguido («el primer truco»); o truque em três cartões sobre a mesa (LOS INGLESES NO LO QUIEREN →
//     ESPÍA DE LOS ALEMANES → ALGO QUE OFRECER); os cartões voam; o Juan entra de funcionário, o alemão desconfia; a ficha
//     «SE PRESENTA COMO» se escreve linha a linha; IMPACTO no «creen»: ACEPTADO.
// B · na mesa pousam a tinta, o maço e a ORDEN (com um mapinha: Madri → Londres); a câmera mergulha no mapinha →
// C · o mapa: a linha para Londres leva um X, a nova vai para Lisboa (IMPACTO no «Lisboa»); a foto do quarto presa em
//     Lisboa é a porta →
// D · o quarto de Lisboa: o Juan escreve o informe «desde Inglaterra»; caem o guia, o livro da marinha e as revistas; o
//     guia desdobra o mapa da Grã-Bretanha → mergulho no mapa → Glasgow, o informe à máquina, IMPACTO no «vino» (a garrafa
//     cai), ESCOCIA, o uísque, o vinho riscado; o informe voa até a lente →
// E · Madri: «¿POR QUÉ FUNCIONÓ?»; o alemão lê sério; dois balões iguais, «GLASGOW: ?», o dele e o da foto do Juan na
//     mesa; IMPACTO no «Nada»; mergulho na foto →
// F · Lisboa de novo: a pasta «?» cai na mesa ao lado do Juan, que não vê (fio plantado; o capítulo 5 abre a pasta:
//     importe PastaIncognita daqui); SUSCRÍBETE carimbado na pasta; 27 bonecos de papel em branco brotam na beira da
//     mesa; uma lupa inglesa pousa na carta e a câmera mergulha na lente → a mesa inglesa (capítulo 3).
// Nenhum símbolo nazista: «fanático de Hitler» é só uma linha datilografada na ficha falsa.
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md § «Capítulo 2».
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BGP, F, K, O, T, clamp, mergulho, outC } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, SIGN, Retrato, portalL, Stamp, nitido, figura } from "../camadas";
import type { Fig, V2 } from "../camadas";
import { DIR, asp, io, proj, esc, desl, pop, kfoco, segura, hud, Ttela, Htela, longe, FONTES, GIZ, MAQ, Regua, Voo, Pino, DS_MAD, MESA_D } from "./cap0";
import type { Ret } from "./cap0";
import { MAPA_D, mapa, pino, mapaW } from "./mapa";
import MAPAS from "./mapas.json";

export const CARDS: Card[] = []; // sem foto real neste capítulo (as provas são os objetos e a frase do informe)

// ---------------------------------------------------------------------------------------------------------------------
// tempos (cortes no quadro exato) e utilidades
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
export const C2_A = 92.77, C2_B = 152.05;
export const HITS2 = { creen: 108.3, lisboa: 115.57, vino: 133.38, nada: 142.12 };
const T_AB = fr(3263), T_BC = fr(3428), T_CD = fr(3482), T_DE = fr(3498), T_EF = fr(3852), T_FG = fr(4016), T_GH = fr(4091), T_HI = fr(4277), T_IJ = fr(4295);
const sz = (px: number, d: number) => (px * PX * d) / F;            // altura em mundo de px da pintura na profundidade d
const sc = (t: number, h: number) => 1.03 + 0.12 * Math.exp(-(t - h) / 0.17); // empurrão que o impacto ainda deixa em t
const comp = (cam: Key[], t: number, h: number, d: number): [V2, number] => { const c = camAt(cam, t); return [[c[1], c[2]], d - (d - c[3]) / sc(t, h)]; };
// queda do alto com quique (deslocamento vertical em mundo, negativo = para cima)
const queda = (t: number, a: number, dur = 0.28, alto = 700) => {
  const u = clamp((t - a) / dur), b = t > a + dur ? Math.exp(-(t - a - dur) * 9) * Math.abs(Math.sin((t - a - dur) * 24)) * 22 : 0;
  return -alto * (1 - u * u) - b;
};
const cai = (d: number, a: number, dur = 0.28, alto = 700, rot = 0) => (t: number) => ({ ...desl(d, 0, queda(t, a, dur, alto)), rot: rot * (1 - clamp((t - a) / dur)) });
const PAP_BG = "linear-gradient(170deg, #fbf6e6, #eadfc2)";
const MAPLAB: React.CSSProperties = { color: "#2a1a0e", fontFamily: "Baloo", WebkitTextStroke: "7px #f4ecd6", paintOrder: "stroke fill", letterSpacing: 3 };
const GIZ2: React.CSSProperties = { ...GIZ, WebkitTextStroke: "7px rgba(24,16,10,.8)", paintOrder: "stroke fill" };

// ---------------------------------------------------------------------------------------------------------------------
// peças de papel
// ---------------------------------------------------------------------------------------------------------------------
// cartão do truque (260 × 210): número em vermelho e duas linhas que se escrevem
const Carta: React.FC<{ w: number; h: number; n: string; l1: string; l2: string; from: number }> = ({ w, h, n, l1, l2, from }) => {
  const NOW = useNow(), p = clamp((NOW - from - 0.18) / 0.4);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 260, height: 210, transform: `scale(${w / 260})`, transformOrigin: "0 0", background: PAP_BG,
        border: "4px solid #3a2617", borderRadius: 10, boxSizing: "border-box", boxShadow: "0 6px 12px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 14, top: 4, fontFamily: "Baloo", fontSize: 40, color: "#b0281c" }}>{n}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: "Baloo", fontSize: 32, lineHeight: "44px", color: "#2a1a0e",
          whiteSpace: "nowrap", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{l1}<br />{l2}</div>
      </div>
    </div>
  );
};
// seta a lápis vermelho entre dois cartões
const Seta: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = io(lin(NOW, from, from + 0.3));
  return <svg viewBox="0 0 100 60" style={{ width: w, height: h, overflow: "visible" }}>
    <path d="M 6 30 L 80 30" stroke="#b0281c" strokeWidth={9} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${p} 1`} />
    {p > 0.95 ? <path d="M 62 12 L 90 30 L 62 48" stroke="#b0281c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
  </svg>;
};
// linha datilografada que aparece letra a letra
const Datilo: React.FC<{ txt: string; from: number; dur?: number; style: React.CSSProperties }> = ({ txt, from, dur = 0.45, style }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const n = Math.ceil(clamp((NOW - from) / dur) * txt.length);
  return <div style={style}>{txt.slice(0, n)}</div>;
};
// a ficha falsa (340 × 460): como ele se apresenta, linha a linha; ACEPTADO no «creen»
const Ficha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), L: React.CSSProperties = { position: "absolute", left: 18, fontFamily: MAQ, fontWeight: 700, fontSize: 27, color: "#1d1813", whiteSpace: "nowrap" };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 340, height: 460, transform: `scale(${w / 340})`, transformOrigin: "0 0", background: PAP_BG,
        border: "3px solid #6b5636", boxSizing: "border-box", boxShadow: "0 6px 14px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 334, height: 14, background: "#8a6a3a" }} />
        {NOW >= 102.44 ? <div style={{ position: "absolute", left: 18, top: 28, fontFamily: MAQ, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: "#8a1f14" }}>SE PRESENTA COMO:</div> : null}
        <Regua x={18} y={66} w={298} e={2} />
        <Datilo txt="FUNCIONARIO ESPAÑOL" from={102.8} style={{ ...L, top: 92 }} />
        <Datilo txt="FANÁTICO DE HITLER" from={104.11} style={{ ...L, top: 152 }} />
        <Datilo txt="VIAJA A LONDRES" from={105.52} style={{ ...L, top: 212 }} />
        {[118, 178, 238].map((y) => <Regua key={y} x={18} y={y + 14} w={298} e={1} />)}
        {NOW >= 108.62 ? <div style={{ position: "absolute", left: 20, top: 286, width: 300, height: 104 }}><Stamp txt="ACEPTADO" from={108.62} rot={-11} w={300} h={104} /></div> : null}
      </div>
    </div>
  );
};
// a ORDEN dos alemães (460 × 600): título, a ordem que se escreve e a moldura do mapinha (o mapinha é o portal, à parte)
export const OR_W = 460, OR_H = 600, OR_MAPA = { x: 30, y: 244, w: 400, h: 267 };
const Orden: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p1 = clamp((NOW - 111.48) / 1.15), p2 = clamp((NOW - 112.89) / 0.4);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: OR_W, height: OR_H, transform: `scale(${w / OR_W})`, transformOrigin: "0 0", background: PAP_BG,
        boxShadow: "0 8px 16px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 6, textAlign: "center", fontFamily: "Baloo", fontSize: 70, letterSpacing: 6, color: "#1d1813" }}>ORDEN</div>
        <div style={{ position: "absolute", left: 60, top: 98, width: 340, height: 4, background: "#8a1f14" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: "Baloo", fontSize: 34, lineHeight: "42px", color: "#2a1a0e", whiteSpace: "nowrap",
          clipPath: `inset(0 ${(1 - p1) * 100}% 0 0)` }}>armar una red de espías</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 158, textAlign: "center", fontFamily: "Baloo", fontSize: 40, lineHeight: "48px", color: "#2a1a0e", whiteSpace: "nowrap" }}>
          <span style={{ opacity: p1 > 0.98 ? 1 : 0 }}>en </span><span style={{ color: "#b0281c", display: "inline-block", clipPath: `inset(0 ${(1 - p2) * 100}% 0 0)` }}>INGLATERRA</span>
        </div>
        <div style={{ position: "absolute", left: OR_MAPA.x - 6, top: OR_MAPA.y - 6, width: OR_MAPA.w + 12, height: OR_MAPA.h + 12, background: "#3a2617" }} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// o traço sobre o mapa: a janela que o portal da ORDEN mostra (x0 100, y0 1200, 2700 × 1800 px de mapa-europa.jpg), a
// mesma no mapinha e no plano do mapa (c2-mapa-iberia.jpg sai de ~/.local/share/my-hub/ecos-camadas/ecr3-garbo/cap2-trab/mapa-iberia.py)
// ---------------------------------------------------------------------------------------------------------------------
const CROP = { x0: 100, y0: 1200, w: 2700, h: 1800 };
const PINOS = (MAPAS as unknown as Record<string, { pinos: Record<string, number[]> }>)["mapa-europa"].pinos;
const cp = (l: string): V2 => [PINOS[l][0] - CROP.x0, PINOS[l][1] - CROP.y0];
const CARD_CP: V2 = [700 - CROP.x0, 2050 - CROP.y0], CARD_CW = 520, CARD_CH = 520 / 1.5;  // a foto de Lisboa (px de mapa)
const Traco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), M = cp("madrid"), L = cp("londres"), S = cp("lisboa");
  const x1 = io(lin(NOW, 114.36, 114.52)), x2 = io(lin(NOW, 114.48, 114.64)), apaga = 1 - 0.55 * lin(NOW, 114.8, 115.15);
  const v = io(lin(NOW, 115.37, 115.62)), E: V2 = [M[0] + (S[0] - M[0]) * v, M[1] + (S[1] - M[1]) * v];
  const u = (2176 - 1790) / (2176 - 943), X: V2 = [M[0] + (L[0] - M[0]) * u, M[1] + (L[1] - M[1]) * u], R = 115;   // o X no meio do caminho
  const lab: React.CSSProperties = { fontFamily: "Baloo", fontSize: 104, fill: "#2a1a0e", stroke: "#f4ecd6", strokeWidth: 22, paintOrder: "stroke fill", letterSpacing: 4 } as React.CSSProperties;
  const tl = (M[1] - 360) / (M[1] - L[1]), LB: V2 = [M[0] + (L[0] - M[0]) * tl + 50, 360];   // rótulo de Londres perto do alto, à direita da linha
  return (
    <svg viewBox={`0 0 ${CROP.w} ${CROP.h}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
      <g opacity={apaga}>
        <line x1={M[0]} y1={M[1]} x2={L[0]} y2={L[1]} stroke="#3a2617" strokeWidth={18} strokeDasharray="56 36" strokeLinecap="round" />
        <text x={LB[0]} y={LB[1]} style={lab}>LONDRES ↑</text>
      </g>
      {x1 > 0 ? <line x1={X[0] - R} y1={X[1] - R} x2={X[0] - R + 2 * R * x1} y2={X[1] - R + 2 * R * x1} stroke="#c81e1e" strokeWidth={30} strokeLinecap="round" /> : null}
      {x2 > 0 ? <line x1={X[0] + R} y1={X[1] - R} x2={X[0] + R - 2 * R * x2} y2={X[1] - R + 2 * R * x2} stroke="#c81e1e" strokeWidth={30} strokeLinecap="round" /> : null}
      {v > 0 ? <line x1={M[0]} y1={M[1]} x2={E[0]} y2={E[1]} stroke="#c81e1e" strokeWidth={20} strokeDasharray="56 36" strokeLinecap="round" /> : null}
      {NOW >= 115.65 ? <line x1={CARD_CP[0] + CARD_CW / 2 - 30} y1={CARD_CP[1] + CARD_CH / 2 - 20} x2={S[0]} y2={S[1]} stroke="rgba(190,30,26,.9)" strokeWidth={8} /> : null}
      <circle cx={M[0]} cy={M[1]} r={26} fill="#2a1a0e" stroke="#f4ecd6" strokeWidth={8} />
      <text x={M[0] + 46} y={M[1] + 96} style={lab}>MADRID</text>
      {NOW >= HITS2.lisboa ? <text x={S[0] - 190} y={S[1] - 70} style={{ ...lab, fill: "#8a1f14" }}>LISBOA</text> : null}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// A · Madri (92,77 → T_AB): o Juan surge com a ideia, os três cartões, o funcionário e o alemão, a ficha, ACEPTADO
// ---------------------------------------------------------------------------------------------------------------------
const madridL = (cam: Key[], a: number, b: number, extra: Partial<Layer> = {}) => BGP("prof/cen-oficina-madrid", DS_MAD).map((L) => ({ ...L, ...extra })).flatMap((L) => longe(L, cam, a, b));
const T_NIT = 93.9; // até aqui as fatias ficam nítidas (casam com o portal do capítulo 1); depois ganham profundidade
const JI = "c2-juan-idea", JI_D = 12.5, JI_HW = sz(451, JI_D), JI_P: V2 = Wp(560, 747, JI_D);   // à direita do abajur (em 410 a cúpula tapava o dedo erguido)
const juanIdea: Layer = { ...Pg(JI, JI_P[0], JI_P[1], JI_D, JI_HW, { life: 0.6 }), from: 92.95, to: 100.4,
  mv: (t) => desl(JI_D, 0, sz(330, JI_D) * (1 - outC(lin(t, 93.1, 93.48)) + io(lin(t, 99.98, 100.3)))) };          // de trás da mesa, e volta
const JF = "c2-juan-funcionario", JF_D = 9.9, JF_HW = sz(540, JF_D), JF_P: V2 = Wp(185, 868, JF_D);
const juanFunc: Layer = { ...Pg(JF, JF_P[0], JF_P[1], JF_D, JF_HW, { life: 0.5 }), from: 100.36,
  mv: (t) => desl(JF_D, -sz(420, JF_D) * (1 - outC(lin(t, 100.36, 101.0))), t < 101.0 ? -Math.abs(Math.sin((t - 100.36) * 11)) * 14 : 0) };   // entra andando pela esquerda
const AD = "c2-aleman-duda", AL_D = 9.4, AL_HW = sz(600, AL_D), AL_P: V2 = Wp(928, 885, AL_D);
const alemanDuda: Layer = { ...Pg(AD, AL_P[0], AL_P[1], AL_D, AL_HW, { life: 0.5, flip: true }), from: 94.9 };   // olha para a esquerda (para o Juan)
// os três cartões em pé no tampo (x 360 · 480 · 600 da pintura), baixos o bastante para o rosto do Juan ficar acima deles
const CD = 10.7, CW = sz(100, CD), CH = sz(80.8, CD), CARTA_Y = 531 - 40.4;
const CARTAS: [number, string, string, number][] = [[360, "LOS INGLESES", "NO LO QUIEREN", 95.42], [480, "ESPÍA DE", "LOS ALEMANES", 96.97], [600, "ALGO QUE", "OFRECER", 99.29]];
const voa = (t: number) => io(lin(t, 100.2, 100.48)); // os cartões saem voando quando a fala acaba
const cartas: Layer[] = CARTAS.map(([px, l1, l2, a], i) => H((w, h) => <Carta w={w} h={h} n={`${i + 1}`} l1={l1} l2={l2} from={a} />, Wp(px, CARTA_Y, CD)[0], Wp(px, CARTA_Y, CD)[1], CD, CW, CH,
  { from: a, to: 100.5, mv: (t) => ({ ...desl(CD, 0, queda(t, a, 0.25, 500) - 900 * voa(t)), rot: 5 * (i - 1) * (1 - clamp((t - a) / 0.25)) - 14 * voa(t), o: 1 - voa(t) }) }));
const setas: Layer[] = [[420, 96.62], [540, 98.46]].map(([px, a]) => H((w, h) => <Seta w={w} h={h} from={a} />, Wp(px, 490, CD - 0.01)[0], Wp(px, 490, CD - 0.01)[1], CD - 0.01, sz(19, CD), sz(11.5, CD),
  { from: a, to: 100.5, mv: (t) => ({ ...desl(CD, 0, -900 * voa(t)), o: 1 - voa(t) }) }));
// a ficha em pé no tampo (x 385–555)
const FI_D = 10.72, FI_W = sz(170, FI_D), FI_H = sz(230, FI_D), FI_C: V2 = Wp(470, 531 - 115, FI_D);
const ficha: Layer = H((w, h) => <Ficha w={w} h={h} />, FI_C[0], FI_C[1], FI_D, FI_W, FI_H, { from: 101.3, to: 112.0, mv: cai(FI_D, 101.3, 0.28, 600, -6) });
const CAM_A: Key[] = [
  K(C2_A, [0, 0], 0, 0),
  ...segura(93.6, 94.95, Wp(560, 420, JI_D), 5.8, 0, "io"),         // «el primer truco»: o Juan de dedo erguido
  ...segura(95.32, 98.15, Wp(440, 440, CD), 6.6, 0, "io"),           // cartões 1 e 2, o Juan atrás
  ...segura(98.45, 100.2, Wp(490, 432, CD), 6.3, 0, "io"),           // os três
  ...segura(101.0, 102.42, Wp(600, 570, MESA_D), 1.6, 0, "io"),      // os dois frente a frente, de corpo inteiro; a ficha cai na mesa
  ...segura(102.85, 106.45, Wp(470, 440, FI_D), 6.1, 0, "io"),       // a ficha se escreve (nada se mexe)
  ...segura(107.0, HITS2.creen, Wp(690, 420, FI_D), 5.3, 0, "io"),   // «Dudan un poco»: o alemão e a ficha
  K(108.55, Wp(560, 430, FI_D), 5.9, 0, "o"), K(T_AB, Wp(560, 430, FI_D), 5.9, 0, "l"), // IMPACTO: ACEPTADO
];
const sMadA: Shot = { a: C2_A, b: T_AB, fade: 0, hits: [HITS2.creen], atmos: { poeira: 22, seed: 23, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => kfoco(t, [[C2_A, 23], [93.5, JI_D], [95.0, JI_D], [95.3, CD], [100.2, CD], [100.8, 10.2], [102.5, 10.2], [102.8, FI_D], [106.5, FI_D], [107.0, 9.9], [108.3, FI_D]]),
  layers: [FONTES, ...nitido(BGP("prof/cen-oficina-madrid", DS_MAD)).map((L) => ({ ...L, to: T_NIT })).flatMap((L) => longe(L, CAM_A, C2_A, T_NIT)),
    ...madridL(CAM_A, T_NIT, T_AB, { from: T_NIT }), juanIdea, juanFunc, alemanDuda, ...cartas, ...setas, ficha],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · Madri (T_AB → T_BC): a tinta, o maço e a ORDEN pousam na mesa; mergulho no mapinha da ORDEN
// ---------------------------------------------------------------------------------------------------------------------
const TI_D = 10.7, TI_H = sz(78, TI_D), TI_C: V2 = [Wp(640, 0, TI_D)[0], Wp(0, 531, TI_D)[1] - TI_H / 2];
const tinta: Layer = O("tinta-invisible", TI_C[0], TI_C[1], TI_D, TI_H, { from: 109.1, sharp: true, mv: cai(TI_D, 109.1, 0.3, 700, 8) });
const FA_D = 10.69, FA_W = sz(132, FA_D), FA_H = FA_W / asp("fajo"), FA_C: V2 = [Wp(330, 0, FA_D)[0], Wp(0, 531, FA_D)[1] - FA_H / 2];
const fajo: Layer = O("fajo", FA_C[0], FA_C[1], FA_D, FA_H, { from: 110.22, sharp: true, mv: cai(FA_D, 110.22, 0.28, 700, -10) });
const OR_D = 10.66, ORW = sz(230, OR_D), ORH = sz(300, OR_D), OR_C: V2 = Wp(470, 381, OR_D);
const orden: Layer = H((w, h) => <Orden w={w} h={h} />, OR_C[0], OR_C[1], OR_D, ORW, ORH, { from: 111.0, mv: cai(OR_D, 111.0, 0.28, 650) });
// o mapinha (portal): 200 × 133,3 px da pintura, no lugar da moldura da ORDEN
const MP_D = 10.65, MP_C: V2 = Wp(470, 231 + ((OR_MAPA.y + OR_MAPA.h / 2) / OR_H) * 300, MP_D), MP_HP = 133.33 * PX;
const MapaPortal: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
    <Img src={staticFile(DIR + "c2-mapa-iberia.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
    <Traco w={w} h={h} />
  </div>
);
const mapinha: Layer = portalL((w, h) => <MapaPortal w={w} h={h} />, MP_C[0], MP_C[1], MP_D, MP_HP, { from: 111.0, mv: cai(MP_D, 111.0, 0.28, 650) });
const [B0, ZB0] = comp(CAM_A, T_AB, HITS2.creen, FI_D);
const OR_T: V2 = Wp(470, 381, OR_D);
const CAM_B: Key[] = [
  ...segura(T_AB, 108.95, B0, ZB0, 0, "l"),
  ...segura(109.3, 109.95, Wp(615, 450, TI_D), 6.3, 0, "io"),       // a tinta (a ficha carimbada ao lado)
  ...segura(110.35, 110.85, Wp(345, 470, FA_D), 6.3, 0, "io"),      // o maço (o Juan olha)
  ...segura(111.25, 113.72, OR_T, 5.6, 0, "io"),                    // a ORDEN se escreve
  ...mergulho(113.72, T_BC, OR_T, 5.6, MP_C, MP_D, MP_HP).slice(1),
];
const sMadB: Shot = { a: T_AB, b: T_BC, fade: 0, atmos: { poeira: 22, seed: 23, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => (t < 113.72 ? FI_D : FI_D + 10 * lin(t, 113.9, T_BC)),
  layers: [FONTES, ...madridL(CAM_B, T_AB, T_BC), juanFunc, alemanDuda, ficha, tinta, fajo, orden, mapinha].flatMap((L) => (L.html && L.d < 11 && L !== FONTES ? longe(L, CAM_B, T_AB, T_BC, 0.6) : [L])),
  cam: CAM_B };

// ---------------------------------------------------------------------------------------------------------------------
// C · o mapa (T_BC → T_DE): X na linha para Londres, a nova linha para Lisboa (IMPACTO), a foto do quarto; mergulho nela
// ---------------------------------------------------------------------------------------------------------------------
const MW = (px: number, py: number): V2 => mapaW("mapa-europa", px, py);
const C_CROP: V2 = MW(CROP.x0 + CROP.w / 2, CROP.y0 + CROP.h / 2), Z_CROP = MAPA_D - (CROP.w * MAPA_D) / 2100;  // a câmera que vê a janela do portal
const traco: Layer = H((w, h) => <Traco w={w} h={h} />, C_CROP[0], C_CROP[1], MAPA_D - 0.02, (CROP.w * 2 * (MAPA_D - 0.02)) / MAPA_D, (CROP.h * 2 * (MAPA_D - 0.02)) / MAPA_D);
const LIS_W = pino("mapa-europa", "lisboa");
const pinoLis: Layer = H((w, h) => <Pino w={w} h={h} from={HITS2.lisboa} />, LIS_W[0], LIS_W[1], MAPA_D - 0.03, 90, 90, { from: HITS2.lisboa });
// o quarto de Lisboa com o Juan escrevendo: é o mesmo enquadramento do plano D em z = 0
const DS_LIS = [40, 37.71, 19.28, 9.1, 6];
const JL_D = 19.0, JL_HW = sz(460, JL_D), JL_P: V2 = Wp(1190, 705, JL_D);
const JUAN_LIS: Fig = { src: "c2-juan-escribe", x: JL_P[0], yF: JL_P[1], d: JL_D, hw: JL_HW, flip: true };
const CARD_D = MAPA_D - 0.04, CARD_C: V2 = MW(CARD_CP[0] + CROP.x0, CARD_CP[1] + CROP.y0), CARD_HP = (CARD_CH * 2 * F) / CARD_D;
const fotoLis: Layer = portalL((w, h) => <Retrato bg="cen-lisboa-cuarto" figs={[JUAN_LIS]} w={w} h={h} moldura="foto" sepia={[116.1, 116.55]} />, CARD_C[0], CARD_C[1], CARD_D, CARD_HP,
  { from: 115.65, mv: (t) => ({ s: pop(t, 115.65, 0.3), rot: -3 * (1 - io(lin(t, 115.65, 116.0))) }) });
const PUSH_T: V2 = [-1400, 2266];
const CAM_C: Key[] = [
  ...segura(T_BC, HITS2.lisboa, C_CROP, Z_CROP, 0, "l"),            // «no va a Londres»: o X
  K(115.85, PUSH_T, -0.5, 0, "o"), K(T_CD, [PUSH_T[0] + 6, PUSH_T[1] + 2], -0.42, 0, "l"),   // IMPACTO: Lisboa
];
const mapaC = [FONTES, ...mapa("mapa-europa"), traco, pinoLis, fotoLis];
const sMapaC: Shot = { a: T_BC, b: T_CD, fade: 0, hits: [HITS2.lisboa], focus: MAPA_D, layers: mapaC, cam: CAM_C };
const [D0, ZD0] = comp(CAM_C, T_CD, HITS2.lisboa, MAPA_D);
const sMapaD: Shot = { a: T_CD, b: T_DE, fade: 0, focus: MAPA_D, layers: mapaC, cam: mergulho(T_CD, T_DE, D0, ZD0, CARD_C, CARD_D, CARD_HP) };

// ---------------------------------------------------------------------------------------------------------------------
// D · Lisboa (T_DE → T_EF): o Juan escreve o informe «desde Inglaterra»; guia, livro, revistas; o guia desdobra o mapa
// ---------------------------------------------------------------------------------------------------------------------
// a fatia p1 do original tem uma mesa fantasma atrás da mesa (aparecia dobrada com a câmera andando): cópia limpa
const lisboaL = (cam: Key[], a: number, b: number) => BGP("prof/cen-lisboa-cuarto", DS_LIS).map((L, i) => (i === 1 ? { ...L, src: "prof/c2-lisboa-cuarto-p1.png" } : L)).flatMap((L) => longe(L, cam, a, b));
const FOLHA: V2 = pt(JUAN_LIS.src, JL_P[0], 0.645, 0.43, JL_HW, JL_P[1], true);   // a folha apoiada no livro
const Carta2: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = clamp((NOW - 118.3) / 1.2);
  return <div style={{ width: w, height: h, position: "relative", transform: "rotate(-4deg)", background: "linear-gradient(175deg, #fffaf0, #efe6d0)", boxShadow: "0 1px 3px rgba(0,0,0,.35)" }}>
    <div style={{ position: "absolute", left: "6%", top: "8%", fontFamily: "Caveat", fontWeight: 700, fontSize: h * 0.42, lineHeight: 1.05, color: "#1d2a52", whiteSpace: "nowrap",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>Informe<br />«desde Inglaterra»</div>
  </div>;
};
// a folha acompanha o balanço do Juan (figura: gira em volta do pé, vida(cut, 0.9) de camadas.tsx)
const naJuan = (cut: number, p: V2, d: number) => (t: number) => {
  const a = lin(t, cut, cut + 0.7), rot = a * 1.1 * Math.sin(t * 2.6 + 0.9), s = 1 + a * 0.01 * Math.sin(t * 5.2 + 0.9), r = (rot * Math.PI) / 180;
  const vx = p[0] - JL_P[0], vy = p[1] - JL_P[1], q: V2 = [JL_P[0] + s * (vx * Math.cos(r) - vy * Math.sin(r)), JL_P[1] + s * (vx * Math.sin(r) + vy * Math.cos(r))];
  return { ...desl(d, q[0] - p[0], q[1] - p[1]), rot };
};
const carta2At = (cut: number): Layer => H((w, h) => <Carta2 w={w} h={h} />, FOLHA[0], FOLHA[1], JL_D - 0.02, sz(80, JL_D), sz(30, JL_D), { mv: naJuan(cut, FOLHA, JL_D - 0.02) });
const carta2 = carta2At(T_DE);
const juanLis = (cut: number): Layer => figura(JUAN_LIS, cut, 0.9);
const MS_D = 19.18, MS_Y = 461;
const objMesa = (src: string, px: number, hp: number, a: number, d = MS_D, rot = 6): Layer => { const hw = sz(hp, d), c = Wp(px, MS_Y, d);
  return O(src, c[0], c[1] - hw / 2, d, hw, { from: a, sharp: true, mv: cai(d, a, 0.2, 500, rot) }); };
const guia = objMesa("guia-turistas", 760, 90, 120.14), libro = objMesa("libro-marina", 838, 100, 121.36, 19.17, -6), revistas = objMesa("revistas", 915, 62, 123.74, 19.16, 4);
// o mapa que se desdobra do guia (é o portal do mapa: cen-mapa-europa em z = 0)
const MG_D = 19.12, MG_HP = 120 * PX, MG_C: V2 = Wp(788 + 90, 455 - 60, MG_D), T_DESD = 125.56;
const Desdobra: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = Math.max(0.02, io(lin(NOW, T_DESD, T_DESD + 0.4)));
  return <div style={{ width: w, height: h, position: "relative", transform: `scaleX(${p})`, transformOrigin: "0% 50%" }}>
    <div style={{ position: "absolute", inset: -h * 0.045, background: "#f1ead6", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
    <Img src={staticFile(DIR + "cen-mapa-europa.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
  </div>;
};
const mapaGuia: Layer = portalL((w, h) => <Desdobra w={w} h={h} />, MG_C[0], MG_C[1], MG_D, MG_HP, { from: T_DESD });
const lisSign: Layer = T("LISBOA · 1941", Wp(420, 250, 37.5)[0], Wp(420, 250, 37.5)[1], 37.5, 54, 116.72, SIGN, 0.4, 117.9);
const DESK = (px: number, py: number): V2 => Wp(px, py, MS_D);
const CAM_E: Key[] = [
  K(T_DE, [0, 0], 0, 0), K(117.2, Wp(800, 500, JL_D), 0.6, 0, "l"),   // o quarto inteiro, «LISBOA · 1941»
  ...segura(117.85, 119.65, Wp(1150, 380, JL_D), 12.2, 0, "io"),    // o Juan escreve: o rosto e a folha «desde Inglaterra»
  ...segura(120.3, 121.15, DESK(775, 415), 13.9, 0, "io"),          // o guia
  ...segura(121.55, 123.5, DESK(830, 410), 14.1, 0, "io"),          // o livro da marinha
  ...segura(123.95, 125.45, DESK(900, 420), 13.7, 0, "io"),         // as revistas
  ...segura(125.85, 127.55, [MG_C[0], MG_C[1] + 2], 14.6, 0, "io"), // o guia vira mapa: «nunca ha pisado Inglaterra»
  ...mergulho(127.55, T_EF, [MG_C[0], MG_C[1] + 2], 14.6, MG_C, MG_D, MG_HP).slice(1),
];
const sLisE: Shot = { a: T_DE, b: T_EF, fade: 0, atmos: { poeira: 16, seed: 29, raios: { x: 0.42, ang: -18, forca: 0.3 } },
  focus: (t) => (t < 127.6 ? 19.1 : 19.1 + 12 * lin(t, 127.8, T_EF)),
  layers: [FONTES, ...lisboaL(CAM_E, T_DE, T_EF), juanLis(T_DE), carta2, lisSign, guia, libro, revistas, mapaGuia].flatMap((L) => (L.d < 20 && L.html && L !== FONTES ? longe(L, CAM_E, T_DE, T_EF, 0.6) : [L])),
  cam: CAM_E };

// ---------------------------------------------------------------------------------------------------------------------
// E · o mapa da Grã-Bretanha (T_EF → T_GH): Glasgow, o informe à máquina, IMPACTO no «vino», ESCOCIA, o uísque
// ---------------------------------------------------------------------------------------------------------------------
const GL_W = pino("mapa-europa", "glasgow");
const GT: V2 = [-120, -980], Z_GT = 3.5, KG = F / (MAPA_D - Z_GT);           // enquadramento de Glasgow e escala (tela por mundo)
const scrW = (sx: number, sy: number): V2 => [GT[0] + (sx - 960) / KG, GT[1] + (sy - 540) / KG];  // ponto da tela (nesse enquadramento) → mundo
// o informe: 630 × 440 unidades, à direita da Escócia (tela x 1080–1840, y 110–640)
const IP_W = 630, IP_H = 440, IP_D = MAPA_D - 0.1, IP_C: V2 = scrW(1460, 375), IP_WW = 760 / KG, IP_HW = 530 / KG;
const PALAVRAS: [string, number][] = [["«En", 129.62], ["Glasgow", 129.71], ["hay", 130.33], ["hombres", 130.54], ["capaces", 130.85], ["de", 131.55], ["hacer", 131.64],
  ["cualquier", 131.93], ["cosa", 132.39], ["por", 132.66], ["un", 132.84], ["litro", 132.94], ["de", 133.25], ["vino.»", 133.38]];
const Informe: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: IP_W, height: IP_H, transform: `scale(${w / IP_W})`, transformOrigin: "0 0", background: PAP_BG, boxShadow: "0 8px 16px rgba(0,0,0,.5)" }}>
        {NOW >= 129.05 ? <div style={{ position: "absolute", left: 30, top: 22, fontFamily: MAQ, fontWeight: 700, fontSize: 23, letterSpacing: 1, color: "#8a1f14" }}>INFORME DE PUJOL (traducido)</div> : null}
        <Regua x={30} y={60} w={570} e={2} />
        <div style={{ position: "absolute", left: 30, top: 82, width: 575, fontFamily: MAQ, fontWeight: 700, fontSize: 33, lineHeight: "50px", color: "#1d1813" }}>
          {PALAVRAS.map(([p, t], i) => <span key={i} style={{ visibility: NOW >= t ? "visible" : "hidden" }}>{p} </span>)}
        </div>
      </div>
    </div>
  );
};
const informe: Layer = H((w, h) => <Informe w={w} h={h} />, IP_C[0], IP_C[1], IP_D, IP_WW, IP_HW, { from: 128.71, to: 136.02, mv: (t) => ({ s: pop(t, 128.71, 0.3) }) });
const pinoGl: Layer = H((w, h) => <Pino w={w} h={h} from={129.71} />, GL_W[0], GL_W[1], MAPA_D - 0.03, 60, 60, { from: 129.71 });
const labGl: Layer = T("GLASGOW", scrW(590, 430)[0], scrW(590, 430)[1], MAPA_D - 0.05, 46, 129.75, MAPLAB, 0.3);
const labEsc: Layer = T("ESCOCIA", scrW(700, 250)[0], scrW(700, 250)[1], MAPA_D - 0.05, 66, 133.98, { ...MAPLAB, color: "#8a1f14" }, 0.4);
const BOT_D = MAPA_D - 0.15, BOT_H = 300 / KG;
const VINO_C: V2 = scrW(820, 580), WHI_C: V2 = scrW(985, 590);
const vino: Layer = O("botella-vino", VINO_C[0], VINO_C[1], BOT_D, BOT_H, { from: 133.6, sharp: true, mv: cai(BOT_D, 133.6, 0.18, 900, 10) });
const whisky: Layer = O("botella-whisky", WHI_C[0], WHI_C[1], BOT_D - 0.01, BOT_H, { from: 135.49, sharp: true, mv: cai(BOT_D - 0.01, 135.49, 0.2, 900, -8) });
const XRojo: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), a = io(lin(NOW, from, from + 0.14)), b = io(lin(NOW, from + 0.12, from + 0.26));
  return <svg viewBox="0 0 100 100" style={{ width: w, height: h, overflow: "visible" }}>
    {a > 0 ? <line x1={8} y1={8} x2={8 + 84 * a} y2={8 + 84 * a} stroke="#c81e1e" strokeWidth={11} strokeLinecap="round" /> : null}
    {b > 0 ? <line x1={92} y1={8} x2={92 - 84 * b} y2={8 + 84 * b} stroke="#c81e1e" strokeWidth={11} strokeLinecap="round" /> : null}
  </svg>;
};
const xVino: Layer = H((w, h) => <XRojo w={w} h={h} from={135.62} />, VINO_C[0], VINO_C[1], BOT_D - 0.05, BOT_H * 0.7, BOT_H * 0.7, { from: 135.62 });
const VINO_T: V2 = [GT[0] - 60, GT[1] + 60];
const CAM_F: Key[] = [
  K(T_EF, [0, 0], 0, 0),
  ...segura(129.0, HITS2.vino, GT, Z_GT, 0, "io"),                 // Glasgow e o informe se escrevendo (nada se mexe)
  K(133.62, VINO_T, 4.2, 0, "o"), K(T_FG, [VINO_T[0] + 3, VINO_T[1] + 2], 4.25, 0, "l"),   // IMPACTO: o vinho
];
const mapaEF = (extra: Layer[]) => [FONTES, ...mapa("mapa-europa"), pinoGl, labGl, informe, vino, ...extra];
const sMapaF: Shot = { a: T_EF, b: T_FG, fade: 0, hits: [HITS2.vino], focus: MAPA_D, layers: mapaEF([]), cam: CAM_F };
const [G0, ZG0] = comp(CAM_F, T_FG, HITS2.vino, MAPA_D);
const CAM_G: Key[] = [...segura(T_FG, 134.25, G0, ZG0, 0, "l"), ...segura(134.7, T_GH, [-210, -1010], 3.9, 0, "io")];   // a Escócia, as duas garrafas
// o informe voa até a lente (esconde a troca) e, do outro lado, segue voando para fora
const IP_RET = (cam: Key[], t: number): Ret => { const c = proj(cam, t, IP_C, IP_D); return { x: c[0], y: c[1], u: (esc(cam, t, IP_D) * IP_WW) / IP_W, rot: 0 }; };
const COBRE: Ret = { x: 960, y: 540, u: 3.9, rot: -5 };
const vooInfA: Layer = hud(CAM_G, 6.0, (w, h) => <Voo w={w} h={h} t0={136.0} t1={T_GH} de={(t) => IP_RET(CAM_G, t)} para={() => COBRE} ease={(p) => Math.pow(p, 1.9)} arco={50}
  pw={IP_W} ph={IP_H} face={() => ({ node: <Informe w={IP_W} h={IP_H} />, fx: 1 })} />, { from: 135.99 });
const sMapaG: Shot = { a: T_FG, b: T_GH, fade: 0, focus: MAPA_D, layers: mapaEF([labEsc, whisky, xVino, vooInfA]), cam: CAM_G };

// ---------------------------------------------------------------------------------------------------------------------
// F · Madri (T_GH → T_IJ): «¿POR QUÉ FUNCIONÓ?», o alemão lê, os dois balões iguais, IMPACTO no «Nada», mergulho na foto
// ---------------------------------------------------------------------------------------------------------------------
const AS = "c2-aleman-asiente", AS_HW = sz(600, AL_D);
const alemanLee: Layer = Pg(AS, AL_P[0], AL_P[1], AL_D, AS_HW, { life: 0.5 });
const AS_FACE: V2 = face(AS, AL_P[0], AS_HW, AL_P[1]);
// a foto do Juan em Lisboa, em pé na mesa (é a porta de volta)
const FJ_D = 10.71, FJ_HP = 100 * PX, FJ_C: V2 = Wp(620, 481, FJ_D);
const fotoJuan: Layer = portalL((w, h) => <Retrato bg="cen-lisboa-cuarto" figs={[JUAN_LIS]} w={w} h={h} moldura="foto" />, FJ_C[0], FJ_C[1], FJ_D, FJ_HP);
const Globo: React.FC<{ w: number; h: number; from: number; cola: "e" | "d" }> = ({ w, h, from, cola }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3); if (NOW < from) return null;
  const bola = (x: number, y: number, r: number) => <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "#fbf8ef", border: "5px solid #2a1a0e", boxSizing: "border-box" }} />;
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: cola === "d" ? "85% 100%" : "15% 100%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 440, height: 240, transform: `scale(${w / 440})`, transformOrigin: "0 0" }}>
      {cola === "d" ? <>{bola(380, 222, 16)}{bola(408, 250, 9)}</> : <>{bola(60, 222, 16)}{bola(32, 250, 9)}</>}
      <div style={{ position: "absolute", left: 10, top: 10, width: 420, height: 196, borderRadius: "50%", background: "#fbf8ef", border: "6px solid #2a1a0e", boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: 54, color: "#2a1a0e", whiteSpace: "nowrap" }}>GLASGOW: ?</div>
    </div>
  </div>;
};
const G1_D = 9.3, G1_C: V2 = [AS_FACE[0] - sz(185, G1_D), AS_FACE[1] - sz(95, G1_D)];
const globoAle: Layer = H((w, h) => <Globo w={w} h={h} from={140.2} cola="d" />, G1_C[0], G1_C[1], G1_D, sz(230, G1_D), sz(125, G1_D), { from: 140.2 });
const G2_D = 10.6, G2_C: V2 = Wp(545, 345, G2_D);
const globoJuan: Layer = H((w, h) => <Globo w={w} h={h} from={140.99} cola="d" />, G2_C[0], G2_C[1], G2_D, sz(210, G2_D), sz(114, G2_D), { from: 140.99 });
const H1: V2 = Wp(880, 430, AL_D), H2: V2 = Wp(860, 345, AL_D), H3: V2 = Wp(720, 380, 10.0), H3P: V2 = Wp(700, 360, 10.0);
const CAM_H: Key[] = [
  ...segura(T_GH, 138.6, H1, 4.0, 0, "l"),                           // «¿Por qué funcionó?»: o alemão lê
  ...segura(139.0, 140.62, H2, 5.1, 0, "io"),                        // «las costumbres de Glasgow»: o balão dele
  ...segura(140.95, HITS2.nada, H3, 3.4, 0, "io"),                   // «lo mismo que él»: o balão da foto do Juan
  K(142.35, H3P, 3.9, 0, "o"), K(T_HI, [H3P[0] + 2, H3P[1] + 1], 3.95, 0, "l"),   // IMPACTO: NADA
];
const vooInfB: Layer = hud(CAM_H, 5.5, (w, h) => <Voo w={w} h={h} t0={T_GH} t1={136.78} de={() => COBRE} para={() => ({ x: -1500, y: 380, u: 3.9, rot: -14 })} ease={(p) => Math.pow(p, 1.3)}
  pw={IP_W} ph={IP_H} face={() => ({ node: <Informe w={IP_W} h={IP_H} />, fx: 1 })} />, { to: 136.8 });
const gizPor: Layer = Ttela("¿POR QUÉ FUNCIONÓ?", CAM_H, 137.5, [960, 120], 8.6, 78, 136.78, GIZ2, 0.45, 140.12);   // sai antes do balão dele
const nada = (cam: Key[]): Layer => Htela((w, h) => <Stamp txt="NADA" from={HITS2.nada} rot={-8} w={w} h={h} />, cam, 142.0, [940, 360], 9.2, 430, 150, { from: HITS2.nada });   // na frente dos dois balões: carimba as duas perguntas
const madridH = (cam: Key[], a: number, b: number, extra: Layer[]) => [...BGP("prof/cen-oficina-madrid", DS_MAD), ...extra].flatMap((L) => longe(L, cam, a, b));
const sMadH: Shot = { a: T_GH, b: T_HI, fade: 0, hits: [HITS2.nada], atmos: { poeira: 22, seed: 31, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => kfoco(t, [[T_GH, AL_D], [140.7, AL_D], [141.0, 10.2]]),
  layers: [FONTES, ...madridH(CAM_H, T_GH, T_HI, [alemanLee, fotoJuan, globoAle, globoJuan]), gizPor, nada(CAM_H), vooInfB], cam: CAM_H };
const [I0, ZI0] = comp(CAM_H, T_HI, HITS2.nada, FJ_D);
const CAM_I = mergulho(T_HI, T_IJ, I0, ZI0, FJ_C, FJ_D - 0.01, FJ_HP);
// os balões e o NADA encolhem no começo do mergulho (sem isso, viram um balão gigante cortado no alto do quadro)
const sai = (L: Layer, t0: number, d = 0.18): Layer => ({ ...L, to: t0 + d, mv: (t) => { const m = L.mv?.(t) ?? {}; return { ...m, s: (m.s ?? 1) * Math.max(0.001, 1 - io(lin(t, t0, t0 + d))) }; } });
const sMadI: Shot = { a: T_HI, b: T_IJ, fade: 0, atmos: { poeira: 22, seed: 31, raios: { x: 0.84, ang: 26, forca: 0.4 } }, focus: (t) => FJ_D + 14 * lin(t, T_HI + 0.2, T_IJ),
  layers: [FONTES, ...madridH(CAM_I, T_HI, T_IJ, [alemanLee, ...[globoAle, globoJuan, nada(CAM_H)].map((L) => sai(L, T_HI))]), fotoJuan], cam: CAM_I };

// ---------------------------------------------------------------------------------------------------------------------
// G · Lisboa de novo (T_IJ → 152,05): a pasta «?» (plantada), SUSCRÍBETE, os 27 em branco, a lupa, o mergulho na lente
// ---------------------------------------------------------------------------------------------------------------------
// A pasta «?»: pasta de arquivo fechada, em pé, com um «?» grande (300 × 220 unidades). O capítulo 5 a abre (paga):
//   import { PastaIncognita, PASTA_W, PASTA_H } from "./cap2";   H((w, h) => <PastaIncognita w={w} h={h} />, x, y, d, ww, ww * PASTA_H / PASTA_W)
export const PASTA_W = 300, PASTA_H = 220;
export const PastaIncognita: React.FC<{ w: number; h: number; selo?: number }> = ({ w, h, selo }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PASTA_W, height: PASTA_H, transform: `scale(${w / PASTA_W})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 18, top: 0, width: 100, height: 34, borderRadius: "10px 10px 0 0", background: "#c99a4e", border: "4px solid #5a3c14", boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, top: 26, width: PASTA_W, height: PASTA_H - 26, borderRadius: 8, background: "linear-gradient(170deg, #e2bd73, #c99a4e)",
          border: "5px solid #5a3c14", boxSizing: "border-box", boxShadow: "0 6px 12px rgba(0,0,0,.45)" }} />
        <div style={{ position: "absolute", left: 0, top: 26, width: PASTA_W, height: PASTA_H - 26, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Baloo", fontSize: 170, lineHeight: 1, color: "#7a1a12", paddingTop: 18 }}>?</div>
        {selo !== undefined && NOW >= selo ? <div style={{ position: "absolute", left: 96, top: 150, width: 200, height: 62 }}><Stamp txt="SUSCRÍBETE" from={selo} rot={-9} w={200} h={62} /></div> : null}
      </div>
    </div>
  );
};
const PA_D = 19.16, PA_WP = 150, PA_C: V2 = Wp(800, 461 - (PA_WP * PASTA_H) / PASTA_W / 2, PA_D);
const pasta: Layer = H((w, h) => <PastaIncognita w={w} h={h} selo={149.2} />, PA_C[0], PA_C[1], PA_D, sz(PA_WP, PA_D), sz((PA_WP * PASTA_H) / PASTA_W, PA_D),
  { from: 143.37, mv: cai(PA_D, 143.37, 0.26, 600, -7) });
// os 27 bonecos de papel ainda em branco, na beira da mesa
const Branco: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.22); if (NOW < from) return null;
  return <svg viewBox="0 0 40 92" style={{ width: w, height: h, overflow: "visible", transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
    <path d="M 20 3 a 11 11 0 1 1 -0.01 0 Z M 8 30 Q 20 24 32 30 L 36 58 L 29 59 L 28 84 L 22 84 L 20 66 L 18 84 L 12 84 L 11 59 L 4 58 Z M 7 84 L 33 84 L 33 91 L 7 91 Z"
      fill="#fbf8ef" stroke="#6e5f48" strokeWidth={1.6} strokeDasharray="3 2" strokeLinejoin="round" />
  </svg>;
};
const BR_D = 19.14, BR_HP = 30, BR_T0 = 149.62, BR_T1 = 150.94;
// duas fileiras à direita da pasta (x 888–1075 da pintura), para não cobrirem o SUSCRÍBETE carimbado nela
const brancos: Layer[] = Array.from({ length: 27 }, (_, i) => { const fr2 = i % 2, j = (i - fr2) / 2, px = 888 + fr2 * 7.2 + j * 14.4, base = fr2 ? 469 : 463,
  d = fr2 ? BR_D - 0.01 : BR_D + 0.01, c = Wp(px, base - BR_HP / 2, d), a = BR_T0 + (i * (BR_T1 - BR_T0)) / 26;
  return H((w, h) => <Branco w={w} h={h} from={a} />, c[0], c[1], d, sz(BR_HP * 0.435, d), sz(BR_HP, d), { from: a }); });
// a lupa inglesa que pousa na carta: a lente é o portal do escritório britânico (capítulo 3); no fim a lente se abre e
// enche o quadro (o aro sai pelas bordas)
const LU_D = 18.9, LU_HP = 64 * PX, LU_C: V2 = [FOLHA[0] - sz(4, LU_D), FOLHA[1] - sz(6, LU_D)], LU_IN = 150.95, LU_POUSA = 151.25;
const Lupa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), abre = io(lin(NOW, 151.72, C2_B)), r = h * (0.5 + 0.42 * abre), cx = w / 2, cy = h / 2;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: cx + r * 0.62, top: cy + r * 0.62, width: r * 1.5, height: r * 0.34, background: "linear-gradient(#5a3a1e, #2e1a0c)", borderRadius: r * 0.12,
        transform: "rotate(42deg)", transformOrigin: "0 50%", opacity: 1 - abre }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: `circle(${r.toFixed(1)}px at 50% 50%)` }}>
        <Img src={staticFile(DIR + "cen-despacho-britanico.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
        <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: 1 - abre,
          background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.45), rgba(255,255,255,0) 32%)" }} />
      </div>
      <div style={{ position: "absolute", left: cx - r - h * 0.07, top: cy - r - h * 0.07, width: 2 * r + h * 0.14, height: 2 * r + h * 0.14, borderRadius: "50%",
        border: `${h * 0.07}px solid #b8862e`, boxSizing: "border-box", boxShadow: "inset 0 0 0 2px #6e4c12" }} />
    </div>
  );
};
const lupa: Layer = portalL((w, h) => <Lupa w={w} h={h} />, LU_C[0], LU_C[1], LU_D, LU_HP,
  { from: LU_IN, mv: (t) => desl(LU_D, sz(260, LU_D) * (1 - outC(lin(t, LU_IN, LU_POUSA))), -sz(60, LU_D) * (1 - outC(lin(t, LU_IN, LU_POUSA)))) });
const CAM_J: Key[] = [
  K(T_IJ, [0, 0], 0, 0),
  ...segura(143.85, 145.45, Wp(1005, 360, JL_D), 11.4, 0, "io"),    // «algo más, que ni él sabía»: a pasta ao lado dele
  ...segura(145.9, 147.5, Wp(815, 400, PA_D), 13.8, 0, "io"),        // a pasta «?» de perto
  ...segura(147.9, 149.55, Wp(860, 410, PA_D), 13.3, 0, "io"),       // SUSCRÍBETE (o carimbo cai no fim da palavra, junto do som)
  ...segura(149.8, LU_IN, Wp(925, 435, BR_D), 13.4, 0, "io"),       // os 27 em branco
  K(LU_POUSA + 0.05, [LU_C[0], LU_C[1]], 15.6, 0, "io"),             // a lupa pousa na carta
  ...mergulho(LU_POUSA + 0.05, C2_B, [LU_C[0], LU_C[1]], 15.6, LU_C, LU_D, LU_HP).slice(1),
];
const sLisJ: Shot = { a: T_IJ, b: C2_B, fade: 0, atmos: { poeira: 16, seed: 37, raios: { x: 0.42, ang: -18, forca: 0.3 } },
  focus: (t) => (t < 151.3 ? 19.1 : LU_D),
  layers: [FONTES, ...lisboaL(CAM_J, T_IJ, C2_B), ...[juanLis(T_IJ), carta2At(T_IJ), pasta, ...brancos].flatMap((L) => longe(L, CAM_J, T_IJ, C2_B)), lupa], cam: CAM_J };
export const SHOTS: Shot[] = [sMadA, sMadB, sMapaC, sMapaD, sLisE, sMapaF, sMapaG, sMadH, sMadI, sLisJ];
