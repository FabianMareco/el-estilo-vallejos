import type { Metadata } from 'next';
import { Cormorant_Garamond, Karla, Space_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-karla',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

export const metadata: Metadata = {
  title: 'Manuel Vallejos — Legado del Modern Jazz Dance',
  description:
    'Archivo patrimonial del Maestro Manuel Vallejos. Su legado metodológico del Modern Jazz Dance. Universidad Nacional de las Artes, Argentina.',
  keywords: [
    'Manuel Vallejos',
    'Modern Jazz Dance',
    'Danza Jazz Argentina',
    'UNA',
    'Legado',
    'Noemí Coelho',
  ],
  openGraph: {
    title: 'Manuel Vallejos — Legado del Modern Jazz Dance',
    description:
      'Un archivo vivo del patrimonio de la danza jazz argentina. Investigaciones en Residencia — CCC.',
    type: 'website',
  },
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
    <html lang={locale} className={`${cormorant.variable} ${karla.variable} ${spaceMono.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
