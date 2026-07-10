import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Model from './components/Model';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { CartProvider, useCart } from './context/CartContext';

const Toast = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-white text-black px-6 py-3 rounded-full shadow-2xl z-[100] font-medium transition-all">
      {toastMessage}
    </div>
  );
};

const App = () => {
  return (
    <CartProvider>
      <main className="bg-black">
        <Navbar />
        <Hero />
        <Highlights />
        <Model />
        <Features />
        <HowItWorks />
        <Footer />
        <Cart />
        <Toast />
      </main>
    </CartProvider>
  )
}

export default App;
