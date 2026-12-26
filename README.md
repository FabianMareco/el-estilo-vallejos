# Manuel Vallejos — Legado del Modern Jazz Dance

Sitio web patrimonial del Maestro Manuel Vallejos. Archivo académico multilingüe (ES / EN / PT) del legado metodológico del Modern Jazz Dance.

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
    page.tsx          — Página principal
    layout.tsx        — Layout con fuentes y i18n
    globals.css       — Sistema de diseño

components/
  Navigation.tsx      — Navegación con cambio de idioma
  HeroSection.tsx     — Portada principal
  BiographySection.tsx — Biografía y línea de tiempo
  TechniqueSection.tsx — Características de la técnica
  InterviewsSection.tsx — Testimonios y entrevistas
  ResearchSection.tsx  — Investigación académica
  GallerySection.tsx   — Galería fotográfica (desde Drive)
  LegacySection.tsx    — Sección de cierre / legado
  Footer.tsx           — Pie de página

lib/
  drive.ts            — IDs de archivos de Google Drive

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

1. **Hero** — Presentación del Maestro con estadísticas
2. **Biografía** — Orígenes, formación, carrera internacional, linaje técnico, línea de tiempo
3. **Técnica** — 8 características del jazz de Manuel, estructura de clase, citas de sus cuadernos
4. **Testimonios** — Galería interactiva de 6 voces destacadas + acceso a 47+ entrevistas
5. **Investigación** — Documentos del CCC, pregunta madre, objetivos, archivos en Drive
6. **Galería** — Fotografías con lightbox, conectadas directamente a Google Drive
7. **Legado** — Cierre poético con cita de sus cuadernos personales
8. **Footer** — Equipo investigador, links al Drive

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
