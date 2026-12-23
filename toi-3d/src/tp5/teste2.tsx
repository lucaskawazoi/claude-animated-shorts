// Bancada das caras do TP5: `TP5G`, um quadro por segundo.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { P0, both } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { toonM } from "../v4/malha";
import type { V3 } from "../v4/num";
import { NoraE } from "../elenco/objetos-adultos";
import { BIGODE_A, BIGODE_B, Eu, GIL_MENINO, LIA, MARIDO, MARIDO_MOCO, MOCA, NORA, NaCabeca, OSVALDO, PIPOCA, Pipoca, SENHORA, VOZINHA, mancha, visto } from "./gente5";
import { CARAS } from "./saco";
const CH = (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><primitive object={toonM("#ffd9a8", "soft")} attach="material" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh></>);
const s = (cam: Cam, nos: React.ReactNode): Saida => ({ cam, luz: <Sol alvo={[0, 0.7, 0]} r={3} />, foco: 4, faixa: 4, boke: 0.6, ao: 0.14, nos: <>{CH}{nos}</> });
const K = Object.keys(CARAS) as (keyof typeof CARAS)[];
const linha = (c: Ctx, de: number) => { const cam: Cam = { p: [0, 0.95, 5.2], l: [0, 0.72, 0], fov: 27 }; return s(cam, K.slice(de, de + 5).map((k, i) => <Eu key={k} cara={CARAS[k]} at={() => ({ p: P0([F.neutro, F.susto, F.bravo, F.alegre, F.triste][i], { gx: [0.6, 0, -0.5, 0, 0][i], gy: [0, 0.4, 0, 0, -0.6][i], sweat: 0 }), w: { pos: [-1.8 + 0.9 * i, 0, 0] as V3, ry: 0 } })} t={c.t} t0={0} cam={cam.p} q={600} seed={i + 1} semMola />)); };
const vistos = [OSVALDO, VOZINHA, GIL_MENINO, BIGODE_A, MARIDO_MOCO, PIPOCA].map((d) => visto(d));
const PL: Plano[] = [{ id: "g0", t0: 0, f: (c) => linha(c, 0) }, { id: "g1", t0: 1, f: (c) => linha(c, 5) },
  { id: "g2", t0: 2, f: (c) => { const cam: Cam = { p: [0, 0.95, 5.6], l: [0, 0.72, 0], fov: 29 }; return s(cam, vistos.map((d, i) => <Vivo key={d.id} d={d} at={() => ({ p: P0([F.sorriso, F.fofo, F.alegre, F.nervoso, F.gargalha, F.neutro][i], { sweat: 0, ...both([0.3, -0.7, 0.2]) }), w: { pos: [-2.1 + 0.84 * i, 0, 0] as V3, ry: 0 } })} t={c.t} t0={0} cam={cam.p} q={900} seed={i} semMola cabeca={d.id === "visto-pipoca" ? <Pipoca t={c.t} /> : undefined} />)); } },
  { id: "g3", t0: 3, f: (c) => { const cam: Cam = { p: [0, 0.95, 5.6], l: [0, 0.75, 0], fov: 31 }; return s(cam, <>{[OSVALDO, MOCA, BIGODE_A, BIGODE_B, SENHORA, MARIDO].map((d, i) => <Vivo key={d.id} d={d} at={() => ({ p: P0(F.neutro), w: { pos: [-2.3 + 0.84 * i, 0, 0] as V3, ry: 0 } })} t={c.t} t0={0} cam={cam.p} q={900} seed={i} semMola cabeca={mancha(d.id, i)} />)}<NoraE at={() => ({ p: P0(F.espanto), w: { pos: [2.45, 0, 0] as V3, ry: -0.2 } })} t={c.t} t0={0} cam={cam.p} q={900} seed={9} /><NaCabeca d={NORA} at={() => ({ p: P0(F.espanto), w: { pos: [2.45, 0, 0] as V3, ry: -0.2 } })} t={c.t} seed={9}>{mancha(NORA.id)}</NaCabeca></>); } },
  { id: "g4", t0: 4, f: (c) => { const cam: Cam = { p: [0.1, 1.0, 1.9], l: [0.1, 0.95, 0], fov: 34 }; return s(cam, <><Eu cara={CARAS.coragem} at={() => ({ p: P0(F.determinado, { gx: 0.5, sweat: 0 }), w: { pos: [-0.3, 0, 0] as V3, ry: 0.15 } })} t={c.t} t0={0} cam={cam.p} q={1000} seed={1} semMola /><Vivo d={LIA} at={() => ({ p: P0(F.sorriso), w: { pos: [0.55, 0, 0.1] as V3, ry: -0.2 } })} t={c.t} t0={0} cam={cam.p} q={1200} seed={3} semMola /></>); } }];
export const TesteG: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PL} fim={5} {...p} />;
