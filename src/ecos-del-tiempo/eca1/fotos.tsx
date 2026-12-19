// ECA1 · inserções de «foto antiga» realista no meio da história (Lucas, Ilha ECA1 19/12 10h37: «fotos ultra realistas dele…
// tipo uma foto meio antiga… um documentariozinho aparecendo na tela, só para a gente sentir quem é, mas mantendo a ilustração»).
// Cada inserção é um plano curto: a cópia em papel (borda clara irregular, levemente torta, sombra) sobre a própria foto
// desfocada e escura, a câmera avançando devagar, grão de filme vivo e um clarão de película na entrada e na saída.
// `inserirFotos` encaixa os planos sem mexer nos capítulos: interrompe o plano ativo e o retoma depois (tempos absolutos).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import type { Shot } from "../../ponzi/motor";

export type Foto = { src: string; a: number; b: number; rot?: number; foco?: [number, number] };

const img = (s: string) => staticFile("edt/eca1/" + s);
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (p: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p));

const FotoAntiga: React.FC<{ w: number; h: number; f: Foto }> = ({ w, h, f }) => {
  const fr = useCurrentFrame(), t = fr / 30, p = clamp((t - f.a) / (f.b - f.a));
  const s = 1.0 + 0.07 * ease(p), [fx, fy] = f.foco ?? [0.5, 0.45];
  const dx = (0.5 - fx) * 60 * ease(p), dy = (0.5 - fy) * 40 * ease(p);
  const entra = clamp(1 - (t - f.a) / 0.12), sai = clamp((t - (f.b - 0.12)) / 0.12);
  const flicker = 0.94 + 0.06 * Math.sin(fr * 2.3) * Math.sin(fr * 0.7);
  const ph = h * 0.8, pw = ph * 1.5;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "#120d09" }}>
      <Img src={img(f.src)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, objectFit: "cover",
        filter: "blur(26px) brightness(0.32) sepia(0.5)", transform: "scale(1.15)" }} />
      <div style={{ position: "absolute", left: w / 2, top: h / 2, width: pw, height: ph,
        transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${s}) rotate(${f.rot ?? -1.2}deg)`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.65)" }}>
        <Img src={img(f.src)} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block",
          filter: `blur(1.1px) contrast(1.28) saturate(0.55) sepia(0.25) brightness(${flicker})` }} />
        {/* halação: a luz estourando nas bordas claras, como em filme antigo */}
        <Img src={img(f.src)} maxRetries={10} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
          filter: "blur(9px) brightness(1.35) sepia(0.6)", mixBlendMode: "screen", opacity: 0.28 }} />
        {/* grão vivo e vinheta da cópia */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.42, mixBlendMode: "overlay",
          backgroundImage: `repeating-radial-gradient(circle at ${(fr * 37) % 100}% ${(fr * 53) % 100}%, rgba(255,255,255,0.55) 0 1.6px, rgba(0,0,0,0.35) 1.6px 2.4px, transparent 2.4px 4px)` }} />
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(30,18,8,0.45) 100%)" }} />
      </div>
      {/* entrada e saída: um mergulho curto no escuro (o clarão branco destoava) */}
      <div style={{ position: "absolute", inset: 0, background: "#0b0705", opacity: Math.max(entra, sai) }} />
    </div>
  );
};

const fotoShot = (f: Foto): Shot => ({
  a: f.a, b: f.b, fade: 0, focus: 10, cam: [[f.a, 0, 0, 0, 0], [f.b, 0, 0, 0, 0]],
  layers: [{ html: <FotoAntiga w={1920} h={1080} f={f} />, w: 1920, h: 1080, x: 0, y: 0, d: 10, sharp: true }],
} as Shot);

// interrompe o plano ativo em f.a e o retoma em f.b (o plano retomado é o mesmo: câmera e camadas em tempo absoluto)
export const inserirFotos = (shots: Shot[], fotos: Foto[]): Shot[] => {
  let out = [...shots].sort((x, y) => x.a - y.a);
  for (const f of fotos) {
    const ativo = [...out].reverse().find((s) => s.a <= f.b);
    out = out.filter((s) => !(s.a > f.a && s.a < f.b));
    out.push(fotoShot(f));
    if (ativo) out.push({ ...ativo, a: f.b, fade: 0 });
    out = out.sort((x, y) => x.a - y.a);
  }
  return out;
};
