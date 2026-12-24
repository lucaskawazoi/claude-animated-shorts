// A porta da rua vista da sala: a mesma folha de `porta.tsx` (tipo «frente»), espelhada, com a dobradiça do lado de P1, a chave de aro rosa e o que pende na maçaneta de fora.
import React from "react";
import * as THREE from "three";
import type { V3 } from "../../v4/num";
import { Caixa, P, geo } from "../formas";
import { P1, PORTA5, SZ } from "./planta-sala";
import { Porta } from "./porta";

/** `abre` em radianos, para dentro · `treme` 0..1 = batem na porta · `naMac` = coisa pendurada na maçaneta da rua */
export const FolhaRua: React.FC<{ abre?: number; treme?: number; t: number; chave?: number; naMac?: React.ReactNode }> = ({ abre = 0, treme = 0, t, chave = 0, naMac }) => { const w = PORTA5.w, mx = -0.78 * (w / 0.9), onde: V3 = [P1, 0, SZ + 0.05];
  return <group position={onde} rotation={[0, -abre, 0]}><group position={[0, 0, treme * 0.02 * Math.sin(t * 70)]}><group scale={[-1, 0.965, 1]}><Porta zp={0} x={w / 2} w={w} tipo="frente" /></group>
    <group position={[mx, 0.86, -0.05]} rotation={[0, 0, chave + 0.16 * treme * Math.sin(t * 31)]}><Caixa s={[0.014, 0.05, 0.006]} p={[0, -0.015, 0]} rd={0.002} m="latao" c="#e6b23e" o={{ gasto: 1 }} /><P geo={geo("sala-aro-chave", () => new THREE.TorusGeometry(0.02, 0.0042, 10, 28))} p={[0, -0.062, 0]} m="plasticoBrilho" c="#ff7fae" traco={0.4} /></group>{naMac ? <group position={[mx, 0.92, 0.1]}>{naMac}</group> : null}</group></group>; };
