// ECL1 «Pompeya, la última semana» · bloco 4 «LAS PAREDES HABLABAN» (70,3 s, 16:9), nível barato como os blocos 2 e 3:
// 4 clipes Kling (public/edt/ecl1/cap3/k9…k12) + fotos realistas animadas aqui (pedido: H/MONTADOR-cap3.md; entrega:
// H/MONTAGEM-cap3.md). Composição EdtEcl1Cap3; voz em palavras-cap3.json (regravada 17/12, 69,3 s); efeitos em som/ecl1-cap3.json.
// O motor da foto e os efeitos de ambiente são CÓPIA do cap2.tsx (que não muda): mudar lá não muda aqui. Fotos fatiadas em
// public/edt/ecl1/cap3/prof/ (fatiar-profundidade.py); `inteira` = a foto sem fatiar (cortes rápidos e o quadro que casa com o k12).
// Mesma cara do bloco 3 (título do capítulo, cartões de reboco, nomes, legenda, vinheta). Os três avisos do Vatia (planos 6–8) são
// o MESMO painel, no mesmo ponto, entrando igual: a repetição é a piada.
import React, { useContext } from "react";
import { ModoFilme } from "./modo-filme";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption, FPS, camAt } from "../../ponzi/motor";
import type { Key } from "../../ponzi/motor";
import { lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, Escrito, Nome, PINTADO, RISCO } from "./filme";
import type { Fila } from "./filme";
import PROF from "./prof-cap3.json";
import Wd from "./palavras-cap3.json";

const W = 1920, H = 1080, D = "edt/ecl1/cap3/";
type Word = { text: string; start: number; end: number };
export const FIM_CAP3 = 70.3; // 2109 quadros (voz até 69,3)

// ---------- câmera da foto: (x, y) em px de mundo, z = avanço; fatia de profundidade d ----------
// tela = 960 + ((px − 768) · PXF · d/10 − x) · 10/(d − z) (o motor ../../ponzi/motor com h = 1400); k = escala sobre z = 0
export type Cam3 = { x: number; y: number; z: number };
const PXF = 1400 / 1024;
export const proj = (c: Cam3, px: number, py: number, d: number) => {
  const s = 10 / (d - c.z);
  return { x: 960 + ((px - 768) * PXF * d / 10 - c.x) * s, y: 540 + ((py - 512) * PXF * d / 10 - c.y) * s, k: d / (d - c.z) };
};
const kc = (t: number, x: number, y: number, z: number, e: Key[5] = "io"): Key => [t, x, y, z, 0, e];
const camDe = (keys: Key[], t: number): Cam3 => { const k = camAt(keys, t); return { x: k[1], y: k[2], z: k[3] }; };
export const DS = PROF as Record<string, number[]>;

// ---------- ruído determinístico ----------
const ru = (t: number, s: number) => 0.45 * Math.sin(t * 9.3 + s) + 0.3 * Math.sin(t * 23.1 + s * 1.7) + 0.25 * Math.sin(t * 41.7 + s * 2.9);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// ---------- efeitos de ambiente (tudo em px da foto, projetado na fatia certa) ----------
type Fx = { d: number; r: (t: number, c: Cam3) => React.ReactNode };
// luz de fogo: brilho quente em screen, que tremula; r = raio em px da foto
const luz = (px: number, py: number, d: number, r: number, cor: string, o: number, a: number, s = 0): Fx => ({ d, r: (t, c) => {
  const p = proj(c, px, py, d), R = r * PXF * p.k, q = clamp(o + a * ru(t, s));
  return <div style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", opacity: q,
    background: `radial-gradient(circle, ${cor} 0%, rgba(0,0,0,0) 68%)` }} />;
} });
// chama viva: recorte da foto em volta da chama, deformado por turbulência que muda a cada quadro (a língua de fogo dança)
const chama = (foto: string, id: string, px: number, py: number, rw: number, rh: number, d: number, forca = 7): Fx => ({ d: d - 0.001, r: (t, c) => {
  const p = proj(c, px, py, d), sc = PXF * p.k, w = rw * sc, h = rh * sc;
  const f1 = 0.022 + 0.005 * Math.sin(t * 3.3), f2 = 0.05 + 0.012 * Math.sin(t * 5.1 + 1.3);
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
        <Img src={staticFile(`${D}${foto}.jpg`)} maxRetries={10}
          style={{ position: "absolute", left: -(px - rw / 2) * sc, top: -(py - rh / 2) * sc, width: 1536 * sc, height: 1024 * sc, filter: `brightness(${1 + 0.08 * ru(t, 7)})` }} />
      </div>
    </React.Fragment>
  );
} });
// fumaça que sobe de um ponto (chaminé, braseiro): bolhas que nascem, sobem, crescem e somem; alto = subida em px da foto
const fumo = (px: number, py: number, d: number, alto: number, larg: number, o: number, s: number, cor = "236,232,226", per = 5.5): Fx => ({ d, r: (t, c) => {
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
// névoa: faixa larga e difusa que anda devagar (v em px da foto por s)
const nevoa = (px: number, py: number, d: number, lw: number, lh: number, v: number, o: number, s: number, cor = "226,226,230"): Fx => ({ d, r: (t, c) => {
  const p = proj(c, px + v * t, py, d), sc = PXF * p.k, w = lw * sc, h = lh * sc;
  return <div style={{ position: "absolute", left: p.x - w / 2, top: p.y - h / 2, width: w, height: h, filter: `blur(${h * 0.18}px)`,
    opacity: o * (0.85 + 0.15 * Math.sin(t * 0.7 + s)), background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${cor},.85), rgba(${cor},0) 72%)` }} />;
} });
// poeira na luz: grãos que flutuam numa caixa (px da foto) e cintilam quando cruzam o feixe
const poeira = (x0: number, y0: number, x1: number, y1: number, d: number, n: number, s: number, cor = "255,236,200", o = 0.9): Fx => ({ d, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: n }, (_, i) => {
      const bx = x0 + r01(i, s) * (x1 - x0) + Math.sin(t * 0.35 + i) * 18, by = y0 + ((r01(i, s + 1) * (y1 - y0) + t * (6 + 10 * r01(i, s + 2))) % (y1 - y0));
      const p = proj(c, bx, by, d), R = (1.6 + 2.6 * r01(i, s + 3)) * p.k;
      return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
        opacity: o * (0.25 + 0.75 * Math.abs(Math.sin(t * (0.6 + r01(i, s + 4)) + i))), background: `radial-gradient(circle, rgba(${cor},1), rgba(${cor},0) 70%)` }} />;
    })}
  </React.Fragment>
) });
// fagulhas que sobem do fogo, balançando, e se apagam
const faiscas = (px: number, py: number, d: number, n: number, alto: number, s: number): Fx => ({ d: d - 0.002, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: n }, (_, i) => {
      const per = 1.3 + r01(i, s) * 1.2, f = (((t + r01(i, s + 1) * per) / per) % 1 + 1) % 1;
      const p = proj(c, px + (r01(i, s + 2) - 0.5) * 70 + Math.sin(f * 7 + i) * 14, py - f * alto, d), R = (2 + 2 * r01(i, s + 3)) * p.k;
      return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen",
        opacity: (1 - f) * 0.95, background: "radial-gradient(circle, rgba(255,214,140,1), rgba(255,120,30,0) 70%)" }} />;
    })}
  </React.Fragment>
) });

// ---------- conserto 1 (17/12): vida do MUNDO nas fotos claras, a câmera não muda ----------
// suave 0 → 1; nublado = 1 entre a+s e b (nuvem na frente do sol), 0 fora; sobe em [a, a+s], desce em [b, b+s]
const sst = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const nublado = (t: number, a: number, b: number, s: number) => sst((t - a) / s) * (1 - sst((t - b) / s));
// sombra de nuvem que atravessa a cena: manchas escuras largas andando a v px/s (px da foto; centro x0 em t0), só nas fatias
// `fat` e recortada pelo alfa de cada uma (o céu, fatia 0, não recebe sombra); cada fatia projeta a mancha na própria profundidade
const sombra = (nome: string, fat: number[], x0: number, y0: number, t0: number, v: number, lw: number, lh: number, o: number, dp?: number): Fx[] =>
  fat.map((i) => ({ d: DS[nome][i] - 0.0005, r: (t, c) => {
    const d = dp ?? DS[nome][i], q = proj(c, 768, 512, d), bw = 2100 * q.k, bh = 1400 * q.k, bl = q.x - bw / 2, bt = q.y - bh / 2;
    const url = `url(${staticFile(`${D}prof/${nome}-p${i}.png`)})`;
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
// bruma com textura: faixa rente ao chão cujo ruído corre com o vento (v px/s da foto); a faixa fica, a textura anda
const bruma = (id: string, py: number, d: number, alto: number, t0: number, v: number, o: number, seed: number, cor = "222,224,228", fx = 0.0026, fy = 0.0085): Fx => ({ d, r: (t, c) => {
  const p = proj(c, 768, py, d), sc = PXF * p.k, h = alto * sc, larg = W + 3000, x = p.x - 960 - 1500 + v * (t - t0) * sc;
  const [r, g, b] = cor.split(",").map((n) => Number(n) / 255);
  const m = "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 38%, #000 62%, rgba(0,0,0,0) 100%)";
  return (
    <div style={{ position: "absolute", left: 0, top: p.y - h / 2, width: W, height: h, overflow: "hidden", opacity: o, WebkitMaskImage: m, maskImage: m }}>
      <svg width={larg} height={h} style={{ position: "absolute", left: x, top: 0 }}>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={`${fx} ${fy}`} numOctaves={3} seed={seed} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${r.toFixed(3)}  0 0 0 0 ${g.toFixed(3)}  0 0 0 0 ${b.toFixed(3)}  2.6 0 0 0 -1.05`} />
        </filter>
        <rect width={larg} height={h} filter={`url(#${id})`} />
      </svg>
    </div>
  );
} });
// pássaros ao longe: silhueta em V que bate as asas (hz) e plana de vez em quando; bando parte de (x0, y0) a (vx, vy) px/s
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
// luz que muda com o sol (nuvem lá fora): região (px da foto) na fatia d; s(t) > 0 = mais sol (clareia em screen), < 0 = nuvem (escurece)
const mancha = (x0: number, y0: number, x1: number, y1: number, d: number, s: (t: number) => number, ganho: number, cor = "255,230,186", rot = 0): Fx => ({ d, r: (t, c) => {
  const a = proj(c, x0, y0, d), b = proj(c, x1, y1, d), v = s(t) * ganho, w = b.x - a.x, h = b.y - a.y;
  if (Math.abs(v) < 0.004) return null;
  const tinta = v > 0 ? cor : "16,20,30";
  return <div style={{ position: "absolute", left: a.x, top: a.y, width: w, height: h, transform: rot ? `rotate(${rot}deg)` : undefined, filter: `blur(${Math.min(w, h) * 0.12}px)`,
    mixBlendMode: v > 0 ? "screen" : "normal", opacity: clamp(Math.abs(v)), background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${tinta},1) 35%, rgba(${tinta},0) 100%)` }} />;
} });

// ---------- a foto fatiada com a câmera e o ambiente ----------
// plano: d fixo = todas as fatias andam juntas (sem paralaxe), para plano curto em que a pessoa da frente se desdobraria;
// inteira: a foto sem fatiar (o jpg) na profundidade `plano` (precisa de plano)
type FotoP = { nome: string; cam: Key[]; fx?: Fx[]; luzCena?: (t: number) => number; tom?: string; plano?: number; inteira?: boolean };
const Foto: React.FC<FotoP & { t: number }> = ({ nome, cam, fx = [], luzCena, tom, plano, inteira, t }) => {
  const c = camDe(cam, t), ds = inteira ? [plano!] : DS[nome];
  const itens: { d: number; n: React.ReactNode }[] = ds.map((d, i) => {
    const p = proj(c, 768, 512, plano ?? d), w = 2100 * p.k, h = 1400 * p.k;
    return { d, n: <Img key={`f${i}`} src={staticFile(inteira ? `${D}${nome}.jpg` : `${D}prof/${nome}-p${i}.png`)} maxRetries={10}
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

// ---------- clipe (o tempo do vídeo é relativo à Sequence; o resto usa o tempo absoluto) ----------
const Clip: React.FC<{ src: string; a: number; b: number; de?: number; vel?: number; filtro?: string; estilo?: React.CSSProperties }> =
  ({ src, a, b, de = 0, vel = 1, filtro, estilo }) => (
    <Sequence from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)} layout="none">
      <OffthreadVideo src={staticFile(`edt/ecl1/${src}.mp4`)} trimBefore={Math.round(de * FPS)} playbackRate={vel} muted
        style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: filtro, ...estilo }} />
    </Sequence>
  );

// ---------- peças de tela ----------
const nome = (t: number, nm: string, sub: string | undefined, from: number, cx: number, cy: number, to?: number, h = 150) =>
  t >= from && (to === undefined || t < to) ? (
    <div style={{ position: "absolute", left: cx - 600, top: cy - h / 2 }}><Nome w={1200} h={h} nome={nm} sub={sub} from={from} to={to} /></div>
  ) : null;
// caixa presa à parede da foto: o ponto (px, py) da fatia d fica no ponto (ax, ay) da caixa; a caixa cresce com a câmera (k).
// Tamanhos da caixa em px de tela com a câmera em z = 0.
const Preso: React.FC<{ c: Cam3; px: number; py: number; d: number; w: number; h: number; ax?: number; ay?: number; children: React.ReactNode }> =
  ({ c, px, py, d, w, h, ax = 0.5, ay = 0.5, children }) => {
    const p = proj(c, px, py, d);
    return (
      <div style={{ position: "absolute", left: p.x - ax * w, top: p.y - ay * h, width: w, height: h, transformOrigin: `${ax * 100}% ${ay * 100}%`,
        transform: `scale(${p.k.toFixed(4)})` }}>{children}</div>
    );
  };
// reboco claro (o cartão do grafite, como o S15 da abertura realista)
const Reboco: React.FC<{ w: number; h: number; from: number; t: number; children: React.ReactNode }> = ({ w, h, from, t, children }) => {
  const p = outC((t - from) / 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: p, transform: `translateY(${(1 - p) * 30}px) rotate(-1.5deg)`,
      background: "radial-gradient(ellipse at 40% 35%, #e9e1d2, #cfc3ae 75%, #b9ab93)", boxShadow: "0 18px 40px rgba(0,0,0,.65), inset 0 0 40px rgba(90,70,50,.35)",
      border: "3px solid rgba(70,52,36,.55)" }}>{children}</div>
  );
};
// título do capítulo (como o «AÑO 62» do bloco 2)
const TituloCap: React.FC<{ t: number }> = ({ t }) => {
  const mf = useContext(ModoFilme);
  const e1 = outC((t - 0.35) / 0.6), e2 = outC((t - 0.85) / 0.6), o = 1 - lin(t, 3.0, 3.4);
  if (mf || t < 0.35 || o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 96, top: 58, opacity: o }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 124, color: "#fff4dc", letterSpacing: 10, lineHeight: 1, textShadow: "0 6px 26px rgba(0,0,0,.85), 0 3px 0 #3a2210",
        opacity: e1, transform: `translateY(${(1 - e1) * 24}px)` }}>LAS PAREDES</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 64, color: "#ffd27a", letterSpacing: 10, marginTop: 12, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.9), 0 2px 0 #3a2210", opacity: e2, transform: `translateY(${(1 - e2) * 18}px)` }}>HABLABAN</div>
    </div>
  );
};
// fundo desfocado (chat e cartão do CIL 8258): a foto cobrindo o quadro, borrada e escura, aproximação lenta
const Borrado: React.FC<{ foto: string; t: number; a: number; b: number; s0: number; s1: number; ox?: number; oy?: number; luz?: number }> = ({ foto, t, a, b, s0, s1, ox = 0, oy = 0, luz = 0.42 }) => {
  const s = s0 + (s1 - s0) * lin(t, a, b);
  return <Img src={staticFile(`${D}${foto}.jpg`)} maxRetries={10} style={{ position: "absolute", left: (W - 1920 * s) / 2 + ox, top: (H - 1280 * s) / 2 + oy,
    width: 1920 * s, height: 1280 * s, filter: `blur(12px) brightness(${luz}) saturate(0.85)` }} />;
};
// pingo de tinta fresca que escorre da faixa vermelha (aviso eleitoral recém-pintado): cresce devagar na parede
const pingo = (px: number, py: number, d: number, t0: number, dur: number, alto: number): Fx => ({ d: d - 0.001, r: (t, c) => {
  const g = outC(lin(t, t0, t0 + dur)), p = proj(c, px, py, d), sc = PXF * p.k, L = alto * g * sc;
  return <div style={{ position: "absolute", left: p.x - 2.2 * sc, top: p.y, width: 4.4 * sc, height: L + 5 * sc, borderRadius: `0 0 ${3 * sc}px ${3 * sc}px`,
    background: "linear-gradient(180deg, rgba(160,36,26,.95), rgba(150,30,22,.9))" }} />;
} });
// feixe de luz que entra pela porta e varre o chão devagar (o sol subindo): nasce em (x0, y0) da foto, ângulo ang0 + dang·(t − t0)
const feixe = (x0: number, y0: number, d: number, L: number, larg: number, ang0: number, dang: number, t0: number, cor: string, o: number): Fx => ({ d, r: (t, c) => {
  const p = proj(c, x0, y0, d), sc = PXF * p.k, ang = ang0 + dang * (t - t0), pulso = 0.82 + 0.18 * Math.sin(t * 1.9) * Math.sin(t * 0.7 + 1);
  return <div style={{ position: "absolute", left: p.x, top: p.y - (larg * sc) / 2, width: L * sc, height: larg * sc, transformOrigin: "0% 50%", transform: `rotate(${ang.toFixed(2)}deg)`,
    mixBlendMode: "screen", filter: `blur(${(larg * sc * 0.22).toFixed(1)}px)`, opacity: o * pulso,
    background: `linear-gradient(90deg, rgba(${cor},.95), rgba(${cor},.4) 55%, rgba(${cor},0))` }} />;
} });

// ---------- efeitos novos do bloco 4 ----------
// câmera pelo enquadramento: o ponto (cx, cy) da foto no centro da tela, com escala k na fatia P (a do assunto; no `plano`, a de
// todas). O quadro fica coberto se cx ∈ [702/k, 1536 − 702/k] e cy ∈ [395/k, 1024 − 395/k] (px da foto 1536×1024).
const kp = (t: number, cx: number, cy: number, k: number, P: number, e: Key[5] = "io"): Key =>
  kc(t, (cx - 768) * PXF * P / 10, (cy - 512) * PXF * P / 10, P * (1 - 1 / k), e);
// brilho de tinta fresca: um reflexo que passa uma vez ao longo da faixa vermelha (x0 → x1, entre t0 e t0 + dur)
const brilho = (x0: number, x1: number, yc: number, alto: number, d: number, t0: number, dur: number, o: number): Fx => ({ d: d - 0.001, r: (t, c) => {
  const u = (t - t0) / dur;
  if (u < 0 || u > 1) return null;
  const p = proj(c, x0 + (x1 - x0) * u, yc, d), h = alto * PXF * p.k;
  return <div style={{ position: "absolute", left: p.x - h * 0.22, top: p.y - h / 2, width: h * 0.44, height: h, mixBlendMode: "screen", transform: "skewX(-18deg)",
    filter: `blur(${(h * 0.07).toFixed(1)}px)`, opacity: o * Math.sin(Math.PI * u), background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,232,214,.85), rgba(255,255,255,0))" }} />;
} });
// mosca (ou mariposa na lamparina): um ponto escuro que voa em laços em volta de (px, py), raio r
const mosca = (px: number, py: number, d: number, r: number, s: number, cor = "20,16,12", tam = 3.2): Fx => ({ d: d - 0.003, r: (t, c) => {
  const x = px + r * (Math.sin(t * 2.3 + s) * 0.8 + 0.35 * Math.sin(t * 6.1 + s * 2)), y = py + r * 0.55 * (Math.sin(t * 3.7 + s * 1.3) + 0.3 * Math.sin(t * 8.3));
  const p = proj(c, x, y, d), R = tam * p.k, asa = 0.5 + 0.5 * Math.abs(Math.sin(t * 60));
  return (
    <React.Fragment>
      <div style={{ position: "absolute", left: p.x - R * 2.2, top: p.y - R * 1.1, width: R * 4.4, height: R * 1.6, borderRadius: "50%", opacity: 0.3 * asa, background: `rgba(${cor},.6)`, filter: "blur(1px)" }} />
      <div style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", background: `rgba(${cor},.95)` }} />
    </React.Fragment>
  );
} });
// lamparina que se acende ao anoitecer: um ponto de luz quente que nasce em ta e passa a tremular
const acesa = (px: number, py: number, d: number, r: number, ta: number, s: number): Fx => ({ d: d - 0.001, r: (t, c) => {
  const g = clamp((t - ta) / 0.4);
  if (g <= 0) return null;
  const p = proj(c, px, py, d), R = r * PXF * p.k, q = g * clamp(0.75 + 0.25 * ru(t, s));
  return (
    <React.Fragment>
      <div style={{ position: "absolute", left: p.x - R * 3, top: p.y - R * 3, width: R * 6, height: R * 6, borderRadius: "50%", mixBlendMode: "screen", opacity: 0.55 * q,
        background: "radial-gradient(circle, rgba(255,176,90,.9) 0%, rgba(255,140,60,0) 65%)" }} />
      <div style={{ position: "absolute", left: p.x - R * 0.5, top: p.y - R * 0.7, width: R, height: R * 1.4, borderRadius: "50% 50% 45% 45%", opacity: q,
        background: "radial-gradient(ellipse at 50% 60%, #fff6d8 0%, #ffc060 55%, rgba(255,140,40,0) 100%)" }} />
    </React.Fragment>
  );
} });

// ---------- peças de tela do bloco 4 ----------
// o aviso do Vatia (planos 6–8): o MESMO painel de reboco, no MESMO ponto, entrando igual (um tapa: de 112 % a 100 % em 0,16 s); as
// letras vermelhas de pincel surgem palavra por palavra no tempo da voz. A 2ª e a 3ª linhas dos planos 7 e 8 são as mesmas.
type Pal = [string, number]; // palavra e quando ela aparece (s)
const AV = { x: 470, y: 546, w: 980, h: 286 };
const Aviso: React.FC<{ t: number; from: number; linhas: Pal[][] }> = ({ t, from, linhas }) => {
  if (t < from) return null;
  const e = clamp((t - from) / 0.16), s = 1.12 - 0.12 * outC(e);
  return (
    <div style={{ position: "absolute", left: AV.x, top: AV.y, width: AV.w, height: AV.h, opacity: clamp(e * 2.5), transform: `scale(${s.toFixed(3)}) rotate(-1.2deg)`,
      background: "radial-gradient(ellipse at 40% 35%, #f2ece0, #ded3be 75%, #cbbda3)", boxShadow: "0 18px 40px rgba(0,0,0,.62), inset 0 0 36px rgba(90,70,50,.3)",
      border: "3px solid rgba(70,52,36,.5)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ display: "flex", gap: 24, whiteSpace: "nowrap" }}>
          {l.map(([p, a], j) => {
            const q = clamp((t - a) / 0.16);
            return <span key={j} style={{ ...PINTADO, fontSize: 58, lineHeight: 1.16, color: "#a8261a", clipPath: `inset(-12% ${((1 - q) * 100).toFixed(1)}% -12% 0)`,
              textShadow: "0 0 1px rgba(120,20,10,.6), 1px 1px 0 rgba(120,20,10,.22)" }}>{p}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
// a etiqueta «AVISOS ELECTORALES REALES» (uma vez só, no 1º aviso), presa em cima do painel, no estilo dos selos «PINTURA REAL»
const EtiquetaAvisos: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const p = outC((t - a) / 0.3), q = lin(t, b - 0.25, b);
  if (t < a || t >= b) return null;
  return (
    <div style={{ position: "absolute", left: AV.x - 14, top: AV.y - 92, opacity: p * (1 - q), transform: `translateX(${(1 - p) * -50}px) rotate(-1.5deg)`,
      background: "#f3eee2", padding: "12px 26px 10px", boxShadow: "0 14px 30px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 46, color: "#2a2018", letterSpacing: 1, whiteSpace: "nowrap" }}>AVISOS ELECTORALES REALES</div>
    </div>
  );
};
// grãos de reboco que caem da ponta enquanto uma linha do Escrito se risca (o grafite do Restituto): a ponta anda com a varredura
const PontaGraos: React.FC<{ t: number; filas: Fila[]; w: number; h: number; y0: number; lh: number; fs: number }> = ({ t, filas, w, h, y0, lh, fs }) => {
  const i = filas.findIndex((f) => t >= f.w[0] && t < f.w[1] + 0.3);
  if (i < 0) return null;
  const f = filas[i], e = lin(t, f.w[0], f.w[1]), tw = Math.min(w, f.la.length * 0.78 * fs * h * (f.fs ?? 1)), x0 = (w - tw) / 2;
  if (w * e < x0) return null;
  const px = x0 + tw * clamp((w * e - x0) / tw), py = (y0 + i * lh) * h + fs * h * 0.32, fim = t < f.w[1] ? 1 : 1 - lin(t, f.w[1], f.w[1] + 0.3);
  return (
    <React.Fragment>
      {Array.from({ length: 10 }, (_, k) => {
        const per = 0.45 + r01(k, 3) * 0.4, g = (((t + r01(k, 5) * per) / per) % 1 + 1) % 1;
        return <div key={k} style={{ position: "absolute", left: px + (r01(k, 7) - 0.5) * 26 - g * 10, top: py + g * g * 210, width: 5, height: 5, borderRadius: "40%",
          opacity: (1 - g) * fim, background: "rgba(236,214,176,1)" }} />;
      })}
    </React.Fragment>
  );
};

// ---------- planos ----------
// F = foto fatiada (Foto), V = clipe; fade = dissolução de entrada (s); tela = texto por cima (tempo absoluto)
export type Plano = { id: string; a: number; b: number; fade?: number; fundo: (t: number) => React.ReactNode; tela?: (t: number) => React.ReactNode; fotoCam?: Key[]; foto?: string; plano?: number; inteira?: boolean };
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, inteira: f.inteira, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const ds = (n: string, i: number) => DS[n][i];
const fogo = (t: number, k = 0.07) => 1 + k * ru(t, 3) + 0.02 * Math.sin(t * 2.1);
const V = (id: string, a: number, b: number, src: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={src} a={a} b={b} de={de} vel={vel} />, ...extra });

// 1 · 0–5,96 · «En Pompeya, las paredes eran el periódico…»: a rua com as fachadas cheias de avisos; entra do preto; título do
// capítulo; a câmera anda devagar rua adentro (paralaxe). Vida: sombra de nuvem que atravessa a parede e a rua, andorinhas no céu,
// poeira no sol da rua, bruma de pó rente ao chão
{
  const n = "d4-01-fachadas", q = ds(n, 2);
  F("1", 0, 5.96, { nome: n, cam: [kc(0, -10, 0, 0), kc(6.1, 20, 10, 0.6, "l")], luzCena: (t) => 1 - 0.14 * nublado(t, 1.3, 3.1, 0.7) - 0.1 * nublado(t, 4.1, 5.6, 0.6),
    fx: [
      ...sombra(n, [1, 2, 3], -700, 520, 0, 430, 900, 700, 0.5), ...sombra(n, [1, 2, 3], -2600, 380, 0, 430, 760, 560, 0.4),
      passaros(5, 1080, 120, -0.4, ds(n, 0) - 1, 120, -6, 15, 33, 3.4), passaros(6, -150, 300, 0.4, ds(n, 1), 280, -22, 22, 37, 4.2), passaros(3, 1560, 70, 1.2, ds(n, 0) - 1, -95, 4, 12, 35, 3.0),
      poeira(300, 560, 1500, 1000, ds(n, 2) - 0.3, 70, 31, "255,236,200", 0.85),
      nevoa(500, 900, ds(n, 3), 900, 150, 45, 0.2, 4, "236,220,196"), nevoa(1300, 880, ds(n, 3), 700, 130, 38, 0.16, 6, "236,220,196"),
    ] }, { tela: (t) => <TituloCap t={t} /> });
}
// 2 · 5,96–9,00 · «Cada año se elegían magistrados…»: o pintor pinta o aviso eleitoral, o povo olha (Kling)
V("2", 5.96, 9.0, "cap3/k9-pintor", 0, 1);
// 3 · 9,00–12,30 · «se pintaban grandes letras pidiendo el voto»: close das letras vermelhas frescas; lateral com avanço (paralaxe:
// o pote e o pincel na frente). Vida: a tinta escorre (pingos que crescem), um reflexo de tinta molhada corre a faixa, sombra de nuvem
// na parede, pássaros no céu da rua
{
  const n = "d4-02-letras", q = ds(n, 1);
  F("3", 9.0, 12.3, { nome: n, plano: q, cam: [kp(9.0, 720, 540, 1.04, q), kp(12.4, 800, 500, 1.14, q, "l")],
    fx: [
      pingo(733, 668, q, 9.05, 3.2, 50), pingo(569, 498, q, 9.5, 2.6, 60), pingo(1163, 458, q, 9.8, 2.3, 45), pingo(890, 466, q, 10.0, 2.2, 50), pingo(1065, 482, q, 10.4, 1.8, 40),
      brilho(60, 1280, 300, 440, q, 9.25, 2.7, 0.32),
      ...sombra(n, [0, 1, 2, 3], -900, 420, 9.0, 340, 800, 700, 0.34, q),
      passaros(2, 1380, 140, 8.8, q - 0.5, -70, 2, 10, 41, 3.2), poeira(820, 320, 1536, 900, q, 30, 43, "255,240,214", 0.7),
    ] });
}
// 4 · 12,30–20,08 · «Algunos anuncios eran muy serios…»: o juiz apresenta o jovem aos vizinhos (sem paralaxe: gente na frente);
// o aviso de verdade se pinta num cartão de reboco embaixo (nunca sobre os rostos) e cada qualidade ganha marca-texto na voz.
// Vida: a árvore balança com o vento, pássaros sobre o Vesúvio, sombra de nuvem lenta, poeira no sol
{
  const n = "d4-03-vecinos", q = ds(n, 2);
  const filas: Fila[] = [
    { la: "A PEDIDO DE LOS VECINOS,", w: [12.95, 13.4], marca: 17.77 },
    { la: "SUEDIO CLEMENTE,", w: [13.4, 13.75] },
    { la: "JUEZ MUY HONRADO,", w: [13.75, 14.15], marca: 15.44 },
    { la: "APOYA A MARCO EPIDIO SABINO,", w: [14.15, 14.6] },
    { la: "JOVEN DIGNO", w: [14.6, 14.9], marca: 16.74 },
  ];
  F("4", 12.3, 20.08, { nome: n, plano: q, cam: [kp(12.3, 800, 505, 1.0, q), kp(20.2, 760, 485, 1.14, q, "l")],
    luzCena: (t) => 1 - 0.14 * nublado(t, 13.2, 14.6, 0.7) - 0.15 * nublado(t, 16.6, 18.4, 0.7),
    fx: [
      chama(n, "folhas4", 645, 175, 170, 310, q, 5), passaros(4, 160, 90, 12.0, q - 0.5, 55, -3, 9, 51, 3.4), passaros(3, 380, 60, 15.5, q - 0.5, -50, 2, 8, 53, 3.6), passaros(5, -80, 150, 15.2, q - 0.5, 130, -8, 12, 55, 3.8),
      ...sombra(n, [1, 2, 3], -500, 320, 12.3, 280, 760, 600, 0.45, q), ...sombra(n, [1, 2, 3], -1900, 420, 12.3, 280, 700, 520, 0.38, q), poeira(820, 260, 1520, 900, q, 40, 52, "255,238,210", 0.75),
    ] },
    { tela: (t) => (
      <div style={{ position: "absolute", left: 300, top: 426, transformOrigin: "50% 50%", transform: `scale(${(1 + 0.025 * lin(t, 12.85, 20.08)).toFixed(4)})` }}>
        <Reboco w={1320} h={420} from={12.85} t={t}>
          <Escrito w={1320} h={420} filas={filas} y0={0.12} lh={0.148} fs={0.128} la={{ ...PINTADO, color: "#a8261a" }} fonte="AVISO ELECTORAL REAL" fy={0.875}
            fonteSt={{ color: "#3e3026", fontSize: 40 }} />
        </Reboco>
      </div>
    ) });
}
// 5 · 20,08–24,05 · «Y luego estaba Vatia…»: Vatia aperta mãos, sorriso largo; empurrão lento sem paralaxe; nome à direita dele.
// Vida: os toldos batem ao vento, pombos sobre o templo, nuvem que escurece o templo, poeira no sol
{
  const n = "d4-04-vatia", q = ds(n, 2);
  F("5", 20.08, 24.05, { nome: n, plano: q, cam: [kp(20.08, 760, 490, 1.02, q), kp(24.1, 740, 470, 1.12, q, "l")],
    fx: [
      chama(n, "toldo5", 190, 160, 380, 130, q, 4), passaros(4, 1180, 120, 20.0, q - 0.5, -70, 2, 10, 61, 3.6),
      mancha(860, 20, 1340, 360, q, (t) => -0.4 * nublado(t, 21.0, 22.8, 0.6), 1), poeira(380, 200, 1500, 900, q, 40, 62, "255,238,210", 0.7),
    ] },
    { tela: (t) => nome(t, "VATIA", "CANDIDATO A EDIL", 21.0, 1420, 175, 24.05) });
}
// 6–8 · os três avisos do Vatia: corte seco e o MESMO painel no MESMO ponto, a cada um; sem paralaxe
// 6 · 24,05–26,70 · «Los ladronzuelos piden a Vatia para edil»: os dois ladrõezinhos; a etiqueta «AVISOS ELECTORALES REALES» só aqui
{
  const n = "d4-05-ladrones", q = ds(n, 2);
  const linhas: Pal[][] = [[["LOS", 24.11], ["LADRONZUELOS", 24.48]], [["PIDEN", 25.16], ["A", 25.5], ["VATIA", 25.6]], [["PARA", 26.0], ["EDIL", 26.23]]];
  F("6", 24.05, 26.7, { nome: n, plano: q, cam: [kp(24.05, 768, 400, 1.0, q), kp(26.75, 790, 410, 1.06, q, "l")],
    fx: [passaros(3, 860, 110, 23.6, q - 0.5, 90, -4, 10, 71, 3.6), poeira(560, 280, 1100, 900, q, 40, 72, "255,238,210", 0.8),
      mancha(560, 300, 1140, 1000, q, (t) => 0.25 * nublado(t, 24.3, 26.0, 0.6), 1)] },
    { tela: (t) => <React.Fragment><Aviso t={t} from={24.07} linhas={linhas} /><EtiquetaAvisos t={t} a={24.4} b={26.7} /></React.Fragment> });
}
// 7 · 26,70–29,62 · «Todos los que beben hasta tarde apoyan a Vatia»: os bebedores à luz das velas
{
  const n = "d4-06-bebedores", q = ds(n, 2);
  const linhas: Pal[][] = [[["TODOS", 26.72], ["LOS", 27.27], ["QUE", 27.43], ["BEBEN", 27.55]], [["HASTA", 27.84], ["TARDE", 28.08]], [["APOYAN", 28.42], ["A", 28.87], ["VATIA", 28.99]]];
  F("7", 26.7, 29.62, { nome: n, plano: q, cam: [kp(26.7, 768, 500, 1.0, q), kp(29.7, 760, 480, 1.08, q, "l")], luzCena: (t) => fogo(t, 0.07),
    fx: [
      luz(700, 740, q, 230, "rgba(255,170,80,.7)", 0.4, 0.25, 3), chama(n, "vela7a", 700, 735, 44, 64, q, 4),
      luz(320, 190, q, 160, "rgba(255,170,80,.7)", 0.35, 0.22, 5), chama(n, "vela7b", 320, 185, 60, 60, q, 4),
      luz(1490, 352, q, 150, "rgba(255,170,80,.7)", 0.35, 0.22, 7), chama(n, "vela7c", 1490, 346, 40, 60, q, 4),
      fumo(700, 712, q, 150, 14, 0.22, 3, "220,210,200", 3.0),
    ] },
    { tela: (t) => <Aviso t={t} from={26.72} linhas={linhas} /> });
}
// 8 · 29,62–33,10 · «Todos los que duermen hasta tarde apoyan a Vatia»: os dorminhocos no chão, o galo na porta; os rostos ficam
// acima do painel (câmera mais baixa). Vida: uma mosca volteia sobre o da esquerda, pó no sol da porta, nuvem lá fora, pássaros
{
  const n = "d4-07-dormilones", q = ds(n, 2);
  const linhas: Pal[][] = [[["TODOS", 29.7], ["LOS", 30.13], ["QUE", 30.29], ["DUERMEN", 30.4]], [["HASTA", 30.8], ["TARDE", 31.12]], [["APOYAN", 31.6], ["A", 32.18], ["VATIA", 32.28]]];
  F("8", 29.62, 33.1, { nome: n, plano: q, cam: [kp(29.62, 768, 600, 1.0, q), kp(33.15, 775, 610, 1.09, q, "l")], luzCena: (t) => 1 - 0.1 * nublado(t, 30.4, 31.8, 0.5),
    fx: [
      poeira(760, 240, 1120, 620, q, 60, 81, "255,240,214", 0.95), mancha(780, 20, 1080, 470, q, (t) => -0.5 * nublado(t, 30.4, 31.8, 0.5), 1),
      feixe(930, 80, q, 560, 300, 96, -2, 29.62, "255,238,206", 0.24),
      passaros(2, 820, 140, 29.4, q - 0.5, 70, 0, 8, 82, 3.5), mosca(520, 430, q, 70, 1.3), mosca(1180, 500, q, 45, 4.1, "20,16,12", 2.6),
    ] },
    { tela: (t) => <Aviso t={t} from={29.66} linhas={linhas} /> });
}
// 9 · 33,10–36,40 · «Seguramente no los pintaron sus amigos»: Vatia lê o aviso e o sorriso some (Kling, um pouco mais lento)
V("9", 33.1, 36.4, "cap3/k10-vatia-lee", 0, 0.92);
// 10 · 36,40–40,45 · «Era la forma de reírse de un candidato… o de hundirlo»: o povo ri do aviso na parede; paralaxe leve.
// Vida: pássaros no céu, sombra de nuvem na parede, poeira
{
  const n = "d4-08-risa", q = ds(n, 2);
  F("10", 36.4, 40.45, { nome: n, cam: [kc(36.4, 0, -6, 0), kc(40.55, 14, -12, 0.62, "l")], luzCena: (t) => 1 - 0.13 * nublado(t, 37.0, 38.4, 0.6) - 0.1 * nublado(t, 39.2, 40.6, 0.5),
    fx: [
      passaros(4, 120, 110, 36.0, ds(n, 0) - 1, 80, -3, 12, 91, 3.4), passaros(5, -120, 200, 36.6, ds(n, 1), 300, -20, 20, 93, 4.2), ...sombra(n, [1, 2, 3], -600, 360, 36.4, 380, 760, 600, 0.48), ...sombra(n, [1, 2, 3], -2100, 460, 36.4, 380, 700, 520, 0.38),
      poeira(300, 300, 1500, 950, ds(n, 2) - 0.3, 46, 92, "255,238,210", 0.75),
    ] });
}
// 11 · 40,45–43,55 · «En otras paredes estaban los ídolos. Un gladiador,»: o treino, as moças olhando (Kling)
V("11", 40.45, 43.55, "cap3/k11-gladiadores", 0, 0.98);
// 12 · 43,55–47,68 · Celadus e as moças; «CELADUS · GLADIADOR TRACIO» ao lado do rosto em «Celadus, el tracio»; depois o grafite
// SUSPIRIUM PUELLARUM no reboco, que vira espanhol em «suspiro». Sem paralaxe. Vida: a crista do elmo balança, pássaros, poeira
{
  const n = "d4-09-celadus", q = ds(n, 2);
  const filas: Fila[] = [{ la: "SUSPIRIUM PUELLARUM", es: "EL SUSPIRO DE LAS MUCHACHAS", w: [44.8, 45.3], v: 45.52, hl: 45.6 }];
  F("12", 43.55, 47.68, { nome: n, plano: q, cam: [kp(43.55, 740, 410, 1.0, q), kp(47.75, 720, 398, 1.07, q, "l")], luzCena: (t) => 1 - 0.12 * nublado(t, 44.6, 46.4, 0.6),
    fx: [chama(n, "crista12", 1214, 520, 280, 200, q, 5), ...sombra(n, [1, 2, 3], -700, 520, 43.55, 400, 800, 600, 0.42, q), passaros(3, 1240, 110, 43.0, q - 0.5, 60, -2, 9, 101, 3.5),
      poeira(200, 120, 1450, 760, q, 44, 102, "255,238,210", 0.75)] },
    { tela: (t) => t < 44.75 ? nome(t, "CELADUS", "GLADIADOR TRACIO", 43.62, 1360, 230, 44.75) : (
      <div style={{ position: "absolute", left: 470, top: 556 }}>
        <Reboco w={1040} h={276} from={44.75} t={t}>
          <Escrito w={1040} h={276} filas={filas} y0={0.37} lh={0.2} fs={0.2} esK={0.98} la={RISCO} fonte="GRAFITI REAL" fy={0.73} fonteSt={{ color: "#3e3026", fontSize: 40 }} />
        </Reboco>
      </div>
    ) });
}
// 13 · 47,68–51,85 · «Y también la vida más sencilla. Alguien dejó escrito:»: o viajante sozinho, à lamparina, risca a parede;
// dissolução curta (o dia vira noite); empurrão lento para a mão. Vida: a chama dança, a luz pulsa, uma mariposa na lamparina, pó
{
  const n = "d4-10-restituto", q = ds(n, 2);
  F("13", 47.68, 51.85, { nome: n, cam: [kc(47.68, 0, 0, 0), kc(51.95, 18, -14, 0.62, "l")], luzCena: (t) => fogo(t, 0.1),
    fx: [
      luz(1340, 130, ds(n, 2), 460, "rgba(255,170,80,.6)", 0.42, 0.32, 5), chama(n, "lamp13", 1340, 116, 46, 76, ds(n, 2), 4),
      fumo(1340, 88, ds(n, 2), 160, 14, 0.2, 7, "200,190,180", 3.4), mosca(1345, 190, ds(n, 2) - 0.1, 70, 2.2, "240,226,200", 2.8),
      poeira(820, 60, 1536, 640, ds(n, 2) - 0.2, 34, 111, "255,226,180", 0.65),
    ] }, { fade: 0.4 });
}
// 13b · 51,85–57,70 · o grafite de Vibio Restituto se risca no reboco (sobre o quarto desfocado), linha a linha no tempo da voz;
// a ponta solta grãos. «GRAFITI REAL»
{
  const filas: Fila[] = [
    { la: "AQUÍ DURMIÓ", w: [51.9, 52.95] },
    { la: "VIBIO RESTITUTO,", w: [53.12, 54.5] },
    { la: "SOLO,", w: [54.77, 55.25], fs: 1.25 },
    { la: "EXTRAÑANDO A SU URBANA", w: [55.42, 57.0] },
  ];
  const LA: React.CSSProperties = { ...RISCO, color: "rgba(46,32,22,.95)" };
  P.push({ id: "13b", a: 51.85, b: 57.7, fundo: (t) => <Borrado foto="d4-10-restituto" t={t} a={51.85} b={57.7} s0={1.12} s1={1.2} ox={-120} oy={40} luz={0.5} />,
    tela: (t) => (
      <div style={{ position: "absolute", left: 340, top: 150 }}>
        <Reboco w={1240} h={560} from={51.88} t={t}>
          <Escrito w={1240} h={560} filas={filas} y0={0.15} lh={0.19} fs={0.112} la={LA} fonte="GRAFITI REAL" fy={0.86} fonteSt={{ color: "#3e3026", fontSize: 40 }} />
          <PontaGraos t={t} filas={filas} w={1240} h={560} y0={0.15} lh={0.19} fs={0.112} />
        </Reboco>
      </div>
    ) });
}
// 14 · 57,70–60,95 · «Elecciones, ídolos, pan en el horno, nostalgia»: um corte seco em cada palavra
// 14a · «Elecciones»: o pintor (o meio do k9), mais perto
P.push({ id: "14a", a: 57.7, b: 58.63, fundo: () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "62% 30%", transform: "scale(1.14)" }}>
    <Clip src="cap3/k9-pintor" a={57.7} b={58.63} de={1.4} />
  </div>
) });
// 14b · «ídolos»: o rosto de Celadus, avanço rápido
{
  const n = "d4-09-celadus", q = ds(n, 2);
  F("14b", 58.63, 59.06, { nome: n, plano: q, cam: [kp(58.63, 690, 330, 1.5, q), kp(59.1, 690, 320, 1.62, q, "l")], fx: [poeira(400, 100, 1000, 600, q, 24, 141, "255,238,210", 0.7)] });
}
// 14c · «pan en el horno»: a padaria do bloco 3 (b3-12-pan), o fogo do forno
{
  const n = "b3-12-pan";
  F("14c", 59.06, 59.81, { nome: n, cam: [kc(59.06, 6, 4, 0.3), kc(59.85, 0, 0, 0.75, "l")], luzCena: (t) => fogo(t, 0.07),
    fx: [
      luz(1400, 420, ds(n, 2), 420, "rgba(255,150,60,.6)", 0.42, 0.2, 7), chama(n, "forno14", 1400, 410, 250, 190, ds(n, 2), 8), faiscas(1390, 430, ds(n, 2), 8, 160, 9),
      chama(n, "calor14", 1340, 300, 300, 150, ds(n, 2), 4), fumo(1180, 740, ds(n, 2), 220, 40, 0.22, 2, "245,240,232", 4.0),
    ] });
}
// 14d · «nostalgia»: o Restituto de perto, a lamparina; câmera quase parada
{
  const n = "d4-10-restituto", q = ds(n, 2);
  F("14d", 59.81, 60.95, { nome: n, plano: q, cam: [kp(59.81, 1040, 300, 1.45, q), kp(61.0, 1040, 310, 1.5, q, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [luz(1340, 130, q, 380, "rgba(255,170,80,.6)", 0.4, 0.22, 5), chama(n, "lamp14", 1340, 116, 46, 76, q, 4), mosca(1345, 190, q - 0.1, 70, 2.2, "240,226,200", 2.8)] });
}
// 15 · 60,95–63,15 · «Una ciudad ocupada en vivir»: Pompeia ao anoitecer; dissolução; as lamparinas se acendem uma a uma pela
// cidade, fumaça das cozinhas, a chama do terraço, pássaros no céu do poente; a câmera sobe devagar (paralaxe)
{
  const n = "d4-11-anochecer", q = ds(n, 2);
  const lamps: [number, number][] = [[424, 392], [904, 352], [1454, 462], [524, 402], [1044, 652], [154, 700], [1184, 742], [1004, 372], [1074, 662], [700, 440]];
  F("15", 60.95, 63.15, { nome: n, cam: [kc(60.95, 0, 10, 0), kc(63.3, 18, -14, 0.72, "l")],
    fx: [
      ...lamps.map(([x, y], i) => acesa(x, y, ds(n, y < 500 ? 1 : 2), 9, 61.0 + i * 0.18, i * 1.3)),
      luz(224, 830, ds(n, 2), 180, "rgba(255,170,80,.7)", 0.4, 0.22, 3), chama(n, "lamp15", 224, 826, 46, 70, ds(n, 2), 4),
      luz(584, 740, ds(n, 2), 120, "rgba(255,170,80,.7)", 0.35, 0.2, 4),
      fumo(544, 300, ds(n, 1), 200, 26, 0.42, 3, "200,190,196", 4.5), fumo(804, 300, ds(n, 1), 180, 24, 0.42, 5, "200,190,196", 5.0),
      fumo(1004, 340, ds(n, 1), 190, 24, 0.42, 7, "200,190,196", 4.2), fumo(1284, 250, ds(n, 1), 200, 26, 0.42, 9, "200,190,196", 4.8),
      passaros(5, 280, 150, 60.6, ds(n, 0) - 1, 90, -6, 12, 121, 3.3, "34,24,34"),
    ] }, { fade: 0.5 });
}
// 16 · 63,15–66,41 · «Y en esa ciudad, diecisiete años después del gran terremoto»: à noite na taberna, tudo calmo; a foto é o 1º
// quadro do k12 (sem fatiar) e a câmera recua até o enquadramento exato dele (k = 1,25/1,367), parando suave: o corte para o clipe
// não se vê. Vida: as chamas da lamparina pendurada e da parede, a luz pulsando, pó
{
  const n = "k12-tiembla", q = 10;
  F("16", 63.15, 66.41, { nome: n, plano: q, inteira: true, cam: [kp(63.15, 705, 590, 1.0, q), kp(66.41, 768, 512, 1.25 / PXF, q, "o")], luzCena: (t) => fogo(t, 0.06),
    fx: [
      luz(430, 120, q, 380, "rgba(255,170,80,.6)", 0.38, 0.2, 3), chama(n, "lamp16a", 324, 122, 40, 60, q, 4), chama(n, "lamp16b", 384, 84, 40, 60, q, 4),
      chama(n, "lamp16c", 534, 122, 40, 60, q, 4), luz(1244, 290, q, 140, "rgba(255,170,80,.7)", 0.35, 0.22, 6), chama(n, "lamp16d", 1244, 284, 36, 56, q, 4),
      poeira(200, 160, 1400, 820, q, 40, 131, "255,226,180", 0.55),
    ] }, { fade: 0.3 });
}
// 17 · 66,41–69,61 · «la tierra empezó a temblar otra vez»: o vinho treme em círculos, a lamparina balança, os homens param e olham
// (Kling, 0,95×: a reação, aos 2,3 s do clipe, cai em 68,9, antes do escuro); escurece até o preto e fica só o ronco
V("17", 66.41, 69.61, "cap3/k12-tiembla", 0, 0.95);
export const PLANOS_CAP3 = P;

// ---------- por cima: entrada do preto, escurecer no fim ----------
const SobreCap3: React.FC<{ t: number }> = ({ t }) => {
  const mf = useContext(ModoFilme);
  const preto = mf ? (mf.saida ? lin(t, 69.0, 69.6) : 0) : Math.max(1 - lin(t, 0, 0.45), lin(t, 69.0, 69.6));
  return preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto, pointerEvents: "none" }} /> : null;
};

const PlanoView: React.FC<{ p: Plano; t: number; o: number }> = ({ p, t, o }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
    {p.fundo(t)}
  </AbsoluteFill>
);
export const FilmeCap3: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity;
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = P.find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
      {atual.tela?.(t)}
      <SobreCap3 t={t} />
      {useContext(ModoFilme) ? null : <Caption W={Wd as Word[]} top={() => 860} />}
    </AbsoluteFill>
  );
};
// para o conferidor: a câmera de cada foto
export const fotoCam = (p: Plano, t: number): Cam3 | null => (p.fotoCam ? camDe(p.fotoCam, t) : null);

