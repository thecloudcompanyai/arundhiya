export default function About() {
  return (
    <section id="about" className="theme-about bg-cream px-5 py-24 text-ink lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.35em] text-emerald-700">About Us</p>
          <h2 className="mt-3 font-display text-2xl uppercase leading-tight md:text-4xl">
            Sourcing Nature, Honestly
          </h2>
          <p className="mt-5 font-body text-sm leading-relaxed text-ink/75 md:text-base">
            Arundhiya Foods & Naturals connects manufacturers with a verified network of farms,
            processors and labs across India. We supply spices, powders, colours, oils and extracts
            with full traceability — from soil specification to certificate of analysis.
          </p>
          <p className="mt-4 font-body text-sm leading-relaxed text-ink/75 md:text-base">
            Whether you formulate beverages, snacks, nutraceuticals or personal care, our team
            matches the right ingredient, spec and volume for your production line.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            ['120+', 'Verified Suppliers'],
            ['6', 'Ingredient Categories'],
            ['FSSAI', 'Compliant Sourcing'],
            ['24h', 'Quote Response'],
          ].map(([stat, label]) => (
            <div key={label} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-display text-2xl md:text-3xl">{stat}</p>
              <p className="mt-2 font-body text-xs uppercase tracking-[0.2em] text-ink/60">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
