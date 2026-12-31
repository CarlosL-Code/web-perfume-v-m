import { Clock, MessageCircle, Store } from 'lucide-react';
import { Reveal } from './Motion.jsx';

const services = [
  { Icon: MessageCircle, title: 'Pide por WhatsApp', text: 'Arma tu pedido aquí y envíalo con un mensaje ya escrito.' },
  { Icon: Store, title: 'Retira en tienda', text: 'Pasa a buscarlo a Padre Las Casas o consulta por envío.' },
  { Icon: Clock, title: 'Horario continuo', text: 'Lunes a sábado, de 8:00 a 20:00.' },
];

export default function Services() {
  return (
    <section className="services">
      {services.map(({ Icon, title, text }, i) => (
        <Reveal key={title} delay={i * 0.15}>
          <Icon size={36} strokeWidth={1} />
          <h3>{title}</h3>
          <i />
          <p>{text}</p>
        </Reveal>
      ))}
    </section>
  );
}
