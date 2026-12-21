import { useState } from 'react';
import { CATEGORIES } from '@/lib/data';

export default function Catalogue() {
  const [active, setActive] = useState(0);
  const cat = CATEGORIES[active];

  return (
    <section className="theme-catalogue bg-[#12100D] px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="theme-catalogue-label font-body text-xs uppercase tracking-[0.35em] text-emerald-300">
          Ingredient Catalogue
        </p>
        <h2 className="theme-catalogue-heading mt-3 max-w-2xl font-display text-2xl uppercase leading-tight text-white md:text-4xl">
          Every Category, Documented and Traceable
        </h2>

        <div className="mt-10 flex flex-wrap gap-2" data-catalogue-tabs>
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`theme-catalogue-tab rounded-full px-4 py-2 font-condensed text-xs font-medium uppercase tracking-[0.16em] transition ${
                i === active
                  ? 'bg-emerald-400 text-ink'
                  : 'theme-catalogue-tab-inactive bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div
          key={cat.id}
          className="mt-10 grid gap-8 rounded-3xl p-6 md:grid-cols-2 md:p-10"
          style={{ backgroundColor: cat.color }}
        >
          <img
            src={cat.heroImage}
            alt={cat.name}
            loading="lazy"
            className={`aspect-[4/3] w-full rounded-2xl ${
              cat.heroImage.startsWith('/') ? 'bg-black/10 object-contain p-2' : 'object-cover'
            }`}
          />
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-xl uppercase text-white md:text-3xl">{cat.name}</h3>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/80">{cat.description}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {cat.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg bg-black/25 px-4 py-3 font-condensed text-xs uppercase tracking-[0.14em] text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
