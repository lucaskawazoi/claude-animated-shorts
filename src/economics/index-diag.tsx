// Diagnóstico (temporário) do quadro preto na fileira de lavadoras (≈ 30 s): cada quadro N desta composição desenha o
// plano R no instante 30,0 s sem um grupo de camadas (N = 0: todas). Apagar depois de achar a causa.
import React from "react";
import { AbsoluteFill, Composition, Sequence, registerRoot, useCurrentFrame } from "remotion";
import { Film, FPS, setFrame } from "./motor";
import type { Shot } from "./motor";
import { SHOTS } from "./amostra";

setFrame(1920, 1080, "economics/");
const T0 = 900;
const R = SHOTS[5];
const N = R.layers.length;
const variantes: ((S: Shot) => Shot)[] = [
  (S) => S,
  (S) => ({ ...S, layers: S.layers.filter((L) => !L.html) }),                      // sem HTML
  (S) => ({ ...S, layers: S.layers.filter((L) => !!L.html || !L.src?.includes("-p")) }), // sem fatias
  (S) => ({ ...S, layers: S.layers.filter((L) => !L.src || L.src.includes("-p")) }),   // sem bonecos/lavadoras
  (S) => ({ ...S, atmos: undefined }),                                              // sem poeira
  (S) => ({ ...S, layers: S.layers.slice(0, 4) }),                                  // só fonte + fatias
  (S) => S,                                                                         // todas de novo (é instável?)
];
const Diag: React.FC = () => {
  const f = useCurrentFrame();
  const S = (variantes[f] ?? variantes[0])(R);
  return (
    <AbsoluteFill>
      <Sequence from={f - T0}><Film shots={[S]} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" /></Sequence>
      <div style={{ position: "absolute", left: 20, top: 20, color: "#ff0", fontSize: 60 }}>v{f} · {N}</div>
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="EconomicsDiag" component={Diag} durationInFrames={10} fps={FPS} width={1920} height={1080} />);
