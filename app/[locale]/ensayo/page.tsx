import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import Pagina from '@/components/sitio/Pagina';
import { ensayoAccesible } from '@/lib/ensayo';
import { Link } from '@/navegacion';

export function generateMetadata(): Metadata {
  if (!ensayoAccesible()) return {};
  return {
    title: 'Después de la orgía y el Estilo Vallejos',
    description: 'Análisis filosófico comparado: Jean Baudrillard y el legado de Manuel Vallejos en la danza jazz.',
  };
}

const FUENTES = [
  'Jean Baudrillard, La transparencia del mal (1990)',
  'Entrevistas recopiladas en el proyecto "Manuel Vallejos: su legado metodológico" (CCC / UNA, 2025–2026)',
  'Apuntes personales de Manuel Vallejos',
  'Testimonios de Cecilia Guterman, Cleria Zangari, Valerio Cesio, Laura Roatta, Noemí Coelho',
  'Matt Mattox, entrevista en Dance Magazine (1999)',
];

export default async function EnsayoPage() {
  await connection();
  if (!ensayoAccesible()) notFound();

  return (
    <Pagina parcial>
      <article className="ensayo" lang="es">
        <header className="telon">
          <Link href="/investigacion" className="enlace s">Investigación y Publicaciones</Link>
          <h1>Después de la orgía y antes del cuerpo</h1>
          <p className="grande">Baudrillard, el simulacro y la resistencia de la técnica Vallejos</p>
          <p className="s">
            Proyecto "Manuel Vallejos: su legado metodológico del Modern Jazz Dance". CCC / Universidad Nacional de las
            Artes, Buenos Aires, 2025–2026
          </p>
        </header>
        <div className="papel">
          <h2>I. El diagnóstico baudrillardiano: todo ha sido liberado</h2>
          <p>En <em>La transparencia del mal</em> (1990), Jean Baudrillard abre con una proposición que resuena con violencia en el campo de las artes del cuerpo: <em>"Después de la orgía, ¿qué queda?"</em> La "orgía" a la que refiere no es sexual sino epistémica: la liberación simultánea de la política, el arte, el deseo, la producción, la sexualidad, todo el campo de lo representable. Baudrillard sostiene que la modernidad consistió en esa explosión de liberaciones encadenadas. Pero una vez que todo fue liberado, lo que reste no es libertad sino su simulacro: la reproducción infinita de los signos de la liberación, vaciados ya de su fuerza inaugural.</p>
          <p>En el dominio del arte y el cuerpo, esto se traduce en lo que Baudrillard llama <em>transestética</em>: el estado en que todo puede ser arte, todo puede ser bello, todo puede ser cuerpo expresivo —y precisamente por eso nada lo es con la intensidad que importa. La proliferación de técnicas, estilos y corporalidades en la danza contemporánea podría leerse, desde esta óptica, como el síntoma de esa saturación: cuando todo vale como danza, cuando cualquier movimiento puede ser consagrado como expresión, el cuerpo mismo pierde su materialidad en beneficio de su imagen.</p>
          <blockquote>
          <p>Cuando todo vale como danza, el cuerpo pierde su materialidad en beneficio de su imagen.</p>
          <cite className="s">— Lectura baudrillardiana de la transestética en la danza</cite>
          </blockquote>
          <h2>II. La técnica como resistencia: el cuerpo real contra el hiperreal</h2>
          <p>Aquí es donde la técnica de Manuel Vallejos emerge no simplemente como pedagogía, sino como posición filosófica, aunque nunca haya sido enunciada en esos términos. Vallejos, cuya formación pasó por Noemí Coelho, Paul Steffens y la herencia directa de Matt Mattox —discípulo de Jack Cole—, desarrolló un sistema que insiste con radicalidad en la irreductibilidad del cuerpo real frente a cualquier representación de él.</p>
          <p>El concepto central de su enseñanza —el <em>tono alto</em>, la exigencia de <em>"poner el cuerpo"</em>, la precisión milimétrica en los recorridos del espacio— no es simplemente una exigencia técnica. Es, en términos filosóficos, una afirmación ontológica: <em>el cuerpo no puede ser simulado</em>. No se puede fingir un battement limpio. No se puede representar la fluidez de una transición entre pasos complejos si el cuerpo no la ha incorporado como memoria muscular. En el jazz del Estilo Vallejos, el cuerpo debe <em>ser</em> lo que hace; la brecha entre signo y referente que Baudrillard diagnostica como constitutiva del hiperreal queda clausurada por la exigencia técnica misma.</p>
          <p>Matt Mattox, precursor directo del linaje en que Vallejos se inscribe, formuló esto con exactitud cuando describió el origen de su técnica: <em>"Fui a casa, dibujé una línea en un papel en blanco. El cuerpo es una línea recta y podés hacer todo con él."</em> Esta imagen —el cuerpo como línea, como realidad geométrica antes que como representación— es exactamente la inversión del programa baudrillardiano. Donde Baudrillard ve el colapso de lo real en el mapa que lo precede, Mattox y Vallejos proponen el cuerpo como aquello que ningún mapa puede preceder.</p>
          <h2>III. La clase como acontecimiento: presencia contra reproducción</h2>
          <p>Baudrillard lamenta la muerte del acontecimiento en la era de su reproductibilidad total. La imagen, la pantalla, el archivo digital devoran la singularidad del momento. Este es precisamente el punto de mayor tensión con el Estilo Vallejos, y también, paradójicamente, su mayor urgencia contemporánea.</p>
          <p>La cátedra de Técnica de Jazz en la UNA, tal como Vallejos la concibió y como Cecilia Guterman y Cleria Zangari la continúan, es por estructura irreproducible. Nace y muere cada cuatrimestre. Sus investigadoras lo formulan con precisión: <em>"su técnica exigente nace y muere cada cuatrimestre."</em> Esta temporalidad no es una limitación sino una condición de posibilidad. La técnica no puede ser descargada, no puede ser consumida como contenido: debe ser vivida en el cuerpo, frente a un docente que mira, corrige, exige.</p>
          <p>Cleria Zangari lo testimonia con exactitud al recordar que Vallejos observaba con una <em>"mirada aguda de las corporalidades"</em> donde <em>"no se le escapaba nada."</em> Esa mirada —presente, irreemplazable, imposible de archivar— es exactamente lo que resiste a la lógica de la reproducción hiperreal.</p>
          <blockquote>
          <p>Se puede oír, sentir y ver, pero es muy difícil de definir.</p>
          <cite className="s">— Manuel Vallejos, sobre la danza jazz</cite>
          </blockquote>
          <h2>IV. La imagen de Baudrillard y el no-saber de Vallejos</h2>
          <p>Existe una cita que circula entre quienes aprendieron con Vallejos y que condensa todo: <em>"Se puede oír, sentir y ver, pero es muy difícil de definir."</em> Vallejos la aplicaba a la danza jazz en general, pero al hacerla suya la convertía también en la descripción de su propia pedagogía.</p>
          <p>Baudrillard diagnostica el mundo contemporáneo como aquel en que todo puede ser definido, clasificado, reproducido, simulado. La respuesta del Estilo Vallejos —si se la lee como respuesta filosófica implícita— es que hay una zona del cuerpo que se sustrae a la definición no por vaguedad sino por exceso de real. El <em>tono alto</em> no es un concepto: es una experiencia que se tiene o no se tiene, que el cuerpo hace o no hace, que el maestro percibe o no percibe en el instante en que el bailarín ejecuta.</p>
          <p>Esta resistencia a la definición no es anti-intelectualismo. Es, en rigor, lo opuesto: la afirmación de que hay una forma de conocimiento —el conocimiento del cuerpo en movimiento, bajo la presión de la técnica y la mirada del maestro— que no puede ser sustituida por ninguna de sus representaciones. En la terminología filosófica contemporánea: es conocimiento de segundo orden, saber que no sabe que sabe, encarnado en la carne antes que depositado en el concepto.</p>
          <h2>V. Conclusión provisional: el legado como contra-orgía</h2>
          <p>Si Baudrillard tiene razón, si estamos después de la orgía de las liberaciones, entonces el Estilo Vallejos es, en sentido estricto, un gesto anacrónico. Y esa es exactamente su potencia.</p>
          <p>Insistir, en el siglo XXI, en que el cuerpo debe <em>trabajar</em>, en que la técnica no es un obstáculo a la expresión sino su condición de posibilidad, en que la clase —el encuentro físico, presente, irrepetible entre un maestro y sus alumnos— es el único lugar donde algo verdaderamente ocurre: todo esto equivale a afirmar que no estamos del todo después de la orgía. Que hay algo que la simulación no puede disolver.</p>
          <p>El legado de Manuel Vallejos no es, entonces, simplemente la conservación de unas secuencias técnicas. Es la afirmación —transmitida de cuerpo a cuerpo, de cuatrimestre en cuatrimestre, de Coelho a Vallejos y de Vallejos a Guterman y Zangari— de que el cuerpo real, bajo la presión del rigor y la pasión, sigue siendo el lugar donde la experiencia resiste al simulacro.</p>
          <p className="cierre">
            "Poner el cuerpo" es la forma más concreta de decir: todavía hay algo aquí. Todavía hay algo que no puede
            ser representado. Todavía hay algo que arder.
          </p>
          <h2>Fuentes</h2>
          <ul className="s">
            {FUENTES.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </article>
    </Pagina>
  );
}
