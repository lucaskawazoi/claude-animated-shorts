// ECL1 «Pompeya, la última semana» · bloco 3 «LA TABERNA · SUCCESSUS, IRIS Y SEVERUS» (73,8 s, 16:9), nível barato como o bloco 2:
// 4 clipes Kling (public/edt/ecl1/cap2/k5…k8) + 2 da abertura (real/r12, r13) + fotos realistas animadas aqui (pedido:
// H/MONTADOR-cap2.md; entrega: H/MONTAGEM-cap2.md). Composição EdtEcl1Cap2; voz em palavras-cap2.json; efeitos em som/ecl1-cap2.json.
// O motor da foto (câmera com paralaxe nas fatias de profundidade e os efeitos de ambiente) é CÓPIA do cap1.tsx (que outro
// ajudante pode estar editando): mudar lá não muda aqui. Fotos fatiadas em public/edt/ecl1/cap2/prof/ (fatiar-profundidade.py).
// Vida do MUNDO em toda foto (Lucas 17/12, «dá mais vida às fotos claras»): chama, luz que muda, poeira, pássaros, sombra de nuvem,
// vapor; gente realista nunca desliza (plano curto com gente na frente vai sem paralaxe: `plano`). Edição variada: o chat, os
// cartões de grafite, o corte para o México de hoje e a trinca rápida do fim têm cara própria; corte seco entre lugares.
import React, { useContext } from "react";
import { ModoFilme } from "./modo-filme";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption, FPS, camAt } from "../../ponzi/motor";
import type { Key } from "../../ponzi/motor";
import { lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, Escrito, Nome, RISCO } from "./filme";
import type { Fila } from "./filme";
import PROF from "./prof-cap2.json";
import Wd from "./palavras-cap2.json";

const W = 1920, H = 1080, D = "edt/ecl1/cap2/";
type Word = { text: string; start: number; end: number };
export const FIM_CAP2 = 73.8; // 2214 quadros (voz até 72,36)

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
// bafo no frio: um sopro que nasce da boca a cada `per` s e se desfaz na direção (dx, dy)
const bafo = (px: number, py: number, d: number, dx: number, dy: number, per: number, s: number): Fx => ({ d: d - 0.002, r: (t, c) => {
  const f = (((t + s) / per) % 1 + 1) % 1;
  if (f > 0.55) return null;
  const g = f / 0.55, p = proj(c, px + dx * g, py + dy * g, d), R = (14 + 46 * g) * PXF * p.k;
  return <div style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", filter: `blur(${R * 0.3}px)`,
    opacity: 0.5 * Math.sin(Math.PI * Math.min(1, g * 1.4)) * (1 - g * 0.6), background: "radial-gradient(circle, rgba(240,240,240,.85), rgba(240,240,240,0) 70%)" }} />;
} });
// água: o recorte do canal ondula (turbulência) e um brilho passa por cima; pol = polígono em px da foto, um pouco para dentro das
// margens. O canal atravessa fatias (d 12 → 6): o recorte é projetado numa profundidade do meio (d) e desenhado na frente de tudo
// (a diferença de paralaxe fica dentro da água, onde a textura é igual)
const agua = (foto: string, id: string, pol: [number, number][], d: number): Fx => ({ d: 1, r: (t, c) => {
  const pts = pol.map(([x, y]) => proj(c, x, y, d)), sc = PXF * pts[0].k, o = proj(c, 0, 0, d);
  const clip = `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(", ")})`;
  const f = 0.006 + 0.0012 * Math.sin(t * 1.9);
  const bx0 = Math.max(0, Math.min(...pts.map((p) => p.x)) - 20), bx1 = Math.min(W, Math.max(...pts.map((p) => p.x)) + 20);
  const by0 = Math.max(0, Math.min(...pts.map((p) => p.y)) - 20), by1 = Math.min(H, Math.max(...pts.map((p) => p.y)) + 20);
  return (
    <React.Fragment>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={`${f.toFixed(5)} ${(f * 6).toFixed(5)}`} numOctaves={2} seed={9} />
          <feDisplacementMap in="SourceGraphic" scale={(9 * sc).toFixed(2)} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div style={{ position: "absolute", inset: 0, clipPath: clip }}>
        <div style={{ position: "absolute", left: bx0, top: by0, width: bx1 - bx0, height: by1 - by0, overflow: "hidden", filter: `url(#${id})` }}>
          <Img src={staticFile(`${D}${foto}.jpg`)} maxRetries={10} style={{ position: "absolute", left: o.x - bx0, top: o.y - by0, width: 1536 * sc, height: 1024 * sc }} />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: -200 + ((t * 170 + i * 640) % 2300) - 300, top: 0, width: 260, height: H, mixBlendMode: "screen",
            transform: "skewX(-28deg)", filter: "blur(22px)", opacity: 0.22, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(235,248,255,.9), rgba(255,255,255,0))" }} />
        ))}
      </div>
    </React.Fragment>
  );
} });
// grãos de reboco que caem da ponta do estilete (a mão risca a parede)
const graos = (px: number, py: number, d: number, s: number): Fx => ({ d: d - 0.002, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: 9 }, (_, i) => {
      const per = 0.9 + r01(i, s) * 0.8, f = (((t + r01(i, s + 1) * per) / per) % 1 + 1) % 1;
      const p = proj(c, px + (r01(i, s + 2) - 0.5) * 10 - f * 6, py + 4 + f * f * 120, d), R = (1.4 + 1.6 * r01(i, s + 3)) * p.k;
      return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", opacity: (1 - f) * 0.9,
        background: "rgba(232,210,170,1)" }} />;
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
// reboco que se solta da rachadura: grãos que caem com gravidade dos pontos da rachadura até o chão (yChao), uns ciclos sim, outros não
const reboco = (pts: [number, number][], yChao: number, d: number, n: number, s: number): Fx => ({ d, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: n }, (_, i) => {
      const per = 1.1 + r01(i, s) * 1.3, ciclo = Math.floor((t + r01(i, s + 1) * per) / per), f = (((t + r01(i, s + 1) * per) / per) % 1 + 1) % 1;
      if (r01(i * 7 + ciclo, s + 5) < 0.35) return null;
      const [px, py] = pts[i % pts.length], tau = f * per, x = px + (r01(i, s + 2) - 0.5) * 30 + tau * 14, y = py + 0.5 * 1700 * tau * tau;
      if (y > yChao) return null;
      const p = proj(c, x, y, d), R = (1.5 + 2.2 * r01(i, s + 3)) * p.k;
      return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "40%", background: "rgba(226,208,178,.95)" }} />;
    })}
  </React.Fragment>
) });

// ---------- a foto fatiada com a câmera e o ambiente ----------
// plano: d fixo = todas as fatias andam juntas (sem paralaxe), para plano curto em que a pessoa da frente se desdobraria
type FotoP = { nome: string; cam: Key[]; fx?: Fx[]; luzCena?: (t: number) => number; tom?: string; plano?: number };
const Foto: React.FC<FotoP & { t: number }> = ({ nome, cam, fx = [], luzCena, tom, plano, t }) => {
  const c = camDe(cam, t), ds = DS[nome];
  const itens: { d: number; n: React.ReactNode }[] = ds.map((d, i) => {
    const p = proj(c, 768, 512, plano ?? d), w = 2100 * p.k, h = 1400 * p.k;
    return { d, n: <Img key={`f${i}`} src={staticFile(`${D}prof/${nome}-p${i}.png`)} maxRetries={10}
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
  const e1 = outC((t - 0.35) / 0.6), e2 = outC((t - 0.85) / 0.6), o = 1 - lin(t, 2.55, 2.95);
  if (mf || t < 0.35 || o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 96, top: 70, opacity: o }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 132, color: "#fff4dc", letterSpacing: 10, lineHeight: 1, textShadow: "0 6px 26px rgba(0,0,0,.85), 0 3px 0 #3a2210",
        opacity: e1, transform: `translateY(${(1 - e1) * 24}px)` }}>LA TABERNA</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 54, color: "#ffd27a", letterSpacing: 8, marginTop: 16, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.9), 0 2px 0 #3a2210", opacity: e2, transform: `translateY(${(1 - e2) * 18}px)` }}>SUCCESSUS, IRIS Y SEVERUS</div>
    </div>
  );
};
// os dois tiques do «visto» do chat; azul = lido
const Tiques: React.FC<{ azul: boolean }> = ({ azul }) => (
  <svg width={46} height={26} viewBox="0 0 46 26">
    {[0, 13].map((dx) => <polyline key={dx} points={`${2 + dx},14 ${10 + dx},22 ${28 + dx},3`} fill="none" stroke={azul ? "#2fa8e8" : "#8b8f93"} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />)}
  </svg>
);
// balão de chat: quem escreveu (número da mensagem), as linhas e o «visto»; entra crescendo do canto do rabicho
type BolhaP = { quem: string; esq: boolean; linhas: string[]; from: number; t: number; fs: number; fonte?: React.CSSProperties; rodape?: string; lido?: number };
const Bolha: React.FC<BolhaP> = (p) => {
  const e = clamp((p.t - p.from) / 0.3), s = 0.55 + 0.45 * (1 + 2.2 * Math.pow(e - 1, 3) + 1.2 * Math.pow(e - 1, 2));
  return (
    <div style={{ display: "inline-block", opacity: clamp(e * 3), transform: `scale(${s.toFixed(3)})`, transformOrigin: p.esq ? "0% 100%" : "100% 100%",
      background: p.esq ? "#f4ecdc" : "#d6f5c6", borderRadius: 34, [p.esq ? "borderBottomLeftRadius" : "borderBottomRightRadius"]: 6,
      padding: "16px 32px 12px", boxShadow: "0 16px 36px rgba(0,0,0,.6)" }}>
      <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: p.esq ? "#a3341f" : "#1f7a3c" }}>{p.quem}</div>
      {p.linhas.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap", fontSize: p.fs, lineHeight: 1.24, color: "#22180f", marginTop: i ? 0 : 6, ...p.fonte }}>{l}</div>)}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16, marginTop: 2 }}>
        {p.rodape ? <span style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 40, color: "#4f5f4a", letterSpacing: 1 }}>{p.rodape}</span> : null}
        <Tiques azul={p.lido !== undefined && p.t >= p.lido} />
      </div>
    </div>
  );
};
const LATIM: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 700, letterSpacing: "0.03em" };
// o chat das três mensagens (plano 3): cada balão novo entra embaixo e empurra os de cima, como num celular
const CHAT: { quem: string; esq: boolean; from: number; linhas: string[] }[] = [
  { quem: "1 · EL RIVAL", esq: true, from: 6.5, linhas: ["SUCCESSUS TEXTOR AMAT COPONIAES", "ANCILLAM NOMINE HIREDEM…"] },
  { quem: "2 · SUCCESSUS", esq: false, from: 6.95, linhas: ["INVIDIOSE QUIA RUMPERIS SECARE", "NOLI FORMONSIOREM…"] },
  { quem: "3 · EL RIVAL", esq: true, from: 7.45, linhas: ["DIXI SCRIPSI: AMAS HIREDEM QUAE", "TE NON CURAT… SEVERUS"] },
];
const Chat: React.FC<{ t: number }> = ({ t }) => {
  const Y = [70, 318, 566], passo = 248;
  const sobe = passo * ((1 - outC(clamp((t - 6.95) / 0.25))) + (1 - outC(clamp((t - 7.45) / 0.25)))), deriva = -18 * lin(t, 7.8, 11.6);
  return (
    <AbsoluteFill>
      {CHAT.map((m, i) => t >= m.from ? (
        <div key={i} style={{ position: "absolute", top: Y[i] + sobe + deriva, [m.esq ? "left" : "right"]: 120 }}>
          <Bolha quem={m.quem} esq={m.esq} linhas={m.linhas} from={m.from} t={t} fs={40} fonte={LATIM} lido={9.3} />
        </div>
      ) : null)}
    </AbsoluteFill>
  );
};
// letras miúdas já riscadas na parede (plano 2): ficam mais nítidas quando a voz diz «con letra muy pequeña»
const Miudas: React.FC<{ t: number }> = ({ t }) => {
  const o = 0.42 + 0.5 * outC(lin(t, 4.3, 5.2));
  const linhas = ["SUCCESSUS TEXTOR AMAT", "COPONIAES ANCILLAM NOMINE", "HIREDEM QUAE QUIDEM ILLUM", "NON CURAT SED ILLA", "COMISERETUR · VALE"];
  return (
    <div style={{ width: 760, height: 300, opacity: o, transform: "rotate(-2deg)" }}>
      {linhas.map((l, i) => <div key={i} style={{ fontFamily: CINZEL, fontWeight: 600, fontSize: 40, lineHeight: 1.3, whiteSpace: "nowrap", marginLeft: (i % 2) * 22,
        color: "rgba(246,230,204,.9)", letterSpacing: "0.05em", textShadow: "0 2px 0 rgba(30,16,6,.85), 0 0 8px rgba(0,0,0,.4)" }}>{l}</div>)}
    </div>
  );
};
// a assinatura grande (plano 12): «SEVERUS» se risca letra a letra; a ponta solta grãos de reboco
const Assinatura: React.FC<{ t: number; a: number; b: number; w: number; h: number }> = ({ t, a, b, w, h }) => {
  const e = lin(t, a, b), xs = w * (0.04 + 0.92 * e), batida = 1 + 0.06 * Math.sin(Math.PI * clamp((t - b) / 0.25));
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${batida.toFixed(3)})` }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", clipPath: `inset(-20% ${(1 - (0.04 + 0.92 * e)) * 100}% -20% 0)` }}>
        <span style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: h * 0.72, letterSpacing: "0.08em", color: "rgba(34,20,10,.93)",
          textShadow: "0 3px 0 rgba(255,236,204,.4), 0 -2px 0 rgba(0,0,0,.35)" }}>SEVERUS</span>
      </div>
      {t >= a && t < b + 0.6 ? Array.from({ length: 12 }, (_, i) => {
        const per = 0.5 + r01(i, 3) * 0.4, f = (((t + r01(i, 5) * per) / per) % 1 + 1) % 1, gx = xs + (r01(i, 7) - 0.5) * 30 - f * 10, gy = h * 0.62 + f * f * 260;
        return <div key={i} style={{ position: "absolute", left: gx, top: gy, width: 5, height: 5, borderRadius: "40%", opacity: (1 - f) * (t < b ? 1 : 1 - lin(t, b, b + 0.6)), background: "rgba(236,214,176,1)" }} />;
      }) : null}
    </div>
  );
};
// círculo de marcador vermelho em volta do recado (cantina de hoje, «con tu nombre»)
const Circulo: React.FC<{ t: number; from: number; w: number; h: number }> = ({ t, from, w, h }) => {
  const e = outC(lin(t, from, from + 0.45));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <path d={`M ${w * 0.62} ${h * 0.04} C ${w * 1.02} ${h * 0.02}, ${w * 1.04} ${h * 0.95}, ${w * 0.5} ${h * 0.98} C ${w * 0.02} ${h * 1.0}, ${-w * 0.03} ${h * 0.12}, ${w * 0.48} ${h * 0.03} L ${w * 0.7} ${h * 0.1}`}
        fill="none" stroke="#e3241a" strokeWidth={10} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - e)} opacity={0.92} />
    </svg>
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
// lufada de poeira que um pé levanta na areia (arena): nasce, abre e baixa
const lufada = (px: number, py: number, d: number, t0: number, s: number): Fx => ({ d: d - 0.002, r: (t, c) => {
  const u = t - t0;
  if (u < 0 || u > 1.6) return null;
  return (
    <React.Fragment>
      {[0, 1, 2, 3].map((i) => {
        const g = clamp(u / (0.9 + 0.3 * r01(i, s))), p = proj(c, px + (r01(i, s + 1) - 0.5) * 90 + (i - 1.5) * 40 * g, py - 50 * g * (0.6 + r01(i, s + 2)), d), R = (24 + 70 * g) * PXF * p.k;
        return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", filter: `blur(${R * 0.3}px)`,
          opacity: 0.55 * Math.sin(Math.PI * Math.min(1, g * 1.3)) * (1 - g * 0.5), background: "radial-gradient(circle, rgba(222,200,160,.9), rgba(222,200,160,0) 70%)" }} />;
      })}
    </React.Fragment>
  );
} });

// ---------- planos ----------
// F = foto fatiada (Foto), V = clipe; fade = dissolução de entrada (s); tela = texto por cima (tempo absoluto)
export type Plano = { id: string; a: number; b: number; fade?: number; fundo: (t: number) => React.ReactNode; tela?: (t: number) => React.ReactNode; fotoCam?: Key[]; foto?: string; plano?: number };
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const ds = (n: string, i: number) => DS[n][i];
const fogo = (t: number, k = 0.07) => 1 + k * ru(t, 3) + 0.02 * Math.sin(t * 2.1);
const V = (id: string, a: number, b: number, src: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={src} a={a} b={b} de={de} vel={vel} />, ...extra });

// 1 · 0–3,0 · a taberna vazia: entra do preto; empurrão lento para a parede junto à escada; título do capítulo
// vida: poeira no sol do chão, nuvem lá fora que escurece o sol da porta e do chão (1,0–2,6), pássaros que cruzam a porta
{
  const n = "b3-01-taberna";
  F("1", 0, 3.0, { nome: n, cam: [kc(0, 10, 8, 0), kc(3.2, -10, -10, 0.85, "l")],
    fx: [
      poeira(470, 520, 1320, 980, ds(n, 2) - 0.3, 60, 21, "255,236,200", 0.9), poeira(560, 250, 1250, 700, ds(n, 2) + 2, 30, 22, "255,240,214", 0.6),
      mancha(480, 740, 1330, 1010, ds(n, 2) - 0.1, (t) => -0.55 * nublado(t, 0.9, 2.2, 0.5), 1),
      mancha(1360, 170, 1515, 630, ds(n, 0) - 0.5, (t) => -0.35 * nublado(t, 0.8, 2.1, 0.5), 1),
      passaros(4, 1560, 300, 0.4, ds(n, 0) - 1, -260, -20, 16, 3, 3.6),
    ] }, { tela: (t) => <TituloCap t={t} /> });
}
// 2 · 3,0–6,43 · close da parede: letras miúdas riscadas, que ficam nítidas em «con letra muy pequeña»; lateral com avanço
// vida: as duas chamas da lamparina dançam, a luz pulsa na parede, poeira flutuando na luz
{
  const n = "b3-02-pared";
  const cam = [kc(3.0, -18, 6, 0.1), kc(6.5, 6, -6, 0.9, "l")];
  F("2", 3.0, 6.43, { nome: n, cam, luzCena: (t) => fogo(t, 0.05),
    fx: [
      luz(160, 340, ds(n, 3), 320, "rgba(255,170,80,.6)", 0.4, 0.18, 1), chama(n, "fogo2b", 218, 320, 60, 90, ds(n, 3), 5),
      poeira(320, 120, 1000, 760, ds(n, 2) - 1, 34, 5, "255,226,180", 0.6),
    ] },
    { tela: (t) => <Preso c={camDe(cam, t)} px={620} py={440} d={ds(n, 2)} w={760} h={300}><Miudas t={t} /></Preso> });
}
// 3 · 6,43–11,6 · O CHAT: «Son tres mensajes»; três balões entram como mensagens, com o latim miúdo; o «visto» fica azul em «chat»
P.push({ id: "3", a: 6.43, b: 11.6, fundo: (t) => <Borrado foto="b3-02-pared" t={t} a={6.43} b={11.6} s0={1.08} s1={1.16} ox={-60} luz={0.36} />,
  tela: (t) => <Chat t={t} /> });
// 4 · 11,6–14,6 · o rival risca a parede e sorri (Kling); «EL RIVAL» à esquerda dele
V("4", 11.6, 14.6, "cap2/k5-severus", 0, 0.75, { tela: (t) => nome(t, "EL RIVAL", undefined, 12.85, 470, 230, 14.6, 130) });
// 5 · 14,6–21,3 · CIL IV 8259 na própria parede: o latim se risca (14,65–15,6) e cada linha vira espanhol no tempo da voz;
// a câmera quase parada, as chamas da lamparina seguem vivas à esquerda
{
  const n = "b3-02-pared";
  const cam = [kc(14.6, 8, 14, 0.2), kc(21.3, 62, 0, 0.8, "l")];
  const filas: Fila[] = [
    { la: "SUCCESSUS TEXTOR", es: "SUCCESSUS, EL TEJEDOR,", w: [14.65, 14.95], v: 15.3 },
    { la: "AMAT COPONIAES ANCILLAM", es: "AMA A LA ESCLAVA DE LA TABERNERA,", w: [14.95, 15.25], v: 16.5 },
    { la: "NOMINE HIREDEM", es: "QUE SE LLAMA IRIS.", w: [15.25, 15.45], v: 18.6, hl: 19.45 },
    { la: "QUAE QUIDEM ILLUM NON CURAT…", es: "ELLA NO LO QUIERE.", w: [15.45, 15.7], v: 20.35 },
  ];
  F("5", 14.6, 21.3, { nome: n, cam, luzCena: (t) => fogo(t, 0.06), tom: "brightness(0.9)",
    fx: [luz(160, 340, ds(n, 3), 320, "rgba(255,170,80,.6)", 0.38, 0.18, 2), chama(n, "fogo5b", 218, 320, 60, 90, ds(n, 3), 5),
      poeira(320, 120, 1000, 760, ds(n, 2) - 1, 56, 6, "255,226,180", 0.75)] },
    { tela: (t) => (
      <Preso c={camDe(cam, t)} px={640} py={420} d={ds(n, 2)} w={1240} h={640}>
        <Escrito w={1240} h={640} filas={filas} y0={0.13} lh={0.19} fs={0.077} esK={1.12} la={{ ...RISCO, color: "rgba(250,236,212,.96)", textShadow: "0 2px 0 rgba(30,16,6,.9), 0 0 14px rgba(0,0,0,.6)" }}
          fonte="GRAFITI REAL · CIL IV 8259" fy={0.83} fonteSt={{ color: "#fff1d6", fontSize: 40, textShadow: "0 2px 10px rgba(0,0,0,.95), 0 0 3px rgba(0,0,0,.9)" }} />
      </Preso>
    ) });
}
// 6 · 21,3–23,35 · Iris serve vinho e olha para o outro lado em «ella no lo quiere»; nome à esquerda dela
// vida: o fio de vinho escorre (turbulência), a lamparina do balcão dança, poeira no sol da porta, pássaros no céu lá fora
{
  const n = "b3-07-iris-barra";
  F("6", 21.3, 23.35, { nome: n, cam: [kc(21.3, -16, 10, 0.15), kc(23.4, 0, 0, 0.55, "l")],
    fx: [
      chama(n, "vinho6", 600, 592, 46, 86, ds(n, 2), 3), luz(994, 600, ds(n, 1), 120, "rgba(255,180,100,.75)", 0.35, 0.18, 4),
      poeira(1120, 120, 1520, 760, ds(n, 1) - 0.5, 36, 11, "255,240,214", 0.75), passaros(3, 1560, 150, 21.0, ds(n, 0) - 1, -150, 8, 13, 5, 3.3),
    ] },
    { tela: (t) => nome(t, "IRIS", "ESCLAVA", 21.45, 470, 260, 23.35) });
}
// 7 · 23,35–25,33 · Successus no tear «le ruega que tenga piedad» (clipe da abertura); nome à direita do rosto
V("7", 23.35, 25.33, "real/r12-successus", 0, 1, { tela: (t) => nome(t, "SUCCESSUS", "TEJEDOR", 23.42, 1450, 240, 25.33) });
// 7b · 25,33–28,96 · «Lo escribió su rival. Adiós»: volta ao sorriso do rival, em câmera lenta (fim do k5 com quadros
// intermediários, k5-sorriso-lento.mp4) e mais perto do rosto do que no plano 4
P.push({ id: "7b", a: 25.33, b: 28.96, fundo: () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "46% 0%", transform: "scale(1.16)" }}>
    <Clip src="cap2/k5-sorriso-lento" a={25.33} b={28.96} />
  </div>
) });
// 8 · 28,96–33,32 · CORTE SECO PARA HOJE: a parede de recados de uma cantina no México; o rapaz lê e ri sem graça. Entra com um
// soco de câmera (0,35 s) e depois desliza para a parede; em «con tu nombre» um círculo de marcador vermelho no recado do coração.
// Sem paralaxe (os amigos de trás se desdobrariam); vida: as lâmpadas do varal piscam, o papel picado balança
{
  const n = "b3-06-cantina";
  const cam = [kc(28.96, 40, -10, 1.6), kc(29.32, 30, 0, 0.45, "o"), kc(33.4, 100, -8, 0.95, "l")];
  const lamp: [number, number][] = [[24, 112], [80, 108], [132, 96], [260, 72], [352, 68], [452, 48], [612, 32], [696, 14], [772, 64], [800, 176], [560, 150], [180, 190]];
  F("8", 28.96, 33.32, { nome: n, plano: 9.22, cam, tom: "saturate(1.08) contrast(1.04)",
    fx: [
      chama(n, "picado8", 390, 180, 760, 120, 9.22, 6),
      ...lamp.map(([x, y], i) => luz(x, y, 9.22, 26, "rgba(255,214,150,.95)", 0.45, 0.45, i * 1.7 + 0.3)),
    ] },
    { tela: (t) => (t >= 32.05 ? <Preso c={camDe(cam, t)} px={1320} py={352} d={9.22} w={230} h={190}><Circulo t={t} from={32.1} w={230} h={190} /></Preso> : null) });
}
// 9 · 33,32–36,3 · Successus lê e se ofende (Kling)
V("9", 33.32, 36.3, "cap2/k6-successus-lee", 0, 1.0);
// 10 · 36,3–40,33 · ele risca a resposta; o balão do chat (verde, como a mensagem 2) no alto à direita, longe do rosto; troca a
// frase em «No compitas»
{
  const b1 = ["«Envidioso, ¿por qué", "te metes?»"], b2 = ["«No compitas con", "uno más guapo.»"];
  V("10", 36.3, 40.33, "cap2/k7-successus-responde", 0, 0.755, { tela: (t) => {
    const troca = t >= 38.02, o = troca ? outC((t - 38.02) / 0.15) : 1;
    return (
      <div style={{ position: "absolute", right: 70, top: 64, opacity: o }}>
        <Bolha quem="2 · SUCCESSUS" esq={false} linhas={troca ? b2 : b1} from={troca ? 38.02 : 36.36} t={t} fs={54}
          fonte={{ fontFamily: "Baloo", fontWeight: 800, color: "#17200f" }} rodape="CIL IV 8259" />
      </div>
    );
  } });
}
// 11 · 40,33–46,92 · CIL IV 8258 em cartão de reboco (o componente do S15 da abertura) sobre a taberna desfocada: o latim se
// escreve em «cerró la discusión» e cada linha vira espanhol na voz
{
  const filas: Fila[] = [
    { la: "DIXI, SCRIPSI:", es: "LO DIJE, LO ESCRIBÍ:", w: [40.75, 41.1], v: 42.72 },
    { la: "AMAS HIREDEM", es: "AMAS A IRIS,", w: [41.1, 41.4], v: 44.22, hl: 44.78 },
    { la: "QUAE TE NON CURAT", es: "QUE NO TE HACE CASO", w: [41.4, 41.7], v: 45.12 },
  ];
  P.push({ id: "11", a: 40.33, b: 46.92, fundo: (t) => <Borrado foto="b3-01-taberna" t={t} a={40.33} b={46.92} s0={1.22} s1={1.3} ox={-40} oy={60} luz={0.4} />,
    tela: (t) => (
      <div style={{ position: "absolute", left: 400, top: 120 }}>
        <Reboco w={1120} h={560} from={40.4} t={t}>
          <Escrito w={1120} h={560} filas={filas} y0={0.2} lh={0.22} fs={0.115} esK={1.05} la={RISCO} fonte="GRAFITI REAL · CIL IV 8258" fy={0.8}
            fonteSt={{ color: "#3e3026", fontSize: 40 }} />
        </Reboco>
      </div>
    ) });
}
// 12 · 46,92–49,52 · «Y firmó con su nombre: Severus»: a assinatura grande se risca na parede (47,95–48,95); recuo lento
{
  const n = "b3-02-pared";
  const cam = [kc(46.92, 60, 40, 1.1), kc(49.6, 44, 30, 0.6, "o")];
  F("12", 46.92, 49.52, { nome: n, plano: ds(n, 2), cam, luzCena: (t) => fogo(t, 0.05),
    fx: [luz(160, 340, ds(n, 2), 320, "rgba(255,170,80,.6)", 0.36, 0.18, 6), chama(n, "fogo12b", 218, 320, 60, 90, ds(n, 2), 5),
      poeira(400, 200, 1000, 800, ds(n, 2) - 1, 26, 9, "255,226,180", 0.5)] },
    { tela: (t) => <Preso c={camDe(cam, t)} px={690} py={560} d={ds(n, 2)} w={1100} h={240}><Assinatura t={t} a={47.95} b={48.95} w={1100} h={240} /></Preso> });
}
// 13 · 49,52–52,2 · «No sabemos quién se quedó con Iris»: Iris atravessa a taberna e sai (clipe da abertura)
V("13", 49.52, 52.2, "real/r13-taberna", 0, 0.9);
// 13b · 52,2–54,76 · «Ni siquiera sabemos qué pensaba ella»: o rosto dela de perto (a foto do balcão), aproximação lentíssima,
// sem paralaxe; dissolução curta de entrada. Vida: o vinho escorre e a lamparina pulsa fora de foco
{
  const n = "b3-07-iris-barra";
  F("13b", 52.2, 54.76, { nome: n, plano: 13, cam: [kc(51.9, 4, -404, 4.0), kc(54.9, -10, -416, 4.6, "l")], luzCena: (t) => fogo(t, 0.025),
    fx: [chama(n, "vinho13", 600, 592, 46, 86, 13, 3), poeira(820, 140, 1250, 560, 13, 22, 13, "255,240,214", 0.6)] }, { fade: 0.4 });
}
// 14 · 54,76–60,79 · Iris sozinha varrendo de madrugada, olha a parede: plano longo e calmo, empurrão lento para ela
// vida: o dia nasce na porta (a luz azul clareia), pássaros cruzam o céu da porta, lamparina da parede e do canto dançam,
// a vassoura levanta pó, poeira no feixe da porta
{
  const n = "b3-08-iris-sola";
  F("14", 54.76, 60.79, { nome: n, cam: [kc(54.76, -30, 10, 0.05), kc(60.9, 12, -10, 1.1, "l")],
    fx: [
      mancha(0, 90, 520, 930, ds(n, 1) - 0.3, (t) => 0.1 + 0.32 * lin(t, 55.0, 60.5), 1, "196,214,255"),
      nevoa(130, 420, ds(n, 0) - 0.5, 700, 260, 85, 0.6, 2, "214,226,246"), nevoa(-200, 560, ds(n, 0) - 0.5, 600, 200, 70, 0.5, 5, "214,226,246"),
      passaros(3, 330, 230, 56.4, ds(n, 0) - 1, -150, -10, 14, 17, 3.6, "24,28,40", 0.85),
      mancha(0, 90, 300, 700, ds(n, 1) - 0.2, (t) => -0.5 * nublado(t, 56.2, 57.8, 0.7), 1), mancha(60, 640, 700, 930, ds(n, 2) + 0.2, (t) => -0.45 * nublado(t, 56.3, 57.9, 0.7), 1),
      fumo(932, 100, ds(n, 1) - 0.1, 160, 18, 0.35, 6, "200,196,190", 3.4),
      feixe(170, 430, ds(n, 2) + 0.4, 1000, 230, 34, -2.6, 54.76, "214,228,255", 0.42), feixe(190, 300, ds(n, 2) + 0.4, 820, 120, 24, -2.0, 54.76, "226,236,255", 0.3),
      passaros(4, 200, 170, 55.6, ds(n, 0) - 1, -70, -4, 11, 7, 3.0, "24,28,40", 0.8), passaros(2, 220, 120, 58.2, ds(n, 0) - 1, -60, 3, 10, 9, 2.8, "24,28,40", 0.7),
      luz(932, 130, ds(n, 1), 200, "rgba(255,180,100,.85)", 0.45, 0.3, 3), chama(n, "lamp14", 932, 118, 40, 60, ds(n, 1), 4),
      luz(16, 760, ds(n, 3), 90, "rgba(255,180,100,.8)", 0.4, 0.2, 5),
      fumo(880, 950, ds(n, 3), 170, 70, 0.48, 4, "206,190,166", 3.2), fumo(820, 960, ds(n, 3), 130, 60, 0.36, 8, "206,190,166", 4.0),
      poeira(60, 260, 900, 900, ds(n, 2) + 0.3, 90, 15, "226,236,255", 0.95), poeira(500, 200, 1100, 800, ds(n, 2) - 0.3, 30, 16, "255,236,210", 0.6),
    ] }, { fade: 0.35 });
}
// 15 · 60,79–65,33 · a cinza e a pedra-pomes entram e cobrem a base da parede (Kling, mais lento)
V("15", 60.79, 65.33, "cap2/k8-ceniza-taberna", 0, 0.67);
// 16 · 65,33–70,09 · «las paredes hablaban de todo»: o aviso eleitoral sendo pintado; a câmera sobe devagar pela parede
// vida: pássaros sobre o Vesúvio, sombra de nuvem que atravessa a parede e a rua, um pingo de tinta fresca escorre, poeira da rua
{
  const n = "b3-10-votos";
  F("16", 65.33, 70.09, { nome: n, plano: 21.38, cam: [kc(65.33, -14, 24, 0.3), kc(70.2, 14, -14, 1.5, "l")],
    fx: [
      passaros(5, 1250, 110, 65.0, ds(n, 0) - 1, 75, -5, 14, 11, 3.1), passaros(3, 1500, 190, 66.8, ds(n, 0) - 1, -55, 4, 11, 13, 3.4),
      passaros(3, 1700, 120, 65.6, ds(n, 2) - 0.5, -330, 14, 20, 21, 4.2, "40,34,30", 0.9),
      ...sombra(n, [1, 2, 3], -500, 380, 65.33, 330, 900, 700, 0.55, 21.38), ...sombra(n, [1, 2, 3], -2100, 520, 65.33, 330, 700, 520, 0.4, 21.38),
      pingo(872, 452, 21.38, 65.6, 4.2, 70), pingo(560, 448, 21.38, 66.4, 3.6, 46),
      poeira(1120, 520, 1536, 900, 21.38, 50, 17, "250,236,210", 0.85), nevoa(1300, 820, 21.38, 600, 120, 40, 0.22, 3, "232,220,200"),
    ] });
}
// 16b · 70,09–70,86 · «votos»: corte seco e perto, na faixa vermelha e no pintor (sem paralaxe)
{
  const n = "b3-10-votos";
  F("16b", 70.09, 70.86, { nome: n, plano: 10, cam: [kc(70.09, 40, -280, 3.5), kc(70.9, 52, -288, 4.0, "l")],
    fx: [pingo(872, 452, 10, 65.6, 4.2, 70)] });
}
// 16c · 70,86–71,71 · «gladiadores»: corte seco; a câmera avança rápido; a areia levanta dos pés (sem paralaxe)
{
  const n = "b3-11-gladiadores";
  F("16c", 70.86, 71.71, { nome: n, plano: 12, cam: [kc(70.86, 0, 10, 0.2), kc(71.75, 10, -4, 1.4, "o")],
    fx: [lufada(220, 900, 12, 70.7, 1), lufada(1020, 860, 12, 70.95, 2), lufada(600, 940, 12, 71.15, 3), lufada(1320, 840, 12, 70.8, 4),
      poeira(100, 500, 1500, 1000, 11.5, 40, 19, "236,220,190", 0.6)] });
}
// 16d · 71,71–73,8 · «pan»: corte seco no forno; o pão segura até o fim e escurece. Vida: o fogo do forno dança, a luz pulsa no
// padeiro, o ar treme sobre a boca do forno, vapor sobe dos pães
{
  const n = "b3-12-pan";
  F("16d", 71.71, 73.8, { nome: n, cam: [kc(71.71, 14, 6, 0.3), kc(73.9, -4, -4, 0.85, "l")], luzCena: (t) => fogo(t, 0.07),
    fx: [
      luz(1400, 420, ds(n, 2), 420, "rgba(255,150,60,.6)", 0.42, 0.2, 7), chama(n, "forno16", 1400, 410, 250, 190, ds(n, 2), 8), faiscas(1390, 430, ds(n, 2), 8, 160, 9),
      chama(n, "calor16", 1340, 300, 300, 150, ds(n, 2), 4),
      fumo(1180, 740, ds(n, 2), 220, 40, 0.22, 2, "245,240,232", 4.0), fumo(860, 760, ds(n, 2), 200, 36, 0.2, 5, "245,240,232", 4.6), fumo(1300, 820, ds(n, 2), 210, 40, 0.2, 6, "245,240,232", 3.8),
    ] });
}
export const PLANOS_CAP2 = P;

// ---------- por cima: entrada do preto, clarão do corte para hoje, escurecer no pão ----------
const SobreCap2: React.FC<{ t: number }> = ({ t }) => {
  const mf = useContext(ModoFilme);
  const preto = mf ? (mf.saida ? lin(t, 72.7, 73.75) : 0) : Math.max(1 - lin(t, 0, 0.5), lin(t, 72.7, 73.75));
  const clarao = t >= 28.96 && t < 29.1 ? 0.55 * (1 - lin(t, 28.96, 29.1)) : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {clarao > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: clarao }} /> : null}
      {preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto }} /> : null}
    </AbsoluteFill>
  );
};

const PlanoView: React.FC<{ p: Plano; t: number; o: number }> = ({ p, t, o }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
    {p.fundo(t)}
  </AbsoluteFill>
);
export const FilmeCap2: React.FC = () => {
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
      <SobreCap2 t={t} />
      {useContext(ModoFilme) ? null : <Caption W={Wd as Word[]} top={() => 860} />}
    </AbsoluteFill>
  );
};
// para o conferidor: a câmera de cada foto
export const fotoCam = (p: Plano, t: number): Cam3 | null => (p.fotoCam ? camDe(p.fotoCam, t) : null);
