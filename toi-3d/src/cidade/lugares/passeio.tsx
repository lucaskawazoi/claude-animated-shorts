// Quem anda pela cidade sem ter nome: a calçada de cada rua tem passante, dos dois lados, a passo diferente. Todos percebem a câmera (`Multidao`).
import React from "react";
import { V3 } from "../../v4/num";
import { Multidao, Passo } from "../gente";
import type { LugarDef, PV } from "../lugar";
import { LUG, RUAS } from "../mapa";
import { rnd } from "../obra";
/** ruas com calçada livre: a avenida tem dono (`avenida.tsx`) */
const S = RUAS.filter((r) => Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]) > 30 && !/avenida/i.test(r.nome)), dist = S.map((r) => Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1])), tot = dist.reduce((a, b) => a + b, 0);
const N = 170, P = Array.from({ length: N }, (_, i) => { let u = ((i + 0.5) / N) * tot, k = 0; while (u > dist[k]) u -= dist[k++]; return { k, u, lado: rnd(i * 2.3) > 0.5 ? 1 : -1, v: (0.9 + 0.8 * rnd(i * 4.1)) * (rnd(i * 5.7) > 0.5 ? 1 : -1), f: 0.25 * (rnd(i * 6.1) - 0.5) }; });
/** 5, 7 e 16 cruzavam a um palmo da lente no voo 1 */
const anda: Passo = (i, t) => { if ([5, 7, 16].includes(i)) return null; const q = P[i], r = S[q.k], L = dist[q.k], u = (((q.u + q.v * t) % L) + L) % L, dx = (r.b[0] - r.a[0]) / L, dz = (r.b[1] - r.a[1]) / L, w = r.w / 2 + 1.25 + q.f, x = r.a[0] + dx * u - dz * w * q.lado, z = r.a[1] + dz * u + dx * w * q.lado; for (const l of [LUG.mercado]) if (Math.abs(x - l.x) < l.w / 2 + 1 && Math.abs(z - l.z) < l.d / 2 + 1) return null; return { p: [x, 0.12, z] as V3, ry: Math.atan2(dx * q.v, dz * q.v), fase: (q.u + q.v * t) * 6.4 * Math.sign(q.v), anda: 1 }; };
const Vivo: React.FC<PV> = ({ t, cam }) => <Multidao n={N} t={t} cam={cam} anda={anda} ate={120} />;
export const LUGAR: LugarDef = { nome: "passeio", centro: [0, 0, 0], raio: 420, Vivo, quem: {} };
