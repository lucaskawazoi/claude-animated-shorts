"""Imagens de IA no acabamento de arquivo do Sacred Signal (sépia, grão), pelo gateway, 4 de cada vez.
Uso: python3 ia.py <pasta> [nome ...]   (sem nome: todas; cache por arquivo)"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

GERAR = '/home/lucaskawazoi/development/my-hub/channels/quempaga/camadas/ferramentas/gerar.py'
ACAB = (' A genuine-looking antique photograph, sepia-toned silver gelatin print, visible film grain, soft vignette, slight fading and a few '
        'tiny scratches, natural documentary composition, period-accurate clothing and objects. No text, no captions, no watermark, no border.')
ACABS = {   # acabamento por época (ep3): 3º campo do pedido
    'sepia': ACAB,
    'pb': (' A genuine-looking black-and-white 35 mm snapshot from the late 1960s, printed on slightly yellowed photo paper: neutral grey tones, coarse film grain, '
           'a little soft, available light, natural documentary composition, period-accurate American clothing and objects. No text, no captions, no watermark, no border.'),
    'tubo': (' A genuine-looking old photograph, soft focus and heavy film grain, almost monochrome; the only color in the whole picture is the faint blue-white glow of the '
             'glass tube, like a hand-tinted print. Natural documentary composition, period-accurate clothing. No text, no captions, no watermark, no border.'),
    'tubo1900': (' A genuine-looking antique photograph, warm sepia-toned silver gelatin print, heavy film grain, soft focus, soft vignette, scratches; the only color that is not sepia is the faint blue-white '
                 'glow of the glass tube, like a hand-tinted print. Natural documentary composition, period-accurate clothing. No text, no captions, no watermark, no border.'),
    'gravura': (' A genuine 19th-century wood engraving printed in black ink on aged off-white paper, fine cross-hatching, dramatic light, no color, no text, no caption, no border.'),
    'pb36': (' A genuine-looking black-and-white documentary photograph from the summer of 1936, printed on matte fiber paper: neutral to slightly warm grey tones, medium film grain, slightly soft, available light, '
             'plain honest composition, period-accurate American clothing and objects. No text, no captions, no watermark, no border.'),
    'anos90': (' A genuine-looking ordinary color snapshot from the late 1990s, consumer 35 mm film, slightly faded and warm, a little soft, visible grain, available light. No text, no captions, no watermark, no border, no date stamp.'),
    'hoje': (' Plain documentary photograph, muted warm sepia-leaning colors, visible film grain, soft vignette, shallow depth of field, available light. No readable text, no captions, no watermark, no border.'),
    'pb38': (' A genuine-looking black-and-white press photograph from the late 1930s, large-format negative, neutral grey tones with deep blacks, fine film grain, slightly soft, available light, honest documentary composition, '
             'period-accurate American clothing and objects. No signs, no lettering, no clocks or watches other than one the description asks for, no captions, no watermark, no border.'),
    'cor77': (' A genuine-looking color snapshot from 1977 on consumer 35 mm film, faded warm colors, slightly green shadows, visible grain, a little soft, available light only, honest documentary composition, period-accurate New York '
              'clothing and objects. No signs, no lettering, no clocks or watches other than one the description asks for, no captions, no watermark, no border, no date stamp.'),
    'puro': '',
}
M = 'the same young woman as in the reference photo (same face, dark hair pinned up, white high-collared shirtwaist blouse)'
P = {
    'margaret': ('Studio cabinet-card portrait photograph from 1902 of a 19-year-old Irish-American young woman, a hotel telephone operator: dark hair '
                 'pinned up in a simple bun, white high-collared shirtwaist blouse with a small brooch, serious gentle eyes, the faintest smile, '
                 'half-length, plain painted studio backdrop.', []),
    'bilhete': ('Close-up still life photograph, 1902: a small rectangular paper hotel telephone call ticket lying on a wooden desk next to a short '
                'pencil; three short lines of faded pencil handwriting on its back, illegible cursive; the glow of a desk lamp at the edge, night.', []),
    'tonico': ('Still life photograph, about 1900: three old glass patent-medicine bottles of nerve tonic with worn paper labels that cannot be '
               'read, a spoon and a folded doctor\'s note on a dark wooden table.', []),
    'biblia': ('Photograph, about 1900: an old leather King James Bible lying open on a small nightstand beside a lit candle in a brass holder, '
               'in a dark bedroom at night.', []),
    'relogio3': ('Photograph, about 1900: a dark bedroom at night, a brass wind-up alarm clock on a nightstand with its hands at exactly three '
                 'o\'clock in sharp focus, moonlight through lace curtains, a person sitting up in bed in the background, out of focus.', []),
    'casaco1943': ('Photograph from 1943: the wrinkled hands of a 60-year-old woman pulling a small folded, yellowed paper ticket out of the '
                   'pocket of an old wool coat hanging on a door hook, warm lamp light.', []),
    'menina1943': ('Photograph from January 1943, a family kitchen at night: a gray-haired grandmother of about 60 in a cardigan sits alone at '
                   'the table under one lamp, unfolding a small yellowed paper with great care, a cup of milk and a wool blanket on the chair '
                   'beside her; flowered wallpaper, blackout curtains on the window.', []),
    'lampada3': ('Close-up photograph, 1902: one small round indicator lamp glowing on a dark wooden hotel telephone switchboard panel among '
                 'rows of brass jacks, a round wall clock above showing three o\'clock, night.', []),
    'porta': ('Close-up photograph, about 1902: a polished brass room number plate reading 333 on a dark wooden hotel room door with a brass '
              'doorknob, warm corridor light.', []),
    'corredor': ('Photograph, about 1902: a long, dim, elegant hotel corridor at dawn, patterned carpet, a row of dark wooden doors; one door at '
                 'the far end slightly open with warm light spilling out.', []),
    'caminhada': ('Photograph, about 1902, New York at dusk: a tall thin man in a long black overcoat and bowler hat walking along the sidewalk '
                  'beside the corner of a grand hotel building, seen in profile at a distance, gas street lamps, a horse carriage.', []),
    'gancho': ('Close-up photograph, about 1902: the earpiece of an old candlestick telephone just hung back on its hook, on a dark wooden '
               'desk in a hotel room at night, a sheet of paper with engineering sketches beside it, the glow of the city through a window.', []),
    'waldorf_noite': ('Photograph, winter 1902: the grand Waldorf-Astoria hotel on Fifth Avenue in New York at night, a massive ornate '
                      'building with many lit windows, light snow on the street, horse-drawn carriages waiting at the entrance.', []),
    'mesa_noite': (f'Photograph, 1902: {M}, working alone at night at a large wooden hotel telephone switchboard with rows of brass jacks, '
                   'cords and small lamps, wearing an operator headset with a mouthpiece cone on her chest; one electric lamp, the rest of the '
                   'room dark.', ['margaret']),
    'plug': (f'Close-up photograph, 1902: the hand of {M} pushing a cord plug into a brass jack on a hotel switchboard; her face in soft focus '
             'beyond, wearing a headset.', ['margaret']),
    'funeral': (f'Photograph, autumn 1901: a small funeral at a New York city cemetery, a few mourners in black around an open grave, fallen '
                f'leaves; in the foreground {M}, now in a black mourning dress and hat, head bowed.', ['margaret']),
    'acordada': (f'Photograph, 1902: {M}, in a plain white nightgown, lying awake in a narrow iron bed in a small boarding-house room at night, '
                 'eyes open, one hand on her chest, moonlight from a small window.', ['margaret']),
    'pergunta': (f'Photograph, February 1902: {M}, at the hotel switchboard at night, speaking into her mouthpiece with a curious, hesitant '
                 'expression, snow falling outside the dark window behind her.', ['margaret']),
    'tesla_janela': ('Photograph, about 1902: Nikola Tesla (the man in the reference photo: tall, thin, dark center-parted hair, mustache), in a '
                     'dark suit, standing at a tall window of a hotel room high above Fifth Avenue at night, holding the earpiece of a '
                     'candlestick telephone to his ear, city lights below; seen from the side.', ['ARQ:tesla1890-0.jpg']),
}
if __import__('os').environ.get('PEDIDOS'): P.update({k: tuple(v) for k, v in __import__('json').load(open(__import__('os').environ['PEDIDOS'])).items()})
pasta = Path(sys.argv[1]); pasta.mkdir(parents=True, exist_ok=True)
nomes = sys.argv[2:] or list(P)

def um(n):
    acab = ACABS[P[n][2]] if len(P[n]) > 2 else (' A genuine 19th-century wood engraving printed in black ink on aged off-white paper, fine cross-hatching, dramatic light, '
            'no color, no text, no caption, no border.') if P[n][0].startswith('Engraving') else ACAB
    txt = pasta / f'{n}.txt'; txt.write_text(P[n][0] + acab)
    refs = [str(pasta.parent / 'arquivo' / r[4:]) if r.startswith('ARQ:') else str(pasta / f'{r}.png') for r in P[n][1]]
    r = subprocess.run(['cofre', 'usar', 'litellm-midia', '--', 'uv', 'run', '-q', '--with', 'requests', 'python', GERAR,
                        str(pasta / f'{n}.png'), str(txt), *refs], capture_output=True, text=True,
                       env={**__import__('os').environ, 'TAMANHO': '1536x1024', 'MODELO': 'gpt-image-2.5-sunburst'})
    return n, (r.stdout + r.stderr).strip()[-200:]

with ThreadPoolExecutor(6) as ex:
    for n, s in ex.map(um, nomes): print(n, s)
