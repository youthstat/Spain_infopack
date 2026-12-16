import {
  Compass,
  Home,
  Mail,
  Megaphone,
  Plane,
  Puzzle,
  Users,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { NAV_ITEMS } from '../../data/infopackData';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

interface NavbarProps {
  activeSectionId: string;
}

const MOBILE_NAV_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  why: Megaphone,
  participants: Users,
  outcomes: Puzzle,
  venue: Home,
  travel: Plane,
  explore: Compass,
  contact: Mail,
};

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
          className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-2.5 flex items-center justify-between gap-6"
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

      {/* Mobile-only Bottom Sticker Navigation Bar */}
      <nav
        aria-label="Mobile section switcher"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-charcoal text-paper border-t-2 border-paper/25 shadow-[0_-8px_22px_rgba(0,0,0,0.38)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-7 divide-x divide-paper/20 w-full">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSectionId === item.id;
            const StickerIcon = MOBILE_NAV_ICONS[item.id] ?? Compass;
            const stickerTilt = idx % 2 === 0 ? '-rotate-3' : 'rotate-3';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex flex-col items-center justify-start gap-1 py-1.5 px-1 min-w-0 text-center transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-charcoal-soft text-paper'
                    : 'text-paper/80 hover:text-paper hover:bg-charcoal-soft/70'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-6 w-6 inline-flex items-center justify-center border transition-transform ${stickerTilt} ${
                    isActive
                      ? 'bg-signal text-paper border-paper shadow-[0_2px_6px_rgba(0,0,0,0.45)] scale-105'
                      : 'bg-paper text-charcoal border-charcoal shadow-[0_2px_4px_rgba(0,0,0,0.35)]'
                  }`}
                >
                  <StickerIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  lang="en"
                  className={`font-mono text-[8px] font-bold uppercase leading-[1.1] tracking-tight w-full break-words hyphens-auto ${
                    isActive ? 'text-signal-bright' : 'text-paper/85'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
