// O palco da v4: um plano = câmera + luz + quem está em cena, tudo função do tempo. `Filme` escolhe o plano do instante e aplica o acabamento.
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { SMAA, EffectComposer, DepthOfField, HueSaturation, Vignette, N8AO, BrightnessContrast, Bloom } from "@react-three/postprocessing";
import { Effect } from "postprocessing";
import { useFonts } from "../Beats";
import { MotionBlur } from "../fx";
import { Ator, AtorP, segue } from "./ator";
import { Def, Pose, World, fala, semSalto, viva } from "./atuar";
import { V3, cl, dist3 } from "./num";
import { comPolo } from "./cotovelos";
import VOZ from "./voz.json";
import { ARTE, poeArte } from "../pecas/arte";
import { Magro } from "../pecas/magro";
import { Ambiente } from "../pecas/luz";
import { LUME, PELE, TETO, useTexturas } from "../pecas/materia";
import { CABELO } from "../pecas/cabelo";
import { Limpa } from "../cidade/ar";

export type Cam = { p: V3; l: V3; fov: number; roll?: number; near?: number; far?: number };
export type Ctx = { t: number; /** segundos desde o corte */ tt: number; /** duração do plano */ d: number; f: number };
export type Saida = { cam: Cam; nos: React.ReactNode; luz?: React.ReactNode; /** foco: ponto do mundo ou distância; faixa nítida em metros; tamanho do desfoque */ foco?: V3 | number; faixa?: number; boke?: number; ao?: number;
  borra?: { dir?: [number, number]; zoom?: number }; ca?: number; dom?: React.ReactNode; sat?: number; contraste?: number; vin?: number; nevoa?: [string, number, number]; tremor?: [number, number, number]; /** filtro CSS sobre a imagem 3D (foto antiga, noite) */ filtro?: string; /** 2 = arte nova (matéria, sombra macia, cenário sem contorno). Ver src/pecas/LEIA.md */ arte?: 1 | 2 };
export type Plano = { id: string; t0: number; f: (c: Ctx) => Saida };

/** energia da voz do Johnny no instante t (0..1), para a boca de quem fala */
/** energia da voz do filme em uso: o ep. 1 por padrão; cada episódio troca `fonteVoz.v` antes de desenhar */
export const fonteVoz = { v: VOZ as number[] };
export const voz = (t: number) => { const x = t * 50, i = Math.floor(x), a = fonteVoz.v[i] ?? 0, b = fonteVoz.v[i + 1] ?? 0; return (a + (b - a) * (x - i)) / 99; };
/** plano em cena, para o polo do cotovelo (`cotovelos.ts`) */
export const PlanoId = React.createContext("");
/** boneco com vida (respira, pisca), mola no cabelo e, se `diz`, boca na voz */
export const Vivo: React.FC<Omit<AtorP, "p" | "w" | "sec"> & { at: (t: number) => { p: Pose; w: World }; t0: number; seed?: number; vida?: number; diz?: [number, number]; molas?: { k?: number; c?: number; g?: number }; semMola?: boolean }> = ({ at, t0, seed = 0, vida = 1, diz, molas, semMola, ...r }) => {
  const plano = React.useContext(PlanoId), s = at(r.t), w = comPolo(plano, r.d.id, s.w); const Q = (u: number) => viva(semSalto(at, u, t0), u, seed, vida); let p = Q(r.t);
  /* piscada limpa: no quadro do meio, a fresta com íris lia mancha (TP2, 24/12 14h38). Olho em movimento fica fechado até passar da metade; olho apertado parado (força, tédio) não muda */
  for (const o of ["o0", "o1"] as const) if (p[o] > 0.03 && p[o] < 0.5 && Math.abs(Q(Math.max(t0, r.t - 0.04))[o] - Q(r.t + 0.04)[o]) > 0.25) p = { ...p, [o]: 0 };
  if (diz && r.t >= diz[0] && r.t <= diz[1]) p = fala(p, voz(r.t), r.t * 21);
  return <Ator {...r} p={p} w={w} sec={semMola ? [0, 0] : segue(r.d, at, r.t, t0, molas)} />;
};
const Lente: React.FC<{ c: Cam; tr?: [number, number, number]; nevoa?: Saida["nevoa"] }> = ({ c, tr = [0, 0, 0], nevoa }) => {
  const { camera, scene } = useThree(), q = camera as THREE.PerspectiveCamera, D = dist3(c.p, c.l); q.fov = c.fov; q.near = c.near ?? Math.max(0.0004, Math.min(0.08, D * 0.03)); q.far = c.far ?? 900; q.up.set(0, 1, 0); q.position.set(...c.p); q.lookAt(...c.l); if (c.roll) q.rotateZ(c.roll);
  const h = D * Math.tan((c.fov * Math.PI) / 360); q.translateX(tr[0] * h); q.translateY(tr[1] * h); q.rotateZ(tr[2] * 0.25); q.updateProjectionMatrix(); q.updateMatrixWorld(); scene.fog = nevoa ? new THREE.Fog(nevoa[0], nevoa[1], nevoa[2]) : null; return null;
};
/** arte 2: contraste em S, na cor da tela. Afunda a sombra e segura o claro: rosto branco não estoura como no contraste reto */
class CurvaS extends Effect { constructor() { super("CurvaS", "uniform float a; void mainImage(const in vec4 i, const in vec2 uv, out vec4 o) { vec3 c = clamp(i.rgb, 0., 1.); o = vec4(mix(c, c * c * (3. - 2. * c), a), i.a); }", { uniforms: new Map([["a", new THREE.Uniform(0)]]) }); (this as any).inputColorSpace = THREE.SRGBColorSpace; } }
const Curva: React.FC<{ a: number }> = ({ a }) => { const fx = React.useMemo(() => new CurvaS(), []); fx.uniforms.get("a")!.value = a; return <primitive object={fx} dispose={null} />; };
/** arte 2: no claro a luz rebate, então a sombra de contato pesa menos no branco (rosto e prato não ganham mancha de carvão) e segue funda na madeira. Oclusão com rebatida (Jimenez 2016), trocada dentro do N8AO */
const rebate = (p: any) => { if (!p || p.comRebate) return; p.comRebate = true; const faz = p.configureEffectCompositer.bind(p), troca = () => { const m = p.effectCompositerQuad.material; m.fragmentShader = m.fragmentShader.replace("void main() {", "vec3 rebate(float a, vec3 c) { c = clamp(c * 1.3, 0., 1.); return max(vec3(a), ((a * (2.0404 * c - .3324) - 4.7951 * c + .6417) * a + 2.7552 * c + .6903) * a); }\n    void main() {").replace(/mix\(sceneTexel\.rgb, aoApplied, 1\.0 - finalAo\)/g, "mix(aoApplied, sceneTexel.rgb, rebate(finalAo, sceneTexel.rgb))"); m.needsUpdate = true; };
  p.configureEffectCompositer = (...a: any[]) => { faz(...a); troca(); }; troca(); };
/** começa cada plano sem luz própria de rosto. Só ao montar: a luz do lugar pode ser constante (`const luz = <LuzX />`) e o React não a refaz; zerar a cada quadro apagava o tom do rosto do 2º quadro em diante */
const Zera: React.FC = () => { React.useMemo(() => { PELE.value.set(1, 0, 0); LUME.value.w = 0; CABELO.value.set(1, 0); }, []); return null; };
/** `leve` = prévia: sem oclusão nem desfoque. `fixa` = a mesma tela para todos os planos (o navegador não recompila tudo a cada corte): só para conferência */
export const Tela: React.FC<{ s: Saida; chave: string; leve?: boolean; fixa?: boolean; w: number; h: number }> = ({ s, chave, leve, fixa, w, h }) => {
  const temTx = useTexturas(s.arte === 2); poeArte(s.arte ?? 1); const a2 = s.arte === 2; TETO.value = a2 ? 1 : 0; chave = `${chave}|${ARTE.v}`;
  const foco = s.foco === undefined ? dist3(s.cam.p, s.cam.l) : typeof s.foco === "number" ? s.foco : dist3(s.cam.p, s.foco);
  if (!temTx) return <AbsoluteFill />;
  return (<AbsoluteFill style={{ background: "#2f86e6", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, filter: s.filtro }}><ThreeCanvas key={fixa ? "fixa" : chave} frameloop={(globalThis as any).__umaVez ? "demand" : undefined} width={w} height={h} shadows flat linear={false} gl={{ antialias: !!leve, stencil: false, preserveDrawingBuffer: true }} camera={{ fov: s.cam.fov, position: s.cam.p, near: 0.01, far: 900 }}>
      <Lente c={s.cam} tr={s.tremor} nevoa={s.nevoa} /><PlanoId.Provider key={chave} value={chave.split("|")[0]}><Zera />{a2 ? <><Ambiente />{(globalThis as any).__gordo ? null : <Magro />}</> : null}{s.luz}{s.nos}</PlanoId.Provider>
      {leve ? null : <EffectComposer multisampling={(globalThis as any).__ms ?? ((globalThis as any).__rapido ? 0 : 4)}>
        {a2 ? <Limpa /> : <></>}
        <N8AO key={a2 ? "a2" : "a1"} ref={a2 ? rebate : undefined} denoiseSamples={a2 ? 8 : 4} aoRadius={(s.ao ?? foco * 0.12) * (a2 ? 0.5 : 0.62)} distanceFalloff={0.8} intensity={a2 ? 2.2 : 0.95} color={a2 ? "#4a1f1c" : "#4a3a86"} halfRes={!a2 || !!(globalThis as any).__rapido} />
        <DepthOfField worldFocusDistance={foco} worldFocusRange={s.faixa ?? foco * 0.7} bokehScale={(s.boke ?? 1.6) * (h / 1080)} />
        <MotionBlur ca={s.ca ?? 0} dir={s.borra?.dir} zoom={s.borra?.zoom} />
        {a2 ? <Bloom mipmapBlur luminanceThreshold={1.15} luminanceSmoothing={0.05} intensity={1.3} radius={0.72} /> : <></>}
        <HueSaturation saturation={(s.sat ?? 0.08) + (a2 ? 0.1 : 0)} /><BrightnessContrast brightness={0} contrast={s.contraste ?? 0.03} />{a2 ? <Curva a={0.35} /> : <></>}<Vignette offset={0.36} darkness={s.vin ?? 0.32} />{(globalThis as any).__aa === 2 ? <SMAA /> : <></>}
      </EffectComposer>}
    </ThreeCanvas></div>
    {s.dom ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>{s.dom}</div> : null}
  </AbsoluteFill>);
};
/** ar entre as coisas: o que está longe clareia um pouco (perspectiva do ar). `ids` = só estes planos; sem lista, todos */
export const comAr = (ps: Plano[], ids: string[] | null, nevoa: [string, number, number] = ["#cfe8ff", 10, 120]): Plano[] => ps.map((p) => (ids && !ids.includes(p.id) ? p : { ...p, f: (c: Ctx) => { const s = p.f(c); return s.nevoa === undefined ? { ...s, nevoa } : s; } }));
export const planoEm = (ps: Plano[], t: number, fim: number): [Plano, Ctx] => { let i = ps.length - 1; while (i > 0 && t < ps[i].t0 - 1e-6) i--; const p = ps[i], t1 = ps[i + 1]?.t0 ?? fim; return [p, { t, tt: Math.max(0, t - p.t0), d: t1 - p.t0, f: 0 }]; };
/** `lista` = segundos avulsos, um por quadro (fotos de conferência) */
export const Filme: React.FC<{ planos: Plano[]; de?: number; fim: number; leve?: boolean; lista?: number[] }> = ({ planos, de = 0, fim, leve, lista }) => {
  const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : de + fr / fps, [p, c] = planoEm(planos, t, fim); c.f = Math.round(t * 25);
  return ok ? <Tela s={p.f(c)} chave={p.id} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />;
};
void cl;
