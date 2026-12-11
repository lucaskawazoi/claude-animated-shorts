import "./medidas";
// Capítulo 8 do ECR2 «Alcatraz, 1962» (436,19 → 495,46 s, «el sur»). Uma câmera só, seis lugares:
// a mesa do arquivo (vazia, como o cap. 7 a deixa) → a câmera desce na lupa pintada e a lente abre no MAPA das Américas (sem
// rota; o S da rosa acende, IMPACTO no «sur») → mergulho numa foto presa ao mapa: a cela, março de 1962, Morris lendo;
// caem os dois livros «ESPAÑOL» (cartão do extrato real) → o livro abre na gravura da fronteira e a câmera entra nela →
// 1955, a alfândega da ponte: Morris chega, o inspetor o para, «DESDE MÉXICO», o documento falso «JOSEPH A. McENTEE»,
// IMPACTO e os dois revólveres, a ficha de digitais do FBI «NO COINCIDE», a fiança, Morris some na poeira → a poeira abre no
// mapa: pontos soltos com data e fonte (Texas 1955 · FBI, «¿?» no caminho, Rio 1964 · FBI), o agente do FBI com a lupa no Rio
// e a nota «HIPÓTESIS DEL FBI, 1964», o memorando real cai no
// mapa e a câmera entra na TARJA (IMPACTO) → o preto abre na carta sobre a mesa: selos HUELLAS · ADN · LETRA, «NO
// CONCLUYENTE», IMPACTO no «trato», a TV com o que a carta pede («1 AÑO · MÉDICO»), o policial de hoje lê, faz
// «não» e joga a carta na caixa do arquivo; «2013 → 2018»; a câmera volta ao [0, 0] da mesa vazia (o cap. 9 abre ali).
// Tempos ABSOLUTOS do filme (palavras-filme.json). Ver videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, CHALK, LABEL, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, plate, pt, face, Pg, H, useNow, lin, nitido, GOLD, SIGN, Fumaca, Stamp } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades
// ---------------------------------------------------------------------------------------------------------------------
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do filme, e o render de H roda antes
const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const mix = (a: V2, b: V2, u = 0.5): V2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const add = (a: V2, dx: number, dy: number): V2 => [a[0] + dx, a[1] + dy];
// ponto de mundo (p, profundidade d) → tela, e o inverso, com a câmera de um plano no tempo t (sem o tremor do impacto)
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
// deslocamento em mundo (na profundidade d) → mv da camada
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
// px da pintura → mundo na profundidade d (só a escala, sem o centro)
const pw = (px: number, d: number) => (px * PX * d) / F;
// chaves [t, v1, v2, …] → valores interpolados em t
const kf = (t: number, ks: number[][], e: (p: number) => number = (p) => p): number[] => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const p = e((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
    return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * p);
  }
  return ks[ks.length - 1].slice(1);
};
// aparece com um exagero e assenta
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;
// camada presa à câmera (cobre a tela qualquer que seja a câmera); d fica à frente do resto e atrás da câmera
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const Cor: React.FC<{ w: number; h: number; c: string; k: (t: number) => number }> = ({ w, h, c, k }) => {
  const NOW = useNow(), o = k(NOW);
  return o <= 0.001 ? null : <div style={{ width: w, height: h, background: c, opacity: o }} />;
};
// poeira de estrada que enche a tela (presa à câmera): k = 0 → nada, k = 1 → opaca; o cap. 8 para em 0,85 (fundo ≤ 73%:
// a ponte e depois o mapa sempre aparecem através dela, nenhum quadro chapado)
const Polvo: React.FC<{ w: number; h: number; k: (t: number) => number }> = ({ w, h, k }) => {
  const NOW = useNow(), a = k(NOW);
  if (a <= 0.001) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgb(214,191,152)", opacity: clamp((a - 0.45) / 0.55) }} />
      {Array.from({ length: 11 }, (_, i) => {
        const r = w * (0.18 + 0.14 * r01(i, 3)) * (0.6 + 0.8 * a);
        const cx = w * (-0.2 + 1.4 * r01(i, 1)) + Math.sin(NOW * 0.6 + i) * w * 0.05, cy = h * (0.1 + 0.8 * r01(i, 2)) - NOW * h * 0.012;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: clamp(a * 1.5),
          background: "radial-gradient(circle, rgba(226,205,166,.95) 0, rgba(208,184,142,.75) 40%, rgba(200,176,136,0) 70%)", filter: `blur(${w * 0.012}px)` }} />;
      })}
    </div>
  );
};
// rótulo que aponta para um ponto (ax, ay em px da camada a partir do centro do texto)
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
const tw = (d: number, px: number) => (px * d) / F; // px de tela (z = 0) → tamanho em mundo na profundidade d

// cortes no quadro exato e impactos (começo da palavra em palavras-filme.json)
const T0 = 436.19, T_S2 = 437.05, T_S2B = 437.8, T_S3 = 439.55, T_S4 = 446.05, T_S5 = 459.98, T_S6 = 473.03, T_S6B = 482.0, FIM = 495.46;
const HIT = { sur: 437.12, revolveres: 454.17, tachado: 471.34, trato: 481.05 };

// ---------------------------------------------------------------------------------------------------------------------
// o mapa das Américas (public/edt/ecr2/c8-mapa.svg: Natural Earth 1:110m, equirretangular, 26 px por grau, lon −162…−12,
// lat 64…−46). Por cima, em px do mapa: nomes, a rosa dos ventos (o «S» acende no impacto) e os pinos.
// ---------------------------------------------------------------------------------------------------------------------
const MW = 3900, MH = 2860;
const ALC: V2 = [1029, 680], BRO: V2 = [1677, 991], BRA: V2 = [2860, 1924], RIO: V2 = [3089, 2259];
const ROSA: V2 = [2400, 1000], PIN_FOTO: V2 = [760, 900];
const mw = (m: V2, d = 10): V2 => [((m[0] - MW / 2) * d) / 10, ((m[1] - MH / 2) * d) / 10]; // px do mapa → mundo (mapa em d = 10)
// SEM rota: o arquivo não liga os pontos (a ida «México e depois Brasil» é lenda, FATOS § 6b). Só os pontos, cada um com a data
// e a fonte (fronteira do Texas, 1955, FBI; Rio de Janeiro, 1964, FBI) e, no trecho que a câmera atravessa entre eles, «¿?».
const DUVIDA: V2 = [2190, 1290]; // no mar do Caribe, entre os pinos (em 2268,1457 caía na Colômbia: crítico de 11/12); a câmera para nele em 461,2 (plano E)
const Mapa: React.FC<{ w: number; h: number; uid?: string }> = ({ w, h }) => {
  const NOW = useNow();
  const tx = NOW >= T_S5 && NOW < 460.95 ? 1 - lin(NOW, 460.75, 460.95) : 0; // o ponto de 1955 só no começo do plano E
  const dv = NOW >= 460.95 && NOW < 461.6 ? pop(NOW, 460.95, 0.3) * (1 - lin(NOW, 461.42, 461.6)) : 0;
  const lab = (txt: string, m: V2, size: number, cor: string, from = -1, extra: React.SVGProps<SVGTextElement> = {}) => {
    if (NOW < from) return null;
    const k = from < 0 ? 1 : pop(NOW, from, 0.3);
    return <text x={0} y={0} transform={`translate(${m[0]} ${m[1]}) scale(${k})`} textAnchor="middle" fontFamily="Baloo" fontSize={size} fill={cor}
      stroke="rgba(244,236,214,.9)" strokeWidth={size * 0.16} paintOrder="stroke" letterSpacing={size * 0.08} {...extra}>{txt}</text>;
  };
  const sAceso = NOW >= HIT.sur ? 1 : 0, sPulso = Math.exp(-Math.max(0, NOW - HIT.sur) / 0.5);
  const fio = NOW >= T_S2B + 0.05 && NOW < T_S3 + 0.1 ? clamp((NOW - T_S2B - 0.05) / 0.25) : 0;
  const brasil = NOW >= 461.87 ? 0.35 + 0.35 * Math.exp(-(NOW - 461.87) / 0.6) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(DIR + "c8-mapa.svg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      <svg viewBox={`0 0 ${MW} ${MH}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
        {/* nomes fixos */}
        {lab("ESTADOS UNIDOS", [1700, 770], 74, "#5a4428")}
        {lab("MÉXICO", [1520, 1095], 58, "#5a4428")}
        {lab("TEXAS", [1590, 905], 40, "#6b5232")}
        {lab("OCÉANO PACÍFICO", [1000, 1680], 62, "#3d5a63", -1, { fontStyle: "italic" })}
        {lab("OCÉANO ATLÁNTICO", [3300, 1150], 62, "#3d5a63")}
        {/* rosa dos ventos: N em cima, S embaixo (acende no «sur») */}
        <g transform={`translate(${ROSA[0]} ${ROSA[1]})`}>
          <circle r={118} fill="rgba(244,236,214,.55)" stroke="#5a4428" strokeWidth={5} />
          {[0, 90, 180, 270].map((a) => <path key={a} d="M 0 -150 L 22 0 L 0 150 L -22 0 Z" transform={`rotate(${a + 45})`} fill="#a38b62" opacity={0.6} />)}
          <path d="M 0 -170 L 30 0 L -30 0 Z" fill="#5a4428" />
          <path d="M 0 170 L 30 0 L -30 0 Z" fill={sAceso ? "#b3261e" : "#5a4428"} transform={`scale(${1 + 0.35 * sPulso * sAceso})`} />
          <text y={-182} textAnchor="middle" fontFamily="Baloo" fontSize={56} fill="#5a4428">N</text>
          <text y={232} textAnchor="middle" fontFamily="Baloo" fontSize={sAceso ? 70 + 40 * sPulso : 56} fill={sAceso ? "#b3261e" : "#5a4428"}>S</text>
        </g>
        {/* Brasil acende */}
        {brasil > 0 ? <ellipse cx={BRA[0] + 20} cy={BRA[1] - 30} rx={420} ry={330} fill="rgba(255,226,120,1)" opacity={brasil} style={{ mixBlendMode: "multiply" }} /> : null}
        {lab("BRASIL", [BRA[0] + 10, BRA[1] + 20], 96, "#3f5a24", 461.87, { opacity: 1 - lin(NOW, 470.3, 470.5) })}
        {/* fio vermelho de Alcatraz até o alfinete da foto da cela (a foto é do mesmo lugar: não liga um ponto a outro) */}
        {fio > 0 ? <line x1={ALC[0]} y1={ALC[1]} x2={ALC[0] + (PIN_FOTO[0] - ALC[0]) * fio} y2={ALC[1] + (PIN_FOTO[1] - ALC[1]) * fio} stroke="#8e1b14" strokeWidth={7} /> : null}
        <circle cx={ALC[0]} cy={ALC[1]} r={17} fill="#b3261e" stroke="#fff6e0" strokeWidth={6} />
        {lab("ALCATRAZ", [ALC[0] + 170, ALC[1] - 26], 48, "#7a1a12")}
        {/* ponto da fronteira do Texas: 1955, FBI (a câmera sai dele no começo do plano E; some antes de chegar à borda) */}
        {tx > 0 ? (
          <g opacity={tx}>
            <circle cx={BRO[0]} cy={BRO[1]} r={17} fill="#b3261e" stroke="#fff6e0" strokeWidth={6} />
            <text x={BRO[0] + 30} y={BRO[1] - 26} fontFamily="Baloo" fontSize={44} fill="#7a1a12" stroke="rgba(244,236,214,.9)" strokeWidth={7} paintOrder="stroke" letterSpacing={3.5}>1955 · FBI</text>
          </g>) : null}
        {/* o trecho Texas → Brasil não tem registro: «¿?» onde a câmera passa */}
        {dv > 0 ? (
          <g transform={`translate(${DUVIDA[0]} ${DUVIDA[1]}) scale(${dv})`}>
            <circle r={92} fill="rgba(244,236,214,.8)" stroke="#7a1a12" strokeWidth={7} strokeDasharray="22 14" />
            <text y={40} textAnchor="middle" fontFamily="Baloo" fontSize={112} fill="#7a1a12">¿?</text>
          </g>) : null}
        {/* ponto do Rio: 1964, FBI (data e fonte acima do nome; embaixo caía na faixa da legenda) */}
        {NOW >= 465.44 ? <circle cx={RIO[0]} cy={RIO[1]} r={17 * pop(NOW, 465.44)} fill="#b3261e" stroke="#fff6e0" strokeWidth={6} /> : null}
        {lab("FBI · 1964", [RIO[0] - 80, RIO[1] - 21], 36, "#7a1a12", 465.6, { textAnchor: "end" })}
        {lab("RÍO DE JANEIRO", [RIO[0] - 60, RIO[1] + 41], 54, "#7a1a12", 465.44, { textAnchor: "end" })}
      </svg>
    </div>
  );
};
// o mapa visto pela câmera do começo do plano seguinte, num retângulo w × h (para a lente e para os portais)
const MapaJanela: React.FC<{ w: number; h: number; k: number; c: V2; uid: string }> = ({ w, h, k, c, uid }) => (
  <div style={{ position: "absolute", left: w / 2 - c[0] * k, top: h / 2 - c[1] * k, width: MW * k, height: MH * k }}><Mapa w={MW * k} h={MH * k} uid={uid} /></div>
);
const MAPA = (uid: string): Layer => H((w, h) => <Mapa w={w} h={h} uid={uid} />, 0, 0, 10, MW, MH);

// ---------------------------------------------------------------------------------------------------------------------
// A · a mesa do arquivo (T0 → T_S2): vazia, câmera em [0, 0] (como o cap. 7 deixa); desce na lupa pintada; a lente se
// enche com o mapa das Américas e abre até cobrir o quadro (o mapa é o começo do plano seguinte).
// ---------------------------------------------------------------------------------------------------------------------
// fatias (prof.json: [40, 33.61, 11.86, 8.33, 6]) apertadas: o mapa pintado e a caixa estão partidos entre p2 e p3, e com a
// profundidade original a costura rasgava na descida. A p3 é a cópia sem o abajur e o porta-lápis repetidos (c8-mesa-p3.png).
const DS_MESA = [40, 30, 11.0, 9.4, 7.5];
const mesa = (): Layer[] => nitido(BGP("prof/cen-archivo-mesa", DS_MESA)).map((l, i) => (i === 3 ? { ...l, src: "c8-mesa-p3.png" } : l));
const LENS_D = 9.38, LENS_HP = 150; // o vidro da lupa: centro (1352,5; 799) e semieixos 79,5 × 22 px da pintura
const LENS: V2 = Wp(1352.5, 799, LENS_D);
const Z_MAPA0 = 2; // câmera do mapa no começo do plano B (escala 1,25)
// o vidro é uma elipse achatada (22 / 79,5): para ele cobrir o quadro inteiro, a câmera mergulha até a faixa central de
// 1/2,75 da caixa (LENS_EF) encher o quadro; o mapa dentro da caixa é desenhado nessa escala (é o 1º quadro do plano B)
const LENS_EF = LENS_HP / 2.75;
const Lente: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 436.42, 436.7);
  if (o <= 0) return null;
  const k = (F / (10 - Z_MAPA0)) * (LENS_EF / 1400) * (h / LENS_HP);
  return (
    // fundo da cor da borda do mar: no meio do mergulho o vidro mostra mais que o mapa (ele acaba 1029 px à esquerda de Alcatraz)
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: o, clipPath: "ellipse(48.4% 20.1% at 50% 50%)", background: "#8eaab0" }}>
      <MapaJanela w={w} h={h} k={k} c={ALC} uid="L" />
      {/* a borda esquerda do mapa (e a linha do meridiano junto dela) some num degradê para o mar */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w / 2 - (ALC[0] - 120) * k,
        background: `linear-gradient(90deg, #8eaab0 ${w / 2 - ALC[0] * k + 70 * k}px, rgba(142,170,176,0))` }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 38% 30%, rgba(255,255,255,.45), rgba(255,255,255,0) 35%)", opacity: 1 - lin(NOW, 436.8, 437.0) }} />
    </div>
  );
};
const lente: Layer = H((w, h) => <Lente w={w} h={h} />, LENS[0], LENS[1], LENS_D, tw(LENS_D, 1.5 * LENS_HP), tw(LENS_D, LENS_HP));
const CAM_A: Key[] = [K(T0, [0, 0], 0, 0), K(436.45, [0, 0], 0, 0, "l"), ...mergulho(436.45, T_S2, [0, 0], 0, LENS, LENS_D, LENS_EF).slice(1)];
const sMesaEntra: Shot = { a: T0, b: T_S2, fade: 0, focus: 10, layers: [FONTES, ...mesa(), lente], cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · o mapa, norte (T_S2 → T_S3): IMPACTO no «sur» (o S da rosa acende); a câmera abre para o sul e volta à foto presa
// no Pacífico com um fio até Alcatraz (a cela,
// março de 1962, Morris lendo), e mergulha nela.
// ---------------------------------------------------------------------------------------------------------------------
// Morris na cela (plano C): pés em (900, 800) da pintura, na fatia do chão
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const MOR = "c8-frank-libro", MOR_D = 15.5, MOR_HW = tw(15.5, 640);
const MOR_P: V2 = Wp(900, 800, MOR_D);
const FotoCela: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = h / 1024, [px, py] = plate(MOR_P[0], MOR_P[1], MOR_D), ph = (MOR_HW * F) / MOR_D / PX, pwd = ph * asp(MOR);
  const s = pop(NOW, from, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s})` }}>
      <div style={{ position: "absolute", left: -h * 0.06, top: -h * 0.06, width: w + h * 0.12, height: h * 1.27, background: "#f6f1e4", boxShadow: "0 6px 16px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <Img src={staticFile(DIR + "cen-cela-1962.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
          <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05, background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
          <Img src={staticFile(DIR + MOR + ".png")} maxRetries={10} style={{ position: "absolute", left: px - pwd / 2, top: py - ph, width: pwd, height: ph }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: h * 1.03, width: w, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700,
        fontSize: h * 0.1, color: "#3a3026", letterSpacing: h * 0.005 }}>ALCATRAZ · MARZO 1962</div>
      <div style={{ position: "absolute", left: w / 2 - h * 0.055, top: -h * 0.11, width: h * 0.11, height: h * 0.11, borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)", boxShadow: "0 2px 3px rgba(0,0,0,.5)" }} />
    </div>
  );
};
const FOTO_D = 9.97, FOTO_HP = 210, FOTO_M: V2 = [760, 1015];
const FOTO: V2 = mw(FOTO_M, FOTO_D);
const foto: Layer = H((w, h) => <FotoCela w={w} h={h} from={T_S2B + 0.05} />, FOTO[0], FOTO[1], FOTO_D, tw(FOTO_D, 1.5 * FOTO_HP), tw(FOTO_D, FOTO_HP), { from: T_S2B });
const CAM_B: Key[] = [
  K(T_S2, mw(ALC), Z_MAPA0, 0),
  K(437.75, [-640, -500], 1.0, 0, "o"),
  K(438.4, add(FOTO, 10, -12), 3.9, 0, "io"), K(438.75, add(FOTO, 12, -14), 4.1, 0, "l"),
  ...mergulho(438.75, T_S3, add(FOTO, 12, -14), 4.1, FOTO, FOTO_D, FOTO_HP).slice(1),
];
const layersB = [FONTES, MAPA("B"), foto];
const sMapaN1: Shot = { a: T_S2, b: T_S2B, fade: 0, hits: [HIT.sur], focus: 10, layers: layersB, cam: CAM_B };
const sMapaN2: Shot = { a: T_S2B, b: T_S3, fade: 0, focus: 10, layers: layersB, cam: CAM_B };

// ---------------------------------------------------------------------------------------------------------------------
// C · a cela, março de 1962 (T_S3 → T_S4): Morris lendo (a respiração entra devagar, como na foto); «MARZO DE 1962»;
// a câmera pousa nele no «Frank Morris»; no «libros» caem dois livros «ESPAÑOL» aos pés dele (cartão do extrato real, canto
// de cima à direita livre); no «conocía el camino» a capa do segundo abre na gravura da fronteira e a câmera entra nela.
// ---------------------------------------------------------------------------------------------------------------------
const vida = (cut: number, k: number) => (t: number) => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.012 * Math.sin(t * 5.2 + k) }; };
const morris: Layer = Pg(MOR, MOR_P[0], MOR_P[1], MOR_D, MOR_HW, { life: 0, mv: (t) => ({ ...vida(T_S3, 1)(t), dy: t > 443.28 && t < 443.6 ? -14 * Math.sin(lin(t, 443.28, 443.6) * Math.PI) : 0 }) });
const LIV_D = 15.3, LIV_W = 110, LIV_H = 150; // px da pintura
const LIV1: V2 = Wp(612, 805 - LIV_H / 2, LIV_D), LIV2: V2 = Wp(735, 805 - LIV_H / 2, LIV_D);
const PIC_W = 0.84, PIC_H = PIC_W / 1.5 * (LIV_W / LIV_H); // gravura dentro da página (fração da largura e da altura)
const PIC_HP = PIC_H * LIV_H * PX;                          // altura da gravura em px de tela (z = 0)
const ABRE = 444.42;
const Livro: React.FC<{ w: number; h: number; sub: string; cor: string; abre?: number }> = ({ w, h, sub, cor, abre }) => {
  const NOW = useNow(), a = abre ? io(lin(NOW, abre, abre + 0.32)) : 0;
  const capa = (
    <div style={{ position: "absolute", inset: 0, borderRadius: `${w * 0.04}px ${w * 0.07}px ${w * 0.07}px ${w * 0.04}px`, background: `linear-gradient(90deg, rgba(0,0,0,.35), rgba(0,0,0,0) 14%), ${cor}`,
      boxShadow: `inset 0 0 0 ${w * 0.025}px rgba(0,0,0,.25), 0 ${h * 0.02}px ${h * 0.05}px rgba(0,0,0,.5)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transformOrigin: "0% 50%", transform: `perspective(${w * 5}px) rotateY(${-170 * a}deg)`, backfaceVisibility: "hidden" }}>
      <div style={{ width: w * 0.78, height: h * 0.012, background: "#e9cf7a", marginBottom: h * 0.06 }} />
      <div style={{ fontFamily: "Baloo", fontSize: w * 0.2, lineHeight: 1, color: "#fbf2d8", letterSpacing: w * 0.006, textShadow: "0 2px 0 rgba(0,0,0,.35)" }}>ESPAÑOL</div>
      <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: w * 0.085, color: "#e9cf7a", marginTop: h * 0.03 }}>{sub}</div>
      <div style={{ width: w * 0.78, height: h * 0.012, background: "#e9cf7a", marginTop: h * 0.06 }} />
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {abre ? (
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #e9e0c8, #f8f2e2 12%)", borderRadius: w * 0.03 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.07, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: w * 0.075, color: "#4a3d30" }}>LECCIÓN 1</div>
          <div style={{ position: "absolute", left: w * (1 - PIC_W) / 2, top: h * (0.5 - PIC_H / 2), width: w * PIC_W, height: h * PIC_H, overflow: "hidden" }}>
            <Img src={staticFile(DIR + "cen-puente-1955.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", display: "block" }} />
          </div>
          {/* acima da gravura: embaixo dela caía na faixa da legenda durante o mergulho */}
          <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.165, textAlign: "center", fontFamily: "Baloo", fontSize: w * 0.085, color: "#4a3d30" }}>LA FRONTERA</div>
        </div>) : null}
      {capa}
    </div>
  );
};
const livro = (c: V2, sub: string, cor: string, cai: number, abre?: number): Layer => H((w, h) => <Livro w={w} h={h} sub={sub} cor={cor} abre={abre} />,
  c[0], c[1], LIV_D, pw(LIV_W, LIV_D), pw(LIV_H, LIV_D), { from: cai - 0.3, mv: (t) => {
    const u = lin(t, cai - 0.3, cai), b = t > cai ? Math.exp(-(t - cai) / 0.12) * Math.sin((t - cai) * 30) * 0.04 : 0;
    return { dy: -(1 - u * u) * 900, s: 1 + b, rot: (1 - u) * -14 };
  } });
const livros: Layer[] = [livro(LIV1, "BERLITZ", "#a8402c", 442.34), livro(LIV2, "fácil", "#2d4a7a", 442.5, ABRE)];
const MARZO: V2 = Wp(517, 292, 30); // à esquerda da cabeça de Morris quando a câmera pousa nele
const marzo: Layer = T("MARZO DE 1962", MARZO[0], MARZO[1], 30, 44, 439.73, SIGN, 0.45, 441.6);
const MOR_C: V2 = Wp(900, 800 - 0.5 * 640 / PX + 20, MOR_D);
// livros e Morris inteiros (cabeça a ~40 px do topo, pés acima da faixa, ele à esquerda do cartão do canto)
const LIV_M: V2 = [80, 240];
const CAM_C: Key[] = [
  K(T_S3, [0, 0], 0, 0),
  K(441.3, MOR_C, 4.3, 0, "io"), K(442.25, add(MOR_C, -6, 4), 4.5, 0, "l"),
  K(442.85, LIV_M, 3.0, 0, "io"), K(444.15, add(LIV_M, 6, 4), 3.15, 0, "l"),
  K(444.62, add(LIV2, 0, -6), 8.2, 0, "io"),
  ...mergulho(444.62, T_S4, add(LIV2, 0, -6), 8.2, LIV2, LIV_D, PIC_HP).slice(1),
];
const sCela: Shot = { a: T_S3, b: T_S4, fade: 0, focus: MOR_D, atmos: { poeira: 10, seed: 8 },
  layers: [FONTES, ...nitido(BGP("prof/cen-cela-1962", DS_CELA)), marzo, morris, ...livros], cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// D · 1955, a alfândega da ponte (T_S4 → T_S5): «1955 · FRONTERA DE TEXAS»; Morris chega a pé da ponte («PRÓFUGO»); o
// inspetor sai e o para (mãos para cima); «DESDE MÉXICO» com a seta; o documento «JOSEPH A. McENTEE» / «FALSO»; IMPACTO no
// «revólveres» (os dois caem no chão); a ficha de digitais do FBI e «NO COINCIDE»; a nota da fiança; Morris some na poeira,
// que enche a lente. Cartões do relatório de 1962 em 451,65–455,0 e 455,3–459,1: canto de cima à direita livre.
// ---------------------------------------------------------------------------------------------------------------------
// fatias (prof.json: [40, 40, 15.38, 11.03, 6]): a guarita e o carro estão partidos entre p2 e p3; com a p2 a 12,2 a
// costura quase não anda. A estrada da frente (p4) a 8.
const DS_PUENTE = [40, 40, 12.2, 11.0, 8.0];
const P_D = 10.98; // quem pisa a estrada do meio (fatia p3)
const MO_HW = tw(P_D, 508), AG_HW = tw(P_D, 478);
const MO_P: V2 = Wp(650, 770, P_D), AG_P: V2 = Wp(365, 745, P_D);
const MO55 = "c8-frank-1955-alto", ANDA = "c8-frank-1955-anda", ADU = "c8-aduanero-alto";
const moAnda = (t: number) => pw(1560 - 650, P_D) * (1 - outC(lin(t, 446.35, 447.95)));
const moSai = (t: number) => -pw(60, P_D) * io(lin(t, 458.55, 459.3));
const morris55: Layer = { ...Pg(ANDA, MO_P[0], MO_P[1], P_D, MO_HW, { life: 0.5, to: 459.45, swap: [[449.6, MO55 + ".png"], [458.5, ANDA + ".png"]] }),
  mv: (t) => ({ ...desl(P_D, moAnda(t) + moSai(t), -passo(t, 446.35, 447.95, 12)), o: 1 - lin(t, 459.0, 459.35) }) };
const agX = (t: number) => -pw(560, P_D) * (1 - outC(lin(t, 448.95, 449.55)));
const aduanero: Layer = { ...Pg(ADU, AG_P[0], AG_P[1], P_D, AG_HW, { life: 0.6, from: 448.9, swap: [[457.96, "c8-aduanero-ficha.png"]] }),
  mv: (t) => desl(P_D, agX(t), -passo(t, 448.95, 449.55, 10)) };
const MO_HEAD = face(MO55, MO_P[0], MO_HW, MO_P[1]);
const MO_C: V2 = Wp(650, 770 - 0.5 * 508 / PX, P_D), AG_C: V2 = Wp(365, 745 - 0.5 * 478 / PX, P_D);
// em y 150 saía pelo topo assim que a câmera andava
const ano1955: Layer = (() => { const p = Wp(560, 312, 12.15); return T("1955 · FRONTERA DE TEXAS", p[0], p[1], 12.15, 46, 446.25, SIGN, 0.5, 449.5); })();
const profugo: Layer = rotulo("PRÓFUGO", add(MO_HEAD, 300, -120), add(MO_HEAD, 40, -40), P_D - 0.1, 56, 447.85, 449.5, "#ffd84a");
// a seta de giz «DESDE MÉXICO» sobre a estrada da ponte, apontando para a guarita
const SetaGiz: React.FC<{ w: number; h: number; p: number }> = ({ w, h, p }) => (
  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
    <path d={`M ${w * 0.96} ${h * 0.5} L ${w * 0.96 - w * 0.86 * p} ${h * 0.5}`} stroke="rgba(250,248,240,.95)" strokeWidth={h * 0.16} strokeLinecap="round" fill="none" />
    {p >= 1 ? <path d={`M ${w * 0.26} ${h * 0.12} L ${w * 0.08} ${h * 0.5} L ${w * 0.26} ${h * 0.88}`} stroke="rgba(250,248,240,.95)" strokeWidth={h * 0.16} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
  </svg>
);
// à frente da fatia p3 (11,0: a mureta e o carro a tapavam) e à direita de Morris (a mão dele tapava o «D»)
const SETA_D = 10.5, SETA: V2 = Wp(980, 640, SETA_D);
const desdeMexico: Layer[] = [
  H((w, h) => <Vivo f={(NOW) => <SetaGiz w={w} h={h} p={lin(NOW, 451.7, 452.2)} />} />, SETA[0], SETA[1], SETA_D, pw(330, SETA_D), pw(70, SETA_D), { from: 451.65, to: 453.35 }),
  (() => { const p = Wp(980, 575, SETA_D - 0.02); return T("DESDE MÉXICO", p[0], p[1], SETA_D - 0.02, 50, 451.75, { ...CHALK, fontFamily: "Baloo" }, 0.35, 453.35); })(),
];
// o documento falso (1955): «JOSEPH A. McENTEE», carimbo «FALSO» no «falso»
const Documento: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 453.25, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k}) rotate(-4deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, #f4ecd6, #e2d4b0)", borderRadius: h * 0.06, border: `${h * 0.025}px solid #8a7550`, boxShadow: "0 8px 18px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: h * 0.08, top: h * 0.1, width: h * 0.5, height: h * 0.62, background: "#cbbd9a", border: `${h * 0.02}px solid #8a7550` }}>
        <svg viewBox="0 0 50 62" style={{ width: "100%", height: "100%" }}><circle cx={25} cy={22} r={12} fill="#8f8266" /><path d="M5 62 Q 25 30 45 62 Z" fill="#8f8266" /></svg>
      </div>
      <div style={{ position: "absolute", left: h * 0.66, top: h * 0.1, right: h * 0.06, fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#3a3026" }}>
        <div style={{ fontSize: h * 0.11, letterSpacing: h * 0.01 }}>IDENTIFICACIÓN</div>
        <div style={{ fontSize: h * 0.075, marginTop: h * 0.08, color: "#6b5a40" }}>NOMBRE</div>
        <div style={{ fontSize: h * 0.16, lineHeight: 1.05 }}>JOSEPH A.<br />McENTEE</div>
      </div>
      {/* o carimbo vai sobre a foto: o nome falso fica legível */}
      {NOW >= 453.56 ? <div style={{ position: "absolute", left: w * 0.02, top: h * 0.3, width: w * 0.36, height: h * 0.34 }}><Stamp txt="FALSO" from={453.56} rot={-12} w={w * 0.36} h={h * 0.34} /></div> : null}
    </div>
  );
};
// entre as duas cabeças (em y 440 o impacto o cortava no topo); sai quando chega a ficha do FBI
const DOC: V2 = Wp(505, 500, 10.8);
const documento: Layer = H((w, h) => <Documento w={w} h={h} />, DOC[0], DOC[1], 10.8, pw(190, 10.8), pw(108, 10.8), { from: 453.25, to: 455.6,
  mv: (t) => ({ o: 1 - lin(t, 455.3, 455.6) }) });
// os dois revólveres (um na cintura, outro preso na perna esquerda) saltam no impacto e caem no chão
const REV_D = 10.9, REV_HW = tw(REV_D, 78);
const revolver = (fx: number, fy: number, fim: V2, giro: number, flip: boolean): Layer => {
  const a = pt(MO55, MO_P[0], fx, fy, MO_HW, MO_P[1]);
  return O("c8-revolver", fim[0], fim[1], REV_D, REV_HW, { from: HIT.revolveres, to: 459.45, flip, mv: (t) => {
    const u = lin(t, HIT.revolveres, HIT.revolveres + 0.55), e = outC(u), arco = Math.sin(Math.PI * u) * 260;
    const bate = t > HIT.revolveres + 0.55 ? Math.exp(-(t - HIT.revolveres - 0.55) / 0.1) * Math.sin((t - HIT.revolveres - 0.55) * 40) * 8 : 0;
    return { ...desl(REV_D, (a[0] - fim[0]) * (1 - e), (a[1] - fim[1]) * (1 - e) - arco - bate), rot: giro * (1 - e) + (flip ? 10 : -10), o: 1 - lin(t, 459.0, 459.35) };
  } });
};
// caem um pouco atrás da linha dos pés: em y 790 ficavam na faixa da legenda
const revolveres: Layer[] = [revolver(0.5, 0.45, Wp(520, 745, REV_D), 720, false), revolver(0.62, 0.7, Wp(800, 752, REV_D), -540, true)];
// a ficha de digitais do FBI: cinco dedos, o nome falso e, no «reconoció», «NO COINCIDE»
const Digital: React.FC<{ s: number; seed: number }> = ({ s, seed }) => (
  <svg viewBox="-20 -26 40 52" style={{ width: s, height: s * 1.3 }}>
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={(r01(i, seed) - 0.5) * 2} cy={2 + (r01(i, seed + 3) - 0.5) * 3} rx={3 + i * 2.4} ry={4 + i * 3.1} fill="none" stroke="#2b2b33" strokeWidth={1.3} opacity={0.85} />)}
  </svg>
);
const Ficha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 455.3, 0.3);
  const dedos = ["PULGAR", "ÍNDICE", "MEDIO", "ANULAR", "MEÑIQUE"];
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k}) rotate(3deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "#f7f3e6", border: `${h * 0.015}px solid #6d6150`, boxShadow: "0 10px 22px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.05, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#2a2620", fontSize: h * 0.1, letterSpacing: h * 0.01 }}>FBI · HUELLAS</div>
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.2, fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#2a2620", fontSize: h * 0.075 }}>NOMBRE: JOSEPH A. McENTEE</div>
      <div style={{ position: "absolute", left: w * 0.04, right: w * 0.04, top: h * 0.33, height: h * 0.55, display: "flex", gap: w * 0.012 }}>
        {dedos.map((d, i) => (
          <div key={i} style={{ flex: 1, border: `${h * 0.01}px solid #8c826e`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", paddingBottom: h * 0.02 }}>
            <div style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: h * 0.045, color: "#5a5040", marginTop: h * 0.01 }}>{d}</div>
            <Digital s={w * 0.1} seed={i * 7 + 1} />
          </div>))}
      </div>
      {NOW >= 457.96 ? <div style={{ position: "absolute", left: w * 0.08, top: h * 0.3, width: w * 0.84, height: h * 0.45 }}><Stamp txt="NO COINCIDE" from={457.96} rot={-10} w={w * 0.84} h={h * 0.45} /></div> : null}
    </div>
  );
};
// à esquerda do inspetor, sobre a guarita (em x 250 tapava o rosto dele); o canto de cima à direita é do cartão
const FICHA: V2 = Wp(160, 400, 10.6);
const ficha: Layer = H((w, h) => <Ficha w={w} h={h} />, FICHA[0], FICHA[1], 10.6, pw(220, 10.6), pw(140, 10.6), { from: 455.3, to: 459.45, mv: (t) => ({ o: 1 - lin(t, 459.0, 459.35) }) });
// a fiança: uma nota de US$ 1.000 voa de Morris para a mão do inspetor
const Billete: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(160deg, #cfe0bf, #9fbf8f)", border: `${h * 0.05}px solid #4f6d43`, borderRadius: h * 0.06, display: "flex",
    alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.5, color: "#2f4a27", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }}>$1.000</div>
);
const BIL0: V2 = pt(MO55, MO_P[0], 0.5, 0.36, MO_HW, MO_P[1]), BIL1: V2 = pt("c8-aduanero-ficha", AG_P[0], 0.82, 0.42, AG_HW, AG_P[1]);
const billete: Layer = H((w, h) => <Billete w={w} h={h} />, BIL1[0], BIL1[1], 10.85, pw(95, 10.85), pw(45, 10.85), { from: 458.15, to: 459.0, mv: (t) => {
  const u = io(lin(t, 458.15, 458.6));
  return { ...desl(10.85, (BIL0[0] - BIL1[0]) * (1 - u), (BIL0[1] - BIL1[1]) * (1 - u) - Math.sin(Math.PI * u) * 120), rot: (1 - u) * 30 - 6, o: 1 - lin(t, 458.75, 459.0) };
} });
const fianza: Layer = (() => { const p = add(BIL1, 40, -130); return T("FIANZA", p[0], p[1], 10.84, 44, 458.2, { ...LABEL, color: "#cfe0bf" }, 0, 459.0); })();
// a poeira: uma nuvem engole Morris no «desapareció» e depois enche a lente
const nuvem: Layer = H((w, h) => <Fumaca w={w} h={h} t0={458.95} />, MO_C[0], MO_C[1] + 60, P_D - 0.2, tw(P_D, 900), tw(P_D, 760), { from: 458.95, to: 459.75 });
const CAM_D: Key[] = [
  K(T_S4, [0, 0], 0, 0),
  K(446.6, [0, 0], 0.25, 0, "l"),
  K(447.95, mix([0, 0], MO_C, 0.6), 1.7, 0, "io"), K(449.3, add(mix([0, 0], MO_C, 0.6), -10, 0), 1.85, 0, "l"),
  K(449.85, add(mix(AG_C, MO_C, 0.5), 70, 0), 2.6, 0, "o"), K(451.55, add(mix(AG_C, MO_C, 0.5), 76, -2), 2.75, 0, "l"),
  K(452.25, mix(mix(AG_C, MO_C, 0.5), SETA, 0.5), 2.1, 0, "io"), K(453.05, add(mix(mix(AG_C, MO_C, 0.5), SETA, 0.5), 6, 0), 2.15, 0, "l"),
  K(453.5, mix(MO_C, DOC, 0.45), 3.3, 0, "io"),
  K(HIT.revolveres, add(MO_C, 0, 40), 4.1, 0, "o"), K(455.05, add(MO_C, 6, 44), 4.25, 0, "l"),
  // centro na pintura (517, 520): a borda esquerda do quadro fica dentro da pintura (mais à esquerda aparecia a borda borrada)
  K(455.7, [-377, 12], 3.2, 0, "io"), K(457.9, [-369, 12], 3.35, 0, "l"),
  K(458.35, mix(AG_C, MO_C, 0.55), 2.7, 0, "io"), K(459.1, MO_C, 3.3, 0, "io"), K(T_S5, add(MO_C, 0, 10), 3.9, 0, "l"),
];
const sPuente: Shot = { a: T_S4, b: T_S5, fade: 0, hits: [HIT.revolveres], focus: P_D, atmos: { poeira: 12, seed: 55, raios: { x: 0.18, ang: 24, forca: 0.35 } },
  layers: [FONTES, ...nitido(BGP("prof/cen-puente-1955", DS_PUENTE)), ano1955, profugo, ...desdeMexico, aduanero, morris55, documento, ...revolveres, ficha, billete, fianza, nuvem,
    hud(CAM_D, 6.0, (w, h) => <Polvo w={w} h={h} k={(t) => 0.85 * io(lin(t, 459.35, 459.95))} />, { from: 459.3 })],
  cam: CAM_D };

// ---------------------------------------------------------------------------------------------------------------------
// E · o mapa, sul (T_S5 → T_S6): a poeira abre no ponto do Texas («1955 · FBI»); sem rota, a câmera passa por um «¿?» até
// o Brasil («BRASIL» acende) e o Rio («FBI · 1964»); o agente do FBI com a lupa no Rio; a nota «HIPÓTESIS DEL FBI, 1964»
// («¿FRANK MORRIS?» riscado → «¿OTRO NOMBRE?»); o memorando real (a parte
// legível e a TARJA) cai sobre o mapa; IMPACTO no «tachado» e a câmera entra na tarja até o preto encher o quadro.
// Cartão do cabeçalho do memorando em 463,0–467,25: canto de cima à direita livre.
// ---------------------------------------------------------------------------------------------------------------------
const TK_D = 9.96;
const FBI = "c8-fbi-busca", FBI_HW = tw(TK_D, 330);
// MOG_P: âncora do enquadramento à esquerda do agente (onde fica a nota da hipótese)
const FBI_P: V2 = mw([RIO[0] + 10, RIO[1] + 6], TK_D), MOG_P: V2 = mw([2930, 2235], TK_D);
// chega no Rio no «1964» (sem ele o mapa ficava 4,5 s sem ninguém)
const fbiRio: Layer = Pg(FBI, FBI_P[0], FBI_P[1], TK_D, FBI_HW, { from: 463.2, life: 0.6, mv: (t) => ({ s: pop(t, 463.2, 0.3) }) });
// Morris no Rio não aparece: é só a hipótese do FBI em 1964. Uma nota do agente diz isso: «¿FRANK MORRIS?», riscado no «otro
// nombre» e trocado por «¿OTRO NOMBRE?». Sai antes do mergulho na tarja (a câmera a cortaria no topo).
const Hipotese: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 467.5, 0.25), r = lin(NOW, 469.56, 469.85), n = NOW >= 469.9;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k}) rotate(-3deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf7ea", border: `${h * 0.045}px dashed #b3261e`, borderRadius: h * 0.1, boxShadow: "0 4px 10px rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.1, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.17,
        color: "#7a1a12", letterSpacing: h * 0.005 }}>HIPÓTESIS DEL FBI, 1964</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.38, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.36, lineHeight: 1.2, color: "#2a2620" }}>
        {n ? "¿OTRO NOMBRE?" : "¿FRANK MORRIS?"}</div>
      {!n && r > 0 ? <div style={{ position: "absolute", left: w * 0.1, top: h * 0.6, width: w * 0.8 * r, height: h * 0.07, background: "#b3261e" }} /> : null}
    </div>
  );
};
const NOTA: V2 = mw([2840, 2095], TK_D - 0.01);
const nota: Layer = H((w, h) => <Hipotese w={w} h={h} />, NOTA[0], NOTA[1], TK_D - 0.01, tw(TK_D, 340), tw(TK_D, 100), { from: 467.5, to: 471.35,
  mv: (t) => ({ o: 1 - lin(t, 471.15, 471.35) }) });
const interroga: Layer = (() => { const p = add(MOG_P, tw(TK_D, 120), -tw(TK_D, 260)); return T("?", p[0], p[1], TK_D - 0.02, 110, 467.35, YELLOW, 0, 470.7); })();
const ANO64: V2 = mw([2650, 2000], 9.98);
const ano1964: Layer = T("1964", ANO64[0], ANO64[1], 9.98, 64, 462.88, SIGN, 0, 471.2);
// o memorando de 1964 (c8-d10-tachado: «…might be living in the Rio de Janeiro area under an assumed name…» + a tarja b1)
const PAP_D = 9.5, PAP_W = 900, PAP_H = (PAP_W * 296) / 1600; // px de tela com a câmera em z = 0
const PAP: V2 = mw([2880, 2340], PAP_D); // cobre as pernas dos dois: no quadro do memorando eles aparecem da cintura para cima
const TARJA: V2 = add(PAP, tw(PAP_D, -0.04 * PAP_W), tw(PAP_D, 0.14 * PAP_H)), TARJA_HP = (((190 / 296) * PAP_H) * 1400) / 1250;
const Memo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = lin(NOW, HIT.tachado, HIT.tachado + 0.15), pulso = 0.6 + 0.4 * Math.sin((NOW - HIT.tachado) * 9);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -w * 0.025, top: -h * 0.12, width: w * 1.05, height: h * 1.55, background: "#f7f3e8", boxShadow: "0 12px 28px rgba(0,0,0,.5)" }} />
      <Img src={staticFile(DIR + "arquivo/c8-d10-tachado.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: "contrast(1.05) sepia(.1)" }} />
      {a > 0 ? <div style={{ position: "absolute", left: w * 0.005, top: h * 0.29, width: w * 0.91, height: h * 0.69, border: `${h * 0.03}px solid #e0261b`, borderRadius: h * 0.04, opacity: a * pulso }} /> : null}
      {NOW >= HIT.tachado ? <div style={{ position: "absolute", left: w * 0.62, top: h * 0.02, width: w * 0.36, height: h * 0.3 }}><Stamp txt="TACHADO" from={HIT.tachado} rot={-6} w={w * 0.36} h={h * 0.3} /></div> : null}
      <div style={{ position: "absolute", left: 0, top: h * 1.06, fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.105, color: "#2a2018", whiteSpace: "nowrap" }}>
        DOCUMENTO REAL · Memorando del FBI, 1964: el resultado sigue tachado</div>
    </div>
  );
};
const memo: Layer = H((w, h) => <Memo w={w} h={h} />, PAP[0], PAP[1], PAP_D, tw(PAP_D, PAP_W), tw(PAP_D, PAP_H), { from: 470.3, mv: (t) => {
  const u = outC(lin(t, 470.3, 470.75));
  return { ...desl(PAP_D, (1 - u) * 900, (1 - u) * 700), rot: (1 - u) * 14 };
} });
const FBI_C: V2 = add(FBI_P, 0, -tw(TK_D, 150));
const CAM_E: Key[] = [
  K(T_S5, mw(BRO), 2.6, 0),
  K(460.45, add(mw(BRO), 30, 40), 2.5, 0, "l"),
  K(461.2, mw(DUVIDA), 1.95, 0, "io"), // sem rota: a câmera para no «¿?» entre o Texas e o Brasil
  K(461.95, mw(BRA), 1.3, 0, "io"),
  K(463.2, add(mix(mw(RIO), mw(BRA), 0.4), -30, -60), 2.6, 0, "io"), K(464.35, add(mix(mw(RIO), mw(BRA), 0.4), -20, -60), 2.7, 0, "l"),
  K(465.0, add(FBI_C, -40, 30), 4.1, 0, "io"), K(466.95, add(FBI_C, -32, 30), 4.3, 0, "l"),
  K(467.65, add(mix(FBI_C, MOG_P, 0.5), 0, -40), 3.6, 0, "io"), K(470.15, add(mix(FBI_C, MOG_P, 0.5), 8, -40), 3.8, 0, "l"),
  K(470.85, add(PAP, 0, -20), 3.0, 0, "io"), K(471.2, add(PAP, 4, -20), 3.05, 0, "l"),
  K(HIT.tachado + 0.2, TARJA, 4.2, 0, "o"), K(471.95, add(TARJA, 4, 0), 4.35, 0, "l"),
  ...mergulho(471.95, T_S6, add(TARJA, 4, 0), 4.35, TARJA, PAP_D, TARJA_HP).slice(1),
];
const sMapaS: Shot = { a: T_S5, b: T_S6, fade: 0, hits: [HIT.tachado], focus: 10,
  layers: [FONTES, MAPA("E"), ano1964, fbiRio, nota, interroga, memo,
    hud(CAM_E, 5.0, (w, h) => <Polvo w={w} h={h} k={(t) => 0.85 * (1 - io(lin(t, T_S5, 460.45)))} />, { to: 460.55 }),
    hud(CAM_E, 9.2, (w, h) => <Cor w={w} h={h} c="#000" k={(t) => lin(t, 472.8, 473.0)} />, { from: 472.75 })],
  cam: CAM_E };

// ---------------------------------------------------------------------------------------------------------------------
// F · a mesa do arquivo outra vez (T_S6 → FIM): o preto abre na carta (fragmentos, em inglês, sem assinatura: o texto integral nunca foi publicado) sob a lupa; o agente do FBI
// atrás da mesa espia; selos HUELLAS · ADN · LETRA, «NO CONCLUYENTE»; IMPACTO no «trato» (as linhas da TV marcadas, «EL
// TRATO»); a TV chega e mostra o que a carta pede («1 AÑO · MÉDICO»), apaga e some (sem carimbo: o FATOS não diz nada sobre
// o anúncio); o FBI sai,
// a carta é puxada para fora do quadro e o policial de hoje entra lendo; faz «não» e joga a carta na caixa do arquivo;
// «2013 → 2018»; ele sai e a câmera volta ao [0, 0] da mesa vazia (o cap. 9 abre ali). Dois planos: o impacto deixa 3%.
// ---------------------------------------------------------------------------------------------------------------------
const PG_W = 1000, PG_H = 1300;
// a carta fica à frente da fatia p3 (9,4): a 10,95 o mapa da frente tapava a metade de baixo
const CAR_D = 9.2, CAR_W = 190, CAR_H = 247; // px da pintura
const CAR: V2 = Wp(695, 600, CAR_D);
const pg = (u: number, v: number): V2 => [CAR[0] + (u / PG_W - 0.5) * pw(CAR_W, CAR_D), CAR[1] + (v / PG_H - 0.5) * pw(CAR_H, CAR_D)];
// a folha em faixas (unidades da página, 1000 × 1300): 1º parágrafo e carimbo até v ≈ 425; faixa vazia; selos 520–710; linhas
// da TV 750–1115; «This is no joke» até 1200. O close do «trato» corta a folha em V_TOPO (na faixa vazia): o
// parágrafo e o carimbo ficam inteiros fora do quadro, e tudo o que aparece fica inteiro, com ≥ 60 px de margem.
const LINHAS: { txt: string; v: number; tv?: boolean }[] = [
  { txt: "My name is John Anglin. I escape", v: 180 }, { txt: "from Alcatraz in June 1962 with", v: 250 },
  { txt: "my brother Clarence and Frank Morris.", v: 320 }, { txt: "I'm 83 years old and in bad shape...", v: 390 },
  { txt: "If you announce on TV that I will", v: 800, tv: true }, { txt: "be promised to first go to jail for", v: 875, tv: true },
  { txt: "no more than a year and get", v: 950, tv: true }, { txt: "medical attention, I will write back", v: 1025, tv: true },
  { txt: "to let you know exactly where I am.", v: 1100, tv: true }, { txt: "This is no joke...", v: 1175 },
];
const V_TOPO = 430, S_LOW = 0.92; // close do «trato»: a borda de cima do quadro na página e px de tela por unidade da página
const Selo: React.FC<{ txt: string; from: number; icone: React.ReactNode; NOW: number }> = ({ txt, from, icone, NOW }) => {
  if (NOW < from) return null;
  const k = pop(NOW, from, 0.25);
  return (
    <div style={{ width: 190, height: 190, borderRadius: "50%", border: "9px solid #24507a", background: "rgba(230,240,250,.92)", display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", transform: `scale(${k}) rotate(-6deg)`, boxShadow: "0 3px 8px rgba(0,0,0,.3)" }}>
      <svg viewBox="-30 -30 60 60" style={{ width: 82, height: 82 }}>{icone}</svg>
      <div style={{ fontFamily: "Baloo", fontSize: 38, lineHeight: 1, color: "#24507a" }}>{txt}</div>
    </div>
  );
};
const ICO_HUELLA = <>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={0} cy={2} rx={5 + i * 5} ry={7 + i * 5.5} fill="none" stroke="#24507a" strokeWidth={3} />)}</>;
const ICO_ADN = <><path d="M -12 -28 C 22 -14 -22 14 12 28" fill="none" stroke="#24507a" strokeWidth={4} /><path d="M 12 -28 C -22 -14 22 14 -12 28" fill="none" stroke="#b3261e" strokeWidth={4} />
  {[-18, -6, 6, 18].map((y) => <line key={y} x1={-9} y1={y} x2={9} y2={y} stroke="#24507a" strokeWidth={3} />)}</>;
const ICO_LETRA = <><path d="M -20 22 L 14 -12 L 22 -4 L -12 30 Z" fill="#24507a" /><path d="M 14 -12 L 20 -26 L 28 -18 L 22 -4 Z" fill="#b3261e" /><path d="M -26 28 q 6 -8 14 -2" fill="none" stroke="#24507a" strokeWidth={3} /></>;
const Pagina: React.FC<{ NOW: number }> = ({ NOW }) => {
  const marca = clamp((NOW - HIT.trato) / 0.35);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(175deg, #fbf9f1, #efe9d8)", boxShadow: "0 6px 22px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 120, top: 0, width: 3, height: PG_H, background: "rgba(220,90,90,.5)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 30, letterSpacing: 2, color: "#5d5448" }}>
        FRAGMENTOS DE LA CARTA · recibida en 2013</div>
      {LINHAS.map((L, i) => (
        <React.Fragment key={i}>
          {L.tv ? <div style={{ position: "absolute", left: 140, top: L.v - 50, width: 820 * marca, height: 64, background: "rgba(255,214,60,.55)", borderRadius: 8 }} /> : null}
          <div style={{ position: "absolute", left: 150, top: L.v - 58, fontFamily: "Caveat", fontWeight: 700, fontSize: 62, lineHeight: 1, color: "#1d2a5c", whiteSpace: "nowrap",
            transform: `rotate(${-0.6 + (i % 3) * 0.4}deg)` }}>{L.txt}</div>
        </React.Fragment>))}
      <div style={{ position: "absolute", left: 100, top: 520, display: "flex", gap: 110 }}>
        <Selo txt="HUELLAS" from={475.47} icone={ICO_HUELLA} NOW={NOW} />
        <Selo txt="ADN" from={476.04} icone={ICO_ADN} NOW={NOW} />
        <Selo txt="LETRA" from={477.32} icone={ICO_LETRA} NOW={NOW} />
      </div>
      {/* sobre o 1º parágrafo (já lido): os três selos ficam à vista */}
      {NOW >= 479.76 ? <div style={{ position: "absolute", left: 90, top: 140, width: 820, height: 240 }}><Stamp txt="NO CONCLUYENTE" from={479.76} rot={-6} w={820} h={240} /></div> : null}
    </div>
  );
};
// a lupa sobre a carta: o vidro mostra a mesma página ampliada 1,7× (anda pelas linhas e sai para a direita no «El FBI»)
const LUPA_R = 150, LUPA_K = 1.7;
const lupaPos = (t: number) => kf(t, [[T_S6, 300, 190], [474.3, 640, 260], [474.9, 760, 340], [475.4, 1300, 50]], io);
const Carta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / PG_W, [lx, ly] = lupaPos(NOW), lo = 1 - lin(NOW, 475.1, 475.4);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <Pagina NOW={NOW} />
        {lo > 0 ? (
          <div style={{ position: "absolute", left: lx - LUPA_R, top: ly - LUPA_R, width: 2 * LUPA_R, height: 2 * LUPA_R, opacity: lo }}>
            <div style={{ position: "absolute", left: LUPA_R * 1.55, top: LUPA_R * 1.55, width: LUPA_R * 1.25, height: LUPA_R * 0.3, borderRadius: LUPA_R * 0.15,
              background: "linear-gradient(#6b3d22, #3a1f10)", transform: "rotate(40deg)", transformOrigin: "0 50%" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", border: `${LUPA_R * 0.13}px solid #b8893a`, boxSizing: "border-box",
              boxShadow: "inset 0 0 18px rgba(0,0,0,.35)" }}>
              <div style={{ position: "absolute", left: LUPA_R - lx * LUPA_K, top: LUPA_R - ly * LUPA_K, width: PG_W, height: PG_H, transform: `scale(${LUPA_K})`, transformOrigin: "0 0" }}>
                <Pagina NOW={NOW} />
              </div>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,.4), rgba(255,255,255,0) 40%)" }} />
            </div>
          </div>) : null}
      </div>
    </div>
  );
};
const carta: Layer = H((w, h) => <Carta w={w} h={h} />, CAR[0], CAR[1], CAR_D, pw(CAR_W, CAR_D), pw(CAR_H, CAR_D), { to: 488.2,
  mv: (t) => { const u = io(lin(t, 487.9, 488.18)); return { ...desl(CAR_D, u * pw(900, CAR_D), -u * pw(260, CAR_D)), rot: u * 25 }; } });
// à esquerda das linhas da TV: no close assentado (481,6) a folha começa em x ≈ 460 e o rótulo ocupa x ≈ 80–420
const trato: Layer = (() => { const p = pg(-204, 932); return T("EL TRATO", p[0], p[1], CAR_D - 0.02, 15, HIT.trato, GOLD, 0, 482.0); })();
// o agente do FBI (G) atrás da mesa, com a lupa: entra pela esquerda no «El FBI» e espia a carta por cima da caixa (só os olhos
// e a lupa); quando a TV cai na mesa ele se levanta (sobe 105 de mundo: o rosto inteiro acima da borda da mesa) e sai quando ela apaga
const G_D = 13.0, G_HW = tw(G_D, 547);
const G_P: V2 = Wp(480, 790, G_D);
const gSobe = (t: number) => -105 * io(lin(t, 481.9, 482.35));
const fbiMesa: Layer[] = [
  { ...Pg(FBI, G_P[0], G_P[1], G_D, G_HW, { flip: true, life: 0.5, to: 487.85, shadow: false }),
    mv: (t) => desl(G_D, -pw(520, G_D) * (1 - outC(lin(t, 474.5, 475.2))), gSobe(t) - passo(t, 474.5, 475.2, 10)) },
  { ...Pg(FBI, G_P[0], G_P[1], G_D, G_HW, { from: 487.85, to: 488.7, life: 0, shadow: false }),
    mv: (t) => desl(G_D, -pw(700, G_D) * lin(t, 487.85, 488.65), gSobe(t) - passo(t, 487.85, 488.65, 10)) },
];
// a TV de época: cai na mesa no «televisión», acende com o que a carta pede («1 AÑO» e «MÉDICO»), apaga, some numa nuvem
// (sem carimbo: o FATOS só diz que o FBI não confirmou nem descartou a carta)
const TV_D = 10.9, TV_HW = tw(TV_D, 240 * PX);
const TV_P: V2 = Wp(930, 655, TV_D);
const TV_W = TV_HW * asp("c8-tv");
const TV_SC: V2 = [TV_P[0] - TV_W / 2 + 0.4125 * TV_W, TV_P[1] - TV_HW + 0.536 * TV_HW];
const tvMv = (t: number): Mv => { const u = lin(t, 481.95, 482.25), b = t > 482.25 ? Math.exp(-(t - 482.25) / 0.1) * Math.sin((t - 482.25) * 35) * 10 : 0;
  return { ...desl(TV_D, 0, -(1 - u * u) * 700 - b), o: 1 - lin(t, 488.45, 488.65) }; };
const tv: Layer = { ...Pg("c8-tv", TV_P[0], TV_P[1], TV_D, TV_HW, { from: 481.9, to: 488.7, life: 0, shadow: true }), mv: tvMv };
const Tela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (NOW < 482.3) return null;
  const liga = lin(NOW, 482.3, 482.45), desliga = lin(NOW, 487.7, 487.86);
  const sy = NOW < 487.7 ? Math.max(0.02, liga) : Math.max(0.006, 1 - desliga), sx = NOW < 487.7 ? 1 : Math.max(0.02, 1 - lin(NOW, 487.8, 487.9));
  const it = (txt: string, ic: React.ReactNode, from: number) => NOW < from ? null : (
    <div style={{ display: "flex", alignItems: "center", gap: w * 0.04, transform: `scale(${pop(NOW, from, 0.25)})` }}>
      <svg viewBox="-20 -20 40 40" style={{ width: h * 0.22, height: h * 0.22 }}>{ic}</svg>
      <div style={{ fontFamily: "Baloo", fontSize: h * 0.2, lineHeight: 1, color: "#fff", textShadow: "0 0 10px rgba(160,220,255,.8)" }}>{txt}</div>
    </div>);
  return (
    <div style={{ width: w, height: h, position: "relative", borderRadius: h * 0.12, overflow: "hidden", background: "#0b1420" }}>
      {NOW < 487.92 ? (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sx}, ${sy})`, background: "radial-gradient(ellipse at 50% 45%, #3d6d8f, #16324a 70%)", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: h * 0.05, filter: liga < 1 || NOW >= 487.7 ? "brightness(2.2)" : undefined }}>
          {/* o que a carta pedia (não um anúncio que existiu: o FATOS não diz se houve ou não) */}
          <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: h * 0.075, color: "#cfe6ff", letterSpacing: h * 0.006, whiteSpace: "nowrap" }}>LO QUE PIDE LA CARTA</div>
          {it("1 AÑO", <><rect x={-16} y={-16} width={32} height={32} fill="none" stroke="#fff" strokeWidth={3} />{[-8, 0, 8].map((x) => <line key={x} x1={x} y1={-16} x2={x} y2={16} stroke="#fff" strokeWidth={3} />)}</>, 483.71)}
          {it("MÉDICO", <><rect x={-5} y={-16} width={10} height={32} fill="#ff5a5a" /><rect x={-16} y={-5} width={32} height={10} fill="#ff5a5a" /></>, 485.35)}
          <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 2px, rgba(0,0,0,0) 2px 5px)" }} />
        </div>) : null}
    </div>
  );
};
const tela: Layer = H((w, h) => <Tela w={w} h={h} />, TV_SC[0], TV_SC[1], TV_D, 0.625 * TV_W, 0.382 * TV_HW, { from: 482.25, to: 488.7, mv: tvMv });
// a TV some ainda no plano aberto (a câmera só sobe para o policial em 488,35: antes, o carimbo descia para a faixa da legenda)
const nuvemTv: Layer = H((w, h) => <Fumaca w={w} h={h} t0={488.4} />, TV_SC[0], TV_SC[1] + tw(TV_D, 20), TV_D - 0.05, 1.8 * TV_W, 1.5 * TV_HW, { from: 488.4, to: 489.2 });
// o policial de hoje (H): entra lendo a carta, faz «não» no «no le creyeron», joga a carta na caixa, sai pela esquerda
const H_D = 13.0, H_HW = tw(H_D, 560);
const H_P: V2 = Wp(800, 600, H_D);
const hEntra = (t: number) => pw(700, H_D) * (1 - outC(lin(t, 488.05, 488.95)));
const hSai = (t: number) => -pw(1100, H_D) * io(lin(t, 493.9, 494.75));
const marshal: Layer[] = [
  { ...Pg("marshal-le", H_P[0], H_P[1], H_D, H_HW, { flip: true, from: 488.05, to: 491.23, life: 0.3, shadow: false }), mv: (t) => desl(H_D, hEntra(t), -passo(t, 488.05, 488.95, 12)) },
  Pg("c8-marshal-no", H_P[0], H_P[1], H_D, H_HW, { from: 491.23, to: 492.0, life: 0.8, shadow: false }),
  { ...Pg("c8-marshal-tira", H_P[0], H_P[1], H_D, H_HW, { from: 492.0, to: 494.8, life: 0.4, shadow: false }), mv: (t) => desl(H_D, hSai(t), -passo(t, 493.9, 494.75, 12)) },
];
const H_FACE: V2 = face("marshal-le", H_P[0], H_HW, H_P[1], true);
const H_C: V2 = add(H_FACE, 0, tw(H_D, 150));
// a carta voa da mão dele para a caixa do arquivo (fica atrás da frente da caixa e dos papéis: fatia p3, 9,4)
const VOA_D = 9.45;
const MAO_T: V2 = pt("c8-marshal-tira", H_P[0], 0.12, 0.45, H_HW, H_P[1]);
const CAIXA: V2 = Wp(240, 540, VOA_D), CAIXA_FUNDO: V2 = Wp(240, 680, VOA_D);
const Folha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(175deg, #fbf9f1, #efe9d8)", boxShadow: "0 3px 8px rgba(0,0,0,.4)", position: "relative" }}>
    {[0.2, 0.32, 0.44, 0.56, 0.68].map((y) => <div key={y} style={{ position: "absolute", left: w * 0.12, top: h * y, width: w * 0.72, height: h * 0.025, background: "rgba(29,42,92,.55)" }} />)}
  </div>
);
const camF = (): Key[] => CAM_F; // a câmera é definida abaixo (a trajetória da carta depende dela)
const voa: Layer = H((w, h) => <Folha w={w} h={h} />, CAIXA[0], CAIXA[1], VOA_D, pw(70, VOA_D), pw(90, VOA_D), { from: 492.0, to: 493.4, mv: (t) => {
  const a = unproj(camF(), 492.0, proj(camF(), 492.0, MAO_T, H_D), VOA_D);
  const u = io(lin(t, 492.0, 492.55)), cai = lin(t, 492.55, 492.85);
  const x = a[0] + (CAIXA[0] - a[0]) * u, y = a[1] + (CAIXA[1] - a[1]) * u - Math.sin(Math.PI * u) * pw(160, VOA_D) + (CAIXA_FUNDO[1] - CAIXA[1]) * cai * cai;
  return { ...desl(VOA_D, x - CAIXA[0], y - CAIXA[1]), rot: -200 * u + 15 };
} });
const marshals: Layer = rotulo("LOS MARSHALS", add(H_FACE, -tw(H_D, 330), -tw(H_D, 40)), add(H_FACE, -tw(H_D, 60), tw(H_D, 140)), H_D - 0.2, 52, 488.95, 490.95, "#ffd84a");
const anos: Layer = (() => { const p = Wp(520, 300, 20); return T("2013 → 2018", p[0], p[1], 20, 56, 492.65, SIGN, 0.4, 494.1); })(); // sai antes de o policial passar na frente
// enquadramentos da carta (contas em px de tela, câmera sem tremor):
//  · folha inteira: 790 px de altura, de y ≈ 40 a 830 (acima da faixa da legenda), o agente à esquerda com o rosto em y ≈ 300;
//  · linhas da TV: S_LOW px por unidade da página, a borda de cima do quadro em V_TOPO (faixa vazia acima dos selos): selos
//    em y ≈ 83, pé da folha em y ≈ 800 (≈ 820 com os 3% que o impacto deixa);
//  · TV: agente (x ≈ 330–700), carta (750–1130) e TV (1180–1550); a folha termina em y ≈ 825.
const CAR_HW = pw(CAR_H, CAR_D);
const Z_PG = CAR_D - (CAR_HW * F) / 790, PG_C: V2 = [CAR[0], CAR[1] + CAR_HW / 2 - (290 * (CAR_D - Z_PG)) / F];
const K_LOW = (S_LOW * PG_H) / CAR_HW; // px de tela por unidade de mundo no close
const Z_LOW = CAR_D - F / K_LOW, LOW_C: V2 = [CAR[0], CAR[1] + ((V_TOPO + 540 / S_LOW) / PG_H - 0.5) * CAR_HW];
const TV_LARGO: V2 = [-80, 90];
const CAM_F: Key[] = [
  K(T_S6, add(PG_C, 0, 10), Z_PG - 0.3, 0), K(474.9, PG_C, Z_PG, 0, "o"),
  K(479.9, add(PG_C, -16, 0), Z_PG + 0.05, 0, "l"),
  K(480.7, LOW_C, Z_LOW, 0, "io"),
  K(HIT.trato, add(LOW_C, 0, -2), Z_LOW + 0.03, 0, "o"), K(481.6, add(LOW_C, 3, -2), Z_LOW + 0.06, 0, "l"),
  K(482.45, TV_LARGO, 3.0, 0, "io"), K(483.5, add(TV_LARGO, 30, 2), 3.2, 0, "l"), K(486.0, add(TV_LARGO, 70, 5), 3.6, 0, "l"),
  K(487.8, add(TV_LARGO, 64, 5), 3.65, 0, "l"),
  K(488.35, add(TV_LARGO, 62, 5), 3.65, 0, "l"),
  K(489.25, add(H_C, -30, 0), 3.5, 0, "io"), K(491.1, add(H_C, -24, 0), 3.7, 0, "l"),
  K(491.55, add(H_FACE, -20, tw(H_D, 60)), 4.6, 0, "o"), K(492.0, add(H_FACE, -16, tw(H_D, 60)), 4.6, 0, "l"),
  K(492.95, mix(H_C, CAIXA, 0.5), 2.1, 0, "io"), K(494.0, [-60, -20], 1.0, 0, "l"),
  K(495.15, [0, 0], 0, 0, "io"), K(FIM, [0, 0], 0, 0, "l"),
];
const layersF: Layer[] = [FONTES, ...mesa(), ...fbiMesa, carta, trato, tv, tela, nuvemTv, ...marshal, voa, marshals, anos];
// a carta é HTML (sempre nítida): o foco do começo fica no agente
const focoF = (t: number) => (t < 481.6 ? G_D : t < 488.0 ? TV_D : t < 492.4 ? H_D : 11);
const sMesa1: Shot = { a: T_S6, b: T_S6B, fade: 0, hits: [HIT.trato], focus: focoF, atmos: { poeira: 12, seed: 81 },
  layers: [...layersF, hud(CAM_F, 7.45, (w, h) => <Cor w={w} h={h} c="#000" k={(t) => 1 - lin(t, T_S6, 473.4)} />, { to: 473.45 })], cam: CAM_F };
// corte seco no meio do recuo da câmera (o impacto deixa 3% de zoom no plano 1; com fusão o texto da carta dobrava)
const sMesa2: Shot = { a: T_S6B, b: FIM, fade: 0, focus: focoF, atmos: { poeira: 12, seed: 81 }, layers: layersF, cam: CAM_F };

export const SHOTS: Shot[] = [sMesaEntra, sMapaN1, sMapaN2, sCela, sPuente, sMapaS, sMesa1, sMesa2];

// Provas reais (public/edt/ecr2/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md:
// processo do FBI «Alcatraz Escape», registro federal, domínio público, 17 U.S.C. §105). O memorando com a tarja (D10) entra no
// mundo, sobre o mapa; aqui vai o cabeçalho dele.
export const CARDS: Card[] = [
  { src: "c8-d02-libros", a: 440.0, b: 444.15, w: 620, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "Cuenta de Morris en la prisión: el 14 de marzo de 1962 compró libros de español", rot: 2 },
  { src: "c8-d01-mcentee", a: 451.65, b: 455.0, w: 740, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "30/07/1955, frontera de Texas: Morris, detenido como «Joseph A. McEntee»", rot: -2 },
  { src: "c8-d01-huellas", a: 455.3, b: 459.1, w: 740, titulo: "DOCUMENTO REAL · FBI, 1962", sub: "Las huellas volvieron «sin identificación»: «obviamente un error», escribe el FBI", rot: 2 },
  { src: "c8-d10-memo", a: 463.0, b: 467.25, w: 660, titulo: "DOCUMENTO REAL · FBI, 1964", sub: "El agente del FBI en Río de Janeiro busca a Frank Lee Morris (31/08/1964)", rot: -2 },
];
