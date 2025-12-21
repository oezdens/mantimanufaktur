import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import Checkout from './components/Checkout';

const App: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    setShowCheckout(true);
    window.scrollTo(0, 0);
  };

  if (showCheckout) {
    return (
      <CartProvider>
        <Checkout onBack={() => setShowCheckout(false)} />
      </CartProvider>
    );
  }

  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navbar onCheckout={handleCheckout} />
        <Hero />
        <MenuSection />
        <AboutUs />
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;