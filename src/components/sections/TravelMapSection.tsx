import { ChevronDown, ChevronUp, ExternalLink, Home, Plane } from 'lucide-react';
import { useState } from 'react';
import {
  MALAGA_AIRPORT_MAPS_URL,
  MALAGA_AIRPORT_ROUTE,
  PARTICIPANT_COUNTRIES,
  VENUE_COORDS,
  VENUE_MAPS_URL,
  VENUE_NAME,
  VENUE_TOWN,
} from '../../data/infopackData';
import { AndalusiaMapFrame } from '../common/AndalusiaMapFrame';

export function TravelMapSection() {
  const [isRouteExpanded, setIsRouteExpanded] = useState(false);

  return (
    <section
      id="travel"
      className="bg-charcoal text-paper border-b border-paper/15"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/15 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal-bright whitespace-nowrap">
            TRANSIT LOG · ARRIVAL &amp; TRANSFER
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/75 whitespace-nowrap">
            AGP AIRPORT TO ALBERGUE CIEN CANOS
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-stretch pt-2 sm:pt-0">
          {/* Left Column: Arrival Gateway + How to Get to Albergue Cien Canos */}
          <div className="col-span-6 sm:col-span-5 flex flex-col gap-2 sm:gap-3.5 min-w-0">
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                ARRIVING AT <span className="text-signal-bright">THE VENUE</span>
              </h2>
              <p className="editorial-slogan text-base sm:text-2xl text-paper/85 mt-0.5 sm:mt-1">
                {VENUE_NAME} · Villanueva del Trabuco, Malaga Province
              </p>
            </div>

            {/* Required Arrival Gateway Box */}
            <div className="border-2 border-signal-bright bg-charcoal-soft shadow-[4px_4px_0_#D63B2C] p-3 sm:p-4 flex flex-col gap-1.5">
              <span className="font-mono text-[0.875rem] sm:text-xs font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-signal-bright block">
                ARRIVAL GATEWAY · MALAGA (AGP)
              </span>
              <p className="font-body text-[1.1875rem] sm:text-[0.9375rem] text-paper/90 leading-snug sm:leading-relaxed">
                Fly into Malaga Airport (AGP) by <strong className="text-paper">18:00 on 6 April</strong>{' '}
                and book return departures from <strong className="text-paper">11:00 on 15 April</strong>.
                Up to 2 extra self-funded days are allowed.
              </p>
            </div>

            {/* Step-by-Step Guide to Albergue Cien Canos */}
            <div
              className={`relative border border-paper/25 bg-charcoal-soft p-2.5 sm:p-4 flex flex-col gap-2 sm:gap-3 sm:flex-1 sm:justify-between ${
                isRouteExpanded
                  ? ''
                  : 'flex-1 min-h-[16rem] overflow-hidden sm:min-h-0 sm:overflow-visible'
              }`}
            >
              <div
                className={`flex flex-col gap-2 sm:gap-3 ${
                  isRouteExpanded ? '' : 'max-sm:absolute max-sm:inset-x-2.5 max-sm:top-2.5'
                }`}
              >
                <div className="border-b border-paper/15 pb-1.5 sm:pb-2">
                  <span className="font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-signal-bright block truncate">
                    ONWARD TRANSFER · {VENUE_TOWN}
                  </span>
                  <h3 className="font-body text-[1.0625rem] sm:text-base font-bold text-paper mt-0.5 leading-tight">
                    How to Reach {VENUE_NAME}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 sm:gap-2 font-mono text-[0.75rem] sm:text-xs uppercase tracking-wider text-paper/90 border-b border-paper/15 pb-1.5 sm:pb-2">
                  <span className="truncate">{MALAGA_AIRPORT_ROUTE.transitLine}</span>
                  <span className="truncate sm:text-right">{MALAGA_AIRPORT_ROUTE.duration}</span>
                </div>

                <p className="font-body text-[1.0625rem] sm:text-[0.875rem] text-paper/85 leading-snug sm:leading-relaxed">
                  {MALAGA_AIRPORT_ROUTE.summary}
                </p>

                <ol className="flex flex-col gap-1.5 sm:gap-2 pt-0.5 list-decimal pl-3.5 sm:pl-4">
                  {MALAGA_AIRPORT_ROUTE.steps.map((step) => (
                    <li
                      key={step}
                      className="text-[1.0625rem] sm:text-[0.875rem] text-paper/90 leading-snug sm:leading-relaxed pl-0.5 sm:pl-1"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div
                className={`${
                  isRouteExpanded ? 'flex' : 'hidden sm:flex'
                } flex-wrap items-center justify-between gap-1.5 sm:gap-2 pt-1.5 sm:pt-2 border-t border-paper/15`}
              >
                <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                  <a
                    href={MALAGA_AIRPORT_ROUTE.timetableUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-paper/35 bg-charcoal px-1.5 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-signal hover:border-signal transition-colors"
                  >
                    <span>ALSA Bus</span>
                    <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={MALAGA_AIRPORT_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-paper/25 bg-charcoal px-1.5 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-marine transition-colors"
                  >
                    <span>AGP Map</span>
                    <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={VENUE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-paper/25 bg-charcoal px-1.5 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-marine transition-colors"
                  >
                    <span>Venue Map</span>
                    <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  </a>
                </div>

                {isRouteExpanded && (
                  <button
                    type="button"
                    onClick={() => setIsRouteExpanded(false)}
                    aria-label="Collapse transfer instructions"
                    className="sm:hidden inline-flex items-center justify-center h-6 w-6 border border-paper/30 bg-charcoal text-paper hover:bg-signal transition-colors cursor-pointer"
                  >
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Mobile Fade + Down-Arrow Expand Button */}
              {!isRouteExpanded && (
                <div className="sm:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal-soft via-charcoal-soft/90 to-transparent flex items-end justify-center pb-1.5 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => setIsRouteExpanded(true)}
                    aria-label="Expand transfer instructions"
                    className="pointer-events-auto inline-flex items-center justify-center h-7 w-10 border border-paper/35 bg-charcoal/95 text-paper shadow-md hover:bg-signal hover:border-signal transition-colors cursor-pointer"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Andalusia Route Map + Budgets Aligned Identically Below Map */}
          <div className="col-span-6 sm:col-span-7 flex flex-col gap-2 sm:gap-4 min-w-0">
            <div className="flex items-center justify-between gap-1.5 sm:gap-2 border-b border-paper/15 pb-1.5 sm:pb-2">
              <span className="font-mono text-[0.45rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-paper/85 truncate">
                ROUTE MAP · AGP AIRPORT -&gt; VILLANUEVA DEL TRABUCO
              </span>
              <span className="font-mono text-[0.45rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] sm:tracking-[0.14em] text-signal-bright shrink-0">
                ~60 KM INLAND
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:gap-3">
              <AndalusiaMapFrame
                className="aspect-[3.4/3] sm:aspect-[4/3]"
                modalTitle="ROUTE MAP · AGP AIRPORT -> ALBERGUE CIEN CANOS"
              >
                {(project) => {
                  const agpPos = project(
                    MALAGA_AIRPORT_ROUTE.origXPercent,
                    MALAGA_AIRPORT_ROUTE.origYPercent,
                  );
                  const venuePos = project(
                    VENUE_COORDS.origXPercent,
                    VENUE_COORDS.origYPercent,
                  );

                  return (
                    <>
                      {/* Projected Direct Route Connector Line from AGP Airport -> Albergue Cien Canos */}
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
                      >
                        <line
                          x1={agpPos.x}
                          y1={agpPos.y}
                          x2={venuePos.x}
                          y2={venuePos.y}
                          stroke="#ECE7DC"
                          strokeWidth="0.9"
                          strokeDasharray="1.8 1.4"
                          opacity="0.9"
                        />
                        <line
                          x1={agpPos.x}
                          y1={agpPos.y}
                          x2={venuePos.x}
                          y2={venuePos.y}
                          stroke="#D63B2C"
                          strokeWidth="0.45"
                          strokeDasharray="1.8 1.4"
                        />
                      </svg>

                      {/* 1. Albergue Cien Canos Destination Pin (Villanueva del Trabuco) */}
                      <div
                        style={{
                          left: venuePos.left,
                          top: venuePos.top,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-[85%] z-30 flex flex-col items-center"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-signal animate-ping opacity-45"
                        />
                        <span className="relative flex h-6 w-6 sm:h-8 sm:w-8 rounded-full items-center justify-center border-2 border-paper bg-signal text-paper shadow-lg">
                          <Home className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="-mt-[2px] w-0 h-0 border-l-[4px] sm:border-l-[5px] border-l-transparent border-r-[4px] sm:border-r-[5px] border-r-transparent border-t-[6px] sm:border-t-[7px] border-t-paper"
                        />
                        <span className="bottom-full mb-1 sm:mb-1.5 absolute whitespace-nowrap rounded-full bg-signal border border-paper px-1.5 sm:px-2.5 py-0.5 font-mono text-[0.45rem] sm:text-[0.625rem] font-bold uppercase text-paper shadow">
                          Albergue Cien Canos · Trabuco
                        </span>
                      </div>

                      {/* 3. Malaga Airport (AGP) Arrival Pin */}
                      <div
                        style={{
                          left: agpPos.left,
                          top: agpPos.top,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-[85%] z-20 flex flex-col items-center"
                      >
                        <span className="flex h-5 w-5 sm:h-7 sm:w-7 rounded-full items-center justify-center border-2 border-paper bg-charcoal text-paper shadow-md">
                          <Plane className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="-mt-[2px] w-0 h-0 border-l-[4px] sm:border-l-[5px] border-l-transparent border-r-[4px] sm:border-r-[5px] border-r-transparent border-t-[6px] sm:border-t-[7px] border-t-paper"
                        />
                        <span className="mt-0.5 sm:mt-1 whitespace-nowrap rounded-full bg-charcoal/95 border border-paper/65 px-1.5 sm:px-2.5 py-0.5 font-mono text-[0.45rem] sm:text-[0.5625rem] font-bold uppercase text-paper">
                          AGP Airport
                        </span>
                      </div>
                    </>
                  );
                }}
              </AndalusiaMapFrame>
            </div>

            {/* Official Country Travel Reimbursement Limits Underneath Map (Full Right-Column Width) */}
            <div className="border-t border-paper/20 pt-2.5 sm:pt-4 flex flex-col gap-2 sm:gap-3 w-full sm:flex-1 sm:justify-between">
              <div className="flex flex-col gap-2 sm:gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[0.625rem] sm:text-xs font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal-bright">
                    ROUND TRIP · OFFICIAL ERASMUS+ BUDGETS
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl tracking-wide text-paper uppercase leading-tight">
                    Travel Reimbursement Limits
                  </h3>
                </div>
                <p className="font-body text-[1.1875rem] sm:text-[0.9375rem] text-paper/85 leading-snug sm:leading-relaxed">
                  Limits cover round-trip travel plus local transit (train/bus) from your city to
                  the airport and onward in Spain. Keep all{' '}
                  <strong className="text-paper">
                    e-tickets, invoices, boarding passes, and bus or train receipts
                  </strong>
                  .
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full">
                {PARTICIPANT_COUNTRIES.map((country) => (
                  <div
                    key={country.code}
                    className="border border-paper/20 bg-charcoal-soft p-2 sm:p-2.5 min-w-0"
                  >
                    <span className="font-body text-[0.9375rem] font-bold uppercase tracking-wide text-paper/80 block truncate">
                      {country.isHost ? 'SPAIN (HOST)' : country.name}
                    </span>
                    <p className="font-display text-2xl sm:text-[2rem] leading-none tracking-wide text-paper mt-1 sm:mt-1.5 tabular-nums">
                      {country.reimbursementLimit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Magazine Editorial Spread: Flexible Flight Connections & Extra Days */}
        <div className="border-t border-paper/20 pt-5 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="mono-kicker text-signal-bright">
                TRAVEL PLANNING · ROUTE &amp; TIMING RULES
              </span>
              <h3 className="font-display text-2xl text-paper uppercase tracking-wide leading-none">
                Flexible Connections &amp; Extra Days
              </h3>
            </div>
            <span className="mono-kicker text-paper whitespace-nowrap">
              UP TO 2 SELF-FUNDED EXTRA DAYS
            </span>
          </div>

          <div className="grid grid-cols-3 divide-x divide-paper/25 border-2 border-paper/35 bg-charcoal-soft shadow-[4px_4px_0_rgba(236,231,220,0.2)]">
            <article className="p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2 min-w-0">
              <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-signal-bright border-b border-paper/15 pb-1 sm:pb-1.5">
                FLIGHT WINDOW
              </span>
              <h4 className="font-body text-[1.0625rem] sm:text-sm font-bold text-paper leading-tight">
                6 April (By 18:00) &amp; 15 April (From 11:00)
              </h4>
              <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-paper/80">
                Arrive at <strong className="text-paper">Malaga Airport (AGP)</strong> no later
                than <strong className="text-signal-bright">18:00 on 6 April</strong> and schedule
                return flights taking off at{' '}
                <strong className="text-signal-bright">11:00 or later on 15 April</strong>.
              </p>
            </article>

            <article className="p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2 min-w-0">
              <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-signal-bright border-b border-paper/15 pb-1 sm:pb-1.5">
                LOCAL TRANSFER
              </span>
              <h4 className="font-body text-[1.0625rem] sm:text-sm font-bold text-paper leading-tight">
                Group Shuttle &amp; ALSA Direct Buses
              </h4>
              <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-paper/80">
                Final airport pickup and bus transfer details to{' '}
                <strong className="text-paper">Villanueva del Trabuco</strong> are shared 1-2
                weeks prior. Public ALSA buses also run 4x daily from Malaga Central Bus Station
                (08:00, 11:00, 15:00, 18:00).
              </p>
            </article>

            <article className="p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2 min-w-0">
              <span className="mono-kicker text-[0.5625rem] sm:text-[0.6875rem] text-signal-bright border-b border-paper/15 pb-1 sm:pb-1.5">
                EXTRA DAYS
              </span>
              <h4 className="font-body text-[1.0625rem] sm:text-sm font-bold text-paper leading-tight">
                Up to 2 Extra Days Permitted
              </h4>
              <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-paper/80">
                Up to <strong className="text-signal-bright">2 extra days</strong> are permitted
                before or after <strong className="text-paper">6-15 April</strong>. All
                accommodation, meals, and local expenses on extra days are self-funded.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
