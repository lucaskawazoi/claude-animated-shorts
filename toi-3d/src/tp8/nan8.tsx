// Quem estoura o quadro em branco na placa: cada segundo desta composição (`TP8Nlista`) é uma variante com uma coisa a menos. Foto: ESC=0.25 ENTRADA=src/tp8/index.tsx src/cidade/ferramentas/placa.sh fotos TP8N 0.5,1.5,… <pasta>
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { poeArte } from "../pecas/arte";
import type { Ctx } from "../v4/palco";
import { Tela, fonteVoz } from "../v4/palco";
import { b6b } from "./c02";
import { a } from "./c13e";
import { T } from "./tempo";
import VOZ from "./voz.json";
const vo = (sem: string) => () => { const tt = 1.1, t = T("2.6", "sua", 1) - 0.16 + tt; return b6b({ t, tt, d: 2, f: 0 } as Ctx, sem); }, ja = (so: number) => () => { const tt = 2.2, t = T("13.20a") - 0.2 + tt; return a({ t, tt, d: 4.5, f: 0 } as Ctx, so); };
/** segundo → o que falta (vovó: g gato, v avó, l abajur, c canto, t tricô) ou qual janela ficou (13.20A) */
export const LISTA_NAN = [vo(""), vo("g"), vo("v"), vo("l"), vo("c"), vo("t"), ja(-1), ja(0), ja(1), ja(2), ja(3), ja(4), ja(5), ja(6), ja(7)];
export const Nan8: React.FC<{ lista?: number[] }> = ({ lista = [0] }) => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), ok = useFonts(), i = Math.min(LISTA_NAN.length - 1, Math.floor(lista[Math.min(fr, lista.length - 1)])); fonteVoz.v = VOZ as number[]; poeArte(2); return ok ? <Tela s={{ ...LISTA_NAN[i](), arte: 2 } as any} chave={`n${i}`} fixa w={width} h={height} /> : <AbsoluteFill />; };
