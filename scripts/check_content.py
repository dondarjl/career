"""Comprueba data/content.json antes de publicar. Solo usa la biblioteca estándar.
Errores (rompen la web) devuelven código 1; los avisos no."""
import json, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
errors, warns = [], []

try:
    d = json.loads((root / "data/content.json").read_text(encoding="utf-8"))
except Exception as e:
    sys.exit(f"ERROR: data/content.json no es JSON válido: {e}")

def walk(x, p=""):
    if isinstance(x, dict):
        if set(x) == {"en", "es"}:
            for k in ("en", "es"):
                if not isinstance(x[k], str) or not x[k].strip():
                    errors.append(f"{p}.{k} está vacío")
        elif {"en", "es"} & set(x):
            errors.append(f"{p}: objeto de idioma incompleto")
        for k, v in x.items():
            walk(v, f"{p}.{k}")
    elif isinstance(x, list):
        for i, v in enumerate(x):
            walk(v, f"{p}[{i}]")

walk(d)

js = (root / "js/main.js").read_text(encoding="utf-8")
used = set(re.findall(r"ui\('([^']+)'\)", js)) | {f"nav.{k}" for k in ("experience", "projects", "journey", "skills", "contact")}
missing = sorted(used - set(d.get("ui", {})))
if missing:
    errors.append(f"faltan claves en ui: {missing}")

places = {p["id"] for p in d.get("places", [])}
refs = {e["id"] for e in d.get("education", []) + d.get("experience", [])}
for n in d.get("journey", []):
    if n["place"] not in places:
        errors.append(f"journey: lugar desconocido {n['place']}")
    if "ref" in n and n["ref"] not in refs:
        errors.append(f"journey: referencia desconocida {n['ref']}")

for p in d.get("projects", []):
    if not p.get("hook"):
        errors.append(f"proyecto {p.get('id')} sin hook")
    if p.get("tier") not in ("featured", "more"):
        errors.append(f"proyecto {p.get('id')} con tier inválido")

for e in d.get("experience", []):
    for g in e.get("gallery", []):
        if not (root / g["src"]).exists():
            errors.append(f"imagen inexistente: {g['src']}")

for lang, path in d.get("meta", {}).get("cv", {}).items():
    if not (root / path).exists():
        warns.append(f"falta el PDF público ({lang}): {path}")

for w in warns:
    print("AVISO:", w)
for e in errors:
    print("ERROR:", e)
if errors:
    sys.exit(1)
print("content.json correcto")