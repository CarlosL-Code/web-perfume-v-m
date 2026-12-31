import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const links = [
  ['#perfumes', 'Perfumes'],
  ['#marcas', 'Marcas'],
  ['#pedido', 'Pedido'],
  ['#tienda', 'Tienda'],
];

// Transparente sobre la portada; al bajar entra desde arriba con fondo blanco.
export default function Header({ count, overDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const solid = scrolled || open;
  return (
    <header className={solid ? 'solid' : overDark ? 'over-dark' : ''}>
      <a className="logo" href="#inicio">
        Perfumería V&amp;M
      </a>
      <nav className={open ? 'show' : ''}>
        {links.map(([href, text]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {text}
          </a>
        ))}
      </nav>
      <a className="bag" href="#pedido" aria-label={`Ver pedido (${count})`}>
        <ShoppingBag size={21} strokeWidth={1.4} />
        {count > 0 && <b key={count}>{count}</b>}
      </a>
      <button
        className="menu-toggle"
        aria-label="Menú"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X strokeWidth={1.4} /> : <Menu strokeWidth={1.4} />}
      </button>
    </header>
  );
}
