# verify-final-video da amostra do Grace longo ep. 1 (arquivo final, não as faixas): transcrição com tempo de palavra
# (large-v3, na placa do notebook se der), comparação com o texto, marcação SSML, silêncio, palavras por minuto, quadros
# pretos/parados, e uma prancha a cada 1,5 s. A varredura de quadro quebrado é a do Economics Of (quadro-quebrado.py).
#   python3 verificar.py <final.mp4> <pasta-saida>
import difflib, json, re, subprocess, sys
from pathlib import Path
sys.path.insert(0, "/home/lucaskawazoi/development/my-hub/scripts")
from voz_no_notebook import WhisperModel

V, OUT = Path(sys.argv[1]), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
TEXTO = ("He drew a sword for Jesus and cut off a man's ear. A few hours later, he swore he had never met Jesus in his life. "
         "At that moment, a rooster crowed. And Jesus turned around, and looked at him. John uses a rare word for the fire "
         "Peter stood at that night. A charcoal fire. It appears only twice in the New Testament. The second time, weeks "
         "later, Jesus is standing beside one on a beach at dawn. Waiting for Peter. Why would Jesus bring him back to the "
         "same kind of fire?")
p = lambda *a: subprocess.run(a, capture_output=True, text=True)
probe = json.loads(p("ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
                     "-of", "json", str(V)).stdout)
dur = float(probe["format"]["duration"])
segs, info = WhisperModel("large-v3", compute_type="int8").transcribe(str(V), word_timestamps=True, language="en", beam_size=5)
words = [{"w": w.word.strip(), "a": round(w.start, 2), "b": round(w.end, 2)} for s in segs for w in s.words]
txt = " ".join(w["w"] for w in words)
norm = lambda s: re.sub(r"[^a-z0-9' ]", "", s.lower()).split()
sim = difflib.SequenceMatcher(None, norm(txt), norm(TEXTO)).ratio()
faltam = [w for w in norm(TEXTO) if w not in norm(txt)]
ssml = re.findall(r"break time|prosody|emphasis|phoneme|say-as|<|>", txt, re.I)
sil = p("ffmpeg", "-nostdin", "-hide_banner", "-i", str(V), "-af", "silencedetect=noise=-30dB:duration=0.5", "-f", "null", "-").stderr
gaps = [(float(a), float(b)) for a, b in zip(re.findall(r"silence_start: ([\d.]+)", sil), re.findall(r"silence_duration: ([\d.]+)", sil))]
fala = [w for w in words if w["a"] < 32.4]
wpm = len(fala) / ((fala[-1]["b"] - fala[0]["a"]) / 60) if fala else 0
p("ffmpeg", "-y", "-v", "error", "-i", str(V), "-vf", "fps=2/3,scale=384:-1,tile=5x5", str(OUT / "prancha-%02d.jpg"))
pretos = p("ffmpeg", "-nostdin", "-hide_banner", "-i", str(V), "-vf", "blackdetect=d=0.1:pix_th=0.06", "-an", "-f", "null", "-").stderr
parados = p("ffmpeg", "-nostdin", "-hide_banner", "-i", str(V), "-vf", "freezedetect=n=0.002:d=0.8", "-an", "-f", "null", "-").stderr
loud = p("ffmpeg", "-nostdin", "-hide_banner", "-i", str(V), "-af", "ebur128=peak=true", "-f", "null", "-").stderr
res = {"arquivo": str(V), "duracao": round(dur, 3), "streams": probe["streams"], "transcricao": txt, "similaridade_texto": round(sim, 3),
       "palavras_do_texto_que_faltam": faltam, "ssml": ssml, "silencios": gaps, "maior_silencio": max((g[1] for g in gaps), default=0),
       "silencio_total": round(sum(g[1] for g in gaps), 2), "ppm_na_fala": round(wpm, 1),
       "pretos": re.findall(r"black_start:[\d.]+ black_end:[\d.]+", pretos), "parados": re.findall(r"freeze_(?:start|duration): [\d.]+", parados),
       "lufs": re.findall(r"I:\s+(-?[\d.]+) LUFS", loud)[-1:], "pico": re.findall(r"Peak:\s+(-?[\d.]+) dBFS", loud)[-1:]}
(OUT / "verificacao.json").write_text(json.dumps({**res, "palavras": words}, indent=1, ensure_ascii=False))
print(json.dumps(res, indent=1, ensure_ascii=False))
