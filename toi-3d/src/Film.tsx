// Etapa B: a abertura animada (20,6 s, 25 quadros/s), plano a plano na lista de cortes da nossa versão por IA
// (recriacao-abertura/cortes.json), para que a narração e o som sejam reaproveitados sem mexer: só a imagem muda.
// Cada plano é uma função do tempo → câmera (posição, alvo, lente, giro), foco, borrão/aberração e poses.
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Beat, Scene, useFonts } from "./Beats";
import { Part, Pose, Look, armTex, cuffTex, mittenTex, fingerTex, HERO, EXPR } from "./chars";
import { HERO_PAPER, pageCorner } from "./sets";

type V3 = [number, number, number];
export const FPS = 25;
export const DURATION = 515; // 20,6 s = duração do áudio da nossa abertura
// Inícios dos planos (s): os cortes REAIS da montagem da 1ª versão (recriacao-abertura/montagem.json, "de"), ≈ 0,1 s depois
// dos t0 de cortes.json; com eles cada frase da narração cai no mesmo plano. S07b2 e S12b são cortes extras dentro de S07b e S12.
export const SHOTS: [string, number][] = [
  ["S01", 0], ["S02", 1.04], ["S03", 2.48], ["S04", 3.88], ["S05", 5.28], ["S06", 6.48], ["S07a", 7.8], ["S07b", 9.84],
  ["S07b2", 11.2], ["S08", 12.68], ["S09", 14.16], ["S10", 15.6], ["S11", 17.16], ["S12", 18.48], ["S12b", 19.24],
];

const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (x: number) => { const t = cl(x); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const back = (x: number) => { const t = cl(x), c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const bez = (p: V3[], t: number): V3 => { const u = 1 - t; return [0, 1, 2].map((i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]) as V3; };
/** deriva de câmera na mão: a câmera nunca para (amplitude em metros) */
const drift = (t: number, a: number, seed = 1): V3 => [
  a * (Math.sin(t * 1.1 + seed) + 0.4 * Math.sin(t * 2.3 + seed * 2)), a * 0.7 * (Math.sin(t * 0.9 + seed * 3) + 0.3 * Math.sin(t * 2.9 + seed)), a * 0.5 * Math.sin(t * 0.7 + seed * 5)];
/** tremor dos dedos (unidades do boneco) */
const tremor = (t: number, a: number): [number, number] => [a * (Math.sin(t * 47) * 0.6 + Math.sin(t * 29 + 1) * 0.4), a * (Math.sin(t * 41 + 2) * 0.6 + Math.sin(t * 23) * 0.4)];
/** tempo de anime: chega em ~3 quadros passando ≈ 16 % do alvo e assenta (mola amortecida); 0 antes de tt = 0 */
const snap = (tt: number) => (tt <= 0 ? 0 : 1 - Math.exp(-tt * 14) * Math.cos(tt * 22));
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const HH: V3 = [0.8, 1.12, -0.25]; // centro da cabeça do herói
const HALF_LID = 0.46; // olho solto (S9 → começo do S11): pálpebra desabada até um pouco abaixo do meio da íris
const TEACH: Pose = { look: -0.85, lids: 0.25, browL: -18, browR: -18, mouth: "frown", tilt: 0.14 };
const STERN: Pose = { ...TEACH, ...EXPR.stern() }; // bronca: V fechado, sombra nos olhos (+ brilho e veia por quadro)
const base = (shot: string, id: string, set: Beat["set"], t: number): Beat =>
  ({ shot, id, set, t, label: shot, ref: 0, ai: 0, cam: [0, 0, 0], look: [0, 0, -1], fov: 40, focus: 5, range: 3, bokeh: 1 });

// ---------------- mão em primeira pessoa (S05, S10) ----------------
export const PovHand: React.FC<{ tip: V3; cam: V3; look: V3; k?: number; curl?: number; lk?: Look }> = ({ tip, cam, look, k = 0.3, curl = 0, lk = HERO }) => {
  const m = new THREE.Matrix4().lookAt(new THREE.Vector3(...cam), new THREE.Vector3(...look), new THREE.Vector3(0, 1, 0));
  const q = new THREE.Quaternion().setFromRotationMatrix(m);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q), fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
  // ponta do indicador em (−0,33; 0,24) no desenho da mão → a origem fica deslocada para a ponta cair em `tip`
  const o = new THREE.Vector3(...tip).addScaledVector(right, 0.33 * k).addScaledVector(up, -0.24 * k).addScaledVector(fwd, 0.03);
  return (
    <group position={o} quaternion={q} scale={k}>
      <Part t={armTex(lk, 900)} w={0.3} h={0.75} sx={1.25} sy={2.4} x={0.5} y={-0.78} rot={0.62} o={20} />
      <Part t={cuffTex(lk, 900)} w={0.42} h={0.5} x={0.2} y={-0.26} rot={0.62} o={21} />
      <Part t={mittenTex(900)} w={0.36} h={0.36} o={22} />
      <Part t={fingerTex(0.34, 900)} w={0.42} h={0.16} x={-0.05} y={0.06} px={0.17} rot={-0.6 + curl} o={23} />
      <Part t={fingerTex(0.27, 900)} w={0.35} h={0.16} x={0.0} y={-0.07} px={0.135} rot={0.25 - curl * 0.5} o={23} />
    </group>
  );
};
export const cornerWorld = (s: number): V3 => {
  const v = new THREE.Vector3(...pageCorner(s)).applyEuler(new THREE.Euler(...HERO_PAPER.rot)).add(new THREE.Vector3(...HERO_PAPER.p));
  return [v.x, v.y, v.z];
};

// ---------------- os planos ----------------
export function shotAt(time: number): Beat {
  let i = SHOTS.length - 1;
  while (i > 0 && time < SHOTS[i][1]) i--;
  const [id, t0] = SHOTS[i];
  const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : DURATION / FPS;
  const t = time - t0, x = t / (t1 - t0);
  switch (id) {
    case "S01": { // mergulho de drone noturno: do céu à rua em 0,95 s, com borrão radial proporcional à velocidade
      const u = eio(x), sp = x < 0.5 ? 12 * x * x : 12 * (1 - x) * (1 - x);
      const b = base(id, "city", "city", time);
      b.cam = bez([[26, 88, 118], [12, 42, 72], [4.5, 9, 42], [1.6, 2.5, 19]], u);
      b.look = mix([12, 0, -55], [2.4, 2.3, -12], eout(x * 1.1));
      b.fov = 56 - 8 * u; b.roll = 0.09 * Math.sin(Math.PI * x); b.focus = 30; b.range = 200; b.bokeh = 0.5;
      b.blur = { zoom: 0.035 * sp }; b.bus = -40; return b;
    }
    case "S02": { // avanço rápido até a placa enquanto o ônibus passa
      const b = base(id, "city", "city", time);
      b.cam = add(mix([-1.0, 2.35, 15.5], [-0.35, 1.75, 8.6], eout(x * 1.15)), drift(t, 0.03));
      b.look = mix([1.6, 2.4, -20], [2.6, 2.85, -20], eout(x));
      b.fov = 46 - 2 * x; b.focus = dist(b.cam, [-1.05, 1.95, 5.3]); b.range = 2.5; b.bokeh = 1.8;
      b.bus = -34 + 34 * x; b.blur = { zoom: 0.1 * Math.pow(1 - cl(x * 2.6), 2) }; b.ca = 0.006 * Math.pow(1 - cl(x * 3), 2); return b;
    }
    case "S03": { // aproximação do relógio às 3:00; chicote para a direita nos últimos 0,22 s
      const b = base(id, "school", "school", time), w = Math.pow(cl((t - 1.16) / 0.22), 2);
      b.cam = add(mix([0.35, 3.75, 11.8], [0, 3.42, 7.5], eio(x * 1.12)), drift(t, 0.02));
      b.look = add([0, 3.75, 0], [9 * w, -0.4 * w, 0]); b.fov = 36; b.focus = dist(b.cam, [0, 4.15, 0]); b.range = 6; b.bokeh = 1.0;
      b.blur = { dir: [0.09 * w, 0] }; b.ca = 0.012 * w; return b;
    }
    case "S04": { // entra no chicote e corre de lado pelas fileiras
      const b = base(id, "sala", "class", time), w = Math.pow(1 - cl(t / 0.32), 2);
      b.cam = add(mix([-4.75, 1.55, 3.95], [-3.85, 1.5, 3.9], eio(x)), drift(t, 0.02, 2));
      b.look = add(mix([0.6, 0.85, -4.8], [1.4, 0.88, -5.0], x), [-7 * w, 0.2 * w, 0]); b.fov = 50;
      b.focus = 5.2; b.range = 4; b.bokeh = 6; b.fg = add([-3.55, 0.92, 3.35], [0.3 * x, 0, 0]);
      b.blur = { dir: [0.09 * w, 0] }; b.ca = 0.012 * w;
      b.hero = { ...EXPR.exhausted(0.6), lids: 0.42, sweat: false, look: 0.2 }; b.teacher = { pos: [-3.9, 1.72, -3.9], k: 0.62, standing: true, pose: { look: 0.3 + 0.2 * Math.sin(t * 2), lids: 0.3, browL: -20, browR: -20, mouth: "frown", arms: "down" } };
      return b;
    }
    case "S05": { // olhar em primeira pessoa passeando sobre a prova
      const b = base(id, "pov", "class", time);
      b.cam = add(mix([0.74, 1.2, -0.26], [0.86, 1.16, -0.32], eio(x)), drift(t, 0.012, 3));
      b.look = mix([0.74, 0.75, -0.9], [0.9, 0.76, -0.8], eio(x)); b.fov = 52 - 4 * x;
      b.focus = dist(b.cam, [0.8, 0.76, -0.82]); b.range = 0.35; b.bokeh = 2.5; b.hero = null;
      b.extra = <PovHand tip={[0.97 + 0.01 * Math.sin(t * 2), 0.775, -0.63]} cam={b.cam} look={b.look} curl={0.15} />;
      return b;
    }
    case "S06": { // plano médio: segurando as pálpebras abertas com os dedos, a sala atrás
      const b = base(id, "medio", "class", time);
      b.cam = add(mix([0.74, 1.18, -1.9], [0.78, 1.15, -1.62], eio(x)), drift(t, 0.012, 4));
      b.look = add(HH, [0, -0.07, 0]); b.fov = 36; b.focus = dist(b.cam, HH); b.range = 0.5; b.bokeh = 3.5;
      b.hero = { ...EXPR.strain(time, 0.1 + 0.15 * x), sleeves: true, shake: tremor(t, 0.007), look: 0.1, tilt: 0.03 };
      return b;
    }
    case "S07a": case "S07b": { // close dos olhos: dedos tremendo, olhos enchendo d'água
      const b = base(id, "olhos", "class", time), late = id === "S07b";
      const d = late ? 0.6 - 0.05 * x : 0.8 - 0.16 * eio(x);
      b.cam = add([HH[0], 1.135, HH[2] - d], drift(t, 0.004, 5)); b.look = [HH[0], 1.135, HH[2]]; b.fov = 30;
      b.focus = d; b.range = 0.14; b.bokeh = 4;
      b.hero = { ...EXPR.strain(time, late ? 0.5 + 0.45 * x : 0.25 + 0.25 * x), shake: tremor(time, late ? 0.012 : 0.009), look: 0.04,
        browL: 20 + 3 * Math.sin(t * 3), browR: 20 + 3 * Math.sin(t * 3 + 1) };
      return b;
    }
    case "S07b2": { // quase encostado num olho só, com o dedo esticando a pálpebra
      const b = base(id, "olhos", "class", time), e: V3 = [HH[0] + 0.1, 1.145, HH[2]];
      b.cam = add([e[0] - 0.01 * x, e[1], e[2] - 0.34 + 0.03 * eio(x)], drift(t, 0.003, 6)); b.look = e; b.fov = 30;
      b.focus = 0.33; b.range = 0.1; b.bokeh = 4; b.heroQ = 2400;
      b.hero = { ...EXPR.strain(time, 0.95), shake: tremor(time, 0.012) };
      return b;
    }
    case "S08": { // o canto da página: "Vire a página ▸", com a ponta tremulando
      const b = base(id, "pagina", "class", time);
      b.cam = add(mix([0.85, 1.07, -0.34], [0.9, 1.0, -0.42], eio(x)), drift(t, 0.004, 7)); b.look = mix([0.93, 0.76, -0.6], [0.96, 0.76, -0.6], x);
      b.fov = 34; b.focus = dist(b.cam, [0.97, 0.76, -0.58]); b.range = 0.1; b.bokeh = 4.5; b.hero = null;
      b.page = 0.012 + 0.008 * Math.sin(t * 7); return b;
    }
    case "S09": { // uma mão solta; aquela pálpebra cai devagar
      const b = base(id, "medio", "class", time), off = eout((t - 0.25) / 0.45);
      b.cam = add(mix([0.8, 1.15, -1.2], [0.8, 1.14, -1.1], eio(x)), drift(t, 0.006, 8)); b.look = [HH[0], 1.1, HH[2]]; b.fov = 32;
      b.focus = dist(b.cam, HH); b.range = 0.3; b.bokeh = 3.5; b.heroQ = 1500;
      // solta a mão (off cruza 0,3 em t ≈ 0,30): a pálpebra desaba em 3 quadros até a metade do olho, passa do ponto e assenta
      // (olho continua redondo e vermelho embaixo, barra reta e grossa por cima, lágrima no canto, como o TOI); o rosto afunda no cansaço
      const rel = off >= 0.3, lid = rel ? HALF_LID * snap(t - 0.3) + 0.02 * Math.sin(t * 7) * sm(0.7, 1.0, t) : 0;
      b.hero = { ...EXPR.strain(time, 0.6), sleeves: true, shake: tremor(time, 0.008), handOff: [0, off], eyeK: ["stretched", "stretched"], lidLR: [0, lid],
        veins: !rel, heavy: [0, sm(0.3, 0.6, t)], gloom: 0.8 * sm(0.4, 0.9, t), sweat: t > 0.65, mouth: rel ? "wobble" : "grit",
        browR: 20 - 24 * off, browL: 20, tilt: -0.04 * sm(0.3, 0.8, t) };
      return b;
    }
    case "S10": { // a mão vira a página de verdade
      const b = base(id, "pov", "class", time);
      b.cam = add(mix([0.84, 1.24, -0.16], [0.76, 1.27, -0.18], x), drift(t, 0.008, 9)); b.look = mix([0.86, 0.78, -0.8], [0.74, 0.84, -0.84], eio(x));
      b.fov = 50; b.focus = dist(b.cam, [0.8, 0.76, -0.82]); b.range = 0.4; b.bokeh = 2.5; b.hero = null;
      const s = 0.5 * eio((t - 0.36) / 1.1); b.page = s;
      const reach = eout(t / 0.34), c = cornerWorld(s);
      b.extra = <PovHand tip={mix([1.35, 0.95, -0.3], add(c, [0, 0.004, 0]), reach)} cam={b.cam} look={b.look} curl={0.25 * sm(0.3, 0.45, t)} />;
      return b;
    }
    case "S11": { // o professor desliza do lado e para colado; o herói leva o susto
      const b = base(id, "medio", "class", time), slide = back(t / 0.36), pop = t - 0.2;
      b.cam = add(mix([0.7, 1.16, -1.62], [0.66, 1.15, -1.52], eio(x)), drift(t, 0.006, 10)); b.look = [0.62, 1.11, -0.3];
      b.fov = 38; b.focus = dist(b.cam, [0.6, 1.14, -0.33]); b.range = 0.45; b.bokeh = 3.5; b.heroQ = 1300;
      b.blur = { dir: [-0.035 * (1 - cl(t / 0.3)) * cl(t / 0.05), 0] };
      // susto: os olhos saltam 1,3× em 2–3 quadros, passam do ponto e assentam; a cabeça dá um tranco
      const eS = 1 + 0.3 * (snap(pop) - 0.5 * sm(0.1, 0.4, pop));
      b.hero = pop < 0
        ? { ...EXPR.strain(time, 0.6), veins: false, sleeves: true, handOff: [0, 1], eyeK: ["stretched", "stretched"], lidLR: [0, HALF_LID], heavy: [0, 1], gloom: 0.8,
            mouth: "wobble", sweat: true, shake: tremor(time, 0.008), browR: -4 }
        : { eyes: "wide", eyeS: eS, look: 0.25 * cl(pop * 6), mouth: "o", sweat: pop > 0.12, browL: 14, browR: 14, browY: 0.03, nose: true, hands: "stretch", sleeves: true,
            handOff: [eout(pop / 0.25), 1], jolt: 0.14 * Math.exp(-pop * 12) * Math.cos(pop * 35) };
      // bronca chegando: para colado, o V das sobrancelhas fecha num tranco, a sombra desce sobre os olhos, o brilho corre na lente e a veia salta
      const glint = t > 0.38 && t < 0.63 ? (t - 0.38) / 0.25 : 0, vein = snap(t - 0.45) * (1 + 0.1 * Math.sin(t * 20));
      b.teacher = { pos: mix([-1.25, 1.2, -0.55], [0.38, 1.16, -0.42], slide), k: 0.6, pose: { ...STERN, browL: -10 - 18 * snap(t - 0.3), browR: -10 - 18 * snap(t - 0.3),
        shade: sm(0.28, 0.42, t), glint, vein, tilt: 0.14 + 0.06 * (1 - cl(t / 0.4)) } };
      return b;
    }
    default: { // S12 / S12b: nariz com nariz
      const late = id === "S12b", b = base(id, "professor", "class", time);
      b.cam = late ? add(mix([0.585, 1.15, -1.24], [0.585, 1.15, -1.16], eio(x)), drift(t, 0.003, 11)) : add(mix([0.59, 1.15, -1.55], [0.59, 1.15, -1.46], eio(x)), drift(t, 0.004, 12));
      b.look = late ? [0.6, 1.14, -0.32] : [0.58, 1.12, -0.3];
      b.fov = late ? 34 - 2.5 * (1 - eout(t / 0.18)) : 36; b.focus = late ? 0.9 : 1.2; b.range = late ? 0.3 : 0.32; b.bokeh = 4;
      // choque do herói: olho branco de ponto, boca escancarada, linhas saindo da cabeça (vibram a cada 3 quadros), tranco no corte
      b.hero = { ...EXPR.shock(), eyeS: 1.1, look: 0.15 + 0.025 * Math.sin(time * 37), tilt: -0.07, nose: true, lines: late ? 1 : Math.min(1, snap(t)),
        linesSeed: Math.floor(time * FPS / 3) % 2, jolt: late ? 0 : 0.2 * Math.exp(-t * 10) * Math.cos(t * 30) };
      const glint = late && t > 0.05 && t < 0.3 ? (t - 0.05) / 0.25 : 0;
      b.teacher = { pos: [0.38 + 0.01 * eio(x), 1.16, -0.42 + 0.012 * eio(x)], k: 0.6, pose: { ...STERN, lids: 0.22 + (late ? 0.12 * eio(x) : 0),
        browL: -28 - (late ? 4 * x : 0), browR: -28 - (late ? 4 * x : 0), glint, vein: 1 + 0.1 * Math.sin(time * 18) } };
      return b;
    }
  }
}

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const ok = useFonts();
  const b = shotAt(f / FPS);
  return (
    <AbsoluteFill style={{ background: "#101030" }}>
      {ok ? (
        <ThreeCanvas key={b.shot} width={1920} height={1080} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }}
          camera={{ fov: b.fov, near: 0.03, far: 600, position: b.cam }}>
          <Scene b={b} />
        </ThreeCanvas>
      ) : null}
    </AbsoluteFill>
  );
};
