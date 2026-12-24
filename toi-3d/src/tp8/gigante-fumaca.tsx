// A FUMAÇA QUE BATE NA SOLA (arte 2, plano 14.1): sai da chaminé em novelos, encosta na sola do gigante, achata e se abre para os lados. Antes eram elipses soltas, que pareciam pedra.
import React from "react";
import * as THREE from "three";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import { duroG } from "./gigante-pano";
import { Lugar, Muitos } from "./gigante-pe";

const GOMO = new THREE.SphereGeometry(0.5, 14, 9), N = 11, LOBOS = 6;
/** `boca` = topo da chaminé; `sola` = altura da sola em cima dela */
export const FumacaG: React.FC<{ boca: V3; sola: number; t: number }> = ({ boca, sola, t }) => { const L: Lugar[] = [], alto = Math.max(0.15, sola - boca[1]); for (let i = 0; i < N; i++) { const v = t * 0.42 + i / N, u = v % 1, s = i * 13 + Math.floor(v) * 7, sobe = cl(u / 0.36), abre = sm(0.26, 1, u), a = i * 2.39996 + 0.5, R = 2.5 * abre ** 0.8, r = mix(0.22, 0.62, sm(0, 0.6, u)) * sm(0, 0.08, u) * sm(1, 0.72, u), chato = mix(1, 0.5, abre), x = boca[0] + Math.cos(a) * R + 0.12 * Math.sin(u * 9 + i) * sobe, y = boca[1] + alto * sobe - 0.3 * r * abre - 0.1 * abre, z = boca[2] + Math.sin(a) * R * 0.8;
    for (let k = 0; k < LOBOS; k++) { const w = k * 1.9 + s, q = k ? r * 0.72 : 0, e = r * (k ? 0.75 + 0.5 * rnd(s + k * 3) : 1.35); L.push({ p: new THREE.Vector3(x + Math.cos(w) * q, y + (k ? 0.45 * r * (rnd(s + k * 5) - 0.45) : 0) * chato, z + Math.sin(w) * q), q: new THREE.Quaternion(), s: [e * 1.25, e * 1.15 * chato, e * 1.2], c: k % 3 === 1 ? "#c9cbe6" : k % 3 ? "#e3e5f6" : "#f4f4fc" }); } }
  return <Muitos geo={GOMO} mat={duroG("algodao", "#ffffff", { m: 0.9, cf: 0.1, nf: 0.2 })} L={L} max={N * LOBOS} sombra={false} />; };
