import { PARTICIPANT_COUNTRIES } from '../../data/infopackData';
import { CountryFlag } from '../common/CountryFlag';

export function ParticipantsSection() {
  return (
    <section
      id="participants"
      className="bg-paper text-charcoal border-b border-charcoal/25"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-charcoal/25 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal/75 whitespace-nowrap">
            36 PARTICIPANTS · 6 COUNTRIES
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
            30 YOUTH (18-30) · 6 LEADERS (23+)
          </span>
        </div>

        {/* Desktop 12-Col Layout Preserved on Mobile: Left Info Vertically Centered (5 cols) | Right 3x2 Country Cards (7 cols) */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-center pt-2 sm:pt-0">
          <div className="col-span-5 flex flex-col gap-2 sm:gap-3 min-w-0">
            <div>
              <h2 className="font-display uppercase leading-[0.94] tracking-[0.01em] text-[2.35rem] sm:text-[clamp(2.95rem,5vw,4.2rem)] whitespace-nowrap relative z-10 text-charcoal">
                <span className="text-signal">36</span> PARTICIPANTS
              </h2>
              <p className="editorial-slogan text-base sm:text-2xl text-charcoal/85 mt-0.5 sm:mt-1">
                six countries, one shared stage
              </p>
            </div>
            <p className="font-body text-[1.1875rem] sm:text-[0.9375rem] leading-snug sm:leading-relaxed text-charcoal/85 text-pretty">
              Participants total <strong className="font-bold text-signal">36</strong>:{' '}
              <strong className="font-bold text-signal">30 young people aged 18-30</strong> and{' '}
              <strong className="font-bold text-signal">6 group leaders (23+)</strong>. They arrive
              from <strong className="font-bold text-signal">6 countries</strong>: Spain, Italy,
              Turkiye, Bulgaria, Croatia, and Romania.
            </p>
          </div>

          <div className="col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 min-w-0">
            {PARTICIPANT_COUNTRIES.map((country) => (
              <article
                key={country.code}
                className="p-2 sm:p-4 border-2 border-charcoal bg-paper-bright shadow-[3px_3px_0_#22211F] flex flex-col gap-1 sm:gap-2 min-w-0 transition-transform hover:-translate-y-0.5"
              >
                <div
                  className={`h-1 sm:h-1.5 w-full ${
                    country.isHost ? 'bg-signal' : 'bg-marine'
                  }`}
                />
                <div className="flex items-center justify-between gap-1 pt-0.5">
                  <span
                    className={`font-mono text-[0.75rem] sm:text-xs font-bold tracking-wider uppercase truncate ${
                      country.isHost ? 'text-signal' : 'text-marine'
                    }`}
                  >
                    {country.roleLabel}
                  </span>
                  <CountryFlag code={country.code} className="h-3 w-4.5 sm:h-4 sm:w-6 shrink-0" />
                </div>
                <p className="font-display text-[1.45rem] sm:text-2xl tracking-wide text-charcoal uppercase leading-none mt-0.5 truncate">
                  {country.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
