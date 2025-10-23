import React from 'react';
import { LogoIcon } from './Icons';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fadeInUp">
      <div className="container mx-auto max-w-4xl px-6 py-12 md:py-20">
        <div className="flex flex-col items-center text-center">
          <LogoIcon className="h-16 w-16 mb-4 text-[var(--accent-ocre)]" />
          <h1 className="text-4xl md:text-5xl font-bold">Sobre Proverbium AI</h1>
          <p className="mt-4 text-lg text-[var(--text-primary)]/80 max-w-2xl">
            Descubriendo la sabiduría oculta en el lenguaje cotidiano a través de la inteligencia artificial.
          </p>
        </div>

        <div className="mt-16 space-y-12 text-lg leading-relaxed text-[var(--text-primary)]/90 max-w-prose mx-auto">
          <section>
            <h2 className="text-3xl font-bold mb-4 text-center">Nuestra Misión</h2>
            <p>
              Creemos que cada pensamiento, cada frase casual y cada sentimiento fugaz contiene una semilla de sabiduría universal. En el ajetreo de la vida moderna, a menudo pasamos por alto la profundidad de nuestras propias palabras.
            </p>
            <p className="mt-4">
              La misión de <strong>Proverbium AI</strong> es ser el alquimista de tus ideas. Tomamos la materia prima de tus pensamientos y, con un toque de magia tecnológica, la transformamos en un refrán atemporal: una perla de sabiduría concisa, poética y personal que resuena con la tradición de los grandes sabios.
            </p>
          </section>

          <hr className="border-[var(--border-color)]" />

          <section>
            <h2 className="text-3xl font-bold mb-4 text-center">La Tecnología Detrás del Arte</h2>
            <p>
              Para lograr esta transformación, nos apoyamos en dos de los modelos de inteligencia artificial más avanzados de Google:
            </p>
            <div className="mt-6 space-y-6 border-l-2 border-[var(--accent-ocre)] pl-6">
              <div>
                <h3 className="text-2xl font-bold">Gemini Pro: El Maestro Refranero</h3>
                <p className="mt-2">
                  Cuando introduces tu frase, <strong>Gemini Pro</strong> la analiza con una profunda comprensión del contexto, la semántica y el subtexto emocional. No se limita a resumir; interpreta la esencia de tu idea y la destila en la forma clásica y rítmica de un refrán, respetando la tradición oral de la sabiduría popular.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Imagen: El Artista Simbólico</h3>
                <p className="mt-2">
                  Un refrán cobra vida no solo con palabras, sino también con una imagen que evoca su significado. Aquí es donde interviene <strong>Imagen</strong>. Este modelo de generación de imágenes interpreta el concepto abstracto de tu nuevo refrán y lo traduce a un lienzo visual, creando una obra de arte simbólica y evocadora que captura su alma.
                </p>
              </div>
            </div>
          </section>

           <hr className="border-[var(--border-color)]" />

          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4">Únete a la Creación</h2>
            <p>
              Proverbium AI es más que una herramienta; es una invitación a la introspección, a la creatividad y al redescubrimiento del poder que reside en tus propias palabras. Te animamos a explorar, a jugar y a construir tu propia biblioteca de sabiduría personal.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
