// Küster Konrad ep. 8 «Stand Reinkarnation früher in der Bibel?» no filme em camadas.
// Capítulos cap1…cap8 (batidas no MONTAGEM.md do episódio); comum.tsx = quadro 0, costuras e peças comuns.
// Render: env ENTRY=src/glaube/ep8/index.tsx COMP=KonradEp8 bash render-glaube.sh still|video …
import { CAP1 } from "./cap1";
import { CAP2 } from "./cap2";
import { CAP3 } from "./cap3";
import { CAP4 } from "./cap4";
import { CAP5 } from "./cap5";
import { CAP6 } from "./cap6";
import { CAP7 } from "./cap7";
import { CAP8 } from "./cap8";
import { registra } from "./base";

registra([...CAP1, ...CAP2, ...CAP3, ...CAP4, ...CAP5, ...CAP6, ...CAP7, ...CAP8]);
// (o Remotion só aceita como entrada um arquivo que traga o texto registerRoot; quem o chama é registra(), em base.tsx)
