import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, FAQ_ITEMS, TEAM_CONTACTS } from '../../data/infopackData';

export function ContactSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="contact"
      className="bg-signal text-paper border-b border-charcoal/30"
    >
      <div className="max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/30 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper whitespace-nowrap">
            SUPPORT DESK · FAQ &amp; CONTACT
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/85 whitespace-nowrap">
            STAY CONNECTED · COORDINATION
          </span>
        </div>

        {/* Stacked on Mobile | 2-Col on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-start pt-2 sm:pt-0">
          {/* Left/Top Column: Organizer Contacts */}
          <div className="relative sm:col-span-5 flex flex-col gap-2.5 sm:gap-3.5 min-w-0">
            {/* Mobile-only Halftone Question Mark Sticker: right-aligned, vertically centered on top of blocks */}
            <img
              src={ASSETS.stickerQuestionMark}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="sm:hidden pointer-events-none select-none absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-[7.25rem] rotate-[8deg] drop-shadow-[0_6px_12px_rgba(34,33,31,0.34)]"
            />
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                QUESTIONS{' '}
                <span className="bg-paper text-signal px-1.5 sm:px-2 inline-block">
                  BEFORE YOU FLY?
                </span>
              </h2>
              <p className="editorial-slogan text-lg sm:text-2xl text-paper mt-0.5 sm:mt-1">
                reach out anytime before departure
              </p>
              <p className="font-body text-[1.1875rem] sm:text-[0.875rem] leading-snug text-paper/90 mt-1.5 sm:mt-2">
                Reach out to our coordination team anytime via email.
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              <span className="font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/85">
                STAY CONNECTED
              </span>
              <div className="divide-y divide-paper/30 border-y border-paper/30">
                {TEAM_CONTACTS.map((contact) => (
                  <div key={contact.name} className="py-2.5 sm:py-3 flex flex-col gap-1">
                    <p className="font-display text-xl tracking-wide text-paper uppercase leading-tight">
                      {contact.name}
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-mono text-[1.1875rem] sm:text-base font-bold text-paper underline underline-offset-4 hover:text-paper/75 self-start break-all"
                    >
                      {contact.email}
                    </a>
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="font-mono text-[0.8125rem] sm:text-sm text-paper/90 hover:underline self-start"
                      >
                        {contact.phone}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right/Bottom Column: Quick Answers (FAQ) Accordion */}
          <div className="sm:col-span-7 flex flex-col gap-1.5 sm:gap-2 min-w-0">
            <span className="font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/90">
              QUICK ANSWERS (FAQ)
            </span>
            <div className="divide-y divide-charcoal/20 border-2 border-charcoal bg-paper text-charcoal shadow-[5px_5px_0_#22211F]">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))}
                      aria-expanded={isOpen}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-left flex items-center justify-between gap-2.5 sm:gap-3 hover:bg-paper-dim transition-colors cursor-pointer"
                    >
                      <span className="font-body text-[1.1875rem] sm:text-sm font-bold text-charcoal leading-tight">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-signal shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3 sm:px-4 pb-3 sm:pb-3.5 pt-0.5 font-body text-[1.1875rem] sm:text-xs leading-snug sm:leading-relaxed text-charcoal/85">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
