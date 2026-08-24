'use client';

/**
 * Riphah International College brand logo.
 *
 * The logo image itself contains the college name in text, so we do NOT
 * render any additional text alongside it — just the logo, sized to fit
 * cleanly in navbars, sidebars, auth screens, and footers.
 *
 * The logo is served directly via a native <img> tag (NOT next/image, which
 * re-encodes to webp/avif — that conversion rendered the RIC PNG blank in the
 * browser). This matches how the FaQ credit logo is rendered and guarantees
 * the browser receives the actual PNG.
 *
 * Usage:
 *   <BrandLogo size="sm" />   // sidebar / navbar
 *   <BrandLogo size="md" />   // auth screens (default)
 *   <BrandLogo size="lg" />   // landing hero
 *   <BrandLogo variant="light" />  // for dark backgrounds (footer)
 */
type LogoSize = 'xs' | 'sm' | 'sidebar' | 'md' | 'lg' | 'xl';
type LogoVariant = 'default' | 'light' | 'mono';

// The RIC wordmark is a wide horizontal logo (~2.13:1), so widths track height.
const SIZES: Record<LogoSize, { h: number; w: number; className: string }> = {
  xs:      { h: 26, w: 55,  className: 'h-[26px] w-[55px]' },   // tiny sidebar collapsed
  sm:      { h: 32, w: 68,  className: 'h-[32px] w-[68px]' },   // navbar
  sidebar: { h: 40, w: 85,  className: 'h-[40px] w-[85px]' },   // portal sidebar
  md:      { h: 52, w: 111, className: 'h-[52px] w-[111px]' },  // auth screens
  lg:      { h: 74, w: 158, className: 'h-[74px] w-[158px]' },  // landing / login hero
  xl:      { h: 96, w: 205, className: 'h-[96px] w-[205px]' },  // large hero
};

export function BrandLogo({
  size = 'md',
  variant = 'default',
  className = '',
  priority = false,
}: {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}) {
  const dim = SIZES[size];
  // The RIC logo is a full-colour circular emblem on a white/transparent
  // ground, so it reads cleanly on both light and dark backgrounds without a
  // filter. The 'mono' variant flattens it to a single dark mark for places
  // that need a monochrome treatment.
  const filterClass =
    variant === 'light'
      ? 'opacity-95'
      : variant === 'mono'
        ? 'brightness-0 opacity-80'
        : '';

  return (
    <img
      src="/riphah-logo.png"
      alt="Riphah International College"
      width={dim.w}
      height={dim.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`${dim.className} ${filterClass} ${className} object-contain`}
    />
  );
}

/**
 * Compact logo mark — just the icon portion, for very tight spaces like
 * collapsed sidebars or mobile app bars. Uses the full logo at a small
 * size since the logo already includes the wordmark.
 */
export function BrandMark({ className = '', size = 32 }: { className?: string; size?: number }) {
  return (
    <img
      src="/riphah-logo.png"
      alt="Riphah International College"
      width={Math.round(size * 2.13)}
      height={size}
      loading="lazy"
      decoding="async"
      className={`${className} object-contain`}
    />
  );
}
