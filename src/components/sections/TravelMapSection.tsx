import {
  ArrowRight,
  Bus,
  CalendarClock,
  Compass,
  ExternalLink,
  Home,
  Plane,
  Ticket,
} from 'lucide-react';
import { useState } from 'react';
import {
  ALSA_BUS_URL,
  ASSETS,
  PARTICIPANT_COUNTRIES,
  VENUE_ADDRESS,
  VENUE_MAPS_URL,
  VENUE_NAME,
} from '../../data/infopackData';
import { AndalusiaMapFrame, type MapPreset } from '../common/AndalusiaMapFrame';
import { CountryFlag } from '../common/CountryFlag';

const TRAVEL_RULES = [
  {
    code: '01 · WAIT FOR CONFIRMATION',
    title: 'Confirm Before Booking Buses',
    body: 'Wait for our host transfer schedule 1-2 weeks before arrival before buying non-refundable domestic bus legs.',
  },
  {
    code: '02 · SAVE ALL RECEIPTS',
    title: 'E-Tickets & Boarding Passes',
    body: 'Keep every flight invoice, e-ticket, digital boarding pass, and ALSA or train receipt for Erasmus+ reimbursement.',
  },
  {
    code: '03 · EXTRA DAYS (±2)',
    title: 'Up to 2 Extra Self-Funded Days',
    body: 'You may arrive up to 2 days early or stay 2 days longer around 6-15 April. Extra nights, food & sightseeing are self-funded.',
  },
] as const;

const ROUTE_MAP_PRESETS: readonly MapPreset[] = [
  {
    id: 'route',
    label: 'Full Route (AGP → Hostel)',
    zoom: 1,
    center: { x: 0.5, y: 0.5 },
  },
  {
    id: 'hostel',
    label: 'Zoom: Albergue Cien Caños',
    zoom: 2.6,
    center: { x: 0.80, y: 0.24 },
  },
  {
    id: 'highway',
    label: 'Zoom: A-7 / AP-46 / A-92M',
    zoom: 2.3,
    center: { x: 0.53, y: 0.44 },
  },
  {
    id: 'airport',
    label: 'Zoom: Málaga Airport (AGP)',
    zoom: 2.5,
    center: { x: 0.21, y: 0.65 },
  },
];

const SAFE_FULL_BOUNDS = { minX: 0, maxX: 1, minY: 0, maxY: 1 };

export function TravelMapSection() {
  const [mapOpenReq, setMapOpenReq] = useState<{ presetId?: string; nonce: number } | null>(null);

  const renderRouteMapCard = (isDesktop = false) => (
    <div
      className={`relative border-2 border-paper bg-paper-bright p-2 sm:p-2.5 shadow-[4px_4px_0_#D63B2C] sm:shadow-[5px_5px_0_#D63B2C] text-charcoal ${
        isDesktop ? 'h-full flex flex-col justify-between' : ''
      }`}
    >
      {/* Top Map Label Strip */}
      <div className="flex items-center justify-between gap-2 pb-1.5 px-0.5 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 bg-signal shrink-0" aria-hidden="true" />
          <span className="font-mono text-[0.95rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-charcoal truncate">
            3D ROUTE MAP · AGP → {VENUE_NAME}
          </span>
        </div>
        <span className="font-mono text-[0.9rem] sm:text-[0.625rem] font-bold uppercase tracking-[0.05em] text-signal whitespace-nowrap shrink-0">
          ~60 KM · ~1 HR
        </span>
      </div>

      {/* Crisp Zoomable 3D Topographic Route Stage */}
      <AndalusiaMapFrame
        imageSrc={isDesktop ? ASSETS.malagaRouteMap : ASSETS.malagaRouteMapCompact}
        imageAlt="3D aerial topographic route map from Malaga Airport (AGP) along MA-20, A-7, AP-46 and A-92M to Villanueva del Trabuco and Albergue Cien Canos (~60 km, ~1 hr)"
        modalImageSrc={ASSETS.malagaRouteMap}
        modalImageAlt="Full high-resolution 3D topographic route map from Malaga Airport (AGP) to Villanueva del Trabuco and Albergue Cien Canos"
        locked={true}
        tapToExpand={true}
        minZoom={1}
        maxZoom={4.5}
        initialZoom={1}
        initialCenter={{ x: 0.5, y: 0.5 }}
        modalInitialZoom={1.7}
        safeBounds={SAFE_FULL_BOUNDS}
        hideCornerTags={true}
        expandButtonPosition={isDesktop ? 'top-left' : 'bottom-right'}
        modalTitle="3D ROUTE MAP · AGP AIRPORT → ALBERGUE CIEN CAÑOS"
        modalHint="Tap presets above, pinch with two fingers, or use + / - to inspect roads & hostel location"
        modalPresets={ROUTE_MAP_PRESETS}
        externalOpenRequest={mapOpenReq}
        className={`${isDesktop ? 'aspect-[16/9] sm:flex-1 sm:aspect-auto sm:min-h-[13rem] lg:min-h-[15.5rem]' : 'aspect-[3/2]'}`}
      />

      {/* Bottom Quick Actions Strip */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 px-0.5 shrink-0">
        <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] uppercase tracking-[0.05em] text-charcoal/75 truncate">
          {VENUE_ADDRESS}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setMapOpenReq((prev) => ({
                presetId: 'hostel',
                nonce: (prev?.nonce ?? 0) + 1,
              }))
            }
            className="inline-flex items-center gap-1 border border-charcoal bg-paper px-2 py-0.5 font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] font-bold uppercase tracking-wider text-charcoal hover:bg-signal hover:text-paper transition-colors cursor-pointer"
          >
            <Home className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Zoom Hostel</span>
          </button>
          <a
            href={VENUE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border border-charcoal bg-charcoal px-2 py-0.5 font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] font-bold uppercase tracking-wider text-paper hover:bg-signal transition-colors"
          >
            <span>Google Maps</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );

  const renderFlightWindow = () => (
    <div className="border-2 border-signal-bright bg-charcoal-soft p-2.5 lg:p-3 gap-1.5 shadow-[4px_4px_0_#D63B2C] flex flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-paper/15 pb-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.95rem] sm:text-[0.75rem] lg:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-signal-bright">
          <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>MANDATORY FLIGHT WINDOW · AGP</span>
        </span>
        <CalendarClock className="h-3.5 w-3.5 text-paper/65 shrink-0" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-0.5">
        <div className="border-l-2 border-signal-bright pl-2">
          <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] uppercase tracking-wider text-paper/70 block">
            ARRIVAL · 6 APRIL
          </span>
          <p className="font-display text-[1.75rem] sm:text-2xl text-paper leading-none mt-0.5 tabular-nums">
            BY 18:00
          </p>
        </div>
        <div className="border-l-2 border-paper/35 pl-2">
          <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] uppercase tracking-wider text-paper/70 block">
            DEPARTURE · 15 APRIL
          </span>
          <p className="font-display text-[1.75rem] sm:text-2xl text-paper leading-none mt-0.5 tabular-nums">
            FROM 11:00
          </p>
        </div>
      </div>
    </div>
  );

  const renderTransferRow = () => (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-1.5 sm:gap-2 sm:flex-1">
      {/* Option 01 */}
      <div className="border-2 border-paper/25 bg-charcoal-soft p-2.5 lg:p-3 flex flex-col justify-between gap-1.5 min-w-0">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <div className="h-5 w-5 lg:h-6 lg:w-6 border border-signal-bright bg-charcoal text-signal-bright inline-flex items-center justify-center shrink-0">
              <Compass className="h-3 w-3 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
            </div>
            <span className="font-mono text-[0.8rem] sm:text-[0.625rem] lg:text-[0.5625rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.06em] text-signal-bright leading-tight">
              OPTION 01 · RECOMMENDED
            </span>
          </div>
          <h3 className="font-body text-[1.0625rem] sm:text-[0.875rem] lg:text-[0.8125rem] font-bold text-paper leading-tight">
            Organizer Group Shuttle
          </h3>
          <p className="font-body text-[0.95rem] sm:text-[0.8125rem] lg:text-[0.75rem] text-paper/85 leading-snug mt-1">
            Shared pickup from Malaga Airport (AGP) directly to {VENUE_NAME} (~60 km inland, ~1 hr). Exact timing is confirmed 1-2 weeks before arrival.
          </p>
        </div>
      </div>

      {/* Connecting Arrow Between Option 01 & Option 02 */}
      <div className="flex flex-col items-center justify-center shrink-0 px-0.5" aria-hidden="true">
        <div className="w-[1px] flex-1 bg-paper/20" />
        <div className="my-1 h-5 w-5 lg:h-6 lg:w-6 border border-signal-bright bg-signal text-paper inline-flex items-center justify-center shadow-[2px_2px_0_#22211F]">
          <ArrowRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
        </div>
        <div className="w-[1px] flex-1 bg-paper/20" />
      </div>

      {/* Option 02 */}
      <div className="border-2 border-paper/25 bg-charcoal-soft p-2.5 lg:p-3 flex flex-col justify-between gap-1.5 min-w-0">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
            <span className="font-mono text-[0.8rem] sm:text-[0.625rem] lg:text-[0.5625rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.06em] text-paper/75 leading-tight">
              OPTION 02 · PUBLIC BUS
            </span>
            <span className="font-mono text-[0.8rem] sm:text-[0.625rem] lg:text-[0.5625rem] font-bold uppercase tracking-wider text-signal-bright leading-tight">
              5–7 EUR · ~1 HR
            </span>
          </div>
          <h3 className="font-body text-[1.0625rem] sm:text-[0.875rem] lg:text-[0.8125rem] font-bold text-paper leading-tight">
            ALSA Bus to Villanueva del Trabuco
          </h3>
          <p className="font-body text-[0.95rem] sm:text-[0.8125rem] lg:text-[0.75rem] text-paper/85 leading-snug mt-1">
            Departs Malaga Central Bus Station 4x daily:{' '}
            <strong className="text-paper font-mono text-[0.9rem] sm:text-[0.75rem] lg:text-[0.6875rem]">
              08:00 · 11:00 · 15:00 · 18:00
            </strong>
            .
          </p>
        </div>

        <a
          href={ALSA_BUS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start inline-flex items-center gap-1 border border-paper/35 bg-charcoal px-2 py-0.5 font-mono text-[0.85rem] sm:text-[0.6875rem] lg:text-[0.625rem] font-bold uppercase tracking-wider text-paper hover:bg-signal hover:border-signal transition-colors"
        >
          <Bus className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          <span>ALSA Timetables</span>
          <ExternalLink className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <section id="travel" className="overflow-x-clip">
      {/* BAND 1 (Obsidian): Arrival Gateway, Transfer Options & Zoomable 3D Route Map */}
      <div className="bg-charcoal text-paper border-b border-paper/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-11 flex flex-col gap-5 sm:gap-6">
          {/* Top Metadata Strip */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/15 pb-2">
            <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal-bright whitespace-nowrap">
              TRANSIT LOG · ARRIVAL &amp; ROUTE
            </span>
            <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/75 whitespace-nowrap truncate">
              MALAGA AIRPORT (AGP) → ALBERGUE CIEN CANOS
            </span>
          </div>

          {/* Clean Section Title */}
          <div>
            <h2 className="poster-section-title text-paper text-balance leading-[0.92]">
              ARRIVING AT <span className="text-signal-bright">THE VENUE</span>
            </h2>
            <p className="editorial-slogan text-xl sm:text-2xl text-paper/85 mt-1">
              fly to malaga airport (agp) · ~1 hour inland to villanueva del trabuco
            </p>
          </div>

          {/* DESKTOP / TABLET LAYOUT (sm+): Compact Left Text Blocks (6 cols) | Matching-Height Map Right (6 cols) — Zero Stickers */}
          <div className="hidden sm:grid sm:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            <div className="sm:col-span-6 flex flex-col gap-2.5 min-w-0">
              {renderFlightWindow()}
              {renderTransferRow()}
            </div>
            <div className="sm:col-span-6 min-w-0">{renderRouteMapCard(true)}</div>
          </div>

          {/* MOBILE LAYOUT (< sm): Text Top -> Full-Width Rectangular 16:9 Route Map Bottom — Zero Stickers */}
          <div className="flex flex-col gap-3.5 sm:hidden">
            {renderFlightWindow()}
            {renderTransferRow()}
            <div className="w-full pt-0.5">{renderRouteMapCard(false)}</div>
          </div>
        </div>
      </div>

      {/* BAND 2 (Paper Contrast): Erasmus+ Travel Budgets & Extra Days */}
      <div className="bg-paper-dim text-charcoal border-b border-charcoal/20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-11 flex flex-col gap-5 sm:gap-7">
          {/* Metadata Strip */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/25 pb-2">
            <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
              ERASMUS+ FUNDING · REIMBURSEMENT
            </span>
            <span className="font-mono text-[0.85rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
              UP TO 2 EXTRA SELF-FUNDED DAYS
            </span>
          </div>

          {/* Clean Header Without Stickers */}
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-charcoal text-paper px-2.5 py-0.5 font-mono text-[0.95rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em]">
              <Ticket className="h-3 w-3 text-signal-bright" aria-hidden="true" />
              <span>ROUND-TRIP BUDGET CEILINGS</span>
            </span>
            <h3 className="poster-section-title text-charcoal mt-2 leading-[0.94]">
              TRAVEL <span className="text-signal">BUDGETS &amp; RULES</span>
            </h3>
            <p className="font-body text-[1.125rem] sm:text-[1rem] text-charcoal/85 leading-snug sm:leading-relaxed mt-1.5">
              Travel limits cover round-trip flights plus local train or bus transit between your
              home city, the airport, and Villanueva del Trabuco.
            </p>
          </div>

          {/* 6 Country Budget Stamp Grid — Strictly 3 per row on mobile, 6 per row on sm+, balanced price font size */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5 lg:gap-3">
            {PARTICIPANT_COUNTRIES.map((country) => (
              <div
                key={country.code}
                className="border-2 border-charcoal bg-paper-bright p-2 sm:p-2.5 lg:p-3.5 shadow-[3px_3px_0_#22211F] sm:shadow-[4px_4px_0_#22211F] flex flex-col justify-between gap-1.5 sm:gap-2 min-w-0"
              >
                <div className="flex items-center justify-between gap-1">
                  <CountryFlag code={country.code} className="h-3.5 w-5 sm:h-4 sm:w-6" />
                  <span className="font-mono text-[0.875rem] sm:text-[0.625rem] font-bold uppercase tracking-wider text-charcoal/70">
                    {country.code}
                  </span>
                </div>

                <div>
                  <span className="font-display text-[1.75rem] sm:text-xl tracking-wide text-charcoal uppercase leading-none block truncate">
                    {country.isHost ? 'SPAIN (HOST)' : country.name}
                  </span>
                  <p className="font-display text-[1.7rem] sm:text-[1.65rem] leading-none tracking-wide text-signal mt-1 tabular-nums">
                    {country.reimbursementLimit}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3 Clean Editorial Travel Rules — Always 3 in One Horizontal Row */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-4 pt-1">
            {TRAVEL_RULES.map((rule) => (
              <article
                key={rule.code}
                className="border-2 border-charcoal bg-paper-bright p-2 sm:p-4 shadow-[3px_3px_0_#22211F] sm:shadow-[4px_4px_0_#22211F] flex flex-col gap-1 sm:gap-1.5 min-w-0"
              >
                <span className="font-mono text-[0.75rem] sm:text-[0.625rem] font-bold uppercase tracking-[0.03em] sm:tracking-[0.12em] text-signal border-b border-charcoal/15 pb-1 sm:pb-1.5 leading-tight">
                  {rule.code}
                </span>
                <h4 className="font-body text-[1rem] sm:text-base font-bold text-charcoal leading-tight mt-0.5">
                  {rule.title}
                </h4>
                <p className="font-body text-[0.9rem] sm:text-[0.875rem] leading-snug text-charcoal/85">
                  {rule.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
