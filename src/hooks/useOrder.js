import { useEffect, useState } from 'react';
import { products } from '../data/products.js';

const STORAGE_KEY = 'perfumeria-vm-pedido';

// El pedido se guarda como { idProducto: cantidad }.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return Object.fromEntries(
      products
        .filter(({ id }) => Number.isInteger(saved[id]) && saved[id] > 0)
        .map(({ id }) => [id, saved[id]]),
    );
  } catch {
    return {};
  }
}

export function useOrder() {
  const [quantities, setQuantities] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Sin almacenamiento disponible, el pedido dura hasta recargar.
    }
  }, [quantities]);

  const change = (id, amount) =>
    setQuantities((current) => {
      const { [id]: quantity = 0, ...rest } = current;
      const next = quantity + amount;
      return next > 0 ? { ...current, [id]: next } : rest;
    });

  const items = products
    .filter(({ id }) => quantities[id])
    .map((product) => ({ product, quantity: quantities[product.id] }));
  const count = items.reduce((total, { quantity }) => total + quantity, 0);

  return { items, count, quantities, change };
}
