import type { CountryCode } from '../../types/infopack';

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

export function CountryFlag({ code, className = 'h-4 w-6' }: CountryFlagProps) {
  const shared = `${className} shrink-0 border border-charcoal/30`;

  switch (code) {
    case 'ES':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Spain flag">
          <rect width="30" height="5" y="0" fill="#AA151B" />
          <rect width="30" height="10" y="5" fill="#F1BF00" />
          <rect width="30" height="5" y="15" fill="#AA151B" />
          <rect width="3.5" height="5" x="6" y="7.5" fill="#AA151B" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Italy flag">
          <rect width="10" height="20" x="0" fill="#009246" />
          <rect width="10" height="20" x="10" fill="#FFFFFF" />
          <rect width="10" height="20" x="20" fill="#CE2B37" />
        </svg>
      );
    case 'TR':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Turkiye flag">
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11.5" cy="10" r="5" fill="#FFFFFF" />
          <circle cx="12.8" cy="10" r="4" fill="#E30A17" />
          <polygon
            points="17,10 19.6,10.8 18,8.6 18,11.4 19.6,9.2"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'BG':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Bulgaria flag">
          <rect width="30" height="6.67" y="0" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="6.67" fill="#00966E" />
          <rect width="30" height="6.67" y="13.33" fill="#D62612" />
        </svg>
      );
    case 'HR':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Croatia flag">
          <rect width="30" height="6.67" y="0" fill="#FF0000" />
          <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="13.33" fill="#171796" />
          <rect width="6" height="7" x="12" y="6" fill="#FF0000" />
          <rect width="2" height="2.3" x="14" y="6" fill="#FFFFFF" />
          <rect width="2" height="2.3" x="12" y="8.3" fill="#FFFFFF" />
          <rect width="2" height="2.3" x="16" y="8.3" fill="#FFFFFF" />
          <rect width="2" height="2.3" x="14" y="10.6" fill="#FFFFFF" />
        </svg>
      );
    case 'RO':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Romania flag">
          <rect width="10" height="20" x="0" fill="#002B7F" />
          <rect width="10" height="20" x="10" fill="#FCD116" />
          <rect width="10" height="20" x="20" fill="#CE1126" />
        </svg>
      );
  }
}
