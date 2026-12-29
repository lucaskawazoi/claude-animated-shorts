"""Tira um trecho de um clipe do apresentador (palavra repetida ou pausa longa que o Kling gravou) e esconde a emenda com um passo à
frente da câmera de 9%. Som e imagem saem juntos: a boca continua no lugar. O original fica em apres/<clipe>_inteiro.*
Uso: python3 cortar_clipe.py p1 5.45 7.35   (repetir a partir do original: apague apres/p1.mp4)"""
import shutil, subprocess, sys
from pathlib import Path
c, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); D = Path(__file__).parent / 'apres'
for e in ('.mp4', '-eric.mp3'):
    if not (D / f'{c}_inteiro{e}').exists(): shutil.copy2(D / f'{c}{e}', D / f'{c}_inteiro{e}')
a, b = round(a * 24) / 24, round(b * 24) / 24   # corte em quadro inteiro do clipe (24 por segundo): som e boca saem juntos
af = lambda i: f'[{i}:a]asplit[x][y];[x]atrim=0:{a},afade=t=out:st={a - 0.03}:d=0.03[p];[y]atrim={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03[q];[p][q]concat=n=2:v=0:a=1[s]'
r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', str(D / f'{c}_inteiro.mp4')], capture_output=True, text=True).stdout.strip().split(',')
W, H = int(r[0]), int(r[1]); z = 1.09; print(r)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(D / f'{c}_inteiro.mp4'), '-filter_complex',
    f'[0:v]split[u][v];[u]trim=0:{a - 0.002},setpts=PTS-STARTPTS[m];[v]trim=start={b - 0.002},setpts=PTS-STARTPTS,scale={round(W * z / 2) * 2}:{round(H * z / 2) * 2}:flags=lanczos,crop={W}:{H}:(iw-ow)*0.45:0,setsar=1[n];'
    f'[m]setsar=1[m1];[m1][n]concat=n=2:v=1:a=0[o];' + af(0), '-map', '[o]', '-map', '[s]', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', str(D / f'{c}.mp4')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(D / f'{c}_inteiro-eric.mp3'), '-filter_complex', af(0), '-map', '[s]', '-b:a', '192k', str(D / f'{c}-eric.mp3')], check=True)
for e in ('.mp4', '-eric.mp3'): print(e, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(D / f'{c}{e}')], capture_output=True, text=True).stdout.strip())
