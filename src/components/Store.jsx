import { Heading, Reveal } from './Motion.jsx';
import { MAPS_EMBED_URL, MAPS_URL, PHONE, PHONE_LABEL, PLACE, isOpen } from '../data/store.js';

export default function Store() {
  const open = isOpen();
  return (
    <section id="tienda" className="store">
      <Reveal className="store-info">
        <Heading over="Ven a">La tienda</Heading>
        <p className={open ? 'status open' : 'status'}>
          {open ? 'Abierto ahora' : 'Cerrado ahora'}
        </p>
        <dl>
          <div>
            <dt>Lunes a sábado</dt>
            <dd>8:00 a 20:00</dd>
          </div>
          <div>
            <dt>Domingo</dt>
            <dd>Cerrado</dd>
          </div>
          <div>
            <dt>Teléfono</dt>
            <dd>
              <a href={`tel:+${PHONE}`}>{PHONE_LABEL}</a>
            </dd>
          </div>
          <div>
            <dt>Ubicación</dt>
            <dd>{PLACE}</dd>
          </div>
        </dl>
        <a className="button" href={MAPS_URL} target="_blank" rel="noreferrer">
          Cómo llegar
        </a>
      </Reveal>
      <iframe
        src={MAPS_EMBED_URL}
        title="Mapa de Perfumería V&M"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
