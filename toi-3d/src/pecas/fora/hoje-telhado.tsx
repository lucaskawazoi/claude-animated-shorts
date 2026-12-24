// Como o telhado (`Fachada`, v4/quarto.tsx linha 103) e a chaminé (`Casa`, v4/mundo.tsx) são hoje no filme: cópia só para a folha «hoje × nova». Não melhore nada aqui.
import React from "react";
import * as THREE from "three";
import { V3, rnd } from "../../v4/num";
import { GEO, Traco, desenho } from "../../v4/malha";
import { Cx, chaoM } from "../../v4/mundo";
void GEO; void rnd;
const PI = Math.PI;
const telhaT = () => desenho("telhas", 2, 2, 200, (g) => { g.fillStyle = "#e8694a"; g.fillRect(-1, -1, 2, 2); g.strokeStyle = "#a83c26"; g.lineWidth = 0.018; for (let r = 0; r < 8; r++) for (let i = -1; i < 9; i++) { const x = -1 + i * 0.25 + (r % 2) * 0.125, y = -1 + r * 0.25; g.fillStyle = ["#f07c58", "#e8694a", "#dc5a3e"][(i + r * 2 + 9) % 3]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.25, y); g.lineTo(x + 0.25, y + 0.14); g.arc(x + 0.125, y + 0.14, 0.125, 0, PI); g.closePath(); g.fill(); g.stroke(); } });
const rep = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
let R1: THREE.Texture, R2: THREE.Texture;
export const TelhadoHoje: React.FC = () => <Traco.Provider value={0.014}><mesh position={[-0.2, 3.45, -0.6]} rotation={[-0.78, 0, 0]} material={chaoM("#ffffff", (R1 ??= rep(telhaT(), 3.6, 1)))} castShadow><planeGeometry args={[7.4, 2.4]} /></mesh><Cx s={[7.5, 0.16, 0.3]} p={[-0.2, 2.72, 0.22]} c="#ffffff" rd={0.04} /></Traco.Provider>;
export const ChamineHoje: React.FC<{ p: V3 }> = ({ p }) => <Traco.Provider value={0.014}><mesh position={p} rotation={[-0.78, 0, 0]} material={chaoM("#ffffff", (R2 ??= rep(telhaT(), 1.27, 0.875)))} castShadow><planeGeometry args={[2.6, 2.1]} /></mesh><group position={p}><Cx s={[0.47, 1.1, 0.47]} p={[0, 0.2, 0]} c="#d98a5f" rd={0.03} mk="soft" /><Cx s={[0.6, 0.15, 0.6]} p={[0, 0.79, 0]} c="#fff4dc" rd={0.03} mk="soft" /></group></Traco.Provider>;
