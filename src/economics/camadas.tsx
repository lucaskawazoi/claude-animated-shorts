// Peças das técnicas do gancho v2 (câmera contínua por portais, cenários fatiados, impacto de anime), em comum para todos os
// capítulos do roteiro v2 (capvN.tsx). Tiradas de gancho2.tsx, onde aparecem em uso.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FRAME } from "./motor";
import type { Layer } from "./motor";
import { F, P, clamp, outC } from "./kit";
import MED from "./medidas.json";

// ---------- medidas, placa e personagens ----------
export const DIM = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null }>;
export const asp = (s: string) => { const m = DIM[s]; if (!m) throw new Error("sem medida: " + s); return m.w / m.h; };
// centro do rosto (fração da imagem); sem entrada aqui, vale a cabeça medida em medidas.json
// (o medir.py acha a pele; no Frank, careca, ele pega a testa: aqui vai o centro do rosto conferido a olho)
export const FACE: Record<string, [number, number]> = {
  "folha-frank-e": [0.5, 0.16],
};
export type V2 = [number, number];
export const PX = 1400 / 1024;                  // px de tela por px da pintura, com a câmera em z = 0
// ponto da pintura (px, py) numa fatia de profundidade d → mundo
export const Wp = (px: number, py: number, d: number): V2 => [((px - 768) * PX * d) / F, ((py - 512) * PX * d) / F];
// mundo (x, y) na profundidade d → ponto da pintura (com a câmera em z = 0)
export const plate = (x: number, y: number, d: number): V2 => [768 + (x * F) / d / PX, 512 + (y * F) / d / PX];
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
export const vida = (cut: number, k: number) => (t: number) => { const a = lin(t, cut, cut + 0.7); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };
export const figura = (f: Fig, cut: number, k: number, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, life: 0, mv: vida(cut, k), ...extra });
// fatias do cenário sem desfoque de profundidade (no corte do portal têm de ser idênticas à foto, que é nítida)
export const nitido = (L: Layer[]) => L.map((l) => ({ ...l, sharp: true }));

export const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

// ---------- cenários fatiados ----------
// distâncias sugeridas pelo fatiar-profundidade.py (4º número de cada faixa em public/economics/prof/<cen>-prof.json)
// interior: chão em p0 até a linha ≈ 525 da pintura, p1 até ≈ 620, p2 até ≈ 690, p3 na frente (ferramentas/chao.py)
export const DS_INT = [40, 28.55, 14.17, 9.57, 6.0], DS_FACH = [40, 30.12, 25.46, 12.48, 6.0],
  DS_FUN = [40, 32.53, 18.36, 8.92, 6.0], DS_PAR = [40, 38.21, 31.23, 14.89, 6.0];

// ---------- o portal: a pintura do plano seguinte, com as pessoas que estarão nele, emoldurada ----------
// O retângulo da camada é exatamente a imagem (h × 1,5h); a moldura fica por fora. Conteúdo desenhado em px da pintura.
export const Retrato: React.FC<{ bg: string; figs: Fig[]; w: number; h: number; moldura: "foto" | "ouro"; sepia?: [number, number]; dentro?: React.ReactNode }> =
  ({ bg, figs, w, h, moldura, sepia, dentro }) => {
    const NOW = useNow();
    const sp = sepia ? 1 - lin(NOW, sepia[0], sepia[1]) : 0;
    const k = h / 1024;
    const borda = moldura === "foto"
      ? { inset: -h * 0.07, background: "#f7f2e6", boxShadow: "0 6px 18px rgba(0,0,0,.45)", borderRadius: h * 0.01 }
      : { inset: -h * 0.12, background: "linear-gradient(135deg, #8a5a14, #f2cf6a 25%, #9c6a1a 50%, #f6d77c 75%, #7a4d10)", boxShadow: "0 10px 30px rgba(0,0,0,.6), inset 0 0 0 6px rgba(70,40,5,.7)", borderRadius: h * 0.02 };
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        <div style={{ position: "absolute", ...borda }} />
        {moldura === "ouro" ? <div style={{ position: "absolute", inset: -h * 0.03, background: "#4a2e0c" }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", filter: sp > 0.01 ? `sepia(${sp}) contrast(${1 + 0.1 * sp}) brightness(${1 - 0.06 * sp})` : undefined }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <Img src={staticFile(`${FRAME.dir}${bg}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} maxRetries={10} />
            {dentro}
            {figs.map((f, i) => {
              const [px, py] = plate(f.x, f.yF, f.d), ph = (f.hw * F) / f.d / PX, pw = ph * asp(f.src);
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
// camada do portal: centro (xw, yw) na profundidade d, altura hp como vista com a câmera em z = 0
export const portalL = (node: (w: number, h: number) => React.ReactNode, xw: number, yw: number, d: number, hp: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra });

// ---------- peças em HTML ----------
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
// o que está escrito no recibo do Poisson (o papel é o desenho dele; aqui só a tinta)
export const Recibo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", fontFamily: "Georgia, 'Times New Roman', serif", color: "#2e3642" }}>
    <div style={{ position: "absolute", left: w * 0.04, top: h * 0.06, fontSize: h * 0.13, letterSpacing: h * 0.008, fontWeight: 700 }}>ACTE DE VENTE</div>
    <div style={{ position: "absolute", left: w * 0.04, top: h * 0.23, fontSize: h * 0.065, fontStyle: "italic", color: "#5a6170" }}>Tour Eiffel</div>
    {[0.36, 0.45, 0.54, 0.63].map((y, i) => (
      <div key={i} style={{ position: "absolute", left: w * 0.04, top: h * y, width: w * (0.34 - i * 0.03), height: h * 0.018, background: "rgba(60,70,90,.35)", borderRadius: 2 }} />
    ))}
    <div style={{ position: "absolute", left: w * 0.04, top: h * 0.86, width: w * 0.3, height: h * 0.012, background: "rgba(60,70,90,.5)" }} />
  </div>
);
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
// fumaça do charuto que enche o quadro (cobre a troca de pose no «Y Capone le dio las gracias»)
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
// crachá rabiscado (ninguém sabe o nome dele); txt = null → só garranchos
export const Cracha: React.FC<{ txt: string | null; from: number; risca: number; rot: number; w: number; h: number }> = ({ txt, from, risca, rot, w, h }) => {
  const NOW = useNow();
  const p = outC((NOW - from) / 0.18), q = clamp((NOW - risca) / 0.35);
  const garrancho = "M6 30 C14 8 20 44 28 24 S40 6 46 28 S58 46 64 22 S78 8 84 30 S96 44 104 20 S118 10 124 30 S136 42 144 24 S156 12 164 28 S176 40 184 22 S196 14 200 28";
  const rabisco = "M2 18 L198 30 L6 40 L196 14 L10 28 L194 44 L4 12 L198 36";
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: p, transform: `scale(${0.6 + 0.4 * p}) rotate(${rot}deg)` }}>
      <div style={{ width: w * 0.94, height: h * 0.9, background: "linear-gradient(#f4ead3, #e6d6b4)", borderRadius: h * 0.08, border: `${h * 0.03}px solid #8a6a3e`,
        boxShadow: "0 10px 24px rgba(0,0,0,.55)", position: "relative", overflow: "hidden" }}>
        <div style={{ height: h * 0.22, background: "#8f2a1e" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.27, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: h * 0.3, color: "#26324a", whiteSpace: "nowrap" }}>
          {txt ?? <svg viewBox="0 0 206 52" style={{ width: "86%", height: "70%" }}><path d={garrancho} fill="none" stroke="#26324a" strokeWidth={4} strokeLinecap="round" /></svg>}
        </div>
        <svg viewBox="0 0 200 52" preserveAspectRatio="none" style={{ position: "absolute", left: "4%", width: "92%", top: h * 0.3, height: h * 0.55 }}>
          <path d={txt ? "M4 28 L196 22" : rabisco} fill="none" stroke={txt ? "#d42020" : "#111"} strokeWidth={txt ? 7 : 9} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
        </svg>
      </div>
    </div>
  );
};
export const GOLD: React.CSSProperties = { color: "#f5cf6e", WebkitTextStroke: "4px #5a3608", paintOrder: "stroke fill", letterSpacing: 4,
  textShadow: "0 0 22px rgba(255,196,80,.85), 0 5px 0 #5a3608" };
export const SIGN: React.CSSProperties = { color: "#f6e6c2", background: "#3a2313", border: "7px solid #c9a24a", borderRadius: 12, padding: "0 28px",
  letterSpacing: 4, boxShadow: "0 8px 18px rgba(0,0,0,.45)", display: "inline-block" };
