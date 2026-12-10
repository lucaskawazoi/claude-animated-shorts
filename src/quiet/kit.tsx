// Kit de planos do Quiet Armor no filme em camadas (formato da Torre Eiffel, 10/12/2026): cópia de ../ecos/kit.tsx.
// O visual do canal, aprovado pelo Lucas no ep. 3: o MUNDO e os objetos têm cara de FOTO (cenário fotográfico fatiado por
// profundidade) e os bonecos de desenho (cabeça preta redonda, olhos brancos, moletom) ficam DENTRO dele, pegando a luz e
// fazendo sombra, SEM balançar. O que ele reprovou: «Qndo tem um fundo de desenho, e um bonequinho muito desenho balançando,
// parece apresentação infantil». Por isso P (e Pg/figura/boneco em camadas.tsx) nascem com life: 0: o movimento vem da troca
// de pose na palavra, do deslocamento seco e da câmera.
// Mundo: chão em y = G, profundidade d (cenário em 10). Câmera em z = 0 vê a camada de d = 10 em tamanho real.
// Imagens em public/quiet/ (a composição chama setFrame(1920, 1080, "quiet/")); medidas em ./medidas.json, feitas por
// videos/quiet-armor-camadas/ferramentas/medir.py (no my-hub).
import React from "react";
import { useCurrentFrame } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer } from "../ponzi/motor";
import MED from "./medidas.json";

export const F = 10, G = 330, HW = 520; // chão a 80% da altura; pessoa inteira em d = 10 ≈ 48% do quadro

// Tom de foto: filtro leve de unidade no plano inteiro (Shot.tone), para boneco e fundo parecerem do mesmo filme. Junto com o
// grão por cima do filme (pecas.tsx, Grao). Contraste um pouco acima, cor um pouco abaixo, um toque quente.
export const TOM = "contrast(1.05) saturate(0.9) sepia(0.07) brightness(1.01)";

// largura/altura, centro da cabeça e dos olhos (fração da imagem) de cada recorte
const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null; eyes?: [number, number][] | null }>;
const asp = (src: string) => { const m = DIM[src]; if (!m) throw new Error("sem medida: " + src); return m.w / m.h; };

// pessoa (ou objeto) de pé no chão, em x de mundo; hw = altura em mundo. Parada (life 0), com sombra de contato do motor.
export const P = (src: string, xw: number, d: number, hw = HW, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".png", x: (xw * F) / d, y: (G * F) / d, h: (hw * F) / d, d, base: true, life: 0, shadow: true, ...extra,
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

// texto dentro do mundo (etiqueta, placa, número). write = segundos para "escrever" da esquerda à direita
export const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0, to?: number): Layer => ({
  html: <TextAt txt={txt} size={size} style={style} from={from} write={write} />, w: size * txt.length * 0.62 + 60,
  x: (xw * F) / d, y: (yw * F) / d, h: size * 1.4, d, from, to, sharp: true,
});
const TextAt: React.FC<{ txt: string; size: number; style: React.CSSProperties; from: number; write: number }> = ({ txt, size, style, from, write }) => {
  const NOW = useNow();
  const p = write ? clamp((NOW - from) / write) : 1;
  const pop = write ? 1 : 0.85 + 0.15 * outC((NOW - from) / 0.08); // entrada seca, sem salto
  return (
    <div style={{ fontFamily: "Baloo", fontSize: size, lineHeight: 1.2, whiteSpace: "nowrap", textAlign: "center", color: "#fff",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `scale(${pop})`, ...style }}>{txt}</div>
  );
};

// chuva de objetos (jujubas, papéis, moedas) caindo do alto a partir de a, em volta de x0
export const chuva = (img: string, i: number, a: number, x0: number, spread: number, size = 80): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 4.2 + r(1) * 4.5, start = a + i * 0.12, xw = x0 + (r(2) - 0.5) * spread, v = 420 + r(3) * 220;
  return O(img, xw, -760, d, size, {
    from: start, to: start + 4, mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 140 : -140) }),
  });
};

// cores e estilos do canal: amarelo #FFD23F em Anton = número no canto do olho e rótulo do que o olhar nomeia (eps. 1–3);
// ciano = só as linhas de medida do olhar do QI e o brilho nos olhos de «você»
export const AMARELO = "#FFD23F", CIANO = "#3fe6ff";
export const LABEL: React.CSSProperties = { WebkitTextStroke: "9px #000", paintOrder: "stroke fill" };
export const YELLOW: React.CSSProperties = { fontFamily: "Anton", color: AMARELO, WebkitTextStroke: "8px #000", paintOrder: "stroke fill", letterSpacing: 1 };
export const STAMP: React.CSSProperties = { color: "#c81e1e", border: "10px solid #c81e1e", borderRadius: 18, padding: "0 26px", transform: "rotate(-9deg)", background: "rgba(255,255,255,.85)" };

// ---------- câmera contínua (do gancho v2 do Ecos) ----------

// Portal: a foto do cenário seguinte (jpg) em miniatura dentro da cena atual, centro (xw, yw), profundidade d, altura hp em px
// como visto pela câmera em z = 0.
export const portal = (src: string, xw: number, yw: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer => ({
  src: src + ".jpg", x: (xw * F) / d, y: (yw * F) / d, h: hp, d, sharp: true, ...extra,
});
// Mergulho: a câmera sai de [de, z0] e voa em linha reta até o portal encher o quadro na altura do BG do plano seguinte
// (1400 px), de modo que o corte seco para B no tempo t1 é invisível. A distância até o portal cai em progressão geométrica
// (zoom de velocidade constante), com a partida acelerando (u^1,35).
export const mergulho = (t0: number, t1: number, de: [number, number], z0: number, alvo: [number, number], d: number, hp: number, n = 8): Key[] => {
  const zEnd = d * (1 - hp / 1400), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
// Depois de um impacto (Shot.hits) o motor deixa o quadro 3 % maior até o fim do plano, e um mergulho num portal depois dele
// desencaixa a costura. Receita do capv8 do Ecos: divida o plano em `corte` (mesmas camadas; o 2º sem hits) e dê ao 2º esta
// câmera, que compensa a ampliação (z mais perto da profundidade dRef) e a devolve devagar até `ate`.
//   const a1 = { ...s, b: CORTE }, a2 = { ...s, a: CORTE, hits: undefined, cam: aposImpacto(s.cam, CORTE, HIT, dRef, ate) };
export const aposImpacto = (cam: Key[], corte: number, hit: number, dRef: number, ate: number): Key[] => {
  const fim = cam[cam.length - 1][0], ts = new Set<number>([corte, fim]);
  for (let t = corte; t < ate; t += 0.05) ts.add(Math.round(t * 1000) / 1000);
  for (const k of cam) if (k[0] > corte) ts.add(k[0]);
  const k0 = Math.exp(-(corte - hit) / 0.17);
  return [...ts].sort((p, q) => p - q).map((t) => {
    const [, x, y, z, r = 0] = camAt(cam, t), s = 1 + (0.03 + 0.12 * k0) * (1 - outC((t - corte) / (ate - corte)));
    return [t, x, y, dRef - (dRef - z) / s, r, "l"] as Key;
  });
};
// Cenário fatiado por profundidade (ferramentas/fatiar-profundidade.py do Ecos): nome-p0.png (fundo, opaco) … pN (frente),
// cada fatia numa distância ds[i]; na câmera em z = 0 todas coincidem com a foto original, e qualquer movimento dá paralaxe.
export const BGP = (nome: string, ds: number[], h = 1400): Layer[] => ds.map((d, i) => ({
  src: `${nome}-p${i}.png`, x: 0, y: 0, h, d, ...(i === 0 ? { cover: 1536 / 1024 } : {}),
}));
