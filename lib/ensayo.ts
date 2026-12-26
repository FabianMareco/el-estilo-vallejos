/** Cambiar a `true` para volver a mostrar el ensayo y sus enlaces en el sitio. */
export const ENSAYO_PUBLICO: boolean = false;

/** Mientras está oculto, la página abre solo en la vista previa de Vercel y en desarrollo. */
export const ensayoAccesible = () =>
  ENSAYO_PUBLICO || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';
