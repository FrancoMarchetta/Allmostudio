# Allmost Studio — modern website

Modernización bilingüe (alemán e inglés) de [allmostudio.com](https://allmostudio.com/) (Berlin-Kreuzberg), hecha con **HTML, CSS y JavaScript vanilla**, sin frameworks ni dependencias.

## Cómo verla

Abrí `index.html` en el navegador (doble clic) o serví la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 4173
# http://localhost:4173
```

## Estructura

```
index.html                  Página principal en alemán (one-page)
imprint.html                Aviso legal en alemán
privacy.html                Política de privacidad en alemán
en/index.html               Página principal en inglés
en/imprint.html             Aviso legal en inglés
en/privacy.html             Política de privacidad en inglés
styles.css                  Estilos, responsive, animaciones y fuentes embebidas
script.js                   Interacciones en alemán (menú, tarifas, galería, formulario)
en/script.js                Interacciones en inglés
assets/
  images/                   Fotos y logos optimizados a WebP/PNG
  docs/                     Lista de equipamiento 2026 en PDF
```

## Secciones de la home

- Hero con slideshow automático de las 4 mejores fotos del estudio (ciclorama blanco y verde, green screen, black studio y sala extra), con indicadores, pausa/play y pausa automática fuera de pantalla, CTAs y tarjeta "all-inclusive".
- Barra de datos: 140 m², 50 m² de ciclorama, 2+1 espacios, 190 reseñas.
- Presentación del espacio.
- **Studio tour**: slideshow automático con las 11 fotos del estudio (ciclorama blanco y verde, black studio, grey box, sala extra, styling, equipamiento, lounge y el husky), con pausa/play, flechas, filmstrip de miniaturas, swipe en móvil y soporte de teclado.
- Tres estudios (Studio 1, Black Studio, Studio 1 + Extra Room) con precios.
- Panel de tarifas con selector **Non-commercial / Commercial** y extras.
- 9 ventajas incluidas en la reserva.
- Clientes (Coca-Cola, Nike, Zalando, Universal, ProSieben, SAT.1, ARTE, FUNK, Patreon, NØ Cosmetics, Irie Daily, Siegessäule).
- Equipamiento con pestañas, marcas y descarga del PDF.
- Galería "Made in Allmost" con lightbox y navegación por teclado.
- Reseñas de Google en carrusel.
- FAQ en acordeón.
- CTA final y sección de contacto con formulario.
- Footer con datos de contacto y enlaces legales.

## Comportamiento del formulario

No hay backend. Al enviar un formulario válido, el sitio arma el email y abre la app de correo del usuario con un borrador dirigido a `info@allmostudio.com`. También muestra un enlace alternativo y un botón para copiar el texto del pedido. Los datos no se almacenan en el sitio.

## Notas

- El sitio está disponible en alemán (raíz) e inglés (`en/`), con selector de idioma en la cabecera.
- Las fuentes (Bricolage Grotesque + DM Sans) están embebidas en `styles.css`, así que la web funciona abriendo `index.html` directamente sin servidor. No carga cookies, analítica ni recursos de terceros.
- El logo original de Allmost Studio está en `assets/images/allmost-logo.png` (cabecera y footer) y `assets/images/allmost-favicon.png` (favicon), tomados del sitio original.
- El resto de las fotos, logos de clientes/marcas, textos base y el PDF también provienen del sitio original de Allmost Studio y se usan para recrear su propia web.
- Los precios base son netos y se mantienen según la página de precios original (más 19 % IVA); ante dudas, confirmar valores con el estudio antes de publicar.
- Los datos legales de `imprint.html`/`privacy.html` y sus versiones en inglés son una versión resumida; conviene que el estudio los revise antes de salir a producción.
