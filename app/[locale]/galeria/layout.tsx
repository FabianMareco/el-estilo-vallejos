import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Galería: fotos y videos de Manuel Vallejos | El Estilo Vallejos',
  description: 'Fotografías y videos del archivo de El Estilo Vallejos.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
