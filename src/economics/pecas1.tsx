// Peças novas do capítulo 1 do episódio da lavanderia (cap1.tsx). As da amostra continuam em ./pecas (não editar: outros
// montadores usam ao mesmo tempo).
import React from "react";
import { Img } from "remotion";
import { clamp, outC } from "./kit";
import { useNow, lin } from "./camadas";
import { src } from "./pecas";

// ---------- a porta de vidro da fachada que se abre para dentro ----------
// As duas folhas são recortes da própria pintura (bg, 1536×1024): antes de abrir, idênticas a ela, sem salto. Giram nas
// dobradiças de fora (perspectiva) em abre = [t0, t1] e somem em some = [t0, t1] (o portal atrás já encheu a porta).
// rect = [x0, y0, x1, y1] da porta na pintura; a camada tem exatamente esse retângulo. Sem drop-shadow (peça recortada).
export const PortaDupla: React.FC<{ w: number; h: number; bg: string; rect: [number, number, number, number]; abre: [number, number]; some: [number, number] }> =
  ({ w, h, bg, rect, abre, some }) => {
    const NOW = useNow();
    const [x0, y0, x1] = rect, k = w / (x1 - x0), meio = (x0 + x1) / 2;
    const p = lin(NOW, abre[0], abre[1]), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const ang = 80 * e, o = 1 - lin(NOW, some[0], some[1]);
    if (o <= 0) return null;
    const folha = (dir: boolean) => {
      const fx0 = dir ? meio : x0, fx1 = dir ? x1 : meio;
      return (
        <div key={dir ? "d" : "e"} style={{ position: "absolute", left: (fx0 - x0) * k, top: 0, width: (fx1 - fx0) * k + 0.5, height: h, overflow: "hidden",
          transformOrigin: dir ? "100% 50%" : "0% 50%", transform: `rotateY(${dir ? -ang : ang}deg)` }}>
          <Img src={src(bg + ".jpg")} maxRetries={10} style={{ position: "absolute", left: -fx0 * k, top: -y0 * k, width: 1536 * k, height: 1024 * k }} />
          {/* a folha escurece ao girar (a luz da rua deixa de bater no vidro) */}
          <div style={{ position: "absolute", inset: 0, opacity: clamp(e * 1.3),
            background: `linear-gradient(${dir ? 90 : 270}deg, rgba(8,30,30,.55), rgba(8,30,30,0))` }} />
        </div>
      );
    };
    return (
      <div style={{ width: w, height: h, position: "relative", perspective: w * 1.4, opacity: o }}>
        {folha(false)}{folha(true)}
        {/* reflexo de luz que corre pelo vidro no instante em que a porta começa a abrir */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: (1 - e) * clamp((NOW - abre[0] + 0.25) / 0.1) }}>
          <div style={{ position: "absolute", top: -h * 0.2, height: h * 1.4, width: w * 0.18, left: -w * 0.3 + w * 1.6 * outC(lin(NOW, abre[0] - 0.25, abre[0] + 0.25)),
            transform: "rotate(18deg)", background: "linear-gradient(90deg, rgba(255,246,220,0), rgba(255,246,220,.45), rgba(255,246,220,0))" }} />
        </div>
      </div>
    );
  };
