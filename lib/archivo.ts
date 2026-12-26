import { PHOTOS, VIDEOS, type MediaItem } from './gallery-data';

export type Tipo = 'foto' | 'afiche' | 'documento' | 'video' | 'ccc';

export type Pieza = {
  id: string;
  tipo: Tipo;
  titulo: string;
  tema?: string;
  descripcion?: string;
  driveId?: string;
  /** Solo las imágenes con uso ya público en el sitio. El resto espera permisos. */
  imagen?: string;
  /** Fotografías con título genérico: falta identificarlas. */
  sinCatalogar?: boolean;
  personas?: string;
  fecha?: string;
  lugar?: string;
  otros?: [string, string][];
  pista?: string;
};

const GENERICOS = ['Manuel Vallejos', 'Foto personal', 'Foto archivo'];

// Datos leídos en las propias piezas. Lo que no figura acá se muestra como «Sin datos».
const FICHAS: Record<string, Partial<Pieza>> = {
  p23: {
    tipo: 'documento',
    personas: 'Manuel Vallejos, Noemí Coelho, Adolfo Colque y otros docentes',
    fecha: '11, 12, 13 y 14 de octubre. El año no figura.',
  },
  p24: {
    tipo: 'afiche',
    titulo: 'El Adagio de los Tiempos',
    personas: 'Estela Erman, Manuel Vallejos, Adolfo Colque',
    fecha: 'Domingos 4, 11, 18 y 25 de octubre. El año no figura.',
    lugar: 'Complejo La Plaza, Sala Pablo Picasso, Av. Corrientes 1660',
    descripcion: 'Afiche de un espectáculo que se presenta como “coreográfico de la nueva era”.',
    otros: [['Música original', 'Mario Cabuche y Daniel Fumega']],
    pista:
      'El 4 de octubre cayó domingo en 1981, 1987, 1992 y 1998, entre otros años. Es una pista del equipo, no una fecha confirmada.',
  },
};

const aPieza = (m: MediaItem): Pieza => ({
  id: m.id,
  tipo: m.type === 'photo' ? 'foto' : m.category === 'CCC 2026' ? 'ccc' : 'video',
  titulo: m.title,
  tema: m.category,
  descripcion: m.description,
  driveId: m.driveId,
  sinCatalogar: m.type === 'photo' && GENERICOS.includes(m.title),
  ...FICHAS[m.id],
});

export const ESCENA: Pieza = {
  id: 'escena',
  tipo: 'foto',
  titulo: 'Manuel Vallejos en escena',
  personas: 'Manuel Vallejos',
  imagen: '/manuel-iconic.png',
};

export const PIEZAS: Pieza[] = [ESCENA, ...PHOTOS.map(aPieza), ...VIDEOS.map(aPieza)];

export const buscarPieza = (id: string) => PIEZAS.find((p) => p.id === id);

export const SIN_CATALOGAR = PIEZAS.filter((p) => p.sinCatalogar);
