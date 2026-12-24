// CENA 13, bloco I (24/12) · «em todas as janelas, a cidade espera o menino que não tem medo de nada»: seis janelas acesas, seis casas de pijama, todo mundo olhando para cima. Para você.
import React from "react";
import { seq } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { F } from "./caras8";
import { V3, mix, mix3, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { DONA_GATO, MAE_BEBE, PADEIRO, PIPOQUEIRO, PREFEITO, VELHINHO } from "../cidade/moradores";
import { JanelaFora } from "../pecas/fora/janela";
import { ParedeFora } from "../pecas/fora/parede";
import { vestePijama } from "../pecas/roupa/pijamas";
import { ToucaNova } from "../pecas/noite/noite";
import { Caixa } from "../pecas/formas";
import type { SaidaC } from "../cidade/cena";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { T } from "./tempo";
import { Gato } from "./troca";
import { Gente, pc } from "./util8";

const X = [-2.75, 0, 2.75], YJ = [1.5, 4.25], JW = 1.12, JH = 1.22;
/** quem mora em cada janela: [quem, dx, de quanto o chão sobe, touca]. Embaixo e em cima, da esquerda para a direita */
const CASAS: [Def, number, number, boolean?][][] = [
  [[vestePijama(VELHINHO, "avo"), 0.02, 0, true]], [[vestePijama(PADEIRO, "azul"), 0.24, 0], [vestePijama(TURMA[1], "pato"), -0.29, 0.16]], [[vestePijama(DUDA, "canudo"), 0, 0.12]],
  [[vestePijama(DONA_GATO, "bola"), 0.05, 0, true]], [[vestePijama(TEO, "xadrez"), -0.02, 0.1]], [[vestePijama(PREFEITO, "prefeito"), 0.06, 0, true]]];
/** `so` = só a gente dessa janela (6 = só o gato): serve para achar quem estoura o quadro */
export const a = (c: Ctx, so = -1): SaidaC => { const u = c.tt, k = sm(0.35, c.d - 0.5, u), cam: Cam = { p: mix3([-0.25, 2.55, 2.5], [0.5, 5.1, 8.2], k), l: mix3([-0.02, 1.62, -0.2], [0, 2.85, 0], k), fov: mix(36, 42, k) };
  return { cam, luz: <><hemisphereLight args={["#8f8ff0", "#3a2f8c", 0.95]} /><directionalLight position={[-3, 7, 6]} color="#cdd4ff" intensity={0.9} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} /></>, foco: mix(2.8, 8.4, k), faixa: mix(1.2, 5, k), boke: 1.2, vin: 0.36, nos: <><Caixa s={[16, 0.3, 6]} p={[0, -0.16, 2.9]} m="concreto" c="#7d72b8" rd={0.02} /><ParedeFora x0={-8} x1={8} h={7.6} vaos={YJ.flatMap((y) => X.map((x) => [x, y, JW, JH] as [number, number, number, number]))} c="#c98fb8" cantos={[false, false]} marcas={false} />
    {YJ.flatMap((y, r) => X.map((x, j) => { const i = r * 3 + j; return <group key={i} position={[x, y, 0]}><JanelaFora vazada luz={1} aberta={0.94 + 0.05 * rnd(i)} t={c.t + i} semFloreira={i % 2 === 1} /><mesh position={[0, 0, -1.25]}><planeGeometry args={[2.6, 2.4]} /><meshBasicMaterial color={["#ffd58a", "#ffc67a", "#ffe0a0", "#ffcf90", "#ffd98a", "#ffbf7a"][i]} /></mesh><pointLight position={[0.2, 0.55, 0.15]} color="#ffdca0" intensity={1.7} distance={2.4} /></group>; }))}
    {YJ.flatMap((y, r) => X.map((x, j) => { const i = r * 3 + j; return (so >= 0 && so !== i ? [] : CASAS[i]).map(([d, dx, dy, touca], n) => <Gente key={`${i}-${n}`} d={{ ...d, id: `${d.id}-j${i}` }} c={c} cam={cam} seed={i * 3 + n} q={i === 1 ? 1300 : 640} lod={i === 1 ? 0 : 1} cabeca={touca ? <ToucaNova /> : undefined} f={(v) => ({ p: seq(v, [[0, i === 1 && n === 1 ? [F.esperanca, { np: -0.26, gy: 0.85, ny: -0.05, m0: [0.5, 0.62, 0.35], h0: "aberta", m1: [0.05, -0.12, 0.55], h1: "aberta" }] : i === 1 ? [F.sorriso, { np: -0.2, gy: 0.8, ny: 0.05, ...both([0.05, -0.1, 0.55], "aberta") }] : [[F.esperanca, F.nervoso, F.espanto][i % 3], { sweat: 0, mo: 0.08, np: -0.24, gy: 0.85, ...both([0.1 + 0.1 * rnd(i), -0.12, 0.55], i % 2 ? "punho" : "aberta") }]], [1.6 + 0.2 * i, [i % 2 ? F.esperanca : F.sorriso, { np: -0.26, gy: 0.9, ...both([0.08, -0.05, 0.55], "aberta") }], 0.3]]), w: { pos: [x + dx, y - 1.06 + dy, n ? -0.2 : -0.36] as V3, ry: -0.1 * dx } })} />); }))}{so < 0 || so === 6 ? <Gato p={[X[0] + 0.36, YJ[1] - 0.58, 0.06]} ry={0.4} s={0.55} t={c.t} /> : null}</> }; };

export const C13E: Plano8[] = [pc("13.20A", T("13.20a") - 0.2, (c) => a(c))];
void P0; void MAE_BEBE; void PIPOQUEIRO;
