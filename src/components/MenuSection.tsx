import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { menuCategories, menuData, type MenuItem } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { FoodIllustration } from './FoodIllustration';

function ProductCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#171917]/10 bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#102A20]/25 hover:shadow-[0_12px_32px_rgba(16,42,32,0.08)]">
      {/* Visual Stage */}
      <div className="relative h-48 w-full overflow-hidden bg-[#EFE8DA]/65 flex items-center justify-center">
        {!imgFailed ? (
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <FoodIllustration
            art={item.art}
            color={item.color}
            className="h-32 w-32 transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* Category pill */}
        <span className="absolute top-3 left-3 rounded-lg bg-[#F8F5EE]/92 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#102A20] backdrop-blur-xs">
          {item.cat}
        </span>

        {/* Veg / Non-veg indicator */}
        <span
          title={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
          aria-label={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
          className={`absolute top-3 right-3 grid h-4 w-4 place-items-center rounded-[3px] border-[1.5px] bg-white ${
            item.veg ? 'border-[#2E9E5B]' : 'border-[#B3402E]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              item.veg ? 'bg-[#2E9E5B]' : 'bg-[#B3402E]'
            }`}
          />
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-extrabold leading-snug text-[#102A20]">
          {item.name}
        </h3>
        <p className="mt-1.5 flex-1 text-xs sm:text-[13px] leading-relaxed text-[#5D635B]">
          {item.desc}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#171917]/8 pt-3.5">
          <span className="font-heading text-base font-extrabold text-[#102A20]">
            ₹{item.price}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`focus-ring inline-flex h-9 w-9 items-center justify-center rounded-xl text-white transition-all duration-200 cursor-pointer ${
              justAdded
                ? 'bg-[#2E9E5B] scale-105'
                : 'bg-[#102A20] hover:bg-[#173B2B] shadow-xs'
            }`}
          >
            {justAdded ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menuData.filter((item) => {
      const okCat = selectedCat === 'All' || item.cat === selectedCat;
      const okSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return okCat && okSearch;
    });
  }, [selectedCat, search]);

  return (
    <section
      id="menu"
      className="bg-[#F8F5EE] text-[#171917] pb-24 pt-6 sm:pb-32"
    >
      <div className="container-editorial">
        {/* Header & Search */}
        <div className="flex flex-col gap-5 border-b border-[#171917]/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A20]">
                Our menu
              </h2>
              <span className="rounded-full bg-[#EFE8DA] px-3 py-1 text-xs font-bold text-[#102A20]">
                {filtered.length} dishes
              </span>
            </div>
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#87917A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search the menu… (e.g. dosa, vada pav)"
              aria-label="Search the menu"
              className="focus-ring h-11 w-full rounded-full border border-[#171917]/12 bg-white pl-11 pr-10 text-sm text-[#171917] placeholder:text-[#87917A]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#87917A] hover:text-[#171917] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          className="mt-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCat(cat)}
                className={`focus-ring shrink-0 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#102A20] text-[#F8F5EE]'
                    : 'border border-[#171917]/10 bg-white text-[#171917] hover:bg-[#EFE8DA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-[#171917]/10 bg-[#EFE8DA]/45 px-6 py-16 text-center text-sm text-[#87917A]">
            Nothing matches your search.
          </div>
        )}
      </div>
    </section>
  );
}
