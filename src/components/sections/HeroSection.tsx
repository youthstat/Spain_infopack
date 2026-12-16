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
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 pt-6 pb-5 flex flex-col gap-3.5">
        {/* Header Block with Overlapping Date Stamp (No Horizontal Divider Line) */}
        <div className="relative flex flex-col gap-1.5 sm:gap-2">
          <div className="flex items-start justify-between gap-3">
            <span className="mono-kicker text-charcoal/75 whitespace-nowrap pt-0.5 pr-28 sm:pr-0">
              YOUTH EXCHANGE · ERASMUS+
            </span>

            {/* Non-Accented Outlined Date Stamp Overlapping Top-Right */}
            <div className="absolute top-0 right-0 z-10 inline-flex items-stretch border border-charcoal bg-paper-bright shrink-0">
              <div className="bg-paper-dim border-r border-charcoal px-2 sm:px-2.5 py-1 sm:py-1.5 flex items-center justify-center leading-none">
                <span className="font-display text-sm sm:text-base md:text-lg tracking-wide text-charcoal whitespace-nowrap">
                  5-12 APR
                </span>
              </div>
              <div className="px-2 sm:px-2.5 py-1 sm:py-1.5 flex flex-col justify-center text-left">
                <span className="font-mono text-[0.5rem] sm:text-[0.5625rem] font-bold uppercase tracking-widest text-charcoal/70 leading-none">
                  APRIL
                </span>
                <span className="font-mono text-[0.6875rem] sm:text-xs font-bold text-charcoal leading-none mt-0.5">
                  2027
                </span>
              </div>
            </div>
          </div>

          {/* Split Masthead Headline (Larger) + Slogan Underneath + Mono Description Nudged Closer */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-end pt-2 sm:pt-0">
            <div className="md:col-span-7 min-w-0">
              <h1 className="font-display uppercase text-[clamp(3.15rem,6.8vw,5.4rem)] leading-[0.87] tracking-[-0.01em] text-signal">
                VOICES IN ACTION
              </h1>
              <p className="editorial-slogan text-2xl md:text-[1.9rem] text-charcoal mt-1.5">
                unheard no more
              </p>
            </div>

            <div className="md:col-span-5 md:pt-10 md:-ml-3">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.07em] leading-[1.45] text-charcoal/85 text-pretty">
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

          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => scrollTo('why')}
              className="inline-flex items-center gap-2 bg-signal px-4 py-2 text-paper font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] hover:bg-charcoal transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Read the Infopack</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-4 bg-paper-bright/95 px-3 py-1.5 border border-charcoal/35">
              <span className="mono-kicker text-charcoal whitespace-nowrap">
                36 PARTICIPANTS
              </span>
              <span className="mono-kicker text-signal whitespace-nowrap">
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
