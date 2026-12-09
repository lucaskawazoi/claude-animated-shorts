// Kit de planos do vídeo longo do Ecos no visual do Short dos selos (motor em camadas, ../ponzi/motor.tsx), em 16:9.
// Mundo: chão em y = G, profundidade d (cenário em 10; mais longe quando a câmera voa para dentro). Câmera em z = 0
// vê a camada de d = 10 em tamanho real (1 px por unidade). Um capítulo = um arquivo capN.tsx que exporta SHOTS.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { Key, Layer } from "../ponzi/motor";
import MED from "./medidas.json";

export const F = 10, G = 330, HW = 520; // chão a 80% da altura; pessoa inteira em d = 10 ≈ 48% do quadro

// largura/altura e centro da cabeça (fração da imagem) de cada recorte, medidos por ferramentas/medir.py
const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null }>;
const asp = (src: string) => { const m = DIM[src]; if (!m) throw new Error("sem medida: " + src); return m.w / m.h; };

// pessoa (ou objeto) de pé no chão, em x de mundo; hw = altura em mundo
export const P = (src: string, xw: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (G * F) / d, h: (hw * F) / d, d, base: true, life: 1, shadow: true, ...extra,
});
// objeto solto com centro em (xw, yw) de mundo
export const O = (src: string, xw: number, yw: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({
  src: src.includes(".") ? src : src + ".png", x: (xw * F) / d, y: (yw * F) / d, h: (hw * F) / d, d, ...extra,
});
// cenário 1536x1024; h = altura em mundo (1400 dá folga para a câmera andar sem mostrar borda)
export const BG = (src: string, d = 10, h = 1400, yw = 0): Layer => ({ src: src + ".jpg", x: 0, y: yw, h, d, cover: 1536 / 1024 });
// centro da cabeça de quem está em P(src, xw, d, hw), em mundo
export const head = (src: string, xw: number, hw = HW): [number, number] => {
  const m = DIM[src], a = asp(src), [hx, hy] = m.head ?? [0.5, 0.2];
  return [xw - (hw * a) / 2 + hx * hw * a, G - hw + hy * hw];
};
// chave de câmera: tempo, alvo [x, y] de mundo, z (avanço), rotação, curva, deslocamento vertical
export const K = (t: number, [x, y]: [number, number], z: number, r = 0, e?: Key[5], dy = 0): Key => [t, x, y + dy, z, r, e];
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const useNow = () => useCurrentFrame() / 30;

// texto dentro do mundo (giz, etiqueta, carimbo, número grande). write = segundos para "escrever" da esquerda à direita
export const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0, to?: number): Layer => ({
  html: <TextAt txt={txt} size={size} style={style} from={from} write={write} />, w: size * txt.length * 0.62 + 60,
  x: (xw * F) / d, y: (yw * F) / d, h: size * 1.4, d, from, to, sharp: true,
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

// chuva de objetos (notas, moedas, papéis) caindo do alto a partir de a, em volta de x0
export const chuva = (img: string, i: number, a: number, x0: number, spread: number, size = 80): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 4.2 + r(1) * 4.5, start = a + i * 0.12, xw = x0 + (r(2) - 0.5) * spread, v = 420 + r(3) * 220;
  return O(img, xw, -760, d, size, {
    from: start, to: start + 4, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 140 : -140) }),
  });
};

export const CHALK: React.CSSProperties = { color: "rgba(250,248,240,.88)", textShadow: "0 0 6px rgba(255,255,255,.35)" };
export const LABEL: React.CSSProperties = { WebkitTextStroke: "9px #000", paintOrder: "stroke fill" };
export const STAMP: React.CSSProperties = { color: "#c81e1e", border: "10px solid #c81e1e", borderRadius: 18, padding: "0 26px", transform: "rotate(-9deg)", background: "rgba(255,255,255,.85)" };
export const YELLOW: React.CSSProperties = { color: "#ffd84a", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" };
