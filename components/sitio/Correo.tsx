'use client';
import { useState } from 'react';

const DESTINO = 'ceciliaguterman@gmail.com';

/** Abre el programa de correo con el mensaje listo y avisa que falta enviarlo. */
export function useCorreo() {
  const [preparado, setPreparado] = useState(false);
  const preparar = (asunto: string, cuerpo: string) => {
    window.location.href = `mailto:${DESTINO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setPreparado(true);
  };
  return { preparado, preparar, volver: () => setPreparado(false) };
}

export function FaltaUnPaso({ volver }: { volver: () => void }) {
  return (
    <div className="falta" role="status">
      <h3>Falta un paso</h3>
      <p>
        La consulta todavía no salió: abrimos tu programa de correo con el mensaje listo para que lo envíes desde
        ahí. Si no se abrió, escribinos a {DESTINO}.
      </p>
      <button type="button" className="btn linea" onClick={volver}>Volver al formulario</button>
    </div>
  );
}
