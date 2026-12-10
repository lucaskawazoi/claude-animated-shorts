// Prova do caminho inteiro do «The Economics Of» no formato filme em camadas (1ª rodada de arte, 10/12): o interior da
// lavanderia fatiado com paralaxe (câmera fora de [0, 0]), um boneco de cada folha (recorte provisório) com os pés no chão da
// fatia certa e na escala da pintura, e o mostrador com ponteiro e «MONEY PIT» / «MONEY PRINTER» desenhados por código.
// Quadro parado: ENTRY=src/economics/index-teste.tsx COMP=EconomicsTeste … node scripts/render.mjs still <pasta>/f 30 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "./motor";
import type { Layer, Shot } from "./motor";
import { BGP, F, K } from "./kit";
import { FONT, PX, Pg, Wp, face, DS_INT } from "./camadas";
import { MOSTRADOR } from "./mostrador";

setFrame(1920, 1080, "economics/");

// escala da pintura do interior: horizonte na linha 427 da pintura (fuga das fileiras de máquinas) e câmera a ≈ 0,95 m do chão
// (lavadora com pedestal ≈ 1,4 m, mesa de dobrar ≈ 0,9 m). Quem tem H metros e pisa na linha y mede (y − 427)·H/0,95 px da pintura.
const HOR = 427, CAM = 0.95;
// boneco de pé no ponto (px, py) da pintura, na fatia de distância d, com `metros` de altura (trio: Brody 1,85 · Max 1,75 · Frank 1,55)
const altura = (py: number, metros: number, d: number) => (((py - HOR) * metros) / CAM) * PX * d / F; // em mundo
const pe = (src: string, px: number, py: number, d: number, metros: number, extra: Partial<Layer> = {}): Layer => {
  const [x, yF] = Wp(px, py, d);
  return Pg(src, x, yF, d, altura(py, metros, d), extra);
};

// pé de cada um num ponto do chão da pintura e a fatia desse ponto (ferramentas/chao.py): Brody na frente (p3), Frank no fundo
// (p1), Max no meio (p2); cada pé longe da borda da fatia da frente, senão a paralaxe come o pé
const quem = [
  { src: "folha-brody-a", px: 470, py: 718, m: 1.85, d: DS_INT[3] },
  { src: "folha-frank-e", px: 800, py: 585, m: 1.55, d: DS_INT[1] },
  { src: "folha-max-j", px: 960, py: 655, m: 1.75, d: DS_INT[2] },
];
const rosto = (i: number) => { const q = quem[i]; const [x, yF] = Wp(q.px, q.py, q.d); return face(q.src, x, altura(q.py, q.m, q.d), yF); };

const teste: Shot = {
  a: 0, b: 3, fade: 0, atmos: { poeira: 18, seed: 5, raios: { x: 0.66, ang: 22, forca: 0.35 } },
  focus: 11.4, // fundo com profundidade de campo; Brody e Max nítidos de propósito (sharp), o Frank (fundo) macio
  layers: [FONT, ...BGP("prof/cen-lav-interior", DS_INT),
    ...quem.map((q, i) => pe(q.src, q.px, q.py, q.d, q.m, { life: 1, sharp: i !== 1 })),
    ...MOSTRADOR(470, -175, 8, 270, (t) => -0.85 + 1.55 * Math.min(1, Math.max(0, (t - 0.4) / 1.2))),
  ],
  // câmera fora de [0, 0]: desliza da esquerda para a direita, sobe o olhar e avança um pouco
  cam: [K(0, [-130, -55], 0.3, -1), K(3, [rosto(2)[0] * 0.25, -60], 1.0, 1, "io")], // olhar alto: a cabeça do Brody não encosta na borda
};

const Teste: React.FC = () => (
  <AbsoluteFill>
    <Film shots={[teste]} fundo="#0e2223" vinheta="rgba(6,28,30,.45)" />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsTeste" component={Teste} durationInFrames={90} fps={FPS} width={1920} height={1080} />);
