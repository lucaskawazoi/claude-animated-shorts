// A FRENTE DA CASA NO TP15: o muro e o portão de ferro que a rua vê. Zero = calçada, no meio do portão; +z = rua (sul).
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { MuroPortao } from "../pecas/portao/portao";
import type { V3 } from "../v4/num";
import type { Cam, Ctx } from "../v4/palco";
export const RUA15: V3 = [-170.9, 0.14, -62.2];
export const RUA = ancora(RUA15, 0);
/** um plano na calçada dele, com o muro e o portão. Junte `RUAP` às opções do plano */
export const naRua = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { portao?: React.ComponentProps<typeof MuroPortao> } = {}): SaidaC => { const { portao, ...s } = o; return { arte: 2, cam, foco: cam.l, faixa: 5, boke: 0.7, sombra: { p: [0, 1, 0], r: 6 }, nos: <><MuroPortao {...portao} />{nos}</>, ...s }; };
export const RUAP = { cidade: true, hora: 16.2, lugar: RUA, sem: ["passeio"], semGente: ["passeio-leste", "passeio-oeste"] };
