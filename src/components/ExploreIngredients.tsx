import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/products';

export default function ExploreIngredients({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  return (
    <section
      id="ingredients"
      className="theme-explore relative overflow-hidden bg-ink px-5 py-24 lg:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[70rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center font-body text-xs uppercase tracking-[0.35em] text-emerald-300"
        >
          Seven Categories · One Trusted Source
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="theme-explore-heading mt-4 text-center font-display text-3xl uppercase leading-tight tracking-tight text-white md:text-5xl"
        >
          Explore Our Ingredients
        </motion.h2>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-7">
          {PRODUCT_CATEGORIES.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => onSelect(c.id)}
              initial={{ opacity: 0, y: 48, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl text-left shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
              style={{ backgroundColor: c.color }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-700 group-hover:scale-110 ${
                    c.image.startsWith('/') ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-condensed text-sm font-semibold uppercase leading-tight tracking-[0.14em] text-white md:text-base">
                  {c.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 font-body text-[10px] uppercase tracking-[0.2em] text-white/60">
                  View Range
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
