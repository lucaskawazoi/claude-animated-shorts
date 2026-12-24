// BANCADA do avô: segundo n = vista n; à esquerda o menino (V5), à direita o avô. Composição VELHO.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F } from "../v4/atuar";
import { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { HEROI } from "../elenco/gente";
import { VELHO } from "./velho-corpo";
import { AVO7, queixo, reflexo } from "./velho";
import { VOCE } from "../elenco/heroi";
import { Caixa7, Carta7, Chuva7, Colchao7, Lanche7, Mala7, Mangueira7, Medalha7, Muda7, Pao7, Poca7, PontoVelho, Tesourinha, Tira7 } from "./coisas7";
import { BRACO, Braco7, CurativosCorpo, EU, EU2, EUAZUL, JoelhoRalado, LIA1, Risquinho, Sexta, TEM, TEO, VOZINHA7, Vo } from "./gente7";
type V = { rosto?: boolean; ry: number; at?: any; perto?: boolean };
const VISTAS: V[] = [{ rosto: true, ry: 0, at: F.neutro }, { rosto: true, ry: 0.5, at: F.alegre }, { rosto: true, ry: 1.57, at: F.neutro }, { rosto: true, ry: Math.PI, at: F.neutro }, { rosto: true, ry: -0.35, at: F.espanto }, { rosto: true, ry: 0.2, at: { ...F.vergonha } }, { ry: 0.3, at: {} }, { ry: -0.6, at: { m0: [-0.3, -0.2, 0.7], m1: [0.1, 0.35, 0.6], h0: "aberta", h1: "aberta" } }, { ry: 1.57, at: {} }, { ry: Math.PI, at: {} }];
export const FIMV7 = VISTAS.length;
const f = (v: V) => (c: Ctx): Saida => { const cam: Cam = v.rosto ? { p: [0, 1.25, 4.2], l: [0, 1.25, 0], fov: 17 } : { p: [0, 1.1, 6.9], l: [0, 0.88, 0], fov: 17 };
  return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={2.4} />, faixa: 9, boke: 0, ao: 0.16, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh>
    {[HEROI, VELHO].map((d, i) => <Vivo key={d.id} d={d} at={() => ({ p: P0(v.at), w: { pos: [(i ? 1 : -1) * 0.42, i || !v.rosto ? 0 : 0.18, 0] as V3, ry: v.ry } })} t={c.tt} t0={0} cam={cam.p} q={1600} seed={3} vida={0} semMola />)}</>) }; };
const PL: Plano[] = VISTAS.map((v, i) => ({ id: `velho-${i}`, t0: i, f: f(v) }));
export const BancaVelho: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PL} fim={FIMV7} {...p} />;
// GESTOS do avô: cada gesto ocupa 5 s; à esquerda o menino faz o dele (quando a mania é a mesma), à direita o avô. Composição VELHOG.
const GES: [string, (u: number) => any, ((u: number) => any)?][] = [["anda", (u) => ({ ...P0({}), ...AVO7.anda(u * 7) }), (u) => ({ ...P0({}), ...VOCE.anda(u * 9) })], ["espera", AVO7.espera, VOCE.espera], ["ouve", AVO7.ouve], ["ri", AVO7.ri, VOCE.ri], ["mente", AVO7.mente, VOCE.mente], ["vergonha", AVO7.vergonha, VOCE.vergonha], ["orgulho", AVO7.orgulho, VOCE.orgulho], ["perdido", AVO7.mania.perdido], ["sopra", AVO7.mania.sopra], ["come", AVO7.mania.come], ["cobre", AVO7.mania.cobre], ["queixo", (u) => queixo(u, u < 2.5)], ["reflexo", (u) => reflexo(u - 0.5, 1)]];
export const FIMG7 = GES.length * 5;
const g7 = (i: number) => (c: Ctx): Saida => { const cam: Cam = { p: [0, 1.15, 6.4], l: [0, 0.92, 0], fov: 19 }, [, a, b] = GES[i];
  return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={2.4} />, faixa: 9, boke: 0, ao: 0.16, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh>
    {b ? <Vivo d={HEROI} at={(u) => ({ p: b(u), w: { pos: [-0.6, 0, 0], ry: 0.25 } })} t={c.tt} t0={0} cam={cam.p} q={900} seed={2} /> : null}<Vivo d={VELHO} at={(u) => ({ p: a(u), w: { pos: [b ? 0.5 : 0, 0, 0], ry: b ? -0.25 : 0.2 } })} t={c.tt} t0={0} cam={cam.p} q={1200} seed={3} /></>) }; };
export const GestosVelho: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={GES.map((x, i) => ({ id: `velhog-${x[0]}`, t0: i * 5, f: g7(i) }))} fim={FIMG7} {...p} />;
// OBJETOS e gente do filme: segundo n = vista n. Composição OBJ7.
const chao7 = <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40, 8, 8]} /><meshToonMaterial color="#ffd9a8" /></mesh>, fundo7 = <mesh position={[0, 5, -9]}><planeGeometry args={[60, 30]} /><meshBasicMaterial color="#8fd3c8" /></mesh>;
type O7 = [Cam, (c: Ctx, cam: Cam) => React.ReactNode, number?];
const B7 = (d: any, at: any, x: number, ry: number, c: Ctx, cam: Cam, r: any = {}) => <Vivo d={d} at={() => ({ p: P0(at), w: { pos: [x, 0, 0] as V3, ry } })} t={c.tt} t0={0} cam={cam.p} q={1400} seed={3} vida={0} semMola {...r} />;
const O: O7[] = [
  [{ p: [2.6, 2.4, 3.4], l: [0, 0.15, 0], fov: 32 }, () => <><Colchao7 p={[-0.8, 0, 0]} funda={[[0, 0.1, 0.8]]} /><Colchao7 p={[1.0, 0, -0.4]} r={[0, 0.6, 0]} dobra={0.5} /></>],
  [{ p: [0.8, 2.6, 13], l: [0.2, 3.1, 0], fov: 32 }, (c) => <><Mangueira7 t={c.t} /><Colchao7 p={[2.1, 0, 0.75]} r={[0, 0.5, 0]} /><Muda7 p={[-3.6, 0, 3]} t={c.t} /></>, 6],
  [{ p: [0.3, 1.7, 2.4], l: [0, 0.12, 0], fov: 30 }, () => <><Lanche7 p={[-0.75, 0, 0.1]} /><Lanche7 p={[-0.4, 0, 0.1]} outro azul={1} /><Caixa7 p={[0.05, 0, 0]} r={[0, -0.2, 0]} abre={1} /><Caixa7 p={[0.62, 0, 0]} velha={1} /><Pao7 p={[-0.6, 0, 0.42]} mordida={1} /><Tira7 p={[-0.2, 0.02, 0.46]} r={[-Math.PI / 2, 0, 0.3]} /><Tesourinha p={[0.2, 0.01, 0.46]} r={[-Math.PI / 2, 0, 0.4]} s={1.6} /><Medalha7 p={[0.55, 0.12, 0.4]} s={0.8} /></>],
  [{ p: [0.4, 1.9, 3.2], l: [0, 0.3, 0], fov: 32 }, (c) => <><Mala7 p={[-0.8, 0, 0]} /><Mala7 p={[0.15, 0, 0]} abre={0.9} /><Carta7 p={[0.95, 0.5, 0]} r={[-0.2, -0.2, 0]} s={1.7} /><Carta7 p={[1.35, 0.3, 0.2]} r={[-0.2, -0.2, 0]} abre={0.45} /><Poca7 p={[-0.3, 0, 1.1]} t={c.t} onda={0.4} /></>],
  [{ p: [2.6, 1.9, 6.4], l: [0.2, 1.25, 0], fov: 34 }, (c) => <><PontoVelho t={c.t} /><group position={[-2.1, 1.0, 0.5]}><Chuva7 abre={1} /></group><group position={[2.6, 0.7, 0.6]}><Chuva7 abre={0} /></group></>],
  [{ p: [0, 1.05, 3.4], l: [0, 1.0, 0], fov: 26 }, (c, cam) => <>{B7(EU, F.neutro, -1.05, 0.1, c, cam)}{B7(EU, F.murcha, -0.35, 0.1, c, cam, { cabeca: <Risquinho /> })}{B7(EU2, F.sorriso, 0.35, -0.1, c, cam)}{B7(LIA1, F.neutro, 1.0, -0.15, c, cam)}</>],
  [{ p: [0, 1.0, 3.6], l: [0, 0.85, 0], fov: 32 }, (c, cam) => { const w = { pos: [-0.5, 0, 0] as V3, ry: 0.15 }, s = { p: P0(F.neutro), w }; return <>{B7(EUAZUL, F.neutro, -0.5, 0.15, c, cam, { cabeca: <Sexta cur={6} lama confeito /> })}<CurativosCorpo s={s} cam={cam.p} /><JoelhoRalado s={s} />{B7(EUAZUL, F.alegre, 0.6, -0.9, c, cam, { cabeca: <Sexta cur={3} lama /> })}</>; }],
  [{ p: [0, 1.25, 3.3], l: [0, 1.15, 0], fov: 32 }, (c, cam) => <>{([["comeco", "dia", 0.1, F.neutro], ["n10", "manga", -0.6, F.sorriso], ["n9", "pijama", 0.35, F.neutro]] as const).map(([k, ro, ry, f7], i) => <Vo key={k} tem={TEM[k]} roupa={ro} at={() => ({ p: P0(f7), w: { pos: [-0.95 + 0.95 * i, 0, 0] as V3, ry } })} t={c.tt} t0={0} cam={cam.p} q={1400} seed={3} vida={0} semMola />)}</>],
  [{ p: [0, 1.7, 2.3], l: [0, 0.25, 0], fov: 32 }, () => <><Braco7 p={[0, 0.3, -0.35]} cic={BRACO.n9} /><Braco7 p={[0, 0.3, 0.55]} cic={[0.5, 0, 0.25, 1, 1, 1, 1, 0]} roupa="manga" lisos={0.5} pinga={1} h="aberta" /></>],
  [{ p: [0, 1.1, 3.2], l: [0, 0.95, 0], fov: 28 }, (c, cam) => <>{B7(VOZINHA7, F.sorriso, -0.5, 0.2, c, cam)}{B7(TEO, F.neutro, 0.5, -0.2, c, cam)}</>],
];
export const FIMO7 = O.length;
export const Objetos7: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={O.map(([cam, n, r], i) => ({ id: `obj-${i}`, t0: i, f: (c: Ctx): Saida => ({ cam, luz: <Sol alvo={cam.l} r={r ?? 2.6} />, faixa: 9, boke: 0, ao: 0.16, nos: <>{chao7}{fundo7}{n(c, cam)}</> }) }))} fim={FIMO7} {...p} />;
