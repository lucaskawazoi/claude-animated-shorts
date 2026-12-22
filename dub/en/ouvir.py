"""ouvir.py <wav> <saida.json> [lingua]: transcreve a dublagem (large-v3, placa do notebook; insiste 20 min se ela estiver ocupada e só então usa a VM)"""
import sys, json, time; sys.path.insert(0, "/home/lucaskawazoi/development/my-hub/scripts")
from voz_no_notebook import WhisperModel, _array
t = time.time(); op = dict(language=sys.argv[3] if len(sys.argv) > 3 else "en", word_timestamps=True, beam_size=5, condition_on_previous_text=False); M = WhisperModel("large-v3", device="cuda", compute_type="float16"); x = _array(sys.argv[1])
while True:
    try: segs, info = M._notebook(x, op); break
    except Exception as e:
        print(round(time.time() - t), 's', str(e)[-120:], flush=True)
        if time.time() - t > 1200: segs, info = M.transcribe(sys.argv[1], **op); break
        time.sleep(45)
S = [{"a": s.start, "b": s.end, "texto": s.text, "palavras": [[w.start, w.end, w.word] for w in (s.words or [])]} for s in segs]
json.dump(S, open(sys.argv[2], "w"), ensure_ascii=False, indent=0); print(info.language, sum(len(s["palavras"]) for s in S), "palavras em", round(time.time() - t), "s")
