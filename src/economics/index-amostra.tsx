// Amostra do «The Economics Of» no formato filme em camadas (abertura do episódio da lavanderia, 10/12/2026): composição
// EconomicsAmostra = os planos de ./amostra + o aviso «Fictional characters · real numbers» + a legenda (palavra acesa na cor
// de quem fala: Brody dourado, Frank azul, Max verde). Duração = fim da última palavra + 0,8 s.
// Quadros parados (motor): TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-amostra.tsx COMP=EconomicsAmostra CONC=2
//   node scripts/render.mjs still <pasta>/f <quadro,…> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, WS, FIM } from "./amostra";
import { AvisoFiccao, COR, Estouro } from "./pecas";

setFrame(1920, 1080, "economics/");
const fala = (txt: string) => WS.find((x) => x.text.replace(/[^A-Za-z]/g, "") === txt)!.start;

const Amostra: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    {/* as luzes estouram no «case.» (na tela, não no mundo: a câmera já mergulha pela porta) */}
    <AbsoluteFill><Estouro w={1920} h={1080} t={fala("case")} cx={0.5} cy={0.3} /></AbsoluteFill>
    <AvisoFiccao de={fala("Brody")} ate={fala("Brody") + 4.2} />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsAmostra" component={Amostra} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
