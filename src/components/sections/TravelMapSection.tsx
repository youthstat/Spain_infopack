import { ExternalLink, Home, Plane } from 'lucide-react';
import {
  MALAGA_AIRPORT_MAPS_URL,
  MALAGA_AIRPORT_ROUTE,
  MALAGA_CITY_COORDS,
  PARTICIPANT_COUNTRIES,
  VENUE_COORDS,
  VENUE_MAPS_URL,
  VENUE_NAME,
  VENUE_TOWN,
} from '../../data/infopackData';
import { AndalusiaMapFrame } from '../common/AndalusiaMapFrame';

export function TravelMapSection() {
  return (
    <section
      id="travel"
      className="bg-charcoal text-paper border-b border-paper/15"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-paper/15 pb-2">
          <span className="mono-kicker text-signal-bright whitespace-nowrap">
            TRANSIT LOG · ARRIVAL &amp; TRANSFER
          </span>
          <span className="mono-kicker text-paper/75 whitespace-nowrap">
            AGP AIRPORT TO ALBERGUE CIEN CANOS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Arrival Gateway + How to Get to Albergue Cien Canos */}
          <div className="md:col-span-5 flex flex-col gap-3.5">
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                ARRIVING AT <span className="text-signal-bright">THE VENUE</span>
              </h2>
              <p className="editorial-slogan text-2xl text-paper/85 mt-1">
                {VENUE_NAME} · Villanueva del Trabuco, Malaga Province
              </p>
            </div>

            {/* Required Arrival Gateway Box (Moved from VenueSection) */}
            <div className="border border-paper/25 bg-charcoal-soft p-3.5 flex flex-col gap-1.5">
              <span className="mono-kicker text-signal-bright block">
                ARRIVAL GATEWAY · MALAGA-COSTA DEL SOL (AGP)
              </span>
              <p className="font-body text-[0.8125rem] text-paper/90 leading-snug">
                Fly into Malaga Airport (AGP) by <strong className="text-paper">18:00 on 5 April</strong>{' '}
                and book return departures from <strong className="text-paper">11:00 on 12 April</strong>.
                Up to 2 extra self-funded days are allowed.
              </p>
            </div>

            {/* Step-by-Step Guide to Albergue Cien Canos */}
            <div className="border border-paper/25 bg-charcoal-soft p-3.5 flex flex-col gap-2.5">
              <div className="border-b border-paper/15 pb-2">
                <span className="mono-kicker text-signal-bright">
                  ONWARD TRANSFER · {VENUE_TOWN}
                </span>
                <h3 className="font-body text-sm font-bold text-paper mt-0.5 leading-tight">
                  How to Reach {VENUE_NAME}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[0.6875rem] uppercase tracking-wider text-paper/90 border-b border-paper/15 pb-2">
                <span className="truncate">{MALAGA_AIRPORT_ROUTE.transitLine}</span>
                <span className="truncate text-right">{MALAGA_AIRPORT_ROUTE.duration}</span>
              </div>

              <p className="font-body text-xs text-paper/80 leading-snug">
                {MALAGA_AIRPORT_ROUTE.summary}
              </p>

              <ol className="flex flex-col gap-1.5 pt-0.5 list-decimal pl-4">
                {MALAGA_AIRPORT_ROUTE.steps.map((step) => (
                  <li key={step} className="text-[0.75rem] text-paper/90 leading-snug pl-1">
                    {step}
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={MALAGA_AIRPORT_ROUTE.timetableUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-paper/35 bg-charcoal px-2.5 py-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-signal hover:border-signal transition-colors"
                >
                  <span>ALSA Bus Schedules</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={MALAGA_AIRPORT_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-paper/25 bg-charcoal px-2.5 py-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-marine transition-colors"
                >
                  <span>AGP Airport Map</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={VENUE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-paper/25 bg-charcoal px-2.5 py-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-paper hover:bg-marine transition-colors"
                >
                  <span>Venue Map</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Andalusia Route Map (Airport -> Malaga -> Albergue Cien Canos) + Budgets */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 border-b border-paper/15 pb-2">
              <span className="mono-kicker text-paper/85 truncate">
                ROUTE MAP · AGP AIRPORT -&gt; VILLANUEVA DEL TRABUCO
              </span>
              <span className="mono-kicker text-signal-bright shrink-0">
                ~60 KM INLAND
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <AndalusiaMapFrame>
                {(project) => {
                  const agpPos = project(
                    MALAGA_AIRPORT_ROUTE.origXPercent,
                    MALAGA_AIRPORT_ROUTE.origYPercent,
                  );
                  const cityPos = project(
                    MALAGA_CITY_COORDS.origXPercent,
                    MALAGA_CITY_COORDS.origYPercent,
                  );
                  const venuePos = project(
                    VENUE_COORDS.origXPercent,
                    VENUE_COORDS.origYPercent,
                  );

                  return (
                    <>
                      {/* Projected Route Connector Line from AGP -> Malaga -> Albergue Cien Canos */}
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
                      >
                        <polyline
                          points={`${agpPos.x},${agpPos.y} ${cityPos.x},${cityPos.y} ${venuePos.x},${venuePos.y}`}
                          fill="none"
                          stroke="#ECE7DC"
                          strokeWidth="0.9"
                          strokeDasharray="1.8 1.4"
                          opacity="0.9"
                        />
                        <polyline
                          points={`${agpPos.x},${agpPos.y} ${cityPos.x},${cityPos.y} ${venuePos.x},${venuePos.y}`}
                          fill="none"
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
                          className="absolute -top-1 h-10 w-10 rounded-full border-2 border-signal animate-ping opacity-45"
                        />
                        <span className="relative flex h-8 w-8 rounded-full items-center justify-center border-2 border-paper bg-signal text-paper shadow-lg">
                          <Home className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="-mt-[2px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-paper"
                        />
                        <span className="bottom-full mb-1.5 absolute whitespace-nowrap rounded-full bg-signal border border-paper px-2.5 py-0.5 font-mono text-[0.625rem] font-bold uppercase text-paper shadow">
                          Albergue Cien Canos · Trabuco
                        </span>
                      </div>

                      {/* 2. Malaga City / Bus Hub Node */}
                      <div
                        style={{
                          left: cityPos.left,
                          top: cityPos.top,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                      >
                        <span className="flex h-3.5 w-3.5 rounded-full bg-marine border-2 border-paper shadow" />
                        <span className="left-full ml-2 absolute whitespace-nowrap rounded-full bg-paper/95 border border-charcoal px-2 py-0.5 font-mono text-[0.5625rem] font-bold uppercase text-charcoal">
                          Malaga Hub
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
                        <span className="flex h-7 w-7 rounded-full items-center justify-center border-2 border-paper bg-charcoal text-paper shadow-md">
                          <Plane className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="-mt-[2px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-paper"
                        />
                        <span className="mt-1 whitespace-nowrap rounded-full bg-charcoal/95 border border-paper/65 px-2.5 py-0.5 font-mono text-[0.5625rem] font-bold uppercase text-paper">
                          AGP Airport
                        </span>
                      </div>
                    </>
                  );
                }}
              </AndalusiaMapFrame>

              <div className="border border-paper/20 bg-charcoal-soft px-3 py-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-body font-bold text-paper truncate">
                  AGP Airport -&gt; Malaga Hub -&gt; Albergue Cien Canos (Trabuco)
                </span>
                <span className="font-mono text-[0.6875rem] uppercase text-signal-bright shrink-0">
                  ~1 hr transfer
                </span>
              </div>
            </div>

            {/* Official Country Travel Reimbursement Limits */}
            <div className="border-t border-paper/20 pt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="mono-kicker text-signal-bright">
                  ROUND TRIP · OFFICIAL ERASMUS+ BUDGETS
                </span>
                <h3 className="font-display text-xl tracking-wide text-paper uppercase leading-tight">
                  Travel Reimbursement Limits
                </h3>
              </div>
              <p className="font-body text-[0.8125rem] text-paper/80 leading-snug">
                Limits cover round-trip travel plus local transit (train/bus) from your city to
                the airport and onward in Spain. Keep all{' '}
                <strong className="text-paper">
                  e-tickets, invoices, boarding passes, and bus or train receipts
                </strong>
                .
              </p>

              <div className="grid grid-cols-3 gap-2">
                {PARTICIPANT_COUNTRIES.map((country) => (
                  <div
                    key={country.code}
                    className="border border-paper/20 bg-charcoal-soft p-2"
                  >
                    <span className="mono-kicker text-paper/70 block truncate">
                      {country.isHost ? 'SPAIN (HOST)' : country.name}
                    </span>
                    <p className="font-display text-lg text-signal-bright mt-0.5 tabular-nums">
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

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-paper/20 border border-paper/20 bg-charcoal-soft">
            <article className="p-4 flex flex-col gap-2 min-w-0">
              <span className="mono-kicker text-signal-bright border-b border-paper/15 pb-1.5">
                FLIGHT WINDOW
              </span>
              <h4 className="font-body text-sm font-bold text-paper leading-tight">
                5 April (By 18:00) &amp; 12 April (From 11:00)
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-paper/80">
                Arrive at <strong className="text-paper">Malaga Airport (AGP)</strong> no later
                than <strong className="text-signal-bright">18:00 on 5 April</strong> and schedule
                return flights taking off at{' '}
                <strong className="text-signal-bright">11:00 or later on 12 April</strong>.
              </p>
            </article>

            <article className="p-4 flex flex-col gap-2 min-w-0">
              <span className="mono-kicker text-signal-bright border-b border-paper/15 pb-1.5">
                LOCAL TRANSFER
              </span>
              <h4 className="font-body text-sm font-bold text-paper leading-tight">
                Group Shuttle &amp; ALSA Direct Buses
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-paper/80">
                Final airport pickup and bus transfer details to{' '}
                <strong className="text-paper">Villanueva del Trabuco</strong> are shared 1-2
                weeks prior. Public ALSA buses also run 4x daily from Malaga Central Bus Station
                (08:00, 11:00, 15:00, 18:00).
              </p>
            </article>

            <article className="p-4 flex flex-col gap-2 min-w-0">
              <span className="mono-kicker text-signal-bright border-b border-paper/15 pb-1.5">
                EXTRA DAYS
              </span>
              <h4 className="font-body text-sm font-bold text-paper leading-tight">
                Up to 2 Extra Days Permitted
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-paper/80">
                Up to <strong className="text-signal-bright">2 extra days</strong> are permitted
                before or after <strong className="text-paper">5-12 April</strong>. All
                accommodation, meals, and local expenses on extra days are self-funded.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
