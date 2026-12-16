import { NAV_ITEMS } from '../../data/infopackData';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

interface NavbarProps {
  activeSectionId: string;
}

export function Navbar({ activeSectionId }: NavbarProps) {
  const handleLinkClick = (href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-charcoal/20 pt-[env(safe-area-inset-top)]">
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-2.5 flex items-center justify-between gap-6"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          >
            <BrandLogo size="xs" tone="light" />
          </a>

          <div className="hidden md:flex items-center justify-center gap-5 lg:gap-7 min-w-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-150 shrink-0 pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-signal border-signal'
                      : 'text-charcoal/75 border-transparent hover:text-charcoal hover:border-charcoal/35'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center shrink-0">
            <EuCoFundedBadge compact />
          </div>
        </nav>
      </div>

      {/* Mobile-only Brutalist Bottom Rail */}
      <nav
        aria-label="Mobile section switcher"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-paper border-t border-charcoal/25 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-7 divide-x divide-charcoal/15 w-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-w-0 py-2.5 px-1 font-mono text-[0.625rem] font-bold uppercase tracking-wider text-center truncate transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-signal text-paper'
                    : 'text-charcoal/80 hover:text-charcoal hover:bg-paper-dim'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
