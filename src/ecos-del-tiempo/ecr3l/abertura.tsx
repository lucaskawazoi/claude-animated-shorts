// ECR3 «Garbo» · o LONGO REALISTA · capítulos 0 («la esquela») e 1 («el hombre que nadie quiso»), 0–114,2 s, no tempo do filme.
// Pedido: H/MONTADOR-longo01.md; entrega: H/MONTAGEM-longo01.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// O visual é o do ECL1 Pompeia: 8 clipes Kling (public/edt/ecr3l/clips/) + 13 fotos inteiras com vida por código (fumaça, chuva no
// vidro, poeira na luz, folhas, luz que pulsa) + provas reais (public/edt/ecr3l/arquivo/: Pujol e Araceli 1941, o organograma) +
// peças por código (a página de jornal, a ficha, o mapa, os carimbos). O motor da foto, o clipe, o cartão de prova e os efeitos são
// IMPORTADOS do ../ecl1/cap45.tsx (não copiados). As pastas de lá são fixas em edt/ecl1/…: os caminhos daqui sobem até edt/ecr3l/
// (IMG/CLIP/ARQ abaixo; o navegador resolve o «..» antes de pedir o arquivo).
// Para crescer capítulo a capítulo: o capítulo 1 termina em 113,9 s sem escurecer (o último plano segura); o filme seguinte põe o
// cap2.tsx por cima de FIM_CAP1, como o filme1a8.tsx do ECL1 faz com o cap7/cap8.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL, Pregunta } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PXF, PlanoView, Prova, chama, fumo, kp, luz, nevoa, nome, poeira, proj, r01, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import { Papel } from "../ecl1/cap7";
import PAL from "./palavras.json";

const W = 1920, H = 1080, Q = 10; // fotos inteiras num plano só (Q = profundidade da foto; efeitos em Q − ε ficam na frente)
export const FIM_CAP1 = 113.9;          // fim do capítulo 1 (voz até 113,44; «Entonces» do capítulo 2 começa em 113,89)
export const FIM_ABERTURA = 114.2;
export const QUADROS_ABERTURA = Math.round(FIM_ABERTURA * FPS); // 3426

// caminhos: dir() do cap45 = «edt/ecl1/cap45/», o Clip = «edt/ecl1/<src>.mp4», a Prova = «edt/ecl1/arquivo/<src>.jpg»
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const ARQ = (n: string) => `../../ecr3l/arquivo/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02; // os 8 clipes têm 5,04 s (margem de meio quadro)

type Word = { text: string; start: number; end: number };
const PALAVRAS = PAL as Word[];

// ---------- efeitos novos (em coordenadas da foto 1536×1024, presos à câmera) ----------
const ch = (n: string, id: string, px: number, py: number, rw: number, rh: number, forca = 5, vel = 1) => chama(IMG(n), id, px, py, rw, rh, Q, forca, vel);
// o rosto do retrato se apaga até a cor do papel (dissolução, sem câmera)
const apaga = (poly: [number, number][], t0: number, dur: number, c0: string, c1: string): Fx => ({ d: Q - 0.01, r: (t, c) => {
  const u = sst((t - t0) / dur);
  if (u <= 0) return null;
  const P = poly.map(([x, y]) => proj(c, x, y, Q - 0.01));
  const pts = P.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const gid = `ap${Math.round(t0 * 10)}`;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, filter: "blur(2.5px)" }}>
      <defs><linearGradient id={gid} x1={P[0].x} y1={P[0].y} x2={P[2].x} y2={P[2].y} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
      <polygon points={pts} fill={`url(#${gid})`} opacity={u} />
    </svg>
  );
} });
// carimbo preso a um ponto da foto (anda com a câmera); w em px da foto
const selo = (px: number, py: number, w: number, txt: string, from: number, rot = -8): Fx => ({ d: Q - 0.03, r: (t, c) => {
  if (t < from) return null;
  const p = proj(c, px, py, Q - 0.03), ww = w * PXF * p.k, hh = ww * 0.34;
  return <div style={{ position: "absolute", left: p.x - ww / 2, top: p.y - hh / 2 }}><Stamp txt={txt} from={from} rot={rot} w={ww} h={hh} /></div>;
} });
// luz que anda (a lâmpada corre sobre o papel)
const luzAnda = (x0: number, y0: number, x1: number, y1: number, t0: number, t1: number, r: number, cor: string, o: number, a: number): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const u = sst((t - t0) / (t1 - t0));
  return luz(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Q - 0.02, r, cor, o, a, 4).r(t, c);
} });
// chuva escorrendo no vidro da janela (retângulo x0,y0–x1,y1 da foto)
const gotas = (x0: number, y0: number, x1: number, y1: number, n: number, s: number): Fx => ({ d: Q - 0.015, r: (t, c) => {
  const a = proj(c, x0, y0, Q - 0.015), b = proj(c, x1, y1, Q - 0.015), sc = PXF * a.k, hh = y1 - y0;
  return (
    <div style={{ position: "absolute", left: a.x, top: a.y, width: b.x - a.x, height: b.y - a.y, overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const v = 35 + 160 * r01(i, s + 1) * r01(i, s + 5), per = hh / v, f = (((t / per) + r01(i, s + 2)) % 1 + 1) % 1;
        const x = r01(i, s) * (x1 - x0) * sc, y = f * hh * sc, len = (5 + 22 * r01(i, s + 3)) * sc;
        return <div key={i} style={{ position: "absolute", left: x, top: y - len, width: 2.4 * sc, height: len, borderRadius: 3 * sc,
          background: "linear-gradient(180deg, rgba(225,232,240,0), rgba(235,240,246,.8))" }} />;
      })}
      {Array.from({ length: Math.round(n * 1.6) }, (_, i) => { // contas paradas que piscam
        const x = r01(i, s + 7) * (x1 - x0) * sc, y = r01(i, s + 8) * hh * sc, R = (1.4 + 2.2 * r01(i, s + 9)) * sc;
        return <div key={`b${i}`} style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
          opacity: 0.35 + 0.4 * Math.abs(Math.sin(t * (0.7 + r01(i, s + 4)) + i)), background: "radial-gradient(circle, rgba(240,244,250,.9), rgba(240,244,250,0) 70%)" }} />;
      })}
    </div>
  );
} });
// SVG em tela, com os pontos da foto projetados (o mapa)
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number]) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P)}</svg>;
} });
// chuva em tela (o fim congelado do b09)
const Chuva: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 110, o = 0.5 }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
    {Array.from({ length: n }, (_, i) => {
      const per = 0.45 + 0.35 * r01(i, 3), f = (((t / per) + r01(i, 4)) % 1 + 1) % 1, x = r01(i, 5) * (W + 200) - 100 + f * 60, y = -120 + f * (H + 240);
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2, height: 46 + 40 * r01(i, 6), transform: "rotate(-7deg)",
        background: "linear-gradient(180deg, rgba(200,214,235,0), rgba(214,226,244,.75))" }} />;
    })}
  </AbsoluteFill>
);

// ---------- peças de tela ----------
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
// letreiro de lugar/época: o carimbo do canto do filme1a8.tsx do ECL1 (mesmo desenho, 48 px)
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "LIVERPOOL · NOVIEMBRE DE 1942", de: 0.25, ate: 3.4 },
  { txt: "MADRID", de: 7.3, ate: 10.3 },
  { txt: "BARCELONA · 1912", de: 51.0, ate: 53.8 },
  { txt: "GUERRA CIVIL · 1936", de: 54.45, ate: 58.1 },
];
export const Letreiro: React.FC<{ t: number }> = ({ t }) => {
  const c = LETREIROS.find((x) => t >= x.de && t < x.ate + 0.4);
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
// carimbo em tela (impactos sobre peça por código)
const Selo: React.FC<{ t: number; from: number; txt: string; x: number; y: number; w: number; h?: number; rot?: number; fundo?: boolean }> = ({ t, from, txt, x, y, w, h = w * 0.34, rot = -8, fundo }) =>
  t < from ? null : (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 }}>
      {fundo ? <div style={{ position: "absolute", inset: `${h * 0.08}px ${w * 0.04}px`, background: "rgba(239,229,207,.85)", transform: `rotate(${rot}deg)`, borderRadius: 6 }} /> : null}
      <div style={{ position: "relative", isolation: "isolate" }}><Stamp txt={txt} from={from} rot={rot} w={w} h={h} /></div>
    </div>
  );
// papelzinho que vale só numa janela de tempo
const PapelJ = (t: number, a: number, b: number, txt: string, x = W / 2) => (t >= a && t < b ? <Papel t={t} from={a} txt={txt} x={x} /> : null);
// escurece um lado (para texto em cima de clipe ou foto)
const Lado: React.FC<{ lado: "e" | "d"; o?: number }> = ({ lado, o = 0.7 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${lado === "e" ? "90deg" : "270deg"}, rgba(6,5,8,${o}) 0%, rgba(6,5,8,${(o * 0.7).toFixed(2)}) 38%, rgba(6,5,8,0) 62%)` }} />
);

// 1 · a página de jornal (reconstrução): «DEATHS», o aviso de Gerbers e o lápis que o circula
const NOTAS: [string, string][] = [
  ["ASHWORTH.", "—Nov. 20, at Walton, ROBERT, aged 71, late of the Mersey Docks."],
  ["BRADLEY.", "—Nov. 21, at Seaforth, MARY ELLEN, widow of the late James Bradley."],
  ["GERBERS.", "—Nov. 19, at Bootle, after a long illness, WILLIAM…"],
  ["HUGHES.", "—Nov. 21, at Anfield, THOMAS, aged 64. Service private."],
  ["MORRIS.", "—Nov. 22, at Litherland, ANNIE, beloved wife of John Morris."],
];
const MIUDO = "The family wish to thank all friends for their kind sympathy. Interment at Ford Cemetery on Friday. No flowers by request. ";
const SERIF = "Georgia, 'Times New Roman', 'Liberation Serif', serif";
const Coluna: React.FC<{ x: number; w: number; titulo: string; linhas: number; s: number }> = ({ x, w, titulo, linhas, s }) => (
  <div style={{ position: "absolute", left: x, top: 150, width: w, filter: "blur(0.6px)" }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: "#2b241b", textAlign: "center", borderBottom: "2px solid #4a4034", paddingBottom: 6 }}>{titulo}</div>
    {Array.from({ length: linhas }, (_, i) => (
      <div key={i} style={{ fontFamily: SERIF, fontSize: 19, lineHeight: 1.5, color: "rgba(48,40,30,.72)", textAlign: "justify", marginTop: i % 4 === 0 ? 14 : 0,
        whiteSpace: "nowrap", overflow: "hidden" }}>{(MIUDO + MIUDO).slice((i * 37 + s) % 90, (i * 37 + s) % 90 + 64)}</div>
    ))}
  </div>
);
const CX = 1060, CY = 488, RX = 455, RY = 64; // o círculo do lápis em volta do aviso de Gerbers
const Jornal: React.FC<{ t: number }> = ({ t }) => {
  const u = clamp((t - 5.1) / 0.85), N = 72, pts: string[] = [];
  for (let i = 0; i <= Math.round(N * u * 1.08); i++) {
    const a = -2.6 + (i / N) * Math.PI * 2, w = 1 + 0.03 * Math.sin(i * 1.7);
    pts.push(`${(CX + RX * w * Math.cos(a)).toFixed(1)},${(CY + RY * w * Math.sin(a) + i * 0.25).toFixed(1)}`);
  }
  const last = pts.length ? pts[pts.length - 1].split(",").map(Number) : [0, 0];
  const push = 1 + 0.1 * sst((t - 4.3) / 2.8);
  return (
    <AbsoluteFill style={{ background: "#1a140e" }}>
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: `${CX}px ${CY + 40}px` }}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #e9e0c9 0%, #ddd1b6 60%, #c6b896 100%)" }} />
        <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(90,70,40,.025) 0 2px, rgba(0,0,0,0) 2px 5px), repeating-linear-gradient(90deg, rgba(90,70,40,.02) 0 1px, rgba(0,0,0,0) 1px 4px)" }} />
        <div style={{ position: "absolute", left: 70, right: 70, top: 46, borderTop: "5px double #3a3127", borderBottom: "2px solid #3a3127", padding: "8px 0 6px",
          fontFamily: SERIF, fontSize: 30, letterSpacing: 6, color: "#2f271d", textAlign: "center" }}>LIVERPOOL · TUESDAY, NOVEMBER 24, 1942</div>
        <Coluna x={80} w={520} titulo="BIRTHS" linhas={30} s={3} />
        <Coluna x={1540} w={330} titulo="IN MEMORIAM" linhas={30} s={41} />
        <div style={{ position: "absolute", left: 640, top: 150, width: 860, borderLeft: "1.5px solid #6a5c49", borderRight: "1.5px solid #6a5c49", padding: "0 30px", height: 940 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, letterSpacing: 10, color: "#211a12", textAlign: "center", borderBottom: "3px solid #3a3127", paddingBottom: 4 }}>DEATHS</div>
          {NOTAS.map(([n, r], i) => (
            <div key={i} style={{ fontFamily: SERIF, fontSize: i === 2 ? 34 : 29, lineHeight: 1.3, color: i === 2 ? "#17110b" : "rgba(40,32,24,.8)", marginTop: 26,
              filter: i === 2 ? undefined : "blur(0.5px)" }}><b>{n}</b>{r}</div>
          ))}
        </div>
      </AbsoluteFill>
      {/* o lápis (fora da página que se aproxima: o traço vai junto, desenhado na mesma escala) */}
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: `${CX}px ${CY + 40}px` }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          {pts.length > 1 ? <polyline points={pts.join(" ")} fill="none" stroke="#3b3a3c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.82} /> : null}
          {u > 0 && u < 1 ? (
            <g transform={`translate(${last[0]} ${last[1]}) rotate(-38)`}>
              <polygon points="0,0 14,-8 14,8" fill="#e8c9a0" /><polygon points="0,0 5,-3 5,3" fill="#333" />
              <rect x={14} y={-8} width={210} height={16} fill="#c99a2e" /><rect x={224} y={-8} width={26} height={16} fill="#b9b2a6" /><rect x={250} y={-8} width={22} height={16} rx={4} fill="#c85a5a" />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(30,20,10,.45) 100%)" }} />
    </AbsoluteFill>
  );
};
// entrada do jornal: a página nasce na pilha de jornais da banca (o mergulho)
const BANCA = { x: 1600, y: 930 };
const daBanca = (t: number): React.CSSProperties => {
  if (t >= 4.25) return {};
  const u = sst((t - 3.75) / 0.5);
  return { transform: `scale(${(0.22 + 0.78 * u).toFixed(4)})`, transformOrigin: `${BANCA.x}px ${BANCA.y}px` };
};
const naBanca = (t: number): React.CSSProperties => {
  if (t < 3.45) return {};
  const u = sst((t - 3.45) / 0.8);
  return { transform: `scale(${(1 + 2.4 * u).toFixed(4)})`, transformOrigin: `${BANCA.x}px ${BANCA.y}px`, filter: `blur(${(6 * u).toFixed(2)}px)` };
};

// 6 · a ficha: a foto real de 1941 (vem do cartão do canto) e o carimbo GARBO
const FOTO_PROVA = { x: 1310, y: 80, w: 430 }; // onde a foto está no cartão Prova do plano anterior (x + 20, y + 20 de padding)
const FOTO_FICHA = { x: 400, y: 130, w: 430 };
const Datilo: React.FC<{ t: number; a: number; b: number; txt: string; st: React.CSSProperties }> = ({ t, a, b, txt, st }) => {
  const n = Math.round(txt.length * lin(t, a, b));
  return <div style={{ ...st, whiteSpace: "nowrap" }}>{txt.slice(0, n)}<span style={{ opacity: 0 }}>{txt.slice(n)}</span></div>;
};
export const Ficha: React.FC<{ t: number }> = ({ t }) => {
  const u = sst((t - 23.24) / 0.4), e = outC((t - 23.2) / 0.3), push = 1 + 0.035 * lin(t, 23.24, 27.8);
  const fx = FOTO_PROVA.x + (FOTO_FICHA.x - FOTO_PROVA.x) * u, fy = FOTO_PROVA.y + (FOTO_FICHA.y - FOTO_PROVA.y) * u;
  const TX: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, color: "#241a12" };
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("a11-papeles")} t={t} a={23.24} b={27.8} s0={1.12} s1={1.18} luz={0.3} blur={10} />
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 330, top: 70, width: 1260, height: 740, opacity: e, transform: `rotate(-0.8deg) translateY(${(1 - e) * 30}px)`,
          background: "repeating-linear-gradient(180deg, rgba(0,0,0,0) 0 63px, rgba(70,100,150,.22) 63px 65px), linear-gradient(160deg, #eee4cc, #ddd0b2)",
          boxShadow: "0 24px 60px rgba(0,0,0,.7)", border: "2px solid rgba(90,70,45,.5)" }}>
          <div style={{ position: "absolute", left: 520, top: 0, bottom: 0, width: 2, background: "rgba(170,60,50,.45)" }} />
          <div style={{ position: "absolute", left: 70, top: 672, ...TX, fontSize: 30, color: "#4a3a2a" }}>FOTO REAL · 1941</div>
          <div style={{ position: "absolute", left: 560, top: 70 }}><Datilo t={t} a={23.5} b={24.1} txt="JUAN PUJOL" st={{ ...TX, fontSize: 60 }} /></div>
          <div style={{ position: "absolute", left: 560, top: 214 }}><Datilo t={t} a={25.15} b={25.75} txt="NOMBRE EN CLAVE:" st={{ ...TX, fontSize: 44 }} /></div>
          {t >= 27.05 ? <div style={{ position: "absolute", left: 560, top: 600, width: 660, textAlign: "center", fontFamily: CINZEL, fontWeight: 800, fontSize: 52,
            color: "#3a1f14", letterSpacing: 3, opacity: outC((t - 27.05) / 0.3) }}>JUAN PUJOL = GARBO</div> : null}
        </div>
        <Img src={staticFile(PUB("arquivo/01-pujol-1941.jpg"))} maxRetries={10} style={{ position: "absolute", left: fx, top: fy, width: FOTO_FICHA.w,
          transform: `rotate(${(-1.6 * (1 - u) - 0.8 * u).toFixed(2)}deg)`, boxShadow: "0 10px 26px rgba(0,0,0,.55)", filter: "contrast(1.06) sepia(.12)" }} />
        <Selo t={t} from={26.74} txt="GARBO" x={1220} y={420} w={600} rot={-7} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 7 · o organograma real e o contador 0 → 27 ao lado
const Organograma: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(27 * outC((t - 29.95) / 0.5)), push = 1 + 0.025 * lin(t, 27.73, 31.81), e = outC((t - 27.66) / 0.2);
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("a08-fichas")} t={t} a={27.73} b={31.81} s0={1.1} s1={1.15} luz={0.26} blur={11} />
      <div style={{ position: "absolute", left: 66, top: 56, padding: 14, background: "#f3eee2", boxShadow: "0 20px 44px rgba(0,0,0,.65)", opacity: e,
        transform: `scale(${push.toFixed(4)}) rotate(-0.6deg)`, transformOrigin: "50% 50%" }}>
        <Img src={staticFile(PUB("arquivo/04-organograma.jpg"))} maxRetries={10} style={{ width: 1050, display: "block" }} />
      </div>
      <div style={{ position: "absolute", left: 1210, top: 80, width: 680, textAlign: "center", fontFamily: COURIER, color: "#f3e8d2", textShadow: SOMBRA, opacity: e }}>
        <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>DOCUMENTO REAL</div>
        <div style={{ fontSize: 32, marginTop: 6 }}>Archivos Nacionales</div>
        <div style={{ fontSize: 32 }}>británicos</div>
      </div>
      {t >= 29.95 ? (
        <div style={{ position: "absolute", left: 1210, top: 300, width: 680, textAlign: "center" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 300, lineHeight: 1, color: n === 27 ? "#ffd27a" : "#f6ead2", textShadow: "0 8px 30px rgba(0,0,0,.9)",
            transform: `scale(${(n === 27 ? 1 + 0.08 * Math.sin(Math.PI * clamp((t - 30.45) / 0.3)) : 1).toFixed(3)})` }}>{n}</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 64, letterSpacing: 6, color: "#f6ead2", textShadow: SOMBRA, opacity: outC((t - 30.79) / 0.25) }}>ESPÍAS</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 18 · contador «BALAS DISPARADAS: 0» com «SEGÚN ÉL»
const Balas: React.FC<{ t: number }> = ({ t }) => {
  if (t < 64.0) return null;
  const e = outC((t - 64.0) / 0.25), s = 1 - lin(t, 66.45, 66.7);
  return (
    <div style={{ position: "absolute", left: 90, top: 250, opacity: e * s, transform: `translateY(${(1 - e) * 20}px)`, background: "rgba(10,10,14,.8)",
      borderLeft: "10px solid #d9a441", padding: "18px 36px 22px", boxShadow: "0 10px 30px rgba(0,0,0,.6)" }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 36, letterSpacing: 5, color: "#e0b257" }}>SEGÚN ÉL</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 58, color: "#f6ead2", whiteSpace: "nowrap" }}>BALAS DISPARADAS: <span style={{ fontSize: 88, color: "#ffd27a" }}>0</span></div>
    </div>
  );
};

// 19 · a citação real de Pujol, palavra a palavra no tempo da voz, no lado sem rosto
const CITA = PALAVRAS.filter((w) => w.start >= 71.5 && w.start < 80.2);
const Citacao: React.FC<{ t: number }> = ({ t }) => {
  if (t < 71.35) return null;
  const e = outC((t - 71.35) / 0.3), s = 1 - lin(t, 80.55, 80.85);
  return (
    <div style={{ position: "absolute", left: 44, top: 110, width: 700, opacity: e * s, background: "rgba(12,9,7,.84)", borderLeft: "8px solid #d9a441",
      padding: "34px 38px 30px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
      <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 53, lineHeight: 1.28, color: "#f4e6c8" }}>
        <span style={{ opacity: CITA.length && t >= CITA[0].start - 0.05 ? 1 : 0 }}>“</span>
        {CITA.map((w, i) => (
          <span key={i} style={{ opacity: outC((t - w.start + 0.04) / 0.14) }}>{w.text}{i === CITA.length - 1 ? "”" : " "}</span>
        ))}
      </div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: "#e9d3a6", marginTop: 22, whiteSpace: "nowrap" }}>— JUAN PUJOL, 1984 · TEXTO REAL</div>
    </div>
  );
};

// 27 · MITO → REALIDAD (dois tempos), à esquerda do homem que se afasta
const Mito: React.FC<{ t: number }> = ({ t }) => {
  if (t < 106.4 || t >= 109.85) return null;
  const e = outC((t - 106.4) / 0.3), s = 1 - lin(t, 109.55, 109.85), risco = sst((t - 108.82) / 0.25), r2 = outC((t - 109.0) / 0.25);
  const ROT: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 800, fontSize: 34, letterSpacing: 5, color: "#e0b257" };
  const TXT: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 58, color: "#f6ead2", whiteSpace: "nowrap", position: "relative", display: "inline-block" };
  return (
    <div style={{ position: "absolute", left: 70, top: 150, opacity: e * s, background: "rgba(8,9,14,.82)", borderLeft: "10px solid #d9a441", padding: "22px 40px 26px",
      boxShadow: "0 10px 30px rgba(0,0,0,.6)" }}>
      <div style={{ ...ROT, opacity: 1 - 0.45 * risco }}>MITO</div>
      <div style={{ ...TXT, opacity: 1 - 0.45 * risco }}>lo reclutaron
        <div style={{ position: "absolute", left: -6, top: "52%", height: 7, width: `${(risco * 104).toFixed(1)}%`, background: "#d8382c", transform: "rotate(-2deg)" }} /></div>
      {t >= 109.0 ? (
        <div style={{ marginTop: 18, opacity: r2, transform: `translateY(${(1 - r2) * 16}px)` }}>
          <div style={ROT}>REALIDAD</div>
          <div style={{ ...TXT, color: "#ffd27a" }}>él los buscó</div>
        </div>
      ) : null}
    </div>
  );
};

// 13 · o título do capítulo 1 (passagem, sem carimbo)
const Titulo: React.FC<{ t: number; txt: string; a: number; b: number }> = ({ t, txt, a, b }) => {
  if (t < a || t >= b) return null;
  const e = outC((t - a) / 0.5), s = 1 - lin(t, b - 0.35, b);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 150, textAlign: "center", opacity: e * s }}>
      <div style={{ display: "inline-block", borderTop: "3px solid rgba(233,211,166,.85)", borderBottom: "3px solid rgba(233,211,166,.85)", padding: "10px 40px 6px",
        fontFamily: CINZEL, fontWeight: 900, fontSize: 78, letterSpacing: 8 * e, color: "#fff6e6", textShadow: "0 6px 26px rgba(0,0,0,.95), 0 3px 0 #2a1a10" }}>{txt}</div>
    </div>
  );
};

// ---------- o mapa (b07b): pontos da foto 1536×1024, conferidos num recorte do mapa ----------
const MAD: [number, number] = [560, 778], LIS: [number, number] = [357, 843];
const FRONTEIRA: [number, number][] = [[387, 707], [415, 707], [440, 722], [477, 727], [480, 742], [460, 757], [452, 780], [440, 805], [437, 822], [422, 830],
  [415, 850], [415, 870], [407, 890], [400, 910], [400, 922]];
const NOME: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 44, paintOrder: "stroke" };
const ponto = (P: (x: number, y: number) => [number, number], q: [number, number], e: number, k: string) => {
  const [x, y] = P(q[0], q[1]);
  return <g key={k} opacity={e}><circle cx={x} cy={y} r={20 * e} fill="rgba(200,40,30,.25)" /><circle cx={x} cy={y} r={10} fill="#b3261e" stroke="#f6ecd4" strokeWidth={3} /></g>;
};
const neutral = (x: number, y: number, e: number, k: string) => (
  <g key={k} opacity={clamp(e * 3)} transform={`translate(${x} ${y}) rotate(-6) scale(${(1 + 1.3 * (1 - e)).toFixed(3)})`}>
    <rect x={-138} y={-36} width={276} height={72} rx={8} fill="rgba(239,229,207,.55)" stroke="#c81e1e" strokeWidth={6} />
    <text x={0} y={18} textAnchor="middle" style={{ fontFamily: "Baloo", fontSize: 50, letterSpacing: 2 }} fill="#c81e1e">NEUTRAL</text>
  </g>
);
const mapaFx = (fase: "a" | "b") => svgFx((t, P) => {
  const esp = P(690, 722), mad = P(MAD[0], MAD[1]), lis = P(LIS[0], LIS[1]);
  const eEsp = fase === "a" ? outC((t - 87.55) / 0.3) : 1, eNeu = fase === "a" ? outC((t - 88.03) / 0.14) : 1, eMad = fase === "a" ? outC((t - 89.1) / 0.25) : 1;
  const out: React.ReactNode[] = [
    <text key="esp" x={esp[0]} y={esp[1]} textAnchor="middle" opacity={eEsp} style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 62, letterSpacing: 6, paintOrder: "stroke" }}
      fill="#2a1d12" stroke="#f6ecd4" strokeWidth={9}>ESPAÑA</text>,
    t >= (fase === "a" ? 88.03 : 0) ? neutral(esp[0], esp[1] + 66, eNeu, "neu") : null,
    ponto(P, MAD, eMad, "mad"),
    <text key="madt" x={mad[0] + 22} y={mad[1] + 58} opacity={eMad} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>MADRID</text>,
  ];
  if (fase === "b") {
    const uL = sst((t - 99.0) / 0.6), eL = outC((t - 99.27) / 0.25), uF = sst((t - 100.35) / 0.65), eP = outC((t - 100.56) / 0.3);
    const fr = FRONTEIRA.map(([x, y]) => P(x, y).map((v) => v.toFixed(1)).join(",")).join(" ");
    out.push(
      <line key="rota" x1={mad[0]} y1={mad[1]} x2={mad[0] + (lis[0] - mad[0]) * uL} y2={mad[1] + (lis[1] - mad[1]) * uL} stroke="#b3261e" strokeWidth={6} strokeLinecap="round" strokeDasharray="18 12" />,
      t >= 100.35 ? <polyline key="fr" points={fr} fill="none" stroke="#fff2c4" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1}
        strokeDasharray={`${uF.toFixed(4)} 1`} style={{ filter: "drop-shadow(0 0 6px rgba(255,236,170,.95)) drop-shadow(0 0 14px rgba(255,220,140,.8))" }} /> : null,
      t >= 99.27 ? ponto(P, LIS, eL, "lis") : null,
      t >= 99.27 ? <text key="list" x={lis[0] - 26} y={lis[1] + 14} textAnchor="end" opacity={eL} style={NOME} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>LISBOA</text> : null,
      t >= 100.56 ? <text key="pt" x={P(412, 735)[0]} y={P(412, 735)[1]} textAnchor="middle" opacity={eP} style={NOME} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>PORTUGAL</text> : null,
      t >= 100.56 ? <text key="ptn" x={P(412, 735)[0]} y={P(412, 735)[1] + 46} textAnchor="middle" opacity={eP} style={{ ...NOME, fontSize: 34 }} fill="#c81e1e" stroke="#f6ecd4" strokeWidth={7}>NEUTRAL</text> : null,
    );
  }
  return <>{out}</>;
});

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
// clipe de a a b a partir de `de` s do clipe, na velocidade vel (o Sequence vai até `ate` se o plano seguir visível na junção)
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}, ate = b) => {
  const fim = Math.min(ate + 0.1, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);

// ══ capítulo 0 · la esquela ══
// 0,00–4,0 · «Liverpool, noviembre de 1942. Un periódico publica una esquela…»: o porto à noite e a banca (Kling, a câmera já anda);
// no fim a câmera mergulha na pilha de jornais da banca (3,45–4,25) e a página nasce dela
V("0.1", 0, 4.0, "a01-liverpool", 0, 1, { estilo: naBanca }, 4.25);
// 4,0–7,1 · «…murió William Gerbers.»: a página de jornal por código; o lápis circula o aviso em «murió William Gerbers» (5,1–5,95)
P.push({ id: "0.2", a: 4.0, b: 7.11, fade: 0.5, estilo: daBanca, fundo: (t) => <Jornal t={t} />, tela: () => (
  <div style={{ position: "absolute", left: 0, width: W, top: 1026, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#f3e8d2", textShadow: SOMBRA }}>
    RECONSTRUCCIÓN · la esquela salió el 24 de noviembre de 1942</div>
) });
// 7,1–10,6 · «Para el espionaje alemán, era uno de sus agentes en Inglaterra.»: o oficial alemão (à paisana) lê o recorte em Madri.
// Vida: fumaça do cigarro no cinzeiro, poeira na luz da persiana, a lâmpada; empurrão lento. «MADRID» no letreiro
{
  const n = "a03-oficina-madrid";
  F("0.3", 7.11, 10.97, { nome: n, cam: [kp(7.11, 800, 470, 1.04, Q), kp(11.0, 770, 430, 1.16, Q, "l")], luzCena: fogoLento(0.025),
    fx: [fumo(1168, 770, Q - 0.02, 300, 34, 0.55, 3, "226,222,216", 4.2), poeira(880, 60, 1500, 760, Q - 0.03, 70, 11, "255,236,200", 0.85),
      luz(1380, 300, Q - 0.04, 420, "rgba(255,230,180,.35)", 0.25, 0.12, 6), luz(140, 470, Q - 0.02, 190, "rgba(255,190,110,.6)", 0.35, 0.12, 5)] });
}
// 10,97–14,5 · «Meses después, su viuda también empieza a trabajar para ellos.»: a viúva escreve à luz da lamparina (Kling); «LA VIUDA»
V("0.4", 10.97, 14.52, "a04-viuda", 0.3, 1, { tela: (t) => nome(t, "LA VIUDA", undefined, 11.81, 1530, 640, 14.4, 110) });
// 14,5–17,26 · «Pero William Gerbers nunca existió.»: o retrato sobre a mesa; em «nunca» (15,76) o rosto se apaga até o papel e cai
// «NO EXISTIÓ» (16,1)
{
  const n = "a05-gerbers";
  F("0.5", 14.52, 17.26, { nome: n, cam: [kp(14.52, 760, 560, 1.0, Q), kp(17.3, 740, 545, 1.1, Q, "l")], luzCena: fogoLento(0.02),
    fx: [apaga([[452, 375], [859, 329], [1031, 712], [529, 787]], 15.76, 0.7, "rgb(168,138,104)", "rgb(132,104,76)"),
      poeira(1000, 0, 1536, 600, Q - 0.03, 40, 21, "255,236,200", 0.8), selo(742, 560, 640, "NO EXISTIÓ", 16.1, -9)] });
}
// 17,26–18,89 · «Su viuda, tampoco.»: o retrato dela; em «tampoco» (17,83) o mesmo, e o carimbo (18,25)
{
  const n = "a05b-viuda-retrato";
  F("0.5b", 17.26, 18.89, { nome: n, cam: [kp(17.26, 790, 570, 1.03, Q), kp(18.95, 770, 560, 1.09, Q, "l")], luzCena: fogoLento(0.02),
    fx: [apaga([[422, 325], [944, 277], [1144, 800], [502, 862]], 17.83, 0.6, "rgb(176,130,90)", "rgb(140,100,66)"),
      poeira(900, 0, 1536, 700, Q - 0.03, 40, 23, "255,236,200", 0.8), selo(790, 580, 640, "NO EXISTIÓ", 18.25, 7)] });
}
// 18,89–23,24 · «Los inventó un español que nunca había sido espía. Se llamaba Juan Pujol.»: Pujol escreve, sorrindo (Kling);
// em «Juan Pujol» (22,71): «JUAN PUJOL» junto dele e o cartão com a foto real de 1941 no canto de cima à direita
V("1.1", 18.89, 23.24, "a06-pujol-escribe", 0.3, 1, { tela: (t) => <>
  {nome(t, "JUAN PUJOL", undefined, 22.71, 470, 640, undefined, 120)}
  <Prova t={t} a={22.71} b={23.6} src={ARQ("01-pujol-1941")} w={430} titulo="FOTO REAL · 1941" x={1290} y={60} />
</> });
// 23,24–27,73 · «Los ingleses le dieron un nombre en clave: Garbo.»: a foto real voa para a ficha; «GARBO» carimba em «Garbo» (26,74);
// no pé, «JUAN PUJOL = GARBO»
P.push({ id: "1.2", a: 23.24, b: 27.73, fundo: (t) => <Ficha t={t} /> });
// 27,73–31,81 · «Con ayuda de los ingleses, llegó a inventar veintisiete espías.»: o organograma real (legível, nada por cima) e o
// contador 0 → 27 ao lado em «veintisiete» (30,11)
P.push({ id: "1.3", a: 27.73, b: 31.81, fundo: (t) => <Organograma t={t} /> });
// 31,81–34,65 · «Cada uno con su historia, su oficio y sus gastos.»: a câmera corre sobre as fichas; HISTORIA, OFICIO, GASTOS na palavra
{
  const n = "a08-fichas";
  F("1.4", 31.81, 34.65, { nome: n, cam: [kp(31.81, 540, 560, 1.45, Q), kp(34.7, 1050, 620, 1.5, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(900, 0, 1536, 500, Q - 0.03, 50, 31, "255,236,200", 0.85), luz(200, 200, Q - 0.02, 260, "rgba(255,190,110,.5)", 0.3, 0.12, 8)] },
    { tela: (t) => <>{PapelJ(t, 32.71, 33.33, "HISTORIA")}{PapelJ(t, 33.33, 33.97, "OFICIO")}{PapelJ(t, 33.97, 34.65, "GASTOS")}</> });
}
// 34,65–36,76 · «Y Alemania pagó la cuenta.»: o alemão enche o envelope de pesetas; «PAGADO» em «pagó» (35,28)
{
  const n = "a09-pesetas";
  F("1.5", 34.65, 36.76, { nome: n, cam: [kp(34.65, 800, 560, 1.1, Q), kp(36.8, 815, 590, 1.18, Q, "l")], luzCena: fogoLento(0.02),
    fx: [fumo(1250, 860, Q - 0.02, 300, 32, 0.5, 7, "226,222,216", 4.5), poeira(1100, 0, 1536, 700, Q - 0.03, 50, 41, "255,236,200", 0.85)] },
    { tela: (t) => <Selo t={t} from={35.28} txt="PAGADO" x={1470} y={560} w={560} rot={-8} fundo /> });
}
// 36,76–43,24 · as duas perguntas: Pujol leva o dedo aos lábios (Kling desde 0,45 s, 0,7×: o gesto chega em ≈ 39,6 e fica); as perguntas à direita,
// nunca sobre o gesto
V("1.6", 36.76, 43.24, "a10-silencio", 0.45, 0.7, { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 36.8) / 0.4) }}><Lado lado="d" o={0.62} /></AbsoluteFill>,
  tela: (t) => (t < 41.45
    ? <div style={{ position: "absolute", left: 1120, top: 330 }}><Pregunta w={720} h={190} from={36.8} l1="¿CÓMO ENGAÑA" l2="A LOS NAZIS?" /></div>
    : <div style={{ position: "absolute", left: 1120, top: 340 }}><Pregunta w={720} h={160} from={41.52} l1="¿Y POR QUÉ FINGIR" l2="SU MUERTE?" /></div>) });
// 43,24–47,62 · «Al final del video hay además dos papeles…»: os dois papéis sob a lâmpada; a luz pulsa e corre sobre o papel; «2 PAPELES»
{
  const n = "a11-papeles";
  F("1.7", 43.24, 47.62, { nome: n, cam: [kp(43.24, 720, 600, 1.12, Q), kp(47.7, 840, 625, 1.22, Q, "l")], luzCena: fogoLento(0.035),
    fx: [luz(214, 190, Q - 0.02, 300, "rgba(255,200,120,.7)", 0.4, 0.15, 3), luzAnda(420, 700, 700, 720, 43.4, 47.6, 170, "rgba(255,226,170,.55)", 0.4, 0.1),
      poeira(900, 0, 1400, 520, Q - 0.03, 60, 51, "255,236,210", 0.85)] },
    { tela: (t) => PapelJ(t, 44.81, 47.5, "2 PAPELES") });
}
// 47,62–50,65 · «Todo empieza con un hombre al que nadie quería.»: ele diante da porta (Kling); o título do capítulo 1
V("1.8", 47.62, 50.65, "a12-puerta", 0.5, 1, { tela: (t) => <Titulo t={t} txt="EL HOMBRE QUE NADIE QUISO" a={47.9} b={50.55} /> });

// ══ capítulo 1 · el hombre que nadie quiso ══
// 50,65–54,17 · «Juan Pujol García nació en Barcelona, en 1912.»: a rua de época; folhas, poeira no sol, névoa baixa; «BARCELONA · 1912»
{
  const n = "b01-barcelona";
  F("2.1", 50.65, 54.17, { nome: n, cam: [kp(50.65, 768, 560, 1.0, Q), kp(54.2, 700, 600, 1.1, Q, "l")],
    fx: [ch(n, "chb1a", 260, 200, 520, 380, 5, 0.6), ch(n, "chb1b", 560, 300, 260, 260, 4, 0.5), poeira(350, 150, 1000, 800, Q - 0.03, 70, 61, "255,240,210", 0.75),
      nevoa(700, 860, Q - 0.02, 1100, 150, 14, 0.22, 3, "230,220,200")] });
}
// 54,17–58,6 · «En la Guerra Civil española le tocó de todo. Se escondió para no pelear por los republicanos.»: escondido (Kling, só
// 0–3,5 s, a 0,78×: depois um facho de luz borra o Pujol); «GUERRA CIVIL · 1936»
V("2.2", 54.17, 58.6, "b02-escondido", 0, 0.78);
// 58,6–61,8 · «Terminó en sus filas de todos modos.»: na trincheira republicana; fumaça ao longe, poeira, empurrão
{
  const n = "b03-trinchera";
  F("2.3", 58.6, 61.8, { nome: n, cam: [kp(58.6, 760, 520, 1.05, Q), kp(61.85, 745, 470, 1.15, Q, "l")],
    fx: [fumo(1330, 290, Q - 0.04, 260, 110, 0.4, 5, "205,205,205", 8), fumo(240, 300, Q - 0.04, 220, 90, 0.32, 9, "205,205,205", 9),
      nevoa(768, 990, Q - 0.02, 1400, 160, 10, 0.25, 4, "180,165,150"), poeira(0, 300, 1536, 1000, Q - 0.03, 50, 71, "220,210,190", 0.6)] });
}
// 61,8–66,71 · «Y se pasó al bando de Franco. Según él, sin disparar una sola bala.»: ele cruza e some na névoa (Kling); «SEGÚN ÉL ·
// BALAS DISPARADAS: 0» em «Según él»; nenhum tiro no som
V("2.4", 61.8, 66.71, "b04-cruza", 0, 1, { tela: (t) => <Balas t={t} /> });
// 66,71–80,9 · «Salió de esa guerra… Lo explicó así: "Mi padre nos educó…"»: na janela de chuva; a citação real entra no lado sem rosto,
// palavra a palavra; chuva no vidro, vapor do café (sobe de baixo do quadro), a lâmpada
{
  const n = "b05-ventana";
  F("2.5", 66.71, 80.9, { nome: n, cam: [kp(66.71, 770, 450, 1.12, Q), kp(71.3, 702, 520, 1.0, Q), kp(80.95, 745, 500, 1.14, Q, "l")], luzCena: fogoLento(0.03),
    fx: [gotas(1108, 20, 1420, 985, 120, 81), luz(1200, 420, Q - 0.04, 520, "rgba(200,215,235,.35)", 0.22, 0.2, 13),
      luzAnda(1000, 100, 1060, 760, 71.0, 80.9, 260, "rgba(205,218,238,.3)", 0.25, 0.15), fumo(1112, 915, Q - 0.02, 260, 26, 0.5, 2, "240,236,230", 4.5), luz(180, 560, Q - 0.02, 200, "rgba(255,190,110,.6)", 0.35, 0.12, 9),
      poeira(450, 100, 1100, 700, Q - 0.03, 35, 83, "255,236,200", 0.6)] },
    { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 71.1) / 0.5) * (1 - clamp((t - 80.5) / 0.4)) }}><Lado lado="e" o={0.55} /></AbsoluteFill>, tela: (t) => <Citacao t={t} /> });
}
// 80,9–87,41 · «En Madrid trabaja en un hotel y se casa con Araceli, una gallega de Lugo. Acuérdate de ella.»: o casal na rua; «ARACELI»
// junto dela; em «Acuérdate de ella» a foto real de Araceli (1941)
{
  const n = "b06-boda";
  F("2.6", 80.9, 87.41, { nome: n, cam: [kp(80.9, 768, 450, 1.0, Q), kp(87.5, 810, 430, 1.1, Q, "l")],
    fx: [ch(n, "chb6", 1420, 160, 260, 300, 7, 0.8), ch(n, "chb6b", 1480, 420, 160, 200, 6, 0.7), poeira(1000, 0, 1536, 800, Q - 0.03, 110, 91, "255,240,210", 0.85),
      nevoa(1300, 700, Q - 0.02, 700, 200, 22, 0.25, 2, "235,225,205"), luzAnda(1150, 60, 1450, 260, 80.9, 87.4, 300, "rgba(255,240,210,.4)", 0.3, 0.15)] },
    { tela: (t) => <>{nome(t, "ARACELI", undefined, 83.17, 1700, 560, 85.6, 110)}
      <Prova t={t} a={85.68} b={87.6} src={ARQ("03-araceli-1941")} w={360} titulo="FOTO REAL · 1941" x={1450} y={50} /></> });
}
// 87,41–90,6 · «España no entra en la Segunda Guerra Mundial.»: o mapa; ESPAÑA, «NEUTRAL» (88,03), MADRID com ponto (89,1)
F("2.7", 87.41, 90.6, { nome: "b07b-mapa", cam: [kp(87.41, 555, 728, 1.34, Q), kp(90.65, 600, 745, 1.52, Q, "l")],
  fx: [poeira(300, 300, 1300, 1000, Q - 0.03, 130, 101, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    luzAnda(250, 560, 900, 700, 87.4, 90.6, 420, "rgba(255,236,190,.42)", 0.35, 0.12), mapaFx("a")] });
// 90,6–94,05 · «Por eso en Madrid hay espías alemanes, y también británicos.»: o café, os dois homens se vigiando; leve empurrão
{
  const n = "b07-cafe";
  F("2.8", 90.6, 94.05, { nome: n, cam: [kp(90.6, 768, 560, 1.0, Q), kp(94.1, 740, 540, 1.08, Q, "l")], luzCena: fogoLento(0.02),
    fx: [fumo(212, 600, Q - 0.02, 200, 22, 0.45, 4, "240,236,230", 4.2), fumo(1402, 590, Q - 0.02, 200, 22, 0.4, 6, "240,236,230", 4.8),
      luz(50, 416, Q - 0.02, 170, "rgba(255,190,110,.55)", 0.3, 0.12, 7), poeira(0, 0, 800, 800, Q - 0.03, 120, 111, "255,236,200", 0.9), fumo(300, 560, Q - 0.03, 260, 60, 0.25, 8, "230,226,220", 6)] });
}
// 94,05–98,6 · «En 1941, Pujol va a ofrecerse a los británicos.»: na sala do oficial britânico; poeira na luz da janela
{
  const n = "b08-oficial";
  F("2.9", 94.05, 98.6, { nome: n, cam: [kp(94.05, 768, 475, 1.0, Q), kp(98.65, 730, 440, 1.16, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(900, 0, 1400, 700, Q - 0.03, 150, 121, "255,240,220", 0.9), luz(80, 420, Q - 0.02, 180, "rgba(255,190,110,.55)", 0.3, 0.12, 9),
      luz(1180, 220, Q - 0.04, 420, "rgba(235,240,250,.35)", 0.22, 0.2, 3), luzAnda(1100, 80, 1250, 600, 94.05, 98.6, 280, "rgba(240,244,250,.35)", 0.28, 0.12)] });
}
// 98,6–103,66 · «En Madrid, y en Lisboa, la capital de Portugal, otro país que no estaba en guerra.»: o mapa de novo; linha Madri→Lisboa,
// LISBOA (99,27), a fronteira de Portugal acende (100,35–101), «PORTUGAL · NEUTRAL» (100,56)
F("2.10", 98.6, 103.66, { nome: "b07b-mapa", cam: [kp(98.6, 545, 732, 1.34, Q), kp(103.7, 490, 748, 1.54, Q, "l")],
  fx: [poeira(200, 300, 1200, 1000, Q - 0.03, 130, 131, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    luzAnda(900, 600, 200, 760, 98.6, 103.7, 420, "rgba(255,236,190,.42)", 0.35, 0.12), mapaFx("b")] });
// 103,66–106,28 · «Tres veces. Y las tres le dicen que no.»: o oficial, mais perto; três «NO», um por palavra («Tres», «tres», «no»)
{
  const n = "b08-oficial";
  F("2.11", 103.66, 106.28, { nome: n, cam: [kp(103.66, 890, 485, 1.24, Q), kp(106.3, 920, 465, 1.38, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(900, 0, 1400, 700, Q - 0.03, 150, 141, "255,240,220", 0.9), luz(1180, 220, Q - 0.04, 420, "rgba(235,240,250,.35)", 0.22, 0.2, 3),
      luzAnda(1250, 600, 1100, 100, 103.66, 106.3, 280, "rgba(240,244,250,.35)", 0.28, 0.12)] },
    { tela: (t) => <>
      <Selo t={t} from={103.66} txt="NO" x={760} y={560} w={240} h={160} rot={-9} fundo />
      <Selo t={t} from={104.88} txt="NO" x={1060} y={660} w={240} h={160} rot={6} fundo />
      <Selo t={t} from={105.79} txt="NO" x={1360} y={560} w={240} h={160} rot={-4} fundo />
    </> });
}
// 106,28–114,2 · «Se suele decir que los británicos lo reclutaron. Fue al revés. ¿Quién iba a querer…?»: ele se afasta sozinho na chuva
// de Lisboa (Kling, 0,7×, acaba em 113,44 e congela com chuva por código); MITO → REALIDAD; a pergunta final fica sem texto
P.push({ id: "2.12", a: 106.28, b: FIM_ABERTURA, fundo: (t) => {
  const fimClipe = 106.28 + DUR_CLIP / 0.7 - 0.06;
  return t < fimClipe ? <Clip src={CLIP("b09-solo")} a={106.28} b={fimClipe + 0.04} de={0} vel={0.7} />
    : <AbsoluteFill><Img src={staticFile(PUB("clips/b09-solo-fim.jpg"))} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: W, height: H,
        transform: `scale(${(1 + 0.012 * (t - fimClipe)).toFixed(4)})` }} /><Chuva t={t} n={90} o={0.4} /></AbsoluteFill>;
}, tela: (t) => <Mito t={t} /> });
export const PLANOS_ABERTURA = P;

// ---------- os capítulos 0–1 no tempo do filme ----------
export const FilmeAbertura: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,12,6,.4) 100%)" }} />
      {atual.tela?.(t)}
      <Letreiro t={t} />
    </AbsoluteFill>
  );
};
