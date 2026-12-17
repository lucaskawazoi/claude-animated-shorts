// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS6 (El Turco). Importe PRIMEIRO (`import "./medidas";`).
// medidas.json: do diretor de arte (PECAS.md). bordas.json: vertical/fatias.py bordas public/edt/ecs6/prof src/ecos-del-tiempo/ecs6/bordas.json
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs6/");
medidas(MED);
bordasDe(BORDAS);
medidas({
  "arquivo/retrato-1812": { w: 1199, h: 2000, head: null },
  "arquivo/grabado-1783": { w: 1200, h: 1046, head: null },
  "arquivo/jornal-1827": { w: 1684, h: 1320, head: null },
});
