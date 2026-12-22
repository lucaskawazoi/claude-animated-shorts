// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS10 (la carta de 1910).
// Importe PRIMEIRO (`import "./medidas";`). medidas.json: do diretor de arte (PECAS.md). bordas.json:
// uv run -q --with pillow --with numpy python -I src/ecos-del-tiempo/vertical/fatias.py bordas public/edt/ecs10/prof src/ecos-del-tiempo/ecs10/bordas.json
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs10/");
medidas(MED);
bordasDe(BORDAS);
