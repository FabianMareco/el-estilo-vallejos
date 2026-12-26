import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Después de la orgía y el Método Vallejos — Análisis filosófico',
  description: 'Análisis filosófico comparado: Jean Baudrillard y el legado metodológico del Modern Jazz Dance de Manuel Vallejos.',
};

export default function EnsayoPage() {
  return (
    <div className="min-h-screen bg-[#1A1612]">

      {/* Header */}
      <div className="border-b border-[#F5F0E8]/5 py-5 sticky top-0 bg-[#1A1612]/95 backdrop-blur-md z-40">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/40 hover:text-[#D4A017] transition-colors">
            <ArrowLeft size={11} />
            Inicio
          </Link>
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#D4A017]/50">
            Investigación · Análisis filosófico
          </span>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-20">

        {/* Eyebrow */}
        <div className="mb-10">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/60 mb-2">
            Proyecto "Método Vallejos: su legado metodológico del Modern Jazz Dance"
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F5F0E8]/25">
            CCC / Universidad Nacional de las Artes · Buenos Aires, 2025–2026
          </p>
        </div>

        {/* Title */}
        <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light text-[#F5F0E8] leading-tight mb-6">
          Después de la orgía<br />
          <span className="italic text-[#D4A017]">y antes del cuerpo</span>
        </h1>

        <p className="font-display text-xl italic text-[#F5F0E8]/50 leading-relaxed mb-12 border-l-2 border-[#D4A017]/30 pl-6">
          Baudrillard, el simulacro y la resistencia<br />de la técnica Vallejos
        </p>

        <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-16" />

        {/* Body */}
        <div className="prose-vallejos space-y-12">

          {/* Section I */}
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70 mb-4">
              I. El diagnóstico baudrillardiano: todo ha sido liberado
            </h2>
            <div className="space-y-5">
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                En <em className="text-[#F5F0E8]/80">La transparencia del mal</em> (1990), Jean Baudrillard abre con una proposición que resuena con violencia en el campo de las artes del cuerpo: <em>"Después de la orgía, ¿qué queda?"</em> La "orgía" a la que refiere no es sexual sino epistémica: la liberación simultánea de la política, el arte, el deseo, la producción, la sexualidad, todo el campo de lo representable. Baudrillard sostiene que la modernidad consistió en esa explosión de liberaciones encadenadas. Pero una vez que todo fue liberado, lo que reste no es libertad sino su simulacro: la reproducción infinita de los signos de la liberación, vaciados ya de su fuerza inaugural.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                En el dominio del arte y el cuerpo, esto se traduce en lo que Baudrillard llama <em>transestética</em>: el estado en que todo puede ser arte, todo puede ser bello, todo puede ser cuerpo expresivo —y precisamente por eso nada lo es con la intensidad que importa. La proliferación de técnicas, estilos y corporalidades en la danza contemporánea podría leerse, desde esta óptica, como el síntoma de esa saturación: cuando todo vale como danza, cuando cualquier movimiento puede ser consagrado como expresión, el cuerpo mismo pierde su materialidad en beneficio de su imagen.
              </p>
            </div>
          </div>

          {/* Pull quote I */}
          <blockquote className="relative border-l-4 border-[#D4A017] pl-8 py-2 my-10">
            <span className="font-display text-5xl text-[#D4A017]/15 absolute -top-3 left-3">"</span>
            <p className="font-display text-xl italic text-[#F5F0E8]/75 leading-relaxed">
              Cuando todo vale como danza, el cuerpo pierde su materialidad en beneficio de su imagen.
            </p>
            <cite className="font-mono text-[10px] tracking-widest uppercase text-[#D4A017]/50 block mt-3 not-italic">
              — Lectura baudrillardiana de la transestética en la danza
            </cite>
          </blockquote>

          {/* Section II */}
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70 mb-4">
              II. La técnica como resistencia: el cuerpo real contra el hiperreal
            </h2>
            <div className="space-y-5">
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Aquí es donde la técnica de Manuel Vallejos emerge no simplemente como pedagogía, sino como posición filosófica, aunque nunca haya sido enunciada en esos términos. Vallejos, cuya formación pasó por Noemí Coelho, Paul Steffens y la herencia directa de Matt Mattox —discípulo de Jack Cole—, desarrolló un sistema que insiste con radicalidad en la irreductibilidad del cuerpo real frente a cualquier representación de él.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                El concepto central de su metodología —el <em className="text-[#F0C842]">tono alto</em>, la exigencia de <em>"poner el cuerpo"</em>, la precisión milimétrica en los recorridos del espacio— no es simplemente una exigencia técnica. Es, en términos filosóficos, una afirmación ontológica: <em>el cuerpo no puede ser simulado</em>. No se puede fingir un battement limpio. No se puede representar la fluidez de una transición entre pasos complejos si el cuerpo no la ha incorporado como memoria muscular. En el jazz del Método Vallejos, el cuerpo debe <em>ser</em> lo que hace; la brecha entre signo y referente que Baudrillard diagnostica como constitutiva del hiperreal queda clausurada por la exigencia técnica misma.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Matt Mattox, precursor directo del linaje en que Vallejos se inscribe, formuló esto con exactitud cuando describió el origen de su técnica: <em>"Fui a casa, dibujé una línea en un papel en blanco. El cuerpo es una línea recta y podés hacer todo con él."</em> Esta imagen —el cuerpo como línea, como realidad geométrica antes que como representación— es exactamente la inversión del programa baudrillardiano. Donde Baudrillard ve el colapso de lo real en el mapa que lo precede, Mattox y Vallejos proponen el cuerpo como aquello que ningún mapa puede preceder.
              </p>
            </div>
          </div>

          {/* Section III */}
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70 mb-4">
              III. La clase como acontecimiento: presencia contra reproducción
            </h2>
            <div className="space-y-5">
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Baudrillard lamenta la muerte del acontecimiento en la era de su reproductibilidad total. La imagen, la pantalla, el archivo digital devoran la singularidad del momento. Este es precisamente el punto de mayor tensión con el Método Vallejos, y también, paradójicamente, su mayor urgencia contemporánea.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                La cátedra de Técnica de Jazz en la UNA, tal como Vallejos la concibió y como Cecilia Guterman y Cleria Zangari la continúan, es por estructura irreproducible. Nace y muere cada cuatrimestre. Sus investigadoras lo formulan con precisión: <em>"su técnica exigente nace y muere cada cuatrimestre."</em> Esta temporalidad no es una limitación sino una condición de posibilidad. La técnica no puede ser descargada, no puede ser consumida como contenido: debe ser vivida en el cuerpo, frente a un docente que mira, corrige, exige.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Cleria Zangari lo testimonia con exactitud al recordar que Vallejos observaba con una <em>"mirada aguda de las corporalidades"</em> donde <em>"no se le escapaba nada."</em> Esa mirada —presente, irreemplazable, imposible de archivar— es exactamente lo que resiste a la lógica de la reproducción hiperreal.
              </p>
            </div>
          </div>

          {/* Pull quote II */}
          <blockquote className="relative border-l-4 border-[#D4A017] pl-8 py-2 my-10">
            <span className="font-display text-5xl text-[#D4A017]/15 absolute -top-3 left-3">"</span>
            <p className="font-display text-xl italic text-[#F5F0E8]/75 leading-relaxed">
              Se puede oír, sentir y ver, pero es muy difícil de definir.
            </p>
            <cite className="font-mono text-[10px] tracking-widest uppercase text-[#D4A017]/50 block mt-3 not-italic">
              — Manuel Vallejos, sobre la danza jazz
            </cite>
          </blockquote>

          {/* Section IV */}
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70 mb-4">
              IV. La imagen de Baudrillard y el no-saber de Vallejos
            </h2>
            <div className="space-y-5">
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Existe una cita que circula entre quienes aprendieron con Vallejos y que condensa todo: <em>"Se puede oír, sentir y ver, pero es muy difícil de definir."</em> Vallejos la aplicaba a la danza jazz en general, pero al hacerla suya la convertía también en la descripción de su propia pedagogía.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Baudrillard diagnostica el mundo contemporáneo como aquel en que todo puede ser definido, clasificado, reproducido, simulado. La respuesta del Método Vallejos —si se la lee como respuesta filosófica implícita— es que hay una zona del cuerpo que se sustrae a la definición no por vaguedad sino por exceso de real. El <em className="text-[#F0C842]">tono alto</em> no es un concepto: es una experiencia que se tiene o no se tiene, que el cuerpo hace o no hace, que el maestro percibe o no percibe en el instante en que el bailarín ejecuta.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Esta resistencia a la definición no es anti-intelectualismo. Es, en rigor, lo opuesto: la afirmación de que hay una forma de conocimiento —el conocimiento del cuerpo en movimiento, bajo la presión de la técnica y la mirada del maestro— que no puede ser sustituida por ninguna de sus representaciones. En la terminología filosófica contemporánea: es conocimiento de segundo orden, saber que no sabe que sabe, encarnado en la carne antes que depositado en el concepto.
              </p>
            </div>
          </div>

          {/* Section V */}
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70 mb-4">
              V. Conclusión provisional: el legado como contra-orgía
            </h2>
            <div className="space-y-5">
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Si Baudrillard tiene razón, si estamos después de la orgía de las liberaciones, entonces el Método Vallejos es, en sentido estricto, un gesto anacrónico. Y esa es exactamente su potencia.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                Insistir, en el siglo XXI, en que el cuerpo debe <em>trabajar</em>, en que la técnica no es un obstáculo a la expresión sino su condición de posibilidad, en que la clase —el encuentro físico, presente, irrepetible entre un maestro y sus alumnos— es el único lugar donde algo verdaderamente ocurre: todo esto equivale a afirmar que no estamos del todo después de la orgía. Que hay algo que la simulación no puede disolver.
              </p>
              <p className="font-body text-base text-[#F5F0E8]/65 leading-[1.9]">
                El legado de Manuel Vallejos no es, entonces, simplemente la conservación de unas secuencias técnicas. Es la afirmación —transmitida de cuerpo a cuerpo, de cuatrimestre en cuatrimestre, de Coelho a Vallejos y de Vallejos a Guterman y Zangari— de que el cuerpo real, bajo la presión del rigor y la pasión, sigue siendo el lugar donde la experiencia resiste al simulacro.
              </p>
            </div>
          </div>

          {/* Final quote */}
          <div className="relative py-16 text-center">
            <div className="absolute inset-0 flex items-center justify-center opacity-5">
              <span className="font-display text-[12rem] text-[#D4A017] leading-none">MV</span>
            </div>
            <div className="relative z-10">
              <p className="font-display text-2xl italic text-[#F5F0E8]/80 leading-relaxed mb-4 max-w-2xl mx-auto">
                "Poner el cuerpo" es la forma más concreta de decir: todavía hay algo aquí. Todavía hay algo que no puede ser representado. Todavía hay algo que arder.
              </p>
              <div className="w-10 h-px bg-[#D4A017]/50 mx-auto mt-6" />
            </div>
          </div>

          {/* Sources */}
          <div className="border-t border-[#F5F0E8]/8 pt-8">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/50 mb-4">
              Fuentes
            </p>
            <ul className="space-y-2">
              {[
                'Jean Baudrillard, La transparencia del mal (1990)',
                'Entrevistas recopiladas en el proyecto "Método Vallejos: su legado metodológico" (CCC / UNA, 2025–2026)',
                'Apuntes personales de Manuel Vallejos',
                'Testimonios de Cecilia Guterman, Cleria Zangari, Valerio Cesio, Laura Roatta, Noemí Coelho',
                'Matt Mattox, entrevista en Dance Magazine (1999)',
              ].map((src, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono text-[9px] text-[#D4A017]/40 mt-0.5 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-body text-xs text-[#F5F0E8]/40 leading-relaxed">{src}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </article>

    </div>
  );
}
