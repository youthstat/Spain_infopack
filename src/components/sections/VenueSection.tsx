import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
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
  const currentPhoto = VENUE_PHOTOS[photoIndex] ?? VENUE_PHOTOS[0];

  const goTo = (next: number) => {
    setPhotoIndex((next + VENUE_PHOTOS.length) % VENUE_PHOTOS.length);
  };

  return (
    <section
      id="venue"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/20 pb-2">
          <span className="mono-kicker text-charcoal/75 whitespace-nowrap">
            BASE CAMP · THE VENUE
          </span>
          <span className="mono-kicker text-signal whitespace-nowrap">
            VILLANUEVA DEL TRABUCO · MALAGA PROVINCE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Left Column: Albergue Cien Canos Key Participant Info */}
          <div className="md:col-span-7 flex flex-col justify-between gap-3.5 border border-charcoal/25 bg-paper-bright p-5">
            <div className="flex flex-col gap-2.5">
              <div>
                <h2 className="poster-section-title text-charcoal text-balance">
                  ALBERGUE <span className="text-signal">CIEN CANOS</span>
                </h2>
                <p className="editorial-slogan text-2xl text-charcoal/85 mt-1">
                  hilltop hostel overlooking villanueva del trabuco
                </p>
              </div>

              <span className="mono-kicker text-charcoal/75">
                {VENUE_ADDRESS}
              </span>

              <p className="font-body text-[0.9375rem] leading-snug text-charcoal/85 text-pretty">
                We stay at <strong className="font-bold text-signal">{VENUE_NAME}</strong> in
                Villanueva del Trabuco. Shared rooms and full-board meals are covered 100% by the
                Erasmus+ grant during 5-12 April 2027.
              </p>

              {/* Essential Facilities List */}
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {VENUE_FACILITIES.map((facility) => (
                  <div
                    key={facility}
                    className="border border-charcoal/20 bg-paper px-2.5 py-1.5 font-body text-xs font-semibold text-charcoal/90"
                  >
                    {facility}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-charcoal/20">
              <span className="mono-kicker text-charcoal/65">
                100% COVERED BY ERASMUS+
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={VENUE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-charcoal bg-paper px-3 py-1.5 text-charcoal font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] hover:bg-charcoal hover:text-paper transition-colors whitespace-nowrap"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={VENUE_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-signal bg-signal px-3 py-1.5 text-paper font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] hover:bg-charcoal hover:border-charcoal transition-colors whitespace-nowrap"
                >
                  <span>Website</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Photo Preview Never Exceeding Adjacent Info Block */}
          <div className="md:col-span-5 border border-charcoal/30 bg-charcoal text-paper flex flex-col overflow-hidden">
            <div className="relative h-[11.5rem] sm:h-[13rem] overflow-hidden">
              <div
                className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${photoIndex * 100}%)` }}
              >
                {VENUE_PHOTOS.map((photo) => (
                  <div key={photo.id} className="w-full h-full shrink-0 relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-center block"
                    />
                  </div>
                ))}
              </div>

              {/* Hairline Progress Segment Indicators */}
              <div
                className="absolute inset-x-0 bottom-0 z-10 flex gap-1.5 px-3 pb-2 pt-6 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent"
                aria-label="Venue photo selector"
              >
                {VENUE_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View venue photo: ${photo.caption}`}
                    aria-current={idx === photoIndex ? 'true' : undefined}
                    className="flex-1 py-1 cursor-pointer group"
                  >
                    <span
                      className={`block h-[3px] w-full transition-colors ${
                        idx === photoIndex ? 'bg-paper' : 'bg-paper/35 group-hover:bg-paper/70'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-paper px-3.5 py-2 flex items-center justify-between gap-2.5 border-t border-charcoal">
              <p className="font-body text-xs font-bold text-charcoal truncate">
                {currentPhoto.caption}
              </p>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(photoIndex - 1)}
                  aria-label="Previous venue photo"
                  className="inline-flex h-7 w-7 items-center justify-center border border-charcoal/30 bg-paper-bright text-charcoal hover:bg-signal hover:text-paper hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(photoIndex + 1)}
                  aria-label="Next venue photo"
                  className="inline-flex h-7 w-7 items-center justify-center border border-charcoal/30 bg-paper-bright text-charcoal hover:bg-signal hover:text-paper hover:border-signal transition-colors cursor-pointer"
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
