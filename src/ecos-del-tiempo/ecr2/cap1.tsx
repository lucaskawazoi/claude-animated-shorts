import "./medidas";
// Capítulo 1 do ECR2 «Alcatraz, 1962» (55,50 → 108,22 s do filme, «el cuarto hombre»). Uma câmera só:
// A · a cela do West, o MESMO plano em que o cap. 0 termina (barras, «EL CUARTO HOMBRE») → IMPACTO em «Allen», ficha real →
//     ele conta (pose nova) → a declaração dele entra voando, carimbo «SU VERSIÓN», mergulho na foto da ilha presa nela
// B · a ilha: IMPACTO em «roca», «LA ROCA», «BAHÍA DE SAN FRANCISCO»; mecanismo: um nadador qualquer sai da margem pela linha
//     «2 KM», treme (termômetro «10–12 °C»), a corrente o leva para a Golden Gate («MAR ADENTRO»); 1934 → 1962, «FUGAS
//     LOGRADAS» e o carimbo «0» → mergulho numa janela acesa
// C · o alto do bloco (fatiado): «SEGÚN WEST», West se gaba («¡LA IDEA FUE MÍA!»), 1961, pinta, olha para cima, o duto até o
//     teto; «SEGÚN EL FBI»: a silhueta «¿EL CEREBRO?» vira Frank Morris (IMPACTO), «LADRÓN DE BANCOS», «YA SE FUGÓ»; entram
//     John e Clarence, «LADRONES DE BANCOS»
// D · IMPACTO em «Cuatro» (corte seco): quatro celas lado a lado, um em cada, as portas de barras correm, as quatro grades
//     ganham um círculo de giz → mergulho na cela do Morris
// E · a cela: passa pelas barras até a grade embaixo da pia, «LAVABO», «REJILLA DE VENTILACIÓN», um livro do mesmo tamanho
//     → mergulho pela grade: o corredor de canos enche o quadro (o cap. 2 abre ali, câmera [0, 0]).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BG, BGP, F, K, O, T, CHALK, LABEL, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, Pg, H, useNow, lin, GOLD, SIGN, portalL, Stamp, figura, nitido } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades (as mesmas do cap. 0)
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
// px de TELA desejado × isto = tamanho da camada (px vistos em z = 0) na profundidade d
const esc = (cam: Key[], t: number, d: number) => (d - camAt(cam, t)[3]) / d;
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
// câmera que enquadra o ponto (X, Y) da profundidade d no ponto de tela (sx, sy), com a câmera em z
const mira = (X: number, Y: number, d: number, sx: number, sy: number, z: number): V2 => [X - ((sx - 960) * (d - z)) / F, Y - ((sy - 540) * (d - z)) / F];

const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;

// cortes no quadro exato
const T0 = 55.5, TA = 59.75, TB = fr(1877), TB2 = 65.2, TC = fr(2292), TD = 100.45, TD2 = 101.6, TE = fr(3114), FIM = 108.22;
const HITS = { allen: 56.03, roca: 63.71, frank: 89.38, cuatro: 100.45 };

// ---------------------------------------------------------------------------------------------------------------------
// peças comuns
// ---------------------------------------------------------------------------------------------------------------------
// o cenário seguinte em miniatura (1536 × 1024 escalado), com o que estiver «dentro» desenhado em px da pintura
const Porta: React.FC<{ w: number; h: number; bg: string; filtro?: string; dentro?: React.ReactNode }> = ({ w, h, bg, filtro, dentro }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
      {dentro}
    </div>
  </div>
);
// barras da cela (as do cap. 0), em px da pintura
type Grade = { xs: number[]; cruz: number[]; lw?: number };
const Y0B = -420, Y1B = 1480;
const GradeDesenho: React.FC<{ g: Grade; y0: number; y1: number; x0?: number; x1?: number }> = ({ g, y0, y1, x0 = 140, x1 = 1400 }) => {
  const lw = g.lw ?? 18;
  return (
    <>
      {g.cruz.map((y, i) => <div key={"c" + i} style={{ position: "absolute", left: x0, width: x1 - x0, top: y - y0 - 8, height: 16,
        background: "linear-gradient(#0e1216, #4b5560 40%, #2a3138 70%, #0b0e11)", boxShadow: "0 4px 7px rgba(0,0,0,.55)" }} />)}
      {g.xs.map((x, i) => <div key={i} style={{ position: "absolute", left: x - lw / 2, width: lw, top: 0, height: y1 - y0,
        background: "linear-gradient(90deg, #0d1115, #3a444e 30%, #66717c 48%, #2a3138 70%, #0b0e11)", boxShadow: "5px 0 9px rgba(0,0,0,.5)" }} />)}
    </>
  );
};
const grade = (g: Grade, d: number, extra: Partial<Layer> = {}): Layer => {
  const c = Wp(768, (Y0B + Y1B) / 2, d);
  return H((w) => (
    <div style={{ width: w, height: ((Y1B - Y0B) * w) / 1536, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: Y1B - Y0B, transform: `scale(${w / 1536})`, transformOrigin: "0 0" }}>
        <GradeDesenho g={g} y0={Y0B} y1={Y1B} />
      </div>
    </div>), c[0], c[1], d, (1536 * PX * d) / F, ((Y1B - Y0B) * PX * d) / F, extra);
};
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const cela = (sharp = false): Layer[] => BGP("prof/cen-cela-1962", DS_CELA).map((l) => (sharp ? { ...l, sharp: true } : l));
const D_BARRA = 14.6;
const GRADE_N: Grade = { xs: [222.7, 395.3, 567.9, 740.5, 913.1, 1085.7, 1258.3], cruz: [64, 300, 1000] };

// rótulo com seta (o do cap. 0): texto centrado na camada, seta até (ax, ay) em px da camada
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
// rótulo desenhado em px de TELA para a câmera cam no tempo tr: texto centrado em s, seta até a, profundidade d, letra de px px
const rotuloTela = (cam: Key[], tr: number, txt: string, s: V2, a: V2, d: number, px: number, from: number, to: number, cor?: string): Layer => {
  const p = unproj(cam, tr, s, d), q = unproj(cam, tr, a, d), hp = px * esc(cam, tr, d), w = hp * (txt.length * 0.56 + 0.8);
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={((q[0] - p[0]) * F) / d} ay={((q[1] - p[1]) * F) / d} cor={cor} />,
    p[0], p[1], d, (w * d) / F, (hp * d) / F, { from, to });
};
// texto do kit posto em px de TELA (letra de px px) para a câmera cam no tempo tr
const textoTela = (cam: Key[], tr: number, txt: string, s: V2, d: number, px: number, from: number, style: React.CSSProperties, write = 0, to?: number, extra: Partial<Layer> = {}): Layer => {
  const p = unproj(cam, tr, s, d);
  return { ...T(txt, p[0], p[1], d, px * esc(cam, tr, d), from, style, write, to), ...extra };
};
// camada presa à TELA: compensa o movimento e o zoom da câmera (placa fixa no canto enquanto a câmera anda)
const fixo = (cam: Key[], tr: number, s: V2, d: number) => {
  const p0 = unproj(cam, tr, s, d), e0 = d - camAt(cam, tr)[3];
  return (t: number): Mv => { const p = unproj(cam, t, s, d); return { ...desl(d, p[0] - p0[0], p[1] - p0[1]), s: (d - camAt(cam, t)[3]) / e0 }; };
};
// carimbo em px de TELA
const carimboTela = (cam: Key[], tr: number, txt: string, s: V2, d: number, wpx: number, from: number, rot: number, to?: number, redondo = false): Layer => {
  const p = unproj(cam, tr, s, d), k = esc(cam, tr, d), ww = (wpx * k * d) / F;
  return H((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} redondo={redondo} />, p[0], p[1], d, ww, redondo ? ww : ww * 0.34, { from, to });
};
// sai de cena: opacidade cai de a a b
const some = (a: number, b: number) => (t: number): Mv => ({ o: 1 - lin(t, a, b) });

// ---------------------------------------------------------------------------------------------------------------------
// A · a cela do Allen West (55,50 → TB). Começa no plano exato em que o cap. 0 termina (cópia das camadas dele; o relógio
// do cap. 0 ali é o da amostra: tempo antigo = tempo do filme − OFF) e na chave final da câmera dele: [0, −45], z 0,3.
// IMPACTO em «Allen» (empurrão até o rosto, «ALLEN WEST» dourado, ficha real); em «sabemos» ele solta as barras e conta;
// a declaração dele entra voando pela esquerda, as linhas se datilografam em «porque él habló», carimbo «SU VERSIÓN» na
// pausa, e a câmera mergulha na foto da ilha presa com clipe na folha. Dois planos (o impacto deixa 3% de zoom).
// ---------------------------------------------------------------------------------------------------------------------
const OFF = 55.12 - 53.78;                  // última âncora do cap. 0 (53,78 da amostra → 55,12 do filme)
const CAP0_FIM: Key = K(T0, [0, -45], 0.3, 0); // a câmera do cap. 0 travada de 54,55 a 55,50
const T10v = 1499 / 30, CUARTOv = 50.23;     // tempos da amostra usados pelas camadas copiadas (já assentados aqui)
const AL = "allen-barras", AL_D = 14.62, AL_HW = 1827.5;
const AL_P: V2 = [463.7, 1096.5];
const alPt = (fx: number, fy: number): V2 => pt(AL, AL_P[0], fx, fy, AL_HW, AL_P[1]);
const alMv = (t: number) => desl(AL_D, 0, (1 - outC(lin(t - OFF, T10v, CUARTOv))) * 1700 + Math.sin((t - OFF) * 2.4) * 5);
const T_SOLTA = 57.78; // «sabemos»: solta as barras e conta
const allen: Layer = { ...Pg(AL, AL_P[0], AL_P[1], AL_D, AL_HW, { life: 0, to: T_SOLTA }), mv: alMv };
const allenHabla: Layer = { ...Pg("c1-allen-habla", AL_P[0], AL_P[1], AL_D + 0.03, AL_HW * 0.97, { life: 0.8, from: T_SOLTA }),
  mv: (t) => ({ s: 1 + 0.06 * (1 - lin(t, T_SOLTA, T_SOLTA + 0.16)), rot: Math.sin(t * 7) * 1.2 * lin(t, 58.9, 59.2) * (1 - lin(t, 60.4, 60.7)) }) };
const PUNHO_R = 0.085;
const Punho: React.FC<{ w: number; h: number; fx: number; fy: number }> = ({ w, h, fx, fy }) => {
  const ih = (w / (2 * PUNHO_R)) / asp(AL), iw = ih * asp(AL);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(`${DIR}${AL}.png`)} maxRetries={10} style={{ position: "absolute", left: w / 2 - fx * iw, top: h / 2 - fy * ih, width: iw, height: ih }} />
    </div>
  );
};
const punhos: Layer[] = [[0.28, 0.355], [0.715, 0.355]].map(([fx, fy]) => {
  const p = alPt(fx, fy), d = AL_D - 0.04, r = PUNHO_R * AL_HW * asp(AL);
  return H((w, h) => <Punho w={w} h={h} fx={fx} fy={fy} />, p[0], p[1], d, 2 * r, 2 * r, { to: T_SOLTA, mv: (t) => { const m = alMv(t); return { dx: (m.dx * AL_D) / d, dy: (m.dy * AL_D) / d }; } });
});
// a rota a giz do cap. 0 (desenhada em px de tela da câmera dele de 52,2 s da amostra: [−60, −120], z 1,0), que apaga
const ROTA = "M 700 600 L 430 600 L 430 235 L 160 235 L 160 500";
const Rota: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const lab = (txt: string, x: number, y: number, size = 60) => (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", fontFamily: "Baloo", fontSize: size, color: "rgba(250,248,240,.95)",
      textShadow: "0 0 8px rgba(0,0,0,.65)", whiteSpace: "nowrap", letterSpacing: 2 }}>{txt}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080, overflow: "visible" }}>
          <rect x={700} y={575} width={74} height={50} rx={6} fill="none" stroke="rgba(250,248,240,.9)" strokeWidth={7} />
          <path d={ROTA} fill="none" stroke="rgba(0,0,0,.5)" strokeWidth={22} strokeDasharray="32 16" strokeLinecap="round" pathLength={1000} />
          <path d={ROTA} fill="none" stroke="rgba(250,248,240,.97)" strokeWidth={14} strokeDasharray="32 16" strokeLinecap="round" pathLength={1000} />
          <path d="M 134 478 L 160 512 L 186 478" fill="none" stroke="rgba(250,248,240,.95)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 100 612 q 15 -14 30 0 t 30 0 t 30 0 t 30 0 M 100 640 q 15 -14 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="rgba(160,210,255,.95)" strokeWidth={6} />
        </svg>
        {lab("CELDA", 640, 665)}
        {lab("PASILLO", 565, 420)}
        {lab("TECHO", 295, 190)}
        {lab("ORILLA", 160, 565)}
      </div>
    </div>
  );
};
const D_ROTA = 14.2;
const rota: Layer = (() => { const k = (D_ROTA - 1.0) / F; return H((w, h) => <Rota w={w} h={h} />, -60, -120, D_ROTA, 1920 * k, 1080 * k, { to: 55.85, mv: some(55.5, 55.8) }); })();
const GRADE_PORTA: Grade = { xs: [309, 482, 654, 827, 1000, 1172], cruz: [64, 300, 1000], lw: 16 };
const Facho2: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, mixBlendMode: "screen", clipPath: "polygon(0% 0%, 30% 0%, 100% 100%, 55% 100%)",
    background: "linear-gradient(150deg, rgba(255,236,200,.5), rgba(255,226,180,.08))", filter: `blur(${w * 0.01}px)` }} />
);
const fachoH: Layer = H((w, h) => <Facho2 w={w} h={h} />, -250, -120, 14.0, 1900, 1500);
const PoeiraLuz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow() - OFF;
  return <div style={{ width: w, height: h, position: "relative" }}>{Array.from({ length: 22 }, (_, i) => {
    const r = 3 + 5 * r01(i, 2), x = w * (0.15 + 0.6 * r01(i, 3)) + Math.sin(NOW * 0.5 + i) * 20, y = h * ((r01(i, 4) + NOW * 0.02 * (0.5 + r01(i, 5))) % 1);
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: 0.4 + 0.6 * Math.abs(Math.sin(NOW + i)),
      background: "radial-gradient(circle, rgba(255,240,210,.95), rgba(255,220,170,0) 70%)" }} />;
  })}</div>;
};
const poeiraH: Layer = H((w, h) => <PoeiraLuz w={w} h={h} />, -150, -80, 12.5, 1500, 1100);
// «EL CUARTO HOMBRE» (já escrito em 55,50) apaga antes do impacto; «ALLEN WEST» entra no impacto
const titulo: Layer = (() => { const p: V2 = [0 + (600 - 960) * (13.6 - 0.3) / F, -45 + (690 - 540) * (13.6 - 0.3) / F];
  return { ...T("EL CUARTO HOMBRE", p[0], p[1], 13.6, 66, 53.0, GOLD, 0.5, 55.85), mv: some(55.5, 55.8) }; })();

// enquadramentos
const A_FACE = alPt(0.495, 0.201);
const Z_ROSTO = 3.4;
const ROSTO = mira(A_FACE[0], A_FACE[1], AL_D, 760, 420, Z_ROSTO);
// a declaração do West (desenho, não documento real): folha em d 11,5 à esquerda, com a foto da ilha presa com clipe
const D_HOJA = 11.5, SH = 736, SW = 567;
const HOJA_C: V2 = [-460, -120];
const hoja = (u: number, v: number): V2 => [HOJA_C[0] + (u - 0.5) * SW, HOJA_C[1] + (v - 0.5) * SH];
const D_FOTO = D_HOJA - 0.02, FOTO_W = 0.52 * SW, FOTO_H = FOTO_W / 1.5, FOTO_C = hoja(0.655, 0.31), FOTO_HP = (FOTO_H * F) / D_FOTO;
const T_HOJA = 59.3, T_SELLO = 60.42;
const AMPLO: V2 = [-7, -60];
const FOLHA_V: V2 = [HOJA_C[0] + 20, HOJA_C[1] + 70];
const CAM_A: Key[] = [
  CAP0_FIM, K(55.98, [0, -48], 0.45, 0, "io"),
  K(56.25, ROSTO, Z_ROSTO, 0, "o"),                                                           // IMPACTO «Allen»: rosto, cintura para cima
  K(57.7, [ROSTO[0] - 10, ROSTO[1] + 4], Z_ROSTO + 0.25, 0, "l"),
  K(59.3, [ROSTO[0] - 22, ROSTO[1] + 10], Z_ROSTO + 0.5, 0, "l"),                            // segura enquanto ele conta
  K(60.15, AMPLO, 0.8, 0, "io"), K(60.35, [AMPLO[0] - 8, AMPLO[1]], 0.9, 0, "l"),            // recua: ele à direita, a folha à esquerda
  K(60.95, FOLHA_V, 3.0, 0, "io"), K(61.55, [FOLHA_V[0] + 12, FOLHA_V[1] - 6], 3.25, 0, "l"), // pousa na folha (o carimbo já está lá)
  ...mergulho(61.55, TB, [FOLHA_V[0] + 12, FOLHA_V[1] - 6], 3.25, FOTO_C, D_FOTO, FOTO_HP).slice(1),
];
const nomeAllen: Layer = textoTela(CAM_A, 56.6, "ALLEN WEST", [760, 805], 13.5, 86, HITS.allen, GOLD, 0, 59.6, { mv: some(59.25, 59.55) });
// a folha
const LINHAS: [number, number, number][] = [ // u0, v, comprimento (fração da largura)
  [0.08, 0.2, 0.26], [0.08, 0.25, 0.24], [0.08, 0.3, 0.27], [0.08, 0.35, 0.22], [0.08, 0.4, 0.25],
  [0.08, 0.5, 0.84], [0.08, 0.55, 0.8], [0.08, 0.6, 0.83], [0.08, 0.65, 0.7], [0.08, 0.7, 0.82], [0.08, 0.75, 0.78], [0.08, 0.8, 0.6], [0.08, 0.85, 0.74],
];
const Hoja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(170deg, #f6f1e4, #ebe2cd)", boxShadow: `0 ${h * 0.02}px ${h * 0.05}px rgba(0,0,0,.55)`, borderRadius: w * 0.01 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.035, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#2a2620" }}>
        <div style={{ fontSize: w * 0.038, letterSpacing: w * 0.004 }}>FBI · SAN FRANCISCO · 1962</div>
        <div style={{ fontSize: w * 0.058, letterSpacing: w * 0.003, marginTop: h * 0.006 }}>DECLARACIÓN DE ALLEN WEST</div>
      </div>
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.155, height: h * 0.004, background: "#2a2620", opacity: 0.6 }} />
      {LINHAS.map(([u, v, l], i) => {
        const t0 = 59.42 + i * 0.075, p = clamp((NOW - t0) / 0.09);
        return <div key={i} style={{ position: "absolute", left: w * u, top: h * v, width: w * l * p, height: h * 0.013, opacity: 0.75,
          background: "repeating-linear-gradient(90deg, #4a443a 0 7%, rgba(0,0,0,0) 7% 8.5%, #4a443a 8.5% 13%, rgba(0,0,0,0) 13% 14.5%)" }} />;
      })}
      {NOW >= T_SELLO ? <div style={{ position: "absolute", left: w * 0.08, top: h * 0.53, width: w * 0.84, height: w * 0.3 }}>
        <Stamp txt="SU VERSIÓN" from={T_SELLO} rot={-9} w={w * 0.84} h={w * 0.3} /></div> : null}
    </div>
  );
};
const hojaMv = (d: number) => (t: number): Mv => { const u = outC(lin(t, T_HOJA, T_HOJA + 0.48)); return { ...desl(d, -(1 - u) * 1500, -(1 - u) * 160), rot: -(1 - u) * 28 }; };
const hojaL: Layer = H((w, h) => <Hoja w={w} h={h} />, HOJA_C[0], HOJA_C[1], D_HOJA, SW, SH, { from: T_HOJA, mv: hojaMv(D_HOJA) });
// a foto da ilha (portal): borda branca de foto e um clipe por cima
const FotoIlha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 0.06, background: "#f7f2e6", boxShadow: "0 3px 8px rgba(0,0,0,.45)" }} />
    <Porta w={w} h={h} bg="cen-alcatraz-ilha" />
    <div style={{ position: "absolute", left: w * 0.12, top: -h * 0.16, width: w * 0.07, height: h * 0.34, border: `${w * 0.012}px solid #8e949a`, borderRadius: w * 0.04,
      boxShadow: "1px 1px 2px rgba(0,0,0,.4)" }} />
  </div>
);
const fotoL: Layer = portalL((w, h) => <FotoIlha w={w} h={h} />, FOTO_C[0], FOTO_C[1], D_FOTO, FOTO_HP, { from: T_HOJA, mv: hojaMv(D_FOTO) });
const celaA: Layer[] = [FONTES, ...cela(true), rota, grade(GRADE_N, D_BARRA), allen, ...punhos, allenHabla, fachoH, poeiraH,
  grade(GRADE_PORTA, D_BARRA - 0.3), titulo, nomeAllen, hojaL, fotoL];
const focoA = (t: number) => (t < 60.15 ? AL_D : AL_D + (D_HOJA - AL_D) * io(lin(t, 60.15, 60.9)));
const sCelaA1: Shot = { a: T0, b: TA, fade: 0, hits: [51.19, HITS.allen], focus: focoA, layers: celaA, cam: CAM_A };
const sCelaA2: Shot = { a: TA, b: TB, fade: 0.4, focus: focoA, layers: celaA, cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · a ilha (TB → TC), sem fatias. IMPACTO em «roca». Mecanismo no mundo: um preso qualquer (não é nenhum dos quatro) sai
// da margem pela linha «2 KM», treme no termômetro «10–12 °C», e a corrente o leva rodando até a Golden Gate («MAR ADENTRO»);
// 1934 → 1962 = 28 años, «FUGAS LOGRADAS:» e o carimbo «0» em «nadie»; mergulho numa janela acesa do pavilhão.
// ---------------------------------------------------------------------------------------------------------------------
const ILHA_D = 30, D_NAD = 18;
const ILHA_C = Wp(880, 410, ILHA_D);
const PRISAO = Wp(820, 360, ILHA_D);
const WIN: V2 = Wp(746, 382, ILHA_D - 0.1), WIN_HP = 22;
// o nadador (mundo, d 18): da margem da ilha para a direita-baixo (a orilla), depois arrastado até a Golden Gate
const N0: V2 = [571, 327], N1: V2 = [930, 450], N2: V2 = [-1700, 150];
const NAD_H = 200;
const T_NADA = 66.05, T_PUXA = 70.95, T_SOME = 72.6;
const nadPos = (t: number): V2 => {
  if (t < 68.3) { const u = io(lin(t, T_NADA + 0.2, 68.3)); return [N0[0] + (N1[0] - N0[0]) * u, N0[1] + (N1[1] - N0[1]) * u + Math.sin(t * 6) * 6]; }
  if (t < T_PUXA) return [N1[0] + Math.sin(t * 55) * 5 * lin(t, 68.7, 68.9), N1[1] + Math.sin(t * 3) * 6];
  const u = Math.pow(lin(t, T_PUXA, T_SOME), 1.6);
  return [N1[0] + (N2[0] - N1[0]) * u, N1[1] + (N2[1] - N1[1]) * u + Math.sin(t * 9) * 18 * (1 - u)];
};
const nadEsc = (t: number) => (t < T_PUXA ? pop(t, T_NADA, 0.3) : 1 - 0.6 * lin(t, T_PUXA, T_SOME));
const CAM_B: Key[] = [
  K(TB, [0, 0], 0, 0), K(63.62, [12, -18], 0.45, 0, "l"),
  K(63.95, mira(ILHA_C[0], ILHA_C[1], ILHA_D, 960, 600, 9), 9, 0, "o"),                    // IMPACTO «roca»: a ilha
  K(64.8, mira(ILHA_C[0] + 15, ILHA_C[1], ILHA_D, 960, 600, 9.4), 9.4, 0, "l"),
  K(65.75, [-40, 30], 0.6, 0, "io"), K(66.2, [-30, 30], 0.75, 0, "l"),                       // «la bahía de San Francisco»
  K(66.85, mira(N0[0], N0[1], D_NAD, 900, 600, 4), 4, 0, "io"),                              // a margem e a linha de 2 km
  K(68.4, mira(N1[0], N1[1], D_NAD, 800, 600, 8), 8, 0, "io"),                               // pousa no nadador: frio
  K(70.6, mira(N1[0], N1[1], D_NAD, 790, 595, 8.4), 8.4, 0, "l"),
  K(72.55, mira(N2[0], N2[1], D_NAD, 760, 600, 2.4), 2.4, 0, "io"),                          // a corrente o leva
  K(73.6, mira(PRISAO[0], PRISAO[1], ILHA_D, 960, 600, 6), 6, 0, "io"),                      // 28 años, 0 fugas
  K(75.6, mira(PRISAO[0] + 10, PRISAO[1], ILHA_D, 955, 600, 6.3), 6.3, 0, "l"),
  ...mergulho(75.6, TC, mira(PRISAO[0] + 10, PRISAO[1], ILHA_D, 955, 600, 6.3), 6.3, WIN, ILHA_D - 0.1, WIN_HP).slice(1),
];
const nadador: Layer = { ...O("c1-nadador", 0, 0, D_NAD, NAD_H, { from: T_NADA, to: T_SOME + 0.25 }),
  mv: (t) => { const p = nadPos(t), s = nadEsc(t); return { ...desl(D_NAD, p[0], p[1]), s, rot: t > T_PUXA ? (t - T_PUXA) * 380 : Math.sin(t * 4) * 4, o: 1 - lin(t, T_SOME, T_SOME + 0.2) }; } };
// espuma na altura do peito (esconde o corte do recorte)
const Espuma: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.45, height: h * 0.5, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(30,52,74,.95) 30%, rgba(30,52,74,0) 72%)" }} />
      {Array.from({ length: 11 }, (_, i) => {
        const a = (i / 11) * Math.PI * 2 + NOW * 1.3, r = h * (0.16 + 0.06 * r01(i, 2));
        const cx = w * (0.5 + 0.38 * Math.cos(a)), cy = h * (0.5 + 0.16 * Math.sin(a));
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,250,255,.95) 0, rgba(225,238,250,.7) 45%, rgba(225,238,250,0) 70%)" }} />;
      })}
    </div>
  );
};
const espuma: Layer = H((w, h) => <Espuma w={w} h={h} />, 0, 0, D_NAD - 0.05, NAD_H * asp("c1-nadador") * 1.05, NAD_H * 0.42,
  { from: T_NADA, to: T_SOME + 0.25, mv: (t) => { const p = nadPos(t), s = nadEsc(t); return { ...desl(D_NAD - 0.05, p[0], p[1] + NAD_H * 0.42 * s), s, o: 1 - lin(t, T_SOME, T_SOME + 0.2) }; } });
// a linha de giz «2 KM» da margem da ilha até a orilla (fora do quadro, à direita, para o lado da câmera)
const Linha2km: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = lin(NOW, 66.2, 66.95), o = 1 - lin(NOW, 70.5, 70.9);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      <defs><mask id="m2km" maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
        <line x1={0} y1={0} x2={w} y2={h} stroke="#fff" strokeWidth={h * 0.2} strokeDasharray={`${p * Math.hypot(w, h)} 99999`} /></mask></defs>
      <line x1={w * 0.02} y1={h * 0.02} x2={w * 0.96} y2={h * 0.96} stroke="rgba(0,0,0,.45)" strokeWidth={h * 0.06} strokeDasharray={`${h * 0.12} ${h * 0.08}`} strokeLinecap="round" mask="url(#m2km)" />
      <line x1={w * 0.02} y1={h * 0.02} x2={w * 0.96} y2={h * 0.96} stroke="rgba(250,248,240,.95)" strokeWidth={h * 0.035} strokeDasharray={`${h * 0.12} ${h * 0.08}`} strokeLinecap="round" mask="url(#m2km)" />
      {p >= 1 ? <path d={`M ${w * 0.9} ${h * 0.72} L ${w * 0.98} ${h * 0.98} L ${w * 0.74} ${h * 0.94}`} fill="none" stroke="rgba(250,248,240,.95)" strokeWidth={h * 0.035} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};
const L2_A: V2 = [N0[0] - 60, N0[1] - 40], L2_B: V2 = [N0[0] + 1260, N0[1] + 380];
const linha2km: Layer = H((w, h) => <Linha2km w={w} h={h} />, (L2_A[0] + L2_B[0]) / 2, (L2_A[1] + L2_B[1]) / 2, D_NAD + 0.3, L2_B[0] - L2_A[0], L2_B[1] - L2_A[1], { from: 66.2, to: 71.0 });
const dosKm: Layer = textoTela(CAM_B, 67.3, "2 KM", [1330, 470], D_NAD + 0.2, 92, 66.43, { ...CHALK, fontFamily: "Baloo" }, 0, 68.75, { mv: some(68.45, 68.7) });
const orilla: Layer = textoTela(CAM_B, 67.3, "ORILLA →", [1640, 780], D_NAD + 0.2, 50, 67.69, { ...CHALK, fontFamily: "Baloo" }, 0, 70.9, { mv: some(70.5, 70.9) });
// termômetro (o do cap. 0) e «10–12 °C» ao lado do nadador
const Termometro: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.4), k = pop(NOW, from, 0.25);
  return (
    <svg viewBox="0 0 60 200" style={{ width: w, height: h, transform: `scale(${k})`, overflow: "visible" }}>
      <rect x={20} y={10} width={20} height={150} rx={10} fill="none" stroke="rgba(250,248,240,.9)" strokeWidth={5} />
      <circle cx={30} cy={172} r={20} fill="rgba(120,190,255,.95)" stroke="rgba(250,248,240,.9)" strokeWidth={5} />
      <rect x={25} y={160 - 50 * p} width={10} height={50 * p} fill="rgba(120,190,255,.95)" />
    </svg>
  );
};
const TERMO_S: V2 = [1130, 430];
const termo: Layer = (() => { const p = unproj(CAM_B, 69.5, TERMO_S, D_NAD - 0.2), k = esc(CAM_B, 69.5, D_NAD - 0.2);
  return H((w, h) => <Termometro w={w} h={h} from={68.73} />, p[0], p[1], D_NAD - 0.2, (80 * k * (D_NAD - 0.2)) / F, (260 * k * (D_NAD - 0.2)) / F, { from: 68.7, to: 71.2, mv: some(70.85, 71.15) }); })();
const grados: Layer = textoTela(CAM_B, 69.5, "10–12 °C", [1390, 440], D_NAD - 0.2, 84, 68.73, { ...CHALK, fontFamily: "Baloo" }, 0, 71.2, { mv: some(70.85, 71.15) });
// tremedeira: risquinhos de frio em volta da cabeça
const Frio: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 68.8, 69.0) * (1 - lin(NOW, 70.8, 71.0));
  return (
    <svg viewBox="0 0 100 60" style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      {[[8, 18], [92, 18], [4, 42], [96, 42]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y - 7} l ${i % 2 ? 3 : -3} 3.5 l ${i % 2 ? -3 : 3} 3.5 l ${i % 2 ? 3 : -3} 3.5`} transform={`translate(${Math.sin(NOW * 40 + i) * 1.2} 0)`}
          fill="none" stroke="rgba(170,215,255,.95)" strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </svg>
  );
};
const frio: Layer = H((w, h) => <Frio w={w} h={h} />, 0, 0, D_NAD - 0.06, NAD_H * 1.7, NAD_H, { from: 68.8, to: 71.0, mv: (t) => { const p = nadPos(t); return desl(D_NAD - 0.06, p[0], p[1] - NAD_H * 0.15); } });
// a corrente: setas de giz tracejadas correndo para a esquerda (para a Golden Gate)
const Corrente: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 70.66, 70.95) * (1 - lin(NOW, 73.0, 73.4));
  const curvas = [0.25, 0.5, 0.75].map((y, i) => `M ${w} ${h * y} C ${w * 0.7} ${h * (y - 0.12)}, ${w * 0.35} ${h * (y + 0.1)}, ${w * 0.04} ${h * (y - 0.04 + 0.02 * i)}`);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", opacity: o }}>
      {curvas.map((d, i) => <path key={i} d={d} fill="none" stroke="rgba(170,215,255,.92)" strokeWidth={h * 0.035} strokeLinecap="round"
        strokeDasharray={`${h * 0.1} ${h * 0.07}`} strokeDashoffset={NOW * h * 0.9 + i * h * 0.05} />)}
      {curvas.map((_, i) => { const y = [0.25, 0.5, 0.75][i] - 0.04 + 0.02 * i;
        return <path key={"p" + i} d={`M ${w * 0.08} ${h * (y - 0.07)} L ${w * 0.03} ${h * y} L ${w * 0.08} ${h * (y + 0.07)}`} fill="none" stroke="rgba(170,215,255,.95)" strokeWidth={h * 0.035} strokeLinecap="round" strokeLinejoin="round" />; })}
    </svg>
  );
};
const corrente: Layer = H((w, h) => <Corrente w={w} h={h} />, (N1[0] + N2[0]) / 2 + 80, (N1[1] + N2[1]) / 2 + 40, D_NAD + 0.4, N1[0] - N2[0] + 500, 520, { from: 70.6, to: 73.5 });
const marAdentro: Layer = textoTela(CAM_B, 72.55, "← MAR ADENTRO", [700, 330], D_NAD + 0.5, 78, 71.82, { ...CHALK, fontFamily: "Baloo" }, 0.3, 73.1, { mv: some(72.8, 73.05) });
// LA ROCA e a baía
const laRoca: Layer = textoTela(CAM_B, 64.3, "LA ROCA", [960, 205], ILHA_D - 0.5, 104, HITS.roca, YELLOW, 0, 65.9, { mv: some(65.5, 65.85) });
const bahia: Layer = textoTela(CAM_B, 66.0, "BAHÍA DE SAN FRANCISCO", [760, 770], ILHA_D - 0.4, 44, 64.55, SIGN, 0.45, 66.6, { mv: some(66.25, 66.55) });
// 1934 → 1962 (contador), «= 28 AÑOS», «FUGAS LOGRADAS:» e o carimbo redondo «0»
const Anos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), ano = Math.round(1934 + 28 * clamp((NOW - 73.06) / 0.85));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.25, fontFamily: "Baloo", fontSize: h * 0.72,
      color: "rgba(250,248,240,.95)", textShadow: "0 0 10px rgba(0,0,0,.55)", whiteSpace: "nowrap", transform: `scale(${pop(NOW, 72.95)})` }}>
      <span>1934 →</span><span style={{ color: ano >= 1962 ? "#ffd84a" : "rgba(250,248,240,.95)" }}>{ano}</span>
      {NOW >= 73.96 ? <span style={{ transform: `scale(${pop(NOW, 73.96)})`, display: "inline-block" }}>= 28 AÑOS</span> : null}
    </div>
  );
};
const D_CONT = ILHA_D - 0.5;
const anos: Layer = (() => { const p = unproj(CAM_B, 74.6, [930, 215], D_CONT), k = esc(CAM_B, 74.6, D_CONT);
  return H((w, h) => <Anos w={w} h={h} />, p[0], p[1], D_CONT, (1500 * k * D_CONT) / F, (130 * k * D_CONT) / F, { from: 72.95, to: 75.9, mv: some(75.55, 75.85) }); })();
const fugas: Layer = textoTela(CAM_B, 74.6, "FUGAS LOGRADAS:", [700, 360], D_CONT, 70, 73.98, { ...CHALK, fontFamily: "Baloo" }, 0.35, 75.9, { mv: some(75.55, 75.85) });
const cero: Layer = { ...carimboTela(CAM_B, 74.6, "0", [1150, 360], D_CONT - 0.05, 210, 74.85, -8, 75.9, true), mv: some(75.55, 75.85) };
// a janela acesa do pavilhão (portal: o alto do bloco)
const Janela: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 1.2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,200,110,.55), rgba(255,180,90,0) 65%)" }} />
    <div style={{ position: "absolute", inset: -h * 0.08, background: "#2a2622" }} />
    <Porta w={w} h={h} bg="cen-bloque-alto" />
  </div>
);
const ilhaL: Layer[] = [FONTES, BG("cen-alcatraz-ilha", ILHA_D), laRoca, bahia, linha2km, dosKm, orilla, corrente, nadador, espuma, frio, termo, grados,
  marAdentro, anos, fugas, cero, portalL((w, h) => <Janela w={w} h={h} />, WIN[0], WIN[1], ILHA_D - 0.1, WIN_HP, { mv: (t) => ({ o: lin(t, 74.9, 75.5) }) })];
const focoB = (t: number) => (t < 66.3 ? ILHA_D : t < 72.7 ? D_NAD : t < 75.6 ? ILHA_D : ILHA_D + 2 * lin(t, 75.6, TC));
const sIlha1: Shot = { a: TB, b: TB2, fade: 0, hits: [HITS.roca], focus: focoB, layers: ilhaL, cam: CAM_B };
const sIlha2: Shot = { a: TB2, b: TC, fade: 0.4, focus: focoB, layers: ilhaL, cam: CAM_B };

// ---------------------------------------------------------------------------------------------------------------------
// C · o alto do bloco B (TC → TD), fatiado. A fatia p3 (o miolo do duto, o teto das celas e a passarela perto) vai a 16,5
// e não 10,77: a 10,77 o miolo do duto descolava das bordas (p2, 17,74) quando a câmera subia por ele.
// West (a versão DELE: placa «SEGÚN WEST», balão «¡LA IDEA FUE MÍA!»): se gaba, «1961», pinta, olha para cima → o duto até
// o teto → «SEGÚN EL FBI»: silhueta «¿EL CEREBRO?» → Frank Morris (IMPACTO), cartão real, «LADRÓN DE BANCOS», «YA SE FUGÓ» →
// John e Clarence entram (cartões um de cada vez), «LADRONES DE BANCOS». Canto de cima à direita livre com cartão no ar.
// ---------------------------------------------------------------------------------------------------------------------
const DS_BLO = [40, 32.5, 17.74, 16.5, 8];
const W_D = 17.2, W_HW = 760;
const W_P: V2 = Wp(1200, 772, W_D);
const W_ROSTO: V2 = pt("c1-allen-presume", W_P[0], 0.54, 0.187, W_HW, W_P[1]);
const TRIO_D = 16.5, TRIO_Y = Wp(0, 690, TRIO_D)[1];
const MO_X = Wp(300, 0, TRIO_D)[0], JO_X = Wp(470, 0, TRIO_D)[0], CL_X = Wp(640, 0, TRIO_D)[0];
const MO_HW = 800, HE_HW = 860;
const MO_ROSTO: V2 = pt("c1-frank-pensa", MO_X, 0.476, 0.165, MO_HW, TRIO_Y);
const DUTO: V2 = Wp(707, 300, 17.74), DUTO_TOPO: V2 = Wp(707, 40, 17.74);
const CAM_C: Key[] = [
  K(TC, [0, 0], 0, 0), K(76.55, [0, 0], 0.15, 0, "l"),
  K(77.15, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1180, 330, 8.4), 8.4, 0, "o"),                 // West se gabando, corpo quase inteiro
  K(78.35, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1170, 335, 8.7), 8.7, 0, "l"),
  K(79.2, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1120, 300, 10.2), 10.2, 0, "io"),               // 1961: pintando
  K(80.8, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1110, 305, 10.4), 10.4, 0, "l"),
  K(81.5, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1260, 330, 9.2), 9.2, -1, "io"),                // vê-se a placa de tinta fresca
  K(82.55, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1255, 335, 9.3), 9.3, -1, "l"),
  K(83.3, mira(W_ROSTO[0], W_ROSTO[1], W_D, 1220, 420, 9.0), 9.0, 0, "io"),                 // «Miró hacia arriba»
  K(84.45, mira(DUTO[0], DUTO[1], 17.74, 900, 640, 6.0), 6.0, 0, "io"),                     // o duto até o teto
  K(86.3, mira(DUTO[0], DUTO[1], 17.74, 905, 650, 6.3), 6.3, 0, "l"),
  K(87.3, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 640, 360, 7.6), 7.6, 0, "io"),             // «el cerebro era otro»: a silhueta
  K(89.3, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 645, 360, 7.8), 7.8, 0, "l"),
  K(89.62, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 700, 330, 9.6), 9.6, 0, "o"),             // IMPACTO «Frank»: cintura para cima
  K(91.7, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 710, 335, 9.8), 9.8, 0, "l"),
  K(92.5, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 620, 330, 8.3), 8.3, 0, "io"),             // abre espaço para o carimbo
  K(94.6, mira(MO_ROSTO[0], MO_ROSTO[1], TRIO_D, 625, 335, 8.5), 8.5, 0, "l"),
  K(95.75, mira((MO_X + CL_X) / 2, TRIO_Y - 420, TRIO_D, 760, 470, 4.6), 4.6, 0, "io"),     // os três
  K(97.45, mira((MO_X + CL_X) / 2 + 10, TRIO_Y - 420, TRIO_D, 760, 470, 4.9), 4.9, 0, "l"),
  K(98.2, mira((JO_X + CL_X) / 2, TRIO_Y - 450, TRIO_D, 860, 470, 5.8), 5.8, 0, "io"),      // os irmãos
  K(TD, mira((JO_X + CL_X) / 2 + 12, TRIO_Y - 450, TRIO_D, 860, 470, 6.1), 6.1, 0, "l"),
];
// West: entra andando pela direita (se gabando), pinta, olha para cima
const pintaMv = (t: number) => (t >= 78.55 && t < 82.6 ? Math.sin(t * 7.5) * 4 : 0);
const westC: Layer = { ...Pg("c1-allen-presume", W_P[0], W_P[1], W_D, W_HW, { life: 0.8, from: TC,
  swap: [[78.55, "c1-allen-pinta.png"], [82.6, "c1-allen-mira-arriba.png"]] }),
  mv: (t) => ({ ...desl(W_D, (1 - outC(lin(t, 76.45, 77.0))) * 1100, -passo(t, 76.45, 77.0, 16)), rot: pintaMv(t) }) };
// a placa «SEGÚN WEST» (a versão dele) e, depois, «SEGÚN EL FBI»
const segunWest: Layer = textoTela(CAM_C, 77.6, "SEGÚN WEST", [330, 140], W_D - 0.3, 50, 76.62, SIGN, 0.4, 86.7, { mv: fixo(CAM_C, 77.6, [330, 140], W_D - 0.3) });
const Globo: React.FC<{ w: number; h: number; txt: string; from: number }> = ({ w, h, txt, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.22);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: "85% 100%" }}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: w, height: h, overflow: "visible" }}>
        <path d="M 8 2 H 92 Q 98 2 98 8 V 38 Q 98 44 92 44 H 80 L 92 58 L 66 44 H 8 Q 2 44 2 38 V 8 Q 2 2 8 2 Z" fill="#fffdf6" stroke="#1d1611" strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.74, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.3, color: "#1d1611", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
const globo: Layer = (() => { const p = unproj(CAM_C, 77.6, [770, 255], W_D - 0.2), k = esc(CAM_C, 77.6, W_D - 0.2);
  return H((w, h) => <Globo w={w} h={h} txt="¡LA IDEA FUE MÍA!" from={77.22} />, p[0], p[1], W_D - 0.2, (640 * k * (W_D - 0.2)) / F, (200 * k * (W_D - 0.2)) / F, { from: 77.22, to: 78.5, mv: some(78.3, 78.5) }); })();
const ano1961: Layer = textoTela(CAM_C, 80.0, "1961", [560, 250], W_D - 0.3, 120, 79.02, GOLD, 0, 82.6, { mv: some(82.3, 82.6) });
// o duto: «DUCTO DE VENTILACIÓN» e a seta de giz que sobe até o teto
const ducto: Layer = rotuloTela(CAM_C, 85.3, "DUCTO DE VENTILACIÓN", [420, 430], [730, 480], 15.0, 80, 84.1, 86.6);
const Sobe: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = lin(NOW, 85.1, 85.75);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      <line x1={w / 2} y1={h} x2={w / 2} y2={h - h * p} stroke="rgba(0,0,0,.45)" strokeWidth={w * 0.2} strokeLinecap="round" strokeDasharray={`${w * 0.5} ${w * 0.3}`} />
      <line x1={w / 2} y1={h} x2={w / 2} y2={h - h * p} stroke="rgba(250,248,240,.95)" strokeWidth={w * 0.12} strokeLinecap="round" strokeDasharray={`${w * 0.5} ${w * 0.3}`} />
      {p >= 1 ? <path d={`M ${w * 0.05} ${w * 0.5} L ${w / 2} 0 L ${w * 0.95} ${w * 0.5}`} fill="none" stroke="rgba(250,248,240,.95)" strokeWidth={w * 0.12} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};
const sobe: Layer = (() => { const a = unproj(CAM_C, 85.3, [930, 475], 15.0), k = esc(CAM_C, 85.3, 15.0);
  return H((w, h) => <Sobe w={w} h={h} />, a[0], a[1], 15.0, (110 * k * 15) / F, (690 * k * 15) / F, { from: 85.1, to: 87.0, mv: some(86.6, 86.95) }); })();
const techo: Layer = { ...rotuloTela(CAM_C, 85.3, "AL TECHO", [1290, 170], [990, 110], 15.0, 72, 85.7, 87.0), mv: some(86.6, 86.95) };
// «El FBI creía que el cerebro era otro»: a silhueta, depois Frank Morris
const segunFbi: Layer = textoTela(CAM_C, 88.3, "SEGÚN EL FBI", [330, 140], TRIO_D - 0.3, 50, 86.72, SIGN, 0.4, TD, { mv: fixo(CAM_C, 88.3, [330, 140], TRIO_D - 0.3) });
const Silueta: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <Img src={staticFile(`${DIR}c1-frank-pensa.png`)} maxRetries={10} style={{ width: w, height: h, filter: "brightness(0)", opacity: 0.82 }} />
);
const MO_W = MO_HW * asp("c1-frank-pensa");
const silueta: Layer = H((w, h) => <Silueta w={w} h={h} />, MO_X, TRIO_Y - MO_HW / 2, TRIO_D, MO_W, MO_HW, { from: 87.4, to: HITS.frank, sharp: false,
  mv: (t) => ({ s: pop(t, 87.4, 0.3), o: lin(t, 87.4, 87.55) }) });
const interroga: Layer = textoTela(CAM_C, 88.3, "?", [640, 330], TRIO_D - 0.2, 190, 87.9, YELLOW, 0, HITS.frank);
const cerebroQ: Layer = textoTela(CAM_C, 88.3, "¿EL CEREBRO?", [1060, 480], TRIO_D - 0.2, 76, 87.89, { ...CHALK, fontFamily: "Baloo" }, 0, HITS.frank);
const morris: Layer = { ...Pg("c1-frank-pensa", MO_X, TRIO_Y, TRIO_D, MO_HW, { life: 1, from: HITS.frank }), mv: (t) => ({ s: 1 + 0.08 * (1 - outC(lin(t, HITS.frank, HITS.frank + 0.25))) }) };
const cerebro: Layer = textoTela(CAM_C, 90.5, "EL CEREBRO", [1060, 470], TRIO_D - 0.2, 76, HITS.frank, { ...CHALK, fontFamily: "Baloo" }, 0, 92.4, { mv: some(92.1, 92.4) });
const ladron: Layer = rotuloTela(CAM_C, 91.0, "LADRÓN DE BANCOS", [1150, 700], [860, 620], TRIO_D - 0.2, 80, 90.64, 94.3);
const fugo: Layer = { ...carimboTela(CAM_C, 93.5, "YA SE FUGÓ", [1180, 430], TRIO_D - 0.25, 560, 94.45, -9, 95.35), mv: some(95.05, 95.3) };
// os irmãos entram andando pela direita, virados para o Morris
const irmao = (src: string, x: number, t0: number): Layer => ({ ...Pg(src, x, TRIO_Y, TRIO_D + 0.02, HE_HW, { life: 1, flip: true, from: t0 }),
  mv: (t) => desl(TRIO_D + 0.02, (1 - outC(lin(t, t0, t0 + 0.8))) * 1300, -passo(t, t0, t0 + 0.8, 18)) });
const john: Layer = irmao("c1-john", JO_X, 94.95), clarence: Layer = irmao("c1-clarence", CL_X, 95.1);
const nomeJ: Layer = (() => { const p = pt("c1-john", JO_X, 0.5, 0.5, HE_HW, TRIO_Y); return { ...T("JOHN", p[0], p[1], TRIO_D - 0.1, 48, 96.86, GOLD, 0, TD), mv: (t: number) => ({ s: pop(t, 96.86) }) }; })();
const nomeC: Layer = (() => { const p = pt("c1-clarence", CL_X, 0.55, 0.66, HE_HW, TRIO_Y); return { ...T("CLARENCE", p[0], p[1], TRIO_D - 0.1, 48, 97.63, GOLD, 0, TD), mv: (t: number) => ({ s: pop(t, 97.63) }) }; })();
const ladrones: Layer = textoTela(CAM_C, 99.5, "TAMBIÉN LADRONES DE BANCOS", [800, 770], TRIO_D - 0.3, 58, 98.97, { ...LABEL, color: "#ffd84a" }, 0.4, TD);
const blocoL: Layer[] = [FONTES, ...nitido(BGP("prof/cen-bloque-alto", DS_BLO)), westC, segunWest, globo, ano1961, ducto, sobe, techo,
  segunFbi, silueta, interroga, cerebroQ, morris, cerebro, ladron, fugo, john, clarence, nomeJ, nomeC, ladrones];
const focoC = (t: number) => (t < 83.4 ? W_D : t < 86.4 ? 17.74 : TRIO_D);
const sBloco: Shot = { a: TC, b: TD, fade: 0, hits: [HITS.frank], atmos: { poeira: 16, seed: 11 }, focus: focoC, layers: blocoL, cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// D · quatro celas lado a lado (TD → TE), corte seco no IMPACTO de «Cuatro»: um em cada cela (placas com o nome), as portas
// de barras correm em «celdas», as quatro grades embaixo da pia ganham um círculo de giz em «fondo», e a câmera mergulha na
// cela do Morris (a primeira). Cada cela é a pintura inteira da cela (portal), igual à do plano E. Dois planos (impacto).
// ---------------------------------------------------------------------------------------------------------------------
const CW = 450, CH = 300, CY = -30;
const CX = [-759, -253, 253, 759];
const NOMES = ["MORRIS", "WEST", "JOHN", "CLARENCE"];
const VENT_PX: V2 = [739, 554.5];
type Fd = { src: string; x: number; yF: number; hp: number };
const FIGS: Fd[] = [
  { src: "c1-frank-pensa", x: 1060, yF: 880, hp: 760 }, // uma barra passa pelo rosto: ele está DENTRO da cela
  { src: "allen-barras", x: 1000, yF: 1012, hp: 900 },
  { src: "c1-john", x: 495, yF: 890, hp: 800 },
  { src: "c1-clarence", x: 1000, yF: 890, hp: 800 },
];
const T_BARRAS = [101.42, 101.56, 101.7, 101.84];
const T_CIRC = 102.74;
// grade de ventilação falsa por cima do portal (a malha do cap. 0) e o corredor de canos atrás
const Rejilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${h * 0.13}px solid #575c5e`, borderRadius: h * 0.05,
    background: "repeating-linear-gradient(45deg, rgba(18,21,22,.92) 0 3px, rgba(74,80,84,.55) 3px 7px), repeating-linear-gradient(-45deg, rgba(18,21,22,.9) 0 3px, rgba(60,66,70,.5) 3px 7px)",
    boxShadow: "inset 0 0 8px rgba(0,0,0,.85), 0 2px 4px rgba(0,0,0,.5)" }} />
);
const REJ_W = 150, REJ_H = 90, VENT_HP = 125; // px da pintura (grade); altura do portal em px de tela com a câmera em z = 0
const ventDentro = () => {
  const ph = VENT_HP / PX, pw = ph * 1.5;
  return (
    <>
      <div style={{ position: "absolute", left: VENT_PX[0] - pw / 2, top: VENT_PX[1] - ph / 2 }}><Porta w={pw} h={ph} bg="cen-pasillo-tubos" /></div>
      <div style={{ position: "absolute", left: VENT_PX[0] - REJ_W / 2, top: VENT_PX[1] - REJ_H / 2 }}><Rejilla w={REJ_W} h={REJ_H} /></div>
    </>
  );
};
// círculo de giz em volta da grade (em px próprios; w = diâmetro)
const Circulo: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.3);
  if (p <= 0) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ width: w, height: h, overflow: "visible" }}>
      <ellipse cx={50} cy={50} rx={46} ry={34} fill="none" stroke="rgba(0,0,0,.4)" strokeWidth={6} pathLength={1} strokeDasharray={`${p} 1`} transform="rotate(-6 50 50)" />
      <ellipse cx={50} cy={50} rx={46} ry={34} fill="none" stroke="rgba(255,236,120,.97)" strokeWidth={3.6} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" transform="rotate(-6 50 50)" />
    </svg>
  );
};
const CIRC_W = 250; // px da pintura
const FigDentro: React.FC<{ f: Fd; balanco?: number }> = ({ f, balanco }) => {
  const NOW = useNow(), pw = f.hp * asp(f.src), b = balanco === undefined ? 0 : Math.sin(NOW * 2.6 + balanco) * 1.1;
  return (
    <>
      <div style={{ position: "absolute", left: f.x - f.hp * 0.21, top: f.yF - f.hp * 0.03, width: f.hp * 0.42, height: f.hp * 0.05,
        background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
      <Img src={staticFile(`${DIR}${f.src}.png`)} maxRetries={10} style={{ position: "absolute", left: f.x - pw / 2, top: f.yF - f.hp, width: pw, height: f.hp,
        transform: `rotate(${b}deg)`, transformOrigin: "50% 100%" }} />
    </>
  );
};
const CelaDentro: React.FC<{ i: number }> = ({ i }) => {
  const NOW = useNow(), dx = (1 - outC(lin(NOW, T_BARRAS[i], T_BARRAS[i] + 0.32))) * 1500;
  return (
    <>
      {ventDentro()}
      <div style={{ position: "absolute", left: VENT_PX[0] - CIRC_W / 2, top: VENT_PX[1] - CIRC_W / 2 }}><Circulo w={CIRC_W} h={CIRC_W} from={T_CIRC + i * 0.07} /></div>
      <FigDentro f={FIGS[i]} balanco={i === 0 ? undefined : i * 1.9} />
      <div style={{ position: "absolute", left: dx, top: Y0B }}><GradeDesenho g={GRADE_N} y0={Y0B} y1={Y1B} /></div>
    </>
  );
};
// a parede do bloco (concreto), o andar de cima, o chão encerado; e as molduras com as placas, por cima dos portais
const Parede: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / 3400, X = (x: number) => (x + 1700) * k, Y = (y: number) => (y + 1000) * k;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden",
      background: "linear-gradient(#4b4740 0%, #6d675c 30%, #757064 52%, #5c574e 60%)" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 3px, rgba(0,0,0,0) 3px 46px), repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 2px, rgba(0,0,0,0) 2px 31px)" }} />
      {CX.map((cx, i) => (
        <div key={"u" + i} style={{ position: "absolute", left: X(cx - CW / 2), top: Y(-720), width: CW * k, height: 300 * k, background: "linear-gradient(#141210, #2a2520)",
          boxShadow: `inset 0 0 ${30 * k}px rgba(0,0,0,.9)` }}>
          {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((u, j) => <div key={j} style={{ position: "absolute", left: `${u * 100}%`, top: 0, width: 9 * k, height: "100%", background: "#0c0b0a" }} />)}
          <div style={{ position: "absolute", left: "30%", top: "40%", width: "40%", height: "40%", background: "radial-gradient(ellipse, rgba(255,200,130,.22), rgba(255,200,130,0) 70%)" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, top: Y(-420), width: w, height: 70 * k, background: "linear-gradient(#8a8476, #615c52)", boxShadow: `0 ${8 * k}px ${14 * k}px rgba(0,0,0,.5)` }} />
      <div style={{ position: "absolute", left: 0, top: Y(-540), width: w, height: 10 * k, background: "#2b2f33" }} />
      {Array.from({ length: 29 }, (_, j) => <div key={"r" + j} style={{ position: "absolute", left: j * 120 * k, top: Y(-540), width: 8 * k, height: 120 * k, background: "#2b2f33" }} />)}
      <div style={{ position: "absolute", left: 0, top: Y(CY + CH / 2 + 28), width: w, bottom: 0, background: "linear-gradient(#3a3631, #2a2622 40%, #1e1b18)" }} />
      {CX.map((cx, i) => <div key={"f" + i} style={{ position: "absolute", left: X(cx - CW * 0.55), top: Y(CY + CH / 2 + 40), width: CW * 1.1 * k, height: 260 * k,
        background: "radial-gradient(ellipse at 50% 0%, rgba(255,214,150,.2), rgba(255,214,150,0) 70%)" }} />)}
    </div>
  );
};
const Molduras: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / 3400, X = (x: number) => (x + 1700) * k, Y = (y: number) => (y + 1000) * k, b = 26;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {CX.map((cx, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: X(cx - CW / 2 - b), top: Y(CY - CH / 2 - b), width: (CW + 2 * b) * k, height: (CH + 2 * b) * k, boxSizing: "border-box",
            border: `${b * k}px solid #625c51`, boxShadow: `inset 0 0 0 ${4 * k}px #3d3933, 0 0 ${10 * k}px rgba(0,0,0,.5)` }} />
          <div style={{ position: "absolute", left: X(cx - 140), top: Y(CY - CH / 2 - b - 92), width: 280 * k, height: 70 * k, background: "#24211d", border: `${3 * k}px solid #8d8577`,
            borderRadius: 4 * k, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: 46 * k, color: "#f1ead8", letterSpacing: 2 * k }}>{NOMES[i]}</div>
        </React.Fragment>
      ))}
    </div>
  );
};
const CAM_D: Key[] = [
  K(TD, [0, 30], -0.7, 0), K(102.9, [-40, 20], -0.15, 0, "l"),
  ...mergulho(102.9, TE, [-40, 20], -0.15, [CX[0], CY], 10, CH).slice(1),
];
const celasL: Layer[] = [FONTES, H((w, h) => <Parede w={w} h={h} />, 0, 0, 10.05, 3400, 2000),
  ...CX.map((cx, i) => portalL((w, h) => <Porta w={w} h={h} bg="cen-cela-1962" dentro={<CelaDentro i={i} />} />, cx, CY, 10, CH)),
  H((w, h) => <Molduras w={w} h={h} />, 0, 0, 9.99, 3400, 2000)];
const sCelas1: Shot = { a: TD, b: TD2, fade: 0, hits: [HITS.cuatro], focus: 10, layers: celasL, cam: CAM_D };
const sCelas2: Shot = { a: TD2, b: TE, fade: 0.4, focus: 10, layers: celasL, cam: CAM_D };

// ---------------------------------------------------------------------------------------------------------------------
// E · a cela do Morris (TE → 108,22): passa pelas barras até a grade embaixo da pia («LAVABO», «REJILLA DE VENTILACIÓN»,
// cartão da foto real de 1986), o livro em contorno translúcido exatamente sobre a grade («= UN LIBRO»; à esquerda dela não
// há parede livre, a cama ocupa), e mergulha pela grade: a malha some e o corredor de
// canos enche o quadro (cap. 2 abre em cen-pasillo-tubos, câmera [0, 0], ninguém em quadro).
// ---------------------------------------------------------------------------------------------------------------------
const VENT_D = 39.9;
const VENT_M: V2 = Wp(VENT_PX[0], VENT_PX[1], VENT_D);
const MO_D = 14.9; // logo atrás das barras (14,6): a barra não escorrega para fora dele quando a câmera avança
const moP: V2 = Wp(FIGS[0].x, FIGS[0].yF, MO_D);
const morrisE: Layer = figura({ src: FIGS[0].src, x: moP[0], yF: moP[1], d: MO_D, hw: (FIGS[0].hp * PX * MO_D) / F }, TE, 2);
const Z_G = 19;
const GV = mira(VENT_M[0], VENT_M[1], VENT_D, 760, 680, Z_G);
const CAM_E: Key[] = [
  K(TE, [0, 0], 0, 0), K(104.9, GV, Z_G, 0, "io"),
  K(107.25, [GV[0] + 15, GV[1] - 8], Z_G + 0.7, 0, "l"),
  ...mergulho(107.25, FIM, [GV[0] + 15, GV[1] - 8], Z_G + 0.7, VENT_M, VENT_D, VENT_HP).slice(1),
];
const ventE: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-pasillo-tubos" />, VENT_M[0], VENT_M[1], VENT_D, VENT_HP);
const rejE: Layer = H((w, h) => <Rejilla w={w} h={h} />, VENT_M[0], VENT_M[1], VENT_D - 0.05, (REJ_W * PX * (VENT_D - 0.05)) / F, (REJ_H * PX * (VENT_D - 0.05)) / F,
  { mv: some(107.5, 107.9) });
const circE: Layer = H((w, h) => <Circulo w={w} h={h} from={T_CIRC} />, VENT_M[0], VENT_M[1], VENT_D - 0.1, (CIRC_W * PX * (VENT_D - 0.1)) / F, (CIRC_W * PX * (VENT_D - 0.1)) / F,
  { mv: some(106.1, 106.4) });
const D_ROT = 26;
const lavabo: Layer = rotuloTela(CAM_E, 105.6, "LAVABO", [430, 210], [700, 210], D_ROT, 62, 104.5, 107.3);
const rejillaR: Layer = { ...rotuloTela(CAM_E, 105.6, "REJILLA DE VENTILACIÓN", [760, 450], [760, 555], D_ROT, 60, 104.95, 106.3), mv: some(106.05, 106.25) };
// «del tamaño de un libro»: o livro translúcido, contornado, exatamente sobre a grade, preso a ela (some antes do mergulho)
const LibroSobre: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, 106.26, 0.3), o = lin(NOW, 106.26, 106.4) * (1 - lin(NOW, 107.25, 107.5));
  const bh = Math.min(h, w / asp("c1-libro")), bw = bh * asp("c1-libro"), l = (w - bw) / 2, tp = (h - bh) / 2;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, transform: `scale(${k})` }}>
      <Img src={staticFile(`${DIR}c1-libro.png`)} maxRetries={10} style={{ position: "absolute", left: l, top: tp, width: bw, height: bh, opacity: 0.62 }} />
      <div style={{ position: "absolute", left: l, top: tp, width: bw, height: bh, boxSizing: "border-box", border: `${h * 0.04}px dashed rgba(255,255,255,.95)`, borderRadius: h * 0.03 }} />
    </div>
  );
};
const D_LIB = VENT_D - 0.07;
const libroSobre: Layer = H((w, h) => <LibroSobre w={w} h={h} />, VENT_M[0], VENT_M[1], D_LIB, (REJ_W * PX * D_LIB) / F, (REJ_H * PX * D_LIB) / F, { from: 106.26, to: 107.55 });
const libroR: Layer = rotuloTela(CAM_E, 106.6, "= UN LIBRO", [760, 450], [760, 555], D_ROT, 68, 106.3, 107.3);
const celaE: Layer[] = [FONTES, ...cela(true), ventE, rejE, circE, grade(GRADE_N, D_BARRA, { sharp: false }), morrisE, lavabo, rejillaR, libroSobre, libroR];
const sCelaE: Shot = { a: TE, b: FIM, fade: 0, focus: (t) => MO_D + (VENT_D - MO_D) * io(lin(t, 103.95, 104.8)), layers: celaE, cam: CAM_E };

export const SHOTS: Shot[] = [sCelaA1, sCelaA2, sIlha1, sIlha2, sBloco, sCelas1, sCelas2, sCelaE];

// Fotos reais (public/edt/ecr2/arquivo/, recortes de D/arquivo 29, 26, 27, 28 e 41; licenças em LICENCAS.md): canto de cima à
// direita, um de cada vez.
export const CARDS: Card[] = [
  { src: "c1-west-1958", a: 56.25, b: 59.55, w: 300, titulo: "FOTO REAL · ALCATRAZ, 1958", sub: "Allen West, preso 1335", rot: 3 },
  { src: "c1-morris-1960", a: 89.55, b: 93.7, w: 320, titulo: "FOTO REAL · ALCATRAZ, 1960", sub: "Frank Morris, preso 1441", rot: -2 },
  { src: "john-1960", a: 96.95, b: 98.55, w: 300, titulo: "FOTO REAL · ALCATRAZ, 1960", sub: "John Anglin, preso 1476", rot: 2 },
  { src: "c1-clarence-1961", a: 98.6, b: 100.4, w: 310, titulo: "FOTO REAL · ALCATRAZ, 1961", sub: "Clarence Anglin, preso 1485", rot: -3 },
  { src: "c1-celda-rejilla-1986", a: 103.95, b: 106.2, w: 400, titulo: "FOTO REAL · ALCATRAZ, 1986", sub: "Una celda: la rejilla, bajo el lavabo", rot: 2 },
];
