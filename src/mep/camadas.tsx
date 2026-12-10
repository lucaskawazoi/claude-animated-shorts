// Peças das técnicas do formato da Torre Eiffel (câmera contínua por portais, cenários fatiados, impacto de anime), EM PÉ.
// Mundo em Peças: cópia de src/quempaga/camadas.tsx do ramo camadas/quempaga (commit em ORIGEM-quempaga.txt); única
// mudança aqui: o carimbo (Stamp/STAMPL) aceita «\n» («ELOGIOU,\nLEVOU», como o de ../mep-a). Balao e Zonas: balao.tsx.
// Lá era cópia adaptada de ../ecos/camadas.tsx (16:9; exemplo em uso: ../ecos/gancho2.tsx; aqui: ./teste.tsx). O que mudou:
// - a geometria da pintura virou um objeto Cena (largura, altura e altura em tela), para servir cenário deitado
//   (1536×1024, os do Ecos) e em pé (1024×1536, os novos do canal); Wp/plate/PX seguem valendo para o deitado;
// - Pf: pessoa com o pé num ponto da pintura (x, y) e altura em px da pintura (sem conta de mundo);
// - Janela: o portal em pé. Mostra só o pedaço da cena seguinte que o quadro em pé vai mostrar quando a câmera chegar,
//   numa moldura de proporção a (≥ 9:16); o Retrato inteiro deitado obrigava uma moldura larga, que em pé não cabe na
//   parede (um quadro de 9:16 cabe numa moldura de quadro, porta, janela, foto de jornal, tela de celular);
// - fora Recibo e Cracha (peças do episódio do Lustig).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FRAME } from "./motor";
import type { Layer } from "./motor";
import { F, HB, P, BGP, clamp, outC, asp, DIM } from "./kit";

export { DIM, asp };
export type V2 = [number, number];

// ---------- a pintura ----------
// nome = arquivo sem extensão em public/<FRAME.dir> (o jpg inteiro; as fatias ficam em prof/<nome>-pN.png);
// ds = profundidade de cada fatia (4º número de cada faixa do <nome>-prof.json); W×H = tamanho da pintura; h = altura em
// px de tela com a câmera em z = 0 (HB para encher o quadro em pé com folga)
export type Cena = { nome: string; ds: number[]; W: number; H: number; h: number };
export const cena = (nome: string, ds: number[], W = 1536, H = 1024, h = HB): Cena => ({ nome, ds, W, H, h });
export const pxc = (c: Cena) => c.h / c.H;      // px de tela por px da pintura, com a câmera em z = 0
// ponto da pintura (px, py) numa fatia de profundidade d → mundo; e o inverso
export const Wc = (c: Cena, px: number, py: number, d: number): V2 => [((px - c.W / 2) * pxc(c) * d) / F, ((py - c.H / 2) * pxc(c) * d) / F];
export const platec = (c: Cena, x: number, y: number, d: number): V2 => [c.W / 2 + (x * F) / d / pxc(c), c.H / 2 + (y * F) / d / pxc(c)];
// as fatias da cena (sem desfoque: nitido(fatias(c)) quando o plano começa num portal)
export const fatias = (c: Cena) => BGP(`prof/${c.nome}`, c.ds, c.h, c.W / c.H);
// compatível com o código do Ecos (pintura deitada 1536×1024 em HB)
const DEITADA = cena("", [], 1536, 1024);
export const PX = pxc(DEITADA);
export const Wp = (px: number, py: number, d: number): V2 => Wc(DEITADA, px, py, d);
export const plate = (x: number, y: number, d: number): V2 => platec(DEITADA, x, y, d);

// ---------- personagens ----------
// centro do rosto (fração da imagem); sem entrada aqui, vale a cabeça medida (DIM)
export const FACE: Record<string, [number, number]> = {
  "conde-apresenta": [0.5, 0.17], "conde-calmo": [0.49, 0.19], "conde-chapeu": [0.56, 0.2], "conde-segredo": [0.54, 0.19],
};
// ponto (fx, fy da imagem) de quem está de pé em xw com os pés em yF
export const pt = (src: string, xw: number, fx: number, fy: number, hw: number, yF: number, flip = false): V2 => {
  const w = hw * asp(src);
  return [xw - w / 2 + (flip ? 1 - fx : fx) * w, yF - hw + fy * hw];
};
export const face = (src: string, xw: number, hw: number, yF: number, flip = false): V2 => pt(src, xw, (FACE[src] ?? DIM[src].head!)[0], (FACE[src] ?? DIM[src].head!)[1], hw, yF, flip);
export const Pg = (src: string, xw: number, yF: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({ ...P(src, xw, d, hw, extra), y: (yF * F) / d });
export const H = (render: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => {
  const w = (ww * F) / d, h = (hw * F) / d;
  return { html: render(w, h), w, h, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra };
};
export const useNow = () => useCurrentFrame() / 30;
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

// personagem de um plano que começa num portal: na foto ele está parado; no plano, a respiração entra devagar
export type Fig = { src: string; x: number; yF: number; d: number; hw: number; flip?: boolean };
// quem pisa no ponto (px, py) da pintura c, na fatia de profundidade d (fatias.py ponto diz qual), com ph px de pintura de altura
export const figP = (c: Cena, src: string, px: number, py: number, d: number, ph: number, flip = false): Fig => {
  const [x, yF] = Wc(c, px, py, d);
  return { src, x, yF, d, hw: (ph * pxc(c) * d) / F, flip };
};
export const vida = (cut: number, k: number) => (t: number) => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };
export const figura = (f: Fig, cut: number, k: number, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, life: 0, mv: vida(cut, k), ...extra });
// a mesma pessoa, já respirando (plano que não começa num portal)
export const Pf = (c: Cena, src: string, px: number, py: number, d: number, ph: number, extra: Partial<Layer> = {}): Layer => {
  const f = figP(c, src, px, py, d, ph, extra.flip);
  return Pg(f.src, f.x, f.yF, f.d, f.hw, extra);
};
// fatias do cenário sem desfoque de profundidade (no corte do portal têm de ser idênticas à foto, que é nítida)
export const nitido = (L: Layer[]) => L.map((l) => ({ ...l, sharp: true }));

export const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

// ---------- o portal em pé: a cena seguinte, com as pessoas que estarão nela ----------
// Retângulo da camada = a janela (w × h, w/h = a); a moldura fica por fora. Dentro, a pintura c centrada, na escala em que
// ela estará no plano seguinte quando a janela tiver a altura do quadro (1920): pintura = h × c.h / 1920. No fim do
// mergulhoJanela a janela tem 1920 de altura e mostra exatamente o plano seguinte em z = 0.
// cheio = true: a janela é a pintura inteira (a = W/H, como o Retrato do Ecos) e enche em c.h (use mergulho).
type Moldura = "foto" | "ouro" | "nenhuma";
export const Janela: React.FC<{ c: Cena; figs: Fig[]; w: number; h: number; moldura?: Moldura; sepia?: [number, number]; dentro?: React.ReactNode; cheio?: boolean }> =
  ({ c, figs, w, h, moldura = "foto", sepia, dentro, cheio }) => {
    const NOW = useNow();
    const sp = sepia ? 1 - lin(NOW, sepia[0], sepia[1]) : 0;
    const k = cheio ? h / c.H : (h * c.h) / (2 * FRAME.H2) / c.H; // px da janela por px da pintura
    const ox = w / 2 - (c.W * k) / 2, oy = h / 2 - (c.H * k) / 2;
    const borda = moldura === "foto"
      ? { inset: -h * 0.05, background: "#f7f2e6", boxShadow: "0 6px 18px rgba(0,0,0,.45)", borderRadius: h * 0.008 }
      : moldura === "ouro"
        ? { inset: -h * 0.09, background: "linear-gradient(135deg, #8a5a14, #f2cf6a 25%, #9c6a1a 50%, #f6d77c 75%, #7a4d10)", boxShadow: "0 10px 30px rgba(0,0,0,.6), inset 0 0 0 6px rgba(70,40,5,.7)", borderRadius: h * 0.015 }
        : null;
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        {borda ? <div style={{ position: "absolute", ...borda }} /> : null}
        {moldura === "ouro" ? <div style={{ position: "absolute", inset: -h * 0.022, background: "#4a2e0c" }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", filter: sp > 0.01 ? `sepia(${sp}) contrast(${1 + 0.1 * sp}) brightness(${1 - 0.06 * sp})` : undefined }}>
          <div style={{ position: "absolute", left: ox, top: oy, width: c.W, height: c.H, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`${FRAME.dir}${c.nome}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: c.W, height: c.H }} maxRetries={10} />
            {dentro}
            {figs.map((f, i) => {
              const [px, py] = platec(c, f.x, f.yF, f.d), ph = (f.hw * F) / f.d / pxc(c), pw = ph * asp(f.src);
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                    background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                  <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
// camada da janela: centro (xw, yw) na profundidade d, altura hp (px vistos com a câmera em z = 0), largura hp·a.
// a vai de 9:16 (0,5625; mais estreita, no fim do mergulho sobra parede dos lados) a (W/H)·(c.h/1920) da pintura de dentro:
// 0,83 se ela for em pé (1024×1536 em HB), 1,875 se deitada. Mais larga que isso, as beiradas da janela ficam vazias.
export const janelaL = (c: Cena, figs: Fig[], xw: number, yw: number, d: number, hp: number, a = 9 / 16,
  o: { moldura?: Moldura; sepia?: [number, number]; dentro?: React.ReactNode; cheio?: boolean } & Partial<Layer> = {}): Layer => {
  const { moldura, sepia, dentro, cheio, ...extra } = o, A = cheio ? c.W / c.H : a;
  return { html: <Janela c={c} figs={figs} w={hp * A} h={hp} moldura={moldura} sepia={sepia} dentro={dentro} cheio={cheio} />, w: hp * A, h: hp,
    x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra };
};

// ---------- peças em HTML ----------
// txt com «\n» quebra a linha, centrada; fs = corpo da letra (o STAMPL de várias linhas calcula pela largura)
export const Stamp: React.FC<{ txt: string; from: number; rot?: number; w: number; h: number; redondo?: boolean; fs?: number }> = ({ txt, from, rot = -9, w, h, redondo, fs: fs0 }) => {
  const NOW = useNow();
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12));
  const fs = fs0 ?? h * (redondo ? 0.7 : 0.55);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: "#c81e1e", border: `${fs * (redondo ? 0.08 : 0.1)}px solid #c81e1e`,
        borderRadius: redondo ? "50%" : fs * 0.16, padding: redondo ? 0 : `${fs * 0.04}px ${fs * 0.22}px 0`, width: redondo ? h * 0.9 : undefined,
        height: redondo ? h * 0.9 : undefined, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), mixBlendMode: "multiply", whiteSpace: "pre", textAlign: "center", letterSpacing: fs * 0.03 }}>{txt}</div>
    </div>
  );
};
// carimbo que bate em from: largura ww de mundo; altura = ww·alto (0,34 serve para 7–8 letras; texto longo, abaixe).
// Com «\n» (várias linhas) alto é ignorado: o corpo sai da linha mais longa e a altura do número de linhas.
export const STAMPL = (txt: string, xw: number, yw: number, d: number, ww: number, from: number, rot = -9, extra: Partial<Layer> = {}, alto = 0.34) => {
  const L = txt.split("\n");
  if (L.length === 1) return H((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} />, xw, yw, d, ww, ww * alto, { from, ...extra });
  const fs = (ww * F) / d / (Math.max(...L.map((l) => l.length)) * 0.64 + 0.75);
  return H((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} fs={fs} />, xw, yw, d, ww, (fs * (1.05 * L.length + 0.5) * d) / F, { from, ...extra });
};
// raios de sol (faixas quentes e difusas que descem do canto de cima à direita)
export const Raios: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "visible" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", right: w * (0.02 + i * 0.07), top: -h * 0.1, width: w * (0.05 + 0.03 * (i % 2)), height: h * 1.3,
          transform: `rotate(${38 + i * 3}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.012}px)`,
          opacity: 0.55 + 0.2 * Math.sin(NOW * 1.1 + i * 1.7),
          background: "linear-gradient(rgba(255,228,175,.78), rgba(255,214,150,.26) 55%, rgba(255,214,150,0))" }} />
      ))}
    </div>
  );
};
export const Fundo: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => <div style={{ width: w, height: h, background: bg }} />;
// fumaça que enche o quadro por ≈ 0,7 s a partir de t0 (cobre uma troca de pose ou de cenário)
export const Fumaca: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0;
  const o = clamp(p / 0.2) * (1 - lin(NOW, t0 + 0.35, t0 + 0.75));
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = i * 0.9, r = (0.28 + 0.05 * (i % 3)) * w * (0.6 + 0.6 * clamp(p / 0.4));
        const cx = w * (0.5 + 0.28 * Math.cos(a + p * 0.8)), cy = h * (0.5 + 0.3 * Math.sin(a * 1.3 + p * 0.6)) - p * h * 0.08;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(228,222,212,.95) 0, rgba(200,192,180,.8) 40%, rgba(180,170,160,0) 70%)", filter: `blur(${w * 0.02}px)` }} />;
      })}
    </div>
  );
};
export const GOLD: React.CSSProperties = { color: "#f5cf6e", WebkitTextStroke: "4px #5a3608", paintOrder: "stroke fill", letterSpacing: 4,
  textShadow: "0 0 22px rgba(255,196,80,.85), 0 5px 0 #5a3608" };
export const SIGN: React.CSSProperties = { color: "#f6e6c2", background: "#3a2313", border: "7px solid #c9a24a", borderRadius: 12, padding: "0 28px",
  letterSpacing: 4, boxShadow: "0 8px 18px rgba(0,0,0,.45)", display: "inline-block" };
