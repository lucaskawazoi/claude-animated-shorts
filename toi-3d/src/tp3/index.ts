import "../limpa-props";
import React from "react";
import { registerRoot } from "remotion";
import { Raiz3 } from "./Root";
// a fila da placa procura id="TP3" aqui (os ids saem de uma lista em Root)
registerRoot(() => React.createElement(React.Fragment, null, Raiz3()));
