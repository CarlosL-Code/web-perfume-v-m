import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const slides = [
  {
    photo: 'portada-mujer',
    over: 'Perfumería árabe',
    title: 'Tu aroma habla',
    text: 'Fragancias intensas y duraderas para quienes quieren ser recordados.',
  },
  {
    photo: 'portada-frascos',
    over: 'Colección',
    title: 'Notas que quedan',
    text: 'Vainilla, ámbar, oud y flores en frascos que también son un regalo.',
  },
  {
    photo: 'portada-noche',
    over: 'Para la noche',
    title: 'Deja tu huella',
    text: 'Aromas cálidos y profundos que acompañan hasta el final.',
    dark: true,
  },
];

// Las letras aparecen una tras otra; el lector de pantalla recibe el título completo.
function Letters({ text }) {
  let n = 0;
  return (
    <h1 aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="word" key={w} aria-hidden="true">
          {[...word].map((letter, i) => (
            <span key={i} style={{ '--n': n++ }}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero({ onSlide }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const touch = useRef(0);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], reduced ? [0, 0] : [0, 240]);
  const slide = slides[index];

  useEffect(() => onSlide(Boolean(slide.dark)), [slide, onSlide]);

  // Avanza sola hasta que la persona elige una diapositiva.
  useEffect(() => {
    if (!auto || reduced) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 6500);
    return () => clearTimeout(timer);
  }, [index, auto, reduced]);

  const choose = (next) => {
    setAuto(false);
    setIndex((next + slides.length) % slides.length);
  };
  const onTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touch.current;
    if (Math.abs(distance) > 50) choose(index + (distance > 0 ? -1 : 1));
  };

  return (
    <section
      id="inicio"
      className={`hero ${slide.dark ? 'dark' : ''}`}
      aria-roledescription="carrusel"
      aria-label="Portada"
      onTouchStart={(event) => (touch.current = event.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <motion.div className="hero-photos" style={{ y }}>
        {slides.map(({ photo }, i) => (
          <div key={photo} className={`${photo} ${i === index ? 'active' : ''}`}>
            <img src={`/fotos/${photo}.jpg`} alt="" />
          </div>
        ))}
      </motion.div>
      <div className="hero-text" key={index}>
        <p className="over">{slide.over}</p>
        <Letters text={slide.title} />
        <p className="hero-copy">{slide.text}</p>
        <a className="button" href="#perfumes">
          Ver perfumes
        </a>
      </div>
      <div className="hero-pages">
        {slides.map(({ title }, i) => (
          <button
            key={title}
            aria-label={`Ir a: ${title}`}
            aria-current={i === index}
            onClick={() => choose(i)}
          />
        ))}
      </div>
      <a className="hero-down" href="#perfumes" aria-label="Bajar a los perfumes">
        <ArrowDown size={18} strokeWidth={1.4} />
      </a>
    </section>
  );
}
