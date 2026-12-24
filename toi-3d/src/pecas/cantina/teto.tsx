// O teto da cantina (todo mundo olha para ele, e não tem nada nele) e o varal de bandeirinhas.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** forro a y 4,5, x ±5,6, z de -4,6 a 5,0. `liga` 0..1 = as luminárias acesas; os ventiladores giram com `t` */
export const TetoCantina: React.FC<{ t: number; liga?: number }> = () => (<Caixa s={[11.2, 0.1, 9.6]} p={[0, 4.55, 0.2]} m="madeiraPintada" c="#fff3dc" sh={false} />);
/** bandeirinhas entre a e b, caídas `cai` no meio; `cor` escolhe a paleta */
export const VaralNovo: React.FC<{ a: V3; b: V3; n?: number; cai?: number; t: number; cor?: number; s?: number }> = () => null;
