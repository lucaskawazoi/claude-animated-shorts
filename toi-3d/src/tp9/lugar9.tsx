// OS LUGARES DO TP9: onde é, que luz tem, para onde a câmera olha. Dentro de casa e na companhia: `naSala(cam, nos)` devolve a `Saida` inteira. Na cidade: espalhe `...NA_RUA` no plano e devolva `naRua(cam, nos)`.
import React from "react";
import { PELE, PELE_K } from "../pecas/materia";
import type { Saida } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { LuzQuarto } from "../v4/quarto";
import { V3 } from "../v4/num";
import { ancora, pisoAv } from "../cidade/mapa";
import { Ambiente } from "../pecas/luz";
import { LuzSala, LuzSalaDia, Sala } from "../pecas/casa/sala";
import { Sofa } from "../pecas/dobro/sofa";
import { Corredor, ParedeCorredor, QuadroFamilia, Tabuas2 } from "../pecas/casa/corredor";
import { Escada, degrau } from "../pecas/casa/escada";
import { Cozinha } from "../pecas/cozinha/sala";
import { MesaCozinha } from "../pecas/cozinha/mesa";
import type { Quem as QuemC } from "../pecas/cozinha/planta";
import { LuzCozinha } from "../pecas/cozinha/luz";
import { Quarto, QuartoP } from "../pecas/quarto/quarto";
import type { HoraQ } from "../pecas/quarto/medidas";
import { SalaAr } from "../pecas/comida/ar-sala";
import { LuzAr } from "../pecas/comida/lugar";
import { PredioAr } from "../pecas/comida/ar-predio";
import { P } from "../pecas/formas";
import { BoxGeometry, type Group } from "three";

type Cam = Saida["cam"]; type Mais<T> = Partial<Saida> & T;
const base = (cam: Cam, nos: React.ReactNode, luz: React.ReactNode, o: Partial<Saida>): Saida => ({ arte: 2, foco: cam.l, faixa: 2.6, boke: 0.8, ao: 0.3, luz, ...o, cam: { near: 0.03, ...cam }, nos });
const BX = new BoxGeometry(1, 1, 1);
/** A COMPANHIA DO AR por dentro (1, 10, 11, 12, 14). Planta em `src/pecas/comida/ar-planta.ts`: guichês em −z, porta de vidro em +x (z 0,55), degrau da Lia em [0, 0, −1,93]. `sala` = props da `SalaAr` */
export const naAr = (cam: Cam, nos: React.ReactNode, o: Mais<{ sala?: React.ComponentProps<typeof SalaAr> }> = {}): Saida => { const { sala, ...r } = o; return base(cam, <><SalaAr frente={cam.p[2] < 2.55} {...sala} />{nos}</>, <LuzAr />, { faixa: 3.2, ...r }); };
/** O QUARTO dos dois: cama dele em x −1,5 (colchão 0,66), cama da Lia em x 1,42 (0,52, embaixo da janela), porta na parede esquerda (z 0,78). Câmera em +z */
/** de tarde o sol laranja puro pintava o rosto de amarelo: a luz anda 60% para a do dia (a janela e a parede guardam a tarde) */
// a pele guarda metade da própria cor sob luz colorida: tarde no quarto lia limão, contra a janela lia parda
PELE_K.value = 0.5;
const TomTarde: React.FC = () => { PELE.value.set(0.82, 0.7, 0); return null; };
export const noQuarto = (cam: Cam, nos: React.ReactNode, o: Mais<{ hora?: HoraQ; quarto?: Partial<QuartoP>; k?: number }> = {}): Saida => { const { hora = "noite", quarto, k = 1, ...r } = o, t = quarto?.t ?? 0, L = hora === "madruga" ? "noite" : hora; return base(cam, <><Quarto t={t} hora={hora} {...quarto} />{nos}</>, <><LuzQuarto hora={L as "noite"} alvo={cam.l} r={2.4} k={L === "tarde" ? 0.86 * k : k} {...(L === "tarde" ? { para: "dia" as const, q: 0.8 } : {})} />{L === "tarde" ? <TomTarde /> : null}<Ambiente a={L} /></>, r); };
/** A SALA de casa: x ±2,4, z ±1,7. Porta da rua em x 0,95 na parede sul (z 1,7); passagem da cozinha em x −2,4. O sofá (`sofa`) fica encostado na cortina, no meio; sem ele, sobra a marca dele no chão. `sem` tira paredes: câmera em +z pede `sem: "S"` */
export const SOFA: V3 = [-0.05, 0, -1.14], SENTA_SOFA = (x: number): V3 => [-0.05 + x, 0.386, -0.95];
const RostoSala: React.FC<{ cam: Cam }> = ({ cam }) => { const d = cam.p.map((x, i) => x - cam.l[i]), n = Math.hypot(...d); return <pointLight position={[cam.l[0] + d[0] / n, cam.l[1] + d[1] / n + 0.35, cam.l[2] + d[2] / n]} color="#fff0dc" intensity={1.8} distance={3} />; };
export const naSala = (cam: Cam, nos: React.ReactNode, o: Mais<{ dia?: boolean; sofa?: boolean; tv?: boolean; sala?: Partial<React.ComponentProps<typeof Sala>>; k?: number }> = {}): Saida => { const { dia = true, sofa = true, tv = true, sala, k = 1, ...r } = o; return base(cam, <><Sala t={sala?.t ?? 0} cam={cam.p} sem={cam.p[2] > 1.6 ? "S" : ""} dia={dia} chuva={0} semPolt semMesinha semCao semAbajur={dia} tv={tv} {...sala} />{sofa ? <Sofa p={SOFA} /> : null}{nos}</>, dia ? <>{/* câmera de costas para a janela da frente: sem isto o rosto sai pardo */}{cam.l[2] - cam.p[2] > 0.25 && !sala?.folha ? <RostoSala cam={cam} /> : null}<LuzSalaDia alvo={cam.l} k={k} /></> : <LuzSala alvo={cam.l} k={k} />, r); };
/** o vão da escada: o papel de parede, o lambri e as tábuas do corredor de cima, em dois andares, com os retratos subindo junto */
const VaoEscada: React.FC = () => <>{[0, 2.45].map((y) => <React.Fragment key={y}><group position={[0.51, y, -5.8]}><ParedeCorredor k={-1} /></group><group position={[0.51, y, -0.3]}><ParedeCorredor k={-1} /></group><group position={[4.1, y, -5.8]}><ParedeCorredor k={1} /></group><group position={[4.1, y, -0.3]}><ParedeCorredor k={1} /></group><group position={[7.32, y, -2.59]} rotation={[0, -Math.PI / 2, 0]}><ParedeCorredor k={-1} /></group></React.Fragment>)}
  {[0, 1, 2].flatMap((i) => [-5.8, -0.3].map((z) => <group key={`${i}${z}`} position={[0.49 + 1.86 * i, -0.004, z]}><Tabuas2 /></group>))}
  {([[0, 1.62, -0.55], [1, 2.05, -1.2], [2, 2.6, -1.95]] as [0 | 1 | 2, number, number][]).map(([n, y, z]) => <group key={n} position={[-0.438, y, z]} rotation={[0, Math.PI / 2, 0]}><QuadroFamilia n={n} p={[0, 0, 0]} rz={0.02 * (n - 1)} /></group>)}</>;
/** A ESCADA (4 e 6): sobe para −z a partir de [0, 0, 0]; pise em `degrau(i)`. `levou` = os degraus que a Lia já riu ficam faltando (`LEVOU`; na cena 4 em diante, até a 15). */
export const LEVOU = [5, 6, 7, 8, 9, 10];
export const naEscada = (cam: Cam, nos: React.ReactNode, o: Mais<{ k?: number; semCorrimao?: boolean; levou?: boolean | number[] }> = {}): Saida => { const { k = 1, semCorrimao, levou, ...r } = o; return base(cam, <><VaoEscada /><Escada semCorrimao={semCorrimao} sem={Array.isArray(levou) ? levou : levou ? LEVOU : []} />{nos}</>, <LuzSalaDia alvo={cam.l} k={k} />, r); };
export { degrau };
/** A COZINHA: mesa em [0, 0, 0,03] (tampo 0,52), janela atrás em −z, cadeiras na planta `LUGAR` (eu, vo, avo, lia, mae). `semCadeira` = as que o cobrador já levou (a dele, desde a 4) */
export const naCozinha = (cam: Cam, nos: React.ReactNode, o: Mais<{ dia?: number; hora?: number; semCadeira?: QuemC[]; semPao?: boolean; t?: number }> = {}): Saida => { const { dia = 1, hora = 8, semCadeira = ["eu"], semPao, t = 0, ...r } = o; return base(cam, <><Cozinha t={t} dia={dia} hora={hora} semFrente={cam.p[2] > 4} luz={dia ? 0.2 : 1} /><MesaCozinha t={t} quem={["eu", "vo", "lia", "mae"]} semCadeira={semCadeira} semPao={semPao} />{nos}</>, <>{/* de costas para a janela da pia: sem isto quem está perto da câmera sai pardo */}{dia && cam.l[2] - cam.p[2] > 0.25 ? <pointLight position={[cam.p[0], cam.p[1] + 0.3, cam.p[2]]} color="#fff0dc" intensity={0.9} distance={3} /> : null}<LuzCozinha alvo={cam.l} dia={dia} /></>, r); };
/** o que se vê do quarto pela porta do corredor: chão, parede do fundo e as duas do lado. Sem isto o vão mostra o azul vazio. Não faz sombra: de noite a lua do corredor atravessa este espaço */
const EspiaQuarto: React.FC = () => { const g = React.useRef<Group>(null); React.useLayoutEffect(() => { g.current?.traverse((o) => { o.castShadow = false; }); }); return <group ref={g}><group position={[0, 0, -5.52]}><Tabuas2 /></group><group position={[5.0, 0, 1.0]} rotation={[0, -Math.PI / 2, 0]}><ParedeCorredor k={-1} /></group><group position={[-0.7, 0, -5.52]}><ParedeCorredor k={-1} /></group><group position={[0.7, 0, -5.52]}><ParedeCorredor k={1} /></group></group>; };
/** O CORREDOR do andar de cima (a mãe escuta): x ±0,95, z de 2,26 (porta do quarto) a 7,76. Câmera em z 7 olhando para −z */
export const noCorredor = (cam: Cam, nos: React.ReactNode, o: Mais<{ dia?: boolean; porta?: number; t?: number }> = {}): Saida => { const { dia, porta = 0.35, t = 0, ...r } = o; return base(cam, <><Corredor t={t} tom={dia ? "#ffffff" : "#a5a6ff"} porta={porta} sem={cam.p[2] > 7.6 ? "fundo" : ""} /><EspiaQuarto />{nos}</>, null, r); };

// ---------------- a cidade ----------------
/** plano ao ar livre: a luz é a da hora. `...NA_RUA` no plano, `naRua(cam, nos)` na função */
export const naRua = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ arte: 2, foco: cam.l, faixa: 4, boke: 0.7, ao: 0.16, ...o, cam: { near: 0.05, ...cam }, nos });
const C = { cidade: true as const };
/** a rua de casa, de tarde: a rua corre em x, a câmera fica em +z (ou −z) e o boneco anda para +x. Zero no meio da pista */
export const NA_RUA = { ...C, hora: 16.2, sem: ["transito"], semGente: ["casa"], lugar: ancora([-150, 0.02, -57.6], 0) };
/** a calçada da padaria (3: o toldo, o balão; 9: a corrida). +z local = de costas para a vitrine, olhando para a rua */
export const NA_PADARIA = { ...C, hora: 16.4, sem: ["transito", "passeio"], lugar: ancora([-95.4, 0.02, 22.5], -Math.PI / 2) };
/** a avenida plana, perto do sinal (5): corre em x */
export const NA_AVENIDA = { ...C, hora: 16.6, sem: ["transito", "passeio", "avenida"], lugar: ancora([-124, 0.03, -2.6], 0) };
/** A SUBIDA (5, 9, 10, 13): a rampa leste da avenida, subindo para +x local. Pise em `sobe(x)`; inclinação `RAMPA` (rad). Câmera em +z local */
export const NA_SUBIDA = { ...C, hora: 16.8, sem: ["transito", "passeio", "avenida"], lugar: ancora([75, 0, -2.8], Math.PI) };
export const sobe = (x: number) => pisoAv(75 - x), RAMPA = Math.atan2(6.96, 60);
/** O ALTO: a frente da companhia do ar. Zero no meio do último degrau da escada dela, +z = quem chega. Ponha `<PredioNoAlto t={c.t} />` nos `nos` */
export const NO_ALTO = { ...C, hora: 16.8, sem: ["transito", "passeio"], lugar: ancora([42.5, pisoAv(42.5), 9.4], Math.PI) };
export const PredioNoAlto: React.FC<Partial<React.ComponentProps<typeof PredioAr>>> = (p) => <><PredioAr p={[0, 0, -1.2]} {...p} /><P geo={BX} m="pedra" c="#d9c39c" p={[0, -3.02, -1.5]} s={[13, 6, 11]} /></>;
/** a frente da igreja (10): o mosaico de estrela do largo do teatro, sem a gente do largo. A igreja dá as costas para +z do mundo */
export const NA_IGREJA = { ...C, hora: 16.8, sem: ["transito", "passeio"], semGente: ["teatro", "praca", "soltos", "vida"], lugar: ancora([94, 0.13, 17.6], Math.PI) };
/** em cima da ponte, na calçada (9: para onde ele devia correr; 15: a chegada) */
export const NA_PONTE = { ...C, hora: 16.8, sem: ["transito"], lugar: ancora([2, 6.98, 0.6], 0) };
/** o pátio da escola (4, 8) e o corredor dela */
export const NO_PATIO = { ...C, hora: 10, sem: ["transito", "passeio"], semGente: ["escola"], lugar: ancora([148.4, 0.06, -65.4], -0.82) };
export const NA_CANTINA = { ...C, hora: 12, sem: ["transito", "passeio"], semGente: ["escola"], lugar: ancora([161.6, 0, -41.4], 0) };
/** o campo de futebol (2, 13), zero no meio do gramado */
export const NO_CAMPO = { ...C, hora: 16, sem: ["transito"], semGente: ["soltos", "passeio-leste"], lugar: ancora([96, 0.05, 108], 0) };
