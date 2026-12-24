// O corredor da escola visto de comprido (cena 8), arte 2: o MESMO corredor da cena 3 (`pecas/cantina`), virado para a câmera olhar a porta do fundo. Zero = o zero da `Entrada` velha; ela corre de z −13 a +2,6.
import React from "react";
import { arte2 } from "../pecas/arte";
import { ArmarioNovo } from "../pecas/cantina/armario";
import { JanelasCorredor, ParedeCorredor, PisoCorredor, PontasCorredor, TetoCorredor } from "../pecas/cantina/corredor";
import { LuzNova } from "../pecas/cantina/luz";
import { Entrada as Velha } from "../tp2b/lugar-entrada";
import { Ciscos } from "../v4/efeitos";
import { PI, V3 } from "../v4/num";
import { Pele5 } from "./luz5";

/** x das duas paredes: a dos armários e a das janelas */
export const PX = [-1.62, 1.58] as const;
const C = ["#5fb0ea", "#ffb52e", "#ff8fa8", "#6fcf97", "#a98be8"];
export const Entrada: React.FC<React.ComponentProps<typeof Velha>> = (p) => (arte2() ? <><group position={[PX[0], 0, -4.4]} rotation={[0, PI / 2, 0]}><PisoCorredor /><ParedeCorredor /><JanelasCorredor t={p.t} /><TetoCorredor /><PontasCorredor />
  {Array.from({ length: 14 }, (_, i) => <group key={i} position={[-5.6 + i * 0.5, 0, 0]} scale={1.11}><ArmarioNovo i={i} c={C[i % 5]} semFolha={i % 4 !== 1} t={p.t} /></group>)}</group><Ciscos p={[0, 1.3, -2]} s={[2.6, 2, 5]} t={p.t} n={40} k={0.02} op={0.6} />{p.children}</> : <Velha {...p} />);
export const LuzEntrada: React.FC<{ alvo: V3; r?: number }> = ({ alvo, r = 2 }) => <><Pele5 e={0.78} /><LuzNova alvo={alvo} r={r} dir={[0.75, 1, -0.55]} k={0.9} /></>;
