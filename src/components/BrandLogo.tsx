import { useState } from 'react';
import { SITE_CONFIG, sanitizeImageUrl } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Emplacement du logo officiel NOVAWARE.
 * Dès que VITE_NOVAWARE_LOGO_URL (ou SITE_CONFIG.logoUrl) est renseigné,
 * le fichier logo officiel bleu et jaune est affiché automatiquement.
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const logoSrc = sanitizeImageUrl(SITE_CONFIG.logoUrl);

  if (logoSrc && !imageError) {
    return (
      <img
        src={logoSrc}
        alt="NOVAWARE"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`h-8 w-auto object-contain shrink-0 ${className}`}
      />
    );
  }

  const primaryText = variant === 'dark' ? 'text-white' : 'text-[#0B1F3A]';
  const secondaryText = variant === 'dark' ? 'text-[#FFC928]' : 'text-[#1455A3]';

  return (
    <span
      className={`inline-flex items-baseline font-display text-[1.25rem] font-extrabold tracking-[-0.03em] whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <span className={secondaryText}>NOVA</span>
      <span className={primaryText}>WARE</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-[1px] bg-[#FFC928]"
      />
    </span>
  );
}
