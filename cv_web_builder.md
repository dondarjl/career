---
name: cv-web-builder
description: Guía para planificar y construir una web de currículum o portfolio profesional (HTML/CSS/JS estático, alojada en GitHub Pages) pensada para maximizar la empleabilidad. Úsala siempre que el usuario quiera una página web personal con su CV, un portfolio online, una alternativa interactiva al CV tradicional, o hable de "CV web", "web de currículum", "portfolio", "resume website" o "personal site", aunque no mencione GitHub Pages. Cubre auditoría de contenido, estructura, redacción, diseño, animación, bilingüe EN/ES, privacidad, publicación y mantenimiento.
---

# Web de currículum orientada a empleabilidad

Esta skill recoge cómo construir una web de CV que se diferencie de un PDF convencional sin perder lo que importa: que un reclutador entienda en segundos quién es la persona, qué ha hecho y cómo contactarla.

## Principios (no negociables)

1. **La web complementa al PDF, no lo sustituye.** El PDF sigue siendo el documento que se envía a las ofertas. La web es la prueba extendida.
2. **Regla de los 10 segundos.** Sin interacción y sin scroll largo deben verse: nombre, quién es y qué hace, la prueba más fuerte, y cómo descargar el CV o contactar.
3. **Evidencia antes que adjetivos.** Cada afirmación lleva un resultado, un enlace o un contexto. Nada de "apasionado" o "proactivo" sin respaldo.
4. **La honestidad visible suma credibilidad.** Declarar los límites de un resultado (dataset proxy, protocolo, alcance) convence más que una cifra espectacular sin contexto. Una precisión cercana al 100 % sin explicación despierta sospecha: abre con el hallazgo riguroso y pon la cifra después.
5. **Una sola fuente de contenido.** Todo el texto vive en un archivo de datos; la web lo renderiza. Evita mantener la misma información en tres sitios.
6. **El efecto sirve a la lectura, nunca al revés.** Si una animación tapa información, la retrasa o falla en móvil, se elimina o se rediseña.
7. **Degradación elegante.** Con "reducir movimiento" activado o sin la librería de animación, la página debe quedar estática pero completa y legible.

## Flujo de trabajo

Sigue las fases en orden. Si el usuario pide planificar antes de construir, no escribas código hasta cerrar las decisiones de las fases 0 a 3.

### Fase 0. Descubrimiento

Pregunta de una en una (no más de una pregunta por mensaje) y no preguntes lo que ya puedas deducir:

- Perfil objetivo: rol, sector y país donde busca trabajo.
- Idiomas de la web (si es bilingüe, cuál es el principal).
- Nombre del repositorio, que define la URL (`usuario.github.io/nombre-repo`). Pide uno corto y memorable.
- Qué datos de contacto se publican. Por defecto: email, LinkedIn y GitHub. **El teléfono no se publica.**
- Si muestra las notas medias y con qué escala.
- Qué dos proyectos quiere destacar como máximo.
- Tono visual deseado.
- Materiales de partida: CV actual, README de GitHub, LinkedIn.

### Fase 1. Auditoría de contenido

Antes de diseñar nada:

- **Contrasta el CV, el README de GitHub y LinkedIn.** Señala contradicciones (fechas, puestos, proyectos destacados). Una web construida sobre material desalineado multiplica el problema.
- **Revisa cada repositorio que se vaya a enlazar.** Debe tener README claro, descripción, y nada interno: notas de trabajo, prompts, nombres de compañeros, datos con licencia restringida, imágenes sin permiso.
- **Comprueba permisos** para nombrar supervisores, empresas, zoos, clientes o compañeros de equipo.
- **Busca la evidencia que falta.** Si el mejor argumento del CV no tiene respaldo público, dilo.
- Si una herramienta de lectura web devuelve una versión desactualizada (caché), pide al usuario que pegue el README actual en lugar de seguir con datos antiguos.

### Fase 2. Estructura y contenido

**Orden por relevancia, no cronológico:** Hero, Experiencia, Proyectos, Trayectoria/Educación, Skills, Contacto.

- **Hero:** nombre, intro (usa el texto del propio usuario si lo tiene; no la reescribas ni inventes), botón de descargar CV y de contacto. Sin cajas que repitan lo que ya dice la intro.
- **Experiencia:** lo más reciente primero. El impacto en una línea visible y el detalle desplegable. Los trabajos no técnicos van en un bloque aparte.
- **Proyectos:** máximo dos destacados con la secuencia gancho, enfoque, resultado y límites. El resto en tarjetas compactas.
- **Trayectoria:** educación e intercambios; aquí puede ir el elemento visual distintivo (por ejemplo un mapa si la historia es internacional).
- **Skills:** agrupadas por categoría, sin barras ni porcentajes de nivel (no significan nada).
- **Notas:** si se muestran, con escala explícita ("7,46/10, escala española").

**Reglas de redacción**

- Verbos de acción y resultado cuantificado solo cuando existe. Nunca inventes una métrica.
- Máximo orientativo: 140 caracteres por punto destacado en inglés.
- El español ocupa un 15-25 % más que el inglés: diseña con margen.
- Mantén paridad total entre idiomas y traduce con fidelidad.
- No uses jerga vacía ni superlativos.

**Esquema de contenido** (un único `data/content.json`; todo campo traducible es un objeto `{ "en": "...", "es": "..." }`, lo no traducible va como texto plano):

```json
{
  "meta":  { "name": "", "updated": "YYYY-MM-DD", "links": {}, "cv": { "en": "assets/cv/CV_EN.pdf", "es": "assets/cv/CV_ES.pdf" } },
  "places": [{ "id": "", "name": "", "coords": [0, 0] }],
  "hero": { "intro": [{ "en": "", "es": "" }] },
  "experience": [{ "id": "", "org": "", "placeId": "", "role": {}, "start": "YYYY-MM", "end": "YYYY-MM", "kind": "professional", "summary": {}, "highlights": [{}], "tech": [] }],
  "projects": [{ "id": "", "tier": "featured", "title": {}, "hook": {}, "approach": {}, "result": {}, "caveat": {}, "links": [], "tech": [] }],
  "education": [{ "id": "", "institution": "", "placeId": "", "programme": {}, "gpa": { "value": 0, "scale": 10, "show": true } }],
  "journey": [{ "place": "", "ref": "" }],
  "languages": [{ "name": {}, "level": "" }],
  "skills": [{ "group": {}, "items": [] }],
  "ui": { "clave": { "en": "", "es": "" } }
}
```

Los campos `hook` y `caveat` de los proyectos son obligatorios: fuerzan abrir con lo distintivo y declarar las limitaciones. `kind` puede ser `professional` o `non-professional`.

### Fase 3. Dirección visual

- **Parte de la historia del usuario, no de una plantilla.** Un viaje internacional sugiere una carta de navegación; un perfil de investigación, otra metáfora. Elige un concepto y mantenlo en todo.
- Una sola tinta de acento, neutros coherentes, tokens de color en variables CSS.
- **Contraste mínimo 4,5:1** en el texto de cuerpo. Cuidado con el texto fino y claro sobre fondo oscuro.
- Dos familias tipográficas con carácter distinto, **autoalojadas** (paquetes `@fontsource` en npm, licencias libres). Evita servirlas desde Google Fonts: puede plantear problemas de cumplimiento del RGPD en la UE.
- **Evita los clichés:** neón, efecto de máquina de escribir, fondos de partículas, glassmorphism, degradados violeta-azul, etiquetas en mayúsculas espaciadas, puntos medios como separador, y estética de terminal si no hay una idea propia detrás.
- Decide si es solo modo oscuro (menos alcance, más identidad) o con interruptor.

### Fase 4. Construcción

Orden: **primero un esqueleto estático ya desplegable, después las animaciones.** Así siempre hay algo presentable.

**Stack:** HTML, CSS y JavaScript sin build. Para el scroll, GSAP y ScrollTrigger desde un CDN con **versión fija** (de al menos dos semanas de antigüedad). No uses frameworks salvo necesidad real.

**Estructura del repo**

```
nombre-repo/
├─ index.html
├─ README.md            (mínimo: qué es, URL, cómo probar en local)
├─ css/style.css
├─ js/main.js           (+ js/land.js si hay mapa con costas)
├─ data/content.json
└─ assets/ fonts/ y cv/
```

**Reglas técnicas**

- Rutas **relativas** (`css/style.css`, no `/css/style.css`): en una página de proyecto de GitHub Pages las rutas absolutas se rompen.
- `fetch` del JSON no funciona abriendo `index.html` con doble clic: se prueba con un servidor local (`python -m http.server 8000`).
- Escapa siempre el HTML al renderizar contenido.
- Idioma: parámetro `?lang=` primero, luego `localStorage` (siempre dentro de try/catch), luego `navigator.language`. Actualiza `<html lang>`. No repitas animaciones de entrada al cambiar de idioma.
- Diseño **móvil primero** y probado también en escritorio.
- Anima solo `transform` y `opacity`. Respeta `prefers-reduced-motion`.
- No fijes secciones con *pin* en móvil (Safari de iOS y la barra de direcciones fallan). Usa `position: sticky`, y `dvh` en lugar de `vh`. Añade `viewport-fit=cover` y los márgenes `env(safe-area-inset-*)`.
- **Un elemento sticky nunca debe tapar contenido.** En escritorio, mapa o elemento visual fijo en una columna lateral mientras el texto avanza en la otra. En móvil, sin fijar: se anima una vez al entrar en pantalla.
- Si hay mapa: la cuadrícula con arcos basta; las costas se generan desde datos de Natural Earth (`world-atlas` y `topojson-client` en npm), proyección equirectangular, dividiendo los polígonos que cruzan el antimeridiano. Omite la Antártida y usa resolución de 110 m para que pese poco.
- Extras de usabilidad: indicador de ubicación o sección actual, resalte de la sección activa en la navegación, enlace "saltar al contenido", favicon (puede ir inline en SVG), etiquetas `<meta>` y Open Graph con el nombre completo.

### Fase 5. Calidad

Antes de dar la web por buena:

- [ ] Se entiende en 10 segundos sin interactuar.
- [ ] El CV (PDF) se descarga con un clic, en el idioma activo.
- [ ] Ningún dato contradice el CV, GitHub o LinkedIn.
- [ ] Cada proyecto destacado tiene resultado y limitaciones.
- [ ] Ningún elemento fijo tapa contenido, ni en móvil ni en escritorio.
- [ ] Probada en un móvil real, no solo con las herramientas de desarrollo.
- [ ] Probada con "reducir movimiento" y sin conexión a la CDN.
- [ ] Navegable con teclado; contraste correcto.
- [ ] Ambos idiomas completos y sin desbordes de texto.
- [ ] Sin datos privados (teléfono, dirección, documentos de identidad).
- [ ] Peso total razonable y carga rápida.

### Fase 6. Publicación y mantenimiento

1. Repositorio público, GitHub Pages desde la rama `main` y la carpeta raíz.
2. PDFs públicos en `assets/cv/` con **nombres fijos** (`CV_EN.pdf`, `CV_ES.pdf`): al sustituir el archivo, la web no necesita cambios.
3. En cada hito (nuevo trabajo, proyecto cerrado): editar `content.json`, actualizar `meta.updated` y reemplazar los PDF. Si necesita más pasos, algo se ha complicado de más.
4. Mantén el README del perfil de GitHub en pocas líneas y con un enlace a la web, para que no se desfase.

## Privacidad

- **No publiques el teléfono.** Los archivos de un repo público son indexables y descargables.
- Si el CV completo lleva teléfono, usa **dos versiones**: la pública (sin teléfono) en el repo y la completa fuera del repo (carpeta en `.gitignore`) para enviarla tú.
- Todo lo que se haga commit queda en el historial de git aunque se borre después. Nunca subas la versión con teléfono.
- Revisa los metadatos de los PDF (autor, título, ruta del archivo).
- No expongas nombres, prompts ni material de terceros (compañeros, empresas, supervisores) sin su permiso.

## Errores frecuentes

- README, CV y LinkedIn dicen cosas distintas.
- Enlazar un repo que es una carpeta de notas de trabajo.
- Destacar cinco proyectos al mismo nivel en lugar de dos con profundidad.
- Cifras de rendimiento muy altas sin protocolo ni límites.
- Estudios con un dataset de sustitución presentados como si fueran con usuarios reales.
- Notas sin escala.
- Mapa o panel fijo que tapa el texto.
- Animaciones que bloquean la lectura o no se adaptan al móvil.
- Rutas absolutas que fallan al publicarse.
- Mostrar una nube o gráfico de skills que repite lo que ya dice una lista, y que se escanea peor.

## Cómo trabajar con el usuario

- Da feedback crítico y concreto: señala debilidades y trade-offs, no solo aciertos.
- No inventes datos ni métricas. Marca lo que no hayas podido verificar (por ejemplo, "no lo he visto en un navegador").
- Una pregunta por mensaje, con una recomendación propia cuando haya varias opciones.
- Al iterar, entrega solo los archivos modificados indicando la ruta de cada uno dentro del proyecto.
- Registra las decisiones del usuario (concepto, orden, privacidad, repositorio) y respétalas en las siguientes iteraciones.

## Nota para quien reciba esta skill

Está pensada para usarse con Claude: instálala como skill, o pega su contenido al inicio de una conversación y pídele "construye mi web de CV". Todos los ejemplos son genéricos; el contenido personal (experiencia, proyectos, contacto) lo aportas tú.
