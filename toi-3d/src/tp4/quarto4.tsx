// O QUARTO à noite, com o abajur de parede no meio da cama: as cenas 2, 9, 12 (lembrança) e 18 são o mesmo quadro em noites diferentes.
// Você senta à esquerda, o Quase à direita, os dois de perfil; a luz sai do meio. Coordenadas do `Quarto` da v4.
import React from "react";
import * as THREE from "three";
import { GEO, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Edredom, Quarto } from "../v4/quarto";
import { Cobertor } from "../v4/cobertor";
import { Manta } from "../pecas/miudos/miudos";
import { edreT } from "../v4/quarto";
import { F, Pose, World, soma, seq } from "../v4/atuar";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { lathe } from "./bichos";
import { Quase, QuaseP } from "./quase";
import { arte2 } from "../pecas/arte";
import { Ambiente } from "../pecas/luz";
import { AbajurNovo } from "../pecas/abajur/abajur";
import { CopoNovo } from "../pecas/comida/louca";
import { Quarto as QuartoNovo, QuartoP } from "../pecas/quarto/quarto";
import type { Saida4 } from "./Ep";

export const CAMA = { y: 0.52, z: -1.12, x0: -2.05, x1: -0.05 }, LAMP: V3 = [-1.08, 1.22, -1.5];
/** luz do quarto: `on` 0..1 = abajur; o resto é a lua pela janela. `alvo`/`r` = onde a sombra precisa ser nítida */
export const LuzNoite: React.FC<{ on: number; lua?: number; p?: V3; alvo?: V3; ang?: number; frente?: number }> = ({ on, lua = 1, p = [LAMP[0], LAMP[1] + 0.35, LAMP[2] + 1.25], alvo = [-1.05, 0.6, -1.0], ang = 1.25, frente = 1 }) => {
  const [L, D] = React.useMemo(() => { const l = new THREE.SpotLight("#ffc774", 1); l.decay = 0; l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.camera.near = 0.08; l.shadow.camera.far = 8; l.shadow.bias = -0.0012; l.shadow.normalBias = 0.012; l.shadow.radius = 4; const d = new THREE.DirectionalLight("#9fb0ff", 1); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); const c = d.shadow.camera; c.left = c.bottom = -2.4; c.right = c.top = 2.4; c.near = 0.1; c.far = 12; d.shadow.bias = -0.0008; d.shadow.normalBias = 0.02; return [l, d]; }, []);
  L.intensity = 2.2 * on; L.angle = ang; L.penumbra = 0.8; L.position.set(...p); L.target.position.set(...alvo); L.target.updateMatrixWorld(); D.intensity = 1.15 * lua * (1 - 0.6 * on); D.position.set(3.6, 5.2, 2.4); D.target.position.set(-0.9, 0.6, -0.9); D.target.updateMatrixWorld();
  return <><hemisphereLight args={[`#${new THREE.Color("#8d8cf0").lerp(new THREE.Color("#ffd9b0"), 0.55 * on).getHexString()}`, "#5548b8", mix(0.95, 0.95, on) * (0.5 + 0.5 * lua)]} /><primitive object={L} /><primitive object={L.target} /><primitive object={D} /><primitive object={D.target} /><directionalLight color={on > 0.4 ? "#ffd2a0" : "#a9b4ff"} position={[-0.6, 1.5, 4]} intensity={(0.62 * on + 0.25 * lua) * frente} /></>; };
const cupG = lathe([[0.13, 0.26], [0.145, 0.262], [0.27, 0.02], [0.262, 0], [0.12, 0.255]], 36), cupT = (on: boolean) => desenho(`abajur-${on}`, 2, 1, 260, (g) => { g.fillStyle = on ? "#ffd98a" : "#6d78c8"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = on ? "#fff6d8" : "#9aa4e6"; for (let i = 0; i < 10; i++) { const x = -0.9 + i * 0.2, y = i % 2 ? 0.12 : -0.14; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + (k / 10) * PI * 2, r = k % 2 ? 0.026 : 0.06; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a) * 1.4); } g.fill(); } });
const haloT = desenho("halo-abajur", 2, 2, 128, (g) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, "rgba(255,214,140,0.85)"); q.addColorStop(0.35, "rgba(255,190,110,0.32)"); q.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); });
/** abajur de parede com cúpula de estrelas e cordinha */
export const Abajur: React.FC<{ on: number; t: number; puxa?: number }> = ({ on, t, puxa = 0 }) => <group position={LAMP}><mesh position={[0, 0.05, -0.12]} renderOrder={3}><planeGeometry args={[1.9, 1.9]} /><meshBasicMaterial map={haloT} transparent opacity={0.9 * on} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh><Seg a={[0, 0.02, -0.18]} b={[0, 0.02, 0]} r={0.016} c="#c98a3a" /><TM geo={GEO.sph} c="#c98a3a" p={[0, 0.02, -0.18]} s={[0.12, 0.12, 0.04]} /><mesh geometry={cupG} position={[0, -0.05, 0]}><meshBasicMaterial map={cupT(on > 0.5)} side={THREE.DoubleSide} toneMapped={false} /></mesh><TM geo={cupG} c="#1a1530" p={[0, -0.05, 0]} s={[1.0, 1.0, 1.0]} mat={INVIS} /><Seg a={[0.06, -0.05, 0.05]} b={[0.06 + 0.01 * Math.sin(t * 2), -0.24 - 0.05 * puxa, 0.05]} r={0.004} c="#fff0d0" noOl /><TM geo={GEO.sphL} c="#e63b2e" p={[0.06 + 0.01 * Math.sin(t * 2), -0.25 - 0.05 * puxa, 0.05]} s={0.03} /></group>;
const INVIS = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
/** copo d'água no criado: a água tem onda (`bate` 0..1) */
export const CopoAgua: React.FC<{ p: V3; t: number; bate?: number; s?: number }> = ({ p, t, bate = 0, s = 0.09 }) => <group position={[p[0], p[1] + 0.008 * bate * Math.abs(Math.sin(t * 34)), p[2]]} rotation={[0, 0, 0.03 * bate * Math.sin(t * 41)]} scale={s}><mesh position={[0, 0.8, 0]} renderOrder={12}><cylinderGeometry args={[0.56, 0.46, 1.6, 32, 1, true]} /><meshBasicMaterial color="#dff0ff" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} /></mesh><mesh position={[0, 0.52, 0]} renderOrder={11}><cylinderGeometry args={[0.5, 0.44, 0.96, 32]} /><meshBasicMaterial color="#6fc0f0" transparent opacity={0.55} depthWrite={false} /></mesh><mesh position={[0, 1.0, 0]} rotation={[-PI / 2 + 0.16 * bate * Math.sin(t * 26), 0.12 * bate * Math.cos(t * 31), 0]} renderOrder={13}><circleGeometry args={[0.5, 32]} /><meshBasicMaterial color="#c9ecff" transparent opacity={0.85} side={THREE.DoubleSide} /></mesh><TM geo={GEO.tor} c="#ffffff" p={[0, 1.6, 0]} r={[PI / 2, 0, 0]} s={[1.13, 1.13, 0.5]} ol={0.7} /><TM geo={GEO.tor} c="#dfe9ff" p={[0, 0.02, 0]} r={[PI / 2, 0, 0]} s={[0.92, 0.92, 0.6]} ol={0.7} /></group>;

// ---------------- arte 2: a planta única do quarto (src/pecas/quarto/medidas.ts)
/** a cama nova é mais alta e fica mais à esquerda: o que se passa nela anda `DQ` junto com a câmera e a luz; quem está no chão desce `CHAO4()` */
export const DQ: V3 = [-0.45, 0.14, -0.16];
export const CHAO4 = () => (arte2() ? -DQ[1] : 0);
const mais = (a: V3, d: V3): V3 => [a[0] + d[0], a[1] + d[1], a[2] + d[2]];
/** quem dorme embaixo da colcha, no plano da cama [atravessado, comprido]: tronco e duas pernas; o pé fica de fora */
export const DORME_CS: [number, number, number, number, number, number][] = [[0, -0.35, -0.02, 0.1, 0.17, 0.2], [0.08, 0.1, 0.1, 0.54, 0.12, 0.25], [-0.1, 0.1, -0.22, 0.54, 0.12, 0.25]];
/** junta sala e cena: na arte 2 a sala fica parada e a cena inteira (câmera, foco, luz, gente) anda `d` */
export const noQuarto = (s: Saida4, sala: React.ReactNode, d: V3 = DQ): Saida4 => arte2() ? { ...s, cam: { ...s.cam, p: mais(s.cam.p, d), l: mais(s.cam.l, d) }, foco: Array.isArray(s.foco) ? mais(s.foco, d) : s.foco, luz: <group position={d}>{s.luz}</group>, nos: <>{sala}<group position={d}>{s.nos}</group></> } : { ...s, nos: <>{sala}{s.nos}</> };
/** o quarto novo, com o abajur na parede e o copo ao lado do vaso */
const Quarto4N: React.FC<{ t: number; on: number; janela: number; bate: number; puxa: number; semAbajur?: boolean; sala?: Partial<QuartoP> }> = ({ t, on, janela, bate, puxa, semAbajur, sala }) => <><Ambiente a="abajur" i={0.18 + 0.26 * on} />{/* o luar da janela (força 12) vaza nas costas do cabelo, que é toon: azul vivo. Baixo, o topete lê igual ao da rua */}<QuartoNovo t={t} hora="noite" janela={janela} luar={0.32 - 0.14 * on} {...sala} />{semAbajur ? null : <AbajurNovo p={[LAMP[0] + DQ[0], LAMP[1] + DQ[1], S_PAREDE + 0.24]} on={on} t={t} puxa={puxa} />}
  <group position={[-0.075, 0.624 + 0.008 * bate * Math.abs(Math.sin(t * 34)), -1.42]} rotation={[0, 0, 0.03 * bate * Math.sin(t * 41)]}><CopoNovo s={1.35} liq="agua" cheio={0.72} ondas={bate > 0.004 ? [-Math.log(bate) / 7] : []} dono="ele" incl={[0, 0.05 * bate * Math.sin(t * 41)]} /></group></>;
const S_PAREDE = -1.9;

/** o cenário: quarto, abajur, copo no criado. `on` = abajur */
export const Quarto4: React.FC<{ t: number; on?: number; janela?: number; bate?: number; puxa?: number; hora?: "noite" | "manha" | "aurora"; children?: React.ReactNode; semAbajur?: boolean; fora?: React.ReactNode; /** só na arte 2 */ sala?: Partial<QuartoP> }> = ({ t, on = 1, janela = 0, bate = 0, puxa = 0, hora = "noite", children, semAbajur, fora, sala }) => arte2() ? <Quarto4N {...{ t, on, janela, bate, puxa, semAbajur, sala }} /> : <><Quarto t={t} hora={hora} janela={janela} limpo fora={fora} />{semAbajur ? null : <Traco.Provider value={0.011}><Abajur on={on} t={t} puxa={puxa} /></Traco.Provider>}<Traco.Provider value={0.009}><CopoAgua p={[0.2, 0.555, -1.3]} t={t} bate={bate} />{children}</Traco.Provider></>;

// ---------------- as duas marcas da cama
/** tamanho do Quase na cama */
export const QB = 0.46;
export const EU_P: V3 = [-1.56, 0.49, -1.0], ELE_P: V3 = [-0.62, 0.52, -1.0], SENTADO = { ag: 0.96, f0: [0.12, 0.34, 0.72] as V3, f1: [0.12, 0.26, 0.82] as V3 };
/** você sentado na cama, virado para ele (ry de perfil, um pouco para a câmera). `k` = tamanho (idade) */
export const euW = (k = 0.56, ry = PI / 2 - 0.42, dx = 0): World => ({ pos: [EU_P[0] + dx, EU_P[1], EU_P[2]], ry, k });
/** contando o dia: a boca não para, as mãos desenham. `u` em segundos */
export const conta = (u: number, base: Parameters<typeof seq>[1] = [[0, [F.sorriso]]], v = 1): Pose => { const p = seq(u, base), m = Math.abs(Math.sin(u * 9.3) * Math.sin(u * 3.1 + 0.5)); return soma({ ...p, mo: Math.max(p.mo * 0.5, 0.1 + 0.5 * m * v), mv: 0 }, { np: 0.05 * Math.sin(u * 4.7), nr: 0.05 * Math.sin(u * 3.2), cy: 0.06 * Math.sin(u * 2.9) }); };
/** o cobertor no colo de quem está sentado */
export const Colo: React.FC<{ t: number; k?: number; w?: World }> = ({ t, k = 0.56, w = euW(k) }) => <Manta p={[(w.pos as V3)[0] + 0.03, CAMA.y, (w.pos as V3)[2]]} ry={w.ry ?? 0} s={0.9 * (k / 0.56)} mapa={edreT()} sobe={0} t={t} />;
/** o Quase sentado na cama, virado para a boca de quem conta */
export const Ouvinte: React.FC<{ t: number; f?: QuaseP["f"]; cab?: V3; x?: number; z?: number; ry?: number } & Omit<Partial<QuaseP>, "f" | "cab">> = ({ t, f = {}, cab = [0, 0, 0], x = ELE_P[0], z = ELE_P[2], ry = -PI / 2 + 0.5, ...o }) => <Quase t={t} s={QB} p={[x, ELE_P[1], z]} ry={ry} cab={[-0.08 + cab[0], cab[1] - 0.12, 0.1 * Math.sin(t * 1.1) + cab[2]]} f={{ sorri: 0.4, ...f }} rabo={0.25} {...o} />;
/** deitado de costas na cama, cabeça no travesseiro (x −1,6), virada para a câmera em +z. Vai com `EDRE` */
export const DEITADO = (r = 0, ny = -0.75): Pose => seq(1, [[0, [F.dormindo, { fx: -1.45, tu: 2.1, np: 0.12, cp: 0.2, ny, nr: 0.05, mo: 0.14 + 0.1 * r, m0: [0.35, -0.5, 0.35], m1: [0.35, -0.5, 0.35] }]]]);
export const DEITADO_W: World = { pos: [-0.92, CAMA.y - 0.18, CAMA.z + 0.02], ry: PI / 2, k: 0.56 };
export const Edre: React.FC<{ r?: number }> = ({ r = 0 }) => arte2() ? null : <Edredom p={[-0.84, CAMA.y + 0.13 + 0.01 * r, CAMA.z]} w={1.2 + 0.02 * r} h={0.38} d={0.98} />;
void Cobertor; void Cx; void toonM; void cl; void sm;
