# career

Web personal con mi CV (EN/ES): https://dondarjl.github.io/career/

## Estructura

- `index.html`: esqueleto, metadatos y datos estructurados.
- `data/content.json`: todo el contenido, en inglés y español. Única fuente de verdad.
- `css/style.css`, `js/main.js` (render, idioma, mapa), `js/field.js` (campo de puntos), `js/land.js` (costas).
- `assets/`: fuentes, imágenes, PDF del CV, y `og.jpg` (vista previa al compartir el enlace).

## Probar en local

```
python -m http.server 8000
```

Después, abrir http://localhost:8000 (no sirve abrir `index.html` con doble clic).

## Actualizar en cada hito

1. Editar `data/content.json` y `meta.updated`.
2. Reemplazar `assets/cv/Javier_Lopez_Dondarza_CV_EN.pdf` y `..._ES.pdf` (versiones públicas, sin teléfono). El `.gitignore` bloquea cualquier otro PDF o `.docx`.
3. Si cambia el puesto actual: revisar los datos estructurados de `index.html` y regenerar `og.jpg` si procede.
4. `git add .`, `git commit`, `git push`.

## Créditos y licencias

- Fuentes Source Serif 4, JetBrains Mono y Figtree: licencia SIL Open Font License 1.1 (textos en `assets/fonts/LICENSE-*.txt`).
- Costas del mapa: Natural Earth (dominio público), a través del paquete `world-atlas`.

## Comprobaciones y commits

- `python scripts/check_content.py` valida `content.json` (JSON correcto, EN/ES completos, claves de interfaz, imágenes). GitHub Actions lo ejecuta en cada push (`.github/workflows/check.yml`).
- Mensajes de commit: `feat:` funcionalidad nueva, `fix:` corrección, `content:` cambios en textos o datos, `docs:` documentación, `chore:` mantenimiento.