import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const ease = [0.2, 0.7, 0.2, 1];

// Aparece subiendo cuando entra en pantalla.
export function Reveal({ as = 'div', delay = 0, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay, ease }}
      {...props}
    />
  );
}

// Se desplaza a otra velocidad que la página, para que los paneles se desfasen.
export function Drift({ distance, className = '', children }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="drift" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

// Foto que se descubre de abajo hacia arriba mientras se aleja.
export function Photo({ src, alt = '' }) {
  return (
    <motion.div
      className="photo"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          shown: { clipPath: 'inset(0% 0% 0% 0%)' },
        }}
        transition={{ duration: 1.3, ease }}
      >
        <motion.img
          src={src}
          alt={alt}
          variants={{ hidden: { scale: 1.3 }, shown: { scale: 1 } }}
          transition={{ duration: 1.8, ease }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Heading({ over, children }) {
  return (
    <Reveal className="heading">
      <p className="over">{over}</p>
      <i />
      <h2>{children}</h2>
    </Reveal>
  );
}

// Pétalo dorado que cae girando con el scroll.
export function Petal({ className }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-130, 170]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduced ? [20, 20] : [-40, 110]);
  return (
    <div ref={ref} className={`petal ${className}`} aria-hidden="true">
      <motion.svg viewBox="0 0 60 100" style={{ y, rotate }}>
        <defs>
          <linearGradient id={`petalo-${className}`} x2="1" y2="1">
            <stop stopColor="#f3dcae" />
            <stop offset=".45" stopColor="#c99a4e" />
            <stop offset=".6" stopColor="#f0d49a" />
            <stop offset="1" stopColor="#8f6326" />
          </linearGradient>
        </defs>
        <path d="M30 2C52 24 58 58 31 98C6 66 4 28 30 2Z" fill={`url(#petalo-${className})`} />
        <path d="M30 4C34 36 34 66 31 96" fill="none" stroke="#7d5520" strokeOpacity=".5" />
      </motion.svg>
    </div>
  );
}
