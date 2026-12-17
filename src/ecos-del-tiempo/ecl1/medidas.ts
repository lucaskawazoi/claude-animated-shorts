// Registra as medidas dos recortes do ECL1 no kit. Importe PRIMEIRO (`import "./medidas";`): o filme calcula posições ao
// carregar. medidas.json sai de ferramentas/medir.py sobre public/edt/ecl1/*.png.
import { DIM } from "../kit";
import MED from "./medidas.json";

Object.assign(DIM, MED);
