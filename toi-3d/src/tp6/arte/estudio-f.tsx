// Fotos dos planos novos do lote F (cenas 5, 7, 10 e 13), inclusive os de CIDADE: ALVO=src/tp6/arte/estudio-f.tsx COLS=2 ESPERA=1800 bash src/pecas/estudio/ver.sh 13n1@0.5,10n1@0.8 <folha>.jpg
import React from "react";
import * as THREE from "three";
import type { Ctx, Plano, Saida } from "../../v4/palco";
import { V3, add3, cl, dist3, sm } from "../../v4/num";
import { Cidade } from "../../cidade/Cidade";
import { Olho, TelaCidade } from "../../cidade/ar";
import { PlanoC, ondeE } from "../../cidade/cena";
import { Some } from "../../cidade/gente";
import { hora as horaDe } from "../../cidade/horas";
import type { Ancora } from "../../cidade/mapa";
import { A, Plano6 } from "../t6";
import { C05N } from "../cena05n";
import { C07N } from "../cena07n";
import { C10N } from "../cena10n";
import { C13N } from "../cena13n";

const fim = (t0: number): Plano6 => ({ id: `fim-${t0}`, t0, f: () => { throw new Error("só marca o fim"); } });
const T: Plano6[] = [...C05N, fim(A("6.1") - 0.14), ...C07N, fim(A("7.14") - 0.14), ...C10N, fim(A("10.10") - 0.2), ...C13N, fim(A("14.1") - 0.12)].sort((a, b) => a.t0 - b.t0);
/** câmera do plano → câmera do mundo (a mesma conta do `cidade/cena`) */
const olho = (s: Saida, N: Ancora): Olho => { const c = s.cam, p = N.em(c.p), l = N.em(c.l), D = dist3(p, l), [tx, ty, tr] = s.tremor ?? [0, 0, 0], h = D * Math.tan((c.fov * Math.PI) / 360), f = new THREE.Vector3(...l).sub(new THREE.Vector3(...p)).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f), m = r.multiplyScalar(tx * h).add(u.multiplyScalar(ty * h)).toArray() as V3; return { p: add3(p, m), l: add3(l, m), fov: c.fov, roll: (c.roll ?? 0) + tr * 0.25, near: c.near ?? (D > 30 ? 0.3 : cl(D * 0.03, 0.015, 0.08)), far: c.far }; };
const naRua = (p: PlanoC, c: Ctx, v: 1 | 2, w: number, h: number, leve: boolean) => { const s = p.f(c), N = ondeE(p.lugar), cam = olho(s, N), H = p.hora ?? 2.9, hh = typeof H === "function" ? H(c.tt) : H, D = dist3(cam.p, cam.l), foco = s.foco === undefined ? D : typeof s.foco === "number" ? s.foco : dist3(cam.p, N.em(s.foco)), desde = (q: string, z: string) => { const m = p.deixas?.[`${q}.${z}`]; return m === undefined ? -99 : c.t - p.t0 - m; };
  const nos = (<><Some.Provider value={p.some ?? []}><Cidade cam={cam.p} t={c.t + 40} hora={hh} noite={horaDe(hh).noite} desde={desde} sem={p.sem?.filter((n) => n !== "transito")} semGente={[...(p.semGente ?? []), ...(p.sem ?? [])]} marcas={p.marcas} /></Some.Provider><group position={N.p} rotation={[0, N.ry, 0]}>{s.luz}{s.nos}</group></>);
  return <TelaCidade w={w} h={h} leve={leve} chave={p.id} q={{ arte: v, cam, antes: cam, hora: hh, t: c.t + 40, nos, dom: s.dom, borra: s.rastro ?? 0.6, exp0: s.exp, acesa: s.acesa, molha: s.molha, nuvens: s.nuvens, sol: s.sol, nevoa: s.ar, sombra: s.sombra ? { p: N.em(s.sombra.p), r: s.sombra.r } : { p: cam.l, r: cl(D * 1.4, 9, 260) }, foco: foco < 16 ? foco : undefined, faixa: s.faixa ?? foco * 0.7, boke: (s.boke ?? 1.6) * sm(16, 9, foco), ao: cl((s.ao ?? foco * 0.12) * 0.62, 0.05, 2.4), sat: 0.24 + (s.sat ?? 0.08) - 0.08, con: 0.2 + (s.contraste ?? 0.03) - 0.03, vin: 0.24 + (s.vin ?? 0.32) - 0.32 }} />; };
/** id@u: u = fração do plano (0..1) */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.map((x) => { const [id, u] = x.split("@"), i = T.findIndex((p) => p.id === id); if (i < 0) throw new Error("plano não existe: " + id); const p = T[i], d = T[i + 1].t0 - p.t0, tt = d * Number(u ?? 0.5), v = o.arte ?? 2, c: Ctx = { t: p.t0 + tt, tt, d, f: 0 };
  return p.cidade ? { id: x, s: () => { throw new Error("plano de cidade tem tela própria"); }, tela: (w: number, h: number, leve: boolean) => naRua(p as unknown as PlanoC, c, v, w, h, leve) } : { id: x, s: (): Saida => ({ ...(p as Plano).f(c), arte: v }) }; });
