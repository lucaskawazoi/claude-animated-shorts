// A rosquinha gigante do filme: a peça de verdade na arte 2, a de hoje no esboço. Mesmas props das duas.
import React from "react";
import { arte2 } from "../pecas/arte";
import { RosquinhaGigante } from "../pecas/avos/rosquinha";
import { Rosquinha as Hoje } from "../v4/coisas-l5";

export const Rosquinha: typeof Hoje = ({ p, r, q, traco, ...x }) => arte2()
  ? <group {...(p ? { position: p } : {})} {...(q ? { quaternion: q } : r ? { rotation: r } : {})}><RosquinhaGigante {...x} /></group>
  : <Hoje p={p} r={r} q={q} traco={traco} {...x} />;
