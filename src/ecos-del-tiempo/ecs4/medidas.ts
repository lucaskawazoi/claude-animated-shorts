// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS4. Importe PRIMEIRO (`import "./medidas";`).
// medidas.json: videos/ecos-camadas/ferramentas/medir.py sobre public/edt/ecs4/*.png (r1-contraluz: rosto em (0,45; 0,17)).
// bordas.json: vertical/fatias.py bordas public/edt/ecs4/prof src/ecos-del-tiempo/ecs4/bordas.json.
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs4/");
medidas(MED);
bordasDe(BORDAS);
medidas({
  "arquivo/p1-par-1K02201-british-museum": { w: 1700, h: 2000, head: null },
  "arquivo/p3-reis-retrato-c1925": { w: 808, h: 986, head: null },
  "arquivo/p4-nota-500-1AU-impressa-1925": { w: 784, h: 460, head: null },
  // conserto 1: o caixa recortado em 75% da altura (sem as pernas sob o balcão)
  "f1-conta-c": { w: 429, h: 1046, head: [0.488, 0.231] },
  "f2-franze-c": { w: 438, h: 1037, head: [0.495, 0.236] },
});
