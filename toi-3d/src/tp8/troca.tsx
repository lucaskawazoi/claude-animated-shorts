// AS TROCAS: lugares e objetos do catálogo (`src/pecas`) com o nome que as cenas do TP8 já usam. Na arte 1, o desenho de antes.
import React from "react";
import { V3 } from "../v4/num";
import { arte2 } from "../pecas/arte";
import { MesaGil as MesaGilV, Sala as SalaV, SalaP } from "../v4/lugar-sala";
import { Cozinha as CozinhaV, LuzCozinha as LuzCozinhaV } from "../v4/lugar-cozinha";
import { SalaNova } from "../pecas/aula/sala";
import { MesaGilNova } from "../pecas/aula/mesa";
import { Cozinha as CozinhaN } from "../pecas/cozinha/sala";
import { LuzCozinha as LuzCozinhaN } from "../pecas/cozinha/luz";
import { CadeiraCozinha, MesaNua } from "../pecas/cozinha/mesa";
import { LUGAR, Quem } from "../pecas/cozinha/planta";

// ---------------- sala de aula: mesma planta, mesmos parâmetros
export const Sala: React.FC<SalaP> = (p) => (arte2() ? <SalaNova {...p} /> : <SalaV {...p} />);
export const MesaGil: React.FC<{ children?: React.ReactNode }> = (p) => (arte2() ? <MesaGilNova {...p} /> : <MesaGilV {...p} />);

// ---------------- cozinha: a do filme é de manhã ou no escuro com a candeia («vela»)
type PC = Omit<React.ComponentProps<typeof CozinhaV>, "hora"> & { hora: "manha" | "vela" };
const QUEM: Quem[] = ["eu", "vo", "mae"];
/** cadeira `i` do catálogo num lugar qualquer: anula o lugar dela à mesa e gira de volta */
const CadeiraEm: React.FC<{ i: number; p: V3; ry: number }> = ({ i, p, ry }) => { const q = QUEM[i % 3], L = LUGAR[q]; return <group position={p} rotation={[0, ry - L.ry, 0]}><group position={[-L.x, 0, -L.z]}><CadeiraCozinha q={q} /></group></group>; };
export const Cozinha: React.FC<PC> = (p) => { if (!arte2()) return <CozinhaV {...p} />; const { t, hora, mesa = "madeira", cadeiras = [], relogio = 7, children } = p, dia = hora === "manha" ? 1 : 0, h = Math.floor(relogio); return (<><CozinhaN t={t} dia={dia} luz={0} aceso={dia} semVapor={!dia} hora={h} min={(relogio - h) * 60} />{mesa ? <MesaNua /> : null}{cadeiras.map(([x, z, ry], i) => <CadeiraEm key={i} i={i} p={[x, 0, z]} ry={ry} />)}{children}</>); };
export const LuzCozinha: React.FC<{ hora: "manha" | "vela"; alvo: V3; r?: number; k?: number; amb?: number }> = (p) => (arte2() ? <LuzCozinhaN alvo={p.alvo} r={p.r} dia={p.hora === "manha" ? 1 : 0} k={p.hora === "manha" ? 1 : 0.3 * (p.amb ?? 1)} frio={p.hora === "manha" ? 1 : 0.5} /> : <LuzCozinhaV {...p} />);
