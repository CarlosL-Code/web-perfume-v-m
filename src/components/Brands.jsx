import { Reveal } from './Motion.jsx';
import { brands } from '../data/products.js';

export default function Brands() {
  return (
    <section id="marcas" className="brands" aria-label="Marcas">
      <ul>
        {brands.map((brand, i) => (
          <Reveal as="li" key={brand} delay={i * 0.08}>
            {brand}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
