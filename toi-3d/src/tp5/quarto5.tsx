// O quarto dos irmãos no TP5: hoje = o do canal (v4); arte 2 = a planta única (`pecas/quarto`). Mesmos props que o filme já usava.
import React from "react";
import { arte2 } from "../pecas/arte";
import { Quarto as Novo } from "../pecas/quarto/quarto";
import { Quarto as Velho, LuzQuarto as LuzVelha } from "../v4/quarto";
import { Pele5 } from "./luz5";
import type { V3 } from "../v4/num";

type Q = React.ComponentProps<typeof Velho>;
export const Quarto: React.FC<Q> = (p) => (arte2() ? <Novo t={p.t} hora={p.hora === "noite" ? "noite" : "manha"} janela={p.janela} lustre={p.semLuminaria ? null : undefined} vaso={null} cama={p.semCama ? null : undefined} camaLia={p.semCama ? null : undefined} /> : <Velho {...p} />);
/** a luz de manhã já entra pela janela do quarto novo: aqui fica só o que enche a sombra */
export const LuzQuarto: React.FC<React.ComponentProps<typeof LuzVelha>> = (p) => <><Pele5 e={0.76} /><LuzVelha {...p} k={(p.k ?? 1) * (arte2() ? 0.62 : 1)} /></>;
/** onde a Lia se senta na cama (a dela no velho, a dele, mais alta, no novo) */
export const NA_CAMA = (): V3 => (arte2() ? [-0.86, 0.49, -0.74] : [-0.86, 0.35, -0.62]);
