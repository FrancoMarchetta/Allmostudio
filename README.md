# Allmost Studio — modern website

## English

Bilingual (German and English) modernization of [allmostudio.com](https://allmostudio.com/) (Berlin-Kreuzberg), built with **vanilla HTML, CSS, and JavaScript**, no frameworks or dependencies.

### How to view it

Open `index.html` in the browser (double-click) or serve the folder with any static server:

```bash
python3 -m http.server 4173
# http://localhost:4173
```

### Structure

```
index.html                  Main page in German (one-page)
imprint.html                Legal notice in German
privacy.html                Privacy policy in German
en/index.html               Main page in English
en/imprint.html             Legal notice in English
en/privacy.html             Privacy policy in English
styles.css                  Styles, responsive layout, animations, and embedded fonts
script.js                   Interactions in German (menu, rates, gallery, form)
en/script.js                Interactions in English
assets/
  images/                   Photos and logos optimized to WebP/PNG
  docs/                     2026 equipment list in PDF
```

### Home sections

- Hero with automatic slideshow of the studio's 4 best photos (white and green cyclorama, green screen, black studio, and extra room), with indicators, pause/play, and automatic pause when off-screen, CTAs, and an "all-inclusive" card.
- Stats bar: 140 m², 50 m² of cyclorama, 2+1 spaces, 190 reviews.
- Space presentation.
- **Studio tour**: automatic slideshow with the studio's 11 photos (white and green cyclorama, black studio, grey box, extra room, styling, equipment, lounge, and the husky), with pause/play, arrows, thumbnail filmstrip, mobile swipe, and keyboard support.
- Three studios (Studio 1, Black Studio, Studio 1 + Extra Room) with prices.
- Rates panel with a **Non-commercial / Commercial** selector and extras.
- 9 advantages included in the booking.
- Clients (Coca-Cola, Nike, Zalando, Universal, ProSieben, SAT.1, ARTE, FUNK, Patreon, NØ Cosmetics, Irie Daily, Siegessäule).
- Equipment with tabs, brands, and PDF download.
- "Made in Allmost" gallery with lightbox and keyboard navigation.
- Google reviews in a carousel.
- FAQ in an accordion.
- Final CTA and contact section with a form.
- Footer with contact details and legal links.

### Form behavior

There is no backend. When a valid form is submitted, the site builds the email and opens the user's mail app with a draft addressed to `info@allmostudio.com`. It also shows an alternative link and a button to copy the request text. The data is not stored on the site.

### Notes

- The site is available in German (root) and English (`en/`), with a language selector in the header.
- The fonts (Bricolage Grotesque + DM Sans) are embedded in `styles.css`, so the website works by opening `index.html` directly without a server. It loads no cookies, analytics, or third-party resources.
- The original Allmost Studio logo is in `assets/images/allmost-logo.png` (header and footer) and `assets/images/allmost-favicon.png` (favicon), taken from the original site.
- The rest of the photos, client/brand logos, base texts, and the PDF also come from the original Allmost Studio site and are used to recreate its own website.
- Base prices are net and are kept as on the original pricing page (plus 19% VAT); if in doubt, confirm values with the studio before publishing.
- The legal details in `imprint.html`/`privacy.html` and their English versions are a summarized version; the studio should review them before going to production.

## Deutsch

Zweisprachige (Deutsch und Englisch) Modernisierung von [allmostudio.com](https://allmostudio.com/) (Berlin-Kreuzberg), umgesetzt mit **HTML, CSS und Vanilla JavaScript**, ohne Frameworks oder Abhängigkeiten.

### So wird die Website angezeigt

`index.html` im Browser öffnen (Doppelklick) oder den Ordner mit einem beliebigen statischen Server ausliefern:

```bash
python3 -m http.server 4173
# http://localhost:4173
```

### Struktur

```
index.html                  Hauptseite auf Deutsch (One-Page)
imprint.html                Impressum auf Deutsch
privacy.html                Datenschutzerklärung auf Deutsch
en/index.html               Hauptseite auf Englisch
en/imprint.html             Impressum auf Englisch
en/privacy.html             Datenschutzerklärung auf Englisch
styles.css                  Styles, responsives Layout, Animationen und eingebettete Fonts
script.js                   Interaktionen auf Deutsch (Menü, Tarife, Galerie, Formular)
en/script.js                Interaktionen auf Englisch
assets/
  images/                   Fotos und Logos, optimiert für WebP/PNG
  docs/                     Ausstattungsliste 2026 als PDF
```

### Abschnitte der Startseite

- Hero mit automatischer Slideshow der 4 besten Fotos des Studios (weißes und grünes Zyklorama, Green Screen, Black Studio und Zusatzraum), mit Indikatoren, Pause/Play, automatischer Pause außerhalb des Sichtbereichs, CTAs und einer „all-inclusive“-Karte.
- Datenleiste: 140 m², 50 m² Zyklorama, 2+1 Räume, 190 Bewertungen.
- Vorstellung der Räumlichkeiten.
- **Studio tour**: automatische Slideshow mit den 11 Fotos des Studios (weißes und grünes Zyklorama, Black Studio, Grey Box, Zusatzraum, Styling, Ausstattung, Lounge und der Husky), mit Pause/Play, Pfeilen, Thumbnail-Filmstreifen, Wischen auf dem Smartphone und Tastatursteuerung.
- Drei Studios (Studio 1, Black Studio, Studio 1 + Extra Room) mit Preisen.
- Tarif-Panel mit **Non-commercial / Commercial**-Auswahl und Extras.
- 9 in der Buchung enthaltene Vorteile.
- Kunden (Coca-Cola, Nike, Zalando, Universal, ProSieben, SAT.1, ARTE, FUNK, Patreon, NØ Cosmetics, Irie Daily, Siegessäule).
- Ausstattung mit Tabs, Marken und PDF-Download.
- Galerie „Made in Allmost“ mit Lightbox und Tastaturnavigation.
- Google-Bewertungen im Karussell.
- FAQ im Akkordeon.
- Abschließender CTA und Kontaktbereich mit Formular.
- Footer mit Kontaktdaten und rechtlichen Links.

### Verhalten des Formulars

Es gibt kein Backend. Beim Absenden eines gültigen Formulars erstellt die Website die E-Mail und öffnet die Mail-App des Nutzers mit einem Entwurf an `info@allmostudio.com`. Außerdem werden ein alternativer Link und eine Schaltfläche zum Kopieren des Anfragetexts angezeigt. Die Daten werden auf der Website nicht gespeichert.

### Hinweise

- Die Website ist auf Deutsch (Root) und Englisch (`en/`) verfügbar, mit Sprachauswahl im Header.
- Die Fonts (Bricolage Grotesque + DM Sans) sind in `styles.css` eingebettet, sodass die Website durch direktes Öffnen von `index.html` ohne Server funktioniert. Es werden keine Cookies, Analytics oder Ressourcen von Drittanbietern geladen.
- Das Original-Logo von Allmost Studio liegt in `assets/images/allmost-logo.png` (Header und Footer) und `assets/images/allmost-favicon.png` (Favicon), entnommen von der Originalwebsite.
- Die übrigen Fotos, Kunden-/Markenlogos, Basistexte und das PDF stammen ebenfalls von der Originalwebsite von Allmost Studio und werden verwendet, um die eigene Website nachzubauen.
- Die Grundpreise sind netto und werden wie auf der ursprünglichen Preisseite beibehalten (zzgl. 19 % MwSt.); im Zweifel die Werte vor der Veröffentlichung mit dem Studio bestätigen.
- Die rechtlichen Angaben in `imprint.html`/`privacy.html` und ihren englischen Versionen sind eine zusammengefasste Fassung; das Studio sollte sie vor dem Produktivstart prüfen.

## Español

Modernización bilingüe (alemán e inglés) de [allmostudio.com](https://allmostudio.com/) (Berlin-Kreuzberg), hecha con **HTML, CSS y JavaScript vanilla**, sin frameworks ni dependencias.

### Cómo verla

Abrí `index.html` en el navegador (doble clic) o serví la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 4173
# http://localhost:4173
```

### Estructura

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

### Secciones de la home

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

### Comportamiento del formulario

No hay backend. Al enviar un formulario válido, el sitio arma el email y abre la app de correo del usuario con un borrador dirigido a `info@allmostudio.com`. También muestra un enlace alternativo y un botón para copiar el texto del pedido. Los datos no se almacenan en el sitio.

### Notas

- El sitio está disponible en alemán (raíz) e inglés (`en/`), con selector de idioma en la cabecera.
- Las fuentes (Bricolage Grotesque + DM Sans) están embebidas en `styles.css`, así que la web funciona abriendo `index.html` directamente sin servidor. No carga cookies, analítica ni recursos de terceros.
- El logo original de Allmost Studio está en `assets/images/allmost-logo.png` (cabecera y footer) y `assets/images/allmost-favicon.png` (favicon), tomados del sitio original.
- El resto de las fotos, logos de clientes/marcas, textos base y el PDF también provienen del sitio original de Allmost Studio y se usan para recrear su propia web.
- Los precios base son netos y se mantienen según la página de precios original (más 19 % IVA); ante dudas, confirmar valores con el estudio antes de publicar.
- Los datos legales de `imprint.html`/`privacy.html` y sus versiones en inglés son una versión resumida; conviene que el estudio los revise antes de salir a producción.
