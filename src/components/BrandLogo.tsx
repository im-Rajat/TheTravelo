interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Custom geometric emblem for THE TRAVELO: stylized globe + soaring paper-plane wing */}
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="12"
          fill={isLight ? '#0f4c5c' : '#0a2e38'}
        />
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="11"
          stroke="#f4a261"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Subtle orbit arc */}
        <path
          d="M9 27.5C12.5 31 19 32.5 25.5 29.5C30 27.4 32.5 23 32.5 18"
          stroke="#f4a261"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Paper plane / wing mark */}
        <path
          d="M9.5 20.5L30.5 10.5L23.5 28.5L18.5 21.5L9.5 20.5Z"
          fill="#e07a5f"
        />
        <path
          d="M18.5 21.5L30.5 10.5L21 25L18.5 21.5Z"
          fill="#f4a261"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[9px] font-bold uppercase tracking-[0.28em] ${
            isLight ? 'text-[#f4a261]' : 'text-[#0f4c5c]'
          }`}
        >
          THE
        </span>
        <span
          className={`font-display font-bold tracking-wider ${
            compact ? 'text-lg' : 'text-xl'
          } ${isLight ? 'text-white' : 'text-[#0a2e38]'}`}
        >
          TRAVEL<span className="text-[#e07a5f]">O</span>
        </span>
      </span>
    </span>
  );
}
