// ECL1 «Pompeya, la última semana» · blocos 5 «Los últimos días» e 6 «La última tarde», JÁ NO TEMPO DO FILME (294,08–456,2 s):
// entram só no EdtEcl1Filme1a6 (filme1a6.tsx), sem título, sem legenda própria e sem preto no meio. Pedido: H/MONTADOR-cap45.md;
// entrega: H/MONTAGEM-cap45.md. Visual realista dos blocos 2–4: clipes Kling (public/edt/ecl1/cap45/e5-k1…, e6-k1…k6) + fotos
// fatiadas e animadas aqui (cap45/prof, prof-cap45.json) + reaproveitamento (real/r02-plinio, c1-07/08/09/12, b3-01, o manuscrito
// Vat. lat. 1777). O motor da foto e os efeitos de ambiente são CÓPIA do cap3.tsx (que não muda), com a pasta de cada foto pelo prefixo.
// Junção 5→6 (sol → Vesúvio → a mãe aponta) mora aqui; a 4→5 (chama da taberna → chama de Plínio) mora no filme1a6.tsx.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, camAt } from "../../ponzi/motor";
import type { Key } from "../../ponzi/motor";
import { lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, Escrito, FELL, Nome, RISCO, Vira } from "./filme";
import type { Fila, Frase } from "./filme";
import { BordaEntra, VeuSai, entra, sai } from "./filme1a4";
import type { Junta } from "./filme1a4";
import P1 from "./prof-cap1.json";
import P2 from "./prof-cap2.json";
import P3 from "./prof-cap3.json";
import P45 from "./prof-cap45.json";

const W = 1920, H = 1080;
export const FIM45 = 456.2; // 13686 quadros (voz até 454,95)
const dir = (n: string) => `edt/ecl1/${n.startsWith("c1-") ? "cap1" : n.startsWith("b3-") ? "cap2" : n.startsWith("d4-") ? "cap3" : n.startsWith("e7-") || n.startsWith("e8-") ? "cap78" : n.startsWith("e10-") || n.startsWith("e11-") ? "cap911" : "cap45"}/`;

// ---------- câmera da foto (igual ao cap3) ----------
export type Cam3 = { x: number; y: number; z: number };
export const PXF = 1400 / 1024;
export const proj = (c: Cam3, px: number, py: number, d: number) => {
  const s = 10 / (d - c.z);
  return { x: 960 + ((px - 768) * PXF * d / 10 - c.x) * s, y: 540 + ((py - 512) * PXF * d / 10 - c.y) * s, k: d / (d - c.z) };
};
export const kc = (t: number, x: number, y: number, z: number, e: Key[5] = "io"): Key => [t, x, y, z, 0, e];
export const camDe = (keys: Key[], t: number): Cam3 => { const k = camAt(keys, t); return { x: k[1], y: k[2], z: k[3] }; };
export const DS = { ...P1, ...P2, ...P3, ...P45 } as Record<string, number[]>;
// o ponto (cx, cy) da foto no centro, escala k na fatia P (cobre o quadro se cx ∈ [702/k, 1536 − 702/k] e cy ∈ [395/k, 1024 − 395/k])
export const kp = (t: number, cx: number, cy: number, k: number, P: number, e: Key[5] = "io"): Key =>
  kc(t, (cx - 768) * PXF * P / 10, (cy - 512) * PXF * P / 10, P * (1 - 1 / k), e);

export const ru = (t: number, s: number) => 0.45 * Math.sin(t * 9.3 + s) + 0.3 * Math.sin(t * 23.1 + s * 1.7) + 0.25 * Math.sin(t * 41.7 + s * 2.9);
export const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
export const sst = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const nublado = (t: number, a: number, b: number, s: number) => sst((t - a) / s) * (1 - sst((t - b) / s));

// ---------- efeitos de ambiente (cópia do cap3) ----------
export type Fx = { d: number; r: (t: number, c: Cam3) => React.ReactNode };
export const luz = (px: number, py: number, d: number, r: number, cor: string, o: number, a: number, s = 0): Fx => ({ d, r: (t, c) => {
  const p = proj(c, px, py, d), R = r * PXF * p.k, q = clamp(o + a * ru(t, s));
  return <div style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", opacity: q,
    background: `radial-gradient(circle, ${cor} 0%, rgba(0,0,0,0) 68%)` }} />;
} });
// chama viva / água que brilha / folhas: recorte da foto deformado por turbulência que muda a cada quadro
export const chama = (foto: string, id: string, px: number, py: number, rw: number, rh: number, d: number, forca = 7, vel = 1): Fx => ({ d: d - 0.001, r: (t, c) => {
  const p = proj(c, px, py, d), sc = PXF * p.k, w = rw * sc, h = rh * sc, u = t * vel;
  const f1 = 0.022 + 0.005 * Math.sin(u * 3.3), f2 = 0.05 + 0.012 * Math.sin(u * 5.1 + 1.3);
  return (
    <React.Fragment>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency={`${f1.toFixed(4)} ${f2.toFixed(4)}`} numOctaves={2} seed={4} />
          <feDisplacementMap in="SourceGraphic" scale={(forca * sc).toFixed(2)} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div style={{ position: "absolute", left: p.x - w / 2, top: p.y - h / 2, width: w, height: h, overflow: "hidden", filter: `url(#${id})`,
        WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 55%, #000 45%, rgba(0,0,0,0) 100%)", maskImage: "radial-gradient(ellipse 50% 50% at 50% 55%, #000 45%, rgba(0,0,0,0) 100%)" }}>
        <Img src={staticFile(`${dir(foto)}${foto}.jpg`)} maxRetries={10}
          style={{ position: "absolute", left: -(px - rw / 2) * sc, top: -(py - rh / 2) * sc, width: 1536 * sc, height: 1024 * sc, filter: `brightness(${1 + 0.08 * ru(t, 7)})` }} />
      </div>
    </React.Fragment>
  );
} });
export const fumo = (px: number, py: number, d: number, alto: number, larg: number, o: number, s: number, cor = "236,232,226", per = 5.5): Fx => ({ d, r: (t, c) => {
  const p0 = proj(c, px, py, d), sc = PXF * p0.k;
  return (
    <React.Fragment>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const f = (((t + s * 1.37) / per + i / 7) % 1 + 1) % 1, R = (larg * (0.35 + 0.9 * f)) * sc;
        const x = p0.x + (Math.sin(f * 3.2 + s + i) * larg * 0.35 + f * larg * 0.6) * sc, y = p0.y - f * alto * sc;
        return <div key={i} style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", filter: `blur(${R * 0.35}px)`,
          opacity: o * Math.sin(Math.PI * f) * (0.7 + 0.3 * r01(i, s)), background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />;
      })}
    </React.Fragment>
  );
} });
export const nevoa = (px: number, py: number, d: number, lw: number, lh: number, v: number, o: number, s: number, cor = "226,226,230"): Fx => ({ d, r: (t, c) => {
  const p = proj(c, px + v * t, py, d), sc = PXF * p.k, w = lw * sc, h = lh * sc;
  return <div style={{ position: "absolute", left: p.x - w / 2, top: p.y - h / 2, width: w, height: h, filter: `blur(${h * 0.18}px)`,
    opacity: o * (0.85 + 0.15 * Math.sin(t * 0.7 + s)), background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${cor},.85), rgba(${cor},0) 72%)` }} />;
} });
export const poeira = (x0: number, y0: number, x1: number, y1: number, d: number, n: number, s: number, cor = "255,236,200", o = 0.9): Fx => ({ d, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: n }, (_, i) => {
      const bx = x0 + r01(i, s) * (x1 - x0) + Math.sin(t * 0.35 + i) * 18, by = y0 + ((r01(i, s + 1) * (y1 - y0) + t * (6 + 10 * r01(i, s + 2))) % (y1 - y0));
      const p = proj(c, bx, by, d), R = (1.6 + 2.6 * r01(i, s + 3)) * p.k;
      return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
        opacity: o * (0.25 + 0.75 * Math.abs(Math.sin(t * (0.6 + r01(i, s + 4)) + i))), background: `radial-gradient(circle, rgba(${cor},1), rgba(${cor},0) 70%)` }} />;
    })}
  </React.Fragment>
) });
const sombra = (nome: string, fat: number[], x0: number, y0: number, t0: number, v: number, lw: number, lh: number, o: number, dp?: number): Fx[] =>
  fat.map((i) => ({ d: DS[nome][i] - 0.0005, r: (t, c) => {
    const d = dp ?? DS[nome][i], q = proj(c, 768, 512, d), bw = 2100 * q.k, bh = 1400 * q.k, bl = q.x - bw / 2, bt = q.y - bh / 2;
    const url = `url(${staticFile(`${dir(nome)}prof/${nome}-p${i}.png`)})`;
    const blobs: [number, number, number, number][] = [[0, 0, 1, 1], [-0.42, 0.12, 0.6, 0.7], [0.38, -0.1, 0.55, 0.6]];
    return (
      <div style={{ position: "absolute", left: bl, top: bt, width: bw, height: bh, WebkitMaskImage: url, maskImage: url, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}>
        {blobs.map(([dx, dy, sw, sh], j) => {
          const p = proj(c, x0 + v * (t - t0) + dx * lw, y0 + dy * lh, d), w = lw * sw * PXF * p.k, h = lh * sh * PXF * p.k;
          return <div key={j} style={{ position: "absolute", left: p.x - bl - w / 2, top: p.y - bt - h / 2, width: w, height: h, opacity: o,
            background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(14,18,30,.9) 40%, rgba(14,18,30,0) 100%)" }} />;
        })}
      </div>
    );
  } }));
const passaros = (n: number, x0: number, y0: number, t0: number, d: number, vx: number, vy: number, tam: number, s: number, hz = 3.2, cor = "30,28,28", o = 0.85): Fx => ({ d, r: (t, c) => (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
    {Array.from({ length: n }, (_, i) => {
      const u = t - t0, bx = x0 + (r01(i, s) - 0.5) * 260 + vx * u * (0.88 + 0.24 * r01(i, s + 1)), by = y0 + (r01(i, s + 2) - 0.5) * 110 + vy * u + 10 * Math.sin(u * 1.4 + i * 2);
      const p = proj(c, bx, by, d), L = tam * (0.75 + 0.5 * r01(i, s + 3)) * PXF * p.k;
      const plana = 0.35 + 0.65 * sst(Math.abs(Math.sin(u * 0.8 + i * 1.7)) * 1.6), a = Math.sin(2 * Math.PI * hz * (0.9 + 0.2 * r01(i, s + 4)) * u + i * 2.1) * plana;
      const wy = L * 0.5 * a;
      return <path key={i} d={`M ${p.x - L} ${p.y + wy} Q ${p.x - L * 0.45} ${p.y - L * 0.22 + wy * 0.35} ${p.x} ${p.y} Q ${p.x + L * 0.45} ${p.y - L * 0.22 + wy * 0.35} ${p.x + L} ${p.y + wy}`}
        fill="none" stroke={`rgb(${cor})`} strokeWidth={Math.max(1.2, L * 0.2)} strokeLinecap="round" strokeLinejoin="round" />;
    })}
  </svg>
) });
export const mancha = (x0: number, y0: number, x1: number, y1: number, d: number, s: (t: number) => number, ganho: number, cor = "255,230,186"): Fx => ({ d, r: (t, c) => {
  const a = proj(c, x0, y0, d), b = proj(c, x1, y1, d), v = s(t) * ganho, w = b.x - a.x, h = b.y - a.y;
  if (Math.abs(v) < 0.004) return null;
  const tinta = v > 0 ? cor : "16,20,30";
  return <div style={{ position: "absolute", left: a.x, top: a.y, width: w, height: h, filter: `blur(${Math.min(w, h) * 0.12}px)`,
    mixBlendMode: v > 0 ? "screen" : "normal", opacity: clamp(Math.abs(v)), background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${tinta},1) 35%, rgba(${tinta},0) 100%)` }} />;
} });
export const feixe = (x0: number, y0: number, d: number, L: number, larg: number, ang0: number, dang: number, t0: number, cor: string, o: number): Fx => ({ d, r: (t, c) => {
  const p = proj(c, x0, y0, d), sc = PXF * p.k, ang = ang0 + dang * (t - t0), pulso = 0.82 + 0.18 * Math.sin(t * 1.9) * Math.sin(t * 0.7 + 1);
  return <div style={{ position: "absolute", left: p.x, top: p.y - (larg * sc) / 2, width: L * sc, height: larg * sc, transformOrigin: "0% 50%", transform: `rotate(${ang.toFixed(2)}deg)`,
    mixBlendMode: "screen", filter: `blur(${(larg * sc * 0.22).toFixed(1)}px)`, opacity: o * pulso,
    background: `linear-gradient(90deg, rgba(${cor},.95), rgba(${cor},.4) 55%, rgba(${cor},0))` }} />;
} });

// ---------- efeitos novos dos blocos 5–6 ----------
// pedra-pomes caindo numa caixa (px da foto): pedrinhas cinza-claras com rastro, vento inclina (vx); a densidade sobe de t0 a t0 + 1,2 s
export const pomes = (x0: number, y0: number, x1: number, y1: number, d: number, n: number, s: number, t0: number, v = 700, vx = 60, tam = 6.5, cor = "150,140,126"): Fx => ({ d, r: (t, c) => {
  const m = Math.round(n * sst((t - t0) / 1.2));
  return (
    <React.Fragment>
      {Array.from({ length: m }, (_, i) => {
        const vi = v * (0.75 + 0.5 * r01(i, s + 2)), alto = y1 - y0, f = ((r01(i, s + 1) * alto + (t - t0) * vi) % alto + alto) % alto;
        const p = proj(c, x0 + r01(i, s) * (x1 - x0) + vx * (f / vi), y0 + f, d), R = tam * (0.6 + 0.9 * r01(i, s + 3)) * PXF * p.k;
        return <div key={i} style={{ position: "absolute", left: p.x - R / 2, top: p.y - R * 1.6, width: R, height: R * 3.2, borderRadius: R / 2,
          transform: `rotate(${(-Math.atan2(vx, vi) * 180 / Math.PI).toFixed(1)}deg)`, opacity: 0.55 + 0.4 * r01(i, s + 4),
          background: `linear-gradient(180deg, rgba(${cor},0), rgba(${cor},.95) 70%)` }} />;
      })}
    </React.Fragment>
  );
} });
// a sombra do gnomo que anda no mostrador (e6/e5-13-reloj-sol): mostrador = elipse centro (770, 565), raios 340 × 90 na foto. A sombra
// pintada na foto (≈ 78°) fica coberta por um véu da cor da pedra; a nova sai da base (762, 552) no ângulo ang(t) (90° = para a câmera)
const RS = { bx: 762, by: 552, cx: 770, cy: 565, rx: 340, ry: 90 };
const sombraSol = (d: number, ang: (t: number) => number, marca?: number): Fx => ({ d: d - 0.001, r: (t, c) => {
  const pt = (x: number, y: number) => { const p = proj(c, x, y, d); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; };
  const a = (ang(t) * Math.PI) / 180, L = 300, tx = RS.bx + Math.cos(a) * L, ty = RS.by + Math.sin(a) * L * (RS.ry / RS.rx) + 6;
  const nx = -Math.sin(a) * 26, ny = Math.cos(a) * 26 * (RS.ry / RS.rx);
  const am = marca === undefined ? 0 : (marca * Math.PI) / 180, mp = proj(c, RS.cx + Math.cos(am) * (RS.rx - 48), RS.cy + Math.sin(am) * (RS.ry - 14), d);
  return (
    <React.Fragment>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <filter id="sol-b"><feGaussianBlur stdDeviation={5} /></filter>
        <filter id="sol-c"><feGaussianBlur stdDeviation={14} /></filter>
        <polygon points={[pt(712, 553), pt(800, 553), pt(812, 648), pt(770, 660), pt(718, 600)].join(" ")} fill="rgba(206,196,176,.8)" filter="url(#sol-c)" />
        <polygon points={[pt(RS.bx - nx, RS.by - ny), pt(RS.bx + nx, RS.by + ny), pt(tx + nx * 0.25, ty + ny * 0.25), pt(tx - nx * 0.25, ty - ny * 0.25)].join(" ")}
          fill="rgba(52,40,28,.62)" filter="url(#sol-b)" style={{ mixBlendMode: "multiply" }} />
      </svg>
      {marca === undefined ? null : (
        <div style={{ position: "absolute", left: mp.x - 60, top: mp.y - 26 * mp.k, width: 120, textAlign: "center", fontFamily: CINZEL, fontWeight: 900,
          fontSize: 48 * mp.k, color: "rgba(58,40,24,.9)", textShadow: "0 1px 0 rgba(255,240,214,.5)", transform: `scaleY(0.62)`, opacity: clamp((t - 394.2) / 0.4) }}>VII</div>
      )}
    </React.Fragment>
  );
} });

// ---------- a foto fatiada (igual ao cap3) ----------
export type FotoP = { nome: string; cam: Key[]; fx?: Fx[]; luzCena?: (t: number) => number; tom?: string; plano?: number; inteira?: boolean };
export const Foto: React.FC<FotoP & { t: number }> = ({ nome, cam, fx = [], luzCena, tom, plano, inteira, t }) => {
  const c = camDe(cam, t), ds = inteira ? [plano!] : DS[nome];
  const itens: { d: number; n: React.ReactNode }[] = ds.map((d, i) => {
    const p = proj(c, 768, 512, plano ?? d), w = 2100 * p.k, h = 1400 * p.k;
    return { d, n: <Img key={`f${i}`} src={staticFile(inteira ? `${dir(nome)}${nome}.jpg` : `${dir(nome)}prof/${nome}-p${i}.png`)} maxRetries={10}
      style={{ position: "absolute", left: p.x - w / 2, top: p.y - h / 2, width: w, height: h }} /> };
  });
  fx.forEach((f, i) => itens.push({ d: f.d, n: <React.Fragment key={`x${i}`}>{f.r(t, c)}</React.Fragment> }));
  itens.sort((a, b) => b.d - a.d);
  const b = luzCena ? luzCena(t) : 1;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000", filter: [b !== 1 ? `brightness(${b.toFixed(3)})` : "", tom ?? ""].join(" ").trim() || undefined }}>
      {itens.map((x) => x.n)}
    </AbsoluteFill>
  );
};
export const Clip: React.FC<{ src: string; a: number; b: number; de?: number; vel?: number; filtro?: string; estilo?: React.CSSProperties }> =
  ({ src, a, b, de = 0, vel = 1, filtro, estilo }) => (
    <Sequence from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)} layout="none">
      <OffthreadVideo src={staticFile(`edt/ecl1/${src}.mp4`)} trimBefore={Math.round(de * FPS)} playbackRate={vel} muted
        style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: filtro, ...estilo }} />
    </Sequence>
  );

// ---------- peças de tela ----------
export const nome = (t: number, nm: string, sub: string | undefined, from: number, cx: number, cy: number, to?: number, h = 150) =>
  t >= from && (to === undefined || t < to) ? (
    <div style={{ position: "absolute", left: cx - 600, top: cy - h / 2 }}><Nome w={1200} h={h} nome={nm} sub={sub} from={from} to={to} /></div>
  ) : null;
const Preso: React.FC<{ c: Cam3; px: number; py: number; d: number; w: number; h: number; children: React.ReactNode }> = ({ c, px, py, d, w, h, children }) => {
  const p = proj(c, px, py, d);
  return <div style={{ position: "absolute", left: p.x - w / 2, top: p.y - h / 2, width: w, height: h, transform: `scale(${p.k.toFixed(4)})` }}>{children}</div>;
};
const Reboco: React.FC<{ w: number; h: number; from: number; t: number; cor?: string; children: React.ReactNode }> = ({ w, h, from, t, cor, children }) => {
  const p = outC((t - from) / 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: p, transform: `translateY(${(1 - p) * 30}px) rotate(-1.5deg)`,
      background: cor ?? "radial-gradient(ellipse at 40% 35%, #e9e1d2, #cfc3ae 75%, #b9ab93)", boxShadow: "0 18px 40px rgba(0,0,0,.65), inset 0 0 40px rgba(90,70,50,.35)",
      border: "3px solid rgba(70,52,36,.55)" }}>{children}</div>
  );
};
// fundo: uma imagem cobrindo o quadro, borrada e escura, com aproximação lenta (src = caminho em public sem .jpg)
export const Borrado: React.FC<{ src: string; t: number; a: number; b: number; s0: number; s1: number; ox?: number; oy?: number; luz?: number; blur?: number; ar?: number }> =
  ({ src, t, a, b, s0, s1, ox = 0, oy = 0, luz = 0.42, blur = 12, ar = 1.5 }) => {
    const s = s0 + (s1 - s0) * lin(t, a, b), w = 1920 * s, h = (1920 / ar) * s;
    return <Img src={staticFile(`${src}.jpg`)} maxRetries={10} style={{ position: "absolute", left: (W - w) / 2 + ox, top: (H - h) / 2 + oy, width: w, height: h,
      filter: `blur(${blur}px) brightness(${luz}) saturate(0.85)` }} />;
  };
export const COURIER = "'Courier New', Courier, monospace";
// cartão de prova (o desenho dos cartões da abertura, maior, no centro): papel com fita, a imagem e o selo embaixo
export const Prova: React.FC<{ t: number; a: number; b: number; src: string; w: number; titulo: string; sub?: string; x: number; y: number }> = ({ t, a, b, src, w, titulo, sub, x, y }) => {
  if (t < a || t >= b) return null;
  const e = outC((t - a) / 0.35), s = lin(t, b - 0.3, b), rot = -1.6 + 0.5 * Math.sin((t - a) * 1.2);
  const fita: React.CSSProperties = { position: "absolute", top: -16, width: 120, height: 34, background: "rgba(236,222,180,.78)", boxShadow: "0 1px 3px rgba(0,0,0,.25)" };
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: 1 - s, transform: `translateY(${(1 - e) * 60}px) rotate(${rot}deg) scale(${0.94 + 0.06 * e + 0.03 * lin(t, a, b)})`, transformOrigin: "50% 40%" }}>
      <div style={{ background: "#f3eee2", padding: "20px 20px 16px", boxShadow: "0 20px 44px rgba(0,0,0,.6)", position: "relative", opacity: e }}>
        <div style={{ ...fita, left: -26, transform: "rotate(-28deg)" }} /><div style={{ ...fita, right: -26, transform: "rotate(28deg)" }} />
        <Img src={staticFile(`edt/ecl1/arquivo/${src}.jpg`)} maxRetries={10} style={{ width: w, display: "block", filter: "contrast(1.06) sepia(.12)" }} />
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 44, color: "#2a2018", marginTop: 12, letterSpacing: 1, whiteSpace: "nowrap" }}>{titulo}</div>
        {sub ? <div style={{ fontFamily: COURIER, fontSize: 34, color: "#4a3d30", marginTop: 4, whiteSpace: "nowrap" }}>{sub}</div> : null}
      </div>
    </div>
  );
};
// etiqueta de papel presa a um objeto da foto (as coisas de outono)
const Etiqueta: React.FC<{ t: number; from: number; txt: string }> = ({ t, from, txt }) => {
  const e = outC((t - from) / 0.22);
  if (t < from) return null;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#f3eee2", padding: "8px 18px 6px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: 44,
        color: "#2a2018", whiteSpace: "nowrap", opacity: e, transform: `translateY(${(1 - e) * -26}px) rotate(-2deg) scale(${1.15 - 0.15 * e})` }}>{txt}</div>
    </div>
  );
};

// ---------- planos ----------
// F = foto fatiada; V = clipe; fade = dissolução de entrada; ate = fica visível até (junção); estilo/veu = a junção 5→6
export type Plano = { id: string; a: number; b: number; fade?: number; ate?: number; fundo: (t: number) => React.ReactNode; tela?: (t: number) => React.ReactNode;
  fotoCam?: Key[]; foto?: string; plano?: number; inteira?: boolean; estilo?: (t: number) => React.CSSProperties; veu?: (t: number) => React.ReactNode };
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, inteira: f.inteira, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const V = (id: string, a: number, b: number, src: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={src} a={a} b={b} de={de} vel={vel} />, ...extra });
export const ds = (n: string, i: number) => DS[n][i];
export const fogo = (t: number, k = 0.07) => 1 + k * ru(t, 3) + 0.02 * Math.sin(t * 2.1);

// ======================= BLOCO 5 · «Los últimos días» (294,08–384,5) =======================
// 1 · 293,5–300,25 · «“Poco temidos…” Así lo escribió el testigo del principio»: Plínio adulto escreve (o clipe da abertura, 0,74×);
// abre da chama da lamparina dele (junção 4→5, filme1a6.tsx)
V("5.1", 293.5, 300.25, "real/r02-plinio", 0, 0.74);
// 2 · 300,25–305,2 · «Se llamaba Plinio, y tenía diecisiete años»: ele aos 17, no terraço de Miseno; sem paralaxe (gente na frente),
// empurrão lento; «PLINIO · 17 AÑOS» sobre o mar, à direita dele. Vida: o mar brilha, gaivotas, sombra de nuvem, folhas
{
  const n = "e5-02-plinio-joven", q = ds(n, 2);
  F("5.2", 300.25, 305.2, { nome: n, plano: q, cam: [kp(300.25, 800, 470, 1.04, q), kp(305.3, 760, 440, 1.14, q, "l")],
    luzCena: (t) => 1 - 0.1 * nublado(t, 301.4, 303.2, 0.6),
    fx: [chama(n, "mar52", 1260, 470, 560, 300, q, 6, 0.6), chama(n, "mar52b", 1250, 300, 520, 130, q, 4, 0.5), chama(n, "folha52", 120, 160, 240, 300, q, 5),
      passaros(4, 1250, 160, 299.8, q - 0.5, -60, 2, 10, 501, 3.2, "236,236,236"), passaros(3, 900, 120, 300.6, q - 0.5, 70, -3, 8, 503, 3.4, "236,236,236"),
      poeira(300, 200, 1100, 900, q, 30, 505, "255,240,214", 0.6)] },
    { tela: (t) => nome(t, "PLINIO · 17 AÑOS", "EL TESTIGO", 300.7, 1400, 640, 305.1, 175) });
}
// 3 · 305,2–307,8 · «Vivía al otro lado de la bahía, en Miseno…»: o porto da frota; lateral com paralaxe (ninguém perto).
// Vida: a água brilha, gaivotas, sombra de nuvem que atravessa o porto, bruma no mar
{
  const n = "e5-03-miseno";
  F("5.3", 305.2, 307.8, { nome: n, cam: [kc(305.2, -26, 4, 0), kc(307.9, 26, -8, 0.55, "l")],
    fx: [chama(n, "agua53", 760, 640, 980, 360, ds(n, 2), 6, 0.6), chama(n, "agua53b", 1100, 420, 700, 160, ds(n, 1), 4, 0.5),
      ...sombra(n, [1, 2, 3], -400, 560, 305.2, 360, 800, 600, 0.4),
      passaros(5, 300, 200, 304.6, ds(n, 1), 120, -6, 12, 531, 3.3, "240,240,240"), nevoa(900, 330, ds(n, 1), 900, 120, 30, 0.18, 3)] });
}
// 4 · 307,8–312,4 · «El tío también se llamaba Plinio, y era el almirante…»: o almirante na biblioteca; enquadrado SEM a janela
// (lá fora o Vesúvio já fuma: borda direita ≤ x 970 da foto); sem paralaxe; nome à esquerda, sobre as estantes. Vida: poeira na luz
// da janela, a luz muda com nuvem lá fora, a chama do candelabro (fora do quadro) não entra
{
  const n = "e5-04-almirante", q = ds(n, 2);
  F("5.4", 307.8, 312.4, { nome: n, plano: q, cam: [kp(307.8, 530, 330, 1.6, q), kp(312.5, 515, 318, 1.72, q, "l")],
    luzCena: (t) => 1 - 0.12 * nublado(t, 309.0, 310.8, 0.6),
    fx: [poeira(500, 90, 980, 700, q, 50, 541, "255,236,200", 0.85), mancha(640, 120, 980, 620, q, (t) => 0.3 - 0.3 * nublado(t, 309.0, 310.8, 0.6), 1),
      feixe(960, 160, q, 520, 260, 160, -1.5, 307.8, "255,236,206", 0.2)] },
    { tela: (t) => nome(t, "PLINIO EL VIEJO", "ALMIRANTE", 308.25, 500, 300, 312.3, 175) });
}
// 5 · 312,4–317,35 · «Décadas después, contó esos días en dos cartas al historiador Tácito»: Plínio adulto (o meio do clipe, lento,
// desfocado) e o manuscrito real no centro, o selo da abertura «MANUSCRITO REAL · SIGLO XIV»
P.push({ id: "5.5", a: 312.4, b: 317.35, fundo: (t) => { const k = lin(t, 312.4, 312.9); return <Clip src="real/r02-plinio" a={312.4} b={317.35} de={2.0} vel={0.5} filtro={`blur(${9 * k}px) brightness(${1 - 0.5 * k})`} />; },
  tela: (t) => <Prova t={t} a={312.6} b={317.35} src="plinio-vat-lat-1777" w={620} titulo="MANUSCRITO REAL · SIGLO XIV" sub="Vat. lat. 1777 · Cartas de Plinio" x={580} y={70} /> });
// 6 · 317,35–322,94 · «…lo que vino: la tarde, la noche y la mañana»: o mapa da baía por código (Miseno, Vesúvio, Herculano, Pompeia,
// Estábia) e os três marcos TARDE · NOCHE · MAÑANA acendendo com a voz
P.push({ id: "5.6", a: 317.35, b: 322.94, fundo: (t) => <Mapa t={t} a={317.35} b={322.94} marcos={[320.53, 321.33, 321.85]} /> });
// 7 · 322,94–327,12 · «En Pompeya, a la vista del Vesubio, la vida seguía»: o fórum com o Vesúvio ao fundo; a câmera desce do monte
// para a praça (paralaxe). Vida: sombra de nuvem, pássaros, poeira e bruma de obra
{
  const n = "c1-09-andamios", q = ds(n, 2);
  F("5.7", 322.94, 327.12, { nome: n, cam: [kc(322.94, 2, -26, 0.75), kc(327.2, 8, 20, 0.25, "io")],
    luzCena: (t) => 1 - 0.1 * nublado(t, 324.2, 325.8, 0.6),
    fx: [...sombra(n, [1, 2, 3], -600, 600, 322.94, 380, 800, 600, 0.42), passaros(5, 700, 150, 322.4, ds(n, 0) - 1, 90, -4, 12, 571, 3.3),
      poeira(300, 500, 1500, 1000, ds(n, 2) - 0.3, 50, 572, "255,236,200", 0.7), nevoa(700, 880, ds(n, 3), 900, 140, 40, 0.18, 4, "236,220,196")] });
}
// 8 · 327,12–330,55 · «Los baños de Julia seguían abiertos al público»: os banhos; a câmera recua da água (no bloco 2 ela avançava).
// Vida: a água do canal brilha, pássaros, sombra de nuvem
{
  const n = "c1-12-banos", q = ds(n, 2);
  F("5.8", 327.12, 330.55, { nome: n, cam: [kc(327.12, -10, 12, 0.8), kc(330.6, 8, -6, 0.1, "o")],
    fx: [chama(n, "agua58", 540, 820, 700, 360, ds(n, 3), 7, 0.7), chama(n, "agua58b", 380, 600, 420, 200, ds(n, 2), 5, 0.6),
      ...sombra(n, [1, 2, 3], -500, 500, 327.12, 340, 760, 600, 0.38), passaros(4, 400, 120, 326.8, ds(n, 0) - 1, 80, -3, 10, 581, 3.4)] });
}
// 9 · 330,55–333,95 · «En la casa de Cecilio seguían guardados sus recibos»: o escritório vazio; empurrão para a mesa com paralaxe.
// Vida: o feixe de sol, poeira nele
{
  const n = "c1-08-silla";
  F("5.9", 330.55, 333.95, { nome: n, cam: [kc(330.55, -8, 2, 0.05), kc(334.0, 12, 10, 0.8, "l")],
    fx: [feixe(40, 120, ds(n, 2), 1300, 420, 28, 1.2, 330.55, "255,236,200", 0.22), poeira(200, 200, 1300, 900, ds(n, 2) - 0.2, 60, 591, "255,236,200", 0.9)] });
}
// 10 · 333,95–337,15 · «los que se cortan en el año del primer aviso»: as tabuinhas de perto; lateral para a esquerda (no bloco 2 era
// empurrão). Vida: a chama da lamparina, a luz pulsando
{
  const n = "c1-07-tablillas", q = ds(n, 2);
  F("5.10", 333.95, 337.15, { nome: n, plano: q, cam: [kp(333.95, 900, 520, 1.2, q), kp(337.2, 700, 500, 1.24, q, "l")], luzCena: (t) => fogo(t, 0.08),
    fx: [luz(240, 110, q, 380, "rgba(255,170,80,.6)", 0.4, 0.25, 3), chama(n, "lamp510", 236, 112, 60, 110, q, 5), fumo(236, 60, q, 160, 14, 0.18, 5, "200,190,180", 3.4)] });
}
// 11 · 337,15–342,94 · «ese aviso ya era parte del paisaje: edificios que seguían en obra»: o fórum de perto, o guindaste e os
// andaimes; avanço com paralaxe (outro enquadramento do plano 7). Vida: bruma de obra, poeira, pássaros
{
  const n = "c1-09-andamios", q = ds(n, 2);
  F("5.11", 337.15, 342.94, { nome: n, plano: q, cam: [kp(337.15, 560, 560, 1.3, q), kp(343.0, 640, 600, 1.5, q, "l")],
    fx: [poeira(200, 400, 1200, 1000, ds(n, 2) - 0.3, 60, 5111, "255,236,200", 0.85), nevoa(600, 900, ds(n, 3), 900, 160, 50, 0.22, 7, "236,220,196"),
      fumo(700, 840, ds(n, 2), 200, 40, 0.18, 3, "230,220,200", 4.0), passaros(3, 500, 160, 336.8, ds(n, 0) - 1, 70, -2, 10, 5113, 3.4)] });
}
// 12 · 342,94–353,1 · «¿Y qué días eran esos? Plinio dejó escrita la fecha…»: o manuscrito de fundo, perto e escuro; o latim «NONUM KAL.
// SEPTEMBRES» se escreve num papel e vira «24 DE AGOSTO»; em «copias medievales», o cartão do manuscrito
{
  const filas: Fila[] = [{ la: "NONUM KAL. SEPTEMBRES", es: "24 DE AGOSTO", w: [345.35, 346.15], v: 347.26, hl: 348.06 }];
  P.push({ id: "5.12", a: 342.94, b: 353.1, fundo: (t) => <Borrado src="edt/ecl1/arquivo/plinio-vat-lat-1777" t={t} a={342.94} b={353.1} s0={1.35} s1={1.6} luz={0.5} blur={4} ar={1.816} />,
    tela: (t) => t < 349.05 ? (t < 345.2 ? null : (
      <div style={{ position: "absolute", left: 400, top: 250 }}>
        <Reboco w={1120} h={330} from={345.2} t={t} cor="radial-gradient(ellipse at 40% 35%, #f1e6cc, #dccba6 75%, #c8b48c)">
          <Escrito w={1120} h={330} filas={filas} y0={0.36} lh={0.2} fs={0.2} esK={0.98} la={{ fontFamily: FELL, color: "#2a1a0c" }} fonte="TEXTO REAL · PLINIO, CARTAS 6.16" fy={0.76}
            fonteSt={{ color: "#3e3026", fontSize: 40 }} />
        </Reboco>
      </div>
    )) : <Prova t={t} a={349.08} b={353.1} src="plinio-vat-lat-1777" w={560} titulo="MANUSCRITO REAL · SIGLO XIV" sub="Vat. lat. 1777" x={640} y={80} /> });
}
// 13 · 353,1–362,99 · «…cosas de otra estación: granadas, castañas, braseros, jarras de vino ya selladas. Y víctimas con ropa de lana»:
// a mesa de outono; lateral lenta da esquerda para a direita, acompanhando as palavras, que entram presas a cada coisa. Vida: o braseiro
// arde (chama, fagulha de luz, fumaça), a vela tremula
{
  const n = "e5-10-otono", q = ds(n, 2);
  const et = (px: number, py: number, from: number, txt: string, w: number) => (c: Cam3, t: number) =>
    <Preso key={txt} c={c} px={px} py={py} d={q} w={w} h={90}><Etiqueta t={t} from={from} txt={txt} /></Preso>;
  const ets = [et(300, 520, 356.05, "GRANADAS", 330), et(590, 420, 357.23, "CASTAÑAS", 330), et(900, 410, 357.84, "BRASEROS", 330),
    et(1010, 170, 358.96, "VINO SELLADO", 420), et(1300, 560, 362.13, "LANA", 200)];
  const cam = [kp(353.1, 670, 470, 1.08, ds(n, 3)), kp(363.0, 880, 450, 1.13, ds(n, 3), "io")];
  F("5.13", 353.1, 362.99, { nome: n, cam, luzCena: (t) => fogo(t, 0.05),
    fx: [luz(900, 520, ds(n, 2), 300, "rgba(255,150,60,.65)", 0.45, 0.25, 3), chama(n, "bras513", 900, 515, 120, 90, ds(n, 2), 6),
      fumo(900, 470, ds(n, 2), 200, 22, 0.25, 4, "220,210,200", 4.0), luz(408, 290, ds(n, 1), 160, "rgba(255,170,80,.6)", 0.35, 0.2, 5),
      chama(n, "vela513", 408, 284, 44, 70, ds(n, 1), 4), poeira(200, 100, 1400, 800, ds(n, 2) - 0.3, 34, 5131, "255,226,180", 0.6)] },
    { tela: (t) => { const c = camDe(cam, t); return <React.Fragment>{ets.map((f) => f(c, t))}</React.Fragment>; } });
}
// 14 · 362,99–366,1 · «Y en 2018, en una pared…»: corte seco para hoje (Kling), a arqueóloga ilumina a parede; carimbo «2018»
V("5.14", 362.99, 366.1, "cap45/e5-k1-excavacion-2018", 0, 0.97);
// 15 · 366,1–373,42 · «…un apunte a carbón con una fecha: diecisiete de octubre. Sin año…»: a parede de perto (a foto, escura e
// desfocada), o apunte «XVI K NOV» se risca a carvão no reboco e vira «17 DE OCTUBRE» em «diecisiete»
{
  const filas: Fila[] = [{ la: "XVI K NOV", es: "17 DE OCTUBRE", w: [366.3, 367.05], v: 368.16, hl: 368.99 }];
  P.push({ id: "5.15", a: 366.1, b: 373.42, fundo: (t) => <Borrado src="edt/ecl1/cap45/e5-k1-excavacion-2018" t={t} a={366.1} b={373.42} s0={1.25} s1={1.38} ox={-260} oy={60} luz={0.5} blur={8} />,
    tela: (t) => (
      <div style={{ position: "absolute", left: 420, top: 240 }}>
        <Reboco w={1080} h={340} from={366.15} t={t}>
          <Escrito w={1080} h={340} filas={filas} y0={0.34} lh={0.2} fs={0.24} esK={0.9} la={{ ...RISCO, color: "rgba(28,22,18,.95)" }} fonte="APUNTE REAL · POMPEYA, 2018" fy={0.76}
            fonteSt={{ color: "#3e3026", fontSize: 40 }} />
        </Reboco>
      </div>
    ) });
}
// 16 · 373,42–381,25 · «Durante siglos dijimos 24 de agosto. Hoy muchos se inclinan por octubre. No hay consenso»: o mostrador
// AGOSTO × OCTUBRE; o ponteiro sai de agosto, vai para outubro e fica balançando no meio (sem decidir)
P.push({ id: "5.16", a: 373.42, b: 381.25, fundo: (t) => (
  <AbsoluteFill style={{ background: "#120c08" }}>
    <Borrado src="edt/ecl1/cap45/e5-13-reloj-sol" t={t} a={373.42} b={381.25} s0={1.1} s1={1.2} luz={0.38} blur={14} />
    <Mostrador t={t} />
  </AbsoluteFill>
) });
// 17 · 381,25–384,85 · «Lo que Plinio sí anotó es la hora»: o relógio de sol em Miseno; a sombra do gnomo anda por código até a hora
// sétima; empurrão com paralaxe; no fim, a câmera mergulha no Vesúvio do fundo (junção 5→6)
const N17 = "e5-13-reloj-sol";
const CAM17 = [kp(381.25, 760, 520, 1.04, ds(N17, 3)), kp(383.85, 790, 470, 1.12, ds(N17, 3), "i")];
const VES17 = proj(camDe(CAM17, 383.85), 984, 186, ds(N17, 0)); // o cume do Vesúvio na tela quando o mergulho começa
export const J56: Junta = { z0: 383.85, z1: 384.85, s1: 4.2, i0: 384.35, i1: 384.9, cx: VES17.x, cy: VES17.y, cor: "236,228,214", veu: 0.9, luz: true };
{
  const n = N17;
  F("5.17", 381.25, 384.85, { nome: n, cam: CAM17,
    fx: [sombraSol(ds(n, 2), (t) => 100 - 38 * sst((t - 381.4) / 2.7)), chama(n, "mar517", 900, 300, 900, 160, ds(n, 1), 4, 0.5),
      passaros(3, 600, 140, 381.0, ds(n, 0) - 1, 60, -2, 9, 5171, 3.4, "236,236,236"), chama(n, "folha517", 1380, 380, 300, 300, ds(n, 2), 4)] },
    { ate: 384.85, estilo: (t) => sai(t, J56), veu: (t) => <VeuSai t={t} j={J56} /> });
}

// ======================= BLOCO 6 · «La última tarde» (384,5–455,2) =======================
const J56e: Junta = { ...J56, cx: 1350, cy: 120 }; // o Vesúvio no 1º quadro do clipe da mãe
// 1 · 384,35–386,87 · «Escribe Plinio, sobre su tío:»: a mãe aponta a nuvem do outro lado da baía (Kling); abre do Vesúvio
V("6.1", 384.35, 386.87, "cap45/e6-k1-madre", 0, 1, { estilo: (t) => entra(t, J56e), veu: (t) => <BordaEntra t={t} j={J56e} /> });
// 2 · 386,87–390,9 · a citação: o latim de 6.16.4 se escreve e vira espanhol frase a frase no tempo da voz, sobre a cena desfocada
{
  const la = [{ t: "Hora fere septima", w: [386.92, 387.3] as [number, number] }, { t: "mater mea indicat ei", w: [387.3, 387.7] as [number, number] },
    { t: "apparere nubem inusitata", w: [387.7, 388.1] as [number, number] }];
  const frases: Frase[] = [{ l: ["Hacia la hora séptima,", "mi madre le avisa"], a: 388.43, b: 389.48 }, { l: ["de que ha aparecido", "una nube"], a: 389.49, b: 391.0, hl: 390.63 }];
  P.push({ id: "6.2", a: 386.87, b: 390.9, fundo: (t) => <Borrado src="edt/ecl1/cap45/e6-k1-madre" t={t} a={386.87} b={390.9} s0={1.08} s1={1.16} luz={0.45} blur={10} />,
    tela: () => (
      <div style={{ position: "absolute", left: 310, top: 90 }}>
        <Vira w={1300} h={720} la={la} laSt={{ fontFamily: FELL, color: "#f4e6c8", textShadow: "0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)" }} laFs={72} sai={388.3}
          frases={frases} esFs={92} fonte="TEXTO REAL · PLINIO, CARTAS 6.16" fonteFs={46} fonteSt={{ color: "#e9d3a6", textShadow: "0 2px 10px rgba(0,0,0,.95)" }} />
      </div>
    ) });
}
// 3 · 390,9–393,74 · «…de tamaño y aspecto fuera de lo común»: a nuvem do outro lado da baía (Kling, começo)
V("6.3", 390.9, 393.74, "cap45/e6-k2-nube-bahia", 0, 1);
// 4 · 393,74–398,17 · «La hora séptima de los romanos: el comienzo de la tarde»: o relógio de sol de cima, a sombra na marca «VII»;
// sem paralaxe, empurrão lento para o mostrador (no bloco 5 era de lado, com o mar). Vida: a sombra ainda anda um pouco, folhas
{
  const n = N17, q = ds(n, 2);
  F("6.4", 393.74, 398.17, { nome: n, plano: q, cam: [kp(393.74, 790, 560, 1.4, q), kp(398.2, 800, 590, 1.62, q, "l")],
    fx: [sombraSol(q, (t) => 63 - 2 * lin(t, 393.74, 398.17), 63), chama(n, "folha64", 1380, 420, 300, 300, q, 4), poeira(400, 380, 1200, 700, q, 24, 641, "255,240,214", 0.5)] });
}
// 5 · 398,17–400,87 · «De lejos no se sabía de qué monte salía»: a mesma nuvem de longe (o resto do clipe, mais lento)
V("6.5", 398.17, 400.87, "cap45/e6-k2-nube-bahia", 2.84, 0.8);
// 6 · 400,87–403,6 · «Después se supo: era el Vesubio»: a coluna vista da rua de Pompeia (Kling)
V("6.6", 400.87, 403.6, "cap45/e6-k3-columna", 0, 1);
// 7 · 403,6–407,62 · «Plinio la compara con un pino. A ratos blanca;»: tela dividida, o pinheiro (foto, as folhas mexem) ao lado da
// coluna (o resto do clipe, lento); em «blanca» a coluna clareia
{
  const n = "e6-pino", q = ds(n, 2), cam = [kp(403.6, 732, 362, 1.12, q), kp(407.7, 732, 380, 1.22, q, "l")];
  P.push({ id: "6.7", a: 403.6, b: 407.62, foto: n, fotoCam: cam, plano: q, fundo: (t) => (
    <AbsoluteFill style={{ background: "#0c0a08" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 954, height: H, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -480, top: 0, width: W, height: H }}>
          <Foto nome={n} plano={q} cam={cam} t={t} fx={[chama(n, "copa67", 732, 260, 1000, 330, q, 6, 0.7), fumo(1224, 430, q, 260, 50, 0.4, 3, "236,232,226", 5.0),
            passaros(3, 300, 420, 403.0, q - 0.5, 60, -2, 9, 671, 3.3)]} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 966, top: 0, width: 954, height: H, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -580, top: 0, width: W, height: H, filter: `brightness(${1 + 0.25 * nublado(t, 405.85, 407.5, 0.4)})` }}>
          <Clip src="cap45/e6-k3-columna" a={403.6} b={407.62} de={2.73} vel={0.55} />
        </div>
      </div>
    </AbsoluteFill>
  ) });
}
// 8 · 407,62–415,41 · «a ratos sucia y manchada… Hoy sabemos que esa columna subió entre quince y treinta kilómetros»: a coluna
// inteira (o último quadro do clipe), empurrão lento; ela suja em manchas e depois a régua 15–30 KM sobe ao lado dela
P.push({ id: "6.8", a: 407.62, b: 415.41, fundo: (t) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "58% 40%", transform: `scale(${(1.0 + 0.08 * lin(t, 407.62, 415.45)).toFixed(4)})` }}>
      <Clip src="cap45/e6-k3-columna" a={407.62} b={415.41} de={4.9} vel={0.016} />
      <Suja t={t} />
    </div>
    <Regua t={t} />
  </AbsoluteFill>
) });
// 9 · 415,41–423,8 · «Y sobre los baños de Julia, sobre la taberna de la escalera, sobre la casa de Cecilio, empezó a caer piedra pómez
// y ceniza»: cortes rápidos, os lugares do filme com a pedra caindo por código e a luz baixando; depois o clipe da pedra
{
  const n = "c1-12-banos", q = ds(n, 2);
  F("6.9a", 415.41, 417.17, { nome: n, plano: q, cam: [kp(415.41, 700, 560, 1.12, q), kp(417.2, 720, 600, 1.2, q, "l")], luzCena: (t) => 0.8 - 0.14 * lin(t, 415.4, 417.2), tom: "saturate(0.7) sepia(0.15)",
    fx: [pomes(0, -100, 1536, 1024, ds(n, 3) - 0.1, 90, 691, 415.3, 760, 80), pomes(0, -100, 1536, 1024, ds(n, 1) - 0.1, 70, 692, 415.3, 520, 50, 3),
      chama(n, "agua69", 540, 820, 700, 360, q, 9, 1.4)] });
}
{
  const n = "b3-01-taberna", q = ds(n, 2);
  F("6.9b", 417.17, 419.13, { nome: n, plano: q, cam: [kp(417.17, 900, 560, 1.15, q), kp(419.2, 940, 560, 1.24, q, "l")], luzCena: (t) => 0.7 - 0.1 * lin(t, 417.2, 419.1), tom: "saturate(0.7) sepia(0.15)",
    fx: [pomes(1300, 80, 1536, 980, ds(n, 3) + 0.5, 60, 693, 417.0, 760, 70), poeira(700, 100, 1300, 900, ds(n, 2) - 0.2, 40, 694, "210,200,186", 0.8)] });
}
{
  const n = "c1-08-silla", q = ds(n, 2);
  F("6.9c", 419.13, 420.93, { nome: n, plano: q, cam: [kp(419.13, 820, 560, 1.15, q), kp(420.95, 860, 600, 1.25, q, "l")], luzCena: (t) => 0.64 - 0.1 * lin(t, 419.1, 420.9), tom: "saturate(0.7) sepia(0.15)",
    fx: [pomes(0, 0, 440, 640, ds(n, 1) + 0.3, 50, 695, 419.0, 700, 60), poeira(100, 100, 1300, 900, ds(n, 2) - 0.2, 50, 696, "210,200,186", 0.85)] });
}
V("6.9d", 420.93, 423.8, "cap45/e6-k4-pomez", 0, 1.05);
// 10 · 423,8–432,33 · «En Miseno, el almirante quiso ir a verla de cerca… Plinio contestó que prefería quedarse a estudiar»: o terraço,
// tio e sobrinho; a coluna sobe atrás, do outro lado da baía (por código: a foto tem o monte calmo); a câmera vai do almirante ao
// sobrinho com o livro em «Plinio contestó». Sem paralaxe. Vida: o mar brilha, a coluna cresce, gaivotas
{
  const n = "e6-terraza", q = ds(n, 2);
  F("6.10", 423.8, 432.33, { nome: n, plano: q, cam: [kp(423.8, 760, 430, 1.05, q), kp(429.3, 720, 420, 1.12, q), kp(430.4, 470, 500, 1.55, q), kp(432.4, 460, 510, 1.62, q, "l")],
    fx: [fumo(1250, 200, q, 360, 70, 0.55, 3, "190,182,172", 6.5), fumo(1262, 180, q, 300, 50, 0.45, 9, "150,142,134", 5.2), chama(n, "mar610", 1200, 470, 700, 260, q, 6, 0.6),
      passaros(4, 1000, 300, 423.4, q - 0.5, -60, 2, 9, 6101, 3.3, "236,236,236")] });
}
// 11 · 432,33–442,4 · «Entonces llegó el mensaje de una mujer: su casa estaba al pie del monte, y solo se podía huir por mar. El almirante
// cambió de plan…»: o mensageiro entrega a tabuinha; a câmera desce para a tabuinha e sobe para o rosto do almirante. Sem paralaxe.
// Vida: a coluna atrás anda, o mar brilha, poeira
{
  const n = "e6-mensaje", q = ds(n, 2);
  F("6.11", 432.33, 442.4, { nome: n, plano: q, cam: [kp(432.33, 640, 420, 1.12, q), kp(436.8, 680, 560, 1.32, q), kp(442.45, 780, 330, 1.4, q, "l")],
    fx: [fumo(1210, 230, q, 300, 60, 0.5, 5, "180,172,164", 6.0), chama(n, "mar611", 1150, 520, 500, 200, q, 5, 0.6), poeira(300, 200, 1200, 900, q, 30, 6111, "255,236,200", 0.6)] });
}
// 12 · 442,4–447,85 · «…se volvió un rescate. Zarpó con los barcos de la flota»: a frota sai (Kling, 0,92×)
V("6.12", 442.4, 447.85, "cap45/e6-k5-flota", 0, 0.92);
// 13 · 447,85–450,3 · «En Pompeya, esas fueron las horas para decidir»: o portão com gente saindo, parado (a foto = 1º quadro do clipe),
// a pedra caindo por código; a câmera recua até o enquadramento exato do clipe, e o clipe segue (14)
{
  const n = "e6-k6-se-van", q = 10;
  F("6.13", 447.85, 450.3, { nome: n, plano: q, inteira: true, cam: [kp(447.85, 760, 500, 1.06 * 1.25 / PXF, q), kp(450.3, 768, 512, 1.25 / PXF, q, "o")], luzCena: () => 0.9,
    fx: [pomes(0, -100, 1536, 1024, q - 0.1, 110, 6131, 447.6, 700, 70)] });
}
V("6.14", 450.3, 453.44, "cap45/e6-k6-se-van", 0, 0.96);
// 15 · 453,44–456,2 · «Otros se quedaron.»: a família lá dentro, quase parada; a lamparina tremula, a pedra cai na porta; a trilha cala;
// escurece depois da última palavra (o filme acaba aqui até o bloco 7 existir)
{
  const n = "e6-quedaron", q = ds(n, 2);
  F("6.15", 453.44, FIM45, { nome: n, plano: q, cam: [kp(453.44, 760, 520, 1.06, q), kp(456.3, 750, 520, 1.1, q, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [luz(804, 500, q, 320, "rgba(255,160,70,.6)", 0.4, 0.25, 3), chama(n, "lamp615", 804, 494, 50, 80, q, 5),
      pomes(1120, 300, 1300, 1000, q - 0.2, 40, 6151, 453.0, 640, 40), poeira(600, 300, 1100, 900, q - 0.1, 30, 6152, "255,226,180", 0.55)] });
}
export const PLANOS_CAP45 = P;

// ---------- o mapa da baía (por código) ----------
export const COSTA: [number, number][] = [[0, 600], [150, 610], [232, 642], [262, 596], [330, 524], [420, 476], [560, 446], [700, 404], [850, 384], [980, 424], [1082, 486],
  [1180, 580], [1262, 662], [1330, 734], [1362, 792], [1322, 842], [1200, 900], [1050, 944], [900, 984], [760, 1014], [700, 1080]];
export const LUGAR: { n: string; x: number; y: number; lx: number; ly: number; a: "start" | "end"; t: number; mar?: boolean }[] = [
  { n: "MISENO", x: 252, y: 610, lx: 236, ly: 700, a: "start", t: 317.8, mar: true }, { n: "HERCULANO", x: 1098, y: 506, lx: 1070, ly: 566, a: "end", t: 318.1, mar: true },
  { n: "POMPEYA", x: 1302, y: 700, lx: 1330, ly: 686, a: "start", t: 318.35 }, { n: "ESTABIA", x: 1318, y: 846, lx: 1348, ly: 862, a: "start", t: 318.6 },
];
// foco (bloco 7): um lugar acende (anel pulsando, nome maior) e os outros apagam; de = rota pelo mar desde outro lugar; sem marcos = sem TARDE · NOCHE · MAÑANA
export const Mapa: React.FC<{ t: number; a: number; b: number; marcos?: number[]; foco?: { n: string; t: number; de?: string } }> = ({ t, a, b, marcos, foco }) => {
  const s = 1 + 0.05 * lin(t, a, b), d = COSTA.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" "), terra = `${d} L 1920 1080 L 1920 0 L 0 0 Z`; // terra = acima e à direita da costa; o mar (a baía) fica embaixo à esquerda
  const tr = clamp((t - a - 0.1) / 1.0), ves = outC((t - a - 0.3) / 0.4), lbl: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 700, fontSize: 38, letterSpacing: 3 };
  return (
    <AbsoluteFill style={{ background: "#14222c", overflow: "hidden" }}>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "52% 55%", transform: `scale(${s.toFixed(4)})` }}>
        <defs>
          <radialGradient id="mar" cx="35%" cy="80%" r="80%"><stop offset="0" stopColor="#2f5568" /><stop offset="1" stopColor="#152b38" /></radialGradient>
          <linearGradient id="terra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9c8560" /><stop offset="1" stopColor="#b79b6c" /></linearGradient>
          <filter id="ondas"><feTurbulence type="fractalNoise" baseFrequency={`${(0.006 + 0.0006 * Math.sin(t * 0.9)).toFixed(5)} 0.03`} numOctaves={2} seed={7} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.75  0 0 0 0 0.85  0 0 0 0 0.9  0 0 0 0.9 -0.42" /></filter>
          <filter id="papel"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.5 -0.1" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#mar)" />
        <rect width={W} height={H} filter="url(#ondas)" opacity={0.35} />
        <path d={terra} fill="url(#terra)" />
        <path d={terra} filter="url(#papel)" />
        <path d={d} fill="none" stroke="#3b2a18" strokeWidth={5} strokeDasharray={4000} strokeDashoffset={4000 * (1 - tr)} />
        <g opacity={ves} transform={`translate(1236 ${404 + 10 * (1 - ves)})`}>
          <path d="M -150 70 L -40 -40 Q 0 -66 40 -40 L 150 70 Z" fill="#6f5a40" stroke="#3b2a18" strokeWidth={4} />
          <text x={0} y={-84} textAnchor="middle" style={lbl} fill="#2a1c10">VESUBIO</text>
        </g>
        {foco?.de ? (() => { const o = LUGAR.find((l) => l.n === foco.de)!, f = LUGAR.find((l) => l.n === foco.n)!, r = clamp((t - foco.t + 0.2) / 1.1);
          return <path d={`M ${o.x} ${o.y} Q ${(o.x + f.x) / 2 - 60} ${Math.max(o.y, f.y) + 260} ${f.x} ${f.y}`} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - r)}
            fill="none" stroke="#f3e6c8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />; })() : null}
        {LUGAR.map((l) => { const e = outC((t - l.t) / 0.3), f = foco?.n === l.n ? outC((t - foco.t) / 0.35) : 0, apaga = foco && foco.n !== l.n ? 0.5 : 1; return (
          <g key={l.n} opacity={e * apaga}>
            {f > 0 ? <circle cx={l.x} cy={l.y} r={(34 + 20 * Math.abs(Math.sin((t - foco!.t) * 3.2))) * f} fill="none" stroke="#ffb08a" strokeWidth={7} opacity={0.9 * f} /> : null}
            <circle cx={l.x} cy={l.y} r={11 * (0.6 + 0.4 * e) * (1 + 0.6 * f)} fill="#a8261a" stroke="#f3e6c8" strokeWidth={4} />
            <text x={l.lx} y={l.ly} textAnchor={l.a} style={f > 0 ? { ...lbl, fontSize: 38 * (1 + 0.4 * f) } : lbl} fill={l.mar ? "#f3e6c8" : "#2a1c10"}
              stroke={l.mar ? "#14222c" : "none"} strokeWidth={l.mar ? 6 : 0} paintOrder="stroke">{l.n}</text>
          </g>
        ); })}
      </svg>
      {/* TARDE · NOCHE · MAÑANA, no mar, acendendo com a voz */}
      {marcos ? <div style={{ position: "absolute", left: 120, top: 760, display: "flex", gap: 26, alignItems: "center" }}>
        {["TARDE", "NOCHE", "MAÑANA"].map((m, i) => {
          const e = outC((t - marcos[i]) / 0.25), on = t >= marcos[i];
          return (
            <React.Fragment key={m}>
              {i ? <div style={{ width: 46, height: 5, background: on ? "#f3e6c8" : "rgba(243,230,200,.3)" }} /> : null}
              <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 44, padding: "8px 18px 6px", color: on ? "#2a2018" : "rgba(243,230,200,.45)",
                background: on ? "#f3eee2" : "rgba(243,238,226,.08)", border: "3px solid rgba(243,230,200,.55)", transform: `scale(${(1 + 0.12 * Math.sin(Math.PI * clamp(e))).toFixed(3)})`,
                opacity: clamp((t - a - 1.2) / 0.4) }}>{m}</div>
            </React.Fragment>
          );
        })}
      </div> : null}
    </AbsoluteFill>
  );
};

// ---------- o mostrador AGOSTO × OCTUBRE ----------
const Mostrador: React.FC<{ t: number }> = ({ t }) => {
  const e = outC((t - 373.45) / 0.4), cx = 960, cy = 690, R = 400;
  // ângulo em graus (−180 = AGOSTO, 0 = OCTUBRE): agosto; vai para outubro em «se inclinan por octubre»; em «No hay consenso» balança no meio
  const ida = sst((t - 377.6) / 0.8), duvida = sst((t - 379.3) / 0.6);
  const ang = -158 + 118 * ida + duvida * ((-90 - (-40)) + 26 * Math.sin(2 * Math.PI * 0.55 * (t - 379.3)) * (0.75 + 0.25 * Math.sin(t * 1.3)));
  const a = (ang * Math.PI) / 180, arco = (a0: number, a1: number) => {
    const p = (g: number) => `${(cx + R * Math.cos((g * Math.PI) / 180)).toFixed(1)} ${(cy + R * Math.sin((g * Math.PI) / 180)).toFixed(1)}`;
    return `M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`;
  };
  const lbl: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 900, fontSize: 64, letterSpacing: 4 };
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: e }}>
      <path d={arco(-180, -92)} stroke="#e0a83c" strokeWidth={46} fill="none" />
      <path d={arco(-88, 0)} stroke="#a8461e" strokeWidth={46} fill="none" />
      {Array.from({ length: 19 }, (_, i) => { const g = (-180 + i * 10) * Math.PI / 180; return (
        <line key={i} x1={cx + (R - 40) * Math.cos(g)} y1={cy + (R - 40) * Math.sin(g)} x2={cx + (R - 62) * Math.cos(g)} y2={cy + (R - 62) * Math.sin(g)} stroke="#f3e6c8" strokeWidth={4} />
      ); })}
      <text x={cx - R} y={cy + 92} textAnchor="middle" style={lbl} fill="#f3e6c8" stroke="#120c08" strokeWidth={8} paintOrder="stroke">AGOSTO</text>
      <text x={cx + R} y={cy + 92} textAnchor="middle" style={lbl} fill="#f3e6c8" stroke="#120c08" strokeWidth={8} paintOrder="stroke">OCTUBRE</text>
      <line x1={cx} y1={cy} x2={cx + (R - 70) * Math.cos(a)} y2={cy + (R - 70) * Math.sin(a)} stroke="#f3e6c8" strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={30} fill="#f3e6c8" stroke="#120c08" strokeWidth={6} />
    </svg>
  );
};

// ---------- a coluna que suja (manchas que entram em «sucia y manchada») e a régua 15–30 KM ----------
const Suja: React.FC<{ t: number }> = ({ t }) => {
  const e = sst((t - 407.9) / 1.2) * (1 - 0.35 * sst((t - 411.2) / 1.0));
  if (e <= 0.005) return null;
  const bl: [number, number, number, number][] = [[1000, 220, 260, 180], [1260, 300, 220, 160], [820, 330, 200, 150], [1080, 420, 180, 160], [1050, 700, 90, 200], [1180, 150, 200, 120]];
  return (
    <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: e }}>
      {bl.map(([x, y, w, h], i) => (
        <div key={i} style={{ position: "absolute", left: x - w + 18 * Math.sin(t * 0.6 + i), top: y - h + 10 * Math.sin(t * 0.8 + i * 2), width: 2 * w, height: 2 * h, borderRadius: "50%",
          filter: "blur(30px)", background: `radial-gradient(ellipse, rgba(${i % 2 ? "120,100,82" : "96,84,74"},.95) 30%, rgba(255,255,255,0) 72%)` }} />
      ))}
    </AbsoluteFill>
  );
};
const Regua: React.FC<{ t: number }> = ({ t }) => {
  const e = outC((t - 411.55) / 0.5), y0 = 1000, km = (k: number) => y0 - k * 31, banda = clamp((t - 413.47) / 0.87), x = 330;
  if (t < 411.55) return null;
  const lbl: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 46 };
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: e }}>
      <line x1={x} y1={y0} x2={x} y2={y0 - (y0 - km(32)) * e} stroke="#f3eee2" strokeWidth={8} />
      {[0, 5, 10, 15, 20, 25, 30].map((k) => <line key={k} x1={x - (k % 15 ? 14 : 26)} y1={km(k)} x2={x + (k % 15 ? 14 : 26)} y2={km(k)} stroke="#f3eee2" strokeWidth={6} opacity={clamp((t - 411.6 - k * 0.02) / 0.3)} />)}
      <rect x={x - 22} y={km(30)} width={44} height={(km(15) - km(30)) * banda} fill="#e0a83c" opacity={0.95} />
      {[15, 30].map((k) => <text key={k} x={x + 48} y={km(k) + 16} style={lbl} fill="#fff" stroke="#120c08" strokeWidth={8} paintOrder="stroke" opacity={clamp((t - (k === 15 ? 413.47 : 413.93)) / 0.25)}>{k} KM</text>)}
    </svg>
  );
};

// ---------- os blocos 5–6 no tempo do filme ----------
export const PlanoView: React.FC<{ p: Plano; t: number; o: number }> = ({ p, t, o }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o, ...(p.estilo ? p.estilo(t) : {}) }}>
    {p.fundo(t)}
    {p.veu?.(t)}
  </AbsoluteFill>
);
export const FilmeCap45: React.FC<{ fim?: boolean }> = ({ fim = true }) => {
  const t = useCurrentFrame() / FPS;
  if (t < P[0].a) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  const preto = fim ? lin(t, 455.55, 456.1) : 0;
  return (
    <AbsoluteFill>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
      {atual.tela?.(t)}
      {preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto }} /> : null}
    </AbsoluteFill>
  );
};
export const fotoCam = (p: Plano, t: number): Cam3 | null => (p.fotoCam ? camDe(p.fotoCam, t) : null);
