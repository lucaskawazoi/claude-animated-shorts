// A MATÉRIA das peças (arte 2): cada superfície responde à luz do seu jeito, na escala certa, sem precisar de UV.
//   mat("madeira", "#c8794a")            mat("esmalte", "#9adfc8", { gasto: 0.7, sob: "#7a3b2a" })            mat("papel", "#fff", { map: textura })
// A textura (CC0, public/tx) é projetada em METROS pelos três lados do objeto e tingida com a nossa cor. A quina gasta sozinha (curvatura), a mão deixa mancha, o pé junta poeira.
import { MeshoptSimplifier } from "./lib/meshopt_simplifier";
import { GELO_GLSL, UG } from "./gelo/gelo";
import * as THREE from "three";
import React from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export type Materia =
  | "madeira" | "madeiraCrua" | "madeiraPintada" | "tabua" | "taco" | "compensado"
  | "parede" | "gesso" | "concreto" | "tijolo" | "pedra" | "granilite" | "asfalto" | "terra" | "areia" | "grama"
  | "esmalte" | "metalPintado" | "aluminio" | "inox" | "ferro" | "latao" | "cobre" | "ouro" | "ferrugem"
  | "plastico" | "plasticoBrilho" | "borracha" | "vidro" | "vidroFosco"
  | "ceramica" | "louca" | "azulejo" | "barro"
  | "algodao" | "brim" | "malha" | "moletom" | "veludo" | "toalha" | "palha" | "corda" | "couro" | "cortica"
  | "papel" | "papelao" | "folha" | "casca" | "cera" | "comida" | "pao" | "pele" | "liso";
type B = { /** textura */ t: string; /** metros que ela cobre */ m: number; /** força da cor e do relevo da textura */ cf: number; nf: number; /** rugosidade mínima e máxima */ r: [number, number]; met?: number; /** verniz: força, rugosidade */ vz?: [number, number]; /** penugem do pano: força, rugosidade */ pn?: [number, number];
  /** o que aparece onde gastou */ sob?: string; sobR?: number; sobM?: number; /** quanto gasta a quina, quanto lasca no meio, quanto mancha de mão, quanto varia a cor */ gasto?: number; lasca?: number; mancha?: number; varia?: number; fio?: boolean };
const T: Record<Materia, B> = {
  madeira: { t: "madeira", m: 0.6, cf: 0.85, nf: 0.45, r: [0.38, 0.72], vz: [0.35, 0.32], sob: "#e2b27a", sobR: 0.8, gasto: 0.55, mancha: 0.6, varia: 0.12, fio: true },
  madeiraCrua: { t: "madeira", m: 0.5, cf: 1, nf: 0.8, r: [0.7, 0.95], sob: "#f0cf9c", gasto: 0.35, mancha: 0.3, varia: 0.14, fio: true },
  madeiraPintada: { t: "madeira", m: 0.6, cf: 0.22, nf: 0.45, r: [0.42, 0.7], vz: [0.18, 0.4], sob: "#b98352", sobR: 0.85, gasto: 0.85, lasca: 0.25, mancha: 0.5, varia: 0.07, fio: true },
  tabua: { t: "tabua", m: 1.6, cf: 0.95, nf: 0.7, r: [0.4, 0.8], vz: [0.25, 0.35], sob: "#d9ab78", gasto: 0.2, mancha: 0.5, varia: 0.1, fio: true },
  taco: { t: "madeira", m: 0.45, cf: 0.9, nf: 0.35, r: [0.32, 0.65], vz: [0.4, 0.28], gasto: 0.2, mancha: 0.6, varia: 0.12, fio: true },
  compensado: { t: "papelao", m: 0.7, cf: 0.5, nf: 0.3, r: [0.7, 0.9], gasto: 0.4, varia: 0.08 },
  parede: { t: "reboco", m: 1.4, cf: 0.35, nf: 0.55, r: [0.72, 0.95], sob: "#f3e6d2", gasto: 0.5, lasca: 0.06, mancha: 0.25, varia: 0.09 },
  gesso: { t: "reboco", m: 1.0, cf: 0.3, nf: 0.35, r: [0.8, 1], gasto: 0.2, varia: 0.05 },
  concreto: { t: "concreto", m: 1.6, cf: 0.9, nf: 0.8, r: [0.7, 0.98], gasto: 0.4, varia: 0.12 },
  tijolo: { t: "barro", m: 0.8, cf: 0.9, nf: 0.8, r: [0.8, 1], gasto: 0.5, varia: 0.16 },
  pedra: { t: "pedra", m: 1.2, cf: 1, nf: 1, r: [0.6, 0.95], gasto: 0.4, varia: 0.14 },
  granilite: { t: "granilite", m: 0.9, cf: 1, nf: 0.15, r: [0.18, 0.5], vz: [0.25, 0.2], gasto: 0.1, mancha: 0.8, varia: 0.06 },
  asfalto: { t: "asfalto", m: 1.5, cf: 1, nf: 1, r: [0.75, 1], varia: 0.16 },
  terra: { t: "terra", m: 1.4, cf: 1, nf: 1, r: [0.85, 1], varia: 0.18 },
  areia: { t: "terra", m: 0.8, cf: 0.4, nf: 0.6, r: [0.85, 1], varia: 0.1 },
  grama: { t: "grama", m: 1.2, cf: 0.9, nf: 1, r: [0.75, 1], varia: 0.2 },
  esmalte: { t: "riscado", m: 0.7, cf: 0.12, nf: 0.12, r: [0.12, 0.42], vz: [0.8, 0.1], sob: "#54352c", sobR: 0.9, gasto: 0.7, lasca: 0.3, mancha: 0.9, varia: 0.05 },
  metalPintado: { t: "riscado", m: 0.8, cf: 0.25, nf: 0.25, r: [0.28, 0.6], vz: [0.3, 0.25], sob: "#7b4a35", sobR: 0.85, sobM: 0.2, gasto: 0.9, lasca: 0.35, mancha: 0.7, varia: 0.08 },
  aluminio: { t: "metal", m: 0.35, cf: 0.35, nf: 0.25, r: [0.28, 0.55], met: 0.95, sob: "#ffffff", sobR: 0.25, sobM: 1, gasto: 0.5, mancha: 0.9, varia: 0.08, fio: true },
  inox: { t: "metal", m: 0.5, cf: 0.2, nf: 0.12, r: [0.16, 0.4], met: 1, sob: "#ffffff", sobR: 0.15, sobM: 1, gasto: 0.3, mancha: 1, varia: 0.05, fio: true },
  ferro: { t: "ferrugem", m: 0.6, cf: 0.35, nf: 0.6, r: [0.5, 0.8], met: 0.6, sob: "#9aa2ad", sobR: 0.35, sobM: 1, gasto: 0.7, mancha: 0.5, varia: 0.12 },
  latao: { t: "riscado", m: 0.4, cf: 0.3, nf: 0.2, r: [0.18, 0.5], met: 1, sob: "#ffe9a8", sobR: 0.15, sobM: 1, gasto: 0.7, mancha: 0.9, varia: 0.1 },
  cobre: { t: "riscado", m: 0.4, cf: 0.4, nf: 0.2, r: [0.2, 0.55], met: 1, sob: "#ffc9a0", sobR: 0.15, sobM: 1, gasto: 0.7, mancha: 1, varia: 0.14 },
  ouro: { t: "riscado", m: 0.4, cf: 0.15, nf: 0.1, r: [0.12, 0.35], met: 1, sob: "#fff2b8", sobR: 0.1, sobM: 1, gasto: 0.4, mancha: 0.5, varia: 0.05 },
  ferrugem: { t: "ferrugem", m: 0.7, cf: 1, nf: 1, r: [0.8, 1], met: 0.1, varia: 0.2 },
  plastico: { t: "plastico", m: 0.16, cf: 0.12, nf: 0.3, r: [0.42, 0.62], sob: "#ffffff", sobR: 0.8, gasto: 0.28, mancha: 0.7, varia: 0.05 },
  plasticoBrilho: { t: "riscado", m: 0.5, cf: 0.1, nf: 0.12, r: [0.16, 0.4], vz: [0.4, 0.15], sob: "#ffffff", sobR: 0.8, gasto: 0.25, mancha: 0.9, varia: 0.04 },
  borracha: { t: "borracha", m: 0.25, cf: 0.3, nf: 0.35, r: [0.7, 0.92], sob: "#b8b4b0", gasto: 0.35, mancha: 0.6, varia: 0.08 },
  vidro: { t: "riscado", m: 0.8, cf: 0, nf: 0.04, r: [0.03, 0.14], mancha: 1 },
  vidroFosco: { t: "plastico", m: 0.2, cf: 0, nf: 0.3, r: [0.35, 0.5], mancha: 0.6 },
  ceramica: { t: "ceramica", m: 0.4, cf: 0.18, nf: 0.18, r: [0.1, 0.32], vz: [0.7, 0.08], sob: "#c98f68", sobR: 0.9, gasto: 0.45, lasca: 0.12, mancha: 0.6, varia: 0.06 },
  louca: { t: "ceramica", m: 0.35, cf: 0.08, nf: 0.1, r: [0.1, 0.26], vz: [0.8, 0.06], sob: "#e9d9c4", sobR: 0.9, gasto: 0.25, mancha: 0.5, varia: 0.03 },
  azulejo: { t: "ceramica", m: 0.6, cf: 0.2, nf: 0.2, r: [0.08, 0.3], vz: [0.8, 0.06], sob: "#d8b896", gasto: 0.25, mancha: 0.8, varia: 0.06 },
  barro: { t: "barro", m: 0.6, cf: 0.9, nf: 0.7, r: [0.78, 1], sob: "#f0b48c", gasto: 0.6, mancha: 0.3, varia: 0.14 },
  algodao: { t: "tecido", m: 0.16, cf: 0.55, nf: 0.8, r: [0.85, 1], pn: [0.35, 0.6], sob: "#ffffff", gasto: 0.12, varia: 0.08 },
  brim: { t: "jeans", m: 0.3, cf: 0.9, nf: 0.9, r: [0.8, 1], pn: [0.2, 0.6], sob: "#dfe6f2", gasto: 0.55, varia: 0.14 },
  malha: { t: "malha", m: 0.2, cf: 1, nf: 1.2, r: [0.9, 1], pn: [0.6, 0.5], sob: "#ffffff", gasto: 0.1, varia: 0.08 },
  moletom: { t: "felpa", m: 0.22, cf: 0.6, nf: 0.8, r: [0.92, 1], pn: [0.7, 0.45], sob: "#ffffff", gasto: 0.16, varia: 0.08 },
  veludo: { t: "veludo", m: 0.5, cf: 0.7, nf: 0.6, r: [0.8, 1], pn: [1, 0.35], sob: "#ffffff", gasto: 0.2, varia: 0.1 },
  toalha: { t: "felpa", m: 0.12, cf: 0.8, nf: 1.2, r: [0.95, 1], pn: [0.8, 0.6], gasto: 0.05, varia: 0.06 },
  palha: { t: "palha", m: 0.35, cf: 1, nf: 1.1, r: [0.6, 0.9], gasto: 0.3, mancha: 0.2, varia: 0.12 },
  corda: { t: "corda", m: 0.12, cf: 1, nf: 1.2, r: [0.85, 1], varia: 0.1, fio: true },
  couro: { t: "couro", m: 0.35, cf: 0.8, nf: 0.8, r: [0.35, 0.7], vz: [0.15, 0.4], sob: "#c99a6a", sobR: 0.9, gasto: 0.8, mancha: 0.6, varia: 0.14 },
  cortica: { t: "cortica", m: 0.4, cf: 1, nf: 0.8, r: [0.85, 1], varia: 0.1 },
  papel: { t: "papel", m: 0.3, cf: 0.45, nf: 0.35, r: [0.85, 1], sob: "#fffaf0", gasto: 0.2, varia: 0.04 },
  papelao: { t: "papelao", m: 0.5, cf: 0.9, nf: 0.6, r: [0.85, 1], sob: "#ecd0a4", gasto: 0.6, varia: 0.1 },
  folha: { t: "folha", m: 0.12, cf: 0.7, nf: 0.6, r: [0.38, 0.65], vz: [0.2, 0.3], gasto: 0, varia: 0.2 },
  casca: { t: "casca", m: 0.7, cf: 1, nf: 1.2, r: [0.85, 1], varia: 0.16, fio: true },
  cera: { t: "plastico", m: 0.3, cf: 0.1, nf: 0.2, r: [0.35, 0.55], pn: [0.4, 0.4], varia: 0.06 },
  comida: { t: "reboco", m: 0.12, cf: 0.6, nf: 0.6, r: [0.35, 0.7], vz: [0.25, 0.3], varia: 0.16 },
  pao: { t: "concreto", m: 0.18, cf: 0.7, nf: 0.5, r: [0.55, 0.85], sob: "#8a4a22", gasto: 0.4, varia: 0.2 },
  pele: { t: "pele_poro", m: 0.3, cf: 0.12, nf: 0.12, r: [0.5, 0.68], pn: [0.35, 0.5], varia: 0.03 },
  liso: { t: "reboco", m: 0.8, cf: 0.15, nf: 0.25, r: [0.5, 0.75], sob: "#ffffff", gasto: 0.3, mancha: 0.4, varia: 0.07 },
};
/** `g` = liga o acabamento da peça: gasto da quina 0..1, lasca, mancha, varia, `sob` = cor de baixo, `m` = metros da textura, `eixo` = por onde corre o fio, `poeira` = escurece junto do chão, `map` = desenho por UV, `op` = transparência, `cf`/`nf` = força da textura, `sem` = semente */
export type OpM = { gasto?: number; lasca?: number; mancha?: number; varia?: number; sob?: string; m?: number; eixo?: 0 | 1 | 2; poeira?: number; map?: THREE.Texture; bump?: THREE.Texture; op?: number; cf?: number; nf?: number; r?: [number, number]; sem?: number; lado?: THREE.Side; em?: string; ei?: number; uv?: [number, number]; vz?: [number, number] };

// ---------------- texturas ----------------
const NOMES = Array.from(new Set(Object.values(T).map((b) => b.t)));
const TX = new Map<string, THREE.Texture>(); let pronta = false, espera: Promise<void> | null = null;
const chapa = (r: number, g: number, b: number) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); t.needsUpdate = true; return t; };
const carrega = async () => { await MeshoptSimplifier.ready; const L = new THREE.TextureLoader(), um = async (k: string, arq: string, falta: () => THREE.Texture) => { let t: THREE.Texture; try { t = await L.loadAsync(staticFile(arq)); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; } catch { console.log(">> sem textura", arq); t = falta(); } t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; TX.set(k, t); };
  await Promise.all([um("marcas", "tx/marcas.png", () => chapa(60, 0, 128)), ...NOMES.flatMap((n) => [um(n + "_c", `tx/${n}_c.jpg`, () => chapa(128, 128, 128)), um(n + "_n", `tx/${n}_n.jpg`, () => chapa(128, 128, 255)), um(n + "_m", `tx/${n}_m.jpg`, () => chapa(128, 255, 128))])]); pronta = true; };
/** segura o quadro até o acervo de texturas chegar (o Remotion espera: é o Suspense do ThreeCanvas) */
export const comTexturas = () => { if (!pronta) throw (espera ??= carrega()); };
/** para o estúdio: carrega e conta o que falta */
export const carregaTexturas = () => (espera ??= carrega());
export const PEND = { n: 0 };
export const pecasPendentes = () => PEND.n;
/** o mesmo, para a `Tela`: falso enquanto carrega (sem isto a primeira foto de uma leva saía vazia) */
export const useTexturas = (quer: boolean) => { const [ok, set] = React.useState(pronta); React.useEffect(() => { if (!quer || pronta) return; const h = delayRender("texturas das peças", { timeoutInMilliseconds: 120000 }); (espera ??= carrega()).then(() => { set(true); continueRender(h); }); }, [quer]); return !quer || ok || pronta; };
export const tx = (n: string) => TX.get(n)!;

// ---------------- sombra que amolece com a distância ----------------
/** troca a sombra dura do three por uma que é nítida no contato e larga longe. `light.shadow.radius` = quanto abre (o `Dir` calcula) */
const RAPIDO = !!(globalThis as any).__rapido;
export const SOMBRA = THREE.ShaderChunk.shadowmap_pars_fragment.replace("float getShadow(", "float getShadowDura(").replace(/#endif\s*$/, /* glsl */ `
float ignS(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec2 vog(int i, float n, float a) { float r = sqrt((float(i) + .5) / n), t = float(i) * 2.39996323 + a; return r * vec2(cos(t), sin(t)); }
float getShadow(sampler2D sm, vec2 sz, float si, float bias, float rad, vec4 c) {
  c.xyz /= c.w; c.z += bias; if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.;
  vec3 dx = dFdx(c.xyz), dy = dFdy(c.xyz); float det = dx.x * dy.y - dx.y * dy.x; vec2 gz = abs(det) < 1e-12 ? vec2(0.) : clamp(vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det, -3., 3.);
  const int NB = ${RAPIDO ? 5 : 18}, NL = ${RAPIDO ? 9 : 36};
  float a = ignS(gl_FragCoord.xy) * 6.2831853, px = 1.5 / sz.x, busca = clamp(rad * .16, px * 2., .045), s = 0., n = 0.;
  for (int i = 0; i < NB; i++) { vec2 o = vog(i, float(NB), a) * busca; float d = unpackRGBAToDepth(texture2D(sm, c.xy + o)); if (d < c.z + dot(gz, o) - .0006) { s += d; n += 1.; } }
  if (n < .5) return 1.; float pen = clamp((c.z - s / n) * rad, px, .055), l = 0.;
  // as 12 primeiras cobrem o disco inteiro: se todas concordam, é sombra cheia ou luz cheia e as outras 24 não são lidas
  for (int i = 0; i < NL; i++) { vec2 o = vog((i * 11) % NL, float(NL), a + 1.7) * pen; l += step(c.z + dot(gz, o) - .0004, unpackRGBAToDepth(texture2D(sm, c.xy + o))); if (i == 11 && (l < .5 || l > 11.5)) { l = l < .5 ? 0. : float(NL); break; } }
  return mix(1., l / float(NL), si); }
#endif`);
/** de costas para a luz a conta já dá zero: não lê a sombra */
export const LUZ_FRENTE = THREE.ShaderChunk.lights_fragment_begin.replaceAll("directLight.visible && receiveShadow", "directLight.visible && receiveShadow && dot(geometryNormal, directLight.direction) > 0.");
// Contas que o three faz à toa, em todo material físico: luz que não chega no ponto (de costas, fora do cone) e reflexo borrado de coisa fosca.
{ const C = THREE.ShaderChunk as any, troca = (k: string, a: string, n: string) => { if (C[k].includes(n)) return; if (!C[k].includes(a)) throw new Error(`three mudou: ${k}`); C[k] = C[k].replace(a, n); };
  troca("lights_physical_pars_fragment", "vec3 irradiance = dotNL * directLight.color;", "vec3 irradiance = dotNL * directLight.color; if (irradiance.r + irradiance.g + irradiance.b < 1e-4) return;");
  // acima de 0,62 de aspereza o reflexo do ambiente é a própria luz difusa: uma leitura no lugar de três
  troca("lights_fragment_maps", "radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );", "float foscoLuz_ = smoothstep(.5, .62, material.roughness); if (foscoLuz_ < 1.) radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * (1. - foscoLuz_); radiance += iblIrradiance * RECIPROCAL_PI * foscoLuz_;"); }
/** joelho: clareado forte assenta em vez de estourar */
export const JOELHO = /* glsl */ `vec3 joelho(vec3 x) { if (!(x.r + x.g + x.b < 1e4)) x = vec3(.5); vec3 a = vec3(.72); return mix(x, a + (1. - a) * (1. - exp(-(x - a) / (1. - a) * .82)), step(a, x)); }`;

/** a pele do boneco tem joelho próprio: pára em ~93% na tela, para a cabeça ler como bola e não como chapa. `PELE` = [exposição, volta da luz 0..1 (claro, meio, sombra lavanda), calor do branco 0..1]; `LUME` = de onde a luz do rosto vem: [x, y, z no mundo, 1] ou [0, 0, 0, 0] = a primeira direcional. A `Tela` volta a [1, 0, 0]; quem ilumina a cena acerta */
export const PELE = { value: new THREE.Vector3(1, 0, 0) }, LUME = { value: new THREE.Vector4(0, 0, 0, 0) };
/** quanto a pele guarda a própria cor 0..1 sob luz colorida (sol de fim de tarde deixava o rosto laranja, noite deixava roxo; TP2, 24/12). O filme liga uma vez, na sua tela; 0 = como antes */
export const PELE_K = { value: 0 };
const JOELHO_PELE = /* glsl */ `uniform vec3 uPele; uniform vec4 uLume; uniform float uPeleK; vec3 joelhoPele(vec3 x) { if (!(x.r + x.g + x.b < 1e4)) x = vec3(.6); x *= uPele.x; vec3 a = vec3(.60), w = mix(vec3(.785, .762, .738), vec3(.80, .755, .672), uPele.z) - a; return mix(x, a + w * (1. - exp(-(x - a) / w * .92)), step(a, x)); }`;
const VOLTA_PELE = /* glsl */ `{ vec3 ldF = vec3(-.45, .72, .53);
    #if NUM_DIR_LIGHTS > 0
    ldF = directionalLights[0].direction;
    #endif
    if (uLume.w > .5) ldF = normalize((viewMatrix * vec4(uLume.xyz, 1.)).xyz + vViewPosition);
    outgoingLight *= mix(vec3(1.), mix(vec3(.80, .71, .78), vec3(1.), smoothstep(-.25, 1., dot(normal, ldF))), uPele.y); }
  { const vec3 lP = vec3(.3, .5, .2); outgoingLight = mix(outgoingLight, diffuseColor.rgb / max(dot(diffuseColor.rgb, lP), .02) * dot(outgoingLight, lP), uPeleK); }
  outgoingLight = joelhoPele(outgoingLight);`;

const VS_P = /* glsl */ `varying vec3 vOP; varying vec3 vON; varying vec3 vWP; varying mat3 vNM; varying float vSe;\n`;
const VS = /* glsl */ `#include <project_vertex>
  { mat4 mO = modelMatrix;
  #ifdef USE_INSTANCING
  mO = modelMatrix * instanceMatrix; vSe = fract(float(gl_InstanceID) * .61803);
  #else
  vSe = 0.;
  #endif
  vec3 eS = vec3(length(mO[0].xyz), length(mO[1].xyz), length(mO[2].xyz)); vOP = transformed * eS; vON = objectNormal / max(eS, vec3(1e-6)); mat4 mV = viewMatrix * mO; vNM = mat3(normalize(mV[0].xyz), normalize(mV[1].xyz), normalize(mV[2].xyz)); vWP = (mO * vec4(transformed, 1.)).xyz; }`;
const FS_P = /* glsl */ `varying vec3 vOP; varying vec3 vON; varying vec3 vWP; varying mat3 vNM; varying float vSe;
uniform sampler2D tC, tN, tM, tK; uniform float mM, cF, nF, gG, gL, gK, gV, gP, sE; uniform vec2 rR; uniform vec3 cS; uniform vec2 cSm; uniform float mET, gelaP;
float gR_, gMe_, gAO_; vec3 gNo_;`;
// por eixo do fio: base (T, B) de cada um dos três lados
const EIXO: Record<number, [string, string][]> = { 1: [["0,0,1", "0,1,0"], ["1,0,0", "0,0,1"], ["1,0,0", "0,1,0"]], 0: [["0,0,1", "0,1,0"], ["0,0,1", "1,0,0"], ["0,1,0", "1,0,0"]], 2: [["0,1,0", "0,0,1"], ["1,0,0", "0,0,1"], ["1,0,0", "0,1,0"]] };
/** lê a textura só nos lados que pesam (quase todo pixel: um dos três) e só com o detalhe que a tela mostra: de longe, cor; de perto, relevo e brilho */
const FS = (e: number, porUV: boolean) => { const lado = (i: number) => `if (b.${"xyz"[i]} > 0.) { vec2 u = vec2(dot(q, vec3(${EIXO[e][i][0]})), dot(q, vec3(${EIXO[e][i][1]}))) + off.${["xy", "yz", "zx"][i]}, ux = vec2(dot(qx, vec3(${EIXO[e][i][0]})), dot(qx, vec3(${EIXO[e][i][1]}))), uy = vec2(dot(qy, vec3(${EIXO[e][i][0]})), dot(qy, vec3(${EIXO[e][i][1]})));
    c += textureGrad(tC, u, ux, uy).rgb * b.${"xyz"[i]}; if (det > 0.) { m += textureGrad(tM, u, ux, uy).rgb * b.${"xyz"[i]}; vec2 n = textureGrad(tN, u, ux, uy).xy * 2. - 1.; gNo_ += (vec3(${EIXO[e][i][0]}) * n.x + vec3(${EIXO[e][i][1]}) * n.y) * b.${"xyz"[i]}; } }`;
  return /* glsl */ `#include <color_fragment>
  { float se = sE + vSe; vec3 nO = normalize(vON), b = pow(abs(nO), vec3(5.)); b /= dot(b, vec3(1.)); vec3 bk = step(max(b.x, max(b.y, b.z)), b); b = max(b - .06, 0.); b /= dot(b, vec3(1.)); vec3 q = vOP / mM, off = vec3(fract(se * 7.13), fract(se * 3.71), fract(se * 5.37));
  vec3 qx = dFdx(q), qy = dFdy(q), c = vec3(0.), m = vec3(0.); gNo_ = vec3(0.); float tam = sqrt(max(dot(qx, qx), dot(qy, qy))), det = 1. - smoothstep(.012, .020, tam); // tam: quanto da textura cabe num pixel
  ${porUV ? "vec2 u = vUvP * uVm / mM + off.xy; c = texture2D(tC, u).rgb; m = texture2D(tM, u).rgb; gNo_ = vec3(texture2D(tN, u).xy * 2. - 1., 0.); det = 1.;" : [0, 1, 2].map(lado).join("\n  ")}
  m = mix(vec3(.5, 1., .5), m, det); gNo_ *= nF * det;
  // marcas de uso: mancha de mão, risco, nuvem — em outra escala, para não repetir com a textura
  vec3 qk = vOP / .47 + off.zxy, kx = qx * mM / .47, ky = qy * mM / .47; vec2 uk = bk.x > .5 ? qk.zy : bk.y > .5 ? qk.xz : qk.xy, ukx = bk.x > .5 ? kx.zy : bk.y > .5 ? kx.xz : kx.xy, uky = bk.x > .5 ? ky.zy : bk.y > .5 ? ky.xz : ky.xy; vec3 k = textureGrad(tK, uk, ukx, uky).rgb; float nu = texture2D(tK, qk.xy * .31 + qk.z * .23).b;
  // curvatura: quina para fora gasta e clareia, canto para dentro junta sombra
  vec3 nG = normalize(vNormal), pV = -vViewPosition, dx = dFdx(pV), dy = dFdy(pV); float px = max(length(dx), length(dy)), cv = (dot(dFdx(nG), dx) + dot(dFdy(nG), dy)) / (dot(dx, dx) + dot(dy, dy) + 1e-9); float perto = 1. - smoothstep(.003, .011, px), qu = smoothstep(18., 95., cv) * perto, ca = smoothstep(-14., -90., cv) * perto;
  diffuseColor.rgb *= pow(clamp(c * 2., .02, 3.), vec3(2.2 * cF)); diffuseColor.rgb *= 1. + gV * ((nu - .5) * 1.5 + (k.b - .5) * .5); diffuseColor.rgb *= 1. + .10 * qu * min(gG * 2., 1.) - .38 * ca;
  float w = smoothstep(.30, .52, qu * gG * (.35 + 1.1 * k.b)), ls = gL > 0. ? smoothstep(1. - gL * .42, 1. - gL * .42 + .03, k.b * .62 + nu * .38) : 0.; float ri = smoothstep(.45, .8, k.g) * min(gG, 1.) * .55; w = max(w, ls); diffuseColor.rgb = mix(diffuseColor.rgb, cS, max(w, ri * .5));
  float mn = smoothstep(.25, .85, k.r) * gK; diffuseColor.rgb *= 1. - .07 * mn;
  if (gP > 0.) { float po = smoothstep(.34, .0, vWP.y + .10 * (nu - .5)) * gP; diffuseColor.rgb *= mix(vec3(1.), vec3(.66, .58, .56), po * (.5 + .5 * k.b)); }
  gR_ = mix(rR.x, rR.y, clamp((m.r - .5) * 1.4 + .5, 0., 1.)); gR_ = clamp(gR_ + .22 * mn + .12 * ri, .03, 1.); gR_ = mix(gR_, cSm.x, w); gMe_ = mix(mET, cSm.y, w); gAO_ = mix(1., m.g, .8) * (1. - .5 * ca); gNo_ *= 1. - .6 * ls;
  if (uGelo * gelaP > .001) { vec3 cG = diffuseColor.rgb; vec2 gG_ = geada(cG, inverseTransformDirection(nG * (gl_FrontFacing ? 1. : -1.), viewMatrix), vWP) * smoothstep(uGeloNao.w * .85, uGeloNao.w, distance(vWP, uGeloNao.xyz)); if (gG_.x > .002) { diffuseColor.rgb = mix(diffuseColor.rgb, cG, clamp(gG_.x / max(uGelo, .01), 0., 1.)); gR_ = mix(gR_, mix(.34, .82, gG_.y), gG_.x * .9); gMe_ *= 1. - gG_.x; gNo_ *= 1. - .85 * gG_.y; } } }`; };
/** pano, couro e papel são de gente: não gelam */
const QUENTE = new Set<Materia>(["algodao", "brim", "malha", "moletom", "veludo", "toalha", "couro", "borracha", "papel", "comida", "pao", "pele"]);

const cache = new Map<string, THREE.Material>(), ids = new WeakMap<object, number>(); let nid = 0; const idDe = (o?: object) => { if (!o) return 0; let i = ids.get(o); if (!i) ids.set(o, (i = ++nid)); return i; };
/** o material pronto (um só para cada combinação). Chame no render: na primeira vez segura o quadro até a textura chegar */
export const mat = (nome: Materia, cor = "#ffffff", o: OpM = {}): THREE.MeshPhysicalMaterial => { comTexturas();
  const key = `${nome}|${cor}|${JSON.stringify({ ...o, map: idDe(o.map), bump: idDe(o.bump) })}`; const ja = cache.get(key); if (ja) return ja as THREE.MeshPhysicalMaterial;
  const b = T[nome], vz = o.vz ?? b.vz, vidro = nome === "vidro" || nome === "vidroFosco", m = new THREE.MeshPhysicalMaterial({ color: cor, map: o.map ?? null, roughness: 0.6, metalness: 0, side: o.lado ?? THREE.FrontSide });
  if (o.bump) { m.bumpMap = o.bump; m.bumpScale = 1; } if (vz) { m.clearcoat = vz[0]; m.clearcoatRoughness = vz[1]; } if (b.pn) { m.sheen = b.pn[0]; m.sheenRoughness = b.pn[1]; m.sheenColor.set(cor).lerp(new THREE.Color("#ffffff"), 0.35); }
  if (o.op !== undefined || vidro) { m.transparent = true; m.opacity = o.op ?? 0.16; m.depthWrite = false; } if (o.em) { m.emissive.set(o.em); m.emissiveIntensity = o.ei ?? 1; } if (vidro) { m.specularIntensity = 1; m.envMapIntensity = 2.2; }
  const e = o.eixo ?? 1, u = { tC: { value: tx(b.t + "_c") }, tN: { value: tx(b.t + "_n") }, tM: { value: tx(b.t + "_m") }, tK: { value: tx("marcas") }, mM: { value: o.m ?? b.m }, cF: { value: o.cf ?? b.cf }, nF: { value: o.nf ?? b.nf }, gG: { value: o.gasto ?? b.gasto ?? 0 }, gL: { value: o.lasca ?? b.lasca ?? 0 }, gK: { value: o.mancha ?? b.mancha ?? 0 }, gV: { value: o.varia ?? b.varia ?? 0 }, gP: { value: o.poeira ?? 0 }, sE: { value: o.sem ?? 0 }, rR: { value: new THREE.Vector2(...(o.r ?? b.r)) }, cS: { value: new THREE.Color(o.sob ?? b.sob ?? "#ffffff") }, cSm: { value: new THREE.Vector2(b.sobR ?? 0.85, b.sobM ?? 0) }, mET: { value: b.met ?? 0 }, gelaP: { value: QUENTE.has(nome) ? 0 : 1 }, ...UG, uVm: { value: new THREE.Vector2(...(o.uv ?? [1, 1])) } };
  if (!o.sob && b.sob === "#ffffff") u.cS.value.set(cor).lerp(new THREE.Color("#ffffff"), b.met ? 0.6 : 0.42);
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); const uv = !!o.uv;
    s.vertexShader = VS_P + (uv ? "varying vec2 vUvP;\n" : "") + s.vertexShader.replace("#include <project_vertex>", VS + (uv ? "\n vUvP = uv;" : ""));
    s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", "").replace("#include <opaque_fragment>", "#include <alphatest_fragment>\n#include <opaque_fragment>").replace("#include <common>", `#include <common>\n${JOELHO}\n${GELO_GLSL}\n${FS_P}${uv ? "varying vec2 vUvP; uniform vec2 uVm;" : ""}`).replace("#include <shadowmap_pars_fragment>", SOMBRA).replace("#include <lights_fragment_begin>", LUZ_FRENTE).replace("#include <color_fragment>", FS(e, uv))
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = gR_;").replace("#include <metalnessmap_fragment>", "float metalnessFactor = gMe_;")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n normal = normalize(normal + ${uv ? "gNo_" : "vNM * gNo_"} * (gl_FrontFacing ? 1. : -1.));`)
      .replace("#include <aomap_fragment>", "#include <aomap_fragment>\n reflectedLight.indirectDiffuse *= gAO_; reflectedLight.indirectSpecular *= gAO_;")
      .replace("#include <opaque_fragment>", `if (!(outgoingLight.r + outgoingLight.g + outgoingLight.b < 1e4)) outgoingLight = diffuseColor.rgb * .6; // quina com relevo dava cor inválida e o Bloom pintava o quadro de branco (TP14)\n outgoingLight = joelho(outgoingLight);\n${vidro ? "diffuseColor.a = clamp(diffuseColor.a + max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b) * .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 1.5) + .5 * max(0., outgoingLight.g - .75), 0., 1.);" : ""}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => `pc3|${e}|${o.uv ? 1 : 0}|${vidro}`; if (QUENTE.has(nome)) QUENTES.add(m); if (!vidro) fichas.set(m, [(u.rR.value.x + u.rR.value.y) / 2, u.mET.value]); cache.set(key, m); return m; };
// ---------------- a mesma matéria para coisa pequena ----------------
const QUENTES = new WeakSet<THREE.Material>(), fichas = new WeakMap<THREE.Material, [number, number]>(), leves = new WeakMap<THREE.Material, THREE.Material | null>();
const SOMBRA_L = SOMBRA.slice(0, SOMBRA.indexOf("float getShadow(")) + /* glsl */ `float getShadow(sampler2D sm, vec2 sz, float si, float bias, float rad, vec4 c) { c.xyz /= c.w; c.z += bias; if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.; float a = ignS(gl_FragCoord.xy) * 6.2831853, l = 0.; for (int i = 0; i < 4; i++) l += step(c.z - .0006, unpackRGBAToDepth(texture2D(sm, c.xy + vog(i, 4., a) * 2.2 / sz.x))); return mix(1., l / 4., si); }\n#endif`;
/** parafuso, grão, folha: num objeto de poucos pixels a textura não aparece, e a conta dela é 9 em cada 10 do quadro. Mesma cor, mesmo brilho médio, mesmas luzes. `null` = não é matéria nossa */
export const leveDe = (m: THREE.Material): THREE.Material | null => { const ja = leves.get(m); if (ja !== undefined) return ja; const f = fichas.get(m), p = m as THREE.MeshPhysicalMaterial; let l: THREE.MeshStandardMaterial | null = null;
  if (f && !p.bumpMap) { l = new THREE.MeshStandardMaterial({ color: p.color, map: p.map, roughness: f[0], metalness: f[1], side: p.side, transparent: p.transparent, opacity: p.opacity, depthWrite: p.depthWrite, emissive: p.emissive, emissiveIntensity: p.emissiveIntensity, vertexColors: p.vertexColors, envMapIntensity: p.envMapIntensity });
    const qt = QUENTES.has(m); l.onBeforeCompile = (s) => { if (!qt) { Object.assign(s.uniforms, UG); s.vertexShader = "varying vec3 vWG;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n { mat4 mG = modelMatrix;\n#ifdef USE_INSTANCING\n mG = modelMatrix * instanceMatrix;\n#endif\n vWG = (mG * vec4(transformed, 1.)).xyz; }"); s.fragmentShader = "varying vec3 vWG;\n" + s.fragmentShader.replace("#include <common>", `#include <common>\n${GELO_GLSL}`).replace("#include <color_fragment>", "#include <color_fragment>\n if (uGelo > .001 && distance(vWG, uGeloNao.xyz) > uGeloNao.w) geada(diffuseColor.rgb, inverseTransformDirection(normalize(vNormal), viewMatrix), vWG);"); } s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${JOELHO}`).replace("#include <shadowmap_pars_fragment>", SOMBRA_L).replace("#include <lights_fragment_begin>", LUZ_FRENTE).replace("#include <opaque_fragment>", "outgoingLight = joelho(outgoingLight);\n#include <opaque_fragment>"); }; l.customProgramCacheKey = () => (qt ? "pcL1" : "pcL2"); }
  leves.set(m, l); return l; };
/** o mesmo teto de ~93% para todo branco de toon (bigode, sobrancelha, cabelo). A `Tela` liga só na arte 2. Fica na base do material, como última conta: muito cabelo é toon sem joelho, e o brilho dele soma depois; o branco passava de 1, chapava e entrava no Bloom. A pele tem o teto dela */
export const TETO = { value: 0 };
const TETO_FS = /* glsl */ `{ vec3 xT = gl_FragColor.rgb, aT = vec3(.60), wT = vec3(.80, .79, .775) - aT; gl_FragColor.rgb = mix(xT, mix(xT, aT + wT * (1. - exp(-(xT - aT) / wT * .92)), step(aT, xT)), uTeto); }\n#include <tonemapping_fragment>`;
THREE.MeshToonMaterial.prototype.onBeforeCompile = (s) => { s.uniforms.uTeto = TETO; s.fragmentShader = "uniform float uTeto;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", TETO_FS); };
/** põe sombra macia e joelho num material qualquer (modelo CC0 com textura própria, toon do boneco) */
export const amacia = <M extends THREE.Material>(m: M, chave = "ama"): M => { const antes = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m), pele = !!k0 && k0().startsWith("pele"); m.onBeforeCompile = (s, r) => { antes?.call(m, s, r); if (pele) Object.assign(s.uniforms, { uPele: PELE, uLume: LUME, uPeleK: PELE_K }); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${pele ? JOELHO_PELE : JOELHO}`).replace("#include <shadowmap_pars_fragment>", SOMBRA).replace("#include <opaque_fragment>", `${pele ? VOLTA_PELE : `outgoingLight = joelho(outgoingLight)${chave === "toon2" ? " * .9" : ""};`}\n#include <opaque_fragment>`); if (pele) s.fragmentShader = s.fragmentShader.replace(TETO_FS, "#include <tonemapping_fragment>"); }; m.customProgramCacheKey = () => `${chave}|${k0 ? k0() : ""}`; return m; };
