import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import CinematicHero from '@/components/CinematicHero';
import ExploreIngredients from '@/components/ExploreIngredients';
import Catalogue from '@/components/Catalogue';
import About from '@/components/About';
import Industries from '@/components/Industries';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { CATEGORIES } from '@/lib/data';

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string | undefined>();

  useEffect(() => {
    let cancelled = false;
    const urls = CATEGORIES.flatMap((c) => [c.heroImage, c.cardImage]);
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

  const scrollToCatalogue = useCallback((categoryId: string) => {
    const index = CATEGORIES.findIndex((c) => c.id === categoryId);
    if (index >= 0) {
      const tabs = document.querySelectorAll('[data-catalogue-tabs] button');
      tabs[index]?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="font-body antialiased">
      <Navbar onQuote={openQuote} />
      <main>
        <CinematicHero
          onExplore={() =>
            document.getElementById('ingredients')?.scrollIntoView({ behavior: 'smooth' })
          }
          onQuote={openQuote}
        />
        <ExploreIngredients onSelect={scrollToCatalogue} />
        <Catalogue />
        <About />
        <Industries />
      </main>
      <Footer onQuote={openQuote} />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultCategory={quoteCategory}
      />
    </div>
  );
}
