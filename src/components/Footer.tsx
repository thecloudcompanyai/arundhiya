import { PRODUCT_CATEGORIES } from '@/lib/products';
import { WHATSAPP_DISPLAY_NUMBER } from '@/lib/contact';

export default function Footer({ onQuote }: { onQuote: () => void }) {
  return (
    <footer id="contact" className="theme-footer bg-ink px-5 pb-10 pt-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="theme-footer-card rounded-3xl bg-emerald-900/40 p-10 text-center md:p-16">
          <h2 className="font-display text-2xl uppercase leading-tight text-white md:text-4xl">
            Ready to Source Better Ingredients?
          </h2>
          <button
            onClick={onQuote}
            className="mt-8 rounded-full bg-white px-8 py-3.5 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-cream"
          >
            Request a Quote
          </button>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-white/10">
                <img
                  src="/Glossy_Gold_and_Green_Leaf_Emblem_(1).png"
                  alt="Arundhiya Foods & Naturals"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Arundhiya
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm text-white/50">
              Your trusted partner for natural & bio-ingredient sourcing.
            </p>
          </div>
          <div>
            <p className="font-condensed text-xs uppercase tracking-[0.25em] text-white/40">Categories</p>
            <ul className="mt-4 space-y-2">
              {PRODUCT_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a
                    href="#ingredients"
                    className="font-body text-sm text-white/70 transition hover:text-white"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-condensed text-xs uppercase tracking-[0.25em] text-white/40">Contact</p>
            <ul className="mt-4 space-y-2 font-body text-sm text-white/70">
              <li>arundhitafoods05@gmail.com</li>
              <li>{WHATSAPP_DISPLAY_NUMBER}</li>
              <li>Coimbatore, Tamil Nadu, India</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-center font-body text-xs text-white/35">
          © {new Date().getFullYear()} Arundhiya Foods & Naturals. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
