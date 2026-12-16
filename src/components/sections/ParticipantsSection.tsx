import { PARTICIPANT_COUNTRIES } from '../../data/infopackData';
import { CountryFlag } from '../common/CountryFlag';

export function ParticipantsSection() {
  return (
    <section
      id="participants"
      className="bg-paper text-charcoal border-b border-charcoal/25"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-charcoal/25 pb-2">
          <span className="mono-kicker text-charcoal/75 whitespace-nowrap">
            36 PARTICIPANTS · 6 COUNTRIES
          </span>
          <span className="mono-kicker text-signal whitespace-nowrap">
            30 YOUTH (18-30) · 6 LEADERS (23+)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 flex flex-col gap-2.5">
            <div>
              <h2 className="poster-section-title text-charcoal text-balance">
                <span className="text-signal">36</span> PARTICIPANTS
              </h2>
              <p className="editorial-slogan text-2xl text-charcoal/85 mt-0.5">
                six countries, one shared stage
              </p>
            </div>
            <p className="font-body text-[0.875rem] leading-relaxed text-charcoal/85 text-pretty">
              Participants total <strong className="font-bold text-signal">36</strong>:{' '}
              <strong className="font-bold text-signal">30 young people aged 18-30</strong> and{' '}
              <strong className="font-bold text-signal">6 group leaders (23+)</strong>. They arrive
              from <strong className="font-bold text-signal">6 countries</strong>: Spain, Italy,
              Turkey, Bulgaria, Croatia, and Romania.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PARTICIPANT_COUNTRIES.map((country) => (
              <article
                key={country.code}
                className="p-3 border border-charcoal/30 bg-paper-bright flex flex-col gap-1.5"
              >
                <div
                  className={`h-1 w-full ${
                    country.isHost ? 'bg-signal' : 'bg-marine'
                  }`}
                />
                <div className="flex items-center justify-between gap-1.5 pt-0.5">
                  <span
                    className={`font-mono text-[0.6875rem] font-bold tracking-wider uppercase truncate ${
                      country.isHost ? 'text-signal' : 'text-marine'
                    }`}
                  >
                    {country.roleLabel}
                  </span>
                  <CountryFlag code={country.code} className="h-3.5 w-5" />
                </div>
                <p className="font-display text-xl tracking-wide text-charcoal uppercase leading-none mt-0.5">
                  {country.name}
                </p>
                <p className="font-body text-[0.75rem] font-medium text-charcoal/80 leading-tight">
                  {country.ageRequirement}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
