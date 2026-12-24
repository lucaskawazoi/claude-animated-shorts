// quem estoura o quadro 13.20A: v0…v5 = só a gente daquela janela, v6 = só o gato, v7 = ninguém
import { fonteVoz } from "../v4/palco";
import VOZ from "./voz.json";
import { a } from "./c13e";
import { T } from "./tempo";
export const estudio = (ids: string[]) => ids.map((x) => ({ id: x, s: () => { fonteVoz.v = VOZ as number[]; const tt = 2, t = T("13.20a") - 0.2 + tt; return { ...a({ t, tt, d: 4.5, f: 0 } as any, Number(x.slice(1))), arte: 2 } as any; } }));
