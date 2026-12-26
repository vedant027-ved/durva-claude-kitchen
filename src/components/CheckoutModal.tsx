import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ConfirmedSummary {
  count: number;
  subtotal: number;
}

export function CheckoutModal() {
  const {
    items,
    itemCount,
    subtotal,
    isCheckoutOpen,
    closeCheckout,
    clearCart,
  } = useCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [flat, setFlat] = useState('');
  const [notes, setNotes] = useState('');
  const [payment, setPayment] = useState<'UPI' | 'Cards' | 'Cash on delivery'>(
    'UPI'
  );
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedSummary | null>(null);

  if (!isCheckoutOpen && !confirmed) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    setError('');
    setConfirmed({ count: itemCount, subtotal });
    closeCheckout();
    clearCart();
  };

  const handleDone = () => {
    setConfirmed(null);
    setName('');
    setPhone('');
    setAddress('');
    setFlat('');
    setNotes('');
  };

  if (confirmed) {
    return (
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102A20]/55 p-5 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label="Order placed"
      >
        <div className="w-full max-w-[400px] rounded-2xl bg-[#F8F5EE] p-8 text-center text-[#171917] shadow-2xl border border-[#171917]/10">
          <CheckCircle2
            className="mx-auto mb-3 h-14 w-14 text-[#2E9E5B]"
            aria-hidden="true"
          />
          <h3 className="font-heading text-2xl font-extrabold text-[#102A20]">
            Order placed!
          </h3>
          <p className="mt-2 text-sm text-[#5D635B]">
            Your food is being prepared in our kitchen.
          </p>

          <div className="mx-auto my-6 rounded-xl border border-[#171917]/10 bg-white p-4 text-left text-sm">
            <div className="flex justify-between py-1">
              <span>Items</span>
              <span className="font-semibold">{confirmed.count} items</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Packaging</span>
              <span className="font-semibold">₹20</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-[#171917]/10 pt-2.5 font-heading text-base font-extrabold text-[#102A20]">
              <span>Total</span>
              <span>₹{confirmed.subtotal + 20}</span>
            </div>
          </div>

          <p className="mb-5 text-xs text-[#87917A]">
            Estimated delivery <strong className="text-[#102A20]">30–40 min</strong>{' '}
            (Demo preview)
          </p>

          <button
            type="button"
            onClick={handleDone}
            className="focus-ring h-12 w-full rounded-full bg-[#102A20] text-sm font-bold text-[#F8F5EE] hover:bg-[#173B2B] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102A20]/55 p-5 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="max-h-[88vh] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-[#F8F5EE] text-[#171917] shadow-2xl border border-[#171917]/10">
        <div className="flex items-center justify-between border-b border-[#171917]/10 px-6 py-4">
          <h3 className="font-heading text-lg font-extrabold text-[#102A20]">
            Checkout
          </h3>
          <button
            type="button"
            onClick={closeCheckout}
            aria-label="Close checkout"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#171917]/10 bg-white hover:bg-[#EFE8DA] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-name"
                className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#87917A]"
              >
                Full name
              </label>
              <input
                id="co-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="focus-ring mt-1.5 h-11 w-full rounded-xl border border-[#171917]/12 bg-white px-3.5 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="co-phone"
                className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#87917A]"
              >
                Phone
              </label>
              <input
                id="co-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9xxxxxxxx"
                required
                className="focus-ring mt-1.5 h-11 w-full rounded-xl border border-[#171917]/12 bg-white px-3.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="co-addr"
              className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#87917A]"
            >
              Delivery address
            </label>
            <input
              id="co-addr"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Flat, building, street"
              required
              className="focus-ring mt-1.5 h-11 w-full rounded-xl border border-[#171917]/12 bg-white px-3.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="co-flat"
              className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#87917A]"
            >
              Floor / flat number
            </label>
            <input
              id="co-flat"
              type="text"
              value={flat}
              onChange={(e) => setFlat(e.target.value)}
              placeholder="e.g. 4B, Wing A"
              className="focus-ring mt-1.5 h-11 w-full rounded-xl border border-[#171917]/12 bg-white px-3.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="co-notes"
              className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#87917A]"
            >
              Special instructions
            </label>
            <input
              id="co-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Leave at door, call on arrival"
              className="focus-ring mt-1.5 h-11 w-full rounded-xl border border-[#171917]/12 bg-white px-3.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {(['UPI', 'Cards', 'Cash on delivery'] as const).map((method) => (
              <label
                key={method}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                  payment === method
                    ? 'border-[#102A20] bg-[#EFE8DA] text-[#102A20]'
                    : 'border-[#171917]/12 bg-white text-[#171917]'
                }`}
              >
                <input
                  type="radio"
                  name="pay"
                  checked={payment === method}
                  onChange={() => setPayment(method)}
                  className="accent-[#102A20]"
                />
                <span className="truncate">{method}</span>
              </label>
            ))}
          </div>

          {error && (
            <p className="text-xs font-semibold text-[#B3402E]" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeCheckout}
              className="focus-ring h-11 rounded-full border border-[#171917]/15 px-5 text-xs font-bold text-[#102A20] hover:bg-[#EFE8DA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={items.length === 0}
              className="focus-ring h-11 rounded-full bg-[#102A20] px-6 text-xs font-bold text-[#F8F5EE] hover:bg-[#173B2B] cursor-pointer"
            >
              Place order — ₹{subtotal}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
