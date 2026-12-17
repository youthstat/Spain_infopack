import { ChevronLeft, ChevronRight, ExternalLink, MapPin } from 'lucide-react';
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

  const photoCounter = `${String(photoIndex + 1).padStart(2, '0')} / ${String(VENUE_PHOTOS.length).padStart(2, '0')}`;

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

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch pt-2 sm:pt-0">
          {/* Top/Left Block: Editorial Collage Venue Card */}
          <div className="sm:col-span-7 flex flex-col justify-between gap-3.5 border-2 border-charcoal bg-paper-bright shadow-[5px_5px_0_#22211F] min-w-0">
            <div className="h-1.5 w-full bg-signal border-b-2 border-charcoal" />

            <div className="px-4 pb-4 sm:px-5 sm:pb-5 flex-1 flex flex-col justify-between gap-3.5">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block bg-signal text-paper border border-charcoal px-2 py-0.5 font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] shadow-[2px_2px_0_#22211F]">
                    THE VENUE · ACCOMMODATION
                  </span>
                  <span className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-marine">
                    HILLTOP HOSTEL
                  </span>
                </div>

                <div>
                  <h2 className="poster-section-title text-charcoal text-balance">
                    ALBERGUE <span className="text-signal">CIEN CANOS</span>
                  </h2>
                  <p className="editorial-slogan text-lg sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
                    our exchange venue · hilltop hostel in villanueva del trabuco
                  </p>
                </div>

                <div className="flex items-start gap-2 border border-charcoal/30 bg-paper px-2.5 py-2">
                  <MapPin className="h-4 w-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-mono text-[0.875rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] text-charcoal/85 leading-snug">
                    {VENUE_ADDRESS}
                  </span>
                </div>

                <p className="font-body text-[1.1875rem] sm:text-[1.0625rem] leading-snug text-charcoal/85 text-pretty">
                  Our venue is <strong className="font-bold text-signal">{VENUE_NAME}</strong> in
                  Villanueva del Trabuco. Shared rooms and full-board meals are covered 100% by the
                  Erasmus+ grant during 6-15 April 2027.
                </p>

                {/* Essential Facilities Stamps */}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  {VENUE_FACILITIES.map((facility, idx) => (
                    <div
                      key={facility}
                      className="border border-charcoal bg-paper px-2.5 py-2 shadow-[2px_2px_0_#22211F] flex items-center gap-2 min-w-0"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 ${
                          idx % 2 === 0 ? 'bg-signal' : 'bg-marine'
                        }`}
                      />
                      <span className="font-body text-[1.0625rem] sm:text-[0.8125rem] font-semibold text-charcoal leading-tight">
                        {facility}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t-2 border-charcoal/20">
                <span className="font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/70">
                  100% COVERED BY ERASMUS+
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={VENUE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border-2 border-charcoal bg-paper px-3 py-1.5 text-charcoal font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] shadow-[3px_3px_0_#22211F] hover:bg-charcoal hover:text-paper transition-colors whitespace-nowrap"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VENUE_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border-2 border-charcoal bg-signal px-3 py-1.5 text-paper font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] shadow-[3px_3px_0_#22211F] hover:bg-charcoal transition-colors whitespace-nowrap"
                  >
                    <span>Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom/Right Block: Polaroid / Museum-Mat Collage Photo Frame */}
          <div className="sm:col-span-5 flex flex-col">
            <div className="relative flex-1 p-2 sm:p-2.5 bg-paper-bright border-2 border-charcoal shadow-[6px_6px_0_#22211F] flex flex-col justify-between gap-2.5">
              {/* Subtle Paper Masking Tape Collage Strips */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-5 z-30 h-3.5 w-11 bg-paper-dim/95 border border-charcoal/40 -rotate-3 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-6 z-30 h-3.5 w-10 bg-paper-dim/95 border border-charcoal/40 rotate-3 shadow-xs"
              />

              {/* Photo Viewport Inside Crisp 2px Inner Mat Border */}
              <div
                className="relative flex-1 w-full overflow-hidden border-2 border-charcoal bg-charcoal min-h-[15.5rem] sm:min-h-[18.5rem] select-none touch-pan-y group"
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

                {/* Top-Left Archival Photo Index Stamp */}
                <span className="absolute top-2.5 left-2.5 z-20 bg-paper-bright border-2 border-charcoal px-2 py-0.5 font-mono text-[0.6875rem] sm:text-[0.625rem] font-bold uppercase tracking-widest text-charcoal shadow-[2px_2px_0_#22211F] tabular-nums">
                  {photoCounter}
                </span>
              </div>

              {/* Clean Editorial Museum-Mat Caption & Navigation Strip Below Photo */}
              <div className="flex items-center justify-between gap-2.5 pt-0.5 px-0.5">
                <div className="min-w-0">
                  <span className="font-mono text-[0.625rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.12em] text-signal block leading-none mb-1">
                    VENUE GALLERY · SWIPE
                  </span>
                  <p className="font-body text-[1rem] sm:text-sm font-bold text-charcoal leading-tight truncate">
                    {currentPhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(photoIndex - 1, -1)}
                    aria-label="Previous venue photo"
                    className="inline-flex h-8 w-8 items-center justify-center bg-paper border-2 border-charcoal text-charcoal shadow-[2px_2px_0_#22211F] hover:bg-signal hover:text-paper transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(photoIndex + 1, 1)}
                    aria-label="Next venue photo"
                    className="inline-flex h-8 w-8 items-center justify-center bg-paper border-2 border-charcoal text-charcoal shadow-[2px_2px_0_#22211F] hover:bg-signal hover:text-paper transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
