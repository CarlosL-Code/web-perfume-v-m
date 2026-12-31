import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Stepper from './Stepper.jsx';
import { Heading } from './Motion.jsx';
import { audiences, imageUrl, priceLabel, products } from '../data/products.js';

function Card({ product, order, delay }) {
  const quantity = order.quantities[product.id];
  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="card-photo">
        <span className="badge">{product.audience}</span>
        <img src={imageUrl(product)} alt={`${product.brand} ${product.name}`} />
        <div className={quantity ? 'card-action chosen' : 'card-action'}>
          {quantity ? (
            <Stepper product={product} quantity={quantity} onChange={order.change} />
          ) : (
            <button
              aria-label={`Agregar ${product.name} al pedido`}
              onClick={() => order.change(product.id, 1)}
            >
              Agregar al pedido
            </button>
          )}
        </div>
      </div>
      <div className="card-text">
        <h3>{product.name}</h3>
        <p>
          {product.brand}, {product.size}
        </p>
        <p className="notes">{product.notes.join(', ').toLowerCase()}</p>
        <strong>{priceLabel(product.price)}</strong>
      </div>
    </motion.article>
  );
}

export default function Products({ audience, onAudience, order }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const shown = products.filter(
    (product) => audience === 'Todos' || product.audience === audience,
  );

  const measure = () => {
    const { scrollLeft, clientWidth, scrollWidth } = track.current;
    setEdges({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 });
  };
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [audience]);

  const move = (direction) => {
    const step = track.current.firstElementChild.getBoundingClientRect().width;
    track.current.scrollBy({ left: direction * step * 2, behavior: 'smooth' });
  };

  return (
    <section id="perfumes" className="products">
      <Heading over="Lo mejor de">Perfumería árabe</Heading>
      <div className="tabs" role="group" aria-label="Filtrar perfumes">
        {audiences.map((name) => (
          <button key={name} aria-pressed={audience === name} onClick={() => onAudience(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="carousel">
        <button
          className="arrow previous"
          aria-label="Perfumes anteriores"
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <ArrowLeft strokeWidth={1.3} />
        </button>
        <div className="track" key={audience} ref={track} onScroll={measure}>
          {shown.map((product, i) => (
            <Card key={product.id} product={product} order={order} delay={Math.min(i, 3) * 0.12} />
          ))}
        </div>
        <button
          className="arrow next"
          aria-label="Más perfumes"
          disabled={edges.end}
          onClick={() => move(1)}
        >
          <ArrowRight strokeWidth={1.3} />
        </button>
      </div>
    </section>
  );
}
