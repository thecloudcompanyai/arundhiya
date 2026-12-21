import { useEffect, useState } from 'react';
const LINKS = ['Home', 'About', 'Ingredients', 'Industries', 'Contact'];

export default function Navbar({
  onQuote,
  onNavigate,
  productsPage,
}: {
  onQuote: () => void;
  onNavigate: (label: string) => void;
  productsPage: boolean;
}) {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (label: string) => {
    setMenuOpen(false);
    onNavigate(label);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || productsPage ? 'bg-ink/95 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button onClick={() => go('Home')} className="flex items-center gap-2 text-white">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white/10 backdrop-blur">
            <img
              src="/Glossy_Gold_and_Green_Leaf_Emblem_(1).png"
              alt="Arundhiya Foods & Naturals"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-condensed text-sm font-semibold uppercase tracking-[0.18em]">
              Arundhiya
            </span>
            <span className="block font-body text-[10px] uppercase tracking-[0.28em] text-white/70">
              Foods & Naturals
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l}>
              <button
                onClick={() => go(l)}
                className="font-body text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={onQuote}
            className="hidden rounded-full bg-white px-5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-cream md:block"
          >
            Request a Quote
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white lg:hidden"
          >
            <span className="text-lg leading-none">{menuOpen ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="bg-ink/95 px-6 pb-6 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <li key={l}>
                <button
                  onClick={() => go(l)}
                  className="font-body text-sm uppercase tracking-[0.2em] text-white/85"
                >
                  {l}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onQuote();
                }}
                className="rounded-full bg-white px-5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-ink"
              >
                Request a Quote
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
