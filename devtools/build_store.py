# Packs store_src/<id> into orion/store/packages/<id>.opk and writes catalog.json
import json, os, shutil, zipfile
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, "..", "store_src")
store = os.path.join(here, "..", "orion", "store")
icons = os.path.join(here, "..", "orion", "assets", "icons")
os.makedirs(os.path.join(store, "packages"), exist_ok=True)
os.makedirs(os.path.join(store, "icons"), exist_ok=True)
apps = []
for aid in sorted(os.listdir(src)):
    d = os.path.join(src, aid)
    meta = json.load(open(os.path.join(d, "app.json"), encoding="utf-8"))
    shutil.copy(os.path.join(icons, aid + ".oimg"), os.path.join(d, "icon.oimg"))
    pkg = os.path.join(store, "packages", aid + ".opk")
    with zipfile.ZipFile(pkg, "w", zipfile.ZIP_DEFLATED) as z:
        for f in ("app.json", "main.py", "icon.oimg"):
            z.write(os.path.join(d, f), f)
    shutil.copy(os.path.join(icons, aid + ".oimg"), os.path.join(store, "icons", aid + ".oimg"))
    m = dict(meta); m["file"] = "packages/%s.opk" % aid; m["icon"] = "icons/%s.oimg" % aid
    m["size"] = os.path.getsize(pkg)
    apps.append(m)
json.dump({"name": "Орион Маркет", "apps": apps}, open(os.path.join(store, "catalog.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(apps), "packages")
