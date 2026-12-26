// ============================================================
// ARCHIVO COMPLETO DE MEDIOS — Manuel Vallejos
// Catalogado desde Google Drive: INVESTIGACION MANUEL 2025
// ============================================================

export type MediaItem = {
  id: string;
  type: 'photo' | 'video';
  title: string;
  category: string;
  driveId: string;
  description?: string;
};

// Helper: thumbnail URL for images
export function getThumb(driveId: string, size = 600): string {
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w${size}`;
}

// Helper: embed URL for Google Drive videos
export function getVideoEmbed(driveId: string): string {
  return `https://drive.google.com/file/d/${driveId}/preview`;
}

// Helper: direct view URL
export function getViewUrl(driveId: string): string {
  return `https://drive.google.com/file/d/${driveId}/view`;
}

// ──────────────────────────────────────────────
// FOTOS — carpeta FOTOS (raíz + VARIOS)
// ──────────────────────────────────────────────
export const PHOTOS: MediaItem[] = [
  // Fotos raíz de la carpeta FOTOS
  { id: 'p01', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1KNPH7Gf8FRdxBH3e3bqWA8u4EFdIExk0' },
  { id: 'p02', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1GJXTaX_K40p4zmLX8-XAsA_Ftsvbo4hf' },
  { id: 'p03', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1epZyg4SFTxIX4iI-NdGh24mljccWz6sJ' },
  { id: 'p04', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1ormvIO_fCf8iFoHr2sm0huC1CwH1TQ5a' },
  { id: 'p05', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1kCI_kmLMX9TMagSe1V6jK960X_bjpxUT' },
  { id: 'p06', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1JuxAZ94jE_pHQabw-2NChlMFyynAIi_c' },
  { id: 'p07', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1_BxMNf5UWqkHe4qkgqGn8sGpflMcjiGh' },
  { id: 'p08', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1eKrrv2ZNSz1nYDqSezb-3NiqD2pEGqqS' },
  { id: 'p09', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1aSd6Au8SmZubSobkPpcS3Mb3LHQQ_cLr' },
  { id: 'p10', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1ZBp0QxxKM5Fs14JPxZeRGJm2oZInhxtv' },
  { id: 'p11', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1jkVeCX4Y5BklPLS14CgBdA6Oojg2EmQ2' },
  { id: 'p12', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1qB47XnQqZmFtbZDRQxm5zhtMqwBNCK_O' },
  { id: 'p13', type: 'photo', category: 'Retratos', title: 'Manuel Vallejos', driveId: '1R_VLUUt9BKVG-YqE8Ykm6p8Ifko5l9UO' },
  { id: 'p14', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '1WIxaZMU7iQjY-MReVY0VRFpm5ch_BnOf' },
  { id: 'p15', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '1aV9gOFjlo_-Vmo7xAcVvnfOpGg2w-6mC' },
  { id: 'p16', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '1gwy9Jbt00tD9cVHGuTbcSb_3ye81zcfy' },
  { id: 'p17', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '1cNMFIawo8X7EYUg7bgwv9lT327u8CPDl' },
  { id: 'p18', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '1tLoLyEMj2bRJT2b_l46vGVCMxqLIvJhe' },
  { id: 'p19', type: 'photo', category: 'Documentos', title: 'Foto personal', driveId: '16hr6-Twm3vX8tBaAjmGqhemM5Imbon_2' },
  // Continuación de fotos (segunda página de resultados)
  { id: 'p20', type: 'photo', category: 'Archivo', title: 'Día Internacional de la Danza — Chaco', driveId: '1-xAlLkj7S3m-516tXPtGY8Ic8PX_6HJ5', description: 'Día Internacional de la Danza · Instituto de Cultura Chaco' },
  { id: 'p21', type: 'photo', category: 'Archivo', title: 'Foto personal', driveId: '12uW1GB1H3KKP4ii5pjfJQyeCZrxVWYYd' },
  // Carpeta VARIOS
  { id: 'p22', type: 'photo', category: 'Documentos', title: 'Curriculum vitae — Manuel Vallejos', driveId: '1FgI9KUlzhm8R8ebcpTEufx1nmmi87pWH', description: 'CV oficial: Steps Studio, Broadway Dance Center, Harmonic París, IUNA.' },
  { id: 'p23', type: 'photo', category: 'Documentos', title: 'IV Congreso Internacional de Danza', driveId: '1WpYYEzBoTPScIv1PoyvCUDNl3xxeW51Z', description: 'Con Laura Roatta, Adolfo Colque y referentes del jazz nacional e internacional.' },
  { id: 'p24', type: 'photo', category: 'Espectáculos', title: 'El Adagio de los Tiempos — Estela Erman / Manuel Vallejos / Adolfo Colque', driveId: '16dt9vyzb0XzzkJ92BJQ00Lq8CJMl9frg', description: 'Complejo La Plaza · Sala Pablo Picasso · Corrientes 1660' },
  { id: 'p25', type: 'photo', category: 'Archivo', title: 'Foto archivo', driveId: '1zRKGKQfwdJ3lO73RDh6E2KbDz8J-Z8jw' },
  { id: 'p26', type: 'photo', category: 'Archivo', title: 'Foto archivo', driveId: '14UEuHOyp_mMNC-mvHzb2gqKSO3dpHeYe' },
  // Certificado Sandra Mirley (en carpeta ENTREVISTAS)
  { id: 'p27', type: 'photo', category: 'Documentos', title: 'Certificado — Sandra Mirley Rodríguez', driveId: '12A-gH8vrFiGABbr7y4zWQKxHMV9Ck4Ek', description: 'Constancia firmada por Manuel Vallejos, 2007. Danao Jazz · Av. Córdoba 1342.' },
];

// ──────────────────────────────────────────────
// VIDEOS — todas las subcarpetas
// ──────────────────────────────────────────────
export const VIDEOS: MediaItem[] = [
  // BAILANDO
  {
    id: 'v01',
    type: 'video',
    category: 'Bailando',
    title: 'Manuel Vallejos bailando en ensayo',
    driveId: '1kP2g8sLdFwjA8H4iVI8o9jXPgMY-JLHX',
    description: 'Registro íntimo de Manuel en ensayo. Energía pura, precisión milimétrica.',
  },
  // CLASES Y SEMINARIOS
  {
    id: 'v02',
    type: 'video',
    category: 'Clases',
    title: 'Clase Vallejos — CIA IUNA 2008',
    driveId: '1t8Cjw2KdPo74-GyHoPATwwi4RGuE_d9N',
    description: 'Clase en el Instituto Universitario Nacional de Arte, 2008.',
  },
  {
    id: 'v03',
    type: 'video',
    category: 'Clases',
    title: 'Andrea Laura — Clase de Jazz Manuel Vallejos',
    driveId: '1sApaPgfT5Wmj7l5yxsr8GW-8Mv1g65Th',
    description: 'Registro completo de clase con Andrea Laura.',
  },
  {
    id: 'v04',
    type: 'video',
    category: 'Clases',
    title: 'Battement con Manuel Vallejos 2014',
    driveId: '1v6_pNm0qnEXADVGbKcNLWcuOtwJokt9b',
    description: 'Battement · 2014. La técnica en su máxima expresión.',
  },
  {
    id: 'v05',
    type: 'video',
    category: 'Clases',
    title: 'Secuencia de barra jazz',
    driveId: '1Otfthfq_nZztSWPCf-8crveE_k8t7_XQ',
    description: 'Secuencia de barra jazz. Material pedagógico.',
  },
  {
    id: 'v06',
    type: 'video',
    category: 'Clases',
    title: 'Clase Manuel enseñando',
    driveId: '1Qk6VxtZCJiCVwUCHXpRkqxJcC599ErwQ',
    description: 'Registro de clase completa.',
  },
  {
    id: 'v07',
    type: 'video',
    category: 'Clases',
    title: 'Convención Internacional de Danza 2016 (I)',
    driveId: '1P8jz0uiHd-aVU__YNrPqSCtKtGBMYT8S',
    description: 'Clase en Convención Internacional de Danza, 2016.',
  },
  {
    id: 'v08',
    type: 'video',
    category: 'Clases',
    title: 'Convención Internacional de Danza 2016 (II)',
    driveId: '1E7oUg2ySbjTBWHSk0dQmtRcsJrMwbatK',
    description: 'Segunda parte de la clase en la Convención Internacional, 2016.',
  },
  {
    id: 'v09',
    type: 'video',
    category: 'Clases',
    title: 'Clase complementaria',
    driveId: '1PV-JTlvBX-1C1arJMmIH-3lrbyGvswKo',
    description: 'Material de clase.',
  },
  // HOMENAJES
  {
    id: 'v10',
    type: 'video',
    category: 'Homenajes',
    title: 'Homenaje — Valentín Juárez',
    driveId: '15MMbsMm1ONachwkIXSM5qKM-AjRyEqo1',
    description: 'Homenaje a Manuel Vallejos por Valentín Juárez.',
  },
  {
    id: 'v11',
    type: 'video',
    category: 'Homenajes',
    title: 'Gracias Manuel — Homenaje de Ballet',
    driveId: '11UHNRjsgyASf5Dih-r4RRoybawyj2jkx',
    description: '"Gracias Manuel Vallejos por tu Arte… Humilde Homenaje con mi Ballet"',
  },
  // PRESENTACIONES DE ALUMNOS
  {
    id: 'v12',
    type: 'video',
    category: 'Presentaciones',
    title: 'Do it — Danza Jazz (Julio Bocca)',
    driveId: '1Y9iwR8p52cn6CqDW3JeLzFL1-OJ7dxDT',
    description: 'Do it · Danza Jazz · Manuel Vallejos · Fundación Julio Bocca.',
  },
  // VIDEOS CCC (clases grabadas en CCC 2026)
  {
    id: 'v13',
    type: 'video',
    category: 'CCC 2026',
    title: 'Plié — vista lateral',
    driveId: '1SqzpLseJK-PcBFg9XvidC3_d0pu8Kg6X',
    description: 'Registro metodológico CCC 2026 · Plié vista lateral.',
  },
  {
    id: 'v14',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 28/03/2026 (I)',
    driveId: '1eGFUBLKrjAPhiQiGiRJ3TA6NYx8nanRX',
    description: 'Encuentro CCC · 28 de marzo 2026.',
  },
  {
    id: 'v15',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 28/03/2026 (II)',
    driveId: '1yYMJ7jZCELfDRAlHhncNHS0BvYGAXKs-',
    description: 'Encuentro CCC · 28 de marzo 2026.',
  },
  {
    id: 'v16',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 28/03/2026 (III)',
    driveId: '1ltIU4B3W7grsunbFQzlAY9j7qeCBxVT8',
    description: 'Encuentro CCC · 28 de marzo 2026.',
  },
  {
    id: 'v17',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 28/03/2026 (IV)',
    driveId: '1tFEhWOphhw63IAOzijFcylDnPaEbPTMG',
    description: 'Encuentro CCC · 28 de marzo 2026.',
  },
  {
    id: 'v18',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 28/03/2026 (V)',
    driveId: '1y2lDpq9Nrx22GzBVa0_zuAKZ8v_IZC-x',
    description: 'Encuentro CCC · 28 de marzo 2026.',
  },
  {
    id: 'v19',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (I)',
    driveId: '1a1nkfbQ5m3m2YCzl80m3GoSB9bhXg1gC',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v20',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (II)',
    driveId: '16blB3WbIiuSXl6H5Do8cNINWG1Ikqo0d',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v21',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (III)',
    driveId: '1XW24TH4KzeLryuEMTa_5vZy_xLhcyus-',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v22',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (IV)',
    driveId: '1gQJuNrFHhkBHjO8QkaDSOdjGiTCCjvFE',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v23',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (V)',
    driveId: '1_50usT4BADoffRceYDb_bcZchyFmPjLZ',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v24',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (VI)',
    driveId: '1wTzf2wWM6hXsW99-tHEp7arI5w21M0cI',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v25',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (VII)',
    driveId: '13lQFIPuJHp6eccjmELl07uLG3nXLjr9V',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
  {
    id: 'v26',
    type: 'video',
    category: 'CCC 2026',
    title: 'Secuencia CCC — 11/04/2026 (VIII)',
    driveId: '1ys-MlqgvY4_CblsF4WwpHZAt3rUuO0gE',
    description: 'Encuentro CCC · 11 de abril 2026.',
  },
];

export const ALL_MEDIA: MediaItem[] = [...PHOTOS, ...VIDEOS];

export const VIDEO_CATEGORIES = [...new Set(VIDEOS.map((v) => v.category))];
export const PHOTO_CATEGORIES = [...new Set(PHOTOS.map((p) => p.category))];
export const ALL_CATEGORIES = ['Todos', ...new Set(ALL_MEDIA.map((m) => m.category))];
