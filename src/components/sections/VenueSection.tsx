import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useRef, useState } from 'react';
import {
  VENUE_ADDRESS,
  VENUE_FACILITIES,
  VENUE_MAPS_URL,
  VENUE_NAME,
  VENUE_PHOTOS,
  VENUE_WEBSITE_URL,
} from '../../data/infopackData';

export function VenueSection() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const swipeStartX = useRef<number | null>(null);
  const currentPhoto = VENUE_PHOTOS[photoIndex] ?? VENUE_PHOTOS[0];

  const goTo = (next: number, dir?: number) => {
    const resolvedDir = dir ?? (next > photoIndex ? 1 : -1);
    setDirection(resolvedDir);
    setPhotoIndex((next + VENUE_PHOTOS.length) % VENUE_PHOTOS.length);
  };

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
      goTo(diff < 0 ? photoIndex + 1 : photoIndex - 1, diff < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="venue"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/20 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            BASE CAMP · THE VENUE
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            VILLANUEVA DEL TRABUCO · MALAGA PROVINCE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-5 items-stretch pt-2 sm:pt-0">
          {/* Top/Left Block: Albergue Cien Canos Key Participant Info */}
          <div className="sm:col-span-7 flex flex-col justify-between gap-3 sm:gap-3.5 border border-charcoal/25 bg-paper-bright p-4 sm:p-5 min-w-0">
            <div className="flex flex-col gap-2 sm:gap-2.5">
              <div>
                <span className="font-mono text-[0.875rem] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-signal block mb-1">
                  THE VENUE · ACCOMMODATION
                </span>
                <h2 className="poster-section-title text-charcoal text-balance">
                  ALBERGUE <span className="text-signal">CIEN CANOS</span>
                </h2>
                <p className="editorial-slogan text-lg sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
                  our exchange venue · hilltop hostel in villanueva del trabuco
                </p>
              </div>

              <span className="font-mono text-[0.9375rem] sm:text-[0.8125rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 leading-tight">
                {VENUE_ADDRESS}
              </span>

              <p className="font-body text-[1.1875rem] sm:text-[1.125rem] leading-snug text-charcoal/85 text-pretty">
                Our venue is <strong className="font-bold text-signal">{VENUE_NAME}</strong> in
                Villanueva del Trabuco. Shared rooms and full-board meals are covered 100% by the
                Erasmus+ grant during 5-12 April 2027.
              </p>

              {/* Essential Facilities List */}
              <div className="grid grid-cols-2 gap-1.5 pt-0.5 sm:pt-1">
                {VENUE_FACILITIES.map((facility) => (
                  <div
                    key={facility}
                    className="border border-charcoal/20 bg-paper px-2.5 py-2 sm:py-1.5 font-body text-[1.125rem] sm:text-[0.8125rem] font-semibold text-charcoal/90 leading-tight"
                  >
                    {facility}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2.5 border-t border-charcoal/20">
              <span className="font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/65">
                100% COVERED BY ERASMUS+
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={VENUE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 border border-charcoal bg-paper px-3 py-1.5 text-charcoal font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] hover:bg-charcoal hover:text-paper transition-colors whitespace-nowrap"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={VENUE_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 border border-signal bg-signal px-3 py-1.5 text-paper font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] hover:bg-charcoal hover:border-charcoal transition-colors whitespace-nowrap"
                >
                  <span>Website</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom/Right Block: Sharp-Cornered Modern Swipeable Photo Carousel */}
          <div
            className="sm:col-span-5 relative overflow-hidden border border-charcoal/30 bg-charcoal shadow-[0_14px_30px_rgba(34,33,31,0.18)] min-h-[16rem] sm:min-h-[19rem] select-none touch-pan-y group"
            role="region"
            aria-roledescription="carousel"
            aria-label="Albergue Cien Canos photos"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.img
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -36, scale: 0.98 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />
            </AnimatePresence>

            {/* Soft Bottom Gradient Scrim + Caption & Sharp Glass Controls */}
            <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent pointer-events-none z-10" />

            <div className="absolute inset-x-2.5 sm:inset-x-3.5 bottom-2.5 sm:bottom-3.5 z-20 flex items-center justify-between gap-2 sm:gap-2.5">
              <p className="font-body text-xs sm:text-sm font-semibold text-paper drop-shadow-sm truncate">
                {currentPhoto.caption}
              </p>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(photoIndex - 1, -1)}
                  aria-label="Previous venue photo"
                  className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(photoIndex + 1, 1)}
                  aria-label="Next venue photo"
                  className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
