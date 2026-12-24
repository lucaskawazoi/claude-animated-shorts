// Fotos de planos do TP7 no estúdio sempre ligado: ALVO=src/tp7/estudio.tsx src/pecas/estudio/ver.sh 06j1@0.3,06j2 folha.jpg
// Plano de rua sai sem a cidade (rápido), com o céu e o sol da hora dele; `c` na frente do nome (c01a@0.5) põe a cidade inteira em volta (minutos: use LEVE=1).
import React from "react";
import * as THREE from "three";
import { dePlanos } from "../pecas/estudio/planos";
import { CeuCidade, LuzCidade, TelaCidade } from "../cidade/ar";
import { Cidade } from "../cidade/Cidade";
import { ondeE, type PlanoC } from "../cidade/cena";
import { Some } from "../cidade/gente";
import { hora as horaDe } from "../cidade/horas";
import { poeHora } from "../cidade/materia";
import { type V3, add3, cl, dist3, sm } from "../v4/num";
import type { Plano } from "../v4/palco";
import { Estacao7, TODOS7, naEstacao } from "./Ep";
import { FIM7 } from "./tempo";
const semCidade = dePlanos(TODOS7.map((p) => (p.cidade ? { ...p, cidade: undefined, f: (c: any) => { const s = p.f(c); const alvo = (Array.isArray(s.foco) ? s.foco : s.cam.l) as V3; const H = poeHora(typeof p.hora === "function" ? p.hora(c.tt) : p.hora ?? 8.2, c.t + 40, { nevoa: 0.6 }); return { ...s, luz: <><CeuCidade /><LuzCidade H={H} alvo={alvo} r={9} />{s.luz}</>, nos: naEstacao(p) ? <>{s.nos}<Estacao7 t={c.t} /></> : s.nos }; } } : p)) as unknown as Plano[]);

/** ponytail: cópia de uma foto parada do `FilmeCidade` (src/cidade/cena.tsx), que só roda dentro do Remotion; se a cidade mudar o palco dela, copie de novo */
const comCidade = (id: string, u: number) => (w: number, h: number, leve: boolean) => {
  const i = TODOS7.findIndex((q) => q.id === id); if (i < 0) throw new Error("plano não existe: " + id); const p = TODOS7[i] as unknown as PlanoC, d = (TODOS7[i + 1]?.t0 ?? FIM7) - p.t0, tt = d * u, t = p.t0 + tt, c: any = { t, tt, d, f: Math.round(t * 25) }, s = p.f(c), A = ondeE(p.lugar);
  const olho = (S: any) => { const k = S.cam, P = A.em(k.p), l = A.em(k.l), D = dist3(P, l), [tx, ty, tr] = S.tremor ?? [0, 0, 0], H = D * Math.tan((k.fov * Math.PI) / 360), f = new THREE.Vector3(...l).sub(new THREE.Vector3(...P)).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(r, f), m = r.multiplyScalar(tx * H).add(U.multiplyScalar(ty * H)).toArray() as V3; return { p: add3(P, m), l: add3(l, m), fov: k.fov, roll: (k.roll ?? 0) + tr * 0.25, near: k.near ?? (D > 30 ? 0.3 : cl(D * 0.03, 0.015, 0.08)), far: k.far }; };
  const cam = olho(s), H = p.hora ?? 8.2, hh = typeof H === "function" ? H(tt) : H, D = dist3(cam.p, cam.l), foco = s.foco === undefined ? D : typeof s.foco === "number" ? s.foco : dist3(cam.p, A.em(s.foco)), desde = (q: string, f: string) => { const m = p.deixas?.[`${q}.${f}`]; return m === undefined ? -99 : tt - m; };
  const nos = <><Some.Provider value={p.some ?? []}><Cidade cam={cam.p} t={t + 40} hora={hh} noite={horaDe(hh).noite} desde={desde} sem={p.sem?.filter((n) => n !== "transito")} semGente={[...(p.semGente ?? []), ...(p.sem ?? [])]} marcas={p.marcas} /></Some.Provider><group position={A.p} rotation={[0, A.ry, 0]}>{s.luz}{s.nos}</group></>;
  return <TelaCidade w={w} h={h} leve={leve} chave="fixa" q={{ arte: s.arte, cam, antes: cam, hora: hh, t: t + 40, nos, dom: s.dom, borra: 0, exp0: s.exp, acesa: s.acesa, molha: s.molha, nuvens: s.nuvens, sol: s.sol, nevoa: s.ar, sombra: s.sombra ? { p: A.em(s.sombra.p), r: s.sombra.r } : { p: cam.l, r: cl(D * 1.4, 9, 260) }, foco: foco < 16 ? foco : undefined, faixa: s.faixa ?? foco * 0.7, boke: (s.boke ?? 1.6) * sm(16, 9, foco), ao: cl((s.ao ?? foco * 0.12) * 0.62, 0.05, 2.4), sat: 0.24 + (s.sat ?? 0.08) - 0.08, con: 0.2 + (s.contraste ?? 0.03) - 0.03, vin: 0.24 + (s.vin ?? 0.32) - 0.32 }} />; };
const NAO = () => { throw new Error("plano de rua tem tela própria"); };
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { if (x[0] !== "c") return semCidade([x], o); const [id, u] = x.slice(1).split("@"); return [{ id: x, s: NAO, tela: comCidade(id, Number(u ?? 0.5)) }]; }) as ReturnType<typeof semCidade>;
