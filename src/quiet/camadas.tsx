// Peças das técnicas do filme em camadas para o Quiet Armor (cópia de ../ecos/camadas.tsx, sem as peças do Lustig: Recibo,
// Cracha, DS_* dele, GOLD, SIGN). Diferenças do canal: imagens em public/quiet/, ninguém balança (figura sem «vida»), troca
// de pose seca (camadas com from/to, sem o pulo do swap do motor), entrada seca (seca) e sombra projetada no chão da foto
// (boneco → Sombra), para o recorte chapado parecer estar no mesmo lugar e na mesma luz da foto.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FRAME } from "../ponzi/motor";
import type { Layer } from "../ponzi/motor";
import { F, P, clamp, outC } from "./kit";
import MED from "./medidas.json";

// ---------- medidas, placa e personagens ----------
export const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null; eyes?: [number, number][] | null }>;
export const asp = (s: string) => { const m = DIM[s]; if (!m) throw new Error("sem medida: " + s); return m.w / m.h; };
// centro do rosto (fração da imagem) quando a medida automática erra; sem entrada aqui, vale a cabeça de medidas.json
export const FACE: Record<string, [number, number]> = {};
export type V2 = [number, number];
export const PX = 1400 / 1024;                  // px de tela por px da foto, com a câmera em z = 0
// ponto da foto (px, py) numa fatia de profundidade d → mundo
export const Wp = (px: number, py: number, d: number): V2 => [((px - 768) * PX * d) / F, ((py - 512) * PX * d) / F];
// mundo (x, y) na profundidade d → ponto da foto (com a câmera em z = 0)
export const plate = (x: number, y: number, d: number): V2 => [768 + (x * F) / d / PX, 512 + (y * F) / d / PX];
// ponto (fx, fy da imagem) de quem está de pé em xw com os pés em yF
export const pt = (src: string, xw: number, fx: number, fy: number, hw: number, yF: number, flip = false): V2 => {
  const w = hw * asp(src);
  return [xw - w / 2 + (flip ? 1 - fx : fx) * w, yF - hw + fy * hw];
};
export const face = (src: string, xw: number, hw: number, yF: number, flip = false): V2 => pt(src, xw, (FACE[src] ?? DIM[src].head!)[0], (FACE[src] ?? DIM[src].head!)[1], hw, yF, flip);
// olho i (0 = o da esquerda na imagem, 1 = o da direita) de quem está de pé em xw, em mundo (medidas.json → eyes)
export const olhoDe = (src: string, xw: number, hw: number, yF: number, i = 1, flip = false): V2 => {
  const e = DIM[src].eyes; if (!e || !e[i]) throw new Error("sem olho medido: " + src);
  return pt(src, xw, e[i][0], e[i][1], hw, yF, flip);
};
export const Pg = (src: string, xw: number, yF: number, d: number, hw: number, extra: Partial<Layer> = {}): Layer => ({ ...P(src, xw, d, hw, extra), y: (yF * F) / d });
export const H = (render: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => {
  const w = (ww * F) / d, h = (hw * F) / d;
  return { html: render(w, h), w, h, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra };
};
export const useNow = () => useCurrentFrame() / 30;
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

// personagem de um plano que começa num portal (aparece também dentro do Retrato). Parado: no Quiet ninguém respira nem balança.
export type Fig = { src: string; x: number; yF: number; d: number; hw: number; flip?: boolean };
export const figura = (f: Fig, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, life: 0, ...extra });
// fatias do cenário sem desfoque de profundidade (no corte do portal têm de ser idênticas à foto, que é nítida)
export const nitido = (L: Layer[]) => L.map((l) => ({ ...l, sharp: true }));

export const FONTES = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
@font-face { font-family: Anton; src: url(${staticFile("quiet/fonts/Anton-Regular.ttf")}); }`;
export const FONT: Layer = { html: <style>{FONTES}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

// ---------- entrada seca, troca de pose seca e sombra no chão da foto ----------

// entrada seca: chega de um deslocamento (dx, dy) de mundo em dur s, desacelerando, sem passar do ponto nem quicar
export const seca = (t0: number, d: number, dxw: number, dyw = 0, dur = 0.14) => (t: number) => {
  const k = 1 - outC((t - t0) / dur);
  return { dx: (k * dxw * F) / d, dy: (k * dyw * F) / d };
};
// pose: a partir do segundo t, esta imagem
export type Pose = [number, string];
// luz do cenário para a sombra projetada: ang = inclinação em graus (+ = cai para a direita), comp = comprimento (fração da
// altura; 0,3 ≈ sol alto, 0,8 ≈ fim de tarde), forca = opacidade. Padrão: sol atrás e à esquerda (o convés do teste).
export type Luz = { ang: number; comp: number; forca: number };
export const LUZ_PADRAO: Luz = { ang: 38, comp: 0.34, forca: 0.4 };

const poseEm = (poses: Pose[], t: number) => { let s = poses[0][1]; for (const [a, src] of poses) if (t >= a) s = src; return s; };
// a sombra de quem está de pé, desenhada no chão em volta dos pés: contato escuro e curto + a silhueta deitada para o lado
// oposto à luz, desfocada. A caixa tem o pé no centro.
export const Sombra: React.FC<{ poses: Pose[]; w: number; h: number; ph: number; flip?: boolean; luz: Luz }> = ({ poses, w, h, ph, flip, luz }) => {
  const NOW = useNow(), src = poseEm(poses, NOW), pw = ph * asp(src);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + src + ".png")} maxRetries={10} style={{ position: "absolute", left: w / 2 - pw / 2, top: h / 2 - ph, height: ph, width: pw,
        transformOrigin: "50% 100%", transform: `scaleY(${-luz.comp}) skewX(${-luz.ang}deg)${flip ? " scaleX(-1)" : ""}`,
        filter: `brightness(0) blur(${(ph * 0.014).toFixed(1)}px)`, opacity: luz.forca }} />
      <div style={{ position: "absolute", left: w / 2 - pw * 0.4, top: h / 2 - ph * 0.016, width: pw * 0.8, height: ph * 0.032, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(10,7,4,.62), rgba(10,7,4,.25) 45%, rgba(10,7,4,0) 72%)" }} />
    </div>
  );
};
// Boneco de pé com os pés em (xw, yF) na profundidade d: poses trocadas a seco na palavra ([[t, img], …] ou uma imagem só),
// mais a sombra no chão (luz: null tira). Devolve camadas: espalhe com ...boneco(…).
export const boneco = (poses: string | Pose[], xw: number, yF: number, d: number, hw: number,
  o: { flip?: boolean; from?: number; to?: number; mv?: Layer["mv"]; luz?: Luz | null; sharp?: boolean } = {}): Layer[] => {
  const ps: Pose[] = typeof poses === "string" ? [[-1e9, poses]] : poses;
  const from = o.from ?? -1e9, to = o.to ?? 1e9;
  const corpo = ps.map(([t, src], i) => Pg(src, xw, yF, d, hw, {
    flip: o.flip, mv: o.mv, shadow: false, sharp: o.sharp,
    from: Math.max(from, t), to: Math.min(to, i + 1 < ps.length ? ps[i + 1][0] - 1e-4 : 1e9) }));
  if (o.luz === null) return corpo;
  const luz = o.luz ?? LUZ_PADRAO, wmax = Math.max(...ps.map(([, s]) => hw * asp(s)));
  const ww = 2 * (wmax + hw * luz.comp * Math.tan((Math.abs(luz.ang) * Math.PI) / 180)) + hw * 0.1, hh = 2 * hw * (luz.comp + 0.06);
  const sombra = H((w, h) => <Sombra poses={ps} w={w} h={h} ph={(hw * F) / d} flip={o.flip} luz={luz} />, xw, yF, d + 0.004, ww, hh,
    { mv: o.mv, from: o.from, to: o.to, sharp: o.sharp ?? false });
  return [sombra, ...corpo];
};

// ---------- cenários fatiados (d sugerido por fatiar-profundidade.py, 4º número de cada faixa do -prof.json → BGP(nome, ds)) ----------
// PROVISÓRIOS (10/12): o fatiamento do teste não terminou (ver teste.tsx, FATIADO); troque pelos d do -prof.json.
export const DS_CONVES = [40, 33.0, 16.0, 10.0, 6.0], DS_PRAIA = [40, 33.0, 16.0, 10.0, 6.0];

// ---------- o portal: a foto do cenário seguinte, com as pessoas que estarão nele, emoldurada ----------
// O retângulo da camada é exatamente a imagem (h × 1,5h); a moldura fica por fora. Conteúdo desenhado em px da foto.
export const Retrato: React.FC<{ bg: string; figs: Fig[]; w: number; h: number; moldura: "foto" | "nada"; dentro?: React.ReactNode }> =
  ({ bg, figs, w, h, moldura, dentro }) => {
    const k = h / 1024;
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        {moldura === "foto" ? <div style={{ position: "absolute", inset: -h * 0.06, background: "#f7f5f0", boxShadow: "0 6px 18px rgba(0,0,0,.45)", borderRadius: h * 0.008 }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`quiet/${bg}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} maxRetries={10} />
            {dentro}
            {figs.map((f, i) => {
              const [px, py] = plate(f.x, f.yF, f.d), ph = (f.hw * F) / f.d / PX, pw = ph * asp(f.src);
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: px - pw * 0.4, top: py - ph * 0.016, width: pw * 0.8, height: ph * 0.032,
                    background: "radial-gradient(ellipse, rgba(10,7,4,.62), rgba(10,7,4,0) 72%)" }} />
                  <Img src={staticFile(`quiet/${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
// camada do portal: centro (xw, yw) na profundidade d, altura hp como vista com a câmera em z = 0
export const portalL = (node: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra });

// ---------- peças em HTML genéricas (do Ecos) ----------
export const Stamp: React.FC<{ txt: string; from: number; rot?: number; w: number; h: number; redondo?: boolean }> = ({ txt, from, rot = -9, w, h, redondo }) => {
  const NOW = useNow();
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12));
  const fs = h * (redondo ? 0.7 : 0.55);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: "#c81e1e", border: `${fs * (redondo ? 0.08 : 0.1)}px solid #c81e1e`,
        borderRadius: redondo ? "50%" : fs * 0.16, padding: redondo ? 0 : `${fs * 0.04}px ${fs * 0.22}px 0`, width: redondo ? h * 0.9 : undefined,
        height: redondo ? h * 0.9 : undefined, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), mixBlendMode: "multiply", whiteSpace: "nowrap", letterSpacing: fs * 0.03 }}>{txt}</div>
    </div>
  );
};
export const STAMPL = (txt: string, xw: number, yw: number, d: number, ww: number, from: number, rot = -9, extra: Partial<Layer> = {}) =>
  H((w, h) => <Stamp txt={txt} from={from} rot={rot} w={w} h={h} />, xw, yw, d, ww, ww * 0.34, { from, ...extra });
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
// nuvem que enche o quadro por ≈ 0,7 s (esconde uma troca)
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
