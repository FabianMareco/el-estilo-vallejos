import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Remeras, seminarios y contacto | El Estilo Vallejos',
  description: 'Remeras del Fondo Legado Vallejos, seminarios, formación online y contacto con el equipo.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
