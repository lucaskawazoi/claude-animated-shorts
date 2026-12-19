# Quadros parados para conferência (não é render): python quadro.py <seg> [<seg>...]
import sys, importlib.util, os
spec = importlib.util.spec_from_file_location('filme', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'filme.py'))
f = importlib.util.module_from_spec(spec); spec.loader.exec_module(f)
for t in sys.argv[1:]:
    n = int(float(t) * f.FPS); next(f.quadros(n, n + 1)).resize((f.W // 2, f.H // 2)).save(f'q{t}.jpg')
