import { CartProvider } from './context/CartContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BurgerAssembly } from './components/BurgerAssembly';
import { BurgerMenuTransition } from './components/BurgerMenuTransition';
import { MenuSection } from './components/MenuSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <LoadingScreen />
      <div className="flex min-h-screen flex-col bg-[#F8F5EE] text-[#171917]">
        <Navbar />
        <CartDrawer />
        <CheckoutModal />
        <main className="flex-1">
          <Hero />
          <BurgerAssembly />
          <BurgerMenuTransition />
          <MenuSection />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
