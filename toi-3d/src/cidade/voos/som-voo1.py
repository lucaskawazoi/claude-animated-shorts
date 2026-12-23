# Som do voo 1. Quando = segundo do voo ou deixa ("quem.faz"): a hora e o lado vêm da folha. Tudo do acervo já pago; o coro é código (`ferramentas/coro.py`).
from pathlib import Path
CORO = str(Path.home() / ".local/share/my-hub/topete-ep2/cidade/som/coro.wav")
VENTO = 1
AMB = [("daaedb3d2b", 0, 6.4, -3), ("722546d54d", 0, 9.4, -7), ("f8ac6844f2", 1.9, 4.5, -4), ("d9281f49e0", 5.8, 9.2, -8), ("3ed5aed3c8", 5.6, 9.6, -10),
  ("7448021410", 8.7, 13.0, -5), ("7727f1c911", 12.95, 16.0, -3), ("3c4163c922", 15.2, 18.5, -3), ("d9281f49e0", 18.5, 20.7, -11), ("0f92ba8395", 19.8, 21.4, -9),
  ("0a17feefc2", 22.4, 25.2, 0), ("8248dd5bed", 24.9, 28.1, -5), ("722546d54d", 28.6, 30, -13)]
MUS = [("b047e0f269", 0.2, 24.9, -4, 44.0), ("b047e0f269", 24.7, 30, -5, 88.0)]
S = lambda q, ts, i, g, tom=1.0, passo=1.0, **o: [((q, a), i, g - 1.5 * n, {**o, "tom": tom * passo ** n}) for n, a in enumerate(ts)]  # a mesma coisa várias vezes, cada uma mais longe
FX = [
  # serra e trem
  ("gaviao-queda.acompanha", "a720eb5293", -6, {}), ("trem.apita", "28379c76d9", -9, {"rev": 2.2}), ("leitor-trem.acorda", "d637b8f0e9", -10, {}), ("bebe-trem.encara", "483142aff9", -12, {"dur": 0.9}), ("maquinista.apita", "28379c76d9", -2, {"tom": 1.06, "rev": 1.4}), ("passaros.voam", "131742e4ab", -8, {}),
  ("patos-lago.mergulham", "f5ebde1f16", -9, {}), ("cisnes.cumprimentam", "c2c2c355eb", -12, {"dur": 0.8}), ("pegada.pisca", "8d85b4e12c", -16, {}), ("crianca-pipa.puxada", "2584d99476", -5, {"dur": 0.7, "tom": 1.2}), (("crianca-pipa.puxada", 0.05), "483142aff9", -9, {"dur": 0.8, "de": 0.6}),
  # rua
  *S("avo.olha", (-0.34, -0.2, -0.06), "7652193a8b", -13, 1.5, 1.0, dur=0.12), (("hajrudin.bola", 0.0), "c48b0966e1", -5, {}), (("hajrudin.bola", 0.55), "7652193a8b", -7, {"tom": 0.8}), ("maeTeo.buzina", "e597d12a19", -4, {}), (("maeTeo.buzina", 0.24), "e597d12a19", -6, {}), ("teoPorta.bate", "7652193a8b", -5, {"tom": 0.9}), ("mangueira.gira", "d9ece027fb", -8, {"dur": 0.7}), ("cafe.recua", "93149ad970", -9, {}),
  (("patos.pula", 0.05), "265ed3043f", -4, {}), (("patos.pula", 0.36), "265ed3043f", -8, {"tom": 1.18}), ("patos.pula", "131742e4ab", -9, {"dur": 0.7}), ("motorista-rua.conta", "b6394e3a85", -8, {"dur": 0.9}), ("chapeu.voa", "5c248b7fe5", -8, {}), *S("caixas.tomba", (0.1, 0.22, 0.36), "bd6fb4c737", -9, 1.1, 1.12), ("velhinho-rua.passa", "dede91b9bf", -6, {}),
  # feira
  ("lencol.solta", "2584d99476", -2, {"dur": 0.6}), (("lencol.solta", -0.16), "4d25459af2", -3, {"dur": 0.5}), ("casal.teto", "93149ad970", -9, {}), ("pombos-feira.revoa", "131742e4ab", -5, {}), ("noraFeira.conta", "52c74734c6", -7, {}), *S("laranjas.foge", (0, 0.13, 0.27, 0.4), "f8901a1690", -8, 1.0, 1.15), ("toldo.puxa", "c2c2c355eb", -10, {"dur": 0.8}), ("padeiro.esconde", "d637b8f0e9", -9, {"tom": 0.8}), ("rosca.passa", "8183138b4a", -3, {"tom": 0.8}), ("baloeiro-feira.sobe", "610dc15c46", -11, {"dur": 0.4}), *S("pernalta.bambeia", (0.05, 0.25, 0.45), "7652193a8b", -12, 0.7),
  # avenida e ponte
  ("boleira.salva", "93149ad970", -8, {}), ("guincheiro.acena", "e597d12a19", -8, {"tom": 0.8}), ("ciclista.solta", "f484958a72", -5, {"dur": 0.7}), ("pombos.voam", "131742e4ab", -7, {"dur": 0.8}), (("lia.gruda", 0.12), "f8901a1690", -2, {"tom": 0.75}), (("lia.gruda", 0.1), "392f0e138b", -9, {"dur": 0.5}), (17.8, "b6394e3a85", -5, {"dur": 0.8, "pan": -0.7}), (17.98, "b6394e3a85", -5, {"dur": 0.8, "pan": 0.7, "tom": 1.1}),
  ("gaivotas.voam", "834c0fc76a", -8, {}), ("mae.apaga", "7d7969c329", -8, {"dur": 0.12, "tom": 1.6}), (("mae.aperta", 0.05), "f8a3e98b8c", -10, {"dur": 0.35, "tom": 1.5}),
  *S("peixes.saltam", (0.1, 0.2, 0.31, 0.44, 0.58), "f5ebde1f16", -4, 1.6, 0.9, dur=0.5), (("barqueiro.agarra", 0.1), "d637b8f0e9", -12, {}),
  (("coro.canta", -0.05), CORO, 4, {"pan": 0}), (("pintor.perde", 0.35), "ee5846a082", -13, {}), ("operario.levanta", "f8a3e98b8c", -9, {"dur": 0.9}), ("baloeiro.sobe", "610dc15c46", -12, {"dur": 0.4}),
  # escola
  ("bandeira.bate", "2584d99476", -10, {"dur": 0.7}), *S("bici.tomba", (0, 0.13, 0.25, 0.36), "ee5846a082", -13, 1.3, 1.06, dur=0.4), ("pombos-patio.voa", "131742e4ab", -10, {"dur": 0.8}), ("beto.empurra", "677d519cb0", -3, {"dur": 0.95}), (("pequeno.entra", 0.32), "37738498f2", -4, {"tom": 0.8, "rev": 1.0}), ("pequeno.entra", "46060c517b", -10, {"dur": 0.6}),
  (("pe.mexe", 0.05), "bd6fb4c737", -10, {"tom": 1.3, "rev": 0.8}), ("mesa.vira", "392f0e138b", -9, {}), ("mesa.vira", "85eba69fb1", -10, {"dur": 0.9}), ("pote.tampa", "ee5846a082", -15, {"tom": 1.7}), (("duda.balanca", -0.1), "46060c517b", -13, {"dur": 0.6, "rev": 1.0}), ("gil.relogio", "8d85b4e12c", -13, {"tom": 1.4}), (("gil.relogio", 0.16), "8d85b4e12c", -15, {"tom": 1.4}), ("bebe.molha", "d9ece027fb", -11, {"dur": 0.5}),
  *S("aluno6.vira", (0, 0.13, 0.25, 0.38), "b0d265fc80", -13, 1.4, 1.05, dur=0.3), ("teo.filma", "f09f0001d3", -16, {"dur": 0.3}), (28.7, "4afd34d203", -3, {"dur": 1.4, "pan": 0.1}), ("heroi.vento", "5c248b7fe5", -12, {}),
]
