// Composições da cidade, com entrada própria (`src/cidade/index.ts`) para não mexer na lista do episódio.
import React from "react";
import { Composition } from "remotion";
import { Medida } from "./medida";
import { ProvaPonte } from "./prova-ponte";
import { Vista } from "./vista";
import { CorridaFilme, DUR as DURC } from "./voos/corrida";
import { VooFilme, VOOS } from "./voos/filme"; import { EXEMPLOS } from "./exemplos/indice";
type P = { leve?: boolean; lista?: number[] };
const lista = ({ props }: { props: P }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
export const RootCidade: React.FC = () => (<>
  <Composition id="VISTA" component={Vista} defaultProps={{ vistas: [[0, 60, 150, 0, 10, -100, 45, 7]] } as { leve?: boolean; vistas: number[][] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, props.vistas.length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
  {Object.entries(VOOS).map(([id, v]) => <React.Fragment key={id}><Composition id={id} component={VooFilme} defaultProps={{ id } as P & { id: string }} durationInFrames={Math.round(v.f.dur * 25)} fps={25} width={1920} height={1080} /><Composition id={`${id}lista`} component={VooFilme} defaultProps={{ id, lista: [0] } as P & { id: string }} calculateMetadata={lista} durationInFrames={1} fps={25} width={1920} height={1080} /></React.Fragment>)}
  <Composition id="CORRIDA" component={CorridaFilme} defaultProps={{} as P} durationInFrames={Math.round(DURC * 25)} fps={25} width={1920} height={1080} /><Composition id="CORRIDAlista" component={CorridaFilme} defaultProps={{ lista: [0] } as P} calculateMetadata={lista} durationInFrames={1} fps={25} width={1920} height={1080} />
  <Composition id="PONTEN" component={ProvaPonte} defaultProps={{} as P} durationInFrames={100} fps={25} width={1920} height={1080} /><Composition id="PONTENlista" component={ProvaPonte} defaultProps={{ lista: [0] } as P} calculateMetadata={lista} durationInFrames={1} fps={25} width={1920} height={1080} />
  {EXEMPLOS.map((e) => <React.Fragment key={e.id}><Composition id={e.id} component={e.c} defaultProps={{} as P} durationInFrames={Math.round(e.dur * 25)} fps={25} width={1920} height={1080} /><Composition id={`${e.id}lista`} component={e.c} defaultProps={{ lista: [0] } as P} calculateMetadata={lista} durationInFrames={1} fps={25} width={1920} height={1080} /></React.Fragment>)}
  <Composition id="MEDIDA" component={Medida} defaultProps={{} as P} durationInFrames={200} fps={25} width={1920} height={1080} />
  <Composition id="MEDIDAlista" component={Medida} defaultProps={{ lista: [0] } as P} calculateMetadata={lista} durationInFrames={1} fps={25} width={1920} height={1080} />
</>);
