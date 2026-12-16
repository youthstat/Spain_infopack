import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, TEAM_CONTACTS } from '../../data/infopackData';

export function ContactSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="contact"
      className="bg-signal text-paper border-b border-charcoal/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-paper/30 pb-2">
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper whitespace-nowrap">
            SUPPORT DESK · FAQ &amp; CONTACT
          </span>
          <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/85 whitespace-nowrap">
            STAY CONNECTED · COORDINATION
          </span>
        </div>

        {/* Desktop 12-Col Layout Preserved on Mobile: Left Contacts (5 cols) | Right FAQ Accordion (7 cols) */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-5 items-start pt-2 sm:pt-0">
          {/* Left Column: Organizer Contacts */}
          <div className="col-span-5 flex flex-col gap-2 sm:gap-3.5 min-w-0">
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                QUESTIONS{' '}
                <span className="bg-paper text-signal px-1.5 sm:px-2 inline-block">
                  BEFORE YOU FLY?
                </span>
              </h2>
              <p className="editorial-slogan text-base sm:text-2xl text-paper mt-0.5 sm:mt-1">
                reach out anytime before departure
              </p>
              <p className="font-body text-[0.625rem] sm:text-[0.8125rem] leading-snug text-paper/90 mt-1.5 sm:mt-2">
                Reach out to our coordination team anytime via email.
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/85">
                STAY CONNECTED
              </span>
              <div className="divide-y divide-paper/30 border-y border-paper/30">
                {TEAM_CONTACTS.map((contact) => (
                  <div key={contact.name} className="py-2 sm:py-3 flex flex-col gap-0.5 sm:gap-1">
                    <p className="font-display text-sm sm:text-xl tracking-wide text-paper uppercase leading-tight">
                      {contact.name}
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-mono text-[0.5625rem] sm:text-xs font-bold text-paper underline underline-offset-4 hover:text-paper/75 self-start break-all"
                    >
                      {contact.email}
                    </a>
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="font-mono text-[0.5625rem] sm:text-xs text-paper/90 hover:underline self-start"
                      >
                        {contact.phone}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Answers (FAQ) Accordion */}
          <div className="col-span-7 flex flex-col gap-1.5 sm:gap-2 min-w-0">
            <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/90">
              QUICK ANSWERS (FAQ)
            </span>
            <div className="divide-y divide-charcoal/20 border border-charcoal/30 bg-paper text-charcoal">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))}
                      aria-expanded={isOpen}
                      className="w-full px-2.5 sm:px-4 py-2 sm:py-3 text-left flex items-center justify-between gap-2 sm:gap-3 hover:bg-paper-dim transition-colors cursor-pointer"
                    >
                      <span className="font-body text-[0.625rem] sm:text-sm font-bold text-charcoal leading-tight">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 text-signal shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-2.5 sm:px-4 pb-2.5 sm:pb-3.5 pt-0.5 font-body text-[0.5625rem] sm:text-xs leading-snug sm:leading-relaxed text-charcoal/85">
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
