"""Folhas de personagem (variacao.md §3) para o crítico de contexto limpo: folhas/<nome>.jpg. uv run --with pillow python folhas.py"""
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).parent; (D / 'folhas').mkdir(exist_ok=True)
w = lambda s: ['ia/' + x for x in s.split()]
F = {'tesla': ['arquivo/tesla1890-0.jpg', 'arquivo/tesla1890-2.jpg', 'arquivo/tesla-perfil.jpg', 'arquivo/twain-lab.jpg'] + w('carta_escreve ruinas ajoelha roda arremessa bolso tesla_mesa tesla_janela tesla_maos vala_tesla maos_brancas mestre cartas bolsos mae_notas fragmentos'),
     'ellen-1873-1896': w('ellen ellen_longe trigo_ellen casal1873 colcha ellen_conta ellen_jornal ellen_escreve ellen_janela envelope_porta chave_dedos ellen_fogao pagina_fogo cinzas ellen_tigela mao_sai tigela_enche trigo_velha'),
     'ellen-1936': w('ellen82 ellen_tela ellen_prato dois_degrau ellen_volta pagina_mao mesa_cheia ellen_porta82 maos_chave ellen_mao_porta porta_luz mao_casaco ellen_olhos cicatriz'),
     'emmett': w('emmett bate_porta estaleiro bar_mao colete rolha conserta degrau_escuro dois_degrau emmett_agua emmett_le prato_porta mesa_cheia maos_chave barco_sai balde chave_barco colete_barco rolha_balde quatro_balde emmett_rumo porta_luz emmett_barco'),
     'barco-e-neblina': w('barco_sai lago_calmo vapor_lago neblina_parede neblina_proa neblina bussola nels_lado filho_lado tres_rumos remos balde chave_barco colete_barco rolha_balde quatro_balde balde_cima emmett_rumo remos_ritmo filho_escuta pedras casa_lampadas porta_luz velho_1999'),
     'chave-e-rolha': w('chave envelope chave_dedos chave_mesa fuligem escrivaninha pagina3 chave_rolha mao_sai tigela_cima sprite_tigela rolha maos_chave chave_barco colete_barco rolha_balde sprite_balde chave_fundo rolha_deriva cozinha_hoje chave_rolha_hoje')}
for n, fs in F.items():
    W, H, c = 480, 340, 4; f = Image.new('RGB', (W * c, H * ((len(fs) + c - 1) // c)), (50, 50, 50))
    for i, x in enumerate(fs):
        p = D / (x if x.endswith('.jpg') else x + '.png')
        if not p.exists(): print('falta', p.name); continue
        im = Image.open(p).convert('RGB'); im.thumbnail((W - 6, H - 20)); f.paste(im, (i % c * W + 3, i // c * H + 18)); ImageDraw.Draw(f).text((i % c * W + 4, i // c * H + 3), p.stem, fill=(255, 255, 0))
    f.save(D / f'folhas/{n}.jpg', quality=86); print(n, len(fs))
