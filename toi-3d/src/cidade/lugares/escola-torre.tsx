// A TORRE DA ESCOLA, separada do prédio: `sem: ["escola-torre"]` tira só ela (ficam as alas, o largo e a porta de dentro) e `<TorreSolta>` a põe de volta torta, caindo ou em pé.
import React from "react";
import { PV, LugarDef } from "../lugar";
import type { V3 } from "../../v4/num";
import { arte2 } from "../../pecas/arte";
import { RelogioTorre } from "../../v4/lugar-escola";
import { RelogioGrande } from "../../pecas/torre/relogio";
import { REL_T, torre2 } from "./escola-coisas";
import { Sino, sinoFixo } from "./escola-sino";
import { UsoTorre } from "./escola-uso";
import { Peca } from "./rio-coisas";

/** a dobradiça da queda: o pé da frente da torre, no meio (mundo) */
export const PE_TORRE: V3 = [150, 0, -34];
const Mexe: React.FC<{ t: number; h: number; m: number; toca: number; perto: boolean }> = ({ t, h, m, toca, perto }) => <>{arte2() && perto ? <RelogioGrande p={REL_T} h={h} m={m} semAro /> : <RelogioTorre p={REL_T} h={h} m={m} semAro={arte2()} />}<Sino t={t} u={toca} /></>;
/** a torre inteira. `cai` = quanto ela tomba para o largo, em radianos (0,45 = o tombo do TP15); `lado` = torção para leste (+); `sobe` levanta o pé de trás do chão. Coordenada do mundo; use com `sem: ["escola-torre"]` */
export const TorreSolta: React.FC<{ t: number; cai?: number; lado?: number; h?: number; m?: number; toca?: number; lampioes?: number[]; children?: React.ReactNode }> = ({ lampioes = [-1, 1], t, cai = 0, lado = 0, h = 14, m = 0, toca = -99, children }) => <group position={PE_TORRE} rotation={[cai, 0, -lado]}><group position={[-PE_TORRE[0], -PE_TORRE[1], -PE_TORRE[2]]}><Peca nome={"torre-solta" + lampioes.join()} f={(o) => { torre2(o, lampioes); sinoFixo(o); }} /><UsoTorre /><Mexe t={t} h={h} m={m} toca={toca} perto />{children}</group></group>;
const Vivo: React.FC<PV> = (p) => { const [x, y, z] = p.cam, h = Math.floor(p.hora); return <><Mexe t={p.t} h={h} m={(p.hora - h) * 60} toca={p.desde("sino", "toca")} perto={Math.hypot(x - 150, y - 9.3, z + 34) < 34} />{Math.hypot(x - 150, z + 36) < 70 || (y > 8 && Math.hypot(x - 150, z + 36) < 120) ? <UsoTorre /> : null}</>; };
export const LUGAR: LugarDef = { nome: "escola-torre", segue: "escola", oco: true, centro: [150, 2, -42], raio: 175, fixo: (o) => { if (o.v2) torre2(o); sinoFixo(o); }, Vivo, quem: {} };
