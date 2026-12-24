// O branco do TP12: o mundo é uma folha de caderno sem fim, e o que ninguém olha é recortado dela.
//   <Branco />            chão e fundo de papel (pauta que some ao longe, fibra, sombra macia)
//   <Corta u={0..1}>      recorta com tesoura tudo o que estiver dentro: 0 inteiro, 1 sumiu. `volta` = nasce em três tempos: lápis, cor chapada, matéria
//   <Corta discos={[…]}>  só existe onde alguém está olhando: a união de discos [x, z, raio] no chão (serve para a cidade inteira virar ilhas)
// Serve para qualquer malha: troca o material dos filhos por uma cópia com o corte dentro (a original, que é comum a todos, não muda).
import React from "react";
import * as THREE from "three";
import { V3, mix } from "../v4/num";
import { desenho } from "../v4/malha";

export const PAPEL = "#f4f0e4";
const MAXD = 40;
type U = Record<string, THREE.IUniform>;
const VS = "varying vec3 pkvCo; varying vec3 pkvCw; uniform mat4 pkcInv;\n", FS = /* glsl */ `varying vec3 pkvCo; varying vec3 pkvCw; uniform vec3 pkcDir; uniform float pkcF; uniform float pkcJ; uniform float pkcP; uniform float pkcW; uniform float pkcVolta; uniform float pkcT; uniform vec2 pkcB; uniform int pkcN; uniform vec3 pkcD[${MAXD}]; uniform vec3 pkcPapel;
float pkcR_(float n) { return fract(sin(n * 91.345 + 3.1) * 47453.5453); }
float pkcZig(float x) { float i = floor(x), f = x - i; return mix(pkcR_(i), pkcR_(i + 1.), f) * 2. - 1.; }
/* > 0 = recortado. Serrilha em segmentos retos: é tesoura, não fumaça */
float pkcCampo(vec3 q) { float s = 1e6;
  if (pkcN > 0) { for (int i = 0; i < ${MAXD}; i++) { if (i >= pkcN) break; vec2 d = q.xz - pkcD[i].xy; float a = atan(d.y, d.x), r = pkcD[i].z; s = min(s, length(d) - r * (1. + .13 * pkcZig(a * 2.2 + float(i) * 7.)) - pkcJ * pkcZig(a * r / pkcP + float(i) * 3.)); } return s; }
  vec3 up = abs(pkcDir.y) > .8 ? vec3(1., 0., 0.) : vec3(0., 1., 0.), a = normalize(cross(pkcDir, up)), b = cross(pkcDir, a);
  return dot(q, pkcDir) - pkcF + pkcJ * (.72 * pkcZig(dot(q, a) / pkcP) + .5 * pkcZig(dot(q, b) / pkcP * 1.31 + 5.)); }
`;
const CORPO = /* glsl */ `float pkcS_ = pkcCampo(pkvCo); if (pkcS_ > 0.) discard;`;
const FIM = /* glsl */ `{ vec3 n = normalize(cross(dFdx(pkvCw), dFdy(pkvCw))), v = normalize(cameraPosition - pkvCw); float raso = 1. - abs(dot(n, v)), L = dot(gl_FragColor.rgb, vec3(.3, .55, .15));
  if (pkcVolta > .5) { float d = -pkcS_, lap = pkcT < 0. ? 1. - smoothstep(pkcB.x * .92, pkcB.x, d) : 1. - smoothstep(.42, .55, pkcT), cha = pkcT < 0. ? 1. - smoothstep(pkcB.y * .94, pkcB.y, d) : 1. - smoothstep(.72, .98, pkcT); vec2 h = gl_FragCoord.xy; float w1 = abs(fract((h.x + h.y + 2. * sin(h.x * .05)) / 9.) - .5), w2 = abs(fract((h.x - h.y + 2. * sin(h.y * .06)) / 9.) - .5);
    vec3 chap = diffuseColor.rgb * (L < .12 ? .72 : 1.); float risco = max(max(smoothstep(.6, .74, raso) * 1.15, (L < .3 ? smoothstep(.34, .46, w1) : 0.) * .6), (L < .1 ? smoothstep(.34, .46, w2) : 0.) * .7); vec3 lapis = mix(pkcPapel, vec3(.2, .2, .34), min(1., risco * .9));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, chap, cha); gl_FragColor.rgb = mix(gl_FragColor.rgb, lapis, lap); }
  if (!gl_FrontFacing) gl_FragColor.rgb = pkcPapel * (.8 + .16 * (1. - raso));
  if (pkcS_ > -pkcW) gl_FragColor.rgb = pkcPapel; }`;
const antesDoFim = (s: string, x: string) => { const i = s.lastIndexOf("}"); return s.slice(0, i) + x + "\n}"; };
/* um Corta dentro do outro: cada camada tem os seus nomes (pkc, pkc1, pkc2...), senão a placa recusa o material e a peça some */
const PAI = new WeakMap<THREE.Material, THREE.Material>(), camadas = (m: THREE.Material) => { const q = [m]; for (let p = PAI.get(m); p; p = PAI.get(p)) q.push(p); return q; }, nome = (t: string, n: number) => (n ? t.replace(/pk([cv])(?=[A-Z])/g, `pk${n}$1`) : t);
const veste = (m: THREE.Material, u: U): THREE.Material => { const n = camadas(m).length - 1, c = m.clone(), antes = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m), semCor = !(m as any).color; if (m.side === THREE.FrontSide) c.side = THREE.DoubleSide;
  if ((m as any).isShaderMaterial) return m;
  c.onBeforeCompile = (s, r) => { antes?.call(m, s, r); for (const k in u) s.uniforms[nome(k, n)] = u[k];
    s.vertexShader = nome(VS, n) + antesDoFim(s.vertexShader, nome("{ vec4 q = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n q = instanceMatrix * q;\n#endif\n q = modelMatrix * q; pkvCw = q.xyz; pkvCo = (pkcInv * q).xyz; }", n));
    /* folha de árvore da cidade (matéria 12 e 21) já vem com os dois lados: sem isto o verso saía papel e a árvore parecia nevada */
    const FI = s.fragmentShader.includes("varying vec4 vK") ? FIM.replace("if (!gl_FrontFacing)", "if (!gl_FrontFacing && (abs(vK.x - 12.) < .5 || abs(vK.x - 21.) < .5)) discard; if (!gl_FrontFacing)") : FIM;
    const f = nome(FS, n) + s.fragmentShader, i = f.indexOf("{", f.indexOf("void main")); s.fragmentShader = antesDoFim(f.slice(0, i + 1) + nome(CORPO, n) + f.slice(i + 1), nome(semCor || !f.includes("diffuseColor") ? FI.replace("diffuseColor.rgb", "gl_FragColor.rgb") : FI, n)); };
  PAI.set(c, m); c.customProgramCacheKey = () => `corta3.${n}|${k0 ? k0() : ""}`; return c; };

const sombraM = (un: U) => { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.onBeforeCompile = (s) => { Object.assign(s.uniforms, un); s.vertexShader = VS + antesDoFim(s.vertexShader, "{ vec4 q = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n q = instanceMatrix * q;\n#endif\n q = modelMatrix * q; pkvCw = q.xyz; pkvCo = (pkcInv * q).xyz; }"); const f = FS + s.fragmentShader, i = f.indexOf("{", f.indexOf("void main")); s.fragmentShader = f.slice(0, i + 1) + CORPO + f.slice(i + 1); }; d.customProgramCacheKey = () => "corta-sombra2"; return d; };

export type CortaP = { /** 0 inteiro .. 1 sumiu (com `volta`: 0 nada .. 1 pronto) */ u?: number; volta?: boolean; /** tudo no mesmo tempo da volta: 0,4 lápis · 0,7 cor chapada · 1 pronto */ tom?: number; /** por onde anda o corte e entre que medidas (m, no espaço do grupo) */ dir?: V3; de?: number; ate?: number; /** serrilha: altura e passo (m); filete branco (m) */ jag?: number; passo?: number; filete?: number; /** volta: largura da faixa de lápis e da de cor chapada (m) */ faixas?: [number, number]; /** existe só dentro destes discos [x, z, raio] */ discos?: V3[]; /** parte a parte: { "orelha-1": 0.4 } = o grupo com esse `name` está 40% desenhado (0 não existe · 0,4 lápis · 0,7 cor · 1 pronto). Quem não está na lista aparece inteiro */ partes?: Record<string, number>; p?: V3; children: React.ReactNode };
export const Corta: React.FC<CortaP> = ({ u = 0, volta = false, tom, dir = [1, 0, 0], de = -0.5, ate = 0.5, jag = 0.03, passo = 0.12, filete = 0.008, faixas = [0.18, 0.3], discos, partes, p, children }) => {
  const g = React.useRef<THREE.Group>(null), feitos = React.useRef(new Map<string, Map<THREE.Material, THREE.Material>>()), nossos = React.useRef(new WeakMap<THREE.Material, string>()), us = React.useRef(new Map<string, U>()), antes = React.useRef(new Map<THREE.Mesh, [THREE.Material | THREE.Material[], THREE.Material | undefined]>());
  const novoU = (): U => ({ pkcInv: { value: new THREE.Matrix4() }, pkcDir: { value: new THREE.Vector3(1, 0, 0) }, pkcF: { value: 0 }, pkcJ: { value: 0 }, pkcP: { value: 1 }, pkcW: { value: 0 }, pkcVolta: { value: 0 }, pkcB: { value: new THREE.Vector2(1, 1) }, pkcN: { value: 0 }, pkcD: { value: Array.from({ length: MAXD }, () => new THREE.Vector3()) }, pkcPapel: { value: new THREE.Color(PAPEL) }, pkcT: { value: -1 } }), uDe = (k: string) => { let u0 = us.current.get(k); if (!u0) us.current.set(k, (u0 = novoU())); return u0; }, un = uDe("");
  const lim = jag * 1.25, some = !discos && tom === undefined && (volta ? u <= 0 : u >= 1), larg = volta ? faixas[0] + faixas[1] : 0;
  (un.pkcDir.value as THREE.Vector3).set(...dir).normalize(); un.pkcF.value = volta ? mix(de - lim, ate + lim + larg, u) : mix(ate + lim, de - lim, u); un.pkcJ.value = jag; un.pkcP.value = passo; un.pkcW.value = filete; un.pkcVolta.value = volta || tom !== undefined ? 1 : 0; un.pkcT.value = tom ?? -1; if (tom !== undefined && !volta && !u) un.pkcF.value = 1e6; (un.pkcB.value as THREE.Vector2).set(faixas[0], faixas[0] + faixas[1]);
  un.pkcN.value = discos ? Math.min(MAXD, discos.length) : 0; discos?.slice(0, MAXD).forEach((d, i) => (un.pkcD.value as THREE.Vector3[])[i].set(...d));
  React.useLayoutEffect(() => { const G = g.current; if (!G) return; G.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(G.matrixWorld).invert(), N = nossos.current; (un.pkcInv.value as THREE.Matrix4).copy(inv);
    const t = (m: THREE.Material, k: string, u0: U) => { if (camadas(m).some((x) => N.get(x) === k)) return m; let F = feitos.current.get(k); if (!F) feitos.current.set(k, (F = new Map())); let c = F.get(m); if (!c) { c = veste(m, u0); F.set(m, c); N.set(c, k); } return c; };
    const pinta = (o: THREE.Object3D, k: string, u0: U) => { const q = o as THREE.Mesh; if (q.isMesh) { const m0 = [q.material].flat()[0]; if (!m0 || !camadas(m0).some((x) => N.has(x))) antes.current.set(q, [Array.isArray(q.material) ? q.material.map((x) => camadas(x).pop()!) : m0 && camadas(m0).pop()!, antes.current.has(q) ? antes.current.get(q)![1] : q.customDepthMaterial]); q.material = Array.isArray(q.material) ? q.material.map((m) => t(m, k, u0)) : t(q.material, k, u0); if (q.castShadow && !q.customDepthMaterial) q.customDepthMaterial = sombraM(u0); }
      for (const f of o.children) { const v = f.name ? partes?.[f.name] : undefined; if (v === undefined) { pinta(f, k, u0); continue; } f.visible = v > 0 || f.children.some((h) => { let ok = false; h.traverse((q) => (ok ||= !!q.name && (partes?.[q.name] ?? 0) > 0)); return ok; }); const kk = `${k}/${f.name}`, w = uDe(kk), B = new THREE.Box3().setFromObject(f), D = un.pkcDir.value as THREE.Vector3; let a = Infinity, b = -Infinity; for (let i = 0; i < 8; i++) { const s = new THREE.Vector3(i & 1 ? B.max.x : B.min.x, i & 2 ? B.max.y : B.min.y, i & 4 ? B.max.z : B.min.z).applyMatrix4(inv).dot(D); a = Math.min(a, s); b = Math.max(b, s); }
        (w.pkcInv.value as THREE.Matrix4).copy(inv); (w.pkcDir.value as THREE.Vector3).copy(D); w.pkcF.value = v <= 0 ? -1e6 : mix(a - lim, b + lim, Math.min(1, v / 0.36)); w.pkcJ.value = jag; w.pkcP.value = passo; w.pkcW.value = v < 0.36 ? filete : 0; w.pkcVolta.value = 1; w.pkcT.value = v; pinta(f, kk, w); } };
    pinta(G, "", un); });
  /* a malha guardada da cidade continua viva depois do plano: devolve o material dela */
  React.useLayoutEffect(() => { const A = antes.current; return () => { for (const [q, [m, d]] of A) { q.material = m; q.customDepthMaterial = d; } A.clear(); }; }, []);
  return <group ref={g} position={p} visible={!some}>{children}</group>;
};

/** pauta do chão: uma linha a cada `linha` metros, margem rosa de um lado; some ao longe */
const pautaT = () => { const t = desenho("branco-pauta", 1, 1, 1024, (g) => { g.fillStyle = PAPEL; g.fillRect(-0.5, -0.5, 1, 1); let s = 9; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 2600; i++) { const x = r() - 0.5, y = r() - 0.5, a = r() * 6.3, l = 0.004 + 0.014 * r(); g.strokeStyle = r() > 0.5 ? "rgba(150,140,170,0.07)" : "rgba(255,255,255,0.5)"; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.stroke(); } g.strokeStyle = "rgba(120,168,236,0.55)"; g.lineWidth = 0.0032; for (const y of [-0.375, -0.125, 0.125, 0.375]) { g.beginPath(); g.moveTo(-0.5, y); g.lineTo(0.5, y); g.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; };
let chaoM: THREE.MeshBasicMaterial | null = null;
/** o mundo em branco: `linha` = metros entre as pautas; `y` = altura do chão; `margem` = x da margem rosa */
export const Branco: React.FC<{ y?: number; linha?: number; margem?: number; longe?: number; sombra?: number; semPauta?: boolean }> = ({ y = 0, linha = 1.4, margem, longe = 60, sombra = 0.2, semPauta }) => {
  const m = React.useMemo(() => { const t = pautaT().clone(); t.needsUpdate = true; t.repeat.set(800 / (linha * 4), 800 / (linha * 4)); chaoM = new THREE.MeshBasicMaterial({ map: semPauta ? null : t, color: semPauta ? PAPEL : "#ffffff", fog: false, toneMapped: false }); const u = { bL: { value: longe }, bC: { value: new THREE.Color(PAPEL) } }; chaoM.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = "varying vec3 vBw;\n" + antesDoFim(s.vertexShader, "vBw = (modelMatrix * vec4(transformed, 1.)).xyz;"); s.fragmentShader = "varying vec3 vBw; uniform float bL; uniform vec3 bC;\n" + antesDoFim(s.fragmentShader, "gl_FragColor.rgb = mix(gl_FragColor.rgb, bC, smoothstep(.25 * bL, bL, distance(vBw, cameraPosition)));"); }; chaoM.customProgramCacheKey = () => "branco1"; return chaoM; }, [linha, longe, semPauta]);
  return (<><mesh position={[0, y, 0]}><sphereGeometry args={[420, 24, 16]} /><meshBasicMaterial color={PAPEL} side={THREE.BackSide} fog={false} toneMapped={false} /></mesh>
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m}><planeGeometry args={[800, 800]} /></mesh>
    {margem !== undefined ? <mesh position={[margem, y + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.02 * linha, 120]} /><meshBasicMaterial color="#f3a3b4" transparent opacity={0.8} toneMapped={false} fog={false} /></mesh> : null}
    <mesh position={[0, y + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial color="#4a3f86" opacity={sombra} fog={false} /></mesh></>);
};
