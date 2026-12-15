# Ajustes da 2ª prancha (15/12): o braço e a algema do gancho ficavam atrás da borda da mesa (fatia p4, d = 6); APPROVED
# na mão do gráfico; placa do banco maior; os dois maços numerados enquadrados juntos.
from pathlib import Path
p = Path(__file__).resolve().parent / "filme.tsx"
s = p.read_text()
R = [
 ('const ARM: Pc = { src: "obj-braco-nota", px: 327, py: 918, ph: 84, d: 7.74 };', 'const ARM: Pc = { src: "obj-braco-nota", px: 362, py: 912, ph: 44, d: 5.95 };'),
 ('const PULSO: V2 = [357, 914];', 'const PULSO: V2 = [378, 910];'),
 ('px: PULSO[0], py: PULSO[1], ph: 70, d: 7.73,', 'px: PULSO[0], py: PULSO[1], ph: 36, d: 5.94,'),
 ('[ptP(E1, 0.02, 0.45)[0] - 20, ptP(E1, 0.02, 0.45)[1]], 15.85, 150, 18.6, -10, { to: 19.75, mv: aparece(-1, 0.01, 19.5, 0.25) }',
  '[ptP(E1, 0.1, 0.47)[0], ptP(E1, 0.1, 0.47)[1]], 15.85, 150, 18.6, -10, { to: 19.4, mv: aparece(-1, 0.01, 19.15, 0.25) }'),
 ('Tc(RUA, "BANCO DE PORTUGAL", [835, 540], 17.35, 20,', 'Tc(RUA, "BANCO DE PORTUGAL", [800, 530], 17.35, 30,'),
 ('[440, 610], 11.69, 82, 100', '[430, 600], 11.2, 105, 128'), ('[608, 610], 11.69, 82, 100', '[612, 600], 11.2, 105, 128'),
 ('KV(33.95, ver(CAI, [440, 650], 11.7, 2.5), 0, "io"), KV(35.45, ver(CAI, [442, 648], 11.7, 2.6), 0, "l"),\n    KV(36.1, ver(CAI, [605, 650], 11.7, 2.5), 0, "io"), KV(37.35, ver(CAI, [607, 648], 11.7, 2.6), 0, "l"),',
  'KV(33.95, ver(CAI, [522, 640], 11.2, 1.65), 0, "io"), KV(35.45, ver(CAI, [490, 635], 11.2, 1.75), 0, "l"),\n    KV(36.1, ver(CAI, [560, 635], 11.2, 1.78), 0, "io"), KV(37.35, ver(CAI, [570, 632], 11.2, 1.85), 0, "l"),'),
 ('KV(T_M2 + 0.2, ver(CAI, [560, 640], 11.7, 2.2), 0, "io")', 'KV(T_M2 + 0.2, ver(CAI, [565, 632], 11.2, 1.95), 0, "l")'),
]
for a, b in R:
    assert a in s, a[:70]
    s = s.replace(a, b)
p.write_text(s)
print("ok", len(R))
