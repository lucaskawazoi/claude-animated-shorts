// A janela da `Fachada` (v4/quarto) como é hoje, com um pedaço de parede: cópia só para a folha «hoje × nova», para a peça não importar o filme. Não melhore nada aqui.
import React from "react";
import { mix } from "../../v4/num";
import { GEO, TM, Traco } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
/** origem = o centro do vão */
export const JanelaHoje: React.FC<{ aberta?: number }> = ({ aberta = 1 }) => (<Traco.Provider value={0.014}>
  {[-1, 1].map((k) => <Cx key={`p${k}`} s={[8, 1.3, 0.02]} p={[k * 4.6, 0, -0.01]} c="#ffcf7a" rd={0.002} noOl />)}{[-1, 1].map((k) => <Cx key={`q${k}`} s={[17.2, 5, 0.02]} p={[0, k * 3.15, -0.01]} c="#ffcf7a" rd={0.002} noOl />)}<Cx s={[2, 2, 0.02]} p={[0, 0, -0.29]} c="#5a3f7a" rd={0.002} noOl />
  {[-1, 1].map((k) => <Cx key={k} s={[0.1, 1.5, 0.16]} p={[k * 0.65, 0, 0]} c="#ffffff" rd={0.02} />)}{[-1, 1].map((k) => <Cx key={`h${k}`} s={[1.4, 0.1, 0.16]} p={[0, k * 0.7, 0]} c="#ffffff" rd={0.02} />)}
  {[-1, 1].map((k) => <group key={`f${k}`} position={[k * 0.68, 0, 0.06]} rotation={[0, -k * mix(3.08, 0.06, aberta), 0]}><Cx s={[0.65, 1.36, 0.05]} p={[k * 0.33, 0, 0]} c="#38a0a8" rd={0.02} mk="body" />{[-1, 1].map((q) => [-0.42, -0.14, 0.14, 0.42].map((y) => <Cx key={`${q}${y}`} s={[0.5, 0.1, 0.02]} p={[k * 0.33, y, q * 0.035]} c="#5fc4cc" rd={0.01} ol={0.5} />))}</group>)}
  <Cx s={[1.3, 0.22, 0.26]} p={[0, -0.78, 0.16]} c="#c76a18" rd={0.03} mk="body" />{Array.from({ length: 7 }, (_, i) => <group key={i} position={[-0.5 + i * 0.167, -0.64, 0.18]}><TM geo={GEO.sph} c="#4fb84a" s={[0.16, 0.16, 0.14]} /><TM geo={GEO.sph} c={["#ff5f8f", "#ffffff", "#ffd23f"][i % 3]} p={[0, 0.09 + 0.02 * (i % 2), 0.05]} s={0.085} ol={0.7} /></group>)}</Traco.Provider>);
