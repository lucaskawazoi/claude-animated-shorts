// A BEIRA DO LAGO inteira: margem, banco, poste, trapiche, água, a cidade do outro lado e o céu. O lugar do vigia da noite (TP10, cenas 4, 10, 13, 14 e 15).
//   <BeiraLago t={t} hora="noite" acesas={0.6} poste={1} />     sentados: ASSENTO.vo e ASSENTO.neto (olham para a água, −z; ry = Math.PI)
// `acesas` 1..0 apaga a cidade janela por janela; `estrelas` 0..1 acende uma estrela em cima de cada casa que apagou, na mesma ordem (padrão: segue `acesas`, um passo atrás).
// Eixo: a linha da nossa água é z = 0; terra em +z; a outra margem em z = −46.
import React from "react";
import * as THREE from "three";
import { V3, cl, rnd, sm } from "../../v4/num";
import { Dir } from "../../v4/luz";
import { Copias, P, geo, superficie } from "../formas";
import { Ambiente } from "../luz";
import { AguaLago, CeuLago, HoraLago } from "./agua";
import { BancoLago } from "./banco";
import { ChoraoLago, MargemLago, altoMargem } from "./margem";
import { EstrelasCidade, OutraMargem, luzesDaMargem } from "./outra-margem";
import { PierLago } from "./pier";
import { PosteLago } from "./poste";
import { Fixo, Plantacao } from "../../cidade/malhas";
import { poeHora } from "../../cidade/materia";
import type { Obra } from "../../cidade/obra";
import { PAREDE, casinha } from "../../cidade/quarteirao";
import { copaG } from "../../cidade/arvore";

export const LONGE = -46;
export const BANCO: V3 = [0, 0.24, 1.6], POSTE: V3 = [-1.75, altoMargem(-1.75, 1.5), 1.5], PIER: V3 = [4.6, 0.5, 0.35];
/** onde cada um senta (altura do tampo): o lado do avô é o esquerdo de quem olha a água */
export const ASSENTO: { vo: V3; neto: V3 } = { vo: [-0.42, 0.7, 1.55], neto: [0.32, 0.7, 1.55] };
/** o resto da nossa margem: o campo atrás do banco, e a última rua lá no fundo (para plano que olha para cá) */
const CAMPO = () => superficie("bl-campo", (u, v) => { const x = 60 - 120 * u, z = -1.5 + 20 * v ** 1.25, y = altoMargem(x, Math.min(z, 3.6)); return [x, y + (z > 3.6 ? 0.1 * Math.sin(x * 0.3) * sm(4, 9, z) + 0.05 * (z - 3.6) : 0) - 0.05, z]; }, 260, 48);
const tufo = () => geo("bl-tufo", () => { const g = new THREE.BufferGeometry(), p: number[] = [], n: number[] = []; for (let i = 0; i < 9; i++) { const a = rnd(i) * 6.28, r = 0.05 * rnd(i * 3), h = 0.14 + 0.16 * rnd(i * 5), x = r * Math.cos(a), z = r * Math.sin(a), dx = 0.09 * Math.cos(a), dz = 0.09 * Math.sin(a), w = 0.013, s = -Math.sin(a) * w, c = Math.cos(a) * w; p.push(x - s, 0, z - c, x + s, 0, z + c, x + dx, h, z + dz, x + s, 0, z + c, x - s, 0, z - c, x + dx, h, z + dz); for (let k = 0; k < 6; k++) n.push(0.3 * Math.cos(a), 0.9, 0.3 * Math.sin(a)); } g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); return g; });
/** a última rua, de dia: as casas da cidade nova (tábua, telha, calha), viradas para o lago. De noite fica a fila que apaga janela por janela (`OutraMargem`) */
const RUA_FUNDO = (o: Obra) => { for (let i = 0, x = -39; x < 40; i++) { const w = 6.6 + 2.4 * rnd(i * 3.7 + 1), d = 7.5; o.em([x + w / 2, 0.75, 21 + 1.6 * rnd(i * 2.3)], Math.PI, () => casinha(o, w, d, rnd(i * 5.9) > 0.45 ? 2 : 1, PAREDE[(i * 3 + 2) % PAREDE.length], 3.1 * i + 0.7)); x += w + 1.1 + 1.6 * rnd(i * 7.1); } };
const PES_FUNDO = () => Array.from({ length: 22 }, (_, i): [number, number, number, number, number] => [-42 + 4 * i + 2 * rnd(i * 3), 0.6, i % 3 ? 27 + 6 * rnd(i * 5) : 15.6 + 1.2 * rnd(i * 7), i % 3 ? 1.5 + 0.7 * rnd(i) : 0.62 + 0.25 * rnd(i), rnd(i * 11)]);
const VERDE = ["#7fae4c", "#5f9a4e", "#93bd55", "#4f8f5a"], OLHO: V3 = [0, 1.2, -2];
const RuaFundo: React.FC<{ hora: number; t: number }> = ({ hora, t }) => { poeHora(hora, t); return <><Fixo nome="bl-rua" f={RUA_FUNDO} cam={OLHO} perto={120} /><Plantacao nome="bl-copas" pes={PES_FUNDO as never} g={copaG} cor={(r) => VERDE[Math.floor(r * 3.99)]} cam={OLHO} /></>; };
const Costas: React.FC<{ w: number; acesas: number; noite: number; t: number }> = ({ w, acesas, noite, t }) => { const ms = React.useMemo(() => Array.from({ length: 2600 }, (_, i): [V3, V3, number, string] | null => { const x = -34 + 68 * rnd(i * 3 + 1), z = 0.5 + 15 * rnd(i * 7 + 2) ** 1.4; if (Math.abs(x) < w / 2 && z < 3.9) return null; return [[x, altoMargem(x, Math.min(z, 3.6)) - 0.06 + (z > 3.6 ? 0.05 * (z - 3.6) : 0), z], [0, i, 0], 0.8 + 1.1 * rnd(i * 5), ["#7fae4c", "#93bd55", "#6a9c46", "#a8c665"][i % 4]]; }).filter(Boolean) as [V3, V3, number, string][], [w]);
  return <><P geo={CAMPO()} m="grama" c="#7fae4c" o={{ m: 2.2, varia: 0.35 }} sh={false} /><Copias geo={tufo()} ms={ms} m="folha" sh={false} />{noite < 1 ? <RuaFundo hora={noite > 0 ? 16.6 : 8} t={t} /> : <OutraMargem p={[2, 0.35, 17]} ry={Math.PI} acesas={acesas} noite={noite} t={t} torre={false} />}</>; };
/** a luz de cada hora, para não reinventar a cada plano: `<LuzBeira hora="noite" poste={1} />`; `neblina(hora)` vai em `nevoa` da Saida */
export const LuzBeira: React.FC<{ hora: HoraLago; poste?: number; k?: number; r?: number }> = ({ hora, poste = hora === "noite" ? 1 : 0, k = 1, r = 6 }) => { const [a, h, c, i, d, mole] = LUZ[hora]; return <><hemisphereLight args={[h[0], h[1], h[2] * k]} /><Dir dir={d} alvo={[0, 0.6, 0.8]} c={c} i={i * k} r={r} far={60} sombra mole={mole} /><Dir dir={[-d[0], 0.35, 0.9]} alvo={[0, 0.6, 0.8]} c={hora === "dia" ? "#bcd8ff" : "#8ea2ff"} i={0.55 * k} />{poste > 0.02 ? <pointLight position={[POSTE[0] + 0.25, POSTE[1] + 2.85, POSTE[2] + 0.1]} color="#ffbf74" intensity={16 * poste * k} distance={10} decay={1.7} /> : null}<Ambiente a={a} /></>; };
const LUZ: Record<HoraLago, [string, [string, string, number], string, number, V3, number]> = { dia: ["rua", ["#cfe4ff", "#a8b86a", 1.3], "#fff0cc", 2.6, [-0.6, 0.9, 0.5], 0.08], tarde: ["manha", ["#c9b4ff", "#d08a6a", 1.1], "#ffb868", 2.6, [0.35, 0.34, -0.9], 0.2], noite: ["abajur", ["#7f8af0", "#44448c", 1.15], "#9aa8ff", 1.1, [-0.5, 0.8, -0.4], 0.3], estrelas: ["abajur", ["#6f8cf0", "#2a3678", 1.05], "#b4c8ff", 1.25, [0.45, 0.62, -0.75], 0.3], manha: ["manha", ["#ffe6f0", "#b9b89a", 1.25], "#ffd9b0", 1.9, [0.5, 0.34, -0.8], 0.25] };
export const neblina = (hora: HoraLago): [string, number, number] | undefined => ({ dia: undefined, tarde: ["#ffc79a", 30, 160], noite: ["#4a3a90", 24, 150], estrelas: ["#14235a", 24, 170], manha: ["#ffd9dc", 14, 120] } as Record<HoraLago, [string, number, number] | undefined>)[hora];
export type BeiraP = { t: number; hora?: HoraLago; hora2?: HoraLago; mix?: number; acesas?: number; estrelas?: number; poste?: number; luz?: boolean; w?: number; pier?: boolean; chorao?: boolean; /** o campo e a última rua atrás do banco */ costas?: boolean; sol?: V3 };
export const BeiraLago: React.FC<BeiraP> = ({ t, hora = "noite", hora2, mix, acesas = hora === "noite" ? 1 : 0, estrelas, poste = hora === "noite" ? 1 : 0, luz, w = 16, pier = true, chorao = true, costas = true, sol }) => {
  const E = estrelas ?? (hora === "noite" || hora === "estrelas" ? cl((1 - acesas) * 1.12 - 0.12) : 0), n = hora === "noite" || hora === "estrelas" ? 1 : hora === "tarde" ? 0.35 : 0, H2 = hora2 ?? (hora === "noite" ? "estrelas" : undefined), u = mix ?? (hora === "noite" ? sm(0.55, 0, acesas) : 0), ceu = { hora, hora2: H2, mix: u, longe: LONGE - 22, mata: 5, sol, estrelas: hora === "noite" ? E : undefined };
  const L = [...luzesDaMargem(acesas, n), ...(poste > 0.02 ? [[POSTE[0], "#ffc67a", 1.6 * poste * Math.max(n, 0.15), POSTE[1] + 3.0, POSTE[2]] as [number, string, number, number, number]] : [])];
  return (<><CeuLago t={t} {...ceu} /><AguaLago t={t} {...ceu} x={[-58, 58]} z={[LONGE + 0.4, 0.8]} beira={0} luzes={L} /><OutraMargem p={[0, 0, LONGE]} acesas={acesas} noite={n} t={t} />{E > 0 ? <EstrelasCidade p={[0, 0, LONGE]} quantas={E} t={t} /> : null}
    {costas ? <Costas w={w} acesas={acesas} noite={n} t={t} /> : null}<MargemLago w={w} t={t} /><BancoLago p={BANCO} ry={Math.PI} /><PosteLago p={POSTE} ry={0.35} aceso={poste} luz={luz ?? poste > 0.02} />{pier ? <PierLago p={PIER} comp={7} /> : null}{chorao ? <ChoraoLago p={[-5.4, altoMargem(-5.4, 1.9), 1.9]} t={t} s={1} /> : null}</>); };
