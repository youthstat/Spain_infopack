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
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col gap-5">
        {/* Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-paper/30 pb-2">
          <span className="mono-kicker text-paper whitespace-nowrap">
            SUPPORT DESK · FAQ &amp; CONTACT
          </span>
          <span className="mono-kicker text-paper/85 whitespace-nowrap">
            STAY CONNECTED · COORDINATION
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Left Column: Organizer Contacts */}
          <div className="md:col-span-5 flex flex-col gap-3.5">
            <div>
              <h2 className="poster-section-title text-paper text-balance">
                QUESTIONS <span className="bg-paper text-signal px-2 inline-block">BEFORE YOU FLY?</span>
              </h2>
              <p className="editorial-slogan text-2xl text-paper mt-1">
                reach out anytime before departure
              </p>
              <p className="font-body text-[0.8125rem] leading-snug text-paper/90 mt-2">
                Reach out to our coordination team anytime via email.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="mono-kicker text-paper/85">
                STAY CONNECTED
              </span>
              <div className="divide-y divide-paper/30 border-y border-paper/30">
                {TEAM_CONTACTS.map((contact) => (
                  <div key={contact.name} className="py-3 flex flex-col gap-1">
                    <p className="font-display text-xl tracking-wide text-paper uppercase leading-tight">
                      {contact.name}
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-mono text-xs font-bold text-paper underline underline-offset-4 hover:text-paper/75 self-start break-all"
                    >
                      {contact.email}
                    </a>
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="font-mono text-xs text-paper/90 hover:underline self-start"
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
          <div className="md:col-span-7 flex flex-col gap-2">
            <span className="mono-kicker text-paper/90">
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
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-paper-dim transition-colors cursor-pointer"
                    >
                      <span className="font-body text-sm font-bold text-charcoal leading-tight">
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
                      <div className="px-4 pb-3.5 pt-0.5 font-body text-xs leading-relaxed text-charcoal/85">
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
