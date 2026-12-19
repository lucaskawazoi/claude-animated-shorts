// Registra as medidas dos recortes do ECA1 (longo asteca, 16:9, kit deitado) no kit. Importe PRIMEIRO em cada capítulo
// (`import "./medidas";`): os capítulos calculam posições (asp, head, face) já ao carregar, e precisam achar as medidas prontas.
// medidas.json sai de ferramentas/medir.py + medidas-eca1.py (~/.local/share/my-hub/ecos-camadas/longo-asteca/arte/scripts/)
// sobre public/edt/eca1/*.png; as peças copiadas do ECS7 herdam a medida do ECS7; provas em "arquivo/<nome>" (head null).
// bordas.json (fatias de cenário): uv run -q --with pillow --with numpy python -I src/ecos-del-tiempo/vertical/fatias.py bordas public/edt/eca1/prof src/ecos-del-tiempo/eca1/bordas.json
import { DIM } from "../kit";
import MED from "./medidas.json";

Object.assign(DIM, MED);
