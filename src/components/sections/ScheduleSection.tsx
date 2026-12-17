export function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="bg-paper text-charcoal border-b border-charcoal/25"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-charcoal/25 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            PROGRAMME · SCHEDULE
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            6-15 APR 2027 · 10 DAYS
          </span>
        </div>

        {/* Heading + Editorial Schedule Release Note */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-4 items-end pt-2 sm:pt-0">
          <div className="col-span-5 min-w-0">
            <h2 className="poster-section-title text-charcoal leading-none">
              TEN-DAY
              <br />
              <span className="inline-block pl-[1.72em] sm:pl-0 text-signal">RHYTHM</span>
            </h2>
            <p className="editorial-slogan text-base sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
              dialogue by day, culture by night
            </p>
          </div>

          <div className="col-span-7 min-w-0">
            <p className="font-body text-[1.1875rem] sm:text-[0.9375rem] leading-snug text-charcoal/85 text-pretty">
              The detailed daily schedule will be shared 1-2 weeks prior to arrival, with up to{' '}
              <strong className="font-bold text-signal">2 extra days allowed</strong> before or
              after the exchange (self-funded).
            </p>
          </div>
        </div>

        {/* Three Date Blocks in One Row: Arrival, Activity Days, Departure */}
        <div className="grid grid-cols-3 divide-x divide-charcoal/25 border-2 border-charcoal bg-paper-bright shadow-[4px_4px_0_#22211F]">
          <article className="p-2.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5 min-w-0">
            <span className="font-display text-base sm:text-lg tracking-wide text-signal uppercase leading-tight">
              ARRIVAL · 6 APRIL
            </span>
            <h3 className="font-body text-[1.0625rem] sm:text-sm font-bold text-charcoal leading-tight mt-0.5">
              Landing by 18:00 (AGP)
            </h3>
            <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-charcoal/80">
              Arrive at Malaga Airport no later than <strong className="text-charcoal">18:00</strong>
              , head up to Albergue Cien Canos in Villanueva del Trabuco, and join the welcome evening.
            </p>
          </article>

          <article className="p-2.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5 min-w-0">
            <span className="font-display text-base sm:text-lg tracking-wide text-marine uppercase leading-tight">
              ACTIVITY DAYS · 7-14 APRIL
            </span>
            <h3 className="font-body text-[1.0625rem] sm:text-sm font-bold text-charcoal leading-tight mt-0.5">
              Core Workshops &amp; Evenings
            </h3>
            <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-charcoal/80">
              Full days of non-formal education, theatre labs, Barrier Atlas mapping, Manifesto
              drafting, and intercultural evenings.
            </p>
          </article>

          <article className="p-2.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5 min-w-0">
            <span className="font-display text-base sm:text-lg tracking-wide text-charcoal uppercase leading-tight">
              DEPARTURE · 15 APRIL
            </span>
            <h3 className="font-body text-[1.0625rem] sm:text-sm font-bold text-charcoal leading-tight mt-0.5">
              Take-off from 11:00 (AGP)
            </h3>
            <p className="font-body text-[1.0625rem] sm:text-[0.8125rem] leading-snug text-charcoal/80">
              Schedule return flights departing Malaga Airport at{' '}
              <strong className="text-charcoal">11:00 or later</strong>, carrying home open tools
              and six local action plans.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
