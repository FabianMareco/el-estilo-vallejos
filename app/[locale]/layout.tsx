import type { Metadata, Viewport } from 'next';
import { Archivo, Manuale } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n';
import './globals.css';
import './estilo.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });
const manuale = Manuale({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-manuale' });

export const metadata: Metadata = {
  title: {
    default: 'El Estilo Vallejos — Archivo de Manuel Vallejos y la danza jazz argentina',
    template: '%s | El Estilo Vallejos',
  },
  description:
    'Archivo del Estilo Vallejos: el legado del Maestro Manuel Vallejos en la danza jazz argentina. Universidad Nacional de las Artes, Argentina.',
  keywords: [
    'El Estilo Vallejos',
    'Manuel Vallejos',
    'Modern Jazz Dance',
    'Danza Jazz Argentina',
    'UNA',
    'Legado',
    'Noemí Coelho',
  ],
  openGraph: {
    title: 'El Estilo Vallejos — Archivo de Manuel Vallejos y la danza jazz argentina',
    description:
      'Un archivo vivo del patrimonio de la danza jazz argentina. Investigaciones en Residencia — CCC.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#070504',
  colorScheme: 'dark',
};

const SKIP: Record<string, string> = {
  es: 'Ir al contenido',
  en: 'Skip to content',
  pt: 'Ir para o conteúdo',
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${archivo.variable} ${manuale.variable}`}>
      <body>
        <a href="#contenido" className="skip-link">{SKIP[locale]}</a>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
