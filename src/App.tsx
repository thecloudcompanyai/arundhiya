import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import CinematicHero from '@/components/CinematicHero';
import ExploreIngredients from '@/components/ExploreIngredients';
import Catalogue from '@/components/Catalogue';
import About from '@/components/About';
import Industries from '@/components/Industries';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import ProductsPage from '@/components/ProductsPage';
import { CATEGORIES } from '@/lib/data';

type Page = 'home' | 'products';
type Theme = 'light' | 'dark' | 'neon';

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [productCategory, setProductCategory] = useState<string | undefined>();
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const savedTheme = window.localStorage.getItem('arundhiya-theme');
    return savedTheme === 'dark' || savedTheme === 'neon' ? savedTheme : 'light';
  });
  const darkMode = theme === 'dark';
  const neonMode = theme === 'neon';
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string | undefined>();

  useEffect(() => {
    document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
    document.body.classList.toggle('app-dark', darkMode);
    document.body.classList.toggle('app-neon', neonMode);
    window.localStorage.setItem('arundhiya-theme', theme);
  }, [darkMode, neonMode, theme]);

  useEffect(() => {
    let cancelled = false;
    const urls = CATEGORIES.flatMap((category) => [category.heroImage, category.cardImage]);
    Promise.all(urls.map(preload)).then(() => {
      if (!cancelled) document.documentElement.style.setProperty('--images-loaded', '1');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const openQuote = useCallback(() => {
    setQuoteCategory(undefined);
    setQuoteOpen(true);
  }, []);

  const openProducts = useCallback((categoryId?: string) => {
    setProductCategory(categoryId);
    setPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigate = useCallback((label: string) => {
    const id = label.toLowerCase();
    if (id === 'ingredients') {
      openProducts();
      return;
    }
    setPage('home');
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }, [openProducts]);

  const backToHome = useCallback(() => {
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div
      className={`site-shell font-body antialiased ${
        darkMode ? 'theme-dark' : neonMode ? 'theme-neon' : 'theme-light'
      }`}
    >
      <Navbar
        onQuote={openQuote}
        onNavigate={navigate}
        productsPage={page === 'products'}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        onToggleNeon={() => setTheme((current) => (current === 'neon' ? 'light' : 'neon'))}
      />
      {page === 'products' ? (
        <ProductsPage onBack={backToHome} initialCategory={productCategory} />
      ) : (
        <>
          <main>
            <CinematicHero onExplore={() => openProducts()} onQuote={openQuote} />
            <ExploreIngredients onSelect={openProducts} />
            <Catalogue />
            <About />
            <Industries />
          </main>
          <Footer onQuote={openQuote} />
        </>
      )}
      {page === 'products' && <Footer onQuote={openQuote} />}
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultCategory={quoteCategory}
      />
    </div>
  );
}
