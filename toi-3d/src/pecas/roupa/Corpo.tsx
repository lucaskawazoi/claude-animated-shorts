// O CORPO VESTIDO (arte 2): tronco, mangas e pernas de pano que dobra com a pose. Entra no lugar dos tubos lisos do `Ator`, para todo o elenco.
// Quem não tem roupa própria usa o desenho que já tinha, agora em pano de verdade. Roupa própria: `roupa2` na `Pessoa` (ver `moletom.tsx`).
import React from "react";
import * as THREE from "three";
import type { Def, J, Pessoa, Pose } from "../../v4/atuar";
import { cl, sm } from "../../v4/num";
import { TM, Tubo, dobra, toonM } from "../../v4/malha";
import { Materia, OpM, mat } from "../materia";
import { veste } from "./tecidos";
import { roupaComum } from "./guarda";
import { Pano, camposTronco, canelado, dobraMembro, gs, pesosTronco } from "./pano";

export type SobreP = { tronco: Pano; mangas: Pano[]; pernas: Pano[]; d: Def; p: Pose; j: J; sx: number; sz: number; t: number; lod: number };
/** a roupa de uma pessoa. Tudo é opcional: o que faltar sai do desenho antigo */
/** só vale enquanto a pessoa veste a blusa e a calça para as quais foi feita (filme que troca o desenho cai no pano genérico) */
export const roupaDe = (X: Pessoa | undefined, d: Def): Roupa2 | undefined => { const r = X?.roupa2; if (!X?.blusa || (X.comum && X.comum === X.blusa)) return r ?? roupaComum(d); if (!r || (r.deBlusa && r.deBlusa !== X!.blusa)) return undefined; return r.dePerna && r.dePerna !== X!.perna ? { ...r, perna: undefined } : r; };
export type Roupa2 = { deBlusa?: Pessoa["blusa"]; dePerna?: Pessoa["perna"]; blusa?: () => THREE.Material; manga?: (i: number) => THREE.Material; perna?: (i: number) => THREE.Material; punho?: () => THREE.Material; barra?: () => THREE.Material;
  /** colunas do canelado de verdade: [barra, punho]; 0 = sem canelado (camisa, casaco) */ ribs?: [number, number]; /** força da dobra: tronco, manga, perna */ dobra?: [number, number, number]; /** grossura do pano: 1 moletom, 0,6 camisa */ g?: number; /** folga da manga e da perna */ folga?: [number, number];
  /** o que vai costurado por cima (bolso, zíper, cordão, botão) */ /** cai reta, para fora da calça (camisa, paletó) */ reta?: boolean; Sobre?: React.FC<SobreP>; /** some com a gola, o cordão e o raio de antes */ semCordao?: boolean; Gola?: Pessoa["Gola"] };
const PANO: Record<Def["kind"], [Materia, number, [number, number], [number, number, number]]> = { hoodie: ["moletom", 1, [1, 1], [1, 1, 1]], sweater: ["malha", 0.95, [1, 1], [0.8, 0.8, 1]], jacket: ["veludo", 0.9, [0, 0], [0.75, 0.8, 1]], shirt: ["algodao", 0.6, [0, 0], [0.9, 0.9, 1]], dress: ["algodao", 0.7, [0, 1], [0.6, 0.9, 0.5]], pj: ["algodao", 0.7, [0, 0], [1, 1, 1]] };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** pano sem peça própria: a cor do desenho antigo, na matéria certa */
export const doMapa = (nome: Materia, map: THREE.Texture | null, cor: string, uv: [number, number], o: OpM = {}) => veste(nome, map ? "#ffffff" : cor, { ...(map ? { map } : {}), uv, ...o });

export const CorpoVestido: React.FC<{ d: Def; p: Pose; j: J; X?: Pessoa; lod: number; t: number; sx: number; sz: number; base: THREE.Vector3; topo: THREE.Vector3; upP: THREE.Vector3; upC: THREE.Vector3; prof: number[]; g0: number; costas: THREE.Vector3; mapa: THREE.Texture; calca?: (i: number) => THREE.Material | undefined }> = ({ d, p, j, X, lod, t, sx, sz, base, topo, upP, upC, prof, g0, costas, mapa, calca }) => {
  const R2 = roupaDe(X, d) ?? {}, [nome, g_, rb, fo] = PANO[d.kind], g = R2.g ?? g_, F = R2.dobra ?? fo, ribs = R2.ribs ?? [0, 0], temBarra = !!(R2.ribs ? ribs[0] : rb[0]), temPunho = !!(R2.ribs ? ribs[1] : rb[1]), fino = lod < 1, id = d.id;
  const nT = fino ? 58 : 34, mT = fino ? 88 : 48, nM = fino ? 60 : 34, mM = fino ? 36 : 22;
  const v0 = temBarra ? 0.09 : 0, tr = React.useMemo(() => new Pano(nT, mT, v0 * 0.875, 0.875, [true, false]), [nT, mT, v0]), ba = React.useMemo(() => new Pano(7, ribs[0] ? ribs[0] * 5 : mT, 0, 0.09, [true, true]), [ribs[0], mT]);
  const mg = React.useMemo(() => [0, 1].map(() => new Pano(nM, mM, 0, 1, [false, true])), [nM, mM]), pu = React.useMemo(() => [0, 1].map(() => new Pano(6, ribs[1] ? ribs[1] * 6 : mM, 0, 1, [true, true])), [ribs[1], mM]), pe = React.useMemo(() => [0, 1].map(() => new Pano(nM, mM + 4, 0, 1, [false, true])), [nM, mM]);
  // ---- tronco: a barra segura, o pano sobra em cima dela, e o corpo dobra
  const L = base.distanceTo(topo), lado = V(1, 0, 0).applyQuaternion(j.qp), fr = V(0, 0, 1).applyQuaternion(j.qp), curva = (u: number) => { const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, s = Math.max(0, 1 - u / 0.6) ** 2; return V(0, 0, 0).addScaledVector(base, h00).addScaledVector(upP, h10 * L).addScaledVector(topo, h01).addScaledVector(upC, h11 * L).addScaledVector(lado, sx * 0.05 * s).addScaledVector(fr, sz * 0.05 * s); };
  const pr = (u: number) => { const x = cl(u) * (prof.length - 1), i = Math.min(prof.length - 2, Math.floor(x)), f = x - i, a = prof[Math.max(0, i - 1)], b = prof[i], c = prof[i + 1], e = prof[Math.min(prof.length - 1, i + 2)]; return (b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - e + f * (3 * (b - c) + e - a)))) * g0; };
  const cp = camposTronco(id, nT, mT, 2 * Math.PI * 0.4 * d.girth * (0.5 + 0.5 * d.depth), d.torso, g), w = pesosTronco(j), k = 2.5 * F[0] * (d.girth / 0.84), bu = temBarra ? 1 : 0, /* camisa e pijama ficam para fora da calça: a barra cai reta e ondula, sem franzir */ solta = !temBarra && (R2.reta ?? (d.kind === "shirt" || d.kind === "pj")), cai = pr(0.36), larg = (y: number) => (solta && y < 0.36 ? Math.max(pr(y), cai * (1 + 0.07 * (1 - y / 0.36) ** 2)) : pr(y)), r0 = larg(0), of = id.length * 1.7;
  tr.eixo(Array.from({ length: nT }, (_, i) => curva(v0 + (1 - v0) * (i / (nT - 1)))), costas).pele((u) => { const y = v0 + (1 - v0) * u, r = larg(y) * (1 + bu * (0.075 * gs(y - 0.19, 0.055) - 0.075 * sm(0.13, v0, y))); return [r, r * d.depth]; }, (i, q, u, a) => { let s = 0; const e = i * mT + q, y = v0 + (1 - v0) * u; for (let c = 0; c < 9; c++) if (w[c] > 0.01) s += w[c] * cp.F[c][e] * (solta && !c ? 0.25 + 0.75 * sm(0.08, 0.4, y) : 1); return s * k * (1 - sm(0.86, 1, u)) + (solta ? 0.011 * g * (1 - sm(0, 0.36, y)) * (Math.sin(a * 5 + of) + 0.6 * Math.sin(a * 3 - of)) : 0); }, 0.03);
  if (temBarra) ba.eixo(Array.from({ length: 7 }, (_, i) => curva(-0.012 + (0.112 * i) / 6)), costas).pele((u) => { const r = pr(0.02) * (0.945 + 0.012 * Math.sin(Math.PI * u) - 0.02 * sm(0.8, 1, u)); return [r, r * d.depth]; }, ribs[0] ? canelado(ribs[0], 0.011) : () => 0, 0.035);
  // ---- mangas
  const curta = d.kind === "shirt", longa = curta ? 0.44 : d.pessoa?.mangaDe?.() ?? d.manga ?? 1, aR = d.aR * (R2.folga?.[0] ?? 1.1), baixo = V(0, -1, 0), punhoL = 0.085;
  [0, 1].forEach((i) => { const T = j.wri[i].clone().sub(j.elb[i]).normalize(), mais = (longa > 1.01 ? 0.46 * (longa - 1) : 0) + (temPunho ? -0.045 : 0.012), fim = j.wri[i].clone().addScaledVector(T, mais), ombro = j.sho[i].clone().addScaledVector(j.neck.clone().sub(j.sho[i]).setLength(1), 0.075 * d.girth), todo = dobra(ombro, j.elb[i], fim, 80, 0.4), corta = longa < 0.99 ? longa : 1, A = Array.from({ length: nM }, (_, q) => { const x = (q / (nM - 1)) * corta * 79, a = Math.min(78, Math.floor(x)); return todo[a].clone().lerp(todo[a + 1], x - a); });
    const b = cl((1 - j.sho[i].distanceTo(j.wri[i]) / d.arm) * 2.1), dD = j.sho[i].clone().add(j.wri[i]).multiplyScalar(0.5).sub(j.elb[i]), P = mg[i].eixo(A, V(0, 0, 1).applyQuaternion(j.qc)), corte = longa < 0.99 ? longa : 1, meio = Math.min(nM - 1, Math.round((nM >> 1) / corte)), alto = T.y, deita = 1 - Math.abs(j.wri[i].clone().sub(j.sho[i]).normalize().y);
    const arreg = longa < 0.99 && temPunho; /* manga puxada para cima: o pano se empilha em cima do punho */ const membro = dobraMembro({ b, ju: 0.5 / corte, dentro: P.lado(dD.lengthSq() > 1e-6 ? dD : V(0, 0, 1).applyQuaternion(j.qc), meio), cai: P.lado(baixo, meio), deita, sobra: F[1] * (temPunho ? 0.75 + 0.35 * cl(-alto) : 0.35) * (longa < 0.99 ? 0.3 : 1), r: aR, sem: i * 11 + id.length * 3, de: 0.6 - 0.18 * cl(alto) }); P.pele((u) => { const r = aR * (1.2 - 0.13 * sm(0.05, 0.4, u) + (arreg ? 0.24 * gs(u - 0.86, 0.13) - 0.22 * sm(0.965, 1, u) : temPunho ? 0.12 * gs(u - 0.9, 0.07) - 0.2 * sm(0.955, 1, u) : curta ? 0.3 * u : 0.05 * u)); return [r, r]; }, arreg ? (q, w2, u, a) => membro(q, w2, u, a) + 0.0105 * sm(0.6, 0.8, u) * Math.sin(u * 62 + 0.8 * Math.sin(a * 2 + i) + 0.35 * Math.sin(a * 5)) : membro, 0.02);
    if (temPunho && longa >= 0.99) { const q0 = j.wri[i].clone().addScaledVector(T, mais - 0.012); pu[i].eixo(Array.from({ length: 6 }, (_, q) => q0.clone().addScaledVector(T, (punhoL * q) / 5)), V(0, 0, 1).applyQuaternion(j.qc)).pele((u) => { const r = d.aR * (1.03 + 0.03 * Math.sin(Math.PI * u) + 0.05 * u); return [r, r]; }, ribs[1] ? canelado(ribs[1], 0.0075) : () => 0, 0.02); } });
  const nus = React.useMemo(() => [0, 1].map(() => { const t = new Tubo(24, 16); t.c1 = 0.4; return t; }), []); if (curta) [0, 1].forEach((i) => nus[i].set(dobra(j.sho[i], j.elb[i], j.wri[i], 33, 0.42).slice(9), (u) => { const r = d.aR * (0.96 - 0.1 * u); return [r, r]; }, V(0, 0, 1).applyQuaternion(j.qc)));
  // ---- pernas
  const lR = d.lR * (R2.folga?.[1] ?? 1.1), calcado = !d.shorts;
  if (calcado) [0, 1].forEach((i) => { const fim = j.ank[i].clone().add(V(0, 0.0, 0)), A = dobra(j.hipJ[i], j.kne[i], fim, nM, 0.42), b = cl((1 - j.hipJ[i].distanceTo(j.ank[i]) / (d.leg * 1.02)) * 2.1), dD = j.hipJ[i].clone().add(j.ank[i]).multiplyScalar(0.5).sub(j.kne[i]), P = pe[i].eixo(A, V(0, 0, 1)), meio = nM >> 1; const re = dD.lengthSq() > 1e-6 ? dD : V(0, 0, -1), T = j.ank[i].clone().sub(j.kne[i]).normalize();
    P.pele((u) => { const r = lR * (1.12 - 0.06 * u + 0.05 * sm(0.8, 1, u)) * (X?.perfilPerna?.(u) ?? 1); return [r, r]; }, dobraMembro({ b, dentro: P.lado(re, meio), cai: P.lado(baixo, meio), deita: Math.abs(T.z) * 0.6, sobra: F[2] * 0.62, r: lR, sem: 31 + i * 7 + id.length, de: 0.62, fina: 1.25 }), 0.022); });
  const mb = R2.blusa?.() ?? (X?.blusa ? X.blusa(d) : doMapa(nome, mapa, d.top, [1.27, 0.45])), mm = (i: number) => R2.manga?.(i) ?? (X?.manga ? X.manga(false, d) : doMapa(nome, null, d.top, [0.3, 0.42], { sem: i })), mp = (i: number) => R2.perna?.(i) ?? (X?.perna ? X.perna(i, d) : calca?.(i) ?? doMapa("brim", null, d.legs, [0.34, 0.3], { sem: i })), mpu = R2.punho?.() ?? (X?.punho ? X.punho(d) : doMapa("malha", null, d.topD, [0.3, 0.05]));
  const S = R2.Sobre;
  return (<>
    {calcado ? [0, 1].map((i) => <TM key={`p${i}`} geo={pe[i].g} c={d.legs} mat={mp(i)} rs pz={ATRAS} />) : null}
    <TM geo={tr.g} c={d.top} mat={mb} rs pz={ATRAS} />
    {temBarra ? <TM geo={ba.g} c={d.topD} mat={R2.barra?.() ?? mb} rs pz={ATRAS} /> : null}
    <mesh geometry={DISCO} material={toonM(escuro(d.topD, 0.36))} position={curva(0.03)} quaternion={j.qp} scale={[1.8 * r0, 1, 1.8 * r0 * d.depth]} />
    {curta ? [0, 1].map((i) => <TM key={`n${i}`} geo={nus[i].g} c={d.skin} mk="skin" pz={ATRAS} />) : null}
    {[0, 1].map((i) => <React.Fragment key={`m${i}`}><TM geo={mg[i].g} c={d.top} mat={mm(i)} rs pz={ATRAS} />{temPunho && longa >= 0.99 ? <TM geo={pu[i].g} c={d.topD} mat={mpu} rs pz={ATRAS} /> : null}</React.Fragment>)}
    {S ? <S tronco={tr} mangas={mg} pernas={pe} d={d} p={p} j={j} sx={sx} sz={sz} t={t} lod={lod} /> : null}
  </>);
};
/** o contorno do pano fica atrás dele (em espessuras do traço): silhueta tem linha, dobra não */
export const ATRAS = -2.6;
const DISCO = new THREE.CylinderGeometry(0.5, 0.5, 0.004, 40);
const escuro = (c: string, k: number) => `#${new THREE.Color(c).multiplyScalar(k).getHexString()}`;
