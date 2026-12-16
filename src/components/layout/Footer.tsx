import { ArrowUp } from 'lucide-react';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-paper border-t border-paper/15">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 pt-6 pb-20 md:py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-paper/15">
          <div className="flex items-center gap-4">
            <BrandLogo size="md" tone="dark" />
            <EuCoFundedBadge />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 border border-paper/25 px-3 py-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-paper hover:bg-signal hover:border-signal transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-paper/75">
          <span className="mono-kicker whitespace-nowrap">
            YOUTH EXCHANGE · ERASMUS+
          </span>
          <span className="mono-kicker text-signal-bright whitespace-nowrap">
            VOICES IN ACTION · 5-12 APR 2027
          </span>
          <span className="mono-kicker whitespace-nowrap">
            VILLANUEVA DEL TRABUCO, MALAGA · SPAIN
          </span>
        </div>

        <div className="border-t border-paper/15 pt-3 flex flex-col items-start gap-1 text-left">
          <p className="font-mono text-[0.6875rem] font-bold tracking-wider uppercase text-paper/45">
            &copy; 2026 Diana Demianets · All Rights Reserved
          </p>
          <p className="font-body text-[0.6875rem] leading-relaxed text-paper/35 w-full">
            All text, visual layout, design, code, and custom graphics on this website are the
            intellectual property of Diana Demianets. Permitted: viewing, sharing this link, and
            using the information for personal participant preparation or non-commercial partner
            coordination within the Voices in Action project. Prohibited: copying, editing,
            republishing, redistributing, removing attribution, or reusing any part of the site,
            content, or design for commercial or unrelated projects without prior written
            permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
