# Som do voo 1. Quando = segundo do voo ou deixa ("quem.faz"): a hora e o lado vêm da folha. Tudo do acervo já pago; o coro é código (`ferramentas/coro.py`).
from pathlib import Path
CORO = str(Path.home() / ".local/share/my-hub/topete-ep2/cidade/som/coro.wav")
VENTO = 1
AMB = [("daaedb3d2b", 0, 6.4, -3), ("722546d54d", 0, 9.4, -7), ("f8ac6844f2", 1.9, 4.5, -4), ("d9281f49e0", 5.8, 9.2, -8), ("3ed5aed3c8", 5.6, 9.6, -10),
  ("7448021410", 8.7, 13.2, -5), ("7727f1c911", 12.7, 16.2, -3), ("3c4163c922", 15.4, 18.5, -3), ("d9281f49e0", 18.5, 20.7, -11), ("0f92ba8395", 19.8, 21.4, -9),
  ("0a17feefc2", 22.4, 25.2, 0), ("8248dd5bed", 24.9, 28.1, -5), ("722546d54d", 28.6, 30, -13)]
MUS = [("b047e0f269", 0.2, 24.9, -4, 44.0), ("b047e0f269", 24.7, 30, -5, 88.0)]
FX = [
  # serra e trem
  ("gaviao-queda.acompanha", "a720eb5293", -6, {}), ("trem.apita", "28379c76d9", -9, {"rev": 2.2}), ("bebe-trem.encara", "483142aff9", -12, {"dur": 0.9}), ("maquinista.apita", "28379c76d9", -2, {"tom": 1.06, "rev": 1.4}), ("passaros.voam", "131742e4ab", -8, {}),
  ("cisnes.cumprimentam", "c2c2c355eb", -12, {"dur": 0.8}), ("pegada.pisca", "8d85b4e12c", -16, {}),
  # rua e feira
  (9.35, "46060c517b", -8, {}), ("hajrudin.bola", "c48b0966e1", -5, {}), (("maeTeo.buzina"), "e597d12a19", -4, {}), ("teoPorta.bate", "37738498f2", -5, {}), ("mangueira.gira", "1d33c296fa", -11, {}), (("patos.pula", 0.1), "265ed3043f", -4, {}), (("patos.pula", 0.42), "265ed3043f", -8, {"tom": 1.18}), ("chapeu.voa", "5c248b7fe5", -8, {}),
  ("lencol.solta", "2584d99476", -2, {"dur": 0.9}), ("casal.teto", "93149ad970", -9, {}), ("noraFeira.conta", "52c74734c6", -7, {}), ("laranjas.foge", "f8901a1690", -8, {}), (("laranjas.foge", 0.16), "f8901a1690", -10, {"tom": 1.2}), ("toldo.puxa", "c2c2c355eb", -10, {"dur": 0.8}), ("rosca.passa", "8183138b4a", -4, {}),
  # avenida e ponte
  (("ciclista.solta", 0.0), "8d85b4e12c", -7, {}), (("ciclista.solta", 0.17), "8d85b4e12c", -9, {}), (16.95, "e597d12a19", -8, {"tom": 0.8}), (("lia.gruda", 0.12), "f8901a1690", -2, {"tom": 0.75}), (17.75, "b6394e3a85", -5, {"dur": 0.8, "pan": -0.7}), (17.95, "b6394e3a85", -5, {"dur": 0.8, "pan": 0.7, "tom": 1.1}),
  ("gaivotas.voam", "834c0fc76a", -8, {}), ("mae.apaga", "7d7969c329", -8, {"dur": 0.12, "tom": 1.6}),
  (("peixes.saltam", 0.02), "f5ebde1f16", -5, {"dur": 0.5, "tom": 1.3}), (("peixes.saltam", 0.16), "f5ebde1f16", -7, {"dur": 0.5, "tom": 1.6}), (("peixes.saltam", 0.3), "f5ebde1f16", -6, {"dur": 0.6, "tom": 1.15}),
  (("coro.canta", -0.1), CORO, 4, {"pan": 0}), (("pintor.perde", 0.35), "ee5846a082", -13, {}), ("operario.levanta", "f8a3e98b8c", -9, {"dur": 0.9}), ("baloeiro.sobe", "610dc15c46", -11, {"dur": 0.4}),
  # escola
  ("bici.tomba", "ee5846a082", -14, {"tom": 1.3}), (24.62, "677d519cb0", -3, {"dur": 0.9}), (25.12, "37738498f2", -4, {"tom": 0.8, "rev": 1.0}), ("pe.mexe", "f8901a1690", -12, {"tom": 0.7}), ("mesa.vira", "392f0e138b", -9, {}), ("pote.tampa", "ee5846a082", -15, {"tom": 1.7}),
  (27.2, "46060c517b", -13, {"dur": 0.8, "rev": 1.0}), (28.1, "677d519cb0", -9, {"tom": 1.3, "dur": 0.6}), ("aluno6.vira", "392f0e138b", -13, {"tom": 0.9}), (28.95, "5c248b7fe5", -13, {}),
]
