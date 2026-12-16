import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { EXPLORE_SPOTS } from '../../data/infopackData';
import { AndalusiaMapFrame } from '../common/AndalusiaMapFrame';

export function ExploreTenerifeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSpot = EXPLORE_SPOTS[activeIndex] ?? EXPLORE_SPOTS[0];

  const goTo = (nextIndex: number) => {
    setActiveIndex((nextIndex + EXPLORE_SPOTS.length) % EXPLORE_SPOTS.length);
  };

  return (
    <section
      id="explore"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/20 pb-2">
          <span className="mono-kicker text-charcoal/75 whitespace-nowrap">
            FREE DAYS · PLACES NEARBY
          </span>
          <span className="mono-kicker text-signal whitespace-nowrap">
            OPTIONAL VISITS · UP TO 2 EXTRA DAYS
          </span>
        </div>

        {/* Section Heading */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          <div className="md:col-span-5">
            <h2 className="poster-section-title text-charcoal leading-none text-balance">
              FREE DAYS <span className="text-signal">IN ANDALUSIA</span>
            </h2>
            <p className="editorial-slogan text-2xl text-charcoal/85 mt-1">
              mountains, white villages and mediterranean coast
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="font-body text-[0.875rem] leading-snug text-charcoal/85 text-pretty">
              Near our exchange location, Andalusia offers historic towns, gorges, and coastal coves
              worth visiting during free time or optional extra days. Tap any pin on the map to
              preview nearby places.
            </p>
          </div>
        </div>

        {/* Equal-Height Top Row: Left Uniform Photo Frame | Right Fixed Black Map Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: City Region Header + Uniform Cropped Photo Matching Map Height */}
          <div className="md:col-span-5 bg-paper-bright border border-charcoal/30 p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-charcoal/20 pb-2">
              <span className="mono-kicker text-signal truncate">
                {activeSpot.cityLabel}
              </span>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous Andalusia destination"
                  className="h-7 w-7 inline-flex items-center justify-center border border-charcoal/35 bg-paper text-charcoal hover:bg-signal hover:text-paper hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next Andalusia destination"
                  className="h-7 w-7 inline-flex items-center justify-center border border-charcoal/35 bg-paper text-charcoal hover:bg-signal hover:text-paper hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Uniform Cropped Photo Box Filling Exact Matched Height */}
            <div className="relative w-full min-h-[15rem] md:min-h-0 md:flex-1 bg-paper-dim border border-charcoal/25 overflow-hidden">
              <img
                src={activeSpot.image}
                alt={`${activeSpot.name}, ${activeSpot.cityLabel}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full md:absolute md:inset-0 object-cover object-center block"
              />
            </div>

            <div className="pt-0.5 flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl md:text-3xl tracking-wide text-charcoal uppercase leading-none">
                {activeSpot.name}
              </h3>
              <span className="mono-kicker text-charcoal/65 truncate">
                {activeSpot.travelTime}
              </span>
            </div>
          </div>

          {/* Right Column: Black Dedicated Map Block */}
          <div className="md:col-span-7 bg-charcoal text-paper border border-charcoal p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-paper/20 pb-2">
              <span className="mono-kicker text-paper truncate">
                ANDALUSIA MAP · CLICK A CITY TO ENLARGE PIN
              </span>
              <span className="mono-kicker text-paper/85 truncate">
                {activeSpot.name}
              </span>
            </div>

            <AndalusiaMapFrame locked>
              {(project) =>
                EXPLORE_SPOTS.map((spot, index) => {
                  const isActive = index === activeIndex;
                  const pos = project(spot.origXPercent, spot.origYPercent);
                  const flipLabelBelow = pos.y < 24;

                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Select ${spot.name} on Andalusia map`}
                      aria-pressed={isActive}
                      style={{
                        left: pos.left,
                        top: pos.top,
                      }}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-[88%] cursor-pointer focus-visible:outline-none group transition-transform duration-200 ${
                        isActive ? 'z-30 scale-[1.32]' : 'z-20 scale-100 hover:scale-110'
                      }`}
                    >
                      <span className="relative flex flex-col items-center">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute -inset-1.5 rounded-full border-2 border-signal animate-ping opacity-45"
                          />
                        )}
                        <span
                          className={`relative rounded-full overflow-hidden border-2 transition-colors duration-150 ${
                            isActive
                              ? 'h-11 w-11 border-signal bg-signal shadow-[0_8px_18px_rgba(0,0,0,0.65)]'
                              : 'h-9 w-9 border-paper bg-charcoal group-hover:border-signal'
                          }`}
                        >
                          <img
                            src={spot.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span
                          aria-hidden="true"
                          className={`-mt-[3px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[9px] ${
                            isActive
                              ? 'border-t-signal'
                              : 'border-t-paper group-hover:border-t-signal'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                            isActive ? 'bg-signal ring-2 ring-paper' : 'bg-paper/90'
                          }`}
                        />
                      </span>

                      <span
                        className={`absolute left-1/2 -translate-x-1/2 ${
                          flipLabelBelow ? 'top-full mt-1' : 'bottom-full mb-1.5'
                        } whitespace-nowrap px-2 py-0.5 rounded-full font-mono text-[0.5625rem] font-bold uppercase border transition-colors ${
                          isActive
                            ? 'bg-signal text-paper border-paper'
                            : 'bg-charcoal/90 text-paper border-paper/45 group-hover:border-paper'
                        }`}
                      >
                        {spot.name}
                      </span>
                    </button>
                  );
                })
              }
            </AndalusiaMapFrame>
          </div>
        </div>

        {/* Full-Width Destination Guide Continuing Cleanly Under Photo & Map */}
        <article className="bg-paper-bright border border-charcoal/30 p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-7 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/20 pb-2">
              <span className="mono-kicker text-signal">
                DESTINATION OVERVIEW · {activeSpot.name}
              </span>
              <span className="mono-kicker text-charcoal/75">
                {activeSpot.cityLabel}
              </span>
            </div>
            <p className="font-body text-[0.9375rem] leading-relaxed text-charcoal/90 text-pretty">
              {activeSpot.description}
            </p>
          </div>

          <div className="md:col-span-5 md:border-l md:border-charcoal/20 md:pl-5 flex flex-col gap-2">
            <span className="mono-kicker text-marine border-b border-charcoal/20 pb-2">
              WHAT TO SEE &amp; DO THERE
            </span>
            <ul className="flex flex-col gap-1.5 list-disc pl-4 font-body text-[0.8125rem] leading-snug text-charcoal/85">
              {activeSpot.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
