import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { ArrowLeft, MessageCircle, Search } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/products';

const WHATSAPP_NUMBER = '919876543210';

export default function ProductsPage({
  onBack,
  initialCategory,
}: {
  onBack: () => void;
  initialCategory?: string;
}) {
  const [activeId, setActiveId] = useState(initialCategory ?? PRODUCT_CATEGORIES[0].id);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialCategory) setActiveId(initialCategory);
  }, [initialCategory]);

  const activeCategory =
    PRODUCT_CATEGORIES.find((category) => category.id === activeId) ?? PRODUCT_CATEGORIES[0];
  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return activeCategory.products;
    return activeCategory.products.filter((product) => product.toLowerCase().includes(normalizedQuery));
  }, [activeCategory, query]);

  return (
    <main className="theme-products-page min-h-screen bg-ink pb-20 pt-24">
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <button
          onClick={onBack}
          className="theme-product-muted inline-flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="theme-products-header mt-12 max-w-3xl">
          <p className="font-body text-xs uppercase tracking-[0.35em] text-emerald-300">
            Arundhiya Foods & Naturals
          </p>
          <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Product Catalogue
          </h1>
          <p className="theme-product-muted mt-5 max-w-xl font-body text-sm leading-relaxed text-white/60 sm:text-base">
            Explore our official range of oils, oleoresins, powders, extracts, colours and masala powders.
          </p>
        </div>

        <div className="theme-products-controls mt-12 flex flex-col gap-4 border-y border-white/10 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveId(category.id);
                  setQuery('');
                }}
                className={`shrink-0 rounded-full border px-4 py-2 font-condensed text-xs uppercase tracking-[0.13em] transition ${
                  activeCategory.id === category.id
                    ? 'border-transparent text-white'
                    : 'theme-product-tab-inactive border-white/15 text-white/60 hover:border-white/40 hover:text-white'
                }`}
                style={
                  activeCategory.id === category.id
                    ? { backgroundColor: category.color }
                    : undefined
                }
              >
                {category.name}
              </button>
            ))}
          </div>

          <label className="flex min-w-[230px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 focus-within:border-emerald-300/70">
            <Search className="theme-product-muted h-4 w-4 text-white/45" />
            <input
              value={query}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
              placeholder="Search this category"
              className="theme-product-input min-w-0 flex-1 bg-transparent font-body text-xs text-white outline-none placeholder:text-white/40"
            />
          </label>
        </div>

        <section
          id={`products-${activeCategory.id}`}
          className="mt-8 overflow-hidden rounded-3xl text-white"
          style={{ backgroundColor: activeCategory.color }}
        >
          <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[0.75fr_1.25fr] md:p-10 lg:gap-14">
            <div className="flex flex-col justify-between">
              <div>
                <div className="overflow-hidden rounded-2xl bg-black/15 p-3">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.name}
                    className="aspect-[4/3] w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.3)]"
                  />
                </div>
                <p className="mt-6 font-body text-xs uppercase tracking-[0.3em] text-white/65">
                  {activeCategory.products.length} products
                </p>
                <h2 className="mt-3 font-display text-3xl uppercase leading-none sm:text-4xl">
                  {activeCategory.name}
                </h2>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi Arundhiya Foods & Naturals, I am interested in ${activeCategory.name}. Please share the product details and availability.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-[#F0D48A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contact Us on WhatsApp
                </a>
              </div>
              <div className="mt-8 h-1 w-20 rounded-full bg-[#D9A441]" />
            </div>

            <div>
              <div className="grid gap-2 sm:grid-cols-2">
                {visibleProducts.map((product, index) => (
                  <div
                    key={product}
                    className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3 transition hover:border-white/30 hover:bg-black/25"
                  >
                    <span className="font-condensed text-[10px] tracking-[0.16em] text-[#E4BF69]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-body text-sm text-white/90">{product}</span>
                  </div>
                ))}
              </div>
              {!visibleProducts.length && (
                <p className="rounded-xl border border-white/10 bg-black/15 px-4 py-6 font-body text-sm text-white/70">
                  No products match your search in this category.
                </p>
              )}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
