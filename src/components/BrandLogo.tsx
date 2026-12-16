import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 select-none ${
          isLightText
            ? `bg-white shadow-xs ${compact ? 'rounded-xl px-2 py-1' : 'rounded-2xl px-3 py-1'}`
            : ''
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} (${BRAND.latinName})`}
          className={`w-auto object-contain ${
            compact ? 'h-8 max-w-[125px]' : 'h-10 sm:h-11 max-w-[165px]'
          }`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-rose-200' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
