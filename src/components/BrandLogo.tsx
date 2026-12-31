interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';
  const size = compact ? 36 : 42;
  const gradId = `travelo-grad-${variant}-${compact ? 'sm' : 'lg'}`;

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* New distinctive circular globe + soaring jet crest for THE TRAVELO */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Outer circular crest */}
        <circle cx="24" cy="24" r="22" fill={`url(#${gradId})`} />
        <circle
          cx="24"
          cy="24"
          r="20.75"
          stroke={isLight ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.5)'}
          strokeWidth="1.5"
        />

        {/* Minimal globe meridians */}
        <circle
          cx="24"
          cy="24"
          r="13.5"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="6.5"
          ry="13.5"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        <path
          d="M11 24H37"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.1"
        />

        {/* Flight contrail arc */}
        <path
          d="M10 31.5C15.5 34.5 23.5 32.5 31 23"
          stroke="#fbbf24"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Stylized soaring jet */}
        <path
          d="M36.5 13.5L21 20.5L25.5 23L27.5 28.5L36.5 13.5Z"
          fill="#ffffff"
        />
        <path
          d="M25.5 23L36.5 13.5L27.5 28.5L25.5 23Z"
          fill="#ff6b4a"
        />
        <circle cx="11" cy="31.2" r="1.8" fill="#fbbf24" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[9px] font-bold uppercase tracking-[0.34em] ${
            isLight ? 'text-[#fbbf24]' : 'text-[#2563eb]'
          }`}
        >
          THE
        </span>
        <span
          className={`font-display font-extrabold tracking-wide ${
            compact ? 'text-lg' : 'text-[22px]'
          } ${isLight ? 'text-white' : 'text-[#0f1f4b]'}`}
        >
          TRAVEL<span className="text-[#ff6b4a]">O</span>
        </span>
      </span>
    </span>
  );
}
