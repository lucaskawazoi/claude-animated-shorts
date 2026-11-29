// Mundo do episódio «cisterna» (Mundo em Peças, MEP26): a cisterna de placas do sertão, peça por peça.
// Casa de brinquedo no chão de terra seca; a água do telhado desce pela calha (com coador), pelo cano, passa pelo cano em pé do
// descarte (a bolinha boia e ajuda a fechar) e cai na cisterna redonda, enterrada até 2/3 — uma vala na frente mostra a parte
// enterrada. Tampa com cadeado e bomba de mão em cima. Na conta: 1 m² de telhado × 1 mm = 1 litro, a cisterna cheia, a família
// de cinco e um campo de cisternas visto do alto.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, Sph, V3, clamp, ease, lerp, outBack, prog, rnd } from "../../toy/kit";
import { Clouds, Hills, Sky } from "../../toy/scenery";
import { COSTUMES, Crowd } from "../../toy/worker";
import { T } from "./cues";

const PI = Math.PI;
export const SIDE: V3 = [-3.6, 0, 3.6]; // onde o operário fala
export const C: V3 = [9.6, 0, 0.5]; // a cisterna
const CR = 2.4, CH = 3.2, CTOP = CH / 3; // raio, altura, topo acima do chão (2/3 enterrada)
const TJ: V3 = [5.6, 3.0, 0.5]; // o tê: desce do telhado, vai para o descarte e para a cisterna
const FX = 5.6, FY0 = 0.4, FY1 = 2.75; // cano em pé do descarte
export const FIELD: V3 = [0, 0, -120]; // o campo de cisternas (conta)
const GR = { x0: C[0] - 3.4, x1: C[0] + 3.4, z0: C[2], z1: C[2] + 4.6 }; // a vala da frente

const pk = (t: number, t0: number, d = 0.4) => (t < t0 ? 0 : outBack(prog(t, t0, t0 + d)));
const pulse = (t: number, a: number, b: number) => (t > a && t < b ? 0.55 + 0.45 * Math.sin((t - a) * 7) : 0);
const hookOn = (t: number) => t < T.monta; // até o corte exato: antes, 1–2 quadros mostravam a casa sem telhado
const between = (t: number, a: number, b: number) => t > a && t < b;

/** textura de texto em canvas */
const useTextTex = (lines: [string, string, number][], w = 512, h = 160, bg = "#f7f3e8") => useMemo(() => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d")!; g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach(([txt, col, px], i) => { g.fillStyle = col; g.font = `bold ${px}px Arial, sans-serif`; g.fillText(txt, w / 2, (h * (i + 0.5)) / lines.length + 4); });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []); // eslint-disable-line react-hooks/exhaustive-deps
const TextPlane: React.FC<{ lines: [string, string, number][]; p: V3; w: number; h: number; r?: V3; bg?: string; glow?: number }> = ({ lines, p, w, h, r, bg, glow = 0.4 }) => {
  const tex = useTextTex(lines, 512, Math.round((512 * h) / w), bg);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: glow }), [tex, glow]);
  return <mesh position={p} rotation={r} material={m}><planeGeometry args={[w, h]} /></mesh>;
};

// ---------------------------------------------------------------- água: níveis no tempo
/** nível do descarte (0 a 1): enche com a primeira água */
const flushAt = (t: number) => (hookOn(t) ? 1 : t < T.primeira ? 0 : ease(t, T.primeira, T.enche + 0.7));
/** nível da cisterna (0 a 1) */
const levelAt = (t: number) => {
  if (hookOn(t)) return 0.72;
  if (t < T.daiPraFrente) return 0.18;
  if (t < T.conta) return lerp(0.18, 0.55, ease(t, T.daiPraFrente, T.z2)) - 0.05 * ease(t, T.bomba + 0.4, T.agoraSim);
  return lerp(0.5, 0.97, ease(t, T.telhado40 + 0.6, T.enchem + 1.2));
};
const rainOn = (t: number) => between(t, T.folha - 0.6, T.z2 - 0.3) || between(t, T.cadaMm, T.enchem + 1.4);
/** cor da água que desce: suja na primeira chuva, limpa depois que o descarte encheu */
const dirtyAt = (t: number) => between(t, T.lava - 0.3, T.enche + 0.6);

/** partículas seguindo um caminho (polilinha), com fase em loop */
const Flow: React.FC<{ t: number; pts: V3[]; n: number; c: string; speed?: number; rad?: number }> = ({ t, pts, n, c, speed = 0.9, rad = 0.13 }) => {
  const segs = pts.slice(1).map((b, i) => { const a = pts[i]; return { a, b, L: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) }; });
  const tot = segs.reduce((s, x) => s + x.L, 0);
  return (
    <G>
      {Array.from({ length: n }, (_, k) => {
        let d = (((t * speed + k / n) % 1) + 1) % 1 * tot;
        const sg = segs.find((x) => (d <= x.L ? true : ((d -= x.L), false))) ?? segs[segs.length - 1];
        const u = clamp(d / sg.L);
        return <Sph key={k} rad={rad} p={[lerp(sg.a[0], sg.b[0], u), lerp(sg.a[1], sg.b[1], u), lerp(sg.a[2], sg.b[2], u)]} c={c} o={{ emissive: c, ei: 0.25 }} cast={false} />;
      })}
    </G>
  );
};

// ---------------------------------------------------------------- chão do sertão, com a vala da frente
const Ground: React.FC = () => (
  <>
    <Box s={[200, 0.2, 200]} p={[GR.x0 - 100, -0.1, 0]} c="#dcb27a" cast={false} />
    <Box s={[200, 0.2, 200]} p={[GR.x1 + 100, -0.1, 0]} c="#dcb27a" cast={false} />
    <Box s={[GR.x1 - GR.x0, 0.2, 100]} p={[(GR.x0 + GR.x1) / 2, -0.1, GR.z0 - 50]} c="#dcb27a" cast={false} />
    <Box s={[GR.x1 - GR.x0, 0.2, 100]} p={[(GR.x0 + GR.x1) / 2, -0.1, GR.z1 + 50]} c="#dcb27a" cast={false} />
    {/* a vala: fundo e paredes de terra */}
    <Box s={[GR.x1 - GR.x0, 0.2, GR.z1 - GR.z0]} p={[(GR.x0 + GR.x1) / 2, -CH + CTOP - 0.1, (GR.z0 + GR.z1) / 2]} c="#a8774a" cast={false} />
    <Box s={[0.2, CH - CTOP, GR.z1 - GR.z0]} p={[GR.x0, -(CH - CTOP) / 2, (GR.z0 + GR.z1) / 2]} c="#b5834f" cast={false} />
    <Box s={[0.2, CH - CTOP, GR.z1 - GR.z0]} p={[GR.x1, -(CH - CTOP) / 2, (GR.z0 + GR.z1) / 2]} c="#b5834f" cast={false} />
    <Box s={[GR.x1 - GR.x0, CH - CTOP, 0.2]} p={[(GR.x0 + GR.x1) / 2, -(CH - CTOP) / 2, GR.z1]} c="#b5834f" cast={false} />
    {/* mandacarus e moitas secas */}
    {[[-14, -10], [18, -14], [-20, 6], [22, 8], [-9, -22]].map(([x, z], i) => (
      <G key={i} p={[x, 0, z]}>
        <Cyl rt={0.55} h={6} p={[0, 3, 0]} c="#4f8f3a" seg={10} />
        <Cyl rt={0.4} h={2.2} p={[1.1, 3.6, 0]} c="#4f8f3a" seg={8} /><Box s={[1.1, 0.5, 0.5]} p={[0.6, 2.6, 0]} c="#4f8f3a" />
        <Cyl rt={0.4} h={1.8} p={[-1.0, 4.2, 0]} c="#4f8f3a" seg={8} /><Box s={[1.0, 0.5, 0.5]} p={[-0.5, 3.3, 0]} c="#4f8f3a" />
      </G>
    ))}
    {Array.from({ length: 14 }, (_, i) => <Sph key={i} rad={0.6 + rnd(i) * 0.5} sc={[1, 0.6, 1]} p={[-30 + rnd(i + 3) * 60, 0.3, -30 + rnd(i + 7) * 25]} c="#9a7a4e" cast={false} />)}
  </>
);

// ---------------------------------------------------------------- a casa: telhado, calha com coador, cano até o tê
const House: React.FC<{ t: number }> = ({ t }) => {
  const a = (t0: number) => (hookOn(t) ? 1 : pk(t, t0, 0.45));
  const sRoof = a(T.monta), sCalha = a(T.calha), sCano = a(T.cano);
  const dirt = hookOn(t) ? 0 : t < T.lava ? 1 : 1 - ease(t, T.lava + 0.3, T.enche);
  const roofGlow = between(t, T.telhado40, T.governo) ? ease(t, T.telhado40, T.telhado40 + 0.4) : 0; // ponytail: destaque fixo (o pulso piscava de cor)
  const coador = hookOn(t) ? 1 : ease(t, T.coador, T.coador + 0.4);
  return (
    <G>
      {/* paredes, porta, janela */}
      <Box s={[10, 4, 7]} p={[0, 2, -6]} c="#f4efe4" />
      <Box s={[1.4, 2.4, 0.1]} p={[-2, 1.2, -2.45]} c="#3c7ad6" />
      <Box s={[1.6, 1.2, 0.1]} p={[2.4, 2.4, -2.45]} c="#3c7ad6" />
      {/* telhado de telha: a água da frente desce para a calha */}
      <G sc={[1, Math.max(0.001, sRoof), 1]}>
        <Box s={[11, 0.25, 4.6]} p={[0, 5.1, -3.95]} r={[0.48, 0, 0]} c="#c8553a" o={{ emissive: "#ff9a3c", ei: 0.45 * roofGlow }} />
        <Box s={[11, 0.25, 4.6]} p={[0, 5.1, -8.05]} r={[-0.48, 0, 0]} c="#b34a31" />
        {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[0.08, 0.06, 4.4]} p={[-4.8 + i * 1.2, 5.25, -3.95]} r={[0.48, 0, 0]} c="#a8432c" cast={false} />)}
        {/* sujeira do telhado (poeira, folhas, cocô de passarinho) que a primeira chuva lava */}
        {dirt > 0.02 ? Array.from({ length: 56 }, (_, i) => {
          const u = rnd(i), v = rnd(i + 11), z = -2.3 - v * 3.6, y = 4.15 + (-2.3 - z) * 0.52;
          return <Box key={`d${i}`} s={[0.6, 0.1, 0.42].map((x) => x * dirt * (i % 4 === 2 ? 0.8 : 1)) as V3} p={[-5 + u * 10, y + 0.2, z]} r={[0.48, u * 3, 0]} c={["#6b4a26", "#5f8f3a", "#f7f7f0", "#4a3218"][i % 4]} cast={false} />;
        }) : null}
      </G>
      {/* calha na beira do telhado */}
      <G sc={Math.max(0.001, sCalha)} p={[0, 3.85, -1.75]}>
        <Box s={[11, 0.12, 0.6]} p={[0, -0.2, 0]} c="#9aa3ab" o={{ metal: 0.4 }} />
        <Box s={[11, 0.4, 0.08]} p={[0, 0, 0.28]} c="#9aa3ab" o={{ metal: 0.4 }} />
        {/* o coador: uma cestinha de tela na boca da calha */}
        <G p={[FX, -0.05, 0]} sc={Math.max(0.001, coador)}>
          <Cyl rt={0.42} rb={0.3} h={0.55} open c="#e8eef3" o={{ opacity: 0.55, side: "double", emissive: "#ffd23f", ei: 2 * pulse(t, T.coador, T.z1) }} cast={false} />
          {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.03, 0.55, 0.86]} r={[0, (k * PI) / 4, 0]} c="#cfd6dd" cast={false} />)}
        </G>
      </G>
      {/* cano: desce da calha, vem para a frente até o tê, segue para a cisterna */}
      <G sc={Math.max(0.001, sCano)}>
        <Cyl rt={0.18} h={0.9} p={[FX, 3.45, -1.75]} c="#e6e6e6" seg={12} />
        <Cyl rt={0.18} h={2.25} p={[FX, TJ[1], (-1.75 + TJ[2]) / 2]} r={[PI / 2, 0, 0]} c="#e6e6e6" seg={12} />
        <Cyl rt={0.18} h={C[0] - 1.2 - FX} p={[(FX + C[0] - 1.2) / 2, TJ[1], TJ[2]]} r={[0, 0, PI / 2]} c="#e6e6e6" seg={12} />
        <Cyl rt={0.18} h={TJ[1] - CTOP - 0.3} p={[C[0] - 1.2, (TJ[1] + CTOP + 0.3) / 2, TJ[2]]} c="#e6e6e6" seg={12} />
      </G>
    </G>
  );
};

// ---------------------------------------------------------------- o cano em pé do descarte, com a bolinha
const Flush: React.FC<{ t: number }> = ({ t }) => {
  const sh = hookOn(t) ? 1 : pk(t, T.emPe, 0.45);
  const f = flushAt(t), y = lerp(FY0 + 0.25, FY1 - 0.15, f);
  const hi = pulse(t, T.emPe, T.primeira), shut = pulse(t, T.fechar, T.daiPraFrente);
  return (
    <G p={[FX, 0, TJ[2]]} sc={Math.max(0.001, sh)}>
      <Cyl rt={0.36} h={FY1 - FY0} p={[0, (FY0 + FY1) / 2, 0]} c="#cfe8ff" o={{ opacity: 0.35, side: "double", emissive: "#ffd23f", ei: 1.2 * hi, depthWrite: false }} cast={false} />
      <Cyl rt={0.32} h={Math.max(0.01, y - FY0)} p={[0, (FY0 + y) / 2, 0]} c={t < T.daiPraFrente || hookOn(t) ? "#8a6a3e" : "#7a6040"} o={{ opacity: 0.85 }} cast={false} />
      <Sph rad={0.27} p={[0, y + 0.12, 0]} c="#ff7a1a" o={{ emissive: "#ff7a1a", ei: 0.3 + 1.6 * shut }} />
      <Cyl rt={0.4} h={0.25} p={[0, FY0 - 0.12, 0]} c="#9aa3ab" seg={14} />
      {/* o tê em cima */}
      <Sph rad={0.32} p={[0, TJ[1], 0]} c="#e6e6e6" o={{ emissive: "#ffd23f", ei: 1.5 * shut }} />
    </G>
  );
};

// ---------------------------------------------------------------- a cisterna (placas), cortada na frente para ver a água
const Cistern: React.FC<{ t: number }> = ({ t }) => {
  const sh = hookOn(t) ? 1 : pk(t, T.cisterna, 0.5);
  const lv = levelAt(t), wh = lv * (CH - 0.3);
  const tampa = hookOn(t) ? 1 : pk(t, T.tampa, 0.4);
  const bomba = hookOn(t) ? 1 : pk(t, T.bomba, 0.4);
  const pumping = between(t, T.bomba + 0.3, T.agoraSim + 0.6);
  const lever = pumping ? 0.45 * Math.sin((t - T.bomba) * 6) : 0;
  const hiBuried = pulse(t, T.enterrada, T.tampa);
  const y0 = CTOP - CH; // fundo
  return (
    <G p={C} sc={Math.max(0.001, sh)}>
      {/* parede de placas, meio transparente para ver a água */}
      <Cyl rt={CR} h={CH} p={[0, y0 + CH / 2, 0]} c="#e4e2da" seg={28} open o={{ opacity: 0.38, side: "double", depthWrite: false }} cast={false} />
      {Array.from({ length: 4 }, (_, i) => <Cyl key={i} rt={CR + 0.02} h={0.05} p={[0, y0 + 0.8 * (i + 1), 0]} c="#c9c6bb" seg={28} open o={{ side: "double" }} cast={false} />)}
      <Cyl rt={CR} h={0.15} p={[0, y0 + 0.07, 0]} c="#c9c6bb" seg={28} />
      {/* a água */}
      <Cyl rt={CR - 0.08} h={Math.max(0.02, wh)} p={[0, y0 + 0.15 + wh / 2, 0]} c="#3d9be9" seg={28} o={{ opacity: 0.85, emissive: "#1e6fd0", ei: 0.25 }} cast={false} />
      {/* faixa da linha do chão (2/3 enterrada) */}
      <Cyl rt={CR + 0.06} h={0.08} p={[0, 0.02, 0]} c="#ffd23f" seg={28} open o={{ emissive: "#ffd23f", ei: 0.4 + 2 * hiBuried, side: "double" }} cast={false} vis={hiBuried > 0 || between(t, T.enterrada, T.chefe1)} />
      {/* cobertura em cúpula baixa */}
      <G p={[0, CTOP, 0]} sc={[1, 0.28, 1]}><Sph rad={CR + 0.05} hs={10} pl={PI / 2} c="#e9e7df" /></G>
      {/* tampa com cadeado */}
      <G p={[0.6, CTOP + 0.62, 0.4]} sc={Math.max(0.001, tampa)}>
        <Box s={[1.0, 0.16, 1.0]} c="#7f8a94" o={{ metal: 0.4 }} />
        <Box s={[0.28, 0.24, 0.12]} p={[0.2, 0.05, 0.56]} c="#ffd23f" o={{ metal: 0.5, emissive: "#ffd23f", ei: 1.5 * pulse(t, T.tampa, T.chefe1) }} />
        <Cyl rt={0.08} h={0.05} p={[0.2, 0.24, 0.56]} r={[PI / 2, 0, 0]} c="#c9a400" seg={10} cast={false} />
      </G>
      {/* bomba de mão: cano, alavanca e bica */}
      <G p={[-1.0, CTOP + 0.45, 0.6]} sc={Math.max(0.001, bomba)}>
        <Cyl rt={0.14} h={1.6} p={[0, 0.8, 0]} c="#2f5fb3" seg={12} />
        <Cyl rt={0.08} h={wh + CH - 0.3} p={[0, -(CH - 0.3) / 2, 0]} c="#2f5fb3" seg={8} o={{ opacity: 0.6 }} cast={false} />
        <G p={[0, 1.6, 0]} r={[0, 0, lever]}><Box s={[1.6, 0.1, 0.12]} p={[0.6, 0, 0]} c="#ffd23f" /></G>
        <Box s={[0.12, 0.12, 0.6]} p={[0, 1.3, 0.3]} c="#2f5fb3" />
        {pumping ? <Flow t={t} pts={[[0, 1.25, 0.6], [0, 0.0, 0.85]]} n={6} c="#4fb3ff" speed={1.6} rad={0.09} /> : null}
      </G>
      {/* balde ao pé da bomba */}
      <G p={[-1.0, CTOP + 0.2, 1.7]} sc={Math.max(0.001, hookOn(t) ? 1 : pk(t, T.bomba, 0.4))}>
        <Cyl rt={0.4} rb={0.32} h={0.6} c="#ff6b2e" seg={14} open o={{ side: "double" }} />
        <Cyl rt={0.36} h={0.05} p={[0, -0.05 + 0.45 * ease(t, T.bomba + 0.4, T.agoraSim + 0.4), 0]} c="#4fb3ff" seg={14} cast={false} />
      </G>
    </G>
  );
};

// ---------------------------------------------------------------- chuva e água correndo
const Rain: React.FC<{ t: number }> = ({ t }) => {
  if (!rainOn(t)) return null;
  return <G>{Array.from({ length: 90 }, (_, k) => { const ph = (t * 1.3 + rnd(k)) % 1; return <Box key={k} s={[0.04, 0.5, 0.04]} p={[-12 + rnd(k + 1) * 26, 14 - ph * 14, -10 + rnd(k + 2) * 18]} c="#bfe3ff" o={{ opacity: 0.7 }} cast={false} />; })}</G>;
};
const Water: React.FC<{ t: number }> = ({ t }) => {
  if (!rainOn(t)) return null;
  const dirty = dirtyAt(t), c = dirty ? "#8a6a3e" : "#4fb3ff";
  const roof: V3[] = [[-4.5, 3.95, -1.75], [FX, 3.95, -1.75], [FX, TJ[1], -1.75], [FX, TJ[1], TJ[2]]];
  const toCistern: V3[] = [TJ, [C[0] - 1.2, TJ[1], TJ[2]], [C[0] - 1.2, CTOP + 0.2, TJ[2]], [C[0] - 1.2, CTOP - CH + 0.4 + levelAt(t) * (CH - 0.3), TJ[2]]];
  const toFlush: V3[] = [TJ, [FX, lerp(FY0 + 0.3, FY1, flushAt(t)), TJ[2]]];
  const flushing = between(t, T.primeira - 0.2, T.enche + 0.7);
  return (
    <G>
      <Flow t={t} pts={roof} n={14} c={c} speed={0.7} />
      {flushing ? <Flow t={t} pts={toFlush} n={5} c="#8a6a3e" speed={1.1} /> : null}
      {!flushing && t > T.daiPraFrente - 0.2 || t > T.conta ? <Flow t={t} pts={toCistern} n={10} c="#4fb3ff" speed={0.8} /> : null}
    </G>
  );
};

/** folhas descendo a calha; o coador segura */
const Leaves: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.folha - 0.3 || t > T.poeira + 0.5) return null;
  return (
    <G>
      {Array.from({ length: 7 }, (_, k) => {
        const start = T.folha + k * 0.45, u = clamp((t - start) / 2.2), caught = t > T.coador;
        const x = caught ? FX - 0.1 + (rnd(k) - 0.5) * 0.4 : lerp(-4.5, FX, u);
        const y = caught ? 3.95 + 0.06 * k : 3.95;
        if (t < start) return null;
        return <Box key={k} s={[0.45, 0.04, 0.25]} p={[x, y, -1.75 + (rnd(k + 3) - 0.5) * 0.3]} r={[0, rnd(k) * 3, 0.2]} c={k % 2 ? "#6f9f3a" : "#9a7a2e"} cast={false} />;
      })}
    </G>
  );
};

// ---------------------------------------------------------------- a conta: 1 m² × 1 mm = 1 L; a família; o campo de cisternas
const MeterSquare: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.cadaMm - 0.3 || t > T.telhado40 + 0.2) return null;
  const s = pk(t, T.cadaMm, 0.4), w = ease(t, T.cadaMm + 0.6, T.litro + 0.3), bottle = pk(t, T.litro, 0.4);
  return (
    <G p={[-7, 0, 6]}>
      <G sc={Math.max(0.001, s)}>
        <Box s={[3, 0.2, 3]} p={[0, 0.1, 0]} c="#c8553a" />
        {[-1.45, 1.45].map((x) => <Box key={x} s={[0.1, 0.5, 3]} p={[x, 0.35, 0]} c="#9aa3ab" />)}
        {[-1.45, 1.45].map((z) => <Box key={z} s={[3, 0.5, 0.1]} p={[0, 0.35, z]} c="#9aa3ab" />)}
        <Box s={[2.8, 0.02 + 0.12 * w, 2.8]} p={[0, 0.22 + 0.06 * w, 0]} c="#4fb3ff" o={{ opacity: 0.85 }} cast={false} />
        <TextPlane lines={[["1 m²", "#1c1208", 80]]} p={[0, 0.62, 1.52]} w={1.6} h={0.5} bg="#ffd23f" />
      </G>
      <G p={[2.6, 0, 0]} sc={Math.max(0.001, bottle)}>
        <Cyl rt={0.42} h={1.5} p={[0, 0.75, 0]} c="#bfe3ff" seg={16} o={{ opacity: 0.7 }} />
        <Cyl rt={0.18} h={0.35} p={[0, 1.65, 0]} c="#bfe3ff" seg={12} o={{ opacity: 0.7 }} />
        <Cyl rt={0.4} h={1.2} p={[0, 0.65, 0]} c="#3d9be9" seg={16} cast={false} />
        <TextPlane lines={[["1 LITRO", "#ffffff", 70]]} p={[0, 0.8, 0.46]} w={1.5} h={0.47} bg="#1e6fd0" />
      </G>
    </G>
  );
};
const FAM = { ...COSTUMES.mep };
const Family: React.FC<{ t: number }> = ({ t }) => {
  const hook = t > T.familia - 0.05 && t < T.bora - 0.05; // «essa família»: os 5 juntos, de frente, acima da legenda
  if (!hook && (t < T.familia5 - 0.3 || t > T.governo + 0.1)) return null;
  const list = Array.from({ length: 5 }, (_, i) => ({ p: (hook ? [C[0] - 0.4 + (i - 2) * 0.65, 0, C[2] + 6.2] : [C[0] - 2.8 + i * 1.0, 0, C[2] + 6.2]) as V3, yaw: 0.2, pose: (i % 2 ? "present" : "cheer") as "present" | "cheer", ph: i * 0.3 }));
  return <Crowd list={hook ? list : list.filter((_, i) => t > T.familia5 + i * 0.18)} t={t} c={FAM} scale={0.72} />;
};
const Field: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.governo - 0.4 || t >= T.voce) return null;
  const n = Math.floor(lerp(20, 400, ease(t, T.governo, T.voce - 0.8)));
  return (
    <G p={FIELD}>
      <Box s={[260, 0.2, 260]} p={[0, -0.05, 0]} c="#d6aa70" cast={false} />
      {Array.from({ length: n }, (_, k) => {
        const i = k % 20, j = Math.floor(k / 20);
        return (
          <G key={k} p={[(i - 9.5) * 9 + (rnd(k) - 0.5) * 3, 0, (j - 9.5) * 9 + (rnd(k + 5) - 0.5) * 3]}>
            <Box s={[3.2, 1.8, 2.6]} p={[-2.6, 0.9, -1.4]} c="#f4efe4" cast={false} />
            <Box s={[3.6, 0.2, 3.0]} p={[-2.6, 2.0, -1.4]} c="#c8553a" cast={false} />
            <Cyl rt={1.1} h={0.6} p={[0, 0.3, 0]} c="#e9e7df" seg={12} cast={false} />
          </G>
        );
      })}
    </G>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => {
  const field = t > T.governo - 0.1 && t < T.voce;
  return (
    <>
      <Sky top="#2f86e8" mid="#7cc0f7" low="#f3e6c8" />
      <Hills c={["#c79a5e", "#b98b52"]} z={-150} n={30} x0={-120} flat={0.5} />
      <Clouds t={t} n={rainOn(t) ? 14 : 6} y={30} />
      {field ? <Field t={t} /> : (
        <>
          <Ground />
          <House t={t} />
          <Flush t={t} />
          <Cistern t={t} />
          <Rain t={t} />
          <Water t={t} />
          <Leaves t={t} />
          <MeterSquare t={t} />
          <Family t={t} />
        </>
      )}
    </>
  );
};
