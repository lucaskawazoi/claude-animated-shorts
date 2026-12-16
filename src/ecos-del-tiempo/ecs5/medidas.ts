// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS5. Importe PRIMEIRO (`import "./medidas";`).
// medidas.json: do diretor de arte (PECAS.md; cabeças corrigidas à mão: c1, c2, c3, c4, j1).
// bordas.json: vertical/fatias.py bordas public/edt/ecs5/prof src/ecos-del-tiempo/ecs5/bordas.json (rode de novo se fatiar).
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs5/");
medidas(MED);
bordasDe(BORDAS);
medidas({
  "arquivo/lista06-p3-tabela": { w: 1210, h: 1120, head: null },
  "arquivo/billetes": { w: 1400, h: 921, head: null },
  "arquivo/art-49-estrela": { w: 900, h: 711, head: null },
  "arquivo/art-73-fibras": { w: 1417, h: 1100, head: null },
  "arquivo/art-140": { w: 1418, h: 952, head: null },
});
