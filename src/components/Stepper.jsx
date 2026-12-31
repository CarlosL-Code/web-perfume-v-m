import { Minus, Plus } from 'lucide-react';

export default function Stepper({ product, quantity, onChange }) {
  return (
    <div className="stepper">
      <button
        type="button"
        aria-label={`Quitar uno de ${product.name}`}
        onClick={() => onChange(product.id, -1)}
      >
        <Minus size={16} />
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        aria-label={`Sumar uno de ${product.name}`}
        onClick={() => onChange(product.id, 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
