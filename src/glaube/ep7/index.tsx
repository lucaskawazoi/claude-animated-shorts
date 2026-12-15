// Küster Konrad ep. 7 «Warum feiern Zeugen Jehovas kein Weihnachten?» no filme em camadas .
// Capítulos: cap1 (batidas 1–3), cap2 (4–5), cap3 (6–9), cap4 (10–11), cap5 (12–13), cap6 (14–17); comum.tsx = quadro 0, costuras e papéis.
// Render: env ENTRY=src/glaube/ep7/index.tsx COMP=KonradEp7 bash render-glaube.sh still|video …
import { CAP1 } from "./cap1";
import { CAP2 } from "./cap2";
import { CAP3 } from "./cap3";
import { CAP4 } from "./cap4";
import { CAP5 } from "./cap5";
import { CAP6 } from "./cap6";
import { registra } from "./base";

registra([...CAP1, ...CAP2, ...CAP3, ...CAP4, ...CAP5, ...CAP6]);
// (o Remotion só aceita como entrada um arquivo que traga o texto registerRoot; quem o chama é registra(), em base.tsx)
