export type EstadoClave = 'doc' | 'tes' | 'ver' | 'int';

/** El estado se distingue por palabra y forma, no solo por color. */
export default function Estado({ clave, children }: { clave: EstadoClave; children: React.ReactNode }) {
  return <span className={`estado ${clave}`}>{children}</span>;
}
