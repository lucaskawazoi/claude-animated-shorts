// Kit de planos do Ecos del Tiempo EM PÉ (1080×1920): cópia do kit vertical do «Quem Paga?» (src/quempaga/ do ramo
// camadas/quempaga), que é cópia adaptada de ../ecos/kit.tsx (16:9). Mudança desta cópia: bordasDe(…) registra as bordas
// das fatias de cada episódio (antes só o bordas.json desta pasta).
// Mundo: chão em y = G, profundidade d (cenário em 10; mais longe quando a câmera voa para dentro). Câmera em z = 0 vê a
// camada de d = 10 em tamanho real (1 px por unidade). O que muda para ficar em pé está em LEIA.md; em resumo:
// - cenário mais alto (HB = 2400 px de tela em z = 0, era 1400): o quadro em pé tem 1920 de altura, e um cenário deitado
//   1536×1024 a 2400 tem 3600 de largura (o quadro mostra o terço do meio; sobra panorâmica para os lados) e só ±240 px de
//   folga em cima e embaixo. A folga cresce quando a câmera avança (z > 0): olhar para baixo pede câmera para a frente;
// - mundo do Ecos × 2400/1400 (ESC): chão e pessoa padrão escalados juntos;
// - mergulho termina na altura certa: retrato inteiro (portal/Retrato) enche em HB; janela recortada em pé (camadas.tsx,
//   Janela) enche em 1920, a altura do quadro.
import React from "react";
import { useCurrentFrame } from "remotion";
import { FRAME } from "./motor";
import type { Key, Layer } from "./motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

export const F = 10;
export const HB = 2400;                           // altura do cenário (px de tela, câmera em z = 0)
export const ESC = HB / 1400;                     // do mundo do Ecos para este
export const G = Math.round(330 * ESC), HW = Math.round(520 * ESC); // chão a 79% da altura; pessoa inteira em d = 10 ≈ 46% do quadro

// largura/altura e centro da cabeça (fração da imagem) de cada recorte (medir com ferramentas/medir.py do Ecos). As imagens
// do canal entram em ./medidas.json; quem usa recortes de outra pasta registra as medidas deles com medidas(…).
export const DIM: Record<string, { w: number; h: number; head: [number, number] | null }> = { ...(MED as unknown as typeof DIM) };
export const medidas = (m: unknown) => Object.assign(DIM, m as typeof DIM);
export const asp = (src: string) => { const m = DIM[src]; if (!m) throw new Error("sem medida: " + src); return m.w / m.h; };

// pessoa (ou objeto) de pé no chão, em x de mundo; hw = altura em mundo
export const P = (src: string, xw: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (G * F) / d, h: (hw * F) / d, d, base: true, life: 1, shadow: true, ...extra,
});
// objeto solto com centro em (xw, yw) de mundo
export const O = (src: string, xw: number, yw: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({
  src: src.includes(".") ? src : src + ".png", x: (xw * F) / d, y: (yw * F) / d, h: (hw * F) / d, d, ...extra,
});
// cenário inteiro (sem fatiar); a = largura/altura da imagem (deitado 1536×1024 = 1,5; em pé 1024×1536 = 0,667)
export const BG = (src: string, d = 10, h = HB, yw = 0, a = 1536 / 1024): Layer => ({ src: src + ".jpg", x: 0, y: yw, h, d, cover: a });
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

// texto dentro do mundo (giz, etiqueta, carimbo, número grande). write = segundos para "escrever" da esquerda à direita.
// Em pé, confira na prancha que ele cai entre 10% e 80% da altura (SEGURA do motor) e fora da faixa da legenda.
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

// chuva de objetos (notas, moedas, papéis) caindo do alto a partir de a, em volta de x0; nasce 150 px acima do topo do
// quadro em pé (no 16:9 nascia em y = −760 de mundo, que em pé ficava dentro do quadro)
export const chuva = (img: string, i: number, a: number, x0: number, spread: number, size = 80): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 4.2 + r(1) * 4.5, start = a + i * 0.12, xw = x0 + (r(2) - 0.5) * spread, v = 520 + r(3) * 260;
  return O(img, xw, (-(FRAME.H2 + 150) * d) / F, d, size, {
    from: start, to: start + 4.5, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 140 : -140) }),
  });
};

export const CHALK: React.CSSProperties = { color: "rgba(250,248,240,.88)", textShadow: "0 0 6px rgba(255,255,255,.35)" };
export const LABEL: React.CSSProperties = { WebkitTextStroke: "9px #000", paintOrder: "stroke fill" };
export const STAMP: React.CSSProperties = { color: "#c81e1e", border: "10px solid #c81e1e", borderRadius: 18, padding: "0 26px", transform: "rotate(-9deg)", background: "rgba(255,255,255,.85)" };
export const YELLOW: React.CSSProperties = { color: "#ffd84a", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" };

// ---------- câmera contínua por portais ----------

// Retrato/janela que é a cena seguinte: o cenário B (jpg) inteiro, em miniatura dentro da cena A, centro (xw, yw),
// profundidade d, altura hp em px como visto pela câmera em z = 0. Enche o quadro em HB (use mergulho). Em pé, prefira a
// Janela de camadas.tsx: só o pedaço que o quadro vai mostrar, numa moldura em pé.
export const portal = (src: string, xw: number, yw: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".jpg", x: (xw * F) / d, y: (yw * F) / d, h: hp, d, sharp: true, ...extra,
});
// Mergulho: a câmera sai de [de, z0] e voa em linha reta até o portal encher o quadro na altura hFim (o cenário do plano
// seguinte: HB para portal/Retrato inteiro; 1920 para a Janela em pé), de modo que o corte seco para B no tempo t1 é
// invisível. A distância até o portal cai em progressão geométrica (zoom de velocidade constante), com a partida
// acelerando (u^1,35).
export const mergulho = (t0: number, t1: number, de: [number, number], z0: number, alvo: [number, number], d: number, hp: number, n = 8, hFim = HB): Key[] => {
  const zEnd = d * (1 - hp / hFim), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
// o mesmo para a Janela em pé (enche na altura do quadro)
export const mergulhoJanela = (t0: number, t1: number, de: [number, number], z0: number, alvo: [number, number], d: number, hp: number, n = 8): Key[] =>
  mergulho(t0, t1, de, z0, alvo, d, hp, n, 2 * FRAME.H2);
// Cenário fatiado por profundidade (fatiar-profundidade.py do Ecos): nome-p0.png (fundo, opaco) … pN (frente), cada fatia
// numa distância ds[i]; na câmera em z = 0 todas coincidem com a pintura original, e qualquer movimento dá paralaxe dentro
// dela. Só a p0 tem cover: se ela precisar ampliar, as fatias da frente descolam da pintura (confere.ts acusa). nome =
// caminho dentro de public/<FRAME.dir>, ex. "prof/cen-cafe-paris"; a = largura/altura da pintura.
// bordas das fatias de cada episódio (fatias.py bordas → <ep>/bordas.json), registradas pelo episódio como as medidas
const BORD: Record<string, number[]> = { ...(BORDAS as Record<string, number[]>) };
export const bordasDe = (m: unknown) => Object.assign(BORD, m as typeof BORD);
export const BGP = (nome: string, ds: number[], h = HB, a = 1536 / 1024): Layer[] => ds.map((d, i) => {
  const base = nome.split("/").pop()!, borda = BORD[`${base}-p${i}`] ?? [1, 1, 1, 1];
  return { src: `${nome}-p${i}.png`, x: 0, y: 0, h, d, fatia: { i, a, borda, nome: `${base}-p${i}` }, ...(i === 0 ? { cover: a } : {}) };
});
