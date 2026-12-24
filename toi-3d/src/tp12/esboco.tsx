// Provas do branco e do recorte, para ver no estúdio: ALVO=src/tp12/estudio.ts src/pecas/estudio/ver.sh b1@0.5,b2@0.3 folha.jpg
import React from "react";
import { Ctx, Plano, Saida, Vivo } from "../v4/palco";
import { F, M } from "../v4/cena-util";
import { PI, V3, cl, mix } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Luz7 } from "../v4/lugar-rua";
import { HEROI } from "../elenco/gente";
import { Quase } from "../pecas/cachorro/quase";
import { TapeteQ } from "../pecas/quarto/chao";
import { P } from "../pecas/formas";
import { Cidade } from "../cidade/Cidade";
import { poeHora } from "../cidade/materia";
import { GiganteNovo } from "../pecas/oficio/gigante";
import { ColeiraNova } from "../pecas/oficio/coleira";
import { Branco, Corta } from "./papel";
import * as THREE from "three";
import { SUBIDA } from "./subida";

const luz = (alvo: V3, r: number) => <Luz7 hora="manha" alvo={alvo} r={r} far={80} k={0.85} dir={[-0.4, 0.9, 0.7]} />;
const base = { nevoa: ["#f4f0e4", 40, 300] as [string, number, number], vin: 0.16, sat: 0.12, contraste: 0.04 };
/** 01h: o tapete parado no meio do corte; o menino olha */
const b1 = (c: Ctx): Saida => { const cam = { p: [0.3, 1.5, 3.6] as V3, l: [0, 0.45, 0] as V3, fov: 36 }; return { ...base, cam, luz: luz([0, 0.4, 0], 3), nos: (<><Branco margem={-1.6} /><Corta u={mix(0.1, 0.75, c.tt / c.d)} dir={[1, 0, 0.35]} de={-1.1} ate={0.9} jag={0.05} passo={0.22} filete={0.018}><group position={[0.35, 0.01, 0.6]}><TapeteQ /></group></Corta>
  <Vivo d={HEROI} at={() => ({ p: P0(F.espanto, { m0: M.peito, m1: M.queixo, h0: "aberta", h1: "aberta", np: 0.35, ny: 0.3, gx: 0.6, gy: -0.6, ag: 0.2 }), w: { pos: [-0.75, 0, 0.1], ry: 0.7 } })} t={c.t} t0={0} cam={cam.p} q={1024} seed={1} semMola /></>) }; };
/** 13: ele se monta do rabo para o focinho, em lápis, cor e matéria */
const b2 = (c: Ctx): Saida => { const u = cl(c.tt / c.d), cam = { p: [2.5, 0.95, 1.5] as V3, l: [0, 0.62, 0.15] as V3, fov: 34 }; return { ...base, cam, luz: luz([0, 0.5, 0], 2.6), nos: (<><Branco /><Corta volta u={u} dir={[0, 0.12, 1]} de={-1.15} ate={1.25} jag={0.05} passo={0.16} filete={0.012} faixas={[0.42, 0.34]}><Quase t={c.t} pose="quatro" rabo={0.5} f={{ sorri: 0.8, abre: 0.4 }} /></Corta></>) }; };
/** 11p: a rua nasce debaixo do pé */
const ruaG = new THREE.BoxGeometry(3.4, 0.06, 60, 1, 1, 60), calG = new THREE.BoxGeometry(1.1, 0.16, 60, 1, 1, 60), fxG = new THREE.BoxGeometry(0.12, 0.005, 1.3);
const b3 = (c: Ctx): Saida => { const z = mix(2, 16, c.tt / c.d), cam = { p: [2.9, 1.7, 5.6] as V3, l: [0, 0.6, -2.4] as V3, fov: 40 }; return { ...base, cam, luz: luz([0, 0.5, 0], 6), nos: (<><Branco />
  <Corta volta u={cl((z + 4) / 34)} dir={[0, 0, -1]} de={-4} ate={30} jag={0.35} passo={0.7} filete={0.05} faixas={[2.2, 2]}><P geo={ruaG} p={[0, -0.02, 0]} m="asfalto" c="#6b6f8c" />{[-1, 1].map((k) => <P key={k} geo={calG} p={[k * 2.25, 0.03, 0]} m="concreto" c="#d9d2c6" />)}{Array.from({ length: 16 }, (_, i) => <P key={i} geo={fxG} p={[0, 0.013, 4 - i * 2.4]} m="parede" c="#fff3cf" />)}</Corta>
  <Vivo d={HEROI} at={() => ({ p: P0(F.alegria ?? F.sorriso, { m0: M.lado, m1: M.lado, h0: "aberta", h1: "aberta", ny: 0.3 }), w: { pos: [0, 0.01, 0.2], ry: PI - 0.7 } })} t={c.t} t0={0} cam={cam.p} q={768} seed={1} semMola /></>) }; };
/** 11d: a cidade só existe onde tem cachorro */
const ILHAS: V3[] = [[-86, 24, 13], [-58, -36, 14], [-172, -66, 12], [-118, 34, 11], [-139, -69, 9], [0, 0, 12], [50, -20, 12], [128, -20, 16], [-66, 58, 12], [62, 44, 13], [-38, -3, 8], [-156, 14, 11]];
const b4 = (c: Ctx): Saida => { poeHora(7.5, 40, { molha: 0 }); const cam = { p: [-190, 70, 70] as V3, l: [-90, 0, -10] as V3, fov: 42 }; return { ...base, cam, foco: 130, faixa: 400, boke: 0, ao: 2, luz: luz([-90, 0, 0], 120), nos: (<><Branco y={-0.4} linha={14} longe={700} /><Corta discos={ILHAS} jag={0.8} passo={3} filete={0.35}><Cidade cam={cam.p} t={40 + c.t} hora={7} semGente={["transito", "passeio"]} /></Corta></>) }; };
/** 16b: o gigante sentado ao lado do buraco, no papel */
const b5 = (c: Ctx): Saida => { const cam = { p: [0.6, 2.2, 13] as V3, l: [0, 3, 0] as V3, fov: 36 }; return { ...base, cam, luz: luz([0, 2.5, 0], 6), nos: (<><Branco margem={-3.4} /><GiganteNovo><ColeiraNova p={[0, 2.78, 0.1]} r={[0.12, 0, 0]} raio={1.02} larg={0.42} cai={0.12} /></GiganteNovo><Quase p={[2.4, 0, 3.4]} ry={2.6} t={c.t} pose="senta" /></>) }; };
export const ESBOCO: Plano[] = [{ id: "b1", t0: 0, f: b1 }, { id: "b2", t0: 4, f: b2 }, { id: "b3", t0: 8, f: b3 }, { id: "b4", t0: 12, f: b4 }, { id: "b5", t0: 16, f: b5 }, { id: "b6", t0: 20, f: b5 }, ...SUBIDA, { id: "fim", t0: 32, f: b5 }];
