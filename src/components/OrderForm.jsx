import { useState } from 'react';
import Stepper from './Stepper.jsx';
import { Heading, Reveal } from './Motion.jsx';
import { imageUrl, priceLabel } from '../data/products.js';
import { PHONE } from '../data/store.js';

const PICKUP = 'Retiro en tienda';
const DELIVERY = 'Consultar envío';

function buildMessage(items, { name, delivery, address, comment }) {
  return [
    'Hola, quiero hacer este pedido en Perfumería V&M:',
    '',
    ...items.map(({ product, quantity }) => {
      const price = priceLabel(product.price && product.price * quantity).toLowerCase();
      return `• ${quantity} x ${product.brand} ${product.name} ${product.size} (${price})`;
    }),
    '',
    `Nombre: ${name.trim()}`,
    `Entrega: ${delivery}`,
    ...(delivery === DELIVERY ? [`Dirección: ${address.trim()}`] : []),
    ...(comment.trim() ? [`Comentario: ${comment.trim()}`] : []),
  ].join('\n');
}

export default function OrderForm({ order }) {
  const [form, setForm] = useState({ name: '', delivery: PICKUP, address: '', comment: '' });
  const { items, change } = order;
  const update = ({ target }) => setForm({ ...form, [target.name]: target.value });

  const submit = (event) => {
    event.preventDefault();
    const text = encodeURIComponent(buildMessage(items, form));
    window.open(`https://wa.me/${PHONE}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <section id="pedido" className="order">
      <Heading over="Arma">Tu pedido</Heading>
      <Reveal className="order-list">
        {items.length ? (
          <ul>
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <img src={imageUrl(product)} alt="" />
                <div>
                  <h3>{product.name}</h3>
                  <p>
                    {product.brand}, {product.size}
                  </p>
                  <p>{priceLabel(product.price)}</p>
                </div>
                <Stepper product={product} quantity={quantity} onChange={change} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">
            Aún no has agregado perfumes. <a href="#perfumes">Elige el tuyo</a>.
          </p>
        )}
      </Reveal>
      <Reveal as="form" delay={0.15} onSubmit={submit}>
        <label>
          Nombre
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            title="Escribe tu nombre"
            value={form.name}
            onChange={update}
          />
        </label>
        <fieldset>
          <legend>Entrega</legend>
          {[PICKUP, DELIVERY].map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="delivery"
                value={value}
                checked={form.delivery === value}
                onChange={update}
              />
              {value}
            </label>
          ))}
        </fieldset>
        {form.delivery === DELIVERY && (
          <label>
            Dirección y comuna
            <input
              name="address"
              autoComplete="street-address"
              required
              pattern=".*\S.*"
              title="Escribe tu dirección y comuna"
              value={form.address}
              onChange={update}
            />
          </label>
        )}
        <label>
          Comentario (opcional)
          <textarea name="comment" rows="2" value={form.comment} onChange={update} />
        </label>
        <button className="button" disabled={!items.length}>
          Enviar pedido por WhatsApp
        </button>
        <p>Se abrirá WhatsApp con el pedido escrito. La tienda te confirma precio y stock.</p>
      </Reveal>
    </section>
  );
}
