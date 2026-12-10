// Mundo em Peças: o que o canal tem a mais sobre o kit em pé (motor/kit/camadas = cópia de src/quempaga do ramo
// camadas/quempaga, commit em ORIGEM-quempaga.txt). Portado de ../mep-a/kit.tsx (feito sobre o motor do Ponzi):
// - Balao + quebra: balão de fala com cauda (normal ou grito), texto em caixa alta, Baloo 800. A fonte vem da camada FONT
//   de camadas.tsx (a mesma do carimbo e da legenda): ponha FONT nas camadas de todo plano que tem balão;
// - sobreCabeca: a ponta da cauda logo acima da cabeça de quem fala, para gente posta com P, Pg, Pf, figura ou figP;
// - Zonas: as faixas do aplicativo que não recebem rosto, balão nem texto do mundo (depuração, PROPS='{"zonas":true}');
// - soNarrador: a lista de palavras da legenda só com o narrador (os personagens falam em balão).
import React from "react";
import { AbsoluteFill } from "remotion";
import { FRAME, SEGURA } from "./motor";
import type { Layer } from "./motor";
import { F, G, HW, DIM, clamp } from "./kit";
import { FACE, lin, pt, useNow } from "./camadas";
import type { Fig, V2 } from "./camadas";

// ---------- onde fica a ponta do balão ----------
// Quem fala: a camada da pessoa (P, Pg, Pf, figura) ou a Fig de figP. pose = o recorte depois de uma troca (swap), quando o
// balão vem depois dela (a cabeça muda de lugar com a largura do recorte). x = x da cabeça medida (DIM/FACE); y = topo do
// recorte − folga (mundo). O balão não acompanha mv (pessoa que anda): some com from/to ou ponha a ponta no fim do caminho.
// Forma antiga (../mep-a): sobreCabeca(src, xw, hw = HW, yF = G, folga = 20, flip = false), para quem está em P(src, xw, d, hw).
type Quem = Layer | Fig;
const comoFig = (q: Quem): Fig => {
  if ("yF" in q) return q;
  if (!q.src || !q.base) throw new Error("sobreCabeca: a camada não é de pessoa (P, Pg, Pf, figura)");
  return { src: q.src.replace(/\.png$/, ""), x: (q.x * q.d) / F, yF: (q.y * q.d) / F, d: q.d, hw: (q.h * q.d) / F, flip: q.flip };
};
export function sobreCabeca(q: Quem, o?: { folga?: number; pose?: string }): V2;
export function sobreCabeca(src: string, xw: number, hw?: number, yF?: number, folga?: number, flip?: boolean): V2;
export function sobreCabeca(a: Quem | string, b?: number | { folga?: number; pose?: string }, hw = HW, yF = G, folga = 20, flip = false): V2 {
  const f: Fig = typeof a === "string" ? { src: a, x: b as number, yF, d: 10, hw, flip } : comoFig(a);
  const o = typeof b === "object" ? b : {};
  const src = o.pose ?? f.src, gap = typeof a === "string" ? folga : o.folga ?? 20;
  const [hx] = FACE[src] ?? DIM[src]?.head ?? [0.5, 0.2];
  return [pt(src, f.x, hx, 0, f.hw, f.yF, f.flip)[0], f.yF - f.hw - gap];
};

// ---------- balão de fala ----------
// Balao(txt, ponta, d, from, to, opts): a ponta da cauda fica em [xw, yw] de mundo na profundidade d de quem fala (use
// sobreCabeca(...) e a d da pessoa); o corpo sobe a partir dela. lado "esq" = cauda no canto de baixo à esquerda (o corpo vai
// para a direita da ponta; quem fala está à esquerda do balão); "dir" = espelho. grito = borda em pontas. tamanho = corpo da
// letra em px de tela com a câmera em z = 0 (padrão 60; ≥ 54 para ler no celular; cresce com a câmera como o mundo).
// largura = letras por linha antes de quebrar (padrão 13; até 3 linhas, o texto vira caixa alta). Entra com um «pop» de
// 0,12 s e encolhe nos últimos 0,08 s antes de to.
export type BalaoOpts = { lado?: "esq" | "dir"; grito?: boolean; tamanho?: number; largura?: number };
const CW = 0.6, LH = 1.0; // largura média de uma maiúscula da Baloo 800 (em; medida ≈ 0,58) e altura de linha
// corpo do grito (tamanho fixo, com o texto dentro da elipse interna das pontas); o normal se ajusta ao texto
const grW = (tw: number, fs: number) => tw * 1.45 + 0.8 * fs, grH = (th: number, fs: number) => th * 1.7 + 0.8 * fs;
export const quebra = (txt: string, largura = 13, max = 3): string[] => {
  const ws = txt.toUpperCase().split(/\s+/).filter(Boolean);
  const total = ws.join(" ").length;
  for (let lim = Math.max(...ws.map((w) => w.length), Math.ceil(total / max), largura); ; lim++) {
    const L: string[] = [];
    for (const w of ws) {
      const u = L.length - 1;
      if (u >= 0 && (L[u] + " " + w).length <= lim) L[u] += " " + w; else L.push(w);
    }
    if (L.length <= max) return L;
  }
};
const r01 = (i: number) => ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1;
const ESPINHOS = (() => {
  const N = 22, p: string[] = [];
  for (let i = 0; i < 2 * N; i++) {
    const a = (i / (2 * N)) * 2 * Math.PI + 0.07, r = i % 2 ? 41 : 50 - 2.5 * r01(i);
    p.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${p.join(", ")})`;
})();
type Geo = { fs: number; grito: boolean; lado: "esq" | "dir"; tw: number; th: number };
const BalaoView: React.FC<Geo & { linhas: string[]; from: number; to: number; W: number; H: number }> = ({ linhas, from, to, W, H, fs, grito, lado, tw, th }) => {
  const NOW = useNow();
  const p = clamp((NOW - from) / 0.12), q = p - 1;
  const s = (0.2 + 0.8 * (1 + 2.70158 * q * q * q + 1.70158 * q * q)) * (0.35 + 0.65 * clamp((to - NOW) / 0.08));
  const giro = grito ? Math.sin(NOW * 47) * 1.8 * (1 - lin(NOW, from, from + 0.6)) : 0;
  const cx = W / 2, cy = H / 2, b = Math.max(5, fs * 0.12);
  const BW = grW(tw, fs), BH = grH(th, fs);
  const cauda = fs * (grito ? 0.95 : 0.85), ov = grito ? BH * 0.16 : fs * 0.2, esq = lado === "esq";
  const recuo = grito ? BW * 0.3 : fs * 0.35;                 // quanto o corpo passa da ponta para o lado da cauda
  const pos: React.CSSProperties = { position: "absolute", bottom: H - (cy - cauda), ...(esq ? { left: cx - recuo } : { right: W - (cx + recuo) }) };
  const caixa: React.CSSProperties = grito
    ? { width: BW, height: BH, display: "flex", alignItems: "center", justifyContent: "center", clipPath: ESPINHOS }
    : { borderRadius: fs * 0.7, padding: `${fs * 0.3}px ${fs * 0.55}px ${fs * 0.14}px` };
  const letra: React.CSSProperties = { fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: LH, whiteSpace: "pre", textAlign: "center", letterSpacing: fs * 0.01 };
  const texto = linhas.join("\n");
  return (
    <div style={{ width: W, height: H, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${giro}deg) scale(${s})`, transformOrigin: `${cx}px ${cy}px` }}>
        <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(${b}px 0 0 #000) drop-shadow(${-b}px 0 0 #000) drop-shadow(0 ${b}px 0 #000) drop-shadow(0 ${-b}px 0 #000) drop-shadow(0 ${fs * 0.12}px ${fs * 0.12}px rgba(0,0,0,.35))` }}>
          <div style={{ ...pos, ...caixa, ...letra, background: "#fff", color: "transparent" }}>{texto}</div>
          <div style={{ position: "absolute", left: esq ? cx : cx - fs * 0.9, top: cy - cauda - ov, width: fs * 0.9, height: cauda + ov, background: "#fff",
            clipPath: esq ? `polygon(${fs * 0.15}px 0, 100% 0, 0 100%)` : `polygon(0 0, ${fs * 0.75}px 0, 100% 100%)` }} />
        </div>
        <div style={{ ...pos, ...caixa, ...letra, clipPath: undefined, color: "#151515" }}>{texto}</div>
      </div>
    </div>
  );
};
export const Balao = (txt: string, [xw, yw]: V2, d: number, from: number, to: number, o: BalaoOpts = {}): Layer => {
  const fs = o.tamanho ?? 60, grito = !!o.grito, linhas = quebra(txt, o.largura);
  const tw = Math.max(...linhas.map((l) => l.length)) * CW * fs, th = linhas.length * fs * LH;
  const bw = grito ? grW(tw, fs) : tw + 1.1 * fs, bh = grito ? grH(th, fs) : th + 0.44 * fs;
  const W = 2 * (bw + fs), Hh = 2 * (bh + fs * 1.2 + fs), dd = d - 0.01; // ponta da cauda = centro da camada, à frente de quem fala
  return { html: <BalaoView linhas={linhas} from={from} to={to} W={W} H={Hh} fs={fs} grito={grito} lado={o.lado ?? "esq"} tw={tw} th={th} />,
    w: W, h: Hh, x: (xw * F) / dd, y: (yw * F) / dd, d: dd, from, to, sharp: true };
};

// ---------- zonas do aplicativo (depuração; PROPS='{"zonas":true}', desenhada por cima do filme e da legenda) ----------
// Não recebem rosto, balão nem texto do mundo: título do aplicativo (y ≥ 1560), coluna de botões (x ≥ 920, y 880–1700) e a
// faixa da legenda do motor (SEGURA.legenda, 66–76% = y 1267–1459). Linhas de referência: pé e topo da cabeça de quem está
// em P(…, 10) com a câmera em z = 0 (y 1526 e 635).
export const APP = { titulo: 1560, botoes: { x: 920, y0: 880, y1: 1700 } };
export const Zonas: React.FC = () => {
  const QW = 2 * FRAME.W2, QH = 2 * FRAME.H2, [l0, l1] = SEGURA.legenda.map((f) => Math.round(f * QH));
  const pe = FRAME.H2 + G, topo = pe - HW, b = APP.botoes;
  const rot: React.CSSProperties = { position: "absolute", fontFamily: "monospace", fontWeight: 700, fontSize: 26, color: "#fff", textShadow: "0 0 4px #000, 0 0 2px #000" };
  const linhas: [number, string][] = [[topo, `topo da cabeça, P em d 10 (${topo})`], [pe, `pé no chão, P em d 10 (${pe})`]];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: b.x, top: b.y0, width: QW - b.x, height: b.y1 - b.y0, background: "rgba(255,30,30,.32)", outline: "3px solid rgba(255,30,30,.9)" }} />
      <div style={{ position: "absolute", left: 0, top: APP.titulo, width: QW, height: QH - APP.titulo, background: "rgba(255,0,0,.42)" }} />
      <div style={{ position: "absolute", left: 0, top: l0, width: QW, height: l1 - l0, background: "rgba(255,214,0,.33)" }} />
      {linhas.map(([y, t]) => (
        <React.Fragment key={y}>
          <div style={{ position: "absolute", left: 0, top: y, width: QW, borderTop: "3px dashed rgba(0,255,255,.95)" }} />
          <div style={{ ...rot, left: 12, top: y - 34 }}>{t}</div>
        </React.Fragment>
      ))}
      <div style={{ ...rot, left: b.x + 6, top: b.y0 + 8 }}>botões</div>
      <div style={{ ...rot, left: 12, top: APP.titulo + 12 }}>{`título do aplicativo (y ≥ ${APP.titulo})`}</div>
      <div style={{ ...rot, left: 12, top: l1 - 34 }}>{`legenda (${l0}–${l1})`}</div>
    </AbsoluteFill>
  );
};

// ---------- legenda só do narrador ----------
// Filtra a lista de palavras do episódio (audio/B/words.json: {w, s, e, quem}; ou {text, start, end, quem}) para a Caption:
// fica só quem = narrador. A Caption aceita buracos de tempo (some 0,5 s depois do fim da última palavra dita); a palavra do
// narrador seguida de fala de personagem tem o fim encurtado para a legenda sumir quando o personagem começa.
type Palavra = { text?: string; start?: number; end?: number; w?: string; s?: number; e?: number; quem?: string };
export const soNarrador = (ws: Palavra[], narrador = "N") => {
  const L = ws.map((p) => ({ text: p.text ?? p.w ?? "", start: p.start ?? p.s ?? 0, end: p.end ?? p.e ?? 0, quem: p.quem ?? narrador }));
  return L.flatMap((p, i) => {
    if (p.quem !== narrador) return [];
    const prox = L[i + 1];
    const end = prox && prox.quem !== narrador ? Math.max(p.start, Math.min(p.end, prox.start - 0.5)) : p.end;
    return [{ text: p.text, start: p.start, end }];
  });
};
