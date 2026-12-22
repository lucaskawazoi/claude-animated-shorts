// O episódio inteiro na linha do tempo da voz (0–1026,6 s). Cada lote só mexe no seu `loteN.ts`; a ordem sai do t0 de cada plano.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme } from "./palco";
import { CURTIR_T0, Curtir } from "./curtir";
import { CENA1 } from "./cena1";
import { CENA2 } from "./cena2";
import { CENA3 } from "./cena3";
import { CENA4 } from "./cena4";
import { LOTE1 } from "./lote1";
import { LOTE2 } from "./lote2";
import { LOTE3 } from "./lote3";
import { LOTE4 } from "./lote4";
import { LOTE5 } from "./lote5";
import { LOTE6 } from "./lote6";
import { LOTE7 } from "./lote7";
export const EP_FIM = 1026.6;
export const TODOS = [...CENA1, ...CENA2, ...CENA3, ...CENA4, ...LOTE1, ...LOTE2, ...LOTE3, ...LOTE4, ...LOTE5, ...LOTE6, ...LOTE7].sort((a, b) => a.t0 - b.t0);
export const EpFilme: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => {
  const fr = useCurrentFrame(), { fps, width } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps;
  return <><Filme planos={TODOS} fim={EP_FIM} leve={leve} lista={lista} /><AbsoluteFill style={{ width: 1920, height: 1080, transform: `scale(${width / 1920})`, transformOrigin: "0 0" }}><Curtir t={t - CURTIR_T0} /></AbsoluteFill></>;
};
