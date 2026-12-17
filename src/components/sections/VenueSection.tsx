import { ChevronLeft, ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useRef, useState } from 'react';
import {
  ASSETS,
  VENUE_ADDRESS,
  VENUE_MAPS_URL,
  VENUE_NAME,
  VENUE_PHOTOS,
  VENUE_WEBSITE_URL,
} from '../../data/infopackData';

const VENUE_STICKER_HIGHLIGHTS = [
  {
    id: 'rooms',
    sticker: ASSETS.stickerBunkBed,
    alt: 'Vintage bunk bed sticker',
    title: 'Shared Rooms',
    detail: 'Comfortable bunk rooms & twin sinks',
  },
  {
    id: 'meals',
    sticker: ASSETS.stickerMeals,
    alt: 'Vintage plate and cutlery sticker',
    title: 'Full-Board Meals',
    detail: 'Breakfast, lunch & dinner included daily',
  },
  {
    id: 'wifi',
    sticker: ASSETS.stickerWifi,
    alt: 'Vintage Wi-Fi sticker',
    title: 'Pool & Wi-Fi',
    detail: 'Free Wi-Fi, dining hall & outdoor pool',
  },
  {
    id: 'views',
    sticker: ASSETS.stickerWindowView,
    alt: 'Vintage mountain window view sticker',
    title: 'Hilltop Setting',
    detail: 'Overlooking Villanueva del Trabuco & trails',
  },
] as const;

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
      className="bg-paper text-charcoal border-b border-charcoal/20 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 sm:py-11 flex flex-col gap-5 sm:gap-7">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/25 pb-2">
          <span className="font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            BASE CAMP · THE VENUE
          </span>
          <span className="font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            VILLANUEVA DEL TRABUCO · MALAGA PROVINCE
          </span>
        </div>

        {/* Asymmetric Collage Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Column: Collage Venue Card */}
          <div className="lg:col-span-7 relative flex flex-col justify-between border-2 border-charcoal bg-paper-bright shadow-[6px_6px_0_#22211F] min-w-0">
            {/* Top Signal Bar */}
            <div className="h-2 w-full bg-signal border-b-2 border-charcoal" />

            <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
              {/* Venue Identity Header */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block bg-signal text-paper border border-charcoal px-2.5 py-0.5 font-mono text-[0.8125rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] shadow-[2px_2px_0_#22211F]">
                    THE VENUE · ACCOMMODATION
                  </span>
                  <span className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-marine">
                    HILLTOP HOSTEL
                  </span>
                </div>

                <div>
                  <h2 className="poster-section-title text-charcoal text-balance leading-[0.92]">
                    ALBERGUE <span className="text-signal">CIEN CANOS</span>
                  </h2>
                  <p className="editorial-slogan text-xl sm:text-2xl text-charcoal/85 mt-1">
                    where 36 voices live, cook ideas &amp; wake up to the mountains
                  </p>
                </div>

                {/* Clean Address Strip */}
                <div className="flex items-start gap-2 border-2 border-charcoal/25 bg-paper px-3 py-2.5">
                  <MapPin className="h-4 w-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-mono text-[0.875rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] text-charcoal leading-snug">
                    {VENUE_ADDRESS.replace(/\s*29313\b/, '')}
                  </span>
                </div>

                <p className="font-body text-[1.125rem] sm:text-[1rem] leading-snug sm:leading-relaxed text-charcoal/90 text-pretty">
                  All participants stay together at{' '}
                  <strong className="font-bold text-signal">{VENUE_NAME}</strong>. Shared accommodation
                  and full-board meals are <strong className="font-bold">100% covered by Erasmus+</strong>{' '}
                  for the full exchange (6–15 April 2027).
                </p>

                {/* 4 Tactile Vintage Sticker Facility Tiles */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {VENUE_STICKER_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.id}
                      className="border-2 border-charcoal bg-paper px-2.5 py-2 shadow-[3px_3px_0_#22211F] flex items-center gap-2.5 min-w-0"
                    >
                      <img
                        src={item.sticker}
                        alt={item.alt}
                        loading="lazy"
                        className="h-10 w-10 sm:h-11 sm:w-11 object-contain shrink-0 drop-shadow-[1px_2px_0_rgba(34,33,31,0.22)]"
                      />
                      <div className="min-w-0">
                        <span className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-signal block leading-tight truncate">
                          {item.title}
                        </span>
                        <span className="font-body text-[0.9375rem] sm:text-[0.75rem] font-semibold text-charcoal/85 leading-tight block mt-0.5">
                          {item.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Strip with Room Key Sticker + Venue Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-charcoal/20">
                <div className="flex items-center gap-2.5">
                  <img
                    src={ASSETS.stickerRoomKey}
                    alt=""
                    aria-hidden="true"
                    className="h-10 w-10 sm:h-11 sm:w-11 object-contain -rotate-6 drop-shadow-[1px_2px_0_rgba(34,33,31,0.28)] shrink-0"
                  />
                  <div>
                    <span className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-charcoal block leading-tight">
                      ZERO STAY FEE
                    </span>
                    <span className="font-mono text-[0.6875rem] sm:text-[0.625rem] uppercase tracking-[0.08em] text-charcoal/70 block">
                      6–15 APRIL · 100% COVERED
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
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

          {/* Right Column: Editorial Scrapbook Museum-Mat Photo Frame */}
          <div className="lg:col-span-5 flex flex-col pt-3 lg:pt-0">
            <div className="relative flex-1 bg-paper-bright border-2 border-charcoal p-3 sm:p-3.5 shadow-[8px_8px_0_#22211F] flex flex-col justify-between gap-3">
              {/* Top Scrapbook Masking Tape Collage Strips */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-6 z-30 h-4 w-14 bg-paper-dim border border-charcoal/45 -rotate-3 shadow-[1px_1px_0_rgba(34,33,31,0.2)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 right-7 z-30 h-4 w-12 bg-paper-dim border border-charcoal/45 rotate-2 shadow-[1px_1px_0_rgba(34,33,31,0.2)]"
              />

              {/* Top Poster Strip Inside Mat */}
              <div className="flex items-center justify-between gap-2 px-0.5 pt-1">
                <span className="font-mono text-[0.6875rem] sm:text-[0.625rem] font-bold uppercase tracking-[0.12em] text-charcoal/80">
                  FIELD ARCHIVE · HOSTEL GROUNDS
                </span>
              </div>

              {/* Photo Viewport with Crimson Mounting Photo Corners */}
              <div className="relative flex-1 p-1.5 bg-paper border-2 border-charcoal">
                {/* 4 Crimson Photo-Mounting Corner Tabs */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 z-30 h-3.5 w-3.5 border-t-[3px] border-l-[3px] border-signal"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -right-1 z-30 h-3.5 w-3.5 border-t-[3px] border-r-[3px] border-signal"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -left-1 z-30 h-3.5 w-3.5 border-b-[3px] border-l-[3px] border-signal"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -right-1 z-30 h-3.5 w-3.5 border-b-[3px] border-r-[3px] border-signal"
                />

                <div
                  className="relative w-full h-full overflow-hidden border border-charcoal bg-charcoal min-h-[16.5rem] sm:min-h-[20rem] select-none touch-pan-y cursor-grab active:cursor-grabbing"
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
                </div>
              </div>

              {/* Caption on Left + Number Buttons & Prev/Next Arrows Aligned on Right */}
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-1 px-0.5">
                <div className="min-w-[10rem] flex-1">
                  <span className="font-mono text-[0.625rem] sm:text-[0.5625rem] font-bold uppercase tracking-[0.12em] text-signal block leading-none mb-1">
                    VENUE GALLERY · SWIPE OR SELECT
                  </span>
                  <p className="font-body text-[1.0625rem] sm:text-sm font-bold text-charcoal leading-tight">
                    {currentPhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Numbered Frame Index Stamps (1-4) */}
                  <div className="flex items-center gap-1">
                    {VENUE_PHOTOS.map((photo, idx) => {
                      const active = idx === photoIndex;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                          aria-pressed={active}
                          className={`h-7 px-1.5 border-2 border-charcoal font-mono text-[0.6875rem] font-bold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-signal text-paper shadow-[2px_2px_0_#22211F]'
                              : 'bg-paper text-charcoal hover:bg-paper-dim'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>

                  {/* Arrows Right Beside 1-4 Numbers */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => goTo(photoIndex - 1, -1)}
                      aria-label="Previous venue photo"
                      className="inline-flex h-7 w-7 items-center justify-center bg-paper border-2 border-charcoal text-charcoal shadow-[2px_2px_0_#22211F] hover:bg-signal hover:text-paper transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(photoIndex + 1, 1)}
                      aria-label="Next venue photo"
                      className="inline-flex h-7 w-7 items-center justify-center bg-paper border-2 border-charcoal text-charcoal shadow-[2px_2px_0_#22211F] hover:bg-signal hover:text-paper transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
