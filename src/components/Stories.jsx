import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Drift, Heading, Petal, Photo, Reveal } from './Motion.jsx';

function Seal() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (value) => (reduced ? 0 : value / 5));
  return (
    <motion.svg className="seal" viewBox="0 0 140 140" style={{ rotate }} aria-hidden="true">
      <path id="sello" d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1 -104 0" fill="none" />
      <text>
        <textPath href="#sello" textLength="318">
          PERFUMERÍA V&amp;M • PADRE LAS CASAS •
        </textPath>
      </text>
    </motion.svg>
  );
}

// Foto y texto en bloques que se cruzan y avanzan a distinta velocidad.
export default function Stories() {
  return (
    <section className="stories">
      <div className="story">
        <Drift distance={15} className="story-photo">
          <Photo src="/fotos/cuero.jpg" alt="Frasco de perfume árabe sobre cuero" />
        </Drift>
        <Drift distance={60} className="story-text">
          <Heading over="El carácter del">Perfume árabe</Heading>
          <Reveal>
            <p>
              Se reconoce por sus notas cálidas: oud, ámbar, vainilla, especias y almizcle. Son
              aromas con cuerpo, pensados para acompañarte durante el día y crecer con la piel.
            </p>
            <a className="button" href="#perfumes">
              Descubrir aromas
            </a>
          </Reveal>
        </Drift>
      </div>
      <div className="story reverse">
        <Drift distance={60} className="story-text">
          <Heading over="Conoce">Nuestra tienda</Heading>
          <Reveal>
            <p>
              Una vitrina de arcos llena de perfumes te espera en Padre Las Casas. Ven, mira con
              calma y encuentra el tuyo.
            </p>
            <a className="button" href="#tienda">
              Cómo llegar
            </a>
          </Reveal>
        </Drift>
        <Drift distance={15} className="story-photo">
          <Photo src="/tienda.webp" alt="Interior de Perfumería V&M, con su vitrina de arcos" />
          <Seal />
        </Drift>
      </div>
      <Petal className="petal-right" />
    </section>
  );
}
