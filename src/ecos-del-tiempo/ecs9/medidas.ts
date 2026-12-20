// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS9 (Bellas Artes).
// Importe PRIMEIRO (`import "./medidas";`). medidas.json: do diretor de arte (PECAS.md). bordas.json:
// uv run -q --with pillow --with numpy python -I src/ecos-del-tiempo/vertical/fatias.py bordas public/edt/ecs9/prof src/ecos-del-tiempo/ecs9/bordas.json
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs9/");
medidas(MED);
bordasDe(BORDAS);
