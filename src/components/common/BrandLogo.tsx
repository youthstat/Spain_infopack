import { ASSETS } from '../../data/infopackData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
}

export function BrandLogo({ size = 'xs', tone = 'dark' }: BrandLogoProps) {
  const heightClass =
    size === 'md'
      ? 'h-6 md:h-7'
      : size === 'sm'
        ? 'h-6 md:h-6'
        : 'h-6 md:h-6';

  const wordmark = (
    <span
      className={`relative inline-block overflow-hidden shrink-0 ${heightClass} aspect-[1005/271]`}
    >
      <img
        src={ASSETS.logoWordmark}
        alt="Voices in Action"
        decoding="async"
        className="absolute max-w-none w-[136.92%] h-[283.39%] -left-[18.41%] -top-[104.06%] pointer-events-none select-none"
      />
    </span>
  );

  if (tone === 'dark') {
    return (
      <div className="inline-flex items-center bg-paper border border-charcoal/20 px-2 py-1 md:px-2.5 md:py-1.5 shrink-0">
        {wordmark}
      </div>
    );
  }

  return wordmark;
}

interface EuCoFundedBadgeProps {
  compact?: boolean;
}

export function EuCoFundedBadge({ compact = false }: EuCoFundedBadgeProps) {
  return (
    <div
      className={`inline-flex items-center bg-paper border border-charcoal/20 shrink-0 ${
        compact ? 'px-1.5 py-1 md:px-2 md:py-1' : 'px-2 py-1 md:px-2.5 md:py-1.5'
      }`}
    >
      <img
        src={ASSETS.erasmusLogo}
        alt="Co-funded by the Erasmus+ Programme of the European Union"
        decoding="async"
        className={`${compact ? 'h-4 md:h-[1.125rem]' : 'h-6 md:h-7'} w-auto object-contain block`}
      />
    </div>
  );
}
