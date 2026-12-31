interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  if (isLight) {
    // On dark royal-blue hero/footer backgrounds, sit the logo cleanly in a crisp white pill
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white/95 shadow-md ring-1 ring-white/40 transition hover:bg-white ${
          compact ? 'px-2 py-1' : 'px-3 py-1'
        }`}
      >
        <img
          src="/logo.jpg"
          alt="The Travelo — Explore, Plan, Journey"
          className={`${compact ? 'h-8' : 'h-10'} w-auto object-contain mix-blend-multiply`}
        />
      </span>
    );
  }

  // On white scrolled navbar / mobile drawer, blend the warm-white backdrop invisibly
  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src="/logo.jpg"
        alt="The Travelo — Explore, Plan, Journey"
        className={`${compact ? 'h-9' : 'h-11'} w-auto object-contain mix-blend-multiply`}
      />
    </span>
  );
}
