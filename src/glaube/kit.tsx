// Kit do Küster Konrad (canal alemão) no motor em camadas (../ponzi/motor.tsx), EM PÉ: quadro 1080×1920.
// Mundo: cenário 1024×1536 com altura HB = 2400 na câmera em z = 0 (1 px de tela por unidade em d = 10); sobra ≈ 260 px de
// cada lado e 240 em cima/embaixo para a câmera andar. Leve do kit do Ecos (src/ecos/kit.tsx + camadas.tsx), nas medidas daqui.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import type { Key, Layer } from "../ponzi/motor";

export const F = 10, HB = 2400, PW = 1024, PH = 1536;
export const PX = HB / PH;                       // px de tela por px da pintura, com a câmera em z = 0 (1,5625)
export type V2 = [number, number];

// ---------- estilo do canal ----------
export const FACE = "#f3e6c4", TINTA = "#111", RUBI = "#8e1b1b", AMBAR = "#f7c948", FOLHA = "#fbf4e2";
export const PLACA: React.CSSProperties = { fontFamily: "Anton", lineHeight: 1, background: FACE, color: TINTA, border: `8px solid ${TINTA}`,
  borderRadius: 10, boxShadow: "0 10px 0 rgba(0,0,0,.35)", padding: "10px 26px", textAlign: "center" };
export const CARTAO: React.CSSProperties = { fontFamily: "Anton", background: TINTA, color: FACE, borderLeft: `14px solid ${RUBI}`, padding: "10px 24px" };
export const PAPEL: React.CSSProperties = { fontFamily: "Anton", background: FOLHA, color: TINTA, border: `8px solid ${TINTA}`, boxShadow: "0 14px 0 rgba(0,0,0,.4)" };
export const CONTORNO: React.CSSProperties = { color: FACE, WebkitTextStroke: `12px ${TINTA}`, paintOrder: "stroke fill" };  // texto grande solto
export const FRAKTUR = "Fraktur";               // UnifrakturMaguntia (cabeçalho de Bíblia); a fonte do canal é "Anton"

// ---------- tempo e curvas ----------
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);                 // = power2.out do GSAP
export const backOut = (p: number, s = 1.7) => { const q = clamp(p) - 1; return (s + 1) * q * q * q + s * q * q + 1; };  // back.out(s)
export const useNow = () => useCurrentFrame() / 30;
// chave de câmera: tempo, alvo [x, y] de mundo, z (avanço), rotação, curva, deslocamento vertical
export const K = (t: number, [x, y]: V2, z: number, r = 0, e?: Key[5], dy = 0): Key => [t, x, y + dy, z, r, e];

// ---------- pintura ↔ mundo ----------
// ponto da pintura (px, py) numa fatia de profundidade d → mundo (com a câmera em z = 0 ele cai exatamente sobre a pintura)
export const Wp = (px: number, py: number, d: number): V2 => [((px - PW / 2) * PX * d) / F, ((py - PH / 2) * PX * d) / F];
// mundo (x, y) na profundidade d → ponto da pintura
export const plate = (x: number, y: number, d: number): V2 => [PW / 2 + (x * F) / d / PX, PH / 2 + (y * F) / d / PX];

// ---------- cenários ----------
// cenário inteiro (sem fatias): glaube/<src>.jpg
export const BG = (src: string, d = 10, h = HB, yw = 0): Layer => ({ src: src + ".jpg", x: 0, y: yw, h, d, cover: PW / PH });
// Distâncias das fatias de cada cenário, lidas na hora do empacotamento de public/glaube/prof/<cena>-prof.json
// (faixas[i][3] = d sugerido da fatia pi; p0 = fundo). Cenário ainda sem fatias não aparece aqui.
type Ctx = { keys(): string[]; (k: string): { faixas: number[][] } };
const PROF = (require as unknown as { context: (dir: string, sub: boolean, re: RegExp) => Ctx }).context("../../public/glaube/prof", false, /-prof\.json$/);
export const DS: Record<string, number[]> = Object.fromEntries(PROF.keys().map((k) => [k.replace(/^.*\//, "").replace(/-prof\.json$/, ""), PROF(k).faixas.map((f) => f[3])]));
// Cenário fatiado: prof/<nome>-p0.png (fundo, opaco) … p4 (frente), cada fatia na sua distância; na câmera em z = 0 todas coincidem
// com a pintura, e qualquer movimento dá paralaxe. Sem fatias ainda → cai no cenário inteiro (e avisa no console).
export const BGP = (nome: string, ds: number[] | undefined = DS[nome], h = HB): Layer[] => {
  if (!ds) { console.warn(`[glaube] ${nome}: sem fatias em public/glaube/prof; usando ${nome}.jpg inteiro`); return [BG(nome, 10, h)]; }
  return ds.map((d, i) => ({ src: `prof/${nome}-p${i}.png`, x: 0, y: 0, h, d, ...(i === 0 ? { cover: PW / PH } : {}) }));
};
// fatias sem desfoque de profundidade (no corte de um portal têm de ser idênticas à miniatura, que é nítida)
export const nitido = (L: Layer[]) => L.map((l) => ({ ...l, sharp: true }));

// ---------- camadas HTML no mundo ----------
// HTML com centro em (xw, yw) de mundo, ww × hw de mundo; render recebe o tamanho em px de tela (câmera em z = 0).
// O motor ancora camada HTML pelo CENTRO (base: true não serve para HTML): passe sempre o centro.
export const H = (render: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => {
  const w = (ww * F) / d, h = (hw * F) / d;
  return { html: render(w, h), w, h, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra };
};
// texto no mundo (placa, etiqueta, número), centro (xw, yw); size em px de tela em z = 0; entra com pulo em `from`;
// write = segundos para "escrever" da esquerda para a direita (0 = pulo). style: PLACA, CARTAO, CONTORNO ou o seu.
export const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0, to?: number): Layer => ({
  html: <TextAt txt={txt} size={size} style={style} from={from} write={write} />, w: size * txt.length * 0.55 + 80,
  x: (xw * F) / d, y: (yw * F) / d, h: size * 1.25 + 40, d, from, to, sharp: true,
});
const TextAt: React.FC<{ txt: string; size: number; style: React.CSSProperties; from: number; write: number }> = ({ txt, size, style, from, write }) => {
  const NOW = useNow();
  const p = write ? clamp((NOW - from) / write) : 1;
  const pop = write ? 1 : 0.6 + 0.4 * backOut((NOW - from) / 0.22, 2);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: size, lineHeight: 1.1, whiteSpace: "nowrap", textAlign: "center", color: FACE,
        clipPath: write ? `inset(-20% ${(1 - p) * 100}% -20% -5%)` : undefined, transform: `scale(${pop})`, ...style }}>{txt}</div>
    </div>
  );
};

// ---------- portais e mergulho ----------
// miniatura do cenário B (jpg inteiro, em pé 2:3) dentro da cena A: centro (xw, yw), profundidade d, altura hp em px de tela em z = 0
export const portal = (src: string, xw: number, yw: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".jpg", x: (xw * F) / d, y: (yw * F) / d, h: hp, d, sharp: true, ...extra,
});
// o cenário B desenhado num retângulo w × h (para portal com máscara própria: fechadura, página, janela via H + clipPath)
export const Cena: React.FC<{ bg: string; w: number; h: number; style?: React.CSSProperties }> = ({ bg, w, h, style }) => (
  <Img src={staticFile(`glaube/${bg}.jpg`)} maxRetries={10} style={{ width: w, height: h, objectFit: "cover", display: "block", ...style }} />
);
// Mergulho: a câmera sai de [de, z0] e voa em linha reta até o portal (altura hp em z = 0, profundidade d) encher o quadro na
// altura do cenário do plano seguinte (HB), de modo que o corte seco para B em t1 é invisível. Zoom de velocidade constante.
export const mergulho = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 8): Key[] => {
  const zEnd = d * (1 - hp / HB), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
