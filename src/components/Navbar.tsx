import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useCart } from '../context/CartContext';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'burger-assembly', label: 'Craft' },
  { id: 'menu', label: 'Menu' },
];

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTransparent = !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent text-[#F8F5EE]'
          : 'bg-[#F8F5EE]/92 backdrop-blur-md text-[#171917] border-b border-[#171917]/10'
      }`}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="focus-ring group inline-flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#E9A23B] transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight">
            {siteConfig.brandName}
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`focus-ring py-1 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                isTransparent
                  ? 'text-[#F8F5EE]/85 hover:text-[#E9A23B]'
                  : 'text-[#171917]/75 hover:text-[#102A20]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Cart & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart (${itemCount} items)`}
            className={`focus-ring relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
              isTransparent
                ? 'bg-[#F8F5EE]/12 text-[#F8F5EE] hover:bg-[#F8F5EE]/20 border border-[#F8F5EE]/15'
                : 'bg-[#102A20] text-[#F8F5EE] hover:bg-[#173B2B]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex min-w-[20px] h-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                itemCount > 0
                  ? 'bg-[#E9A23B] text-[#102A20]'
                  : 'bg-[#F8F5EE]/15 text-[#F8F5EE]'
              }`}
            >
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`focus-ring md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
              isTransparent
                ? 'text-[#F8F5EE] hover:bg-[#F8F5EE]/10'
                : 'text-[#171917] hover:bg-[#EFE8DA]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F5EE] text-[#171917] border-b border-[#171917]/10">
          <nav
            className="container-editorial py-5 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="focus-ring flex items-center justify-between rounded-lg px-3 py-3.5 text-left text-base font-semibold text-[#102A20] hover:bg-[#EFE8DA]/70 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
