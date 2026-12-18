// ECL1 «Pompeya, la última semana» · trecho 2 «AÑO 62 · EL PRIMER AVISO» (77,9 s, 16:9) no nível BARATO: 4 clipes Kling
// (public/edt/ecl1/cap1/k*.mp4) + 3 clipes da abertura (real/) e o resto FOTOS realistas animadas aqui (pedido: H/MONTADOR-cap1.md;
// entrega: H/MONTAGEM-cap1.md). Composição EdtEcl1Cap1; voz em palavras-cap1.json; efeitos em som/ecl1-cap1.json.
// Foto com vida, não slide: cada foto vai fatiada em 4 camadas de profundidade (public/edt/ecl1/cap1/prof/, fatiar-profundidade.py)
// e a câmera anda devagar com paralaxe de verdade, cada plano com um movimento diferente (empurrão, lateral, recuo, subida);
// a vida vem do ambiente, projetado na profundidade certa: fogo que treme (luz que pulsa na cena + chama deformada por
// turbulência), fumaça e névoa que andam, bafo no frio, fagulhas, poeira na luz, água que brilha. Gente realista NUNCA desliza:
// pessoa que se mexe é só nos clipes. Corte seco entre lugares; dissolução só na passagem do tempo (62 → 79) e na casa vazia.
import React, { useContext } from "react";
import { ModoFilme } from "./modo-filme";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption, FPS, camAt } from "../../ponzi/motor";
import type { Key } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL, Nome, SeloTela, Vira } from "./filme";
import type { Frase } from "./filme";
import PROF from "./prof-cap1.json";
import Wd from "./palavras-cap1.json";

const W = 1920, H = 1080, D = "edt/ecl1/cap1/";
type Word = { text: string; start: number; end: number };
export const FIM_CAP1 = 78.0; // fim da voz (76,94) + 1 s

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
const sombra = (nome: string, fat: number[], x0: number, y0: number, t0: number, v: number, lw: number, lh: number, o: number): Fx[] =>
  fat.map((i) => ({ d: DS[nome][i] - 0.0005, r: (t, c) => {
    const d = DS[nome][i], q = proj(c, 768, 512, d), bw = 2100 * q.k, bh = 1400 * q.k, bl = q.x - bw / 2, bt = q.y - bh / 2;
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
// carimbo em etiqueta de papel (o vermelho em multiply some no fundo movimentado); fs = letra do carimbo
const Etiqueta: React.FC<{ txt: string; from: number; fs: number; rot: number }> = ({ txt, from, fs, rot }) => {
  const t = useCurrentFrame() / FPS, p = outC((t - from) / 0.12), w = txt.length * fs * 0.56 + fs * 1.2;
  return (
    <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(${rot}deg) scale(${0.9 + 0.1 * p})`, opacity: p,
      boxShadow: "0 10px 24px rgba(0,0,0,.6)", isolation: "isolate" }}>
      <Stamp txt={txt} from={from} rot={0} w={w} h={fs / 0.55} />
    </div>
  );
};
// título do capítulo no céu da vista
const TituloCap: React.FC<{ t: number }> = ({ t }) => {
  const mf = useContext(ModoFilme);
  const e1 = outC((t - 0.45) / 0.6), e2 = outC((t - 0.95) / 0.6), o = 1 - lin(t, 3.6, 4.15);
  if (mf || t < 0.45 || o <= 0) return null;
  const sombra = "0 6px 26px rgba(0,0,0,.75), 0 3px 0 #3a2210";
  return (
    <div style={{ position: "absolute", left: 96, top: 64, opacity: o }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 132, color: "#fff4dc", letterSpacing: 10, lineHeight: 1, textShadow: sombra,
        opacity: e1, transform: `translateY(${(1 - e1) * 24}px)` }}>AÑO 62</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 60, color: "#ffd27a", letterSpacing: 12, marginTop: 16, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.85), 0 2px 0 #3a2210", opacity: e2, transform: `translateY(${(1 - e2) * 18}px)` }}>EL PRIMER AVISO</div>
    </div>
  );
};
// linha do tempo das tabuinhas: 15 d. C. → 62 d. C., para pouco antes da rachadura de 5 FEB 62
const Linha: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 250, x1 = 1500, xr = 1640, y = 455, p = outC(lin(t, 39.76, 41.6)), xe = x0 + (x1 - x0) * p;
  const veu = lin(t, 39.45, 39.85), q = lin(t, 43.73, 43.85), sai = 1 - lin(t, 45.0, 45.2);
  const rot: React.CSSProperties = { position: "absolute", fontFamily: CINZEL, fontWeight: 800, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.9)" };
  const anos = [20, 30, 40, 50, 60];
  return (
    <AbsoluteFill style={{ opacity: sai }}>
      <AbsoluteFill style={{ background: "rgba(14,9,5,.72)", opacity: veu }} />
      {veu > 0.5 ? (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={x0} y1={y} x2={xe} y2={y} stroke="#f1dfbd" strokeWidth={9} strokeLinecap="round" />
          {anos.map((a) => { const x = x0 + ((a - 15) / 47) * (x1 - x0); return x <= xe ? <line key={a} x1={x} y1={y - 16} x2={x} y2={y + 16} stroke="#f1dfbd" strokeWidth={5} /> : null; })}
          <circle cx={x0} cy={y} r={15} fill="#f1dfbd" />
          {p >= 1 ? <circle cx={x1} cy={y} r={15} fill="#f1dfbd" /> : null}
          {t >= 42.4 ? <line x1={x1 + 22} y1={y} x2={x1 + 22 + (xr - x1 - 60) * outC(lin(t, 42.4, 43.2))} y2={y} stroke="#f1dfbd" strokeWidth={6} strokeDasharray="6 14" opacity={0.75} /> : null}
          {q > 0 ? (
            <polyline points={`${xr},${y - 150} ${xr - 18},${y - 92} ${xr + 14},${y - 40} ${xr - 12},${y + 8} ${xr + 16},${y + 58} ${xr - 10},${y + 108} ${xr + 6},${y + 150}`}
              fill="none" stroke="#ff6a3d" strokeWidth={10} strokeLinejoin="miter" strokeDasharray={420} strokeDashoffset={420 * (1 - q)} />
          ) : null}
        </svg>
      ) : null}
      {t >= 39.85 ? <div style={{ ...rot, left: x0 - 130, top: y + 44, width: 260, textAlign: "center", fontSize: 58, color: "#f6ead2", opacity: outC((t - 39.85) / 0.3) }}>15 d. C.</div> : null}
      {p >= 1 ? <div style={{ ...rot, left: x1 - 150, top: y + 44, width: 300, textAlign: "center", fontSize: 58, color: "#f6ead2", opacity: outC((t - 41.6) / 0.3) }}>62 d. C.</div> : null}
      {q > 0 ? <div style={{ ...rot, left: xr - 260, top: y - 262, width: 520, textAlign: "center", fontSize: 70, color: "#ff8a5c", opacity: q,
        transform: `scale(${1 + 0.25 * (1 - outC((t - 43.73) / 0.18))})` }}>5 FEB 62</div> : null}
      {q > 0 ? <div style={{ ...rot, left: xr - 260, top: y + 170, width: 520, textAlign: "center", fontSize: 44, color: "#ffb99a", letterSpacing: 4, opacity: lin(t, 43.9, 44.2) }}>TERREMOTO</div> : null}
    </AbsoluteFill>
  );
};
const TINTA_CLARA: React.CSSProperties = { fontFamily: FELL, color: "#f4e6c8", textShadow: "0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)" };

// ---------- planos ----------
// F = foto fatiada (Foto), V = clipe; fade = dissolução de entrada (s); tela = texto por cima (tempo absoluto)
export type Plano = { id: string; a: number; b: number; fade?: number; fundo: (t: number) => React.ReactNode; tela?: (t: number) => React.ReactNode; fotoCam?: Key[]; foto?: string; plano?: number };
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const ds = (n: string, i: number) => DS[n][i];
const fogo = (t: number, k = 0.07) => 1 + k * ru(t, 3) + 0.02 * Math.sin(t * 2.1);

// 1 · 0–4,2 · Pompeia na madrugada de inverno: empurrão lento descendo para a cidade; fumaça das cozinhas, névoa que anda; título
{
  const n = "c1-01-vista";
  F("1", 0, 4.2, { nome: n, cam: [kc(0, 0, -16, 0), kc(4.4, 0, 10, 0.9, "l")], tom: "saturate(0.92)",
    fx: [
      // a cidade de longe e o céu ficam na mesma fatia (d 40); névoa da base do vulcão na frente dela, a rasteira na frente da cidade perto
      nevoa(600, 360, ds(n, 1) - 1, 1500, 120, 14, 0.42, 1), nevoa(1250, 395, ds(n, 1) - 1, 1100, 90, -10, 0.36, 2),
      nevoa(500, 590, ds(n, 2) - 0.2, 1200, 110, 18, 0.2, 3),
      fumo(492, 470, ds(n, 1) - 0.5, 150, 22, 0.42, 1), fumo(300, 485, ds(n, 1) - 0.5, 130, 20, 0.38, 2), fumo(810, 450, ds(n, 1) - 0.5, 120, 18, 0.36, 3),
      fumo(1062, 425, ds(n, 1) - 0.5, 120, 18, 0.36, 4), fumo(1455, 560, ds(n, 2), 150, 22, 0.4, 5), fumo(215, 560, ds(n, 2), 130, 20, 0.34, 6),
      fumo(680, 520, ds(n, 1) - 0.5, 120, 18, 0.32, 7),
    ] }, { tela: (t) => <TituloCap t={t} /> });
}
// 2 · 4,2–7,6 · o braseiro na rua: câmera lateral (da direita para a esquerda) com leve avanço; fogo, fagulhas, fumaça e bafo
{
  const n = "c1-02-brasero";
  F("2", 4.2, 7.6, { nome: n, cam: [kc(4.2, 16, 0, 0.3), kc(7.6, -14, -4, 0.5, "l")], luzCena: (t) => fogo(t, 0.03),
    fx: [
      fumo(630, 600, ds(n, 2), 300, 40, 0.3, 11, "200,196,190", 4.2),
      luz(625, 640, ds(n, 2), 260, "rgba(255,170,80,.75)", 0.42, 0.18, 1), chama("c1-02-brasero", "fogo2", 625, 625, 150, 110, ds(n, 2), 6),
      faiscas(625, 615, ds(n, 2), 10, 230, 2),
      bafo(450, 432, ds(n, 1), -60, -50, 2.7, 0.4), bafo(705, 392, ds(n, 1), -40, -60, 3.1, 1.6),
    ] });
}
// 3 · 7,6–11,3 · o casal junto ao braseiro: RECUO lento (a câmera sai de perto do fogo); luz do fogo pulsando nos rostos
{
  const n = "c1-03-hogar";
  F("3", 7.6, 11.3, { nome: n, cam: [kc(7.6, 0, 16, 0.6), kc(11.3, 0, 0, 0.1, "o")], luzCena: (t) => fogo(t, 0.08),
    fx: [
      luz(660, 690, ds(n, 3), 520, "rgba(255,150,60,.55)", 0.4, 0.2, 2), chama("c1-03-hogar", "fogo3", 662, 700, 240, 150, ds(n, 3), 7),
      faiscas(660, 690, ds(n, 3), 12, 260, 5), luz(1400, 500, ds(n, 1), 80, "rgba(255,190,110,.8)", 0.35, 0.15, 6),
    ] });
}
// 4 · 11,3–13,4 · Sêneca à lamparina: empurrão para o rosto e a pena; a chama da lamparina dança e a luz pulsa
{
  const n = "c1-04-seneca";
  F("4", 11.3, 13.4, { nome: n, cam: [kc(11.3, -6, 8, 0), kc(13.4, 14, -10, 0.5, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [luz(364, 600, ds(n, 2), 330, "rgba(255,170,80,.6)", 0.38, 0.18, 3), chama("c1-04-seneca", "fogo4", 364, 590, 90, 110, ds(n, 2), 5)] },
    { tela: (t) => nome(t, "SÉNECA", "FILÓSOFO", 12.55, 1500, 440) });
}
// 5 · 13,4–17,0 · o terremoto no fórum (Kling): corte seco com estrondo; o tremor começa logo depois do corte, a estátua cai em «derrumbó»
P.push({ id: "5", a: 13.4, b: 17.0, fundo: () => <Clip src="cap1/k1-terremoto" a={13.4} b={17.0} de={1.8} vel={0.86} /> });
// 6 · 17,0–23,2 · o texto real de Sêneca: o latim se escreve e vira espanhol, uma frase por vez; fundo = Sêneca desfocado
{
  const la = [{ t: "…hibernis diebus, quos vacare", w: [17.02, 17.34] as [number, number] }, { t: "a tali periculo maiores nostri", w: [17.34, 17.66] as [number, number] },
    { t: "solebant promittere.", w: [17.66, 17.9] as [number, number] }];
  const frases: Frase[] = [
    { l: ["en días de invierno,"], a: 18.5, b: 19.28 },
    { l: ["que nuestros", "antepasados prometían"], a: 19.28, b: 20.95 },
    { l: ["libres", "de ese peligro"], a: 21.0, b: 23.2, hl: 21.71 },
  ];
  P.push({ id: "6", a: 17.0, b: 23.2,
    fundo: (t) => {
      const s = 1.06 + 0.05 * lin(t, 17.0, 23.2);
      // foto 3:2 cobrindo o quadro (1920 × 1280 · s), rosto um pouco abaixo do centro
      return <Img src={staticFile(`${D}c1-04-seneca.jpg`)} maxRetries={10} style={{ position: "absolute", left: (W - 1920 * s) / 2, top: (H - 1280 * s) / 2 + 40,
        width: 1920 * s, height: 1280 * s, filter: "blur(11px) brightness(0.42) saturate(0.85)" }} />;
    },
    tela: () => (
      <div style={{ position: "absolute", left: 310, top: 90 }}>
        <Vira w={1300} h={720} la={la} laSt={TINTA_CLARA} laFs={76} sai={18.42} frases={frases} esFs={96} fonte="TEXTO REAL · SÉNECA, CUESTIONES NATURALES 6.1"
          fonteFs={44} fonteSt={{ color: "#e9d3a6", textShadow: "0 2px 10px rgba(0,0,0,.95)" }} />
      </div>
    ) });
}
// 7 · 23,2–25,6 · o rebanho morto e o pastor parado: lateral lenta da esquerda para a direita; névoa rasteira; «600» em «seiscientas»
{
  const n = "c1-05-ovejas";
  F("7", 23.2, 25.6, { nome: n, cam: [kc(23.2, -14, 4, 0.25), kc(25.6, 14, -4, 0.4, "l")], tom: "saturate(0.88)",
    // conserto 1: o vapor que matou o rebanho corre rente ao chão entre as ovelhas, a sombra de uma nuvem atravessa o campo,
    // corvos cruzam ao longe e a fumaça do vulcão sobe (o vulcão está na fatia 1; o céu, fatia 0, não recebe sombra)
    fx: [nevoa(500, 470, ds(n, 1) - 0.5, 1400, 110, 22, 0.4, 4), nevoa(1250, 520, ds(n, 2) + 0.3, 1100, 90, 16, 0.3, 5),
      nevoa(300, 640, ds(n, 2) - 0.3, 1000, 90, 26, 0.22, 6),
      bruma("bruma7a", 640, 8.5, 320, 23.2, 105, 0.6, 3), bruma("bruma7b", 480, 20, 170, 23.2, 80, 0.5, 8),
      ...sombra(n, [1, 2, 3], 100, 700, 23.2, 520, 1100, 650, 0.88),
      fumo(1020, 150, ds(n, 1) - 0.3, 260, 60, 0.3, 9, "176,174,172", 6),
      passaros(5, 1300, 250, 23.2, 30, -150, -8, 13, 4)] },
    { tela: (t) => (t >= 24.14 ? <div style={{ position: "absolute", left: 1470 - 230, top: 400 - 120 }}><Stamp txt="600" from={24.14} rot={-8} w={460} h={240} /></div> : null) });
}
// 8 · 25,6–27,7 · «las estatuas se partieron»: o fim do mesmo clipe, mais perto da estátua caída (outro enquadramento)
P.push({ id: "8", a: 25.6, b: 27.7, fundo: () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "62% 58%", transform: "scale(1.32)" }}>
    <Clip src="cap1/k1-terremoto" a={25.6} b={27.7} de={3.6} vel={0.68} />
  </div>
) });
// 9 · 27,7–31,6 · o homem que anda fora de si na poeira (Kling, um pouco mais lento)
P.push({ id: "9", a: 27.7, b: 31.6, fundo: () => <Clip src="cap1/k2-aturdido" a={27.7} b={31.6} vel={0.77} /> });
// 10 · 31,6–33,8 · Cecílio escreve (clipe da abertura); nome à esquerda, segue no plano seguinte (mesmo lugar, mesma pessoa)
P.push({ id: "10", a: 31.6, b: 33.8, fundo: () => <Clip src="real/r14-cecilio" a={31.6} b={33.8} de={0.4} />,
  tela: (t) => nome(t, "CECILIO", "BANQUERO", 32.9, 450, 230, 34.75) });
// 11 · 33,8–36,5 · a mesa treme, as tabuinhas e as moedas caem em «algo se detuvo» (Kling)
P.push({ id: "11", a: 33.8, b: 36.5, fundo: () => <Clip src="cap1/k3-cecilio-tiembla" a={33.8} b={36.5} de={0.3} />,
  tela: (t) => nome(t, "CECILIO", "BANQUERO", 32.9, 450, 230, 34.75) });
// 12 · 36,5–45,2 · as tabuinhas de perto: empurrão (a vela pulsa); selo; depois véu escuro e a linha do tempo desenhada por código
{
  const n = "c1-07-tablillas";
  F("12", 36.5, 45.2, { nome: n, cam: [kc(36.5, 8, -8, 0), kc(39.7, -4, 6, 0.75, "io"), kc(45.2, -8, 8, 0.85, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [luz(240, 120, ds(n, 1), 420, "rgba(255,170,80,.6)", 0.4, 0.2, 4), chama("c1-07-tablillas", "fogo12", 238, 70, 90, 120, ds(n, 1), 5)] },
    { tela: (t) => (
      <>
        {t >= 37.3 && t < 39.6 ? <SeloTela s={{ a: 37.3, b: 39.6, titulo: "153 TABLILLAS", sub: "HALLADAS EN SU CASA EN 1875" }} t={t} /> : null}
        {t >= 39.4 ? <Linha t={t} /> : null}
      </>
    ) });
}
// 13 · 45,2–48,7 · a cadeira vazia: empurrão MUITO lento; poeira girando no feixe de luz (dissolução curta: a casa ficou vazia)
{
  const n = "c1-08-silla";
  // conserto 1: o sol do pátio abre, uma nuvem passa e a luz da casa vazia cai e volta (pátio, feixe e a sala inteira)
  const sol = (t: number) => 0.6 * sst((t - 45.3) / 0.9) - 1.6 * nublado(t, 46.4, 47.6, 0.8);
  F("13", 45.2, 48.7, { nome: n, cam: [kc(44.9, -8, 0, 0), kc(48.9, 4, -6, 0.55, "l")], luzCena: (t) => 1 + 0.1 * sol(t),
    fx: [poeira(260, 160, 760, 640, ds(n, 2) - 0.2, 46, 3), poeira(420, 260, 700, 560, ds(n, 1), 24, 8, "255,240,210", 0.6),
      mancha(0, 0, 430, 680, ds(n, 0) - 0.05, sol, 0.45), mancha(210, -120, 450, 720, ds(n, 1) - 0.05, sol, 0.35, "255,236,200", -41)] }, { fade: 0.45 });
}
// 14 · 48,7–52,0 · os pedreiros reconstroem (Kling, lento); segue por baixo da dissolução até 52,5
P.push({ id: "14", a: 48.7, b: 52.0, fundo: () => <Clip src="cap1/k4-reconstruir" a={48.7} b={52.6} vel={0.79} /> });
// 15 · 52,0–57,0 · dezessete anos depois: DISSOLUÇÃO (1 s) para o fórum em andaimes; a câmera SOBE devagar; poeira da obra;
// carimbo «AÑO 79 · TODAVÍA EN OBRA» em «diecisiete»
{
  const n = "c1-09-andamios";
  F("15", 52.0, 57.0, { nome: n, cam: [kc(51.5, 0, 20, 0.25), kc(57.0, 4, -14, 0.55, "l")],
    // conserto 1: a sombra de uma nuvem atravessa o fórum, pó sobe das pedras sendo trabalhadas, andorinhas cruzam o céu
    fx: [poeira(300, 540, 1500, 900, ds(n, 2), 40, 12, "240,226,200", 0.6), nevoa(900, 760, ds(n, 2) + 0.4, 1300, 120, 14, 0.18, 7, "232,220,196"),
      ...sombra(n, [1, 2, 3], -300, 600, 52.0, 460, 1300, 800, 0.8),
      fumo(1150, 735, ds(n, 2) - 0.1, 110, 26, 0.34, 21, "216,204,182", 2.3), fumo(1430, 740, ds(n, 2) - 0.1, 100, 24, 0.3, 22, "216,204,182", 2.7),
      fumo(200, 720, ds(n, 2) - 0.1, 90, 22, 0.28, 23, "216,204,182", 2.5),
      passaros(4, 500, 170, 52.0, 30, 170, -6, 9, 7, 5.5, "40,38,40", 0.8)] },
    { fade: 1.0, tela: (t) => (t >= 54.01 ? <div style={{ position: "absolute", left: 960 - 470, top: 150 }}><Etiqueta txt="AÑO 79 · TODAVÍA EN OBRA" from={54.01} fs={56} rot={-3} /></div> : null) });
}
// 16 · 57,0–61,5 · Julia com as contas diante da parede rachada: lateral lenta para a rachadura; poeira na luz da porta
{
  const n = "c1-10-julia-cuentas";
  // conserto 1: uma nuvem cobre o sol lá fora e a sala escurece, depois o sol volta mais forte (porta, mancha de luz no chão,
  // a sala inteira); reboco se solta da rachadura. A Julia só recebe a luz, nunca é deformada
  const sol = (t: number) => -nublado(t, 57.3, 58.9, 0.8) * (0.8 + 0.2 * Math.sin(t * 4.1)) + 0.55 * sst((t - 58.9) / 0.9) * (1 - sst((t - 60.4) / 0.9));
  F("16", 57.0, 61.5, { nome: n, cam: [kc(57.0, -13, 0, 0.3), kc(61.5, 15, -4, 0.45, "l")], luzCena: (t) => 1 + 0.27 * sol(t),
    fx: [poeira(0, 160, 300, 800, ds(n, 1), 26, 14, "255,244,220", 0.7),
      mancha(0, 20, 150, 730, ds(n, 0) - 0.05, sol, 0.5), mancha(120, 700, 420, 1024, ds(n, 1) - 0.05, sol, 0.4),
      mancha(-250, -100, 750, 1100, ds(n, 1) - 0.06, sol, 0.5),
      reboco([[944, 96], [1064, 216], [1164, 296], [1264, 376], [1324, 496], [1384, 636], [1444, 736]], 900, ds(n, 2) - 0.002, 14, 31)] });
}
// 17 · 61,5–63,15 · «rentar»: Julia mostra o quarto; a câmera segue o braço dela para a janela e o quarto. Plano curto e SEM
// paralaxe (d fixo): com paralaxe o homem da borda esquerda se desdobrava (dois narizes, quadro 63,13 s)
{
  const n = "c1-11-julia-renta";
  F("17", 61.5, 63.15, { nome: n, plano: 13, cam: [kc(61.5, -10, 0, 0.3), kc(61.8, -10, 0, 0.3), kc(63.15, 28, 8, 1.2, "o")],
    fx: [poeira(1180, 200, 1450, 620, 13, 20, 16, "255,248,228", 0.7)] });
}
// 18 · 63,15–67,2 · os banhos abertos ao público: empurrão ao longo do canal, descendo; a água ondula e brilha
{
  const n = "c1-12-banos";
  F("18", 63.15, 67.2, { nome: n, cam: [kc(63.15, -8, -10, 0), kc(67.2, -14, 10, 0.6, "l")],
    fx: [agua("c1-12-banos", "agua18", [[300, 615], [395, 615], [900, 975], [345, 975]], 8)] });
}
// 19 · 67,2–70,8 · «salió el anuncio»: Julia diante do anúncio (clipe da abertura)
P.push({ id: "19", a: 67.2, b: 70.8, fundo: () => <Clip src="real/r07-julia-piensa" a={67.2} b={70.8} de={1.0} /> });
// 20 · 70,8–74,2 · a mão risca a parede da taberna à lamparina: empurrão lateral para a mão; grãos de reboco caem do estilete
{
  const n = "c1-13-grafito";
  F("20", 70.8, 74.2, { nome: n, cam: [kc(70.8, -10, 4, 0), kc(74.2, 10, -4, 0.6, "l")], luzCena: (t) => fogo(t, 0.07),
    fx: [luz(1324, 170, ds(n, 2), 380, "rgba(255,170,80,.6)", 0.4, 0.2, 9), chama("c1-13-grafito", "fogo20", 1324, 150, 110, 140, ds(n, 2), 5), graos(1086, 500, ds(n, 1), 4)] });
}
// 21 · 74,2–78,0 · Iris atravessa a taberna (gancho), um pouco mais lento; some no escuro no fim
P.push({ id: "21", a: 74.2, b: 78.0, fundo: () => <Clip src="real/r13-taberna" a={74.2} b={78.0} vel={0.8} /> });
export const PLANOS_CAP1 = P;

// ---------- por cima: entrada do preto, clarão do terremoto, saída para o escuro ----------
const SobreCap1: React.FC<{ t: number }> = ({ t }) => {
  const mf = useContext(ModoFilme);
  const preto = mf ? (mf.saida ? lin(t, 76.9, 77.95) : 0) : Math.max(1 - lin(t, 0, 0.6), lin(t, 76.9, 77.95));
  const clarao = t >= 13.4 && t < 13.5 ? 0.6 * (1 - lin(t, 13.4, 13.5)) : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {clarao > 0 ? <AbsoluteFill style={{ background: "#fff3e0", opacity: clarao }} /> : null}
      {preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto }} /> : null}
    </AbsoluteFill>
  );
};

const PlanoView: React.FC<{ p: Plano; t: number; o: number }> = ({ p, t, o }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
    {p.fundo(t)}
  </AbsoluteFill>
);
export const FilmeCap1: React.FC = () => {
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
      <SobreCap1 t={t} />
      {useContext(ModoFilme) ? null : <Caption W={Wd as Word[]} top={() => 860} />}
    </AbsoluteFill>
  );
};
// para o conferidor: a câmera de cada foto
export const fotoCam = (p: Plano, t: number): Cam3 | null => (p.fotoCam ? camDe(p.fotoCam, t) : null);
