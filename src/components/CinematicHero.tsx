import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { CATEGORIES } from '@/lib/data';

const TYPE_IN = 0.9;
const IMAGE_IN = 1;
const EXIT = 0.85;

export default function CinematicHero({
  onExplore,
  onQuote,
}: {
  onExplore: () => void;
  onQuote: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);
  const finalTitleRef = useRef<HTMLDivElement>(null);
  const finalImageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scene, setScene] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  const mobile = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches,
    []
  );

  useEffect(() => {
    const texts = textRefs.current.filter(Boolean) as HTMLDivElement[];
    const imgs = imgRefs.current.filter(Boolean) as HTMLDivElement[];
    const bgs = bgRefs.current.filter(Boolean) as HTMLDivElement[];
    const finalElement = finalRef.current;
    const finalTitle = finalTitleRef.current;
    const finalImages = finalImageRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!texts.length || !imgs.length || !bgs.length || !finalElement || !finalTitle) return;

    const ctx = gsap.context(() => {
      gsap.set(bgs, { autoAlpha: 0 });
      gsap.set(bgs[0], { autoAlpha: 1 });
      gsap.set(texts, { autoAlpha: 0, willChange: 'transform, opacity' });
      gsap.set(imgs, { autoAlpha: 0, willChange: 'transform, opacity' });
      gsap.set(finalElement, { autoAlpha: 0 });
      gsap.set(finalTitle, { autoAlpha: 0, xPercent: -18 });
      finalImages.forEach((image, i) =>
        gsap.set(image, {
          autoAlpha: 0,
          y: mobile ? 0 : 36,
          x: mobile ? (i % 2 === 0 ? -60 : 60) : 0,
          scale: 0.82,
        })
      );

      if (reduced) {
        texts.forEach((text, i) => gsap.set(text, { autoAlpha: 0 }));
        imgs.forEach((image, i) => gsap.set(image, { autoAlpha: 0 }));
        gsap.set(finalElement, { autoAlpha: 1 });
        gsap.set(finalTitle, { autoAlpha: 1, xPercent: 0 });
        gsap.set(finalImages, { autoAlpha: 1, y: 0, x: 0, scale: 1 });
        setScene(CATEGORIES.length);
        setIntroDone(true);
        return;
      }

      const timeline = gsap.timeline({ onComplete: () => setScene(CATEGORIES.length) });
      CATEGORIES.forEach((_, i) => {
        const next = (i + 1) % CATEGORIES.length;
        const label = `scene-${i}`;
        timeline
          .addLabel(label)
          .fromTo(
            texts[i],
            { autoAlpha: 0, xPercent: -110, scale: 1.08 },
            { autoAlpha: 1, xPercent: 0, scale: 1, duration: TYPE_IN, ease: 'power3.out' },
            label
          )
          .fromTo(
            imgs[i],
            {
              autoAlpha: 0,
              yPercent: mobile ? 0 : 52,
              xPercent: mobile ? (i % 2 === 0 ? -70 : 70) : 8,
              scale: 0.88,
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              xPercent: 0,
              scale: 1,
              duration: IMAGE_IN,
              ease: 'power3.out',
            },
            `${label}+=0.42`
          )
          .to(
            imgs[i],
            {
              yPercent: mobile ? -1 : -2,
              xPercent: mobile ? (i % 2 === 0 ? 2 : -2) : 0,
              duration: 0.8,
              yoyo: true,
              repeat: 1,
              ease: 'sine.inOut',
            },
            `${label}+=1.7`
          )
          .to(
            imgs[i],
            {
              autoAlpha: 0,
              yPercent: mobile ? 0 : -44,
              xPercent: mobile ? (i % 2 === 0 ? 70 : -70) : 6,
              scale: 1.05,
              duration: EXIT,
              ease: 'power2.in',
            },
            `${label}+=3.4`
          )
          .to(
            texts[i],
            { autoAlpha: 0, xPercent: 90, duration: EXIT * 0.8, ease: 'power2.in' },
            `${label}+=3.55`
          )
          .to(bgs[next], { autoAlpha: 1, duration: EXIT, ease: 'power1.inOut' }, `${label}+=3.7`)
          .add(() => setScene(next), `${label}+=3.9`);
      });

      timeline
        .to(finalElement, { autoAlpha: 1, duration: 0.9, ease: 'power2.out' }, '+=0.4')
        .to(finalTitle, { autoAlpha: 1, xPercent: 0, duration: 0.8, ease: 'power3.out' }, '<0.15')
        .to(
          finalImages,
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.16,
            ease: 'back.out(1.4)',
          },
          '<0.2'
        )
        .to({}, { duration: 3.5 });
    }, rootRef);

    setIntroDone(true);
    return () => ctx.revert();
  }, [reduced]);

  const isFinal = scene === CATEGORIES.length;
  const activeLabel = isFinal ? 'ARUNDHIYA FOODS & NATURALS' : CATEGORIES[scene]?.name;

  return (
    <section
      ref={rootRef}
      aria-label="Featured ingredient categories"
      className="relative h-screen w-full overflow-hidden"
    >
      {CATEGORIES.map((category, i) => (
        <div
          key={category.id}
          ref={(element) => (bgRefs.current[i] = element)}
          className="absolute inset-0"
          style={{ backgroundColor: category.color }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.35)_100%)]" />

      {CATEGORIES.map((category, i) => (
        <div
          key={`text-${category.id}`}
          ref={(element) => (textRefs.current[i] = element)}
          className="pointer-events-none absolute bottom-auto left-0 top-[43%] z-10 flex h-[25%] w-full items-center justify-start pl-6 pr-4 sm:top-[42%] sm:h-[28%] sm:pl-10 md:bottom-0 md:top-0 md:h-auto md:w-[58%] md:pr-2 lg:w-[54%] lg:pl-[7vw]"
        >
          <h2
            className="max-w-full font-display uppercase leading-[0.88] tracking-[-0.06em] text-white/95 select-none"
            style={{
              fontSize: category.headline.length > 12
                ? mobile
                  ? 'clamp(2.5rem, 8.8vw, 4.4rem)'
                  : 'clamp(3.1rem, 6.3vw, 7.5rem)'
                : mobile
                  ? 'clamp(3.6rem, 18vw, 8rem)'
                  : 'clamp(4rem, 12vw, 13rem)',
            }}
          >
            {category.headline}
          </h2>
        </div>
      ))}

      {CATEGORIES.map((category, i) => (
        <div
          key={`image-${category.id}`}
          ref={(element) => (imgRefs.current[i] = element)}
          className="pointer-events-none absolute left-0 right-0 top-[5%] z-20 flex h-[36%] w-full items-center justify-center px-3 sm:top-[4%] sm:h-[39%] sm:px-4 md:bottom-0 md:left-auto md:right-[-7%] md:top-0 md:h-auto md:w-[68%] lg:right-[-2%] lg:w-[60%] lg:px-8"
        >
          <div className="relative w-full max-w-[780px]">
            <div
              className="absolute -inset-16"
              style={{
                background: `radial-gradient(closest-side, ${category.colorLight}B3 0%, ${category.colorLight}40 45%, transparent 72%)`,
              }}
            />
            <img
              src={category.heroImage}
              alt={category.name}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding="async"
              className="relative mx-auto block max-h-[34vh] w-full object-contain md:max-h-[68vh]"
            />
            <div
              className="absolute -bottom-6 left-1/2 h-16 w-3/4 -translate-x-1/2 md:-bottom-10 md:h-20"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.18) 55%, transparent 75%)',
              }}
            />
          </div>
        </div>
      ))}

      <div
        ref={finalRef}
        className="absolute inset-0 z-[25] flex items-center overflow-hidden bg-[#0E120D] px-5 py-20 sm:px-10 lg:px-[7vw]"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 md:flex-row md:justify-between md:gap-12">
          <div ref={finalTitleRef} className="order-2 max-w-md text-center md:order-1 md:text-left">
            <p className="font-body text-xs uppercase tracking-[0.35em] text-emerald-300">
              Our natural world
            </p>
            <h2 className="mt-3 font-display text-3xl uppercase leading-[0.94] tracking-[-0.04em] text-white sm:mt-4 sm:text-5xl lg:text-7xl">
              One partner.
              <br />
              Six ways to
              <br />
              source nature.
            </h2>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-white/60">
              From vibrant powders to pure oils and botanicals, Arundhiya brings the ingredients
              behind better products together.
            </p>
            <button
              onClick={onExplore}
              className="mt-7 rounded-full bg-white px-6 py-3 font-condensed text-sm font-semibold uppercase tracking-widest text-ink transition hover:bg-cream"
            >
              Explore Our Portfolio
            </button>
          </div>

          <div className="order-1 grid w-full max-w-[460px] grid-cols-3 gap-2 sm:order-2 sm:gap-3">
            {CATEGORIES.map((category, i) => (
              <div
                key={`final-${category.id}`}
                ref={(element) => (finalImageRefs.current[i] = element)}
                className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] p-1 sm:rounded-2xl sm:p-2"
                style={{ backgroundColor: `${category.color}AA` }}
              >
                <img
                  src={category.heroImage}
                  alt={category.name}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-2 text-center font-condensed text-[9px] uppercase tracking-[0.13em] text-white sm:text-[10px]">
                  {category.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/70 via-black/25 to-transparent pb-6 pt-16 transition-opacity duration-500 sm:pb-8 sm:pt-24 ${
          isFinal ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md text-center lg:text-left">
            <p
              className="font-body text-xs uppercase tracking-[0.3em] text-white/70 transition-opacity duration-500"
              style={{ opacity: introDone ? 1 : 0 }}
            >
              {activeLabel}
            </p>
            <h1 className="mt-2 font-body text-lg font-medium leading-snug text-white sm:text-xl md:text-2xl">
              Your Trusted Partner for Natural & Bio-Ingredient Sourcing
            </h1>
            <p className="mt-2 hidden font-body text-sm text-white/70 sm:block">
              Connecting manufacturers with quality natural ingredients through trusted sourcing partnerships.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-3 transition-opacity duration-500"
            style={{ opacity: introDone ? 1 : 0 }}
          >
            <button
              onClick={onExplore}
              className="group rounded-full bg-white px-5 py-2.5 font-condensed text-xs font-semibold uppercase tracking-widest text-ink transition hover:bg-cream sm:px-6 sm:py-3 sm:text-sm"
            >
              Explore Our Portfolio
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={onQuote}
              className="rounded-full border border-white/40 px-5 py-2.5 font-condensed text-xs font-semibold uppercase tracking-widest text-white transition hover:border-white hover:bg-white/10 sm:px-6 sm:py-3 sm:text-sm"
            >
              Request a Quote
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 sm:mt-6">
          {CATEGORIES.map((category, i) => (
            <span
              key={category.id}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: i === scene ? 32 : 12,
                backgroundColor: i === scene ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.35)',
              }}
            />
          ))}
          <span
            className="h-1 rounded-full transition-all duration-500"
            style={{
              width: isFinal ? 32 : 12,
              backgroundColor: isFinal ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.35)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
