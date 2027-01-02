// Entrada das cenas 1 e 2 do TP15 v12 (0 a 122,2 s), para a placa do notebook: ENTRADA=src/tp15v12/index.tsx src/pecas/placa.sh filme TP1512 0 122.2 <saida.mp4>
import "../limpa-props";
import React from "react";
import { Composition, registerRoot, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM1512, TODOS1512 } from "./Ep";
const Ep1512: React.FC<{ leve?: boolean }> = ({ leve }) => { fonteVoz.v = []; const t = useCurrentFrame() / useVideoConfig().fps; let i = 0; while (i + 1 < TODOS1512.length && t >= TODOS1512[i + 1].t0) i++;
  return TODOS1512[i].cidade ? <FilmeCidade planos={TODOS1512 as unknown as PlanoC[]} fim={FIM1512} leve={leve} hora={9} /> : <Filme planos={TODOS1512 as Plano[]} fim={FIM1512} leve={leve} />; };
registerRoot(() => <Composition id="TP1512" component={Ep1512 as any} durationInFrames={Math.round(FIM1512 * 25)} fps={25} width={1920} height={1080} />);
