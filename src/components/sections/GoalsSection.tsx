import { ASSETS, PROJECT_GOALS } from '../../data/infopackData';

export function GoalsSection() {
  return (
    <section
      id="objectives"
      className="relative bg-marine text-paper border-b border-paper/20 overflow-hidden"
    >
      {/* Engraved Torn-Paper Half-Face Sticker Anchored Flush to Top-Right Corner of Blue Section */}
      <img
        src={ASSETS.goalsHalftoneFace}
        alt="Torn halftone paper sticker depicting a watchful eye"
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block pointer-events-none select-none absolute top-0 right-0 z-20 h-[9.25rem] sm:h-[13.5rem] md:h-[15.25rem] w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.42)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-8 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col gap-3.5 sm:gap-5">
        {/* Top Metadata & Title Zone */}
        <div className="flex flex-col gap-3.5 sm:gap-5">
          <div className="flex items-center justify-between gap-3 border-b border-paper/20 pb-2">
            <span className="font-mono text-[0.5rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-paper/80 whitespace-nowrap">
              EXCHANGE PILLARS · OBJECTIVES
            </span>
          </div>

          <div className="pt-2 sm:pt-0 pr-28 sm:pr-44">
            <h2 className="poster-section-title text-paper text-balance">
              CORE <span className="bg-paper text-marine px-1.5 sm:px-2 inline-block">GOALS</span>
            </h2>
            <p className="editorial-slogan text-base sm:text-2xl text-paper/85 mt-0.5 sm:mt-1">
              from feeling unheard to taking action
            </p>
          </div>
        </div>

        {/* 5 Core Goal Columns in One Horizontal Row (Desktop Layout Preserved on Mobile) */}
        <div className="relative z-10 grid grid-cols-5 divide-x divide-paper/25 border border-paper/25">
          {PROJECT_GOALS.map((goal, idx) => (
            <article
              key={goal.id}
              className={`p-1.5 sm:p-3.5 bg-marine flex flex-col gap-1 sm:gap-2 min-w-0 ${
                idx === PROJECT_GOALS.length - 1 ? 'pr-3 sm:pr-8 md:pr-10' : ''
              }`}
            >
              <span className="font-mono text-[0.42rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.04em] sm:tracking-[0.14em] text-paper/75 truncate">
                {goal.tag}
              </span>
              <p className="font-body text-[0.5625rem] sm:text-[0.8125rem] leading-tight sm:leading-snug font-semibold text-paper">
                {goal.title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
