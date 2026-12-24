// Como estas peças são hoje no filme (cópia de `src/tp3`, que só existe no ramo do filme): serve para a folha «hoje × nova». Não melhore nada aqui.
import React from "react";
import { V3, mix, rnd } from "../../v4/num";
import { GEO, Seg, TM, Traco } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
export { CasaDeles } from "../../v4/lugar-rua";
void GEO; void TM;
/** origem = o último degrau */
export const EscadaVoHoje: React.FC = () => { const D: V3 = [0, 0, 0], T: V3 = [0, 2.88, -3.7], n = 9; return <Traco.Provider value={0.013}>{[-0.5, 0.5].map((k) => <Seg key={k} a={[T[0] + k, T[1], T[2]]} b={[D[0] + k, D[1] - 0.04, D[2] + 0.05]} r={0.055} c="#a96c3c" />)}{Array.from({ length: n + 1 }, (_, i) => { const u = i / n, p: V3 = [T[0], mix(T[1], D[1], u), mix(T[2], D[2], u)]; return <Cx key={i} s={[1.12, 0.06, 0.34]} p={p} c={["#d6924a", "#c67f3a", "#e2a45a"][i % 3]} r={[0, 0, 0.02 * (rnd(i * 3) - 0.5)]} rd={0.02} mk="body" />; })}{[-0.5, 0.5].map((k) => [0.25, 0.75].map((u) => <Seg key={`${k}${u}`} a={[T[0] + k, mix(T[1], D[1], u), mix(T[2], D[2], u)]} b={[T[0] + k, mix(T[1], D[1], u) + 0.75, mix(T[2], D[2], u)]} r={0.03} c="#d6924a" />))}{[-0.5, 0.5].map((k) => <Seg key={`c${k}`} a={[T[0] + k, T[1] + 0.7, T[2]]} b={[D[0] + k, D[1] + 1.0, D[2] - 0.7]} r={0.03} c="#edca86" />)}</Traco.Provider>; };
