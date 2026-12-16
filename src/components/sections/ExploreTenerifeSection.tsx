import { Bus, Car, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useRef, useState } from 'react';
import { EXPLORE_SPOTS, VENUE_COORDS, VENUE_NAME } from '../../data/infopackData';
import { AndalusiaMapFrame } from '../common/AndalusiaMapFrame';

export function ExploreTenerifeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hostelSelected, setHostelSelected] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const activeSpot = EXPLORE_SPOTS[activeIndex] ?? EXPLORE_SPOTS[0];

  const goTo = (nextIndex: number, dir?: number) => {
    const resolvedDir = dir ?? (nextIndex > activeIndex ? 1 : -1);
    setDirection(resolvedDir);
    setHostelSelected(false);
    setActiveIndex((nextIndex + EXPLORE_SPOTS.length) % EXPLORE_SPOTS.length);
  };

  const selectSpot = (index: number) => {
    setDirection(index >= activeIndex ? 1 : -1);
    setHostelSelected(false);
    setActiveIndex(index);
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
      goTo(diff < 0 ? activeIndex + 1 : activeIndex - 1, diff < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="explore"
      className="bg-paper text-charcoal border-b border-charcoal/20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/20 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            FREE DAYS · OUR RECOMMENDATIONS
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            OPTIONAL VISITS · UP TO 2 EXTRA DAYS
          </span>
        </div>

        {/* Section Heading (Desktop 12-Col Layout Preserved on Mobile) */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-end pt-2 sm:pt-0">
          <div className="col-span-5 min-w-0">
            <h2 className="poster-section-title text-charcoal text-balance">
              FREE <span className="text-signal">DAYS</span>
            </h2>
            <p className="editorial-slogan text-base sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
              our recommendations near our location
            </p>
          </div>
          <div className="col-span-7 min-w-0">
            <p className="font-body text-[0.625rem] sm:text-[0.875rem] leading-snug text-charcoal/85 text-pretty">
              Here are a few places near our exchange location that{' '}
              <strong className="font-bold text-charcoal">we recommend</strong> visiting during free
              time or optional extra days. Of course, these are just suggestions —{' '}
              <strong className="font-bold text-signal">
                you can always decide for yourself where to go
              </strong>{' '}
              and explore at your own pace. Tap our hostel or any city pin on the map to see travel
              times by bus or car.
            </p>
          </div>
        </div>

        {/* Equal-Height Row: Left Sharp-Cornered Modern Photo Carousel | Right Black Map Block */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-stretch">
          {/* Left Column: Sharp-Cornered Swipeable Carousel (No Bottom Indicator Lines) */}
          <div
            className="col-span-5 relative overflow-hidden border border-charcoal/30 bg-charcoal shadow-[0_14px_30px_rgba(34,33,31,0.18)] min-h-[12.5rem] sm:min-h-[20rem] select-none touch-pan-y group"
            role="region"
            aria-roledescription="carousel"
            aria-label="Recommended free day destinations"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.img
                key={activeSpot.id}
                src={activeSpot.image}
                alt={`${activeSpot.name}, ${activeSpot.cityLabel}`}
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

            {/* Top-Left Sharp Frosted Region Tag */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 pointer-events-none">
              <span className="inline-block bg-charcoal/70 backdrop-blur-md border border-paper/30 px-1.5 sm:px-2.5 py-0.5 font-mono text-[0.45rem] sm:text-[0.625rem] font-bold uppercase tracking-wider text-paper">
                {activeSpot.cityLabel}
              </span>
            </div>

            {/* Soft Bottom Gradient Scrim + City Overlay & Sharp Glass Controls */}
            <div className="absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-transparent pointer-events-none z-10" />

            <div className="absolute inset-x-2 sm:inset-x-3.5 bottom-2 sm:bottom-3.5 z-20 flex items-end justify-between gap-1.5 sm:gap-2.5">
              <div className="min-w-0 flex flex-col gap-0.5 sm:gap-1">
                <h3 className="font-display text-base sm:text-2xl md:text-3xl tracking-wide text-paper uppercase leading-none drop-shadow-sm truncate">
                  {activeSpot.name}
                </h3>
                <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 font-mono text-[0.45rem] sm:text-[0.625rem] font-bold uppercase text-paper/90">
                  <span className="inline-flex items-center gap-0.5 sm:gap-1">
                    <Bus className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-signal-bright shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeSpot.busTime}</span>
                  </span>
                  <span className="text-paper/45">·</span>
                  <span className="inline-flex items-center gap-0.5 sm:gap-1">
                    <Car className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-paper/85 shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeSpot.carTime}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1, -1)}
                  aria-label="Previous recommended destination"
                  className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1, 1)}
                  aria-label="Next recommended destination"
                  className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center bg-charcoal/65 backdrop-blur-md border border-paper/35 text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Black Dedicated Map Block with Hostel House Pin & Hostel->City Route */}
          <div className="col-span-7 bg-charcoal text-paper border border-charcoal p-2 sm:p-3.5 flex flex-col gap-1.5 sm:gap-2.5 min-w-0">
            <div className="flex items-center justify-between gap-1.5 sm:gap-2 border-b border-paper/20 pb-1.5 sm:pb-2">
              <span className="font-mono text-[0.45rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-paper truncate">
                TAP OUR HOSTEL OR A CITY · BUS &amp; CAR TIME
              </span>
              <span className="font-mono text-[0.45rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-signal-bright truncate">
                {hostelSelected ? VENUE_NAME : `FROM HOSTEL -> ${activeSpot.name}`}
              </span>
            </div>

            <AndalusiaMapFrame locked className="aspect-[4/3]">
              {(project) => {
                const venuePos = project(
                  VENUE_COORDS.origXPercent,
                  VENUE_COORDS.origYPercent,
                );
                const activePos = project(
                  activeSpot.origXPercent,
                  activeSpot.origYPercent,
                );

                return (
                  <>
                    {/* Route Line from Our Hostel (Albergue Cien Canos) -> Selected City */}
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
                    >
                      <line
                        x1={venuePos.x}
                        y1={venuePos.y}
                        x2={activePos.x}
                        y2={activePos.y}
                        stroke="#ECE7DC"
                        strokeWidth="0.9"
                        strokeDasharray="1.8 1.3"
                        opacity="0.92"
                      />
                      <line
                        x1={venuePos.x}
                        y1={venuePos.y}
                        x2={activePos.x}
                        y2={activePos.y}
                        stroke="#D63B2C"
                        strokeWidth="0.45"
                        strokeDasharray="1.8 1.3"
                      />
                    </svg>

                    {/* Our Hostel House Pin (Albergue Cien Canos) */}
                    <button
                      type="button"
                      onClick={() => setHostelSelected((prev) => !prev)}
                      aria-label={`Select our hostel ${VENUE_NAME} to view bus and car times`}
                      aria-pressed={hostelSelected}
                      style={{
                        left: venuePos.left,
                        top: venuePos.top,
                      }}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-[85%] cursor-pointer focus-visible:outline-none group transition-transform duration-200 ${
                        hostelSelected ? 'z-40 scale-115' : 'z-30 hover:scale-110'
                      }`}
                    >
                      <span className="relative flex flex-col items-center">
                        <span
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-full border-2 border-paper/75 animate-ping opacity-40"
                        />
                        <span
                          className={`relative flex h-6 w-6 sm:h-8 sm:w-8 rounded-full items-center justify-center border-2 shadow-lg transition-colors ${
                            hostelSelected
                              ? 'border-paper bg-marine text-paper'
                              : 'border-paper bg-signal text-paper group-hover:bg-marine'
                          }`}
                        >
                          <Home className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="-mt-[2px] w-0 h-0 border-l-[4px] sm:border-l-[5px] border-l-transparent border-r-[4px] sm:border-r-[5px] border-r-transparent border-t-[6px] sm:border-t-[7px] border-t-paper"
                        />
                        <span className="bottom-full mb-1 absolute whitespace-nowrap rounded-full bg-marine border border-paper px-1.5 sm:px-2 py-0.5 font-mono text-[0.42rem] sm:text-[0.5625rem] font-bold uppercase text-paper shadow">
                          Our Hostel
                        </span>
                      </span>
                    </button>

                    {/* Recommended City Pins */}
                    {EXPLORE_SPOTS.map((spot, index) => {
                      const isActive = index === activeIndex;
                      const pos = project(spot.origXPercent, spot.origYPercent);
                      const flipLabelBelow = pos.y < 24;

                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => selectSpot(index)}
                          aria-label={`Select ${spot.name} to view route and bus or car time from our hostel`}
                          aria-pressed={isActive && !hostelSelected}
                          style={{
                            left: pos.left,
                            top: pos.top,
                          }}
                          className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-[88%] cursor-pointer focus-visible:outline-none group transition-transform duration-200 ${
                            isActive ? 'z-30 scale-[1.24]' : 'z-20 scale-100 hover:scale-110'
                          }`}
                        >
                          <span className="relative flex flex-col items-center">
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="absolute -inset-1 sm:-inset-1.5 rounded-full border-2 border-signal animate-ping opacity-45"
                              />
                            )}
                            <span
                              className={`relative rounded-full overflow-hidden border-2 transition-colors duration-150 ${
                                isActive
                                  ? 'h-7 w-7 sm:h-10 sm:w-10 border-signal bg-signal shadow-[0_8px_18px_rgba(0,0,0,0.65)]'
                                  : 'h-6 w-6 sm:h-8 sm:w-8 border-paper bg-charcoal group-hover:border-signal'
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
                              className={`-mt-[3px] w-0 h-0 border-l-[4px] sm:border-l-[5px] border-l-transparent border-r-[4px] sm:border-r-[5px] border-r-transparent border-t-[6px] sm:border-t-[8px] ${
                                isActive
                                  ? 'border-t-signal'
                                  : 'border-t-paper group-hover:border-t-signal'
                              }`}
                            />
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full ${
                                isActive ? 'bg-signal ring-2 ring-paper' : 'bg-paper/90'
                              }`}
                            />
                          </span>

                          <span
                            className={`absolute left-1/2 -translate-x-1/2 ${
                              flipLabelBelow ? 'top-full mt-1' : 'bottom-full mb-1 sm:mb-1.5'
                            } whitespace-nowrap px-1.5 sm:px-2 py-0.5 rounded-full font-mono text-[0.42rem] sm:text-[0.5625rem] font-bold uppercase border transition-colors ${
                              isActive
                                ? 'bg-signal text-paper border-paper'
                                : 'bg-charcoal/90 text-paper border-paper/45 group-hover:border-paper'
                            }`}
                          >
                            {spot.name}
                          </span>
                        </button>
                      );
                    })}

                    {/* Floating Hostel -> City Travel Time Strip Inside Map Bottom-Left */}
                    <div className="pointer-events-none absolute bottom-1.5 sm:bottom-2 left-1.5 sm:left-2.5 z-30 flex flex-wrap items-center gap-1 sm:gap-1.5 bg-charcoal/90 border border-paper/30 px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[0.45rem] sm:text-[0.625rem] font-mono text-paper">
                      <span className="text-signal-bright font-bold uppercase">
                        Hostel → {activeSpot.name}:
                      </span>
                      <span className="inline-flex items-center gap-0.5 sm:gap-1">
                        <Bus className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-paper/85" aria-hidden="true" />
                        {activeSpot.busTime}
                      </span>
                      <span className="text-paper/40">|</span>
                      <span className="inline-flex items-center gap-0.5 sm:gap-1">
                        <Car className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-paper/85" aria-hidden="true" />
                        {activeSpot.carTime}
                      </span>
                    </div>
                  </>
                );
              }}
            </AndalusiaMapFrame>
          </div>
        </div>

        {/* Full-Width Guide: Shows Hostel Routes Table when Hostel Pin Clicked, or Active Destination Details */}
        {hostelSelected ? (
          <article className="bg-paper-bright border border-charcoal/30 p-3 sm:p-5 flex flex-col gap-2.5 sm:gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/20 pb-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-signal" aria-hidden="true" />
                <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal">
                  FROM OUR HOSTEL · {VENUE_NAME} (VILLANUEVA DEL TRABUCO)
                </span>
              </div>
              <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/70">
                TAP ANY CITY BELOW TO PREVIEW IT ON THE MAP
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
              {EXPLORE_SPOTS.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => selectSpot(idx)}
                  className={`text-left border p-2 sm:p-3 flex flex-col gap-1 sm:gap-1.5 transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'border-signal bg-paper'
                      : 'border-charcoal/25 bg-paper hover:border-charcoal'
                  }`}
                >
                  <span className="font-display text-base sm:text-lg uppercase tracking-wide text-charcoal leading-none">
                    {spot.name}
                  </span>
                  <div className="flex flex-col gap-0.5 font-mono text-[0.5625rem] sm:text-[0.6875rem] text-charcoal/85">
                    <span className="inline-flex items-center gap-1 sm:gap-1.5">
                      <Bus className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-signal shrink-0" aria-hidden="true" />
                      {spot.busTime}
                    </span>
                    <span className="inline-flex items-center gap-1 sm:gap-1.5">
                      <Car className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-marine shrink-0" aria-hidden="true" />
                      {spot.carTime}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="font-mono text-[0.5625rem] sm:text-[0.6875rem] uppercase tracking-wider text-charcoal/70">
              Just a recommendation — you can always decide for yourself where to go.
            </p>
          </article>
        ) : (
          <article className="bg-paper-bright border border-charcoal/30 p-3 sm:p-5 grid grid-cols-12 gap-3 sm:gap-5 items-start">
            <div className="col-span-7 flex flex-col gap-2 sm:gap-2.5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-charcoal/20 pb-1.5 sm:pb-2">
                <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal">
                  WE RECOMMEND · {activeSpot.name}
                </span>
                <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75">
                  {activeSpot.cityLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 border border-charcoal/20 bg-paper px-2 sm:px-3 py-1.5 sm:py-2 font-mono text-[0.5625rem] sm:text-xs text-charcoal">
                <span className="font-bold text-signal uppercase">From Our Hostel:</span>
                <span className="inline-flex items-center gap-1">
                  <Bus className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-signal" aria-hidden="true" />
                  {activeSpot.busTime}
                </span>
                <span className="text-charcoal/35">|</span>
                <span className="inline-flex items-center gap-1">
                  <Car className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-marine" aria-hidden="true" />
                  {activeSpot.carTime}
                </span>
              </div>

              <p className="font-body text-[0.625rem] sm:text-[0.9375rem] leading-snug sm:leading-relaxed text-charcoal/90 text-pretty">
                {activeSpot.description}
              </p>
              <p className="font-mono text-[0.5rem] sm:text-[0.6875rem] uppercase tracking-wider text-charcoal/70 pt-0.5 sm:pt-1">
                Just a recommendation — you can always decide for yourself where to go.
              </p>
            </div>

            <div className="col-span-5 border-l border-charcoal/20 pl-3 sm:pl-5 flex flex-col gap-1.5 sm:gap-2 min-w-0">
              <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-marine border-b border-charcoal/20 pb-1.5 sm:pb-2">
                WHAT TO SEE &amp; DO THERE
              </span>
              <ul className="flex flex-col gap-1 sm:gap-1.5 list-disc pl-3.5 sm:pl-4 font-body text-[0.5625rem] sm:text-[0.8125rem] leading-snug text-charcoal/85">
                {activeSpot.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
