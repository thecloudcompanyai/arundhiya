import { Moon, Sparkles, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
const LINKS = ['Home', 'About', 'Ingredients', 'Industries', 'Contact'];

export default function Navbar({
  onQuote,
  onNavigate,
  productsPage,
  theme,
  onToggleTheme,
  onToggleNeon,
}: {
  onQuote: () => void;
  onNavigate: (label: string) => void;
  productsPage: boolean;
  theme: 'light' | 'dark' | 'neon';
  onToggleTheme: () => void;
  onToggleNeon: () => void;
}) {
  const [solid, setSolid] = useState(false);
  const darkMode = theme === 'dark';
  const neonMode = theme === 'neon';
  const solidSurface = solid || productsPage;
  const darkHeader = !solidSurface || darkMode;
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
        solidSurface
          ? darkMode
            ? 'bg-ink/95 backdrop-blur-md'
            : neonMode
              ? 'bg-[#F7FBFF]/90 text-ink backdrop-blur-md shadow-[0_8px_30px_rgba(0,245,212,0.18)]'
              : 'bg-cream/95 text-ink backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button
          onClick={() => go('Home')}
          className={`flex items-center gap-2 ${solid || productsPage ? (darkHeader ? 'text-white' : 'text-ink') : 'text-white'}`}
        >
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
            <span
              className={`block font-body text-[10px] uppercase tracking-[0.28em] ${
                solid || productsPage
                  ? darkHeader
                    ? 'text-white/70'
                    : 'text-ink/60'
                  : 'text-white/70'
              }`}
            >
              Foods & Naturals
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l}>
              <button
                onClick={() => go(l)}
                className={`font-body text-xs uppercase tracking-[0.2em] transition ${
                  solid || productsPage
                    ? darkHeader
                      ? 'text-white/80 hover:text-white'
                      : 'text-ink/70 hover:text-ink'
                    : 'text-white/80 hover:text-white'
                }`}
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
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={darkMode}
            onClick={onToggleTheme}
            className={`grid h-9 w-9 place-items-center rounded-full transition ${
              solid || productsPage
                ? darkHeader
                  ? 'bg-white/15 text-white hover:bg-white/25'
                  : 'bg-ink/10 text-ink hover:bg-ink/15'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            aria-label={neonMode ? 'Turn off neon mode' : 'Turn on neon mode'}
            aria-pressed={neonMode}
            onClick={onToggleNeon}
            className={`grid h-9 w-9 place-items-center rounded-full transition ${
              neonMode
                ? 'bg-[#D7FF38] text-[#071019] shadow-[0_0_18px_rgba(215,255,56,0.65)]'
                : solid || productsPage
                  ? darkHeader
                    ? 'bg-white/15 text-white hover:bg-white/25'
                    : 'bg-ink/10 text-ink hover:bg-ink/15'
                  : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className={`grid h-9 w-9 place-items-center rounded-full lg:hidden ${
              solid || productsPage
                ? darkHeader
                  ? 'bg-white/15 text-white'
                  : 'bg-ink/10 text-ink'
                : 'bg-white/15 text-white'
            }`}
          >
            <span className="text-lg leading-none">{menuOpen ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className={`px-6 pb-6 backdrop-blur-md lg:hidden ${
            neonMode ? 'bg-[#F7FBFF]/95' : darkMode ? 'bg-ink/95' : 'bg-cream/95'
          }`}
        >
          <ul className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <li key={l}>
                <button
                  onClick={() => go(l)}
                  className={`font-body text-sm uppercase tracking-[0.2em] ${
                    darkMode ? 'text-white/85' : 'text-ink/80'
                  }`}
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
                className="rounded-full bg-ink px-5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-white"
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
