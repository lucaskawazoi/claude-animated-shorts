# Ajustes da 1ª prancha (15/12): troca de trechos exatos em filme.tsx; falha se algum trecho não existir.
from pathlib import Path
p = Path(__file__).resolve().parent / "filme.tsx"
s = p.read_text()
R = [
 ('const ARM: Pc = { src: "obj-braco-nota", px: 327, py: 969,', 'const ARM: Pc = { src: "obj-braco-nota", px: 327, py: 918,'),
 ('const PULSO: V2 = [357, 966];', 'const PULSO: V2 = [357, 914];'),
 ('Tc(GRA, "LONDRES", [290, 475], 33.1, 30, 5.54, { ...AMAR }, 0.3),', 'Tc(GRA, "LONDRES", [290, 475], 33.1, 30, 5.54, { ...AMAR }, 0.3, 6.9),'),
 ('L(GRA, FOLHA, { from: 6.0, mv:', 'L(GRA, FOLHA, { from: 6.0, to: 7.0, mv:'),
 ('const CHAPA: Pc = { src: "obj-chapa", px: 590, py: 880, ph: 160, d: 10.3 };', 'const CHAPA: Pc = { src: "obj-chapa", px: 590, py: 880, ph: 160, d: 15.5 };'),
 ('Tc(GRA, "BANCO DE PORTUGAL", [590, 780], 10.29, 19, 9.23,', 'Tc(GRA, "BANCO DE PORTUGAL", [590, 778], 15.49, 19, 9.23,'),
 ('const FIRMA: V2 = ptP(R2, 0.6, 0.6);', 'const FIRMA: V2 = ptP(R2, 0.62, 0.44);'),
 ('[ptP(E1, 0.05, 0.5)[0] - 30, ptP(E1, 0.05, 0.5)[1]]', '[ptP(E1, 0.02, 0.45)[0] - 20, ptP(E1, 0.02, 0.45)[1]]'),
 ('[560, 925], 9.99, 360, 70, { from: 20.8 }', '[560, 925], 9.99, 430, 84, { from: 20.8 }'),
 ('({ ...chuva("obj-nota-500", i, 21.2, (i % 2 ? 1 : -1) * 80, 900, 90), d: 6 + (i % 4) * 0.5 })', 'chuva("obj-nota-500", i, 21.2, (i % 2 ? 1 : -1) * 80, 900, 90)'),
 ('({ ...chuva("obj-nota-500", i + 20, 21.3, (i % 2 ? 1 : -1) * 60, 1000, 80), d: 6 + (i % 4) * 0.6, to: 24 })', '({ ...chuva("obj-nota-500", i + 20, 21.3, (i % 2 ? 1 : -1) * 60, 1000, 80), to: 24 })'),
 ('[790, 430], 17.3, 330, 64', '[600, 430], 17.3, 330, 64'),
 ('const I3: Pc = { src: "i3-costas", px: 840, py: 830, ph: 215, d: 17.6 };', 'const I3: Pc = { src: "i3-costas", px: 840, py: 830, ph: 215, d: 17.3 };'),
 ('Gente(RUA, R3, { from: 22.6, mv: mvs(aparece(22.6, 0.2), anda(22.75, 25.6, dP(RUA, 400), 9)) })', 'Gente(RUA, R3, { from: 22.6, to: 26.9, mv: mvs(aparece(22.6, 0.2, 26.45, 0.4), anda(22.75, 26.6, dP(RUA, 480), 9)) })'),
 ('const F1: Pc = { src: "f1-conta", px: 515, py: 1010, ph: 640, d: 12.4 };', 'const F1: Pc = { src: "f1-conta", px: 515, py: 1010, ph: 640, d: 11.3 };'),
 ('Gente(CAI, F1, { to: 37.45, swap: [[31.9, "f2-franze.png"]] })', 'Gente(CAI, F1, { from: 30.9, swap: [[31.9, "f2-franze.png"]], mv: aparece(30.9, 0.3) })'),
 ('[640, 470], 12.3, 90, 120', '[615, 470], 11.25, 90, 120'),
 ('Gente(CAI, F3, { from: 37.45, mv: mvs(aparece(37.45, 0.15), anda(37.5, 38.7, dP(CAI, 320), 9)) })', ''),
 ('{ from: 34.3, to: 37.45 }', '{ from: 34.3 }'), ('{ from: 36.1, to: 37.45 }', '{ from: 36.1 }'),
 ('KV(37.95, ver(CAI, [600, 940], 10.6, 1.4), 0, "io"),\n    KV(T_M2 + 0.2, ver(CAI, [660, 940], 10.6, 1.42), 0, "l")', 'KV(T_M2 + 0.2, ver(CAI, [560, 640], 11.7, 2.2), 0, "io")'),
 ('KV(49.15, ver(MES, [GEM, 876], 7.8, 3.3), 0, "l")', 'KV(49.4, ver(MES, [GEM, 876], 7.8, 3.3), 0, "l")'),
 ('KV(52.6, ver(GRA, [575, 950], 10.3, 1.65), 0, "io"), KV(53.1, ver(GRA, [580, 910], 10.3, 1.7), 0, "io"), KV(T_NA + 0.2, ver(GRA, [580, 905], 10.3, 1.78), 0, "l")',
  'KV(52.6, ver(GRA, [560, 950], 10.3, 1.45), 0, "io"), KV(53.1, ver(GRA, [560, 920], 10.3, 1.5), 0, "io"), KV(T_NA + 0.2, ver(GRA, [560, 915], 10.3, 1.56), 0, "l")'),
 ('KV(58.2, ver(CEL, [600, 820], 12, 1.25), 0, "io"), KV(58.9, ver(CEL, [610, 790], 12, 1.3), 0, "l")', 'KV(58.2, ver(CEL, [560, 880], 12, 1.15), 0, "io"), KV(58.9, ver(CEL, [565, 860], 12, 1.18), 0, "l")'),
]
for a, b in R:
    assert a in s, a[:60]
    s = s.replace(a, b)
p.write_text(s)
print("ok", len(R))
