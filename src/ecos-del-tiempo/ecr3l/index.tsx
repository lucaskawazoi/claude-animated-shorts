// Ecos del Tiempo · ECR3 «Garbo», o LONGO REALISTA (o visual do ECL1 Pompeia). Por enquanto os 2 primeiros minutos (capítulos 0 e 1,
// 114,2 s) para o Lucas ver antes do resto: composição EdtEcr3lAbertura. Planos em abertura.tsx; pedido H/MONTADOR-longo01.md.
//   quadros parados: cd M && nice -n 19 env CONC=1 bash edt-still.sh src/ecos-del-tiempo/ecr3l/index.tsx EdtEcr3lAbertura out/ecr3l/q <quadro,…> 0.4
//   render (mudo; o coordenador, na nuvem ou na placa fria do notebook): bash edt-render.sh ecr3l EdtEcr3lAbertura 0-3425 out/ecr3l/abertura.mp4
//   voz: ~/.local/share/my-hub/ecos-camadas/ecr3-garbo/longo-roteiro/voz/voz.mp3 (o filme inteiro; este trecho = 0–114,2 s);
//   efeitos: som/abertura.json (formato dos som/*.json do ECL1: [nome, s, dB, duração?]).
// Próximo passo: o capítulo 2 (cap2.tsx) por cima de FIM_CAP1 = 113,9 s, numa composição do filme que cresce (como o filme1a8 do ECL1).
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Caption, FPS, setFrame } from "../../ponzi/motor";
import { FilmeAbertura, QUADROS_ABERTURA } from "./abertura";
import W from "./palavras.json";
import WF from "./palavras-filme.json";
import { Filme, QUADROS_FILME } from "./filme";

setFrame(1920, 1080, "edt/ecr3l/");
type Word = { text: string; start: number; end: number };

// fontes antes do 1º quadro (Cinzel nos títulos e nomes, IM Fell English itálico na citação; OFL, em public/edt/ecr3l/fonts)
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("fontes do ECR3 longo");
  const F: [string, string, string][] = [["Cinzel", "edt/ecr3l/fonts/Cinzel.ttf", "400 900"], ["Fell", "edt/ecr3l/fonts/IMFellEnglish-Italic.ttf", "400"],
    ["Baloo", "fonts/Baloo2-800.woff2", "800"]];
  Promise.all(F.map(([n, u, w]) => new FontFace(n, `url(${staticFile(u)})`, { weight: w }).load().then((f) => { (document.fonts as unknown as { add: (f: FontFace) => void }).add(f); })))
    .then(() => continueRender(h), () => continueRender(h));
}

const Abertura: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <FilmeAbertura />
    <Caption W={W as Word[]} top={() => 860} />
  </AbsoluteFill>
);
const FilmeInteiro: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Filme />
    <Caption W={WF as Word[]} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    {/* capítulos 0 «la esquela» e 1 «el hombre que nadie quiso» (114,2 s = 3426 quadros): Kling + fotos com vida + provas reais */}
    <Composition id="EdtEcr3lAbertura" component={Abertura} durationInFrames={QUADROS_ABERTURA} fps={FPS} width={1920} height={1080} />
    {/* o filme inteiro (caps. 0–10 + tela final): cada capítulo em cap<N>.tsx */}
    <Composition id="EdtEcr3lFilme" component={FilmeInteiro} durationInFrames={QUADROS_FILME} fps={FPS} width={1920} height={1080} />
  </>
));
