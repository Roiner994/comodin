# Comodín: ficha de Google Play (2026-12-21)

Reemplaza la ficha de Flashcardia (`flashcardia-app/PLAYSTORE_PUBLISHING_INFO.md`, que queda como respaldo congelado). Comodín es una app para **aprender inglés con tus propias palabras**; app **nueva** en Play, sin Firebase. Textos listos para pegar en Play Console.

## Identidad

- Nombre: **Comodín**. Paquete: `com.roiner.comodin` (app nueva; la de Flashcardia no llegó a publicarse).
- Categoría: Educación. Etiquetas: aprender inglés, vocabulario, pronunciación.
- Contacto de soporte: `app.comodin.ingles@gmail.com`. Sitio web: `https://comodin-app.vercel.app`.
- Primeros usuarios: la comunidad «Speak Like a Boss». No nombrarla en la ficha sin su permiso.

## Textos (es-419)

**Nombre (máx. 30):** `Comodín`

**Descripción corta (máx. 80):**
```text
Aprende inglés con tus propias palabras: captura, practica y habla con confianza
```

**Descripción completa (máx. 4000):**
```text
Comodín te ayuda a hablar inglés con confianza practicando con las palabras que de verdad te encontraste. No es un curso genérico: lo que capturas se convierte en tu mazo, y todos los ejercicios salen de ahí.

CAPTURA LO QUE TE ENCUENTRAS
• Lecturas con diccionario: toca una palabra o una frase y guárdala.
• Foto: apunta a un texto y saca las palabras que quieres aprender.
• Ver tu serie: sube los subtítulos y aprende mientras miras lo que ya te gusta.
• Escribe una palabra y la IA te da definición, pronunciación y ejemplos.
• Extensión de navegador que guarda palabras desde YouTube y otras series en tu misma cuenta.

PRACTICA CON TU MAZO
• Pronunciación: di la palabra en voz alta y la app te dice cómo te salió.
• Juegos cortos para repasar sin aburrirte.
• Repaso inteligente: las palabras que más te cuestan vuelven más seguido.
• Reto: escribe una frase con la palabra y recibe una nota del 1 al 10 con consejos.
• Dictado: escucha y escribe lo que oíste.

PENSADA PARA SESIONES CORTAS
Cinco minutos en el teléfono bastan. Tu racha, tus tarjetas de hoy y lo último que abriste están en la pantalla de inicio.

COMUNIDAD
Comparte mazos o importa los de otras personas. Puedes reportar contenido y bloquear usuarios.

TUS DATOS
Tu cuenta y tus mazos se sincronizan en todos tus dispositivos. No mostramos publicidad ni vendemos tus datos. Puedes eliminar tu cuenta cuando quieras, desde la app.

La IA puede equivocarse: revisa sus respuestas.
```


## Texts (en-US)

**Name:** `Comodín`

**Short description (max 80):**
```text
Learn English with your own words: capture, practice and speak with confidence.
```

**Full description (max 4000):**
```text
Comodín helps you speak English with confidence by practicing with the words you actually run into. It is not a generic course: what you capture becomes your deck, and every exercise comes from it.

CAPTURE WHAT YOU RUN INTO
• Reading with a dictionary: tap a word or phrase and save it.
• Photo: point at a text and pick out the words you want to learn.
• Watch your series: upload the subtitles and learn while you watch what you already like.
• Type a word and the AI gives you a definition, pronunciation and examples.
• A browser extension saves words from YouTube and other shows into the same account.

PRACTICE WITH YOUR DECK
• Pronunciation: say the word out loud and the app tells you how it went.
• Short games to review without getting bored.
• Smart review: the words you struggle with most come back more often.
• Challenge: write a sentence with the word and get a 1–10 score with tips.
• Dictation: listen and write what you heard.

BUILT FOR SHORT SESSIONS
Five minutes on your phone is enough. Your streak, today's cards and what you opened last are on the home screen.

COMMUNITY
Share decks or import other people's. You can report content and block users.

YOUR DATA
Your account and decks sync across all your devices. No ads, and we never sell your data. You can delete your account any time, from the app.

AI can make mistakes: check its answers.
```

## Declaración de seguridad de datos

Sin Firebase: ya no hay SDK de Google en la app. El ingreso con Google se hace en el navegador del sistema contra nuestra API (Better Auth); la app no recibe nada de Google salvo la sesión nuestra. **El audio sí se declara**: la voz se envía a un proveedor de IA (Groq) y al servicio de voz del sistema para convertirla en texto, aunque no se guarde.

- **Cifrado en tránsito:** sí (HTTPS).
- **Eliminación de datos:** sí. URL de borrado: `https://comodin-app.vercel.app/delete-account`. Dentro de la app: Perfil › Eliminar cuenta. Por correo: `app.comodin.ingles@gmail.com`, 7 días hábiles.
- **Política de privacidad:** `https://comodin-app.vercel.app/privacy`.
- **Datos recopilados:**
  - Información personal: correo, nombre (si entra con Google), ID de usuario.
  - Fotos: foto de perfil y fotos para sacar palabras (se envían para extraer texto; solo se guarda la que adjuntas a una tarjeta).
  - Audio: grabaciones de voz, recopiladas y procesadas por proveedores para transcribir; no se guardan salvo la que adjuntas a una tarjeta.
  - Contenido de la app: mazos, tarjetas, lecturas (y los públicos los ve cualquiera).
  - Actividad en la app: resultados de juegos y pronunciación, uso de IA.
  - **No** se recopilan: ubicación, contactos, identificadores de publicidad, datos de diagnóstico de terceros (no hay Firebase ni Crashlytics ni analítica en la app nativa).
- **Compartido con terceros** (solo para generar la respuesta): Groq, Cloudflare Workers AI, OpenRouter, Mistral, Google Gemini. En Play se marcan como «procesamiento por encargo», no «compartido».
- **Publicidad:** ninguna. **Compras:** ninguna en la primera versión.

## Otras declaraciones de Play Console

- **Contenido generado por usuarios:** sí. Tiene Reportar y Bloquear, y condiciones de uso aceptadas la primera vez que se publica.
- **IA generativa:** declarar que la app usa IA para generar definiciones, ejemplos y evaluaciones.
- **Público objetivo:** 13 años o más.
- **Permisos:** micrófono (pronunciación y escuchar la serie) y cámara (foto de texto). Los permisos de almacenamiento y de servicios en primer plano están bloqueados en `app.json`.
- **Clasificación de contenido:** cuestionario IARC; el contenido de usuarios públicos puede subir la edad.
- **Acceso de revisores:** cuenta de prueba con correo y contraseña creada para la app nueva (no repetir la contraseña aquí).

## Archivos a subir

En `~/myBrain/flashcardia/docs/play-comodin/`:
- `icono-512.png` (ícono 512×512), `grafico-destacado-1024x500.png`, `capturas/telefono-1..N.png` (teléfono, en español, de la app local con la cuenta de prueba).
- AAB firmado: `eas build -p android --profile production` (ver informe T6 para los comandos exactos). `appVersionSource: remote` lleva el número de compilación.

## Camino a producción (cuenta personal)

1. Cuenta de desarrollador (ya creada: roiner.hernandez.dev@gmail.com).
2. Prueba cerrada con 12 testers durante 14 días seguidos.
3. Solicitar acceso a producción, esperar revisión.
