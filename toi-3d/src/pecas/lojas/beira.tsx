// A BEIRA DO LAGO inteira: margem, banco, poste, trapiche, água, a cidade do outro lado e o céu. O lugar do vigia da noite (TP10, cenas 4, 10, 13, 14 e 15).
//   <BeiraLago t={t} hora="noite" acesas={0.6} poste={1} />     sentados: ASSENTO.vo e ASSENTO.neto (olham para a água, −z; ry = Math.PI)
// `acesas` 1..0 apaga a cidade janela por janela; `estrelas` 0..1 acende uma estrela em cima de cada casa que apagou, na mesma ordem (padrão: segue `acesas`, um passo atrás).
// Eixo: a linha da nossa água é z = 0; terra em +z; a outra margem em z = −46.
import React from "react";
import { V3, cl, sm } from "../../v4/num";
import { AguaLago, CeuLago, HoraLago } from "./agua";
import { BancoLago } from "./banco";
import { ChoraoLago, MargemLago, altoMargem } from "./margem";
import { EstrelasCidade, OutraMargem, luzesDaMargem } from "./outra-margem";
import { PierLago } from "./pier";
import { PosteLago } from "./poste";

export const LONGE = -46;
export const BANCO: V3 = [0, 0.24, 1.6], POSTE: V3 = [-1.75, altoMargem(-1.75, 1.5), 1.5], PIER: V3 = [4.6, 0.5, 0.35];
/** onde cada um senta (altura do tampo): o lado do avô é o esquerdo de quem olha a água */
export const ASSENTO: { vo: V3; neto: V3 } = { vo: [-0.42, 0.7, 1.55], neto: [0.32, 0.7, 1.55] };
export type BeiraP = { t: number; hora?: HoraLago; hora2?: HoraLago; mix?: number; acesas?: number; estrelas?: number; poste?: number; luz?: boolean; w?: number; pier?: boolean; chorao?: boolean; sol?: V3 };
export const BeiraLago: React.FC<BeiraP> = ({ t, hora = "noite", hora2, mix, acesas = hora === "noite" ? 1 : 0, estrelas, poste = hora === "noite" ? 1 : 0, luz, w = 16, pier = true, chorao = true, sol }) => {
  const n = hora === "noite" || hora === "estrelas" ? 1 : hora === "tarde" ? 0.35 : 0, H2 = hora2 ?? (hora === "noite" ? "estrelas" : undefined), u = mix ?? (hora === "noite" ? sm(0.55, 0, acesas) : 0), E = estrelas ?? (hora === "noite" || hora === "estrelas" ? cl((1 - acesas) * 1.12 - 0.12) : 0), ceu = { hora, hora2: H2, mix: u, longe: LONGE - 22, mata: 5, sol };
  const L = [...luzesDaMargem(acesas, n), ...(poste > 0.02 ? [[POSTE[0], "#ffc67a", 1.6 * poste * Math.max(n, 0.15), POSTE[1] + 3.0, POSTE[2]] as [number, string, number, number, number]] : [])];
  return (<><CeuLago t={t} {...ceu} /><AguaLago t={t} {...ceu} x={[-58, 58]} z={[LONGE + 0.4, 0.8]} beira={0} luzes={L} /><OutraMargem p={[0, 0, LONGE]} acesas={acesas} noite={n} t={t} />{E > 0 ? <EstrelasCidade p={[0, 0, LONGE]} quantas={E} t={t} /> : null}
    <MargemLago w={w} t={t} /><BancoLago p={BANCO} ry={Math.PI} /><PosteLago p={POSTE} ry={0.35} aceso={poste} luz={luz ?? poste > 0.02} />{pier ? <PierLago p={PIER} comp={7} /> : null}{chorao ? <ChoraoLago p={[-5.4, altoMargem(-5.4, 1.9), 1.9]} t={t} s={1} /> : null}</>); };
