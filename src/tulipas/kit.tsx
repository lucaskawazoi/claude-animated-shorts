// Kit de planos do longo «tulipas» (The Economics Of) no visual do Short dos selos: motor em camadas ../ponzi/motor.tsx,
// quadro 16:9. Mundo: chão em y = G; câmera em z = 0 vê a camada de d = 10 em tamanho real (1 px por unidade).
// Um capítulo = um arquivo capN.tsx que exporta SHOTS com tempos absolutos (palavras.json).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { Key, Layer } from "../ponzi/motor";
import MED from "./medidas.json";

export const F = 10, G = 330, HW = 520; // chão a 80% da altura; pessoa inteira em d = 10 ≈ 48% do quadro

// largura/altura e centro da cabeça (fração da imagem) de cada recorte, medidos por ferramentas/medir.py
const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null }>;
const med = (src: string) => { const m = DIM[src]; if (!m) throw new Error("sem medida: " + src); return m; };

// pessoa (ou objeto) de pé no chão, em x de mundo; hw = altura em mundo
export const P = (src: string, xw: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (G * F) / d, h: (hw * F) / d, d, base: true, life: 1, shadow: true, ...extra,
});
// objeto solto com centro em (xw, yw) de mundo
export const O = (src: string, xw: number, yw: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (yw * F) / d, h: (hw * F) / d, d, ...extra,
});
// cenário 1536x1024 atrás de tudo; cover impede borda à mostra quando a câmera anda
export const BG = (src: string, d = 10, h = 1350, yw = 0): Layer => ({ src: src + ".jpg", x: 0, y: yw, h, d, cover: 1536 / 1024 });
// centro da cabeça de quem está em P(src, xw, d, hw), em mundo (sem rosto: o meio de cima)
export const head = (src: string, xw: number, hw = HW): [number, number] => {
  const m = med(src), asp = m.w / m.h, [hx, hy] = m.head ?? [0.5, 0.25];
  return [xw - (hw * asp) / 2 + hx * hw * asp, G - hw + hy * hw];
};
// chave de câmera mirando o ponto de mundo p a partir de z (quanto maior z, mais perto)
export const K = (t: number, [x, y]: [number, number], z: number, r = 0, e?: Key[5], dy = 0): Key => [t, x, y + dy, z, r, e];
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const useNow = () => useCurrentFrame() / 30;

// texto no mundo (giz, etiqueta, carimbo); write = segundos para «escrever» da esquerda para a direita
export const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0): Layer => ({
  html: <TextAt txt={txt} size={size} style={style} from={from} write={write} />, w: size * txt.length * 0.62 + 40,
  x: (xw * F) / d, y: (yw * F) / d, h: size * 1.4, d, from, sharp: true,
});
const TextAt: React.FC<{ txt: string; size: number; style: React.CSSProperties; from: number; write: number }> = ({ txt, size, style, from, write }) => {
  const NOW = useNow();
  const p = write ? clamp((NOW - from) / write) : 1;
  const pop = write ? 1 : 0.6 + 0.4 * outC((NOW - from) / 0.15);
  return (
    <div style={{ fontFamily: "Baloo", fontSize: size, lineHeight: 1.2, whiteSpace: "nowrap", textAlign: "center", color: "#fff",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `scale(${pop})`, ...style }}>{txt}</div>
  );
};
export const CHALK: React.CSSProperties = { color: "rgba(250,248,240,.9)", textShadow: "0 0 6px rgba(255,255,255,.35)" };
export const LABEL: React.CSSProperties = { WebkitTextStroke: "9px #000", paintOrder: "stroke fill" };
export const STAMP: React.CSSProperties = { color: "#c81e1e", border: "10px solid #c81e1e", borderRadius: 18, padding: "0 26px", transform: "rotate(-9deg)", background: "rgba(255,255,255,.85)" };

// coisa que cai/voa em chuva (notas, pétalas, papéis): i = índice, a = início, x0/spread em mundo
export const chuva = (src: string, i: number, a: number, x0: number, spread: number, hw = 80, dur = 4): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 4.2 + r(1) * 4.5, start = a + i * 0.12, xw = x0 + (r(2) - 0.5) * spread, v = 380 + r(3) * 200;
  return O(src, xw, -800, d, hw, {
    from: start, to: start + dur, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 140 : -140) }),
  });
};
// entra pulando (escala 0 → 1 com passada) no instante a
export const popIn = (a: number, dur = 0.18) => (t: number) => ({ s: t < a ? 0 : 0.2 + 0.8 * outC((t - a) / dur) + 0.08 * Math.sin(clamp((t - a) / dur) * Math.PI) });

// camada HTML em (xw, yw) de mundo; w/h = tamanho autorado; s = escala extra (com a câmera em z = 0 aparece w*s x h*s px)
export const H = (node: React.ReactNode, w: number, h: number, xw: number, yw: number, d: number, s = 1, extra: Partial<Layer> = {}): Layer => {
  const mv = extra.mv;
  return { html: node, w, h, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra, mv: (t) => ({ ...(mv?.(t) ?? {}), s: (mv?.(t)?.s ?? 1) * s }) };
};
