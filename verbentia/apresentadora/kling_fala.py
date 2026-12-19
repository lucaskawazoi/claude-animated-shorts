"""Apresentador falando: Kling V3 Pro (imagem -> vídeo com som gerado, boca sincronizada) pelo gateway.
Uso: cofre usar litellm-midia -- python3 kling_fala.py <img> <pedido.txt> <saida.mp4> <dur>
Base: videos/ref-lumiverb/piloto/ferramentas/kling.py. O som do Kling depois troca de voz (ElevenLabs speech-to-speech)
para a voz do canal, mantendo o tempo: a boca continua batendo. Custo anotado em gastos.jsonl ao lado da saída
(o gateway não devolve custo; estimativa US$ 0,168/s com som)."""
import os, sys, json, base64, time, subprocess, requests
ini, pr, out, dur = sys.argv[1:5]
if os.path.exists(out): print('cache', out); sys.exit(0)
B = 'https://litellm-service-prod-lk2xmyqaga-ue.a.run.app'
H = {'Authorization': 'Bearer ' + os.environ['COFRE_LITELLM_MIDIA'].strip()}
s = requests.Session(); s.trust_env = False
img = subprocess.run(['ffmpeg', '-v', 'error', '-i', ini, '-q:v', '2', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-'], capture_output=True, check=True).stdout
body = dict(model='Fal-Kling-V3-Pro', prompt=open(pr).read().strip(), start_image_url='data:image/jpeg;base64,' + base64.b64encode(img).decode(),
            duration=str(dur), generate_audio=True,
            negative_prompt='blur, distortion, morphing, extra fingers, extra hands, camera movement, zoom, music, background music, subtitles, text, watermark')
t = time.time()
r = s.post(f'{B}/fal-video/kling/v3/pro/image-to-video', headers=H, json=body, timeout=(15, 600))
print(r.status_code, r.text[:200])
if r.status_code != 200: sys.exit(1)
j = r.json()
via = lambda u: B + '/fal-video/' + u.split('/providers/falai/v1/')[1]
for _ in range(240):
    st = s.get(via(j['status_url']), headers=H, timeout=60).json()
    if st.get('status') == 'COMPLETED': break
    if st.get('status') not in ('IN_QUEUE', 'IN_PROGRESS'): sys.exit(str(st)[:400])
    time.sleep(5)
res = s.get(via(j['response_url']), headers=H, timeout=120)
url = res.json().get('video', {}).get('url')
if not url: sys.exit('sem video ' + res.text[:300])
open(out, 'wb').write(s.get(via(url) if '/providers/falai/' in url else url, headers=H if '/providers/falai/' in url else None, timeout=300).content)
open(os.path.join(os.path.dirname(os.path.abspath(out)), 'gastos.jsonl'), 'a').write(json.dumps(dict(quando=time.strftime('%F %T'), tipo='video+som', modelo='Fal-Kling-V3-Pro', dur=dur, usd_estimado=round(0.168 * int(dur), 3), s=round(time.time() - t), out=os.path.basename(out))) + '\n')
print('ok', out, round(time.time() - t), 's')
