// Registra no kit em pé as medidas dos recortes e as bordas das fatias do ECS7 (guerreiros que queriam Cortés vivo).
// Importe PRIMEIRO (`import "./medidas";`). medidas.json: do diretor de arte (PECAS.md). bordas.json:
// uv run -q --with pillow --with numpy python -I src/ecos-del-tiempo/vertical/fatias.py bordas public/edt/ecs7/prof src/ecos-del-tiempo/ecs7/bordas.json
import { medidas, bordasDe } from "../vertical/kit";
import { setFrame } from "../vertical/motor";
import MED from "./medidas.json";
import BORDAS from "./bordas.json";

setFrame(1080, 1920, "edt/ecs7/");
medidas(MED);
bordasDe(BORDAS);
medidas({
  "arquivo/codex-mendoza-64r": { w: 800, h: 1147, head: null },
  "arquivo/codice-64r-manta": { w: 300, h: 228, head: null },
  "arquivo/codice-64r-jaguar": { w: 285, h: 277, head: null },
});
