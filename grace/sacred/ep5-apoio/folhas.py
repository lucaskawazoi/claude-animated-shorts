"""Folhas de personagem (variacao.md §3) para o crítico de contexto limpo: folhas/<nome>.jpg. uv run --with pillow python folhas.py"""
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).parent; (D / 'folhas').mkdir(exist_ok=True)
w = lambda s: ['ia/' + x for x in s.split()]
F = {'ben-1938': w('ben38 elevador corredor33 armario_entra corredor_volta casal_olha elevador_sai ben_para ben_conta armario_dentro ponteiros quarto_dois ben_reza ben_teto saco ben_janela mao_alpiste mao_neve mao_pedra ben_ri neve_rua pulso38 ben_alcanca maos_ruth ruth_pe'),
     'ben-1977': w('ben83 ben83_cama ben_bolsa maos_velhas escada tres_vela descansa ben83_senta ben83_ouve ben83_alcanca pulso77 ben83_parede'),
     'tesla-1938': ['arquivo/tesla33-0.jpg'] + w('tesla_cama tesla_perfil tesla_noite tesla_lobby maos_cobertor porta_aberta quarto_dois mao_pombo saco'),
     'ruth': w('ruth38 casal_olha ruth_sol ruth_mesa ruth_rosto ben_alcanca maos_ruth ruth_pe foto_ruth'),
     'lucy-carmen-danny': w('lucy lucy_janela carmen_cuida carmen_joelhos ben_bolsa porta_lucy lucy69 carmen maos_bolsa carmen_pronta liga danny calcada danny_escada tres_vela maos_danny danny_bolsa danny_abre ambulancia'),
     'relogio': w('relogio cozinha38 casal_olha banquinho ponteiros ruth_mesa ben_alcanca rodinha relogio77 cozinha77 ben83_senta ben83_alcanca cozinha_lucy mao_hoje pulso38 pulso77')}
for n, fs in F.items():
    W, H, c = 480, 340, 4; f = Image.new('RGB', (W * c, H * ((len(fs) + c - 1) // c)), (50, 50, 50))
    for i, x in enumerate(fs):
        p = D / (x if x.endswith('.jpg') else x + '.png')
        if not p.exists(): print('falta', p.name); continue
        im = Image.open(p).convert('RGB'); im.thumbnail((W - 6, H - 20)); f.paste(im, (i % c * W + 3, i // c * H + 18)); ImageDraw.Draw(f).text((i % c * W + 4, i // c * H + 3), p.stem, fill=(255, 255, 0))
    f.save(D / f'folhas/{n}.jpg', quality=86); print(n, len(fs))
