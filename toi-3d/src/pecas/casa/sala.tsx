// A SALA DA CASA (arte 2). Mesma planta e mesmas props da `Sala5` do TP5; peças soltas com as mesmas props das velhas. A porta da rua já vem fechada; para abrir ou tremer, passe `folha={<FolhaRua … />}` (`sala-porta.tsx`); o sofá também.
import { FolhaRua } from "./sala-porta";
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../../v4/num";
import { Traco } from "../../v4/malha";
import { Dir } from "../../v4/luz";
import { Ambiente } from "../luz";
import { CORT, LAMP5, SX } from "./planta-sala";
import { Abajur2, CaoDePano, CestaDeLa, Mesinha, PoltronaVo, Tapete2, Televisao } from "./sala-moveis";
import { Cortina, Luar, ParedeL, ParedeN, ParedeO, ParedeS, Tacos, Teto } from "./sala-parede";
export * from "./planta-sala";
export { Abajur2, Bule2, CaoDePano, CestaDeLa, Mesinha, PoltronaVo, TampaBule, Tapete2, Televisao, Toalhinha } from "./sala-moveis";
export { Cortina, Desenho, RelogioParede, Retrato } from "./sala-parede";

type Pano = React.ComponentProps<typeof Cortina>;
export type SalaP = { t: number; cam: V3; /** paredes e teto a tirar: N S L O T */ sem?: string; /** a porta da rua, já no lugar do mundo */ folha?: React.ReactNode; hora?: number; ab?: number; cort?: Pano | Omit<Pano, "t"> | false; bule?: false | [number, number, number]; depois?: boolean; chuva?: number; semPolt?: boolean; semMesinha?: boolean; semAbajur?: boolean; semCao?: boolean; caoBoca?: number; tapete?: boolean; rua?: boolean; children?: React.ReactNode;
  /** televisão em cima da cômoda: true = desligada, número = quanto acesa */ tv?: boolean | number; semCesta?: boolean; /** de manhã: céu claro na janela, sol no chão, abajur apagado (luz: `LuzSalaDia`) */ dia?: boolean; /** luar da janela no chão, 0..1 */ luar?: number };
/** a sala inteira. Junto: `luz: <LuzSala alvo={…} />` */
export const Sala: React.FC<SalaP> = ({ t, cam, sem = "", folha, dia, hora = dia ? 9.2 : 20.35, ab = dia ? 0 : 1, cort, bule = [0, 0, 0], depois, chuva = dia ? 0 : 1, semPolt, semMesinha, semAbajur, semCao, caoBoca, tapete = true, rua, tv, semCesta, luar = 1, children }) => { const n = (l: string) => !sem.includes(l);
  return (<Traco.Provider value={0.011}><Tacos tapete={tapete} />{tapete ? <Tapete2 /> : null}{n("T") ? <Teto /> : null}{n("N") ? <ParedeN hora={hora} t={t} depois={depois} /> : null}{n("S") ? <><ParedeS depois={depois} chuva={chuva} rua={rua} dia={dia} t={t} folha={folha ?? <FolhaRua t={t} />} /></> : null}<Luar dia={dia} k={luar * mix(1, 0.6, ab)} />{n("O") ? <ParedeO depois={depois} /> : null}{n("L") ? <ParedeL depois={depois} /> : null}
    {cort === false ? null : <Cortina {...(cort as any)} t={(cort as any)?.t ?? t} />}{semPolt ? null : <PoltronaVo />}{semPolt || semCesta ? null : <CestaDeLa />}{semAbajur ? null : <Abajur2 cam={cam} ac={ab} t={t} />}{semMesinha ? null : <Mesinha bule={bule} />}{semCao ? null : <CaoDePano boca={caoBoca} />}{tv === undefined || tv === false ? null : <Televisao p={[SX - 0.2, 0.581, 0.33]} ry={-Math.PI / 2} s={0.86} liga={tv === true ? 0 : tv} />}{children}</Traco.Provider>); };

/** foco com alvo próprio: a sombra é a da cúpula, da poltrona, da cortina */
const Foco: React.FC<{ p: V3; a: V3; c: string; i: number; ang: number; pen: number; sombra?: boolean; dist: number }> = ({ p, a, c, i, ang, pen, sombra, dist }) => { const l = React.useRef<THREE.SpotLight>(null), alvo = React.useMemo(() => new THREE.Object3D(), []); return (<><primitive object={alvo} position={a} /><spotLight ref={l} position={p} target={alvo} color={c} intensity={i} angle={ang} penumbra={pen} distance={dist} decay={0.7} castShadow={sombra} shadow-mapSize={[1024, 1024]} shadow-camera-near={0.12} shadow-camera-far={5} shadow-bias={-0.0012} shadow-normalBias={0.012} shadow-radius={5} /></>); };
/** a luz da sala, com as mesmas props da `Luz5`: o abajur faz a noite (leque de verdade na parede, poça no chão), o resto é penumbra lilás. `ab` = abajur aceso 0..1 */
export const LuzSala: React.FC<{ alvo: V3; r?: number; k?: number; ab?: number; dir?: V3; amb?: number }> = ({ alvo, r = 2.6, k = 1, ab = 1, dir = [0.42, 0.95, 0.85], amb = 1 }) => { const [x, y, z] = LAMP5; return (<><Ambiente a={ab > 0.3 ? "noite" : "abajur"} i={mix(0.3, 0.42, ab) * k} /><hemisphereLight args={["#a9a0ff", "#a8566e", mix(0.95, 0.62, ab) * k * amb]} /><Dir dir={dir} alvo={alvo} c="#ffd9ac" i={mix(0.42, 1.2, ab) * k} r={r} far={16} sombra mole={0.34} />
  {ab > 0.01 ? <><Foco p={[x, y - 0.02, z]} a={[x, 0, z]} c="#ffa850" i={5 * ab * k} ang={1.06} pen={0.3} sombra dist={5} /><Foco p={[x, y + 0.0, z]} a={[x, 3, z]} c="#ffa54c" i={4.6 * ab * k} ang={0.8} pen={0.22} dist={3} /><pointLight position={[x, y, z + 0.1]} color="#ffab58" intensity={1.25 * ab * k} distance={3.4} decay={1.2} /></> : null}</>); };
/** a mesma sala de manhã: sol baixo pela janela, rebatida quente do chão */
export const LuzSalaDia: React.FC<{ alvo: V3; r?: number; k?: number; amb?: number }> = ({ alvo, r = 2.6, k = 1, amb = 1 }) => <><Ambiente a="manha" i={0.42 * k} /><hemisphereLight args={["#f3f1ff", "#d9a58c", 1.05 * k * amb]} /><Dir dir={[-0.5, 0.75, 0.9]} alvo={alvo} c="#fff4de" i={1.6 * k} r={r} far={16} sombra mole={0.3} /></>;
/** onde o olho deve ir: abajur, poltrona, retratos */
export const OLHAR: V3[] = [LAMP5, [0.12, 0.6, -1.02], [0.1, 1.55, -1.68], [CORT.x, 0.8, CORT.z]];
