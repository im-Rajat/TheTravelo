interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'nav' | 'footer';
}

export function BrandLogo({ variant = 'light', compact = false, size = 'nav' }: BrandLogoProps) {
  const src = variant === 'light' ? '/logo-light.png' : '/logo.png';
  const heightClass =
    size === 'footer' ? 'h-20' : compact ? 'h-11' : 'h-[54px]';

  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src={src}
        alt="The Travelo — Explore, Plan, Journey"
        className={`${heightClass} w-auto object-contain transition-transform duration-200 hover:scale-[1.03]`}
      />
    </span>
  );
}
