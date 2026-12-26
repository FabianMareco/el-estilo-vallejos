export const INSTRUCTORS = [
  {
    id: 'guterman',
    name: 'Cecilia Guterman',
    role: 'Directora pedagógica',
    title: 'Docente titular UNA Jazz I y II · Discípula directa de Manuel Vallejos',
    bio: 'Formada directamente por Manuel Vallejos desde 1996 — nunca más se fue de su clase. Manuel mismo la convocó como adjunta de su cátedra en el IUNA y luego la impulsó a crear su propio espacio: "Vos tenés que tener tu propio vuelo." Hace más de 22 años pertenece al Departamento de Artes del Movimiento de la UNA, donde sostiene y transmite los lineamientos puros de la técnica Vallejos con la misma pasión del primer día.',
  },
  {
    id: 'palet',
    name: 'Malena Palet',
    role: 'Docente · Investigadora',
    title: 'Alumna técnica Vallejos · Co-investigadora del legado · UNA',
    bio: 'Formada en los lineamientos del Maestro Vallejos a través de la cátedra Guterman. Co-investigadora principal del proyecto "Manuel Vallejos: su legado metodológico del Modern Jazz Dance" (CCC, 2025–2026). Su trabajo cotidiano es preservar, sistematizar y transmitir la estructura técnica de Vallejos con el rigor y la pasión que él inculcó.',
  },
  {
    id: 'mareco',
    name: 'Fabián Mareco',
    role: 'Docente · Investigador',
    title: 'Alumno técnica Vallejos · Co-investigador del legado · UNA',
    bio: 'Formado en la técnica Vallejos, co-investigador del proyecto de preservación del legado en el Centro Cultural de la Cooperación. Su práctica docente está profundamente marcada por los conceptos de tono, transición, precisión y musicalidad que definen el estilo único del Maestro Manuel Vallejos.',
  },
];

export const MODALITIES = [
  {
    id: 'intensivo',
    title: 'Seminario Intensivo',
    duration: '2 días · 8–10 hs',
    participants: '15–30 personas',
    level: 'Intermedio / Avanzado',
    description:
      'Inmersión profunda en el Estilo Vallejos. Se trabajan las 8 características técnicas, estructura completa de clase Jazz I y II, uso pedagógico de la música y la dinámica de tono alto.',
    includes: [
      'Clase técnica completa: barra + centro + combinaciones',
      'Workshop sobre los lineamientos del Modern Jazz Dance',
      'Material pedagógico digital exclusivo',
      'Certificado de participación avalado por la UNA',
    ],
    ideal: 'Bailarines y docentes de danza con base técnica',
  },
  {
    id: 'workshop',
    title: 'Workshop de un día',
    duration: '1 día · 4–5 hs',
    participants: '20–40 personas',
    level: 'Intermedio / Avanzado',
    description:
      'Aproximación a las secuencias técnicas características del Maestro Vallejos: battement, plie, rond de jambe, grand battement y combinaciones de centro con énfasis en transiciones y tono.',
    includes: [
      'Clase técnica con secuencias originales',
      'Introducción a los conceptos pedagógicos',
      'Material de referencia digital',
    ],
    ideal: 'Bailarines con base técnica en danza jazz o clásica',
  },
  {
    id: 'docentes',
    title: 'Formación para Docentes',
    duration: '3 días · 12–15 hs',
    participants: '10–20 personas',
    level: 'Profesores de danza',
    description:
      'Programa específico para maestros de danza que quieren incorporar el Estilo Vallejos en sus clases. Se trabaja la progresión Jazz I y II, la música como herramienta pedagógica y la transmisión del "tono" característico.',
    includes: [
      'Clase técnica completa Jazz I y II',
      'Análisis pedagógico de cada secuencia',
      'Estrategias de corrección y observación',
      'Progresión metodológica completa',
      'Certificado de formación docente',
      'Seguimiento post-seminario',
    ],
    ideal: 'Profesores y maestros de danza jazz',
  },
  {
    id: 'charla',
    title: 'Charla + Muestra en vivo',
    duration: '2–3 hs',
    participants: 'Sin límite',
    level: 'Abierto a todos',
    description:
      'Presentación del proyecto de investigación con muestra en vivo de secuencias técnicas. Ideal para instituciones educativas, teatros y centros culturales que quieran acercar el legado a su comunidad.',
    includes: [
      'Presentación audiovisual del legado Vallejos',
      'Demostración de secuencias técnicas en vivo',
      'Espacio de preguntas y diálogo abierto',
    ],
    ideal: 'Comunidad artística y cultural en general',
  },
];

export const ARGENTINA_REGIONS = [
  'AMBA (Gran Buenos Aires)',
  'Ciudad de Buenos Aires',
  'Interior Buenos Aires',
  'Córdoba',
  'Rosario / Santa Fe',
  'Mendoza',
  'Tucumán',
  'Salta / Jujuy',
  'Chaco / Resistencia',
  'Formosa',
  'Entre Ríos / Corrientes',
  'Patagonia (Neuquén, Bariloche...)',
  'Otra provincia',
];

export const INTERNATIONAL = [
  { region: 'América Latina', countries: 'Uruguay, Chile, Paraguay, Bolivia, Brasil, Perú, Colombia, México y más' },
  { region: 'Europa', countries: 'España, Francia, Italia, Alemania, Países Bajos, Finlandia, Suecia' },
  { region: 'América del Norte', countries: 'Estados Unidos, Canadá' },
  { region: 'Otros destinos', countries: 'Consultar disponibilidad según agenda' },
];

export const PILLARS = [
  { label: 'Técnica pura', text: 'Las secuencias que Vallejos trabajaba en la UNA. No una interpretación: los lineamientos originales.' },
  { label: 'Linaje directo', text: 'Cecilia Guterman fue adjunta de cátedra con Manuel. El conocimiento no pasa por terceros.' },
  { label: 'Investigación viva', text: 'Nutrido por el proyecto en curso (CCC 2025–2026) con material inédito y sistematizado.' },
  { label: 'Rigor con pasión', text: 'El mismo espíritu que él inculcaba: exigencia, tono alto, cada clase como un escenario.' },
];
