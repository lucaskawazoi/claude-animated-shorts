// O `Vivo` do TP7: igual ao da v4, com a boca aberta que respira. Gargalhada e grito parados mais de 1 s liam como foto (`boca.tsx`, 24/12 15h12). Riso treme a 3 Hz, espanto a 1,2 Hz; quem está falando (`diz`) e quem faz careta (`ct`) ficam como estão.
import React from "react";
import { Vivo as Base } from "../v4/palco";
type PV = React.ComponentProps<typeof Base>;
export const bocaViva = (at: PV["at"], seed = 0): PV["at"] => (u) => { const s = at(u), p = s.p, a = Math.min(1, Math.max(0, (p.mo - 0.35) / 0.12)); if (!a || p.ct) return s; const riso = p.mc > 0.3, k = a * (riso ? 0.17 : 0.13) * (0.5 + 0.5 * Math.sin(u * (riso ? 18.8 : 7.5) + seed * 1.7)); return { ...s, p: { ...p, mo: p.mo * (1 - k) } }; };
export const Vivo: React.FC<PV> = (x) => <Base {...x} at={bocaViva(x.at, x.seed)} />;
