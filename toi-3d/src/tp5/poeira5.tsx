// Nuvem de poeira, farinha e pena na arte 2: tufo de algodão com gomos de verdade, em vez de três bolas lisas. Mesmas propriedades e tempos da `Poeira` da v4.
import React from "react";
import * as THREE from "three";
import { P, geo } from "../pecas/formas";
import { arte2 } from "../pecas/arte";
import { Poeira as PoeiraV } from "../v4/efeitos";
import { PI, V3, ease, rnd } from "../v4/num";

const tufo = (k: number) => geo(`tp5-tufo-${k}`, () => { const g = new THREE.IcosahedronGeometry(1, 14), a = g.attributes.position, v = new THREE.Vector3(), C = Array.from({ length: 15 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 15, q = Math.sqrt(1 - y * y), t = i * 2.39996 + k; return { d: new THREE.Vector3(q * Math.cos(t), y, q * Math.sin(t)), r: 0.42 + 0.26 * rnd(i * 3 + k * 7) }; });
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); let m = 0.66; for (const c of C) { const cs = v.dot(c.d), s2 = 1 - cs * cs, o = 0.68, h = c.r * c.r - o * o * s2; if (h > 0 && cs > 0) m = Math.max(m, o * cs + Math.sqrt(h)); } m += 0.02 * Math.sin(v.x * 23 + k) * Math.sin(v.y * 19) * Math.sin(v.z * 21); a.setXYZ(i, v.x * m, v.y * m * 0.86, v.z * m); } g.computeVertexNormals(); return g; });
export const Poeira: React.FC<React.ComponentProps<typeof PoeiraV>> = (o) => { if (!arte2()) return <PoeiraV {...o} />; const { p, t, s = 0.3, n = 9, c = "#fbe2c6", dur = 0.6, dir = [0, 0, 0], abre = 1 } = o; if (t < 0 || t > dur) return null; const u = t / dur, e = ease("out", u), N = Math.max(4, Math.round(n * 0.9));
  return (<group position={p}>{Array.from({ length: N }, (_, i) => { const a = (i / N) * PI * 2 + rnd(i) * 0.7, r = s * (0.8 + 1.4 * rnd(i + 3)) * e * abre, k = s * (0.34 + 0.3 * rnd(i * 5)) * Math.sin(Math.min(1, u * 1.02 + 0.2) * PI); if (k < 0.05 * s) return null; const q: V3 = [Math.cos(a) * r + dir[0] * e * s * 3 * (0.5 + rnd(i * 7)), s * (0.2 + 0.7 * e * rnd(i * 9)), Math.sin(a) * r * 0.75 + dir[2] * e * s * 3 * (0.5 + rnd(i * 7))]; return <P key={i} geo={tufo(i % 4)} p={q} r={[rnd(i) * 6 + u * 0.8, rnd(i * 3) * 6, rnd(i * 7) * 6 + u * 0.5]} s={k} m="algodao" c={c} o={{ r: [0.92, 1] }} sh={false} />; })}</group>); };
