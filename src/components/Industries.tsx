import { Cookie, FlaskConical, Pill, Sparkles, Sprout, CupSoda } from 'lucide-react';

const ITEMS = [
  { icon: CupSoda, label: 'Food & Beverage' },
  { icon: Cookie, label: 'Bakery & Confectionery' },
  { icon: Pill, label: 'Nutraceuticals' },
  { icon: FlaskConical, label: 'Flavours & Blends' },
  { icon: Sparkles, label: 'Personal Care' },
  { icon: Sprout, label: 'Health Foods' },
];

export default function Industries() {
  return (
    <section id="industries" className="theme-industries bg-[#12100D] px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-emerald-300">Industries</p>
        <h2 className="theme-industries-heading mt-3 font-display text-2xl uppercase leading-tight text-white md:text-4xl">
          Ingredients That Fit Your Line
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {ITEMS.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className="theme-industry-card group rounded-2xl border border-white/10 p-6 transition hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-white/5"
              style={{ transitionDelay: `${i * 20}ms` }}
            >
              <Icon className="h-6 w-6 text-emerald-300" />
              <p className="theme-industry-label mt-4 font-condensed text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
