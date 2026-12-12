// Amostra adulta do «The Economics Of», VERSÃO A («Bonecos adultos», 11/12/2026): composição EconomicsAdultoA = os planos
// de ./adulto-a + etiquetas de quem fala + aviso «Fictional characters · real numbers» + legenda em frases curtas.
// 1920×1080, 30 qps, duração = fim da última palavra + 0,8 s. PROPS='{"caixas":true}' desenha as caixas dos números
// (vermelho, com a margem de 60 px tracejada) e da gente (azul) das janelas de NUMEROS — só para conferir quadros parados.
// Quadro parado (motor): TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-adulto-a.tsx COMP=EconomicsAdultoA CONC=2
//   node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { FPS, setFrame } from "./motor";
import { ETIQUETAS, FIM, NUMEROS, SHOTS, WS } from "./adulto-a";
import { AvisoA, EtiquetaA, FilmA, Legenda, carregaFontes, frases } from "./pecas-adulto-a";

setFrame(1920, 1080, "economics/");
carregaFontes();
const FR = frases(WS);

const Caixas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ativos = NUMEROS.filter((n) => t >= n.t0 && t <= n.t1);
  const r = ([x, y, w, h]: number[], cor: string, tr = false, m = 0) => (
    <div style={{ position: "absolute", left: x - m, top: y - m, width: w + 2 * m, height: h + 2 * m, border: `3px ${tr ? "dashed" : "solid"} ${cor}`, boxSizing: "border-box" }} />
  );
  return (
    <AbsoluteFill>
      {ativos.map((n) => (
        <React.Fragment key={n.id}>
          {r(n.caixa, "#ff2a2a")}{r(n.caixa, "rgba(255,60,60,.6)", true, 60)}
          {n.gente.map((g, i) => <React.Fragment key={i}>{r(g, "#2a7bff")}</React.Fragment>)}
          <div style={{ position: "absolute", left: n.caixa[0], top: n.caixa[1] - 30, color: "#ff2a2a", fontSize: 22, fontFamily: "monospace", background: "#fff" }}>{n.id} {n.t0}–{n.t1}</div>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const AdultoA: React.FC<{ caixas?: boolean }> = ({ caixas }) => (
  <AbsoluteFill>
    <FilmA shots={SHOTS} />
    {ETIQUETAS.map((e) => <EtiquetaA key={e.nome} {...e} />)}
    <AvisoA />
    <Legenda F={FR} fora={NUMEROS.map((n) => [n.t0, n.t1] as [number, number])} />
    {caixas ? <Caixas /> : null}
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EconomicsAdultoA" component={AdultoA} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ caixas: false }} />
));
