// Fumaça de chaminé, ronco de exaustor e café: tufo de borda desmanchada, que nasce apertado na boca, sobe virando, abre e some. Mesmo lugar, altura e vento da fumaça de bolas da arte 1.
import React from "react";
import * as THREE from "three";
import { UC } from "../../cidade/materia";
import { desenho } from "../../v4/malha";
import { rnd } from "../../v4/num";

type V3 = [number, number, number];
const TAU = Math.PI * 2, N = 15, DIA = new THREE.Color(), NOITE = new THREE.Color("#3a4270");
/** três tufos de couve-flor: barriga lilás embaixo, clara em cima à esquerda, franja rala em volta */
const tufoT = (k: number) => desenho(`cs-tufo${k}`, 1, 1, 220, (g) => {
  const bola = (x: number, y: number, r: number, c: string, a: number) => { const q = g.createRadialGradient(x, y, r * 0.15, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.55, `rgba(${c},${a * 0.62})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const L = Array.from({ length: 15 }, (_, i) => { const a = rnd(k * 31 + i * 3.1) * TAU, d = 0.25 * rnd(k * 17 + i * 5.3) ** 0.6; return [d * Math.cos(a), d * Math.sin(a), 0.09 + 0.09 * rnd(k * 7 + i * 7.7)]; });
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + k, d = 0.29 + 0.07 * rnd(k + i * 2.7); bola(d * Math.cos(a), d * Math.sin(a), 0.05 + 0.07 * rnd(i * 3 + k), "214,202,222", 0.34); }
  for (const [x, y, r] of L) bola(x + 0.02, y + 0.035, r * 1.15, "186,172,204", 0.6); for (const [x, y, r] of L) bola(x - 0.018, y - 0.03, r * 0.82, "255,255,255", 0.62);
});

export const FumacaTufo: React.FC<{ p: V3; t: number; c?: string; s?: number; vento?: [number, number] }> = ({ p, t, c = "#fff4ee", s = 1, vento = [-0.5, 0.1] }) => {
  const m = React.useMemo(() => Array.from({ length: N }, (_, i) => new THREE.SpriteMaterial({ map: tufoT(i % 3), transparent: true, depthWrite: false })), []);
  React.useEffect(() => () => m.forEach((q) => q.dispose()), [m]);
  return (<>{m.map((q, i) => { const u = (((t * 0.3 + i / N + 0.03 * rnd(i * 3.7)) % 1) + 1) % 1, lado = i % 2 ? 1 : -1, g = (0.3 + 1.05 * u ** 0.8) * (0.85 + 0.3 * rnd(i * 5.1)) * s; q.opacity = 0.86 * Math.min(1, u / 0.07) * (1 - u) ** 1.25; q.rotation = i * 1.3 * 0.4 * lado + lado * 0.9 * u;
    return <sprite key={i} material={q} renderOrder={5} scale={[g, g * 0.94, 1]} position={[p[0] + (vento[0] * 2.6 * u * u + 0.16 * u * Math.sin(i * 2.4 + t * 0.8) + 0.03 * Math.sin(i * 5)) * s, p[1] + (0.04 + 2.75 * u ** 0.9) * s, p[2] + (vento[1] * 2.6 * u + 0.12 * u * Math.cos(i * 1.9)) * s]}
      onBeforeRender={() => { q.color.copy(DIA.set(c)).lerp(NOITE, 0.86 * UC.uNoite.value); }} />; })}</>); };
