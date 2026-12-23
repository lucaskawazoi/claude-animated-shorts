// protótipo cru da cena forte: o fio passa por cima deles e a câmera mergulha na coberta até a mesma cama, três anos depois
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Cama, CamaView, Mergulho } from "./colcha";
const AZUL = "rgba(120,160,215,.62)", CREMA = "#f3e7c8", VERDE = "#2f7d4a", MARINO = "#27457f";
const c1: Cama = { n: "cama-1", fios: [{ de: 84, ate: 1330, t0: 0.6, t1: 2.3, solta: 1.62 }], tinta: [{ fio: 0, cor: AZUL, lado: "norte" }],
  letras: [{ txt: "MÉXICO", x: 512, y: 960, fs: 190, cor: VERDE, borda: CREMA, t1: 1.25 }, { txt: "ESTADOS", x: 512, y: 880, fs: 150, cor: MARINO, borda: CREMA, t0: 1.85 },
    { txt: "UNIDOS", x: 512, y: 1030, fs: 150, cor: MARINO, borda: CREMA, t0: 2.0 }, { txt: "MÉXICO", x: 512, y: 1460, fs: 86, cor: VERDE, borda: CREMA, t0: 2.2 }] };
const c2: Cama = { n: "cama-2", fios: [{ de: 1330, ate: 1330, t0: 99, t1: 100 }], tinta: [{ fio: 0, cor: AZUL, lado: "norte" }],
  letras: [{ txt: "1854", x: 512, y: 1000, fs: 230, cor: MARINO, borda: CREMA }] };
const Proto: React.FC = () => {
  const t = useCurrentFrame() / 30, p = Math.max(0, Math.min(1, (t - 2.9) / 2.5));
  const u = (0.012 * Math.min(t, 2.9)) / 2.9 + 0.988 * (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p));
  return <AbsoluteFill><style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
    <Mergulho u={u} fora={<CamaView c={c1} t={t} />} dentro={<CamaView c={c2} t={t} />} tomVale="brightness(.72) saturate(.8) hue-rotate(8deg)" tomCasa="brightness(1.25)" /></AbsoluteFill>;
};
registerRoot(() => <Composition id="Proto" component={Proto} durationInFrames={186} fps={30} width={1080} height={1920} />);
