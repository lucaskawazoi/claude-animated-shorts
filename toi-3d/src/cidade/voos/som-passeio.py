# Som do passeio inteiro (VOO2 + CORRIDA + VOO3), com a curva de `ferramentas/curva-passeio.ts`. Tudo do acervo já pago; o coro é código (`ferramentas/coro.py`).
from pathlib import Path
CORO = str(Path.home() / ".local/share/my-hub/topete-ep2/cidade/som/coro.wav")
VENTO = -3
C0, V3 = T("corrida"), T("3:comeca")
AMB = [("8248dd5bed", 0, T("zelador-telhado.pula", .8), -7), ("0a17feefc2", T("xadrez-patio.bate", -.2), T("casa-do-gil.balanca", -.6), -4), ("3c4163c922", T("casa-do-gil.balanca", -1), T("torcida.ola", .2), -4), ("c9b69de15b", T("torcida.ola", -.6), T("bomba-cais.pula"), -7),
  ("edbfd91769", T("sorvete-gol.cai", .3), T("pipoqueiro.estoura", .3), -3), ("7727f1c911", T("pipoqueiro.estoura", -.4), T("prefeito.corta"), -4), ("d73036a5fb", T("neta-pipa.gira"), T("atrasado.corre"), -8), ("9b8f637dbf", T("atrasado.corre"), T("patins.puxa", .3), -9),
  ("3c4163c922", T("patins.puxa", -.3), T("bolo-vao.passa"), -4), ("7448021410", T("bolo-vao.passa", -.5), T("dona-lencol.alisa"), -5), ("722546d54d", T("dona-lencol.alisa", -.7), C0, -6), ("7448021410", C0 - .3, V3, -9),
  ("edbfd91769", V3 - .5, T("3:janela-da-duda.ve"), -3), ("578bf16ce3", T("3:janela-da-duda.ve", -1.6), FIM, -3), ("c9b69de15b", T("3:torcida.ola", -1), T("3:janela-do-menino.duvida", -.8), -10)]
# alegre até a dona do lençol; silêncio; a corrida em bateria; e na noite volta o tema do voo 1, que cresce quando a cidade acende
MUS = [("918ba11145", 0.1, T("dona-lencol.alisa", -.3), -4, 0), ("4ec802dce8", C0 - 0.05, V3 + .5, -2, 0), ("b047e0f269", V3 + .2, FIM, -3, 47)]
S = lambda q, ts, i, g, tom=1.0, passo=1.0, **o: [((q, a), i, g - 1.5 * n, {**o, "tom": tom * passo ** n}) for n, a in enumerate(ts)]
FX = [
  # escola e pátio
  (0.02, "68f561d250", -11, {"dur": 0.95, "rev": 0.8, "tom": 1.2}), ("heroi.vento", "2584d99476", -8, {"dur": 0.6}), (("xadrez-patio.bate", 0.36), "bd6fb4c737", -4, {}), *S("xadrez-patio.bate", (0.55, 0.7, 0.82, 0.93, 1.02), "7652193a8b", -9, 1.3, 1.06, dur=0.15),
  (("teo-trave.bate", 0.5), "ee5846a082", -3, {"dur": 0.6, "tom": 1.35}), (("teo-trave.bate", 0.85), "89e82501f1", -7, {"dur": 0.8, "tom": 1.2}), (("bola-carro.acerta", 0.05), "c6e9243ff5", -6, {"dur": 0.4}), (("bola-carro.acerta", 0.6), "f09f0001d3", -4, {}),
  (("zelador-telhado.pula", 0.52), "5668046da5", -5, {}), ("pombos-patio.voa", "131742e4ab", -6, {}),
  # casa do Gil e telhados
  ("menino-dos-avioes.joga", "8183138b4a", -12, {"tom": 1.5}), (("casa-do-gil.balanca", 0.1), "6cb948f56c", -4, {"dur": 0.9}), (("casa-do-gil.balanca", 1.0), "354310e7ff", -4, {}), (("casa-do-gil.balanca", 1.12), "9c5fe65cc2", -4, {}), ("antena-telhado.gira", "ee5846a082", -11, {"dur": 0.4, "tom": 1.5}),
  ("pipa-telhado.puxa", "2584d99476", -5, {"dur": 0.7, "tom": 1.15}), (("fantasma-varal.pega", 0.12), "4d25459af2", -5, {"dur": 0.5}), (("fantasma-varal.pega", 0.3), "392f0e138b", -12, {}),
  # campo
  ("torcida.ola", "cefcc30a87", -6, {"dur": 1.6}), ("carrinho-campo.desliza", "8979c1cdd2", -10, {"dur": 0.5}), ("camisa-nove.vento", "2584d99476", -5, {"dur": 1.0}), (("goleiro.distrai", 0.0), "860f2e53bd", -8, {"dur": 0.7}), (("goleiro.distrai", 0.85), "ed71e52ae5", -3, {}), (("goleiro.distrai", 1.1), "cefcc30a87", -9, {"dur": 0.9}), (("sorvete-gol.cai", 0.4), "f31ceeece3", -8, {}),
  # rio e roda-gigante
  ("bomba-cais.pula", "46060c517b", -9, {"dur": 0.6}), (("bomba-cais.pula", 0.7), "f5ebde1f16", -3, {}), ("banheira-rio.gira", "9b833e25f1", -7, {"dur": 0.8}), ("mergulhador.sobe", "49cf211425", -5, {"dur": 0.7}), (("mergulhador.sobe", 0.25), "f5ebde1f16", -6, {"tom": 0.9}),
  *S("pipoqueiro.estoura", (0, 0.09, 0.17, 0.24, 0.33, 0.4, 0.5), "c7fc403710", -8, 1.0, 1.05), ("balao-fujao.sobe", "f31ceeece3", -9, {}), (("cata-balao.agarra", 0.3), "a720eb5293", -7, {}), (("cata-balao.agarra", 0.42), "93149ad970", -7, {}), (("cartaz-gato.solta", 0.15), "39177bc0b4", -5, {}), (("cartaz-gato.solta", 0.7), "9c5fe65cc2", -9, {"tom": 1.15}), ("aviao-teimoso.passa", "8183138b4a", -9, {"tom": 1.4}),
  # prefeitura e estação
  ("neta-pipa.gira", "2584d99476", -7, {"dur": 0.8}), (("prefeito.corta", 0.15), "aa83075c89", -3, {}), (("prefeito.corta", 0.55), "4d25459af2", -5, {"dur": 0.7}), ("pombo-conta.leva", "131742e4ab", -8, {"dur": 0.9}), ("atrasado.corre", "46060c517b", -7, {}),
  ("trem-estacao.entra", "28379c76d9", -4, {"rev": 1.4}), (("trem-estacao.entra", 0.55), "1edd5cd908", -11, {"dur": 1.0, "tom": 1.3}), (("trem-estacao.chega", 0.0), "8979c1cdd2", -9, {"dur": 0.6, "tom": 1.2}), (("trem-estacao.chega", 0.5), "c48b0966e1", -6, {}), (("trem-estacao.chega", 0.85), "483142aff9", -5, {"dur": 1.1}),
  # largo, damas, rua, avenida
  ("patins.puxa", "c48b0966e1", -9, {"tom": 1.1}), *S("damas.joga", (0.55, 0.72, 0.89), "a44e709d00", -5, 1.2, 1.1, dur=0.2), (("damas.joga", 1.15), "d637b8f0e9", -10, {}), ("escada.balanca", "6cb948f56c", -5, {"dur": 0.7}), (("vo-pula.sobe", 0.05), "596abf09f7", -5, {}), ("hajrudin.bola", "ee5846a082", -12, {"dur": 0.4, "tom": 1.2}), ("balanco.vem", "f8a3e98b8c", -8, {"dur": 0.7, "tom": 1.4}), ("chapeu-avenida.voa", "a720eb5293", -6, {}), (("bolo-vao.passa", 0.0), "93149ad970", -9, {}),
  ("bombeiros.descem", "2246b17d4c", -6, {"dur": 0.8}), *S("bombeiros.descem", (0.35, 0.62, 0.89), "bd6fb4c737", -5, 1.0, 1.08, dur=0.4), (("bombeiros.descem", 1.35), "8368899b1a", -5, {}), ("gato-telhado.mia", "9c5fe65cc2", -5, {}), ("dona-lencol.alisa", "4d25459af2", -8, {"dur": 0.8}), (("varal-beco.fura", 0.0), "39177bc0b4", -3, {}), (("varal-beco.fura", 0.3), "d637b8f0e9", -9, {}),
  # a corrida: cada pé que bate, cada salto
  *[(f"pe{i}", "bd6fb4c737", -3, {"tom": 0.85 + 0.04 * (i % 3), "dur": 0.4}) for i in range(10)], *[(f"pulo{i}", "4d25459af2", -8, {"dur": 0.35, "tom": 1.4}) for i in range(10)], ("pulo6", "8183138b4a", -4, {"tom": 0.8}), ("pe7", "ee5846a082", -6, {"tom": 0.9}), ("pe9", "ee5846a082", -4, {"dur": 0.7, "tom": 1.5}), (("pe9", 0.25), "eae7f34280", -5, {"tom": 1.4}),
  # a noite, quieta: cada um faz um barulho só
  ("3:peixes.saltam", "f5ebde1f16", -8, {"tom": 1.4}), ("3:gaivota-mae.rouba", "834c0fc76a", -11, {"dur": 0.7}), (("3:mae.olha", -0.05), "2e9ba7b26c", -3, {}), (("3:mae.olha", 0.5), "3c921b45fa", -12, {"dur": 1.0}),
  (("3:janela-da-duda.ve", 0.03), "93149ad970", -4, {"tom": 1.05}), (("3:janela-da-duda.ve", 0.48), "f5ebde1f16", -9, {"dur": 0.4, "tom": 1.5}), (("3:janela-da-duda.ve", 1.1), "eface3c1db", -9, {"dur": 0.7}), (("3:coro.canta", 0), CORO, -2, {"pan": 0}), ("3:torcida.ola", "cefcc30a87", -10, {"dur": 1.6}), ("3:carrinho-campo.desliza", "8979c1cdd2", -12, {"dur": 0.5}),
  (("3:janela-do-menino.duvida", 0.1), "93149ad970", -7, {"tom": 0.95}), (("3:janela-do-menino.duvida", 1.05), "c7fc403710", -12, {"tom": 0.8}), (("3:janela-do-menino.duvida", 4.2), "cbb8793a17", -9, {}), (("3:janela-do-menino.duvida", 7.4), "ae62e1bdbe", -10, {"rev": 2.0}),
]
