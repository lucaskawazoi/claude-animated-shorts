// onde estão cabeça, mãos e pés de uma pose: bun scripts/tp4-osso.tsx
await import("./tp4-dom");
const { solve } = await import("../src/v4/atuar"); const { HEROI } = await import("../src/elenco/gente"); const { F, seq } = await import("../src/v4/atuar");
const W = (j: any, v: any) => { const q = v.clone().applyMatrix4(j.root); return [q.x, q.y, q.z].map((x) => x.toFixed(2)).join(" "); };
const t = (n: string, p: any, w: any) => { const j = solve(HEROI, seq(1, [[0, [p]]]) as any, w); console.log(n, "cab", W(j, j.head), "quadril", W(j, j.pel), "pés", W(j, j.ank[0]), "|", W(j, j.ank[1]), "mãos", W(j, j.wri[0]), "|", W(j, j.wri[1])); };
const P2 = Math.PI / 2; const y = 0.52;
t("dorme", { ...F.dormindo, fx: -P2, tu: 2.1, np: -0.5, ny: 0.25 }, { pos: [-1.02, y - 0.42, -1.1], ry: P2, k: 0.56 });
t("pe", F.neutro, { pos: [0, 0, 0], ry: 0 }); t("pe56", F.neutro, { pos: [0, 0, 0], ry: 0, k: 0.56 });
console.log(HEROI.k, HEROI.leg, HEROI.foot, HEROI.torso, HEROI.headK, HEROI.neck);
console.log("--");
for (const [fx, np, cp] of [[-1.45, 0.2, 0.2], [-1.4, 0.4, 0.3], [-1.35, 0.3, 0.2]]) t(`d ${fx} ${np} ${cp}`, { ...F.dormindo, fx, tu: 2.1, np, cp, ny: 0.6 }, { pos: [-0.92, y - 0.14, -1.1], ry: P2, k: 0.56 });
