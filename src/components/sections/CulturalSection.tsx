import { ChevronLeft, ChevronRight, Info, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { CULTURAL_PHOTOS, SOUVENIR_EXAMPLES } from '../../data/infopackData';

export function CulturalSection() {
  const [infoOpen, setInfoOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const swipeStartX = useRef<number | null>(null);

  const totalSlides = CULTURAL_PHOTOS.length;
  const activePhoto = CULTURAL_PHOTOS[currentSlide] ?? CULTURAL_PHOTOS[0];

  const goToSlide = (index: number, dir?: number) => {
    setDirection(dir ?? (index > currentSlide ? 1 : -1));
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (!infoOpen && !lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInfoOpen(false);
        setLightboxOpen(false);
      } else if (lightboxOpen && e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else if (lightboxOpen && e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoOpen, lightboxOpen, totalSlides]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const diff = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(diff) > 35) {
      goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1, diff < 0 ? 1 : -1);
    }
  };

  const marqueeStickers = [...SOUVENIR_EXAMPLES, ...SOUVENIR_EXAMPLES];

  return (
    <section
      id="cultural"
      className="bg-marine text-paper border-b border-paper/25"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/25 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/80 whitespace-nowrap">
            CULTURAL EXCHANGE · EVENINGS
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper whitespace-nowrap">
            BRING YOUR FLAG · SOUVENIR SWAP
          </span>
        </div>

        {/* Top Row: Cultural Evenings + Modern Sharp-Cornered Carousel Frame */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-start pt-2 sm:pt-0">
          <div className="col-span-6 flex flex-col gap-2 sm:gap-3.5 min-w-0">
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                CULTURAL <span className="bg-paper text-marine px-1.5 sm:px-2 inline-block">NIGHTS &amp; SWAP</span>
              </h2>
              <p className="editorial-slogan text-base sm:text-2xl text-paper/85 mt-0.5 sm:mt-1">
                stories, flavours and traditions shared
              </p>
            </div>
            <p className="font-body text-[0.625rem] sm:text-[0.9375rem] leading-snug text-paper/90 text-pretty">
              Evenings are for sharing who we are beyond sessions: stories, music, traditions, and a
              warm souvenir exchange between all six countries.
            </p>

            <article className="border-t border-paper/30 pt-2 sm:pt-3 flex flex-col gap-1 sm:gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/80">
                  CULTURAL EVENINGS
                </span>
                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  aria-label="More details about Cultural Evenings"
                  title="More details"
                  className="inline-flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center border border-paper/40 bg-marine-deep text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer shrink-0"
                >
                  <Info className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                </button>
              </div>
              <h3 className="font-body text-xs sm:text-base font-bold text-paper">
                Share Your Heritage
              </h3>
              <p className="font-body text-[0.5625rem] sm:text-[0.8125rem] leading-snug text-paper/85">
                Present your country interactively through traditional songs, dances, customs,
                national attire, and local food tastings. Bring your national flag and let others
                truly feel your culture&apos;s atmosphere.
              </p>
            </article>
          </div>

          {/* Modern Sharp-Cornered Photo Carousel (No Bottom Indicator Lines) */}
          <div className="col-span-6 flex justify-center md:justify-end">
            <div
              className="relative w-full max-w-[26.5rem] h-[11.5rem] sm:h-[17.5rem] overflow-hidden border border-paper/35 bg-charcoal shadow-[0_18px_36px_rgba(0,0,0,0.4)] select-none touch-pan-y group"
              role="region"
              aria-roledescription="carousel"
              aria-label="Cultural Evening photos"
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1, -1);
                if (e.key === 'ArrowRight') goToSlide(currentSlide + 1, 1);
              }}
            >
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40, scale: 1.03 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -40, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ objectPosition: activePhoto.objectPosition ?? 'center center' }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              </AnimatePresence>

              {/* Subtle Top-Right Glass Zoom Button */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="View larger cultural evening photo"
                className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md text-paper border border-paper/35 hover:bg-signal hover:border-signal transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </button>

              {/* Soft Bottom Gradient + Modern Glass Overlay Controls */}
              <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent pointer-events-none z-10" />

              <div className="absolute inset-x-2 sm:inset-x-3.5 bottom-2 sm:bottom-3.5 z-20 flex items-center justify-between gap-1.5 sm:gap-3">
                <p className="font-body text-[0.625rem] sm:text-sm font-semibold text-paper drop-shadow-sm truncate">
                  {activePhoto.caption}
                </p>
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => goToSlide(currentSlide - 1, -1)}
                    aria-label="Previous cultural photo"
                    className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(currentSlide + 1, 1)}
                    aria-label="Next cultural photo"
                    className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Souvenir Exchange Row: Background-free Floating Stickers in Auto Continuous Carousel */}
        <article className="border-t border-paper/30 pt-3 sm:pt-4 flex flex-col gap-2.5 sm:gap-3.5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-3">
            <div className="flex flex-col gap-0.5 shrink-0">
              <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/80">
                SOUVENIR EXCHANGE
              </span>
              <h3 className="font-display text-lg sm:text-2xl tracking-wide text-paper uppercase leading-none">
                Bring Something to Swap
              </h3>
            </div>
            <p className="font-body text-[0.625rem] sm:text-[0.8125rem] leading-snug text-paper/85 md:max-w-xl md:text-right">
              We will host a friendly souvenir exchange during the week. Pack small, meaningful
              keepsakes from your home country to trade with fellow participants.
            </p>
          </div>

          <div
            className="relative overflow-hidden py-1"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
            }}
          >
            <div className="animate-souvenir-marquee gap-6 sm:gap-12 items-center">
              {marqueeStickers.map((item, idx) => (
                <div
                  key={`${item.code}-${idx}`}
                  className="h-14 sm:h-24 w-16 sm:w-28 shrink-0 flex items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <img
                    src={item.image}
                    alt={`Souvenir example: ${item.label}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.38)]"
                  />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* Cultural Evening Details Modal */}
      {infoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cultural-info-title"
          className="fixed inset-0 z-50 bg-charcoal/85 flex items-center justify-center p-4"
          onClick={() => setInfoOpen(false)}
        >
          <div
            className="relative max-w-xl w-full bg-paper text-charcoal border border-charcoal p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-charcoal/25 pb-3">
              <div>
                <span className="mono-kicker text-signal block">CULTURAL EXCHANGE GUIDE</span>
                <h3
                  id="cultural-info-title"
                  className="font-display text-2xl uppercase tracking-wide text-charcoal mt-0.5"
                >
                  About the Cultural Evenings
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Close cultural evening details"
                className="h-8 w-8 inline-flex items-center justify-center border border-charcoal bg-paper-bright text-charcoal hover:bg-signal hover:text-paper transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 font-body text-[0.875rem] leading-snug text-charcoal/85">
              <p>
                A Cultural Evening is an opportunity to present your country and share its culture,
                traditions, and national heritage with fellow participants.
              </p>
              <p>
                Each national team can showcase the most interesting sides of its culture in a
                creative and interactive way: traditional songs and dances, national attire, stories
                about customs, holidays, and history, as well as tasting traditional food and
                drinks.
              </p>
              <p>
                You can use music, videos, photos, national symbols, traditional objects, and other
                creative elements to make your presentation engaging and memorable.
              </p>
              <div className="bg-paper-bright border border-charcoal px-3.5 py-2.5 text-xs text-charcoal">
                <strong className="mono-kicker text-signal mr-1.5">MAIN IDEA:</strong>
                Not just to talk about your country, but to give others a chance to feel its
                atmosphere, understand your culture better, and discover something new.
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-charcoal/25">
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="bg-charcoal px-4 py-2 text-paper font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] hover:bg-signal transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cultural Evening Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-charcoal border border-paper/40"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="w-full max-h-[75vh] object-contain bg-charcoal"
            />
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-paper/25">
              <div>
                <p className="mono-kicker text-signal-bright">Cultural Evenings</p>
                <p className="font-body text-base font-bold text-paper">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide - 1)}
                  aria-label="Previous photo"
                  className="h-9 w-9 inline-flex items-center justify-center border border-paper/30 bg-charcoal-soft text-paper hover:bg-marine cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide + 1)}
                  aria-label="Next photo"
                  className="h-9 w-9 inline-flex items-center justify-center border border-paper/30 bg-charcoal-soft text-paper hover:bg-marine cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery"
                  className="h-9 w-9 inline-flex items-center justify-center bg-signal text-paper hover:bg-signal-dark cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
