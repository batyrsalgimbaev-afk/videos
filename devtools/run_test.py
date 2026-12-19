# Run Orion OS headless with a scripted button sequence and save screenshots.
import json, os, subprocess, sys, glob
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.join(here, "..", "orion")
steps, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)
for f in glob.glob(os.path.join(outdir, "*.rgba")): os.remove(f)
env = dict(os.environ, SDL_VIDEODRIVER="offscreen", SDL_AUDIODRIVER="dummy", ORION_TEST=os.path.abspath(steps),
           ORION_SHOTS=os.path.abspath(outdir))
if "--wizard" not in sys.argv: env["ORION_SKIP_WIZARD"] = "1"
r = subprocess.run([sys.executable, "-X", "faulthandler", os.path.join(root, "core", "main.py")], env=env,
                   capture_output=True, text=True, timeout=600)
print(r.stdout[-3000:]); print(r.stderr[-3000:])
for f in sorted(glob.glob(os.path.join(outdir, "*.rgba"))):
    data = open(f, "rb").read()
    Image.frombytes("RGBA", (640, 480), data).convert("RGB").save(f[:-5] + ".png")
    os.remove(f)
print("shots:", sorted(os.path.basename(x) for x in glob.glob(os.path.join(outdir, "*.png"))))
