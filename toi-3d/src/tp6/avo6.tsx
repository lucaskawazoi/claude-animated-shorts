// TP6 · a avó e os pés dela: um vermelho e o outro azul, desde que o chinelo sumiu.
import React from "react";
import { PI } from "../v4/num";
import type { Def } from "../v4/atuar";
import { GEO, TM } from "../v4/malha";
import { AVO } from "../elenco/adultos";
import { Chinelo } from "./coisas";
type PeVo = "v" | "a" | "n";
/** a avó com cada pé do seu jeito: `v` chinelo de dedo vermelho · `a` o de pano azul · `n` descalça. De dia, em todo o filme: `vo6("v", "a")`. Crie fora do componente */
export const vo6 = (e: PeVo, d: PeVo): Def => ({
  ...AVO, id: `avo6-${e}${d}`, pessoa: {
    ...AVO.pessoa!, Pe: (q) => {
      const k = q.i ? d : e, Azul = AVO.pessoa!.Pe!;
      return k === "a" ? <Azul {...q} /> : (<group scale={1.08} position={[0, 0.012, 0]}><TM geo={GEO.sph} c="#fbead0" p={[0, -0.02, 0.06]} s={[0.2, 0.15, 0.36]} />
        {[-0.07, -0.03, 0.01, 0.045, 0.075].map((x, i) => <TM key={x} geo={GEO.sphM} c="#fff3e6" mk="skin" p={[(q.i ? -1 : 1) * x, -0.03, 0.25 - i * 0.012]} s={i ? 0.05 : 0.07} ol={0.8} />)}
        {k === "v" ? <Chinelo p={[0, -0.095, 0.075]} r={[-PI / 2, 0, PI]} s={0.47} /> : null}</group>);
    },
  },
});
/** a avó de dia, no filme inteiro */
export const VO6 = vo6("v", "a");
