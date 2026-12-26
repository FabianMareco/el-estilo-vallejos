# El Estilo Vallejos

Sitio web patrimonial del Maestro Manuel Vallejos. Archivo académico multilingüe (ES / EN / PT) de El Estilo Vallejos y su legado en la danza jazz.

## Equipo de Investigación
- Prof. Cecilia Guterman — Dirección / UNA Jazz I–II
- Fabián Mareco — Investigación
- Malena Palet — Investigación
- Lic. Mariana Zourarakis — Investigación 2025

## Repositorio de Material
Google Drive: https://drive.google.com/drive/folders/1REOWH0cnxm5KeHLqJTQDDuaGargEM65N

---

## Instalación

### Requisitos
- Node.js 20.9+
- npm o yarn

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo de entorno (opcional - para APIs futuras)
cp .env.example .env.local

# 3. Correr en desarrollo
npm run dev
```

Abrir http://localhost:3000

### Build para producción

```bash
npm run build
npm start
```

---

## Deploy en Vercel (recomendado)

1. Subir este repositorio a GitHub
2. Ir a https://vercel.com/new
3. Importar el repositorio
4. Deploy automático ✓

---

## Estructura del Proyecto

```
app/
  [locale]/
    page.tsx          — Portada
    maestro/          — Datos con sus fuentes, biografía y linaje
    lenguaje/         — Características del estilo y la clase
    archivo/          — Catálogo y ficha de cada pieza
    transmision/      — Testimonios, cátedras, workshop y seminarios
    investigacion/    — Pregunta, objetivos y documentos
    ensayo/           — Ensayo filosófico (oculto; se activa en lib/ensayo.ts)
    fondo/            — Remeras y contacto del Fondo
    dashboard/        — Panel anterior, sin enlaces desde el sitio
    layout.tsx        — Fuentes, idiomas y títulos
    globals.css       — Base común
    estilo.css        — Diseño del sitio (ver DESIGN.md)

components/sitio/     — Cabecera, pie, catálogo, datos y formularios

navegacion.ts         — Enlaces que respetan el idioma

lib/
  archivo.ts          — Piezas del archivo y sus fichas
  drive.ts            — IDs de archivos de Google Drive
  seminarios.ts       — Contenido de los seminarios
  remeras.ts          — Modelos y talles

messages/
  es.json             — Español
  en.json             — English
  pt.json             — Português
```

---

## Idiomas

El sitio es multilingüe con soporte para:
- 🇦🇷 Español (por defecto)
- 🇺🇸 English (/en)
- 🇧🇷 Português (/pt)

---

## Secciones del Sitio

La estructura está arriba. `/galeria` lleva ahora a `/archivo`. Las reglas de contenido están en `SOURCES.md`.

---

## Tecnologías

- **Next.js 16** — App Router
- **next-intl** — Internacionalización (ES/EN/PT)
- **Tailwind CSS** — Estilos
- **Google Fonts** — Cormorant Garamond + Karla + Space Mono
- **Google Drive API** — Imágenes y documentos via thumbnails públicos

---

## Ampliar el Sitio

Para agregar nuevas entrevistas, fotos o documentos:
1. Subir el archivo a la carpeta correspondiente en Google Drive
2. Copiar el file ID (parte de la URL del archivo)
3. Agregarlo en `lib/drive.ts`
4. Referenciarlo en el componente correspondiente

---

## Licencia

Proyecto de investigación académica y preservación cultural. 
Centro Cultural de la Cooperación / Universidad Nacional de las Artes.
Buenos Aires, Argentina. 2025–2026.
