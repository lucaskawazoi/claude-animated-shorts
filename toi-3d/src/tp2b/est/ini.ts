// 0 a 188 s: fotos e render dos primeiros minutos sem depender das cenas em obra
import { estudioDe } from "../tela";
import { INICIO } from "../inicio";
export const estudio = estudioDe(INICIO.flatMap(([, l]) => l));
// a voz deste filme também entra aqui: o filme.sh confere que o módulo a liga
import { fonteVoz } from "../../v4/palco";
import VOZB from "../voz.json";
fonteVoz.v = VOZB as number[];
