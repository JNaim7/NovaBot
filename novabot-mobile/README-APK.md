# NovaBot Mobile — PWA Lista para APK

Esta es la versión móvil del chatbot NovaBot, completamente standalone (sin backend Python). Todas las respuestas viven dentro del JavaScript, así que funciona 100% offline en el celular.

## Estructura del proyecto

```
novabot-mobile/
├── index.html              ← Página principal (PWA)
├── styles.css              ← Estilos responsive móvil
├── app.js                  ← Lógica del chatbot
├── novabot-data.js         ← Banco de respuestas standalone
├── service-worker.js       ← Cache offline
├── manifest.json           ← Configuración PWA
├── lobo-istii.jpg          ← Avatar del Lobo ISTII
├── buap-logo.png           ← Logo BUAP
└── icons/                  ← Íconos en todos los tamaños
    ├── icon-72.png, icon-96.png, icon-128.png...
    └── maskable-192.png, maskable-512.png
```

## Cómo generar el APK con PWA Builder

PWA Builder de Microsoft (gratis) toma una PWA hospedada en una URL pública y genera un APK firmado. Pasos:

### Paso 1 — Hospedar la PWA en una URL pública

Necesitas una URL HTTPS pública. La opción más rápida y gratuita es **Netlify Drop**:

1. Ve a https://app.netlify.com/drop
2. Arrastra TODA la carpeta `novabot-mobile/` al recuadro
3. Netlify te dará una URL pública tipo `https://xxxx.netlify.app`

Alternativas: **Vercel**, **GitHub Pages**, **Cloudflare Pages**.

### Paso 2 — Generar el APK en PWA Builder

1. Ve a https://www.pwabuilder.com/
2. Pega tu URL de Netlify en el campo grande
3. Haz clic en **Start**
4. PWA Builder analizará tu PWA y dará un puntaje (debería ser alto porque ya incluye manifest, service worker e íconos)
5. Haz clic en **Package for stores**
6. Selecciona **Android**
7. Configura:
   - Package ID: `mx.buap.istii.novabot`
   - App name: `NovaBot`
   - Launcher name: `NovaBot`
   - Display mode: `standalone`
8. Haz clic en **Download**

PWA Builder descarga un ZIP con dos archivos importantes:
- `novabot.apk` (versión sin firmar, lista para instalar en pruebas)
- `novabot.aab` (versión firmada para Play Store, requiere keystore)

### Paso 3 — Instalar el APK en tu celular

1. Conecta tu celular Android al cable USB de la computadora
2. Copia el archivo `novabot.apk` al celular
3. En el celular, abre el archivo desde Mi Archivos / Files
4. Acepta el permiso "Instalar apps de fuentes desconocidas" cuando lo pida
5. Toca Instalar

Para distribuirlo a otras personas, simplemente comparte el archivo .apk por WhatsApp, Drive, etc.

## Probar la PWA antes de generar APK

Puedes probar la versión PWA directamente en el navegador Chrome del celular:

1. Abre la URL de Netlify en Chrome del celular
2. Chrome te ofrecerá "Instalar app" en el menú de tres puntos
3. Acepta y aparecerá en tu escritorio como app

Esto es útil para verificar que todo funciona antes de generar el APK.

## Notas importantes

**Micrófono:** El reconocimiento de voz Web Speech API funciona dentro de PWA y APK siempre que el celular tenga conexión a internet activa (Chrome envía el audio a Google para transcribir). Sin internet el micrófono no transcribirá.

**Altavoz TTS:** Funciona 100% offline, usa el motor de síntesis de voz nativo del celular.

**Respuestas del chatbot:** Funcionan 100% offline, viven en `novabot-data.js`.

**Permisos del APK:** Cuando se instale el APK, Android pedirá permiso de micrófono solo la primera vez que el usuario presione el botón del micrófono.
