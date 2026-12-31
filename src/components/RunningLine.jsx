const phrases = ['Perfumes árabes', 'Pedidos por WhatsApp', 'Retiro en tienda', 'Padre Las Casas'];

// Decorativa: se repite para que el movimiento sea continuo.
export default function RunningLine() {
  return (
    <div className="running-line" aria-hidden="true">
      <div>
        {Array.from({ length: 6 }, () => phrases)
          .flat()
          .map((phrase, i) => (
            <span key={i}>{phrase}</span>
          ))}
      </div>
    </div>
  );
}
