"""Corte de revisão (até 3 min) de um filme longo: uma telinha de 1 s com o rótulo antes de cada trecho.
Uso, na pasta do episódio: python3 corte.py <filme.mp4> <saida.mp4> "rótulo|início s|fim s" …"""
import subprocess, sys
filme, saida, *T = sys.argv[1:]
E, F, r = [], [], []
for i, t in enumerate(T):
    rot, a, b = t.split('|'); a, b = float(a), float(b); r.append(b - a + 1)
    E += ['-f', 'lavfi', '-t', '1', '-i', 'color=c=0x14110d:s=1920x1080:r=30', '-f', 'lavfi', '-t', '1', '-i', 'anullsrc=r=48000:cl=stereo', '-ss', str(a), '-t', str(b - a), '-i', filme]
    n = 3 * i; txt = rot.replace("'", '’').replace(':', '\\:')
    F += [f"[{n}:v]drawtext=fontfile=fontes/Montserrat.ttf:text='{txt}':fontsize=56:fontcolor=0xf0e6d2:x=(w-tw)/2:y=(h-th)/2,format=yuv420p,setsar=1[c{i}]",
          f'[{n + 2}:v]fps=30,scale=1920:1080,format=yuv420p,setsar=1[v{i}]', f'[{n + 2}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.05,afade=t=out:st={b - a - 0.15}:d=0.15[a{i}]']
assert sum(r) <= 180, f'{sum(r):.0f} s, passa de 3 min'
junta = ''.join(f'[c{i}][{3 * i + 1}:a][v{i}][a{i}]' for i in range(len(T)))
subprocess.run(['nice', 'ffmpeg', '-v', 'error', '-y', *E, '-filter_complex', ';'.join(F) + f';{junta}concat=n={2 * len(T)}:v=1:a=1[v][a]', '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', saida], check=True)
print(saida, f'{sum(r):.1f} s')
