// Rosto livre? Para cada plano, acha todo mundo que está na árvore, onde a cabeça cai na tela e para onde o rosto olha. Sem desenhar nada.  bun scripts/tp6-rosto.tsx [regex] [tudo]
import "../src/cidade/ferramentas/dom";
import * as THREE from "three";
console.error = () => {}; console.warn = () => {};
const { TODOS6 } = await import("../src/tp6/Ep6") as any, { FIM6 } = await import("../src/tp6/t6") as any, { solve } = await import("../src/v4/cena-util") as any, { EU } = await import("../src/tp6/gente6") as any;
const rx = new RegExp(`^(${process.argv[2] ?? ".*"})$`), V = (a: any) => new THREE.Vector3(...a);
type Q = { id: string; x: number; y: number; h: number; ang: number };
const olha = (nos: any, cam: any, tt: number, c: any): Q[] => { const out: Q[] = [], C = new THREE.PerspectiveCamera(cam.fov, 16 / 9, 0.01, 1e4); C.position.set(...(cam.p as [number, number, number])); C.lookAt(V(cam.l)); C.updateMatrixWorld();
  const anda = (e: any, M: THREE.Matrix4, prof: number): void => { if (!e || prof > 14 || typeof e !== "object") return; if (Array.isArray(e)) { e.forEach((x) => anda(x, M, prof)); return; } const p = e.props ?? {}; let N = M;
    if (e.type === "group") { const S = p.scale ?? 1; N = M.clone().multiply(new THREE.Matrix4().compose(p.position ? V(p.position) : new THREE.Vector3(), p.quaternion ?? new THREE.Quaternion().setFromEuler(new THREE.Euler(...((p.rotation ?? [0, 0, 0]) as [number, number, number]))), Array.isArray(S) ? V(S) : new THREE.Vector3(S, S, S))); }
    if (typeof p.at === "function" && p.cam) { try { const D = p.d ?? EU, s = p.at(p.tt ?? tt), j = solve(D, s.p, s.w), R = j.root.clone().premultiply(N), H = j.head.clone().applyMatrix4(R), up = j.head.clone().add(new THREE.Vector3(0, 0.24, 0)).applyMatrix4(R), F = new THREE.Vector3(0, 0, 1).applyQuaternion(j.qh).transformDirection(R), v = C.position.clone().sub(H).normalize(), n = H.clone().project(C), n2 = up.project(C), atras = H.clone().applyMatrix4(C.matrixWorldInverse).z > 0; out.push({ id: D.id, x: atras ? 9 : n.x, y: n.y, h: Math.abs(n2.y - n.y), ang: (Math.acos(Math.max(-1, Math.min(1, F.dot(v)))) * 180) / Math.PI }); } catch (er) { out.push({ id: `erro ${(er as Error).message.slice(0, 40)}`, x: 9, y: 0, h: 0, ang: 0 }); } return; }
    if (typeof e.type === "function" && !["Bicho", "Quarto6"].includes(e.type.name) && prof < 6) { let r: any = null; try { r = e.type(p); } catch { r = null; } if (r) { anda(r, N, prof + 1); return; } }
    anda(p.children, N, prof + 1); for (const k of ["cama", "camaLia", "camaEle", "fora", "berco"]) if (p[k]) anda(p[k], N, prof + 1); };
  anda(nos, new THREE.Matrix4(), 0); return out; };
let n = 0, ruim = 0;
TODOS6.forEach((p: any, i: number) => { if (!rx.test(p.id)) return; n++; const d = (TODOS6[i + 1]?.t0 ?? FIM6) - p.t0, L = [0.25, 0.55, 0.85].map((f) => { const tt = d * f; try { const c = { t: p.t0 + tt, tt, d, f: Math.round((p.t0 + tt) * 25) }, S = p.f(c); return olha(S.nos, S.cam, tt, c); } catch (e) { return [{ id: `ERRO ${(e as Error).message.slice(0, 60)}`, x: 9, y: 0, h: 0, ang: 0 }] as Q[]; } });
  const bom = (q: Q) => q.ang < 100 && Math.abs(q.x) < 0.98 && Math.abs(q.y) < 1.0, vis = L.filter((l) => l.some(bom)).length, tem = L.some((l) => l.length), diz = L.map((l) => l.map((q) => `${q.id} ${q.x > 5 ? "atrás" : `${q.x.toFixed(1)},${q.y.toFixed(1)}`} ${q.ang.toFixed(0)}° ${(q.h * 100).toFixed(0)}%`).join(" + ")).join(" | ");
  if (process.argv[3] || (tem && vis < 2)) { ruim++; console.log(p.id.padEnd(6), d.toFixed(1), "·", diz.slice(0, 230)); } });
console.log(`${n} planos, ${ruim} sem rosto à vista em 2 de 3 momentos`); process.exit(0);
