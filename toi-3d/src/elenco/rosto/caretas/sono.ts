// SONO · três caretas bonitas para o filme do bocejo (TP10) e para qualquer noite: o bocejo que vem, o bocejo engolido e o cochilo em pé. Mesma régua de `bonitas.ts`.
import { CARETAS } from "../../../v4/careta";
import { FACE0 } from "../../../v4/rosto";
import type { PoseP } from "../../../v4/atuar";
import { bola, cl, mix, risco } from "./pena";
import { naBoca, traco } from "./dele";
import { bocaB, corado, cores, gotaB, olhoB, sobrB, vapor } from "./bonitas";
const S = Math.sin;

/** bocejo: a boca toma a cara, o olho vira risco com água no canto, o topete se espreguiça. `cf` de 0 a 1 em 12 quadros, segura, volta em 6 */
CARETAS.bocejo = { semNariz: true, cabelo: { murcha: 0.35, vento: 0.2 },
  grupo: (k, t) => ({ p: [0, 0.03 * k + 0.008 * k * S(t * 5), 0], r: [-0.16 * k, 0, 0.05 * k], s: [1 - 0.02 * k, 1 + 0.06 * k, 1] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.35, 0.08, 0.12, 0.8 * cl(k), false); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), q = cl(k); for (const s of [-1, 1]) { traco(g, s, [[s * 0.085, -0.075], [s * 0.15, -0.035], [s * 0.225, -0.035], [s * 0.305, -0.095]], 0.05, I, 0.3, 0.3); traco(g, s, [[s * 0.075, -0.115], [s * 0.1, -0.09]], 0.02, I, 0.4, 0.4); gotaB(g, s * 0.355, -0.035 + 0.01 * S(t * 6 + s), 0.036, I, s * -0.45); }
    sobrB(g, [[-0.32, -0.215], [-0.21, -0.285], [-0.09, -0.3]], 0.042, 0.2, 0.75, p, I); sobrB(g, [[0.09, -0.3], [0.21, -0.285], [0.32, -0.215]], 0.042, 0.75, 0.2, p, I);
    const w = mix(0.07, 0.165 + 0.004 * S(t * 9), q), y = 0.06, h = mix(0.08, 0.37, q); naBoca(g, () => bocaB(g, [[-w * 0.62, y + h * 0.05], [0, y], [w * 0.62, y + h * 0.05], [w * 0.98, y + h * 0.4], [w * 0.92, y + h * 0.76], [w * 0.5, y + h * 0.97], [0, y + h], [-w * 0.5, y + h * 0.97], [-w * 0.92, y + h * 0.76], [-w * 0.98, y + h * 0.4]], I, { lingua: [[-w * 0.8, y + h * 1.2], [-w * 0.66, y + h * 0.74], [-w * 0.2, y + h * 0.62], [w * 0.2, y + h * 0.62], [w * 0.66, y + h * 0.74], [w * 0.8, y + h * 1.2]] }));
    for (const f of [0, 0.5]) { const u = (t * 0.55 + f) % 1, r = 0.075 * q * S(Math.PI * u); if (r > 0.02) vapor(g, 0.5 + 0.42 * u, 0.12 - 0.34 * u, r, 1, I); } } };

/** engole: segurou o bocejo de boca fechada. Bochecha de balão, olho cheio d'água, topete em pé, tudo tremendo */
CARETAS.engole = { cabelo: { pe: 0.8 },
  grupo: (k, t) => ({ p: [0.01 * k * S(t * 62), 0.02 * k + 0.008 * k * S(t * 53), 0.04 * k] }),
  forma: (o, x, y, z, k, t) => { o[0] *= 1 + 0.17 * k * (1 + 0.05 * S(t * 34)) * Math.exp(-(((y + 0.22) / 0.32) ** 2)); },
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.15, 0.2, 1.05 * cl(k)); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), j = 0.004 * S(t * 57); for (const s of [-1, 1]) { olhoB(g, s * 0.19, -0.055, 0.135, 0.165, s, I, { cor: IR, ir: 0.62, px: -0.04 * s, py: -0.06, t, treme: 1, agua: 0.26 }); bola(g, s * 0.34, 0.1, 0.058, 0.032, "rgba(255,255,255,0.85)", undefined, 0, s * 0.35); risco(g, [[s * 0.12, 0.175], [s * 0.15, 0.215], [s * 0.135, 0.265]], 0.02, I, 0.2, 0.2); }
    sobrB(g, [[-0.32, -0.255], [-0.21, -0.315], [-0.085, -0.345]], 0.044, 0.2, 0.75, p, I); sobrB(g, [[0.085, -0.345], [0.21, -0.315], [0.32, -0.255]], 0.044, 0.75, 0.2, p, I);
    naBoca(g, () => risco(g, [[-0.085, 0.232 + j], [-0.045, 0.212 - j], [0, 0.226 + j], [0.045, 0.212 - j], [0.085, 0.232 + j]], 0.034, I, 0.45, 0.45)); gotaB(g, 0.46, -0.3, 0.05, I, 0.2); } };

/** cochila em pé: cabeça tombada, boca de quem sonha com comida, uma bolha que cresce e murcha no compasso da respiração */
CARETAS.cochila = { cabelo: { murcha: 0.85 },
  grupo: (k, t) => ({ p: [0.03 * k, -0.05 * k + 0.012 * k * S(t * 2.2), 0.02 * k], r: [0.14 * k, 0, -0.2 * k + 0.02 * k * S(t * 1.1)] }),
  pele: (g, d, k) => { for (const s of [-1, 1]) corado(g, s * 0.34, 0.1, 0.14, 0.9 * cl(k), false); },
  casca: (g, d, k, t) => { const { I, p } = cores(d), q = cl(k), r = q * (0.062 + 0.03 * S(t * 2.2)); for (const s of [-1, 1]) { traco(g, s, [[s * 0.085, -0.045], [s * 0.14, 0.004], [s * 0.21, 0.012], [s * 0.3, -0.045]], 0.048, I, 0.35, 0.35); traco(g, s, [[s * 0.285, -0.028], [s * 0.33, -0.008]], 0.02, I, 0.9, 0.1, true); }
    sobrB(g, [[-0.32, -0.16], [-0.2, -0.205], [-0.09, -0.195]], 0.042, 0.2, 0.75, p, I); sobrB(g, [[0.09, -0.195], [0.2, -0.205], [0.32, -0.16]], 0.042, 0.75, 0.2, p, I);
    naBoca(g, () => { risco(g, [[-0.075, 0.222], [-0.02, 0.25], [0.035, 0.244], [0.08, 0.205]], 0.032, I, 0.4, 0.4); risco(g, [[0.075, 0.185], [0.1, 0.205], [0.098, 0.232]], 0.018, I, 0.2, 0.2); });
    bola(g, 0.05 + r * 0.85, 0.115 + r * 0.6, r, r, "rgba(196,236,255,0.72)", I, 0.018); bola(g, 0.05 + r * 0.55, 0.115 + r * 0.22, r * 0.26, r * 0.18, "#ffffff", undefined, 0, -0.5);
    g.save(); g.translate(0.66, -0.5 + 0.012 * S(t * 2.2)); g.rotate(-0.5); g.beginPath(); g.arc(0, 0, 0.105, 0.9, 5.38); g.arc(0.055, 0, 0.09, 4.55, 1.73, true); g.closePath(); g.lineJoin = "round"; g.strokeStyle = I; g.lineWidth = 0.046; g.stroke(); g.fillStyle = "#ffe27a"; g.fill(); g.restore(); } };
// ---------------- com o corpo ----------------
const c = (ct: string, o: PoseP): PoseP => ({ ...FACE0, ct, cf: 1, ...o });
export const POSES_SONO: Record<string, PoseP> = {
  bocejo: c("bocejo", { m0: [0.55, 0.62, -0.05], m1: [0.3, -0.7, 0.2], h0: "punho", h1: "solta", cp: -0.18, sh: 0.5 }),
  engole: c("engole", { m0: [0.18, -0.72, 0.34], m1: [0.18, -0.72, 0.34], h0: "punho", h1: "punho", cp: -0.06, sh: 0.9, tu: 0.8 }),
  cochila: c("cochila", { m0: [0.1, -0.98, 0.14], m1: [0.1, -0.98, 0.14], h0: "solta", h1: "solta", cp: 0.14, cr: -0.08, sh: -0.5, tu: -0.8 }),
};
