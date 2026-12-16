import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../../data/infopackData';

export function HeroSection() {
  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header id="top" className="bg-paper text-charcoal border-b border-charcoal/20">
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 pt-7 pb-6 md:pt-6 md:pb-5 flex flex-col gap-5 md:gap-3.5">
        {/* Header Block: Centered Stacked Flow on Mobile | Overlapping Stamp Split on Desktop */}
        <div className="relative flex flex-col gap-3 md:gap-1.5">
          <div className="flex items-center md:items-start justify-center md:justify-between gap-2 sm:gap-3">
            <span className="font-mono text-[1.0625rem] md:text-[0.6875rem] font-bold tracking-[0.14em] uppercase text-charcoal/75 whitespace-nowrap pt-0.5">
              YOUTH EXCHANGE · ERASMUS+
            </span>

            {/* Desktop: Non-Accented Outlined Date Stamp Overlapping Top-Right */}
            <div className="hidden md:inline-flex absolute top-0 right-0 z-10 items-stretch border border-charcoal bg-paper-bright shrink-0">
              <div className="bg-paper-dim border-r border-charcoal px-4 py-2.5 flex items-center justify-center leading-none">
                <span className="font-display text-3xl tracking-wide text-charcoal whitespace-nowrap">
                  5-12 APR
                </span>
              </div>
              <div className="px-4 py-2.5 flex flex-col justify-center text-left">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-charcoal/70 leading-none">
                  APRIL
                </span>
                <span className="font-mono text-base font-bold text-charcoal leading-none mt-1">
                  2027
                </span>
              </div>
            </div>
          </div>

          {/* Split Masthead Headline (Centered on Mobile, Split on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end text-center md:text-left">
            <div className="md:col-span-7 min-w-0">
              <h1 className="font-display uppercase text-[clamp(4.6rem,11.2vw,5.4rem)] md:text-[clamp(3.15rem,6.8vw,5.4rem)] leading-[0.87] tracking-[-0.01em] text-signal">
                VOICES IN ACTION
              </h1>
              <p className="hidden md:block editorial-slogan text-2xl md:text-[1.9rem] text-charcoal mt-1.5">
                unheard no more
              </p>

              {/* Mobile: Enlarged Bold Framed Single-Line Date */}
              <div className="md:hidden mt-4 flex justify-center">
                <div className="inline-flex items-center border border-charcoal bg-paper-bright px-4 py-1.5">
                  <span className="font-mono text-[1.375rem] sm:text-2xl font-bold uppercase tracking-[0.12em] text-charcoal whitespace-nowrap leading-none">
                    5-12 APRIL 2027
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 md:pt-10 md:-ml-3">
              <p className="font-mono text-[0.9375rem] md:text-[0.6875rem] uppercase tracking-[0.06em] leading-[1.4] text-charcoal/85 text-pretty">
                FOSTERING YOUTH PARTICIPATION, WELL-BEING, AND SOCIAL COHESION IN RURAL AND URBAN
                EUROPE. 36 PARTICIPANTS FROM SIX COUNTRIES AT ALBERGUE CIEN CANOS.
              </p>
            </div>
          </div>
        </div>

        {/* Framed Editorial Visual */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative overflow-hidden bg-charcoal border border-charcoal/25 aspect-[16/6.4] md:aspect-[21/7]"
        >
          <img
            src={ASSETS.heroCover}
            alt="Figures walking past a vivid red architectural doorway overlooking the deep blue sea horizon"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent pointer-events-none" />

          <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 flex flex-wrap items-center justify-between gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollTo('why')}
              className="inline-flex items-center gap-1 sm:gap-2 bg-signal px-2 py-0.5 sm:px-4 sm:py-2 text-paper font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] hover:bg-charcoal transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Read the Infopack</span>
              <ArrowDown className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-4 bg-paper-bright/95 px-2 py-0.5 sm:px-3 sm:py-1.5 border border-charcoal/35">
              <span className="font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-charcoal whitespace-nowrap">
                36 PARTICIPANTS
              </span>
              <span className="font-mono text-[0.5625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
                6 COUNTRIES
              </span>
            </div>
          </div>
        </motion.div>

        {/* Crisp Editorial Index Strip */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-3 pt-2 border-t border-charcoal/20 text-charcoal/75 flex-nowrap overflow-hidden">
          <button
            type="button"
            onClick={() => scrollTo('participants')}
            className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.14em] hover:text-signal transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            ES · IT · TR · BG · HR · RO
          </button>
          <button
            type="button"
            onClick={() => scrollTo('venue')}
            className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.14em] hover:text-signal transition-colors cursor-pointer whitespace-nowrap truncate min-w-0"
          >
            VILLANUEVA DEL TRABUCO · MALAGA
          </button>
          <button
            type="button"
            onClick={() => scrollTo('schedule')}
            className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.14em] text-signal hover:text-charcoal transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            5-12 APR 2027
          </button>
        </div>
      </div>
    </header>
  );
}
