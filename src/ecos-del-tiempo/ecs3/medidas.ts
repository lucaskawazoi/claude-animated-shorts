// Registra no kit em pé as medidas dos recortes e as bordas das fatias deste episódio. Importe PRIMEIRO (`import "./medidas";`):
// o filme calcula posições (asp, cabeça) já ao carregar.
// medidas.json: videos/ecos-camadas/ferramentas/medir.py sobre public/edt/ecs3/*.png.
// bordas.json: vertical/fatias.py bordas public/edt/ecs3/prof src/ecos-del-tiempo/ecs3/bordas.json.
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs3/");
medidas(MED);
bordasDe(BORDAS);
