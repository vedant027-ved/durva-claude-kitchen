import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { MenuItem } from '../data/menuData';
import { FoodIllustration } from './FoodIllustration';

function CartThumb({ item }: { item: MenuItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#EFE8DA] flex items-center justify-center">
      {!imgFailed ? (
        <img
          src={item.img}
          alt={item.name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <FoodIllustration
          art={item.art}
          color={item.color}
          className="h-11 w-11"
        />
      )}
    </div>
  );
}

export function CartDrawer() {
  const {
    items,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    openCheckout,
    incrementQuantity,
    decrementQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
    >
      <div
        className="fixed inset-0 bg-[#102A20]/50 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[410px] flex-col bg-[#F8F5EE] text-[#171917] shadow-2xl border-l border-[#171917]/10">
        <div className="flex items-center justify-between border-b border-[#171917]/10 px-5 py-4">
          <h3 className="font-heading text-lg font-extrabold text-[#102A20]">
            Your cart
          </h3>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#171917]/10 bg-white text-[#171917] hover:bg-[#EFE8DA] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center text-[#87917A]">
              <ShoppingBag
                className="mb-3.5 h-14 w-14 text-[#102A20]/20"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="font-heading text-base font-bold text-[#102A20]">
                Your cart is empty
              </p>
              <p className="mt-1.5 text-xs">
                Add something tasty from the menu
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#171917]/10">
              {items.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 px-5 py-3.5"
                >
                  <CartThumb item={item} />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-extrabold text-[#102A20]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#87917A]">
                      ₹{item.price} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decrementQuantity(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#171917]/12 bg-white text-[#102A20] hover:bg-[#EFE8DA] cursor-pointer"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[18px] text-center text-xs font-extrabold text-[#102A20]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => incrementQuantity(item.id)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#171917]/12 bg-white text-[#102A20] hover:bg-[#EFE8DA] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-heading text-sm font-extrabold text-[#102A20]">
                      ₹{item.price * quantity}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="focus-ring mt-1.5 text-[11.5px] font-medium text-[#B3402E] hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#171917]/10 bg-[#EFE8DA]/55 px-5 py-4">
          <div className="flex items-center justify-between text-sm font-extrabold text-[#102A20]">
            <span>Total</span>
            <span className="font-heading text-lg">₹{subtotal}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={openCheckout}
            className="focus-ring mt-4 h-12 w-full rounded-full bg-[#102A20] text-sm font-bold text-[#F8F5EE] transition-colors hover:bg-[#173B2B] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
