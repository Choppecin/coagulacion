# Instrucciones para continuar (agente de IA)

**Proyecto:** novela visual web sobre los factores de coagulación (trabajo de clase de Samuel). Estilo Kurzgesagt, clic para avanzar.

## Dónde está todo
- Web local: `C:\Users\Samuel\Desktop\coagulacion` (index.html, pizarra.css, pizarra_engine.js, pizarra_data.js). El contenido está en `pizarra_data.js`.
- Repo: https://github.com/Choppecin/coagulacion (rama main, GitHub Pages en la raíz) → https://choppecin.github.io/coagulacion/
- Guion oficial: `GUION_FINAL.md` (lo escribió el usuario: narración **palabra por palabra**, no reescribir). Tarjetas de patologías = versión resumida al final de ese archivo.
- Imágenes originales: `C:\Users\Samuel\Desktop\Imágenes trabajo Hematología` (.webp + `mapeo_nombres.csv` + `Orden de guardado.txt`). Procesadas en `...\procesadas` (PNG).
- Web base original (no tocar): repo `choppecin/sistema-inmunitario`.

## Decisiones del usuario
- **Nada de minijuegos.**
- Fondos F01–F09 en `imagenes/fondos`; personajes en `imagenes/assets` (A01–A12 = 2.ª tanda, A13–A15 = 1.ª tanda: XI, XII, XIII). En S11 solo A10 (ya lleva guardaespaldas).
- Tras la portada va una línea del autor: «Me he tomado la licencia de explicar algo de la cascada…».
- El texto de Joan (infografía Canva, otro trabajo) es independiente: `texto_joan_infografia.md` en la carpeta de la sesión; el Canva lo hace el usuario a mano.

## Procesar imágenes nuevas (assets, no fondos)
1. Upscayl CLI (el más rápido):
   `"C:\Program Files\Upscayl\resources\bin\upscayl-bin.exe" -i <carpeta_png> -o <salida> -n upscayl-lite-4x -s 2 -m "C:\Program Files\Upscayl\resources\models" -f png`
   (convertir .webp a .png antes con PIL).
2. Quitar fondo verde croma: script `process_upscayl.py` en `C:\Users\Samuel\AppData\Local\Temp\claude\s\640798200329\scratchpad` (si ya no existe: clave m = G − (R+B)/2; m ≤ 90 opaco, m ≥ 115 transparente, rampa entre medias; no borrar insignias verde hoja). PIL vive en el site-packages del usuario de Python 3.11 de la Store.
3. Copiar a `imagenes/assets` con nombre limpio y referenciar en `pizarra_data.js`.

## Pendiente
- Generar e integrar: gota con tirita (portada S00, ahora en CSS), plasmina (S18, ahora sin sprite), opcional dímero D (S18).
- Revisar en pantalla real (móvil y ordenador) tamaño/posición de cada personaje; posibles bordes verdosos en trombina (A04) y estela semitransparente del factor V (A07).
- Revisar los iconos 🩸/🧱 de las tarjetas de patologías (los eligió un agente).
- Probar todo en local antes de push (0 errores de consola, todas las imágenes existen). Commits terminan con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
