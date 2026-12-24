// A capa na cidade de verdade: a composição que o Lucas aprovou na história (ele dorme com a guia na pata; na outra ponta, o gigante de papel; o menino vê), com o rosto e as peças de agora.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { PI, V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { ancora } from "../cidade/mapa";
import { NINGUEM, PlanoC, SaidaC } from "../cidade/cena";
import { Quase } from "../pecas/cachorro/quase";
import { TapeteQ } from "../pecas/quarto/chao";
import { TAP } from "../pecas/quarto/medidas";
import { ColeiraNova, GuiaNova } from "../pecas/oficio/coleira";
import { P } from "../pecas/formas";
import { GEO } from "../v4/malha";
import { GiganteNovo } from "../pecas/oficio/gigante";
import { Onibus } from "../pecas/parque/onibus";

type Op = { g?: V3; gs?: number; q?: V3; qs?: number; qr?: number; h?: V3; hk?: number; cam?: Cam };
const lugarDe = (v: V3, p: V3, s: number, ry: number): V3 => { const w = new THREE.Vector3(...v).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); return [w.x + p[0], w.y + p[1], w.z + p[2]]; };
const cena = ({ g = [-1.6, -2.1, -26], gs = 3.3, q = [-1.55, 0.06, 1.95], qs = 1.52, qr = 0.5, h = [2.0, 0, 2.75], hk = 1.3, cam = { p: [0, 1.55, 7.9], l: [0, 1.66, 0], fov: 42 } }: Op) => (c: Ctx): SaidaC => {
  const maos: [V3, V3] = [[-0.62, 0.1, 1.05], [0.92, 0.16, 1.06]], pata = lugarDe([0.92, 0.24, 1.06], q, qs, qr), arg: V3 = [g[0] + 0.05 * gs, g[1] + 2.56 * gs, g[2] + 1.4 * gs];
  return { arte: 2, cam, exp: 1.55, foco: q, faixa: 9, boke: 0.5, sat: 0.28, contraste: 0.1, vin: 0.08, sombra: { p: [0, 1.2, 1], r: 8 }, luz: <><pointLight position={[-0.6, 3.6, 6.4]} color="#ffe2b0" intensity={34} distance={11} /><pointLight position={[1.5, 2.2, -4]} color="#ffd79a" intensity={14} distance={9} /></>, nos: <>
    <GiganteNovo p={g} s={gs} cab={[0.28, -0.06, 0.06]} boca={2} m0={[[-2.25, 1.9, 0.6], [-2.05, 3.05, 1.0]]} m1={[[2.2, 1.7, 0.7], [2.1, 1.1, 1.6]]}><ColeiraNova p={[0, 2.72, 0.08]} r={[0.12, 0, 0]} raio={1.02} larg={0.42} cai={0.12} /></GiganteNovo>
    <Onibus cor={{ lata: "#ffb21a" }} p={[g[0] - 2.03 * gs, g[1] + 3.76 * gs, g[2] + 1.15 * gs]} ry={PI / 2 - 0.5} incl={0.16} s={0.27 * gs} t={0} luz={1} />
    <group position={[q[0] + 0.2, 0.02, q[2] + 0.3]} scale={1.75}><group position={[-TAP[0], 0, -TAP[2]]}><TapeteQ /></group></group>
    <Quase p={q} s={qs} ry={qr} t={c.t} pose="deita" cab={[0.02, -qr * 0.75, 0.16]} cabP={[0, -0.02, 0.1]} f={{ palp: 1, sorri: 0.9, abre: 0.4, sb: 0.2, si: -0.35 }} maos={maos} ore={[0.15, 0.08]} rabo={0} topete={0.5} />
    {/* o sono, sem letra: a bolha do focinho */}<group position={[q[0] + 0.789 * qs, q[1] + 0.31 * qs, q[2] + 1.563 * qs]} scale={qs / 1.42}><P geo={GEO.sphL} s={0.48} m="vidro" c="#bfe8ff" o={{ op: 0.42 }} sh={false} /><mesh><ringGeometry args={[0.228, 0.25, 64]} /><meshBasicMaterial color="#1b2a6b" toneMapped={false} fog={false} /></mesh><P geo={GEO.sphM} p={[-0.1, 0.13, 0.2]} r={[0, 0, 0.7]} s={[0.1, 0.055, 0.03]} m="papel" c="#ffffff" sh={false} /></group>
    <GuiaNova a={pata} b={arg} folga={1.1} d={0.11} />
    <Vivo d={HEROI} at={() => ({ p: P0(F.espanto, { sweat: 1, m0: [0.42, 0.62, 0.35], m1: [0.5, 0.7, 0.3], h0: "aberta", h1: "aberta", ny: -0.32, np: -0.12, gx: -0.75, gy: 0.45, tu: 0.15 }), w: { pos: h, ry: -0.35, k: hk } })} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} /></> };
};
const N = { cidade: true, hora: 19.6, sem: ["transito", "passeio"], semGente: NINGUEM };
const ONDE: [string, V3, number, number][] = [["c1", [-182, 0, -78], PI, 21], ["c2", [-182, 0, -78], PI, 19.6]];
export const CAPAS12 = ONDE.map(([id, p, ry, hora], i) => ({ id, t0: i * 4, f: cena({}), ...N, hora, lugar: ancora(p, ry) })) as unknown as PlanoC[];
export const FIMC = CAPAS12.length * 4;
