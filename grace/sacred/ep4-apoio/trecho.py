"""Trecho do filme com som: EP=ep4.py python trecho.py <saida.mp4> <quadro0> <quadro1> [partes]"""
import subprocess, sys
from concurrent.futures import ProcessPoolExecutor
a = sys.argv[1:]; sys.argv = ['x']
import filme as F
def parte(k):
    i, x, y = k; e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', f'/home/lucaskawazoi/.claude-acct/2/jobs/985b2589/tmp/tfw4-t{i}.mp4'], stdin=subprocess.PIPE)
    for q in F.quadros(x, y): e.stdin.write(q.tobytes())
    e.stdin.close(); return e.wait()
if __name__ == '__main__':
    s, x, y = a[0], int(a[1]), int(a[2]); n = int(a[3]) if len(a) > 3 else 6; c = [x + (y - x) * i // n for i in range(n + 1)]
    with ProcessPoolExecutor(n) as ex: assert not any(ex.map(parte, [(i, c[i], c[i + 1]) for i in range(n)]))
    open('/home/lucaskawazoi/.claude-acct/2/jobs/985b2589/tmp/tfw4-t.txt', 'w').write(''.join(f"file '/home/lucaskawazoi/.claude-acct/2/jobs/985b2589/tmp/tfw4-t{i}.mp4'\n" for i in range(n)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/home/lucaskawazoi/.claude-acct/2/jobs/985b2589/tmp/tfw4-t.txt', '-ss', str(x / 30), '-t', str((y - x) / 30), '-i', 'som/mix.flac', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'afade=t=in:d=0.4,afade=t=out:st={(y - x) / 30 - 1}:d=1', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', s], check=True); print('ok', s)
