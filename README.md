# Perfumería V&M

Página de demostración para Perfumería V&M, en Padre Las Casas, Chile. Se eligen perfumes en un carrusel y se arma un pedido que se envía por WhatsApp.

El diseño está inspirado en la plantilla [Luchiana](https://parkofideas.com/luchiana/demo/) de ThemeForest. Está programado desde cero: no incluye código ni imágenes de la plantilla.

Hecha con React 19, Vite 6 y Framer Motion. No tiene servidor ni base de datos.

## Ejecutar

Requiere Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev
```

Se abre en http://localhost:5174. Para producción, `npm run build` genera la carpeta `dist/`.

## Cómo está construida

```text
public/productos/        Fotos de perfumes; se llaman igual que su id
public/fotos/            Fotos de la portada y las secciones
src/
├── App.jsx              Ordena las secciones
├── style.css            Todo el diseño; los colores están al inicio
├── data/products.js     Catálogo, marcas y precios
├── data/store.js        Teléfono, ubicación, mapa y horario
├── hooks/useOrder.js    Pedido, guardado en el navegador
└── components/
    ├── Header.jsx       Menú, transparente al inicio y blanco al bajar
    ├── Hero.jsx         Portada con tres diapositivas
    ├── RunningLine.jsx  Línea de texto en movimiento
    ├── Products.jsx     Filtros y carrusel de perfumes
    ├── Panels.jsx       Paneles «Para ella» y «Para él»
    ├── Services.jsx     WhatsApp, retiro y horario
    ├── Stories.jsx      Bloques de foto y texto, con el sello giratorio
    ├── Brands.jsx       Marcas
    ├── Motion.jsx       Animaciones que comparten las secciones
    ├── OrderForm.jsx    Pedido y mensaje de WhatsApp
    ├── Stepper.jsx      Botones para sumar o quitar
    ├── Store.jsx        Horario, contacto y mapa
    └── Footer.jsx       Pie de página
```

Para cambiar un perfume, edita su bloque en `products.js` y guarda su foto como `public/productos/<id>.webp`.

## Antes de publicar

- **WhatsApp:** los pedidos van al 9 6309 7698, el teléfono que aparece en Google Maps. Confirmar que tiene WhatsApp.
- **Perfumes:** son de ejemplo. Confirmar cuáles vende la tienda y agregar sus precios.
- **Fotos de perfumes:** se tomaron de silkperfumes.cl para la demostración. Pedir autorización o reemplazarlas.
- **Fotos de portada y secciones:** son de Pexels, de uso gratuito: [8450539](https://www.pexels.com/photo/8450539/), [26600130](https://www.pexels.com/photo/26600130/), [10873814](https://www.pexels.com/photo/10873814/), [8217751](https://www.pexels.com/photo/8217751/), [21614757](https://www.pexels.com/photo/21614757/) y [19985837](https://www.pexels.com/photo/19985837/). Muestran frascos de otras marcas; conviene cambiarlas por fotos de la tienda.
- **Foto del local:** viene de su ficha de Google Maps, en baja resolución. Pedir la original.
- **Horario:** es el de Google Maps y no considera festivos.
