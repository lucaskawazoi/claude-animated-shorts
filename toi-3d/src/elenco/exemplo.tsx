// CENA DE EXEMPLO do elenco (composição ELENCOEX, 6 s): copie este arquivo para a sua pasta e troque o que quiser. Os quatro na calçada, cada um no seu jeito, com o objeto na mão.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F, Pose, World, seq } from "../v4/atuar";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { toonM } from "../v4/malha";
import { DUDA, HEROI, LIA, TEO } from "./gente";
import { VOCE } from "./heroi";
import { IRMA } from "./lia";
import { AMIGO, FILMA } from "./teo";
import { FILA } from "./duda";
import { Fone, MochilaLia, SucoNaMao } from "./objetos";
type S = { p: Pose; w: World };
const CHAO = (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><primitive object={toonM("#ffd9a8", "soft")} attach="material" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh></>);
/** o herói entra andando do jeito dele e para: a fase do passo vem da posição, para o pé não escorregar */
const voce = (u: number): S => { const x = -2.6 + 1.5 * Math.min(1, u / 1.8), para = u > 1.8; return { p: para ? VOCE.espera(u - 1.8) : ({ ...P0(F.neutro), ...VOCE.anda((x + 2.6) * VOCE.passo) } as Pose), w: { pos: [x, 0, 0.3], ry: para ? 0.3 : Math.PI / 2 } }; };
/** gesto escrito à mão: [segundo, [cara, pose, retoques], quanto demora para chegar] */
const lia = (u: number): S => ({ p: seq(u, [[0, [F.sorriso]], [2.0, [F.gargalha, { np: -0.2 }], 0.14], [3.4, [F.determinado, { np: -0.25, mc: 0.2 }], 0.16]]), w: { pos: [-0.35, 0, 0.1], ry: 0.1 } });
const teo = (u: number): S => ({ p: u < 3 ? AMIGO.espera(u) : seq(u - 3, [[0, [F.sagaz, { m1: FILMA, h1: "punho" }]]]), w: { pos: [0.55, 0, -0.15], ry: -0.15 } });
const duda = (u: number): S => ({ p: u < 3.2 ? FILA.espera(u) : FILA.ri(u - 3.2), w: { pos: [1.35, 0, 0.1], ry: -0.35 } });
const f = (c: Ctx): Saida => { const cam: Cam = { p: [-0.2, 0.95, 5.4], l: [-0.2, 0.72, 0], fov: 26 }, k = { t: c.tt, t0: 0, cam: cam.p, q: 1200 }; return { cam, foco: [0, 0.8, 0], faixa: 3, boke: 1, ao: 0.16, luz: <Sol alvo={[0, 0.7, 0]} r={3} />, nos: (<>{CHAO}
  <Vivo d={HEROI} at={voce} {...k} seed={1} /><Vivo d={LIA} at={lia} {...k} seed={2} costas={<MochilaLia />} /><Vivo d={TEO} at={teo} {...k} seed={3} /><Fone d={TEO} s={teo(c.tt)} /><Vivo d={DUDA} at={duda} {...k} seed={4} /><SucoNaMao d={DUDA} s={duda(c.tt)} /></>) }; };
export const PL: Plano[] = [{ id: "ex-1", t0: 0, f }];
export const FIMEX = 6;
export const ElencoEx: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PL} fim={FIMEX} {...p} />;
