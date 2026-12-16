import { ASSETS } from '../../data/infopackData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
}

export function BrandLogo({ size = 'xs', tone = 'dark' }: BrandLogoProps) {
  const textSize =
    size === 'md'
      ? 'text-2xl'
      : size === 'sm'
        ? 'text-xl'
        : 'text-lg md:text-xl';
  const baseColor = tone === 'dark' ? 'text-paper' : 'text-charcoal';
  const accentColor = tone === 'dark' ? 'text-signal-bright' : 'text-signal';

  return (
    <span
      className={`font-display uppercase tracking-tight leading-none whitespace-nowrap shrink-0 inline-flex items-baseline gap-1.5 ${textSize} ${baseColor}`}
    >
      <span>VOICES IN</span>
      <span className={accentColor}>ACTION</span>
    </span>
  );
}

interface EuCoFundedBadgeProps {
  compact?: boolean;
}

export function EuCoFundedBadge({ compact = false }: EuCoFundedBadgeProps) {
  return (
    <div className="inline-flex items-center bg-paper border border-charcoal/20 px-2 py-1 shrink-0">
      <img
        src={ASSETS.erasmusLogo}
        alt="Co-funded by the Erasmus+ Programme of the European Union"
        decoding="async"
        className={`${compact ? 'h-6 md:h-5' : 'h-8'} w-auto object-contain block`}
      />
    </div>
  );
}
