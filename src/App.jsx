import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import RunningLine from './components/RunningLine.jsx';
import Products from './components/Products.jsx';
import Panels from './components/Panels.jsx';
import Services from './components/Services.jsx';
import Stories from './components/Stories.jsx';
import Brands from './components/Brands.jsx';
import OrderForm from './components/OrderForm.jsx';
import Store from './components/Store.jsx';
import Footer from './components/Footer.jsx';
import { useOrder } from './hooks/useOrder.js';

export default function App() {
  const order = useOrder();
  const [audience, setAudience] = useState('Todos');
  const [darkSlide, setDarkSlide] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Header count={order.count} overDark={darkSlide} />
      <main>
        <Hero onSlide={setDarkSlide} />
        <RunningLine />
        <Products audience={audience} onAudience={setAudience} order={order} />
        <Panels onChoose={setAudience} />
        <Services />
        <Stories />
        <Brands />
        <OrderForm order={order} />
        <Store />
      </main>
      <Footer />
    </MotionConfig>
  );
}
