import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

type Clave = 'maestro' | 'lenguaje' | 'archivo' | 'transmision' | 'investigacion';

/** Título y descripción propios para cada página, en su idioma. */
export const metadatos =
  (clave: Clave) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'sitio' });
    return { title: t(`nav.${clave}`), description: t(`portada.c.${clave}`) };
  };
