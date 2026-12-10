// Registra as medidas dos recortes deste episódio no kit. Importe PRIMEIRO em cada capítulo (`import "./medidas";`):
// os capítulos calculam posições (asp, head, face) já ao carregar, e precisam achar as medidas prontas.
// medidas.json sai de ferramentas/medir.py sobre public/edt/ecr2/*.png.
import { DIM } from "../kit";
import MED from "./medidas.json";

Object.assign(DIM, MED);
