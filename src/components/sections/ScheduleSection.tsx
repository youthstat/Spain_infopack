export function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="bg-paper text-charcoal border-b border-charcoal/25"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/25 pb-2">
          <span className="mono-kicker text-charcoal/75 whitespace-nowrap">
            PROGRAMME · SCHEDULE
          </span>
          <span className="mono-kicker text-signal whitespace-nowrap">
            5-12 APR 2027 · 8 DAYS
          </span>
        </div>

        {/* Heading + Editorial Schedule Release Note */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <h2 className="poster-section-title text-charcoal leading-none">
              EIGHT-DAY <span className="text-signal">RHYTHM</span>
            </h2>
            <p className="editorial-slogan text-2xl text-charcoal/85 mt-1">
              dialogue by day, culture by night
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="font-body text-[0.9375rem] leading-snug text-charcoal/85 text-pretty">
              The detailed daily schedule will be shared 1-2 weeks prior to arrival. Expect theatre
              labs, dialogue circles, storytelling workshops, and co-creation sprints, with up to{' '}
              <strong className="font-bold text-signal">2 extra days allowed</strong> before or
              after the exchange (self-funded).
            </p>
          </div>
        </div>

        {/* Three Date Blocks: Arrival, Activity Days, Departure */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-charcoal/20 border border-charcoal/25 bg-paper-bright">
          <article className="p-4 flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-lg tracking-wide text-signal uppercase leading-none">
              ARRIVAL · 5 APRIL
            </span>
            <h3 className="font-body text-sm font-bold text-charcoal leading-tight mt-0.5">
              Landing by 18:00 (AGP)
            </h3>
            <p className="font-body text-[0.8125rem] leading-snug text-charcoal/80">
              Arrive at Malaga Airport no later than <strong className="text-charcoal">18:00</strong>
              , head up to Albergue Cien Canos in Villanueva del Trabuco, and join the welcome evening.
            </p>
          </article>

          <article className="p-4 flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-lg tracking-wide text-marine uppercase leading-none">
              ACTIVITY DAYS · 6-11 APRIL
            </span>
            <h3 className="font-body text-sm font-bold text-charcoal leading-tight mt-0.5">
              Core Workshops &amp; Evenings
            </h3>
            <p className="font-body text-[0.8125rem] leading-snug text-charcoal/80">
              Full days of non-formal education, theatre labs, Barrier Atlas mapping, Manifesto
              drafting, and intercultural evenings.
            </p>
          </article>

          <article className="p-4 flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-lg tracking-wide text-charcoal uppercase leading-none">
              DEPARTURE · 12 APRIL
            </span>
            <h3 className="font-body text-sm font-bold text-charcoal leading-tight mt-0.5">
              Take-off from 11:00 (AGP)
            </h3>
            <p className="font-body text-[0.8125rem] leading-snug text-charcoal/80">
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
