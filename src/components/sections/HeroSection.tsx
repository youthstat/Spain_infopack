import { ArrowRight } from 'lucide-react';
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
    <header id="top" className="bg-paper text-charcoal border-b border-charcoal/25">
      <div className="max-w-5xl mx-auto px-8 sm:px-8 lg:px-10 py-5 sm:py-6 lg:py-8 flex flex-col">
        {/* Top Metadata Strip with Hairline Rule */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1 font-mono text-[0.75rem] sm:text-[0.625rem] uppercase text-charcoal pb-2.5 mb-3.5 border-b border-charcoal/25">
          <span className="font-bold tracking-[0.14em] sm:tracking-[0.16em]">ERASMUS+ KA152</span>
          <span className="text-signal font-bold" aria-hidden="true">
            ·
          </span>
          <span className="font-bold tracking-[0.14em] sm:tracking-[0.16em]">YOUTH EXCHANGE</span>
        </div>

        {/* Monumental Condensed Vermilion Headline */}
        <div className="text-center">
          <h1 className="font-display uppercase text-[clamp(3.6rem,11.5vw,6.75rem)] leading-[0.86] tracking-[0.015em] text-signal">
            VOICES IN ACTION
          </h1>
        </div>

        {/* Date & Location Stamp Flanked by Editorial Hairlines */}
        <div className="flex items-center gap-3 sm:gap-6 pt-5 pb-5 sm:pt-6 sm:pb-6">
          <div className="hidden sm:block h-px flex-1 bg-charcoal/25" />
          <span className="font-display text-[1.125rem] sm:text-[1.25rem] text-charcoal tracking-[0.08em] px-3 sm:px-3.5 py-0.5 sm:py-1 border-2 border-charcoal bg-paper-bright shadow-[3px_3px_0_#22211F] tabular-nums mx-auto sm:mx-0 whitespace-nowrap">
            6TH TO 15TH OF APRIL · ALBERGUE CIEN CANOS
          </span>
          <div className="hidden sm:block h-px flex-1 bg-charcoal/25" />
        </div>

        {/* Centered Editorial Lead + Italic Serif Callout */}
        <div className="max-w-[38rem] mx-auto text-center pb-5 sm:pb-6 flex flex-col items-center gap-2.5 sm:gap-3">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.08em] sm:tracking-[0.1em] text-charcoal/75 leading-[1.55] text-pretty">
            FOSTERING YOUTH PARTICIPATION, WELL-BEING, AND SOCIAL COHESION IN RURAL AND URBAN
            EUROPE. 36 PARTICIPANTS FROM SIX COUNTRIES AT ALBERGUE CIEN CANOS.
          </p>
          <p className="editorial-slogan text-[1.5rem] sm:text-[1.85rem] text-charcoal leading-[1.1]">
            change begins in honest dialogue
          </p>
        </div>

        {/* Museum-Mat Framed Hero Photograph + Read the Infopack CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="p-1.5 sm:p-2.5 bg-paper-bright border-2 border-charcoal shadow-[6px_6px_0_#22211F]"
        >
          <div className="relative bg-marine overflow-hidden aspect-[16/8.4] sm:aspect-[21/8.2]">
            <img
              src={ASSETS.heroCover}
              alt="Figures walking past a vivid red architectural doorway overlooking the deep blue sea horizon"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent pointer-events-none" />

            <button
              type="button"
              onClick={() => scrollTo('why')}
              className="absolute top-3 left-3 sm:top-5 sm:left-5 inline-flex items-center gap-2 bg-paper-bright text-charcoal border-2 border-charcoal px-3 py-1.5 sm:px-5 sm:py-2.5 font-mono text-[0.75rem] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] shadow-[4px_4px_0_#22211F] hover:bg-signal hover:text-paper transition-colors cursor-pointer"
            >
              <span>Read the Infopack</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 flex items-center gap-2 sm:gap-3 bg-paper-bright/95 px-2.5 py-1 sm:px-3.5 sm:py-1.5 border-2 border-charcoal shadow-[3px_3px_0_#22211F]">
              <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-charcoal whitespace-nowrap">
                36 PARTICIPANTS
              </span>
              <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-signal whitespace-nowrap">
                6 COUNTRIES
              </span>
            </div>
          </div>
        </motion.div>

        {/* Clean Editorial Footer Strip below Hero Photograph */}
        <div className="mt-5 pt-3 border-t border-charcoal/25 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollTo('venue')}
            className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-charcoal/75 hover:text-signal transition-colors cursor-pointer"
          >
            ALBERGUE CIEN CANOS · ANDALUSIA, SPAIN
          </button>
          <button
            type="button"
            onClick={() => scrollTo('participants')}
            className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-signal hover:text-charcoal transition-colors cursor-pointer"
          >
            #VoicesInActionEU
          </button>
        </div>
      </div>
    </header>
  );
}
