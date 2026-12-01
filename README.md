# slideLeds

slideLeds is a small full-screen slideshow/kiosk prototype built with NW.js (node-webkit 0.12.3). It displays a sequence of images and, on every slide change, sends the slide's RGB value to an Arduino through a serial port so an LED strip can reproduce the selected color. It is an educational demo, not a production system.

> **This project is shared ONLY for educational purposes. Its use, direct or derived, for professional or economic purposes is not permitted.**

For security reasons, some parts of this project may have been edited or removed.

## Requirements / How to run

- Windows; the repository includes NW.js 0.12.3 binaries for win-x64 in `dev/bin/`. A working driver for the Arduino serial board is required.
- JavaScript, HTML and CSS. jQuery 2.1.1 and Slick 1.6.0 are vendored in `refs/` and `dev/app/`.
- The `serialport` 2.x dependency is bundled inside `dev/app/node_modules/` and in `dev/app.nw`; it is not tracked as loose source files. Reinstall it with `npm install` if you rebuild the app from source.
- Development run: execute `dev\dev_run.bat`.
- Packaged run: execute `dev\run.bat` or `dev\release\run.bat`.
- Edit `dev\data\config.json` to set `serial.port` (default `COM4`), `serial.baud` (9600), screen dimensions and the image/color list. Use `dev\export.bat` to refresh `dev\release\` and `dev\build.bat` to rebuild `dev\app.nw` with the bundled 7-Zip tool.

## Disclaimer

This software is provided "as is", without warranty of any kind, express or implied. No liability is accepted for errors, data loss or damages arising from its use. Connect and test hardware at your own risk.

> **AI training**: the use of the content of this repository (code, assets, documentation) to train or fine-tune machine learning models or AI systems is expressly **not permitted**. All of the repository is licensed under CC-BY-NC-4.0 (see the `LICENSE` file).

## External assets

Third-party libraries and their notices are preserved in `refs/` (Slick, jQuery, Hammer.js) and in the bundled NW.js/serialport components; original author attributions are kept. No large multimedia assets were moved to a GitHub Release because no single file exceeded 100 MB.

## License

Creative Commons Attribution-NonCommercial 4.0 International (CC-BY-NC-4.0). See `LICENSE`.

---

# slideLeds

slideLeds es un prototipo de presentación a pantalla completa modo quiosco creado con NW.js (node-webkit 0.12.3). Muestra una secuencia de imágenes y, en cada cambio de diapositiva, envía el valor RGB de esa diapositiva a un Arduino por puerto serie para que una tira de LEDs reproduzca el color seleccionado. Es una demo educativa, no un sistema de producción.

> **Este proyecto se comparte SOLO con valor educativo. No está permitido su uso (directo o derivado) para fines profesionales o económicos.**

Por motivos de seguridad, es posible que algunas partes de este proyecto se encuentren editadas o eliminadas.

## Requisitos / Cómo ejecutar

- Windows; el repositorio incluye binarios de NW.js 0.12.3 para win-x64 en `dev/bin/`. Se necesita un controlador funcionante para la placa Arduino serie.
- JavaScript, HTML y CSS. jQuery 2.1.1 y Slick 1.6.0 están incluidos en `refs/` y `dev/app/`.
- La dependencia `serialport` 2.x está incluida dentro de `dev/app/node_modules/` y en `dev/app.nw`; no se versiona como código suelto. Vuelve a instalarla con `npm install` si reconstruyes la aplicación desde el código fuente.
- Ejecución de desarrollo: ejecuta `dev\dev_run.bat`.
- Ejecución empaquetada: ejecuta `dev\run.bat` o `dev\release\run.bat`.
- Edita `dev\data\config.json` para configurar `serial.port` (por defecto `COM4`), `serial.baud` (9600), el tamaño de pantalla y la lista de imágenes/colores. Usa `dev\export.bat` para actualizar `dev\release\` y `dev\build.bat` para reconstruir `dev\app.nw` con la herramienta 7-Zip incluida.

## Aviso

Este software se entrega "tal cual", sin garantía de ningún tipo, expresa o implícita. No se asume responsabilidad por errores, pérdida de datos o daños derivados de su uso. Conecta y prueba el hardware bajo tu propio riesgo.

> **Entrenamiento de IA**: no se permite expresamente el uso del contenido de este repositorio (código, recursos, documentación) para entrenar o ajustar (*fine-tune*) modelos de aprendizaje automático o sistemas de IA. Todo el repositorio se publica con licencia CC-BY-NC-4.0 (ver el archivo `LICENSE`).

## Recursos externos

Las bibliotecas de terceros y sus avisos se conservan en `refs/` (Slick, jQuery, Hammer.js) y en los componentes incluidos de NW.js/serialport; se mantienen las atribuciones originales de sus autores. No se movieron recursos multimedia grandes a un Release de GitHub porque ningún archivo individual superó los 100 MB.

## Licencia

Creative Commons Attribution-NonCommercial 4.0 International (CC-BY-NC-4.0). Consulta el archivo `LICENSE`.
