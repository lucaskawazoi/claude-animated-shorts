// Só da abertura do voo 1: o bando que sai do bico do topete e atravessa o sol nascente (0,1 a 2 s).
import React from "react";
import { V3, add3, cl } from "../../v4/num";
import { PONTA } from "../lugares/serra";
import { Repete } from "../malhas";
import { rnd } from "../obra";
import { ave } from "../transito";
const N = 34, ASA = [-0.7, 0, 0.8, 0.1];
/** cada um sai de um ponto do lado do sol do topete, cai um palmo e abre o bico para o sol; seis passam rente à lente */
const onde = (i: number, t: number) => { const h = rnd(i * 3.1), perto = i < 6, u = t + 0.45 - 0.026 * i; if (u < 0) return null; const s: V3 = add3(PONTA, [4 + 9 * h, -6 - 44 * h, 5 - 14 * h]), v = u * (perto ? 34 : 40 + 14 * rnd(i * 5.7)), a = (perto ? -0.55 : 0.62) + 0.7 * (rnd(i * 7.3) - 0.5), dx = Math.cos(a), dz = perto ? -Math.abs(Math.sin(a)) - 0.9 : Math.sin(a);
  const p: V3 = [s[0] + dx * v + 1.6 * Math.sin(u * 7 + i), s[1] - 3 * Math.exp(-u * 3) + (perto ? 9 : 15 + 12 * rnd(i * 9.1)) * u * u + 1.2 * Math.sin(u * 9 + i * 2), s[2] + dz * v]; return { p, ry: Math.atan2(-dz, dx), rx: 0.35 * Math.sin(u * 5 + i), rz: 0.2, k: (perto ? 2.4 : 4.2) * cl(u * 8) }; };
export const Revoada: React.FC<{ T: number; cam: V3 }> = ({ T }) => T > 2.6 ? null : <>{ASA.map((a, fa) => <Repete key={fa} nome={`ave-${fa}`} f={ave(a)} n={N} sombra={false} onde={(i) => (Math.floor(T * 14 + i * 1.7) % 4 === fa ? onde(i, T) : null)} />)}</>;
