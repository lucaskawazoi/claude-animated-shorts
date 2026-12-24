// TP8 · o filme na linha do tempo da voz. Plano de rua usa a cidade inteira (`FilmeCidade`, src/cidade/USO.md); plano com `casa: true` usa o palco da v4 (interior: a luz é a que o plano trouxer).
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Plano, Tela, fonteVoz, planoEm } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import VOZ from "./voz.json";
import { FIM8 } from "./tempo";
import { CENAS8 } from "./cenas";
import { comArte, poeArte } from "../pecas/arte";
// o pelo do gato dá cor inválida num ponto só na placa de vídeo, e o brilho a espalha: quadro inteiro branco (2.6b e 13.20A; variantes em nan8.tsx). A guarda vale para todo material com luz
{ const C = THREE.ShaderChunk as Record<string, string>, g = "if (!(diffuseColor.r + diffuseColor.g + diffuseColor.b < 1e4)) diffuseColor.rgb = vec3(.4);\nif (!(outgoingLight.r + outgoingLight.g + outgoingLight.b < 1e4)) outgoingLight = diffuseColor.rgb * .6;\n"; if (!C.opaque_fragment.includes("* .6;")) C.opaque_fragment = g + C.opaque_fragment; }
export type Plano8 = PlanoC & { /** interior: palco da v4, sem cidade */ casa?: boolean };
export const TODOS8: Plano8[] = comArte([...CENAS8]).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS8) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Quadro8: React.FC<{ t: number; leve?: boolean; fixa?: boolean; w: number; h: number }> = ({ t, leve, fixa, w, h }) => { fonteVoz.v = VOZ as number[]; poeArte(2); const [q, c] = planoEm(TODOS8 as Plano[], t, FIM8), p = q as Plano8; c.f = Math.round(t * 25); return p.casa ? <Tela s={p.f(c)} chave={p.id} leve={leve} fixa={fixa} w={w} h={h} /> : <FilmeCidade planos={TODOS8} fim={FIM8} lista={[t]} leve={leve} />; };
/** `lista` = segundos avulsos, um por quadro (fotos) */
export const Ep8: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; return ok ? <Quadro8 t={t} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
