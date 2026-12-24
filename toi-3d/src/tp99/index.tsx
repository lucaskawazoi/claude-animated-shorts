// Entrada do passeio pela cidade para a placa do notebook: ENTRADA=src/tp99/index.tsx … placa.sh filme TP99 0 133.84 saida.mp4
import "../limpa-props";
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { FIM, estudio } from "../cidade/estudio-voos";
type P = { lista?: number[]; leve?: boolean };
const Passeio: React.FC<P> = ({ lista, leve }) => { const f = useCurrentFrame(), s = lista ? lista[Math.min(f, lista.length - 1)] : f / 25; return estudio([`P@${s}`], {})[0].tela(1920, 1080, !!leve); };
registerRoot(() => (<>
  <Composition id="TP99" component={Passeio} defaultProps={{} as P} durationInFrames={Math.round(FIM * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP99lista" component={Passeio} defaultProps={{ lista: [0] } as P} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props as P).lista?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
